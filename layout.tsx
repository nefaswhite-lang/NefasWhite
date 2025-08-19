
export const metadata = {
  title: 'Nefas White — MENA Wholesale',
  description: 'All-White Snus, Made in Norway — B2B for the Middle East',
}

import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
