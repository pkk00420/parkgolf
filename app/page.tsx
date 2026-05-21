import HeroSlider from '@/components/home/HeroSlider';
import ValueCards from '@/components/home/ValueCards';
import CounterSection from '@/components/home/CounterSection';
import ProgramPreview from '@/components/home/ProgramPreview';
import Testimonials from '@/components/home/Testimonials';
import MediaLogos from '@/components/home/MediaLogos';
import NewsSection from '@/components/home/NewsSection';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ValueCards />
      <CounterSection />
      <ProgramPreview />

      {/* 가맹점 미리보기 */}
      <section className="py-20 md:py-24 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-white/20 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4">
                전국 가맹점 찾기
              </span>
              <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
                우리 동네<br />
                <span className="text-brand-orange">가까운 파크골프 교실</span>
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                전국 87개+ 가맹점에서 운영 중입니다. 가까운 지점을 찾아 바로 무료 체험을 신청해보세요.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/branch"
                  className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-bold px-7 py-3.5 rounded-full transition-all duration-200"
                >
                  가맹점 찾기
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/branch#trial-form"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-7 py-3.5 rounded-full transition-all duration-200 border border-white/20"
                >
                  무료 체험 신청
                </Link>
              </div>
            </div>

            {/* 지역 배지 */}
            <div className="grid grid-cols-4 gap-2">
              {['서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산', '세종', '강원', '충북', '충남', '전북', '전남', '경북', '경남'].map(
                (region) => (
                  <div
                    key={region}
                    className="bg-white/10 hover:bg-white/20 rounded-xl p-3 text-center text-sm font-semibold transition-all duration-200 cursor-pointer"
                  >
                    {region}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <MediaLogos />
      <NewsSection />

      {/* 최하단 듀얼 CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-green to-brand-green-light text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            지금 바로 시작해보세요!
          </h2>
          <p className="text-white/80 text-lg mb-10">
            아이의 첫 파크골프 경험, 어린이파크골프와 함께하세요.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/branch#trial-form"
              className="inline-flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-black text-lg px-10 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 hover:-translate-y-1"
            >
              무료 체험 신청 (학부모)
            </Link>
            <Link
              href="/branch"
              className="inline-flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-white font-black text-lg px-10 py-4 rounded-full border border-white/40 transition-all duration-200 hover:-translate-y-1"
            >
              창업 상담 신청 (가맹점주)
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
