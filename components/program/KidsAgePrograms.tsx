import SectionTitle from '@/components/ui/SectionTitle';

const programs = [
  {
    age: '3~4세',
    title: '오감톡톡 꿈꽁이 파크골프',
    icon: '🌱',
    theme: '오감 놀이',
    accent: 'bg-brand-green',
    text: 'text-brand-green',
    light: 'bg-brand-green/5',
    description: '보고, 듣고, 만지며 공과 클럽에 친해지는 오감 놀이형 파크골프 수업입니다.',
  },
  {
    age: '5세',
    title: '구연동화와 함께하는 파크골프',
    icon: '📖',
    theme: '구연동화',
    accent: 'bg-brand-blue',
    text: 'text-brand-blue',
    light: 'bg-brand-blue/5',
    description: '재미있는 동화 이야기 속 주인공이 되어 미션을 해결하며 파크골프를 배웁니다.',
  },
  {
    age: '6세',
    title: '파크야 놀자',
    icon: '🤝',
    theme: '인성',
    accent: 'bg-brand-orange',
    text: 'text-brand-orange',
    light: 'bg-brand-orange/5',
    description: '차례 지키기, 배려, 응원하기 등 파크골프 놀이를 통해 바른 인성을 키웁니다.',
  },
  {
    age: '7세',
    title: '영어와 함께하는 파크골프',
    icon: '🔤',
    theme: '영어',
    accent: 'bg-brand-green-dark',
    text: 'text-brand-green-dark',
    light: 'bg-brand-green-dark/5',
    description: '쉬운 영어 표현과 함께 파크골프를 즐기며 자연스럽게 영어와 친해집니다.',
  },
];

export default function KidsAgePrograms() {
  return (
    <section id="kids-age" className="py-20 md:py-28 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="유아 연령별 맞춤 수업"
          title="나이에 꼭 맞춘<br/><span class='text-brand-green'>유아 파크골프 프로그램</span>"
          subtitle="3세부터 7세까지, 아이의 발달 단계에 맞춘 주제로 즐겁게 배웁니다."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p) => (
            <div
              key={p.age}
              className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
            >
              <div className={`${p.accent} text-white px-6 py-5`}>
                <p className="text-3xl font-black">{p.age}</p>
                <span className="inline-block mt-2 bg-white/25 text-xs font-bold px-3 py-1 rounded-full">
                  {p.theme}
                </span>
              </div>
              <div className={`${p.light} flex-1 p-6`}>
                <div className="text-4xl mb-3">{p.icon}</div>
                <h3 className={`text-lg font-black mb-3 ${p.text}`}>{p.title}</h3>
                <p className="text-sm text-brand-gray leading-relaxed">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
