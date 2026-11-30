"use client";
import { useEffect, useState } from "react";
import { api } from "@/src/lib/api";
import toast from "react-hot-toast";

const genderOptions = ["male", "female", "unisex"];
const tagOptions = ["new", "featured", "sale"];
const pagesByWebsite = [
  "about-us",
  "contact-us",
  "faq",
  "terms-and-conditions",
  "privacy-policy",
  "track-order",
];

export default function page() {
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const [formData, setFormData] = useState({
    pages: [],
    logo: "",
  });

  const isPageSelected = (slug) =>
    formData.pages.some((item) => item.slug === slug);

  const togglePage = (pageItem) => {
    setFormData((prev) => ({
      ...prev,
      pages: prev.pages.some((item) => item.slug === pageItem.slug)
        ? prev.pages.filter((item) => item.slug !== pageItem.slug)
        : [...prev.pages, pageItem],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // setSubmitting(true);

    try {
      const payload = {
        Pages: formData.pages,
        Logo: formData.logo,
      };

      const response = await api.patch(
        "/api/v1/cms/page/update/navbar",
        payload,
      );

      if (response.data) {
        toast.success("Navbar updated successfully!");
      } else {
        toast.error(response.error || "Failed to update navbar");
      }
    } catch (error) {
      toast.error("Failed to update navbar");
    } finally {
      // setSubmitting(false);
    }
  };

  const handleUpload = async (file) => {
    try {
      setUploading(true);

      const uploadFormData = new FormData();
      uploadFormData.append("photos", file);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/cms/upload/media`,
        {
          method: "POST",
          body: uploadFormData,
          headers: {
            ...(typeof window !== "undefined" &&
            localStorage.getItem("authToken")
              ? { Authorization: `Bearer ${localStorage.getItem("authToken")}` }
              : {}),
          },
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "Image upload failed");
      }

      const uploadedKey = data?.[0]?.key || "";

      if (!uploadedKey) {
        toast.error("Upload succeeded but image key was not found");
        return;
      }

      setFormData((prev) => ({ ...prev, logo: uploadedKey }));
      setPreviewUrl("");
    } catch (error) {
      toast.error("Image upload failed");
      setPreviewUrl("");
    } finally {
      setUploading(false);
    }
  };

  const handleChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreviewUrl(URL.createObjectURL(file));
    await handleUpload(file);
    e.target.value = "";
  };

  const handleDeleteImage = async () => {
    if (!formData.logo) return;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/cms/delete/media`,
        {
          method: "POST",
          body: JSON.stringify({ key: formData.logo, type: "image" }),
          headers: {
            "Content-Type": "application/json",
            ...(typeof window !== "undefined" &&
            localStorage.getItem("authToken")
              ? {
                  Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                }
              : {}),
          },
        },
      );

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data?.message || "Delete failed");
      }

      setFormData((prev) => ({ ...prev, logo: "" }));
      toast.success("Logo deleted");
    } catch (error) {
      toast.error("Failed to delete logo");
    }
  };

  const getSubCategories = async () => {
    try {
      const response = await api.get("api/v1/subcategory/all/user");
      if (response.data) {
        const _subCategories = response.data?.map((item) => {
          return { title: item.title, slug: item.slug };
        });
        setSubCategories(_subCategories);
      }
    } catch (error) {
      toast.error("Error fetching subcategories:", error);
    }
  };

  const getPageContent = async () => {
    setLoading(true);

    try {
      const response = await api.get("/api/v1/cms/partner/page/navbar");
      const navbarData = response?.data?.navbar || response?.data || {};

      const pages = Array.isArray(navbarData?.pages)
        ? navbarData.pages
        : Array.isArray(navbarData?.Pages)
          ? navbarData.Pages
          : [];

      const normalizedPages = pages
        .map((item) => ({
          title: item?.title || "",
          slug: item?.slug || item?.value || "",
        }))
        .filter((item) => item.slug);

      setFormData({
        pages: normalizedPages,
        logo: navbarData?.logo || navbarData?.Logo || "",
      });
    } catch (error) {
      toast.error("Failed to fetch navbar content");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSubCategories();
    getPageContent();
  }, []);
  return (
    <div>
      <h3 className="font-raleway text-2xl font-bold mb-4 text-gray-700">
        Navbar pages{" "}
      </h3>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <h3 className="font-raleway text-xl font-bold mb-4 text-red-400">
              Pages by Sub Categories
            </h3>
            {subCategories.map((item) => (
              <label
                key={item.slug}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={isPageSelected(item.slug)}
                  onChange={() =>
                    togglePage({ title: item.title, slug: item.slug })
                  }
                  className="accent-black w-4 h-4"
                />
                <span className="text-gray-700">{item.title}</span>
              </label>
            ))}
          </div>

          <div>
            <h3 className="font-raleway text-xl font-bold mb-4 text-red-400">
              Pages by Webiste
            </h3>
            <div className="space-y-2">
              {pagesByWebsite.map((page) => (
                <label
                  key={page}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={isPageSelected(page)}
                    onChange={() =>
                      togglePage({
                        title: page.charAt(0).toUpperCase() + page.slice(1),
                        slug: page,
                      })
                    }
                    className="accent-black w-4 h-4"
                  />
                  <span className="capitalize text-gray-700">{page}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-raleway text-xl font-bold mb-4 text-red-400">
              Pages by Gender
            </h3>
            <div className="space-y-2">
              {genderOptions.map((gender) => (
                <label
                  key={gender}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={isPageSelected(gender)}
                    onChange={() =>
                      togglePage({
                        title: gender.charAt(0).toUpperCase() + gender.slice(1),
                        slug: gender,
                      })
                    }
                    className="accent-black w-4 h-4"
                  />
                  <span className="capitalize text-gray-700">{gender}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-raleway text-xl font-bold mb-4 text-red-400">
              Pages by Tags
            </h3>
            <div className="space-y-2">
              {tagOptions.map((tag) => (
                <label
                  key={tag}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={isPageSelected(tag)}
                    onChange={() =>
                      togglePage({
                        title: tag.charAt(0).toUpperCase() + tag.slice(1),
                        slug: tag,
                      })
                    }
                    className="accent-black w-4 h-4"
                  />
                  <span className="capitalize text-gray-700">{tag}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 border rounded-xl space-y-4">
            <h3 className="font-raleway text-xl font-bold text-red-400">
              Logo
            </h3>

            <input
              type="file"
              accept="image/*"
              onChange={handleChange}
            />

            {uploading && <p className="text-sm text-gray-500">Uploading...</p>}

            {previewUrl && (
              <img
                src={previewUrl}
                alt="logo preview"
                className="w-40 h-24 object-cover rounded border"
              />
            )}

            {formData.logo && (
              <div className="relative border rounded-lg overflow-hidden w-fit">
                <img
                  src={`${process.env.NEXT_PUBLIC_AWS_BUCKET_URL}/${formData.logo}`}
                  alt="navbar logo"
                  className="w-40 h-24 object-cover"
                />
                <button
                  type="button"
                  onClick={handleDeleteImage}
                  className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded-md"
          >
            Save
          </button>
        </form>
      )}
    </div>
  );
}
