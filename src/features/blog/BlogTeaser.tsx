import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { site } from '@/content'
import { displayDate, getAllPosts } from './posts'

export function BlogTeaser() {
  const { blog } = site
  const posts = getAllPosts().slice(0, blog.teaserCount)

  return (
    <section className="band blog-teaser" id="blog" aria-labelledby="blog-teaser-title">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
      >
        <p className="label">{blog.label}</p>
        <h2 id="blog-teaser-title">{blog.title}</h2>
        <p className="lede">{blog.teaserLede}</p>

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
          {blog.moreLabel} <span aria-hidden="true">→</span>
        </Link>
      </motion.div>
    </section>
  )
}
