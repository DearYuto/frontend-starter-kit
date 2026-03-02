# 코드 컨벤션

## 파일명 규칙

### Hooks

- **형식**: kebab-case
- **예시**:
  - `use-users.ts` (O)
  - `use-auth.ts` (O)
  - `use-local-storage.ts` (O)
  - `useUsers.ts` (X - camelCase 사용 금지)
  - `UseUsers.ts` (X - PascalCase 사용 금지)

### 컴포넌트

- **형식**: PascalCase
- **예시**:
  - `Button.tsx`
  - `DataTable.tsx`

### 타입 정의

- **형식**: PascalCase + `.types.ts` 접미사
- **예시**:
  - `Button.types.ts`
  - `User.types.ts`

### 스타일 파일

- **형식**: PascalCase + `.style.tsx` 접미사
- **예시**:
  - `Button.style.tsx`
  - `Header.style.tsx`

### 테스트 파일

- **형식**: PascalCase + `.test.tsx` 또는 `.spec.tsx` 접미사
- **예시**:
  - `Button.test.tsx`
  - `Button.spec.tsx`

### API 관련

- **형식**: kebab-case + `api` 접미사
- **예시**:
  - `account-api.ts`
  - `user-api.ts`
  - `account-api-type.ts`
  - `account-query-key.ts`

### Stores (상태 관리)

- **형식**: kebab-case + `-store` 접미사
- **예시**:
  - `user-store.ts`
  - `auth-store.ts`
  - `cart-store.ts`

## 네이밍 규칙

### 변수/함수명

- **형식**: camelCase
- **예시**: `formatDate`, `userData`

### 상수

- **형식**: UPPER_SNAKE_CASE
- **예시**: `API_BASE_URL`, `MAX_RETRY_COUNT`

### 컴포넌트/클래스

- **형식**: PascalCase
- **예시**: `Button`, `DataTable`, `UserService`

## 코드 스타일

### 금지사항

- `any` 타입 사용 (대신 `unknown` 사용)
- `console.log` 프로덕션 코드에 남기기 (디버깅 후 제거)
- 사용하지 않는 import/변수
- 매직넘버/하드코딩 값 (상수로 분리)

### TypeScript

- strict mode 활성화
- 타입 안전성 최우선
- Type Guard 적극 활용

## 에러 처리

### 원칙

- 모든 비동기 작업은 에러 처리 필수
- 사용자에게 명확한 에러 메시지 제공
- 타입 안전한 에러 처리
