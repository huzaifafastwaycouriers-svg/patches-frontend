import { Formik, Form, Field, ErrorMessage, useFormik, setIn } from "formik";
import * as Yup from "yup";
import { CustomInput } from "@/src/shared/components/CustomInput";

import { CustomDropDown } from "@/src/shared/components/CustomDropDown";

export default function AddUserModal({
  onClose,
  onSubmit,
  loading = false,
  individualUser = null,
  setIndividualUser = () => {},
}) {
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be less than 50 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    phone: Yup.string()
      .matches(/^0\d{10}$/, "Phone number must be 11 digits and start with 0")
      .required("Phone number is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: individualUser?.name || "",
      email: individualUser?.email || "",
      phone: individualUser?.phoneNumber || "",
    },
    validationSchema,
    onSubmit: onSubmit,
  });

  return (
    <div>
      <div className="fixed inset-0  backdrop-blur-xs flex items-center justify-center z-50 p-4">
        {" "}
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 transform transition-all duration-300 scale-100">
          <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-black">
            <h2 className="text-xl font-semibold text-white">
              {individualUser ? "Edit User" : "Add New User"}
            </h2>
            <button
              onClick={
                !individualUser
                  ? onClose
                  : () => {
                      onClose();
                      setIndividualUser(null);
                    }
              }
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <form
            onSubmit={formik.handleSubmit}
            className="bg-white rounded-lg shadow-md p-8"
          >
            <div className="flex flex-col gap-2">
              <CustomInput
                label="Name"
                name="name"
                placeholder="Enter full name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.name && formik.errors.name
                    ? formik.errors.name
                    : ""
                }
                required
              />
              <CustomInput
                label="Email"
                name="email"
                placeholder="Enter email address"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.email && formik.errors.email
                    ? formik.errors.email
                    : ""
                }
                required
              />
              {/* Phone No */}
              <CustomInput
                label="Phone No"
                name="phone"
                placeholder="Enter phone number"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.phone && formik.errors.phone
                    ? formik.errors.phone
                    : ""
                }
                required
              />

              <div className="flex justify-end mt-1.5">
                <button
                  type="submit"
                  disabled={
                    formik.isSubmitting ||
                    loading ||
                    (!individualUser && !formik.isValid) ||
                    (!individualUser && !formik.dirty)
                  }
                  className="w-1/3 px-4 py-2 justify-center text-sm font-medium text-white bg-black hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors duration-200 flex items-center gap-2"
                >
                  {formik.isSubmitting || loading ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Adding...
                    </>
                  ) : individualUser ? (
                    "Edit User"
                  ) : (
                    "Add User"
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
