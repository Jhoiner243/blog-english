import Bold from './Bold.jsx'
import { readingTime, formatDate } from '../utils.js'

export default function PostView({ post, prev, next, onOpen, onHome }) {
  return (
    <article className="article">
      <button className="back" onClick={onHome}>← All posts</button>
      <h1>{post.title}</h1>
      <div className="meta">
        <span className={post.required ? 'tag req' : 'tag'}>{post.topic}</span>
        <span className="dim">{formatDate(post.date)} · {readingTime(post)} min read</span>
      </div>

      <div className="prose">
        {post.body?.map((p, i) => <p key={i}><Bold text={p} /></p>)}

        {post.list && (
          <>
            <h3>{post.list.title}</h3>
            {post.list.type === 'ol' ? (
              <ol>
                {post.list.items.map((it, i) => <li key={i}><Bold text={it} /></li>)}
              </ol>
            ) : (
              <ul>
                {post.list.items.map((it, i) => <li key={i}><Bold text={it} /></li>)}
              </ul>
            )}
          </>
        )}

        {post.after?.map((p, i) => <p key={i}><Bold text={p} /></p>)}
      </div>

      <section className="panel">
        <h4>Vocabulary of this post</h4>
        <div className="vocab-grid">
          {post.vocab.map(([en, es]) => (
            <div className="vocab-row" key={en}>
              <b>{en}</b> <i>— {es}</i>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h4>Grammar focus</h4>
        <p className="note">{post.grammar}</p>
        {post.source && <p className="note" style={{ marginTop: 10 }}>Source: {post.source}</p>}
      </section>

      <nav className="pager">
        {prev
          ? <button className="icon-btn" onClick={() => onOpen(prev.id)}>← {prev.topic}</button>
          : <span />}
        {next
          ? <button className="icon-btn" onClick={() => onOpen(next.id)}>{next.topic} →</button>
          : <span />}
      </nav>
    </article>
  )
}
