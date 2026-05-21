import Image from 'next/image';
import { instructors } from '@/data/instructors';
import SectionTitle from '@/components/ui/SectionTitle';

export default function InstructorGrid() {
  return (
    <section id="instructors" className="py-20 md:py-28 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="강사 소개"
          title="믿을 수 있는<br/><span class='text-brand-green'>전문 강사진</span>"
          subtitle="모든 강사는 파크골프 지도자 자격을 보유하고, 정기 교육을 통해 역량을 지속적으로 향상시킵니다."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor) => (
            <div
              key={instructor.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* 프로필 이미지 */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-black">{instructor.name}</p>
                  <p className="text-white/80 text-sm">{instructor.role}</p>
                </div>
              </div>

              {/* 정보 */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs bg-brand-green/10 text-brand-green font-bold px-3 py-1 rounded-full">
                    {instructor.branch}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {instructor.career.map((c) => (
                    <p key={c} className="text-sm text-brand-gray flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-brand-green flex-shrink-0" />
                      {c}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {instructor.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="text-xs bg-gray-100 text-brand-dark px-2.5 py-1 rounded-lg"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                <p className="text-brand-gray text-sm leading-relaxed italic border-t border-gray-100 pt-4">
                  "{instructor.message}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
