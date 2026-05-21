const mediaItems = [
  { name: 'KBS', label: '방송 보도', year: '2024' },
  { name: 'MBC', label: '교육 특집', year: '2024' },
  { name: '조선일보', label: '헬스&스포츠', year: '2023' },
  { name: '중앙일보', label: '아이와 함께', year: '2024' },
  { name: '한겨레', label: '어린이 스포츠', year: '2023' },
  { name: '스포츠조선', label: '파크골프 특집', year: '2024' },
];

const certifications = [
  { icon: '🏅', text: '교육부 우수 프로그램 인증' },
  { icon: '🎖️', text: '한국파크골프협회 공인 교육원' },
  { icon: '🛡️', text: 'ISO 9001 품질경영시스템 인증' },
  { icon: '⭐', text: '소비자가 뽑은 교육 브랜드 대상' },
];

export default function MediaLogos() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            미디어 & 인증
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-brand-dark">
            언론이 주목하고, 기관이 인증한 브랜드
          </h2>
        </div>

        {/* 미디어 보도 */}
        <div className="mb-12">
          <p className="text-center text-brand-gray text-sm font-semibold uppercase tracking-wider mb-6">
            Media Coverage
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
            {mediaItems.map((media) => (
              <div
                key={media.name}
                className="flex flex-col items-center gap-1 px-5 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 min-w-[100px]"
              >
                <span className="font-black text-xl text-brand-dark">{media.name}</span>
                <span className="text-xs text-brand-gray">{media.label}</span>
                <span className="text-xs text-brand-green font-semibold">{media.year}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 인증 */}
        <div>
          <p className="text-center text-brand-gray text-sm font-semibold uppercase tracking-wider mb-6">
            Certifications & Awards
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.text}
                className="flex flex-col items-center text-center gap-3 p-5 bg-white rounded-xl shadow-sm border border-gray-100"
              >
                <span className="text-3xl">{cert.icon}</span>
                <p className="text-sm font-semibold text-brand-dark leading-snug">{cert.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
