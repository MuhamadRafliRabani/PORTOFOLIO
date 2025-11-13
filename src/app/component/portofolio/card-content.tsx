"use client";
import Link from "next/link";
import Description from "./description";
import { useRef } from "react";
import { portpfolio } from "@/app/data/portofolio";

const CardContent = ({ data }: { data: (typeof portpfolio)[0] }) => {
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
    <div className="h-full w-full space-y-3 p-3.5">
      <div className="flex h-[11%] items-center justify-between text-xs">
        <Description descriptions={data.description} />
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
      <div className="h-[15%] pt-3 text-xs">
        <h3>WEBSITE:</h3>
        <Link
          href={data.website.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sx cursor-pointer underline"
        >
          {data.website.name}
        </Link>
      </div>
    </div>
  );
};

export default CardContent;
