'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useBGM } from '@/components/layout/BGMProvider';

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
  const { isPlaying, toggle } = useBGM();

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

          {/* CTA 버튼 + BGM 버튼 (데스크톱) */}
          <div className="hidden md:flex items-center gap-3">
            {/* BGM 토글 버튼 */}
            <button
              onClick={toggle}
              aria-label={isPlaying ? 'BGM 끄기' : 'BGM 켜기'}
              className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 border ${
                isHome && !scrolled
                  ? 'border-white/40 text-white hover:bg-white/20'
                  : 'border-gray-200 text-brand-gray hover:border-brand-green hover:text-brand-green'
              }`}
            >
              {isPlaying ? (
                <>
                  {/* 재생 중 — 음표 + 펄스 */}
                  <span className="absolute inset-0 rounded-full animate-ping opacity-25 bg-brand-green" />
                  <svg className="w-4 h-4 relative z-10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 9v6h-2V9h2zm4-2v10h-2V7h2zm4 4v4h-2v-4h2zM12 3a9 9 0 100 18A9 9 0 0012 3zm0-2a11 11 0 110 22A11 11 0 0112 1z"/>
                  </svg>
                </>
              ) : (
                /* 멈춤 — 음소거 아이콘 */
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 9v6h-2V9h2zm10.41-5.41l-1.42 1.42A8.96 8.96 0 0121 12a8.96 8.96 0 01-3 6.59l1.42 1.42A10.96 10.96 0 0023 12c0-3.04-1.23-5.79-3.22-7.79zm-2.83 2.83l-1.41 1.41A5.97 5.97 0 0117 12a5.97 5.97 0 01-1.83 4.34l1.41 1.41A7.97 7.97 0 0019 12a7.97 7.97 0 00-2.42-5.58zM3 3L1.59 4.41 6 8.83V9H4v6h2l3 3v-3.17l4.18 4.17C12.79 19.63 12.4 20 12 20c-.87 0-1.68-.24-2.38-.65L8.2 20.77C9.19 21.55 10.55 22 12 22c1.1 0 2.12-.3 3-.8l1.59 1.59L18 21.17l-15-15L3 3zM12 4L9.91 6.09 12 8.18V4z" />
                </svg>
              )}
            </button>
            <Link
              href="/branch#trial-form"
              className="bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
            >
              무료 체험 신청
            </Link>
          </div>

          {/* 모바일: BGM 버튼 + 햄버거 */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={isPlaying ? 'BGM 끄기' : 'BGM 켜기'}
              className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 border ${
                isHome && !scrolled
                  ? 'border-white/40 text-white'
                  : 'border-gray-200 text-brand-gray'
              }`}
            >
              {isPlaying && (
                <span className="absolute inset-0 rounded-full animate-ping opacity-25 bg-brand-green" />
              )}
              {isPlaying ? (
                <svg className="w-4 h-4 relative z-10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 9v6h-2V9h2zm4-2v10h-2V7h2zm4 4v4h-2v-4h2zM12 3a9 9 0 100 18A9 9 0 0012 3zm0-2a11 11 0 110 22A11 11 0 0112 1z"/>
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <line x1="1" y1="1" x2="23" y2="23" />
                  <path d="M9 9v3m0 3v.01M15 9.34V4l-4 4H7a2 2 0 00-2 2v4a2 2 0 002 2h.28M19.07 4.93A10 10 0 0121 12a9.97 9.97 0 01-2.93 7.07M15 15.65A5 5 0 0017 12a4.98 4.98 0 00-.93-2.9" />
                </svg>
              )}
            </button>

          <button
            className={`p-2 rounded-lg ${textColor}`}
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
