import Image from 'next/image';

const stories = [
  {
    image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80',
    alt: '파크골프 창업 배경',
    badge: '창업 배경',
    title: '아이들에게 자연 속 스포츠를',
    text: '2018년, 두 아이를 키우던 한 아버지가 "우리 아이들이 안전하게 즐길 수 있는 야외 스포츠 교육이 없다"는 생각에서 어린이파크골프가 시작되었습니다. 스크린과 실내에서 벗어나 아이들이 자연에서 뛰어놀며 스포츠를 배울 수 있는 공간을 만들고자 했습니다.',
    reversed: false,
  },
  {
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    alt: '비전과 미션',
    badge: '비전 & 미션',
    title: '모든 아이에게 스포츠의 기쁨을',
    text: '어린이파크골프의 비전은 "스포츠로 행복한 어린이, 건강한 사회"입니다. 경제적 배경에 관계없이 모든 아이들이 양질의 스포츠 교육을 받을 수 있도록 스포츠바우처 지원을 적극 활용하며, 지역 사회와 함께 성장하는 브랜드를 지향합니다.',
    reversed: true,
  },
];

export default function BrandStory() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {stories.map((story) => (
          <div
            key={story.badge}
            className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
              story.reversed ? 'md:[&>*:first-child]:order-2' : ''
            }`}
          >
            <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={story.image}
                alt={story.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
                {story.badge}
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-brand-dark mb-5 leading-snug">
                {story.title}
              </h3>
              <p className="text-brand-gray leading-relaxed text-base">{story.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
