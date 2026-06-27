'use client';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <nav style={{
      backgroundColor: '#0d0500',
      borderBottom: '1px solid #3a1a06',
      padding: '0 20px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px',
      }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <span style={{ color: '#FCDD09', fontWeight: 800, fontSize: '20px', letterSpacing: '-0.5px' }}>
            Modern <span style={{ color: '#078930' }}>Habesha</span>
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link href="/shop" style={{ color: '#f5e6d0', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>
            Shop
          </Link>
          <Link href="/about" style={{ color: '#f5e6d0', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>
            Our Story
          </Link>
          <Link href="/checkout" style={{
            backgroundColor: '#078930',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            🛒 Cart {itemCount > 0 && (
              <span style={{
                backgroundColor: '#DA121A',
                color: 'white',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
              }}>{itemCount}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
