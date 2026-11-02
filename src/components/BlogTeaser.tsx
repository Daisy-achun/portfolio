import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { displayDate, getAllPosts } from '../lib/posts'

export function BlogTeaser() {
  const posts = getAllPosts().slice(0, 2)

  return (
    <section className="band blog-teaser" id="blog" aria-labelledby="blog-teaser-title">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
      >
        <p className="label">Blog · 博客</p>
        <h2 id="blog-teaser-title">Notes from the loop</h2>
        <p className="lede">写产品、办场子、讲故事。A place to keep publishing.</p>

        <ul className="blog-teaser-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link to={`/blog/${post.slug}`}>
                <time dateTime={post.date}>{displayDate(post.date)}</time>
                <div>
                  <strong>{post.title}</strong>
                  <span>{post.excerpt}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <Link className="text-link blog-teaser-more" to="/blog">
          全部文章 <span aria-hidden="true">→</span>
        </Link>
      </motion.div>
    </section>
  )
}
