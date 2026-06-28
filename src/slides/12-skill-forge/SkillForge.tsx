import { useState } from 'react'

const forgeMd = `---
name: browser-act-skill-forge
description: >
  Generate reusable, website-specific skills by exploring
  target sites through browser-act. The skill captures
  extraction/operation patterns as SKILL.md + Python scripts,
  eliminating repeated exploration costs.
version: "1.0.6"
---

# browser-act-skill-forge

一个"生成 Skill 的 Skill"——教 AI Agent 用 browser-act CLI
探索网站，把探索结果封装成可复用的 Skill 包。开源指令文件，
依赖闭源 CLI 执行。

## 五阶段流水线

Phase 0 (工具检测) → Phase 1 (需求分析)
→ [Phase 2 (探索) → Phase 3 (生成)] → Delivery

| 阶段 | 说明 |
|------|------|
| 0 | 工具检测 — 加载 browser-act 技能，确认 API Key |
| 1 | 需求分析 — 解析目标站点、数据类型、执行意图 |
| 2 | 能力探索 — 按 API → Network → DOM → AI 优先级探索 |
| 3 | 技能生成 — JS 封装为 Python 脚本 + 生成 SKILL.md |
| Delivery | 交付 — 自动化测试 → 安装 Skill → 报告结果 |

## 数据获取策略优先级

API 端点直接调用 (fetch)
  ↓ 失败
UI 触发 + Network 捕获 (HAR/network requests)
  ↓ 失败
DOM 提取 (querySelector)
  ↓ 失败
AI Workflow (视觉操作)
  ↓ 失败
报告障碍

## 关键约束

- API 优先：有 API 绝不走 DOM
- 批量 eval：多个查询合并一次 eval，减少浏览器往返
- 不重试错误参数：确定性失败直接换方案
- 框架快速失败：__vue_app__ 等内部状态一次失败就切方案
- 部分成功算成功：核心能力验证通过即可
- 100 步上限：探索阶段超过 100 步仍未突破，报告障碍

## 生成产物结构

output/{skill-name}/{site-slug}-{capability-slug}/
├── SKILL.md          # 前置条件、能力组件、分页策略、限制
└── scripts/
    └── {name}.py     # 仅组装 JS 字符串，argparse 参数化

## 与 solutions 的关系

Skill Forge 是"工厂"，solutions/ 是"成品仓库"。
仓库里 78 个预构建 Skill 全部由 Skill Forge 生成。`

const skillMd = `---
name: amazon-product-search-api-skill
description: "This skill is designed to help users automatically
extract product data from Amazon search results. The Agent should
proactively apply this skill when users request searching for
products related to keywords, finding best-selling items from
specific brands, monitoring product prices and availability on
Amazon, extracting product listings for market research, collecting
product ratings and review counts for competitive analysis, finding
specific products with a maximum count, searching Amazon in
different languages for localized results, tracking monthly sales
estimates for brand products, gathering product URLs and titles for
a product catalog, scanning Amazon for Best Seller tags in a
specific category, monitoring shipping and delivery information
for brand items, building a structured dataset of Amazon search
results."
metadata: {"openclaw":{"emoji":"🌐","requires":{"bins":["python"],
"env":["BROWSERACT_API_KEY"]}}}
---

# Amazon Product Search Automation Skill

## 📖 Introduction
This skill provides a one-stop product data collection service
through BrowserAct's Amazon Product Search API template. It
directly extracts structured product results from Amazon search
lists. Simply input search keywords, brand filters, and quantity
limits to get clean, usable product data.

## ✨ Features
1. No Hallucinations — Pre-set workflows avoid AI errors
2. No Captcha Issues — No need to handle reCAPTCHA
3. No IP Restrictions — No regional geofencing issues
4. Faster Execution — Faster than pure AI-driven solutions
5. Cost-Effective — Lower token consumption than AI solutions

## 🔑 API Key Setup
Before running, check the BROWSERACT_API_KEY environment
variable. If not set, ask and wait for the user to provide it.

## 🛠️ Input Parameters
1. KeyWords (Search Keywords) — string
   Example: "phone", "wireless earbuds", "laptop stand"
2. Brand (Brand Filter) — string
   Example: "Apple", "Samsung", "Sony"
3. Maximum_date (Maximum Products) — number, default 50
4. language (UI Language) — string
   Options: en, de, fr, it, es, ja, zh-CN, zh-TW

## 🚀 Usage
python -u ./scripts/amazon_product_search_api.py \\
  "Keywords" "Brand" Quantity "language"

## 📊 Data Output
- product_title, product_url, rating_score
- review_count, monthly_sales, current_price
- list_price, delivery_info, shipping_location
- is_best_seller, is_available

## ⚠️ Error Handling & Retry
1. If output contains "Invalid authorization" — API Key
   invalid, do not retry, guide user to re-check
2. Other errors — auto retry once, then report

## 🌟 Typical Use Cases
1. Market Research — search for "wireless earbuds" from "Sony"
2. Competitive Monitoring — track Samsung phone prices
3. Catalog Discovery — gather product titles and URLs
4. Localized Analysis — search Amazon in Japanese
5. Best Seller Tracking — identify Best Seller products
6. Pricing Intelligence — compare current vs list price
7. Sales Trend Estimation — use monthly_sales data
8. Shipping Efficiency Study — analyze delivery info
9. Large-scale Extraction — collect up to 100 products
10. Product Availability — verify is_available status`

const pythonCode = `import os, time, requests, json, sys, datetime, io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

TEMPLATE_ID = "77809217106347580"
API_BASE_URL = "https://api.browseract.com/v2/workflow"

def run_amazon_product_search_task(api_key, keywords,
                                     brand="Apple", limit=50,
                                     language="en"):
    headers = {"Authorization": f"Bearer {api_key}"}
    payload = {
        "workflow_template_id": TEMPLATE_ID,
        "input_parameters": [
            {"name": "KeyWords", "value": keywords},
            {"name": "Brand", "value": brand},
            {"name": "Maximum_date", "value": str(limit)},
            {"name": "language", "value": language}
        ]
    }

    # 1. Start Task
    res = requests.post(
        f"{API_BASE_URL}/run-task-by-template",
        json=payload, headers=headers, timeout=30
    ).json()

    if "id" not in res:
        return None

    task_id = res["id"]

    # 2. Poll for Completion
    max_poll_time = 300
    poll_start = time.time()
    while time.time() - poll_start < max_poll_time:
        status_res = requests.get(
            f"{API_BASE_URL}/get-task-status"
            f"?task_id={task_id}",
            headers=headers, timeout=30
        ).json()
        status = status_res.get("status")

        if status == "finished":
            break
        elif status in ["failed", "canceled"]:
            return None

        time.sleep(10)

    # 3. Get Results
    task_info = requests.get(
        f"{API_BASE_URL}/get-task?task_id={task_id}",
        headers=headers, timeout=30
    ).json()

    return task_info.get("output", {}).get("string")

if __name__ == "__main__":
    api_key = os.getenv("BROWSERACT_API_KEY")
    keywords = sys.argv[1]
    brand = sys.argv[2] if len(sys.argv) > 2 else "Apple"
    limit = sys.argv[3] if len(sys.argv) > 3 else 50
    language = sys.argv[4] if len(sys.argv) > 4 else "en"

    result = run_amazon_product_search_task(
        api_key, keywords, brand, limit, language
    )
    if result:
        print(result)`

const outputExample = `$ python -u scripts/amazon_product_search_api.py \\
  "wireless earbuds" "Sony" 3 "en"

[14:30:05] Task Status: running
[14:30:15] Task Status: running
[14:30:25] Task Status: finished

[
  {
    "product_title": "Sony WF-1000XM5 Wireless Earbuds",
    "product_url": "https://www.amazon.com/dp/B0C...",
    "rating_score": "4.4",
    "review_count": "8,241",
    "monthly_sales": "10,000+",
    "current_price": "$248.00",
    "list_price": "$299.99",
    "delivery_info": "FREE Prime Delivery",
    "shipping_location": "Ships from Amazon.com",
    "is_best_seller": true,
    "is_available": true
  },
  {
    "product_title": "Sony WH-1000XM5 Wireless Headphones",
    "product_url": "https://www.amazon.com/dp/B09...",
    "rating_score": "4.5",
    "review_count": "15,892",
    "monthly_sales": "20,000+",
    "current_price": "$328.00",
    "list_price": "$399.99",
    "delivery_info": "FREE Prime Delivery",
    "shipping_location": "Ships from Amazon.com",
    "is_best_seller": true,
    "is_available": true
  },
  {
    "product_title": "Sony WF-C700N Wireless Earbuds",
    "product_url": "https://www.amazon.com/dp/B0BW...",
    "rating_score": "4.3",
    "review_count": "3,567",
    "monthly_sales": "5,000+",
    "current_price": "$88.00",
    "list_price": "$119.99",
    "delivery_info": "FREE Prime Delivery",
    "shipping_location": "Ships from Amazon.com",
    "is_best_seller": false,
    "is_available": true
  }
]`

const tabs = [
  { key: 'forge', label: 'Skill Forge SKILL.md' },
  { key: 'skill', label: '生成的 SKILL.md' },
  { key: 'script', label: 'amazon_product_search_api.py' },
  { key: 'output', label: '输出示例' },
] as const

export default function SkillForge() {
  const [tab, setTab] = useState<'forge' | 'skill' | 'script' | 'output'>('forge')

  const content =
    tab === 'forge' ? forgeMd : tab === 'skill' ? skillMd : tab === 'script' ? pythonCode : outputExample

  return (
    <div className="flex h-full flex-col justify-center px-12 py-8">
      <h2 className="mb-1 text-[24px]! font-semibold tracking-tight" style={{ textWrap: 'balance' }}>
        Skill Forge — 生成Skill的Skill
      </h2>
      <p className="mb-0 max-w-2xl text-base text-text-secondary">
        Browser-Act拥有对未知的网站页面结构探索的能力，但它的效率并不高。如果我们需要重复的爬取数据的话，则需要在探测完页面结构之后使用脚本语言抓取数据，而Skill Forge则是指导实现这个流程的Skill。
      </p>

      <div className="mb-1 mt-4 flex gap-1 rounded-xl bg-text/[0.04] p-1 w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
              tab === t.key
                ? 'bg-white text-text shadow-sm'
                : 'text-text-secondary hover:text-text'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
        <div className="flex items-center gap-2 border-b border-border bg-bg px-5 py-2.5">
          <span className="text-xs font-medium text-text-secondary">
            {tabs.find((t) => t.key === tab)?.label}
          </span>
        </div>
        <div className="max-h-[390px] overflow-y-auto bg-[#fafbfc] px-5 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="font-mono text-[14px]! leading-6 text-[#475569] whitespace-pre-wrap">
            {content}
          </div>
        </div>
      </div>
    </div>
  )
}