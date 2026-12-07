import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing & Packages",
  description:
    "Transparent INR editing rates for Bengali & Non-Bengali Weddings with Priority Delivery, Instagram Reels, Corporate Events, and Commercial films.",
  alternates: { canonical: "/pricing" },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
