'use client';
import { useState, useEffect, useCallback } from 'react';
import ProductCard from '@/components/ProductCard';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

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

const CATEGORIES = ['All', 'Clothing', 'Drinkware', 'Home', 'Gifts', 'Accessories'];
const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [searchInput, setSearchInput] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (search) params.set('search', search);
    params.set('sort', sort);

    try {
      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, search, sort]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ color: '#FCDD09', fontSize: '40px', fontWeight: 900, marginBottom: '8px' }}>Shop</h1>
      <p style={{ color: '#a08060', marginBottom: '32px' }}>Wear your heritage. Rep your roots.</p>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '32px', alignItems: 'center' }}>
        {/* Search */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', flex: '1', minWidth: '200px' }}>
          <input
            type="text"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search products..."
            style={{
              flex: 1,
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid #3a1a06',
              backgroundColor: '#241208',
              color: '#f5e6d0',
              fontSize: '14px',
              outline: 'none',
            }}
          />
          <button type="submit" className="green-btn" style={{ padding: '10px 16px', borderRadius: '8px', fontSize: '14px' }}>
            🔍
          </button>
        </form>

        {/* Sort */}
        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid #3a1a06',
            backgroundColor: '#241208',
            color: '#f5e6d0',
            fontSize: '14px',
            cursor: 'pointer',
          }}
        >
          {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {/* Category filter */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: '8px 18px',
              borderRadius: '20px',
              border: '1px solid',
              borderColor: category === cat ? '#078930' : '#3a1a06',
              backgroundColor: category === cat ? '#078930' : 'transparent',
              color: category === cat ? 'white' : '#a08060',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '14px',
              transition: 'all 0.2s',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products grid */}
      {loading ? (
        <div style={{ textAlign: 'center', color: '#a08060', padding: '80px' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>⏳</div>
          Loading products...
        </div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#a08060', padding: '80px' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>🔍</div>
          No products found. Try a different search or category.
        </div>
      ) : (
        <>
          <p style={{ color: '#7a5530', marginBottom: '20px', fontSize: '14px' }}>
            {products.length} product{products.length !== 1 ? 's' : ''} found
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '24px',
          }}>
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ color: '#a08060', padding: '80px', textAlign: 'center' }}>Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
