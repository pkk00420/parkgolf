'use client';

import { useState, useEffect, useCallback } from 'react';
import SectionTitle from '@/components/ui/SectionTitle';

const testimonials = [
  {
    id: 1,
    name: '김○○ 어머니',
    child: '초등 2학년 남아',
    location: '서울 강남점',
    rating: 5,
    text: '처음엔 아이가 소극적이었는데 강사님들이 너무 친절하게 이끌어주셔서 지금은 주말마다 먼저 가자고 합니다. 야외 활동이다보니 건강해지는 게 눈에 보여서 정말 만족스러워요.',
    avatar: '👩',
    highlight: '주말마다 먼저 가자고 해요!',
  },
  {
    id: 2,
    name: '박○○ 아버지',
    child: '유아 6세 여아',
    location: '경기 분당점',
    rating: 5,
    text: '유치원생인데도 체계적으로 가르쳐주셔서 놀랐어요. 집중력이 확실히 늘었고 예절 교육까지 함께 해주시니 일석이조네요. 안전 장비도 잘 갖춰져 있어 안심됩니다.',
    avatar: '👨',
    highlight: '집중력과 예절이 함께 성장했어요',
  },
  {
    id: 3,
    name: '이○○ 어머니',
    child: '초등 5학년 남아',
    location: '부산 해운대점',
    rating: 5,
    text: '대회에 나가서 상을 받았을 때 아이 얼굴이 얼마나 뿌듯해하던지요. 파크골프를 통해 자신감이 많이 생겼어요. 선생님들도 아이 눈높이에 맞춰 설명해주셔서 좋습니다.',
    avatar: '👩',
    highlight: '대회에서 상을 받았어요!',
  },
  {
    id: 4,
    name: '최○○ 어머니',
    child: '초등 3학년 쌍둥이',
    location: '대구 수성점',
    rating: 5,
    text: '쌍둥이 둘 다 데리고 다니는데 형제끼리 선의의 경쟁을 하면서 더 빠르게 성장하는 것 같아요. 주변 맘들에게도 적극 추천하고 있습니다.',
    avatar: '👩',
    highlight: '형제가 함께 성장해요',
  },
  {
    id: 5,
    name: '정○○ 아버지',
    child: '초등 4학년 여아',
    location: '인천 송도점',
    rating: 5,
    text: '도심 근처에 이런 야외 스포츠 교육이 있다는 게 너무 좋아요. 아이가 자연 속에서 운동하면서 스트레스도 풀고 건강도 챙기고 있습니다. 강사님들의 열정이 대단해요.',
    avatar: '👨',
    highlight: '자연 속 건강한 스포츠 교육',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [auto, next]);

  const visible = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="학부모 후기"
          title="학부모님들의<br/><span class='text-brand-green'>생생한 이야기</span>"
          subtitle="직접 경험한 학부모님들의 솔직한 후기를 확인해보세요."
        />

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          onMouseEnter={() => setAuto(false)}
          onMouseLeave={() => setAuto(true)}
        >
          {visible.map((t, i) => (
            <div
              key={`${t.id}-${i}`}
              className={`bg-brand-cream rounded-2xl p-7 transition-all duration-500 ${
                i === 0 ? 'md:ring-2 md:ring-brand-green md:shadow-lg' : 'opacity-80'
              }`}
            >
              {/* 별점 */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <svg key={s} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* 하이라이트 */}
              <p className="text-brand-green font-bold text-sm mb-3">"{t.highlight}"</p>

              {/* 본문 */}
              <p className="text-brand-dark text-sm leading-relaxed mb-6">{t.text}</p>

              {/* 프로필 */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <div className="w-10 h-10 bg-brand-green/10 rounded-full flex items-center justify-center text-xl">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-brand-dark text-sm">{t.name}</p>
                  <p className="text-brand-gray text-xs">{t.child} · {t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 도트 */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); setAuto(false); }}
              className={`rounded-full transition-all duration-300 ${
                i === current ? 'w-6 h-2.5 bg-brand-green' : 'w-2.5 h-2.5 bg-gray-300'
              }`}
              aria-label={`후기 ${i + 1}로 이동`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
