'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { BarChart3, FileText, Home, Settings, Users } from 'lucide-react'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

const menuItems = [
  {
    title: '홈',
    icon: Home,
    href: '/',
  },
  {
    title: '대시보드',
    icon: BarChart3,
    href: '/dashboard',
  },
  {
    title: '사용자',
    icon: Users,
    href: '/dashboard/users',
  },
  {
    title: '분석',
    icon: FileText,
    href: '/dashboard/analytics',
  },
  {
    title: '문서',
    icon: FileText,
    href: '/dashboard/docs',
  },
  {
    title: '설정',
    icon: Settings,
    href: '/dashboard/settings',
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>메뉴</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                const Icon = item.icon

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link href={item.href}>
                        <Icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
