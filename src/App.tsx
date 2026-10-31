import { About } from './components/About'
import { Connect } from './components/Connect'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Work } from './components/Work'

export default function App() {
  return (
    <div className="site">
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Connect />
      </main>
    </div>
  )
}
