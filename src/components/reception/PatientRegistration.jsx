import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaSave, FaTimes } from "react-icons/fa";

const PatientRegistration = ({ onRegister, loading, onCancel }) => {
  const initialValues = {
    name: "",
    nationalId: "",
    phone: "",
    age: "",
    gender: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("الاسم مطلوب"),
    nationalId: Yup.string()
      .length(14, "الرقم القومي يجب أن يكون 14 رقم")
      .required("الرقم القومي مطلوب"),
    phone: Yup.string().required("رقم الهاتف مطلوب"),
    age: Yup.number()
      .min(0, "العمر غير صالح")
      .max(120, "العمر غير صالح")
      .required("العمر مطلوب"),
    gender: Yup.string()
      .oneOf(["male", "female"], "اختر الجنس")
      .required("الجنس مطلوب"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    await onRegister(values);
    resetForm();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">تسجيل مريض جديد</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <div>
              <label className="block mb-1">الاسم الكامل</label>
              <Field
                type="text"
                name="name"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block mb-1">الرقم القومي</label>
              <Field
                type="text"
                name="nationalId"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <ErrorMessage
                name="nationalId"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block mb-1">رقم الهاتف</label>
              <Field
                type="text"
                name="phone"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <ErrorMessage
                name="phone"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block mb-1">العمر</label>
              <Field
                type="number"
                name="age"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <ErrorMessage
                name="age"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="block mb-1">الجنس</label>
              <Field
                as="select"
                name="gender"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                <option value="">اختر</option>
                <option value="male">ذكر</option>
                <option value="female">أنثى</option>
              </Field>
              <ErrorMessage
                name="gender"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div className="flex gap-4 mt-4">
              <button
                type="submit"
                disabled={isSubmitting || loading}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                <FaSave /> حفظ
              </button>

              <button
                type="button"
                onClick={onCancel}
                className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
              >
                <FaTimes /> إلغاء
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PatientRegistration;
