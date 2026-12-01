'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useState, type ReactNode } from 'react';

const NAV_ITEMS = [{ href: '/', label: 'Posts' }] as const;

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <ul className='space-y-1'>
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={`block rounded-md px-3 py-2 text-sm font-medium ${
                active ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <div className='min-h-screen'>
      <a
        href='#main'
        className='sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:shadow'
      >
        Skip to main content
      </a>

      <aside className='hidden border-r border-slate-200 bg-white p-4 lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col'>
        <p className='px-3 py-2 text-lg font-bold text-indigo-700'>Posts Dashboard</p>
        <nav aria-label='Main' className='mt-4'>
          <NavLinks />
        </nav>
      </aside>

      <header className='sticky top-0 z-30 border-b border-slate-200 bg-white lg:hidden'>
        <div className='flex items-center justify-between px-4 py-3'>
          <p className='text-lg font-bold text-indigo-700'>Posts Dashboard</p>
          <button
            type='button'
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
            className='rounded-md p-2 text-slate-700 hover:bg-slate-100'
          >
            <span className='sr-only'>{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth={2}
              strokeLinecap='round'
              className='h-6 w-6'
            >
              <path d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          </button>
        </div>
        <nav
          id={menuId}
          aria-label='Mobile'
          hidden={!menuOpen}
          className='border-t border-slate-200 p-3'
        >
          <NavLinks onNavigate={() => setMenuOpen(false)} />
        </nav>
      </header>

      <main id='main' tabIndex={-1} className='px-4 py-6 sm:px-6 lg:pl-72 lg:pr-8'>
        <div className='mx-auto max-w-5xl'>{children}</div>
      </main>
    </div>
  );
}
