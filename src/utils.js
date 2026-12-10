export function allText(post) {
  return [
    ...(post.body || []),
    ...(post.list?.items || []),
    ...(post.after || []),
  ].join(' ')
}

export function readingTime(post) {
  const words = allText(post).split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 160))
}

export function formatDate(iso) {
  const d = new Date(iso + 'T12:00:00')
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
