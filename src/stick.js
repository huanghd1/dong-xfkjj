// Each stick owns exactly one pointer. The outer ring is stationary so the
// player can reacquire neutral by feel even with the other thumb held down.
export function bindStick(id, unlock) {
  const ring = document.getElementById(id);
  const knob = ring.firstElementChild;
  const stick = { x:0, y:0, amount:0, reset };
  let owner = null, cx, cy, radius, rotated;
  function reset() {
    const id = owner;
    owner = null;
    stick.x = stick.y = stick.amount = 0;
    ring.classList.remove('held');
    knob.style.transform = '';
    if (id !== null && ring.hasPointerCapture(id)) ring.releasePointerCapture(id);
  }
  function move(e) {
    if (owner !== e.pointerId) return;
    let x = e.clientX - cx, y = e.clientY - cy;
    if (rotated) [x,y] = [y,-x];
    const length = Math.hypot(x,y);
    const reach = Math.min(length, radius);
    const dx = x / Math.max(length, .001), dy = y / Math.max(length, .001);
    knob.style.transform = 'translate3d('+dx*reach+'px,'+dy*reach+'px,0)';
    // A radial dead zone keeps neutral taps from drifting or spinning the camera.
    stick.amount = Math.max(0,(reach / radius - .115) / .885);
    stick.x = dx * stick.amount;
    stick.y = dy * stick.amount;
  }
  ring.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (owner !== null) return;
    unlock();
    const box = ring.getBoundingClientRect();
    cx = box.x + box.width/2;
    cy = box.y + box.height/2;
    radius = box.width * .34;
    rotated = document.documentElement.classList.contains('rotated');
    owner = e.pointerId;
    ring.classList.add('held');
    try { ring.setPointerCapture(owner); } catch {}
    move(e);
  });
  ring.addEventListener('pointermove',move);
  ring.addEventListener('contextmenu',e => e.preventDefault());
  for(const name of ['pointerup','pointercancel','lostpointercapture']){
    ring.addEventListener(name,e => { if(owner === e.pointerId) reset(); });
  }
  return stick;
}
