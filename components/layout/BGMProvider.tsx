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
