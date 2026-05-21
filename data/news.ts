export type NewsType = 'notice' | 'news' | 'event';

export interface NewsItem {
  id: number;
  type: NewsType;
  typeLabel: string;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
}

export const news: NewsItem[] = [
  {
    id: 1,
    type: 'event',
    typeLabel: '이벤트',
    title: '2024 여름 방학 파크골프 캠프 참가자 모집',
    excerpt: '7월 22일 ~ 8월 9일 3주간 진행되는 여름방학 집중 캠프에 참가할 어린이를 모집합니다. 전국 30개 가맹점에서 동시 진행됩니다.',
    date: '2024.06.15',
  },
  {
    id: 2,
    type: 'notice',
    typeLabel: '공지',
    title: '2024년 하반기 신규 가맹점 오픈 안내 (인천·대전·광주)',
    excerpt: '2024년 8월, 인천 연수점·대전 유성점·광주 수완점 3개 신규 가맹점이 오픈합니다. 해당 지역 무료 체험 사전 예약을 받습니다.',
    date: '2024.06.10',
  },
  {
    id: 3,
    type: 'news',
    typeLabel: '뉴스',
    title: '어린이파크골프, 교육부 우수 방과후 프로그램 선정',
    excerpt: '교육부가 주관하는 2024년 우수 방과후 스포츠 교육 프로그램에 선정되었습니다. 전국 초등학교 방과후 수업 도입이 확대될 예정입니다.',
    date: '2024.05.28',
  },
  {
    id: 4,
    type: 'event',
    typeLabel: '이벤트',
    title: '제3회 전국 어린이 파크골프 대회 개최 안내',
    excerpt: '9월 28일 경기도 용인 파크골프장에서 제3회 전국 어린이 파크골프 대회가 개최됩니다. 전 가맹점 수강생이라면 누구나 참가 가능합니다.',
    date: '2024.05.20',
  },
  {
    id: 5,
    type: 'notice',
    typeLabel: '공지',
    title: '수강료 지원 제도 안내 — 스포츠바우처 사용 가능',
    excerpt: '국민체육진흥공단 스포츠바우처 지원 사업에 참여합니다. 저소득층 가정 어린이들은 수강료를 지원받을 수 있습니다.',
    date: '2024.05.10',
  },
];
