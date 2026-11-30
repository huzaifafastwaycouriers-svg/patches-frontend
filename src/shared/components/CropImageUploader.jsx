"use client";
import { useState } from "react";
import Cropper from "react-easy-crop";

export default function CropImageUploader({
  onChange,
  multiple = false,
  aspect = 1,
}) {
  const getCroppedImg = (imageSrc, crop) => {
    const canvas = document.createElement("canvas");
    const image = new Image();

    return new Promise((resolve) => {
      image.onload = () => {
        canvas.width = crop.width;
        canvas.height = crop.height;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
          image,
          crop.x,
          crop.y,
          crop.width,
          crop.height,
          0,
          0,
          crop.width,
          crop.height,
        );

        resolve(canvas.toDataURL("image/jpeg"));
      };

      image.src = imageSrc;
    });
  };
  const [images, setImages] = useState([]);
  const [cropImage, setCropImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedArea, setCroppedArea] = useState(null);

  const MAX_IMAGES = 6;

  const handleFiles = (files) => {
    let file = files[0];

    if (!file) return;

    const preview = URL.createObjectURL(file);

    setCropImage(preview); // open crop modal
    setCrop({ x: 0, y: 0 }); // reset crop position
    setZoom(1); // reset zoom level
  };

  const saveCrop = async () => {
    const cropped = await getCroppedImg(cropImage, croppedArea);

    const blob = await (await fetch(cropped)).blob();
    const file = new File([blob], "cropped.jpg", { type: "image/jpeg" });

    let updated = multiple ? [...images, file] : [file];

    if (updated.length > MAX_IMAGES) {
      alert("Maximum 6 images allowed");
      updated = updated.slice(0, MAX_IMAGES);
    }

    setImages(updated);
    onChange(updated);

    setCropImage(null);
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
      <div className="border-2 border-dashed p-8 text-center">
        <p>Upload Image</p>

        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="mt-3"
        />
      </div>

      {/* Preview */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative"
            >
              <img
                src={URL.createObjectURL(img)}
                className="w-full h-28 object-cover rounded"
              />

              <button
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 bg-red-500 text-white px-2 rounded"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Crop Modal */}
      {cropImage && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white p-4 w-[400px] max-h-[90vh] flex flex-col">
            <div className="relative flex-1 min-h-[350px]">
              <Cropper
                image={cropImage}
                crop={crop}
                zoom={zoom}
                aspect={aspect}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, croppedAreaPixels) =>
                  setCroppedArea(croppedAreaPixels)
                }
              />
            </div>

            <div className="flex gap-2 mt-4 pt-4 border-t">
              <button
                onClick={saveCrop}
                className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors"
              >
                Save Crop
              </button>
              <button
                onClick={() => setCropImage(null)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
