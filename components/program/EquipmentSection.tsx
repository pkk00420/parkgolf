import Image from 'next/image';
import SectionTitle from '@/components/ui/SectionTitle';

const equipment = [
  {
    id: 1,
    icon: '🏌️',
    name: '어린이용 파크골프 클럽',
    description: '성인용 클럽의 70% 크기로 제작된 어린이 전용 클럽. 가볍고 안전한 소재로 만들어 부상 위험을 최소화했습니다.',
    badge: '안전 인증',
    badgeColor: 'bg-brand-green/10 text-brand-green',
  },
  {
    id: 2,
    icon: '⛳',
    name: '파크골프 볼 (어린이용)',
    description: '야외 잔디에서 최적의 성능을 발휘하는 어린이 전용 볼. 탄성이 조절되어 안전하게 사용할 수 있습니다.',
    badge: '협회 공인',
    badgeColor: 'bg-brand-blue/10 text-brand-blue',
  },
  {
    id: 3,
    icon: '🦺',
    name: '안전 보호 장비',
    description: '모든 수강생에게 안전 조끼와 무릎 보호대를 제공합니다. 수업 중 안전이 최우선입니다.',
    badge: 'ISO 인증',
    badgeColor: 'bg-brand-orange/10 text-brand-orange',
  },
  {
    id: 4,
    icon: '🎒',
    name: '개인 교구 가방',
    description: '수강생 전용 교구 가방을 지급합니다. 이름 라벨링으로 개인 교구를 위생적으로 관리합니다.',
    badge: '개인 지급',
    badgeColor: 'bg-brand-green/10 text-brand-green',
  },
  {
    id: 5,
    icon: '📏',
    name: '교육용 타겟 매트',
    description: '실내·실외 연습 모두 가능한 교육용 타겟 매트. 정확성 훈련에 최적화된 교구입니다.',
    badge: '자체 개발',
    badgeColor: 'bg-brand-blue/10 text-brand-blue',
  },
  {
    id: 6,
    icon: '📱',
    name: '스윙 분석 앱',
    description: '스마트폰 카메라로 스윙을 촬영하고 AI가 분석해주는 전용 앱. 심화반 수강생에게 제공됩니다.',
    badge: '심화반 제공',
    badgeColor: 'bg-brand-orange/10 text-brand-orange',
  },
];

export default function EquipmentSection() {
  return (
    <section className="py-20 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="교구 & 장비"
          title="안전하고 체계적인<br/><span class='text-brand-green'>교육 환경</span>"
          subtitle="어린이파크골프는 연령별 맞춤 교구와 안전 장비를 갖추어 최적의 교육 환경을 제공합니다."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipment.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-cream rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-brand-dark text-sm">{item.name}</h3>
                  </div>
                  <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mb-2 ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                  <p className="text-brand-gray text-xs leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
