const commands = [
  { cmd: 'browser-act --session s1 browser open stealth-1 https://example.com', note: '打开浏览器并导航到目标页面' },
  { cmd: 'browser-act --session s1 state', note: '获取页面可交互元素索引列表' },
  { cmd: 'browser-act --session s1 click 3', note: '点击索引为 3 的元素' },
  { cmd: 'browser-act --session s1 get markdown', note: '提取页面内容为 Markdown' },
  { cmd: 'browser-act session close s1', note: '关闭会话，释放资源' },
]

const tags = [
  { label: '导航交互', color: 'bg-blue-500' },
  { label: '数据提取', color: 'bg-emerald-500' },
  { label: '网络捕获', color: 'bg-amber-500' },
  { label: '会话管理', color: 'bg-violet-500' },
  { label: '人机协作', color: 'bg-rose-500' },
]

export default function CliOverview() {
  return (
    <div className="flex h-full flex-col justify-center px-16 py-20">
      <h2 className="mb-6 text-3xl font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        browser-act CLI — 统一操作层
      </h2>
      <p className="mb-10 max-w-xl text-lg leading-relaxed text-text-secondary">
        通过 Chrome DevTools Protocol 将三种浏览器封装为统一操作接口，
        提供 30+ 个标准化命令，抹平底层浏览器差异。
      </p>

      <div className="overflow-hidden rounded-xl border border-border bg-[#1e1e1e]">
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          <span className="ml-2 text-xs text-white/40">terminal</span>
        </div>
        <pre className="overflow-x-auto px-5 py-4">
          <code className="font-mono text-sm leading-7">
            {commands.map(({ cmd, note }, i) => (
              <div key={i}>
                <span className="text-[#94a3b8] select-none">$ </span>
                <span className="text-[#e2e8f0]">{cmd}</span>
                <span className="text-[#64748b]">  # {note}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag.label}
            className="inline-flex items-center gap-2 rounded-lg bg-text/[0.04] px-3 py-1.5 text-sm text-text-secondary"
          >
            <span className={`h-2 w-2 rounded-full ${tag.color}`} />
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  )
}