import Image from 'next/image';

export default function CeoMessage() {
  return (
    <section className="py-20 md:py-24 bg-brand-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            CEO 인사말
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark">
            대표이사 인사말
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* 사진 */}
            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              <div className="relative w-40 h-40 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/images/ceo.jpeg"
                  alt="대표이사 박옥희"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-center">
                <p className="font-black text-brand-dark">박옥희</p>
                <p className="text-brand-gray text-sm">유아파크골프 대표이사</p>
              </div>
            </div>

            {/* 메시지 */}
            <div className="flex-1">
              <div className="relative mb-6">
                <span className="text-8xl text-brand-green/15 font-serif leading-none absolute -top-4 -left-2">"</span>
                <p className="text-lg text-brand-dark leading-relaxed font-medium relative z-10 pt-4">
                  안녕하십니까. 유아파크골프 대표이사 박옥희입니다.
                </p>
              </div>

              <div className="space-y-4 text-brand-gray leading-relaxed">
                <p>
                  저는 지난 30여 년 동안 창의력 교육을 시작으로 아이들의 성장과 가능성을 키우는 교육사업의 한 길을 걸어왔습니다.
                  그리고 오랜 교육 현장의 경험 속에서 아이들에게 꼭 필요한 교육이 무엇인지 끊임없이 고민해왔습니다.
                  그 과정 가운데 만나게 된 것이 바로 '유아파크골프'입니다.
                </p>
                <p>
                  유아파크골프는 단순한 스포츠 활동이 아닙니다.
                  아이들 안에 잠재되어 있는 무한한 가능성을 발견하고 스스로 도전하며 성취감을 경험하게 하는 교육입니다.
                  또한 신체 활동은 물론 정서적 안정과 집중력, 목표의식, 배려와 질서까지 함께 배울 수 있는 매우 가치 있는 프로그램이라 확신합니다.
                </p>
                <p>
                  특히 파크골프는 아이들만의 운동이 아닌 부모와 조부모까지 함께 즐길 수 있는 세대공감 스포츠로,
                  가족의 행복과 건강한 공동체 문화를 만들어갈 수 있다는 점에서 더욱 큰 의미를 가지고 있습니다.
                </p>
                <p>
                  미래를 살아갈 우리 아이들에게 필요한 것은 경쟁만이 아닌 함께 살아가는 힘이라고 생각합니다.
                  유아파크골프는 아이들에게 건강한 신체와 바른 인성, 그리고 서로를 존중하며 함께 성장하는 기쁨을 자연스럽게 경험하게 해줄 것입니다.
                </p>
                <p>
                  앞으로도 아이들의 밝은 미래와 행복한 성장을 위해 끊임없이 연구하고 노력하겠습니다.
                  감사합니다.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-4">
                <div>
                  <p className="font-black text-brand-dark text-lg">박옥희</p>
                  <p className="text-brand-gray text-sm">유아파크골프 대표이사 배상</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
