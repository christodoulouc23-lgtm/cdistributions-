import { NextRequest, NextResponse } from "next/server";

// This route runs on the server, so your Volume Reach API key never
// reaches the browser. Set these in your Vercel project's
// Settings -> Environment Variables (see README for exact steps):
//
//   VOLUMEREACH_API_KEY   - from Volume Reach: Settings -> Public API
//   VOLUMEREACH_API_URL   - the "create contact/lead" endpoint from the
//                           same page (exact path may be e.g.
//                           https://api.volumereach.com/v1/contacts)
//
// The field names below (name, phone, email, address, tags, consent) are
// a reasonable guess at a typical "create contact" payload. Once you have
// the real Public API docs open, check the request body they show and
// adjust the `payload` object below to match their field names exactly.

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { address, phone, email, smsConsentMarketing, smsConsentTransactional } = body;

    if (!address || !phone) {
      return NextResponse.json(
        { error: "Address and phone are required." },
        { status: 400 }
      );
    }

    // Never send a lead to Volume Reach without recorded consent for the
    // type of messaging you intend to send them.
    if (!smsConsentTransactional) {
      return NextResponse.json(
        { error: "SMS consent is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.VOLUMEREACH_API_KEY;
    const apiUrl = process.env.VOLUMEREACH_API_URL;

    if (!apiKey || !apiUrl) {
      console.error("Volume Reach API credentials are not configured.");
      return NextResponse.json(
        { error: "Lead submission is not configured yet." },
        { status: 500 }
      );
    }

    const payload = {
      full_name: body.name ?? "",
      phone,
      email: email ?? "",
      address,
      tags: ["website-lead", "cdistributions"],
      consent: {
        transactional_sms: !!smsConsentTransactional,
        marketing_sms: !!smsConsentMarketing,
        source: "cdistributions.com website form",
        timestamp: new Date().toISOString(),
      },
    };

    const vrResponse = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!vrResponse.ok) {
      const errText = await vrResponse.text();
      console.error("Volume Reach API error:", vrResponse.status, errText);
      return NextResponse.json(
        { error: "Could not submit lead to CRM." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead submission error:", err);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
