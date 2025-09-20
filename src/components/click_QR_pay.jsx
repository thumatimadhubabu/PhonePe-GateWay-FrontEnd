import React, { useState } from "react";

export default function Click_QR_Pay() {
  const [vpa, setVpa] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [qrData, setQrData] = useState(null);
  const [latestImg, setLatestImg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setQrData(null);
    setLatestImg(null);

    try {
      const form = new FormData();
      form.append("vpa", vpa);
      if (name) form.append("name", name);
      form.append("amount", amount);

      const res = await fetch("https://localhost:7219/api/Qr/upload", {
        method: "POST",
        body: form,
      });
      if (!res.ok) throw new Error(await res.text());
      const json = await res.json();
      setQrData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

//   const handleGetLatest = async () => {
//     setError("");
//     setLoading(true);
//     setLatestImg(null);
//     try {
//       const res = await fetch("https://localhost:7219/api/qr/latest");
//       if (!res.ok) throw new Error(await res.text());
//       const blob = await res.blob();
//       setLatestImg(URL.createObjectURL(blob));
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

  /** Build UPI deeplink */
  const getUpiLink = () => {
    if (!vpa || !amount) return null;
    const payee = encodeURIComponent(name || "");
    return `upi://pay?pa=${encodeURIComponent(vpa)}&pn=${payee}&am=${encodeURIComponent(
      amount
    )}&cu=INR`;
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>QR Code Manager</h1>

      <form style={styles.form} onSubmit={handleSubmit}>
        <label style={styles.label}>
          VPA:
          <input
            type="text"
            value={vpa}
            onChange={(e) => setVpa(e.target.value)}
            placeholder="merchant@bank"
            style={styles.input}
            required
          />
        </label>

        <label style={styles.label}>
          Payee Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Amount (INR):
          <input
            type="number"
            value={amount}
            step="0.01"
            onChange={(e) => setAmount(e.target.value)}
            required
            style={styles.input}
          />
        </label>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Generating..." : "Generate QR"}
        </button>
      </form>

      {error && <div style={styles.error}>Error: {error}</div>}

      {qrData && (
        <div style={styles.resultBox}>
          <a href={getUpiLink()} target="_blank" rel="noopener noreferrer">
            <img src={qrData.pngDataUri} alt="Generated QR" style={styles.qrImg} />
          </a>
          <p>
            <strong>ID:</strong> {qrData.id} <br />
            <strong>TxId:</strong> {qrData.txid}
          </p>
          <code style={styles.code}>{qrData.upi}</code>
        </div>
      )}

      {/* <hr style={styles.hr} /> */}

      {/* <div style={styles.fetchBox}>
        <h2>Get Latest Saved QR</h2>
        <button onClick={handleGetLatest} style={styles.button} disabled={loading}>
          {loading ? "Fetching..." : "Get Latest QR"}
        </button>

        {latestImg && (
          <div style={styles.resultBox}>
            <img src={latestImg} alt="Latest QR" style={styles.qrImg} />
          </div>
        )}
      </div> */}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    maxWidth: "600px",
    margin: "30px auto",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  },
  heading: { textAlign: "center", marginBottom: "20px", color: "#333" },
  form: { display: "flex", flexDirection: "column", gap: "12px" },
  label: { fontWeight: "bold", color: "#555" },
  input: {
    display: "block",
    width: "100%",
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    marginTop: "4px",
  },
  button: {
    backgroundColor: "#4caf50",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
  error: {
    marginTop: "10px",
    padding: "10px",
    color: "#a94442",
    backgroundColor: "#f2dede",
    borderRadius: "6px",
  },
  resultBox: {
    marginTop: "20px",
    textAlign: "center",
    background: "#f9f9f9",
    padding: "15px",
    borderRadius: "8px",
  },
  qrImg: { maxWidth: "250px", marginBottom: "10px", cursor: "pointer" },
  code: {
    display: "block",
    wordBreak: "break-all",
    fontFamily: "monospace",
    background: "#eee",
    padding: "8px",
    borderRadius: "6px",
    marginTop: "8px",
  },
  hr: { margin: "30px 0", border: "0", borderTop: "1px solid #ddd" },
  fetchBox: { textAlign: "center" },
};
