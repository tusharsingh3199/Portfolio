import Image from "next/image";
import type { Metadata } from "next";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
import MotionEffects from "@/components/MotionEffects";
import "./globals.css";

const head = Chakra_Petch({ subsets: ["latin"], weight: ["400", "600"], variable: "--head" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });

export const metadata: Metadata = {
  title: "Tushar Singh | AI/ML, web & systems",
  description: "Tushar Singh builds AI/ML systems, web products, and the infrastructure around them. Explore projects in medical imaging, weather research, and agentic game AI.",
  metadataBase: new URL("https://eureka7.xyz"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${mono.variable}`}>
      <body>
        <div className="site-background" aria-hidden="true">
          <Image src="/assets/eureka7.png" alt="" fill priority sizes="100vw" />
        </div>
        <MotionEffects />
        {children}
      </body>
    </html>
  );
}
