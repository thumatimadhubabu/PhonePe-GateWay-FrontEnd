import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getStatus } from "./phonePeGateway";


function ThankYou() {
    const [params] = useSearchParams();
    const [status, setStatus] = useState("Loading...");


    useEffect(() => {
        const txnId = params.get("merchantTransactionId");
        if (txnId) {
            getStatus(txnId).then((res) => setStatus(res.status || JSON.stringify(res)));
        }
    }, []);


    return (
        <div style={{ textAlign: "center", padding: "2rem" }}>
            <h2>Thank You</h2>
            <p>Payment Status: {status}</p>
        </div>
    );
}


export default ThankYou;