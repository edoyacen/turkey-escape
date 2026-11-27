// One job: the chase itself — running, jumping, ducking, hazards and the farmer.
import { GROUND_Y, TURKEY_X, OBSTACLES, clamp } from './config.js';

export function createRunState() {
  return {
    phase: 'title',
    distance: 0,
    score: 0,
    lives: 3,
    jumpY: 0,
    jumpSpeed: 0,
    duck: false,
    farmerAlert: 0.3,
    stride: 0,
    flash: 0,
    escaped: false,
    endTitle: '',
    endReason: '',
    lastHit: -1,
  };
}

export function applyShot(state, shot) {
  if (shot === 'title') {
    state.phase = 'title';
    return state;
  }
  if (shot === 'escaped') {
    state.phase = 'ended';
    state.escaped = true;
    state.distance = 5240;
    state.score = 3860;
    state.lives = 2;
    state.endTitle = 'ESCAPED!';
    state.endReason = 'The turkey made it past the oven and out the back door.';
    return state;
  }
  state.phase = 'play';
  if (shot === 'kitchen') {
    state.distance = 3010;
    state.score = 2460;
    state.lives = 2;
    state.farmerAlert = 0.92;
    state.jumpY = 74;
    state.stride = 20;
  } else {
    state.distance = 500;
    state.score = 420;
    state.lives = 3;
    state.farmerAlert = 0.84;
    state.stride = 12;
  }
  return state;
}

export function updateRun(state, input, dt) {
  state.stride += dt * 22;
  state.flash = Math.max(0, state.flash - dt * 2);
  if (state.phase === 'title') {
    if (input.start) state.phase = 'play';
    return;
  }
  if (state.phase === 'ended') {
    if (input.restart) Object.assign(state, createRunState(), { phase: 'play' });
    return;
  }

  if (input.jump && state.jumpY === 0) state.jumpSpeed = 690;
  state.duck = input.duck && state.jumpY === 0;
  if (state.jumpY > 0 || state.jumpSpeed > 0) {
    state.jumpSpeed -= 1900 * dt;
    state.jumpY = Math.max(0, state.jumpY + state.jumpSpeed * dt);
    if (state.jumpY === 0) state.jumpSpeed = 0;
  }

  const speed = 235 + state.distance * 0.012;
  state.distance += speed * dt;
  state.score += Math.round(dt * 24);
  state.farmerAlert = clamp(state.farmerAlert + dt * 0.035 - (state.jumpY > 0 ? dt * 0.04 : 0), 0.25, 1);

  OBSTACLES.forEach((obstacle, index) => {
    const screenX = TURKEY_X + obstacle.at - state.distance;
    const overlap = Math.abs(screenX - TURKEY_X) < obstacle.width / 2 + 26;
    if (!overlap || index === state.lastHit) return;
    const safe = obstacle.kind === 'knife' ? state.duck : state.jumpY > 62;
    if (!safe) {
      state.lastHit = index;
      state.lives -= 1;
      state.flash = 1;
      state.score = Math.max(0, state.score - 120);
      if (state.lives <= 0) {
        state.phase = 'ended';
        state.escaped = false;
        state.endTitle = 'CAUGHT!';
        state.endReason = 'The farmer got his Thanksgiving dinner. Try a cleaner jump.';
      }
    }
  });

  if (state.distance > 5200 && state.phase === 'play') {
    state.phase = 'ended';
    state.escaped = true;
    state.endTitle = 'ESCAPED!';
    state.endReason = 'The turkey made it past the oven and out the back door.';
    state.score += 600;
  }
}
