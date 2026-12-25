"use client";

import { useRef, useState } from "react";

export function CampusVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function start() {
    setStarted(true);
    video.current?.focus();
    // If the browser refuses to play, the visible controls let the visitor try again.
    video.current?.play().catch(() => {});
  }

  return (
    <div className="campus-video">
      {/* preload="none" keeps the 6 MB file off visitors' mobile data until they press play. */}
      <video ref={video} src="/videos/campus-tour.mp4" poster="/images/campus-tour-poster.jpg" preload="none" controls={started} playsInline tabIndex={started ? 0 : -1} aria-label="Tour of the Art of Freelancing campus, with on-screen captions" />
      {!started && <button className="button" type="button" onClick={start}><span aria-hidden="true">▶&#xFE0E;</span> Watch the tour (36 sec)</button>}
    </div>
  );
}
