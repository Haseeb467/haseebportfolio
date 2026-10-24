"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { createVisibilityPlayback, PAUSE_VISIBILITY, PLAY_VISIBILITY } from "./visibilityPlayback.mjs";

export default function CompactIntro({ src, poster, sectionRef }) {
  const videoRef = useRef(null);
  const playbackRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const playback = createVisibilityPlayback(video, setAutoplayBlocked);
    playbackRef.current = playback;
    const observer = new IntersectionObserver(([entry]) => {
      playback.updateVisibility(entry.isIntersecting ? entry.intersectionRatio : 0);
    }, { threshold: [0, PAUSE_VISIBILITY, PLAY_VISIBILITY, 1] });

    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      playback.dispose();
      playbackRef.current = null;
    };
  }, [sectionRef]);

  const playVideo = () => {
    const video = videoRef.current;
    if (video.error) {
      setHasError(false);
      video.load();
    }
    void playbackRef.current?.play();
  };

  const togglePlayback = () => {
    if (videoRef.current.paused) playVideo();
    else playbackRef.current?.pause();
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (isMuted) {
      video.muted = false;
      if (video.volume === 0) video.volume = 1;
    } else {
      video.muted = true;
    }
    setIsMuted(video.muted || video.volume === 0);
  };

  const ActionIcon = isPlaying ? Pause : Play;
  const SoundIcon = isMuted ? VolumeX : Volume2;

  return (
    <div className="grid overflow-hidden rounded-2xl border-2 border-brutalist-black bg-brutalist-black text-brutalist-white md:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col items-start justify-center px-7 py-9 md:px-10 lg:px-14">
        <span className="mb-5 flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.2em] text-brutalist-white/70">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brutalist-yellow" />
          The developer. The story.
        </span>
        <h2 id="intro-heading" className="font-heading text-4xl font-black uppercase leading-[0.95] tracking-tighter sm:text-5xl lg:text-6xl">
          Beyond<br /><span className="text-brutalist-yellow">the code.</span>
        </h2>
        <p className="mt-5 max-w-sm text-base leading-relaxed text-brutalist-white/70">
          What I build, how I work, and what I can bring to your next project.
          All in one minute.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={togglePlayback}
            aria-controls="intro-video-player"
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-brutalist-yellow px-6 py-3 font-heading text-sm font-bold text-brutalist-black transition-colors hover:bg-brutalist-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brutalist-yellow motion-reduce:transition-none"
          >
            <ActionIcon aria-hidden="true" size={18} />
            {isPlaying ? "Pause intro" : "Play intro"}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-controls="intro-video-player"
            aria-label={isMuted ? "Turn intro sound on" : "Mute intro sound"}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brutalist-white/40 px-4 py-3 text-sm font-bold text-brutalist-white transition-colors hover:bg-brutalist-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brutalist-yellow motion-reduce:transition-none"
          >
            <SoundIcon aria-hidden="true" size={18} />
            {isMuted ? "Sound off" : "Sound on"}
          </button>
        </div>
        {autoplayBlocked && (
          <p role="status" className="mt-3 text-sm text-brutalist-white/70">Tap play to start the video.</p>
        )}
      </div>
      <div
        className="relative flex flex-col items-center justify-center overflow-hidden border-t border-brutalist-white/15 bg-brutalist-white/5 px-4 md:border-l md:border-t-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative w-full max-w-[220px] overflow-hidden rounded-xl border border-brutalist-white/25 bg-brutalist-black shadow-2xl md:max-w-[240px]">
          <video
            ref={videoRef}
            id="intro-video-player"
            src={src}
            poster={poster}
            width="1080"
            height="1920"
            muted={isMuted}
            playsInline
            controls
            preload="none"
            aria-label="Haseeb Maqsood introduction video"
            onPlay={() => {
              setIsPlaying(true);
              setAutoplayBlocked(false);
            }}
            onPause={() => {
              setIsPlaying(false);
              playbackRef.current?.cancelPendingPlayback();
            }}
            onEnded={() => setIsPlaying(false)}
            onVolumeChange={(event) => setIsMuted(event.currentTarget.muted || event.currentTarget.volume === 0)}
            onError={() => setHasError(true)}
            className="block aspect-[9/16] h-auto w-full object-contain focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brutalist-yellow"
          >
            Your browser does not support embedded video. <a href={src}>Open the video.</a>
          </video>
          {!isPlaying && !hasError && (
            <button
              type="button"
              onClick={playVideo}
              aria-label="Play introduction here"
              aria-controls="intro-video-player"
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brutalist-yellow text-brutalist-black shadow-xl transition-colors hover:bg-brutalist-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brutalist-white motion-reduce:transition-none"
            >
              <Play aria-hidden="true" className="ml-1" size={26} fill="currentColor" />
            </button>
          )}
        </div>
        {hasError && (
          <p role="alert" className="relative mt-4 max-w-xs text-center text-sm text-brutalist-white">
            The video could not load. <a href={src} className="text-brutalist-yellow underline">Open it directly.</a>
          </p>
        )}
      </div>
    </div>
  );
}
