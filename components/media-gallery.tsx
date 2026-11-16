"use client";

import { ArrowLeft, ArrowRight, Camera, Film, Play, Plus, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryMedia } from "@/lib/gallery";

const pageSize = 9;

export function MediaGallery({ media }: { media: GalleryMedia[] }) {
  const [type, setType] = useState<"photo" | "video">("photo");
  const [category, setCategory] = useState("All");
  const [limit, setLimit] = useState(pageSize);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [playbackError, setPlaybackError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const player = useRef<HTMLVideoElement>(null);
  const photoTab = useRef<HTMLButtonElement>(null);
  const videoTab = useRef<HTMLButtonElement>(null);
  const typedMedia = media.filter((item) => item.type === type);
  const categories = ["All", ...new Set(typedMedia.map((item) => item.category))];
  const filtered = typedMedia.filter((item) => category === "All" || item.category === category);
  const visible = filtered.slice(0, limit);
  const active = visible.find((item) => item.id === activeId);
  const activeIndex = visible.findIndex((item) => item.id === activeId);

  useEffect(() => {
    const modal = dialog.current;
    if (activeId && modal && !modal.open) modal.showModal();
    if (!activeId && modal?.open) modal.close();
    if (activeId && player.current) {
      // Start only after the modal is visible. Native controls remain available
      // if the browser requires a second user gesture for playback.
      player.current.load();
      void player.current.play().catch(() => {});
    }
  }, [activeId]);

  function changeType(next: "photo" | "video") {
    setType(next);
    setCategory("All");
    setLimit(pageSize);
  }

  function move(direction: number) {
    setActiveId(visible[(activeIndex + direction + visible.length) % visible.length].id);
  }

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-pad bg-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-brand">From the ring to the stands</p>
            <h2 id="gallery-title" className="section-title mt-3">The fight night gallery</h2>
          </div>
          <div role="tablist" aria-label="Media type" className="flex gap-1 rounded-xl bg-mist p-1.5" onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const next = event.key === "Home" ? "photo" : event.key === "End" ? "video" : type === "photo" ? "video" : "photo";
            changeType(next);
            (next === "photo" ? photoTab : videoTab).current?.focus();
          }}>
            {(["photo", "video"] as const).map((itemType) => {
              const Icon = itemType === "photo" ? Camera : Film;
              return <button key={itemType} ref={itemType === "photo" ? photoTab : videoTab} type="button" role="tab" id={`${itemType}-tab`} aria-selected={type === itemType} aria-controls="gallery-panel" tabIndex={type === itemType ? 0 : -1} onClick={() => changeType(itemType)} className={`flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors ${type === itemType ? "bg-ink text-white" : "text-neutral-600 hover:bg-white"}`}><Icon size={17} aria-hidden="true" />{itemType === "photo" ? "Photos" : "Videos"}<span className={`text-xs ${type === itemType ? "text-neutral-300" : "text-neutral-500"}`}>{media.filter((item) => item.type === itemType).length}</span></button>;
            })}
          </div>
        </div>
        <div role="group" aria-label={`${type === "photo" ? "Photo" : "Video"} categories`} className="mt-8 flex flex-wrap gap-2 border-t border-neutral-200 pt-6">
          {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setLimit(pageSize); }} className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${category === item ? "border-brand bg-brand text-white" : "border-neutral-200 bg-white text-neutral-600 hover:border-ink hover:text-ink"}`}>{item === "All" ? `All ${type === "photo" ? "photos" : "videos"}` : item}</button>)}
        </div>
        <div id="gallery-panel" role="tabpanel" aria-labelledby={`${type}-tab`} tabIndex={0} className="mt-6">
          <p role="status" className="mb-5 text-xs text-neutral-500">Showing {visible.length} of {filtered.length} {type === "photo" ? "photos" : "videos"}{category !== "All" ? ` · ${category}` : ""}</p>
          <div className={type === "photo" ? "columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
            {visible.map((item) => (
              <article key={item.id} className="mb-4 break-inside-avoid lg:mb-5">
                <button type="button" aria-haspopup="dialog" aria-label={`${item.type === "photo" ? "View photo" : "Play video"}: ${item.title}`} onClick={(event) => { opener.current = event.currentTarget; setPlaybackError(false); setActiveId(item.id); }} className={`group relative block w-full overflow-hidden rounded-xl bg-mist text-left ${item.type === "video" ? "aspect-video" : ""}`}>
                  {item.type === "photo" ? <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw" className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.025]" /> : <Image src={item.thumbnail} alt="" fill sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.025]" />}
                  {item.type === "video" ? <><span className="absolute inset-0 bg-ink/20 transition-colors group-hover:bg-ink/35" /><span className="absolute inset-0 grid place-items-center"><span className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-lg transition-transform group-hover:scale-105"><Play size={23} fill="currentColor" aria-hidden="true" /></span></span><span className="absolute bottom-3 left-3 rounded bg-ink/75 px-2.5 py-1.5 text-xs font-semibold text-white">Watch video</span></> : <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-ink/65 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><ZoomIn size={19} aria-hidden="true" /></span>}
                </button>
                {item.type === "video" && <h3 className="mt-3 text-base font-semibold">{item.title}</h3>}
              </article>
            ))}
          </div>
          {filtered.length === 0 && <p className="rounded-xl bg-mist p-8 text-center text-neutral-600">More {type === "photo" ? "photos" : "videos"} coming soon. Please choose another category.</p>}
          {visible.length < filtered.length && <div className="mt-8 flex justify-center"><button type="button" onClick={() => setLimit((current) => current + pageSize)} className="button border border-neutral-300 bg-white hover:border-ink hover:bg-mist"><Plus size={17} aria-hidden="true" />View More <span className="sr-only">{type === "photo" ? "photos" : "videos"}</span></button></div>}
        </div>
      </div>
      <dialog ref={dialog} aria-label={active ? active.title : "Gallery viewer"} onCancel={() => setActiveId(null)} onClose={() => { setActiveId(null); opener.current?.focus(); }} onClick={(event) => { if (event.target === event.currentTarget) setActiveId(null); }} onKeyDown={(event) => {
        if (active?.type === "photo" && (event.key === "ArrowLeft" || event.key === "ArrowRight")) { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); }
      }} className="fixed inset-0 m-auto max-h-[94dvh] w-[min(1100px,calc(100%-2rem))] max-w-none overflow-y-auto rounded-xl border border-white/15 bg-ink p-0 text-white shadow-2xl backdrop:bg-black/90">
        {active && <>
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-sm font-medium" id="media-title" aria-live="polite">{active.title}</p>
            <button type="button" autoFocus onClick={() => setActiveId(null)} aria-label="Close gallery viewer" className="icon-button border-white/30 hover:bg-white hover:text-ink"><X size={20} /></button>
          </div>
          {active.type === "photo" ? <div className="relative h-[min(68dvh,760px)]"><Image key={active.id} src={active.src} alt={active.alt} fill sizes="(min-width: 1100px) 1100px, 100vw" className="object-contain" /></div> : <div className="bg-black">
            <video ref={player} key={active.id} src={active.src} poster={active.thumbnail} controls autoPlay playsInline preload="auto" aria-label={active.title} onError={() => setPlaybackError(true)} className="aspect-video max-h-[70dvh] w-full">Your browser does not support embedded video.</video>
            {playbackError && <p role="alert" className="p-4 text-sm">This video could not be played. Please try again or <a href={active.src} className="underline">open the video directly</a>.</p>}
          </div>}
          <div className="flex min-h-16 items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-xs text-neutral-300">{active.type === "photo" ? "Photo" : "Video"} {activeIndex + 1} / {visible.length}</p>
            {active.type === "photo" && visible.length > 1 && <div className="flex gap-2"><button type="button" onClick={() => move(-1)} aria-label="Previous photo" className="icon-button border-white/30 hover:bg-white hover:text-ink"><ArrowLeft size={18} /></button><button type="button" onClick={() => move(1)} aria-label="Next photo" className="icon-button border-white/30 hover:bg-white hover:text-ink"><ArrowRight size={18} /></button></div>}
          </div>
        </>}
      </dialog>
    </section>
  );
}
