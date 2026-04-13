'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const pages = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about-us' },
  { name: 'Tours', href: '/tours' },
  { name: 'Tour Details', href: '/tour-details' },
  { name: 'Booking', href: '/booking' },
  { name: 'Contact', href: '/contact' },
  { name: 'Dashboard', href: '/user-dashboard' },
  { name: 'Admin', href: '/admin' },
  { name: 'Auth', href: '/auth' },
];

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-white via-white to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-950 border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-2xl shadow-lg dark:shadow-xl">
      <div className="flex justify-between items-center px-4 md:px-8 py-3 max-w-7xl mx-auto w-full">
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2 group shrink-0"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
            <span className="text-white font-black text-lg">▲</span>
          </div>
          <span className="text-lg font-black text-slate-900 dark:text-white tracking-tight hidden sm:inline group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
            HorizonTours
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex gap-1 items-center">
          {pages.slice(0, 7).map((page) => {
            const active = isActive(page.href);
            return (
              <Link
                key={page.href}
                href={page.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  active
                    ? 'bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/50'
                }`}
              >
                {page.name}
              </Link>
            );
          })}
        </div>

        {/* Right Side Buttons */}
        <div className="flex gap-2 md:gap-3 items-center shrink-0">
          {/* Mobile Menu Button - show on smaller screens */}
          <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
            <svg className="w-5 h-5 text-slate-600 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Auth Buttons */}
          <Link
            href="/auth"
            className="hidden sm:block px-4 py-2 text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 rounded-lg transition-all"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 md:px-6 py-2 text-sm font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 dark:from-cyan-600 dark:to-blue-700 dark:hover:from-cyan-500 dark:hover:to-blue-600 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent dark:via-cyan-500/30"></div>
    </nav>
  );
}
