import { useState, useEffect, useCallback } from 'react'
import { useStore } from '../store/useStore'
import { authService } from '../services/auth'
import toast from 'react-hot-toast'

export const useAuth = () => {
  const [loading, setLoading] = useState(false)
  const [authError, setAuthError] = useState(null)
  const { currentUser, setCurrentUser } = useStore()

  const login = useCallback(async (credentials) => {
    setLoading(true)
    setAuthError(null)
    
    try {
      // مؤقتاً - تسجيل دخول وهمي
      const mockUser = {
        id: 1,
        username: 'reception',
        user_type: 'reception',
        name: 'موظف استقبال'
      }
      
      setCurrentUser(mockUser)
      localStorage.setItem('user', JSON.stringify(mockUser))
      
      toast.success('مرحباً بك!')
      return { success: true, user: mockUser }
    } catch (error) {
      const errorMessage = 'حدث خطأ في تسجيل الدخول'
      setAuthError(errorMessage)
      toast.error(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }, [setCurrentUser])

  const logout = useCallback(async () => {
    setLoading(true)
    
    try {
      localStorage.removeItem('user')
      setCurrentUser(null)
      toast.success('تم تسجيل الخروج بنجاح')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setLoading(false)
    }
  }, [setCurrentUser])

  const checkAuth = useCallback(async () => {
    const userData = localStorage.getItem('user')
    
    if (!userData) {
      return false
    }

    try {
      const user = JSON.parse(userData)
      setCurrentUser(user)
      return true
    } catch (error) {
      return false
    }
  }, [setCurrentUser])

  const hasPermission = useCallback((requiredRole) => {
    if (!currentUser) return false
    if (currentUser.user_type === 'admin') return true
    return currentUser.user_type === requiredRole
  }, [currentUser])

  const hasAnyPermission = useCallback((requiredRoles = []) => {
    if (!currentUser) return false
    if (currentUser.user_type === 'admin') return true
    return requiredRoles.includes(currentUser.user_type)
  }, [currentUser])

  useEffect(() => {
    const initializeAuth = async () => {
      await checkAuth()
    }

    initializeAuth()
  }, [checkAuth])

  return {
    currentUser,
    loading,
    error: authError,
    isAuthenticated: !!currentUser,
    login,
    logout,
    checkAuth,
    hasPermission,
    hasAnyPermission,
    isAdmin: currentUser?.user_type === 'admin',
    isReception: currentUser?.user_type === 'reception',
    isDoctor: currentUser?.user_type === 'doctor',
    isPharmacy: currentUser?.user_type === 'pharmacy'
  }
}