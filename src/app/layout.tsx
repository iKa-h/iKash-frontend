import type { Metadata } from "next";
import "./globals.css";
import { NotificationProvider } from "@/features/notifications";
import { CookieConsentBanner } from "./components/CookieConsentBanner";
import { UserProvider } from "../features/user/presentation/context/UserContext";
import { WalletProvider, WrongNetworkBanner } from "../features/wallet";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { QueryProvider } from "./providers/QueryProvider";

// Design-system fonts (see src/app/globals.css → @theme):
// sans = Plus Jakarta Sans · display = Space Grotesk · mono = JetBrains Mono
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-grotesk',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const fontVariables = [
  spaceGrotesk.variable,
  plusJakartaSans.variable,
  jetbrainsMono.variable,
].join(' ');

export const metadata: Metadata = {
  title: "iKash",
  description: "We bridge the gap between traditional finance and Stellar’s liquidity to drive sustainable, real-world adoption.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={fontVariables}>
        <QueryProvider>
          <NotificationProvider>
            <UserProvider>
              <WalletProvider>
                <WrongNetworkBanner />
                {children}
                <CookieConsentBanner />
              </WalletProvider>
            </UserProvider>
          </NotificationProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
