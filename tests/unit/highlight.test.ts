import assert from 'node:assert/strict';
import { test } from 'node:test';
import { lesson } from '../../src/content/evidence-challenge/lesson.ts';
import { aiPrompt, aiWorkPrompt } from '../../src/lib/ai-prompt.ts';
import { flip, isThere, sentences } from '../../src/lib/highlight.ts';
import { emptyDraft, toHighlights } from '../../src/lib/storage.ts';
import type { Highlight } from '../../src/lib/types.ts';
import { finished } from '../samples.ts';

const quotes = (text: string) => sentences(text).map((s) => s.quote);

test('a paragraph is cut into sentences and nowhere else', () => {
  assert.deepEqual(quotes('Smith et al. Found it. Lê (2009) và Trần et al. (2024) thì không.'), ['Smith et al. Found it.', 'Lê (2009) và Trần et al. (2024) thì không.']);
  assert.deepEqual(quotes('Kết quả rõ, p < 0.001. Đây là điều ta thấy? Ừ, đúng vậy!'), ['Kết quả rõ, p < 0.001.', 'Đây là điều ta thấy?', 'Ừ, đúng vậy!']);
  assert.deepEqual(quotes('“Đã chứng minh.” Không nói ai. 24 bạn trả lời.'), ['“Đã chứng minh.”', 'Không nói ai.', '24 bạn trả lời.']);
  assert.deepEqual(quotes('TS. Nguyễn và M. A. Trần đo v.v. Sau đó họ dừng.'), ['TS. Nguyễn và M. A. Trần đo v.v.', 'Sau đó họ dừng.']);
  assert.deepEqual(quotes(''), ['']);
  for (const text of [...[...lesson.opening.parts, ...lesson.concepts].flatMap(({ said }) => said.flatMap((piece) => (typeof piece === 'string' ? piece : piece.map(({ text }) => text)))), 'Hai  dấu cách.  Rồi tiếp. ']) assert.equal(sentences(text).map((s) => s.quote + s.space).join(''), text);
});

test('two sentences that are the same are told apart, and a rewritten one is noticed', () => {
  const texts = { a: 'Thử lại. Nghĩ đi. Thử lại.' };
  assert.deepEqual(sentences(texts.a).map((s) => s.nth), [0, 0, 1]);
  const last: Highlight = { block: 'a', lang: 'vi', quote: 'Thử lại.', nth: 1 };
  const both = flip(flip([], { ...last, nth: 0 }), last);
  assert.equal(both.length, 2);
  assert.deepEqual(flip(both, last), [{ ...last, nth: 0 }]);
  assert.ok(isThere(texts, last));
  assert.ok(!isThere({ a: 'Thử lại. Nghĩ đi.' }, last));
  assert.ok(!isThere({}, last));
});

test('damaged highlights are dropped, not trusted', () => {
  const good = { block: 'a', lang: 'vi', quote: 'Thử lại.', nth: 0 };
  assert.deepEqual(toHighlights(JSON.stringify({ v: 1, data: [good, { block: 'a' }, null, 'x', { ...good, nth: 'one' }] })), [good]);
  for (const raw of ['', '{', '{"v":1}', 'null']) assert.deepEqual(toHighlights(raw), []);
});

test('the AI is told to ask, not to write, and gets the work and the criteria', () => {
  const question = 'How is sleep related to marks in Grade 10?';
  for (const [prompt, own, criterion] of [
    [aiPrompt({ ...emptyDraft(), question }), question, 'Độ cụ thể của chủ đề'],
    [aiWorkPrompt('evidence-argument', finished['evidence-argument']), finished['evidence-argument'].texts.claim!, Object.values(lesson.rubric)[0]!.name],
  ] as const) {
    assert.ok(prompt.includes(own) && prompt.includes(criterion));
    assert.match(prompt, /Mỗi lần chỉ hỏi mình một câu/);
    assert.match(prompt, /Không viết bài/);
    assert.match(prompt, /Không hỏi tên, trường, số điện thoại/);
  }
});
