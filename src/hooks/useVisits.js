import { useState } from 'react'
import { useStore } from '../store/useStore'
import { visitsService } from '../services/visits'
import toast from 'react-hot-toast'

export const useVisits = () => {
  const [loading, setLoading] = useState(false)
  const { addVisit } = useStore()

  const startNewVisit = async (patient) => {
    setLoading(true)
    try {
      const visitData = {
        patientId: patient.id,
        doctorId: 1,
        complaint: '',
        diagnosis: '',
        vitals: {},
        prescription: [],
        status: 'pending',
        createdAt: new Date().toISOString()
      }

      const response = await visitsService.createVisit(visitData)
      
      if (response.status === 201) {
        addVisit(response.data)
        toast.success(`تم بدء كشف جديد للمريض ${patient.name}`)
        return response.data
      }
    } catch (error) {
      toast.error('حدث خطأ في بدء الكشف')
      throw error
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    startNewVisit
  }
}