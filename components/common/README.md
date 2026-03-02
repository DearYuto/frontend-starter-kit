# 공용 컴포넌트 (Common Components)

실무에서 자주 사용하는 확장된 UI 컴포넌트 모음입니다.

## IconInput

아이콘이 포함된 Input 컴포넌트입니다.

### Props

```typescript
interface IconInputProps extends React.ComponentProps<'input'> {
  icon?: LucideIcon          // Lucide 아이콘 컴포넌트
  iconPosition?: 'left' | 'right'   // 아이콘 위치 (기본: left)
  iconClassName?: string            // 아이콘 커스텀 클래스
}
```

### 사용 예시

```tsx
import { Mail, Lock } from 'lucide-react'
import { IconInput } from '@/components/common'

// 왼쪽 아이콘
<IconInput
  type="email"
  icon={Mail}
  placeholder="example@email.com"
/>

// 오른쪽 아이콘
<IconInput
  type="text"
  icon={Lock}
  iconPosition="right"
  placeholder="Enter password"
/>

// 커스텀 아이콘 스타일
<IconInput
  icon={Mail}
  iconClassName="text-blue-500"
  placeholder="Custom icon color"
/>
```

### 특징

- Input 컴포넌트를 기반으로 확장
- 포커스 시 아이콘 색상 자동 변화 (`text-primary`)
- 적절한 padding 자동 조정 (pl-10 또는 pr-10)
- 완전한 접근성 지원

---

## SearchInput

검색 기능을 위한 Input 컴포넌트입니다. Search 아이콘과 Clear 버튼이 포함되어 있습니다.

### Props

```typescript
interface SearchInputProps extends Omit<React.ComponentProps<'input'>, 'type'> {
  onClear?: () => void              // Clear 버튼 클릭 핸들러
  onSearch?: (value: string) => void // Enter 키 핸들러
  showSearchButton?: boolean        // 검색 버튼 표시 여부 (향후 지원 예정)
  value?: string                    // 제어 컴포넌트용 value
  onChange?: (value: string) => void // 값 변경 핸들러
}
```

### 사용 예시

```tsx
import { SearchInput } from '@/components/common'

// 비제어 컴포넌트
<SearchInput
  placeholder="검색..."
  onSearch={(value) => console.log('Search:', value)}
  onClear={() => console.log('Cleared')}
/>

// 제어 컴포넌트
const [search, setSearch] = useState('')

<SearchInput
  value={search}
  onChange={setSearch}
  onSearch={(value) => performSearch(value)}
  placeholder="프로젝트 검색"
/>
```

### 특징

- IconInput 기반으로 구현
- 왼쪽: Search 아이콘 고정
- 오른쪽: X 버튼 (값이 있을 때만 표시)
- Enter 키 입력 시 onSearch 호출
- Clear 버튼 fade in/out 애니메이션 (Framer Motion)
- type="search" 고정

---

## LoadingButton

로딩 상태가 있는 Button 컴포넌트입니다.

### Props

```typescript
interface LoadingButtonProps extends React.ComponentProps<typeof Button> {
  isLoading?: boolean               // 로딩 상태
  loadingText?: string              // 로딩 중 표시할 텍스트 (선택)
  loadingIcon?: LucideIcon   // 커스텀 로딩 아이콘 (기본: Loader2)
}
```

### 사용 예시

```tsx
import { LoadingButton } from '@/components/common'

const [isLoading, setIsLoading] = useState(false)

// 기본 사용
<LoadingButton
  isLoading={isLoading}
  onClick={handleSubmit}
>
  제출
</LoadingButton>

// 로딩 텍스트 커스텀
<LoadingButton
  isLoading={isLoading}
  loadingText="처리 중..."
  onClick={handleSubmit}
>
  제출
</LoadingButton>

// 다양한 variant 지원
<LoadingButton
  variant="destructive"
  isLoading={isDeleting}
  loadingText="삭제 중..."
>
  삭제
</LoadingButton>
```

### 특징

- Button 컴포넌트 완전 확장 (모든 variant, size 지원)
- isLoading이 true일 때 자동으로 disabled
- Loader2 아이콘 회전 애니메이션
- loadingText 또는 children 표시
- 클릭 시 scale 애니메이션 (Framer Motion)

---

## Badge

상태, 태그, 라벨 등을 표시하는 Badge 컴포넌트입니다.

### Props

```typescript
interface BadgeProps extends React.ComponentProps<'span'> {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive' | 'success'
  size?: 'sm' | 'default' | 'lg'
  icon?: LucideIcon          // 선택적 아이콘
  dot?: boolean                     // 점 표시 여부
}
```

### 사용 예시

```tsx
import { Badge } from '@/components/common'
import { Check, AlertCircle, TrendingUp } from 'lucide-react'

// 기본 사용
<Badge>New</Badge>

// Variant
<Badge variant="success">완료</Badge>
<Badge variant="destructive">오류</Badge>
<Badge variant="outline">대기중</Badge>

// Size
<Badge size="sm">작음</Badge>
<Badge size="lg">큼</Badge>

// 아이콘 포함
<Badge icon={Check} variant="success">
  완료
</Badge>

<Badge icon={AlertCircle} variant="destructive">
  오류 발생
</Badge>

// 점(dot) 표시
<Badge dot variant="success">
  활성
</Badge>

// 상태 표시 (Dashboard 예시)
<Badge icon={TrendingUp} variant="success">
  +12.5%
</Badge>
```

### Variant 스타일

- **default**: Primary 색상 (bg-primary/10, text-primary)
- **secondary**: Secondary 색상
- **outline**: Border만 있는 스타일
- **destructive**: 경고/에러용 빨간색
- **success**: 성공용 초록색

### Size 스타일

- **sm**: text-xs, px-1.5, py-0.5
- **default**: text-xs, px-2, py-1
- **lg**: text-sm, px-2.5, py-1

---

## 전체 Export

```typescript
// components/common/index.ts
export { IconInput } from './IconInput'
export { SearchInput } from './SearchInput'
export { LoadingButton } from './LoadingButton'
export { Badge, badgeVariants } from './Badge'
```

## Import 방법

```tsx
// 개별 import
import { IconInput } from '@/components/common/IconInput'
import { SearchInput } from '@/components/common/SearchInput'

// 한 번에 import
import { IconInput, SearchInput, LoadingButton, Badge } from '@/components/common'
```

## 디자인 시스템

모든 컴포넌트는 다음 원칙을 따릅니다:

- **색상**: oklch 색상 시스템 사용, 다크모드 자동 지원
- **애니메이션**: Framer Motion, Spring 애니메이션 선호
- **스타일**: `cn()` 함수로 클래스 병합, tailwind-merge 사용
- **접근성**: 완전한 ARIA 속성 지원, 키보드 네비게이션
- **타입 안전성**: TypeScript strict mode, 모든 props 타입 정의
- **확장성**: forwardRef로 ref 전달, 모든 HTML 속성 지원

## 코드 중복 감소

LoginForm 리팩토링 결과:

- **Before**: 66줄 (아이콘 Input 패턴 반복)
- **After**: 45줄 (IconInput, LoadingButton 사용)
- **감소율**: ~32% 코드 감소

추가로 다른 폼에서 재사용 시 개발 시간이 대폭 단축됩니다.
