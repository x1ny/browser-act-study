# AGENTS.md

## 目录结构规范

### 幻灯片组织
每个幻灯片页面独立一个文件夹，编号前缀 + 语义名称：

```
src/slides/{NN}-{name}/
  ├── {Component}.tsx    # 页面组件
  └── *.png / *.svg      # 该页专用图片资源
```

### 公用组件
跨页面复用的组件放在 `src/shared/`：

```
src/shared/
  ├── Bullet.tsx      # 要点列表项（图标 + 标题 + 描述）
  └── CodeBlock.tsx   # 代码块展示组件
```

### 静态资源
- 全局资源（favicon、icons）放在 `public/`
- 幻灯片专属图片放在对应 `slides/{NN}-{name}/` 文件夹内
- 素材图片不放在项目根目录

### 命名规范
- 文件夹：`{NN}-{name}`，NN 为两位数字序号，name 为 kebab-case
- 组件：PascalCase，如 `Cover.tsx`、`Architecture.tsx`
- 图片：kebab-case，如 `architecture.png`

### 幻灯片类型
| 类型 | 组件 | 用途 |
|------|------|------|
| 封面 | `Cover.tsx` | 标题 + 演讲者信息 |
| 内容 | `Content.tsx` | 标题 + 正文（可嵌入 Bullet / CodeBlock） |
| 分隔 | `Divider.tsx` | 章节编号 + 标题 |
| 架构图 | `Architecture.tsx` | 标题 + 图片 + 说明 |
| 结束 | `Ending.tsx` | 致谢 + Q&A |

### 技术栈
- Vite + React + TypeScript
- Tailwind CSS v4（设计 token 定义在 `src/index.css`）
- Reveal.js（`@revealjs/react` 封装）
- 字体：Inter（正文）+ JetBrains Mono（代码）