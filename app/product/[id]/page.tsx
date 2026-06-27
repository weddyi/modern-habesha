'use client';
import { useState, useEffect, use } from 'react';
import { useCart } from '@/components/CartProvider';
import Link from 'next/link';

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

const SIZES = ['S', 'M', 'L', 'XL', '2XL'];

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(data => { setProduct(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#a08060' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
      Loading product...
    </div>
  );

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#a08060' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>❌</div>
      Product not found. <Link href="/shop" style={{ color: '#FCDD09' }}>Back to shop</Link>
    </div>
  );

  const isEmoji = product.image_url && product.image_url.length <= 4;
  const isClothing = product.category === 'Clothing';

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
      size: isClothing ? size : undefined,
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
      <div style={{ marginBottom: '24px' }}>
        <Link href="/shop" style={{ color: '#a08060', textDecoration: 'none', fontSize: '14px' }}>
          ← Back to Shop
        </Link>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '60px',
        alignItems: 'start',
      }}>
        {/* Product image */}
        <div>
          <div style={{
            backgroundColor: '#241208',
            border: '1px solid #3a1a06',
            borderRadius: '16px',
            height: '400px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: isEmoji ? '120px' : undefined,
            position: 'relative',
            overflow: 'hidden',
          }}>
            {isEmoji ? (
              <span>{product.image_url}</span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
            {product.badge && (
              <span className="badge" style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '13px' }}>
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* Product info */}
        <div>
          <div style={{ color: '#7a5530', fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', marginBottom: '8px' }}>
            {product.category}
          </div>
          <h1 style={{ color: '#f5e6d0', fontSize: '32px', fontWeight: 800, margin: '0 0 12px', lineHeight: 1.2 }}>
            {product.name}
          </h1>
          <div style={{ color: '#FCDD09', fontSize: '36px', fontWeight: 900, marginBottom: '20px' }}>
            ${product.price.toFixed(2)}
          </div>
          <p style={{ color: '#a08060', fontSize: '16px', lineHeight: 1.7, marginBottom: '32px' }}>
            {product.description}
          </p>

          {/* Size selector */}
          {isClothing && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{ color: '#f5e6d0', fontWeight: 600, marginBottom: '12px' }}>
                Size: <span style={{ color: '#FCDD09' }}>{size}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {SIZES.map(s => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '8px',
                      border: '2px solid',
                      borderColor: size === s ? '#FCDD09' : '#3a1a06',
                      backgroundColor: size === s ? 'rgba(252,221,9,0.1)' : 'transparent',
                      color: size === s ? '#FCDD09' : '#a08060',
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '13px',
                      transition: 'all 0.2s',
                    }}
                  >{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ color: '#f5e6d0', fontWeight: 600, marginBottom: '12px' }}>Quantity</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  width: '40px', height: '40px', borderRadius: '8px',
                  border: '1px solid #3a1a06', backgroundColor: '#241208',
                  color: '#f5e6d0', cursor: 'pointer', fontSize: '20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >−</button>
              <span style={{ color: '#FCDD09', fontWeight: 700, fontSize: '20px', minWidth: '32px', textAlign: 'center' }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  width: '40px', height: '40px', borderRadius: '8px',
                  border: '1px solid #3a1a06', backgroundColor: '#241208',
                  color: '#f5e6d0', cursor: 'pointer', fontSize: '20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >+</button>
            </div>
          </div>

          <button
            className="green-btn"
            onClick={handleAddToCart}
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: '12px',
              fontSize: '18px',
              fontWeight: 700,
              marginBottom: '16px',
              backgroundColor: added ? '#056b25' : '#078930',
            }}
          >
            {added ? '✅ Added to Cart!' : 'Add to Cart'}
          </button>

          <Link href="/checkout" style={{
            display: 'block',
            width: '100%',
            padding: '16px',
            borderRadius: '12px',
            fontSize: '18px',
            fontWeight: 700,
            textAlign: 'center',
            textDecoration: 'none',
            border: '2px solid #FCDD09',
            color: '#FCDD09',
            boxSizing: 'border-box',
          }}>
            Buy Now →
          </Link>

          <div style={{
            marginTop: '20px',
            padding: '12px 16px',
            backgroundColor: 'rgba(7,137,48,0.1)',
            border: '1px solid rgba(7,137,48,0.3)',
            borderRadius: '8px',
            color: '#078930',
            fontSize: '14px',
            fontWeight: 600,
          }}>
            🚚 Free shipping on orders over $75
          </div>

          {/* Cultural story */}
          <div style={{
            marginTop: '32px',
            padding: '20px',
            backgroundColor: '#0d0500',
            border: '1px solid #3a1a06',
            borderRadius: '12px',
          }}>
            <div style={{ color: '#FCDD09', fontWeight: 700, marginBottom: '8px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              🇪🇹 The Story Behind This Design
            </div>
            <p style={{ color: '#a08060', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>
              Every piece in our collection is designed by Ethiopian diaspora artists who grew up between two worlds — honoring the culture that shaped them while creating something new for the generation building the future. This is more than merchandise; it&apos;s a statement of pride.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
