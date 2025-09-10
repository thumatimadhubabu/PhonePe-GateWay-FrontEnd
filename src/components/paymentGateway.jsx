import React, { useState } from "react";

function App3() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("https://localhost:7191/pay-from-folder", {
        method: "POST",
        credentials: "include", // needed if backend requires cookies
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          CustomerName: "John Doe",
          Email: "john.doe@example.com",
          Phone: "9876543210",
          AmountPaise: 100000,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Payment request failed");
      }

      const data = await res.json();

      // ✅ Immediately redirect to PhonePe payment page
      if (data?.redirectUrl) {
        window.location.href = data.redirectUrl;
        return; // stop execution, browser navigates away
      } else {
        throw new Error("No redirectUrl received from server");
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📲 PhonePe Payment Demo</h1>

      <button onClick={handlePayment} style={styles.button} disabled={loading}>
        {loading ? "Processing..." : "Pay Now"}
      </button>

      {error && <p style={styles.error}>❌ {error}</p>}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    marginTop: "50px",
  },
  title: {
    fontSize: "28px",
    marginBottom: "20px",
    color: "#4A90E2",
  },
  button: {
    background: "#4A90E2",
    color: "#fff",
    border: "none",
    padding: "12px 24px",
    fontSize: "18px",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "20px",
  },
  error: {
    color: "red",
    fontWeight: "bold",
    marginTop: "15px",
  },
};

export default App3;
