import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Garbage Dealer | Junk Removal in South Jersey",
  description:
    "Fast, affordable junk removal serving Gloucester, Camden, and Salem Counties in South Jersey. Free estimates. We recycle and donate what we can.",
  openGraph: {
    title: "Garbage Dealer | Junk Removal in South Jersey",
    description:
      "Fast, affordable junk removal serving South Jersey. Free estimates.",
    siteName: "Garbage Dealer",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col" style={{ backgroundColor: "#0d1a0d" }}>
        {children}
      </body>
    </html>
  );
}
