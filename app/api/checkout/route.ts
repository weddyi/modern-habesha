import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import pool from '@/lib/db';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-06-24.dahlia',
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, customerName, customerEmail, shippingAddress } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'No items in cart' }, { status: 400 });
    }

    const amount = Math.round(
      items.reduce((sum: number, item: { price: number; quantity: number }) =>
        sum + item.price * item.quantity * 100, 0)
    );

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      metadata: {
        customerName: customerName || '',
        customerEmail: customerEmail || '',
        shippingAddress: JSON.stringify(shippingAddress || {}),
      },
    });

    // Store order in DB
    if (customerName && customerEmail) {
      for (const item of items) {
        await pool.query(
          `INSERT INTO habesha_orders (customer_name, customer_email, product_id, product_name, quantity, size, amount, stripe_payment_intent, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'pending')`,
          [
            customerName,
            customerEmail,
            item.id,
            item.name,
            item.quantity,
            item.size || '',
            Math.round(item.price * item.quantity * 100),
            paymentIntent.id,
          ]
        );
      }
    }

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error('Checkout error:', err);
    return NextResponse.json({ error: 'Checkout failed' }, { status: 500 });
  }
}
