import Image from 'next/image';
import Link from 'next/link';
import SectionTitle from '@/components/ui/SectionTitle';

const classes = [
  {
    age: '유아부',
    range: '5~7세',
    color: 'brand-blue',
    bgColor: 'bg-brand-blue',
    textColor: 'text-brand-blue',
    lightBg: 'bg-brand-blue/5',
    icon: '🐣',
    image: 'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=700&q=80',
    schedule: '화·목 오후 4시 / 토 오전 10시',
    maxStudents: '최대 6명 (소그룹)',
    description:
      '파크골프와 처음 만나는 우리 아기들을 위한 놀이형 입문 클래스. 게임과 미션으로 운동을 사랑하는 아이로 만들어갑니다.',
    highlights: ['소그룹 집중 지도 (최대 6명)', '안전 교구 전용 사용', '놀이형 미션 수업', '학부모 참관 가능'],
  },
  {
    age: '초등저학년',
    range: '8~10세',
    color: 'brand-green',
    bgColor: 'bg-brand-green',
    textColor: 'text-brand-green',
    lightBg: 'bg-brand-green/5',
    icon: '⛳',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=700&q=80',
    schedule: '월·수·금 오후 4시30분',
    maxStudents: '최대 8명',
    description:
      '기초 스윙부터 홀 플레이까지! 체계적인 기초 기술을 쌓아가며 파크골프의 매력에 빠져드는 클래스입니다.',
    highlights: ['기초 스윙 체계적 교육', '홀 플레이 실전 연습', '집중력·예절 교육 병행', '분기별 미니 대회 참가'],
  },
  {
    age: '초등고학년',
    range: '11~13세',
    color: 'brand-orange',
    bgColor: 'bg-brand-orange',
    textColor: 'text-brand-orange',
    lightBg: 'bg-brand-orange/5',
    icon: '🏆',
    image: 'https://images.unsplash.com/photo-1528716321680-815a8cdb8cbe?w=700&q=80',
    schedule: '월·수·금 오후 5시30분 / 주말반',
    maxStudents: '최대 10명',
    description:
      '고급 기술과 전략적 코스 운영을 익히는 심화 클래스. 전국 대회 출전을 목표로 실력을 한 단계 높입니다.',
    highlights: ['고급 스윙 기술 교육', '비디오 분석 피드백', '전국 대회 출전 기회', '리더십·멘탈 트레이닝'],
  },
];

export default function AgeClassCards() {
  return (
    <section id="age-class" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="연령별 클래스"
          title="내 아이에게 딱 맞는<br/><span class='text-brand-green'>맞춤 클래스</span>"
          subtitle="연령과 발달 단계에 맞게 세분화된 클래스로 우리 아이가 가장 빠르게 성장합니다."
        />

        <div className="space-y-8">
          {classes.map((cls, index) => (
            <div
              key={cls.age}
              className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                index % 2 !== 0 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              {/* 이미지 */}
              <div className="relative h-72 md:h-80 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={cls.image}
                  alt={cls.age}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <span className={`${cls.bgColor} text-white font-black px-4 py-2 rounded-full text-sm`}>
                    {cls.icon} {cls.age} · {cls.range}
                  </span>
                </div>
              </div>

              {/* 정보 */}
              <div className={`${cls.lightBg} rounded-2xl p-8`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{cls.icon}</span>
                  <div>
                    <h3 className="text-2xl font-black text-brand-dark">{cls.age}</h3>
                    <span className={`text-sm font-semibold ${cls.textColor}`}>{cls.range}</span>
                  </div>
                </div>

                <p className="text-brand-gray leading-relaxed mb-5 text-sm">{cls.description}</p>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-xs text-brand-gray mb-1">수업 일정</p>
                    <p className="text-sm font-bold text-brand-dark">{cls.schedule}</p>
                  </div>
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-xs text-brand-gray mb-1">정원</p>
                    <p className="text-sm font-bold text-brand-dark">{cls.maxStudents}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {cls.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-brand-dark">
                      <svg className={`w-4 h-4 ${cls.textColor} flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {h}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/branch#trial-form"
                  className={`inline-flex items-center gap-2 ${cls.bgColor} text-white font-bold px-6 py-3 rounded-full text-sm transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5`}
                >
                  무료 체험 신청
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
