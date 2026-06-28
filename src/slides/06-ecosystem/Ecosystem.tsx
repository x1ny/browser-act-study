import { Fragment } from '@revealjs/react'
import Content from '../../shared/Content'
import { Bullet } from '../../shared/Bullet'

export default function Ecosystem() {
  return (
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
  )
}