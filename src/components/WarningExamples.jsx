import React from 'react'
import AlertService from './AlertService'

export function WarningExamples() {
  const showSuccessAlert = () => {
    AlertService.success('عملية ناجحة!', 'تم حفظ البيانات بنجاح.')
  }

  const showErrorAlert = () => {
    AlertService.error('حدث خطأ', 'فشل في حفظ البيانات. يرجى المحاولة مرة أخرى.')
  }

  const showWarningAlert = () => {
    AlertService.warning('تحذير', 'هل أنت متأكد من أنك تريد المتابعة؟')
  }

  const showInfoAlert = () => {
    AlertService.info('معلومات', 'هذه رسالة معلوماتية مهمة.')
  }

  const showConfirmAlert = async () => {
    const result = await AlertService.confirm(
      'تأكيد العملية',
      'هل تريد المتابعة في هذه العملية؟',
      'نعم، أكمل',
      'إلغاء'
    )
    if (result.isConfirmed) {
      AlertService.success('تم التأكيد', 'تم تأكيد العملية بنجاح.')
    }
  }

  const showDeleteConfirm = async () => {
    const confirmed = await AlertService.deleteConfirm('الملف المهم')
    if (confirmed) {
      AlertService.success('تم الحذف', 'تم حذف الملف بنجاح.')
    }
  }

  return (
    <div className="p-8 space-y-4">
      <h2 className="text-2xl font-bold mb-6">أمثلة على التحذيرات الجميلة</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <button
          onClick={showSuccessAlert}
          className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          نجاح ✅
        </button>

        <button
          onClick={showErrorAlert}
          className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          خطأ ❌
        </button>

        <button
          onClick={showWarningAlert}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          تحذير ⚠️
        </button>

        <button
          onClick={showInfoAlert}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          معلومات ℹ️
        </button>

        <button
          onClick={showConfirmAlert}
          className="bg-purple-500 hover:bg-purple-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          تأكيد ❓
        </button>

        <button
          onClick={showDeleteConfirm}
          className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          حذف 🗑️
        </button>
      </div>
    </div>
  )
}

export default WarningExamples