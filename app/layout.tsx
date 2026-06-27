import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CartProvider from "@/components/CartProvider";

export const metadata: Metadata = {
  title: "Modern Habesha — Ethiopian Diaspora Culture Store",
  description: "Premium Ethiopian diaspora lifestyle brand. Hoodies, mugs, wall art, phone cases. From DC to Addis.",
  keywords: "Ethiopian, Habesha, diaspora, Ethiopian clothing, Ethiopian gifts, Ethiopian culture",
  openGraph: {
    title: "Modern Habesha",
    description: "Your culture. Your style.",
    type: "website",
  },
  manifest: "/manifest.json",
  themeColor: "#078930",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <div className="flag-stripe" />
          <Navbar />
          <main>{children}</main>
          <footer style={{ backgroundColor: '#0d0500', borderTop: '1px solid #3a1a06', padding: '40px 20px', marginTop: '60px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ color: '#FCDD09', marginBottom: '12px', fontSize: '20px' }}>Modern Habesha</h3>
                <p style={{ color: '#a08060', fontSize: '14px', maxWidth: '280px' }}>Premium Ethiopian diaspora lifestyle brand. Every design celebrates where we came from and who we are becoming.</p>
              </div>
              <div>
                <h4 style={{ color: '#FCDD09', marginBottom: '12px' }}>Shop</h4>
                <ul style={{ listStyle: 'none', padding: 0, color: '#a08060', fontSize: '14px', lineHeight: '2' }}>
                  <li><a href="/shop" style={{ color: '#a08060', textDecoration: 'none' }}>All Products</a></li>
                  <li><a href="/shop?category=Clothing" style={{ color: '#a08060', textDecoration: 'none' }}>Clothing</a></li>
                  <li><a href="/shop?category=Drinkware" style={{ color: '#a08060', textDecoration: 'none' }}>Drinkware</a></li>
                  <li><a href="/shop?category=Gifts" style={{ color: '#a08060', textDecoration: 'none' }}>Gifts</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ color: '#FCDD09', marginBottom: '12px' }}>Info</h4>
                <ul style={{ listStyle: 'none', padding: 0, color: '#a08060', fontSize: '14px', lineHeight: '2' }}>
                  <li><a href="/about" style={{ color: '#a08060', textDecoration: 'none' }}>Our Story</a></li>
                  <li><a href="mailto:hello@modernhabesha.com" style={{ color: '#a08060', textDecoration: 'none' }}>Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ color: '#FCDD09', marginBottom: '12px' }}>Mission</h4>
                <p style={{ color: '#a08060', fontSize: '14px', maxWidth: '220px' }}>10% of profits go to Ethiopian education initiatives.</p>
                <div className="flag-stripe" style={{ marginTop: '16px', borderRadius: '2px' }} />
              </div>
            </div>
            <div style={{ textAlign: 'center', color: '#5a3a20', fontSize: '13px', marginTop: '40px', borderTop: '1px solid #3a1a06', paddingTop: '20px' }}>
              © 2024 Modern Habesha · Ethiopian Owned · Diaspora Made · Ships Worldwide
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
