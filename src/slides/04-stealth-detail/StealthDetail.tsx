const cards = [
  {
    emoji: '🛡️',
    title: '反检测引擎',
    body: '指纹伪装（Canvas / WebGL / 字体）、Navigator 标准化（抹除 webdriver 痕迹）、TLS 签名轮换',
  },
  {
    emoji: '👻',
    title: 'Headless 隐匿',
    body: 'headless 模式下不暴露常见自动化信号，headed 模式同样保持反检测能力',
  },
  {
    emoji: '🌐',
    title: '代理网络',
    body: 'Dynamic Proxy（区域 IP 轮换）、Static Proxy（固定 IP 养号）、Custom Proxy（自备代理）',
  },
  {
    emoji: '🔒',
    title: '隐私隔离',
    body: 'cookies、登录态、页面内容均本地存储。浏览器指纹独立，网站无法跨实例关联',
  },
  {
    emoji: '🔀',
    title: '两种子模式',
    body: 'Privacy（每次新指纹 + 空 profile）vs Fixed Identity（固定指纹 + 保留登录态）',
  },
]

export default function StealthDetail() {
  return (
    <div className="flex h-full flex-col justify-center px-16 py-20">
      <h2 className="mb-12 text-3xl font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        stealth 核心特性
      </h2>
      <div className="grid grid-cols-3 gap-5">
        {cards.map((card, idx) => {
          const isLastTwo = idx >= 3
          const style = isLastTwo
            ? idx === 3
              ? { gridColumn: '1 / 2' }
              : { gridColumn: '2 / 3' }
            : undefined

          return (
            <div key={card.title} style={style}>
              <Card {...card} />
            </div>
          )
        })}
      </div>
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3">
        <p className="text-sm leading-relaxed text-amber-800">
          <span className="font-semibold">💡 提示：</span>反爬对抗主要针对国外的反爬技术，部分高级功能免费版无法使用。
        </p>
      </div>
    </div>
  )
}

function Card({ emoji, title, body }: { emoji: string; title: string; body: string }) {
  return (
    <div className="rounded-[8px] border border-border bg-surface h-[180px] p-3">
      <div className="mb-3 text-3xl">{emoji}</div>
      <h3 className="mb-2 text-base font-semibold text-text text-[18px]!">{title}</h3>
      <p className="text-sm leading-relaxed text-text-secondary">{body}</p>
    </div>
  )
}