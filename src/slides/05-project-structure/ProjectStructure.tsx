import { Fragment } from '@revealjs/react'
import Content from '../../shared/Content'
import { CodeBlock } from '../../shared/CodeBlock'

export default function ProjectStructure() {
  return (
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
  )
}