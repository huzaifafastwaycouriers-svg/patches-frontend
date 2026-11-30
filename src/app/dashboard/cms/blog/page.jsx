"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { api } from "@/src/lib/api";
import CustomButton from "../../../../shared/components/CustomButton";
import CustomTable from "../../../../shared/components/CustomTable";
import { FaEye } from "react-icons/fa";

const columns = [
  {
    header: "Title",
    accessor: "title",
    width: 50,
  },

  {
    header: "Created Date",
    accessor: "createdAt",
    width: 50,
  },
];

export default function BlogPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const getBlogs = async () => {
    try {
      const response = await api.get("/api/v1/blogs");
      setBlogs(response.data?.data || []);
    } catch (error) {
      toast.error(error.message || "Unable to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBlogs();
  }, []);

  return (
    <main className="p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-800">Blogs</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Create and manage your published blog posts.
          </p>
        </div>

        <CustomButton
          onClick={() => router.push("/dashboard/cms/blog/new-blog")}
        >
          Add Blog
        </CustomButton>
      </div>

      {loading ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
          Loading blogs...
        </div>
      ) : (
        <CustomTable
          columns={columns}
          data={blogs}
          totalRecords={blogs.length}
          actions={(row) => {
            return (
              <div className="flex gap-2 justify-center items-center">
                <FaEye
                  className="cursor-pointer"
                  onClick={() => {
                    router.push(
                      `/dashboard/cms/blog/${row._id || row.id || row.slug}`,
                    );
                  }}
                />
                {/* <FaRegEdit
                                onClick={() => {
                                  setIndividualUser(row);
                                  setIsModalOpen(true);
                                }}
                              /> */}
                {/* <div
                                onClick={() => {
                                  setIsBlockedByAdmin(row?.isBlockedByAdmin);
                                  setSlug(row?.slug);
                                  setSureModalOpen(true);
                                }}
                              >
                                {row?.isBlockedByAdmin ? (
                                  <FaToggleOff
                                    color="red"
                                    size={22}
                                  />
                                ) : (
                                  <FaToggleOn
                                    color="green"
                                    size={22}
                                  />
                                )}
                              </div> */}
              </div>
            );
          }}
        />
      )}
    </main>
  );
}
