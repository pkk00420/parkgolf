'use client';

import { useState } from 'react';
import { curricula } from '@/data/programs';

export default function CurriculumTabs() {
  const [active, setActive] = useState<'beginner' | 'basic' | 'advanced'>('beginner');
  const curr = curricula.find((c) => c.level === active)!;

  const tabColors = {
    beginner: { active: 'bg-brand-blue text-white', dot: 'bg-brand-blue' },
    basic: { active: 'bg-brand-green text-white', dot: 'bg-brand-green' },
    advanced: { active: 'bg-brand-orange text-white', dot: 'bg-brand-orange' },
  };

  return (
    <section id="curriculum" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            커리큘럼
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-4">
            단계별 체계적인 커리큘럼
          </h2>
          <p className="text-brand-gray text-lg max-w-2xl mx-auto">
            어린이의 연령과 실력에 맞게 설계된 3단계 커리큘럼으로 누구나 즐겁게 성장할 수 있습니다.
          </p>
        </div>

        {/* 탭 */}
        <div className="flex justify-center mb-10">
          <div className="flex bg-gray-100 rounded-2xl p-1.5 gap-1">
            {curricula.map((c) => (
              <button
                key={c.level}
                onClick={() => setActive(c.level)}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                  active === c.level
                    ? tabColors[c.level].active + ' shadow-md'
                    : 'text-brand-gray hover:text-brand-dark'
                }`}
              >
                {c.label} <span className="hidden md:inline text-xs opacity-80">({c.targetAge})</span>
              </button>
            ))}
          </div>
        </div>

        {/* 콘텐츠 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 기본 정보 */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-brand-cream rounded-2xl p-6">
              <h3 className="font-black text-brand-dark text-xl mb-4">{curr.label} 과정</h3>
              <p className="text-brand-gray text-sm leading-relaxed mb-5">{curr.description}</p>

              <div className="space-y-3">
                {[
                  { label: '대상', value: curr.targetAge },
                  { label: '기간', value: curr.duration },
                  { label: '수업', value: curr.sessions },
                  { label: '수강료', value: curr.fee },
                ].map((info) => (
                  <div key={info.label} className="flex items-center justify-between py-2 border-b border-white">
                    <span className="text-brand-gray text-sm">{info.label}</span>
                    <span className="font-bold text-brand-dark text-sm">{info.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 수업 내용 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 h-full">
              <h4 className="font-black text-brand-dark mb-5 flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${tabColors[active].dot}`} />
                수업 내용
              </h4>
              <ul className="space-y-3">
                {curr.topics.map((topic, i) => (
                  <li key={topic} className="flex items-start gap-3">
                    <span className={`w-6 h-6 rounded-full ${tabColors[active].dot} text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold`}>
                      {i + 1}
                    </span>
                    <span className="text-brand-dark text-sm">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 수료 후 결과 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 h-full">
              <h4 className="font-black text-brand-dark mb-5 flex items-center gap-2">
                <span className="text-xl">🎯</span>
                수료 후 성과
              </h4>
              <ul className="space-y-4">
                {curr.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-brand-dark text-sm">{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-gray-100">
                <a
                  href="/branch#trial-form"
                  className={`w-full text-center block text-white font-bold py-3.5 rounded-xl transition-all duration-200 ${
                    active === 'beginner' ? 'bg-brand-blue hover:opacity-90' :
                    active === 'basic' ? 'bg-brand-green hover:opacity-90' :
                    'bg-brand-orange hover:opacity-90'
                  }`}
                >
                  {curr.label} 과정 체험 신청
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
