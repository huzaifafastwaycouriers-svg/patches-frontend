"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { api } from "@/src/lib/api";

const statusOptions = ["pending", "in-review", "resolved"];

export default function ComplaintDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const complaintId = params?.id;

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const getComplaint = async () => {
    if (!complaintId) return;

    setLoading(true);

    try {
      const response = await api.get(
        `/api/v1/admin/order-issues/${complaintId}`,
      );
      const item = response?.data?.data ?? response?.data ?? response;
      setComplaint(item || null);
    } catch (error) {
      console.error("Error fetching complaint details:", error);
      toast.error("Failed to load complaint details");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (nextStatus) => {
    if (!complaintId || !nextStatus) return;

    setUpdatingStatus(true);

    try {
      const statusRoute = `/api/v1/admin/order-issues/${complaintId}/status`;
      const updateResponse = await api.patch(statusRoute, {
        status: nextStatus,
      });

      if (updateResponse?.statusCode === 404 || updateResponse?.error) {
        await api.patch(`/api/v1/admin/order-issues/${complaintId}`, {
          status: nextStatus,
        });
      }

      setComplaint((current) => ({ ...current, status: nextStatus }));
      toast.success(`Complaint marked as ${nextStatus}`);
    } catch (error) {
      console.error("Error updating complaint status:", error);
      toast.error(error?.message || "Failed to update complaint status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  useEffect(() => {
    getComplaint();
  }, [complaintId]);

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

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-40 animate-pulse rounded bg-gray-200" />
        <div className="h-64 animate-pulse rounded bg-gray-200" />
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <h1 className="text-2xl font-bold text-red-700">Complaint not found</h1>
        <button
          type="button"
          onClick={() => router.push("/dashboard/complaints")}
          className="mt-4 rounded bg-black px-4 py-2 text-sm font-medium text-white"
        >
          Back to complaints
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => router.push("/dashboard/complaints")}
            className="mb-3 text-sm font-medium text-gray-600 hover:text-black"
          >
            ← Back to complaints
          </button>
          <h1 className="text-4xl font-bold text-gray-900">
            Complaint Details
          </h1>
        </div>

        <span
          className={`inline-flex rounded-full border px-3 py-1.5 text-sm font-semibold capitalize ${getStatusClasses(complaint.status)}`}
        >
          {complaint.status || "pending"}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-gray-500">First Name</p>
              <p className="mt-1 text-lg text-gray-900">
                {complaint.firstName || "-"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Last Name</p>
              <p className="mt-1 text-lg text-gray-900">
                {complaint.lastName || "-"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Email</p>
              <p className="mt-1 text-lg text-gray-900">
                {complaint.email || "-"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Order ID</p>
              <p className="mt-1 text-lg text-gray-900">
                {complaint.orderId || "-"}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-medium text-gray-500">Subject</p>
            <p className="mt-1 text-lg text-gray-900">
              {complaint.subject || "-"}
            </p>
          </div>

          <div className="mt-6">
            <p className="text-sm font-medium text-gray-500">Problem</p>
            <p className="mt-2 whitespace-pre-line text-base leading-7 text-gray-700">
              {complaint.problem || "No problem details provided."}
            </p>
          </div>

          {Array.isArray(complaint.images) && complaint.images.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-500">
                Attached Images
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {complaint.images.map((image, index) => (
                  <img
                    key={index}
                    src={
                      typeof image === "string"
                        ? image
                        : URL.createObjectURL(image)
                    }
                    alt={`Complaint attachment ${index + 1}`}
                    className="h-28 w-full rounded-lg object-cover border border-gray-200"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">Update Status</h2>

          <div className="mt-5 space-y-3">
            {statusOptions.map((status) => {
              const isActive =
                (complaint.status || "pending").toLowerCase() === status;

              return (
                <button
                  key={status}
                  type="button"
                  disabled={updatingStatus || isActive}
                  onClick={() => updateStatus(status)}
                  className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? "border-black bg-black text-white"
                      : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                  } ${updatingStatus ? "cursor-not-allowed opacity-60" : ""}`}
                >
                  {status === "in-review"
                    ? "In Review"
                    : status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-lg bg-gray-50 p-4 text-sm text-gray-600">
            <p className="font-medium text-gray-800">Created</p>
            <p className="mt-1">
              {complaint.createdAt
                ? new Date(complaint.createdAt).toLocaleString()
                : "Not available"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
