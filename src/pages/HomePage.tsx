import { About } from '../components/About'
import { BlogTeaser } from '../components/BlogTeaser'
import { Connect } from '../components/Connect'
import { Hero } from '../components/Hero'
import { Work } from '../components/Work'

export function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <BlogTeaser />
      <About />
      <Connect />
    </>
  )
}
