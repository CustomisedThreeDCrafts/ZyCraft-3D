import React from "react";
import { PALETTE_COLORS } from "./partsConfig";
import "./mainCustomizer.css";

export default function FloatingMenu({ selectedPart, onColorApply }) {
  return (
    <div className="floating-menu">
      {selectedPart && (
        <div className="plus plus--active">
          <div className="plus__line plus__line--v">
            {PALETTE_COLORS.map((hex) => (
              <button
                key={hex}
                onClick={() => onColorApply(selectedPart, hex)}
                className="plus__color-btn"
                style={{ background: hex }}
              />
            ))}
          </div>
          <div className="plus__line plus__line--h"></div>
        </div>
      )}
    </div>
  );
}
