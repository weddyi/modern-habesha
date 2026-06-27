import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  badge: string;
  featured: boolean;
}

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/products?featured=true`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0d0500 0%, #1a0a00 50%, #241208 100%)',
        padding: '80px 20px 100px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: '-60px', right: '-60px',
          width: '300px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(7,137,48,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-80px', left: '-80px',
          width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(252,221,9,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ marginBottom: '24px' }}>
            <span style={{
              backgroundColor: 'rgba(7,137,48,0.2)',
              color: '#078930',
              border: '1px solid rgba(7,137,48,0.4)',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '13px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}>
              🇪🇹 Ethiopian Diaspora Culture Store
            </span>
          </div>

          <h1 style={{
            color: '#FCDD09',
            fontSize: 'clamp(40px, 8vw, 80px)',
            fontWeight: 900,
            lineHeight: 1.05,
            marginBottom: '20px',
            letterSpacing: '-2px',
          }}>
            YOUR CULTURE.<br />YOUR STYLE.
          </h1>

          <p style={{ color: '#f5e6d0', fontSize: '20px', marginBottom: '12px', fontWeight: 400 }}>
            Premium Ethiopian diaspora lifestyle brand. From DC to Addis.
          </p>
          <p style={{ color: '#FCDD09', fontSize: '18px', marginBottom: '40px', opacity: 0.8, fontWeight: 500 }}>
            ባህላችን • ወርዳችን • ታሪካችን
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/shop" style={{
              backgroundColor: '#078930',
              color: 'white',
              padding: '16px 36px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: 700,
              display: 'inline-block',
              transition: 'all 0.2s',
            }}>
              Shop Now →
            </Link>
            <Link href="/about" style={{
              backgroundColor: 'transparent',
              color: '#FCDD09',
              padding: '16px 36px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: 700,
              border: '2px solid #FCDD09',
              display: 'inline-block',
            }}>
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Flag stripe divider */}
      <div className="flag-stripe" />

      {/* Featured Products */}
      <section style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ color: '#FCDD09', fontSize: '36px', fontWeight: 800, marginBottom: '12px' }}>
            Featured Products
          </h2>
          <p style={{ color: '#a08060', fontSize: '16px' }}>Designs that celebrate your heritage</p>
        </div>

        {featured.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '24px',
          }}>
            {featured.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', color: '#a08060', padding: '60px' }}>
            Loading products...
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link href="/shop" style={{
            color: '#FCDD09',
            textDecoration: 'none',
            fontSize: '16px',
            fontWeight: 600,
            border: '1px solid #FCDD09',
            padding: '12px 28px',
            borderRadius: '8px',
          }}>
            View All Products →
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section style={{ backgroundColor: '#0d0500', padding: '60px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ color: '#FCDD09', fontSize: '32px', fontWeight: 800, textAlign: 'center', marginBottom: '40px' }}>
            Shop by Category
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: '16px',
          }}>
            {[
              { emoji: '👕', label: 'Clothing', cat: 'Clothing' },
              { emoji: '☕', label: 'Drinkware', cat: 'Drinkware' },
              { emoji: '🏠', label: 'Home', cat: 'Home' },
              { emoji: '🎁', label: 'Gifts', cat: 'Gifts' },
              { emoji: '📱', label: 'Accessories', cat: 'Accessories' },
            ].map(({ emoji, label, cat }) => (
              <Link key={cat} href={`/shop?category=${cat}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  backgroundColor: '#241208',
                  border: '1px solid #3a1a06',
                  borderRadius: '12px',
                  padding: '28px 16px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}>
                  <div style={{ fontSize: '36px', marginBottom: '10px' }}>{emoji}</div>
                  <div style={{ color: '#f5e6d0', fontWeight: 600, fontSize: '15px' }}>{label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About section */}
      <section style={{ padding: '80px 20px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ color: '#FCDD09', fontSize: '36px', fontWeight: 800, marginBottom: '20px' }}>
          From Our Culture To Yours
        </h2>
        <p style={{ color: '#c8a870', fontSize: '18px', lineHeight: 1.8, marginBottom: '40px' }}>
          We are Ethiopian diaspora. We built this for us. Every design celebrates where we came from and who we are becoming.
        </p>
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {['🇪🇹 Ethiopian Owned', '✊ Diaspora Made', '🌍 Ships Worldwide'].map(badge => (
            <div key={badge} style={{
              backgroundColor: '#241208',
              border: '1px solid #3a1a06',
              borderRadius: '8px',
              padding: '12px 20px',
              color: '#FCDD09',
              fontWeight: 700,
              fontSize: '15px',
            }}>
              {badge}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
