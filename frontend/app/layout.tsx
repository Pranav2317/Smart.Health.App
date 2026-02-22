import "./globals.css";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { AppShell } from "../components/AppShell";
import { ToastProvider } from "../components/ui/toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "CalQulate",
  description: "Smart food insights from your grocery cart.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <ToastProvider>
          <AppShell>{children}</AppShell>
        </ToastProvider>
      </body>
    </html>
  );
}
