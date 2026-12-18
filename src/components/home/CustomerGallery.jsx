"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";

function getGalleryItems(response) {
  const result = response?.data ?? response;
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  if (Array.isArray(result?.galleries)) return result.galleries;
  return [];
}

function getImageUrl(image) {
  if (typeof image === "string") return image;
  return image?.url || image?.secure_url || "";
}

export default function CustomerGallery() {
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function getGalleryImages() {
      try {
        const response = await api.get("/api/v1/admin/galleries");
        if (mounted) setGalleryImages(getGalleryItems(response));
      } catch (error) {
        console.error("Error fetching gallery images:", error);
        if (mounted) {
          setGalleryImages([]);
          setHasError(true);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    getGalleryImages();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200" id="gallery">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 font-display mt-1">Custom Work We've Produced</h2>
            <p className="text-slate-600 text-sm mt-1">Real custom patches manufactured for motorcycle clubs, security squads, apparel brands, and naval aviators nationwide.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <a className="inline-flex items-center text-sm font-bold text-slate-900 hover:text-red-600 transition" href="/gallery">
              View Full Gallery <span className="ml-1.5">→</span>
            </a>
          </div>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-slate-500">Loading gallery…</p>
        ) : hasError ? (
          <p className="py-8 text-center text-sm text-slate-500">Gallery images are temporarily unavailable.</p>
        ) : galleryImages.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">No gallery images are available yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryImages.slice(0, 6).map((item, index) => {
              const image = getImageUrl(item.image || item.coverImage);
              const patchType = item.patch_type?.title || item.patchType?.title || (typeof item.patch_type === "string" ? item.patch_type : "Custom Patch");

              return (
                <article key={item._id || item.id || `${item.title || "gallery"}-${index}`} className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm group">
                  <div className="w-full h-64 overflow-hidden bg-slate-100 flex items-center justify-center">
                    {image ? (
                      <img src={image} alt={item.title || "Custom patch"} className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500" loading="lazy" />
                    ) : (
                      <span className="text-xs text-slate-400">Image unavailable</span>
                    )}
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3 text-xs">
                    <span className="font-bold text-slate-900">{item.title || "Custom Patch"}</span>
                    <span className="text-right text-slate-500">{item.shortDescription || patchType}</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
