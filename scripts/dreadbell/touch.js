/* global window, document, matchMedia */
import "./touch.css";

const actions = {
  strike: ["Strike", "KeyJ", "M5 19 18.5 5 21 3l-1 4L7 21m-4-8 8 8m-8 0 4-4"],
  heavy: ["Heavy", "KeyF", "M12 2 19 4 20 10 14 11 7 22 5 20 11 10 6 8 9 3Z"],
  guard: ["Guard", "KeyL", "M12 2 21 6v6q-1 6-9 10-8-4-9-10V6Z M12 6v12"],
  roll: [
    "Roll",
    "Space",
    "M20 12a8 8 0 1 1-3-6.25L20 9M20 4v5h-5M9 10l4 3-4 3",
  ],
  lock: [
    "Lock",
    "KeyQ",
    "M4 9V4h5m6 0h5v5m0 6v5h-5M4 15v5h5M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  ],
  pause: ["Pause", "KeyP", "M7 5v14h3V5ZM14 5v14h3V5Z"],
  map: ["Map", "KeyM", "M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15M15 6v15"],
};
export function installTouch({ control, playing, locked, command }) {
  // A touchscreen on a mouse-driven laptop must not turn on the virtual pad.
  const enabled = matchMedia("(pointer: coarse) and (hover: none)").matches;
  if (!enabled) return { enabled, reset() {}, apply() {}, near() {} };
  const get = (id) => document.getElementById(id);
  document.documentElement.classList.add("db-touch");
  const pad = document.createElement("div");
  pad.id = "db-pad";
  pad.innerHTML =
    '<div id="db-stick" aria-label="Move"><i></i></div>' +
    Object.entries(actions)
      .map(
        ([id, [title, , path]]) =>
          '<button id="db-' +
          id +
          '" class="db-button" aria-label="' +
          title +
          '"><svg viewBox="0 0 24 24"><path d="' +
          path +
          '"/></svg><span>' +
          title +
          "</span></button>",
      )
      .join("");
  get("hud").append(pad);
  const stick = get("db-stick"),
    thumb = stick.firstChild;
  const canvas = get("scene"),
    prompt = get("interact"),
    supplies = get("supplies");
  const active = new Map();
  let x = 0,
    z = 0,
    running = false,
    walking = false,
    guarding = false;
  function move(e, point) {
    const dx = e.clientX - point.x,
      dy = e.clientY - point.y;
    if (point.id === "look") {
      if (!locked()) {
        control.yaw += dx * 0.006 * control.sensitivity;
        control.pitch = Math.max(
          -0.07,
          Math.min(0.62, control.pitch + dy * 0.004 * control.sensitivity),
        );
      }
      point.x = e.clientX;
      point.y = e.clientY;
      return;
    }
    if (point.id !== "stick") return;
    const length = Math.hypot(dx, dy),
      d = Math.max(1, length);
    const magnitude = Math.min(length, point.radius);
    x = length < point.radius * 0.14 ? 0 : dx / d;
    z = length < point.radius * 0.14 ? 0 : -dy / d;
    walking = length < point.radius * 0.48;
    running = length >= point.radius * 0.97;
    stick.classList.toggle("sprinting", running);
    thumb.style.transform =
      "translate(" +
      (dx / d) * magnitude +
      "px," +
      (dy / d) * magnitude +
      "px)";
  }
  function end({ pointerId }) {
    const point = active.get(pointerId);
    if (!point) return;
    active.delete(pointerId);
    if (point.id === "stick") {
      x = z = 0;
      running = walking = false;
      thumb.style.transform = "";
      stick.classList.remove("sprinting");
    }
    if (point.id === "guard") guarding = false;
    point.el.classList.remove("held");
  }
  function reset() {
    for (const pointerId of active.keys()) end({ pointerId });
  }
  function bind(el, id, press) {
    el.addEventListener("pointerdown", (e) => {
      if (!playing() || e.button !== 0) return;
      e.preventDefault();
      for (const p of active.values()) if (p.id === id) return;
      const point = { el, id, x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
      active.set(e.pointerId, point);
      if (id === "stick") {
        const r = el.getBoundingClientRect();
        point.x = r.x + r.width / 2;
        point.y = r.y + r.height / 2;
        point.radius = r.width * 0.35;
        move(e, point);
      } else if (id === "guard") guarding = true;
      if (id !== "look") el.classList.add("held");
      if (press) press(e);
    });
    el.addEventListener("pointermove", (e) => {
      const point = active.get(e.pointerId);
      if (point && playing()) move(e, point);
    });
    for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
      el.addEventListener(name, end);
  }
  bind(stick, "stick");
  bind(canvas, "look");
  for (const [id, [, code]] of Object.entries(actions)) {
    const el = get("db-" + id);
    if (id === "pause" || id === "map") el.onclick = () => command(code);
    else bind(el, id, id === "guard" ? null : () => command(code));
  }
  supplies.setAttribute("aria-label", "Heal");
  bind(supplies, "heal", () => command("KeyR"));
  prompt.onclick = () => command("KeyE");
  get("arts").addEventListener("pointerdown", (e) => {
    const slots = Array.from(get("arts").children);
    const index = slots.findIndex((s) => s.contains(e.target));
    if (index >= 0) {
      e.preventDefault();
      command("Digit" + (index + 1));
    }
  });
  window.addEventListener("blur", reset);
  document.addEventListener("visibilitychange", reset);
  window.addEventListener("resize", reset);
  return {
    enabled,
    reset,
    help: "<p>Drag the left stick to move. Push to the edge to sprint. Swipe the scene to look around, or tap Lock to follow a foe.</p><p>Tap Strike or Heavy to attack. Hold Guard to block, or press it just before impact to parry. Roll through shockwaves. Tap your flask to heal.</p><p>Tap a nearby prompt to interact. Open the map for routes. Pause for skills and the world atlas. Tap an unlocked art to cast it.</p>",
    near(value) {
      prompt.classList.toggle("nearby", value);
    },
    apply() {
      if (x || z) {
        control.x = x;
        control.z = z;
        control.run = running;
        control.walk = walking;
      }
      if (guarding) control.block = true;
    },
  };
}
