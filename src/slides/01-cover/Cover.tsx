interface CoverProps {
  title: string
  subtitle?: string
  speaker?: string
  date?: string
}

export default function Cover({ title, subtitle, speaker, date }: CoverProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-12 text-center">
      <h1
        className="max-w-3xl text-3xl font-semibold leading-snug tracking-tight"
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="mt-8 max-w-xl text-xl leading-relaxed text-text-secondary">
          {subtitle}
        </p>
      )}
      <div className="mt-12 space-y-1">
        {speaker && <p className="text-base font-medium text-text">{speaker}</p>}
        {date && <p className="text-base text-text-secondary">{date}</p>}
      </div>
    </div>
  )
}