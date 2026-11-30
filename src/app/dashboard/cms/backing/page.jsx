"use client";

import React, { useEffect, useState } from "react";
import { api } from "@/src/lib/api";
import toast from "react-hot-toast";
import CategoryItemCard from "../../../../shared/components/CategoryItemCard";
import AreYouSureModal from "../../../../shared/Modal/AreYouSureModal";
import CustomButton from "../../../../shared/components/CustomButton";

export default function Page() {
  const [loading, setLoading] = useState({
    fetching: false,
    formSubmit: false,
    deleteBacking: false,
  });

  const [backings, setBackings] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [backingToDelete, setBackingToDelete] = useState(null);

  const getBackingItems = async () => {
    try {
      const response = await api.get("/api/v1/admin/backings");
      setBackings(response.data?.data || []);
    } catch (error) {
      console.error("Error fetching backings:", error);
    }

    setLoading((prev) => ({ ...prev, fetching: false }));
  };

  useEffect(() => {
    getBackingItems();
  }, []);

  const handleCreateBacking = async (newBacking) => {
    setLoading((prev) => ({ ...prev, formSubmit: true }));

    if (!newBacking.title || !newBacking.price || !newBacking.image) {
      toast.error("Please fill in all required fields.");
      setLoading((prev) => ({ ...prev, formSubmit: false }));
      return;
    }

    const formDataPayload = new FormData();
    formDataPayload.append("title", newBacking.title);
    formDataPayload.append("price", newBacking.price);
    formDataPayload.append("image", newBacking.image);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/api/v1/admin/backings`,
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

      getBackingItems();
    } catch (error) {
      toast.error("Error creating backing");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, formSubmit: false }));
    }

    setShowCreateForm(false);
  };

  const handleUpdateBacking = async (updatedBacking) => {
    if (
      !updatedBacking.title ||
      !updatedBacking.price ||
      !updatedBacking.image
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const formDataPayload = new FormData();
    formDataPayload.append("title", updatedBacking.title);
    formDataPayload.append("price", updatedBacking.price);
    formDataPayload.append("image", updatedBacking.image);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"}/api/v1/admin/backings/${updatedBacking.slug}`,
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

      getBackingItems();
    } catch (error) {
      toast.error("Error updating backing");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, formSubmit: false }));
    }

    setShowCreateForm(false);
  };

  const handleActiveChange = async (slug, isActive) => {
    try {
      const response = await api.patch(
        `/api/v1/admin/backings/active-deactive/${slug}`,
        {
          isActive,
        },
      );

      if (response.data) {
        toast.success(
          `Backing ${isActive ? "activated" : "deactivated"} successfully!`,
        );
        getBackingItems();
      }
    } catch (error) {
      toast.error("Error updating backing status");
      console.error(error);
    }
  };

  const openDeleteModal = (slug) => {
    setBackingToDelete(slug);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setBackingToDelete(null);
  };

  const handleDeleteBacking = async (slug) => {
    if (!slug) return;

    setLoading((prev) => ({ ...prev, deleteBacking: true }));

    try {
      const response = await api.delete(`/api/v1/admin/backings/${slug}`);

      if (response.data) {
        toast.success("Backing deleted successfully!");
        getBackingItems();
      }
    } catch (error) {
      toast.error("Error deleting backing");
      console.error(error);
    } finally {
      setLoading((prev) => ({ ...prev, deleteBacking: false }));
      closeDeleteModal();
    }
  };

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-zinc-800">Backings</h2>
        </div>

        <CustomButton onClick={() => setShowCreateForm(true)}>
          Add Backing
        </CustomButton>
      </div>

      {showCreateForm && (
        <div className="mb-4">
          <CategoryItemCard
            mode="create"
            onSave={handleCreateBacking}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      {backings?.map((backing) => (
        <div
          key={backing.slug}
          className="mb-4"
        >
          <CategoryItemCard
            slug={backing.slug}
            title={backing.title}
            price={backing.price}
            image={backing.image}
            isActive={backing.isActive}
            onSave={handleUpdateBacking}
            onActiveChange={(isActive) =>
              handleActiveChange(backing.slug, isActive)
            }
            onDelete={() => openDeleteModal(backing.slug)}
          />
        </div>
      ))}

      {showDeleteModal && (
        <AreYouSureModal
          onClose={closeDeleteModal}
          onConfirm={() => handleDeleteBacking(backingToDelete)}
          loading={loading.deleteBacking}
          message="Are you sure you want to delete this backing? This action cannot be undone."
        />
      )}
    </div>
  );
}
