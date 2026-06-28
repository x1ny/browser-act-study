import { Fragment } from '@revealjs/react'
import Content from '../../shared/Content'
import { CodeBlock } from '../../shared/CodeBlock'

export default function HandsOn() {
  return (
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
  )
}