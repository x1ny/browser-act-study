import { Fragment } from '@revealjs/react'
import Content from '../../shared/Content'
import { Bullet } from '../../shared/Bullet'

export default function CoreTech() {
  return (
    <Content title="核心技术">
      <ul className="space-y-5 list-none p-0">
        <Fragment animation="fade-up" as="li">
          <Bullet emoji="🛡️" title="stealth" body="闭源反爬对抗浏览器。指纹伪装、TLS 签名轮换、代理网络，headless 模式下不暴露自动化信号" />
        </Fragment>
        <Fragment animation="fade-up" as="li">
          <Bullet emoji="🔧" title="browser-act CLI" body="统一操作层。通过 CDP 协议封装底层浏览器，提供 navigate / click / eval 等统一指令" />
        </Fragment>
        <Fragment animation="fade-up" as="li">
          <Bullet emoji="📋" title="Skill 协议" body="对接 AI Agent。SKILL.md 定义触发短语与指令，连接 Claude Code / Cursor / Codex 等" />
        </Fragment>
      </ul>
    </Content>
  )
}