'use client';

import { useRef, useEffect, useState } from 'react';

const stats = [
  { value: 12500, suffix: '+', label: '누적 수강생', icon: '👧', unit: '명' },
  { value: 87, suffix: '+', label: '전국 가맹점', icon: '📍', unit: '개' },
  { value: 210, suffix: '+', label: '전문 강사', icon: '🎓', unit: '명' },
  { value: 98, suffix: '%', label: '학부모 만족도', icon: '⭐', unit: '' },
];

function useCounter(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, active]);
  return count;
}

function StatItem({ stat, active }: { stat: typeof stats[0]; active: boolean }) {
  const count = useCounter(stat.value, 2000, active);
  return (
    <div className="text-center group">
      <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
        {stat.icon}
      </div>
      <div className="flex items-end justify-center gap-1 mb-2">
        <span className="text-4xl md:text-5xl font-black text-white tabular-nums">
          {count.toLocaleString()}
        </span>
        <span className="text-2xl font-black text-brand-orange mb-1">
          {stat.unit}{stat.suffix}
        </span>
      </div>
      <p className="text-white/70 font-medium">{stat.label}</p>
    </div>
  );
}

export default function CounterSection() {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-20 md:py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #388E3C 100%)',
      }}
    >
      {/* 배경 패턴 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full border-2 border-white" />
        <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full border-2 border-white" />
        <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full border border-white" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-white/20 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            숫자로 보는 어린이파크골프
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            믿을 수 있는 브랜드,<br />
            <span className="text-brand-orange">숫자가 증명합니다</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}
