import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "نظام إدارة الحضور والانصراف", description: "إدارة العاملين والمشاريع والحضور والانصراف" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
