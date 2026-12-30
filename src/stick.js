// Mobile controls have no fixed stick centres. Each thumb keeps its original
// role until release, even when it crosses the middle of the screen.
export function bindGestures(game) {
  const { canvas, hud } = game;
  const move = hud.moveStick;
  const boost = document.getElementById('touch-boost');
  const hide = document.getElementById('btn-clear');
  const layer = document.querySelector('.hud-layer');
  const hands = new Map();
  let driver = null, camera = null, lastTap = null;

  function clearScreen(enabled) {
    hud._closeSensPanel();
    hud._clearTouch();
    layer.classList.toggle('clear-screen', enabled);
    layer.inert = enabled;
    lastTap = null;
    hide.blur();
  }
  hide.hidden = false;
  hide.addEventListener('click', () => clearScreen(true));
  hud.resetGestures = () => {
    hands.clear();
    driver = camera = lastTap = null;
    move.x = move.y = move.amount = 0;
    game.isOrbitDragging = false;
  };

  function down(e) {
    if (e.pointerType === 'mouse' && e.currentTarget === canvas) return;
    e.preventDefault();
    const pedal = e.currentTarget === boost;
    const bounds = canvas.getBoundingClientRect();
    const left = game.rotated ? e.clientY < bounds.top + bounds.height/2 :
      e.clientX < bounds.left + bounds.width/2;
    const drive = !pedal && left && !game.show?.watching;
    if ((drive ? driver : camera) !== null) return;
    if (drive) driver = e.pointerId;
    else camera = e.pointerId;
    const radius = Math.min(66, Math.max(39, canvas.clientHeight*.128));
    hands.set(e.pointerId, {
      drive, pedal, x:e.clientX, y:e.clientY, at:e.timeStamp,
      radius, moving:false, previousX:0, previousY:0
    });
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
    game.audio.unlock();
  }

  function slide(e) {
    const hand = hands.get(e.pointerId);
    if (!hand) return;
    let x=e.clientX-hand.x, y=e.clientY-hand.y;
    if (game.rotated) [x,y]=[y,-x];
    const length=Math.hypot(x,y);
    const dead = hand.pedal ? 8 : 5;
    if (!hand.moving && length <= dead) return;
    game.harborView=false;
    if (hand.drive) {
      const amount = Math.min(1,Math.max(0,(length-dead)/(hand.radius-dead)));
      move.x = x * amount / Math.max(length,.001);
      move.y = y * amount / Math.max(length,.001);
      move.amount = amount;
    } else {
      // Track displacement directly. Resting a thumb never keeps spinning the view.
      const first = hand.moving ? 1 : 1 - dead/length;
      const dx = (x-hand.previousX)*first, dy = (y-hand.previousY)*first;
      const gain = Math.PI / Math.max(350, canvas.clientWidth*.49);
      game.camYaw -= dx*gain*game.camSensX*.78;
      const invert = game.camInvertY ? -1 : 1;
      const pitch = game.camPitch - dy*gain*game.camSensY*.49*invert;
      game.camPitch = Math.max(-.83,Math.min(.92,pitch));
      game.isOrbitDragging = game.hasUserAim = true;
    }
    hand.previousX=x;
    hand.previousY=y;
    hand.moving=true;
  }

  function end(e) {
    const hand=hands.get(e.pointerId);
    if (!hand) return;
    hands.delete(e.pointerId);
    if (hand.drive) {
      driver = null;
      move.x = move.y = move.amount = 0;
    } else {
      camera = null;
      game.isOrbitDragging = false;
    }
    if (hand.pedal || hand.moving || e.type!=='pointerup' || e.timeStamp-hand.at>360) return;
    if (layer.classList.contains('clear-screen')) {
      clearScreen(false);
    } else if (!hand.drive) {
      if (lastTap && hand.at-lastTap.at<330 && Math.hypot(hand.x-lastTap.x,hand.y-lastTap.y)<35) {
        game.recenterCamera();
        lastTap=null;
      } else lastTap=hand;
    }
  }
  for (const target of [canvas,boost]) {
    target.addEventListener('pointerdown',down);
    target.addEventListener('pointermove',slide);
    for(const event of ['pointerup','pointercancel','lostpointercapture'])
      target.addEventListener(event,end);
    target.addEventListener('contextmenu',e=>e.preventDefault());
  }
}