import type { Metadata } from 'next';
import BranchMap from '@/components/branch/BranchMap';
import TrialForm from '@/components/branch/TrialForm';

export const metadata: Metadata = {
  title: '가맹점 안내',
  description: '전국 어린이파크골프 가맹점을 찾아보세요. 무료 체험 수업도 신청할 수 있습니다.',
};

export default function BranchPage() {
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
            가맹점 안내
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            전국 가맹점 안내
          </h1>
          <p className="text-white/80 text-xl max-w-2xl">
            전국 87개+ 가맹점에서 어린이파크골프를 만날 수 있습니다.
            가까운 지점을 찾아 무료 체험을 신청해보세요.
          </p>
        </div>
      </section>

      <BranchMap />
      <TrialForm />
    </>
  );
}
