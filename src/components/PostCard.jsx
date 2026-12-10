import { readingTime, formatDate } from '../utils.js'

export default function PostCard({ post, index, onOpen }) {
  return (
    <button className="card" onClick={() => onOpen(post.id)}>
      <span className="ava" aria-hidden="true">{post.emoji}</span>
      <span>
        <span className="dim">Post {index + 1} · {formatDate(post.date)}</span>
        <h2>{post.title}</h2>
        <p>{post.summary}</p>
        <span className="meta">
          <span className={post.required ? 'tag req' : 'tag'}>{post.topic}</span>
          {post.required && <span className="dim">required topic</span>}
          <span className="dim">· {readingTime(post)} min read</span>
        </span>
      </span>
    </button>
  )
}
