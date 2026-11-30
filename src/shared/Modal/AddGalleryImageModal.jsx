"use client";

import { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { X } from "lucide-react";
import { CustomInput } from "../components/CustomInput";
import { CustomDropDown } from "../components/CustomDropDown";
import SingleImageUploader from "../components/SingleImageUploader";

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must be less than 100 characters")
    .required("Title is required"),
  shortDescription: Yup.string()
    .trim()
    .max(300, "Short description must be less than 300 characters")
    .required("Short description is required"),
  patchTypeSlug: Yup.string().required("Patch type is required"),
});

export default function AddGalleryImageModal({
  onClose,
  onSubmit,
  gallery,
  patchTypes = [],
}) {
  const isEditing = Boolean(gallery);
  const formik = useFormik({
    initialValues: {
      title: gallery?.title || "",
      shortDescription: gallery?.shortDescription || "",
      patchTypeSlug: gallery?.patch_type.slug || "",
      image: gallery?.image || null,
    },
    validationSchema,
    validateOnMount: true,
    enableReinitialize: true,
    onSubmit,
  });

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const fieldError = (field) =>
    formik.touched[field] && formik.errors[field] ? formik.errors[field] : "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-image-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-950 px-6 py-4">
          <h2
            id="gallery-image-title"
            className="text-lg font-semibold text-white"
          >
            {isEditing ? "Edit gallery image" : "Add gallery image"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-zinc-300 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={formik.handleSubmit}
          className="space-y-5 p-6"
        >
          <CustomInput
            label="Title"
            name="title"
            placeholder="Enter image title"
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={fieldError("title")}
            required
          />

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="shortDescription"
              className="text-sm font-medium text-zinc-700"
            >
              Short description <span className="ml-1 text-red-500">*</span>
            </label>
            <textarea
              id="shortDescription"
              name="shortDescription"
              rows={3}
              placeholder="Add a short description"
              value={formik.values.shortDescription}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full resize-none rounded-lg border px-4 py-2 text-base text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:ring-4 ${
                fieldError("shortDescription")
                  ? "border-red-400 focus:border-red-500 focus:ring-red-50"
                  : "border-zinc-300 focus:border-blue-500 focus:ring-blue-50"
              }`}
            />
            {fieldError("shortDescription") && (
              <p className="text-xs text-red-500">
                {fieldError("shortDescription")}
              </p>
            )}
          </div>

          <CustomDropDown
            label="Patch type"
            name="patchTypeSlug"
            options={patchTypes}
            value={formik.values.patchTypeSlug}
            onChange={(event) => {
              formik.setFieldValue("patchTypeSlug", event.target.value);
              formik.setFieldTouched("patchTypeSlug", true);
            }}
            error={fieldError("patchTypeSlug")}
            required
          />

          <div>
            <SingleImageUploader
              label="Image"
              value={formik.values.image}
              onChange={(image) => formik.setFieldValue("image", image)}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-zinc-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formik.isValid || formik.isSubmitting}
              className="rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isEditing ? "Save changes" : "Add image"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
