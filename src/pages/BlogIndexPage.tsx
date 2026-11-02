import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { displayDate, getAllPosts } from '../lib/posts'

export function BlogIndexPage() {
  const posts = getAllPosts()

  return (
    <section className="band blog-index">
      <motion.header
        className="band-intro"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="label">Blog · 博客</p>
        <h1 className="blog-title">Notes from the loop</h1>
        <p className="lede">
          写产品、办场子、讲故事。Shipping, gathering, and the soft parts in between.
        </p>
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
