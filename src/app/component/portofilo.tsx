"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, X } from "lucide-react";
import { portfolio } from "../data/portofolio";
import { useOpenPorto } from "../hooks/use-revele-animate-condion";
import { ScrambleText } from "./ui/scrumble-text";

type PortofiloProps = {
  projectRef: React.RefObject<HTMLElement | null>;
};

/*
 * Panel Work: daftar proyek ala "index" studio desain.
 * Dibuka lewat klik (WORK / Recent Work), animasinya di use-home-animate.ts.
 * Scroll di dalam daftar hanya menggulir daftar, tidak tembus ke beranda.
 *
 * Desktop (ada kursor) : hover baris → preview video mengikuti kursor, klik → buka website
 * HP (layar sentuh)    : ketuk baris → video terbuka di bawah baris + link website
 */

const getStack = (p: (typeof portfolio)[0]) =>
  p.description.find((d) => d.name === "TECHSTACK")?.value ?? "";
const getAuthor = (p: (typeof portfolio)[0]) => p.description[0]?.value ?? "";
const pad = (n: number) => String(n).padStart(2, "0");

const Portofilo = ({ projectRef }: PortofiloProps) => {
  const { setOpen } = useOpenPorto();
  const [active, setActive] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(true);
  const preview = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  // tooltip teks penuh untuk kolom stack yang terpotong (elipsis)
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(
    null,
  );

  const showTip = (e: React.MouseEvent<HTMLElement>, text: string) => {
    const el = e.currentTarget;
    const panel = projectRef.current;
    // hanya kalau teksnya benar-benar terpotong
    if (!panel || el.scrollWidth <= el.clientWidth) return;
    const r = el.getBoundingClientRect();
    const p = panel.getBoundingClientRect();
    setTip({ text, x: r.left - p.left, y: r.top - p.top });
  };

  // apakah perangkat punya kursor (desktop) atau layar sentuh (HP/tablet)
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // posisi preview di samping kursor, relatif terhadap panel ini
  const previewPos = (e: { clientX: number; clientY: number }) => {
    const rect = projectRef.current!.getBoundingClientRect();
    const height = preview.current?.offsetHeight ?? 0;
    return {
      x: e.clientX - rect.left + 24,
      y: e.clientY - rect.top - height / 2,
    };
  };

  // preview mengikuti kursor dengan sedikit jeda supaya terasa halus
  useEffect(() => {
    const panel = projectRef.current;
    const box = preview.current;
    if (!panel || !box || !canHover) return;

    const moveX = gsap.quickTo(box, "x", { duration: 0.5, ease: "power3.out" });
    const moveY = gsap.quickTo(box, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const { x, y } = previewPos(e);
      moveX(x);
      moveY(y);
    };
    panel.addEventListener("mousemove", onMove);
    return () => panel.removeEventListener("mousemove", onMove);
  }, [projectRef, canHover]);

  // hanya video proyek aktif yang diputar
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });

    if (canHover && preview.current) {
      gsap.to(preview.current, {
        scale: active === null ? 0.6 : 1,
        autoAlpha: active === null ? 0 : 1,
        duration: 0.4,
        ease: "power3.out",
      });
    }
  }, [active, canHover]);

  // HP: detail yang baru dibuka "tumbuh" dari tinggi 0, lalu digeser supaya terlihat penuh
  useEffect(() => {
    if (canHover || active === null) return;
    const detail = list.current?.querySelector<HTMLElement>("[data-detail]");
    if (!detail) return;

    gsap.from(detail, {
      height: 0,
      opacity: 0,
      duration: 0.5,
      ease: "power3.out",
      onComplete: () => {
        // kalau bagian bawah baris terpotong, gulir daftar secukupnya
        const ul = list.current;
        const li = detail.closest("li");
        if (!ul || !li) return;
        const hidden =
          li.getBoundingClientRect().bottom - ul.getBoundingClientRect().bottom;
        if (hidden > 0) ul.scrollBy({ top: hidden + 8, behavior: "smooth" });
      },
    });
  }, [active, canHover]);

  const handleRowClick = (index: number) => {
    if (canHover) {
      window.open(
        portfolio[index].website.link,
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    // HP: tutup detail yang sedang terbuka dengan animasi dulu, baru ganti
    const next = active === index ? null : index;
    const openDetail =
      list.current?.querySelector<HTMLElement>("[data-detail]");
    if (!openDetail) return setActive(next);

    gsap.to(openDetail, {
      height: 0,
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => setActive(next),
    });
  };

  const handleClose = () => {
    setActive(null);
    setTip(null);
    setOpen(false);
  };

  return (
    <section
      id="work"
      ref={projectRef}
      // tersembunyi sampai dibuka (lihat use-home-animate.ts)
      style={{ opacity: 0, visibility: "hidden" }}
      className="GT-america z-90 bg-(--bg-background) fixed inset-3 flex flex-col overflow-hidden rounded-xl px-5 pb-6 pt-20 md:px-12 md:pb-10 md:pt-24"
    >
      {/* judul section */}
      <header className="text-label border-current/30 flex items-end justify-between border-b pb-3 tracking-widest">
        <ScrambleText text="SELECTED WORK" />
        <span>({pad(portfolio.length)})</span>
      </header>

      {/*
        Daftar proyek, bisa digulir sendiri kalau tidak muat.
        - data-lenis-prevent : smooth scroll halaman tidak ikut campur
        - overscroll-contain : sampai ujung daftar, scroll tidak tembus keluar
      */}
      <ul
        ref={list}
        data-lenis-prevent
        className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, black 12px, black calc(100% - 24px), transparent)",
        }}
        onMouseLeave={() => canHover && setActive(null)}
        onScroll={() => setTip(null)}
      >
        {portfolio.map((project, i) => {
          const isActive = active === i;
          const dimmed = canHover && active !== null && !isActive;

          return (
            <li
              key={project.website.link}
              className="border-current/20 border-b"
            >
              <button
                onClick={() => handleRowClick(i)}
                onMouseEnter={(e) => {
                  if (!canHover) return;
                  // baru muncul: langsung taruh di kursor, jangan meluncur dari pojok
                  if (active === null && preview.current) {
                    gsap.set(preview.current, previewPos(e));
                  }
                  setActive(i);
                }}
                className={`group grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-5 text-left transition-opacity duration-300 md:grid-cols-[4rem_1fr_13rem_13rem_2rem] md:gap-6 md:py-7 ${
                  dimmed ? "opacity-30" : "opacity-100"
                }`}
              >
                <span className="text-label opacity-60">{pad(i + 1)}</span>

                <span className="GT-america-thin text-title uppercase leading-none transition-transform duration-500 ease-out group-hover:translate-x-3">
                  {project.project_web}
                </span>

                <span className="text-label hidden truncate opacity-70 md:block">
                  {project.website.name}
                </span>
                <span
                  onMouseEnter={(e) => showTip(e, getStack(project))}
                  onMouseLeave={() => setTip(null)}
                  className="text-label hidden truncate opacity-70 md:block"
                >
                  {getStack(project)}
                </span>

                <ArrowUpRight
                  className={`size-5 transition-transform duration-500 md:size-6 ${
                    isActive ? "rotate-45" : "group-hover:rotate-45"
                  }`}
                />
              </button>

              {/* HP: detail terbuka di bawah baris */}
              {!canHover && isActive && (
                <div data-detail className="overflow-hidden">
                  <div className="text-label space-y-3 pb-5">
                    <video
                      ref={(el) => {
                        videos.current[i] = el;
                      }}
                      src={"/videos/" + project.video}
                      muted
                      loop
                      playsInline
                      className="aspect-video w-full rounded-md object-cover"
                    />
                    <div className="flex justify-between gap-4 opacity-80">
                      <span>{getStack(project)}</span>
                      <span>{getAuthor(project)}</span>
                    </div>
                    <a
                      href={project.website.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline"
                    >
                      {project.website.name} <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* Desktop: preview video yang mengikuti kursor */}
      {canHover && (
        <div
          ref={preview}
          style={{ opacity: 0, visibility: "hidden" }}
          className="pointer-events-none absolute left-0 top-0 z-10 aspect-video w-[min(26rem,32vw)] overflow-hidden rounded-lg shadow-2xl"
        >
          {portfolio.map((project, i) => (
            <video
              key={project.website.link}
              ref={(el) => {
                videos.current[i] = el;
              }}
              src={"/videos/" + project.video}
              muted
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
                active === i ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      )}

      {/*
        Tooltip stack: di luar <ul> supaya tidak terpotong oleh scroll & mask daftar.
        Posisinya tepat di atas teks yang di-hover.
      */}
      {tip && (
        <div
          role="tooltip"
          style={{ left: tip.x, top: tip.y }}
          className="card-info text-caption pointer-events-none absolute z-20 max-w-[20rem] -translate-y-[calc(100%+0.5rem)] rounded-md px-3 py-2 uppercase tracking-wider shadow-lg"
        >
          {tip.text}
        </div>
      )}

      {/* footer: pengarang proyek aktif + tombol tutup */}
      <footer className="text-label mt-4 flex items-center justify-between gap-4 tracking-widest">
        <span className="min-w-0 opacity-60">
          {active !== null
            ? `BY ${getAuthor(portfolio[active])}`
            : canHover
              ? "HOVER A PROJECT"
              : "TAP A PROJECT"}
        </span>
        <button
          onClick={handleClose}
          className="flex shrink-0 cursor-pointer items-center gap-2 tracking-widest"
        >
          <span className="hidden sm:inline">CLOSE</span>
          <span className="border-primary grid size-10 place-content-center rounded-full border md:size-12">
            <X aria-label="Close" className="size-4 stroke-1" />
          </span>
        </button>
      </footer>
    </section>
  );
};

export default Portofilo;
