"use client";

import { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import toast from "react-hot-toast";
import { api } from "@/src/lib/api";
import CustomTable from "../../../../shared/components/CustomTable";
import TableSkeleton from "../../../../shared/components/TableSkeleton";
import ShowConSub from "../../../../shared/Modal/ShowConSub";

const pageLimit = 10;

const normalizeSubmissions = (payload) => {
  const data = payload?.data?.data ?? payload;
  const submissions = Array.isArray(data) ? data : data ? [data] : [];

  return submissions.map((submission) => ({
    ...submission,
    status: submission.status === "contacted" ? "contacted" : "cancelled",
  }));
};

export default function ContactSubmissionsPage() {
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const getSubmissions = async () => {
    setLoading(true);
    try {
      const response = await api.get("/api/v1/admin/contact-us");
      const records = normalizeSubmissions(response);
      setSubmissions(records);
      setTotalRecords(
        response?.totalRecords || response?.total || records.length,
      );
    } catch (error) {
      toast.error("Failed to fetch contact submissions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSubmissions();
  }, []);

  const updateStatus = async (status) => {
    if (!selectedSubmission) return;

    const contactId = selectedSubmission._id;

    if (!contactId) {
      toast.error("Contact ID is missing");
      return;
    }

    setUpdatingStatus(true);
    try {
      await api.patch(`/api/v1/admin/contact-us/${contactId}/status`, {
        status,
      });

      setSubmissions((currentSubmissions) =>
        currentSubmissions.map((submission) =>
          submission === selectedSubmission
            ? { ...submission, status }
            : submission,
        ),
      );
      toast.success(`Contact marked as ${status}`);
      setSelectedSubmission(null);
    } catch (error) {
      toast.error(error?.message || "Failed to update contact status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const columns = [
    {
      header: "Name",
      accessor: "firstName",
      width: 35,
    },
    { header: "Email", accessor: "email", width: 35 },
    {
      header: "Status",
      accessor: "status",
      width: 30,
      render: (status) => (
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
            status === "contacted"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {status}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-gray-900">Contact Submissions</h1>

      {loading ? (
        <TableSkeleton
          rows={pageLimit}
          columns={columns.length + 1}
        />
      ) : (
        <CustomTable
          columns={columns}
          data={submissions}
          itemsPerPage={pageLimit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalRecords={totalRecords}
          actions={(row) => (
            <div className="flex items-center justify-center">
              <button
                type="button"
                aria-label="View contact submission"
                title="View"
                onClick={() => setSelectedSubmission(row)}
                className="text-lg text-gray-700 transition-colors hover:text-black"
              >
                <FaEye />
              </button>
            </div>
          )}
        />
      )}

      {selectedSubmission && (
        <ShowConSub
          data={selectedSubmission}
          onClose={() => setSelectedSubmission(null)}
          onStatusChange={updateStatus}
          loading={updatingStatus}
        />
      )}
    </div>
  );
}
