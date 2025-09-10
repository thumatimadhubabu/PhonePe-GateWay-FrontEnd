import React, { useState } from "react";

export default function Autopay() {
  const [loading, setLoading] = useState(false);
  const [pushLoading, setPushLoading] = useState(false);
  const [paymentData, setPaymentData] = useState(null);
  const [pushResponse, setPushResponse] = useState(null);
  const [error, setError] = useState(null);

  // ===== Desktop QR Flow =====
  const handlePayment = async () => {
    setLoading(true);
    setError(null);
    setPaymentData(null);

    try {
      const res = await fetch("https://localhost:7060/pay-from-folder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Failed to create payment");

      const data = await res.json();
      setPaymentData(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ===== Push Flow =====
  const handlePushPayment = async () => {
    if (!paymentData) {
      setError("Run 'Pay Now' first to load payment data");
      return;
    }

    setPushLoading(true);
    setError(null);
    setPushResponse(null);

    try {
      const res = await fetch("https://localhost:7060/push-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: paymentData.apiResponse?.customerName || "John Doe",
          email: paymentData.apiResponse?.email || "test@example.com",
          phone: paymentData.phone,
          amountRupees: paymentData.amount,
        }),
      });

      if (!res.ok) throw new Error("Failed to send push request");

      const data = await res.json();
      setPushResponse(data);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setPushLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>PhonePe Payment Demo</h1>

      {/* Pay Now (QR Flow) */}
      <button onClick={handlePayment} style={styles.button} disabled={loading}>
        {loading ? "Processing..." : "Pay Now"}
      </button>

      {/* Push Flow */}
      <button
        onClick={handlePushPayment}
        style={{ ...styles.button, backgroundColor: "#ff9800", marginLeft: "10px" }}
        disabled={pushLoading}
      >
        {pushLoading ? "Sending..." : "Send Push Notification"}
      </button>

      {error && <p style={styles.error}>❌ {error}</p>}

      {/* QR Result Only */}
      {paymentData && paymentData.success && (
        <div style={styles.resultBox}>
          <h2 style={styles.subTitle}>Payment Request Created ✅</h2>
          <p><b>Txn ID:</b> {paymentData.merchantTransactionId}</p>
          <p><b>Phone:</b> {paymentData.phone}</p>
          <p><b>Amount:</b> ₹{paymentData.amount}</p>

          {/* QR Code */}
          <div style={styles.qrContainer}>
            <h3>Scan with PhonePe App</h3>
            <img
              src={paymentData.qrCodeBase64}
              alt="PhonePe QR"
              style={styles.qrImage}
            />
          </div>

          {/* Debug */}
          <details style={styles.debugBox}>
            <summary>API Response</summary>
            <pre style={styles.pre}>
              {JSON.stringify(paymentData.apiResponse, null, 2)}
            </pre>
          </details>
        </div>
      )}

      {/* Push API Response */}
      {pushResponse && (
        <div style={styles.resultBox}>
          <h2 style={styles.subTitle}>Push Notification Response 📲</h2>
          <p><b>Txn ID:</b> {pushResponse.merchantTransactionId}</p>

          <details style={styles.debugBox}>
            <summary>Push API Response</summary>
            <pre style={styles.pre}>
              {JSON.stringify(pushResponse.apiResponse, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  );
}

// ===== Inline Styles =====
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    maxWidth: "700px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    fontSize: "24px",
    marginBottom: "20px",
    color: "#3b3b3b",
  },
  button: {
    padding: "12px 20px",
    fontSize: "16px",
    backgroundColor: "#5f259f", // PhonePe purple
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
  resultBox: {
    marginTop: "20px",
    padding: "15px",
    border: "1px solid #eee",
    borderRadius: "10px",
    backgroundColor: "#fafafa",
    textAlign: "left",
  },
  subTitle: {
    fontSize: "18px",
    marginBottom: "10px",
    color: "#333",
  },
  qrContainer: {
    marginTop: "20px",
    textAlign: "center",
  },
  qrImage: {
    marginTop: "10px",
    width: "200px",
    height: "200px",
  },
  debugBox: {
    marginTop: "15px",
    backgroundColor: "#f7f7f7",
    padding: "10px",
    borderRadius: "8px",
  },
  pre: {
    fontSize: "12px",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
};
