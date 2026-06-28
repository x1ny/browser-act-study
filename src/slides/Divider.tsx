interface DividerProps {
  section: string
  title: string
}

export default function Divider({ section, title }: DividerProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-16 text-center">
      <span className="text-8xl font-bold text-text/[0.15] select-none" aria-hidden="true">
        {section}
      </span>
      <h2 className="-mt-4 text-4xl font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        {title}
      </h2>
    </div>
  )
}