const colors = [
  { name: 'Grass Green', hex: '#2E7D32', role: '브랜드 메인 — 로고, 헤더, 주요 버튼', bg: 'bg-[#2E7D32]' },
  { name: 'Energy Orange', hex: '#F57C00', role: 'CTA 버튼 — 체험 신청, 강조 포인트', bg: 'bg-[#F57C00]' },
  { name: 'Sky Blue', hex: '#29B6F6', role: '보조 — 아이콘, 일러스트 포인트', bg: 'bg-[#29B6F6]' },
  { name: 'Soft Cream', hex: '#FFF8E1', role: '섹션 배경색', bg: 'bg-[#FFF8E1] border border-gray-200' },
  { name: 'Charcoal', hex: '#424242', role: '본문 텍스트', bg: 'bg-[#424242]' },
];

export default function CiBi() {
  return (
    <section className="py-20 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            CI / BI
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark">
            브랜드 아이덴티티
          </h2>
          <p className="text-brand-gray mt-3 max-w-xl mx-auto">
            "건강한 자연 + 즐거운 어린이 + 신뢰의 브랜드" — 어린이파크골프의 모든 시각 요소는 이 키워드를 기반으로 설계되었습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* 로고 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="font-black text-brand-dark text-lg mb-6">로고</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-brand-green rounded-xl p-8 flex flex-col items-center justify-center gap-2">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <span className="text-brand-green font-black text-lg">PG</span>
                </div>
                <span className="text-white font-black text-sm">어린이파크골프</span>
                <span className="text-white/60 text-xs">Primary (White on Green)</span>
              </div>
              <div className="bg-white border-2 border-gray-100 rounded-xl p-8 flex flex-col items-center justify-center gap-2">
                <div className="w-12 h-12 bg-brand-green rounded-full flex items-center justify-center">
                  <span className="text-white font-black text-lg">PG</span>
                </div>
                <span className="text-brand-green font-black text-sm">어린이파크골프</span>
                <span className="text-brand-gray text-xs">Secondary (Green on White)</span>
              </div>
            </div>
          </div>

          {/* 컬러 팔레트 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="font-black text-brand-dark text-lg mb-6">컬러 팔레트</h3>
            <div className="space-y-3">
              {colors.map((color) => (
                <div key={color.name} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex-shrink-0 ${color.bg}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-brand-dark text-sm">{color.name}</span>
                      <code className="text-xs bg-gray-100 px-2 py-0.5 rounded font-mono text-brand-gray">
                        {color.hex}
                      </code>
                    </div>
                    <p className="text-brand-gray text-xs mt-0.5 truncate">{color.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 타이포그래피 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="font-black text-brand-dark text-lg mb-6">타이포그래피</h3>
            <div className="space-y-6">
              <div>
                <p className="text-xs text-brand-gray font-semibold uppercase tracking-wider mb-3">국문 폰트</p>
                <div className="space-y-2">
                  <p className="text-3xl font-black text-brand-dark">어린이파크골프 헤딩</p>
                  <p className="text-xl font-bold text-brand-dark">중간 크기 서브 헤딩</p>
                  <p className="text-base text-brand-gray">본문용 일반 텍스트 — Noto Sans KR</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-brand-gray font-semibold uppercase tracking-wider mb-3">영문 폰트</p>
                <div className="font-poppins space-y-2">
                  <p className="text-3xl font-black text-brand-dark">Park Golf Heading</p>
                  <p className="text-xl font-semibold text-brand-dark">Subheading Text</p>
                  <p className="text-base text-brand-gray">Body copy — Poppins Regular</p>
                </div>
              </div>
            </div>
          </div>

          {/* 버튼 시스템 */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="font-black text-brand-dark text-lg mb-6">버튼 시스템</h3>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <button className="bg-brand-orange text-white font-bold px-6 py-3 rounded-full text-sm">
                  무료 체험 신청 (Primary CTA)
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="bg-brand-green text-white font-bold px-6 py-3 rounded-full text-sm">
                  창업 상담 신청 (Secondary)
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="border-2 border-brand-green text-brand-green font-bold px-6 py-3 rounded-full text-sm">
                  자세히 보기 (Outline)
                </button>
              </div>
              <p className="text-brand-gray text-xs mt-2">
                모든 버튼은 rounded-full 스타일과 transition-all로 호버 효과를 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
