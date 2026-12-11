"use client";
import Link from "next/link";
import { useRef } from "react";
import { portpfolio } from "@/app/data/portofolio";

const CardPorto = ({ data }: { data: (typeof portpfolio)[0] }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // video diputar saat kursor di atasnya
  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  const stop = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <div className="flex flex-col gap-3 p-3.5 md:gap-4 md:p-5">
      {/* info singkat */}
      <div className="flex items-start justify-between gap-4">
        {data.description.map((item, index) => (
          <p key={index} className="text-caption">
            <span className="opacity-70">{item.name}:</span>
            <span className="text-label block">{item.value}</span>
          </p>
        ))}
      </div>

      {/* preview video, rasio 16:9 di semua layar */}
      <Link
        href={data.website.link}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={play}
        onMouseLeave={stop}
        className="block"
      >
        <video
          ref={videoRef}
          src={"/videos/" + data.video}
          muted
          playsInline
          preload="metadata"
          className="aspect-video max-h-[50svh] w-full rounded-md object-cover"
        />
      </Link>

      <div className="text-label">
        <h3 className="opacity-70">WEBSITE:</h3>
        <Link
          href={data.website.link}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          {data.website.name}
        </Link>
      </div>
    </div>
  );
};

export default CardPorto;
