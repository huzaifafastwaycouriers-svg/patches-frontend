"use client";

import { useFormik } from "formik";
import { useState } from "react";
import toast from "react-hot-toast";
import * as Yup from "yup";
import { CustomInput } from "@/src/shared/components/CustomInput";
import ImageUploader from "@/src/shared/components/ImageUploader";

const orderIssueValidationSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),
  lastName: Yup.string()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  subject: Yup.string()
    .min(3, "Subject must be at least 3 characters")
    .required("Subject is required"),
  problem: Yup.string()
    .min(10, "Problem details must be at least 10 characters")
    .required("Problem details are required"),
  orderId: Yup.string().required("Order ID is required"),
  images: Yup.array().max(6, "You can upload up to 6 images"),
});

export default function OrderIssueFormPage() {
  const [submitting, setSubmitting] = useState(false);

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      problem: "",
      orderId: "",
      images: [],
    },
    enableReinitialize: true,
    validationSchema: orderIssueValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      setSubmitting(true);

      const payload = new FormData();

      payload.append("firstName", values.firstName);
      payload.append("lastName", values.lastName);
      payload.append("email", values.email);
      payload.append("subject", values.subject);
      payload.append("problem", values.problem);
      payload.append("orderId", values.orderId);

      values.images.forEach((image) => {
        if (image instanceof File) {
          payload.append("images", image);
        }
      });

      try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(
          `${
            process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
          }/api/v1/order-issues`,
          {
            method: "POST",
            body: payload,
            headers: {
              ...(token
                ? {
                    Authorization: `Bearer ${token}`,
                  }
                : {}),
            },
          },
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);

          throw new Error(
            errorData?.message || `HTTP error! status: ${response.status}`,
          );
        }

        toast.success("Order issue submitted successfully");
        resetForm();
      } catch (error) {
        console.error("Error submitting order issue:", error);

        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to submit order issue",
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,#dbeafe_0%,#f8fafc_35%,#eef2ff_100%)]">
      <section className="bg-black text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-xl font-bold sm:text-4xl md:text-5xl">
            File a complaint
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-4 text-gray-300 sm:mt-5 sm:text-lg sm:leading-8">
            Tell us about your issue and include your order details so our team
            can assist you quickly.
          </p>
        </div>
      </section>

      <div className="mx-auto flex max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
            <h2 className="mb-5 text-xl font-semibold text-black sm:mb-6 sm:text-2xl">
              Submit an Order Issue
            </h2>

            <form
              onSubmit={formik.handleSubmit}
              className="space-y-4 sm:space-y-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <CustomInput
                  label="First Name"
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="John"
                  required
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.firstName && formik.errors.firstName
                      ? formik.errors.firstName
                      : ""
                  }
                />

                <CustomInput
                  label="Last Name"
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Doe"
                  required
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.lastName && formik.errors.lastName
                      ? formik.errors.lastName
                      : ""
                  }
                />
              </div>

              <CustomInput
                label="Email"
                id="email"
                name="email"
                type="email"
                placeholder="john.doe@example.com"
                required
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.email && formik.errors.email
                    ? formik.errors.email
                    : ""
                }
              />

              <CustomInput
                label="Order ID"
                id="orderId"
                name="orderId"
                type="text"
                placeholder="ORD-12345"
                required
                value={formik.values.orderId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.orderId && formik.errors.orderId
                    ? formik.errors.orderId
                    : ""
                }
              />

              <CustomInput
                label="Subject"
                id="subject"
                name="subject"
                type="text"
                placeholder="Issue with my order"
                required
                value={formik.values.subject}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.subject && formik.errors.subject
                    ? formik.errors.subject
                    : ""
                }
              />

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="problem"
                  className="text-sm font-medium text-zinc-700 select-none"
                >
                  Problem
                  <span className="ml-1 text-red-500">*</span>
                </label>
                <textarea
                  id="problem"
                  name="problem"
                  rows={6}
                  placeholder="Please describe the issue you are facing..."
                  value={formik.values.problem}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`w-full resize-vertical rounded-lg border bg-white px-3 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all duration-150 focus:ring-2 focus:ring-blue-500 hover:border-gray-400 sm:px-4 sm:text-base ${
                    formik.touched.problem && formik.errors.problem
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
                />
                {formik.touched.problem && formik.errors.problem && (
                  <p className="text-xs text-red-500">
                    {formik.errors.problem}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-zinc-700 select-none">
                  Multiple Images
                </label>
                <ImageUploader
                  multiple={true}
                  onChange={(files) => formik.setFieldValue("images", files)}
                />
                {formik.touched.images && formik.errors.images && (
                  <p className="text-xs text-red-500">{formik.errors.images}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-md bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800 focus:ring-2 focus:ring-black focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 sm:text-base"
              >
                {submitting ? "Submitting..." : "Submit Issue"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
