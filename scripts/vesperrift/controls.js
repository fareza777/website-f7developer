/* global document, window, matchMedia */
// Keep all input inside the game frame. A thumb can steer while the other casts and turns.
const icons = {
  pause: "M8 5v14M16 5v14",
  cast: "M12 2c1 6 6 7 6 12a6 6 0 1 1-12 0l1-5 2 3c2-2 3-5 3-10ZM12 13q-6 6 0 8 6-2 0-8Z",
  jump: "M5 12l7-7 7 7M12 5v15M5 20h14",
  dash: "m4 5 7 7-7 7m9-14 7 7-7 7",
  focus: "M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M12 8a4 4 0 1 1-.01 0Z",
  swap: "M3 8h17l-4-4M21 16H4l4 4",
};
const help = [
  ["Left stick", "Move"],
  ["Swipe", "Look around"],
  ["Hold flame", "Cast & aim"],
  ["Focus", "Toggle zoom"],
  ["Swap", "Change relic"],
  ["Relic count", "Recharge"],
  ["Dash", "Dodge"],
  ["Jump", "Leap"],
  ["Nova", "Clear bolts"],
  ["Flask", "Heal"],
];
const keyMap = {
  jump: "Space",
  dash: "ShiftLeft",
  swap: "KeyQ",
  ammo: "KeyR",
  spell: "KeyE",
  heal: "KeyF",
};

export function install(current, pause) {
  const get = (id) => document.getElementById(id);
  const root = document.documentElement;
  const pad = document.createElement("div");
  pad.id = "touch-pad";
  pad.innerHTML =
    '<div id="stick" aria-label="Move"><i></i></div>' +
    Object.entries(icons)
      .map(
        ([id, d]) =>
          '<button type="button" id="pad-' +
          id +
          '" data-pad="' +
          id +
          '" aria-label="' +
          id +
          '"><svg viewBox="0 0 24 24"><path d="' +
          d +
          '"/></svg>' +
          (id === "pause" ? "" : "<span>" + id + "</span>") +
          "</button>",
      )
      .join("");
  get("hud").append(pad);
  const stick = get("stick");
  stick.dataset.pad = "stick";
  const focus = get("pad-focus");
  // Finish the tap before replacing the HUD with the menu under the finger.
  get("pad-pause").addEventListener("click", () => {
    if (current()?.playing) pause();
  });
  const canvas = get("view");
  for (const [id, label] of [
    ["ammo", "Recharge"],
    ["heal", "Flask"],
    ["spell", "Nova"],
  ]) {
    const el = get(id);
    el.dataset.pad = id;
    el.dataset.label = label;
    el.setAttribute("aria-label", label);
  }
  const pointers = new Map();
  const setTouch = (value) => root.classList.toggle("touch", value);
  setTouch(matchMedia("(pointer: coarse)").matches);

  function release(id) {
    const p = pointers.get(id);
    if (!p) return;
    pointers.delete(id);
    p.el.classList.remove("pressed");
    const g = current();
    if (p.action === "stick") {
      g.stickX = g.stickY = 0;
      stick.firstElementChild.style.transform = "";
    }
    if (p.action === "cast") g.trigger = false;
    if (p.el.hasPointerCapture(id)) p.el.releasePointerCapture(id);
  }
  function reset() {
    for (const id of pointers.keys()) release(id);
    const g = current();
    if (g) {
      g.trigger = g.aim = false;
      g.stickX = g.stickY = 0;
      g.held?.clear();
    }
    focus.setAttribute("aria-pressed", "false");
  }
  function move(e) {
    const p = pointers.get(e.pointerId);
    if (!p || !current()?.playing) return;
    const g = current();
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    if (p.action === "stick") {
      const dist = Math.hypot(dx, dy),
        scale = Math.max(p.radius, dist);
      const x = dx / scale,
        y = dy / scale;
      g.stickX = dist < 5 ? 0 : x;
      g.stickY = dist < 5 ? 0 : y;
      stick.firstElementChild.style.transform =
        "translate(" + x * p.radius + "px," + y * p.radius + "px)";
    } else if (p.action === "view" || p.action === "cast") {
      const factor = Math.min(
        3.8,
        1060 / Math.min(window.innerWidth, window.innerHeight),
      );
      g.look(dx * factor, dy * factor * 0.8);
      p.x = e.clientX;
      p.y = e.clientY;
    }
  }
  document.addEventListener(
    "pointerdown",
    (e) => {
      const g = current();
      if (!g?.playing) {
        setTouch(e.pointerType !== "mouse");
        return;
      }
      if (e.pointerType === "mouse") return;
      setTouch(true);
      const el =
        e.target.closest("[data-pad]") || (e.target === canvas ? canvas : null);
      if (!el || el.dataset.pad === "pause") return;
      e.preventDefault();
      const action = el.dataset.pad || "view";
      if ([...pointers.values()].some((p) => p.action === action)) return;
      const p = { action, el, x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
      el.classList.add("pressed");
      pointers.set(e.pointerId, p);
      if (action === "stick") {
        const r = el.getBoundingClientRect();
        p.x = r.x + r.width / 2;
        p.y = r.y + r.height / 2;
        p.radius = r.width * 0.32;
        move(e);
      } else if (action === "cast") {
        g.trigger = true;
        g.shoot();
      } else if (action === "focus") {
        g.aim = !g.aim;
        focus.setAttribute("aria-pressed", String(g.aim));
      } else if (action in keyMap) {
        g.key(keyMap[action]);
        g.held.delete(keyMap[action]);
      }
    },
    { capture: true },
  );
  document.addEventListener("pointermove", move);
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
    document.addEventListener(event, (e) => release(e.pointerId), true);
  window.addEventListener("resize", reset);
  window.addEventListener("pagehide", reset);
  const touch = () => root.classList.contains("touch");
  return {
    get touch() {
      return touch();
    },
    reset,
    screen(name) {
      if (!touch()) return;
      if (name === "controls")
        get("screen").querySelector(".keys").innerHTML = help
          .map(([a, b]) => "<div><kbd>" + a + "</kbd>" + b + "</div>")
          .join("");
      if (name === "options")
        get("screen").querySelector(
          "[data-field=mouse]",
        ).parentElement.firstChild.textContent = "Look speed";
      if (name === "relics")
        get("screen").querySelector(".panel > p").textContent =
          "Tap Swap during a hunt to cycle through your relics.";
    },
  };
}
