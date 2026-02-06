import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "@/styles/globals.css";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Parama Shopping | Modern Marketplace",
  description: "Your premium shopping destination with secure checkout and curated products",
  keywords: ["shopping", "marketplace", "ecommerce", "online store"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-surface-50 dark:bg-surface-900 text-surface-900 dark:text-surface-50 font-sans antialiased transition-colors duration-300">
        <ThemeProvider>
          <div className="min-h-screen bg-gradient-mesh-light">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
