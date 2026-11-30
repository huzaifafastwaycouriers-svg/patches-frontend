"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { api } from "../../../lib/api";

function getBlogs(response) {
  const payload = response?.data;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.blogs)) return payload.blogs;
  return [];
}

function getImageUrl(image) {
  if (typeof image === "string") return image;
  return image?.url || image?.secure_url || "";
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const response = await api.get("/api/v1/blogs");
        setBlogs(getBlogs(response));
      } catch (error) {
        toast.error(error.message || "Unable to load blogs");
      } finally {
        setLoading(false);
      }
    };

    loadBlogs();
  }, []);

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-12 lg:px-6 lg:py-20">
      <header className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
          From the studio
        </p>
        <h1 className="text-4xl font-bold text-zinc-900 md:text-5xl">Blogs</h1>
        <p className="mt-4 text-base leading-7 text-zinc-600">
          Ideas, guidance, and inspiration for making your next patch stand out.
        </p>
      </header>

      {loading ? (
        <p className="text-sm text-zinc-500">Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <p className="rounded-xl border border-zinc-200 p-8 text-center text-zinc-500">
          No blogs are available yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => {
            const blogId = blog._id;
            const imageUrl = getImageUrl(blog.image || blog.coverImage);

            return (
              <Link
                key={blog._id}
                href={`/blogs/${blogId}`}
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={blog.title || "Blog image"}
                    className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-56 items-center justify-center bg-emerald-50 text-sm text-emerald-700">
                    go custom Patches
                  </div>
                )}
                <div className="p-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    Patch journal
                  </p>
                  <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-emerald-700">
                    {blog.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-600">
                    {blog.description}
                  </p>
                  <span className="mt-5 inline-block text-sm font-semibold text-zinc-900">
                    Read article →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}
