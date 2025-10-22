
import { motion } from 'framer-motion'

const Login = () => {
  const handleTestLogin = () => {
    // تسجيل دخول تجريبي للاستقبال
    window.location.href = '/test'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 flex items-center justify-center p-4">
      <motion.div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">تسجيل الدخول</h2>
          <p className="text-gray-600">نظام الوحدة الصحية</p>
        </div>

        <div className="space-y-4">
          <div className="text-center text-gray-500 mb-6">
            <p>جاري تطوير نظام المصادقة الكامل</p>
          </div>

          <motion.button
            onClick={handleTestLogin}
            className="btn btn-primary w-full py-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            الدخول كموظف استقبال (وضع تجريبي)
          </motion.button>

          <div className="text-center text-sm text-gray-500 mt-6">
            <p>بيانات تجريبية:</p>
            <p>موظف استقبال: reception / 123456</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Login