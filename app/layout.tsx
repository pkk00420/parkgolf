import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BGMProvider from '@/components/layout/BGMProvider';

export const metadata: Metadata = {
  title: {
    default: '어린이 파크골프 | 자연에서 배우는 스포츠 교육',
    template: '%s | 어린이 파크골프',
  },
  description:
    '전국 가맹점 운영 중인 어린이 파크골프 교육 프랜차이즈. 안전하고 즐거운 커리큘럼으로 아이들의 건강한 성장을 응원합니다. 무료 체험 수업 신청 가능.',
  keywords: ['파크골프', '어린이 파크골프', '어린이 스포츠', '파크골프 교육', '파크골프 프랜차이즈'],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '어린이 파크골프',
    title: '어린이 파크골프 | 자연에서 배우는 스포츠 교육',
    description:
      '전국 가맹점 운영 중인 어린이 파크골프 교육 프랜차이즈. 안전하고 즐거운 커리큘럼으로 아이들의 건강한 성장을 응원합니다.',
  },
  twitter: {
    card: 'summary_large_image',
    title: '어린이 파크골프 | 자연에서 배우는 스포츠 교육',
    description: '전국 가맹점 운영 중인 어린이 파크골프 교육 프랜차이즈.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <BGMProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </BGMProvider>
      </body>
    </html>
  );
}
