import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
}

export default function SwipeCard({ children, className = '' }: Props) {
  return <div className={`swipe-card ${className}`}>{children}</div>
}
