export interface Curriculum {
  level: 'beginner' | 'basic' | 'advanced';
  label: string;
  color: string;
  targetAge: string;
  duration: string;
  sessions: string;
  fee: string;
  description: string;
  topics: string[];
  outcomes: string[];
}

export const curricula: Curriculum[] = [
  {
    level: 'beginner',
    label: '입문',
    color: 'brand-blue',
    targetAge: '5~7세 (유아부)',
    duration: '3개월',
    sessions: '주 2회, 50분',
    fee: '월 80,000원',
    description:
      '처음 파크골프를 접하는 유아들을 위한 놀이형 입문 과정입니다. 기초 운동 능력과 스포츠 예절을 재미있게 익힙니다.',
    topics: [
      '파크골프 기본 용어 알기',
      '클럽 잡는 법과 기초 자세',
      '퍼팅 기초 (짧은 거리)',
      '안전 규칙과 코스 매너',
      '협동 게임과 팀 활동',
      '개인 발표회 (수료식)',
    ],
    outcomes: [
      '기초 운동 능력 향상',
      '스포츠 예절 및 규칙 이해',
      '또래 친구들과의 협동심',
      '자연 친화적 태도',
    ],
  },
  {
    level: 'basic',
    label: '기초',
    color: 'brand-green',
    targetAge: '8~10세 (초등저학년)',
    duration: '4개월',
    sessions: '주 2회, 60분',
    fee: '월 90,000원',
    description:
      '기초 스윙 기술과 코스 운영 방법을 체계적으로 배우는 과정입니다. 집중력과 정확성을 단계적으로 향상시킵니다.',
    topics: [
      '스윙 메커니즘 이해',
      '드라이브 & 어프로치 기초',
      '퍼팅 거리 조절',
      '홀 플레이 전략',
      '스코어 기록 방법',
      '미니 대회 참가',
    ],
    outcomes: [
      '기초~중급 스윙 기술 습득',
      '집중력 및 정확성 향상',
      '경쟁과 페어플레이 정신',
      '자기 조절 능력',
    ],
  },
  {
    level: 'advanced',
    label: '심화',
    color: 'brand-orange',
    targetAge: '11~13세 (초등고학년)',
    duration: '6개월',
    sessions: '주 3회, 70분',
    fee: '월 110,000원',
    description:
      '고급 기술과 전략적 코스 플레이를 익히는 심화 과정입니다. 대회 출전을 목표로 실전 위주의 훈련을 진행합니다.',
    topics: [
      '고급 스윙 기술 (드로우/페이드)',
      '코스 매니지먼트',
      '멘탈 트레이닝',
      '비디오 분석 피드백',
      '전국 대회 출전 준비',
      '리더십과 후배 지도',
    ],
    outcomes: [
      '대회 수준 기술 습득',
      '전략적 사고력 개발',
      '리더십과 자신감',
      '스포츠맨십 완성',
    ],
  },
];

export interface SpecialProgram {
  id: number;
  icon: string;
  title: string;
  period: string;
  target: string;
  description: string;
  highlights: string[];
  color: string;
}

export const specialPrograms: SpecialProgram[] = [
  {
    id: 1,
    icon: '🏕️',
    title: '여름·겨울 방학 캠프',
    period: '방학 기간 (3주)',
    target: '5~13세 전체',
    description:
      '자연 속에서 파크골프와 다양한 활동을 함께 즐기는 집중 캠프. 친구들과 함께 특별한 방학을 만들어보세요.',
    highlights: ['오전 파크골프 수업', '오후 자연 탐험 활동', '캠프파이어 & 친목 행사', '수료증 + 기념품'],
    color: 'brand-blue',
  },
  {
    id: 2,
    icon: '🏆',
    title: '전국 어린이 파크골프 대회',
    period: '매년 9월',
    target: '기초~심화 수료생',
    description:
      '전국 가맹점 수강생이 한자리에 모여 실력을 겨루는 연례 대회. 도전과 성취의 특별한 경험을 선사합니다.',
    highlights: ['연령별 부문 경쟁', '최우수상·우수상 시상', '전국 친구들과 교류', '학부모 참관 허용'],
    color: 'brand-orange',
  },
  {
    id: 3,
    icon: '👨‍👩‍👧‍👦',
    title: '가족 파크골프 교실',
    period: '매월 셋째 주 토요일',
    target: '수강생 가족 전체',
    description:
      '아이와 부모가 함께 즐기는 가족 특별 수업. 파크골프를 통해 가족 간 유대를 더욱 돈독히 합니다.',
    highlights: ['부모·자녀 2인 1팀', '가족 미니 대회', '전문 강사 동행 코스 라운드', '기념사진 촬영'],
    color: 'brand-green',
  },
];
