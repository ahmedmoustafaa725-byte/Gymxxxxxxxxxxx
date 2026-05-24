import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/app/providers";


export const metadata: Metadata = {
  title: "NileFit AI Coach",
  description: "Free AI fitness coaching with personalized workouts, Egyptian meal planning, and chat calorie tracking."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
