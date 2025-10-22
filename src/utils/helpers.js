// دوال مساعدة

/**
 * توليد رقم كودي فريد للمريض
 */
export const generatePatientCode = () => {
  const year = new Date().getFullYear()
  const random = Math.random().toString(36).substr(2, 6).toUpperCase()
  return `UNIT-${year}-${random}`
}

/**
 * تنسيق التاريخ
 */
export const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('ar-EG')
}

/**
 * التحقق من الرقم القومي
 */
export const validateNationalId = (nationalId) => {
  return /^\d{14}$/.test(nationalId)
}

/**
 * حساب العمر من تاريخ الميلاد
 */
export const calculateAge = (dateOfBirth) => {
  if (!dateOfBirth) return 0
  
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}