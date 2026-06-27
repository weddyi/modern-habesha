'use client';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import Link from 'next/link';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function CheckoutForm({
  clientSecret,
  onSuccess,
}: {
  clientSecret: string;
  onSuccess: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError('');

    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
    });

    if (stripeError) {
      setError(stripeError.message || 'Payment failed');
      setLoading(false);
    } else {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      {error && (
        <div style={{ color: '#DA121A', padding: '12px', marginTop: '16px', backgroundColor: 'rgba(218,18,26,0.1)', borderRadius: '8px' }}>
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={loading || !stripe}
        className="green-btn"
        style={{
          width: '100%',
          padding: '16px',
          borderRadius: '12px',
          fontSize: '18px',
          fontWeight: 700,
          marginTop: '24px',
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading ? 'Processing...' : 'Pay Now 🔒'}
      </button>
    </form>
  );
}

export default function CheckoutPage() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart();
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'cart' | 'payment' | 'success'>('cart');

  const shipping = total >= 75 ? 0 : 7.99;
  const orderTotal = total + shipping;

  const handleProceedToPayment = async () => {
    if (!name || !email) {
      setError('Please enter your name and email');
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, customerName: name, customerEmail: email }),
      });
      const data = await res.json();
      if (data.clientSecret) {
        setClientSecret(data.clientSecret);
        setStep('payment');
      } else {
        setError(data.error || 'Failed to initialize payment');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'success') {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', padding: '0 20px', textAlign: 'center' }}>
        <div style={{ fontSize: '80px', marginBottom: '24px' }}>🎉</div>
        <h1 style={{ color: '#FCDD09', fontSize: '36px', fontWeight: 900, marginBottom: '16px' }}>
          Order Confirmed!
        </h1>
        <p style={{ color: '#a08060', fontSize: '18px', lineHeight: 1.7, marginBottom: '32px' }}>
          Thank you, {name}! Your order is on its way. You&apos;ll receive a confirmation email at {email}.
        </p>
        <div style={{ backgroundColor: '#241208', border: '1px solid #3a1a06', borderRadius: '12px', padding: '24px', marginBottom: '32px' }}>
          <div style={{ color: '#FCDD09', fontWeight: 700, marginBottom: '12px' }}>🇪🇹 Your culture is shipping worldwide!</div>
          <p style={{ color: '#a08060', fontSize: '14px', margin: 0 }}>
            Estimated delivery: 7-14 business days. Print-on-demand via Printful.
          </p>
        </div>
        <Link href="/shop" className="green-btn" style={{
          display: 'inline-block',
          padding: '16px 32px',
          borderRadius: '12px',
          fontSize: '16px',
          fontWeight: 700,
          textDecoration: 'none',
        }}>
          Continue Shopping →
        </Link>
      </div>
    );
  }

  if (items.length === 0 && step === 'cart') {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', padding: '0 20px', textAlign: 'center' }}>
        <div style={{ fontSize: '60px', marginBottom: '16px' }}>🛒</div>
        <h1 style={{ color: '#FCDD09', fontSize: '32px', fontWeight: 800, marginBottom: '16px' }}>Your cart is empty</h1>
        <p style={{ color: '#a08060', marginBottom: '32px' }}>Add some Ethiopian culture to your life!</p>
        <Link href="/shop" className="green-btn" style={{
          display: 'inline-block',
          padding: '14px 28px',
          borderRadius: '10px',
          textDecoration: 'none',
          fontSize: '16px',
          fontWeight: 700,
        }}>
          Browse Products →
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ color: '#FCDD09', fontSize: '36px', fontWeight: 900, marginBottom: '8px' }}>Checkout</h1>
      <div className="flag-stripe" style={{ marginBottom: '32px', borderRadius: '2px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
        {/* Left: Cart + Customer info */}
        <div>
          {step === 'cart' && (
            <>
              <h2 style={{ color: '#f5e6d0', fontWeight: 700, marginBottom: '20px' }}>Cart Summary</h2>
              {items.map(item => (
                <div key={item.id + item.size} style={{
                  backgroundColor: '#241208',
                  border: '1px solid #3a1a06',
                  borderRadius: '12px',
                  padding: '16px',
                  marginBottom: '12px',
                  display: 'flex',
                  gap: '16px',
                  alignItems: 'center',
                }}>
                  <div style={{ fontSize: '40px' }}>{item.image_url}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#f5e6d0', fontWeight: 600, fontSize: '15px' }}>{item.name}</div>
                    {item.size && <div style={{ color: '#7a5530', fontSize: '13px' }}>Size: {item.size}</div>}
                    <div style={{ color: '#FCDD09', fontWeight: 700 }}>${item.price.toFixed(2)}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                      style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #3a1a06', backgroundColor: '#1a0a00', color: '#f5e6d0', cursor: 'pointer', fontSize: '16px' }}>−</button>
                    <span style={{ color: '#f5e6d0', fontWeight: 700 }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                      style={{ width: '28px', height: '28px', borderRadius: '6px', border: '1px solid #3a1a06', backgroundColor: '#1a0a00', color: '#f5e6d0', cursor: 'pointer', fontSize: '16px' }}>+</button>
                    <button onClick={() => removeItem(item.id, item.size)}
                      style={{ marginLeft: '4px', backgroundColor: 'transparent', border: 'none', color: '#DA121A', cursor: 'pointer', fontSize: '16px' }}>✕</button>
                  </div>
                </div>
              ))}

              <div style={{ borderTop: '1px solid #3a1a06', paddingTop: '16px', marginTop: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a08060', marginBottom: '8px' }}>
                  <span>Subtotal</span><span>${total.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a08060', marginBottom: '16px' }}>
                  <span>Shipping</span>
                  <span style={{ color: shipping === 0 ? '#078930' : undefined }}>
                    {shipping === 0 ? 'FREE 🎉' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FCDD09', fontWeight: 800, fontSize: '20px' }}>
                  <span>Total</span><span>${orderTotal.toFixed(2)}</span>
                </div>
                {shipping > 0 && (
                  <div style={{ color: '#7a5530', fontSize: '12px', marginTop: '8px' }}>
                    Add ${(75 - total).toFixed(2)} more for free shipping!
                  </div>
                )}
              </div>
            </>
          )}

          {step === 'payment' && clientSecret && (
            <div>
              <h2 style={{ color: '#f5e6d0', fontWeight: 700, marginBottom: '20px' }}>Payment</h2>
              <div style={{
                backgroundColor: '#241208',
                border: '1px solid #3a1a06',
                borderRadius: '12px',
                padding: '24px',
              }}>
                <Elements
                  stripe={stripePromise}
                  options={{
                    clientSecret,
                    appearance: {
                      theme: 'night',
                      variables: {
                        colorPrimary: '#078930',
                        colorBackground: '#241208',
                        colorText: '#f5e6d0',
                        colorDanger: '#DA121A',
                        borderRadius: '8px',
                      },
                    },
                  }}
                >
                  <CheckoutForm clientSecret={clientSecret} onSuccess={() => { clearCart(); setStep('success'); }} />
                </Elements>
              </div>
            </div>
          )}
        </div>

        {/* Right: Customer info */}
        <div>
          <h2 style={{ color: '#f5e6d0', fontWeight: 700, marginBottom: '20px' }}>Your Info</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ color: '#a08060', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                Full Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your full name"
                disabled={step === 'payment'}
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: '8px',
                  border: '1px solid #3a1a06', backgroundColor: '#241208',
                  color: '#f5e6d0', fontSize: '15px', boxSizing: 'border-box',
                  opacity: step === 'payment' ? 0.6 : 1,
                }}
              />
            </div>
            <div>
              <label style={{ color: '#a08060', fontSize: '13px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                disabled={step === 'payment'}
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: '8px',
                  border: '1px solid #3a1a06', backgroundColor: '#241208',
                  color: '#f5e6d0', fontSize: '15px', boxSizing: 'border-box',
                  opacity: step === 'payment' ? 0.6 : 1,
                }}
              />
            </div>

            {error && (
              <div style={{ color: '#DA121A', backgroundColor: 'rgba(218,18,26,0.1)', padding: '12px', borderRadius: '8px', fontSize: '14px' }}>
                {error}
              </div>
            )}

            {step === 'cart' && (
              <button
                onClick={handleProceedToPayment}
                disabled={loading}
                className="green-btn"
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  fontSize: '17px',
                  fontWeight: 700,
                  opacity: loading ? 0.7 : 1,
                  marginTop: '8px',
                }}
              >
                {loading ? 'Loading...' : 'Proceed to Payment →'}
              </button>
            )}
          </div>

          <div style={{
            marginTop: '24px',
            padding: '16px',
            backgroundColor: 'rgba(7,137,48,0.08)',
            border: '1px solid rgba(7,137,48,0.2)',
            borderRadius: '10px',
            color: '#078930',
            fontSize: '13px',
            lineHeight: 1.6,
          }}>
            🔒 Secure checkout via Stripe<br />
            📦 Ships worldwide via Printful<br />
            💚 10% of profits support Ethiopian education
          </div>
        </div>
      </div>
    </div>
  );
}
