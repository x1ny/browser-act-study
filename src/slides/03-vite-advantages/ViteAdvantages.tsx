import { Fragment } from '@revealjs/react'
import Content from '../../shared/Content'
import { Bullet } from '../../shared/Bullet'

export default function ViteAdvantages() {
  return (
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
  )
}