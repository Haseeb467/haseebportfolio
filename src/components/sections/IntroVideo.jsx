"use client";

import { useRef } from "react";
import CompactIntro from "@/components/intro-video/CompactIntro";

export default function IntroVideo() {
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="intro"
      aria-labelledby="intro-heading"
      className="border-b-8 border-brutalist-black bg-brutalist-white px-4 md:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1400px]">
        <CompactIntro
          sectionRef={sectionRef}
          src="/introvideo/Haseeb_Intro_60s.mp4"
          poster="/introvideo/Haseeb_Intro_Poster.jpg"
        />
      </div>
    </section>
  );
}
