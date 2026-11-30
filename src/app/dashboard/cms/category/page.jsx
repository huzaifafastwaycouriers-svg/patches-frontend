"use client";
import React, { useEffect, useState } from "react";
import CategoryItemCard from "../../../../shared/components/CategoryItemCard";
import { api } from "@/src/lib/api";
import toast from "react-hot-toast";

import AreYouSureModal from "../../../../shared/Modal/AreYouSureModal";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

export default function Page() {
  const [loading, setLoading] = useState({
    fetching: false,
    formSubmit: false,
    deleteCategory: false,
  });

  const router = useRouter();
  const pathname = usePathname();

  const [categories, setCategories] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  const getCategoryItems = async () => {
    try {
      const response = await api.get(`/api/v1/admin/categories`);
      setCategories(response.data?.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
    setLoading((prev) => ({ ...prev, fetching: false }));
  };

  useEffect(() => {
    getCategoryItems();
  }, []);

  const handleActiveChange = async (slug, isActive) => {
    try {
      const response = await api.patch(
        `/api/v1/admin/categories/active-deactive/${slug}`,
        {
          isActive: isActive,
        },
      );
      if (response.data) {
        toast.success(
          `Category ${isActive ? "activated" : "deactivated"} successfully!`,
        );
        getCategoryItems(); // Refresh the list after updating active status
      }
    } catch (error) {
      toast.error("Error updating category active status:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-zinc-800">Categories</h2>
          <p className="text-sm text-zinc-500">Manage your categories here</p>
        </div>
      </div>

      {categories?.map((category, index) => {
        return (
          <div
            key={index}
            className="mb-4 flex justify-between items-center"
          >
            <div onClick={() => router.push(`${pathname}/${category._id}`)}>
              {category.title}
            </div>
            <div>{category?.subCategories?.length || 0} Subcategories</div>

            <div
              className="text-blue-600 cursor-pointer"
              onClick={() => router.push(`${pathname}/${category._id}`)}
            >
              view
            </div>
          </div>
        );
      })}
    </div>
  );
}
