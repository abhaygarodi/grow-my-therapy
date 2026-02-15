import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Maya Reynolds, PsyD | Anxiety & Trauma Therapist in Santa Monica, CA",
  description:
    "Dr. Maya Reynolds is a licensed clinical psychologist in Santa Monica, CA specializing in anxiety therapy, trauma counseling (EMDR), and burnout treatment. Schedule a free consultation today.",
  keywords: [
    "therapist Santa Monica",
    "anxiety therapy Santa Monica CA",
    "trauma counseling Santa Monica",
    "EMDR therapist California",
    "burnout therapy Santa Monica",
    "psychologist Santa Monica CA",
    "Dr. Maya Reynolds",
    "CBT therapist",
    "clinical psychologist",
  ],
  openGraph: {
    title: "Dr. Maya Reynolds, PsyD | Anxiety & Trauma Therapist",
    description:
      "Licensed clinical psychologist in Santa Monica offering evidence-based therapy for anxiety, trauma, and burnout.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
