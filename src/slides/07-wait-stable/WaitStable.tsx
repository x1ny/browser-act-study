import { useState } from 'react'
import waitStableImg from './wait-stable.png'

const challenges = [
  {
    title: '流量甄别',
    body: '面对混杂了海量广告和埋点请求的动态流量，系统很难准确甄别出核心业务数据何时才算真正加载完毕。',
  },
  {
    title: '伪平稳状态',
    body: '网页在骨架屏或 Loading 动画切换的间隙会产生"伪平稳状态"，极易欺骗算法导致过早抓取到空白内容。',
  },
  {
    title: '空间交互依赖',
    body: '许多内容必须依靠空间交互（如模拟滚动）才能激活前端渲染，单纯的被动等待容易陷入内容残缺的死锁。',
  },
  {
    title: '永不静止的组件',
    body: '遇到倒计时或实时弹幕等永不静止的组件，需要在数据完整性与服务器算力崩溃之间精细调校强行截断的时间线。',
  },
]

export default function WaitStable() {
  const [tab, setTab] = useState<'compare' | 'challenges'>('compare')

  return (
    <div className="flex h-full flex-col justify-center px-12 py-8">
      <h2 className="mb-1 text-[24px]! font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
      【命令详解】wait stable — 等待页面渲染完成
      </h2>

      {/* Tabs */}
      <div className="mb-1 flex gap-1 rounded-xl bg-text/[0.04] p-1 w-fit">
        <button
          onClick={() => setTab('compare')}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
            tab === 'compare'
              ? 'bg-white text-text shadow-sm'
              : 'text-text-secondary hover:text-text'
          }`}
        >
          方案对比
        </button>
        <button
          onClick={() => setTab('challenges')}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
            tab === 'challenges'
              ? 'bg-white text-text shadow-sm'
              : 'text-text-secondary hover:text-text'
          }`}
        >
          技术难点
        </button>
      </div>

      {tab === 'compare' ? (
        <>
          <p className="mb-0 max-w-2xl text-base text-text-secondary">
            现代网站大量使用 JavaScript 动态渲染内容，传统的 curl / fetch 只能拿到空壳 HTML。browser-act 打开完整浏览器引擎执行 JS，通过 wait stable 等待页面稳定后再提取，
            确保获取到的是用户实际看到的完整内容。
          </p>
          <div className="flex flex-1 items-center justify-center overflow-hidden">
            <img
              src={waitStableImg}
              alt="wait stable 对比"
              className="max-h-full max-w-full rounded-xl object-contain"
              style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
            />
          </div>
        </>
      ) : (
        <div>
          <p className="mb-0 max-w-2xl text-base text-text-secondary">
          网页何时候才算加载完、稳定下来是所有自动化框架都在全力攻克的共同痛点。它的含金量不在于“算法有多深奥”，而在于“工程调优和策略逻辑有多完美”。
          </p>
          <div className="space-y-4 mt-[32px]!">
            {challenges.map((item, i) => (
              <div key={item.title} className="flex items-start gap-4">
                <span className="mt-0 flex w-7 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-medium text-amber-700">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[16px]! font-semibold text-text">{item.title}</h3>
                  <p className="mt-0 text-sm leading-relaxed text-text-secondary">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}