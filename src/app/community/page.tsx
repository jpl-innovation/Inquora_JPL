import type { Metadata } from 'next';
import { Community } from '@/components/community/community';
import { InBrowser } from '@/components/ui/browser';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.community.title, description: t.community.lead };

export default function CommunityPage() {
  return (
    <InBrowser tone="coral">
      <Community />
    </InBrowser>
  );
}
