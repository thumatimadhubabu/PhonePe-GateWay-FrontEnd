import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./register.css";

export default function WheelData() {
  const [condemningDia, setCondemningDia] = useState("");
  const [lastShopIssueSize, setLastShopIssueSize] = useState("");
  const [threadDiameterNew, setThreadDiameterNew] = useState("");
  const [wheelGauge, setWheelGauge] = useState("");
  const [formNumber, setFormNumber] = useState("");
  const [submittedBy, setSubmittedBy] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const newEntery = async (e) => {
    e.preventDefault();

    const newUser = {
      condemningDia,
      lastShopIssueSize,
      threadDiameterNew,
      wheelGauge,
      formNumber,
      submittedBy,
    };

    try {
      const response = await fetch(
        "http://192.168.0.123:8008/api/wheels-specifications/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ User created:", data);
      setMessage("✅ Data submitted successfully!");
      setTimeout(() => {
        navigate("/mypage");
      }, 1500)


    } catch (error) {
      console.error("❌ Error posting data:", error);
    }
  };

  return (
    <div className="div1">
      <h2 className="h21">Enter The Wheel Data</h2>
      <form onSubmit={newEntery} className="form1">
        <input
          type="text"
          placeholder="Enter CondemningDia"
          value={condemningDia}
          onChange={(e) => setCondemningDia(e.target.value)}
        />
        <br />

        <input
          type="text"
          placeholder="Enter LastShopIssueSize"
          value={lastShopIssueSize}
          onChange={(e) => setLastShopIssueSize(e.target.value)}
        />
        <br />

        <input
          type="text"
          placeholder="Enter ThreadDiameterNew"
          value={threadDiameterNew}
          onChange={(e) => setThreadDiameterNew(e.target.value)}
        />
        <br />

        <input
          type="text"
          placeholder="Enter WheelGauge"
          value={wheelGauge}
          onChange={(e) => setWheelGauge(e.target.value)}
        />
        <br />

        <input
          type="text"
          placeholder="Enter FormNumber"
          value={formNumber}
          onChange={(e) => setFormNumber(e.target.value)}
        />
        <br />

        <input
          type="text"
          placeholder="Enter SubmittedBy"
          value={submittedBy}
          onChange={(e) => setSubmittedBy(e.target.value)}
        />
        <br />

        <button type="submit">Submit Data</button>
      </form>
      {message && <p style={{ marginTop: "10px", color: "green" }}>{message}</p>}

    </div>
  );
}
