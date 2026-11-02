import { About, Connect, Hero, Work } from '@/components/sections'
import { BlogTeaser } from '@/features/blog/BlogTeaser'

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
