import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

export const env = createEnv({
  /**
   * 서버 사이드 환경 변수
   * NEXT_PUBLIC_ 접두사 없이 서버에서만 사용 가능
   */
  server: {
    // 예시: DATABASE_URL: z.string().url(),
    NODE_ENV: z
      .enum(['development', 'test', 'production'])
      .default('development'),
  },

  /**
   * 클라이언트 사이드 환경 변수
   * NEXT_PUBLIC_ 접두사 필수
   */
  client: {
    // 예시: NEXT_PUBLIC_API_URL: z.string().url(),
  },

  /**
   * 런타임 환경 변수 매핑
   */
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    // 클라이언트 환경 변수 추가 시:
    // NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },

  /**
   * 빌드 시 환경 변수 검증 건너뛰기
   * CI/CD에서는 false로 설정 권장
   */
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,

  /**
   * 빈 문자열을 undefined로 처리
   */
  emptyStringAsUndefined: true,
})
