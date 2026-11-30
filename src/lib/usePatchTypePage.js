"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "./api";

export function usePatchTypePage(slug) {
  const [pageData, setPageData] = useState();
  const [galleryImages, setGalleryImages] = useState([]);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const getPageData = async () => {
      try {
        const response = await api.get(`/api/v1/cms/${slug}`);
        const formattedData = Object.fromEntries(
          response?.data?.map((item) => [item.sectionType, item.data]) ?? [],
        );
        if (isMounted) {
          setPageData(formattedData);
        }
      } catch (error) {
        console.error(`Error fetching ${slug} page data:`, error);
        if (isMounted) {
          toast.error(`Unable to load ${slug} page content`);
          setLoadError(true);
        }
      }
    };

    const getGalleryImages = async () => {
      try {
        const patchTypesResponse = await api.get("/api/v1/patch-types");
        const patchTypeData =
          patchTypesResponse?.data?.data || patchTypesResponse?.data || [];
        const patchTypes = Array.isArray(patchTypeData) ? patchTypeData : [];
        const patchType = patchTypes.find((item) =>
          `${item.slug || ""} ${item.title || ""}`
            .toLowerCase()
            .includes(slug.toLowerCase()),
        );

        if (!patchType?.slug) {
          throw new Error(`Patch type "${slug}" is unavailable`);
        }

        const response = await api.get(
          `/api/v1/admin/galleries?slug=${encodeURIComponent(patchType.slug)}`,
        );
        const images = response.data?.data;
        if (isMounted) {
          setGalleryImages(Array.isArray(images) ? images : []);
        }
      } catch (error) {
        console.error(`Error fetching ${slug} gallery images:`, error);
        if (isMounted) {
          toast.error("Unable to load gallery images");
        }
      }
    };

    getPageData();
    getGalleryImages();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  return { pageData, galleryImages, loadError };
}
