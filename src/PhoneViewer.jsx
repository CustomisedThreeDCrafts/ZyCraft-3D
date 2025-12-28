// src/PhoneViewer.jsx
import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Text3D, Center, Environment } from "@react-three/drei";
import * as THREE from "three";
import emailjs from "emailjs-com";
import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faUser, faHeart, faLayerGroup, faFont, 
  faPen, faShoppingCart 
} from "@fortawesome/free-solid-svg-icons";

// --- 3D INTERNAL COMPONENT ---
function ModelWithText({ name1, name2, colors }) {
  const { scene } = useGLTF("/iphone.glb");
  const textRef1 = useRef();
  const textRef2 = useRef();
  const [placement, setPlacement] = useState(null);

  useEffect(() => {
    if (!scene) return;

    scene.position.set(0, 0, 0);
    scene.rotation.set(0, 0, 0);

    scene.scale.set(0.025, 0.025, 0.025);
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    
    scene.position.set(-center.x, -center.y, -center.z);

    let emptyTextMesh = null;
    scene.traverse((obj) => {
      if (obj.isMesh && obj.name?.toLowerCase().includes("empty_text")) {
        emptyTextMesh = obj;
      }
    });

    if (emptyTextMesh) {
      const pos = new THREE.Vector3();
      emptyTextMesh.getWorldPosition(pos);
      setPlacement({
        position: [pos.x, pos.y, pos.z],
        rotation: [-Math.PI / 3, 0, 0],
      });
    }
  }, [scene]);

  useEffect(() => {
    if (!scene) return;
    scene.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const nm = obj.name.toLowerCase();

      if (
        nm.includes("main") ||
        nm.includes("body") ||
        nm.includes("figure") ||
        nm.includes("statue")
      ) {
        obj.material.color.set(colors.main);
      }

      if (nm.includes("heart")) obj.material.color.set(colors.heart);
      if (nm.includes("stand") || nm.includes("base")) obj.material.color.set(colors.stand);
      if (nm.includes("text") || nm.includes("empty_text")) obj.material.color.set(colors.text);
    });
  }, [scene, colors]);

  function scaleText(mesh) {
    if (!mesh || !mesh.geometry) return;
    mesh.geometry.computeBoundingBox();
    mesh.geometry.center();
    mesh.geometry.computeBoundingBox();
    const bbox = mesh.geometry.boundingBox;
    if (!bbox) return;
    const size = new THREE.Vector3();
    bbox.getSize(size);
    const MAX_WIDTH = 2.4;
    let scale = size.x > MAX_WIDTH ? MAX_WIDTH / size.x : 1;
    scale = Math.max(scale, 0.35);
    mesh.scale.setScalar(scale);
  }

  useEffect(() => scaleText(textRef1.current), [name1, placement]);
  useEffect(() => scaleText(textRef2.current), [name2, placement]);

  return (
    <group>
      <primitive object={scene} />
      {placement && (
        <group position={placement.position} rotation={placement.rotation}>
          <Center horizontal vertical>
            <Text3D
              ref={textRef1}
              font="/fonts/helvetiker_regular.typeface.json"
              size={0.12}
              height={0.04}
              bevelEnabled={false}
              anchorX="center"
              anchorY="middle"
              center
              curveSegments={12}
              position={[0, 0.12, 0]}
            >
              {name1}
              <meshStandardMaterial color={colors.text} />
            </Text3D>

            <Text3D
              ref={textRef2}
              font="/fonts/helvetiker_regular.typeface.json"
              size={0.12}
              height={0.04}
              anchorX="center"
              anchorY="middle"
              center
              curveSegments={12}
              position={[0, -0.12, 0]}
            >
              {name2}
              <meshStandardMaterial color={colors.text} />
            </Text3D>
          </Center>
        </group>
      )}
    </group>
  );
}

// --- COLOR SWATCH HELPER ---
function PartSwatch({ label, title, onColor, palette }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="part-swatch">
      <button className="swatch main-icon" onClick={() => setOpen(!open)}>
        {label}
      </button>
      {open && (
        <div className="swatch-popover">
          {palette.map((hex) => (
            <button
              key={hex}
              className="palette-dot"
              onClick={() => {
                onColor(hex);
                setOpen(false);
              }}
              style={{ background: hex }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// --- MAIN PRODUCT PAGE COMPONENT ---
export default function PhoneViewer() {
  const location = useLocation();
  const productName = "Couple Statue";
  const [name1, setName1] = useState("Enter First Name");
  const [name2, setName2] = useState("Enter Second Name");
  const [step, setStep] = useState("edit");
  const [showNamePopup, setShowNamePopup] = useState(false);

  // 🔹 STEP 1: ADD ONE STATE
  const [sizePrice, setSizePrice] = useState("10 inch - ₹2,500");

  const [designColors, setDesignColors] = useState({
    main: "#ffffff",
    heart: "#c62828",
    stand: "#000000",
    text: "#ffffff",
  });

  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const palette = ["#000000", "#ff0000", "#ffffff"];

  const handlePartColor = (part, hex) => {
    setDesignColors((prev) => ({ ...prev, [part]: hex }));
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    const summary = `
Statue Order Summary
Product: ${productName}
Size & Price: ${sizePrice}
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
          size_price: sizePrice, // 🔹 STEP 3B: ADD PARAM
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
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      
      {/* 1. Desktop Name Box */}
      <div className="name-box">
        <input
          className="name-field"
          value={name1}
          onChange={(e) => {
            if (e.target.value.length <= 25) setName1(e.target.value);
          }}
          placeholder="Enter First Name"
          disabled={step !== "edit"}
        />
        <input
          className="name-field"
          value={name2}
          onChange={(e) => {
            if (e.target.value.length <= 25) setName2(e.target.value);
          }}
          placeholder="Enter Second Name"
          disabled={step !== "edit"}
        />
        {step === "edit" && (
          <button
            className="glass-btn"
            style={{ marginTop: "8px" }}
            onClick={() => setStep("order")}
          >
            Place Order
          </button>
        )}
      </div>

      {/* 2. Mobile Floating Buttons */}
      <button
        className="name-fab nav-mobile-only"
        onClick={() => setShowNamePopup(true)}
      >
        <FontAwesomeIcon icon={faPen} />
      </button>

      <button
        className="order-fab nav-mobile-only"
        onClick={() => setStep("order")}
      >
        <FontAwesomeIcon icon={faShoppingCart} />
      </button>

      {/* 3. Mobile Name Popup */}
      {showNamePopup && (
        <div className="popup-overlay" onClick={() => setShowNamePopup(false)}>
          <div
            className="popup-box name-popup-box"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Names for Engraving</h3>
            <input
              className="name-field full-width"
              value={name1}
              onChange={(e) => {
                if (e.target.value.length <= 25) setName1(e.target.value);
              }}
              placeholder="Enter First Name"
            />
            <input
              className="name-field full-width"
              value={name2}
              onChange={(e) => {
                if (e.target.value.length <= 25) setName2(e.target.value);
              }}
              placeholder="Enter Second Name"
            />
          </div>
        </div>
      )}

      {/* 4. Color Swatches Menu */}
      {step === "edit" && (
        <div className="plus-menu-container">
          <PartSwatch
            label={<FontAwesomeIcon icon={faUser} />}
            title="Main"
            onColor={(h) => handlePartColor("main", h)}
            palette={palette}
          />
          <PartSwatch
            label={<FontAwesomeIcon icon={faHeart} />}
            title="Heart"
            onColor={(h) => handlePartColor("heart", h)}
            palette={palette}
          />
          <PartSwatch
            label={<FontAwesomeIcon icon={faLayerGroup} />}
            title="Stand"
            onColor={(h) => handlePartColor("stand", h)}
            palette={palette}
          />
          <PartSwatch
            label={<FontAwesomeIcon icon={faFont} />}
            title="Text"
            onColor={(h) => handlePartColor("text", h)}
            palette={palette}
          />
        </div>
      )}

      {/* 5. Order Panel Overlay */}
      {step === "order" && (
        <div className="order-panel">
          <h3 className="order-title">ORDER DETAILS</h3>
          
          <div className="order-summary">
             <div className="order-summary-row">
               <span>Product:</span><strong>{productName}</strong>
             </div>
             <div className="order-summary-row">
               <span>First Name:</span><strong>{name1}</strong>
             </div>
             <div className="order-summary-row">
               <span>Second Name:</span><strong>{name2}</strong>
             </div>
             <div className="order-summary-row">
               <span>Statue:</span><span className="color-chip" style={{ background: designColors.main }} />
             </div>
             <div className="order-summary-row">
               <span>Heart:</span><span className="color-chip" style={{ background: designColors.heart }} />
             </div>
             <div className="order-summary-row">
               <span>Stand:</span><span className="color-chip" style={{ background: designColors.stand }} />
             </div>
             <div className="order-summary-row">
               <span>Name Text:</span><span className="color-chip" style={{ background: designColors.text }} />
             </div>
          </div>

          <form className="order-form" onSubmit={handleOrderSubmit}>

            <label>Client Name
              <input type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} required />
            </label>
            <label>Phone
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </label>
            <label>Email
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>

            {/* 🔹 STEP 2: ADD DROPDOWN */}
<label>
  Select Size & Price
  <select
    className="size-price-select"
    value={sizePrice}
    onChange={(e) => setSizePrice(e.target.value)}
    required
  >
    <option value="10 inch - ₹2,500">10 inch - ₹2,500</option>
    <option value="12 inch - ₹3,500">12 inch - ₹3,500</option>
    <option value="15 inch - ₹5,000">15 inch - ₹5,000</option>
    <option value="18 inch - ₹7,500">18 inch - ₹7,500</option>
  </select>
</label>

            <label>Delivery Address
              <textarea rows="3" value={address} onChange={(e) => setAddress(e.target.value)} required />
            </label>

            <button type="submit" className="glass-btn" style={{ width: "100%" }}>
              Submit Order
            </button>
            <button
              type="button"
              className="glass-btn"
              style={{ width: "100%", marginTop: "8px", background: "rgba(255,255,255,0.06)" }}
              onClick={() => setStep("edit")}
            >
              Back to Editing
            </button>
          </form>

          {successMsg && <div className="success-msg">{successMsg}</div>}
        </div>
      )}

      {/* --- B. 3D SCENE --- */}
      <Canvas
        key={location.pathname}
        camera={{ position: [0, 1, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <Suspense fallback={null}>
          <Environment preset="studio" />
        </Suspense>
        <Suspense fallback={null}>
          <ModelWithText name1={name1} name2={name2} colors={designColors} />
        </Suspense>
        <OrbitControls enablePan={false} minDistance={3} maxDistance={20} />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/iphone.glb");