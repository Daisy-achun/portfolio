import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { HomePage } from '@/pages/HomePage'

const BlogIndexPage = lazy(() =>
  import('@/features/blog/BlogIndexPage').then((m) => ({ default: m.BlogIndexPage })),
)
const BlogPostPage = lazy(() =>
  import('@/features/blog/BlogPostPage').then((m) => ({ default: m.BlogPostPage })),
)

/**
 * Central route table.
 * Add new pages here — keep feature UI inside features/* or pages/*.
 */
export function AppRoutes() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
      </Routes>
    </Suspense>
  )
}