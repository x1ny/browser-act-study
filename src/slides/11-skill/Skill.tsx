const skillDoc = `## 核心交互

根据任务选择一种路径：

**轻量提取（高级 WebFetch 替代方案）** — 只读内容提取，支持
JS 渲染和反爬绕过。无需登录、无需会话、无需浏览器状态——
每次调用独立，多个 URL 可并行执行：

  browser-act stealth-extract <url>
  browser-act stealth-extract <url> --content-type markdown
  browser-act stealth-extract <url> --dynamic-proxy <region>

**完整浏览器自动化** — 打开 → 索引 → 交互 → 验证 → 关闭：

  # 1. 打开浏览器
  browser-act --session <name> browser open <id> <url>

  # 2. 获取页面可交互元素索引
  browser-act --session <name> state
  # 输出示例：[1] <a /> 了解更多, [2] input "搜索"

  # 3. 通过索引号进行交互
  browser-act --session <name> input 2 "搜索关键词"
  browser-act --session <name> click 3

  # 4. 等待页面稳定后重新获取索引（页面变化后旧索引失效）
  browser-act --session <name> wait stable
  browser-act --session <name> state

  # 5. 提取数据
  browser-act --session <name> get markdown
  browser-act --session <name> network requests --type xhr

  # 6. 关闭会话
  browser-act session close <name>

## 核心命令

所有浏览器操作命令都需要 --session <name>。

会话规则：
- 一个浏览器支持多个并行会话——每个会话是独立窗口，共享登录态
- 会话名称标识当前运行中的会话记录，不是持久化句柄
- 所有权判定：扫描你的工具调用历史，查找之前是否有
  browser open --session <name> 命令来确定该会话是否属于你

导航：
  browser-act --session <name> navigate <url>
  browser-act --session <name> back / forward / reload

页面状态与交互：
  browser-act --session <name> state
  browser-act --session <name> screenshot
  browser-act --session <name> click <index>
  browser-act --session <name> input <index> "文本"
  browser-act --session <name> select <index> "选项"
  browser-act --session <name> keys "Enter"
  browser-act --session <name> scroll down
  browser-act --session <name> upload <index> <文件路径>

数据提取：
  browser-act --session <name> get title
  browser-act --session <name> get html
  browser-act --session <name> get markdown
  browser-act --session <name> get text <index>
  browser-act --session <name> get value <index>
  browser-act --session <name> network requests
  browser-act --session <name> network request <id>

JavaScript：
  browser-act --session <name> eval "document.title"

等待：
  browser-act --session <name> wait stable
  browser-act --session <name> wait stable --timeout 60000
  browser-act --session <name> wait --selector ".btn" --state visible

人工验证：
  browser-act --session <name> solve-captcha
  browser-act --session <name> remote-assist --objective "描述"

会话管理：
  browser-act session list
  browser-act session close <name>

## 三种浏览器类型

chrome — 导入本地 Chrome 登录态后独立运行，适合复用已有登录
的自动化场景。

chrome-direct — 直接操控用户正在运行的 Chrome，继承所有扩展、
证书和配置。零配置即可接入企业 SSO。

stealth — 内置反检测引擎的独立浏览器实例。支持多实例并行采集。
headless 模式下保持完整反检测能力。

## 验证码策略

当本地浏览器遇到验证码时，按顺序尝试：
1. 创建 stealth 浏览器 + 代理 — 切换到反检测环境
2. solve-captcha — 尝试自动识别
3. remote-assist — 以上全部失败，请求人工帮助

## 人机协作

当用户需要自己操作浏览器时，必须调用 remote-assist。
触发 remote-assist 的信号：
- 需要手动交互（输入密码、点击按钮、拖拽验证码等）
- 需要完成浏览器外的验证（扫码、接听电话、按安全密钥等）
- 用户明确表示"我自己来" / "让我处理"

## 语言

使用用户所用的语言进行回复。`

export default function Skill() {
  return (
    <div className="flex h-full flex-col justify-center px-12 py-8">
      <h2 className="mb-1 text-[24px]! font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        Skill — Agent如何使用Browser-Act CLI的操作指南
      </h2>
      <p className="mb-0 max-w-2xl text-base text-text-secondary">
        Browser-Act CLI 提供了命令式的浏览器操作接口，任何能执行Bash命令的Agent都可以直接使用它，而Skill则是关于如何调用CLI命令的操作指南。
      </p>

      <div className="mt-4 overflow-hidden rounded-xl border border-border">
        <div className="flex items-center gap-2 border-b border-border bg-bg px-5 py-2.5">
          <span className="text-xs font-medium text-text-secondary">skill.md</span>
        </div>
        <div className="max-h-[420px] overflow-y-auto bg-[#fafbfc] px-5 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="font-mono text-[14px]! leading-6 text-[#475569] whitespace-pre-wrap">
            {skillDoc}
          </div>
        </div>
      </div>
    </div>
  )
}