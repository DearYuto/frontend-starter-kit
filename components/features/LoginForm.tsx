'use client'

import { useState } from 'react'

import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Loader2, Lock, Mail } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { type LoginFormData, loginSchema } from '@/lib/validation'

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))
      console.log('Login data:', data)
      toast.success('로그인 성공!', {
        description: '대시보드로 이동합니다.',
      })
    } catch (error) {
      toast.error('로그인 실패', {
        description: '이메일 또는 비밀번호를 확인해주세요.',
      })
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-foreground">
                이메일
              </FormLabel>
              <FormControl>
                <div className="group relative">
                  {/* Icon */}
                  <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
                    <Mail className="size-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                  </div>

                  {/* Input */}
                  <Input
                    type="email"
                    placeholder="example@email.com"
                    className="border border-border/60 bg-background/80 py-2.5 pl-10 backdrop-blur-sm transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:bg-background"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        {/* Password Field */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-foreground">
                비밀번호
              </FormLabel>
              <FormControl>
                <div className="group relative">
                  {/* Icon */}
                  <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
                    <Lock className="size-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                  </div>

                  {/* Input */}
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="border border-border/60 bg-background/80 py-2.5 pl-10 backdrop-blur-sm transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:bg-background"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <motion.div whileTap={{ scale: 0.98 }}>
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary py-2.5 text-sm font-medium shadow-md shadow-primary/20 transition-all hover:shadow-lg hover:shadow-primary/25 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                로그인 중...
              </>
            ) : (
              '로그인'
            )}
          </Button>
        </motion.div>

        {/* Demo Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="rounded-lg border border-dashed border-border/50 bg-muted/20 p-2.5 backdrop-blur-sm"
        >
          <p className="text-center text-xs text-muted-foreground">
            💡 이것은 데모 폼입니다
          </p>
        </motion.div>
      </form>
    </Form>
  )
}
