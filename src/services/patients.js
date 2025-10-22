// بيانات وهمية للمرضى
const mockPatients = [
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
  },
  {
    id: 2,
    uniqueCode: "UNIT-2024-002", 
    name: "فاطمة أحمد",
    nationalId: "29805151234567",
    dateOfBirth: "1998-05-15",
    gender: "female",
    phone: "01087654321",
    address: "الجيزة - مصر",
    bloodType: "B+",
    allergies: [],
    chronicDiseases: [],
    createdAt: "2024-01-16T14:20:00.000Z"
  }
]

// خدمات وهمية
export const patientsService = {
  searchPatients: async (nationalId) => {
    // محاكاة delay للشبكة
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const patient = mockPatients.find(p => p.nationalId === nationalId)
    return {
      data: patient ? [patient] : [],
      status: 200
    }
  },

  createPatient: async (patientData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newPatient = {
      ...patientData,
      id: Math.max(...mockPatients.map(p => p.id)) + 1
    }
    
    mockPatients.push(newPatient)
    
    return {
      data: newPatient,
      status: 201
    }
  },

  getAllPatients: async () => {
    return {
      data: mockPatients,
      status: 200
    }
  }
}

export default patientsService