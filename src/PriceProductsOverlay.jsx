import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./electric.css";

/* ---------------- DETAIL POPUP ---------------- */
function ProductDetailPopup({ product, onClose }) {
  const [imgIndex, setImgIndex] = useState(0);
  if (!product) return null;

  const nextImg = () => setImgIndex((prev) => (prev + 1) % product.images.length);
  const prevImg = () => setImgIndex((prev) => (prev - 1 + product.images.length) % product.images.length);

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-detail" onClick={onClose}>&times;</button>
        <h2 style={{ marginBottom: "15px" }}>{product.title}</h2>
        
        <div className="carousel-container" style={{ position: 'relative', width: '100%', height: '250px', background: '#000', borderRadius: '12px', overflow: 'hidden' }}>
          <img src={product.images[imgIndex]} alt="view" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          <button className="caro-btn left" onClick={prevImg}>&#10094;</button>
          <button className="caro-btn right" onClick={nextImg}>&#10095;</button>
        </div>

        <div className="size-prices" style={{ marginTop: '20px' }}>
          {product.variants.map((v, i) => (
            <div className="size-price-row" key={i}>
              <span>{v.size}</span>
              <strong>{v.price}</strong>
            </div>
          ))}
        </div>
        <p style={{ color: '#aaa', fontSize: '0.9rem', marginTop: '15px' }}>{product.description}</p>
      </div>
    </div>
  );
}

/* ---------------- MAIN OVERLAY ---------------- */
export default function PriceProductsOverlay({ onClose }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const trackRef = useRef(null);
  const navigate = useNavigate();

  const products = [
    {
      title: "Couple Statue",
      price: "₹2,499",
      image: "https://m.media-amazon.com/images/I/81MxZy2aA5L.jpg",
      images: ["https://m.media-amazon.com/images/I/81MxZy2aA5L.jpg", "https://m.media-amazon.com/images/I/71X8X8H0F1L.jpg"],
      link: "/", // Navigation path
      description: "Custom couple statue with personalized engraving.",
      variants: [{ size: "12 inch", price: "₹2,499" }, { size: "10 inch", price: "₹1,800" }]
    },
    {
      title: "Family Statue",
      price: "₹3,299",
      image: "https://m.media-amazon.com/images/I/81MxZy2aA5L.jpg",
      images: ["https://m.media-amazon.com/images/I/81MxZy2aA5L.jpg", "https://m.media-amazon.com/images/I/61NfNq6-E2L.jpg"],
      link: "/family", // Navigation path
      description: "Celebrate family with a custom 3D printed portrait.",
      variants: [{ size: "12 inch", price: "₹3,299" }, { size: "10 inch", price: "₹2,500" }]
    }
  ];

  const scrollTrack = (direction) => {
    if (trackRef.current) {
      const scrollAmount = 300;
      trackRef.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="pp-overlay" onClick={onClose}>
        <div className="pp-modal" onClick={(e) => e.stopPropagation()}>
          <button className="pp-close" onClick={onClose}>&times;</button>
          <h2 className="pp-heading">Price & Products</h2>
          
          <div className="pp-carousel" style={{ position: 'relative' }}>
            <button className="pp-nav left" onClick={() => scrollTrack("left")}>&#10094;</button>
            
            <div className="pp-track" ref={trackRef}>
              {products.map((p) => (
                <div 
                  key={p.title} 
                  className="pp-card" 
                  onClick={() => { 
                    onClose(); // Close overlay
                    navigate(p.link); // Navigate to product page
                  }}
                >
                  <img src={p.image} alt={p.title} className="pp-card-image" />
                  <h3 className="pp-card-title">{p.title}</h3>
                  <p className="pp-card-price">{p.price}</p>
                  
                  {/* Know More Button - Only this triggers the popup */}
                  <button 
                    className="know-more-btn" 
                    onClick={(e) => { 
                      e.stopPropagation(); // Prevents navigating to the link
                      setSelectedProduct(p); 
                    }}
                  >
                    Know More
                  </button>
                </div>
              ))}
            </div>

            <button className="pp-nav right" onClick={() => scrollTrack("right")}>&#10095;</button>
          </div>
        </div>
      </div>

      {selectedProduct && (
        <ProductDetailPopup product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </>
  );
}