import { Deck, Slide, Fragment } from '@revealjs/react'
import 'reveal.js/reveal.css'
import 'reveal.js/theme/white.css'
import Cover from './slides/Cover'
import Content from './slides/Content'
import Divider from './slides/Divider'
import Ending from './slides/Ending'

function App() {
  return (
    <Deck
      config={{
        controls: false,
        progress: true,
        transition: 'fade',
        transitionSpeed: 'slow',
        hash: true,
      }}
    >
      {/* ===== Cover ===== */}
      <Slide>
        <Cover
          title="Building Modern Web Apps with Vite & React"
          subtitle="从零搭建一个高性能、类型安全的前端工程体系"
          speaker="Speaker Name"
          date="2026.06"
        />
      </Slide>

      {/* ===== Divider ===== */}
      <Slide>
        <Divider section="01" title="Why Vite" />
      </Slide>

      {/* ===== Content ===== */}
      <Slide>
        <Content title="Vite 的核心优势">
          <ul className="space-y-5 list-none p-0">
            <Fragment animation="fade-up" as="li">
              <Bullet emoji="⚡" title="极速冷启动" body="基于原生 ESM，无需打包即可启动开发服务器" />
            </Fragment>
            <Fragment animation="fade-up" as="li">
              <Bullet emoji="🔄" title="HMR 热更新" body="模块级热替换，修改代码即时生效，无需刷新页面" />
            </Fragment>
            <Fragment animation="fade-up" as="li">
              <Bullet emoji="📦" title="Rolldown 构建" body="基于 Rust 的新一代打包器，构建速度提升 10x+" />
            </Fragment>
            <Fragment animation="fade-up" as="li">
              <Bullet emoji="🔌" title="插件生态" body="兼容 Rollup 插件，丰富的社区生态" />
            </Fragment>
          </ul>
        </Content>
      </Slide>

      {/* ===== Divider ===== */}
      <Slide>
        <Divider section="02" title="Hands-On" />
      </Slide>

      {/* ===== Content ===== */}
      <Slide>
        <Content title="快速起步">
          <div className="space-y-6">
            <p className="text-text">一行命令即可创建项目：</p>
            <CodeBlock code="$ npm create vite@latest my-app -- --template react-ts" />
            <Fragment animation="fade-up" as="div">
              <p className="mt-6 text-text">安装依赖并启动开发服务器：</p>
            </Fragment>
            <Fragment animation="fade-up" as="div">
              <CodeBlock code={`$ cd my-app\n$ npm install\n$ npm run dev`} />
            </Fragment>
          </div>
        </Content>
      </Slide>

      {/* ===== Content ===== */}
      <Slide>
        <Content title="项目结构">
          <div className="space-y-4">
            <Fragment animation="fade-up" as="div">
              <CodeBlock
                code={`my-app/\n├── index.html\n├── src/\n│   ├── App.tsx\n│   ├── main.tsx\n│   └── index.css\n├── vite.config.ts\n├── tsconfig.json\n└── package.json`}
              />
            </Fragment>
            <Fragment animation="fade-up" as="div">
              <p className="mt-4 text-sm text-text-secondary">
                index.html 是入口文件，直接放在项目根目录，Vite 以此作为模块图的起点
              </p>
            </Fragment>
          </div>
        </Content>
      </Slide>

      {/* ===== Divider ===== */}
      <Slide>
        <Divider section="03" title="Ecosystem" />
      </Slide>

      {/* ===== Content ===== */}
      <Slide>
        <Content title="Tailwind CSS v4 集成">
          <ul className="space-y-5 list-none p-0">
            <Fragment animation="fade-up" as="li">
              <Bullet emoji="🎨" title="零配置" body="@tailwindcss/vite 插件，开箱即用" />
            </Fragment>
            <Fragment animation="fade-up" as="li">
              <Bullet emoji="⚡" title="性能优异" body="基于 Rust 引擎，编译速度极快" />
            </Fragment>
            <Fragment animation="fade-up" as="li">
              <Bullet emoji="🎯" title="Design Token" body="CSS-first 配置，与设计系统无缝对接" />
            </Fragment>
          </ul>
        </Content>
      </Slide>

      {/* ===== Ending ===== */}
      <Slide>
        <Ending contact="github.com/example" />
      </Slide>
    </Deck>
  )
}

function Bullet({ emoji, title, body }: { emoji: string; title: string; body: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent-glow text-xl">
        {emoji}
      </span>
      <div>
        <h3 className="text-lg font-medium text-text">{title}</h3>
        <p className="mt-0.5 text-base text-text-secondary">{body}</p>
      </div>
    </div>
  )
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl border border-border bg-bg p-5">
      <code className="font-mono text-sm leading-relaxed text-accent">
        {code}
      </code>
    </pre>
  )
}

export default App