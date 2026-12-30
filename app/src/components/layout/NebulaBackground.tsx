import { useEffect, useRef } from 'react';

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface NebulaCloud {
  /** Normalized anchor position (0..1) */
  anchorX: number;
  anchorY: number;
  /** Radius relative to viewport max dimension */
  radiusRatio: number;
  /** Elliptical squash/stretch */
  aspectX: number;
  aspectY: number;
  /** Base rotation in radians */
  baseRotation: number;
  /** Rotation drift speed */
  rotationSpeed: number;
  /** Layered sinusoidal flow parameters */
  freqX1: number;
  freqX2: number;
  freqY1: number;
  freqY2: number;
  ampX: number;
  ampY: number;
  phaseX: number;
  phaseY: number;
  pulseFreq: number;
  pulsePhase: number;
  /** Palette colors */
  coreColor: RGB;
  midColor: RGB;
  edgeColor: RGB;
  /** Base opacity (kept calibrated for #EDEDED text legibility) */
  alpha: number;
  /** Responsiveness to pointer gravity & swirl */
  pointerInfluence: number;
  swirlDirection: 1 | -1;
}

const PALETTE = {
  burntOrange: { r: 217, g: 95, b: 43 }, // #D95F2B
  ember: { r: 234, g: 115, b: 64 }, // #EA7340
  deepRust: { r: 138, g: 51, b: 18 }, // #8A3312
  darkRust: { r: 74, g: 24, b: 8 }, // #4A1808
} as const;

/** Downscale internal canvas buffer for velvety natural smoke blur and 60fps efficiency */
const BUFFER_SCALE = 0.6;
const MAX_DPR = 1.5;

const NEBULA_CLOUDS: readonly NebulaCloud[] = [
  // Deep-rust foundational atmospheric clouds
  {
    anchorX: 0.22,
    anchorY: 0.24,
    radiusRatio: 0.56,
    aspectX: 1.35,
    aspectY: 0.85,
    baseRotation: 0.35,
    rotationSpeed: 0.025,
    freqX1: 0.14,
    freqX2: 0.07,
    freqY1: 0.11,
    freqY2: 0.06,
    ampX: 0.09,
    ampY: 0.07,
    phaseX: 0.2,
    phaseY: 1.1,
    pulseFreq: 0.18,
    pulsePhase: 0.4,
    coreColor: PALETTE.deepRust,
    midColor: PALETTE.darkRust,
    edgeColor: PALETTE.darkRust,
    alpha: 0.26,
    pointerInfluence: 0.35,
    swirlDirection: 1,
  },
  {
    anchorX: 0.78,
    anchorY: 0.72,
    radiusRatio: 0.6,
    aspectX: 1.25,
    aspectY: 0.88,
    baseRotation: -0.45,
    rotationSpeed: -0.02,
    freqX1: 0.12,
    freqX2: 0.05,
    freqY1: 0.15,
    freqY2: 0.08,
    ampX: 0.1,
    ampY: 0.08,
    phaseX: 2.3,
    phaseY: 0.7,
    pulseFreq: 0.15,
    pulsePhase: 2.1,
    coreColor: PALETTE.deepRust,
    midColor: PALETTE.darkRust,
    edgeColor: PALETTE.darkRust,
    alpha: 0.24,
    pointerInfluence: 0.32,
    swirlDirection: -1,
  },
  {
    anchorX: 0.52,
    anchorY: 0.48,
    radiusRatio: 0.52,
    aspectX: 1.4,
    aspectY: 0.78,
    baseRotation: 0.15,
    rotationSpeed: 0.018,
    freqX1: 0.09,
    freqX2: 0.17,
    freqY1: 0.12,
    freqY2: 0.05,
    ampX: 0.08,
    ampY: 0.09,
    phaseX: 4.1,
    phaseY: 2.8,
    pulseFreq: 0.14,
    pulsePhase: 3.7,
    coreColor: PALETTE.burntOrange,
    midColor: PALETTE.deepRust,
    edgeColor: PALETTE.darkRust,
    alpha: 0.16,
    pointerInfluence: 0.48,
    swirlDirection: 1,
  },

  // Mid-layer burnt-orange billowing plumes
  {
    anchorX: 0.74,
    anchorY: 0.26,
    radiusRatio: 0.42,
    aspectX: 1.3,
    aspectY: 0.82,
    baseRotation: 0.72,
    rotationSpeed: -0.032,
    freqX1: 0.18,
    freqX2: 0.09,
    freqY1: 0.14,
    freqY2: 0.08,
    ampX: 0.11,
    ampY: 0.08,
    phaseX: 1.6,
    phaseY: 3.9,
    pulseFreq: 0.22,
    pulsePhase: 1.2,
    coreColor: PALETTE.burntOrange,
    midColor: PALETTE.deepRust,
    edgeColor: PALETTE.darkRust,
    alpha: 0.18,
    pointerInfluence: 0.65,
    swirlDirection: -1,
  },
  {
    anchorX: 0.26,
    anchorY: 0.74,
    radiusRatio: 0.44,
    aspectX: 1.22,
    aspectY: 0.9,
    baseRotation: -0.62,
    rotationSpeed: 0.028,
    freqX1: 0.16,
    freqX2: 0.08,
    freqY1: 0.19,
    freqY2: 0.07,
    ampX: 0.1,
    ampY: 0.1,
    phaseX: 3.4,
    phaseY: 1.9,
    pulseFreq: 0.2,
    pulsePhase: 4.5,
    coreColor: PALETTE.burntOrange,
    midColor: PALETTE.deepRust,
    edgeColor: PALETTE.darkRust,
    alpha: 0.17,
    pointerInfluence: 0.62,
    swirlDirection: 1,
  },
  {
    anchorX: 0.46,
    anchorY: 0.18,
    radiusRatio: 0.36,
    aspectX: 1.45,
    aspectY: 0.74,
    baseRotation: -0.22,
    rotationSpeed: 0.035,
    freqX1: 0.21,
    freqX2: 0.11,
    freqY1: 0.15,
    freqY2: 0.09,
    ampX: 0.12,
    ampY: 0.07,
    phaseX: 5.2,
    phaseY: 0.4,
    pulseFreq: 0.25,
    pulsePhase: 2.8,
    coreColor: PALETTE.ember,
    midColor: PALETTE.burntOrange,
    edgeColor: PALETTE.deepRust,
    alpha: 0.12,
    pointerInfluence: 0.78,
    swirlDirection: -1,
  },

  // Upper ember wisps for organic depth & shimmer
  {
    anchorX: 0.62,
    anchorY: 0.62,
    radiusRatio: 0.32,
    aspectX: 1.38,
    aspectY: 0.76,
    baseRotation: 0.94,
    rotationSpeed: -0.04,
    freqX1: 0.23,
    freqX2: 0.12,
    freqY1: 0.18,
    freqY2: 0.1,
    ampX: 0.11,
    ampY: 0.09,
    phaseX: 0.9,
    phaseY: 4.6,
    pulseFreq: 0.28,
    pulsePhase: 0.9,
    coreColor: PALETTE.ember,
    midColor: PALETTE.burntOrange,
    edgeColor: PALETTE.deepRust,
    alpha: 0.11,
    pointerInfluence: 0.9,
    swirlDirection: 1,
  },
  {
    anchorX: 0.18,
    anchorY: 0.48,
    radiusRatio: 0.3,
    aspectX: 1.28,
    aspectY: 0.82,
    baseRotation: -0.88,
    rotationSpeed: 0.038,
    freqX1: 0.24,
    freqX2: 0.1,
    freqY1: 0.2,
    freqY2: 0.11,
    ampX: 0.09,
    ampY: 0.11,
    phaseX: 2.7,
    phaseY: 5.1,
    pulseFreq: 0.26,
    pulsePhase: 3.3,
    coreColor: PALETTE.ember,
    midColor: PALETTE.burntOrange,
    edgeColor: PALETTE.darkRust,
    alpha: 0.1,
    pointerInfluence: 0.85,
    swirlDirection: -1,
  },
  {
    anchorX: 0.84,
    anchorY: 0.46,
    radiusRatio: 0.34,
    aspectX: 1.18,
    aspectY: 0.86,
    baseRotation: 0.5,
    rotationSpeed: -0.03,
    freqX1: 0.19,
    freqX2: 0.08,
    freqY1: 0.22,
    freqY2: 0.09,
    ampX: 0.08,
    ampY: 0.1,
    phaseX: 4.8,
    phaseY: 2.2,
    pulseFreq: 0.24,
    pulsePhase: 5.4,
    coreColor: PALETTE.burntOrange,
    midColor: PALETTE.deepRust,
    edgeColor: PALETTE.darkRust,
    alpha: 0.13,
    pointerInfluence: 0.72,
    swirlDirection: 1,
  },
];

function rgba({ r, g, b }: RGB, alpha: number): string {
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`;
}

export function NebulaBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = 1;
    let height = 1;
    let rafId: number | null = null;
    let elapsedTime = 0;
    let lastTimestamp = 0;

    // Normalized pointer state (0..1) with smooth lerp inertia
    const pointer = {
      targetX: 0.5,
      targetY: 0.5,
      currentX: 0.5,
      currentY: 0.5,
      targetIntensity: 0,
      currentIntensity: 0,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const scale = dpr * BUFFER_SCALE;
      const cssWidth = Math.max(window.innerWidth, 1);
      const cssHeight = Math.max(window.innerHeight, 1);

      width = Math.max(Math.round(cssWidth * scale), 1);
      height = Math.max(Math.round(cssHeight * scale), 1);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const drawCloud = (
      x: number,
      y: number,
      radius: number,
      aspectX: number,
      aspectY: number,
      rotation: number,
      coreColor: RGB,
      midColor: RGB,
      edgeColor: RGB,
      alpha: number,
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.scale(aspectX, aspectY);

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      gradient.addColorStop(0, rgba(coreColor, alpha));
      gradient.addColorStop(0.32, rgba(midColor, alpha * 0.62));
      gradient.addColorStop(0.68, rgba(edgeColor, alpha * 0.22));
      gradient.addColorStop(1, rgba(edgeColor, 0));

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = (time: number, interactive: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const maxDim = Math.max(width, height);
      const pointerPxX = pointer.currentX * width;
      const pointerPxY = pointer.currentY * height;
      const influenceRadius = maxDim * 0.48;
      const influenceRadiusSq = influenceRadius * influenceRadius;

      // Screen composite blends layered plumes organically without blowing out luminance
      ctx.globalCompositeOperation = 'screen';

      for (let i = 0; i < NEBULA_CLOUDS.length; i += 1) {
        const cloud = NEBULA_CLOUDS[i];

        // Multi-harmonic organic sinusoidal drift
        const driftX =
          (Math.sin(time * cloud.freqX1 + cloud.phaseX) * 0.65 +
            Math.cos(time * cloud.freqX2 + cloud.phaseX * 1.7) * 0.35) *
          cloud.ampX;
        const driftY =
          (Math.cos(time * cloud.freqY1 + cloud.phaseY) * 0.65 +
            Math.sin(time * cloud.freqY2 + cloud.phaseY * 1.3) * 0.35) *
          cloud.ampY;

        let cx = (cloud.anchorX + driftX) * width;
        let cy = (cloud.anchorY + driftY) * height;
        let rotation = cloud.baseRotation + time * cloud.rotationSpeed;

        const breath = 1 + Math.sin(time * cloud.pulseFreq + cloud.pulsePhase) * 0.08;
        let radius = cloud.radiusRatio * maxDim * breath;
        let alpha = cloud.alpha;

        // Interactive pointer gravity + subtle vortex swirl
        if (interactive && pointer.currentIntensity > 0.002) {
          const dx = pointerPxX - cx;
          const dy = pointerPxY - cy;
          const distSq = dx * dx + dy * dy;
          const falloff = Math.exp(-distSq / (influenceRadiusSq * 1.15));
          const strength = falloff * pointer.currentIntensity * cloud.pointerInfluence;

          if (strength > 0.001) {
            // Gentle gravitational pull toward cursor
            cx += dx * strength * 0.16;
            cy += dy * strength * 0.16;

            // Subtle tangential swirl around cursor
            cx += -dy * cloud.swirlDirection * strength * 0.09;
            cy += dx * cloud.swirlDirection * strength * 0.09;

            // Gentle rotational twist and soft bloom boost
            rotation += cloud.swirlDirection * strength * 0.35;
            radius *= 1 + strength * 0.06;
            alpha = Math.min(alpha * (1 + strength * 0.28), 0.34);
          }
        }

        drawCloud(
          cx,
          cy,
          radius,
          cloud.aspectX,
          cloud.aspectY,
          rotation,
          cloud.coreColor,
          cloud.midColor,
          cloud.edgeColor,
          alpha,
        );
      }

      // Soft interactive burnt-orange nebula glow following the pointer
      if (interactive && pointer.currentIntensity > 0.005) {
        const glowIntensity = pointer.currentIntensity;
        const outerRadius = maxDim * 0.34;
        const innerRadius = maxDim * 0.16;

        drawCloud(
          pointerPxX,
          pointerPxY,
          outerRadius,
          1.12,
          0.92,
          time * 0.18,
          PALETTE.burntOrange,
          PALETTE.deepRust,
          PALETTE.darkRust,
          0.14 * glowIntensity,
        );

        // Subtle ember core highlight
        ctx.globalCompositeOperation = 'lighter';
        drawCloud(
          pointerPxX,
          pointerPxY,
          innerRadius,
          1.05,
          0.95,
          -time * 0.24,
          PALETTE.ember,
          PALETTE.burntOrange,
          PALETTE.deepRust,
          0.075 * glowIntensity,
        );
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    const tick = (timestamp: number) => {
      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      }

      // Clamp dt to avoid jumps after tab backgrounding
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;
      elapsedTime += dt;

      // Smooth frame-rate-independent lerp inertia for pointer tracking
      const posLerp = 1 - Math.exp(-dt * 3.8);
      const intensityLerp = 1 - Math.exp(-dt * 2.6);

      pointer.currentX += (pointer.targetX - pointer.currentX) * posLerp;
      pointer.currentY += (pointer.targetY - pointer.currentY) * posLerp;
      pointer.currentIntensity +=
        (pointer.targetIntensity - pointer.currentIntensity) * intensityLerp;

      renderFrame(elapsedTime, true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastTimestamp = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      pointer.targetX = Math.min(Math.max(event.clientX / vw, 0), 1);
      pointer.targetY = Math.min(Math.max(event.clientY / vh, 0), 1);
      pointer.targetIntensity = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0.5;
      pointer.targetY = 0.5;
      pointer.targetIntensity = 0;
    };

    const handleResize = () => {
      resize();
      if (prefersReducedMotion) {
        renderFrame(0, false);
      }
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopLoop();
        pointer.targetX = 0.5;
        pointer.targetY = 0.5;
        pointer.currentX = 0.5;
        pointer.currentY = 0.5;
        pointer.targetIntensity = 0;
        pointer.currentIntensity = 0;
        renderFrame(0, false);
      } else {
        startLoop();
      }
    };

    resize();

    if (prefersReducedMotion) {
      // Single calm static orange nebula composition without rAF loop
      renderFrame(0, false);
    } else {
      startLoop();
    }

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    reducedMotionQuery.addEventListener('change', handleMotionPreferenceChange);

    return () => {
      stopLoop();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionPreferenceChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
