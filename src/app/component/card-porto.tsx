"use client";
import Link from "next/link";
import { useRef } from "react";
import { portpfolio } from "@/app/data/portofolio";

const CardPorto = ({ data }: { data: (typeof portpfolio)[0] }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleMouseEnter = () => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <div className="sm:p-4.5 h-full w-full space-y-3 p-3.5 sm:space-y-5">
      <div className="flex h-[11%] items-center justify-between text-xs">
        {data.description.map((item, index) => (
          <p key={index} className="opacity-70 sm:text-base">
            {item.name}:{" "}
            <span className="block text-[11px] sm:text-sm">{item.value}</span>
          </p>
        ))}
      </div>
      <Link
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        href={data.website.link}
        target="_blank"
        rel="noopener noreferrer"
        className="h-3/5 bg-fuchsia-500"
      >
        <video
          ref={videoRef}
          src={"/videos/" + data.video}
          muted
          preload="metadata"
          className="h-[65%] w-full rounded-md object-fill"
        />{" "}
      </Link>
      <div className="h-[15%] pt-3 text-xs sm:pt-4 sm:text-base">
        <h3>WEBSITE:</h3>
        <Link
          href={data.website.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sx cursor-pointer underline sm:text-sm"
        >
          {data.website.name}
        </Link>
      </div>
    </div>
  );
};

export default CardPorto;
