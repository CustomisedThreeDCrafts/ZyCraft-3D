import { useState } from "react";
import Navbar from "./Navbar";
import PriceProductsOverlay from "./PriceProductsOverlay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faMessage, faPhone } from "@fortawesome/free-solid-svg-icons";

export default function Layout({ children }) {
  const [showPriceProducts, setShowPriceProducts] = useState(false);
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="app-root">
      {/* GLOBAL NAVBAR */}
      <Navbar
        onShowPriceProducts={() => setShowPriceProducts(true)}
        onShowContact={() => setShowContact(true)}
      />

      {/* PAGE CONTENT */}
      {children}

      {/* PRICE & PRODUCTS */}
      {showPriceProducts && (
        <PriceProductsOverlay
          onClose={() => setShowPriceProducts(false)}
        />
      )}

      {/* CONTACT POPUP */}
      {showContact && (
        <div className="popup-overlay" onClick={() => setShowContact(false)}>
          <div
            className="popup-box contact-box"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="contact-title">Contact Us</h2>

            <a href="tel:+919876543210" className="contact-row">
              <FontAwesomeIcon icon={faPhone} />
              <span>+91 98765 43210</span>
            </a>

            <a href="mailto:support@zycraft3d.com" className="contact-row">
              <FontAwesomeIcon icon={faEnvelope} />
              <span>support@zycraft3d.com</span>
            </a>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-row"
            >
              <FontAwesomeIcon icon={faMessage} />
              <span>WhatsApp Chat</span>
            </a>

            <button
              className="close-btn contact-close"
              onClick={() => setShowContact(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}