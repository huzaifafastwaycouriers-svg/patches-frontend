"use client";

import React, { useEffect, useState } from "react";
import { api } from "@/src/lib/api";
import toast from "react-hot-toast";
import CategoryItemCard from "../../../../shared/components/CategoryItemCard";
import AreYouSureModal from "../../../../shared/Modal/AreYouSureModal";

export default function Page() {
  const [loading, setLoading] = useState({
    fetching: false,
    formSubmit: false,
    deleteCoverage: false,
  });

  const [coverages, setCoverages] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [coverageToDelete, setCoverageToDelete] = useState(null);

  const getCoverageItems = async () => {
    try {
      const response = await api.get("/api/v1/admin/coverages");
      setCoverages(response.data?.data || []);
    } catch (error) {
      console.error("Error fetching coverages:", error);
    }

    setLoading((prev) => ({ ...prev, fetching: false }));
  };

  useEffect(() => {
    getCoverageItems();
  }, []);

  const handleCreateCoverage = async (newCoverage) => {
    setLoading((prev) => ({ ...prev, formSubmit: true }));

    if (!newCoverage.title || !newCoverage.price || !newCoverage.image) {
      toast.error("Please fill in all required fields.");
      setLoading((prev) => ({ ...prev, formSubmit: false }));
      return;
    }

    const formDataPayload = new FormData();
    formDataPayload.append("title", newCoverage.title);
    formDataPayload.append("price", newCoverage.price);
    formDataPayload.append("image", newCoverage.image);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/api/v1/admin/coverages`,
        {
          method: "POST",
          body: formDataPayload,
          headers: {
            ...(typeof window !== "undefined" &&
            localStorage.getItem("authToken")
              ? {
                  Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                }
              : {}),
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      getCoverageItems();
    } catch (error) {
      toast.error("Error creating coverage");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, formSubmit: false }));
    }

    setShowCreateForm(false);
  };

  const handleUpdateCoverage = async (updatedCoverage) => {
    if (
      !updatedCoverage.title ||
      !updatedCoverage.price ||
      !updatedCoverage.image
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const formDataPayload = new FormData();
    formDataPayload.append("title", updatedCoverage.title);
    formDataPayload.append("price", updatedCoverage.price);
    formDataPayload.append("image", updatedCoverage.image);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/api/v1/admin/coverages/${updatedCoverage.slug}`,
        {
          method: "PUT",
          body: formDataPayload,
          headers: {
            ...(typeof window !== "undefined" &&
            localStorage.getItem("authToken")
              ? {
                  Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                }
              : {}),
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      getCoverageItems();
    } catch (error) {
      toast.error("Error updating coverage");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, formSubmit: false }));
    }

    setShowCreateForm(false);
  };

  const handleActiveChange = async (slug, isActive) => {
    try {
      const response = await api.patch(
        `/api/v1/admin/coverages/active-deactive/${slug}`,
        {
          isActive,
        },
      );

      if (response.data) {
        toast.success(
          `Coverage ${isActive ? "activated" : "deactivated"} successfully!`,
        );
        getCoverageItems();
      }
    } catch (error) {
      toast.error("Error updating coverage status");
      console.error(error);
    }
  };

  const openDeleteModal = (slug) => {
    setCoverageToDelete(slug);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setCoverageToDelete(null);
  };

  const handleDeleteCoverage = async (slug) => {
    if (!slug) return;

    setLoading((prev) => ({ ...prev, deleteCoverage: true }));

    try {
      const response = await api.delete(`/api/v1/admin/coverages/${slug}`);

      if (response.data) {
        toast.success("Coverage deleted successfully!");
        getCoverageItems();
      }
    } catch (error) {
      toast.error("Error deleting coverage");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, deleteCoverage: false }));
      closeDeleteModal();
    }
  };

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Coverages</h2>
          <p className="text-sm text-zinc-500">Manage your coverages here</p>
        </div>

        <button
          onClick={() => setShowCreateForm(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Add Coverage
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-4">
          <CategoryItemCard
            mode="create"
            onSave={handleCreateCoverage}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      {coverages?.map((coverage) => (
        <div
          key={coverage.slug}
          className="mb-4"
        >
          <CategoryItemCard
            slug={coverage.slug}
            title={coverage.title}
            price={coverage.price}
            image={coverage.image}
            isActive={coverage.isActive}
            onSave={handleUpdateCoverage}
            onActiveChange={(isActive) =>
              handleActiveChange(coverage.slug, isActive)
            }
            onDelete={() => openDeleteModal(coverage.slug)}
          />
        </div>
      ))}

      {showDeleteModal && (
        <AreYouSureModal
          onClose={closeDeleteModal}
          onConfirm={() => handleDeleteCoverage(coverageToDelete)}
          loading={loading.deleteCoverage}
          message="Are you sure you want to delete this coverage? This action cannot be undone."
        />
      )}
    </div>
  );
}
