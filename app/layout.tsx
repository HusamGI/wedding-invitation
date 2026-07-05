import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

export const theYearOfTheCamel = localFont({
  variable: "--font-the-year-of-the-camel",
  src: [
    {
      path: "./fonts/TheYearOfTheCamel-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/TheYearOfTheCamel-ExtraBold.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./fonts/TheYearOfTheCamel-ExtraLight.otf",
      weight: "200",
      style: "normal",
    },
    {
      path: "./fonts/TheYearOfTheCamel-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/TheYearOfTheCamel-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/TheYearOfTheCamel-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/TheYearOfTheCamel-Thin.otf",
      weight: "100",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "دعوة كريمة لزواج العباس و أمنة",
  description:
    "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ", // TODO: replace
  // TODO: add image
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`
          ${theYearOfTheCamel.variable}
          bg-black overflow-x-hidden
        `}
        style={{ fontFamily: "var(--font-the-year-of-the-camel), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
