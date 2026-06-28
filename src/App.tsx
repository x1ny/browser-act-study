import { Deck, Slide } from '@revealjs/react'
import 'reveal.js/reveal.css'
import 'reveal.js/theme/white.css'
import Cover from './slides/01-cover/Cover'
import Architecture from './slides/02-architecture/Architecture'
import CoreTech from './slides/03-core-tech/CoreTech'
import StealthDetail from './slides/04-stealth-detail/StealthDetail'
import BrowserModes from './slides/05-browser-modes/BrowserModes'
import CliOverview from './slides/06-cli-overview/CliOverview'
import WaitStable from './slides/07-wait-stable/WaitStable'
import GetMarkdown from './slides/08-get-markdown/GetMarkdown'
import State from './slides/09-state/State'
import Captcha from './slides/10-captcha/Captcha'
import Skill from './slides/11-skill/Skill'
import SkillForge from './slides/12-skill-forge/SkillForge'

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
      <Slide>
        <Cover
          title="Building Modern Web Apps"
          subtitle="从零搭建一个高性能、类型安全的前端工程体系"
          speaker="Speaker Name"
          date="2026.06"
        />
      </Slide>

      <Slide>
        <Architecture
          title="browser-act 技术架构"
          description="三层架构：浏览器引擎层 → CLI 统一操作层 → Skill 协议对接到各类 AI Agent"
        />
      </Slide>

      <Slide>
        <CoreTech />
      </Slide>

      <Slide>
        <StealthDetail />
      </Slide>

      <Slide>
        <BrowserModes />
      </Slide>
      <Slide>
        <CliOverview />
      </Slide>
      <Slide>
        <WaitStable />
      </Slide>
      <Slide>
        <GetMarkdown />
      </Slide>
      <Slide>
        <State />
      </Slide>
      <Slide>
        <Captcha />
      </Slide>
      <Slide>
        <Skill />
      </Slide>
      <Slide>
        <SkillForge />
      </Slide>
    </Deck>
  )
}

export default App