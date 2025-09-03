import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Office JS Task Pane Demo",
  description: "Board Paper Optimization Plugin Demo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
