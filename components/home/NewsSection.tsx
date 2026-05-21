import Link from 'next/link';
import { news } from '@/data/news';
import SectionTitle from '@/components/ui/SectionTitle';

export default function NewsSection() {
  const latest = news.slice(0, 3);

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="inline-block bg-brand-green/10 text-brand-green text-sm font-bold px-4 py-1.5 rounded-full mb-4">
              공지 & 뉴스
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-brand-dark">
              최신 소식
            </h2>
          </div>
          <Link
            href="/news"
            className="hidden md:flex items-center gap-1 text-brand-green font-semibold hover:gap-2 transition-all duration-200 text-sm"
          >
            전체 보기
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latest.map((item, index) => (
            <article
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      item.type === 'notice'
                        ? 'bg-brand-orange/10 text-brand-orange'
                        : item.type === 'news'
                        ? 'bg-brand-green/10 text-brand-green'
                        : 'bg-brand-blue/10 text-brand-blue'
                    }`}
                  >
                    {item.typeLabel}
                  </span>
                  {index === 0 && (
                    <span className="text-xs font-bold bg-red-50 text-red-500 px-2 py-0.5 rounded">NEW</span>
                  )}
                </div>

                <h3 className="font-bold text-brand-dark leading-snug mb-3 group-hover:text-brand-green transition-colors duration-200 line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-brand-gray text-sm leading-relaxed mb-4 line-clamp-2">
                  {item.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <time className="text-brand-gray text-xs">{item.date}</time>
                  <span className="text-brand-green text-sm font-semibold group-hover:gap-1 flex items-center gap-0.5 transition-all">
                    읽기
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
