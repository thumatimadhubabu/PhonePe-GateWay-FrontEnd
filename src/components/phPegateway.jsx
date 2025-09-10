import { useState } from "react";

// ================== API FUNCTIONS ==================
const API_BASE = "https://localhost:7163/api/Payments"; // .NET backend base URL

// Initiate Payment
async function initiatePayment(data) {
    const res = await fetch(`${API_BASE}/initiate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    return await res.json();
}

// Get Payment Status
async function getStatus(txnId) {
    const res = await fetch(`${API_BASE}/status/${txnId}`);
    return await res.json();
}

// ================== REACT COMPONENT ==================
function App2() {
    const [form, setForm] = useState({
        customerName: "",
        email: "",
        phone: "",
        amount: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            customerName: form.customerName,
            email: form.email,
            phone: form.phone,
            amountPaise: parseInt(form.amount, 10) * 100, // rupees → paise
        };

        try {
            const res = await initiatePayment(payload);
            if (res.redirectUrl) {
                window.location.href = res.redirectUrl; // redirect to PhonePe checkout
            } else {
                alert("Payment initiation failed");
            }
        } catch (err) {
            console.error("Payment error:", err);
            alert("Something went wrong!");
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "auto", padding: "2rem" }}>
            <h2>Checkout</h2>
            <form onSubmit={handleSubmit}>
                <input
                    name="customerName"
                    placeholder="Name"
                    value={form.customerName}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    name="phone"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    name="amount"
                    type="number"
                    placeholder="Amount (₹)"
                    value={form.amount}
                    onChange={handleChange}
                    required
                />
                <br />
                <button type="submit">Pay Now</button>
            </form>
        </div>
    );
}

export default App2;
