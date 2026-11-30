"use client";

import { useFormik } from "formik";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import * as Yup from "yup";

import { CustomInput } from "@/src/shared/components/CustomInput";
import SingleImageUploader from "@/src/shared/components/SingleImageUploader";
import { api } from "@/src/lib/api";

const validationSchema = Yup.object({
  title: Yup.string().trim().required("Title is required"),
  slug: Yup.string().trim().required("Slug is required"),
  description: Yup.string().trim().required("Description is required"),
});

export default function Page() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState({
    fetchingUtilities: true,
    fetchingPatchType: true,
  });
  const [backings, setBackings] = useState([]);
  const [coverages, setCoverages] = useState([]);
  const [borders, setBorders] = useState([]);

  const formik = useFormik({
    initialValues: {
      title: "",
      slug: "",
      description: "",
      coverImage: null,
      isActive: true,
      backings: [],
      coverages: [],
      borderTypes: [],
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const payload = new FormData();
        payload.append("title", values.title);
        payload.append("slug", values.slug);
        payload.append("description", values.description);
        payload.append("isActive", String(values.isActive));
        payload.append("backings", JSON.stringify(values.backings));
        payload.append("coverages", JSON.stringify(values.coverages));
        payload.append("borderTypes", JSON.stringify(values.borderTypes));

        if (values.coverImage instanceof File) {
          payload.append("coverImage", values.coverImage);
        } else if (typeof values.coverImage === "string") {
          payload.append("existingCoverImage", values.coverImage);
        }

        const token = localStorage.getItem("authToken");
        const response = await fetch(
          `${
            process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
          }/api/v1/admin/patch-types/${id}`,
          {
            method: "PUT",
            body: payload,
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          },
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => null);
          throw new Error(
            errorData?.message || `HTTP error! status: ${response.status}`,
          );
        }

        toast.success("Patch type updated successfully");
      } catch (error) {
        console.error("Error updating patch type:", error);
        toast.error(error.message || "Unable to update patch type");
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (!id) return;

    const getPatchTypeById = async () => {
      setLoading((current) => ({ ...current, fetchingPatchType: true }));

      try {
        const response = await api.get(`/api/v1/admin/patch-types/${id}`);
        const patchType = response?.data?.data || response?.data || null;

        if (!patchType) {
          toast.error("Patch type not found");
          return;
        }

        formik.setValues({
          title: patchType.title || "",
          slug: patchType.slug || "",
          description: patchType.description || "",
          coverImage: patchType.coverImage || null,
          isActive: Boolean(patchType.isActive),
          backings: Array.isArray(patchType.backings) ? patchType.backings : [],
          coverages: Array.isArray(patchType.coverages)
            ? patchType.coverages
            : [],
          borderTypes: Array.isArray(patchType.borderTypes)
            ? patchType.borderTypes
            : [],
        });
      } catch (error) {
        console.error("Error fetching patch type:", error);
        toast.error("Error fetching patch type");
      } finally {
        setLoading((current) => ({ ...current, fetchingPatchType: false }));
      }
    };

    getPatchTypeById();
  }, [id]);

  const getUtilities = async () => {
    setLoading((current) => ({ ...current, fetchingUtilities: true }));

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
      console.error("Error fetching utilities:", error);
      toast.error("Error fetching utilities");
    } finally {
      setLoading((current) => ({ ...current, fetchingUtilities: false }));
    }
  };

  useEffect(() => {
    getUtilities();
  }, []);

  const toggleSelection = (fieldName, slug) => {
    const currentValues = formik.values[fieldName] || [];
    const updatedValues = currentValues.includes(slug)
      ? currentValues.filter((value) => value !== slug)
      : [...currentValues, slug];

    formik.setFieldValue(fieldName, updatedValues);
  };

  const isLoading = loading.fetchingUtilities || loading.fetchingPatchType;

  const fieldError = (field) =>
    formik.touched[field] && formik.errors[field] ? formik.errors[field] : "";

  if (isLoading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center p-6">
        <p className="text-sm text-zinc-500">Loading patch type...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700"
      >
        Back
      </button>

      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900">
          Edit Patch Type
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          Update the patch type details.
        </p>
      </div>

      <form
        onSubmit={formik.handleSubmit}
        className="space-y-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
      >
        <CustomInput
          id="title"
          name="title"
          label="Title"
          placeholder="Enter patch type title"
          value={formik.values.title}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={fieldError("title")}
          required
        />

        <CustomInput
          id="slug"
          name="slug"
          label="Slug"
          placeholder="Enter patch type slug"
          value={formik.values.slug}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={fieldError("slug")}
          required
        />

        <CustomInput
          id="description"
          name="description"
          label="Description"
          placeholder="Enter patch type description"
          value={formik.values.description}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={fieldError("description")}
          required
        />

        <SingleImageUploader
          label="Cover Image"
          value={formik.values.coverImage}
          onChange={(file) => formik.setFieldValue("coverImage", file)}
        />

        <label className="flex items-center gap-3 text-sm font-medium text-zinc-700">
          <input
            type="checkbox"
            name="isActive"
            checked={formik.values.isActive}
            onChange={formik.handleChange}
            className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
          />
          Active
        </label>

        <section className="space-y-4 border-t border-zinc-200 pt-6">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">
              Patch Options
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Select matching backings, coverages, and border types.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              { title: "Backings", field: "backings", items: backings },
              { title: "Coverages", field: "coverages", items: coverages },
              { title: "Border Types", field: "borderTypes", items: borders },
            ].map(({ title, field, items }) => (
              <div
                key={field}
                className="rounded-lg border border-zinc-200 p-4"
              >
                <h3 className="mb-3 text-sm font-semibold text-zinc-800">
                  {title}
                </h3>
                {loading.fetchingUtilities ? (
                  <p className="text-sm text-zinc-500">Loading...</p>
                ) : items.length > 0 ? (
                  <div className="space-y-2">
                    {items.map((item) => (
                      <label
                        key={item.slug}
                        className="flex cursor-pointer items-center gap-2 text-sm text-zinc-700"
                      >
                        <input
                          type="checkbox"
                          checked={formik.values[field].includes(item.slug)}
                          onChange={() => toggleSelection(field, item.slug)}
                          className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>{item.title}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500">
                    No {title.toLowerCase()} available.
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {formik.isSubmitting ? "Saving..." : "Save Patch Type"}
        </button>
      </form>
    </main>
  );
}
