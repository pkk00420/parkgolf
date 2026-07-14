import type { Metadata } from 'next';
import BrandStory from '@/components/about/BrandStory';
import CeoMessage from '@/components/about/CeoMessage';
import ChairmanMessage from '@/components/about/ChairmanMessage';
import Timeline from '@/components/about/Timeline';
import CiBi from '@/components/about/CiBi';

export const metadata: Metadata = {
  title: '브랜드 소개',
  description: '어린이파크골프의 창업 배경, 비전, CEO 인사말, 연혁을 소개합니다.',
};

export default function AboutPage() {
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
            브랜드 소개
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            어린이파크골프 이야기
          </h1>
          <p className="text-white/80 text-xl max-w-2xl">
            아이들이 자연 속에서 건강하게 성장하길 바라는 마음에서 시작된 이야기입니다.
          </p>
        </div>
      </section>

      <BrandStory />
      <ChairmanMessage />
      <CeoMessage />
      <Timeline />
      <CiBi />
    </>
  );
}
