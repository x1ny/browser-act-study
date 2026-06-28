export default function Captcha() {
  return (
    <div className="flex h-full flex-col justify-center px-12 py-4">
      <h2 className="mb-0 text-[24px]! font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        验证码对抗机制
      </h2>
      <p className="mb-0 max-w-2xl text-base text-text-secondary">
        browser-act 遇到验证码时，按两条路径逐级升级，先自动后人工，不卡死流程。
      </p>

      <div className="mt-1 space-y-3">
        {/* 路径 A */}
        <div className="rounded-xl border border-border bg-surface p-3">
          <div className="mb-1 flex items-center gap-2">
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">路径 A</span>
            <span className="text-xs text-text-secondary">chrome / chrome-direct 遇到验证码</span>
          </div>
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent-glow text-lg">🛡️</span>
            <div>
              <h3 className="text-[16px]! font-semibold text-text">stealth + 代理</h3>
              <p className="mt-0 text-sm leading-relaxed text-text-secondary">
                切换到 stealth 反检测浏览器，利用指纹伪装和代理网络绕过验证码，大部分情况无需额外操作。
              </p>
            </div>
          </div>
        </div>

        {/* 箭头 */}
        <div className="flex justify-center">
          <span className="text-sm text-text-secondary">↓ 仍失败</span>
        </div>

        {/* 路径 B */}
        <div className="rounded-xl border border-border bg-surface p-3">
          <div className="mb-1 flex items-center gap-2">
            <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">路径 B</span>
            <span className="text-xs text-text-secondary">stealth 遇到验证码 / 路径 A 失效</span>
          </div>
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent-glow text-lg">🤖</span>
            <div>
              <h3 className="text-[16px]! font-semibold text-text">solve-captcha</h3>
              <p className="mt-0 text-sm leading-relaxed text-text-secondary">
                将验证码图片自动识别并完成验证。适用常见图形/文字验证码。
              </p>
            </div>
          </div>
        </div>

        {/* 箭头 */}
        <div className="flex justify-center">
          <span className="text-sm text-text-secondary">↓ 失败 → 用户选择</span>
        </div>

        {/* 出口 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-border bg-surface p-3">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent-glow text-lg">🖥️</span>
              <div>
                <h3 className="text-[16px]! font-semibold text-text">headed 模式</h3>
                <p className="mt-0 text-sm leading-relaxed text-text-secondary">
                  打开可视化浏览器窗口，用户本地手动操作。适用需要肉眼识别或拖拽交互的验证码。
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-3">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-accent-glow text-lg">🚀</span>
              <div>
                <h3 className="text-[16px]! font-semibold text-text">remote-assist</h3>
                <p className="mt-0 text-sm leading-relaxed text-text-secondary">
                  生成远程控制链接，即使不在本地也能跨设备人工接管。适用所有无法自动化的场景。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3">
        <p className="text-sm leading-relaxed text-amber-800">
          <span className="font-semibold">💡 核心原则：</span>
          先自动，再人工。headed 和 remote-assist 必须同时提供给用户选择，不卡死流程。
        </p>
      </div>
    </div>
  )
}