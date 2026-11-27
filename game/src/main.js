// One job: boot the canvas, hold the frame loop and layer art, hazards and HUD.
import { W, H, GROUND_Y, TURKEY_X, OBSTACLES } from './config.js';
import { createInput } from './input-controls.js';
import { createRunState, applyShot, updateRun } from './chase-rules.js';
import { drawScenery, drawTurkey, drawFarmer, drawHazard } from './autumn-art.js';
import { drawHud, drawScreens } from './hud.js';

const canvas = document.getElementById('escape-canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const input = createInput(canvas);
const state = createRunState();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(state, shot);

let previous = performance.now();
const frozen = Boolean(shot);

function frame(now) {
  const dt = Math.min(0.05, (now - previous) / 1000);
  previous = now;
  if (!frozen) updateRun(state, input.read(), dt);

  drawScenery(ctx, state);
  for (const obstacle of OBSTACLES) {
    const screenX = TURKEY_X + obstacle.at - state.distance;
    if (screenX > -220 && screenX < W + 220) drawHazard(ctx, obstacle, screenX, state.stride);
  }
  const farmerX = TURKEY_X - 268 - (1 - state.farmerAlert) * 70;
  drawFarmer(ctx, farmerX, GROUND_Y, state.stride, state.farmerAlert);
  drawTurkey(ctx, TURKEY_X, GROUND_Y - state.jumpY, state.duck, state.stride);
  if (state.flash > 0) {
    ctx.fillStyle = `rgba(255,80,60,${state.flash * 0.28})`;
    ctx.fillRect(0, 0, W, H);
  }
  drawHud(ctx, state);
  drawScreens(ctx, state);

  if (!frozen) requestAnimationFrame(frame);
}

frame(performance.now());
