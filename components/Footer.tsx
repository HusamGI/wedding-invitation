import { WEDDING_CONFIG } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-charcoal border-t border-ivory/8 text-center">
      <p className="reveal-scale font-display text-[1.6rem] font-bold text-gold mb-[0.3rem]">
        {WEDDING_CONFIG.groom} و {WEDDING_CONFIG.bride}
      </p>
      <p className="reveal-fade delay-200 font-body text-[0.7rem] text-ivory/30">
        ٨ مارس ٢٠٢٥ · {WEDDING_CONFIG.location}
      </p>
    </footer>
  );
}
