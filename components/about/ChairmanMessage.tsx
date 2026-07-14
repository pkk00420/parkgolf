import Image from 'next/image';

export default function ChairmanMessage() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-brand-orange/10 text-brand-orange text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            이사장 인사말
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark">
            이사장 인사말
          </h2>
        </div>

        <div className="bg-brand-cream rounded-3xl p-8 md:p-12 shadow-sm">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* 사진 */}
            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              <div className="relative w-40 h-40 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/chairman.jpg"
                  alt="이사장 유대석"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-center">
                <p className="font-black text-brand-dark">유대석</p>
                <p className="text-brand-gray text-sm">대한인성교육연구원 이사장</p>
              </div>
            </div>

            {/* 메시지 */}
            <div className="flex-1">
              <div className="relative mb-6">
                <span className="text-8xl text-brand-orange/15 font-serif leading-none absolute -top-4 -left-2">"</span>
                <p className="text-lg text-brand-dark leading-relaxed font-medium relative z-10 pt-4">
                  아이의 인성이 미래의 힘이다.
                </p>
              </div>

              <div className="space-y-4 text-brand-gray leading-relaxed">
                <p>
                  안녕하십니까. 대한인성교육연구원을 찾아주신 여러분께 진심으로 감사드립니다.
                </p>
                <p>
                  대한인성교육연구원은 유아파크골프 교육 프로그램을 개발하여 아이들이 놀이를 통해
                  인성과 체력을 함께 키울 수 있는 새로운 교육문화를 만들어가고 있습니다.
                </p>
                <p>
                  유아파크골프는 단순한 스포츠가 아닙니다. 질서와 예절, 집중력과 배려, 도전정신과
                  협동심을 자연스럽게 익히는 생활 속 인성교육입니다. 또한 신체활동을 통해 건강한
                  성장과 정서 발달을 돕는 미래형 교육 콘텐츠입니다.
                </p>
                <p>
                  우리 연구원은 전국 지사와 유치원·어린이집이 함께 성장하는 교육 네트워크를 구축하여
                  보다 많은 아이들이 양질의 교육을 받을 수 있도록 최선을 다하고 있습니다. 앞으로도
                  교육 콘텐츠를 지속적으로 개발하고, 현장 중심의 지원과 체계적인 운영을 통해
                  대한민국 유아교육의 새로운 기준을 만들어 가겠습니다.
                </p>
                <p>
                  대한인성교육연구원은 언제나 아이가 행복한 교육, 교사가 만족하는 교육, 학부모가
                  신뢰하는 교육을 위해 끊임없이 연구하고 실천하겠습니다.
                </p>
                <p>
                  여러분의 따뜻한 관심과 성원을 부탁드립니다. 감사합니다.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 flex items-center gap-4">
                <div>
                  <p className="font-black text-brand-dark text-lg">유대석</p>
                  <p className="text-brand-gray text-sm">대한인성교육연구원 이사장 배상</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
