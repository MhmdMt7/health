import React, { useState } from "react";
import { FaSearch, FaUserPlus } from "react-icons/fa";

const PatientSearch = ({ onSearch, searchResults, loading, onRegisterNew }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">بحث عن مريض</h2>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="ادخل اسم المريض أو الرقم القومي"
          className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <FaSearch />
        </button>
        <button
          type="button"
          onClick={onRegisterNew}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2"
        >
          <FaUserPlus /> تسجيل جديد
        </button>
      </form>

      {loading && <p className="text-gray-500">جاري البحث...</p>}

      {searchResults && !loading && (
        <div className="border-t pt-4">
          <h3 className="font-medium text-lg">{searchResults.name}</h3>
          <p className="text-gray-500">
            الرقم القومي: {searchResults.nationalId}
          </p>
        </div>
      )}

      {!searchResults && query && !loading && (
        <p className="text-gray-500">لا توجد نتائج مطابقة للبحث</p>
      )}
    </div>
  );
};

export default PatientSearch;
