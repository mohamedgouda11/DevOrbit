// Simplified AlertService without external dependencies
// Uses browser's native features with custom styling

class AlertService {
  static createModal(title, message, icon, actions) {
    // Create backdrop
    const backdrop = document.createElement('div')
    backdrop.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center'
    
    // Create modal
    const modal = document.createElement('div')
    modal.className = 'bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-fadeIn'
    
    // Icon with styling
    const iconMap = {
      success: { emoji: '✅', color: 'text-green-500' },
      error: { emoji: '❌', color: 'text-red-500' },
      warning: { emoji: '⚠️', color: 'text-yellow-500' },
      info: { emoji: 'ℹ️', color: 'text-blue-500' },
      question: { emoji: '❓', color: 'text-purple-500' }
    }
    
    const iconData = iconMap[icon] || iconMap.info
    
    // Content
    const content = `
      <div class="p-6">
        <div class="text-4xl mb-4 text-center">${iconData.emoji}</div>
        <h2 class="text-xl font-bold text-slate-900 dark:text-white text-center mb-2">${title}</h2>
        ${message ? `<p class="text-slate-600 dark:text-slate-300 text-center text-sm">${message}</p>` : ''}
      </div>
      <div class="flex gap-2 p-4 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
        ${actions.map(action => `
          <button class="flex-1 py-2 px-4 rounded-lg font-medium transition-colors text-sm ${action.className}" data-action="${action.id}">
            ${action.text}
          </button>
        `).join('')}
      </div>
    `
    
    modal.innerHTML = content
    backdrop.appendChild(modal)
    document.body.appendChild(backdrop)
    
    return new Promise(resolve => {
      actions.forEach(action => {
        const btn = modal.querySelector(`[data-action="${action.id}"]`)
        btn?.addEventListener('click', () => {
          backdrop.remove()
          resolve(action.value)
        })
      })
      
      // Close on backdrop click
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) {
          backdrop.remove()
          resolve(false)
        }
      })
    })
  }

  static success(title, text = '') {
    return this.createModal(title, text, 'success', [
      { id: 'ok', text: 'حسناً', value: true, className: 'bg-green-500 hover:bg-green-600 text-white' }
    ])
  }

  static error(title, text = '') {
    return this.createModal(title, text, 'error', [
      { id: 'ok', text: 'حسناً', value: true, className: 'bg-red-500 hover:bg-red-600 text-white' }
    ])
  }

  static warning(title, text = '') {
    return this.createModal(title, text, 'warning', [
      { id: 'ok', text: 'فهمت', value: true, className: 'bg-yellow-500 hover:bg-yellow-600 text-white' }
    ])
  }

  static info(title, text = '') {
    return this.createModal(title, text, 'info', [
      { id: 'ok', text: 'حسناً', value: true, className: 'bg-blue-500 hover:bg-blue-600 text-white' }
    ])
  }

  static confirm(title, text = '', confirmText = 'نعم', cancelText = 'إلغاء') {
    return this.createModal(title, text, 'question', [
      { id: 'cancel', text: cancelText, value: { isConfirmed: false }, className: 'bg-slate-300 hover:bg-slate-400 text-slate-800' },
      { id: 'confirm', text: confirmText, value: { isConfirmed: true }, className: 'bg-blue-600 hover:bg-blue-700 text-white' }
    ])
  }

  static async deleteConfirm(itemName) {
    const result = await this.createModal(
      'تأكيد الحذف',
      `هل أنت متأكد من حذف "${itemName}"؟`,
      'warning',
      [
        { id: 'cancel', text: 'إلغاء', value: false, className: 'bg-slate-300 hover:bg-slate-400 text-slate-800' },
        { id: 'delete', text: 'نعم، احذف', value: true, className: 'bg-red-600 hover:bg-red-700 text-white' }
      ]
    )
    return result
  }
}

export default AlertService