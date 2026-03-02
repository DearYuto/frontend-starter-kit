# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개발 환경 및 명령어

### 개발 서버 및 빌드

```bash
# 개발 서버 실행 (Turbopack 번들러 사용)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

### 코드 품질 검증

```bash
# TypeScript 타입 체크 (빌드 없이)
npm run type-check

# ESLint 검사
npm run lint

# ESLint 자동 수정
npm run lint:fix

# Prettier 코드 포매팅
npm run format

# Prettier 포매팅 검사만 (수정 안 함)
npm run format:check
```

### 테스팅

```bash
# Vitest 실행 (watch 모드)
npm run test

# Vitest UI로 실행 (추천)
npm run test:ui

# 커버리지 리포트 생성
npm run test:coverage
```

## 아키텍처 개요

### 프로바이더 계층 구조

애플리케이션은 `app/providers.tsx`에서 다음과 같은 프로바이더 계층을 구성합니다:

1. **QueryClientProvider** - React Query 설정
   - `staleTime`: 60초 (1분)
   - `refetchOnWindowFocus`: false
2. **ThemeProvider** (next-themes) - 다크모드 지원
   - `attribute`: "class"
   - `defaultTheme`: "system"
3. **TooltipProvider** - Radix UI 툴팁 컨텍스트
4. **Toaster** - Sonner 토스트 알림

### 라우트 그룹 구조

Next.js App Router의 라우트 그룹 기능을 사용하여 레이아웃을 분리:

- `app/(dashboard)/` - 대시보드용 레이아웃 (사이드바, 헤더 포함)
- `app/(auth)/` - 인증 페이지용 레이아웃 (미니멀 UI)

### 환경 변수 관리

`@t3-oss/env-nextjs` + `zod`를 사용한 타입 안전 환경 변수 관리:

- `config/env.ts`에서 모든 환경 변수 스키마 정의
- 서버/클라이언트 분리 (`NEXT_PUBLIC_` 접두사 규칙)
- 빌드 시 자동 검증 (CI/CD에서는 `SKIP_ENV_VALIDATION=false` 권장)

```typescript
import { env } from '@/config/env'

// 타입 안전하게 사용
const apiUrl = env.NEXT_PUBLIC_API_URL
```

### API 클라이언트 패턴

`lib/api.ts`는 타입 안전 fetch wrapper를 제공:

- `ApiError` 클래스로 에러 핸들링
- `get`, `post`, `put`, `patch`, `del` 헬퍼 함수
- 자동 JSON 파싱 및 타입 추론

```typescript
import { get } from '@/lib/api'

interface User {
  id: string
  name: string
}

const users = await get<User[]>('/api/users')
```

### 상태 관리 전략

두 가지 상태 관리 라이브러리를 용도에 맞게 사용:

1. **Zustand** (`stores/`) - 클라이언트 전역 상태
   - 사용자 인증 상태, UI 상태 등
   - 파일명: `kebab-case` + `-store.ts` (예: `user-store.ts`)

2. **React Query** (`hooks/`) - 서버 상태 관리
   - API 데이터 페칭 및 캐싱
   - 파일명: `kebab-case` (예: `use-users.ts`)

### shadcn/ui 컴포넌트 설정

`components.json`에 정의된 설정:

- **Style**: "new-york" (모던한 디자인)
- **Base Color**: "neutral"
- **Path Aliases**: `@/components`, `@/lib/utils`, `@/hooks` 등

새 컴포넌트 추가 시:

```bash
npx shadcn@latest add [component-name]
```

## TypeScript 설정

`tsconfig.json`의 주요 strict 옵션:

- `strict: true` - 모든 strict 체크 활성화
- `noUncheckedIndexedAccess: true` - 배열/객체 인덱싱 시 undefined 체크 강제
- `noImplicitOverride: true` - 명시적 override 키워드 요구

## 코드 컨벤션

자세한 코딩 규칙은 `.claude/rules/code-convention.md`를 참조하세요.

### 주요 규칙 요약

**파일명**
- 컴포넌트: PascalCase (예: `Button.tsx`)
- Hooks: kebab-case (예: `use-users.ts`)
- Stores: kebab-case + `-store` (예: `user-store.ts`)
- API: kebab-case + `-api` (예: `account-api.ts`)

**네이밍**
- 컴포넌트/클래스: PascalCase
- 함수/변수: camelCase
- 상수: UPPER_SNAKE_CASE

**금지사항**
- `any` 타입 (대신 `unknown` 사용)
- 프로덕션 코드에 `console.log` 남기기
- 사용하지 않는 import/변수
- 매직넘버 하드코딩 (상수로 분리)

## 자주 사용하는 패턴

### React Hook Form + Zod

```typescript
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

const form = useForm({
  resolver: zodResolver(schema),
})
```

### React Query Hook

```typescript
import { useQuery } from '@tanstack/react-query'
import { get } from '@/lib/api'

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => get<User[]>('/api/users'),
  })
}
```

### Zustand Store

```typescript
import { create } from 'zustand'

interface UserStore {
  user: User | null
  setUser: (user: User | null) => void
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}))
```

## 프로젝트 의존성

### 핵심 프레임워크

- Next.js 16.1+ (App Router, Turbopack)
- React 19 (canary)
- TypeScript 5+

### 주요 라이브러리

- **스타일링**: Tailwind CSS v4, shadcn/ui, Framer Motion
- **상태 관리**: zustand, @tanstack/react-query
- **폼**: react-hook-form, zod
- **유틸리티**: date-fns, nanoid, next-themes
- **테스팅**: vitest, @testing-library/react

## Task Master AI 통합

이 프로젝트는 Task Master AI를 사용하여 작업을 관리합니다. 자세한 내용은:

**@./.taskmaster/CLAUDE.md**
