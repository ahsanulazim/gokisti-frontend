import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";

const hindsiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gokisti",
  icons: {
    icon: "/favicon.svg",
  },
  description:
    "Gokisti offers personal loans from BDT 10000 to 100000, flexible terms and funds sent as early as the next business day",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hindsiliguri.variable} font-hind-siliguri h-full antialiased`}
      data-theme="light"
    >
      <body className="">{children}</body>
    </html>
  );
}
