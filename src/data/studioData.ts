import servicePptLectureImg from '../assets/images/service_ppt_lecture_clean_1794795082182.jpg';
import service3dGlbViewerImg from '../assets/images/service_3d_glb_viewer_1794795056994.jpg';
import portfolioModernVillaImg from '../assets/images/portfolio_modern_villa_1794795057997.jpg';
import portfolioUrbanComplexImg from '../assets/images/portfolio_urban_complex_1794795057950.jpg';
import portfolioConcreteAtriumImg from '../assets/images/portfolio_concrete_atrium_1794795058045.jpg';
import ctaConcreteWallImg from '../assets/images/cta_concrete_wall_1794795058705.jpg';

export interface HeroSlide {
  id: string;
  index: string;
  captureTime: string;
  title: string;
  shortKo: string;
  koreanTitle: string;
  category: string;
  year: string;
  location: string;
  image: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  koreanTitle: string;
  category: string;
  filterKey: 'exterior' | 'interior' | 'spatial';
  year: string;
  location: string;
  area: string;
  image: string;
  description: string;
}

export type ServiceModalKind = 'brochure' | 'presentation' | 'video' | '3d-viewer';

export interface ServiceItem {
  id: ServiceModalKind;
  number: string;
  title: string;
  subtitle: string;
  formatLabel: string;
  thumbnail: string;
  thumbnailAlt: string;
  description: string;
  ctaLabel: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  duration: string;
  summary: string;
}

export const ASSETS = {
  lakeHouseHero: '/assets/aistudio/________________2dc88b57.png',
  cantileverAbout: '/assets/aistudio/_________________0e04ecab.png',
  brochureSpread: '/assets/aistudio/___________________3bc5ed92.png',
  pptMainSlide: '/assets/aistudio/image_b2fe19a0.png',
  portfolioPdf: '/assets/aistudio/__________19a358c6.pdf',
  aboutBrochurePdf: '/assets/aistudio/_________________2698e581.pdf',
  proposalPdf: '/assets/aistudio/_________________20ddeef4.pdf',
  proposal360Video: '/assets/aistudio/360________0da376b6_4a1aabfe.mp4',
  videoFile: '/assets/aistudio/_____0b61a7f2.mp4',
  heroCaptureSite: '/assets/captures/hero_01_site.jpg',
  heroCaptureStructure: '/assets/captures/hero_02_structure.jpg',
  heroCaptureTerrace: '/assets/captures/hero_03_terrace.jpg',
  heroCaptureCompleted: '/assets/captures/hero_04_completed.jpg',
  heroCapturePanorama: '/assets/captures/hero_05_panorama.jpg',
  servicePptLecture: servicePptLectureImg,
  service3dGlbViewer: service3dGlbViewerImg,
  portfolioModernVilla: portfolioModernVillaImg,
  portfolioUrbanComplex: portfolioUrbanComplexImg,
  portfolioConcreteAtrium: portfolioConcreteAtriumImg,
  ctaConcreteWall: ctaConcreteWallImg,
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'completed-residence',
    index: '01',
    captureTime: '00:44',
    title: 'Lakefront Residence',
    shortKo: '완공 정면',
    koreanTitle: '호숫가에 머무는 집 — 완공 정면',
    category: '완공 전경 · Completed',
    year: '2026',
    location: '합천호 · Hapcheon',
    image: ASSETS.heroCaptureCompleted,
    description: '숲의 능선과 합천호의 수평선 사이, 목재 루버와 석재 매스가 자연스럽게 어우러진 완공 전경.',
  },
  {
    id: 'terrace-courtyard',
    index: '02',
    captureTime: '00:35',
    title: 'Terrace & Courtyard',
    shortKo: '테라스·중정',
    koreanTitle: '내·외부를 잇는 중정과 테라스',
    category: '조경·테라스 · Landscape',
    year: '2026',
    location: '합천호 · Hapcheon',
    image: ASSETS.heroCaptureTerrace,
    description: '1층 우드 데크와 2층 오픈 테라스가 수변 조망과 정원을 생활 공간 안으로 끌어들이는 배치.',
  },
  {
    id: 'structural-frame',
    index: '03',
    captureTime: '00:19',
    title: 'Structural Framing',
    shortKo: '구조체 공정',
    koreanTitle: '지형을 따라 세운 구조체 공정',
    category: '시공 공정 · Structure',
    year: '2026',
    location: '합천호 · Hapcheon',
    image: ASSETS.heroCaptureStructure,
    description: '대지 경사와 호수 조망축에 맞춰 정교하게 형성되는 2층 철근 콘크리트 골조 시공 단계.',
  },
  {
    id: 'aerial-panorama',
    index: '04',
    captureTime: '00:54',
    title: 'Aerial Site Panorama',
    shortKo: '항공 전경',
    koreanTitle: '숲과 호수를 품은 항공 전경',
    category: '항공 파노라마 · Panorama',
    year: '2026',
    location: '합천호 · Hapcheon',
    image: ASSETS.heroCapturePanorama,
    description: '주변 수목과 수변 지형 속에 고요히 자리 잡은 주거 단지의 전체 스케일과 진입 동선.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'lake-house',
    title: 'Lake House',
    koreanTitle: '호숫가에 머무는 집',
    category: 'Exterior · Visualization',
    filterKey: 'exterior',
    year: '2026',
    location: 'Chungju Lake',
    area: '412 m²',
    image: ASSETS.lakeHouseHero,
    description:
      '노출 콘크리트의 절제된 수평 라인과 전면 글라스가 황혼 무렵 호수 수면에 반사되며 공간의 깊이를 완성합니다.',
  },
  {
    id: 'modern-villa',
    title: 'Modern Villa',
    koreanTitle: '모던 레이크 빌라',
    category: 'Interior · Design',
    filterKey: 'interior',
    year: '2025',
    location: 'Gapyeong',
    area: '328 m²',
    image: ASSETS.portfolioModernVilla,
    description:
      '천연 트래버틴 석재와 린넨 패브릭, 슬림한 블랙 프레임 창호가 외부 소나무 숲의 풍경을 한 폭의 액자처럼 담아냅니다.',
  },
  {
    id: 'urban-complex',
    title: 'Urban Complex',
    koreanTitle: '도심 복합 문화단지',
    category: 'Architecture · Visualization',
    filterKey: 'exterior',
    year: '2025',
    location: 'Seongsu, Seoul',
    area: '8,450 m²',
    image: ASSETS.portfolioUrbanComplex,
    description:
      '라임스톤과 수직 목재 루버가 조화된 중정형 도심 복합 단지로, 보행자 광장의 따뜻한 야간 조도를 시각화했습니다.',
  },
  {
    id: 'concrete-atrium',
    title: 'Concrete Atrium',
    koreanTitle: '천창이 있는 중정 아트리움',
    category: 'Spatial · Light Study',
    filterKey: 'spatial',
    year: '2026',
    location: 'Paju Book City',
    area: '640 m²',
    image: ASSETS.portfolioConcreteAtrium,
    description:
      '송판 노출 콘크리트 벽면 사이 천창으로 떨어지는 사선형 자연광이 중정의 조형목과 함께 고요한 명상 공간을 만듭니다.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'brochure',
    number: '01',
    title: '브로슈어 제작',
    subtitle: '맞춤형 자료',
    formatLabel: 'Print & PDF Monograph',
    thumbnail: ASSETS.brochureSpread,
    thumbnailAlt: '호숫가에 머무는 집 인쇄 브로슈어 스프레드 썸네일',
    description:
      '프로젝트의 건축 철학, 대지 분석, 도면 및 고해상도 렌더링을 고품격 편집 디자인으로 엮은 인쇄·디지털 브로슈어.',
    ctaLabel: '브로슈어 보기',
    deliverables: ['표지 및 내지 레이아웃', '고해상도 인쇄용 PDF', '웹 공유용 디지털 룩북'],
  },
  {
    id: 'presentation',
    number: '02',
    title: '홍보 프레젠테이션',
    subtitle: 'PPT 디자인',
    formatLabel: 'Keynote & Auditorium Deck',
    thumbnail: ASSETS.servicePptLecture,
    thumbnailAlt: '대강의실 빔프로젝터 스크린에 열린 호숫가에 머무는 집 PPT 메인 페이지',
    description:
      '대형 강연장 빔프로젝터 및 투자자 브리핑 환경에서도 압도적인 가독성과 공간감을 전달하는 프레젠테이션 덱.',
    ctaLabel: '슬라이드 보기',
    deliverables: ['16:9 와이드 마스터 슬라이드', '도면·다이어그램 시각화', '발표자 스크립트 가이드'],
  },
  {
    id: 'video',
    number: '03',
    title: '영상 콘텐츠',
    subtitle: '홍보 영상',
    formatLabel: 'Architectural Film & Drone',
    thumbnail: ASSETS.heroCapturePanorama,
    thumbnailAlt: '합천호반로 주택 드론 항공 홍보 영상 캡처 썸네일',
    description:
      '시간대별 빛의 변화와 공간 동선을 따라 흐르는 시네마틱 건축 홍보 영상 및 드론 항공 시퀀스.',
    ctaLabel: '영상 프리뷰',
    deliverables: ['4K 60fps 공간 투어 영상', '드론·현장 타임랩스 편집', '사운드 디자인 및 자막'],
  },
  {
    id: '3d-viewer',
    number: '04',
    title: '3D 웹 뷰어',
    subtitle: '실감형 모델',
    formatLabel: 'Interactive GLB WebGL',
    thumbnail: ASSETS.service3dGlbViewer,
    thumbnailAlt: '호숫가 모던 주택 GLB 3D 웹 뷰어 모델 썸네일',
    description:
      '별도 프로그램 설치 없이 웹 브라우저에서 GLB 3D 건축 모델을 자유롭게 회전·확대·재질 전환하며 탐색하는 실감형 뷰어.',
    ctaLabel: '3D 뷰어 실행',
    deliverables: ['경량화 GLB 3D 모델', '실시간 조명·와이어프레임 전환', '웹 임베드 및 GLB 내보내기'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: '문의',
    duration: 'Day 1',
    summary: '프로젝트 유형, 목적(분양·공모·포트폴리오) 및 희망 납기 일정을 확인합니다.',
  },
  {
    step: 2,
    title: '상담 및 견적',
    duration: 'Day 2–3',
    summary: '필요한 미디어 포맷(브로슈어, PPT, 영상, 3D 웹 뷰어)을 조합하여 맞춤 견적을 제안합니다.',
  },
  {
    step: 3,
    title: '자료 전달',
    duration: 'Day 4–5',
    summary: 'CAD 도면, 3D 모델링 원본, 현장 사진 및 핵심 브랜드 메시지를 수급합니다.',
  },
  {
    step: 4,
    title: '검토 및 수정',
    duration: 'Day 6–12',
    summary: '1·2차 시안 리뷰를 거쳐 카메라 앵글, 톤앤매너, 타이포그래피 디테일을 정교화합니다.',
  },
  {
    step: 5,
    title: '최종 전달',
    duration: 'Final',
    summary: '인쇄용 PDF, 고화질 영상, 인터랙티브 GLB 웹 뷰어 패키지까지 완벽하게 납품합니다.',
  },
];
