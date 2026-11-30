export default function SizeCard({ item }) {
  //   const { id, title, description, image, alt } = items;
  return (
    <div
      key={item.id}
      className={`relative flex flex-col justify-between bg-white rounded-2xl p-5 md:p-6 transition-all duration-200 ${
        item.isPopular
          ? "border-2 border-neutral-900 shadow-md"
          : "border border-neutral-200 shadow-sm hover:shadow-md"
      }`}
    >
      {/* "MOST POPULAR" Badge */}
      {item.isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 md:left-auto md:right-8 md:translate-x-0">
          <span className="bg-neutral-900 text-white text-[11px] font-bold tracking-wider px-3.5 py-1 rounded-md uppercase">
            Most Popular
          </span>
        </div>
      )}

      {/* Top Section */}
      <div>
        {/* Image Container */}
        <div className="relative w-full h-56 bg-neutral-50 rounded-xl overflow-hidden border border-neutral-100 flex items-center justify-center p-3">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        {/* Tag / Category */}
        <div className="mt-5">
          <span className="inline-block bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
            {item.tag}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3 text-lg font-bold text-neutral-900 tracking-tight">
          {item.title}
        </h3>

        {/* Description */}
        <p className="mt-2 text-xs leading-relaxed text-neutral-500">
          {item.description}
        </p>
      </div>

      {/* Bottom Section: Ideal For */}
      <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
        <span className="text-neutral-400">Ideal for:</span>
        <span className="font-semibold text-neutral-900 text-right">
          {item.idealFor}
        </span>
      </div>
    </div>
  );
}
