"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { CustomInput } from "@/src/shared/components/CustomInput";
import { api } from "@/src/lib/api";

export default function AddWebsiteModal({
  onClose,
  onSuccess = () => {},
  endpoint = "/api/v1/admin/website/create",
  submitText = "Save Website",
  loading = false,
  initialData = null,
  userId,
}) {
  const [apiError, setApiError] = useState("");

  const validationSchema = Yup.object({
    domain: Yup.string()
      .trim()
      .matches(
        /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,
        "Enter a valid domain name",
      )
      .required("Domain is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm password is required"),
  });

  const formik = useFormik({
    initialValues: {
      domain: initialData?.domain || "",
      password: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async (values, actions) => {
      setApiError("");
      const payload = {
        domain: values.domain.trim(),
        password: values.password,
        userId: userId,
      };

      try {
        const response = await api.post(endpoint, payload);

        if (!response.success) {
          setApiError(
            response.error || "Unable to save website. Please try again.",
          );
          actions.setSubmitting(false);
          return;
        }

        onSuccess(response.data);
        actions.resetForm();
        onClose();
      } catch (error) {
        setApiError("An unexpected error occurred. Please try again.");
        actions.setSubmitting(false);
      }
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 bg-black px-6 py-4">
          <h2 className="text-lg font-semibold text-white">Add Website</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-200 transition hover:text-white"
          >
            <svg
              className="h-5 w-5"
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
          className="space-y-4 px-6 py-6"
        >
          {apiError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {apiError}
            </div>
          ) : null}

          <CustomInput
            label="Domain"
            name="domain"
            placeholder="example.com"
            value={formik.values.domain}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.domain && formik.errors.domain
                ? formik.errors.domain
                : ""
            }
            required
          />

          <CustomInput
            label="Password"
            name="password"
            type="password"
            placeholder="Enter password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.password && formik.errors.password
                ? formik.errors.password
                : ""
            }
            required
          />

          <CustomInput
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="Re-enter password"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.confirmPassword && formik.errors.confirmPassword
                ? formik.errors.confirmPassword
                : ""
            }
            required
          />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formik.isSubmitting || loading || !formik.isValid}
              className="inline-flex items-center justify-center rounded-lg bg-black px-5 py-2 text-sm font-semibold text-white transition hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {formik.isSubmitting || loading ? (
                <>
                  <svg
                    className="mr-2 h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Saving...
                </>
              ) : (
                submitText
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
