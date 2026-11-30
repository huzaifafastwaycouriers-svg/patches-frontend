"use client";

import { useFormik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { api } from "@/src/lib/api";

const validationSchema = Yup.object({
  currentPassword: Yup.string().required("Current password is required"),
  newPassword: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .notOneOf([Yup.ref("currentPassword")], "Choose a different password")
    .required("New password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords must match")
    .required("Please confirm your new password"),
});

export default function ChangePasswordPage() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async ({ currentPassword, newPassword }, { resetForm }) => {
      setLoading(true);
      setFeedback(null);

      try {
        const response = await api.patch("/api/v1/auth/user/change-password", {
          currentPassword,
          newPassword,
        });

        if (response.success === false) {
          throw new Error(response.error || "Unable to change password.");
        }

        resetForm();
        setFeedback({
          type: "success",
          message: "Your password has been changed.",
        });
      } catch (error) {
        setFeedback({
          type: "error",
          message:
            error instanceof Error
              ? error.message
              : "Unable to change password. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    },
  });

  const fields = [
    { name: "currentPassword", label: "Current password" },
    { name: "newPassword", label: "New password" },
    { name: "confirmPassword", label: "Confirm new password" },
  ];

  return (
    <section className="max-w-2xl space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Change password</h1>
        <p className="mt-2 text-gray-600">
          Update the password you use to sign in to your account.
        </p>
      </header>

      <form
        onSubmit={formik.handleSubmit}
        className="space-y-5 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
      >
        {feedback && (
          <p
            role="alert"
            className={`rounded-md border px-4 py-3 text-sm ${
              feedback.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {feedback.message}
          </p>
        )}

        {fields.map(({ name, label }) => (
          <div key={name}>
            <label
              htmlFor={name}
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              {label}
            </label>
            <input
              id={name}
              name={name}
              type="password"
              autoComplete={
                name === "currentPassword" ? "current-password" : "new-password"
              }
              value={formik.values[name]}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-invalid={Boolean(
                formik.touched[name] && formik.errors[name],
              )}
              aria-describedby={
                formik.touched[name] && formik.errors[name]
                  ? `${name}-error`
                  : undefined
              }
              className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {formik.touched[name] && formik.errors[name] && (
              <p
                id={`${name}-error`}
                className="mt-1 text-sm text-red-600"
              >
                {formik.errors[name]}
              </p>
            )}
          </div>
        ))}

        <div className="border-t border-gray-100 pt-5">
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-gray-900 px-5 py-2.5 font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Updating password..." : "Update password"}
          </button>
        </div>
      </form>
    </section>
  );
}
