import { useEffect, useRef } from 'react';

const DEFAULT_IDS = [
  1593500, 1245620, 1174180, 1888930,
  271590, 292030, 1817070, 1151640,
  814380, 1091500, 289070, 1551360,
];

const rot = (n: number, len = DEFAULT_IDS.length) =>
  Array.from({ length: len }, (_, i) => (i + n) % len);

const DEFAULT_COLUMNS = [
  { order: rot(0), speed: 30, dir: 1, alpha: 0.8 },
  { order: rot(0).reverse(), speed: 40, dir: -1, alpha: 0.4 },
  { order: rot(2), speed: 35, dir: 1, alpha: 1 },
  { order: rot(4), speed: 45, dir: -1, alpha: 1 },
  { order: rot(6), speed: 38, dir: 1, alpha: 0.4 },
  { order: rot(1), speed: 32, dir: -1, alpha: 0.8 },
];

export function CoverBackground({ ids = DEFAULT_IDS, columns = DEFAULT_COLUMNS, gap = 20, className = '' }: {ids?: number[];columns?: typeof DEFAULT_COLUMNS;gap?: number;className?: string}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !ctx) return;

    const images = ids.map((id) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${id}/library_600x900.jpg`;
      return img;
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(canvas.offsetWidth * dpr);
      canvas.height = Math.floor(canvas.offsetHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    const t0 = performance.now();
    const angle = (-10 * Math.PI) / 180;
    const skewY = Math.tan((20 * Math.PI) / 180);

    const draw = (now: number) => {
      const elapsed = (now - t0) / 1000;
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.fillStyle = '#0e141b';
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(angle);
      ctx.transform(1, skewY, 0, 1, 0, 0);

      const planeW = width * 1.5;
      const planeH = height * 1.5;
      const colW = Math.min(planeW * 0.16, 280);
      const cardH = colW * 1.5;
      const step = cardH + gap;
      const loopHeight = step * ids.length;
      const startX = -(columns.length * colW + (columns.length - 1) * gap) / 2;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;

      columns.forEach((col, c) => {
        const x = startX + c * (colW + gap);
        const offset = (elapsed * (loopHeight / col.speed) * col.dir) % loopHeight;
        ctx.globalAlpha = col.alpha;

        let index = 0;
        for (let y = -planeH / 2 - loopHeight + offset; y < planeH / 2 + step; y += step) {
          const img = images[col.order[index++ % col.order.length]];
          if (img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, x, y, colW, cardH);
          } else {
            ctx.fillStyle = '#17202a';
            ctx.fillRect(x, y, colW, cardH);
          }
          ctx.strokeRect(x, y, colW, cardH);
        }
      });

      ctx.restore();
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [ids, columns, gap]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,20,27,0.35)_0%,rgba(14,20,27,0.85)_70%,#0e141b_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-t from-[#0b1118] to-transparent" />
    </div>
  );
}