export function Bullet({ emoji, title, body }: { emoji: string; title: string; body: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent-glow text-xl">
        {emoji}
      </span>
      <div>
        <h3 className="text-lg font-medium text-text">{title}</h3>
        <p className="mt-0.5 text-base text-text-secondary">{body}</p>
      </div>
    </div>
  )
}