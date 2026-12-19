import type { Metadata } from "next";
import "./globals.css";
import "../styles/theme.css";
import "../styles/base.css";
import "../styles/navigation.css";
import "../styles/sections.css";
import "../styles/responsive.css";

export const metadata: Metadata = {
  title: "Shohag Faraji | Data Engineer",
  description:
    "Shohag Faraji is a data engineer working with enterprise data warehousing, SQL, Python, Apache Airflow, and Teradata.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
