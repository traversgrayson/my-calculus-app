'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

export default function ConditionalHeader({ children }: { children: ReactNode }) {
  const pathname = usePathname()?.replace(/\/+$/, '')

  if (pathname?.endsWith('/nccc-resources')) return null

  return children
}
