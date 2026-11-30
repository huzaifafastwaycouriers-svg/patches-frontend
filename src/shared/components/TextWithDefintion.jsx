import React from "react";

export default function TextWithDefintion({ title, para }) {
  return (
    <div>
      <h3 className="text-sm lg:text-xl font-semibold text-black ">{title}</h3>
      <p className="mt-2 text-[12px] lg:text-base text-gray-600">{para}</p>
    </div>
  );
}
