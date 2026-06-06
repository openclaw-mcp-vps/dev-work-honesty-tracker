import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevHonesty – Anonymous Developer Productivity Tracker",
  description: "Track your actual vs reported work hours anonymously. See how you compare to industry benchmarks. No BS, just data."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eb4ee4a9-5e22-4be6-a6db-a8c32b9c8dd8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
