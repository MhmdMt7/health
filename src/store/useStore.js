import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set, get) => ({
      // === بيانات المصادقة ===
      currentUser: null,
      
      // === بيانات التطبيق ===
      patients: [
        {
          id: 1,
          uniqueCode: "UNIT-2024-001",
          name: "أحمد محمد",
          nationalId: "29901010100215",
          dateOfBirth: "1990-01-01",
          gender: "male",
          phone: "01012345678",
          address: "القاهرة - مصر",
          bloodType: "A+",
          allergies: ["البنسلين"],
          chronicDiseases: ["ضغط الدم"],
          createdAt: "2024-01-15T10:30:00.000Z"
        }
      ],
      visits: [],
      doctors: [
        {
          id: 1,
          name: "د. محمد عبدالله",
          specialization: "باطنة",
          email: "dr.mohamed@clinic.com"
        }
      ],
      medicines: [
        {
          id: 1,
          name: "باراسيتامول",
          stock: 150,
          price: 25.50
        }
      ],
      
      // === الإجراءات (Actions) ===
      
      // مصادقة
      setCurrentUser: (user) => set({ currentUser: user }),
      clearAuth: () => set({ currentUser: null }),
      
      // مرضى
      addPatient: (patient) => set((state) => ({ 
        patients: [...state.patients, patient] 
      })),
      
      // زيارات
      addVisit: (visit) => set((state) => ({
        visits: [...state.visits, visit]
      })),
      
      // === دوال مساعدة (Getters) ===
      
      // البحث عن مريض
      findPatientByNationalId: (nationalId) => {
        return get().patients.find(p => p.nationalId === nationalId)
      },
      
      // الحصول على أحدث المرضى
      getRecentPatients: (limit = 5) => {
        return get().patients.slice(-limit).reverse()
      }
    }),
    {
      name: 'health-unit-storage',
      partialize: (state) => ({ 
        currentUser: state.currentUser,
        patients: state.patients,
        visits: state.visits
      })
    }
  )
)