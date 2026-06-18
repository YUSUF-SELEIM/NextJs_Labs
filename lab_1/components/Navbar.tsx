'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="bg-white shadow-md p-4 flex gap-6 items-center">
      <Link href="/" className={pathname === '/' ? 'font-bold' : ''}>
        Products
      </Link>
      <Link href="/admin" className={pathname === '/admin' ? 'font-bold' : ''}>
        Admin
      </Link>
      <Link href="/quotes" className={pathname === '/quotes' ? 'font-bold' : ''}>
        Quotes
      </Link>
    </nav>
  );
}