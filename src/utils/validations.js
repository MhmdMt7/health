// شيمات التحقق من البيانات
import * as Yup from 'yup'

export const patientValidationSchema = Yup.object({
  name: Yup.string()
    .required('الاسم مطلوب')
    .min(3, 'الاسم يجب أن يكون至少 3 أحرف'),
  
  nationalId: Yup.string()
    .required('الرقم القومي مطلوب')
    .length(14, 'يجب أن يكون 14 رقم')
    .matches(/^\d+$/, 'يجب أن يحتوي على أرقام فقط'),
  
  dateOfBirth: Yup.date()
    .required('تاريخ الميلاد مطلوب')
    .max(new Date(), 'تاريخ الميلاد لا يمكن أن يكون في المستقبل'),
  
  gender: Yup.string()
    .required('اختر النوع')
    .oneOf(['male', 'female'], 'اختر نوعاً صحيحاً'),
  
  phone: Yup.string()
    .required('رقم الهاتف مطلوب')
    .matches(/^01[0-2,5]{1}[0-9]{8}$/, 'رقم هاتف غير صحيح'),
  
  address: Yup.string()
    .min(5, 'العنوان يجب أن يكون至少 5 أحرف')
})

export const searchValidationSchema = Yup.object({
  searchQuery: Yup.string()
    .required('ادخل الرقم القومي أو الكود')
    .min(3, 'يجب أن يكون至少 3 أحرف')
})