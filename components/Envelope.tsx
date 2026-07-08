"use client";

import { spawnConfetti } from "@/lib/confetti";
import { useEffect, useRef, useState } from "react";

type EnvelopeProps = {
  children: React.ReactNode;
};

export default function Envelope({ children }: EnvelopeProps) {
  const [boxSize, setBoxSize] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const mainSectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const envelopeFrontRef = useRef<HTMLDivElement>(null);
  const envelopeBackRef = useRef<HTMLDivElement>(null);
  const [deviceType, setDeviceType] = useState<"mobile" | "desktop" | "">("");

  useEffect(() => {
    const handleResize = () => {
      const maxDimension = Math.max(window.innerWidth, window.innerHeight);
      setBoxSize(maxDimension);
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const handleDetectingDeviceType = () => {
      const userAgent =
        navigator.userAgent ||
        navigator.vendor ||
        (window as Window & { opera?: string }).opera ||
        "";
      const mobileRegex =
        /android|blackberry|iphone|ipad|ipod|opera mini|iemobile|wpdesktop/i;
      setDeviceType(mobileRegex.test(userAgent) ? "mobile" : "desktop");
    };
    handleDetectingDeviceType();

    // Cleanup event listener on unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      const revealingEnvelopeContentAnimation = setTimeout(() => {
        envelopeFrontRef.current?.classList.add("translate-y-full");
        envelopeBackRef.current?.classList.add("translate-y-full");
        setTimeout(() => {
          wrapperRef.current?.classList.remove("overflow-y-hidden");
          mainSectionRef.current?.classList.remove("scale-95");
          envelopeFrontRef.current?.classList.add("hidden");
          envelopeBackRef.current?.classList.add("hidden");

          setTimeout(() => spawnConfetti(), 400);
        }, 1000);
      }, 3500);
      return () => {
        clearTimeout(revealingEnvelopeContentAnimation);
      };
    }
  }, [isOpen]);

  // Prevent flash of unstyled content or layout shifts before window size is known
  if (boxSize === null) return null;

  return (
    <div
      ref={wrapperRef}
      className={`relative overflow-y-hidden overflow-x-hidden ${deviceType === "desktop" ? "h-dvh w-dvw" : "h-screen w-screen"}`}
    >
      <div
        className={`isolate absolute z-20 duration-1000 transition-transform group${isOpen ? " opening" : ""}`}
        ref={envelopeFrontRef}
        onClick={() => setIsOpen(true)}
      >
        <div
          className={`flex items-center transform-3d justify-center overflow-hidden relative ${deviceType === "desktop" ? "h-dvh w-dvw" : "h-screen w-screen"}`}
        >
          <div
            style={{
              width: `${boxSize}px`,
              height: `${boxSize}px`,
            }}
            className={`absolute left-5/6 bg-[#444d2c] bg-blend-multiply bg-[url('/wedding-invitation-build/smooth-stucco-wall.webp')] bg-size-[auto_800px] bg-repeat rounded-4xl rotate-45 shadow-[0px_0px_15px_5px_rgba(0,0,0,0.25)] border-white/5`}
          ></div>
          <div
            style={{
              width: `${boxSize}px`,
              height: `${boxSize}px`,
            }}
            className={`absolute right-5/6 bg-[#444d2c] bg-blend-multiply bg-[url('/wedding-invitation-build/smooth-stucco-wall.webp')] bg-size-[auto_800px] bg-repeat rounded-4xl rotate-45 shadow-[0px_0px_15px_5px_rgba(0,0,0,0.25)] border-white/5`}
          ></div>

          <div
            style={{
              width: `${boxSize}px`,
              height: `${boxSize}px`,
            }}
            className={`absolute top-[55%] sm:top-[50%] md:top-[55%] lg:top-[60%] bg-[#444d2c] bg-blend-multiply bg-[url('/wedding-invitation-build/smooth-stucco-wall.webp')] bg-size-[auto_800px] bg-repeat rounded-4xl rotate-45 shadow-[0px_0px_15px_5px_rgba(0,0,0,0.25)] border-white/5`}
          >
            <div className="absolute h-full w-full rounded-4xl bg-linear-to-t from-white/5 to-white/0"></div>
          </div>

          {/* FOLDING PART shadow-xl/30 */}
          <div
            className={
              "absolute transition-transform ease-in-out rotate-x-0 group-[.opening]:rotate-x-90 duration-3000 bottom-1/2"
            }
          >
            <div
              style={{
                width: `${boxSize}px`,
                height: `${boxSize}px`,
              }}
              className={`bg-[#444d2c] bg-blend-multiply bg-[url('/wedding-invitation-build/smooth-stucco-wall.webp')] bg-size-[auto_800px] bg-repeat rounded-4xl rotate-45 shadow-[0px_0px_15px_5px_rgba(0,0,0,0.25)] border-2 border-white/5 flex items-end justify-end relative`}
            >
              <div className="absolute h-full w-full rounded-4xl bg-linear-to-r from-white/15 to-white/0"></div>
              <div className={`-rotate-45 relative text-center mb-8 mr-8`}>
                <h1 className="text-8xl font-bold relative mb-6">عباس</h1>
                <h1 className="text-8xl font-bold relative">آمنة</h1>
                <p className="text-[12rem] font-thin absolute -top-16 left-1/2 -ml-9">
                  و
                </p>
              </div>
            </div>
          </div>
          {/* END - FOLDING PART */}
        </div>
      </div>
      <main
        ref={mainSectionRef}
        className="bg-ivory text-charcoal scale-95 transition-transform relative z-10"
      >
        {children}
      </main>
      <div
        ref={envelopeBackRef}
        className={`absolute top-0 transition-transform duration-1000 group-[:not(.overflow-y-hidden)]/envelope:top-full bg-[#242919] bg-blend-multiply bg-[url('/wedding-invitation-build/smooth-stucco-wall.webp')] bg-size-[auto_800px] bg-repeat ${deviceType === "desktop" ? "h-dvh w-dvw" : "h-screen w-screen"} overflow-hidden z-0`}
      />
    </div>
  );
}
