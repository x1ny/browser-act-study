import { Deck, Slide } from '@revealjs/react'
import 'reveal.js/reveal.css'
import 'reveal.js/theme/white.css'

function App() {
  return (
    <Deck>
      <Slide>
        <h1 className="text-6xl font-bold text-gray-900">第 1 页</h1>
        <p className="text-2xl text-gray-500 mt-4">&larr; &rarr; 方向键切换幻灯片</p>
      </Slide>
      <Slide>
        <h1 className="text-6xl font-bold text-gray-900">第 2 页</h1>
        <p className="text-2xl text-gray-500 mt-4">支持键盘和触屏滑动</p>
      </Slide>
    </Deck>
  )
}

export default App