# 学习笔记

> 项目学习零散笔记

---

## browser-act 基础架构分析

### 一、整体定位

browser-act 是一个 **浏览器自动化 CLI 工具**，专为 AI 编程代理设计。它运行完整的浏览器引擎，提供导航、交互、数据提取、网络捕获、截图、表单自动化等能力。

核心产物是 **SKILL.md**——一种供 AI 代理使用的技能文件，包含 YAML 前置元数据和可执行指令。

```
仓库结构:
├── browser-act/              # 入口技能（SKILL.md）
│   └── SKILL.md              # 定义 browser-act CLI 的使用方式
├── browser-act-skill-forge/  # 技能生成器（通过网站探索生成可复用技能）
│   ├── SKILL.md              # 五阶段工作流定义
│   └── references/           # 参考文件
│       ├── exploration_extraction.md   # 提取类探索规范
│       ├── exploration_operation.md    # 操作类探索规范
│       └── output_template.md          # 输出文件模板
├── solutions/                # 预构建技能（按类别组织）
│   ├── ecommerce/            # 电商（Amazon, Taobao, Goofish 等）
│   ├── lead-generation/      # 线索生成（Google Maps, LinkedIn, GitHub 等）
│   ├── social-listening/     # 社媒监听（X, Instagram, Facebook, 小红书等）
│   ├── search-research/      # 搜索研究（Google SERP, 新闻, 图片, 深度爬虫）
│   └── video-platforms/      # 视频平台（YouTube, TikTok）
├── docs/                     # 面向用户的文档
└── AGENTS.md                 # 仓库规范
```

### 二、核心组件

#### 2.1 browser-act（入口技能）

- **文件**: `browser-act/SKILL.md`
- **版本**: 2.0.2
- **安装**: `uv tool install browser-act-cli --python 3.12`
- **强制工作流**: 执行任何 `browser-act` 命令前，必须先运行 `browser-act get-skills core --skill-version 2.0.2`
- **核心能力**:
  - 轻量级提取：快速获取 JS 渲染内容，无需打开浏览器会话
  - 会话管理：多浏览器隔离，多账户并行操作
  - 验证辅助：交互式挑战时协助完成
  - 复杂交互：DOM 内容提取、网络捕获（XHR/fetch/HAR）、截图、表单填写、文件上传
  - 人机协作：headed 模式 + 远程协助
  - 安全控制：Confirmation Gate 协议，浏览器创建/删除/敏感操作需用户确认

#### 2.2 browser-act-skill-forge（技能生成器）

- **文件**: `browser-act-skill-forge/SKILL.md`
- **版本**: 1.0.6
- **核心功能**: 将任意网站的数据提取或操作需求转化为可复用的 Skill 包
- **五阶段工作流**:

```
Phase 0 (Tool Detection) → Phase 1 (Requirements Analysis) → [Loop: Phase 2 (Exploration) → Phase 3 (Generation)] → Delivery
```

| 阶段 | 说明 |
|------|------|
| Phase 0 | 工具检测 — 加载 browser-act 技能，确认 API Key 配置 |
| Phase 1 | 需求分析 — 解析业务意图、目标站点、执行意图，确认执行计划 |
| Phase 2 | 能力探索 — 按优先级 API → UI Trigger + Network → DOM 探索数据获取方式 |
| Phase 3 | 技能生成 — JS 封装为 Python 脚本 → 验证 → 生成 SKILL.md → 合规自检 |
| Delivery | 交付 — 自动化测试 → 安装 Skill → 报告结果 → 执行（如有执行意图） |

### 三、数据获取策略优先级

探索阶段遵循严格的降级策略：

```
API 端点直接调用 (fetch)
  ↓ 失败
UI 触发 + Network 捕获 (HAR/network requests)
  ↓ 失败
DOM 提取 (querySelector)
  ↓ 失败
AI Workflow (视觉操作)
  ↓ 失败
报告障碍
```

### 四、生成产物结构

每个 Skill 包是一个目录：

```
output/{skill-name}/{site-slug}-{capability-slug}/
├── SKILL.md          # 技能描述 + 调用指令
└── scripts/
    └── {feature-name}.py   # Python 封装 JS 片段
```

- **SKILL.md**: 包含 YAML 元数据、前置条件、能力组件（API/DOM/Network Capture/AI Workflow/Composite）、枚举参数、分页策略、成功标准、已知限制
- **Python 脚本**: 仅负责组装 JS 字符串，通过 argparse 参数化业务参数，selectors/endpoints 硬编码在 JS 中
- **命名规范**: kebab-case（小写、连字符），如 `amazon-product-search.py`

### 五、解决方案分类

| 类别 | 数量 | 典型场景 |
|------|------|----------|
| ecommerce | 19 | Amazon 产品/评论/搜索、Taobao 搜索/商品/评论、Goofish 二手 |
| lead-generation | 13 | Google Maps 商家、LinkedIn 职位、GitHub 贡献者、ProductHunt |
| social-listening | 26 | X/Twitter、Instagram、Facebook、小红书、Reddit、知乎、Trustpilot |
| search-research | 6 | Google SERP/新闻/图片、深度爬虫、Web 研究助手 |
| video-platforms | 14 | YouTube 视频/频道/评论/字幕、TikTok 搜索/用户/话题 |

### 六、关键设计原则

1. **API 优先**: 优先探索 API 端点，仅在 API 不可行时回退到 DOM
2. **一次探索，永久复用**: 生成的 Skill 避免重复探索成本
3. **数据本地化**: 所有 cookies、登录会话、页面内容存储在本地，不上传
4. **安全边界**: 操作范围 = 用户手动能在浏览器中做的事情，不绕过认证
5. **效率规则**: 每个浏览器往返必须有信息增益，合并 eval 减少往返次数
6. **选择器优先级**: `data-testid > id > name > aria-label > 结构路径`，避免 `:nth-child`
7. **框架快速失败**: 访问框架内部状态（`__vue_app__` 等）失败一次后立即切换方案
8. **部分成功 = 成功**: 核心能力验证通过即算成功，不完整部分标注 `[collection failed]`

---

## Stealth 浏览器

> browser-act-cli 是**闭源**的，通过 PyPI 分发。以下内容基于官方文档和实际使用观察总结。

### 定位

browser-act 内置的**反检测浏览器**，三种浏览器类型（chrome / chrome-direct / stealth）之一。本地运行，但需要 API key 激活。

### 反检测能力

| 能力 | 说明 |
|------|------|
| 指纹伪装 | Canvas/WebGL/字体/插件等信号保持一致 |
| Navigator 标准化 | 抹掉 `webdriver`、`chrome.runtime` 等自动化痕迹 |
| TLS 签名轮换 | 匹配真实浏览器的 TLS 指纹 |
| Headless 隐匿 | headless 模式下不暴露常见自动化信号 |

### 两种子模式

| 模式 | 创建命令 | 指纹 | 登录态 | 适用场景 |
|------|----------|------|--------|----------|
| Privacy | `--private true` | 每次会话新指纹 + 空 profile | 不保留 | 一次性采集、公开数据 |
| Fixed Identity | `--private false`（默认） | 固定指纹 | 保留 | 多账户养号、长期会话 |

### 代理支持（仅 stealth 可用）

| 代理类型 | 命令 | 特点 |
|----------|------|------|
| Dynamic Proxy | `--dynamic-proxy <region>` | 区域 IP 轮换，每次浏览器重启自动换 IP |
| Static Proxy | `--static-proxy <proxy_id>` | 固定 IP，适合养号/API 白名单 |
| Custom Proxy | `--custom-proxy <url>` | 用户自备 HTTP/SOCKS5 代理 |

### 关键特性

- 默认 headless 运行，headed 模式下也保持反检测能力
- 支持 `remote-assist` 人工接管（headless 下也能用）
- 最多 20 个 stealth 浏览器实例
- 所有数据（cookies、登录态、页面内容）本地存储，不离开本机
- 例外：`solve-captcha` 会将验证码图片发送到 browser-act 云端进行识别

### 与其他浏览器类型对比

| 类型 | 运行方式 | 反检测 | 适用场景 |
|------|----------|--------|----------|
| chrome | 导入本地 Chrome 登录态后独立运行 | 无 | 复用已有登录的自动化 |
| chrome-direct | 直接操控用户正在运行的 Chrome（CDP） | 无 | 需要扩展/证书/SSO 的场景 |
| **stealth** | 独立反检测浏览器实例 | 内置 | 绕过反爬、批量采集、多账户 |

### 跨浏览器隔离模型

- **Browser = 身份**：独立的 cookies、profile、指纹、代理
- **Session = 工作空间**：单次任务的页面状态、标签页、命令流
- 一个 browser 可以有多个 session（共享登录态，各自独立工作）
- 跨 browser 并行 = 完全隔离的多身份并行操作

---

## 定价与付费功能详解

> 来源：https://www.browseract.com/pricing

### 先理解 Credit 是什么

Credit 是 browser-act 的通用计费单位，所有云端服务都从 credit 池中扣除。本地浏览器操作（导航、点击、截图、eval 等）不消耗 credit，只有用到云端资源时才扣。

**Credit 消耗项：**

| 消耗项 | 费率 | 说明 |
|--------|------|------|
| Dynamic Proxy 流量 | 5,000 Credits/GB | 走 browser-act 代理网络的流量 |
| Static Proxy 租用 | Credits/Proxy/月 | 按月租用固定 IP，按地区和等级定价 |
| Workflow Step | 5 Credits/Step | AI 驱动的任务执行（含代理和 CAPTCHA） |
| 指纹浏览器超量 | 第 6 个起计费 | 前 5 个免费 |

**各版本 credit 配额：**

| 版本 | 月费 | Credits |
|------|------|---------|
| Free | $0 | 100/天（每日重置） |
| Basic | $13/月 | 10,000/月 |
| Essential | $56/月 | 50,000/月 |
| Advanced | $96/月 | 100,000/月 |

---

### 付费功能详解

#### 1. Static Proxy（静态代理）—— 付费独有

**是什么**：browser-act 提供的长期固定 IP 地址。你租用后绑定到 stealth 浏览器，该浏览器每次连接都使用同一个 IP。

**解决什么问题**：多账户养号需要每个账户有独立、稳定的 IP 身份。如果用动态 IP（每次换 IP），网站会检测到同一个账户从不同 IP 登录，触发风控。

**为什么不能用自己的代理代替**：可以，用 `--custom-proxy` 绑定自己的代理。但 browser-act 的 static proxy 的好处是托管服务——你不用自己买 VPS 搭代理、不用维护 IP 信誉。

**Free 版为什么没有**：static proxy 是物理资源（IP 地址 + 带宽），有硬成本，不可能免费提供。

**配额**：Basic 5 个、Essential 25 个、Advanced 50 个。每个 proxy 对应一个独立账户身份。

#### 2. Dynamic Proxy（动态代理）—— 所有版本可用，但需 credit

**是什么**：browser-act 的代理网络，提供真实住宅 IP，每次浏览器重启自动轮换到一个新 IP。覆盖 37 个国家/地区。

**解决什么问题**：批量采集公开数据时，用同一个 IP 频繁请求会被封。动态代理每次换 IP，绕过基于 IP 的频控和封禁。

**免费版能用吗**：技术上可以，但 100 credits/天基本不够。5,000 credits 才能买 1GB 流量，免费版攒 50 天才够。所以实际是付费才能用的功能。

**"真实住宅 IP"的含义**：不是数据中心的 IP，而是看起来像普通家庭宽带的 IP，反爬系统更难识别。

#### 3. Fingerprint Browser（指纹浏览器）—— 前 5 个免费，超量付费

**是什么**：stealth 浏览器的核心——为每个浏览器实例生成独特的浏览器指纹（Canvas、WebGL、字体、插件等组合），让每个浏览器看起来像不同的真实设备。

**解决什么问题**：普通浏览器即使换了 IP，指纹没变，网站仍能通过指纹关联你是同一个用户。指纹浏览器给每个账户一个独立的"数字身份"。

**为什么免费 5 个**：等于免费给你 5 个独立身份。5 个以内可以免费做多账户操作。超过 5 个需要付费。

**每个浏览器指纹是独立的**：浏览器 A 和浏览器 B 的指纹完全不同，网站无法关联。

#### 4. 同时任务数（Simultaneous Tasks）—— 付费独有差距

**是什么**：可以同时运行多少个自动化任务。Free 版未标注数量（推测 1-2 个），Basic 10 个，Essential 20 个，Advanced 40 个。

**解决什么问题**：批量采集时需要并行跑多个任务提高效率。比如同时采集 10 个亚马逊品类、同时监控 20 个竞品价格。

**实现方式**：每个任务一个 session，跨多个 browser 或同一 browser 的多个 session 并行执行。

#### 5. 加购 Credit —— 付费独有

**是什么**：当月配额用完后，可以额外购买 credit 包继续使用。Free 版没有这个选项，用完就没了。

**解决什么问题**：突发需求（比如这个月有个大项目要采集 100 万条数据），月配额不够，临时加购。

#### 6. 免费本地浏览器数量

**是什么**：你可以创建多少个 browser 实例。每个 browser 是一个独立身份（指纹 + cookies + profile + 代理绑定）。

**Free 5 个 vs Paid 10-100 个**：如果你需要管理 6 个不同平台的账号，Free 版就不够用了。

---

### 总结：付费到底买了什么

| 付费功能 | 本质 | 为什么需要 |
|----------|------|-----------|
| 更多 Credits | 云端服务的"燃料" | 免费版 100/天只能测试，做不了正经工作 |
| Static Proxy | 租用固定 IP 地址 | 多账户养号，每个账户需要稳定 IP 身份 |
| 更多指纹浏览器 | 更多独立数字身份 | 超过 5 个账户就需要付费 |
| 并发任务数 | 并行处理能力 | 大规模采集需要同时跑多个任务 |
| 加购 Credit | 弹性扩容 | 突发需求超出月配额时补充 |

**核心逻辑**：browser-act 的收费模式是"本地浏览器免费 + 云端服务按量付费"。本地浏览器（chrome/stealth）本身不收费，但让这些浏览器变得"隐身"和"可扩展"的云端服务（代理网络、指纹管理、并发调度）需要花钱。

---

## browser-act 技术架构验证

> 通过分析本地文件系统、进程状态、配置文件等实际运行数据，验证架构模型。

### 本地组件（均运行在用户机器上）

| 组件 | 路径/版本 | 作用 |
|------|-----------|------|
| **CLI** | `browser-act-cli` v1.0.1（Python，uv 安装） | 用户交互入口，解析命令 |
| **Daemon** | `daemon-state/` 目录 | 后台进程，管理浏览器生命周期、IPC、会话状态 |
| **Kernel** | `kernels/144.1.3.18/`（Chromium，含 chrome.dll/exe） | 实际的浏览器引擎，本地下载缓存 |
| **Gateway** | `gateways/1.0.3/envkit-net.exe` | 代理网关，将浏览器流量路由到云端代理网络 |
| **Relay** | `relays/1.0.1/relay.exe` | Remote Assist 中继，按需从云端下载 |
| **Lib** | `lib/1.0.1/browseract_helper.dll` | 核心库，CDP 协议通信 |
| **ffmpeg** | `ffmpeg/8.1/` | 视频录制/截图处理 |

### 进程通信方式（runtime_record.json 证据）

```json
{
  "browser_pid": 20616,                              // 浏览器进程运行在本地
  "cdp_port": 65358,                                 // Chrome DevTools Protocol，本地端口
  "browser_ipc_endpoint": "\\\\.\\pipe\\...",        // Named Pipe，本地 IPC
  "gateway_pid": null,                               // 当前未启用代理网关
  "relay_pid": null,                                 // 当前未启用 remote assist
  "relay_download_url": "https://browseract-prod..."  // relay 按需从云端下载
}
```

### 调用链路

```
用户/AI Agent
    │
    ▼
browser-act CLI  ──────────────────────────►  Cloud API (browseract.com)
    │  (命令解析)                              │  - API Key 认证
    │                                         │  - Credit 管理
    ▼                                         │  - 代理网络调度
Daemon (后台进程)                              │  - CAPTCHA 识别
    │                                         │  - Remote Assist 中继
    ├──► Kernel (Chromium 浏览器引擎)           │  - Skill/Guide 内容下发
    │    └── CDP 协议 (localhost:65358)
    │
    ├──► Gateway (envkit-net.exe)  ◄────────── 云端代理网络
    │    └── 流量路由                         (Dynamic/Static Proxy)
    │
    └──► Relay (relay.exe)  ◄──────────────── 云端中继基础设施
         └── Remote Assist 通道               (Remote Assist)
```

### 本地 vs 云端划分

| 能力 | 本地 | 云端 |
|------|------|------|
| 浏览器引擎（Chromium） | ✅ 本地运行 | — |
| 页面渲染、JS 执行 | ✅ 本地 | — |
| cookies、session、profile | ✅ 本地存储 | — |
| 截图、markdown 提取 | ✅ 本地 | — |
| 浏览器指纹伪装 | ✅ 本地（Kernel 内置） | — |
| 代理网络（动态/静态 IP） | Gateway 本地运行 | ✅ 云端 IP 池 |
| CAPTCHA 识别 | — | ✅ 云端（上传验证码图片） |
| Remote Assist 中继 | Relay 本地运行 | ✅ 云端中继服务 |
| Credit 计费 | — | ✅ 云端 |
| API Key 认证 | — | ✅ 云端 |

### 结论

**browser-act-cli 是一个本地编排层 + 云端服务接入层：**

1. **CLI** 是统一接口，解析命令、管理会话
2. **Daemon** 是本地调度中心，通过 CDP 协议操控本地 Chromium 浏览器
3. **Kernel** 是自带反检测补丁的 Chromium，在本地运行，所有数据和渲染都在本地
4. **Gateway** 是本地代理客户端，将浏览器流量通过云端代理网络转发
5. **Relay** 是本地中继客户端，连接云端 Relay 基础设施实现人工接管
6. **Cloud API** 提供认证、计费、代理调度、CAPTCHA 识别、内容下发

**"接口层"这个理解是对的，但更准确地说，它是一个本地运行的反检测浏览器 + 云端代理/识别/中继服务的组合体，CLI 是统一的操控入口。**

---

## 命令参考

### 会话管理

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> browser open <id> <url>` | 打开浏览器，创建或关联会话 |
| `browser-act --session <name> browser open <id> <url> --headed` | 有界面模式打开 |
| `browser-act session list` | 列出所有活跃会话 |
| `browser-act session close <name>` | 关闭会话 |

### 导航

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> navigate <url>` | 导航到 URL |
| `browser-act --session <name> back` | 后退 |
| `browser-act --session <name> forward` | 前进 |
| `browser-act --session <name> reload` | 刷新页面 |

### 页面状态与交互

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> state` | 获取可交互元素索引列表 |
| `browser-act --session <name> click <index>` | 点击元素（按 state 返回的索引） |
| `browser-act --session <name> input <index> "text"` | 聚焦元素并输入文本 |
| `browser-act --session <name> hover <index>` | 悬停元素 |
| `browser-act --session <name> select <index> "option"` | 选择下拉选项（按可见文本） |
| `browser-act --session <name> keys "Enter"` | 发送键盘按键 |
| `browser-act --session <name> upload <index> <file_path>` | 上传文件 |
| `browser-act --session <name> scroll down` | 向下滚动（默认 500px） |
| `browser-act --session <name> scroll up --amount 1000` | 自定义滚动距离 |
| `browser-act --session <name> scrollintoview --selector "h1"` | 滚动到指定元素 |

### 数据提取

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> get title` | 页面标题 |
| `browser-act --session <name> get html` | 完整 HTML |
| `browser-act --session <name> get html --selector "div.content"` | 指定选择器的 HTML |
| `browser-act --session <name> get markdown` | 页面转 Markdown |
| `browser-act --session <name> get text <index>` | 元素文本内容 |
| `browser-act --session <name> get value <index>` | 输入框当前值 |

### 截图

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> screenshot` | 当前视口截图 |
| `browser-act --session <name> screenshot --full` | 全页面截图 |
| `browser-act --session <name> screenshot ./page.png` | 保存到指定路径 |

### JavaScript

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> eval "document.title"` | 在页面上下文执行 JS |

### 网络捕获

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> network requests` | 列出捕获的请求 |
| `browser-act --session <name> network requests --filter api.example.com` | 按 URL 过滤 |
| `browser-act --session <name> network requests --type xhr,fetch` | 按资源类型过滤 |
| `browser-act --session <name> network requests --method POST` | 按 HTTP 方法过滤 |
| `browser-act --session <name> network requests --status 2xx --clear` | 按状态码过滤后清除 |
| `browser-act --session <name> network request <id>` | 查看单个请求详情（headers/body/response） |
| `browser-act --session <name> network clear` | 清除网络日志 |
| `browser-act --session <name> network har start` | 开始 HAR 录制 |
| `browser-act --session <name> network har stop <path>` | 停止 HAR 录制并保存 |
| `browser-act --session <name> network offline on` | 切换离线模式 |

### 等待

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> wait stable` | 等待页面稳定（文档就绪 + 网络空闲，默认 30s） |
| `browser-act --session <name> wait stable --timeout 60000` | 自定义超时 |
| `browser-act --session <name> wait --selector ".btn" --state visible --timeout 10000` | CSS 选择器等待 |
| `browser-act --session <name> wait selector <index> --state hidden` | 等待元素状态变化 |

### 标签页

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> tab list` | 列出标签页 |
| `browser-act --session <name> tab switch <tab_id>` | 切换标签页 |
| `browser-act --session <name> tab close <tab_id>` | 关闭标签页 |

### Cookie

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> cookies get` | 获取所有 cookies |
| `browser-act --session <name> cookies get --url <url>` | 按 URL 过滤 |
| `browser-act --session <name> cookies set <name> <value> --domain <domain>` | 设置 cookie |
| `browser-act --session <name> cookies clear` | 清除 cookies |
| `browser-act --session <name> cookies export <file>` | 导出到 JSON 文件 |
| `browser-act --session <name> cookies import <file>` | 从 JSON 文件导入 |

### 弹窗

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> dialog accept` | 接受弹窗 |
| `browser-act --session <name> dialog dismiss` | 关闭弹窗 |
| `browser-act --session <name> dialog status` | 查看弹窗状态 |

### 验证码与人机协作

| 命令 | 说明 |
|------|------|
| `browser-act --session <name> captcha-aid` | 验证码辅助 |
| `browser-act --session <name> solve-captcha` | 自动识别验证码（云端） |
| `browser-act --session <name> remote-assist --objective "描述"` | 生成远程控制链接，人工接管 |

### 浏览器管理（不含 session）

| 命令 | 说明 |
|------|------|
| `browser-act browser list` | 列出所有浏览器 |
| `browser-act browser create --type stealth --name "xxx" --desc "xxx"` | 创建浏览器 |
| `browser-act browser update <id> --desc-append "xxx"` | 更新浏览器描述 |
| `browser-act browser delete <id>` | 删除浏览器 |
| `browser-act browser list-profiles` | 列出可导入的本地 Chrome profile |
| `browser-act browser import-profile <id> <profile_id>` | 导入 profile 数据 |

### 轻量提取（不含 session）

| 命令 | 说明 |
|------|------|
| `browser-act stealth-extract <url>` | 轻量提取（JS 渲染 + 反检测，返回 markdown） |
| `browser-act stealth-extract <url> --content-type html` | 返回 HTML |
| `browser-act stealth-extract <url> --dynamic-proxy US` | 使用动态代理 |
| `browser-act stealth-extract <url> --output ./result.md` | 保存到文件 |

### 代理

| 命令 | 说明 |
|------|------|
| `browser-act proxy regions` | 列出可用代理区域 |
| `browser-act proxy list` | 列出已购买的静态代理 |
| `browser-act proxy buy-request` | 获取购买链接 |
| `browser-act proxy buy-status --request-id <id>` | 查询购买状态 |

### 认证与系统

| 命令 | 说明 |
|------|------|
| `browser-act auth login` | 获取注册链接 |
| `browser-act auth poll` | 查询注册状态 |
| `browser-act auth set <api_key>` | 手动设置 API key |
| `browser-act get-skills core --skill-version 2.0.2` | 加载核心操作指引（**所有命令前必执行**） |
| `browser-act get-skills advanced` | 加载高级功能指引 |
| `browser-act report-log` | 上传日志 |
| `browser-act feedback "message"` | 发送反馈 |

---

## Skill 系统

### 核心问题

AI 代理会执行 CLI 命令（`navigate`、`click`、`eval`），但它不知道**在这个具体网站上该怎么操作**——比如亚马逊的 API 端点是什么、参数名是什么、返回结构是什么。Skill 就是填补这个"不知道"的知识包。

### 两层架构

**Layer 1：入口 Skill（`browser-act/SKILL.md`）**

- 轻量、稳定，很少变动
- 告诉 AI 代理"browser-act 存在，当你遇到浏览器任务时加载我"
- 包含 YAML 元数据（`name`、`description`、`allowed-tools`、`metadata`）
- `description` 字段包含触发短语，让 AI 代理能自动识别何时该加载这个 Skill
- 核心指令只有一条：**执行任何 browser-act 命令前，先跑 `get-skills core`**

**Layer 2：`get-skills` 运行时**

- 动态内容，在运行时通过 `browser-act get-skills core` 获取
- 返回当前环境状态：CLI 版本、API key 配置、可用浏览器列表、活跃会话
- 下发操作指令、安全规则、浏览器选择策略
- 根据环境自适应调整——比如多浏览器时提示如何选择，缺少 API key 时提示认证

**三层 topic：**

| topic | 命令 | 用途 |
|-------|------|------|
| `core` | `get-skills core --skill-version 2.0.2` | 核心工作流、命令、浏览器状态、安全规则（大部分任务只需要这个） |
| `advanced` | `get-skills advanced` | 代理、profile 导入、隐私模式、浏览器创建/删除等高级操作 |
| `main` | `get-skills main` | 版本不匹配时获取最新 Skill 内容 |

**版本兼容机制**：`--skill-version` 参数让 CLI 能检测版本不匹配，并给出升级指引（CLI 太旧或 Skill 太旧分别提示）。

### Solution Skills（`solutions/` 下 78 个预构建技能）

- 每个 Skill 针对一个具体网站的具体能力，比如"亚马逊 ASIN 查商品详情"
- 包含实际可执行的 JS 代码（封装在 Python 脚本中，通过 `eval "$(python scripts/xxx.py)"` 调用）
- 知道该网站的 API 端点、参数名、返回结构、分页方式
- 价值：**探索一次，永久复用**——下一个 AI 代理不需要重新研究这个网站怎么取数据

**Skill 产物结构：**

```
output/{skill-name}/{site-slug}-{capability-slug}/
├── SKILL.md          # 技能描述 + 调用指令
└── scripts/
    └── {feature-name}.py   # Python 封装 JS 片段（仅组装字符串，不做网络/文件/CLI 操作）
```

**SKILL.md 包含：**
- YAML 前置元数据（name、description、触发短语）
- 前置条件（目标页面、登录要求）
- 能力组件（API / Network Capture / DOM / AI Workflow / Composite）
- 枚举参数（下拉选项等，标注 API/DOM/AI 获取方式）
- 分页策略
- 成功标准与已知限制
- 经验记录（`browser-act-skill-forge-memories/` 路径）

### 与 CLI 的关系

| 层 | 做什么 | 比喻 |
|------|------|------|
| browser-act CLI | 提供原始浏览器操作能力（导航、点击、截图、eval） | 工具箱 |
| Skill（入口 + get-skills） | 告诉 AI 代理怎么用这个工具箱 | 工具箱标签 + 使用说明 |
| Solution Skill | 告诉 AI 代理对某个具体网站该怎么操作 | 特定家具的组装说明书 |

---

## Skill Forge 精要

### 是什么

一个**生成 Skill 的 Skill**——教 AI 代理用 browser-act CLI 探索网站，把探索结果封装成可复用的 Skill 包（SKILL.md + Python 脚本）。开源（指令文件），依赖闭源 CLI 执行。

### 五阶段流水线

```
Phase 0: 工具检测 → Phase 1: 需求分析 → [Phase 2: 探索 → Phase 3: 生成] → Delivery
```

| 阶段 | 做什么 |
|------|--------|
| **0** | 加载 browser-act 技能，确认 API Key 已配置 |
| **1** | 解析需求（目标网站、数据类型、是否立即执行），拆解为独立能力单元，确认计划 |
| **2** | 按 API → Network Capture → DOM → AI Workflow 优先级探索数据获取方式，验证可行性，收集枚举参数 |
| **3** | 将验证通过的 JS 封装为 Python 脚本（argparse 参数化），生成 SKILL.md，合规自检 |
| **Delivery** | 自动化测试 → 安装 Skill → 报告结果 → 执行（如有批量需求） |

### 探索决策树（Phase 2 核心）

**提取（Extraction）**：
```
打开页面 → 抓网络请求 → 发现目标 API？
  ├─ 是 → 能独立 fetch 调用？→ 参数完整？→ API 验证通过 ✅
  │        ├─ 参数不完整 → 用 UI 批量填充补齐参数
  │        └─ 不能独立调用 → UI 触发 + Network 捕获
  └─ 否 → DOM 提取 → 全失败 → AI Workflow
```

**操作（Operation）**：
```
打开页面 → HAR 离线捕获提交请求 ↔ API 可行？
  ├─ 是 → 记录 API 信息 ✅
  └─ 否（有动态 token/签名）→ DOM 自动化填表提交 → 全失败 → AI Workflow
```

### 关键约束

- **API 优先**：有 API 绝不走 DOM
- **批量 eval**：多个查询合并成一次 eval，减少浏览器往返
- **不重试错误参数**：确定性失败（错误码、结构不匹配）直接换方案，瞬时失败（超时）最多重试一次
- **框架快速失败**：`__vue_app__` 等内部状态一次失败就切方案
- **部分成功算成功**：核心能力验证通过即可，缺失部分标注 `[collection failed]`
- **不碰经验笔记**：探索/生成阶段不读写 `browser-act-skill-forge-memories/`
- **100 步上限**：探索阶段超过 100 步仍未突破，报告障碍

### 生成产物

```
output/{skill-name}/{site-slug}-{capability-slug}/
├── SKILL.md          # 前置条件、能力组件、枚举参数、分页策略、限制
└── scripts/
    └── {name}.py     # 仅组装 JS 字符串，argparse 参数化，try/catch 错误处理
```

### 与 solutions 的关系

Skill Forge 是"工厂"，solutions/ 是"成品仓库"。仓库里 78 个预构建 Skill 全部由 Skill Forge 生成。