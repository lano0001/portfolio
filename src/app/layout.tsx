import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Portfolio – sort baggrund",
  description: "Portfolio uden diagonal baggrund",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
