"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FaEye } from "react-icons/fa";
import toast from "react-hot-toast";

import { api } from "@/src/lib/api";
import CustomTable from "@/src/shared/components/CustomTable";
import TableSkeleton from "@/src/shared/components/TableSkeleton";

export default function Page() {
  const router = useRouter();
  const pathname = usePathname();
  const [patchTypes, setPatchTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPatchTypes = async () => {
    setLoading(true);

    try {
      const response = await api.get("/api/v1/patch-types");
      const data = response?.data?.data || response?.data || [];
      setPatchTypes(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching patch types:", error);
      toast.error("Error fetching patch types");
      setPatchTypes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPatchTypes();
  }, []);

  const columns = [
    { header: "Title", accessor: "title", width: 30 },
    { header: "Slug", accessor: "slug", width: 20 },
    {
      header: "Description",
      accessor: "description",
      width: 35,
      render: (value) => value || "—",
    },
    {
      header: "Status",
      accessor: "isActive",
      width: 15,
      render: (value) => (value ? "Active" : "Inactive"),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Patch Types</h1>
          <p className="text-sm text-zinc-500">Manage all patch types</p>
        </div>
      </div>

      {loading ? (
        <TableSkeleton
          rows={10}
          columns={columns.length}
        />
      ) : (
        <CustomTable
          columns={columns}
          data={patchTypes}
          actions={(row) => (
            <div className="flex items-center justify-center">
              <FaEye
                className="cursor-pointer text-lg text-gray-700 transition hover:text-black"
                onClick={() => router.push(`${pathname}/${row?._id}`)}
              />
            </div>
          )}
        />
      )}
    </div>
  );
}
