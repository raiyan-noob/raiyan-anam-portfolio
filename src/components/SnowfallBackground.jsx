"use client";

import { useEffect, useRef } from "react";

const WEATHER_STATES = {
  calm: {
    minDuration: 6000,
    maxDuration: 10000,
    speedRange: [0.45, 0.65],
    densityRange: [0, 0],
    windRange: [-0.08, 0.08],
  },
  gentle: {
    minDuration: 9000,
    maxDuration: 14000,
    speedRange: [0.45, 0.72],
    densityRange: [0.42, 0.62],
    windRange: [-0.2, 0.2],
  },
  steady: {
    minDuration: 9000,
    maxDuration: 15000,
    speedRange: [0.95, 1.3],
    densityRange: [0.72, 0.9],
    windRange: [-0.4, 0.45],
  },
  flurry: {
    minDuration: 7000,
    maxDuration: 11000,
    speedRange: [1.85, 2.5],
    densityRange: [0.95, 1.0],
    windRange: [0.7, 1.35],
  },
};

const randRange = (min, max) => min + Math.random() * (max - min);

export default function SnowfallBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = null;
    let lastTimestamp = performance.now();
    let isLightTheme =
      document.documentElement.getAttribute("data-theme") === "light";

    let pointerWind = 0;
    let weatherWind = 0.15;
    let targetWeatherWind = 0.15;
    let speedMultiplier = 1.0;
    let targetSpeedMultiplier = 1.0;
    let activeRatio = 0.8;
    let targetActiveRatio = 0.8;

    let currentPhase = "steady";
    let phasesSinceCalm = 1;
    let nextPhaseChangeAt = performance.now() + randRange(8000, 12000);

    const pickNextPhase = (now) => {
      let nextPhase;

      if (currentPhase === "calm") {
        // After a pause, ease back in with slow or steady snow
        nextPhase = Math.random() < 0.7 ? "gentle" : "steady";
        phasesSinceCalm = 0;
      } else if (phasesSinceCalm >= 3 && Math.random() < 0.65) {
        // Periodically stop snowfall for a calm winter moment
        nextPhase = "calm";
        phasesSinceCalm = 0;
      } else {
        const candidates = ["gentle", "steady", "flurry", "calm"].filter(
          (p) => p !== currentPhase && (p !== "calm" || phasesSinceCalm >= 2)
        );
        nextPhase = candidates[Math.floor(Math.random() * candidates.length)];
        if (nextPhase === "calm") {
          phasesSinceCalm = 0;
        } else {
          phasesSinceCalm += 1;
        }
      }

      currentPhase = nextPhase;
      const cfg = WEATHER_STATES[nextPhase];

      targetSpeedMultiplier = randRange(cfg.speedRange[0], cfg.speedRange[1]);
      targetActiveRatio = randRange(cfg.densityRange[0], cfg.densityRange[1]);

      if (nextPhase === "flurry") {
        const direction = Math.random() < 0.5 ? -1 : 1;
        targetWeatherWind =
          direction * randRange(cfg.windRange[0], cfg.windRange[1]);
      } else {
        targetWeatherWind = randRange(cfg.windRange[0], cfg.windRange[1]);
      }

      nextPhaseChangeAt = now + randRange(cfg.minDuration, cfg.maxDuration);
    };

    const getFlakeCount = (w) => {
      if (w < 640) return 60;
      if (w < 1024) return 95;
      return 130;
    };

    const createFlake = (randomY = true, isActive = true) => {
      const layerRoll = Math.random();
      let radius;
      let speedY;
      let opacity;
      let sway;
      let kind = "dot";

      if (layerRoll < 0.5) {
        radius = 0.9 + Math.random() * 1.1;
        speedY = 0.35 + Math.random() * 0.45;
        opacity = 0.25 + Math.random() * 0.28;
        sway = 0.15 + Math.random() * 0.25;
      } else if (layerRoll < 0.82) {
        radius = 1.9 + Math.random() * 1.4;
        speedY = 0.72 + Math.random() * 0.6;
        opacity = 0.42 + Math.random() * 0.32;
        sway = 0.3 + Math.random() * 0.4;
        kind = "glow";
      } else if (layerRoll < 0.92) {
        radius = 3.2 + Math.random() * 1.5;
        speedY = 1.05 + Math.random() * 0.7;
        opacity = 0.52 + Math.random() * 0.28;
        sway = 0.45 + Math.random() * 0.5;
        kind = "glow";
      } else {
        radius = 4.2 + Math.random() * 2.8;
        speedY = 0.75 + Math.random() * 0.55;
        opacity = 0.35 + Math.random() * 0.32;
        sway = 0.4 + Math.random() * 0.45;
        kind = "crystal";
      }

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -radius * 3 - Math.random() * 160,
        radius,
        speedY,
        opacity,
        sway,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.008 + Math.random() * 0.015,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        kind,
        coolTint: Math.random() > 0.55,
        active: isActive,
        fade: isActive ? 1 : 0,
      };
    };

    let flakes = [];
    const sparkles = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          const shouldBeActive =
            flakes.length < Math.round(targetCount * activeRatio);
          flakes.push(createFlake(true, shouldBeActive));
        }
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    const drawCrystal = (x, y, size, rotation, rgb, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
      ctx.lineWidth = Math.max(0.75, size * 0.14);
      ctx.lineCap = "round";

      for (let arm = 0; arm < 6; arm++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -size);
        ctx.moveTo(0, -size * 0.58);
        ctx.lineTo(-size * 0.24, -size * 0.78);
        ctx.moveTo(0, -size * 0.58);
        ctx.lineTo(size * 0.24, -size * 0.78);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
      ctx.restore();
    };

    const drawFlake = (flake) => {
      const baseAlpha = flake.opacity * flake.fade;
      if (baseAlpha <= 0.005) return;

      const alpha = isLightTheme ? baseAlpha * 0.55 : baseAlpha;
      const rgb = isLightTheme
        ? flake.coolTint
          ? "56, 189, 248"
          : "99, 102, 241"
        : flake.coolTint
          ? "186, 230, 253"
          : "255, 255, 255";

      if (flake.kind === "crystal") {
        drawCrystal(
          flake.x,
          flake.y,
          flake.radius,
          flake.rotation,
          rgb,
          alpha
        );
      } else if (flake.kind === "glow") {
        const gradient = ctx.createRadialGradient(
          flake.x,
          flake.y,
          0,
          flake.x,
          flake.y,
          flake.radius * 2.1
        );
        gradient.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        gradient.addColorStop(0.45, `rgba(${rgb}, ${alpha * 0.4})`);
        gradient.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(flake.x, flake.y, flake.radius * 2.1, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const spawnClickBurst = (x, y) => {
      if (reducedMotionQuery.matches) return;
      const count = 8;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 0.7 + Math.random() * 1.4;
        sparkles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          size: 2.2 + Math.random() * 2.4,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.08,
          life: 1,
          decay: 0.018 + Math.random() * 0.012,
          isCrystal: i % 2 === 0,
        });
      }
      if (sparkles.length > 48) {
        sparkles.splice(0, sparkles.length - 48);
      }
    };

    const renderFrame = (shouldStep, now = performance.now()) => {
      ctx.clearRect(0, 0, width, height);

      const dt = shouldStep
        ? Math.min((now - lastTimestamp) / 16.667, 2.5)
        : 0;
      lastTimestamp = now;

      let effectiveSpeed = speedMultiplier;
      let combinedWind = weatherWind + pointerWind;

      if (shouldStep) {
        if (now >= nextPhaseChangeAt) {
          pickNextPhase(now);
        }

        // Smoothly interpolate weather parameters for natural transitions
        const ease = 1 - Math.pow(0.988, dt);
        speedMultiplier += (targetSpeedMultiplier - speedMultiplier) * ease;
        weatherWind += (targetWeatherWind - weatherWind) * ease;
        activeRatio += (targetActiveRatio - activeRatio) * ease;

        // Subtle organic breeze & speed surge wave
        const gustWave =
          1 + Math.sin(now * 0.00075) * 0.14 + Math.cos(now * 0.0017) * 0.06;
        effectiveSpeed = speedMultiplier * gustWave;
        combinedWind =
          weatherWind * (1 + Math.sin(now * 0.00055) * 0.25) + pointerWind;
      }

      const desiredActiveCount = Math.round(flakes.length * activeRatio);
      const isStopping = targetActiveRatio === 0;

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        const allowed = i < desiredActiveCount;

        if (shouldStep) {
          if (!flake.active && allowed) {
            // Wake flake gracefully from above the viewport
            flake.active = true;
            flake.x = Math.random() * width;
            flake.y = -flake.radius * 3 - Math.random() * 140;
            flake.fade = 0;
          }

          if (flake.active) {
            if (isStopping) {
              // Gently fade out remaining flakes as snowfall pauses
              flake.fade = Math.max(0, flake.fade - 0.0045 * dt);
              if (flake.fade <= 0.01) {
                flake.active = false;
                continue;
              }
            } else if (allowed) {
              flake.fade = Math.min(1, flake.fade + 0.015 * dt);
            }

            flake.phase += flake.phaseSpeed * (0.7 + effectiveSpeed * 0.3) * dt;
            flake.rotation += flake.rotationSpeed * effectiveSpeed * dt;
            flake.y += flake.speedY * effectiveSpeed * dt;
            flake.x +=
              (Math.sin(flake.phase) * flake.sway +
                combinedWind * (flake.radius * 0.42)) *
              dt;

            if (flake.y > height + flake.radius * 3) {
              if (allowed && !isStopping) {
                flake.y = -flake.radius * 3;
                flake.x = Math.random() * width;
              } else {
                flake.active = false;
                flake.fade = 0;
              }
            }

            if (flake.x > width + flake.radius * 3) {
              flake.x = -flake.radius * 3;
            } else if (flake.x < -flake.radius * 3) {
              flake.x = width + flake.radius * 3;
            }
          }
        }

        if (flake.active) {
          drawFlake(flake);
        }
      }

      // Draw interactive click snow sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        if (shouldStep) {
          s.x += (s.vx + combinedWind * 0.3) * dt;
          s.y += s.vy * dt;
          s.vy += 0.035 * dt;
          s.vx *= Math.pow(0.98, dt);
          s.rotation += s.rotationSpeed * dt;
          s.life -= s.decay * dt;
        }

        if (s.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }

        const rgb = isLightTheme ? "56, 189, 248" : "224, 242, 254";
        const alpha = (isLightTheme ? 0.5 : 0.72) * s.life;

        if (s.isCrystal) {
          drawCrystal(s.x, s.y, s.size, s.rotation, rgb, alpha);
        } else {
          ctx.beginPath();
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
          ctx.arc(s.x, s.y, s.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const animate = (now) => {
      if (document.hidden || reducedMotionQuery.matches) {
        animationFrameId = null;
        return;
      }
      renderFrame(true, now);
      animationFrameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (reducedMotionQuery.matches) {
        renderFrame(false);
        return;
      }
      if (!animationFrameId && !document.hidden) {
        lastTimestamp = performance.now();
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (e) => {
      const normalized = e.clientX / Math.max(width, 1) - 0.5;
      pointerWind = normalized * 0.55;
    };

    const handleClick = (e) => {
      spawnClickBurst(e.clientX, e.clientY);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else {
        startAnimation();
      }
    };

    const handleReducedMotionChange = () => {
      if (reducedMotionQuery.matches) {
        if (animationFrameId) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
        renderFrame(false);
      } else {
        startAnimation();
      }
    };

    const themeObserver = new MutationObserver(() => {
      isLightTheme =
        document.documentElement.getAttribute("data-theme") === "light";
      if (reducedMotionQuery.matches) {
        renderFrame(false);
      }
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize();
    startAnimation();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return (
    <>
      {/* Winter Aurora Borealis & Frosted Ambient Atmosphere */}
      <div
        aria-hidden="true"
        className="winter-atmosphere pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="winter-aurora winter-aurora-1" />
        <div className="winter-aurora winter-aurora-2" />
        <div className="winter-frost-vignette" />
      </div>

      {/* Interactive Snowfall & Crystalline Flakes Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
    </>
  );
}
