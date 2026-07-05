import { TIMELINE_ITEMS } from "@/lib/config";

export default function TimelineSection() {
  return (
    <section className="py-20 px-6 bg-ivory">
      <div className="max-w-section mx-auto">
        <p className="reveal-fade font-body text-eyebrow font-medium text-gold mb-10 text-center">
          ✦ الدعوة ✦
        </p>

        <div className="flex flex-col">
          {TIMELINE_ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`reveal-left delay-${(i + 1) * 100} flex gap-4`}
            >
              {/* Dot + line column */}
              <div className="flex flex-col items-center">
                <div className="tl-dot" />
                {!item.isLast && <div className="tl-line" />}
              </div>

              {/* Content */}
              <div className={item.isLast ? "pb-2" : "pb-8"}>
                <p className="font-display text-base font-semibold text-charcoal mb-[0.2rem]">
                  {item.title}
                </p>
                <p className="font-body text-[0.8rem] text-charcoal/55">
                  {item.time}
                </p>
                {item.location && (
                  <p className="font-body text-[0.72rem] text-sage mt-[0.2rem]">
                    {item.location}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
