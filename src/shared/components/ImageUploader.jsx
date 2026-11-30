"use client";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

export default function ImageUploader({
  onChange,
  multiple = false,
  initialImages = [],
}) {
  const [images, setImages] = useState([]);
  const MAX_IMAGES = 6;
  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB

  useEffect(() => {
    if (initialImages && initialImages.length > 0) {
      setImages(initialImages);
    }
  }, [initialImages]);

  const filterValidFiles = (files) => {
    const valid = [];
    let invalidCount = 0;

    files.forEach((file) => {
      if (file instanceof File && file.size > MAX_FILE_SIZE) {
        invalidCount += 1;
      } else {
        valid.push(file);
      }
    });

    if (invalidCount > 0) {
      toast.error(
        `Each file must be 2MB or smaller. ${invalidCount} file(s) were not added.`,
      );
    }

    return valid;
  };

  const handleFiles = (files) => {
    let newFiles = filterValidFiles(Array.from(files));
    if (newFiles.length === 0) {
      return;
    }

    // if multiple false → only first valid image
    if (!multiple) {
      const firstImage = newFiles[0];
      setImages([firstImage]);
      onChange([firstImage]);
      return;
    }

    // For multiple images, preserve all existing images (URLs and Files) and add new Files
    const existingImages = [...images];
    const remainingSlots = MAX_IMAGES - existingImages.length;

    if (remainingSlots <= 0) {
      toast.error(`Maximum ${MAX_IMAGES} images allowed`);
      return;
    }

    let updated = [...existingImages, ...newFiles.slice(0, remainingSlots)];

    if (updated.length > MAX_IMAGES) {
      updated = updated.slice(0, MAX_IMAGES);
    }

    if (newFiles.length > remainingSlots) {
      toast.error(
        `Maximum ${MAX_IMAGES} images allowed. Only the first ${remainingSlots} new image(s) were added.`,
      );
    }

    setImages(updated);
    onChange(updated);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const removeImage = (index) => {
    const updated = [...images];
    updated.splice(index, 1);

    setImages(updated);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-center transition-colors hover:border-gray-400 sm:p-8"
      >
        <p className="text-sm text-gray-700 sm:text-base">Drag & Drop Images</p>

        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="mt-3 block w-full max-w-full text-xs text-gray-600 file:mr-3 file:rounded file:border-0 file:bg-black file:px-3 file:py-2 file:text-xs file:font-medium file:text-white hover:file:bg-gray-800 sm:text-sm"
        />
      </div>

      {/* Preview */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((img, index) => {
            // Check if img is a File object or URL string
            const isFile = img instanceof File;
            const imageSrc = isFile ? URL.createObjectURL(img) : img;

            return (
              <div
                key={index}
                className="relative"
              >
                <img
                  src={imageSrc}
                  className="h-24 w-full rounded object-cover sm:h-28"
                  alt={`Preview ${index + 1}`}
                />

                <button
                  onClick={() => removeImage(index)}
                  className="absolute right-1 top-1 rounded bg-red-500 px-2 py-0.5 text-[10px] text-white transition hover:bg-red-600 sm:text-xs"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
