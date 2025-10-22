import React from 'react'
import { motion } from 'framer-motion'
import { FaUserInjured, FaIdCard, FaPhone, FaCalendarAlt } from 'react-icons/fa'
import { formatDate } from '../../utils/helpers'

const PatientCard = ({ 
  patient, 
  onStartVisit, 
  showActions = true,
  className = '' 
}) => {
  return (
    <motion.div
      className={`bg-white rounded-xl shadow-lg border p-4 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <FaUserInjured className="text-primary text-lg" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-800">{patient.name}</h3>
            <p className="text-primary text-sm">{patient.uniqueCode}</p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="badge badge-success">مسجل</div>
          <p className="text-xs text-gray-500 mt-1">
            {formatDate(patient.createdAt)}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 text-sm mb-4">
        <div className="flex items-center text-gray-600">
          <FaIdCard className="ml-2" />
          <span>{patient.nationalId}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <FaPhone className="ml-2" />
          <span>{patient.phone}</span>
        </div>
      </div>
      
      {showActions && onStartVisit && (
        <button
          onClick={() => onStartVisit(patient)}
          className="btn btn-primary w-full"
        >
          <FaCalendarAlt className="ml-2" />
          بدء كشف جديد
        </button>
      )}
    </motion.div>
  )
}

export default PatientCard