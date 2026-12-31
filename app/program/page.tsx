import type { Metadata } from 'next';
import CurriculumTabs from '@/components/program/CurriculumTabs';
import KidsAgePrograms from '@/components/program/KidsAgePrograms';
import AgeClassCards from '@/components/program/AgeClassCards';
import InstructorGrid from '@/components/program/InstructorGrid';
import EquipmentSection from '@/components/program/EquipmentSection';
import SpecialPrograms from '@/components/program/SpecialPrograms';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '교육 프로그램',
  description: '어린이파크골프의 단계별 커리큘럼, 연령별 클래스, 강사 소개, 교구 및 특별 프로그램을 안내합니다.',
};

export default function ProgramPage() {
  return (
    <>
      {/* 페이지 히어로 */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-brand-green to-brand-green-dark text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full border-2 border-white" />
          <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full border border-white" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block bg-white/20 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            교육 프로그램
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            체계적인 교육 커리큘럼
          </h1>
          <p className="text-white/80 text-xl max-w-2xl">
            연령별 발달 단계에 맞춘 3단계 커리큘럼으로 모든 아이가 즐겁게 성장합니다.
          </p>

          {/* 빠른 네비게이션 */}
          <div className="flex flex-wrap gap-3 mt-8">
            {[
              { href: '#kids-age', label: '유아 연령별 수업' },
              { href: '#curriculum', label: '커리큘럼' },
              { href: '#age-class', label: '연령별 클래스' },
              { href: '#instructors', label: '강사 소개' },
              { href: '#special', label: '특별 프로그램' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <KidsAgePrograms />
      <CurriculumTabs />
      <AgeClassCards />
      <InstructorGrid />
      <EquipmentSection />
      <SpecialPrograms />

      {/* CTA 배너 */}
      <section className="py-16 bg-brand-orange text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-black mb-3">
            프로그램이 마음에 드셨나요?
          </h2>
          <p className="text-white/80 mb-8">첫 수업은 무료입니다. 지금 바로 신청해보세요!</p>
          <Link
            href="/branch#trial-form"
            className="inline-flex items-center gap-2 bg-white text-brand-orange font-black px-8 py-4 rounded-full hover:bg-gray-50 transition-all duration-200 text-lg shadow-lg"
          >
            무료 체험 신청하기 →
          </Link>
        </div>
      </section>
    </>
  );
}
