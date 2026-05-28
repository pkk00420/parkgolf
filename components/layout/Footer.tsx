import Link from 'next/link';

const navLinks = [
  { href: '/about', label: '브랜드 소개' },
  { href: '/program', label: '교육 프로그램' },
  { href: '/branch', label: '가맹점 안내' },
];

const programLinks = [
  { href: '/program#curriculum', label: '커리큘럼' },
  { href: '/program#age-class', label: '연령별 클래스' },
  { href: '/program#instructors', label: '강사 소개' },
  { href: '/program#special', label: '특별 프로그램' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* 브랜드 */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-green rounded-full flex items-center justify-center">
                <span className="text-white font-black text-sm">PG</span>
              </div>
              <span className="font-black text-lg">어린이파크골프</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              자연에서 배우는 건강한 스포츠 교육으로<br />
              아이들의 밝은 미래를 응원합니다.
            </p>
            <div className="flex gap-3">
              {['📘', '📸', '▶️', '📝'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-white/10 hover:bg-brand-green rounded-full flex items-center justify-center text-sm transition-colors duration-200"
                  aria-label="소셜 미디어"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* 사이트맵 */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/40 mb-4">
              사이트맵
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 프로그램 */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/40 mb-4">
              프로그램
            </h4>
            <ul className="space-y-2">
              {programLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 고객센터 */}
          <div>
            {/*<h4 className="font-bold text-sm uppercase tracking-wider text-white/40 mb-4">*/}
            {/*  고객센터*/}
            {/*</h4>*/}
            <div className="space-y-3">
              <div>
                <p className="text-2xl font-black text-brand-orange">511-0000</p>
                <p className="text-white/50 text-xs mt-1">평일 09:00 ~ 18:00 (주말·공휴일 휴무)</p>
              </div>
              <div className="text-sm text-white/60 space-y-1">
                <p>pok0420@daum.net</p>
                <p>광주광역시 서구 동림2지구길5 1층</p>
                <p>사업자등록번호 601-32-10113</p>
              </div>
              <Link
                href="/branch#trial-form"
                className="inline-block bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-200 mt-2"
              >
                무료 체험 신청 →
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2024 어린이파크골프. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['이용약관', '개인정보처리방침', '사업자정보'].map((text) => (
              <a
                key={text}
                href="#"
                className="text-white/40 hover:text-white/70 text-sm transition-colors duration-200"
              >
                {text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
