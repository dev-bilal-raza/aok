"use client";

import { useRef, useState, type MouseEvent } from "react";

const SRC = "/videos/campus-tour.mp4";

export function CampusVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  function start(event: MouseEvent) {
    const element = video.current;
    // Let people open the video in a new tab if they ask to.
    if (!element || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setStarted(true);
    setFailed(false);
    if (element.error) element.load();
    element.focus();
    // If the browser blocks playback, the controls are now visible. Load errors go to onError.
    element.play().catch(() => {});
  }

  function fail() {
    setStarted(false);
    setFailed(true);
  }

  return (
    <div>
      <div className="campus-video">
        {/* preload="none" keeps the 6 MB file off visitors' mobile data until they press play. */}
        <video ref={video} src={SRC} poster="/images/campus-tour-poster.jpg" preload="none" controls={started} playsInline tabIndex={started ? 0 : -1} onError={fail} aria-label="Tour of the Art of Freelancing campus, with on-screen captions" />
        {/* A link, so the video still opens without JavaScript. */}
        {!started && <a className="button" href={SRC} onClick={start}><span aria-hidden="true">▶&#xFE0E;</span> Watch the tour (36 sec)</a>}
      </div>
      <p className="video-error" role="status">{failed && "The video did not load. Check your connection and try again."}</p>
    </div>
  );
}
