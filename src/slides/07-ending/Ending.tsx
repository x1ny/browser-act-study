interface EndingProps {
  text?: string
  contact?: string
}

export default function Ending({ text = 'Thank You', contact }: EndingProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-16 text-center">
      <h1 className="text-6xl font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        {text}
      </h1>
      {contact && (
        <p className="mt-8 text-lg text-text-secondary">{contact}</p>
      )}
      <div className="mt-12 text-5xl text-text/[0.15] font-semibold" aria-hidden="true">
        Q&A
      </div>
    </div>
  )
}