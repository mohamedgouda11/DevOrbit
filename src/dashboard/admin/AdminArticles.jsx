import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { FileText, Plus, Edit, Trash2 } from 'lucide-react'
import { getAllArticles, createArticle, updateArticle, deleteArticle } from '../../services/articleService'
import AlertService from '../../components/AlertService'

export function AdminArticles() {
  const [articles, setArticles] = useState(getAllArticles())
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingArticle, setEditingArticle] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: '',
    published: false,
  })
  const [error, setError] = useState('')

  const refreshArticles = () => {
    setArticles(getAllArticles())
  }

  const openCreateModal = () => {
    setFormData({ title: '', content: '', image: '', published: false })
    setEditingArticle(null)
    setShowCreateModal(true)
    setError('')
  }

  const openEditModal = (article) => {
    setFormData({
      title: article.title,
      content: article.content,
      image: article.image,
      published: article.published,
    })
    setEditingArticle(article)
    setShowCreateModal(true)
    setError('')
  }

  const closeModal = () => {
    setShowCreateModal(false)
    setEditingArticle(null)
    setError('')
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { title, content, image } = formData

    if (!title.trim() || !content.trim()) {
      AlertService.warning('بيانات ناقصة', 'يرجى ملء جميع الحقول المطلوبة')
      setError('Title and content are required')
      return
    }

    if (editingArticle) {
      const result = updateArticle(editingArticle.id, formData)
      if (!result.ok) {
        AlertService.error('فشل التحديث', result.error || 'حدث خطأ أثناء تحديث المقالة')
        setError(result.error)
        return
      }
      AlertService.success('تم التحديث', 'تم تحديث المقالة بنجاح')
    } else {
      const result = createArticle(formData)
      if (!result.ok) {
        AlertService.error('فشل الإنشاء', result.error || 'حدث خطأ أثناء إنشاء المقالة')
        setError(result.error)
        return
      }
      AlertService.success('تم الإنشاء', 'تم إنشاء المقالة الجديدة بنجاح')
    }

    refreshArticles()
    closeModal()
  }

  const handleDelete = async (articleId, articleTitle) => {
    const confirmed = await AlertService.deleteConfirm(articleTitle || 'المقالة')
    if (!confirmed) return
    
    const result = deleteArticle(articleId)
    if (result.ok) {
      AlertService.success('تم الحذف', 'تم حذف المقالة بنجاح')
      refreshArticles()
    } else {
      AlertService.error('فشل الحذف', 'حدث خطأ أثناء حذف المقالة')
    }
  }

  const togglePublished = (article) => {
    const result = updateArticle(article.id, { published: !article.published })
    if (result.ok) {
      refreshArticles()
    }
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Admin articles</p>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Manage articles</h2>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-700"
        >
          <Plus className="h-4 w-4" />
          New Article
        </button>
      </div>

      <div className="space-y-4">
        {articles.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
            <FileText className="mx-auto h-12 w-12 text-slate-400" />
            <h3 className="mt-4 text-lg font-medium text-slate-900 dark:text-white">No articles yet</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Create your first article to get started.
            </p>
            <button
              onClick={openCreateModal}
              className="mt-4 rounded-xl bg-teal-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-700"
            >
              Create Article
            </button>
          </div>
        ) : (
          articles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                      {article.title}
                    </h3>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        article.published
                          ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {article.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                    {article.content}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span>By {article.author}</span>
                    <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePublished(article)}
                    className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                      article.published
                        ? 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-950 dark:text-green-300'
                        : 'bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {article.published ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    onClick={() => openEditModal(article)}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(article.id, article.title)}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  {editingArticle ? 'Edit article' : 'Create article'}
                </p>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  {editingArticle ? 'Update article' : 'Write new article'}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full px-3 py-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Close
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6 px-6 py-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-teal-500/20"
                    placeholder="Article title"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={(e) => handleInputChange('image', e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-teal-500/20"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Content
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => handleInputChange('content', e.target.value)}
                  rows={8}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-teal-500/20"
                  placeholder="Write your article content here..."
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="published"
                  checked={formData.published}
                  onChange={(e) => handleInputChange('published', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500 dark:border-slate-700"
                />
                <label htmlFor="published" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Publish immediately
                </label>
              </div>

              {error && (
                <p className="rounded-2xl bg-rose-100 px-4 py-3 text-sm text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-2xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  {editingArticle ? 'Update Article' : 'Create Article'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}