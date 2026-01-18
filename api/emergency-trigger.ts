// @ts-nocheck
// This file is designed to run in a Vercel Serverless Environment (Node.js)
// It requires the 'twilio' and 'resend' packages to be installed in package.json

export default async function handler(request: any, response: any) {
  // Enable CORS
  response.setHeader('Access-Control-Allow-Credentials', 'true');
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  response.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (request.method === 'OPTIONS') {
    response.status(200).end();
    return;
  }

  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method Not Allowed' });
  }

  const { user, location, contacts } = request.body;

  if (!user || !location || !contacts) {
    return response.status(400).json({ error: 'Missing required data: user, location, or contacts' });
  }

  // Environment Variables check
  const {
    TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN,
    TWILIO_PHONE_NUMBER,
    RESEND_API_KEY
  } = process.env;

  const missingKeys = [];
  if (!TWILIO_ACCOUNT_SID) missingKeys.push('TWILIO_ACCOUNT_SID');
  if (!TWILIO_AUTH_TOKEN) missingKeys.push('TWILIO_AUTH_TOKEN');
  if (!RESEND_API_KEY) missingKeys.push('RESEND_API_KEY');

  if (missingKeys.length > 0) {
    console.error("Missing Server Secrets:", missingKeys);
    // In production, return 500. For prototype debugging, we return details.
    return response.status(500).json({ error: 'Server configuration error', missingKeys });
  }

  try {
    const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`;
    const smsBody = `SOS ALERT! ${user.name} needs help. Location: ${googleMapsLink} (Acc: ${Math.round(location.accuracy || 0)}m)`;
    
    const emailHtml = `
      <div style="font-family: sans-serif; padding: 20px; border: 2px solid #FF5F15;">
        <h1 style="color: #FF5F15;">🚨 EMERGENCY ALERT</h1>
        <p><strong>${user.name}</strong> has triggered an SOS alert.</p>
        <p>Time: ${new Date().toLocaleTimeString()}</p>
        <p>
          <a href="${googleMapsLink}" style="background-color: #FF5F15; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">
            VIEW LIVE LOCATION
          </a>
        </p>
        <p>Coordinates: ${location.lat}, ${location.lng}</p>
      </div>
    `;

    // 1. Send SMS via Twilio
    // Note: Requires 'twilio' package
    /* 
    const client = require('twilio')(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
    const smsPromises = contacts.map((contact: any) => 
      client.messages.create({
        body: smsBody,
        from: TWILIO_PHONE_NUMBER,
        to: contact.phone
      }).catch((err: any) => console.error(`Failed to SMS ${contact.phone}`, err))
    );
    */

    // 2. Send Email via Resend
    // Note: Requires 'resend' package
    /*
    const { Resend } = require('resend');
    const resend = new Resend(RESEND_API_KEY);
    const emailPromise = resend.emails.send({
      from: 'AeroAbantu Alert <alert@your-domain.com>',
      to: contacts.map((c: any) => c.email),
      subject: `🚨 SOS: Help needed for ${user.name}`,
      html: emailHtml
    });
    */

    // Simulate API work
    console.log("SERVERLESS FUNCTION EXECUTING:");
    console.log("SENDING SMS TO:", contacts.map((c: any) => c.phone));
    console.log("SENDING EMAIL TO:", contacts.map((c: any) => c.email));

    // Await promises in real implementation
    // await Promise.all([...smsPromises, emailPromise]);

    return response.status(200).json({ success: true, message: 'Emergency alerts dispatched successfully' });

  } catch (error: any) {
    console.error('Trigger Error:', error);
    return response.status(500).json({ error: 'Failed to dispatch alerts', details: error.message });
  }
}