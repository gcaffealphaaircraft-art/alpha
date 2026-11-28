
"use client";

import { useEffect, useRef } from "react";

export default function WinterAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let width = 0;
    let height = 0;
    let snowflakes = [];
    let sparkles = [];
    let wind = 0;
    let frameId;
    let isRunning = false;

    const SNOW_COUNT = 40;
    const SPARKLE_COUNT = 15;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = width + "px";
      canvas.style.height = height + "px";

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createSnow();
      createSparkles();
    }

    function createSnow() {
      snowflakes = [];

      for (let i = 0; i < SNOW_COUNT; i++) {
        snowflakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.7 + Math.random() * 3,
          speed: 0.25 + Math.random() * 0.8,
          drift: Math.random() * 0.8 - 0.4,
          opacity: 0.25 + Math.random() * 0.7,
          phase: Math.random() * Math.PI * 2,
          rotation: Math.random() * Math.PI,
          rotationSpeed: (Math.random() - 0.5) * 0.015,
        });
      }
    }

    function createSparkles() {
      sparkles = [];

      for (let i = 0; i < SPARKLE_COUNT; i++) {
        sparkles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.5 + Math.random() * 1.5,
          opacity: Math.random(),
          phase: Math.random() * Math.PI * 2,
          speed: 0.01 + Math.random() * 0.025,
        });
      }
    }

    function drawSnowflake(x, y, radius, rotation, opacity) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);

      ctx.globalAlpha = opacity;
      ctx.strokeStyle = "#EAF7FF";
      ctx.lineWidth = Math.max(0.5, radius * 0.25);
      ctx.lineCap = "round";

      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -radius * 2.2);

        ctx.moveTo(0, -radius * 1.1);
        ctx.lineTo(-radius * 0.65, -radius * 1.7);

        ctx.moveTo(0, -radius * 1.1);
        ctx.lineTo(radius * 0.65, -radius * 1.7);

        ctx.stroke();
      }

      ctx.restore();
    }

    function drawSnow(time) {
      wind = Math.sin(time * 0.0003) * 0.8;

      snowflakes.forEach((s) => {
        s.y += s.speed;

        s.x +=
          s.drift +
          wind +
          Math.sin(time * 0.001 + s.phase) * 0.4;

        s.rotation += s.rotationSpeed;

        if (s.y > height + 15) {
          s.y = -15;
          s.x = Math.random() * width;
        }

        if (s.x > width + 15) s.x = -15;
        if (s.x < -15) s.x = width + 15;

        if (s.radius > 2.3) {
          drawSnowflake(
            s.x,
            s.y,
            s.radius,
            s.rotation,
            s.opacity
          );
        } else {
          ctx.globalAlpha = s.opacity;
          ctx.fillStyle = "#FFFFFF";
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#BDE8FF";

          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    function drawSparkles() {
      sparkles.forEach((s) => {
        s.phase += s.speed;

        const opacity = (Math.sin(s.phase) + 1) / 2;

        ctx.globalAlpha = opacity * 0.7;
        ctx.fillStyle = "#DDF5FF";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#B9E8FF";

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function animate(time) {
      if (!isRunning) return;

      ctx.clearRect(0, 0, width, height);

      drawSnow(time);
      drawSparkles();

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      frameId = requestAnimationFrame(animate);
    }

    function startAnimation() {
      if (isRunning || document.hidden) return;

      isRunning = true;
      frameId = requestAnimationFrame(animate);
    }

    function stopAnimation() {
      isRunning = false;
      cancelAnimationFrame(frameId);
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stopAnimation();
      } else {
        startAnimation();
      }
    }

    resize();

    window.addEventListener("resize", resize);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    startAnimation();

    return () => {
      stopAnimation();

      window.removeEventListener("resize", resize);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="winterCanvas"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}
