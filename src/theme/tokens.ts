import type { TextStyle } from 'react-native';

/**
 * 캠핑 팔레트.
 * 소나무 숲 띠가 뼈대, 바탕은 텐트 캔버스색, 다섯 구역 색이 분류·진행·도장을 맡는다.
 * 모든 글자 쌍은 4.5:1, 컨트롤 경계는 3:1 이상으로 맞췄다.
 */
export type ZoneId = 'home' | 'kitchen' | 'fire' | 'power' | 'living';

export type ZoneColors = {
  fill: string;   // 말뚝, 트렁크 상자, 포스터 칸의 바탕
  onFill: string; // fill 위 글자
  ink: string;    // 흰 카드 위 글자·도장·아이콘
  edge: string;   // 밝은 바탕 위에서 fill 테두리 (노랑처럼 대비가 약한 색을 위해)
};

export type Palette = {
  band: string;       // 안내판 띠 (화면 위쪽 뼈대)
  onBand: string;     // 띠 위 주 글자
  bandSoft: string;   // 띠 위 보조 글자
  ground: string;     // 화면 바탕
  card: string;       // 카드, 입력칸, 시트
  ink: string;        // 본문
  inkSoft: string;    // 보조 본문
  muted: string;      // 캡션 (12pt 이상에서만)
  control: string;    // 입력칸·선택 버튼 경계
  track: string;      // iOS 분할 선택 트랙
  primary: string;    // 주 버튼
  onPrimary: string;
  tonal: string;      // 보조 버튼·선택된 분할 바탕
  onTonal: string;
  laterInk: string;   // '나중에' 도장
  noInk: string;      // '필요 없어' 도장
  trunkIn: string;    // 트렁크 안
  body: string;       // 차체
  bodyStroke: string; // 차체 선
  taillight: string;  // 후미등 (도장 색과 분리)
  shadow: string;
  zones: Record<ZoneId, ZoneColors>;
};

export const light: Palette = {
  // 캠핑 팔레트: 소나무 숲 띠, 텐트 캔버스 바탕, 흙빛 구역 색
  band: '#1F3B2D',
  onBand: '#FFFFFF',
  bandSoft: '#C9D8C6',
  ground: '#EFECE2',
  card: '#FFFDF8',
  ink: '#1E2A22',
  inkSoft: '#45503F',
  muted: '#5F675A',
  control: '#7D8474',
  track: '#E6E2D5',
  primary: '#1F3B2D',
  onPrimary: '#FFFFFF',
  tonal: '#DCE5D3',
  onTonal: '#1F3B2D',
  laterInk: '#1F3B2D',
  noInk: '#5F675A',
  trunkIn: '#141210',
  body: '#FFFDF8',
  bodyStroke: '#1E2A22',
  taillight: '#D7263D',
  shadow: '#1A2418',
  zones: {
    home: { fill: '#8A6339', onFill: '#FFFFFF', ink: '#7A5630', edge: '#8A6339' },      // 나무·텐트 기둥
    kitchen: { fill: '#E0A526', onFill: '#1E2A22', ink: '#7A5806', edge: '#7A5806' },   // 머스터드 랜턴빛
    fire: { fill: '#B5402F', onFill: '#FFFFFF', ink: '#A63A2A', edge: '#B5402F' },      // 모닥불 잉걸
    power: { fill: '#2F6B8C', onFill: '#FFFFFF', ink: '#2A6080', edge: '#2F6B8C' },     // 호수
    living: { fill: '#4C7838', onFill: '#FFFFFF', ink: '#416831', edge: '#4C7838' },    // 이끼·풀
  },
};

export const dark: Palette = {
  band: '#2A4B39',
  onBand: '#FFFFFF',
  bandSoft: '#D3E2CD',
  ground: '#121612',
  card: '#1B201B',
  ink: '#ECEDE4',
  inkSoft: '#C2C6B8',
  muted: '#9AA092',
  control: '#7A8172',
  track: '#272D26',
  primary: '#B9D3A6',
  onPrimary: '#142019',
  tonal: '#283A2C',
  onTonal: '#D3E2C8',
  laterInk: '#B9D3A6',
  noInk: '#9AA092',
  trunkIn: '#0B0D0A',
  body: '#2C322B',
  bodyStroke: '#9AA092',
  taillight: '#FF5A6A',
  shadow: '#000000',
  zones: {
    home: { fill: '#B08654', onFill: '#121612', ink: '#D6AE7C', edge: '#B08654' },
    kitchen: { fill: '#E8B23A', onFill: '#1E2A22', ink: '#F0C45A', edge: '#E8B23A' },
    fire: { fill: '#E25B49', onFill: '#121612', ink: '#FF8A7A', edge: '#E25B49' },
    power: { fill: '#3C8CB3', onFill: '#121612', ink: '#8CC6E6', edge: '#3C8CB3' },
    living: { fill: '#6C9E52', onFill: '#121612', ink: '#9CCB82', edge: '#6C9E52' },
  },
};

// 폰트는 Pretendard 하나. 굵기마다 파일이 따로라 패밀리 이름도 따로 쓴다.
export const fonts = {
  regular: 'Pretendard-Regular',
  medium: 'Pretendard-Medium',
  semibold: 'Pretendard-SemiBold',
  bold: 'Pretendard-Bold',
  extrabold: 'Pretendard-ExtraBold',
} as const;

export const fontFiles = {
  [fonts.regular]: require('../../assets/fonts/Pretendard-Regular.otf'),
  [fonts.medium]: require('../../assets/fonts/Pretendard-Medium.otf'),
  [fonts.semibold]: require('../../assets/fonts/Pretendard-SemiBold.otf'),
  [fonts.bold]: require('../../assets/fonts/Pretendard-Bold.otf'),
  [fonts.extrabold]: require('../../assets/fonts/Pretendard-ExtraBold.otf'),
};

const NAMED: Record<string, number> = {
  ultralight: 200, thin: 100, light: 300, normal: 400, regular: 400,
  medium: 500, semibold: 600, condensedBold: 700, bold: 700, heavy: 800, black: 900, condensed: 400,
};

/** fontWeight 값을 Pretendard 패밀리 이름으로 */
export function familyFor(weight: TextStyle['fontWeight']): string {
  const w = weight == null ? 400 : typeof weight === 'number' ? weight : NAMED[weight] ?? Number(weight);
  if (w >= 800) return fonts.extrabold;
  if (w >= 700) return fonts.bold;
  if (w >= 600) return fonts.semibold;
  if (w >= 500) return fonts.medium;
  return fonts.regular;
}

/** 글자 단계. 위계는 굵기와 크기 대비로만 세운다. */
export const type = {
  display: { size: 30, weight: '700' },   // 카드 질문
  title: { size: 22, weight: '700' },     // 화면 제목
  headline: { size: 17, weight: '600' },  // 구역 이름, 섹션 제목
  body: { size: 15, weight: '400' },
  label: { size: 13, weight: '600' },     // 입력 라벨, 버튼 보조
  caption: { size: 12, weight: '500' },   // 메타 정보 (가장 작은 글자)
} as const;

/** 짐 표식(아이콘)은 세 가지 크기로만 쓴다. */
export const markSize = { card: 120, row: 20, cell: 16 } as const;

/** 트렁크 상자와 포스터 칸이 공유하는 칸 모듈 (가로:세로 = 7:3). */
export const CELL_RATIO = 7 / 3;

export const radius = { card: 20, control: 12, marker: 6, pill: 999 };
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, xxxl: 40 };
export const touch = { min: 44, android: 48 };
