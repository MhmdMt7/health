import React from "react";
import { FaStethoscope } from "react-icons/fa";

const RecentPatients = ({ patients = [], onStartVisit }) => {
  if (patients.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">لا يوجد مرضى حديثين</div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">أحدث المرضى</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="flex justify-between items-center bg-white p-4 rounded-2xl shadow hover:shadow-md transition"
          >
            <div>
              <h3 className="text-lg font-semibold">{patient.name}</h3>
              <p className="text-gray-500 text-sm">
                الرقم القومي: {patient.nationalId}
              </p>
              <p className="text-gray-500 text-sm">العمر: {patient.age} سنة</p>
            </div>

            <button
              onClick={() => onStartVisit(patient)}
              className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <FaStethoscope /> بدء كشف
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPatients;
