import React, { useState } from "react";

/*
  OtpLogin.jsx
  - Single-file React component with embedded CSS (same file)
  - Usage: import and render <OtpLogin /> in your app
  - Expects backend endpoints:
      POST /api/auth/request-otp   { phoneNumber }
      POST /api/auth/verify-otp    { phoneNumber, otpCode }
*/

const API_BASE = process.env.REACT_APP_API_BASE || "https://localhost:7119";
// adjust to your ASP.NET URL. For dev with http use "http://localhost:5000" etc.

export default function OtpLogin() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [stage, setStage] = useState("enter-phone"); // enter-phone | enter-otp | logged-in
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [error, setError] = useState(null);
  const [tokenInfo, setTokenInfo] = useState(() => {
    try { 
      return JSON.parse(localStorage.getItem("auth") || "null");
    } catch { return null; }
  });

  // Send request to backend to create/send OTP
  async function requestOtp() {
    setError(null);
    setMsg(null);

    const phoneTrim = phone.trim();
    if (!phoneTrim) {
      setError("Please enter phone number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: phoneTrim })
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed: ${res.status}`);
      }

      const data = await res.json();
      setMsg(data?.message || "OTP sent (if the phone number is valid).");
      setStage("enter-otp");
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to request OTP.");
    } finally {
      setLoading(false);
    }
  }

  // Verify OTP and receive tokens
  async function verifyOtp() {
    setError(null);
    setMsg(null);

    const phoneTrim = phone.trim();
    const otpTrim = otp.trim();
    if (!phoneTrim || !otpTrim) {
      setError("Phone and OTP are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: phoneTrim, otpCode: otpTrim })
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Verification failed: ${res.status}`);
      }

      const data = await res.json();
      // expected shape: { accessToken, accessTokenExpiresAt, refreshToken, refreshTokenExpiresAt }
      localStorage.setItem("auth", JSON.stringify(data));
      setTokenInfo(data);
      setMsg("Logged in successfully.");
      setStage("logged-in");
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to verify OTP.");
    } finally {
      setLoading(false);
    }
  }

  // Demo: call a protected endpoint using the access token
  async function callProtected() {
    setError(null);
    setMsg(null);
    if (!tokenInfo?.accessToken) {
      setError("No access token available.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/protected/sample`, { // change to your protected route
        headers: {
          "Authorization": `Bearer ${tokenInfo.accessToken}`
        }
      });
      if (res.status === 401) throw new Error("Unauthorized. Token invalid or expired.");
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed: ${res.status}`);
      }
      const data = await res.json();
      setMsg("Protected call success: " + (typeof data === "string" ? data : JSON.stringify(data)));
    } catch (err) {
      console.error(err);
      setError(err.message || "Protected call failed.");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("auth");
    setTokenInfo(null);
    setStage("enter-phone");
    setMsg("Logged out.");
  }

  // Simple inline CSS-in-JS (single-file)
  const css = `
    .otp-box {
      max-width: 420px;
      margin: 28px auto;
      padding: 22px;
      border-radius: 12px;
      box-shadow: 0 6px 22px rgba(11,20,38,0.08);
      font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
      background: linear-gradient(180deg, #ffffff 0%, #fbfdff 100%);
      border: 1px solid rgba(20,40,80,0.04);
    }
    .otp-box h2 { margin: 0 0 12px 0; font-size: 20px; color: #0b2a4a; }
    .otp-box p.small { margin: 6px 0 14px 0; color: #496b89; font-size: 13px; }
    .field { display:flex; flex-direction:column; gap:6px; margin-bottom: 12px; }
    .field input[type="text"], .field input[type="tel"], .field input[type="number"] {
      padding: 10px 12px;
      border-radius: 8px;
      border: 1px solid rgba(12,35,60,0.08);
      font-size: 14px;
      outline: none;
    }
    .field input:focus { box-shadow: 0 0 0 4px rgba(0,120,255,0.06); border-color: rgba(0,120,255,0.36); }
    .btn {
      display:inline-flex; align-items:center; justify-content:center;
      padding: 10px 14px; border-radius:10px; cursor:pointer;
      background: linear-gradient(90deg,#0b74ff,#0063d4);
      color:#fff; border:none; font-weight:600;
      box-shadow: 0 6px 18px rgba(11,60,140,0.12);
    }
    .btn[disabled] { opacity:0.6; cursor: not-allowed; box-shadow:none; }
    .muted { color:#6b849a; font-size:13px; }
    .info { margin-top:12px; padding:10px; border-radius:8px; background:#f5fbff; color:#0a59a6; font-size:13px; }
    .error { margin-top:12px; padding:10px; border-radius:8px; background:#fff5f5; color:#a51d1d; font-size:13px; }
    .actions { display:flex; gap:8px; margin-top:10px; flex-wrap:wrap; }
    .linkbtn { background:transparent; border: none; color:#0b74ff; cursor:pointer; font-weight:600; padding:0; }
    .token-area { margin-top:12px; font-size:13px; background:#fbfbfb; padding:10px; border-radius:8px; color:#222; word-break:break-word; }
    @media (max-width:480px) {
      .otp-box { margin:14px; padding:18px; }
    }
  `;

  return (
    <div className="otp-box" role="main" aria-live="polite">
      <style>{css}</style>

      <h2>OTP Login</h2>
      <p className="small">Enter your phone number to receive OTP via SMS.</p>

      {error && <div className="error">{error}</div>}
      {msg && <div className="info">{msg}</div>}

      {stage !== "logged-in" && (
        <>
          <div className="field">
            <label className="muted">Phone number </label>
            <input
              type="tel"
              placeholder="+911234567890"
              value={phone.startsWith("+91") ? phone : "+91" + phone}
              onChange={(e) => {
                let input = e.target.value;

                // Ensure +91 prefix always stays
                if (!input.startsWith("+91")) {
                  input = "+91" + input.replace(/^\+?91?/, "");
                }

                // Keep only digits after +91
                const digits = input.slice(3).replace(/\D/g, "");
                setPhone("+91" + digits);
              }}
              aria-label="phone"
            />
          </div>


        </>
      )}

      {stage === "enter-phone" && (
        <div className="actions">
          <button className="btn" onClick={requestOtp} disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </div>
      )}

      {stage === "enter-otp" && (
        <>
          <div className="field">
            <label className="muted">Enter OTP</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="123456"
              value={otp} 
              onChange={(e) => setOtp(e.target.value)}
              aria-label="otp"
            />
          </div>

          <div className="actions">
            <button className="btn" onClick={verifyOtp} disabled={loading}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              className="linkbtn"
              onClick={() => {
                setStage("enter-phone");
                setOtp("");
                setMsg(null);
                setError(null);
              }}
            >
              Back
            </button>
          </div>
        </>
      )}

      {stage === "logged-in" && tokenInfo && (
        <>
          <p className="muted">You are logged in.</p>
          <div className="token-area">
            <div><strong>Access token (truncated):</strong></div>
            <div>{tokenInfo.accessToken?.slice(0, 60)}... (expires: {new Date(tokenInfo.accessTokenExpiresAt).toLocaleString()})</div>
            <div style={{ marginTop: 8 }}><strong>Refresh token:</strong> {tokenInfo.refreshToken?.slice(0, 32)}...</div>
          </div>

          <div className="actions">
            <button className="btn" onClick={callProtected} disabled={loading}>Call Protected API</button>
            <button className="btn" onClick={logout} style={{ background: "linear-gradient(90deg,#ff5f6d,#ff2d55)" }}>Logout</button>
          </div>
        </>
      )}

      {/* If logged out but token exists (page refresh), present quick actions */}
      {!tokenInfo && stage === "enter-phone" && (
        <div style={{ marginTop: 12 }} className="muted">No active session. Request OTP to login.</div>
      )}
    </div>
  );
}
