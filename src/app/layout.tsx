import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenSeed Cards - Trình Thiết Kế Thiệp Gieo Hạt AI Hữu Cơ",
  description: "Thiết kế thiệp cưới, sinh nhật, namecard từ bột giấy bã mía tự nhiên và hạt giống cây mầm nảy mầm sinh học bằng công nghệ AI tối tân.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Inter:wght@100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen bg-[#FAF7F0] text-dark-charcoal selection:bg-brand-green/20">
        {children}
      </body>
    </html>
  );
}
