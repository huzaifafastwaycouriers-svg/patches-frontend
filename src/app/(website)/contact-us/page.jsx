"use client";
import { api } from "@/src/lib/api";
import { useFormik } from "formik";
import { useState } from "react";
import toast from "react-hot-toast";
import * as Yup from "yup";
import { CustomInput } from "../../../shared/components/CustomInput";
import { useRouter } from "next/navigation";

// Validation schema
const contactValidationSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),
  lastName: Yup.string()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phoneNumber: Yup.string().nullable(),
  subject: Yup.string()
    .min(3, "Subject must be at least 3 characters")
    .required("Subject is required"),
  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .required("Message is required"),
});

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      subject: "",
      message: "",
    },
    enableReinitialize: true,
    validationSchema: contactValidationSchema,
    onSubmit: async (values) => {
      setSubmitting(true);

      try {
        const response = await api.post("/api/v1/contact-us", values);
        if (response.data) {
          toast.success(
            "Message sent successfully! We'll get back to you soon.",
          );
          formik.resetForm();
        }
      } catch (error) {
        toast.error("Failed to send message. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,#dbeafe_0%,#f8fafc_35%,#eef2ff_100%)]">
      {/* Header Section */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-xl font-bold sm:text-4xl md:text-5xl">
            Contact Us
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-gray-300 sm:mt-5 sm:text-lg sm:leading-8">
            Have a question or need assistance? Send us a message and our team
            will get back to you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto flex max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Contact Form */}
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
            <h2 className="mb-5 text-xl font-semibold text-black sm:mb-6 sm:text-2xl">
              Send us a Message
            </h2>

            <form
              onSubmit={formik.handleSubmit}
              className="space-y-4 sm:space-y-6"
            >
              {/* Name Fields */}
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

              {/* Email Field */}
              <CustomInput
                label="Email Address"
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

              {/* Phone Field */}
              <CustomInput
                label="Phone Number"
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={formik.values.phoneNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.phoneNumber && formik.errors.phoneNumber
                    ? formik.errors.phoneNumber
                    : ""
                }
              />

              {/* Subject Field */}
              <CustomInput
                label="Subject"
                id="subject"
                name="subject"
                type="text"
                placeholder="How can we help you?"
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

              {/* Message Field */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-zinc-700 select-none"
                >
                  Message
                  <span className="ml-1 text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us more about your inquiry..."
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`w-full px-4 py-3 border rounded-lg outline-none transition-all duration-150 font-[system-ui] bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 resize-vertical ${
                    formik.touched.message && formik.errors.message
                      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                      : "border-gray-300"
                  }`}
                />
                {formik.touched.message && formik.errors.message && (
                  <p className="text-xs text-red-500">
                    {formik.errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-black text-white py-3 px-6 rounded-md font-medium hover:bg-gray-800 focus:ring-2 focus:ring-black focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* FAQ Link */}
            <div className="rounded-lg bg-black p-6 text-white">
              <h3 className="mb-3 text-base font-semibold sm:text-lg">
                Frequently Asked Questions
              </h3>
              <p className="mb-4 text-sm text-gray-300 sm:text-base">
                Looking for quick answers? Check out our FAQ section for common
                questions and solutions.
              </p>
              <button
                onClick={() => router.push("/faq")}
                className="bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors"
              >
                View FAQ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
