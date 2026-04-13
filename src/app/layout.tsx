import type { Metadata } from "next";
import { ThemeSwitcher } from "./_components/theme-switcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "Insurance Blog Network",
  description: "100 insurance blogs covering coverage, deductibles, premiums, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeSwitcher />
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );
}
