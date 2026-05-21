'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';

type MediaType = 'image' | 'video';

interface Slide {
  id: number;
  type: MediaType;
  src: string;
  poster?: string;
  alt?: string;
  title: string;
  subtitle: string;
  badge?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    type: 'image',
    src: '/images/1.jpeg',
    alt: '어린이 파크골프 수업',
    badge: '🌿 자연 속 스포츠 교육',
    title: '자연에서 배우는\n어린이 파크골프',
    subtitle: '안전하고 즐거운 스포츠 교육으로\n우리 아이의 건강한 성장을 응원합니다',
  },
  {
    id: 2,
    type: 'image',
    src: '/images/2.jpeg',
    alt: '파크골프 수업 현장',
    badge: '⭐ 전문 강사진',
    title: '전문 강사와 함께하는\n체계적인 커리큘럼',
    subtitle: '연령별 맞춤 프로그램으로\n입문부터 심화까지 단계적으로 배웁니다',
  },
  {
    id: 3,
    type: 'image',
    src: '/images/3.jpeg',
    alt: '전국 가맹점',
    badge: '🏅 전국 가맹점 운영 중',
    title: '전국 어디서나\n가까운 파크골프 교실',
    subtitle: '우리 동네 가맹점을 찾아보세요\n지금 바로 무료 체험을 신청할 수 있습니다',
  },
  {
    id: 4,
    type: 'image',
    src: '/images/4.jpeg',
    alt: '방학 특별 캠프',
    badge: '🎉 방학 특별 캠프',
    title: '즐거운 방학캠프와\n특별 대회 프로그램',
    subtitle: '방학마다 열리는 특별 캠프와 대회로\n아이들의 잠재력을 키워보세요',
  },
];

const AUTOPLAY_INTERVAL = 5000;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 600);
    },
    [isTransitioning]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length);
  }, [current, goTo]);

  // 자동 재생
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(next, AUTOPLAY_INTERVAL);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next, isPaused]);

  // 비디오 자동 재생 처리
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === current) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [current]);

  // 키보드 접근성
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [prev, next]);

  return (
    <section
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="메인 슬라이더"
    >
      {/* 슬라이드들 */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
          aria-hidden={index !== current}
        >
          {/* 미디어 */}
          {slide.type === 'video' ? (
            <video
              ref={(el) => { videoRefs.current[index] = el; }}
              src={slide.src}
              poster={slide.poster}
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <Image
              src={slide.src}
              alt={slide.alt || ''}
              fill
              sizes="100vw"
              className="object-cover"
              priority={index === 0}
            />
          )}

          {/* 그라디언트 오버레이 */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />

          {/* 텍스트 콘텐츠 */}
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div
                className={`max-w-2xl transition-all duration-700 delay-200 ${
                  index === current
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                {slide.badge && (
                  <span className="inline-block bg-brand-orange/90 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-5 backdrop-blur-sm">
                    {slide.badge}
                  </span>
                )}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-5 whitespace-pre-line drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 whitespace-pre-line drop-shadow">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/branch#trial-form"
                    className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-dark text-white font-bold px-7 py-3.5 rounded-full text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  >
                    무료 체험 신청
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-bold px-7 py-3.5 rounded-full text-base transition-all duration-200 backdrop-blur-sm border border-white/30"
                  >
                    브랜드 소개
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* 이전/다음 버튼 */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 border border-white/30 hover:scale-110"
        aria-label="이전 슬라이드"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-200 border border-white/30 hover:scale-110"
        aria-label="다음 슬라이드"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* 하단 도트 + 진행 바 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goTo(index)}
            className={`transition-all duration-300 rounded-full ${
              index === current
                ? 'w-8 h-3 bg-brand-orange'
                : 'w-3 h-3 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`슬라이드 ${index + 1}로 이동`}
          />
        ))}
      </div>

      {/* 슬라이드 카운터 */}
      <div className="absolute bottom-8 right-8 z-30 hidden md:flex items-center gap-2 text-white/70">
        <span className="font-bold text-white text-lg">{String(current + 1).padStart(2, '0')}</span>
        <span className="text-sm">/ {String(slides.length).padStart(2, '0')}</span>
      </div>

      {/* 진행 바 */}
      <div className="absolute bottom-0 left-0 right-0 z-30 h-1 bg-white/20">
        <div
          key={current}
          className="h-full bg-brand-orange"
          style={{
            animation: isPaused ? 'none' : `progressBar ${AUTOPLAY_INTERVAL}ms linear forwards`,
          }}
        />
      </div>

      <style jsx>{`
        @keyframes progressBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

      {/* 스크롤 유도 */}
      <div className="absolute bottom-8 left-8 z-30 hidden md:block animate-bounce">
        <div className="flex flex-col items-center gap-1 text-white/60">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
