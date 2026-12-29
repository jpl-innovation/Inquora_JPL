import type { Browser, BrowserContext, Route } from '@playwright/test';
import { NOTICE } from '../../src/lib/account-state.ts';
import { firebase } from '../../src/lib/firebase.ts';

const KEY = `firebase:authUser:${firebase.apiKey}:[DEFAULT]`;
const EMAIL = 'hoc.sinh@example.com';

/** Google's script for their window (@firebase/auth, popup_redirect), as short as the login needs it. Runs in the page. */
const script = (ready: string, theirs: string) => {
  let heard: (event: unknown) => void;
  const frame = {
    restyle: async () => {},
    ping: async (is: () => void) => is(),
    register: (_: string, to: typeof heard) => (heard = to),
    send: (_: string, __: unknown, answer: (to: unknown) => void) => void Promise.resolve([{ webStorageSupport: true }]).then(answer).catch(() => {}), // Firebase throws after a yes too
  };
  addEventListener('message', ({ origin, data }) => origin === theirs && heard({ authEvent: { type: 'signInViaPopup', eventId: data, urlResponse: 'http://localhost', sessionId: 's' } }));
  const all = window as unknown as Record<string, unknown> & { [name: string]: () => void };
  Object.assign(all, { gapi: { load: (_: string, { callback }: { callback: () => void }) => callback(), iframes: { getContext: () => ({ open: (_: unknown, is: (it: typeof frame) => unknown) => is(frame) }) } } });
  all[ready]!();
};

/** Google's servers, played by the test: one account, its one document, and the rule that whoever is later has to look again. */
export function cloud({ open = true } = {}) {
  const now = { work: null as string | null, agreed: '', version: 0, gone: false, online: true, writes: 0, asked: [] as string[], during: null as (() => Promise<unknown>) | null };
  const uid = 'student1';
  const time = () => new Date(Date.UTC(2026, 11, 28, 0, 0, now.version)).toISOString();
  const say = (route: Route, status: number, body: unknown = {}) => route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });

  async function join(context: BrowserContext) {
    const theirs = `https://${firebase.authDomain}`;
    await context.route('https://apis.google.com/js/api.js*', (route) => route.fulfill({ contentType: 'text/javascript', body: `(${script})('${new URL(route.request().url()).searchParams.get('onload')}', '${theirs}')` }));
    await context.route(`${theirs}/__/auth/handler*`, (route) => route.fulfill({ contentType: 'text/html', body: `<button onclick="opener.postMessage(new URLSearchParams(location.search).get('eventId'), '*')">${EMAIL}</button>` }));
    await context.route(/https:\/\/(firestore|identitytoolkit|securetoken)\.googleapis\.com\//, async (route) => {
      const request = route.request();
      const [url, method] = [request.url(), request.method()];
      now.asked.push(`${method} ${new URL(url).pathname}`);
      const { during } = now; // what happens on the device while Google is still answering
      if (during && url.includes('firestore')) {
        now.during = null;
        await during();
      }
      if (!now.online) return route.abort('internetdisconnected');
      if (url.includes('securetoken')) return now.gone ? say(route, 400, { error: { code: 400, message: 'USER_NOT_FOUND' } }) : say(route, 200, { access_token: 'b', refresh_token: 'r', expires_in: '3600', token_type: 'Bearer', user_id: uid });
      if (url.includes('/v1/projects?')) return say(route, 200, { authorizedDomains: ['localhost', 'inquoralearning.org'] });
      if (url.includes('accounts:signInWithIdp')) return (now.gone = false), say(route, 200, { localId: uid, email: EMAIL, idToken: 'a', refreshToken: 'r', expiresIn: '3600', providerId: 'google.com' });
      if (url.includes('accounts:lookup')) return now.gone ? say(route, 400, { error: { code: 400, message: 'USER_NOT_FOUND' } }) : say(route, 200, { users: [{ localId: uid, email: EMAIL, emailVerified: true, displayName: 'Mây', createdAt: '1', lastLoginAt: '1', providerUserInfo: [{ providerId: 'google.com', rawId: '1', email: EMAIL }] }] });
      if (url.includes('accounts:delete')) return (now.gone = true), say(route, 200);
      if (!request.headers()['authorization']?.startsWith('Bearer ')) return say(route, 403);
      if (method === 'GET') return now.work === null ? say(route, 404) : say(route, 200, { fields: { work: { stringValue: now.work } }, updateTime: time() });
      if (method === 'DELETE') return (now.work = null), say(route, 200);
      const [write] = (request.postDataJSON() as { writes: [{ update: { name: string; fields: { work: { stringValue: string }; agreed: { stringValue: string } } }; currentDocument: { exists?: boolean; updateTime?: string } }] }).writes;
      if (!open || !write.update.name.endsWith(`/people/${uid}`) || !/^(self|parent) 20\d\d-\d\d-\d\d$/.test(write.update.fields.agreed.stringValue)) return say(route, 403);
      if (now.work === null ? write.currentDocument.exists !== false : write.currentDocument.updateTime !== time()) return say(route, now.work === null ? 404 : 400, { error: { status: 'FAILED_PRECONDITION' } });
      now.work = write.update.fields.work.stringValue;
      now.agreed = write.update.fields.agreed.stringValue;
      now.version += 1;
      now.writes += 1;
      return say(route, 200, { commitTime: time() });
    });
  }

  /** A browser of its own where the student is logged in already, with this work in it. */
  async function device(browser: Browser, site: string, items: Record<string, unknown> = {}, options = {}) {
    const user = {
      uid, email: EMAIL, emailVerified: true, displayName: 'Mây', isAnonymous: false, createdAt: '1', lastLoginAt: '1', apiKey: firebase.apiKey, appName: '[DEFAULT]',
      providerData: [{ providerId: 'google.com', uid: '1', displayName: 'Mây', email: EMAIL, phoneNumber: null, photoURL: null }],
      stsTokenManager: { refreshToken: 'r', accessToken: 'a', expirationTime: Date.now() + 3_600_000 },
    };
    const kept = { 'inquora:account': { v: 1, data: { uid, signedIn: true, agreed: `self ${NOTICE}`, at: null, base: {} } }, ...items };
    const context = await browser.newContext({
      ...options,
      storageState: { cookies: [], origins: [{ origin: new URL(site).origin, localStorage: [{ name: 'inquora:keep', value: 'yes' }, { name: KEY, value: JSON.stringify(user) }, ...Object.entries(kept).map(([name, value]) => ({ name, value: JSON.stringify(value) }))] }] },
    });
    await context.addInitScript(() => sessionStorage.setItem('inquora-opened', '1'));
    await join(context);
    return context;
  }
  return { now, join, device, email: EMAIL };
}
