// const API_BASE = "https://localhost:7163/api/Payments/initiate"; // .NET backend


// // Initiate Payment
// export async function initiatePayment(data) {
//     const res = await fetch(`${API_BASE}/initiate`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//     });
//     return await res.json();
// }


// // Get Payment Status
// export async function getStatus(txnId) {
//     const res = await fetch(`${API_BASE}/status/${txnId}`);
//     return await res.json();
// }