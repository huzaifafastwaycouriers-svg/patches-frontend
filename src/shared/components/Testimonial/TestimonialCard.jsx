export default function TestimonialCard({ name, review }) {
  return (
    <div className="w-[360px] shrink-0 rounded-2xl bg-zinc-900 p-6 text-white">
      <div className="mb-3 text-yellow-400">★★★★★</div>

      <h3 className="font-semibold  text-base md:text-lg">{name}</h3>

      <p className="mt-4 text-sm md:text-base text-gray-300">{review}</p>
    </div>
  );
}
