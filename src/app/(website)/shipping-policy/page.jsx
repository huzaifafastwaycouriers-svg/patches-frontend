"use client";
import CustomButton from "../../../shared/components/CustomButton";

export default function page() {
  return (
    <div>
      <section className="bg-black text-white">
        <div className="mx-auto max-w-[1440px] lg:px-6 px-4 py-16">
          <h1 className="text-xl md:text-4xl font-bold md:text-5xl">
            Shipping Policy
          </h1>

          <p className="mt-2 md:mt-5 max-w-[1440px] text-sm md:text-lg leading-4 md:leading-8 text-gray-300">
            Please read our shipping policy below to understand our turnaround
            times, shipping methods, and other important information regarding
            your order.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-[1440px] lg:px-6 px-4 py-16 mx-auto">
        <div className="md:col-span-2 flex flex-col space-y-4 text-sm leading-6 md:text-lg md:leading-8">
          <h4 className="text-xl font-semibold">Turnaround Time</h4>

          <p>
            <strong>Production timeline</strong> begins after your design proof
            is approved. Once you approve the proof, production typically takes
            <strong> 4–5 business days</strong>.
          </p>

          <p>
            After production is completed, your order will be shipped using our
            <strong> Free Fast Delivery</strong>, which typically takes
            <strong> 5–7 business days</strong> to arrive.
          </p>

          <p>
            We are proud to provide{" "}
            <strong>Free Fast Delivery at no additional cost</strong> to our
            customers.
          </p>

          <h4 className="text-xl font-semibold pt-2">Shipping</h4>

          <p>
            <strong>Free Fast Delivery</strong>
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>
              <strong>Production:</strong> 4–5 business days after proof
              approval
            </li>
            <li>
              <strong>Delivery:</strong> 5–7 business days after production is
              completed
            </li>
            <li>
              <strong>Shipping Cost:</strong> FREE — no additional shipping
              charges
            </li>
          </ul>

          <p>
            Please note that production will only begin after the design proof
            has been approved. Make sure to carefully review and approve your
            proof to avoid any delays.
          </p>

          <h4 className="text-xl font-semibold pt-2">Proof Approval</h4>

          <p>
            Once your order is placed, we will provide you with a
            <strong> design proof for approval</strong>. Production will begin
            after you approve the proof.
          </p>

          <p>
            Please review all details carefully, including the design, text,
            colors, size, and other specifications, before giving your approval.
          </p>

          <h4 className="text-xl font-semibold pt-2">Tracking Numbers</h4>

          <p>
            Your tracking number will be provided to you by email once your
            order has been shipped. Please allow{" "}
            <strong>1–3 business days</strong> for the shipping company to
            activate or update the tracking information.
          </p>

          <p>
            If you do not receive your tracking number within 3 business days,
            please contact us with your{" "}
            <strong>name, email address, and order number</strong>, and we will
            be happy to assist you.
          </p>
        </div>
      </div>
    </div>
  );
}
