import { bindGestures } from './stick.js';
// Keep the canvas and touch coordinates in the same landscape coordinate system.
export const touchDevice = matchMedia('(pointer: coarse)').matches ||
  (navigator.maxTouchPoints > 1 && !matchMedia('(hover: hover)').matches);
const root = document.documentElement;
root.classList.toggle('phone', touchDevice);

export function rotateLayout() {
  const portrait = touchDevice && innerHeight > innerWidth;
  root.classList.toggle('rotated', portrait);
  return portrait;
}
rotateLayout();

export function bindDisplay(game) {
  if (!touchDevice) return;
  bindGestures(game);
  const button = document.getElementById('btn-fullscreen');
  const sync = () => {
    const full = Boolean(document.fullscreenElement);
    button.textContent = full ? '退出' : '全屏';
    button.setAttribute('aria-label', full ? '退出全屏' : '全屏横向游玩');
    if (!full) {
      try { screen.orientation?.unlock?.(); } catch {}
    }
    requestAnimationFrame(() => game._onResize());
  };
  if (document.fullscreenEnabled && root.requestFullscreen) {
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else {
          await root.requestFullscreen({navigationUI:'hide'});
          try { await screen.orientation?.lock?.('landscape'); } catch {}
        }
      } catch { game.hud.showToast('当前浏览器限制全屏，横握手机即可游玩', 2); }
      button.blur();
    });
    document.addEventListener('fullscreenchange', sync);
  }
  // Browser chrome can change height without a screen orientation event.
  let pending;
  const resize = () => {
    clearTimeout(pending);
    pending = setTimeout(() => game._onResize(), 110);
  };
  window.visualViewport?.addEventListener('resize', resize);
  screen.orientation?.addEventListener('change', resize);
  window.addEventListener('pageshow', resize);
}
