// One job: the original autumn art — turkey, farmer, obstacles and the two stages.
import { W, H, GROUND_Y, AUTUMN, stageFor, clamp } from './config.js';

export function drawTurkey(ctx, x, y, duck, stride) {
  const bob = Math.sin(stride * 0.35) * 4;
  const baseY = y + (duck ? 24 : 0) + bob;
  ctx.save();
  ctx.translate(x, baseY);
  if (duck) ctx.scale(1.08, 0.68);

  // Tail fan: layered feathers in warm autumn colours.
  const feathers = ['#8f3d24', '#c9622f', '#e19a3d', '#b8462c', '#f0bd62'];
  feathers.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(-42 - i * 5, -66 - Math.abs(i - 2) * 7, 20 - i * 1.4, 52, -0.5 - i * 0.12, 0, Math.PI * 2);
    ctx.fill();
  });
  // Plump body.
  const body = ctx.createRadialGradient(-6, -44, 6, -6, -40, 62);
  body.addColorStop(0, '#a85a33');
  body.addColorStop(1, '#5e2d20');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(-8, -40, 52, 43, 0, 0, Math.PI * 2);
  ctx.fill();
  // Wing and feather marks.
  ctx.fillStyle = '#d28945';
  ctx.beginPath();
  ctx.ellipse(-10, -46, 30, 19, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,30,20,0.45)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.arc(-12, -48, 9 + i * 7, 0.2, 1.5);
    ctx.stroke();
  }
  // Neck, head, wattle and beak.
  ctx.fillStyle = '#6f8fa8';
  ctx.beginPath();
  ctx.ellipse(30, -88, 16, 24, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8fb2c9';
  ctx.beginPath();
  ctx.arc(38, -106, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = AUTUMN.danger;
  ctx.beginPath();
  ctx.ellipse(48, -98, 8, 12, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f6c14b';
  ctx.beginPath();
  ctx.moveTo(52, -110);
  ctx.lineTo(76, -104);
  ctx.lineTo(52, -98);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = AUTUMN.ink;
  ctx.beginPath();
  ctx.arc(44, -111, 3.5, 0, Math.PI * 2);
  ctx.fill();
  // Running legs leave no doubt it is a chase.
  ctx.strokeStyle = '#e5a53d';
  ctx.lineWidth = 6;
  const swing = Math.sin(stride * 0.35) * 14;
  ctx.beginPath();
  ctx.moveTo(2, -6); ctx.lineTo(-8 + swing, 8);
  ctx.moveTo(20, -6); ctx.lineTo(30 - swing, 8);
  ctx.stroke();
  ctx.restore();
}

export function drawFarmer(ctx, x, y, stride, alertLevel) {
  ctx.save();
  ctx.translate(x, y);
  const bob = Math.sin(stride * 0.3) * 5;
  ctx.fillStyle = 'rgba(20,10,8,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 52, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Boots and denim overalls.
  ctx.strokeStyle = '#3b2a24';
  ctx.lineWidth = 13;
  const swing = Math.sin(stride * 0.3) * 18;
  ctx.beginPath(); ctx.moveTo(-14, -34); ctx.lineTo(-18 + swing, 0);
  ctx.moveTo(14, -34); ctx.lineTo(18 - swing, 0); ctx.stroke();
  ctx.fillStyle = '#3f668c';
  ctx.fillRect(-30, -98 + bob, 60, 66);
  ctx.fillStyle = '#b8543a';
  ctx.fillRect(-26, -94 + bob, 12, 54);
  // Head, straw hat and a very cross face.
  ctx.fillStyle = '#e9b78d';
  ctx.beginPath();
  ctx.arc(0, -120 + bob, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8a449';
  ctx.beginPath();
  ctx.ellipse(0, -142 + bob, 48, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-24, -166 + bob, 48, 26);
  ctx.fillStyle = AUTUMN.ink;
  ctx.beginPath(); ctx.moveTo(-10, -124 + bob); ctx.lineTo(-2, -121 + bob); ctx.lineTo(-10, -118 + bob);
  ctx.moveTo(10, -124 + bob); ctx.lineTo(2, -121 + bob); ctx.lineTo(10, -118 + bob); ctx.fill();
  ctx.strokeStyle = '#7a2e20';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -110 + bob, 9, 0.2, Math.PI - 0.2); ctx.stroke();
  // Pitchfork held high, the threat that chases the player.
  ctx.strokeStyle = '#6d4a30';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(30, -92 + bob); ctx.lineTo(62, -168 + bob); ctx.stroke();
  ctx.strokeStyle = '#c8d2d4';
  ctx.lineWidth = 5;
  for (const dx of [-12, 0, 12]) {
    ctx.beginPath(); ctx.moveTo(62 + dx, -160 + bob); ctx.lineTo(62 + dx, -196 + bob); ctx.stroke();
  }
  if (alertLevel > 0.6) {
    ctx.fillStyle = AUTUMN.danger;
    ctx.font = '800 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', 0, -190 + bob);
  }
  ctx.restore();
}

export function drawHazard(ctx, obstacle, screenX, stride) {
  const x = screenX;
  const y = GROUND_Y;
  if (obstacle.kind === 'fence') {
    ctx.fillStyle = '#6d452b';
    for (let i = 0; i < 5; i += 1) ctx.fillRect(x - obstacle.width / 2 + i * 18, y - 96, 13, 96);
    ctx.fillStyle = '#a56f42';
    ctx.fillRect(x - obstacle.width / 2 - 8, y - 76, obstacle.width + 16, 13);
    ctx.fillRect(x - obstacle.width / 2 - 8, y - 32, obstacle.width + 16, 13);
    return;
  }
  if (obstacle.kind === 'hay') {
    ctx.fillStyle = '#d8a449';
    ctx.beginPath(); ctx.ellipse(x, y - 48, 56, 48, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#a4732a'; ctx.lineWidth = 4;
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath(); ctx.ellipse(x, y - 48, 12 + i * 9, 48, 0, 0, Math.PI * 2); ctx.stroke();
    }
    return;
  }
  if (obstacle.kind === 'knife') {
    const chop = Math.sin(stride * 0.08) * 16;
    ctx.save();
    ctx.translate(x, y - 118 + chop);
    ctx.fillStyle = '#5a3626';
    ctx.fillRect(-12, 0, 24, 118);
    const blade = ctx.createLinearGradient(0, -70, 90, -20);
    blade.addColorStop(0, '#f4fbff'); blade.addColorStop(1, '#93a8b4');
    ctx.fillStyle = blade;
    ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(116, -22); ctx.lineTo(122, -74); ctx.lineTo(-6, -62); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#526a78'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = AUTUMN.danger;
    ctx.font = '800 18px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('DUCK', 54, -88);
    ctx.restore();
    return;
  }
  if (obstacle.kind === 'oven') {
    ctx.fillStyle = '#78858c';
    ctx.fillRect(x - 78, y - 176, 156, 176);
    ctx.fillStyle = '#43535c';
    ctx.fillRect(x - 66, y - 158, 132, 82);
    const fire = ctx.createRadialGradient(x, y - 110, 6, x, y - 110, 70);
    fire.addColorStop(0, '#fff1a8'); fire.addColorStop(0.5, '#ff8a3d'); fire.addColorStop(1, 'rgba(210,60,30,0)');
    ctx.fillStyle = fire;
    ctx.fillRect(x - 70, y - 164, 140, 96);
    ctx.fillStyle = '#e8eef0';
    ctx.fillRect(x - 66, y - 58, 132, 12);
    ctx.fillStyle = AUTUMN.danger;
    ctx.font = '800 18px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('HOT!', x, y - 194);
    ctx.fillStyle = '#ffd166';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.fillText('JUMP', x, y - 216);
  }
}

export function drawScenery(ctx, state) {
  const stage = stageFor(state.distance);
  const parallax = (state.distance * 0.22) % 520;
  if (stage.level === 'kitchen') {
    const wall = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    wall.addColorStop(0, '#f3e6cf'); wall.addColorStop(1, '#c8ab8c');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, GROUND_Y);
    ctx.strokeStyle = 'rgba(120,92,70,0.22)'; ctx.lineWidth = 2;
    for (let x = -80 - parallax; x < W + 80; x += 80) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, GROUND_Y); ctx.stroke();
    }
    for (let y = 40; y < GROUND_Y; y += 80) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.fillStyle = '#6c4a36';
    ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    ctx.fillStyle = '#efe3d2';
    for (let x = 0; x < W; x += 96) ctx.fillRect(x, GROUND_Y, 48, 12);
    // Hanging copper pans: kitchen reads instantly at a glance.
    for (let i = 0; i < 6; i += 1) {
      const px = 120 + i * 190 - parallax * 0.3;
      ctx.strokeStyle = '#6d4a30'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, 74); ctx.stroke();
      ctx.fillStyle = '#c17a3e';
      ctx.beginPath(); ctx.arc(px, 96, 26, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }

  const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  sky.addColorStop(0, AUTUMN.skyTop); sky.addColorStop(0.55, '#a6533f'); sky.addColorStop(1, AUTUMN.skyLow);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, GROUND_Y);
  ctx.fillStyle = '#ffd9a2';
  ctx.beginPath(); ctx.arc(1060, 170, 72, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,217,162,0.18)';
  ctx.beginPath(); ctx.arc(1060, 170, 150, 0, Math.PI * 2); ctx.fill();
  // Distant hills.
  ctx.fillStyle = '#6b3f3a';
  ctx.beginPath(); ctx.moveTo(0, GROUND_Y);
  for (let x = 0; x <= W; x += 80) ctx.lineTo(x, GROUND_Y - 150 - Math.sin((x + parallax) * 0.006) * 55);
  ctx.lineTo(W, GROUND_Y); ctx.fill();
  // Autumn trees roll past in parallax.
  for (let i = -1; i < 6; i += 1) {
    const tx = i * 300 - parallax;
    ctx.fillStyle = '#4a2e28'; ctx.fillRect(tx + 34, GROUND_Y - 190, 18, 190);
    for (const [dx, dy, r] of [[0, -210, 62], [-44, -176, 46], [48, -180, 50]]) {
      ctx.fillStyle = dy < -200 ? AUTUMN.leaf : '#e0a33d';
      ctx.beginPath(); ctx.arc(tx + 43 + dx, GROUND_Y + dy, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  // Barn and field.
  ctx.fillStyle = AUTUMN.barn;
  ctx.fillRect(160 - parallax * 0.15, GROUND_Y - 250, 240, 250);
  ctx.beginPath(); ctx.moveTo(150 - parallax * 0.15, GROUND_Y - 250);
  ctx.lineTo(280 - parallax * 0.15, GROUND_Y - 350);
  ctx.lineTo(410 - parallax * 0.15, GROUND_Y - 250); ctx.fill();
  ctx.fillStyle = '#f2dcae';
  ctx.fillRect(250 - parallax * 0.15, GROUND_Y - 180, 60, 180);
  ctx.fillStyle = '#5f9c6b'; ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
  ctx.fillStyle = '#79b579';
  for (let x = 0; x < W; x += 70) ctx.fillRect(x - parallax * 0.5, GROUND_Y + 24, 36, 8);
  // Falling leaves sell the season.
  for (let i = 0; i < 22; i += 1) {
    const lx = (i * 173 + state.distance * 0.6) % (W + 80) - 40;
    const ly = (i * 97 + state.distance * 0.9) % (GROUND_Y - 40);
    ctx.fillStyle = i % 2 ? '#e7a33e' : '#c9622f';
    ctx.beginPath(); ctx.ellipse(lx, ly, 7, 4, 0.6, 0, Math.PI * 2); ctx.fill();
  }
}
