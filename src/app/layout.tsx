import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vimu Web Studio | Websites That Grow Your Business",
  description: "Professional websites designed around your business. Vimu Web Studio, Sri Lanka."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
