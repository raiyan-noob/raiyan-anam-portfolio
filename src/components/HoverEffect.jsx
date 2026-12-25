"use client";

import { useEffect, useRef } from "react";

export default function HoverEffect() {
  const glowRef = useRef(null);

  useEffect(() => {
    const glowEl = glowRef.current;
    if (!glowEl) return;

    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      return;
    }

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let isVisible = false;
    let isInteractive = false;
    let rafId = null;

    const updateGlow = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      glowEl.style.setProperty("--cursor-x", `${currentX}px`);
      glowEl.style.setProperty("--cursor-y", `${currentY}px`);

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);

      if (isVisible && (dx > 0.3 || dy > 0.3)) {
        rafId = window.requestAnimationFrame(updateGlow);
      } else {
        rafId = null;
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }

      if (!isVisible) {
        currentX = e.clientX;
        currentY = e.clientY;
        isVisible = true;
        glowEl.setAttribute("data-visible", "true");
      }

      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target;
      if (target instanceof Element) {
        // Update mouse-tracking spotlight coordinates on hovered cards
        const card = target.closest(".hover-card, .glass-card");
        if (card instanceof HTMLElement) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        }

        // Enhance ambient spotlight slightly when hovering interactive elements
        const interactive = Boolean(
          target.closest("a, button, .hover-card, .glass-card")
        );
        if (interactive !== isInteractive) {
          isInteractive = interactive;
          glowEl.setAttribute("data-active", interactive ? "true" : "false");
        }
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(updateGlow);
      }
    };

    const handlePointerLeave = () => {
      isVisible = false;
      isInteractive = false;
      glowEl.setAttribute("data-visible", "false");
      glowEl.setAttribute("data-active", "false");
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      data-visible="false"
      data-active="false"
      className="cursor-hover-glow pointer-events-none fixed inset-0 z-[2]"
    />
  );
}
