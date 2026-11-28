import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanya Omirin | Ijesa South",
  description: "Hon. Sanya Emmanuel Omirin — a stronger Ijesa South, together.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
