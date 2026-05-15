import React, { useEffect } from 'react'
import AlertService from './AlertService'

export function DemoWarning() {
  useEffect(() => {
    // Show welcome warning after 2 seconds
    const timer = setTimeout(() => {
      AlertService.warning(
        'مرحباً بك في أكاديمية أوربيت! 🎓',
        'هذا موقع تجريبي. جميع البيانات المعروضة هي بيانات وهمية لأغراض العرض فقط.'
      )
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return null
}

export default DemoWarning