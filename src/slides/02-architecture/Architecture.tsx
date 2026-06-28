import architectureImg from './architecture.png'

interface ArchitectureProps {
  title: string
  description?: string
}

export default function Architecture({ title, description }: ArchitectureProps) {
  return (
    <div className="flex h-full flex-col justify-center px-12 py-16">
      <h2 className="mb-2 text-3xl font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        {title}
      </h2>
      {description && (
        <p className="mb-10 text-base text-text-secondary">{description}</p>
      )}
      <div className="flex flex-1 items-center justify-center overflow-hidden">
        <img
          src={architectureImg}
          alt={title}
          className="max-h-full max-w-full rounded-xl object-contain"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
        />
      </div>
    </div>
  )
}