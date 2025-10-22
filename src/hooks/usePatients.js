import { useState, useCallback } from 'react'
import { useStore } from '../store/useStore'
import { patientsService } from '../services/patients'
import { generatePatientCode } from '../utils/helpers'
import toast from 'react-hot-toast'

export const usePatients = () => {
  const [loading, setLoading] = useState(false)
  const { patients, addPatient } = useStore()

  const searchPatient = useCallback(async (nationalId) => {
    setLoading(true)
    try {
      const response = await patientsService.searchPatients(nationalId)
      return response.data
    } catch (error) {
      toast.error('حدث خطأ في البحث')
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  const registerPatient = useCallback(async (patientData) => {
    setLoading(true)
    try {
      const uniqueCode = generatePatientCode()
      const dataWithCode = {
        ...patientData,
        uniqueCode,
        createdAt: new Date().toISOString()
      }

      const response = await patientsService.createPatient(dataWithCode)
      
      if (response.status === 201) {
        addPatient(response.data)
        toast.success(`تم التسجيل! الرقم الكودي: ${uniqueCode}`)
        return response.data
      }
    } catch (error) {
      toast.error('حدث خطأ في التسجيل')
      throw error
    } finally {
      setLoading(false)
    }
  }, [addPatient])

  const getRecentPatients = useCallback((limit = 5) => {
    return patients.slice(-limit).reverse()
  }, [patients])

  return {
    patients,
    loading,
    searchPatient,
    registerPatient,
    getRecentPatients
  }
}