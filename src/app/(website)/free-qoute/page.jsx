"use client";

import { Formik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { CustomInput } from "@/src/shared/components/CustomInput";
import { CustomDropDown } from "@/src/shared/components/CustomDropDown";
import CustomButton from "@/src/shared/components/CustomButton";
import SingleImageUploader from "../../../shared/components/SingleImageUploader";

const patchCategories = [
  { label: "Jackets and vest", value: "jackets" },
  { label: "Caps & Headwear", value: "Caps & Headwear" },
  { label: "Bags & Backpacks", value: "Bags & Backpacks" },
  { label: "Uniforms & Workwear", value: "Uniforms & Workwear" },
  { label: "Sports Apparel", value: "Sports Apparel" },
  { label: "Outdoor & Utility Gear", value: "Outdoor & Utility Gear" },
];

const freeQuoteValidationSchema = Yup.object({
  patchCategory: Yup.string().required("Please select an application"),
  comments: Yup.string().trim().required("Comments are required"),
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  name: Yup.string().trim().required("Name is required"),
  phoneNumber: Yup.string().trim().required("Phone number is required"),
  budget: Yup.number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .min(0, "Budget must be zero or more")
    .required("Budget is required"),
});

export default function FreeQuotePage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 text-center sm:mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-red-600">
            Custom patches
          </p>
          <h1 className="text-3xl font-semibold text-zinc-950 sm:text-4xl">
            Get a free quote
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-zinc-600">
            Tell us what you have in mind and our team will help bring your
            patch to life.
          </p>
        </header>

        <Formik
          initialValues={{
            patchCategory: "",
            designImage: null,
            comments: "",
            email: "",
            name: "",
            phoneNumber: "",
            budget: "",
          }}
          validationSchema={freeQuoteValidationSchema}
          onSubmit={async (values, { resetForm }) => {
            const payload = new FormData();
            payload.append("name", values.name.trim());
            payload.append("email", values.email.trim());
            payload.append("phoneNumber", values.phoneNumber.trim());
            payload.append("comment", values.comments.trim());
            payload.append("budget", String(values.budget));
            payload.append("application", values.patchCategory);

            if (values.designImage instanceof File) {
              payload.append("image", values.designImage);
            }

            try {
              const token = localStorage.getItem("authToken");
              const response = await fetch(
                `${
                  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
                }/api/v1/free-quote`,
                {
                  method: "POST",
                  body: payload,
                  headers: token ? { Authorization: `Bearer ${token}` } : {},
                },
              );

              if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                throw new Error(
                  errorData?.message || `Request failed (${response.status})`,
                );
              }

              toast.success("Quote request submitted successfully");
              resetForm();
            } catch (error) {
              toast.error(
                error instanceof Error
                  ? error.message
                  : "Unable to submit quote request",
              );
            }
          }}
        >
          {(formik) => (
            <form
              onSubmit={formik.handleSubmit}
              className="space-y-7 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm sm:p-8"
            >
              <CustomDropDown
                label="What would you like to create?"
                options={patchCategories}
                placeholder="Select a patch type"
                name="patchCategory"
                value={formik.values.patchCategory}
                onChange={formik.handleChange}
                onBlur={() => formik.setFieldTouched("patchCategory", true)}
                error={
                  formik.touched.patchCategory && formik.errors.patchCategory
                }
                required
              />

              <SingleImageUploader
                label="Upload an inspiration or design image"
                value={formik.values.designImage}
                onChange={(image) => formik.setFieldValue("designImage", image)}
              />

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="comments"
                  className="text-sm font-medium text-zinc-700"
                >
                  Additional comments
                </label>
                <textarea
                  id="comments"
                  name="comments"
                  rows={4}
                  placeholder="Share any details, ideas, or special requests..."
                  value={formik.values.comments}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  required
                  className="w-full resize-y rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-50"
                />
                {formik.touched.comments && formik.errors.comments && (
                  <p className="text-sm text-red-600">
                    {formik.errors.comments}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <CustomInput
                  label="Name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.name && formik.errors.name}
                  required
                />
                <CustomInput
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && formik.errors.email}
                  required
                />
                <CustomInput
                  label="Phone number"
                  name="phoneNumber"
                  type="tel"
                  placeholder="Your phone number"
                  autoComplete="tel"
                  value={formik.values.phoneNumber}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.phoneNumber && formik.errors.phoneNumber
                  }
                  required
                />
                <CustomInput
                  label="Budget"
                  name="budget"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="Your estimated budget"
                  value={formik.values.budget}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.budget && formik.errors.budget}
                  required
                />
              </div>

              <div className="flex justify-end border-t border-zinc-100 pt-6">
                <CustomButton
                  type="submit"
                  loading={formik.isSubmitting}
                >
                  Submit request
                </CustomButton>
              </div>
            </form>
          )}
        </Formik>
      </div>
    </main>
  );
}
