import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div style={{ maxWidth: '600px', margin: '80px auto', padding: '0 20px', textAlign: 'center' }}>
      <div style={{ fontSize: '80px', marginBottom: '24px' }}>🎉</div>
      <h1 style={{ color: '#FCDD09', fontSize: '36px', fontWeight: 900, marginBottom: '16px' }}>
        Order Confirmed!
      </h1>
      <p style={{ color: '#a08060', fontSize: '18px', lineHeight: 1.7, marginBottom: '32px' }}>
        Your order has been placed successfully. You&apos;ll receive a confirmation email shortly.
      </p>
      <div style={{
        backgroundColor: '#241208', border: '1px solid #3a1a06',
        borderRadius: '12px', padding: '24px', marginBottom: '32px',
      }}>
        <div style={{ color: '#FCDD09', fontWeight: 700, marginBottom: '8px' }}>🇪🇹 Your culture is shipping!</div>
        <p style={{ color: '#a08060', fontSize: '14px', margin: 0 }}>
          Estimated delivery: 7-14 business days. Powered by Printful.
        </p>
      </div>
      <Link href="/shop" style={{
        display: 'inline-block', padding: '16px 32px', borderRadius: '12px',
        fontSize: '16px', fontWeight: 700, textDecoration: 'none',
        backgroundColor: '#078930', color: 'white',
      }}>
        Continue Shopping →
      </Link>
    </div>
  );
}
