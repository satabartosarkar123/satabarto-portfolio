import { scholarProfile } from "@/lib/publications";
import type { Metadata } from "next";
import { Geist, Italiana } from "next/font/google";
import { SanityLive } from "@/sanity/lib/live";
import "../globals.css";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";
import { AppSidebar } from "@/components/app-sidebar";
import { CosmicNav } from "@/components/cosmos/CosmicNav";
import { DisableDraftMode } from "@/components/DisableDraftMode";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const display = Italiana({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://satabartosarkar.vercel.app"),
  title: "Satabarto Sarkar — Machine Learning Researcher",
  description:
    "Portfolio of Satabarto Sarkar. Research in trustworthy machine learning, neuro-symbolic reasoning and spiking neural P systems.",
  authors: [
    { name: "Satabarto Sarkar", url: "https://satabartosarkar.vercel.app" },
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Satabarto Sarkar — Machine Learning Researcher",
    description:
      "Portfolio of Satabarto Sarkar. Research in trustworthy machine learning, neuro-symbolic reasoning and spiking neural P systems.",
    url: "https://satabartosarkar.vercel.app",
    siteName: "Satabarto Sarkar",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${display.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          forcedTheme="light"
          disableTransitionOnChange
        >
          <a className="skip" href="#content">
            Skip to content
          </a>
          <VisitorTracker />
          <SidebarProvider defaultOpen={false}>
            <div className="min-w-0 flex-1">
              <CosmicNav />
              <SidebarInset id="content" tabIndex={-1}>
                {children}
              </SidebarInset>
              <footer className="colophon">
                <a href="#top">Back to top ↑</a>
                <span>© Satabarto Sarkar</span>
                <a href="mailto:satabartosarkar005@gmail.com">Email</a>
                <a href={scholarProfile}>Google Scholar</a>
                <a href="https://orcid.org/0009-0002-6855-3616">ORCID</a>
                <a href="https://github.com/satabartosarkar123">GitHub</a>
                <a href="https://www.linkedin.com/in/satabarto-sarkar-5a5467331">
                  LinkedIn
                </a>
              </footer>
            </div>
            <AppSidebar side="right" />
          </SidebarProvider>

          {/* Sanity */}
          {(await draftMode()).isEnabled && (
            <>
              <SanityLive />
              <VisualEditing />
              <DisableDraftMode />
            </>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
