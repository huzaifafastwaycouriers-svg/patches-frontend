export default function ChooseUsCard({ title, description, icon }) {
  return (
    <div className="flex gap-2">
      <div className="flex items-start">
        <span className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] text-xl md:text-2xl flex justify-center items-center bg-black text-white drop-shadow-4xl rounded-3xl">
          {icon}
        </span>
      </div>
      <div className="">
        <div className="text-[14px] md:text-lg font-semibold text-gray-800">
          {title}
        </div>
        <div className="text-[12px] md:text-[14px] text-justify">
          {description}
        </div>
      </div>
    </div>
  );
}
