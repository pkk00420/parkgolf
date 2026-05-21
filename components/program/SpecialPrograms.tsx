import { specialPrograms } from '@/data/programs';
import SectionTitle from '@/components/ui/SectionTitle';
import Link from 'next/link';

export default function SpecialPrograms() {
  return (
    <section id="special" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="특별 프로그램"
          title="일반 수업 그 이상의<br/><span class='text-brand-green'>특별한 경험</span>"
          subtitle="방학 캠프, 전국 대회, 가족 교실 등 특별한 순간들이 아이들의 소중한 추억이 됩니다."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialPrograms.map((prog) => (
            <div
              key={prog.id}
              className="group bg-brand-cream rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* 헤더 */}
              <div
                className={`p-6 ${
                  prog.color === 'brand-blue' ? 'bg-brand-blue' :
                  prog.color === 'brand-orange' ? 'bg-brand-orange' :
                  'bg-brand-green'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{prog.icon}</span>
                  <div>
                    <h3 className="text-white font-black leading-tight">{prog.title}</h3>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    📅 {prog.period}
                  </span>
                  <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    👦 {prog.target}
                  </span>
                </div>
              </div>

              {/* 본문 */}
              <div className="p-6">
                <p className="text-brand-gray text-sm leading-relaxed mb-5">{prog.description}</p>

                <ul className="space-y-2.5 mb-6">
                  {prog.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-brand-dark">
                      <span
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          prog.color === 'brand-blue' ? 'bg-brand-blue' :
                          prog.color === 'brand-orange' ? 'bg-brand-orange' :
                          'bg-brand-green'
                        }`}
                      />
                      {h}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/branch#trial-form"
                  className={`w-full text-center block text-white font-bold py-3 rounded-xl text-sm transition-all duration-200 hover:opacity-90 ${
                    prog.color === 'brand-blue' ? 'bg-brand-blue' :
                    prog.color === 'brand-orange' ? 'bg-brand-orange' :
                    'bg-brand-green'
                  }`}
                >
                  참가 문의하기
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
