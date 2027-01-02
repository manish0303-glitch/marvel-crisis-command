// Real-time Animated Crisis Dispatch Video Player (HTML5 Canvas + Bespoke Scene Art + Theme VFX)
// Gives every one of the 50 crises a smooth, fast-loading cinematic tactical video feed with Play/Pause & timeline!

window.CrisisVideo = (() => {
  const CLIP_DURATION = 9.0; // seconds per loop
  const IMAGE_CACHE = {};

  let rafId = null;
  let activeCanvas = null;
  let activeMission = null;
  let playing = true;
  let elapsed = 0;
  let lastTs = 0;
  let particles = [];

  function loadSceneImage(tag) {
    const key = tag || 'siege';
    if (IMAGE_CACHE[key]) return IMAGE_CACHE[key];
    const img = new Image();
    img.src = `assets/crises/${key}.jpg`;
    IMAGE_CACHE[key] = img;
    return img;
  }

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function initParticles(tag, seed) {
    const list = [];
    const count = tag === 'covert' ? 42 : tag === 'cosmic' ? 48 : 28;
    let s = seed || 1337;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
    for (let i = 0; i < count; i++) {
      list.push({
        x: rnd(),
        y: rnd(),
        speed: 0.15 + rnd() * 0.55,
        size: 1 + rnd() * 2.4,
        phase: rnd() * Math.PI * 2
      });
    }
    return list;
  }

  function drawVfx(ctx, w, h, tag, t) {
    if (tag === 'covert') {
      // Sweeping searchlight + slanted rain
      const beamX = w * (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.9)));
      const grad = ctx.createLinearGradient(beamX, 0, beamX + 70, h);
      grad.addColorStop(0, 'rgba(241, 245, 249, 0.18)');
      grad.addColorStop(1, 'rgba(241, 245, 249, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(beamX - 18, 0);
      ctx.lineTo(beamX + 18, 0);
      ctx.lineTo(beamX + 110, h);
      ctx.lineTo(beamX - 60, h);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(203, 213, 225, 0.32)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      particles.forEach(p => {
        const px = ((p.x + t * p.speed * 0.18) % 1) * w;
        const py = ((p.y + t * p.speed * 1.4) % 1) * h;
        ctx.moveTo(px, py);
        ctx.lineTo(px - 4, py + 11);
      });
      ctx.stroke();
    } else if (tag === 'mystic') {
      // Rotating arcane portal ring + golden sparks
      const cx = w * 0.52;
      const cy = h * 0.44;
      const r = Math.min(w, h) * (0.22 + 0.02 * Math.sin(t * 2.4));
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.55);
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.62)';
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(-t * 1.1);
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.5)';
      ctx.setLineDash([5, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      particles.forEach(p => {
        const a = p.phase + t * p.speed * 1.3;
        const dist = r * (0.45 + 0.9 * p.x);
        const px = cx + Math.cos(a) * dist;
        const py = cy + Math.sin(a) * dist * 0.75;
        ctx.fillStyle = 'rgba(250, 204, 21, 0.7)';
        ctx.fillRect(px, py, p.size, p.size);
      });
    } else if (tag === 'psychic') {
      // Expanding concentric astral ripples
      const cx = w * 0.5;
      const cy = h * 0.48;
      for (let i = 0; i < 4; i++) {
        const prog = (t * 0.42 + i * 0.25) % 1;
        const rad = prog * w * 0.55;
        ctx.strokeStyle = `rgba(234, 179, 8, ${(1 - prog) * 0.5})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (tag === 'tech') {
      // Digital sweep scan bar + alert telemetry ticks
      const scanY = ((t * 0.35) % 1) * h;
      const sg = ctx.createLinearGradient(0, scanY - 16, 0, scanY + 16);
      sg.addColorStop(0, 'rgba(234, 179, 8, 0)');
      sg.addColorStop(0.5, 'rgba(234, 179, 8, 0.24)');
      sg.addColorStop(1, 'rgba(234, 179, 8, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(0, scanY - 16, w, 32);

      ctx.fillStyle = 'rgba(248, 113, 113, 0.65)';
      particles.forEach(p => {
        const px = p.x * w;
        const py = ((p.y + t * p.speed * 0.45) % 1) * h;
        ctx.fillRect(px, py, p.size * 1.4, 2);
      });
    } else if (tag === 'cosmic') {
      // Starfield drift + streaking meteors
      particles.forEach((p, idx) => {
        const px = ((p.x - t * p.speed * 0.22 + 10) % 1) * w;
        const py = ((p.y + t * p.speed * 0.08) % 1) * h;
        if (idx % 7 === 0) {
          ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + 18, py - 6);
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(248, 250, 252, 0.65)';
          ctx.fillRect(px, py, p.size, p.size);
        }
      });
    } else {
      // civilian & siege: rising embers + emergency red pulse
      const pulse = 0.08 + 0.08 * Math.sin(t * 4.2);
      ctx.fillStyle = `rgba(220, 38, 38, ${pulse})`;
      ctx.fillRect(0, 0, w, h);

      particles.forEach(p => {
        const px = ((p.x + Math.sin(t + p.phase) * 0.04 + 1) % 1) * w;
        const py = ((1 - ((p.y + t * p.speed * 0.45) % 1))) * h;
        ctx.fillStyle = p.size > 2.2 ? 'rgba(250, 204, 21, 0.8)' : 'rgba(248, 113, 113, 0.65)';
        ctx.beginPath();
        ctx.arc(px, py, p.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  function renderFrame() {
    if (!activeCanvas || !activeMission) return;
    const ctx = activeCanvas.getContext('2d');
    if (!ctx) return;

    const w = activeCanvas.width;
    const h = activeCanvas.height;
    const t = elapsed % CLIP_DURATION;
    const progress = t / CLIP_DURATION;
    const seed = hashSeed(activeMission.id || activeMission.title);
    const dirX = (seed % 2 === 0 ? 1 : -1);
    const dirY = (seed % 3 === 0 ? 1 : -1);

    ctx.clearRect(0, 0, w, h);

    // Draw background artwork with cinematic Ken Burns pan/zoom
    const img = loadSceneImage(activeMission.tag);
    if (img && img.complete && img.naturalWidth > 0) {
      const zoom = 1.06 + 0.12 * Math.sin(progress * Math.PI);
      const drawW = w * zoom;
      const drawH = h * zoom;
      const panX = (w - drawW) * 0.5 + dirX * (progress - 0.5) * 26;
      const panY = (h - drawH) * 0.5 + dirY * (progress - 0.5) * 14;
      ctx.drawImage(img, panX, panY, drawW, drawH);
    } else {
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#141923');
      bgGrad.addColorStop(1, '#1e2533');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);
    }

    // Subtle dark vignette for HUD readability
    const vig = ctx.createLinearGradient(0, 0, 0, h);
    vig.addColorStop(0, 'rgba(10, 13, 20, 0.55)');
    vig.addColorStop(0.45, 'rgba(10, 13, 20, 0.12)');
    vig.addColorStop(1, 'rgba(10, 13, 20, 0.78)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // Theme animated VFX
    drawVfx(ctx, w, h, activeMission.tag, elapsed);

    // Subtle tactical scanlines
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    for (let y = 0; y < h; y += 4) {
      ctx.fillRect(0, y, w, 1);
    }

    // Tactical REC indicator + location telemetry
    const blink = Math.floor(elapsed * 2) % 2 === 0;
    ctx.fillStyle = blink ? '#ef4444' : 'rgba(239, 68, 68, 0.35)';
    ctx.beginPath();
    ctx.arc(16, 16, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '700 11px "Chakra Petch", monospace';
    ctx.fillStyle = '#f1f5f9';
    const secStr = String(Math.floor(t)).padStart(2, '0');
    ctx.fillText(`LIVE FEED  00:${secStr} / 00:09`, 26, 20);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#eab308';
    ctx.fillText(`CAM-616 // ${(activeMission.location || 'EARTH-616').toUpperCase().slice(0, 26)}`, w - 12, 20);
    ctx.textAlign = 'left';

    // Bottom ticker caption & timeline bar
    ctx.font = '700 12px "Chakra Petch", sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`THREAT: ${(activeMission.villain || '').toUpperCase().slice(0, 38)}`, 12, h - 14);

    // Progress bar at very bottom
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.fillRect(0, h - 4, w, 4);
    ctx.fillStyle = activeMission.isBoss ? '#dc2626' : '#eab308';
    ctx.fillRect(0, h - 4, w * progress, 4);
  }

  function loop(ts) {
    if (!activeCanvas) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.08, (ts - lastTs) / 1000);
    lastTs = ts;
    if (playing) {
      elapsed += dt;
    }
    renderFrame();
    if (playing) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    activeCanvas = null;
    activeMission = null;
    lastTs = 0;
  }

  function mount(canvasEl, mission) {
    const sameMission = activeMission && mission && activeMission.id === mission.id;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    activeCanvas = canvasEl;
    activeMission = mission;
    if (!sameMission) {
      elapsed = 0;
      playing = true;
      particles = initParticles(mission.tag, hashSeed(mission.id || mission.title));
    }
    lastTs = 0;
    loadSceneImage(mission.tag);
    renderFrame();
    if (playing) {
      rafId = requestAnimationFrame(loop);
    }
  }

  function togglePlay() {
    playing = !playing;
    if (playing && activeCanvas && !rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    } else if (!playing) {
      renderFrame();
    }
    return playing;
  }

  function replay() {
    elapsed = 0;
    playing = true;
    lastTs = 0;
    if (activeCanvas && !rafId) {
      rafId = requestAnimationFrame(loop);
    }
  }

  return {
    mount,
    stop,
    togglePlay,
    replay,
    isPlaying: () => playing
  };
})();
