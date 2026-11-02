import { motion } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import { site } from '@/content'
import { Markdown } from './Markdown'
import { displayDate, getPost } from './posts'

export function BlogPostPage() {
  const { slug } = useParams()
  const post = slug ? getPost(slug) : undefined

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  return (
    <article className="band blog-post">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <Link className="blog-back" to="/blog">
          {site.blog.backLabel}
        </Link>
        <p className="label">
          <time dateTime={post.date}>{displayDate(post.date)}</time>
        </p>
        <h1 className="blog-title">{post.title}</h1>
        {post.excerpt ? <p className="lede post-dek">{post.excerpt}</p> : null}

        <Markdown>{post.content}</Markdown>
      </motion.div>
    </article>
  )
}
