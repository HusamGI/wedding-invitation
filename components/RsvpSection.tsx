import { WEDDING_CONFIG } from "@/lib/config";

export default function RsvpSection() {
  const whatsappMessage = encodeURIComponent(
    `أؤكد حضوري لحفل زفاف ${WEDDING_CONFIG.bride} و${WEDDING_CONFIG.groom} 🌸`,
  );
  const whatsappUrl = `https://wa.me/${WEDDING_CONFIG.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="py-20 px-6 bg-charcoal text-ivory">
      <div className="max-w-section mx-auto text-center">
        <p className="reveal-fade font-body text-eyebrow font-medium text-gold mb-6">
          ✦ تأكيد الحضور ✦
        </p>

        <p className="reveal-up delay-200 font-display text-[2.4rem] font-bold leading-tight mb-4">
          حضوركم يشرفنا 🌸
        </p>
      </div>
    </section>
  );
}
