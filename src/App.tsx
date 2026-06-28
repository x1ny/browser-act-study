import { Deck, Slide } from '@revealjs/react'
import 'reveal.js/reveal.css'
import 'reveal.js/theme/white.css'
import Cover from './slides/01-cover/Cover'
import Architecture from './slides/02-architecture/Architecture'
import ViteAdvantages from './slides/03-vite-advantages/ViteAdvantages'
import Divider from './shared/Divider'
import HandsOn from './slides/04-hands-on/HandsOn'
import ProjectStructure from './slides/05-project-structure/ProjectStructure'
import Ecosystem from './slides/06-ecosystem/Ecosystem'
import Ending from './slides/07-ending/Ending'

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
          title="Building Modern Web Apps"
          subtitle="从零搭建一个高性能、类型安全的前端工程体系"
          speaker="Speaker Name"
          date="2026.06"
        />
      </Slide>

      {/* ===== Architecture ===== */}
      <Slide>
        <Architecture
          title="browser-act 技术架构"
          description="三层架构：浏览器引擎层 → CLI 统一操作层 → Skill 协议对接到各类 AI Agent"
        />
      </Slide>

      {/* ===== Content ===== */}
      <Slide>
        <ViteAdvantages />
      </Slide>

      {/* ===== Divider ===== */}
      <Slide>
        <Divider section="02" title="Hands-On" />
      </Slide>

      {/* ===== Content ===== */}
      <Slide>
        <HandsOn />
      </Slide>

      {/* ===== Content ===== */}
      <Slide>
        <ProjectStructure />
      </Slide>

      {/* ===== Divider ===== */}
      <Slide>
        <Divider section="03" title="Ecosystem" />
      </Slide>

      {/* ===== Content ===== */}
      <Slide>
        <Ecosystem />
      </Slide>

      {/* ===== Ending ===== */}
      <Slide>
        <Ending contact="github.com/example" />
      </Slide>
    </Deck>
  )
}

export default App