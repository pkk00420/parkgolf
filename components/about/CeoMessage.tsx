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
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                  alt="대표이사"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-center">
                <p className="font-black text-brand-dark">이진호</p>
                <p className="text-brand-gray text-sm">어린이파크골프 대표이사</p>
              </div>
            </div>

            {/* 메시지 */}
            <div className="flex-1">
              <div className="relative mb-6">
                <span className="text-8xl text-brand-green/15 font-serif leading-none absolute -top-4 -left-2">"</span>
                <p className="text-lg text-brand-dark leading-relaxed font-medium relative z-10 pt-4">
                  안녕하세요, 어린이파크골프 대표이사 이진호입니다.
                </p>
              </div>

              <div className="space-y-4 text-brand-gray leading-relaxed">
                <p>
                  저는 두 아이의 아버지로서, 항상 아이들이 자연 속에서 건강하게 뛰어놀며 배울 수 있는 공간을 꿈꿔왔습니다. 2018년 첫 교실을 시작할 때부터 지금까지, 그 초심은 변하지 않았습니다.
                </p>
                <p>
                  파크골프는 단순한 스포츠가 아닙니다. 아이들은 클럽을 잡으며 집중력을 키우고, 코스를 걸으며 자연을 사랑하고, 친구들과 함께 경쟁하며 페어플레이를 배웁니다. 이 모든 과정이 아이들의 전인적 성장으로 이어집니다.
                </p>
                <p>
                  앞으로도 어린이파크골프는 안전하고 즐거우며 의미 있는 교육 환경을 만들기 위해 끊임없이 노력하겠습니다. 우리 아이들의 밝은 미래를 위해 학부모님들과 함께 걸어가겠습니다.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center gap-4">
                <div>
                  <p className="font-black text-brand-dark text-lg">이진호</p>
                  <p className="text-brand-gray text-sm">어린이파크골프 대표이사 / 창업자</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
