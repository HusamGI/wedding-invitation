export default function StorySection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden bg-ivory">
      <div className="arabesque-bg-circles" />

      <div className="relative z-10 w-full max-w-section mx-auto text-center flex flex-col items-center">
        {/* Eyebrow */}
        <p className="reveal-fade font-body text-eyebrow font-medium text-gold mb-7">
          ✦ دعوة كريمة ✦
        </p>

        {/* Quranic verse */}
        <p className="reveal-up delay-200 font-display text-[1.3rem] font-semibold text-charcoal leading-[1.8] mb-6">
          "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا
          لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً إِنَّ
          فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ"
        </p>

        {/* Gold hairline divider */}
        <div className="reveal-scale delay-300 gold-hairline mb-6" />

        {/* Body text */}
        <div className="reveal-fade delay-400 flex flex-row justify-center gap-12 mb-6">
          <div className="flex flex-col">
            <p>آل عبدالله جكسا</p>
            <p>و</p>
            <p>آل عبدالوهاب المكوك</p>
          </div>
          <div className="flex flex-col">
            <p>آل ابو سفن</p>
            <p>و</p>
            <p>آل ام سفن</p>
          </div>
        </div>
        <p className="reveal-fade delay-600 font-body text-sm text-charcoal/65 leading-loose mb-12">
          يتشرفون بدعوتكم لحضور زفاف ابنيهما
        </p>

        {/* Scroll cue */}
        <div className="reveal-fade delay-800 flex flex-col items-center gap-[0.4rem] opacity-45">
          <span className="font-body text-[0.7rem] text-charcoal/60">
            تفاصيل الدعوة{" "}
          </span>
          <div className="scroll-cue-gradient scroll-cue-line" />
        </div>
      </div>
    </section>
  );
}
