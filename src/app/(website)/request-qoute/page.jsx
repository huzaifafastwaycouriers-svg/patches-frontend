"use client";
import React, { useEffect, useState } from "react";
import { Formik } from "formik";

import PatchSlider from "../../../shared/components/PatchTypeCard";
import { CustomInput } from "@/src/shared/components/CustomInput";
import { CustomDropDown } from "@/src/shared/components/CustomDropDown";
import CustomButton from "@/src/shared/components/CustomButton.tsx";
import SingleImageUploader from "../../../shared/components/SingleImageUploader";
import Image from "next/image";
import { api } from "@/src/lib/api";

export default function page() {
  const quantityOptions = [
    { label: "10", value: "10" },
    { label: "25", value: "25" },
    { label: "50", value: "50" },
    { label: "100", value: "100" },
    { label: "250", value: "250" },
    { label: "500", value: "500" },
  ];

  const [loading, setLoading] = useState({
    fetchOption: false,
  });
  const [allOptions, setAllOptions] = useState();

  const getCustomOrderOptions = async () => {
    setLoading((prev) => ({ ...prev, fetchOption: true }));
    try {
      const response = await api.get(`/api/v1/enquiry/options`);
      setAllOptions(response.data || []);
    } catch (error) {
      console.error("Error fetching custom order options:", error);
    }
    setLoading((prev) => ({ ...prev, fetchOption: false }));
  };

  useEffect(() => {
    getCustomOrderOptions();
  }, []);
  return (
    <Formik
      initialValues={{
        patchType: null,
        embroideryCoverage: "",
        backing: null,
        border: null,
        width: "",
        height: "",
        quantity: "",
        designImage: null,
        comments: "",
      }}
      onSubmit={(values) => {
        console.log("Custom order values:", values);
      }}
    >
      {(formik) => (
        <form
          onSubmit={formik.handleSubmit}
          className="grid grid-cols-4"
        >
          {/* left side */}
          <div className="col-span-3">
            <div className="text-4xl font-semibold text-black text-center mt-12">
              Customise your{" "}
              <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent italic">
                Order.
              </span>
            </div>

            <div className="w-4/5 mx-auto mt-8">
              {/* --------------------------patch type------------------------------- */}
              <section className="my-10">
                <div className="text-lg font-semibold mb-6">
                  1. Select the{" "}
                  <span className=" underline italic">patch type.</span>
                </div>
                {allOptions && (
                  <PatchSlider
                    items={allOptions?.categories?.map((item) => {
                      return {
                        title: item.title,
                        image: item.image,
                        price: item.price,
                        slug: item.slug,
                      };
                    })}
                    mobileDropdown={true} // false = swipe on mobile
                    onSelect={(item) =>
                      formik.setFieldValue("patchType", item.slug)
                    }
                  />
                )}
              </section>
              {/* --------------------------coverage type------------------------------- */}
              <section className="my-16">
                <div className="text-lg font-semibold mb-6">
                  2. Select the{" "}
                  <span className=" underline italic">
                    Embroidery coverage.
                  </span>
                </div>
                <div className="flex gap-10 items-center">
                  <button
                    type="button"
                    onClick={() =>
                      formik.setFieldValue("embroideryCoverage", "50%")
                    }
                    className={`relative w-[300px] h-[200px] text-center ${formik.values.embroideryCoverage === "50%" ? "ring-2 ring-orange-500" : ""}`}
                  >
                    <Image
                      src="/images/patches_2.png"
                      width={300}
                      height={150}
                      className="object-cover w-[300] h-[200]" // Ensures the image fills the space without distortion
                      alt="50%"
                    />
                    <p className="text-lg text-gray-600 font-semibold">
                      50 percent
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      formik.setFieldValue("embroideryCoverage", "75%")
                    }
                    className={`relative w-[300px] h-[200px] text-center ${formik.values.embroideryCoverage === "75%" ? "ring-2 ring-orange-500" : ""}`}
                  >
                    <Image
                      src="/images/patches_2.png"
                      width={300}
                      height={150}
                      className="object-cover w-[300] h-[200]" // Ensures the image fills the space without distortion
                      alt="50%"
                    />
                    <p className="text-lg text-gray-600 font-semibold">
                      75 percent
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      formik.setFieldValue("embroideryCoverage", "100%")
                    }
                    className={`relative w-[300px] h-[200px] text-center ${formik.values.embroideryCoverage === "100%" ? "ring-2 ring-orange-500" : ""}`}
                  >
                    <Image
                      src="/images/patches_2.png"
                      width={300}
                      height={150}
                      className="object-cover w-[300] h-[200]" // Ensures the image fills the space without distortion
                      alt="50%"
                    />
                    <p className="text-lg text-gray-600 font-semibold">
                      100 percent
                    </p>
                  </button>
                </div>
              </section>
              {/* --------------------------custom size------------------------------- */}
              <section className="my-10">
                <div className="text-lg font-semibold mb-6">
                  3. Select the{" "}
                  <span className=" underline italic">Backing choice.</span>
                </div>
                <div>
                  {allOptions && (
                    <PatchSlider
                      items={allOptions?.backings?.map((item) => {
                        return {
                          title: item.title,
                          image: item.image,
                          price: item.price,
                          slug: item.slug,
                        };
                      })}
                      mobileDropdown={true} // false = swipe on mobile
                      onSelect={(item) =>
                        formik.setFieldValue("backing", item.slug)
                      }
                    />
                  )}
                </div>
              </section>
              {/* --------------------------border type------------------------------- */}
              <section className="my-10">
                <div className="text-lg font-semibold mb-6">
                  4. Select the{" "}
                  <span className=" underline italic">Border type.</span>
                </div>
                <div>
                  {allOptions && (
                    <PatchSlider
                      items={allOptions?.borders?.map((item) => {
                        return {
                          title: item.title,
                          image: item.image,
                          price: item.price,
                          slug: item.slug,
                        };
                      })}
                      mobileDropdown={true} // false = swipe on mobile
                      onSelect={(item) =>
                        formik.setFieldValue("border", item.slug)
                      }
                    />
                  )}
                </div>
              </section>
              {/* --------------------------dimension type------------------------------- */}
              <section className="my-10">
                <div className="text-lg font-semibold mb-6">
                  5. Select the{" "}
                  <span className=" underline italic">Dimension.</span>
                </div>
                <div className="flex gap-6 items-end">
                  <CustomInput
                    placeholder="Width"
                    type="number"
                    name="width"
                    value={formik.values.width}
                    onChange={formik.handleChange}
                  />
                  <CustomInput
                    placeholder="Height"
                    type="number"
                    name="height"
                    value={formik.values.height}
                    onChange={formik.handleChange}
                  />
                </div>
              </section>
              {/* --------------------------quantity------------------------------- */}
              <section className="my-10">
                <div className="text-lg font-semibold mb-6">
                  6. Select the{" "}
                  <span className=" underline italic">Quantity.</span>
                </div>
                <div>
                  <CustomDropDown
                    className="w-50"
                    options={quantityOptions}
                    placeholder="Select Quantity"
                    name="quantity"
                    value={formik.values.quantity}
                    onChange={formik.handleChange}
                  />
                </div>
              </section>
              {/* --------------------------image upload------------------------------- */}
              <section className="my-10">
                <div className="text-lg font-semibold mb-6">
                  7. Upload your{" "}
                  <span className=" underline italic">Design Image.</span>
                </div>
                <div>
                  <SingleImageUploader
                    value={formik.values.designImage}
                    onChange={(image) =>
                      formik.setFieldValue("designImage", image)
                    }
                  />
                </div>
              </section>
              {/* --------------------------additional comments------------------------------- */}
              <section className="my-10">
                <div className="text-lg font-semibold mb-6">
                  8. Additional{" "}
                  <span className=" underline italic">Comments.</span>
                </div>
                <div>
                  <CustomInput
                    placeholder="Enter any additional comments or special requests..."
                    type="textarea"
                    name="comments"
                    value={formik.values.comments}
                    onChange={formik.handleChange}
                  />
                </div>
              </section>
              {/* --------------------------submit button------------------------------- */}
              <section className="my-10">
                <div className="flex justify-end">
                  <CustomButton>Submit Order</CustomButton>
                </div>
              </section>
            </div>
          </div>
          {/* right side */}
        </form>
      )}
    </Formik>
  );
}
