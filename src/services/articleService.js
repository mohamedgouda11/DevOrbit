/**
 * Mock articles service. Articles persisted in localStorage.
 */

const ARTICLES_KEY = 'academy-articles'

function readArticles() {
  try {
    const raw = localStorage.getItem(ARTICLES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeArticles(articles) {
  localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles))
}

/** One-time demo articles. */
export function ensureSeedArticles() {
  if (readArticles().length > 0) return
  const seed = [
    {
      id: 'a1',
      title: 'Getting Started with React',
      content: 'React is a popular JavaScript library for building user interfaces. This article covers the basics of React components, JSX, and state management.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
      author: 'Academy Admin',
      createdAt: '2026-04-15T10:00:00Z',
      published: true,
    },
    {
      id: 'a2',
      title: 'Understanding JavaScript Closures',
      content: 'Closures are a fundamental concept in JavaScript. Learn how they work and why they are important for writing clean, maintainable code.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
      author: 'Academy Admin',
      createdAt: '2026-04-10T14:30:00Z',
      published: true,
    },
  ]
  writeArticles(seed)
}

export function getPublishedArticles() {
  return readArticles().filter(article => article.published)
}

export function getAllArticles() {
  return readArticles()
}

export function createArticle(articleData) {
  const articles = readArticles()
  const newArticle = {
    id: crypto.randomUUID(),
    title: articleData.title,
    content: articleData.content,
    image: articleData.image,
    author: articleData.author || 'Academy Admin',
    createdAt: new Date().toISOString(),
    published: articleData.published || false,
  }
  articles.push(newArticle)
  writeArticles(articles)
  return { ok: true, article: newArticle }
}

export function updateArticle(articleId, updates) {
  const articles = readArticles()
  const index = articles.findIndex(a => a.id === articleId)
  if (index === -1) {
    return { ok: false, error: 'Article not found' }
  }
  articles[index] = { ...articles[index], ...updates }
  writeArticles(articles)
  return { ok: true, article: articles[index] }
}

export function deleteArticle(articleId) {
  const articles = readArticles()
  const filtered = articles.filter(a => a.id !== articleId)
  if (filtered.length === articles.length) {
    return { ok: false, error: 'Article not found' }
  }
  writeArticles(filtered)
  return { ok: true }
}