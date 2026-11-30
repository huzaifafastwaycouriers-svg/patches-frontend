"use client";
import "react-accessible-accordion/dist/fancy-example.css";
import CustomButton from "../../../shared/components/CustomButton";

export default function page() {
  return (
    <div>
      <section className="bg-black text-white">
        <div className="mx-auto max-w-[1440px] lg:px-6 px-4 py-16">
          <h1 className="text-xl md:text-4xl font-bold md:text-5xl">
            Refund Policy
          </h1>

          <p className="mt-2 md:mt-5 max-w-[1440px] text-sm md:text-lg leading-4 md:leading-8 text-gray-300">
            policy that you have a clear understanding of the process. Our
            refund policy is designed to be fair and transparent, ensuring
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-[1440px] lg:px-6 px-4 py-16 mx-auto">
        <div className="md:col-span-2 flex flex-col space-y-4 text-sm leading-6 md:text-lg md:leading-8">
          <p>
            We only accept refunds when the issue is caused by a mistake or
            error on our part. You may be eligible for a complete refund or
            replacement.
          </p>
          <p>
            If you change your mind, provide incorrect details, or simply wish
            to replace your order for any other reason unrelated to an error on
            our part, we can offer a replacement at an additional{" "}
            <b>shipping cost,</b>
            which will be paid by the customer,{" "}
            <b>excluding Woven, PVC, and Leather products</b> .
          </p>
          <p>
            Please make sure to carefully review your order details before
            placing your order, especially for custom-made products.
          </p>
        </div>
      </div>
    </div>
  );
}
