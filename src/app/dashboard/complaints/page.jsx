"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaEye } from "react-icons/fa";

import { api } from "@/src/lib/api";
import CustomTable from "@/src/shared/components/CustomTable";
import TableSkeleton from "@/src/shared/components/TableSkeleton";

const pageLimit = 10;

const normalizeComplaints = (response) => {
  const payload = response?.data?.data ?? response?.data ?? response;
  const items = Array.isArray(payload) ? payload : payload ? [payload] : [];

  return items.map((item) => ({
    ...item,
    status: item?.status || "pending",
  }));
};

export default function ComplaintsPage() {
  const router = useRouter();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  const getComplaints = async () => {
    setLoading(true);

    try {
      const response = await api.get("/api/v1/admin/order-issues");
      const records = normalizeComplaints(response);

      setComplaints(records);
      setTotalRecords(
        response?.totalRecords || response?.total || records.length,
      );
    } catch (error) {
      console.error("Error fetching complaints:", error);
      toast.error("Failed to fetch complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getComplaints();
  }, []);

  const getStatusClasses = (status) => {
    switch ((status || "pending").toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "in-review":
      case "in_review":
      case "in review":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "resolved":
        return "bg-green-100 text-green-800 border-green-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const columns = [
    { header: "First Name", accessor: "firstName", width: 20 },
    { header: "Email", accessor: "email", width: 30 },
    { header: "Subject", accessor: "subject", width: 30 },
    {
      header: "Status",
      accessor: "status",
      width: 15,
      render: (status) => (
        <span
          className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${getStatusClasses(status)}`}
        >
          {status || "pending"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Complaints</h1>
          <p className="mt-1 text-sm text-gray-500">
            Customer order issues and problem reports
          </p>
        </div>
      </div>

      {loading ? (
        <TableSkeleton
          rows={pageLimit}
          columns={columns.length + 1}
        />
      ) : (
        <CustomTable
          columns={columns}
          data={complaints}
          itemsPerPage={pageLimit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalRecords={totalRecords}
          actions={(row) => (
            <div className="flex items-center justify-center">
              <button
                type="button"
                aria-label="View complaint"
                title="View"
                onClick={() => router.push(`/dashboard/complaints/${row?._id}`)}
                className="text-lg text-gray-700 transition-colors hover:text-black"
              >
                <FaEye />
              </button>
            </div>
          )}
        />
      )}
    </div>
  );
}
