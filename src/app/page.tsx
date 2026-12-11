"use client";
import { useRef } from "react";
import CircleNav from "./component/circle-nav";
import LinkCardWork from "./component/link-card-work";
import Portofilo from "./component/portofilo";
import OptionColor from "./component/ui/option-color";
import MoodSelector from "./component/ui/loader";
import AnimateInformationCard from "./component/ui/animated-information-card";
import { useHomeAnimations } from "./hooks/use-home-animate";

function Home() {
  const projectRef = useRef<HTMLElement>(null);

  useHomeAnimations(projectRef);

  // Satu layar penuh, halaman tidak di-scroll.
  // Work dibuka sebagai panel di atas beranda lewat tombol WORK / Recent Work.
  return (
    <main className="relative h-svh w-full overflow-hidden">
      <section className="h-full">
        {/* pt = ruang untuk navbar yang fixed di atas */}
        <div className="flex h-full flex-col px-4 pb-4 pt-24 md:px-8 md:pb-8 md:pt-28">
          {/*
          Intro:
          - HP & tablet: di bawah globe, tepat di atas baris menu bawah
          - desktop (lg): di kiri, tengah layar
        */}
          <div className="introduce mb-8 mt-auto px-2 lg:my-auto lg:ps-8">
            <p className="text-lead max-w-[14em] text-balance uppercase tracking-wider">
              Hey there! Ready to craft an amazing digital experience with me?
              ✨
            </p>
          </div>

          {/* Baris bawah: recent work (kiri), navigasi lingkaran (kanan) */}
          <div className="relative flex items-end justify-between">
            <LinkCardWork />
            <CircleNav />
            <AnimateInformationCard />
          </div>
        </div>

        <MoodSelector />
      </section>

      <Portofilo projectRef={projectRef} />
      <OptionColor />
    </main>
  );
}

export default Home;
