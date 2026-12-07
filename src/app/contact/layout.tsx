import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Studio",
  description:
    "Contact Timeliners Kolkata via WhatsApp (+91 93303 46178), email, or visit our Baguiati editing studio by appointment.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
