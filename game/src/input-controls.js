// One job: turn keys, mouse and touch into jump, duck and restart commands.
export function createInput(canvas) {
  const keys = new Set();
  let jumpQueued = 0;
  const jump = () => { jumpQueued = 1; };

  addEventListener('keydown', (event) => {
    keys.add(event.code);
    if (event.code === 'Space' || event.code === 'ArrowUp') jump();
    if (['Space', 'ArrowUp', 'ArrowDown'].includes(event.code)) event.preventDefault();
  });
  addEventListener('keyup', (event) => keys.delete(event.code));
  canvas.addEventListener('mousedown', jump);
  canvas.addEventListener('touchstart', (event) => { event.preventDefault(); jump(); }, { passive: false });

  return {
    read() {
      const command = {
        jump: jumpQueued === 1,
        duck: keys.has('ArrowDown') || keys.has('KeyS'),
        restart: keys.has('KeyR'),
        start: keys.has('Enter') || jumpQueued === 1,
      };
      jumpQueued = 0;
      return command;
    },
  };
}
