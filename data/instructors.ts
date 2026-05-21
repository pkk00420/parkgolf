export interface Instructor {
  id: number;
  name: string;
  role: string;
  branch: string;
  image: string;
  career: string[];
  certifications: string[];
  message: string;
}

export const instructors: Instructor[] = [
  {
    id: 1,
    name: '김민준 강사',
    role: '수석 강사',
    branch: '서울 강남점',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80',
    career: ['파크골프 지도 경력 8년', '前 국가대표 선수', '어린이 스포츠 교육 전문'],
    certifications: ['파크골프 1급 지도자', '체육 교사 자격', '응급처치 전문'],
    message:
      '아이들이 파크골프를 통해 자연을 사랑하고 건강하게 성장하길 바랍니다. 한 명 한 명 이름을 기억하며 성장을 응원하겠습니다.',
  },
  {
    id: 2,
    name: '이수진 강사',
    role: '유아부 전문 강사',
    branch: '경기 분당점',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&q=80',
    career: ['유아체육 전공', '파크골프 지도 6년', '유아부 커리큘럼 개발'],
    certifications: ['파크골프 1급 지도자', '유아체육 지도사', '놀이치료사 2급'],
    message:
      '유아기 아이들에게 스포츠는 놀이입니다. 즐겁고 안전한 수업으로 아이들이 운동을 사랑하게 만들겠습니다.',
  },
  {
    id: 3,
    name: '박도현 강사',
    role: '심화 전문 강사',
    branch: '부산 해운대점',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    career: ['前 파크골프 선수 (10년)', '대회 지도 전문', '비디오 분석 코칭 전문'],
    certifications: ['파크골프 지도자 1급', '스포츠 심리 상담사', '경기 심판 자격'],
    message:
      '실력은 기술이 아니라 태도에서 나옵니다. 아이들이 정정당당하게 경쟁하고 최선을 다하는 법을 가르치겠습니다.',
  },
  {
    id: 4,
    name: '최지은 강사',
    role: '기초 전문 강사',
    branch: '대구 수성점',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
    career: ['체육교육학 석사', '파크골프 지도 5년', '방과후 교육 전문'],
    certifications: ['파크골프 지도자 1급', '생활 스포츠 지도사', '청소년 지도사 2급'],
    message:
      '기초가 튼튼한 선수가 오래 갑니다. 아이들의 눈높이에 맞는 친절하고 체계적인 수업을 약속드립니다.',
  },
  {
    id: 5,
    name: '정하늘 강사',
    role: '기초·심화 강사',
    branch: '인천 송도점',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    career: ['스포츠과학 학사', '파크골프 지도 4년', '캠프 프로그램 기획'],
    certifications: ['파크골프 지도자 2급', '스포츠 테이핑 전문가', '수상 인명구조원'],
    message:
      '아이들 하나하나의 성장 과정을 기록하고 응원합니다. 파크골프가 평생의 취미가 될 수 있도록 함께 하겠습니다.',
  },
  {
    id: 6,
    name: '임서연 강사',
    role: '유아·기초 강사',
    branch: '광주 수완점',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
    career: ['유아교육학 학사', '파크골프 지도 3년', '영어 스포츠 수업 가능'],
    certifications: ['파크골프 지도자 2급', '유아체육 지도사', '영어 회화 능통'],
    message:
      '아이들의 웃음이 제 원동력입니다. 매 수업이 아이들에게 소중한 추억이 될 수 있도록 최선을 다하겠습니다.',
  },
];
