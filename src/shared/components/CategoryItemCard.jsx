"use client";

import { useEffect, useState } from "react";
import { CustomInput } from "./CustomInput";
import CustomButton from "./CustomButton.tsx";
import SingleImageUploader from "./SingleImageUploader";

export default function CategoryItemCard({
  title = "",
  price = "",
  image,
  isActive = true,
  mode = "edit",
  onSave,
  onCancel,
  slug = "",
  onActiveChange,
  onDelete,
  // onView,
}) {
  const [localTitle, setLocalTitle] = useState(title);
  const [localPrice, setLocalPrice] = useState(price);
  const [localImage, setLocalImage] = useState(image);
  const [localIsActive, setLocalIsActive] = useState(isActive);

  useEffect(() => {
    setLocalTitle(title);
    setLocalPrice(price);
    setLocalImage(image || "");
    setLocalIsActive(isActive);
  }, [title, price, image, isActive]);

  const handleSave = () => {
    const payload = {
      slug: slug,
      title: localTitle,
      price: localPrice,
      image: localImage,
      isActive: localIsActive,
    };

    if (onSave) {
      onSave(payload);
      return;
    }
    console.log("Save payload:", payload);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-zinc-800">
            {mode === "create" ? "Add New Item" : "Item Details"}
          </h3>
          <p className="text-sm text-zinc-500">
            {mode === "create"
              ? "Fill in the details below to create a new category"
              : "Add or update your item information"}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${
            localIsActive
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {localIsActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <CustomInput
          label="Title"
          placeholder="Enter title"
          value={localTitle}
          onChange={(e) => setLocalTitle(e.target.value)}
        />

        <CustomInput
          label="Price"
          type="number"
          placeholder="Enter price"
          value={localPrice}
          onChange={(e) => setLocalPrice(e.target.value)}
        />
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-sm font-medium text-zinc-700">
          Image
        </label>
        <SingleImageUploader
          value={localImage}
          onChange={(file) => {
            setLocalImage(file);
          }}
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <CustomButton
          onClick={handleSave}
          variant="solid"
          size="sm"
        >
          {mode === "create" ? "Create Item" : "Save"}
        </CustomButton>

        {mode === "edit" && (
          <>
            {/* <CustomButton
              variant="view"
              size="sm"
              onClick={() => onView()}
            >
              view subcategories
            </CustomButton> */}
            <button
              onClick={() => {
                const newIsActive = !localIsActive;
                setLocalIsActive(newIsActive);
                if (onActiveChange) {
                  onActiveChange(newIsActive);
                }
              }}
              className={`rounded-xl px-4 py-1.5 text-xs tracking-[0.15em]  text-white transition ${
                localIsActive
                  ? "bg-gray-500 hover:bg-emerald-500"
                  : "bg-emerald-500 hover:bg-gray-500"
              }`}
            >
              {localIsActive ? "Deactivate" : "Activate"}
            </button>
            <CustomButton
              variant="delete"
              size="sm"
              onClick={() => {
                if (onDelete) {
                  onDelete();
                }
              }}
            >
              Delete
            </CustomButton>
          </>
        )}
        {mode === "create" && onCancel && (
          <CustomButton
            onClick={onCancel}
            variant="outline"
          >
            Cancel
          </CustomButton>
        )}
      </div>
    </div>
  );
}
