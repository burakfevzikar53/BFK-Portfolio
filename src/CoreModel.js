import {
  BufferGeometry,
  CanvasTexture,
  Float32BufferAttribute,
  Group,
  LatheGeometry,
  Mesh,
  ShaderMaterial,
  SphereGeometry,
  Texture,
  Vector2,
  Vector3,
} from "three";
import { lowPower } from "./Intro";

// Wrap the two finishes continuously over both hemispheres. Use the polar
// angle near the silhouette so details on the sides don't stretch into lines.
const vertexShader = `
  varying vec2 uvCore;
  varying vec3 normalView;
  uniform sampler2D artwork;
  void main() {
    vec3 p = normalize(position);
    float a = acos(clamp(abs(p.z),0.,1.));
    float ratio = a / max(0.0001, length(p.xy));
    // Gradually turn the back panels around the hub.
    float turn = .55 * smoothstep(0.,1.,-p.z);
    mat2 twist = mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
    uvCore = vec2(.493,.495) + .427 * twist * p.xy * mix(1., ratio * .63662, .66);
    vec3 tex = textureLod(artwork, uvCore, 2.6).rgb;
    float gem = smoothstep(.08, .28, tex.b - tex.g) * smoothstep(.0,.18,tex.r-tex.g);
    float depth = mix(.022,.093,gem) * (dot(tex,vec3(.28,.48,.24))-.32);
    normalView = normalMatrix * p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p * (1. + depth), 1.);
  }
`;

const fragmentShader = `
  varying vec2 uvCore;
  varying vec3 normalView;
  uniform sampler2D artwork;
  uniform float time;
  void main() {
    vec3 c = texture2D(artwork, uvCore).rgb;
    vec3 n = normalize(normalView);
    float violet = smoothstep(.02,.27,c.r-c.g);
    float energy = max(c.b-c.r, violet*c.b);
    float lum = dot(c,vec3(.28,.48,.24));
    // Fine relief follows the etched traces and the edges of the crystals.
    vec2 slope = vec2(dFdx(lum),dFdy(lum));
    vec3 v = normalize(n - vec3(slope * mix(1.35,2.1,violet),0.));
    vec3 lamp = normalize(vec3(.62*sin(time*.61),.43,1.));
    float shine = pow(max(dot(v,lamp),0.),44.);
    float rim = pow(1.-clamp(n.z,0.,1.),3.);
    float pulse = .5+.5*sin(2.2*time+uvCore.y*10.-uvCore.x*7.);
    vec3 tint = mix(vec3(.18,.64,1.),vec3(.8,.26,1.),violet);
    c *= .67 + .34 * max(dot(n,normalize(vec3(-.16,.33,1.))),0.);
    c += tint * (rim*.66 + pulse*energy*.20) + shine*vec3(.18,.2,.28);
    gl_FragColor = vec4(c,1.);
  }
`;

// Machine the reverse face with concentric grooves, segmented light tracks,
// index marks and the same monogram outlines as the navigation.
export function medallion() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  ctx.translate(512, 512);
  const metal = ctx.createLinearGradient(-180, -390, 120, 370);
  ["#8697b9", "#202b44", "#080e1d", "#303c55", "#090d1c", "#6280aa"].forEach((color, i) =>
    metal.addColorStop(i / 5, color),
  );
  const light = ctx.createLinearGradient(-350, 0, 350, 0);
  ["#ca65ff", "#e6b3ff", "#effaff", "#5decff", "#198dff"].forEach((color, i) =>
    light.addColorStop(i / 4, color),
  );
  const ring = (radius, width, color, start = 0, end = 2 * Math.PI) => {
    ctx.beginPath();
    ctx.arc(0, 0, radius, start, end);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  };
  ctx.fillStyle = "#070b19";
  ctx.fillRect(-512, -512, 1024, 1024);
  ring(455, 89, metal);
  ring(365, 79, metal);
  ring(310, 12, "#869abd");
  ring(287, 6, light);
  for (let r = 32; r < 284; r += 5) ring(r, 1, "#6075c42e");
  for (let i = 0; i < 120; i++) {
    const a = (i * Math.PI) / 60;
    ring(367, i % 5 ? 12 : 28, i % 5 ? "#94abdb" : light, a, a + 0.011);
    if (i % 10) continue;
    ring(456, 88, "#070916", a, a + 0.034);
    ring(457, 4, "#cfdfff66", a + 0.034, a + 0.493);
    ctx.shadowColor = i >= 3 && i < 9 ? "#a238ff" : "#008fff";
    ctx.shadowBlur = 20;
    ring(418, 11, light, a + 0.045, a + 0.49);
    ctx.shadowBlur = 0;
  }
  ctx.scale(5.35, 5.35);
  ctx.translate(-37, -14);
  ctx.transform(1, 0, -0.194, 1, 0, 0);
  ctx.shadowColor = "#719dff";
  ctx.shadowBlur = 24;
  ctx.fillStyle = light;
  document
    .querySelectorAll(".brand path")
    .forEach((path) => ctx.fill(new Path2D(path.getAttribute("d")), "evenodd"));
  ctx.beginPath();
  ctx.arc(80, 24.5, 3.6, 0, 2 * Math.PI);
  ctx.fill();
  return canvas;
}

function rearPlate() {
  // Radius and depth of each step in the turned rim.
  const profile = [
    [0, 1.054],
    [0.322, 1.04],
    [0.35, 1.01],
    [0.37, 1.03],
    [0.447, 0.989],
    [0.459, 0.955],
    [0.48, 0.967],
    [0.526, 0.91],
    [0.555, 0.915],
    [0.579, 0.862],
    [0.58, 0.74],
  ];
  const geo = new LatheGeometry(
    profile.reverse().map(([r, h]) => new Vector2(r, h)),
    128,
  );
  geo.rotateX(Math.PI / 2);
  const plate = new Mesh(
    geo,
    new ShaderMaterial({
      uniforms: { dial: { value: new CanvasTexture(medallion()) } },
      vertexShader: `
      varying vec2 coord;
      varying vec3 vN;
      void main(){
        coord = position.xy / 1.16 + .5;
        vN = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
      fragmentShader: `
      varying vec2 coord;
      varying vec3 vN;
      uniform sampler2D dial;
      void main(){
        vec3 c = texture2D(dial,coord).rgb;
        vec3 n = normalize(vN);
        float glint = pow(max(dot(n,normalize(vec3(-.35,.62,1.))),0.),24.);
        gl_FragColor=vec4(c+vec3(.4,.55,.7)*glint,1.);
      }`,
    }),
  );
  plate.rotation.y = Math.PI;
  return plate;
}

// Individual five-sided crystal prisms break up the silhouette. Batch them
// into one draw call so they can cast different highlights on mobile, too.
function crystals(texture) {
  const points = [];
  function shard(x, y, z, w, h, base) {
    const axis = new Vector3(x, y, z).normalize();
    const u = new Vector3().crossVectors(axis, new Vector3(0, 1, 0)).normalize();
    const v = new Vector3().crossVectors(axis, u);
    const at = (d, a, r) =>
      axis
        .clone()
        .multiplyScalar(d)
        .addScaledVector(u, Math.cos(a) * r)
        .addScaledVector(v, Math.sin(a) * r);
    const triangle = (...corners) => corners.forEach((p) => points.push(...p.toArray()));
    const tip = at(base + h, 1, w * 0.29);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4,
        b = a + Math.PI * 0.4;
      const p = at(base, a, w * 0.65),
        q = at(base, b, w * 0.65);
      const r = at(base + h * 0.66, a, w),
        s = at(base + h * 0.66, b, w);
      triangle(p, q, r);
      triangle(r, q, s);
      triangle(r, s, tip);
      triangle(q, p, at(base - h * 0.14, 0, 0));
    }
  }
  shard(0.71, 0.72, 0.06, 0.118, 0.31, 0.88);
  shard(0.82, 0.59, 0.13, 0.061, 0.23, 0.88);
  shard(0.9, 0.43, -0.26, 0.08, 0.24, 0.9);
  shard(0.53, 0.65, 0.61, 0.075, 0.23, 0.88);
  shard(0.73, 0.26, 0.62, 0.064, 0.18, 0.91);
  shard(0.96, -0.29, -0.06, 0.065, 0.17, 0.89);
  shard(0.66, -0.75, -0.25, 0.05, 0.19, 0.9);
  shard(0.63, 0.54, -0.6, 0.09, 0.22, 0.91);
  shard(0.76, -0.04, -0.67, 0.065, 0.22, 0.9);
  shard(0.35, -0.79, -0.56, 0.06, 0.18, 0.9);
  shard(0.92, 0.38, 0.12, 0.038, 0.13, 1.1);
  shard(0.45, 0.89, -0.11, 0.029, 0.101, 1.075);
  shard(0.84, -0.52, 0.22, 0.028, 0.093, 1.08);
  shard(0.77, 0.38, -0.47, 0.024, 0.072, 1.087);
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(points, 3));
  geo.computeVertexNormals();
  return new Mesh(
    geo,
    new ShaderMaterial({
      uniforms: { artwork: { value: texture } },
      vertexShader: `
      varying vec3 vN;
      varying vec3 pos;
      void main(){
        pos=position;
        vN=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: `
      varying vec3 vN;
      varying vec3 pos;
      uniform sampler2D artwork;
      void main(){
        vec3 n=normalize(vN);
        float d=dot(n,normalize(vec3(-.32,.59,.74)));
        float spec=pow(max(d,0.),9.);
        float fresnel=pow(1.-max(n.z,0.),4.);
        float vein=.5+.5*sin(dot(pos,vec3(65.,-84.,92.)));
        vec3 c=mix(vec3(.13,.018,.24),vec3(.75,.23,1.),.42+.45*d+.12*vein);
        vec2 refraction=vec2(.70,.45)+.17*sin(vec2(pos.x+pos.z,pos.y-pos.z)*4.+n.xy);
        vec3 detail=texture2D(artwork,refraction).rgb;
        c=mix(c,detail*vec3(1.,.87,1.),.52);
        c+=vec3(.63,.6,.81)*spec + vec3(.51,.27,.7)*fresnel;
        gl_FragColor=vec4(c,1.);
      }`,
    }),
  );
}

export function buildCore(image) {
  const mesh = new Group();
  const texture = new Texture(image);
  texture.needsUpdate = true;
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { artwork: { value: texture }, time: { value: 0 } },
  });
  const sphere = new SphereGeometry(1, lowPower ? 96 : 208, lowPower ? 64 : 136);
  const plate = rearPlate();
  mesh.add(new Mesh(sphere, material), plate, crystals(texture));
  return {
    mesh,
    material,
    dispose() {
      texture.dispose();
      plate.material.uniforms.dial.value.dispose();
      mesh.children.forEach((part) => {
        part.geometry.dispose();
        part.material.dispose();
      });
    },
  };
}
