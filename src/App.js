// import logo from './logo.svg';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import React, { useState } from "react";

import App from './components/App1';
import Home from "./components/home";
import Users from "./components/mypage";
import WheelData from "./components/RegisterData";
import Appz from "./components/loginotp";
// import PaymentForm from "./components/phonepe";
import PhonePePayment from "./components/phonepe";
import App2 from "./components/phPegateway";
import ThankYou from "./components/thankyou";
import "./App.css";
// import App3 from "./components/phonePeGateway";
import App3 from "./components/paymentGateway";
import App4 from "./components/paywith_sms";
import AutoPay from "./components/autopay";
import OtpLogin from "./components/otp_login";
import QrManager from "./components/scan_QR";
import Click_QR_Pay from "./components/click_QR_pay";


function Appli() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Router>
      {/* Menu button (top-left) */}
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      {/* Dropdown menu (only visible when menuOpen = true) */}
      {menuOpen && (
        <div className="dropdown-menu">
          <ul>
            <li>Dashboard</li>
            <li>Profile</li>
            <li>Settings</li>
            <li>Task</li>
            <li>Purchase List</li>
          </ul>
        </div>
      )}

      {/* Navbar with links */}
      <nav className="navbar">
        {/* <Link to="/">Home</Link> */}
        {/* <Link to="/login">Login</Link> */}
        {/* <Link to="/mypage">mypage</Link> */}
        {/* <Link to="/registerdata">RegisterData</Link> */}
        {/* <Link to="/loginotp">Login with Otp</Link> */}
        {/* <Link to="/phonePepayment">phonePeapyment</Link> */}
        {/* <Link to="/phPegateway">phPegateway</Link> */}
        <Link to="/thankyou">ThankYou</Link>
        <Link to="/paymentGateWay">paymentGateWay</Link>
        <Link to="/paywith_sms">paywith_sms</Link>
        <Link to="/autopay">Autopay</Link>
        <Link to="/otp_login">Login With Otp</Link>
        <Link to="/QrManager">Pay_With_Qr</Link>
        <Link to="/Click_QR_Pay">Click_QR_Pay</Link>








      </nav>

      {/* Sidebar (optional, can remove if you only want menu) */}
      {/* <aside className="sidebar">
        <ul>
          <li>Dashboard</li>
          <li>Profile</li>
          <li>Settings</li>
          <li>Task</li>
          <li>PurchaseList</li>
        </ul>
      </aside> */}

      {/* Routes */}
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
        {/* <Route path="/login" element={<App />} /> */}
        {/* <Route path="/mypage" element={<Users />} /> */}
        {/* <Route path="/registerdata" element={<WheelData />} /> */}
        {/* <Route path="/loginotp" element={<Appz></Appz>}></Route> */}
        {/* <Route path="/phonePepayment" element={<PhonePePayment></PhonePePayment>}></Route> */}
        <Route path="/phPegateway" element={<App2></App2>}></Route>
        <Route path="/thankyou" element={<ThankYou></ThankYou>}></Route>
        <Route path="/paymentGateWay" element={<App3></App3>}></Route>
        <Route path="/paywith_sms" element={<App4></App4>}></Route>
        <Route path="/autopay" element={<AutoPay></AutoPay>}></Route>
        <Route path="/otp_login" element={<OtpLogin></OtpLogin>}></Route>
        <Route path="/QrManager" element={<QrManager></QrManager>}></Route>
        <Route path="/Click_QR_Pay" element={<Click_QR_Pay></Click_QR_Pay>}></Route>








      </Routes>

      <footer className="footer">
        <p>© {new Date().getFullYear()} My Website. All rights reserved.</p>
        <div className="footer-links">
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/privacy">Privacy Policy</a>
        </div>
      </footer>
    </Router>
  );
}

export default Appli;
