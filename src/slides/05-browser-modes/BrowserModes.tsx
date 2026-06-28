const modes = [
  {
    emoji: '🌐',
    title: 'chrome',
    body: '导入本地 Chrome 登录态后独立运行，适合复用已有登录的自动化场景。每次都是独立的新的环境。',
  },
  {
    emoji: '🖥️',
    title: 'chrome-direct',
    body: '通过 CDP 直接操控用户正在运行的 Chrome 浏览器，继承所有扩展、证书、SSO 配置。零配置即可接入企业认证，方便但无隐私隔离。',
  },
  {
    emoji: '🛡️',
    title: 'stealth',
    body: '内置反检测引擎的独立浏览器实例。指纹伪装、TLS 签名轮换、代理网络，headless 模式下不暴露自动化信号。支持 Dynamic / Static / Custom Proxy，免费版本最多 5 个并行实例。',
  },
]

export default function BrowserModes() {
  return (
    <div className="flex h-full flex-col justify-center px-16 py-20">
      <h2 className="mb-12 text-2xl font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        三种浏览器模式
      </h2>
      <div className="flex flex-col gap-4">
        {modes.map((mode) => (
          <div
            key={mode.title}
            className="flex items-start gap-5 rounded-2xl border border-border bg-surface p-5"
          >
            <div className="text-2xl">{mode.emoji}</div>
            <div>
              <h3 className="my-1 text-[18px]! font-semibold text-text">{mode.title}</h3>
              <p className="text-sm leading-relaxed text-text-secondary">{mode.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}