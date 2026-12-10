import { useCallback, useEffect, useMemo, useState } from 'react'
import { posts, author } from './data/posts.js'
import PostCard from './components/PostCard.jsx'
import PostView from './components/PostView.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'

const TOPICS = ['All', ...posts.map((p) => p.topic)]

function currentId() {
  const id = window.location.hash.replace('#', '')
  return posts.some((p) => p.id === id) ? id : null
}

export default function App() {
  const [openId, setOpenId] = useState(currentId)
  const [topic, setTopic] = useState('All')

  useEffect(() => {
    const onHash = () => setOpenId(currentId())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    document.title = openId
      ? `${posts.find((p) => p.id === openId).title} — Code, Coffee & English`
      : "Code, Coffee & English — a learner's blog"
  }, [openId])

  const open = useCallback((id) => {
    window.location.hash = id
    setOpenId(id)
  }, [])

  const home = useCallback(() => {
    window.location.hash = ''
    setOpenId(null)
  }, [])

  const visible = useMemo(
    () => (topic === 'All' ? posts : posts.filter((p) => p.topic === topic)),
    [topic]
  )

  const index = posts.findIndex((p) => p.id === openId)
  const post = index >= 0 ? posts[index] : null

  return (
    <>
      <header className="topbar">
        <div className="wrap">
          <button className="brand" onClick={home}>
            <span className="dot" />Code, Coffee &amp; English
          </button>
          <span className="spacer" />
          <ThemeToggle />
        </div>
      </header>

      <main className="wrap">
        {post ? (
          <PostView
            post={post}
            prev={posts[index - 1]}
            next={posts[index + 1]}
            onOpen={open}
            onHome={home}
          />
        ) : (
          <>
            <section className="hero">
              <p className="eyebrow">English learning blog · {posts.length} posts</p>
              <h1>Code, coffee and English, one post at a time.</h1>
              <p className="lead">
                I am a software development apprentice and I write here every week to practise my
                English. You will find posts about my family, my hobbies, my work, travel and
                current events, plus two posts on critical thinking and on crime and punishment.
              </p>
              <div className="byline">
                <span><b>{author.name}</b></span>
                <span>Ficha {author.ficha}</span>
                <span>{author.program}</span>
                <span>Instructor: {author.instructor}</span>
                <span>Evidence {author.evidence}</span>
              </div>
            </section>

            <div className="filters" role="group" aria-label="Filter posts by topic">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  className="chip"
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="list">
              {visible.map((p) => (
                <PostCard
                  key={p.id}
                  post={p}
                  index={posts.indexOf(p)}
                  onOpen={open}
                />
              ))}
            </div>
          </>
        )}
      </main>

      <footer>
        <div className="wrap">
          Blog written for the English component of the training programme ·
          Evidence {author.evidence} · Apprentice: {author.name} · Ficha {author.ficha} ·
          Program: {author.program} · Instructor: {author.instructor} · December 2026
        </div>
      </footer>
    </>
  )
}
