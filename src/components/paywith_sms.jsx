import React, { useState } from "react";
import "./pay.css";

export default function App4() {
  const [method, setMethod] = useState("popup"); // popup or sms
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const apiBase = "https://localhost:7275"; // update if your backend port differs

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch(`${apiBase}/process-payment?method=${encodeURIComponent(method)}`, {
        method: "POST",
        headers: {
          "Accept": "application/json"
        }
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || `Server returned ${res.status}`);
      }

      setResult(data);

      const redirect = data.redirectUrl ?? data.payLink;
      if (method === "popup" && redirect) {
        window.open(redirect, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      setError(err?.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <main className="card">
        <h1 className="title">💳 PhonePe — Quick Pay</h1>
        <p className="subtitle">
          This reads the latest input file on the server and creates a payment.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <div className="row">
            <label className="label">Delivery</label>
            <div className="radios">
              <label className={`radio ${method === "popup" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="method"
                  value="popup"
                  checked={method === "popup"}
                  onChange={() => setMethod("popup")}
                />
                Popup (open PhonePe)
              </label>
              <label className={`radio ${method === "sms" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="method"
                  value="sms"
                  checked={method === "sms"}
                  onChange={() => setMethod("sms")}
                />
                SMS (send link)
              </label>
            </div>
          </div>

          <div className="row">
            <button type="submit" className="btn" disabled={loading}>
              {loading ? "Processing…" : method === "popup" ? "Open PhonePe (Popup)" : "Send SMS"}
            </button>
          </div>
        </form>

        {error && (
          <div className="alert alert-error">
            ⚠️ <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="alert alert-success">
            <div><strong>✅ Payment Initiated</strong></div>
            <div>Transaction: <code>{result.mtx ?? result.MTX ?? "N/A"}</code></div>
            <div>Mode: <em>{result.via ?? method}</em></div>
            {result.redirectUrl && (
              <div>
                Redirect URL:{" "}
                <a href={result.redirectUrl} target="_blank" rel="noreferrer" className="link">
                  Open
                </a>
              </div>
            )}
            {result.payLink && (
              <div>
                Pay Link:{" "}
                <a href={result.payLink} target="_blank" rel="noreferrer" className="link">
                  Open
                </a>
              </div>
            )}
          </div>
        )}

        <footer className="footer">
          <small>Backend endpoint: <code>{apiBase}/process-payment?method=&lt;popup|sms&gt;</code></small>
        </footer>
      </main>
    </div>
  );
}
