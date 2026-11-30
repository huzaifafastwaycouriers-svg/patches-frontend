"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { api } from "../../../lib/api";
import Pagination from "../../../shared/components/pagination";

const pageLimit = 12;

function getImageUrl(image) {
  if (typeof image === "string") return image;
  return image?.url || image?.secure_url || "";
}

export default function GalleryPage() {
  const [galleryImages, setGalleryImages] = useState([]);
  console.log("🚀 ~ GalleryPage ~ galleryImages:", galleryImages);
  const [selectedImage, setSelectedImage] = useState(null);
  console.log("🚀 ~ GalleryPage ~ selectedImage:", selectedImage);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadGalleryImages = async () => {
      try {
        const response = await api.get(
          `/api/v1/admin/galleries?page=${currentPage}&limit=${pageLimit}`,
        );
        const responseData = response?.data;
        const images = Array.isArray(responseData)
          ? responseData
          : Array.isArray(responseData?.data)
            ? responseData.data
            : Array.isArray(responseData?.galleries)
              ? responseData.galleries
              : [];
        const pagination = responseData?.pagination || responseData?.meta || {};
        const total =
          response?.totalRecords ||
          response?.total ||
          responseData?.totalRecords ||
          responseData?.total ||
          pagination.totalRecords ||
          pagination.totalItems ||
          pagination.total;

        setGalleryImages(images);
        setTotalPages(
          pagination.totalPages ||
            responseData?.totalPages ||
            (total
              ? Math.ceil(total / pageLimit)
              : images.length >= pageLimit
                ? currentPage + 1
                : currentPage),
        );
      } catch (loadError) {
        console.error("Error fetching gallery images:", loadError);
        setError("Unable to load gallery images right now.");
        setGalleryImages([]);
      } finally {
        setLoading(false);
      }
    };

    loadGalleryImages();
  }, [currentPage]);

  useEffect(() => {
    if (!selectedImage) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [selectedImage]);

  return (
    <main className="min-h-[70vh] bg-zinc-50 px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-360">
        <header className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Our work
          </p>
          <h1 className="text-4xl font-bold text-zinc-950 md:text-5xl">
            Gallery
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600">
            Explore custom patch work created with care, detail, and character.
          </p>
        </header>

        {loading ? (
          <p className="text-sm text-zinc-500">Loading gallery...</p>
        ) : error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-700">
            {error}
          </p>
        ) : galleryImages.length === 0 ? (
          <p className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
            No gallery images are available yet.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {galleryImages.map((gallery, index) => {
              const imageUrl = getImageUrl(gallery.image);

              return (
                <button
                  key={gallery._id || gallery.id || `${gallery.title}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(gallery)}
                  className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  <div className="aspect-4/3 overflow-hidden bg-zinc-100">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={gallery.title || "Gallery image"}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                        Image unavailable
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h2 className="text-lg font-semibold text-zinc-950">
                      {gallery.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600">
                      {gallery.shortDescription}
                    </p>
                    <span className="mt-4 inline-block text-sm font-semibold text-emerald-700">
                      View details
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {!loading && !error && galleryImages.length > 0 && (
          <div className="mt-10 border-t border-zinc-200 pt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-detail-title"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 sm:px-7">
              <h2
                id="gallery-detail-title"
                className="text-xl font-semibold text-zinc-950"
              >
                Gallery details
              </h2>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close gallery details"
                className="rounded-md p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950"
              >
                <X size={21} />
              </button>
            </div>
            <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
              <div className="min-h-64 bg-zinc-100">
                {getImageUrl(selectedImage.image) && (
                  <img
                    src={getImageUrl(selectedImage.image)}
                    alt={selectedImage.title || "Gallery image"}
                    className="h-full max-h-130 min-h-64 w-full object-cover"
                  />
                )}
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                  Featured patch:{" "}
                  {selectedImage?.patch_type?.title
                    ? selectedImage?.patch_type?.title
                    : ""}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-zinc-950">
                  {selectedImage.title}
                </h3>
                <p className="mt-5 text-base leading-7 text-zinc-600">
                  {selectedImage.shortDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
