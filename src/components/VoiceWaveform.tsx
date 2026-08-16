import React, { useEffect, useRef } from 'react';

interface VoiceWaveformProps {
  active: boolean;
  color?: string;
  barsCount?: number;
  height?: number;
}

export const VoiceWaveform: React.FC<VoiceWaveformProps> = ({
  active,
  color = '#0284c7',
  barsCount = 28,
  height = 48
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const h = canvas.height;
      const barWidth = Math.max(2, (width / barsCount) - 3);
      const centerY = h / 2;

      phase += active ? 0.15 : 0.03;

      for (let i = 0; i < barsCount; i++) {
        const x = i * (barWidth + 3) + 2;
        // Calculate dynamic height based on sine waves and random noise if active
        let barHeight = 4;
        if (active) {
          const sine1 = Math.sin(phase + i * 0.3);
          const sine2 = Math.cos(phase * 1.4 + i * 0.2);
          const noise = Math.random() * 0.3;
          barHeight = Math.max(6, Math.abs(sine1 * 0.6 + sine2 * 0.4 + noise) * (h * 0.85));
        } else {
          barHeight = 4 + Math.sin(phase + i * 0.2) * 2;
        }

        const gradient = ctx.createLinearGradient(0, centerY - barHeight / 2, 0, centerY + barHeight / 2);
        gradient.addColorStop(0, color);
        gradient.addColorStop(0.5, '#38bdf8');
        gradient.addColorStop(1, color);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        // Rounded bar
        const rx = 2;
        const top = centerY - barHeight / 2;
        ctx.roundRect(x, top, barWidth, barHeight, rx);
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [active, color, barsCount]);

  return (
    <div className="w-full flex items-center justify-center py-2" style={{ height }}>
      <canvas
        ref={canvasRef}
        width={320}
        height={height}
        className="w-full max-w-sm h-full object-contain"
        aria-hidden="true"
      />
    </div>
  );
};
