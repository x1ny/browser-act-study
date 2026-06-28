export function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl border border-border bg-bg p-5">
      <code className="font-mono text-sm leading-relaxed text-accent">
        {code}
      </code>
    </pre>
  )
}