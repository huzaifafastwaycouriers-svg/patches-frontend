"use client";

import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { api } from "@/src/lib/api";
import CustomButton from "../../../../../shared/components/CustomButton";
import { CustomInput } from "../../../../../shared/components/CustomInput";
import SingleImageUploader from "../../../../../shared/components/SingleImageUploader";

import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

function getBlog(response) {
  const payload = response?.data;
  return payload?.data || payload?.blog || payload;
}

export default function EditBlogPage() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: "",
    description: "",
    content: "",
    image: null,
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;

    const loadBlog = async () => {
      try {
        const response = await api.get(`/api/v1/blogs/${id}`);
        const blog = getBlog(response);

        if (!blog) throw new Error("Blog not found");

        setForm({
          title: blog.title || "",
          description: blog.description || "",
          content: blog.content || blog.body || "",
          image: blog.image || blog.coverImage || null,
        });
      } catch (error) {
        toast.error(error.message || "Unable to load blog");
      } finally {
        setLoading(false);
      }
    };

    loadBlog();
  }, [id]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const hasContent = form.content.replace(/<(.|\n)*?>/g, "").trim();
    if (!form.title.trim() || !form.description.trim() || !hasContent) {
      toast.error("Please complete all blog fields.");
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("description", form.description.trim());
    formData.append("content", form.content);
    if (form.image instanceof File) formData.append("image", form.image);

    setSubmitting(true);
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `${
          process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
        }/api/v1/admin/blogs/${id}`,
        {
          method: "PUT",
          body: formData,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        },
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `HTTP error! status: ${response.status}`,
        );
      }

      toast.success("Blog updated successfully");
      router.push("/dashboard/cms/blog");
    } catch (error) {
      toast.error(error.message || "Unable to update blog");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <main className="p-6 text-sm text-zinc-500">Loading blog...</main>;
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-8">
        <button
          type="button"
          onClick={() => router.push("/dashboard/cms/blog")}
          className="mb-4 text-sm font-medium text-zinc-500 hover:text-zinc-900"
        >
          Back to blogs
        </button>
        <h1 className="text-3xl font-bold text-zinc-900">Edit Blog</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
      >
        <CustomInput
          id="title"
          name="title"
          label="Title"
          value={form.title}
          onChange={updateField}
          required
        />

        <CustomInput
          id="description"
          name="description"
          label="Description"
          value={form.description}
          onChange={updateField}
          required
        />

        <SingleImageUploader
          label="Blog image"
          value={form.image}
          onChange={(image) => setForm((current) => ({ ...current, image }))}
        />

        <div>
          <label
            htmlFor="content"
            className="mb-2 block text-sm font-medium text-zinc-700"
          >
            Content <span className="ml-1 text-red-500">*</span>
          </label>
          <ReactQuill
            id="content"
            theme="snow"
            value={form.content}
            onChange={(content) =>
              setForm((current) => ({ ...current, content }))
            }
            placeholder="Write your blog content"
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-zinc-200 pt-6">
          <CustomButton
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard/cms/blog")}
          >
            Cancel
          </CustomButton>
          <CustomButton
            type="submit"
            loading={submitting}
          >
            Save Changes
          </CustomButton>
        </div>
      </form>
    </main>
  );
}
