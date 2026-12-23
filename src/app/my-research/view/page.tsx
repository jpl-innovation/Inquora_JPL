import type { Metadata } from 'next';
import { ProfileView } from '@/components/research/profile-view';
import { InBrowser } from '@/components/ui/browser';

export const metadata: Metadata = { title: 'Inquiry Profile' };

export default function ViewPage() {
  return (
    <InBrowser tone="mint">
      <ProfileView />
    </InBrowser>
  );
}
