"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import CustomButton from "../../../shared/components/CustomButton";
import AddGalleryImageModal from "../../../shared/Modal/AddGalleryImageModal";
import AreYouSureModal from "../../../shared/Modal/AreYouSureModal";
import Pagination from "../../../shared/components/pagination";
import { api } from "../../../lib/api";

const pageLimit = 10;

export default function GalleryPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [galleryImage, setGalleryImage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [patchTypes, setPatchTypes] = useState([]);
  const [loading, setLoading] = useState({
    fetching: true,
    submitting: false,
  });

  const handleSubmit = async (values) => {
    setLoading((prev) => ({ ...prev, submitting: true }));
    const token = localStorage.getItem("authToken");

    const payload = new FormData();
    payload.append("title", values.title);
    payload.append("shortDescription", values.shortDescription);
    payload.append("patchTypeSlug", values.patchTypeSlug);
    if (values.image instanceof File) {
      payload.append("image", values.image);
    }
    const galleryId = selectedGallery?._id;
    const endpoint = galleryId
      ? `/api/v1/admin/galleries/${galleryId}`
      : "/api/v1/admin/galleries";
    try {
      const response = await fetch(
        `${
          process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
        }${endpoint}`,
        {
          method: galleryId ? "PUT" : "POST",
          body: payload,
          headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        },
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `HTTP error! status: ${response.status}`,
        );
      }

      toast.success(
        galleryId
          ? "Gallery image updated successfully"
          : "Gallery image added successfully",
      );
      setCurrentPage(1);
      setIsModalOpen(false);
      setSelectedGallery(null);
      getGalleryImages();
    } catch (error) {
      console.error("Error adding gallery image:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : galleryId
            ? "Unable to update gallery image"
            : "Unable to add gallery image",
      );
    } finally {
      setLoading((prev) => ({ ...prev, submitting: false }));
    }
  };

  const handleDelete = async () => {
    const galleryId = deleteTarget?._id || deleteTarget?.id;

    if (!galleryId) {
      toast.error("Unable to identify this gallery image");
      return;
    }

    setLoading((prev) => ({ ...prev, deleting: true }));

    try {
      await api.delete(`/api/v1/admin/galleries/${galleryId}`);
      toast.success("Gallery image deleted successfully");
      setDeleteTarget(null);

      if (galleryImage?.length === 1 && currentPage > 1) {
        setCurrentPage((page) => page - 1);
      } else {
        getGalleryImages();
      }
    } catch (error) {
      console.error("Error deleting gallery image:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to delete gallery image",
      );
    } finally {
      setLoading((prev) => ({ ...prev, deleting: false }));
    }
  };

  const getGalleryImages = async () => {
    setLoading((prev) => ({ ...prev, fetching: true }));

    try {
      const response = await api.get(
        `/api/v1/admin/galleries?page=${currentPage}&limit=${pageLimit}`,
      );
      const responseData = response.data;
      const images = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.data)
          ? responseData.data
          : Array.isArray(responseData?.galleries)
            ? responseData.galleries
            : [];
      const pagination = responseData?.pagination || responseData?.meta || {};
      const total =
        response.totalRecords ||
        response.total ||
        responseData?.totalRecords ||
        responseData?.total ||
        pagination.totalRecords ||
        pagination.totalItems ||
        pagination.total;

      setGalleryImage(images);
      setTotalRecords(total || images.length);
      setTotalPages(
        pagination.totalPages ||
          responseData?.totalPages ||
          (total
            ? Math.ceil(total / pageLimit)
            : images.length >= pageLimit
              ? currentPage + 1
              : currentPage),
      );
    } catch (error) {
      console.error("Error fetching gallery images:", error);
      toast.error("Unable to load gallery images");
      setGalleryImage([]);
    } finally {
      setLoading((prev) => ({ ...prev, fetching: false }));
    }
  };

  const getPatchType = async () => {
    try {
      const response = await api.get("/api/v1/patch-types");
      const data = response?.data?.data || response?.data || [];
      setPatchTypes(
        Array.isArray(data)
          ? data.map((item) => ({ label: item.title, value: item.slug }))
          : [],
      );
    } catch (error) {
      console.error("Error fetching patch types:", error);
      toast.error("Unable to load patch types");
    }
  };

  useEffect(() => {
    getGalleryImages();
  }, [currentPage]);

  useEffect(() => {
    getPatchType();
  }, []);

  return (
    <main className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Gallery</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Manage the images shown across your website.
          </p>
        </div>
        <CustomButton
          type="button"
          onClick={() => {
            setSelectedGallery(null);
            setIsModalOpen(true);
          }}
        >
          Add Image
        </CustomButton>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading.fetching ? (
          <div className="col-span-full rounded-xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-500">
            Loading gallery images...
          </div>
        ) : galleryImage?.length ? (
          galleryImage.map((gallery) => {
            return (
              <article
                key={gallery._id || gallery.id || gallery.title}
                className="max-w-sm overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm"
              >
                <img
                  src={gallery.image}
                  alt={gallery.title}
                  className="h-52 w-full object-cover"
                />
                <div className="space-y-1 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-semibold text-zinc-900">
                      {gallery.title}
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGallery(gallery);
                        setIsModalOpen(true);
                      }}
                      className="shrink-0 rounded-md border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGallery(null);
                        setIsModalOpen(false);
                        setDeleteTarget(gallery);
                      }}
                      className="shrink-0 rounded-md border border-red-200 px-3 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                  <p className="text-sm text-zinc-500 line-clamp-2">
                    {gallery.shortDescription}
                  </p>
                </div>
              </article>
            );
          })
        ) : (
          <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-12 text-center text-sm text-zinc-500">
            No gallery images yet.
          </div>
        )}
      </div>

      <div className="w-full border-t border-zinc-200 pt-6">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages || Math.ceil(totalRecords / pageLimit)}
          onPageChange={setCurrentPage}
        />
      </div>

      {isModalOpen && (
        <AddGalleryImageModal
          onClose={() => {
            setIsModalOpen(false);
            setSelectedGallery(null);
          }}
          onSubmit={handleSubmit}
          gallery={selectedGallery}
          patchTypes={patchTypes}
        />
      )}

      {deleteTarget && (
        <AreYouSureModal
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
          loading={loading.deleting}
          message={`Delete "${deleteTarget.title}" from the gallery?`}
        />
      )}
    </main>
  );
}
