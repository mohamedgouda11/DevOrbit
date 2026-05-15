import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { Calendar, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getPublishedArticles } from '../services/articleService'

export function Articles() {
  const articles = useMemo(() => getPublishedArticles(), [])

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Articles</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
          Learn from our expert insights and tutorials
        </p>
      </motion.div>

      {articles.length === 0 ? (
        <div className="text-center py-16">
          <div className="mx-auto h-24 w-24 text-slate-300">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="mt-4 text-xl font-medium text-slate-900 dark:text-white">No articles yet</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Check back soon for new content!
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <Link to={`/articles/${article.id}`} className="block">
                {article.image && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white line-clamp-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                    {article.content}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  )
}