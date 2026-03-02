import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { get, post } from '@/lib/api'

interface User {
  id: string
  name: string
  email: string
}

/**
 * 사용자 목록 조회
 */
export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => get<User[]>('/api/users'),
  })
}

/**
 * 사용자 상세 조회
 */
export function useUser(userId: string) {
  return useQuery({
    queryKey: ['users', userId],
    queryFn: () => get<User>(`/api/users/${userId}`),
    enabled: !!userId,
  })
}

/**
 * 사용자 생성
 */
export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Omit<User, 'id'>) => post<User>('/api/users', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}
