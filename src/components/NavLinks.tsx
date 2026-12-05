'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/#work', label: 'Work' },
  { href: '/blog', label: 'Writing' },
  { href: '/notes', label: 'Notes' },
  { href: '/research', label: 'Research' },
  { href: '/#contact', label: 'Contact' },
];

export function NavLinks({ hidden }: { hidden: string[] }) {
  const pathname = usePathname();
  return (
    <>
      {links.filter((l) => !hidden.includes(l.href)).map(({ href, label }) => {
        const current = !href.startsWith('/#') && pathname.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={current ? 'page' : undefined}>
            {label}
          </Link>
        );
      })}
    </>
  );
}
