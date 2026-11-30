"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import parse from "html-react-parser";
import toast from "react-hot-toast";

import { api } from "../../../../lib/api";

function getBlog(response) {
  const payload = response?.data;
  return payload?.data || payload?.blog || payload;
}

function getImageUrl(image) {
  if (typeof image === "string") return image;
  return image?.url || image?.secure_url || "";
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const loadBlog = async () => {
      try {
        const response = await api.get(`/api/v1/blogs/${slug}`);
        setBlog(getBlog(response));
      } catch (error) {
        toast.error(error.message || "Unable to load blog");
      } finally {
        setLoading(false);
      }
    };

    loadBlog();
  }, [slug]);

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-zinc-500">
        Loading article...
      </main>
    );
  }

  if (!blog) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-zinc-900">Blog not found</h1>
        <Link
          href="/blogs"
          className="mt-4 inline-block text-emerald-600 hover:underline"
        >
          Back to blogs
        </Link>
      </main>
    );
  }

  const imageUrl = getImageUrl(blog.image || blog.coverImage);
  const content = blog.content || blog.body || "";

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 lg:py-20">
      <Link
        href="/blogs"
        className="text-sm font-semibold text-emerald-600 hover:underline"
      >
        ← Back to blogs
      </Link>
      <article className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
          Patch journal
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-zinc-900 md:text-5xl">
          {blog.title}
        </h1>
        {blog.description && (
          <p className="mt-5 text-lg leading-8 text-zinc-600">
            {blog.description}
          </p>
        )}
        {imageUrl && (
          <img
            src={imageUrl}
            alt={blog.title || "Blog image"}
            className="mt-10 max-h-[520px] w-full rounded-2xl object-cover"
          />
        )}
        <div className="prose prose-zinc mt-10 max-w-none leading-8">
          {parse(content)}
        </div>
      </article>
    </main>
  );
}
