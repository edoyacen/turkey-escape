// One job: the score, distance, lives and the title/end cards.
import { W, H, AUTUMN, stageFor } from './config.js';

export function drawHud(ctx, state) {
  const stage = stageFor(state.distance);
  ctx.save();
  ctx.fillStyle = 'rgba(24,14,12,0.72)';
  ctx.fillRect(0, 0, W, 92);
  ctx.strokeStyle = AUTUMN.hay; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 92); ctx.lineTo(W, 92); ctx.stroke();
  ctx.textBaseline = 'middle';

  ctx.textAlign = 'left';
  ctx.fillStyle = AUTUMN.hay;
  ctx.font = '700 18px system-ui, sans-serif';
  ctx.fillText('GOBBLE RUN  ·  THANKSGIVING ESCAPE', 30, 28);
  ctx.fillStyle = AUTUMN.cream;
  ctx.font = '800 34px system-ui, sans-serif';
  ctx.fillText(`SCORE ${state.score}`, 30, 62);

  ctx.textAlign = 'center';
  ctx.fillStyle = AUTUMN.cream;
  ctx.font = '800 34px system-ui, sans-serif';
  ctx.fillText(`${Math.round(state.distance)} m`, W / 2, 58);
  ctx.fillStyle = AUTUMN.hay;
  ctx.font = '700 17px system-ui, sans-serif';
  ctx.fillText(`STAGE: ${stage.name}`, W / 2, 24);

  ctx.textAlign = 'right';
  ctx.fillStyle = AUTUMN.cream;
  ctx.font = '800 30px system-ui, sans-serif';
  ctx.fillText('♥'.repeat(Math.max(0, state.lives)), W - 30, 58);
  ctx.fillStyle = state.farmerAlert > 0.7 ? AUTUMN.danger : AUTUMN.hay;
  ctx.font = '700 18px system-ui, sans-serif';
  ctx.fillText(state.farmerAlert > 0.7 ? 'FARMER SPOTTED YOU!' : 'FARMER IS SEARCHING', W - 30, 24);
  ctx.font = '800 20px system-ui, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('ORIGINAL ART · 3 STAGES · DUCK & JUMP · FARMER CHASES · RESTART', W / 2, 86);

  ctx.restore();
}

export function drawScreens(ctx, state) {
  if (state.phase === 'title') {
    ctx.fillStyle = 'rgba(26,12,10,0.78)';
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.fillStyle = AUTUMN.hay;
    ctx.font = '700 21px system-ui, sans-serif';
    ctx.fillText('AN ORIGINAL TURKEY ESCAPE', W / 2, 156);
    ctx.fillStyle = AUTUMN.cream;
    ctx.font = '900 96px system-ui, sans-serif';
    ctx.fillText('GOBBLE RUN', W / 2, 260);
    ctx.fillStyle = AUTUMN.danger;
    ctx.font = '800 38px system-ui, sans-serif';
    ctx.fillText('DON’T BECOME DINNER', W / 2, 326);
    ctx.fillStyle = '#f6e4c8';
    ctx.font = '22px system-ui, sans-serif';
    ctx.fillText('SPACE / CLICK to jump  ·  DOWN to duck under the cleaver', W / 2, 416);
    ctx.fillText('Run past the farmyard, the barn and into the kitchen.', W / 2, 452);
    ctx.fillStyle = AUTUMN.hay;
    ctx.font = '800 27px system-ui, sans-serif';
    ctx.fillText('PRESS ENTER TO RUN', W / 2, 532);
    return;
  }
  if (state.phase === 'ended') {
    ctx.fillStyle = 'rgba(26,12,10,0.80)';
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.fillStyle = state.escaped ? AUTUMN.hay : AUTUMN.danger;
    ctx.font = '900 74px system-ui, sans-serif';
    ctx.fillText(state.endTitle, W / 2, 230);
    ctx.fillStyle = AUTUMN.cream;
    ctx.font = '28px system-ui, sans-serif';
    ctx.fillText(`Distance ${Math.round(state.distance)} m   ·   Score ${state.score}`, W / 2, 312);
    ctx.fillText(state.endReason, W / 2, 366);
    ctx.fillStyle = AUTUMN.hay;
    ctx.font = '800 27px system-ui, sans-serif';
    ctx.fillText('PRESS R TO RUN AGAIN', W / 2, 452);
  }
}
