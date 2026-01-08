import type { Metadata } from "next";
import { Cinzel, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeToggle } from "@/components/theme-toggle";
import { ProfileCard } from "@/components/profile-card";
import { AuthButtons } from "@/components/auth-buttons";
import { Providers } from "@/components/providers";
import { auth } from "@/auth";

const cinzel = Cinzel({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Golden Roses - Stormfall League",
  description: "League management tool for Golden Roses in Stormfall: Age of War",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  const user = session?.user
    ? {
        username: session.user.name ?? session.user.email ?? "Player",
        level: session.user.level ?? 0,
        rank: session.user.rank ?? "—",
        avatarUrl: session.user.avatarUrl ?? undefined,
        notifications: session.user.notifications ?? 0,
      }
    : null;
  const isLoggedIn = Boolean(user);

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers session={session}>
          <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex h-16 items-center justify-between">
                <div className="flex items-center gap-8">
                  <h1 className="text-2xl font-bold font-heading tracking-wide">⚔️ Golden Roses</h1>
                  <div className="hidden md:flex gap-6">
                    {isLoggedIn && (
                      <a
                        href="/"
                        className="text-sm font-medium text-muted-foreground hover:text-foreground transition"
                      >
                        Dashboard
                      </a>
                    )}
                    <a
                      href="/members"
                      className="text-sm font-medium text-muted-foreground hover:text-foreground transition"
                    >
                      Members
                    </a>
                    <a
                      href="/stats"
                      className="text-sm font-medium text-muted-foreground hover:text-foreground transition"
                    >
                      Stats
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ProfileCard user={user} />
                  <ThemeToggle />
                  <AuthButtons />
                </div>
              </div>
            </div>
          </nav>

          <main className="mx-auto min-h-[calc(100vh-8rem)] max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>

          <footer className="border-t border-border bg-background mt-12">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              <p className="text-center text-sm text-muted-foreground">
                Golden Roses League Management | Stormfall: Age of War
              </p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
