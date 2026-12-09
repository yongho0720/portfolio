export interface Project {
  id: string
  number: string
  title: string
  subtitle?: string
  category: string
  status: string
  headline: string
  description: string
  stack: string[]
  roles: string[]
  url?: string
  urlLabel?: string
  demoAccount?: { email: string; password: string }
  appStoreUrl?: string
  instagramHandle?: string
  period?: string
  achievements?: string[]
  features?: string[]
  image: string
  imageAlt: string
  images?: string[]
}

export const projects: Project[] = [
  {
    id: 'sajuchaebi', number: '01', title: '사주채비', category: 'LIFESTYLE', status: '운영중',
    headline: '사주 유형에 맞는 책을 추천하고 오늘의 운세·음식·음악을 큐레이션하는 라이프스타일 서비스',
    description: '생년월일시를 입력하면 사주팔자를 분석해 지금 읽으면 좋은 책 세 권을 추천합니다. 매일 아침 오늘의 기운·음식·음악·명언 카드를 제공하고, 월간 운세와 오행·십성 차트로 사주 풀이를 시각화합니다. 2026년 11월 출시 후 현재 700명이 가입했으며, 인스타그램 팔로워 1,300명을 보유하고 있습니다. 오늘의 채비를 카카오 알림톡으로 자동 발송하고, 주간 운세 메일을 주 3회 분할 발송합니다. 인스타그램 띠별 콘텐츠(일간·주간·월간)를 스케줄러로 자동 생성·게시하며, 유료 광고를 직접 기획·운용해 월 2,300+ 세션을 유입했습니다.',
    stack: ['Laravel', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'PHP 8.3', 'Claude API', 'TossPayments'],
    roles: ['기획', '개발', '배포'],
    url: 'https://sajuchaebi.com',
    urlLabel: '웹사이트 방문',
    instagramHandle: 'sajuchaebi',
    period: '2026.10 ~ 현재',
    features: ['주간 운세 메일링', '데일리 알림톡 발송', '사주 정보에 따른 책 추천 알고리즘', '일간 운세를 반영한 채비 캘린더', '인스타그램 API를 활용한 댓글 이벤트 기능'],
    demoAccount: { email: 'demo@sajuchaebi.com', password: 'Demo1234!' },
    image: 'assets/projects/sajuchaebi/1.png', imageAlt: '사주채비 서비스 화면',
    images: Array.from({ length: 7 }, (_, i) => `assets/projects/sajuchaebi/${i + 1}.png`),
  },
  {
    id: 'travelgo', number: '02', title: '여행고', category: 'TRAVEL', status: '운영중',
    headline: '자연어로 여행 정보를 입력하면 AI가 일정을 설계해주는 여행 플래너',
    description: '목적지, 날짜, 인원, 동행 유형을 자연어로 입력하면 AI가 파싱해 상세 여행 일정을 생성합니다. 일정 편집·공유, 공개 여행 탐색 기능을 갖추고 있으며, 지도와 연동해 동선을 시각화합니다.',
    stack: ['Laravel', 'React', 'TypeScript', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'AWS Lightsail', 'Claude API'],
    roles: ['기획', '개발', '배포'],
    period: '2026.07 ~ 2026.08',
    achievements: ['앱스토어 런칭'],
    url: 'https://travelgo.vibeholic.app',
    appStoreUrl: 'https://apps.apple.com/kr/app/%EC%97%AC%ED%96%89%EA%B3%A0/id6809114486',
    image: 'assets/projects/travelgo/1.png', imageAlt: '여행고 여행 일정 입력과 플랜 편집 화면',
    images: Array.from({ length: 6 }, (_, i) => `assets/projects/travelgo/${i + 1}.png`),
  },
  {
    id: 'vibeholic', number: '03', title: '바이브홀릭', category: 'EDU', status: '베타 운영중',
    headline: '아이디어를 실행 가능한 바이브코딩 로드맵으로 바꾸는 코칭 서비스',
    description: '개발 경험이 없는 초심자가 바이브코딩으로 자신의 제품을 완성하도록 돕습니다. 사용자의 아이디어를 AI가 분석해 리소스 확인, 개발환경 추천, 구현 기능 리스트, 작업 프롬프트까지 한 흐름으로 설계합니다.',
    period: '2026.05 ~ 2026.06',
    stack: ['Laravel', 'React', 'MySQL', 'AWS Lightsail', 'Claude API'], roles: ['기획', '개발', '커리큘럼 설계'],
    url: 'https://vibeholic.app', image: 'assets/projects/vibeholic.png', imageAlt: '바이브홀릭 아이디어 입력과 프로젝트 대시보드 화면',
  },
  {
    id: 'movaco', number: '04', title: '모바코', category: 'EDU', status: '운영중',
    headline: 'AI 튜터와 함께 배우는 바이브코딩 학습 서비스',
    description: '모바코는 모두의 바이브코딩을 의미하는 학습 서비스입니다. 바이브홀릭이 실제 서비스를 만드는 데 초점을 둔다면, 모바코는 기초부터 앱 제작·배포까지 단계별 학습에 중점을 둡니다. 토큰활용 최적화를 위해 기본 커리큘럼은 DB화하고, 실시간 질문에 AI 튜터가 대응하도록 설계했습니다.',
    period: '2026.05 ~ 2026.06',
    stack: ['PHP', 'Nginx', 'AWS Lightsail'], roles: ['기획', '개발', '배포', '학습 흐름 설계'],
    url: 'https://movaco.my', image: 'assets/projects/movaco.png', imageAlt: '모바코 로그인, 학습 대시보드와 강의 화면',
  },
  {
    id: 'last-machine-app', number: '05', title: '라스트머신', subtitle: '모바일 게임 앱', category: 'GAME', status: 'App Store 출시',
    headline: '레트로 탱크 전투에 성장·미션 요소를 결합한 모바일 게임',
    description: '라스트 머신은 레트로게임 배틀시티에서 착안한 쉬운 조작감에 현대적인 롤플레잉 성장 방식을 혼합했습니다. 게임 제작 전 과정을 AI 에이전트 파이프라인으로 분리해 기획, UI, 구현, 검증, 콘텐츠 생성을 반복했습니다.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Laravel', 'Tailwind CSS', 'Vite', 'EAS Build'], roles: ['게임기획', '시나리오 설계', '게임 개발', '배포'],
    url: 'https://apps.apple.com/kr/app/last-machine/id6765675903', image: 'assets/projects/last-machine-app.png', imageAlt: '라스트머신 모바일 게임 전투 화면',
  },
  {
    id: 'last-machine-web', number: '06', title: '라스트머신', subtitle: '웹', category: 'GAME', status: '플레이 가능',
    headline: '넓은 화면과 로그라이크 성장을 활용한 웹 게임 버전',
    description: '모바일 앱 버전보다 넓은 스크린을 활용하고, 캐릭터 성장·미션·스테이지 진행 방식을 개선했습니다. 별도 게임 엔진 없이 HTML Canvas 2D와 TypeScript로 자체 구현했습니다.',
    stack: ['TypeScript', 'React 19', 'HTML Canvas 2D', 'Vite 7', 'Vitest', 'ESLint', 'localStorage'], roles: ['게임기획', '시나리오 설계', '게임 개발', '마케팅', '배포'],
    url: 'https://lastmachine.vibeholic.app/', image: 'assets/projects/last-machine-web.png', imageAlt: '라스트머신 웹 게임의 대형 전투 맵',
  },
  {
    id: 'actify', number: '07', title: 'Actify', category: 'TOOL', status: '출시',
    headline: '목표를 입력하면 AI가 실행 가능한 투두리스트로 설계해주는 서비스',
    description: '어떤 목표를 어떻게 시작해야 할지 막막한 순간, AI가 실행 과정을 분해해 투두리스트를 생성하고 관리합니다. 목표 달성에 필요한 단계와 순서를 빠르게 구체화하도록 설계했습니다.',
    stack: ['React Native 0.81.5', 'Expo ~54.0.33'], roles: ['기획', '유저 시나리오 설계', '화면 설계', '개발', '앱스토어 관리'],
    url: 'https://apps.apple.com/kr/app/%EC%97%91%ED%8B%B0%ED%8C%8C%EC%9D%B4/id6771630802', image: 'assets/projects/actify.png', imageAlt: 'Actify 투두리스트와 목표 입력 앱 화면',
  },
  {
    id: 'wildfire-force', number: '08', title: '산불특공대', category: 'GAME', status: '내부테스트 중',
    headline: '산불의 위력과 소방대원의 분투를 담은 타워디펜스 게임',
    description: '2025년 경상북도 의성 산불에서 영감을 받아 만든 게임입니다. 건조한 기후, 산악 환경, 강풍, 비화 등의 악조건을 게임 시스템에 녹여 일반 디펜스 게임과 차별화했습니다.',
    stack: ['React Native', 'Expo', 'React Native Skia', 'Canvas', 'react-i18next', 'Laravel', 'PHP 8.3'], roles: ['게임기획', '시나리오 설계', '게임 개발', '마케팅', '배포'],
    image: 'assets/projects/wildfire-force.png', imageAlt: '산불특공대 전투와 스테이지 선택 화면',
  },

]
