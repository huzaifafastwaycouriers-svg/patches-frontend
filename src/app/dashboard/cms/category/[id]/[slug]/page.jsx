"use client";

import { useFormik } from "formik";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import * as Yup from "yup";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { CustomInput } from "../../../../../../shared/components/CustomInput";
import ImageUploader from "../../../../../../shared/components/ImageUploader";
import SingleImageUploader from "../../../../../../shared/components/SingleImageUploader";
import { api } from "@/src/lib/api";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
});

import "react-quill-new/dist/quill.snow.css";
const validationSchema = Yup.object({
  title: Yup.string().trim().required("Title is required"),

  description: Yup.string().trim().required("Description is required"),

  productDetail: Yup.string().test(
    "has-content",
    "Product detail is required",
    (value) => Boolean(value?.replace(/<(.|\n)*?>/g, "").trim()),
  ),

  faqs: Yup.array()
    .of(
      Yup.object({
        q: Yup.string().trim().required("Question is required"),
        a: Yup.string().test("has-content", "Answer is required", (value) =>
          Boolean(value?.replace(/<(.|\n)*?>/g, "").trim()),
        ),
      }),
    )
    .min(1, "Add at least one FAQ"),

  categoryId: Yup.string().required("Category is required"),

  coverImage: Yup.mixed().required("Cover image is required"),

  images: Yup.array().min(1, "Add at least one product image"),
});

export default function CategoryProductPage() {
  const { slug: subcatid, id: categoryId } = useParams();

  const getSubCategoriesById = async () => {
    setLoading((prev) => ({ ...prev, fetchingSubcategory: true }));

    try {
      const response = await api.get(`/api/v1/admin/subcategory/${subcatid}`);
      const subcategory = response.data;

      if (!subcategory) return;

      formik.setValues((currentValues) => ({
        ...currentValues,
        title: subcategory.title || "",
        description: subcategory.description || "",
        productDetail: subcategory.productDetail || "",
        faqs:
          Array.isArray(subcategory.faqs) && subcategory.faqs.length > 0
            ? subcategory.faqs.map(({ q, a }) => ({ q: q || "", a: a || "" }))
            : [{ q: "", a: "" }],
        categoryId: subcategory.parentCategory || categoryId || "",
        coverImage: subcategory.coverImage || null,
        images: Array.isArray(subcategory.images) ? subcategory.images : [],
        backings: Array.isArray(subcategory.backings)
          ? subcategory.backings
          : [],
        coverages: Array.isArray(subcategory.coverages)
          ? subcategory.coverages
          : [],
        borderTypes: Array.isArray(subcategory.borderTypes)
          ? subcategory.borderTypes
          : [],
      }));
    } catch (error) {
      toast.error("Error fetching users:", error);
    } finally {
      setLoading((prev) => ({ ...prev, fetchingSubcategory: false }));
    }
  };
  const [loading, setLoading] = useState({
    fetchingUtilities: false,
    fetchingSubcategory: false,
  });
  const [backings, setBackings] = useState([]);
  const [coverages, setCoverages] = useState([]);
  const [borders, setBorders] = useState([]);

  const formik = useFormik({
    enableReinitialize: true,

    initialValues: {
      title: "",
      description: "",
      productDetail: "",
      faqs: [{ q: "", a: "" }],

      categoryId: categoryId || "",
      coverImage: null,
      images: [],
      backings: [],
      coverages: [],
      borderTypes: [],
    },

    validationSchema,

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      const payload = new FormData();

      payload.append("title", values.title);
      payload.append("description", values.description);
      payload.append("productDetail", values.productDetail);
      payload.append("faqs", JSON.stringify(values.faqs));
      payload.append("backings", JSON.stringify(values.backings));
      payload.append("coverages", JSON.stringify(values.coverages));
      payload.append("borderTypes", JSON.stringify(values.borderTypes));

      // 1. Cover Image Handle Karein
      if (values.coverImage) {
        if (values.coverImage instanceof File) {
          // Sirf tab binary bhejein jab nayi file select hui ho
          payload.append("coverImage", values.coverImage);
        } else {
          // Agar pehle se string URL hai to alag field mein bhej sakte hain (optional)
          payload.append("existingCoverImage", values.coverImage);
        }
      }

      // 2. Images Array ko Split Karein
      const existingImages = [];

      (values.images || []).forEach((image) => {
        if (image instanceof File) {
          // Nayi select ki hui binary file -> backend req.files.images mein jayegi
          payload.append("images", image);
        } else if (typeof image === "string") {
          // Purana Cloudinary link -> array mein collect karein
          existingImages.push(image);
        }
      });

      // Purane URLs ko JSON string bana kar append karein
      payload.append("existingImages", JSON.stringify(existingImages));

      try {
        const token = localStorage.getItem("authToken");

        const response = await fetch(
          `${
            process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
          }/api/v1/admin/subcategories/${subcatid}`,
          {
            method: "PUT",
            body: payload,
            headers: {
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          },
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);
          throw new Error(
            errorData?.message || `HTTP error! status: ${response.status}`,
          );
        }

        toast.success("SubCategory updated successfully");
        getSubCategoriesById(); // Refresh the subcategory data after successful update
      } catch (error) {
        console.error("Error updating subcategory:", error);
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to update subcategory",
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  const fieldError = (field) => {
    return formik.touched[field] && formik.errors[field]
      ? formik.errors[field]
      : "";
  };

  const faqError = (index, field) => {
    const error = formik.errors.faqs?.[index]?.[field];
    const touched = formik.touched.faqs?.[index]?.[field];

    return touched && error ? error : "";
  };

  const addFaq = () => {
    formik.setFieldValue("faqs", [...formik.values.faqs, { q: "", a: "" }]);
  };

  const removeFaq = (index) => {
    if (formik.values.faqs.length === 1) return;

    formik.setFieldValue(
      "faqs",
      formik.values.faqs.filter((_, faqIndex) => faqIndex !== index),
    );
  };

  const toggleSelection = (fieldName, slug) => {
    const currentValue = formik.values[fieldName] || [];
    const updatedValue = currentValue.includes(slug)
      ? currentValue.filter((selectedSlug) => selectedSlug !== slug)
      : [...currentValue, slug];

    formik.setFieldValue(fieldName, updatedValue);
  };

  const getUtilities = async () => {
    setLoading((prev) => ({ ...prev, fetchingUtilities: true }));

    try {
      const [backingsRes, coveragesRes, bordersRes] = await Promise.all([
        api.get("/api/v1/admin/backings"),
        api.get("/api/v1/admin/coverages"),
        api.get("/api/v1/admin/borders"),
      ]);

      setBackings(backingsRes.data?.data || []);
      setCoverages(coveragesRes.data?.data || []);
      setBorders(bordersRes.data?.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Error fetching utilities");
    } finally {
      setLoading((prev) => ({ ...prev, fetchingUtilities: false }));
    }
  };

  useEffect(() => {
    getUtilities();
    getSubCategoriesById();
  }, []);

  console.log("productDetail:", formik.values.productDetail);

  if (loading.fetchingSubcategory) {
    return (
      <main className="flex min-h-100 items-center justify-center p-6">
        <p className="text-sm text-zinc-500">Loading product...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900">Add Product</h1>

        <p className="mt-1 text-sm text-zinc-500">
          Add a product to this category.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={formik.handleSubmit}
        className="space-y-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
      >
        {/* Category ID */}
        <CustomInput
          id="categoryId"
          name="categoryId"
          label="Category ID"
          value={formik.values.categoryId}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={fieldError("categoryId")}
          readOnly
          required
        />

        {/* Title */}
        <CustomInput
          id="title"
          name="title"
          label="Title"
          placeholder="Enter product title"
          value={formik.values.title}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={fieldError("title")}
          required
        />

        {/* Description */}
        <div>
          <CustomInput
            id="description"
            name="description"
            label="Description"
            placeholder="Enter product description"
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={fieldError("description")}
            required
          />
        </div>

        {/* Product Detail */}
        <div>
          <label
            htmlFor="productDetail"
            className="mb-2 block text-sm font-medium text-zinc-700"
          >
            Product Detail <span className="ml-1 text-red-500">*</span>
          </label>

          <ReactQuill
            theme="snow"
            value={formik.values.productDetail}
            onChange={(value) => formik.setFieldValue("productDetail", value)}
            onBlur={() => formik.setFieldTouched("productDetail", true)}
            placeholder="Enter detailed product information"
          />

          {fieldError("productDetail") && (
            <p className="mt-1 text-xs text-red-500">
              {fieldError("productDetail")}
            </p>
          )}
        </div>

        {/* FAQs */}
        <section className="space-y-4 border-t border-zinc-200 pt-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900">FAQs</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Add common questions and detailed answers for this product.
              </p>
            </div>

            <button
              type="button"
              onClick={addFaq}
              className="shrink-0 rounded-lg border border-blue-600 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
            >
              Add FAQ
            </button>
          </div>

          {formik.values.faqs.map((faq, index) => (
            <div
              key={index}
              className="space-y-4 rounded-lg border border-zinc-200 p-4"
            >
              <CustomInput
                id={`faq-question-${index}`}
                name={`faqs[${index}].q`}
                label={`Question ${index + 1}`}
                placeholder="Enter a frequently asked question"
                value={faq.q}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={faqError(index, "q")}
                required
              />

              <div>
                <label
                  htmlFor={`faq-answer-${index}`}
                  className="mb-2 block text-sm font-medium text-zinc-700"
                >
                  Answer <span className="ml-1 text-red-500">*</span>
                </label>

                <ReactQuill
                  id={`faq-answer-${index}`}
                  theme="snow"
                  value={faq.a}
                  onChange={(value) =>
                    formik.setFieldValue(`faqs[${index}].a`, value)
                  }
                  onBlur={() =>
                    formik.setFieldTouched(`faqs[${index}].a`, true)
                  }
                  placeholder="Enter the answer"
                />

                {faqError(index, "a") && (
                  <p className="mt-1 text-xs text-red-500">
                    {faqError(index, "a")}
                  </p>
                )}
              </div>

              {formik.values.faqs.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeFaq(index)}
                  className="text-sm font-medium text-red-600 hover:text-red-700"
                >
                  Remove FAQ
                </button>
              )}
            </div>
          ))}
        </section>

        <section className="space-y-4 border-t border-zinc-200 pt-6">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">
              Product Options
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Select matching backings, coverages, and border types.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 p-4">
              <h3 className="mb-3 text-sm font-semibold text-zinc-800">
                Backings
              </h3>

              {loading.fetchingUtilities ? (
                <p className="text-sm text-zinc-500">Loading...</p>
              ) : backings.length > 0 ? (
                <div className="space-y-2">
                  {backings.map((item) => (
                    <label
                      key={item.slug}
                      className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700"
                    >
                      <input
                        type="checkbox"
                        checked={formik.values.backings.includes(item.slug)}
                        onChange={() => toggleSelection("backings", item.slug)}
                        className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>{item.title}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">No backings available.</p>
              )}
            </div>

            <div className="rounded-lg border border-zinc-200 p-4">
              <h3 className="mb-3 text-sm font-semibold text-zinc-800">
                Coverages
              </h3>

              {loading.fetchingUtilities ? (
                <p className="text-sm text-zinc-500">Loading...</p>
              ) : coverages.length > 0 ? (
                <div className="space-y-2">
                  {coverages.map((item) => (
                    <label
                      key={item.slug}
                      className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700"
                    >
                      <input
                        type="checkbox"
                        checked={formik.values.coverages.includes(item.slug)}
                        onChange={() => toggleSelection("coverages", item.slug)}
                        className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>{item.title}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">No coverages available.</p>
              )}
            </div>

            <div className="rounded-lg border border-zinc-200 p-4">
              <h3 className="mb-3 text-sm font-semibold text-zinc-800">
                Border Types
              </h3>

              {loading.fetchingUtilities ? (
                <p className="text-sm text-zinc-500">Loading...</p>
              ) : borders.length > 0 ? (
                <div className="space-y-2">
                  {borders.map((item) => (
                    <label
                      key={item.slug}
                      className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700"
                    >
                      <input
                        type="checkbox"
                        checked={formik.values.borderTypes.includes(item.slug)}
                        onChange={() =>
                          toggleSelection("borderTypes", item.slug)
                        }
                        className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>{item.title}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  No border types available.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Cover Image */}
        <div>
          <SingleImageUploader
            label="Cover Image"
            value={formik.values.coverImage}
            onChange={(file) => formik.setFieldValue("coverImage", file)}
          />

          {fieldError("coverImage") && (
            <p className="mt-1 text-xs text-red-500">
              {fieldError("coverImage")}
            </p>
          )}
        </div>

        {/* Product Images */}
        <div>
          <label className="mb-3 block text-sm font-medium text-zinc-700">
            Product Images
          </label>

          <ImageUploader
            multiple
            initialImages={formik.values.images}
            onChange={(files) => formik.setFieldValue("images", files)}
          />

          {fieldError("images") && (
            <p className="mt-1 text-xs text-red-500">{fieldError("images")}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {formik.isSubmitting ? "Saving..." : "Save Product"}
        </button>
      </form>
    </main>
  );
}
