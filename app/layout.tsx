import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in with your email and password.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
