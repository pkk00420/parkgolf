'use client';

import { useRef, useEffect, useState } from 'react';

const events = [
  { year: '2018', month: '03', title: '어린이파크골프 1호점 오픈', desc: '서울 강남구에서 첫 교실 시작. 개원 첫 달 수강생 40명 돌파.', icon: '🌱', highlight: false },
  { year: '2019', month: '06', title: '교육부 우수 방과후 프로그램 인증', desc: '교육부로부터 우수 방과후 스포츠 프로그램으로 공식 인증을 받았습니다.', icon: '🏅', highlight: true },
  { year: '2020', month: '01', title: '가맹 사업 시작 — 5개 지점 확장', desc: '프랜차이즈 가맹 사업을 시작하여 전국 5개 지점으로 확대했습니다.', icon: '📍', highlight: false },
  { year: '2021', month: '09', title: '누적 수강생 1,000명 돌파', desc: '3년 만에 누적 수강생 1,000명을 돌파하며 브랜드 신뢰도를 입증했습니다.', icon: '🎉', highlight: true },
  { year: '2022', month: '03', title: '한국파크골프협회 공인 교육원 선정', desc: '한국파크골프협회에서 공인하는 어린이 파크골프 교육 기관으로 선정되었습니다.', icon: '🎖️', highlight: false },
  { year: '2022', month: '09', title: '제1회 전국 어린이 파크골프 대회 개최', desc: '전국 수강생 200명이 참가한 첫 번째 전국 대회를 성공적으로 개최했습니다.', icon: '🏆', highlight: true },
  { year: '2023', month: '06', title: '전국 50개 가맹점 달성', desc: '전국 50개 가맹점 운영으로 지역 사회 스포츠 교육 네트워크를 구축했습니다.', icon: '📈', highlight: false },
  { year: '2024', month: '01', title: '누적 수강생 10,000명 돌파', desc: '6년 만에 누적 수강생 10,000명을 돌파하며 어린이 파크골프 1위 브랜드로 성장했습니다.', icon: '⭐', highlight: true },
];

export default function Timeline() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-idx'));
            setVisibleItems((prev) => new Set([...prev, idx]));
          }
        });
      },
      { threshold: 0.2 }
    );
    refs.current.forEach((ref) => { if (ref) observer.observe(ref); });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            연혁
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark">
            어린이파크골프의 성장 이야기
          </h2>
        </div>

        <div className="relative">
          {/* 중앙 라인 */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-100 -translate-x-1/2 hidden md:block" />

          <div className="space-y-8">
            {events.map((event, index) => {
              const isLeft = index % 2 === 0;
              const visible = visibleItems.has(index);

              return (
                <div
                  key={`${event.year}-${event.month}`}
                  ref={(el) => { refs.current[index] = el; }}
                  data-idx={index}
                  className={`relative flex items-center transition-all duration-700 ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  } ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  {/* 카드 */}
                  <div className={`w-full md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <div
                      className={`bg-white rounded-2xl p-6 shadow-sm border ${
                        event.highlight
                          ? 'border-brand-green/30 bg-brand-green/5'
                          : 'border-gray-100'
                      }`}
                    >
                      <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                        <span className="text-2xl">{event.icon}</span>
                        <div className={isLeft ? 'md:text-right' : ''}>
                          <span className="text-brand-green font-bold text-sm">{event.year}.{event.month}</span>
                          {event.highlight && (
                            <span className="ml-2 text-xs bg-brand-orange/10 text-brand-orange font-bold px-2 py-0.5 rounded">
                              주요 성과
                            </span>
                          )}
                        </div>
                      </div>
                      <h3 className={`font-black text-brand-dark mb-2 ${isLeft ? 'md:text-right' : ''}`}>
                        {event.title}
                      </h3>
                      <p className={`text-brand-gray text-sm leading-relaxed ${isLeft ? 'md:text-right' : ''}`}>
                        {event.desc}
                      </p>
                    </div>
                  </div>

                  {/* 중앙 도트 */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-white border-2 border-brand-green rounded-full items-center justify-center z-10 text-sm">
                    {event.icon}
                  </div>

                  {/* 빈 공간 */}
                  <div className="hidden md:block w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
