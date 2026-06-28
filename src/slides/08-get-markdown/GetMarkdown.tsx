import { useState } from 'react'

const output = `# 中国政府网\_中央人民政府门户网站

[![]()](javascript:void(0))
[![](https://www.gov.cn/images/gtrs_logo_lt.png)![](https://www.gov.cn/images/gtrs_logo_rt.png)](https://www.gov.cn/)

* [首页](https://www.gov.cn/)
* [简](https://www.gov.cn)
* [繁](http://big5.www.gov.cn/gate/big5/www.gov.cn/)
* [EN](http://english.www.gov.cn/)
* [登录](javascript:void(0);)
* [个人中心](javascript:void(0);)
* [退出](javascript:void(0);)
* [邮箱](https://mail.www.gov.cn/nsmail/index.html)
* [无障碍](javascript:;)

[![](https://www.gov.cn/images/newlogo19ysp_lt.png)![](https://www.gov.cn/images/newlogo19ysp_rt.png)](https://www.gov.cn/)

[EN](http://english.www.gov.cn/)

[![](https://www.gov.cn/images/gtrs_newsearch.png)](javascript:;)

https://www.gov.cn/

## [习近平会见柬埔寨人民党主席、参议院主席洪森](https://www.gov.cn/yaowen/liebiao/202606/content_7073363.htm)

[习近平：中方愿同柬方一道，共守和平、共谋发展、共创繁荣，扎实推进中柬命运共同体建设，为推动构建人类命运共同体树立典范](https://www.gov.cn/yaowen/liebiao/202606/content_7073363.htm) | [视频](https://tv.cctv.com/2026/06/26/VIDEtqMwBVyENaFQXg4LkPJO260626.shtml)

### [习近平会见孟加拉国总理塔里克](https://www.gov.cn/yaowen/liebiao/202606/content_7073359.htm)

### [习近平会见柬埔寨人民党主席、参议院主席洪森](https://www.gov.cn/yaowen/liebiao/202606/content_7073363.htm)

### [2026年前5个月全国规模以上工业企业利润增长18.8%](https://www.gov.cn/zhengce/jiedu/tujie/202606/content_7073535.htm)

## 要闻

* [习近平会见孟加拉国总理塔里克](https://www.gov.cn/yaowen/liebiao/202606/content_7073359.htm)
* [李强会见柬埔寨人民党主席、参议院主席洪森](https://www.gov.cn/yaowen/liebiao/202606/content_7073449.htm)
* [丁薛祥在新疆调研：突出优势特色培育壮大新动能](https://www.gov.cn/yaowen/liebiao/202606/content_7073468.htm)
* [张国清在浙江调研](https://www.gov.cn/yaowen/liebiao/202606/content_7073528.htm)

## 最新政策

* [国务院办公厅关于进一步完善大中型水库移民后期扶持政策的通知](https://www.gov.cn/zhengce/content/202606/content_7073259.htm)
* [国务院关于印发《实施就业优先战略"十五五"规划》的通知](https://www.gov.cn/zhengce/content/202606/content_7072481.htm)
* [国务院关于浙江、福建、山东等3省国家级自然保护区和国家级风景名胜区整合优化方案的批复](https://www.gov.cn/zhengce/content/202606/content_7072483.htm)

## 政策解读

* [《美丽中国建设全民行动促进计划（2026—2030年）》答问](https://www.gov.cn/zhengce/202606/content_7073283.htm)
* [解读：未来五年，新型能源体系这样建设](https://www.gov.cn/zhengce/202606/content_7073347.htm)

## 政务联播

* [教育部公布2026年高考"云咨询周"时间安排](https://www.gov.cn/lianbo/202606/content_7072982.htm)
* [工业和信息化部等5部门联合启动工业5G独立专网试点](https://www.gov.cn/lianbo/202606/content_7073219.htm)
* [全国夏播进入高峰 科技赋能提质增效](https://www.gov.cn/yaowen/liebiao/202606/content_7072958.htm)

## 建言征集

[网民希望支持更多中小企业参加广交会，商务部对外贸易司回应了](https://www.gov.cn/hudong/202604/content_7065245.htm)
[网民希望方便老人订火车票、老人儿童优先检票，国铁集团客运部回应了](https://www.gov.cn/hudong/202604/content_7064519.htm)

## 施政为民

[人民群众留言入口](https://liuyan.www.gov.cn/hudong/atwls/rmqz.htm)

## 为民服务

* 出生 · 入学 · 工作 · 就医 · 退休

## 激发活力

[企业、个体户留言入口](https://liuyan.www.gov.cn/hudong/atwls/qygth.htm)

## 为企服务

* 开办企业 · 经营发展 · 企业用工 · 纳税缴费 · 注销退出

## 政府建设

[政务服务投诉与建议入口](https://tousu.www.gov.cn/zwfw/index.htm)

* [全国人大](http://www.npc.gov.cn/) | [全国政协](http://www.cppcc.gov.cn/)
* [国家监察委员会](http://www.ccdi.gov.cn/) | [最高人民法院](http://www.court.gov.cn/)

主办单位：国务院办公厅  运行维护单位：中国政府网运行中心
版权所有：中国政府网  中文域名：中国政府网.政务
网站标识码bm01000001  京ICP备05070218号`

const details = [
  {
    title: 'DOM 语义解析',
    body: '遍历页面 DOM 树，识别标题层级（h1–h6）、段落、列表、表格、代码块等语义元素，将结构化 HTML 转换为标准 Markdown 语法。',
  },
  {
    title: '冗余内容过滤',
    body: '自动剥离导航栏、侧边栏、页脚、广告等非正文区域，通过启发式算法识别页面主体内容区域，保留核心信息。',
  },
  {
    title: '链接与图片保留',
    body: '提取页面中的超链接和图片引用，转换为 Markdown 的 `[文本](url)` 和 `![alt](url)` 格式，确保下游 Agent 可直接消费。',
  },
  {
    title: '表格与代码块',
    body: '对 HTML 表格进行行列解析，输出对齐的 Markdown 表格。代码块自动识别语言标注并添加围栏标记。',
  },
]

const comparisons = [
  {
    title: '启发式文本密度算法',
    subtitle: '（基于规则）',
    body: '统计各 DOM 节点的文本密度和标签比例，掐头去尾剔除广告。适合大批量、低预算的"文章/新闻类"抓取做前置粗清洗。',
    speed: '毫秒级 · 几近零成本',
    accuracy: '中等',
    tools: 'Readability.js / Goose / BeautifulSoup',
  },
  {
    title: 'LLM 语义结构化提取',
    subtitle: '（基于大模型）',
    body: '将清洗后的 HTML 直接喂给大模型，通过 Prompt 格式化输出。前端类名随便变，AI 靠逻辑依然能认出来，对抗网站天天改版的终极利器。',
    speed: '秒级延迟 · 依赖 Token 成本',
    accuracy: '极高',
    tools: 'Firecrawl / Crawl4AI / Scrapegraph-ai',
  },
  {
    title: 'VLM 多模态视觉解析',
    subtitle: '（基于视觉）',
    body: '渲染网页并直接截屏，让视觉大模型看图转文字。无视前端混淆、Canvas 渲染，眼里只有视觉像素。反爬系统的噩梦。',
    speed: '高延迟 · 算力成本最高',
    accuracy: '依赖模型能力',
    tools: 'GPT-4o / Claude 3.5 (Vision) / OmniParser',
  },
]

export default function GetMarkdown() {
  const [tab, setTab] = useState<'overview' | 'details' | 'compare'>('overview')

  return (
    <div className="flex h-full flex-col justify-center px-12 py-8">
      <h2 className="mb-1 text-[24px]! font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        get markdown — 结构化内容提取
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
          onClick={() => setTab('compare')}
          className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
            tab === 'compare'
              ? 'bg-white text-text shadow-sm'
              : 'text-text-secondary hover:text-text'
          }`}
        >
          方案对比
        </button>
      </div>

{tab === 'overview' ? (
        <>
          <p className="mb-0 max-w-2xl text-base text-text-secondary">
            将任意网页内容提取为结构化的 Markdown 文本，是 browser-act 最核心的数据提取能力。
            AI Agent 不需要理解 HTML 结构，直接拿到干净、可读的 Markdown 即可继续后续处理。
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
              <span className="text-[#e2e8f0] text-sm">browser-act --session s1 get markdown</span>
              <span className="text-[#64748b] text-sm">  # 提取当前页面为 Markdown</span>
            </div>
            <div className="max-h-[360px] overflow-y-auto px-5 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <pre className="font-mono text-[14px]! leading-6 text-[#94a3b8] whitespace-pre-wrap">
                {output}
              </pre>
            </div>
          </div>
        </>
      ) : tab === 'compare' ? (
        <div className="max-h-[440px] overflow-y-auto pr-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <p className="mb-0 max-w-2xl text-base text-text-secondary">
            将网页原始 HTML 转为结构化内容，目前主要有三种技术方案，在算力成本、处理速度和复杂网页应对能力上各有侧重。
          </p>
          <div className="space-y-4 mt-4">
            {comparisons.map((item, i) => (
              <div key={item.title} className="flex items-start gap-4">
                <span className="mt-0 flex w-7 flex-shrink-0 items-center justify-center rounded-full bg-accent-glow text-sm font-medium text-accent">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[16px]! font-semibold text-text">
                    {item.title}
                    <span className="ml-2 text-sm font-normal text-text-secondary">{item.subtitle}</span>
                  </h3>
                  <p className="mt-0 text-sm leading-relaxed text-text-secondary">{item.body}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">
                      <span className="font-medium">速度与成本：</span>{item.speed}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-xs text-blue-700">
                      <span className="font-medium">准确度：</span>{item.accuracy}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-text-secondary">
                    <span className="font-medium text-text">代表工具：</span>{item.tools}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <p className="mb-0 max-w-2xl text-base text-text-secondary">
            get markdown 的核心挑战不在于"语法转换"，而在于如何从嘈杂的 HTML 中精准识别并保留有价值的信息结构。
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