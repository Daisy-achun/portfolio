import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { site } from '@/content'
import { displayDate, getAllPosts } from './posts'

export function BlogIndexPage() {
  const { blog } = site
  const posts = getAllPosts()

  return (
    <section className="band blog-index">
      <motion.header
        className="band-intro"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="label">{blog.label}</p>
        <h1 className="blog-title">{blog.title}</h1>
        <p className="lede">{blog.indexLede}</p>
      </motion.header>

      <ol className="post-list">
        {posts.map((post, i) => (
          <motion.li
            key={post.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.06, duration: 0.55 }}
          >
            <Link className="post-row" to={`/blog/${post.slug}`}>
              <time dateTime={post.date}>{displayDate(post.date)}</time>
              <div className="post-main">
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
              </div>
            </Link>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
