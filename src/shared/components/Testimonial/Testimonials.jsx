import TestimonialRow from "./TestimonialRow";

export default function Testimonials() {
  return (
    <section className="space-y-8 overflow-hidden bg-[#F75200] py-20">
      <div className="text-xl md:text-2xl xl:text-4xl font-semibold text-white text-center">
        Every purchase is a <span className="text-black italic">Story.</span>
      </div>
      {/* Left Moving */}
      <TestimonialRow />

      {/* Right Moving */}
      <TestimonialRow reverse />
    </section>
  );
}
