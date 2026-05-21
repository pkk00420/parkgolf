import Link from 'next/link';
import Image from 'next/image';
import SectionTitle from '@/components/ui/SectionTitle';

const programs = [
  {
    age: '유아부',
    ageRange: '5~7세',
    color: 'brand-blue',
    bgColor: 'bg-brand-blue',
    lightBg: 'bg-brand-blue/10',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
    icon: '🐣',
    description: '놀이처럼 즐기는 파크골프 입문. 기초 운동 능력과 협동심을 키웁니다.',
    features: ['안전 교구 사용', '게임형 활동', '사회성 발달'],
    badge: '입문',
  },
  {
    age: '초등저학년',
    ageRange: '8~10세',
    color: 'brand-green',
    bgColor: 'bg-brand-green',
    lightBg: 'bg-brand-green/10',
    image: 'https://images.unsplash.com/photo-1560089000-7433a4ebbd64?w=600&q=80',
    icon: '⛳',
    description: '기초 스윙과 코스 매너 학습. 집중력과 정확성을 단계적으로 향상시킵니다.',
    features: ['기초 스윙 교육', '코스 매너', '집중력 향상'],
    badge: '기초',
  },
  {
    age: '초등고학년',
    ageRange: '11~13세',
    color: 'brand-orange',
    bgColor: 'bg-brand-orange',
    lightBg: 'bg-brand-orange/10',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80',
    icon: '🏆',
    description: '전략적 코스 플레이와 대회 준비. 목표 설정과 자기관리 능력을 기릅니다.',
    features: ['고급 기술 습득', '대회 참가 기회', '리더십 교육'],
    badge: '심화',
  },
];

export default function ProgramPreview() {
  return (
    <section className="py-20 md:py-28 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="교육 프로그램"
          title="우리 아이 나이에 맞는<br/><span class='text-brand-green'>맞춤형 클래스</span>"
          subtitle="연령별 발달 단계에 맞춘 체계적인 커리큘럼으로 아이들이 즐겁게 성장합니다."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={program.age}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* 이미지 */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.age}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`${program.bgColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                    {program.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-3xl">{program.icon}</div>
              </div>

              {/* 콘텐츠 */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-black text-brand-dark">{program.age}</h3>
                  <span className={`text-sm font-semibold text-${program.color} ${program.lightBg} px-3 py-1 rounded-full`}>
                    {program.ageRange}
                  </span>
                </div>
                <p className="text-brand-gray text-sm leading-relaxed mb-5">{program.description}</p>

                <ul className="space-y-2 mb-6">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-brand-dark">
                      <svg className={`w-4 h-4 text-${program.color} flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/program"
                  className={`w-full text-center block ${program.bgColor} hover:opacity-90 text-white font-bold py-3 rounded-xl transition-all duration-200`}
                >
                  자세히 보기
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/program"
            className="inline-flex items-center gap-2 border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white font-bold px-8 py-3.5 rounded-full transition-all duration-200"
          >
            전체 프로그램 보기
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
