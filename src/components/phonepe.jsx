import React, { useState } from "react";

/*
  PaymentTester.jsx
  - Paste this file into your React app (e.g. src/PaymentTester.jsx)
  - Use: <PaymentTester />
  - Adjust API_URL to your Django endpoint (e.g. "http://localhost:8000/initiate_payment")
*/

const API_URL = "http://192.168.0.109:8008/intitate_pay/"; // <-- change if needed (e.g. "http://localhost:8000/initiate_payment")

export default function PaymentTester() {
  const [amount, setAmount] = useState("100.00"); // rupees by default (will be converted)
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState("paypage");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  function toPaise(amountStr) {
    // Accept both paise (int) or rupees (float string)
    if (!amountStr) return null;
    const n = Number(amountStr);
    if (Number.isNaN(n)) return null;
    // heuristics: if user enters large number assume paise
    if (n >= 100000) return Math.floor(n);
    // else treat as rupees
    return Math.round(n * 100);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setResult(null);

    const amountPaise = toPaise(amount);
    if (amountPaise == null) {
      setError("Invalid amount");
      return;
    }
    if (!phone) {
      setError("Enter customer phone (optional but useful)");
      // we won't block, just warn - remove this if you want mandatory
    }

    const payload = {
      // adapt keys to match your Django view contract
      // your Django view accepts: amount (rupees or paise), payment_method, customer_phone, etc.
      amount: amount, // you can send rupees as string; Django code tries to parse both rupees & paise
      payment_method: method,
      customer_phone: phone || undefined,
      // if you want to override redirect_url you can include it:
      // redirect_url: "https://your-frontend/return"
    };

    setLoading(true);
    try {
      const resp = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        credentials: "include", // include cookies if needed; remove if not desired
      });

      const text = await resp.text();
      let json;
      try {
        json = text ? JSON.parse(text) : null;
      } catch {
        json = { raw: text };
      }

      if (!resp.ok) {
        setError({
          status: resp.status,
          body: json,
        });
        setLoading(false);
        return;
      }

      setResult(json);

      // if phonepe responds with redirectUrl (common) open it:
      // Many implementations return redirectUrl inside the "phonepe" key or inside response.data
      const redirectUrl =
        (json && json.phonepe && json.phonepe.get && json.phonepe.get("data")) // fallback check
          ? null
          : // try common places:
            (json && json.phonepe && json.phonepe.data && json.phonepe.data.instrumentResponse && json.phonepe.data.instrumentResponse.redirectInfo && json.phonepe.data.instrumentResponse.redirectInfo.url) ||
            (json && json.phonepe && json.phonepe.data && json.phonepe.data.url) ||
            (json && json.data && json.data.instrumentResponse && json.data.instrumentResponse.redirectInfo && json.data.instrumentResponse.redirectInfo.url) ||
            (json && json.redirectUrl) ||
            (json && json.phonepe && json.phonepe.redirectUrl);

      if (redirectUrl) {
        // open in a new tab to simulate user redirect
        window.open(redirectUrl, "_blank", "noopener");
      }
    } catch (err) {
      setError({ message: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="pp-wrapper">
      <style>{`
        .pp-wrapper {
          font-family: Inter, Roboto, system-ui, -apple-system, 'Segoe UI', Arial;
          max-width: 720px;
          margin: 28px auto;
          padding: 20px;
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
          border: 1px solid #eef2f6;
        }
        h2 { margin-top: 0; }
        form .row { display:flex; gap:12px; margin-bottom:12px; }
        .col { flex:1; min-width: 120px; }
        label { display:block; font-size:13px; color:#334155; margin-bottom:6px; }
        input[type="text"], input[type="number"], select {
          width:100%;
          padding:10px 12px;
          border-radius:8px;
          border:1px solid #cbd5e1;
          font-size:14px;
          box-sizing:border-box;
        }
        button {
          display:inline-flex;
          align-items:center;
          gap:8px;
          background:#0b63ff;
          color:white;
          border:none;
          padding:10px 14px;
          border-radius:8px;
          cursor:pointer;
          font-weight:600;
          box-shadow: 0 6px 12px rgba(11,99,255,0.12);
        }
        button[disabled]{ opacity:0.6; cursor:default; box-shadow:none; }
        .meta { margin-top:14px; color:#475569; font-size:13px; }
        pre { background:#0f1724; color:#e6eef8; padding:12px; border-radius:8px; overflow:auto; font-size:13px;}
        .error { background:#fff5f5; color:#7f1d1d; border:1px solid #fecaca; padding:10px; border-radius:8px; }
        .success { background:#ecfdf5; color:#065f46; border:1px solid #bbf7d0; padding:10px; border-radius:8px; }
      `}</style>

      <h2>PhonePe Initiate Tester</h2>
      <p className="meta">Send a test initiate to your Django endpoint and open returned redirect URL (if any).</p>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col">
            <label>Amount (Rupees or Paise)</label>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 150.00 or 15000"
            />
          </div>

          <div className="col">
            <label>Customer Phone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="9999999999"
            />
          </div>
        </div>

        <div className="row">
          <div className="col">
            <label>Payment Method</label>
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option value="paypage">Pay Page (recommended)</option>
              <option value="upipay">UPI Intent</option>
              <option value="cardpay">Card</option>
              <option value="scanpay">QR</option>
            </select>
          </div>

          <div className="col" style={{ alignSelf: "flex-end" }}>
            <button type="submit" disabled={loading}>
              {loading ? "Initiating..." : "Initiate Payment"}
            </button>
          </div>
        </div>
      </form>

      <div style={{ marginTop: 14 }}>
        {error && (
          <div className="error">
            <strong>Error</strong>
            <pre>{JSON.stringify(error, null, 2)}</pre>
          </div>
        )}

        {result && (
          <div className="success" style={{ marginTop: 8 }}>
            <strong>Result</strong>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>

      <div style={{ marginTop: 10, fontSize: 13, color: "#64748b" }}>
        Tip: If you get CORS/Network errors, ensure your Django server allows CORS and that API_URL is correct.
      </div>
    </div>
  );
}
