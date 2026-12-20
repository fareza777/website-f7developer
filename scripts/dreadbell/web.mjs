// Site-only adapter for the original game. Fail loudly if upstream entry points move.
const mobileBoot = `
const pad = installTouch({
  control: ctrl,
  playing: appMode,
  locked: () => g?.lock,
  command(k) {
    if (!appMode()) return
    perform(k)
    keys.delete(k)
  }
})
async function openWorld() {
  if (view) return true
  screen('loading', 'Crossing the mist', '<p role="status">Loading the realm…</p>', [], null)
  if (!pad.enabled) {
    try { canvas.requestPointerLock?.()?.catch(() => {}) } catch { /* Drag to look if the browser denies pointer lock. */ }
  }
  try {
    const {createView} = await import('./view.js')
    view = await createView(canvas)
    view.resize(quality)
    return true
  } catch (error) {
    console.error(error)
    failure('Check your connection and enable WebGL 2 in your browser.')
    return false
  }
}
`;

const edits = {
  "navigation.js": [
    [
      "nav.area + ' · M'",
      "document.documentElement.classList.contains('db-touch') ? nav.area : nav.area + ' · M'",
    ],
  ],
  "audio.js": [
    [
      "this.assets = Object.values(samples)",
      "this.fetchSamples = () => Object.values(samples)",
    ],
    [
      "if (!window.AudioContext) return",
      "if (!window.AudioContext) return\n    this.assets = this.fetchSamples()",
    ],
  ],
  "main.js": [
    [
      "import { createView } from './view.js'",
      "import {installTouch} from 'f7-dreadbell-touch'",
    ],
    ["function clearKeys() {", "function clearKeys() {\n  pad.reset()"],
    // Touching the site's fullscreen control blurs the iframe. Clear the
    // held inputs immediately. The visibility handler pauses on app switch.
    [
      "window.addEventListener('blur', () => {\n  clearKeys()\n  if (appMode()) pause()",
      "window.addEventListener('blur', () => {\n  clearKeys()\n  if (appMode() && (!pad.enabled || document.hidden)) pause()",
    ],
    [
      "function controls(exit) {",
      "function controls(exit) {\n  if (pad.enabled) return screen('controls','Touch controls',pad.help,[['Back',exit]],exit)",
    ],
    [
      "if (canvas.requestPointerLock) {",
      "if (!pad.enabled && !document.pointerLockElement && canvas.requestPointerLock) {",
    ],
    [
      "if (!appMode()) return\n  if (e.button === 0)",
      "if (!appMode() || pad.enabled) return\n  if (e.button === 0)",
    ],
    [
      "function launch(kind, region) {",
      "async function launch(kind, region) {\n  if (!view && !(await openWorld())) return",
    ],
    [
      "if (e.repeat) return\n  if (k === 'Escape' || k === 'KeyP') {",
      "if (e.repeat) return\n  perform(k)\n})\nfunction perform(k) {\n  if (k === 'Escape' || k === 'KeyP') {",
    ],
    [
      "if (actions[k]) input(g, actions[k])\n})",
      "if (actions[k]) input(g, actions[k])\n}",
    ],
    [
      "const near = site && dist(p, site) < 1.95",
      "const near = site && dist(p, site) < 1.95\n  pad.near(!!near)",
    ],
    [
      "prompt.textContent = 'E　' +",
      "prompt.textContent = (pad.enabled ? 'Tap · ' : 'E　') +",
    ],
    [
      "'M to track a destination · E to interact · Tab to travel'",
      "pad.enabled ? 'Tap the map to track a destination' : 'M to track a destination · E to interact · Tab to travel'",
    ],
    [
      "function frame(now) {\n  if (appMode()) {",
      "function frame(now) {\n  if (appMode()) {\n    if (pad.enabled && quality === 0 && now-last < 31) { requestAnimationFrame(frame); return }",
    ],
    [
      "ctrl.yaw += (down('ArrowRight')",
      "pad.apply()\n    ctrl.yaw += (down('ArrowRight')",
    ],
    [
      "try {\n  const ready = connect",
      mobileBoot + "\ntry {\n  const ready = connect",
    ],
    ["view = await createView(canvas)\n  await ready", "await ready"],
    [
      "quality = profile.quality ?? 2",
      "quality = profile.quality ?? (pad.enabled ? 0 : 1)",
    ],
    [
      "view.resize(quality)\n  view.draw(newRun(), ctrl, quality, 0)\n  home()",
      "home()",
    ],
  ],
  "view.js": [
    [
      "antialias: true,",
      "antialias: !document.documentElement.classList.contains('db-touch'),",
    ],
    [
      "powerPreference: 'high-performance'",
      "powerPreference: document.documentElement.classList.contains('db-touch') ? 'default' : 'high-performance'",
    ],
    [
      "const scale = Math.min(devicePixelRatio, [960, 1440, 2160][q] / w)",
      `const phone = document.documentElement.classList.contains('db-touch')
    const scale = phone
      ? Math.min(devicePixelRatio, [900,1152,1440][q]/Math.max(w,h), Math.sqrt([360000,620000,940000][q]/(w*h)))
      : Math.min(devicePixelRatio, [960,1440,1920][q] / w)`,
    ],
    [
      "const offset = 0.68 + 0.52 * framing + close * 1.59",
      "const offset = (0.68 + 0.52 * framing + close * 1.59) * Math.min(1,cam.aspect)",
    ],
    [
      "(54 + 3 * ramp(p.speed",
      "(54 + 20 * Math.max(0,1.18 - cam.aspect) + 3 * ramp(p.speed",
    ],
  ],
  "world.js": [
    [
      "sun.shadow.mapSize.set(2048, 2048)",
      "const resolution = document.documentElement.classList.contains('db-touch') ? 768 : 1024\n  sun.shadow.mapSize.set(resolution, resolution)",
    ],
    ["t.anisotropy = 6", "t.anisotropy = 2"],
  ],
};
export function adapt(file, code) {
  if (!edits[file]) return;
  code = code.replaceAll("\r\n", "\n");
  for (const [before, after] of edits[file]) {
    if (!code.includes(before))
      throw Error("Review web adapter for " + file + " at " + before);
    code = code.replace(before, after);
  }
  return code;
}
