import { useState } from 'react'

const output = `[1] <a href="/news" /> 最新动态
[2] <input type="text" placeholder="搜索关键词…" /> "搜索"
[3] <button type="submit" /> 搜索
[4] <a href="/products" /> 产品中心
[5] <a href="/pricing" /> 定价方案
[6] <select aria-label="语言" /> "中文"
[7] <button class="primary" /> 立即注册
[8] <a href="/login" /> 登录
[9] <input type="checkbox" /> 记住我
[10] <textarea placeholder="请输入留言…" /> ""`

const details = [
  {
    title: 'DOM 遍历与索引',
    body: '扫描页面中所有可交互的 HTML 元素（链接、按钮、输入框、下拉框、复选框等），按 DOM 树深度优先顺序分配唯一数字索引，确保每次调用 state 返回的索引号保持一致。',
  },
  {
    title: '元素信息提取',
    body: '对每个元素提取关键属性：标签类型（a / button / input / select）、可见文本内容、placeholder、当前值。过滤掉不可见或 disabled 的元素，避免 Agent 误操作。',
  },
  {
    title: '索引映射与交互',
    body: 'Agent 无需记忆 CSS 选择器或 XPath，只需通过 state 返回的索引号即可调用 click / input / select 等命令。state 是 browser-act 所有交互命令的"导航地图"。',
  },
  {
    title: '增量更新',
    body: '页面交互后（如点击链接、提交表单），DOM 结构可能发生变化。Agent 需重新调用 state 获取最新索引，旧索引号在页面变更后自动失效，避免误操作。',
  },
]

const scenarios = [
  {
    title: '表单自动填写',
    body: '先调用 state 获取所有输入框索引，再依次 input 填入用户名、密码、邮箱等字段，最后 click 提交按钮。无需手动编写选择器，适配任何网站的表单结构。',
  },
  {
    title: '列表批量点击',
    body: 'state 返回搜索结果列表中的所有链接索引，Agent 遍历索引依次点击，实现批量打开详情页。配合 wait stable 确保每次点击后页面加载完毕。',
  },
  {
    title: '下拉菜单选择',
    body: 'state 识别页面中的 <select> 元素，Agent 调用 select 命令按选项文本切换。适用于筛选条件、排序方式、分页大小等动态交互场景。',
  },
]

export default function State() {
  const [tab, setTab] = useState<'overview' | 'details' | 'scenarios'>('overview')

  return (
    <div className="flex h-full flex-col justify-center px-12 py-8">
      <h2 className="mb-1 text-[24px]! font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        state — 页面交互元素索引
      </h2>

      <div className="mb-1 flex gap-1 rounded-xl bg-text/[0.04] p-1 w-fit">
        <button
          onClick={() => setTab('overview')}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
            tab === 'overview'
              ? 'bg-white text-text shadow-sm'
              : 'text-text-secondary hover:text-text'
          }`}
        >
          功能概述
        </button>
        <button
          onClick={() => setTab('details')}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
            tab === 'details'
              ? 'bg-white text-text shadow-sm'
              : 'text-text-secondary hover:text-text'
          }`}
        >
          技术实现
        </button>
        <button
          onClick={() => setTab('scenarios')}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
            tab === 'scenarios'
              ? 'bg-white text-text shadow-sm'
              : 'text-text-secondary hover:text-text'
          }`}
        >
          应用场景
        </button>
      </div>

      {tab === 'overview' ? (
        <>
          <p className="mb-0 max-w-2xl text-base text-text-secondary">
            state 是 browser-act 所有交互操作的基础。它将页面中所有可交互元素分配唯一索引号，
            Agent 通过索引号即可完成点击、输入、选择等操作，无需关心底层 DOM 结构。
          </p>
          <div className="overflow-hidden rounded-xl border border-border bg-[#1e1e1e]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-2.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
              <span className="ml-2 text-xs text-white/40">terminal</span>
            </div>
            <div className="border-b border-white/5 px-5 py-3">
              <span className="text-[#94a3b8] select-none text-sm">$ </span>
              <span className="text-[#e2e8f0] text-sm">browser-act --session s1 state</span>
              <span className="text-[#64748b] text-sm">  # 获取页面可交互元素列表</span>
            </div>
            <div className="max-h-[360px] overflow-y-auto px-5 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <pre className="font-mono text-[14px]! leading-6 text-[#94a3b8] whitespace-pre-wrap">
                {output}
              </pre>
            </div>
          </div>
        </>
      ) : tab === 'scenarios' ? (
        <div className="max-h-[440px] overflow-y-auto pr-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <p className="mb-0 max-w-2xl text-base text-text-secondary">
            state 为 Agent 提供了一套"所见即所得"的交互模型，广泛应用于以下典型场景。
          </p>
          <div className="space-y-4 mt-4">
            {scenarios.map((item, i) => (
              <div key={item.title} className="flex items-start gap-4">
                <span className="mt-0 flex w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent-glow text-sm font-medium text-accent">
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
      ) : (
        <div>
          <p className="mb-0 max-w-2xl text-base text-text-secondary">
            state 的设计哲学是"让 Agent 像人类一样浏览网页"——不需要记忆 CSS 选择器，只需要看懂数字索引。
          </p>
          <div className="space-y-4 mt-[32px]">
            {details.map((item, i) => (
              <div key={item.title} className="flex items-start gap-4">
                <span className="mt-0 flex w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent-glow text-sm font-medium text-accent">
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