'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: '홈' },
  { href: '/about', label: '브랜드 소개' },
  { href: '/program', label: '교육 프로그램' },
  { href: '/branch', label: '가맹점 안내' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerBg =
    isHome && !scrolled
      ? 'bg-transparent'
      : 'bg-white shadow-md';

  const textColor =
    isHome && !scrolled ? 'text-white' : 'text-brand-dark';

  const logoColor =
    isHome && !scrolled ? 'text-white' : 'text-brand-green';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* 로고 */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-brand-green rounded-full flex items-center justify-center">
              <span className="text-white font-black text-sm">PG</span>
            </div>
            <span className={`font-black text-lg ${logoColor} transition-colors duration-300`}>
              어린이파크골프
            </span>
          </Link>

          {/* 데스크톱 네비게이션 */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors duration-200 hover:text-brand-orange ${
                  pathname === item.href
                    ? 'text-brand-orange'
                    : textColor
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA 버튼 (데스크톱) */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/branch#trial-form"
              className="bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
            >
              무료 체험 신청
            </Link>
          </div>

          {/* 모바일 햄버거 */}
          <button
            className={`md:hidden p-2 rounded-lg ${textColor}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴 열기"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`block h-0.5 bg-current transition-all duration-200 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-200 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current transition-all duration-200 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* 모바일 메뉴 */}
      <div
        className={`md:hidden bg-white border-t border-gray-100 transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`py-3 px-4 rounded-lg text-base font-semibold transition-colors duration-200 ${
                pathname === item.href
                  ? 'bg-brand-green/10 text-brand-green'
                  : 'text-brand-dark hover:bg-gray-50'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-2">
            <Link
              href="/branch#trial-form"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center bg-brand-orange text-white font-bold py-3 rounded-full"
            >
              무료 체험 신청
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
