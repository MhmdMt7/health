// الثوابت العامة للتطبيق
export const USER_TYPES = {
  RECEPTION: 'reception',
  DOCTOR: 'doctor', 
  PHARMACY: 'pharmacy',
  ADMIN: 'admin'
}

export const GENDER_OPTIONS = [
  { value: 'male', label: 'ذكر' },
  { value: 'female', label: 'أنثى' }
]

export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export const PATIENT_FORM_FIELDS = {
  NAME: 'name',
  NATIONAL_ID: 'nationalId',
  DATE_OF_BIRTH: 'dateOfBirth',
  GENDER: 'gender',
  PHONE: 'phone',
  ADDRESS: 'address',
  BLOOD_TYPE: 'bloodType',
  ALLERGIES: 'allergies',
  CHRONIC_DISEASES: 'chronicDiseases'
}