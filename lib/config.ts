export const WEDDING_CONFIG = {
  bride: "آمنة",
  groom: "العباس",
  date: new Date("2026-08-08T20:00:00"),
  dateDisplay: "السبت، الثامن من مارس",
  year: "٢٠٢٦",
  location: "برج النور ، المجاز ٣ ، الشارقة ، الإمارات العربية المتحدة",
  venue: "قصر النخيل",
  rsvpDeadline: "٢٠ يونيو ٢٠٢٦",
  whatsappNumber: "97412345678",
  contactNumber: "+974 1234 5678",
  mapsUrl: "https://maps.google.com",
} as const;

export const TIMELINE_ITEMS = [
  {
    title: "استقبال الضيوف",
    time: "٧:٠٠ مساءً",
    location: "أرضية الاستقبال — الطابق الأول",
    isLast: false,
  },
  {
    title: "حفل العقد",
    time: "٨:٠٠ مساءً",
    location: "القاعة الرئيسية — قصر النخيل",
    isLast: false,
  },
  {
    title: "العشاء والاحتفال",
    time: "٩:٣٠ مساءً",
    location: "حديقة القصر — الطابق الأرضي",
    isLast: false,
  },
  {
    title: "رفع الختام",
    time: "١٢:٠٠ منتصف الليل",
    location: "",
    isLast: true,
  },
] as const;

export const VENUE_INFO = [
  { icon: "🕌", text: "اللباس: الزي الرسمي أو العربي الأصيل" },
  { icon: "🌸", text: "للسيدات: قاعة مستقلة مخصصة" },
  { icon: "🚗", text: "مواقف سيارات مجانية داخل المجمع" },
  { icon: "📸", text: "التصوير مسموح به في المناطق المخصصة" },
] as const;

// Arabic numeral helpers
const AR_DIGITS: Record<string, string> = {
  "0": "٠",
  "1": "١",
  "2": "٢",
  "3": "٣",
  "4": "٤",
  "5": "٥",
  "6": "٦",
  "7": "٧",
  "8": "٨",
  "9": "٩",
};
export const toArabicNumerals = (n: number): string =>
  String(n)
    .padStart(2, "0")
    .replace(/[0-9]/g, (d) => AR_DIGITS[d]);
