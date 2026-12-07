import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Studio",
  description:
    "Learn about Timeliners Kolkata in Baguiati: our story-first editing philosophy, 10-bit color grading pipeline, sound design, and post-production workflow.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
