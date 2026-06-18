import { ClerkProvider } from '@clerk/nextjs';
import { syncCurrentUser } from '@/lib/sync-user';
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next.js Premium Startup Boilerplate",
  description: "Created using the ultimate interactive Next.js stack generator CLI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body style={{ margin: 0, padding: 0 }}>
          <UserSync />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}

async function UserSync() {
  await syncCurrentUser();

  return null;
}
