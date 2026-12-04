"use client";

import { useEffect, useRef, useState } from "react";
import { useStartupReady } from "@/components/StartupLoader";
import { getCalApi } from "@calcom/embed-react";

// Video public/ folder mein rakho aur yahan path set karo
const VIDEO_SRC = "/intro.mp4";
const THUMB_SRC = "/intro_thumb.webp";
// Splash fade hone ke kitni der baad popup aaye (ms)
const POPUP_DELAY = 1200;
// Ye dono CalButton.tsx wale hi hain
const CAL_NAMESPACE = "30min";
const CAL_LINK = "jitesh-singh-lnr2hv/30min";

export default function IntroVideo() {
  const [showTeaser, setShowTeaser] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { isReady } = useStartupReady();

  // Splash screen hatne ke baad popup dikhao
  useEffect(() => {
    if (!isReady) return;
    const timer = setTimeout(() => setShowTeaser(true), POPUP_DELAY);
    return () => clearTimeout(timer);
  }, [isReady]);

  // Popup/button ke bahar kahin bhi touch ya click ho to popup hata do
  useEffect(() => {
    if (!showTeaser) return;
    const dismiss = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setShowTeaser(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [showTeaser]);

  // Video khula ho to Escape se band ho aur peeche page scroll na ho
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const openVideo = () => {
    setShowTeaser(false);
    setHasEnded(false);
    setIsOpen(true);
  };

  const replayVideo = () => {
    setHasEnded(false);
    videoRef.current?.play();
  };

  // Video band karke Cal ka booking popup kholo
  const scheduleMeet = async () => {
    setIsOpen(false);
    const cal = await getCalApi({ namespace: CAL_NAMESPACE });
    cal("modal", {
      calLink: CAL_LINK,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
    });
  };

  return (
    <>
      <div
        ref={rootRef}
        className="fixed bottom-24 right-9 z-[60] flex flex-col items-end gap-3"
      >
        <div
          className={`absolute bottom-full right-0 mb-3 origin-bottom-right transition-all duration-500 ease-out motion-reduce:transition-none ${
            showTeaser
              ? "visible translate-y-0 scale-100 opacity-100"
              : "pointer-events-none invisible translate-y-4 scale-90 opacity-0"
          } w-56 rounded-2xl border border-white/15 bg-black p-2 text-white shadow-2xl sm:w-64`}
        >
          <button
            type="button"
            onClick={() => setShowTeaser(false)}
            aria-label="Popup band karo"
            className="cursor-pointer absolute -left-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-black text-sm text-white"
          >
            ×
          </button>

          <button
            type="button"
            onClick={openVideo}
            className="block w-full cursor-pointer text-left"
          >
            <span className="relative block aspect-video overflow-hidden rounded-xl bg-zinc-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={THUMB_SRC}
                alt="How we work video thumbnail"
                loading="lazy"
                decoding="async"
                className="pointer-events-none h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-900">
                  ▶
                </span>
              </span>
            </span>
            <span className="block px-1 pb-1 pt-2 text-sm font-medium">
              How we work
            </span>
          </button>

          {/* Button ki taraf point karne wala arrow */}
          <span className="absolute -bottom-[7px] right-[22px] h-3 w-3 rotate-45 border-b border-r border-white/15 bg-black" />
        </div>

        <button
          type="button"
          onClick={openVideo}
          aria-label="How we work video"
          className={`flex cursor-pointer items-center rounded-full text-sm font-medium text-white shadow-lg transition-all duration-500 ease-out hover:scale-105 motion-reduce:transition-none ${
            showTeaser
              ? "h-14 min-w-14 border border-white/20 bg-black px-[11px]"
              : "h-12 min-w-12 bg-white"
          }`}
        >
          <span
            className={`flex shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-500 ease-out motion-reduce:transition-none ${
              showTeaser ? "h-8 w-8 text-xs" : "h-12 w-12 text-lg"
            }`}
          >
            ▶
          </span>
          <span
            className={`overflow-hidden whitespace-nowrap transition-all duration-500 ease-out motion-reduce:transition-none ${
              showTeaser
                ? "max-w-40 pl-3 pr-2 opacity-100"
                : "max-w-0 opacity-0"
            }`}
          >
            How we work
          </span>
        </button>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="How we work video"
          data-lenis-prevent
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 hover:cursor-pointer"
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Video band karo"
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-zinc-900 hover:cursor-pointer"
            >
              ×
            </button>
            <div className="relative">
              <video
                ref={videoRef}
                src={VIDEO_SRC}
                poster={THUMB_SRC}
                preload="none"
                controls
                autoPlay
                playsInline
                onPlay={() => setHasEnded(false)}
                onEnded={() => setHasEnded(true)}
                className="max-h-[80vh] w-full rounded-xl bg-black hover:cursor-pointer"
              />

              {/* Video khatam hone par booking screen */}
              {hasEnded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center text-zinc-900 sm:gap-4">
                  <h2 className="text-xl font-semibold sm:text-4xl">
                    Your Business. Our Branding Expertise.
                  </h2>
                  <p className="max-w-md md:max-w-xl text-xs text-zinc-600 sm:text-base">
                    Starting a new idea or growing your business? Book your free
                    30-minute branding consultation and let's bring your vision
                    to life.
                  </p>
                  <button
                    type="button"
                    onClick={scheduleMeet}
                    className="cursor-pointer rounded-full bg-black px-5 py-2 text-sm font-medium text-white transition hover:scale-105 sm:mt-2 sm:px-7 sm:py-3 sm:text-base"
                  >
                    Book a free Expert Call
                  </button>
                  <button
                    type="button"
                    onClick={replayVideo}
                    className="cursor-pointer text-xs text-zinc-500 underline hover:text-zinc-900 sm:text-sm"
                  >
                    Watch again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
