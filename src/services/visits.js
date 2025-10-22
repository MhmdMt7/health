const mockVisits = []

export const visitsService = {
  createVisit: async (visitData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newVisit = {
      ...visitData,
      id: Math.max(...mockVisits.map(v => v.id), 0) + 1
    }
    
    mockVisits.push(newVisit)
    
    return {
      data: newVisit,
      status: 201
    }
  },

  getPendingVisits: async () => {
    return {
      data: mockVisits.filter(v => v.status === 'pending'),
      status: 200
    }
  }
}

export default visitsService