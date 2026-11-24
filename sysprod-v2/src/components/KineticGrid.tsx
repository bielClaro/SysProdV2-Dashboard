import React, { useEffect, useRef } from 'react';

// ─── Fundo Cinético Interativo ──────────────────────────────────────────────
export function KineticGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };
    const ripples = [];

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    const handleClick = (e) => {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 0, alpha: 0.45 });
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);

    const spacing = 48;
    let time = 0;

    const render = () => {
      time += 0.015;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 380);
        grad.addColorStop(0, 'rgba(0, 114, 206, 0.14)');
        grad.addColorStop(0.5, 'rgba(0, 114, 206, 0.04)');
        grad.addColorStop(1, 'rgba(0, 114, 206, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;

      const getPoint = (c, r) => {
        const baseX = (c - 0.5) * spacing;
        const baseY = (r - 0.5) * spacing;
        const waveX = Math.sin(time + r * 0.35) * 3;
        const waveY = Math.cos(time + c * 0.35) * 3;

        let dx = baseX + waveX - mouse.x;
        let dy = baseY + waveY - mouse.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        let offsetX = 0;
        let offsetY = 0;
        let depth = 0;
        const maxDist = 240;

        if (dist < maxDist && dist > 0) {
          const falloff = Math.pow(1 - dist / maxDist, 2.2);
          depth = falloff;
          const pinchForce = falloff * 22;
          offsetX = -(dx / dist) * pinchForce;
          offsetY = -(dy / dist) * pinchForce + falloff * 14;
        }

        for (let i = 0; i < ripples.length; i++) {
          const rip = ripples[i];
          const rdx = baseX - rip.x;
          const rdy = baseY - rip.y;
          const rdist = Math.sqrt(rdx * rdx + rdy * rdy);
          const band = Math.abs(rdist - rip.radius);
          if (band < 65 && rdist > 0) {
            const rFalloff = (1 - band / 65) * rip.alpha;
            offsetX -= (rdx / rdist) * (10 * rFalloff);
            offsetY -= (rdy / rdist) * (10 * rFalloff) - rFalloff * 8;
            depth = Math.max(depth, rFalloff * 0.7);
          }
        }

        return { x: baseX + waveX + offsetX, y: baseY + waveY + offsetY, dist, depth };
      };

      const grid = [];
      for (let r = 0; r < rows; r++) {
        grid[r] = [];
        for (let c = 0; c < cols; c++) {
          grid[r][c] = getPoint(c, r);
        }
      }

      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const pt = grid[r][c];
          const proximity = Math.max(0, 1 - pt.dist / 260);
          const rimHighlight = Math.sin(proximity * Math.PI);

          if (c < cols - 1) {
            const right = grid[r][c + 1];
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(right.x, right.y);
            ctx.strokeStyle =
              proximity > 0.05
                ? `rgba(59, 130, 246, ${0.04 + rimHighlight * 0.18})`
                : 'rgba(255, 255, 255, 0.035)';
            ctx.stroke();
          }

          if (r < rows - 1) {
            const down = grid[r + 1][c];
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
            ctx.lineTo(down.x, down.y);
            ctx.strokeStyle =
              proximity > 0.05
                ? `rgba(59, 130, 246, ${0.04 + rimHighlight * 0.18})`
                : 'rgba(255, 255, 255, 0.035)';
            ctx.stroke();
          }

          if (proximity > 0.05) {
            const nodeRadius = Math.max(0.6, 1.5 - pt.depth * 0.7 + rimHighlight * 1.1);
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, nodeRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 114, 206, ${0.25 + rimHighlight * 0.65})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 0.8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
            ctx.fill();
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 6;
        ripples[i].alpha *= 0.96;
        if (ripples[i].alpha < 0.01) {
          ripples.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
}
