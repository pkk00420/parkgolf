export interface Branch {
  id: number;
  name: string;
  region: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
  classes: string[];
  openDate: string;
  image?: string;
}

export const branches: Branch[] = [
  {
    id: 1,
    name: '서울 강남점',
    region: '서울',
    city: '서울',
    address: '서울시 강남구 테헤란로 123',
    phone: '02-1234-5678',
    hours: '평일 10:00~20:00 / 주말 09:00~18:00',
    lat: 37.5012,
    lng: 127.0396,
    classes: ['유아부', '초등저학년', '초등고학년'],
    openDate: '2020.03',
  },
  {
    id: 2,
    name: '경기 분당점',
    region: '경기',
    city: '성남',
    address: '경기도 성남시 분당구 불정로 90',
    phone: '031-2345-6789',
    hours: '평일 10:00~20:00 / 주말 09:00~18:00',
    lat: 37.3845,
    lng: 127.1219,
    classes: ['유아부', '초등저학년', '초등고학년'],
    openDate: '2021.05',
  },
  {
    id: 3,
    name: '부산 해운대점',
    region: '부산',
    city: '부산',
    address: '부산시 해운대구 해운대로 456',
    phone: '051-3456-7890',
    hours: '평일 10:00~20:00 / 주말 09:00~18:00',
    lat: 35.1633,
    lng: 129.1607,
    classes: ['유아부', '초등저학년', '초등고학년'],
    openDate: '2021.09',
  },
  {
    id: 4,
    name: '대구 수성점',
    region: '대구',
    city: '대구',
    address: '대구시 수성구 달구벌대로 789',
    phone: '053-4567-8901',
    hours: '평일 10:00~20:00 / 주말 09:00~18:00',
    lat: 35.8714,
    lng: 128.6014,
    classes: ['유아부', '초등저학년', '초등고학년'],
    openDate: '2022.03',
  },
  {
    id: 5,
    name: '인천 송도점',
    region: '인천',
    city: '인천',
    address: '인천시 연수구 송도과학로 100',
    phone: '032-5678-9012',
    hours: '평일 10:00~20:00 / 주말 09:00~18:00',
    lat: 37.3930,
    lng: 126.6424,
    classes: ['유아부', '초등저학년'],
    openDate: '2022.06',
  },
  {
    id: 6,
    name: '광주 수완점',
    region: '광주',
    city: '광주',
    address: '광주시 광산구 수완로 321',
    phone: '062-6789-0123',
    hours: '평일 10:00~20:00 / 주말 09:00~18:00',
    lat: 35.1743,
    lng: 126.8136,
    classes: ['유아부', '초등저학년', '초등고학년'],
    openDate: '2023.01',
  },
  {
    id: 7,
    name: '대전 유성점',
    region: '대전',
    city: '대전',
    address: '대전시 유성구 대학로 99',
    phone: '042-7890-1234',
    hours: '평일 10:00~20:00 / 주말 09:00~18:00',
    lat: 36.3624,
    lng: 127.3569,
    classes: ['유아부', '초등저학년'],
    openDate: '2023.08',
  },
  {
    id: 8,
    name: '경기 수원점',
    region: '경기',
    city: '수원',
    address: '경기도 수원시 영통구 광교로 105',
    phone: '031-8901-2345',
    hours: '평일 10:00~20:00 / 주말 09:00~18:00',
    lat: 37.2636,
    lng: 127.0286,
    classes: ['유아부', '초등저학년', '초등고학년'],
    openDate: '2023.10',
  },
];

export const regions = ['전체', '서울', '경기', '인천', '부산', '대구', '광주', '대전'];
