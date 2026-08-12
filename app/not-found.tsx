import { PageShell } from '@/components/system/PageShell';

export const metadata = { title: 'Not found' };

/**
 * The 404.
 *
 * Given the same investment as the homepage, because it is the page most likely
 * to be seen at the worst moment. The copy admits the mistake and points at a
 * door rather than apologising.
 */
export default function NotFound() {
  return (
    <PageShell
      index="—"
      eyebrow="No such room"
      title="This door does not open onto anything."
      lede="The page you were looking for has moved, or was never built. Nothing is lost — everything we make is a click away below."
      links={[
        { label: 'Home', href: '/' },
        { label: 'Collections', href: '/collections' },
        { label: 'Rooms', href: '/rooms' },
        { label: 'Journal', href: '/journal' },
      ]}
    />
  );
}
