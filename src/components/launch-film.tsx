"use client";
import { useEffect, useRef } from "react";

export default function LaunchFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const phone = matchMedia("(max-width: 700px)");
    let visible = false;
    let shopping = false;
    function panel(e: Event) {
      shopping = (e as CustomEvent<boolean>).detail;
      sync();
    }
    function sync() {
      const path = phone.matches ? "/launch-phone" : "/launch-wide";
      video.poster = path + ".webp";
      if (motion.matches) {
        video.pause();
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        return;
      }
      if (!visible || document.hidden || shopping) {
        video.pause();
        return;
      }
      if (video.getAttribute("src") !== path + ".mp4")
        video.src = path + ".mp4";
      video.muted = true;
      video.play().catch(() => {
        /* Keep the opening poster if autoplay is blocked. */
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    sync();
    document.addEventListener("navi:panel", panel);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    phone.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      video.pause();
      document.removeEventListener("navi:panel", panel);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      phone.removeEventListener("change", sync);
    };
  }, []);
  return (
    <figure id="film">
      <video
        ref={ref}
        autoPlay
        muted
        playsInline
        loop
        disablePictureInPicture
        disableRemotePlayback
        preload="none"
        aria-label="Launch film"
        aria-describedby="story"
      />
      <figcaption id="story" className="sr-only">
        A hiker asks which jacket will keep them dry. Navi recommends the Alpine
        Shell for its waterproof fabric and sealed seams, and shows its $189
        product card.
      </figcaption>
    </figure>
  );
}
