'use client';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';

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

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const isEmoji = product.image_url && product.image_url.length <= 4;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
      <Link href={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
        <div style={{
          height: '200px',
          backgroundColor: '#1a0a00',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: isEmoji ? '80px' : undefined,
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
            <span className="badge" style={{ position: 'absolute', top: '12px', left: '12px' }}>
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#7a5530', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px' }}>
          {product.category}
        </div>
        <Link href={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{ color: '#f5e6d0', fontSize: '16px', fontWeight: 700, margin: '0 0 8px', lineHeight: 1.3 }}>
            {product.name}
          </h3>
        </Link>
        <p style={{ color: '#8a6040', fontSize: '13px', margin: '0 0 16px', lineHeight: 1.5, flex: 1 }}>
          {product.description.slice(0, 80)}...
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ color: '#FCDD09', fontWeight: 800, fontSize: '20px' }}>
            ${product.price.toFixed(2)}
          </span>
          <button
            className="green-btn"
            onClick={() => addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              image_url: product.image_url,
            })}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 700,
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
