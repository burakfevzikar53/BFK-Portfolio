import { lowPower } from "./Intro";
import { Vector3, OrthographicCamera, Scene, WebGLRenderer } from "three";
import { buildCore, medallion } from "./CoreModel";

export function mountSculpture(canvas, hero, control, image) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: !lowPower });
  if (!gl) return mountSoftwareCore(canvas, image, control);
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true });
  const camera = new OrthographicCamera(-1.26, 1.26, 1.26, -1.26, 0.1, 30);
  camera.position.z = 4;
  const scene = new Scene();
  const { mesh, material, dispose } = buildCore(image);
  scene.add(mesh);
  // Pick the surface in model coordinates so hit targets move with the core.
  const p = new Vector3();
  control.pick = (x, y) => {
    // Orthographic projection. Use the smooth sphere for a continuous hit
    // area, including the join in the middle of the turned back plate.
    x *= 1.26;
    y = y * 1.26 - mesh.position.y;
    const r2 = x * x + y * y;
    if (r2 > 1.06) return null;
    p.set(x, y, Math.sqrt(Math.max(0, 1 - r2)));
    mesh.worldToLocal(p.add(mesh.position)).normalize();
    if (p.z < -0.815) return "about";
    const z = Math.max(0, -p.z);
    const twist = 0.55 * z * z * (3 - 2 * z);
    const u = p.x * Math.cos(twist) - p.y * Math.sin(twist);
    const v = p.x * Math.sin(twist) + p.y * Math.cos(twist);
    return u < 0.85 * v ? "projects" : "games";
  };
  let yaw = control.angle;
  let pitch = control.pitch;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let x = 0,
    y = 0,
    mx = 0,
    my = 0,
    visible = false,
    frame = 0,
    last = -100,
    time = 0;
  let compact = !!lowPower,
    slowFrames = 0,
    drag = null;
  control.refresh = refresh;
  function begin(e) {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { start: e.clientX, top: e.clientY, yaw, pitch };
    canvas.setPointerCapture(e.pointerId);
  }
  function end() {
    drag = null;
  }
  function draw(now) {
    frame = 0;
    if (!visible || document.hidden || gl.isContextLost()) return;
    const still = reduced.matches;
    if (!still) frame = requestAnimationFrame(draw);
    if (document.querySelector("dialog.arcade[open]")) return;
    if (!still && !drag && now - last < (compact ? 45 : 30)) return;
    if (!compact && last > 0 && now - last > 70 && ++slowFrames > 10) {
      compact = true;
      resize();
      return;
    }
    time += still ? 0 : Math.min(50, now - last) * 0.001;
    last = now;
    const [dx, dy] = control.tilt || [x, y];
    mx += (dx - mx) * 0.075;
    my += (dy - my) * 0.075;
    const t = still ? 0 : time;
    const scroll = still ? 0 : Math.min(1, window.scrollY / hero.offsetHeight);
    const ease = still || drag ? 1 : 0.19;
    yaw += (control.angle - yaw) * ease;
    pitch += (control.pitch - pitch) * ease;
    mesh.rotation.set(
      pitch + (still ? 0 : my * 0.18 + 0.05 * Math.sin(t * 0.61)),
      yaw + (still ? 0 : mx * 0.21 + 0.075 * Math.sin(t * 0.45)) + scroll * 1.3,
      -0.036 * Math.sin(t * 0.48),
      "XYZ",
    );
    mesh.position.y = Math.sin(t * 1.14) * 0.023;
    material.uniforms.time.value = t;
    const zoom = hero.classList.contains("zoom");
    camera.zoom = zoom ? Math.min(6, camera.zoom * 1.15) : 1;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    if (!canvas.parentNode.classList.contains("rendered"))
      canvas.parentNode.classList.add("rendered");
  }
  function refresh() {
    cancelAnimationFrame(frame);
    last = -100;
    frame = requestAnimationFrame(draw);
  }
  function resize() {
    const size = Math.min(
      compact ? 780 : 1440,
      Math.ceil(
        canvas.clientWidth * Math.min(2.6, Math.max(compact ? 1.25 : 1.8, window.devicePixelRatio)),
      ),
    );
    renderer.setSize(size, size, false);
    refresh();
  }
  function move(e) {
    if (drag && e.isPrimary) {
      const scale = (Math.PI * 2) / canvas.clientWidth;
      control.angle = drag.yaw + (e.clientX - drag.start) * scale;
      if (e.pointerType !== "touch") {
        control.pitch = Math.max(
          -1.45,
          Math.min(1.45, drag.pitch + (e.clientY - drag.top) * scale),
        );
      }
      if (reduced.matches && !frame) frame = requestAnimationFrame(draw);
      return;
    }
    if (e.pointerType === "touch") return;
    const rect = hero.getBoundingClientRect();
    x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  }
  function reset() {
    x = y = 0;
  }
  function lost(e) {
    e.preventDefault();
    canvas.parentNode.classList.remove("rendered");
  }
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  view.observe(hero);
  canvas.addEventListener("pointerdown", begin);
  canvas.addEventListener("lostpointercapture", end);
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerleave", reset);
  document.addEventListener("visibilitychange", refresh);
  reduced.addEventListener("change", refresh);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", refresh);
  return () => {
    cancelAnimationFrame(frame);
    view.disconnect();
    size.disconnect();
    control.refresh = null;
    control.pick = null;
    canvas.removeEventListener("pointerdown", begin);
    canvas.removeEventListener("lostpointercapture", end);
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", reset);
    document.removeEventListener("visibilitychange", refresh);
    reduced.removeEventListener("change", refresh);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", refresh);
    dispose();
    renderer.dispose();
  };
}

// Without WebGL, sample the same two textures on a sphere in a 2D canvas.
// Only redraw after user input. Keep vertical scrolling native on phones.
function mountSoftwareCore(canvas, image, control) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const size = lowPower ? 360 : 600;
  canvas.width = canvas.height = size;
  const pixels = ctx.createImageData(size, size);
  const colors = new Uint32Array(pixels.data.buffer);
  const map = document.createElement("canvas");
  map.width = map.height = 1024;
  const pen = map.getContext("2d");
  function sample(source) {
    pen.clearRect(0, 0, 1024, 1024);
    pen.drawImage(source, 0, 0, 1024, 1024);
    return new Uint32Array(pen.getImageData(0, 0, 1024, 1024).data.buffer);
  }
  const surface = sample(image);
  const dial = sample(medallion());
  const radius = size / 2.52;
  const scan = [];
  for (let row = 0; row < size; row++) {
    const y = (size / 2 - row) / radius;
    if (Math.abs(y) > 1) continue;
    const width = Math.sqrt(1 - y * y) * radius;
    scan.push({ row, y, start: Math.ceil(size / 2 - width), end: Math.floor(size / 2 + width) });
  }
  let frame, drag;
  function paint() {
    frame = 0;
    const cos = Math.cos(control.angle),
      sin = Math.sin(control.angle);
    for (const { row, y, start, end } of scan) {
      for (let i = start; i <= end; i++) {
        const x = (i - size / 2) / radius;
        const z = Math.sqrt(Math.max(0, 1 - x * x - y * y));
        const u = x * cos - z * sin,
          depth = x * sin + z * cos;
        const back = depth < -0.815;
        const src = back ? dial : surface;
        const px = back ? 0.5 - u / 1.16 : 0.493 + u * (0.427 - 0.128 * Math.abs(depth));
        const py = back ? 0.5 - y / 1.16 : 0.505 - y * (0.427 - 0.128 * Math.abs(depth));
        colors[row * size + i] = src[Math.floor(py * 1024) * 1024 + Math.floor(px * 1024)];
      }
    }
    ctx.putImageData(pixels, 0, 0);
    canvas.parentNode.classList.add("rendered");
  }
  function refresh() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function begin(e) {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { start: e.clientX, angle: control.angle };
    canvas.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag || !e.isPrimary) return;
    control.angle = drag.angle + ((e.clientX - drag.start) * 2 * Math.PI) / canvas.clientWidth;
    refresh();
  }
  function end() {
    drag = null;
  }
  canvas.addEventListener("pointerdown", begin);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("lostpointercapture", end);
  control.refresh = refresh;
  control.software = true;
  control.pick = (x, y) => {
    x *= 1.26;
    y *= 1.26;
    if (x * x + y * y > 1) return null;
    const z = Math.sqrt(1 - x * x - y * y),
      a = control.angle;
    if (x * Math.sin(a) + z * Math.cos(a) < -0.815) return "about";
    return x * Math.cos(a) - z * Math.sin(a) < 0.85 * y ? "projects" : "games";
  };
  paint();
  return () => {
    control.refresh = null;
    control.pick = null;
    control.software = false;
    cancelAnimationFrame(frame);
    canvas.removeEventListener("pointerdown", begin);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("lostpointercapture", end);
  };
}
