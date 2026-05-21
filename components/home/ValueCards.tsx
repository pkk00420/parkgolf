'use client';

import { useRef, useEffect, useState } from 'react';

const values = [
  {
    icon: '🛡️',
    color: 'brand-green',
    bgColor: 'bg-brand-green/10',
    title: '안전',
    subtitle: 'Safety First',
    description:
      '안전 인증 교구와 전문 안전 교육을 받은 강사진이 항상 함께합니다. 어린이 신체 발달에 최적화된 환경에서 진행됩니다.',
    points: ['ISO 인증 안전 장비', '응급처치 자격 강사', '보험 가입 완료'],
  },
  {
    icon: '🎉',
    color: 'brand-orange',
    bgColor: 'bg-brand-orange/10',
    title: '재미',
    subtitle: 'Fun Learning',
    description:
      '게임과 미션으로 구성된 창의적 수업으로 아이들이 스스로 즐기며 배웁니다. 지루할 틈이 없는 활동 중심 커리큘럼입니다.',
    points: ['게임형 미션 수업', '친구와 함께 성장', '계절별 이벤트'],
  },
  {
    icon: '🌱',
    color: 'brand-blue',
    bgColor: 'bg-brand-blue/10',
    title: '성장',
    subtitle: 'Holistic Growth',
    description:
      '파크골프를 통해 신체 능력뿐 아니라 집중력, 예절, 협동심 등 전인적 성장을 이끌어냅니다.',
    points: ['신체·정서 균형 발달', '예절·집중력 향상', '자신감 UP'],
  },
];

export default function ValueCards() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            핵심 가치
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-4">
            우리가 중요하게 생각하는<br className="hidden md:block" />{' '}
            <span className="text-brand-green">3가지 가치</span>
          </h2>
          <p className="text-brand-gray text-lg max-w-xl mx-auto">
            안전하고 즐겁고 의미 있는 교육 — 어린이파크골프의 모든 프로그램은 이 세 가지를 기반으로 설계됩니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-gray-100 hover:border-transparent transition-all duration-500 hover:-translate-y-2 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: visible ? `${index * 150}ms` : '0ms' }}
            >
              {/* 아이콘 */}
              <div className={`w-16 h-16 ${value.bgColor} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {value.icon}
              </div>

              {/* 타이틀 */}
              <div className="mb-4">
                <h3 className="text-2xl font-black text-brand-dark mb-1">{value.title}</h3>
                <p className={`text-sm font-semibold text-${value.color} uppercase tracking-wider`}>
                  {value.subtitle}
                </p>
              </div>

              {/* 설명 */}
              <p className="text-brand-gray leading-relaxed mb-6 text-sm">{value.description}</p>

              {/* 포인트 */}
              <ul className="space-y-2">
                {value.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-brand-dark">
                    <span className={`w-1.5 h-1.5 rounded-full bg-${value.color} flex-shrink-0`} />
                    {point}
                  </li>
                ))}
              </ul>

              {/* 호버 하이라이트 라인 */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-${value.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
