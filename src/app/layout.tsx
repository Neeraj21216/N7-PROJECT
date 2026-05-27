import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "N7 – The New Foundation of Modern Banking",
  description:
    "N7 drives innovation and growth, providing seamless customer experience and operational excellence for financial institutions.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
