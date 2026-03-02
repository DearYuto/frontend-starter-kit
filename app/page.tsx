'use client'

import Link from 'next/link'

import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Database,
  Layout,
  Palette,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react'

import { LoginForm } from '@/components/features/LoginForm'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    title: 'Next.js 16',
    description: 'App Router와 Turbopack으로 빠른 개발 경험',
    icon: Code2,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'TypeScript',
    description: 'strict mode로 타입 안전성 보장',
    icon: Shield,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Tailwind CSS v4',
    description: 'CSS-first 설정으로 빠르고 유연한 스타일링',
    icon: Palette,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'shadcn/ui',
    description: '재사용 가능한 고품질 컴포넌트 라이브러리',
    icon: Layout,
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'React Query',
    description: '서버 상태 관리 및 캐싱',
    icon: Database,
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Framer Motion',
    description: '프로덕션급 애니메이션',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12,
    },
  },
}

export default function Home() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <>
      {/* Gradient Mesh Background */}
      <div className="gradient-mesh" />

      {/* Noise Overlay */}
      <div className="noise-overlay" />

      <div className="relative min-h-screen overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative">
          <div className="container relative z-10 mx-auto px-4 pb-32 pt-20">
            <motion.div
              style={{ y, opacity }}
              className="mx-auto max-w-5xl text-center"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mb-10 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 backdrop-blur-xl"
              >
                <Sparkles className="size-3.5 text-primary" />
                <span className="font-mono text-xs font-medium tracking-wide text-primary">
                  v1.0.0 • Production Ready
                </span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mb-6 text-7xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-8xl lg:text-[7rem]"
              >
                Next.js
                <br />
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                  Starter Kit
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
              >
                프로덕션 레디 스타터 킷
                <br />
                <span className="mt-1 inline-block font-mono text-sm font-medium text-foreground/70">
                  TypeScript • Tailwind • shadcn/ui
                </span>
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col gap-3 sm:flex-row sm:justify-center"
              >
                <Button
                  asChild
                  size="lg"
                  className="group relative overflow-hidden bg-primary text-base font-medium shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/25"
                >
                  <Link href="/dashboard">
                    대시보드 보기
                    <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="group border-border/60 text-base font-medium backdrop-blur-xl transition-all hover:border-border hover:bg-accent/50"
                >
                  <Link
                    href="https://github.com/DearYuto/frontend-starter-kit"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                    <Code2 className="ml-2 size-4 transition-transform group-hover:rotate-6" />
                  </Link>
                </Button>
              </motion.div>

              {/* Subtle Decorative Elements */}
              <div className="absolute -left-32 top-32 size-96 rounded-full bg-primary/5 blur-3xl" />
              <div className="absolute -right-32 top-48 size-[32rem] rounded-full bg-primary/3 blur-3xl" />
            </motion.div>
          </div>

          {/* Diagonal Separator */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-background" />
        </section>

        {/* Features Section */}
        <section className="relative py-32">
          <div className="container relative z-10 mx-auto px-4">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-16 text-center"
            >
              <h2 className="mb-3 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                강력한 기능들
              </h2>
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
                현대적인 웹 개발을 위한 최고의 도구들이 준비되어 있습니다
              </p>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <motion.div
                    key={feature.title}
                    variants={itemVariants}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="group"
                  >
                    <Card className="relative h-full overflow-hidden border border-border/60 bg-card/80 backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                      {/* Subtle Gradient Accent */}
                      <div
                        className={`absolute -right-16 -top-16 size-40 rounded-full bg-gradient-to-br ${feature.color} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-10`}
                      />

                      <CardHeader>
                        <div className="mb-3 inline-flex size-12 items-center justify-center rounded-lg bg-primary/8 transition-colors group-hover:bg-primary/12">
                          <Icon className="size-5 text-primary" />
                        </div>
                        <CardTitle className="text-xl font-semibold">
                          {feature.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {feature.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* Demo Form Section */}
        <section className="relative py-32">
          <div className="container relative z-10 mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-md"
            >
              {/* Section Header */}
              <div className="mb-8 text-center">
                <h2 className="mb-2 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                  폼 예제
                </h2>
                <p className="text-sm text-muted-foreground">
                  React Hook Form + Zod 유효성 검증
                </p>
              </div>

              {/* Form Card */}
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <Card className="border border-border/60 bg-card/90 backdrop-blur-xl shadow-xl shadow-black/5">
                  <CardHeader className="border-b border-border/40">
                    <CardTitle className="text-xl font-semibold">
                      로그인
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <LoginForm />
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background/80 to-transparent" />
        </section>
      </div>
    </>
  )
}
