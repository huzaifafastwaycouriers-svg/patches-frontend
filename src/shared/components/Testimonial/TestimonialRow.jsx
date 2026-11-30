import { testimonials } from "../../../mock-data/display-card-data";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialRow({ reverse = false }) {
  const data = [...testimonials, ...testimonials];

  return (
    <div className="overflow-hidden">
      <div
        className={`marquee ${reverse ? "marquee-reverse" : ""} flex gap-6 w-max`}
      >
        {data.map((item, index) => (
          <TestimonialCard
            key={index}
            name={item.name}
            review={item.review}
          />
        ))}
      </div>
    </div>
  );
}
