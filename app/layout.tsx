import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "./_components/Nav";
import { DemoProvider } from "./_components/DemoProvider";

export const metadata: Metadata = {
  title: "Headache Tracker | Portfolio Demo",
  description: "A public, demo-data version of a private tracking and analysis application.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 font-sans">
        <DemoProvider><Nav />
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">{children}</main></DemoProvider>
      </body>
    </html>
  );
}
