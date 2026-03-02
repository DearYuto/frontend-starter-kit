# Next.js Starter Kit

프로덕션 레디 Next.js 스타터 킷 - TypeScript, Tailwind CSS, shadcn/ui 포함

## 🚀 주요 기능

### 핵심 프레임워크

- **Next.js 16.1+** (App Router, Turbopack 기본 번들러)
- **TypeScript 5.1+** (strict mode)
- **React 19** (canary - Next.js 16 포함)

### 스타일링

- **Tailwind CSS v4.2** (CSS-first 설정)
- **shadcn/ui** - 재사용 가능한 컴포넌트 라이브러리
- **lucide-react** - 아이콘 시스템
- **Framer Motion** - 프로덕션급 애니메이션

### 상태 관리 & 데이터 페칭

- **zustand** - 경량 상태 관리
- **@tanstack/react-query** - 서버 상태 관리 & 캐싱
- **@tanstack/react-query-devtools** - 개발 도구

### 폼 & 유효성 검증

- **react-hook-form** - 성능 최적화된 폼 관리
- **zod** - TypeScript-first 스키마 유효성 검증
- **@hookform/resolvers** - zod 통합

### 유틸리티

- **date-fns** - 날짜 처리
- **nanoid** - 고유 ID 생성
- **@t3-oss/env-nextjs** - 타입 안전한 환경 변수
- **next-themes** - 다크모드 구현
- **sonner** - 토스트 알림

### 테스팅

- **vitest** - 빠른 유닛 테스트
- **@testing-library/react** - React 컴포넌트 테스팅

### 개발 도구

- **ESLint** - 코드 린팅
- **Prettier** - 코드 포매팅
- **prettier-plugin-tailwindcss** - Tailwind 클래스 자동 정렬

## 📦 설치

```bash
npm install
```

## 🛠️ 개발

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint

# 린트 자동 수정
npm run lint:fix

# 코드 포매팅
npm run format

# 포매팅 검사
npm run format:check

# 타입 체크
npm run type-check

# 테스트 실행
npm run test

# 테스트 UI
npm run test:ui

# 테스트 커버리지
npm run test:coverage
```

## 📁 프로젝트 구조

```
starter-kit/
├── app/                    # Next.js App Router
│   ├── (auth)/            # 인증 관련 라우트 그룹
│   ├── (dashboard)/       # 대시보드 라우트 그룹
│   │   ├── layout.tsx     # 대시보드 레이아웃
│   │   └── dashboard/     # 대시보드 페이지
│   ├── providers.tsx      # React Query, Theme 프로바이더
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 홈 페이지
│   └── globals.css        # 글로벌 스타일 (Tailwind v4)
├── components/            # React 컴포넌트
│   ├── ui/               # shadcn/ui 컴포넌트
│   ├── features/         # 기능별 컴포넌트
│   └── layouts/          # 레이아웃 컴포넌트
├── lib/                   # 유틸리티 함수
│   ├── utils.ts          # 공통 유틸리티 (cn 함수)
│   ├── api.ts            # API 클라이언트
│   └── validation.ts     # Zod 스키마
├── hooks/                 # 커스텀 React Hooks
├── stores/                # Zustand 스토어
├── types/                 # TypeScript 타입 정의
├── config/                # 설정 파일
│   └── env.ts            # 환경 변수 스키마
├── public/                # 정적 파일
├── .env.example          # 환경 변수 예제
├── components.json        # shadcn/ui 설정
├── tsconfig.json          # TypeScript 설정
├── next.config.ts         # Next.js 설정
├── postcss.config.mjs     # PostCSS 설정
├── vitest.config.ts       # Vitest 설정
├── vitest.setup.ts        # Vitest 초기 설정
├── .prettierrc           # Prettier 설정
└── package.json          # 의존성 관리
```

## 🎨 주요 컴포넌트

### 대시보드 레이아웃

- 반응형 사이드바 (모바일에서 토글 가능)
- 헤더 with 사용자 메뉴 & 테마 토글
- Framer Motion 페이지 전환 애니메이션

### 폼 예제

- react-hook-form + zod 통합
- shadcn/ui Form 컴포넌트 활용
- 실시간 유효성 검증

## 🔧 환경 변수

`.env.local` 파일을 생성하고 필요한 환경 변수를 설정하세요:

```env
# Node Environment
NODE_ENV=development

# API URL (예시)
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

환경 변수는 `config/env.ts`에서 타입 안전하게 관리됩니다.

## 📚 주요 라이브러리 사용법

### Zustand (전역 상태 관리)

```tsx
import { useUserStore } from '@/stores/userStore'

function Component() {
  const { user, setUser } = useUserStore()

  return <div>{user?.name}</div>
}
```

### React Query (서버 상태 관리)

```tsx
import { useUsers } from '@/hooks/useUsers'

function Component() {
  const { data, isLoading } = useUsers()

  if (isLoading) return <div>Loading...</div>

  return <div>{data?.map(user => ...)}</div>
}
```

### Zod (폼 유효성 검증)

```tsx
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { loginSchema } from '@/lib/validation'

function LoginForm() {
  const form = useForm({
    resolver: zodResolver(loginSchema),
  })

  return <form onSubmit={form.handleSubmit(onSubmit)}>...</form>
}
```

## 🎯 코딩 컨벤션

### 네이밍 규칙

- **컴포넌트**: PascalCase (`Button`, `LoginForm`)
- **함수/변수**: camelCase (`formatDate`, `userData`)
- **상수**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **파일명**:
  - 컴포넌트: PascalCase (`Button.tsx`)
  - 타입: camelCase + 접미사 (`Button.types.ts`)
  - 스타일: camelCase + `.style` (`Button.style.tsx`)

### 금지사항

- `any` 타입 사용 (대신 `unknown` 사용)
- `console.log` (디버깅 후 제거)
- 사용하지 않는 import/변수
- 매직넘버/하드코딩 (상수로 분리)

### TypeScript

- strict mode 활성화
- `noUncheckedIndexedAccess` 활성화
- `noImplicitOverride` 활성화

## 🧪 테스팅

```bash
# 테스트 실행
npm run test

# 테스트 UI (추천)
npm run test:ui

# 커버리지 확인
npm run test:coverage
```

## 📖 참고 자료

- [Next.js 16 Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [React Query](https://tanstack.com/query/latest)
- [Zustand](https://zustand-demo.pmnd.rs)
- [Zod](https://zod.dev)
- [Framer Motion](https://www.framer.com/motion)

## 📝 라이선스

MIT
