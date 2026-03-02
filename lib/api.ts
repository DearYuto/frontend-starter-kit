/**
 * API 클라이언트 유틸리티
 * fetch wrapper with error handling and type safety
 */

export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    message?: string
  ) {
    super(message || `API Error: ${status} ${statusText}`)
    this.name = 'ApiError'
  }
}

interface FetchOptions extends RequestInit {
  params?: Record<string, string>
}

/**
 * 타입 안전 fetch wrapper
 */
export async function api<T>(
  url: string,
  options: FetchOptions = {}
): Promise<T> {
  const { params, ...fetchOptions } = options

  // URL에 쿼리 파라미터 추가
  const urlWithParams = params ? `${url}?${new URLSearchParams(params)}` : url

  const response = await fetch(urlWithParams, {
    ...fetchOptions,
    headers: {
      'Content-Type': 'application/json',
      ...fetchOptions.headers,
    },
  })

  if (!response.ok) {
    throw new ApiError(
      response.status,
      response.statusText,
      await response.text()
    )
  }

  return response.json() as Promise<T>
}

/**
 * GET 요청
 */
export function get<T>(url: string, options?: FetchOptions): Promise<T> {
  return api<T>(url, { ...options, method: 'GET' })
}

/**
 * POST 요청
 */
export function post<T>(
  url: string,
  data?: unknown,
  options?: FetchOptions
): Promise<T> {
  return api<T>(url, {
    ...options,
    method: 'POST',
    body: JSON.stringify(data),
  })
}

/**
 * PUT 요청
 */
export function put<T>(
  url: string,
  data?: unknown,
  options?: FetchOptions
): Promise<T> {
  return api<T>(url, {
    ...options,
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

/**
 * PATCH 요청
 */
export function patch<T>(
  url: string,
  data?: unknown,
  options?: FetchOptions
): Promise<T> {
  return api<T>(url, {
    ...options,
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

/**
 * DELETE 요청
 */
export function del<T>(url: string, options?: FetchOptions): Promise<T> {
  return api<T>(url, { ...options, method: 'DELETE' })
}
