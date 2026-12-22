const tau = Math.PI * 2;
const radius = 142;
const spread = 0.78;
export function newRound() {
  return {
    angle: -Math.PI / 2,
    time: 0,
    next: 0,
    score: 0,
    hp: 5,
    combo: 0,
    count: 0,
    rocks: [],
    sparks: [],
    flash: 0,
  };
}
// Each incoming shard crosses the shield radius once, regardless of frame rate.
export function advance(s, dt, turn, random = Math.random) {
  s.angle += turn * dt * 5.7;
  s.time = Math.min(30, s.time + dt);
  s.flash = Math.max(0, s.flash - dt);
  if (s.time >= s.next && s.time < 28.5) {
    const a =
      s.count === 0
        ? -Math.PI / 2
        : s.previous + (0.62 + random() * 1.9) * (random() < 0.5 ? -1 : 1);
    s.rocks.push({ a, r: 277, speed: 88 + s.time * 2.75 });
    s.previous = a;
    s.count++;
    s.next = s.time + 1.24 - s.time * 0.023;
  }
  for (const rock of s.rocks) {
    const before = rock.r;
    rock.r -= dt * rock.speed;
    const hit =
      before >= radius && rock.r < radius && Math.cos(s.angle - rock.a) >= Math.cos(spread);
    if (!hit && rock.r > 72) continue;
    if (hit) {
      s.combo++;
      s.score += 100 + Math.min(5, s.combo - 1) * 20;
    } else {
      s.combo = 0;
      s.hp = Math.max(0, s.hp - 1);
      s.flash = 0.26;
    }
    for (let j = 0; j < 16; j++) {
      const a = random() * tau,
        v = 35 + random() * 110;
      s.sparks.push({
        x: Math.cos(rock.a) * rock.r,
        y: Math.sin(rock.a) * rock.r,
        vx: v * Math.cos(a),
        vy: v * Math.sin(a),
        life: 0.4,
        color: hit ? "#6bfcff" : "#ff675d",
      });
    }
    rock.r = 0;
  }
  s.rocks = s.rocks.filter((r) => r.r > 0);
  s.sparks = s.sparks.filter((p) => (p.life -= dt) > 0);
  for (const p of s.sparks) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }
}
export function drawArena(canvas, s, image) {
  const ctx = canvas.getContext("2d");
  const k = canvas.width / 600;
  ctx.setTransform(k, 0, 0, k, canvas.width / 2, canvas.height / 2);
  ctx.clearRect(-300, -300, 600, 600);
  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function arc(r, color, w, from = 0, to = tau) {
    ctx.beginPath();
    ctx.arc(0, 0, r, from, to);
    ctx.lineWidth = w;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  glow(0, 0, 246, s.flash ? "#ff434b99" : "#6149d872");
  for (let i = 0; i < 145; i++) {
    const a = i * 2.39996,
      r = 55 + ((i * 91.173) % 338);
    ctx.fillStyle = i % 6 ? "#8395ff77" : "#f0fcff";
    ctx.fillRect(Math.cos(a) * r, Math.sin(a) * r, i % 5 ? 1.4 : 2.4, 1.5);
  }
  for (const r of [86, 102, radius, 195, 262]) arc(r, "#94baff27", 1);
  for (let i = 0; i < 80; i++)
    arc(
      260,
      i % 5 ? "#6774bc69" : "#85b9f2",
      i % 5 ? 5 : 12,
      (i * tau) / 80,
      (i * tau) / 80 + 0.004,
    );
  for (let i = 0; i < 3; i++)
    arc(97, "#9b86ff93", 2, s.time * 0.46 + (i * tau) / 3, s.time * 0.46 + (i * tau) / 3 + 0.72);
  if (image.naturalWidth) ctx.drawImage(image, -76, -76, 152, 152);
  ctx.save();
  ctx.rotate(s.angle);
  const shield = ctx.createLinearGradient(0, -99, 0, 99);
  shield.addColorStop(0, "#4b75ff");
  shield.addColorStop(0.5, "#70ffff");
  shield.addColorStop(1, "#ae7aff");
  ctx.lineCap = "round";
  ctx.shadowColor = "#47bdff";
  ctx.shadowBlur = 20 * k;
  arc(radius, shield, 13, -spread, spread);
  arc(radius, "#d5feff", 3, -spread, spread);
  arc(radius - 12, "#74eaff99", 2, -spread + 0.1, spread - 0.1);
  ctx.restore();
  for (const rock of s.rocks) {
    ctx.save();
    ctx.rotate(rock.a);
    ctx.translate(rock.r, 0);
    glow(0, 0, 38, "#ff48278a");
    const trail = ctx.createLinearGradient(0, 0, 55, 0);
    trail.addColorStop(0, "#ff6546");
    trail.addColorStop(1, "#ff374100");
    ctx.fillStyle = trail;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(55, 0);
    ctx.lineTo(0, 10);
    ctx.fill();
    ctx.fillStyle = "#ff8150";
    ctx.beginPath();
    ctx.moveTo(-16, 0);
    ctx.lineTo(1, -11);
    ctx.lineTo(11, 0);
    ctx.lineTo(1, 11);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#fff1b2";
    ctx.beginPath();
    ctx.moveTo(-16, 0);
    ctx.lineTo(1, -11);
    ctx.lineTo(6, 0);
    ctx.fill();
    ctx.restore();
  }
  for (const p of s.sparks) {
    ctx.globalAlpha = p.life * 2.5;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 4, 4);
  }
  ctx.globalAlpha = 1;
}
