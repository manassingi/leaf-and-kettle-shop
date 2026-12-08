import "./globals.css";

export const metadata = { title: "Leaf & Kettle: loose-leaf tea, delivered", description: "Small-batch Indian teas." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <a href="/" className="brand">Leaf &amp; Kettle</a>
          <nav>
            <a href="/pricing">Subscriptions</a>
            <a href="/about">Our story</a>
            <a href="/dashboard">My orders</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>Packed by hand in Bengaluru.</footer>
      </body>
    </html>
  );
}
