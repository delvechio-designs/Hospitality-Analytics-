import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { subscriptionId } = await request.json();

  if (!subscriptionId) {
    return NextResponse.json({ error: 'Missing subscriptionId' }, { status: 400 });
  }

  // Replace with your actual Sandbox or Live credentials.
  const clientId = 'AaV1sJ-yFEA6WBtXhBxZV88T4SH9ETvgErc-Qj9OReDIEAA0nwad-ojYlNiyAwBAgbofoR5YgsgqjMl0'
  const clientSecret = 'EIBGjdItjfhUo--HRSb-qrjjVwcD-IJF_oR3prYc3gfC883yp3Pf7J7QowwTGREfcS1ST2qdyZ9ng58S'

  // Get Access Token
  const tokenRes = await fetch('https://api-m.sandbox.paypal.com/v1/oauth2/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
    },
    body: new URLSearchParams({
      'grant_type': 'client_credentials'
    })
  });

  if (!tokenRes.ok) {
    const errData = await tokenRes.text();
    return NextResponse.json({ error: 'Failed to obtain PayPal token', details: errData }, { status: 500 });
  }

  const tokenData = await tokenRes.json();
  const accessToken = tokenData.access_token;

  // Get Subscription Details
  const subRes = await fetch(`https://api-m.sandbox.paypal.com/v1/billing/subscriptions/${subscriptionId}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    }
  });

  if (!subRes.ok) {
    const errData = await subRes.text();
    return NextResponse.json({ error: 'Failed to get subscription details', details: errData }, { status: 500 });
  }

  const subData = await subRes.json();
  const buyerEmail = subData?.subscriber?.email_address;

  if (!buyerEmail) {
    return NextResponse.json({ error: 'No email found for subscriber' }, { status: 500 });
  }

  return NextResponse.json({ buyerEmail });
}
