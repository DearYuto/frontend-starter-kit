'use client'

import { motion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  CreditCard,
  DollarSign,
  TrendingUp,
  Users,
} from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const stats = [
  {
    title: '총 수익',
    value: '₩45,231,000',
    change: '+20.1%',
    trend: 'up',
    icon: DollarSign,
    color: 'from-emerald-500 to-green-500',
  },
  {
    title: '활성 사용자',
    value: '2,350',
    change: '+180.1%',
    trend: 'up',
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: '거래 건수',
    value: '12,234',
    change: '+19%',
    trend: 'up',
    icon: CreditCard,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: '전환율',
    value: '3.24%',
    change: '+0.5%',
    trend: 'up',
    icon: Activity,
    color: 'from-orange-500 to-red-500',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 15,
    },
  },
}

export default function DashboardPage() {
  return (
    <>
      {/* Gradient Mesh Background */}
      <div className="gradient-mesh" />

      {/* Noise Overlay */}
      <div className="noise-overlay" />

      <div className="relative space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            대시보드
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            실시간 프로젝트 현황
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon

            return (
              <motion.div key={stat.title} variants={itemVariants}>
                <Card className="group relative overflow-hidden border border-border/60 bg-card/80 backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                  {/* Subtle Gradient Effect */}
                  <div
                    className={`absolute -right-16 -top-16 size-40 rounded-full bg-gradient-to-br ${stat.color} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-8`}
                  />

                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <div className="rounded-lg bg-primary/8 p-2 transition-colors group-hover:bg-primary/12">
                      <Icon className="size-4 text-primary" />
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-1.5">
                    <div className="text-3xl font-semibold tabular-nums tracking-tight">
                      {stat.value}
                    </div>

                    {/* Trend Indicator */}
                    <div className="flex items-center gap-1.5">
                      <div className="inline-flex items-center gap-0.5 rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary">
                        <TrendingUp className="size-3" />
                        {stat.change}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        vs 지난 달
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Welcome Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card className="relative overflow-hidden border border-primary/20 bg-gradient-to-br from-card/90 to-primary/5 backdrop-blur-xl shadow-xl shadow-black/5">
            {/* Subtle Decorative Elements */}
            <div className="absolute -left-24 -top-24 size-64 rounded-full bg-primary/8 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 size-72 rounded-full bg-primary/5 blur-3xl" />

            <CardHeader className="relative z-10">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="mb-1.5 text-2xl font-semibold">
                    환영합니다! 👋
                  </CardTitle>
                  <p className="text-sm font-medium text-primary">
                    Next.js Starter Kit Dashboard
                  </p>
                </div>
                <div className="rounded-full border border-primary/20 bg-primary/8 p-2.5">
                  <ArrowUpRight className="size-5 text-primary" />
                </div>
              </div>
            </CardHeader>

            <CardContent className="relative z-10">
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                이것은{' '}
                <span className="font-semibold text-foreground">
                  Next.js 스타터 킷
                </span>
                의 대시보드 예제입니다.
              </p>
              <div className="flex flex-wrap gap-2">
                {['shadcn/ui', 'Framer Motion', 'React Query', 'Zustand'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border/40 bg-background/60 px-2.5 py-1 text-xs font-medium backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  )
}
