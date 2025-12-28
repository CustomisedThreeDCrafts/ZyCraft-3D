import React, { useState } from "react";
import { User, Heart, Gem, Type } from "lucide-react";

export default function FloatMenu({ palette, onColorChange }) {
  const [activeMenu, setActiveMenu] = useState(null);

  const menus = [
    { id: "main", icon: <Gem size={28} /> },
    { id: "heart", icon: <Heart size={28} /> },
    { id: "stand", icon: <User size={28} /> },
    { id: "text", icon: <Type size={28} /> },
  ];

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-50">
      {menus.map((m) => (
        <div key={m.id} className="relative flex items-center justify-center">
          
          {/* Floating Main Button */}
          <button
            onClick={() =>
              setActiveMenu(activeMenu === m.id ? null : m.id)
            }
            className={`w-20 h-20 rounded-full bg-yellow-200 flex items-center justify-center transition-all duration-300 shadow-lg ${
              activeMenu === m.id ? "scale-90" : "hover:scale-105"
            }`}
          >
            {m.icon}
          </button>

          {/* Color Options */}
          {activeMenu === m.id && (
            <div className="absolute left-0 top-[-120%] flex gap-3 bg-white bg-opacity-10 backdrop-blur-lg px-4 py-3 rounded-full border border-white/20 transition-all duration-400 shadow-inner">
              {palette.map((p) => (
                <button
                  key={p.hex}
                  onClick={() => {
                    onColorChange(m.id, p.hex);
                    onColorChange(m.id, null);
                    onColorChange(m.id, p.hex);
                    onColorChange(m.id, null);
                    onColorChange(m.id, p.hex);
                    onColorChange(m.id, null);
                    onColorChange(m.id, p.hex);
                    onColorChange(m.id, null);
                    onColorChange(m.id, p.hex);
                    onColorChange(m.id, null);
                    onColorChange(m.id, p.hex);
                    onColorChange(m.id, null);
                    onColorChange(m.id, p.hex);
                    onColorChange(m.id, null);
                    onColorChange(m.id, p.hex);
                    onColorChange(m.id, null); // close menu after select
                    onColorChange(m.id, p.hex);
                    setActiveMenu(null);
                  }}
                  className="w-9 h-9 rounded-full border border-white/30 shadow-sm transition hover:scale-110"
                  style={{ background: p.hex }}
                />
              ))}
            </div>
          )}

        </div>
      ))}
    </div>
  );
}
