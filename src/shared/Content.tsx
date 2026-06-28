import type { ReactNode } from 'react'

interface ContentProps {
  title: string
  children: ReactNode
}

export default function Content({ title, children }: ContentProps) {
  return (
    <div className="flex h-full flex-col justify-center px-16 py-20">
      <h2 className="mb-12 text-3xl font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        {title}
      </h2>
      <div className="text-lg leading-relaxed text-text-secondary">
        {children}
      </div>
    </div>
  )
}