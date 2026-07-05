import { WEDDING_CONFIG, VENUE_INFO } from "@/lib/config";

export default function VenueSection() {
  return (
    <section className="py-20 px-6 bg-cream">
      <div className="max-w-section mx-auto text-center">
        <p className="reveal-fade font-body text-eyebrow font-medium text-gold mb-8">
          ✦ الموقع ✦
        </p>

        {/* Map placeholder */}
        <div className="reveal-scale delay-200 relative rounded-map overflow-hidden mb-5 border border-gold/20 h-map map-placeholder">
          {/* Grid overlay */}
          <div className="absolute inset-0 map-grid" />
          {/* Pin + label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <svg width="30" height="38" viewBox="0 0 30 38" fill="none">
              <path
                d="M15 0C6.716 0 0 6.716 0 15c0 9.375 15 23 15 23S30 24.375 30 15C30 6.716 23.284 0 15 0z"
                fill="#C9A96E"
              />
              <circle cx="15" cy="15" r="5.5" fill="#FAF6F0" />
            </svg>
            <p className="font-display text-base font-semibold text-charcoal">
              {WEDDING_CONFIG.venue}
            </p>
            <p className="font-body text-xs text-charcoal/60">
              {WEDDING_CONFIG.location}
            </p>
          </div>
        </div>

        {/* Maps link */}
        <a
          className="reveal-fade delay-300 inline-block font-body text-[0.78rem] text-gold underline underline-offset-4"
          href={WEDDING_CONFIG.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          افتح في خرائط جوجل ←
        </a>

        {/* Info card */}
        <div className="reveal-up delay-400 mt-7 p-5 border border-gold/25 rounded-lg bg-ivory text-right">
          <p className="font-display text-[0.9rem] font-semibold text-charcoal mb-3">
            معلومات إضافية
          </p>
          <ul className="font-body text-xs text-charcoal/65 list-none flex flex-col gap-2 leading-relaxed">
            {VENUE_INFO.map((item, i) => (
              <li
                key={item.text}
                className={`reveal-right delay-${(i + 5) * 100}`}
              >
                {item.icon} {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
