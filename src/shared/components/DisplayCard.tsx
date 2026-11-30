import Image from "next/image";
import Link from "next/link";
import { FaRegHeart } from "react-icons/fa";
import { FiExternalLink, FiEye } from "react-icons/fi";

interface AdCardProps {
  image: string;
  title: string;
  url: string;
  username: string;
  isPro: boolean;
  likes: number;
  views: number;
}

export default function DisplayCard({
  image,
  title,
  url,
  username,
  isPro,
  likes,
  views,
}: AdCardProps) {
  return (
    <div className="group flex w-[400px] cursor-pointer flex-col gap-2">
      <div className="relative w-[400px] h-[300px] bg-red-50 rounded-xl overflow-hidden">
        <div className="cursor-pointer absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-md bg-white ">
          <FiExternalLink size={16} />{" "}
        </div>
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      {/* -----------------------lower part----------------------- */}
      <div className="flex items-center justify-between rounded-lg bg-white px-4 py-3">
        {/* Left */}
        <div className="flex items-center gap-2">
          <div className="text-[14px] font-medium text-black">{username}</div>

          {isPro && (
            <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gray-700">
              PRO
            </span>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center gap-5 text-gray-500">
          <div className="flex items-center gap-1">
            <FaRegHeart className="text-[15px]" />
            <span className="text-sm font-medium text-gray-700">{likes}</span>
          </div>

          <div className="flex items-center gap-1">
            <FiEye className="text-[15px]" />
            <span className="text-sm font-medium text-gray-700">{views}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
