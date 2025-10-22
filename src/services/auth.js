// خدمات وهمية للمصادقة
export const authService = {
  login: async (credentials) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    return {
      data: {
        user: {
          id: 1,
          username: credentials.username,
          user_type: 'reception',
          name: 'موظف استقبال'
        },
        tokens: {
          access: 'mock-access-token',
          refresh: 'mock-refresh-token'
        }
      }
    }
  },

  logout: async () => {
    return { data: { message: 'تم تسجيل الخروج' } }
  }
}

export default authService