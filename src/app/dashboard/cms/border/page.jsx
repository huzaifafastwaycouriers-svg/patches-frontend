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
    deleteBorder: false,
  });

  const [borders, setBorders] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [borderToDelete, setBorderToDelete] = useState(null);

  const getBorderItems = async () => {
    try {
      const response = await api.get("/api/v1/admin/borders");
      setBorders(response.data?.data || []);
    } catch (error) {
      console.error("Error fetching borders:", error);
    }

    setLoading((prev) => ({ ...prev, fetching: false }));
  };

  useEffect(() => {
    getBorderItems();
  }, []);

  const handleCreateBorder = async (newBorder) => {
    setLoading((prev) => ({ ...prev, formSubmit: true }));

    if (!newBorder.title || !newBorder.price || !newBorder.image) {
      toast.error("Please fill in all required fields.");
      setLoading((prev) => ({ ...prev, formSubmit: false }));
      return;
    }

    const formDataPayload = new FormData();
    formDataPayload.append("title", newBorder.title);
    formDataPayload.append("price", newBorder.price);
    formDataPayload.append("image", newBorder.image);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/api/v1/admin/borders`,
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

      getBorderItems();
    } catch (error) {
      toast.error("Error creating border");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, formSubmit: false }));
    }

    setShowCreateForm(false);
  };

  const handleUpdateBorder = async (updatedBorder) => {
    if (!updatedBorder.title || !updatedBorder.price || !updatedBorder.image) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const formDataPayload = new FormData();
    formDataPayload.append("title", updatedBorder.title);
    formDataPayload.append("price", updatedBorder.price);
    formDataPayload.append("image", updatedBorder.image);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/api/v1/admin/borders/${updatedBorder.slug}`,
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

      getBorderItems();
    } catch (error) {
      toast.error("Error updating border");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, formSubmit: false }));
    }

    setShowCreateForm(false);
  };

  const handleActiveChange = async (slug, isActive) => {
    try {
      const response = await api.patch(
        `/api/v1/admin/borders/active-deactive/${slug}`,
        {
          isActive,
        },
      );

      if (response.data) {
        toast.success(
          `Border ${isActive ? "activated" : "deactivated"} successfully!`,
        );
        getBorderItems();
      }
    } catch (error) {
      toast.error("Error updating border status");
      console.error(error);
    }
  };

  const openDeleteModal = (slug) => {
    setBorderToDelete(slug);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setBorderToDelete(null);
  };

  const handleDeleteBorder = async (slug) => {
    if (!slug) return;

    setLoading((prev) => ({ ...prev, deleteBorder: true }));

    try {
      const response = await api.delete(`/api/v1/admin/borders/${slug}`);

      if (response.data) {
        toast.success("Border deleted successfully!");
        getBorderItems();
      }
    } catch (error) {
      toast.error("Error deleting border");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, deleteBorder: false }));
      closeDeleteModal();
    }
  };

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Borders</h2>
          <p className="text-sm text-zinc-500">Manage your borders here</p>
        </div>

        <button
          onClick={() => setShowCreateForm(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Add Border
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-4">
          <CategoryItemCard
            mode="create"
            onSave={handleCreateBorder}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      {borders?.map((border) => (
        <div
          key={border.slug}
          className="mb-4"
        >
          <CategoryItemCard
            slug={border.slug}
            title={border.title}
            price={border.price}
            image={border.image}
            isActive={border.isActive}
            onSave={handleUpdateBorder}
            onActiveChange={(isActive) =>
              handleActiveChange(border.slug, isActive)
            }
            onDelete={() => openDeleteModal(border.slug)}
          />
        </div>
      ))}

      {showDeleteModal && (
        <AreYouSureModal
          onClose={closeDeleteModal}
          onConfirm={() => handleDeleteBorder(borderToDelete)}
          loading={loading.deleteBorder}
          message="Are you sure you want to delete this border? This action cannot be undone."
        />
      )}
    </div>
  );
}
