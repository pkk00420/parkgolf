'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';

interface BGMContextValue {
  isPlaying: boolean;
  toggle: () => void;
}

const BGMContext = createContext<BGMContextValue>({ isPlaying: false, toggle: () => {} });

export function useBGM() {
  return useContext(BGMContext);
}

export default function BGMProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio('/bgm/%EC%97%89%EB%8D%A9%EC%9D%B4%20%EB%BB%A5%EC%8A%A4%EC%9C%99.mp3');
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;

    // muted 상태로 재생 시작 → 브라우저 autoplay 정책 우회 → 즉시 unmute
    audio.muted = true;
    audio.play()
      .then(() => {
        audio.muted = false;
        setIsPlaying(true);
      })
      .catch(() => {
        // muted 재생도 차단된 경우 — 첫 클릭 시 재생
        audio.muted = false;
        const handleFirstClick = () => {
          audio.play().then(() => setIsPlaying(true)).catch(() => {});
          document.removeEventListener('click', handleFirstClick);
        };
        document.addEventListener('click', handleFirstClick);
      });

    return () => {
      audio.pause();
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <BGMContext.Provider value={{ isPlaying, toggle }}>
      {children}
    </BGMContext.Provider>
  );
}
