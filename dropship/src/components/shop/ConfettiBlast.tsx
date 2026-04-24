"use client";

import { useEffect } from "react";

export default function ConfettiBlast() {
  useEffect(() => {
    const colors = ["#FF6B2C", "#0C513F", "#FFEDB3", "#4338CA", "#BE123C", "#15803D"];
    const container = document.body;

    for (let i = 0; i < 80; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.cssText = `
        left: ${Math.random() * 100}vw;
        top: -20px;
        width: ${6 + Math.random() * 8}px;
        height: ${6 + Math.random() * 8}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? "50%" : "2px"};
        animation-duration: ${2 + Math.random() * 2}s;
        animation-delay: ${Math.random() * 1.2}s;
      `;
      container.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }, []);

  return null;
}
