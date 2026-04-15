import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { Toaster } from "react-hot-toast";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GalenRx",
  description:
    "Integrated Pharmacy Inventory Management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <ThemeProvider />

        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: "14px",
              padding: "14px",
              background: "#0f172a",
              color: "#fff",
            },
          }}
        />

        {children}
      </body>
    </html>
  );
}