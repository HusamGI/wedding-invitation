"use client";

import dynamic from "next/dynamic";
import { WEDDING_CONFIG } from "@/lib/config";

const Countdown = dynamic(() => import("./Countdown"), { ssr: false });

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 relative overflow-hidden bg-cream">
      <div className="arabesque-bg" />

      <div className="relative z-10 w-full max-w-section mx-auto">
        {/* Eyebrow */}
        <p className="reveal-fade font-body text-eyebrow font-medium text-gold mb-7">
          ✦ زواج ✦
        </p>

        {/* Names */}
        <h1 className="font-display leading-none text-charcoal mb-2">
          <span className="reveal-up delay-100 block text-[clamp(3rem,13vw,4.2rem)] font-bold">
            {WEDDING_CONFIG.groom}
          </span>
          <span className="reveal-scale delay-200 block text-lg font-medium text-gold my-[0.4rem]">
            و
          </span>
          <span className="reveal-up delay-300 block text-[clamp(3rem,13vw,4.2rem)] font-bold">
            {WEDDING_CONFIG.bride}
          </span>
        </h1>

        {/* Ornament divider */}
        <div className="ornament-line reveal-fade delay-400 font-body text-[0.7rem] my-7">
          و ذلك بتاريخ
        </div>

        {/* Date & location */}
        <p className="reveal-fade delay-500 font-body text-sm text-charcoal/65 mb-[0.3rem]">
          {WEDDING_CONFIG.dateDisplay} · {WEDDING_CONFIG.year}
        </p>
        <p className="reveal-fade delay-600 font-body text-sm text-charcoal/65 mb-9">
          {WEDDING_CONFIG.location}
        </p>

        {/* Countdown */}
        <div className="reveal-up delay-700">
          <Countdown targetDate={WEDDING_CONFIG.date} />
        </div>
      </div>
    </section>
  );
}
