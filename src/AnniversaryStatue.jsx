// src/FamilyStatue.jsx
import React, { useState } from "react";
import PhoneViewer from "./PhoneViewer";
import Navbar from "./Navbar";
import PriceProductsOverlay from "./PriceProductsOverlay";
import "./index.css";
import emailjs from "emailjs-com";

export default function FamilyStatue() {
  // Popup state for Price & Products
  const [showPriceProducts, setShowPriceProducts] = useState(false);

  const [clientName, setClientName] = useState("");

  const [name1, setName1] = useState("Enter First Name");
  const [name2, setName2] = useState("Enter Second Name");

  const [color] = useState("#111111");
  const [step, setStep] = useState("edit");

  const [designColors, setDesignColors] = useState({
    main: "#ffffff",
    heart: "#c62828",
    stand: "#000000",
    text: "#ffffff",
  });

  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const productName = "Family Statue";

  const handleOrderSubmit = (e) => {
    e.preventDefault();

    const summary = `
Statue Order Summary

Product: ${productName}

Client Name: ${clientName}

Engraved Name 1: ${name1}
Engraved Name 2: ${name2}

Colors:
• Statue: ${designColors.main}
• Heart: ${designColors.heart}
• Stand: ${designColors.stand}
• Text: ${designColors.text}

Contact:
Phone: ${phone}
Email: ${email}

Delivery Address:
${address}
`.trim();

    emailjs
      .send(
        "service_35ryepr",
        "template_ice04yr",
        {
          product_name: productName,
          client_name: clientName,
          name1,
          name2,
          main: designColors.main,
          heart: designColors.heart,
          stand: designColors.stand,
          text: designColors.text,
          customer_phone: phone,
          from_email: email,
          customer_address: address,
          message: summary,
          time: new Date().toLocaleString(),
        },
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        setSuccessMsg("✔ Successfully submitted! We will reach out within 48 hours.");
        setPhone("");
        setEmail("");
        setAddress("");
        setClientName("");
      })
      .catch(() => {
        setSuccessMsg("❌ Failed to submit. Please try again.");
      });
  };

  return (
    <div className="lux-container">

      {/* GLOBAL NAVBAR */}
      <Navbar
        onShowPriceProducts={() => setShowPriceProducts(true)}
        onShowContact={() => alert("Contact popup coming soon")}
      />

      {/* PRICE POPUP */}
      {showPriceProducts && (
        <PriceProductsOverlay onClose={() => setShowPriceProducts(false)} />
      )}

      {/* NAME INPUT SECTION */}
      <div className="name-box">
        <input
          className="name-field"
          value={name1}
          onChange={(e) => e.target.value.length <= 25 && setName1(e.target.value)}
          disabled={step !== "edit"}
        />

        <input
          className="name-field"
          value={name2}
          onChange={(e) => e.target.value.length <= 25 && setName2(e.target.value)}
          disabled={step !== "edit"}
        />

        {step === "edit" && (
          <button
            className="glass-btn"
            style={{ marginTop: "8px" }}
            onClick={() => setStep("order")}
          >
            Next: Place Order
          </button>
        )}
      </div>

      {/* 3D VIEWER */}
      <PhoneViewer
        name1={name1}
        name2={name2}
        color={color}
        editing={step === "edit"}
        onColorsChange={(colors) => setDesignColors(colors)}
      />

      {/* ORDER PANEL */}
      {step === "order" && (
        <div className="order-panel">
          <h3 className="order-title">ORDER DETAILS</h3>

          <div className="order-summary">
            <div className="order-summary-row">
              <span>Product:</span>
              <strong>{productName}</strong>
            </div>

            <div className="order-summary-row">
              <span>First Name:</span>
              <strong>{name1}</strong>
            </div>

            <div className="order-summary-row">
              <span>Second Name:</span>
              <strong>{name2}</strong>
            </div>

            <div className="order-summary-row">
              <span>Statue:</span>
              <span className="color-chip" style={{ background: designColors.main }} />
            </div>

            <div className="order-summary-row">
              <span>Heart:</span>
              <span className="color-chip" style={{ background: designColors.heart }} />
            </div>

            <div className="order-summary-row">
              <span>Stand:</span>
              <span className="color-chip" style={{ background: designColors.stand }} />
            </div>

            <div className="order-summary-row">
              <span>Name Text:</span>
              <span className="color-chip" style={{ background: designColors.text }} />
            </div>
          </div>

          <form className="order-form" onSubmit={handleOrderSubmit}>
            <label>
              Product Name
              <input type="text" value={productName} readOnly />
            </label>

            <label>
              Client Name
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                required
              />
            </label>

            <label>
              Phone
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Delivery Address
              <textarea
                rows="3"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </label>

            <button type="submit" className="glass-btn" style={{ width: "100%" }}>
              Submit Order
            </button>

            <button
              type="button"
              className="glass-btn"
              style={{ width: "100%", marginTop: "8px" }}
              onClick={() => setStep("edit")}
            >
              Back to Editing
            </button>
          </form>

          {successMsg && <div className="success-msg">{successMsg}</div>}
        </div>
      )}

    </div>
  );
}
