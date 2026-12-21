"use client";

import React, { useEffect, useId, useRef, useState } from "react";

/**
 * Palette stop configuration matching vittesh.com's SINGULARITY_COLOR_SETS.
 */
interface SingularityPalette {
  colorHot: [number, number, number];
  colorMid: [number, number, number];
  colorAccent: [number, number, number];
  colorEmber: [number, number, number];
  colorOuter: [number, number, number];
}

function hexToLinearRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return [toLinear(r), toLinear(g), toLinear(b)];
}

const PALETTES: SingularityPalette[] = [
  {
    colorHot: hexToLinearRgb("#c5d4e8"),
    colorMid: hexToLinearRgb("#6f98c0"),
    colorAccent: hexToLinearRgb("#4a7aab"),
    colorEmber: hexToLinearRgb("#b8895c"),
    colorOuter: hexToLinearRgb("#080e18"),
  },
  {
    colorHot: hexToLinearRgb("#ffe4d4"),
    colorMid: hexToLinearRgb("#d4785c"),
    colorAccent: hexToLinearRgb("#b84a38"),
    colorEmber: hexToLinearRgb("#6a8294"),
    colorOuter: hexToLinearRgb("#120805"),
  },
  {
    colorHot: hexToLinearRgb("#fff1d2"),
    colorMid: hexToLinearRgb("#d4a04a"),
    colorAccent: hexToLinearRgb("#b07828"),
    colorEmber: hexToLinearRgb("#6e7390"),
    colorOuter: hexToLinearRgb("#100c06"),
  },
];

const STAR_PALETTE: [number, number, number][] = [
  hexToLinearRgb("#e8d4bc"),
  hexToLinearRgb("#a8c0dc"),
  hexToLinearRgb("#ffffff"),
];

const PARAMS = {
  diskInner: 1.3 * 1 + 0.16,
  diskOuter: 8.0,
  diskTiltRad: (-100 * Math.PI) / 180,
  diskBankRad: (-8 * Math.PI) / 180,
  diskRollRad: (108 * Math.PI) / 180,
  diskDensity: 2.2,
  noiseScale: 2.5,
  flowSpeed: 0.035,
  timeScale: 0.28,
  lensingStrength: 0.12,
  lensingRadius: 0.3,
  chromaticAberration: 0.0015,
  bloomStrength: 1.15,
  bloomThreshold: 0.55,
  exposure: 1.14,
  cameraFovDeg: 33,
  cameraRollRad: (12 * Math.PI) / 180,
  cameraPos: [-0.26, 2.0, 16.5] as [number, number, number],
};

// ---------------------------------------------------------------------------
// Minimal 4x4 column-major matrix & 3D vector math helpers
// ---------------------------------------------------------------------------

type Vec3 = [number, number, number];
type Mat4 = Float32Array;

function mat4Identity(): Mat4 {
  const m = new Float32Array(16);
  m[0] = 1;
  m[5] = 1;
  m[10] = 1;
  m[15] = 1;
  return m;
}

function mat4Multiply(out: Mat4, a: Mat4, b: Mat4): Mat4 {
  const a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
  const a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
  const a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
  const a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];

  for (let i = 0; i < 4; i++) {
    const b0 = b[i * 4];
    const b1 = b[i * 4 + 1];
    const b2 = b[i * 4 + 2];
    const b3 = b[i * 4 + 3];
    out[i * 4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
    out[i * 4 + 1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
    out[i * 4 + 2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
    out[i * 4 + 3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
  }
  return out;
}

function mat4Perspective(fovDeg: number, aspect: number, near: number, far: number): Mat4 {
  const f = 1.0 / Math.tan((fovDeg * Math.PI) / 360);
  const nf = 1 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / Math.max(0.01, aspect);
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function normalize3(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function cross3(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function mat4LookAt(eye: Vec3, center: Vec3, up: Vec3): Mat4 {
  const z = normalize3([eye[0] - center[0], eye[1] - center[1], eye[2] - center[2]]);
  const x = normalize3(cross3(up, z));
  const y = cross3(z, x);
  const out = mat4Identity();
  out[0] = x[0];
  out[4] = x[1];
  out[8] = x[2];
  out[1] = y[0];
  out[5] = y[1];
  out[9] = y[2];
  out[2] = z[0];
  out[6] = z[1];
  out[10] = z[2];
  out[12] = -(x[0] * eye[0] + x[1] * eye[1] + x[2] * eye[2]);
  out[13] = -(y[0] * eye[0] + y[1] * eye[1] + y[2] * eye[2]);
  out[14] = -(z[0] * eye[0] + z[1] * eye[1] + z[2] * eye[2]);
  return out;
}

function mat4TranslateScaleRotZ(tx: number, ty: number, tz: number, s: number, rz: number): Mat4 {
  const c = Math.cos(rz);
  const sn = Math.sin(rz);
  const out = mat4Identity();
  out[0] = c * s;
  out[1] = sn * s;
  out[4] = -sn * s;
  out[5] = c * s;
  out[10] = s;
  out[12] = tx;
  out[13] = ty;
  out[14] = tz;
  return out;
}

function mat4RotateX(rad: number): Mat4 {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const out = mat4Identity();
  out[5] = c;
  out[6] = s;
  out[9] = -s;
  out[10] = c;
  return out;
}

function mat4RotateZ(rad: number): Mat4 {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const out = mat4Identity();
  out[0] = c;
  out[1] = s;
  out[4] = -s;
  out[5] = c;
  return out;
}

function projectPoint(m: Mat4, p: Vec3): { x: number; y: number; w: number } {
  const x = m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12];
  const y = m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13];
  const w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15];
  const invW = Math.abs(w) > 1e-5 ? 1 / w : 1;
  return { x: x * invW, y: y * invW, w };
}

// ---------------------------------------------------------------------------
// Procedural geometry builders matching Three.js SphereGeometry & RingGeometry
// ---------------------------------------------------------------------------

function buildSphere(radius: number, widthSegs: number, heightSegs: number) {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    const theta = v * Math.PI;
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);
    for (let ix = 0; ix <= widthSegs; ix++) {
      const u = ix / widthSegs;
      const phi = u * Math.PI * 2;
      const nx = -Math.cos(phi) * sinTheta;
      const ny = cosTheta;
      const nz = Math.sin(phi) * sinTheta;
      normals.push(nx, ny, nz);
      positions.push(radius * nx, radius * ny, radius * nz);
    }
  }

  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < widthSegs; ix++) {
      const a = iy * (widthSegs + 1) + ix;
      const b = a + widthSegs + 1;
      const c = a + 1;
      const d = b + 1;
      if (iy !== 0) indices.push(a, b, c);
      if (iy !== heightSegs - 1) indices.push(c, b, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint16Array(indices),
  };
}

function buildRing(innerR: number, outerR: number, thetaSegs: number, phiSegs: number) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let j = 0; j <= phiSegs; j++) {
    const radius = innerR + (j / phiSegs) * (outerR - innerR);
    for (let i = 0; i <= thetaSegs; i++) {
      const angle = (i / thetaSegs) * Math.PI * 2;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      positions.push(x, y, 0);
      uvs.push((x / outerR + 1) * 0.5, (y / outerR + 1) * 0.5);
    }
  }

  for (let j = 0; j < phiSegs; j++) {
    for (let i = 0; i < thetaSegs; i++) {
      const a = j * (thetaSegs + 1) + i;
      const b = a + thetaSegs + 1;
      const c = a + 1;
      const d = b + 1;
      indices.push(a, b, c);
      indices.push(c, b, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function buildStarfield(count: number, radius = 2000) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const z = 2 * Math.random() - 1;
    const phi = Math.random() * Math.PI * 2;
    const h = Math.sqrt(Math.max(0, 1 - z * z));
    const r = radius * (0.55 + 0.45 * Math.random());
    positions[i * 3] = r * h * Math.cos(phi);
    positions[i * 3 + 1] = r * h * Math.sin(phi);
    positions[i * 3 + 2] = r * z;

    const d = Math.pow(Math.random(), 6);
    const col = STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)];
    const gain = 0.1 + 0.55 * d;
    colors[i * 3] = col[0] * gain;
    colors[i * 3 + 1] = col[1] * gain;
    colors[i * 3 + 2] = col[2] * gain;
    sizes[i] = 2 + 7 * d;
  }

  return { positions, colors, sizes };
}

// ---------------------------------------------------------------------------
// GLSL ES 1.00 / 3.00 compatible shaders ported cleanly from the audit
// ---------------------------------------------------------------------------

const CORE_VS = `
attribute vec3 position;
uniform mat4 uMVP;
void main() {
  gl_Position = uMVP * vec4(position, 1.0);
}
`;

const CORE_FS = `
precision highp float;
void main() {
  gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
}
`;

const HALO_VS = `
attribute vec3 position;
attribute vec3 normal;
uniform mat4 uMVP;
uniform mat4 uModel;
uniform mat3 uNormalMat;
varying vec3 vNormal;
varying vec3 vWorldPos;
void main() {
  vNormal = normalize(uNormalMat * normal);
  vec4 world = uModel * vec4(position, 1.0);
  vWorldPos = world.xyz;
  gl_Position = uMVP * vec4(position, 1.0);
}
`;

const HALO_FS = `
precision highp float;
uniform float uTime;
uniform vec3 uCameraPosition;
uniform vec3 uGlowColor;
varying vec3 vNormal;
varying vec3 vWorldPos;
void main() {
  vec3 viewDirection = normalize(uCameraPosition - vWorldPos);
  float fresnel = 1.0 - abs(dot(normalize(vNormal), viewDirection));
  fresnel = pow(max(fresnel, 0.0), 2.5);
  float pulse = sin(uTime * 2.5) * 0.15 + 0.85;
  vec3 lit = uGlowColor * fresnel * pulse;
  float alpha = fresnel * 0.4;
  gl_FragColor = vec4(lit, alpha);
}
`;

const DISK_VS = `
attribute vec3 position;
attribute vec2 uv;
uniform mat4 uMVP;
varying vec2 vUv;
varying float vRadius;
varying vec2 vPolar;
void main() {
  vUv = uv;
  vRadius = length(position.xy);
  vPolar = position.xy;
  gl_Position = uMVP * vec4(position, 1.0);
}
`;

const DISK_FS = `
precision highp float;
uniform float uTime;
uniform vec3 uColorHot;
uniform vec3 uColorMid;
uniform vec3 uColorAccent;
uniform vec3 uColorEmber;
uniform vec3 uColorOuter;
uniform float uNoiseScale;
uniform float uFlowSpeed;
uniform float uDensity;
uniform float uDiskInner;
uniform float uDiskOuter;
varying vec2 vUv;
varying float vRadius;
varying vec2 vPolar;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

void main() {
  float normalizedRadius = smoothstep(uDiskInner, uDiskOuter, vRadius);
  vec2 dir = normalize(vPolar + 1e-6);
  float vAngle = atan(dir.y, dir.x);

  float spiral = vAngle * 3.0 - (1.0 / (normalizedRadius + 0.1)) * 2.0;
  float flow = uTime * uFlowSpeed * (2.0 / (vRadius * 0.3 + 1.0));
  float wrapR = uNoiseScale * 0.28;
  vec2 wrapped = vec2(
    dir.x * cos(flow) - dir.y * sin(flow),
    dir.x * sin(flow) + dir.y * cos(flow)
  );
  vec3 noiseP = vec3(
    wrapped.x * wrapR + sin(spiral) * 0.1,
    vUv.y * 0.8 * uNoiseScale + cos(spiral) * 0.1,
    wrapped.y * wrapR
  );

  float n1 = snoise(noiseP + vec3(0.0, 0.0, uTime * 0.15));
  float n2 = snoise(noiseP * 3.2 + vec3(0.8, 0.0, uTime * 0.22));
  float noiseVal = (n1 * 0.62 + n2 * 0.38 + 1.0) * 0.5;

  vec3 color = uColorOuter;
  color = mix(color, uColorEmber, smoothstep(0.0, 0.35, normalizedRadius));
  color = mix(color, uColorAccent, smoothstep(0.25, 0.6, normalizedRadius));
  color = mix(color, uColorMid, smoothstep(0.5, 0.78, normalizedRadius));
  color = mix(color, uColorHot, smoothstep(0.72, 0.95, normalizedRadius));

  color *= (0.5 + noiseVal * 1.0);
  float brightness = pow(1.0 - normalizedRadius, 1.0) * 3.5 + 0.5;
  brightness *= (0.3 + noiseVal * 2.2);
  float pulse = sin(uTime * 1.8 + normalizedRadius * 12.0 + vAngle * 2.0) * 0.15 + 0.85;
  brightness *= pulse;

  float alpha = uDensity * (0.2 + noiseVal * 0.9);
  alpha *= smoothstep(0.0, 0.15, normalizedRadius);
  alpha *= (1.0 - smoothstep(0.85, 1.0, normalizedRadius));
  alpha = clamp(alpha, 0.0, 1.0);

  gl_FragColor = vec4(color * brightness, alpha);
}
`;

const STAR_VS = `
attribute vec3 position;
attribute vec3 color;
attribute float size;
uniform mat4 uMV;
uniform mat4 uProj;
uniform float uPixelRatio;
uniform float uTime;
varying vec3 vColor;
varying float vSigma;
varying float vSprite;
varying float vGain;

float hash(vec3 p, float salt) {
  return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719)) + salt) * 43758.5453);
}

void main() {
  vColor = color;
  vec4 mvPosition = uMV * vec4(position, 1.0);
  float px = size * uPixelRatio * (300.0 / max(1.0, -mvPosition.z));
  float floorSigma = 0.7 * uPixelRatio;
  vSigma = max(px * 0.35, floorSigma);
  vGain = clamp(px / (1.2 * uPixelRatio), 0.5, 1.0);
  float phase = hash(position, 1.0) * 6.2832;
  float speed = 0.4 + hash(position, 2.0) * 0.6;
  float depth = step(0.66, hash(position, 3.0)) * 0.18;
  vGain *= 1.0 - depth * (0.5 + 0.5 * sin(uTime * speed + phase));
  vSprite = ceil(vSigma * 6.0) + 2.0;
  gl_PointSize = vSprite;
  gl_Position = uProj * mvPosition;
}
`;

const STAR_FS = `
precision highp float;
varying vec3 vColor;
varying float vSigma;
varying float vSprite;
varying float vGain;
void main() {
  float d = length(gl_PointCoord - 0.5) * vSprite;
  float alpha = exp(-0.5 * (d * d) / (vSigma * vSigma)) * vGain;
  if (alpha < 0.004) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`;

const QUAD_VS = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const BLOOM_EXTRACT_FS = `
precision highp float;
uniform sampler2D tSource;
uniform float uThreshold;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tSource, vUv);
  float luma = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
  float soft = clamp((luma - (uThreshold - 0.15)) / 0.3, 0.0, 1.0);
  float contrib = max(max(0.0, luma - uThreshold), soft * soft * 0.15);
  float scale = luma > 1e-4 ? contrib / luma : 0.0;
  gl_FragColor = vec4(c.rgb * scale, 1.0);
}
`;

const BLUR_FS = `
precision highp float;
uniform sampler2D tSource;
uniform vec2 uTexelStep;
varying vec2 vUv;
void main() {
  vec3 sum = texture2D(tSource, vUv).rgb * 0.227027;
  sum += texture2D(tSource, vUv + uTexelStep * 1.384615).rgb * 0.316216;
  sum += texture2D(tSource, vUv - uTexelStep * 1.384615).rgb * 0.316216;
  sum += texture2D(tSource, vUv + uTexelStep * 3.230769).rgb * 0.070270;
  sum += texture2D(tSource, vUv - uTexelStep * 3.230769).rgb * 0.070270;
  gl_FragColor = vec4(sum, 1.0);
}
`;

const COMPOSITE_LENS_FS = `
precision highp float;
uniform sampler2D tScene;
uniform sampler2D tBloom0;
uniform sampler2D tBloom1;
uniform sampler2D tBloom2;
uniform float uBloomStrength;
uniform vec2 uHolePos;
uniform float uLensingStrength;
uniform float uLensingRadius;
uniform float uLensScale;
uniform float uAspectRatio;
uniform float uChromatic;
uniform float uExposure;
varying vec2 vUv;

vec2 lensOffset(vec2 screenPos, vec2 holePos) {
  vec2 toCenter = screenPos - holePos;
  toCenter.x *= uAspectRatio;
  vec2 scaledCenter = toCenter / max(uLensScale, 0.01);
  float dist = length(scaledCenter);

  float distortionAmount = uLensingStrength / (dist * dist + 0.003);
  distortionAmount = clamp(distortionAmount, 0.0, 0.7);
  float falloff = smoothstep(uLensingRadius, uLensingRadius * 0.3, dist);
  distortionAmount *= falloff;

  vec2 offset = normalize(scaledCenter + 1e-5) * distortionAmount * uLensScale;
  offset.x /= uAspectRatio;
  return offset;
}

vec3 sampleHdr(vec2 uv) {
  vec2 cUv = clamp(uv, 0.001, 0.999);
  vec3 bloom =
    texture2D(tBloom0, cUv).rgb * 0.36 +
    texture2D(tBloom1, cUv).rgb * 0.54 +
    texture2D(tBloom2, cUv).rgb * 0.64;
  return texture2D(tScene, cUv).rgb + bloom * uBloomStrength;
}

vec3 softHighlightClip(vec3 x) {
  vec3 excess = max(vec3(0.0), x - 0.85);
  return min(x, 0.85) + excess / (1.0 + excess * 0.65);
}

void main() {
  vec2 offset = lensOffset(vUv, uHolePos);
  float r = sampleHdr(vUv - offset * (1.0 + uChromatic)).r;
  float g = sampleHdr(vUv - offset).g;
  float b = sampleHdr(vUv - offset * (1.0 - uChromatic)).b;
  vec3 outCol = clamp(softHighlightClip(vec3(r, g, b) * uExposure), 0.0, 1.0);
  gl_FragColor = vec4(outCol, 1.0);
}
`;

// ---------------------------------------------------------------------------
// WebGL compiler helpers
// ---------------------------------------------------------------------------

function compileShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Failed to create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader) || "Shader compile error";
    gl.deleteShader(shader);
    throw new Error(info);
  }
  return shader;
}

function linkProgram(
  gl: WebGL2RenderingContext,
  vsSource: string,
  fsSource: string
): WebGLProgram {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  const prog = gl.createProgram();
  if (!prog) throw new Error("Failed to create program");
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog) || "Program link error";
    gl.deleteProgram(prog);
    throw new Error(info);
  }
  return prog;
}

interface FBO {
  fb: WebGLFramebuffer;
  tex: WebGLTexture;
  depthRb?: WebGLRenderbuffer;
  w: number;
  h: number;
}

function createFbo(
  gl: WebGL2RenderingContext,
  w: number,
  h: number,
  hdr: boolean,
  withDepth: boolean
): FBO {
  const fb = gl.createFramebuffer()!;
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (hdr) {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
  } else {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  }

  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);

  let depthRb: WebGLRenderbuffer | undefined;
  if (withDepth) {
    depthRb = gl.createRenderbuffer()!;
    gl.bindRenderbuffer(gl.RENDERBUFFER, depthRb);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRb);
  }

  if (hdr && gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  }

  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fb, tex, depthRb, w, h };
}

function destroyFbo(gl: WebGL2RenderingContext, fbo: FBO | null) {
  if (!fbo) return;
  gl.deleteFramebuffer(fbo.fb);
  gl.deleteTexture(fbo.tex);
  if (fbo.depthRb) gl.deleteRenderbuffer(fbo.depthRb);
}

// ---------------------------------------------------------------------------
// Comets: point masses moving under the black hole's gravity
// ---------------------------------------------------------------------------

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  /** Recent positions, newest last, with the time they were recorded. */
  trail: { x: number; y: number; t: number }[];
  /** Set once the hole has captured it: it spirals in from here. */
  fall?: {
    r0: number;
    angle: number;
    spin: number;
    /** Angular momentum per unit mass at capture, so the spin carries over. */
    l: number;
    /** Shape of the inward fall, matched to the speed it arrived with. */
    power: number;
    t: number;
    duration: number;
  };
}

interface Glint {
  x: number;
  y: number;
  age: number;
}

/** Seconds of history drawn as the tail. Faster comets get longer tails. */
const COMET_TAIL_SECONDS = 0.42;
/** Gravity in units of R·v²: how hard a pass bends, independent of size. */
const COMET_GRAVITY = 0.55;
/** Within this many horizon radii, a comet whose orbit dips below the
 * capture radius is caught and spirals in. */
const COMET_CAPTURE_ZONE = 1.7;
const COMET_CAPTURE_PERIAPSIS = 1.25;

/**
 * Mirror of the composite shader's lens: how far (in height-normalised screen
 * units) a pixel at distance `d` from the hole samples towards the centre.
 */
function lensPull(d: number, strength: number, radius: number, scale: number) {
  const x = d / Math.max(scale, 0.01);
  let amt = Math.min(0.7, strength / (x * x + 0.003));
  const t = Math.min(1, Math.max(0, (x - radius) / (radius * 0.3 - radius)));
  amt *= t * t * (3 - 2 * t);
  return amt * scale;
}

/** Radius on screen at which the lensed view first reaches the black core. */
function visibleHoleRadius(coreR: number, strength: number, radius: number, scale: number) {
  let lo = coreR;
  let hi = coreR * 4;
  for (let i = 0; i < 22; i++) {
    const mid = 0.5 * (lo + hi);
    if (mid - lensPull(mid, strength, radius, scale) < coreR) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

function randRange(min: number, max: number) {
  return min + Math.random() * (max - min);
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function BlackHoleHeroVisual() {
  const rawId = useId().replace(/:/g, "");
  const filterId = `bh-feather-f-${rawId}`;
  const shapeId = `bh-feather-shape-${rawId}`;
  const maskId = `bh-feather-m-${rawId}`;

  const stageRef = useRef<HTMLDivElement>(null);
  const glCanvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const blurCanvasRef = useRef<HTMLCanvasElement>(null);
  const cometCanvasRef = useRef<HTMLCanvasElement>(null);
  const featherPathRef = useRef<SVGPathElement>(null);
  const featherBlurRef = useRef<SVGFEGaussianBlurElement>(null);
  const featherWobbleRef = useRef<SVGFEDisplacementMapElement>(null);
  const featherGrainRef = useRef<SVGFEDisplacementMapElement>(null);
  const grabRef = useRef<HTMLDivElement>(null);
  /** Hole centre and visible radius in CSS px, relative to the GL canvas. */
  const holeScreenRef = useRef<{ x: number; y: number; r: number } | null>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [paletteIdx, setPaletteIdx] = useState(0);
  const paletteIdxRef = useRef(0);

  // Sync palette index ref
  useEffect(() => {
    paletteIdxRef.current = paletteIdx;
  }, [paletteIdx]);

  // SVG Feather Mask ResizeObserver
  useEffect(() => {
    const stage = stageRef.current;
    const pathEl = featherPathRef.current;
    if (!stage || !pathEl) return;

    const updateFeather = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w < 2 || h < 2) return;
      const isNarrow = window.innerWidth < 769;
      const isCompact = h <= 260;
      const cfg = isCompact
        ? { blur: 8, wobble: 8, grain: 11, gxMax: 32, gyMax: 16 }
        : isNarrow
          ? { blur: 10, wobble: 10, grain: 14, gxMax: 26, gyMax: 20 }
          : { blur: 12, wobble: 12, grain: 16, gxMax: 36, gyMax: 28 };

      featherBlurRef.current?.setAttribute("stdDeviation", String(cfg.blur));
      featherWobbleRef.current?.setAttribute("scale", String(cfg.wobble));
      featherGrainRef.current?.setAttribute("scale", String(cfg.grain));

      const margin = Math.ceil(2.2 * cfg.blur + (cfg.wobble + cfg.grain) / 2) + 2;
      const gx = Math.min(Math.max(cfg.gxMax, Math.round(margin * 0.85)), Math.floor(w * 0.14));
      const gy = Math.min(cfg.gyMax, Math.floor(h * 0.09));
      const innerW = Math.max(32, w - 2 * gx);
      const innerH = Math.max(32, h - 2 * gy);
      const r = 0.14 * Math.min(innerW, innerH);
      const k = 0.82 * r;
      const d = gx + innerW;
      const c = gy + innerH;

      pathEl.setAttribute(
        "d",
        `M${gx + r} ${gy}H${d - r}C${d - r + k} ${gy} ${d} ${gy + r - k} ${d} ${gy + r}V${c - r}C${d} ${c - r + k} ${d - r + k} ${c} ${d - r} ${c}H${gx + r}C${gx + r - k} ${c} ${gx} ${c - r + k} ${gx} ${c - r}V${gy + r}C${gx} ${gy + r - k} ${gx + r - k} ${gy} ${gx + r} ${gy}Z`
      );
    };

    updateFeather();
    const ro = new ResizeObserver(updateFeather);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  // Main WebGL2 renderer + reduced-motion / fallback + pointer interaction
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = glCanvasRef.current;
    const fallbackEl = fallbackRef.current;
    if (!stage || !canvas) return;

    const showFallbackLayer = (show: boolean) => {
      fallbackEl?.classList.toggle("hidden", !show);
      canvas.classList.toggle("hidden", show);
      grabRef.current?.classList.toggle("hidden", show);
      cometCanvasRef.current?.classList.toggle("hidden", show);
      stage.setAttribute("data-shown", "true");
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    motionQuery.addEventListener("change", onMotionChange);

    if (motionQuery.matches || reducedMotion) {
      showFallbackLayer(true);
      return () => motionQuery.removeEventListener("change", onMotionChange);
    }

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      showFallbackLayer(true);
      return () => motionQuery.removeEventListener("change", onMotionChange);
    }

    showFallbackLayer(false);

    const hasFloatFbo = Boolean(gl.getExtension("EXT_color_buffer_float"));
    const hasHalfFloatFbo = Boolean(gl.getExtension("EXT_color_buffer_half_float"));
    const useHdrFbo = hasFloatFbo || hasHalfFloatFbo;

    let disposed = false;
    let rafId = 0;
    let visible = true;
    let frameCount = 0;

    let coreProg: WebGLProgram;
    let haloProg: WebGLProgram;
    let diskProg: WebGLProgram;
    let starProg: WebGLProgram;
    let extractProg: WebGLProgram;
    let blurProg: WebGLProgram;
    let compositeProg: WebGLProgram;

    try {
      coreProg = linkProgram(gl, CORE_VS, CORE_FS);
      haloProg = linkProgram(gl, HALO_VS, HALO_FS);
      diskProg = linkProgram(gl, DISK_VS, DISK_FS);
      starProg = linkProgram(gl, STAR_VS, STAR_FS);
      extractProg = linkProgram(gl, QUAD_VS, BLOOM_EXTRACT_FS);
      blurProg = linkProgram(gl, QUAD_VS, BLUR_FS);
      compositeProg = linkProgram(gl, QUAD_VS, COMPOSITE_LENS_FS);
    } catch {
      showFallbackLayer(true);
      return () => motionQuery.removeEventListener("change", onMotionChange);
    }

    const isMobileLike = () =>
      window.innerWidth <= 768 || window.matchMedia("(pointer: coarse)").matches;

    const mobileInit = isMobileLike();
    const coreSphere = buildSphere(1.3, mobileInit ? 48 : 96, mobileInit ? 24 : 48);
    const haloSphere = buildSphere(1.365, mobileInit ? 48 : 96, mobileInit ? 24 : 48);
    const diskRing = buildRing(
      PARAMS.diskInner,
      PARAMS.diskOuter,
      mobileInit ? 96 : 160,
      mobileInit ? 32 : 64
    );
    const starCount = mobileInit ? 1800 : 9000;
    const stars = buildStarfield(starCount, 2000);

    const makeBuffer = (target: number, data: BufferSource) => {
      const buf = gl.createBuffer()!;
      gl.bindBuffer(target, buf);
      gl.bufferData(target, data, gl.STATIC_DRAW);
      return buf;
    };

    const corePosBuf = makeBuffer(gl.ARRAY_BUFFER, coreSphere.positions);
    const coreIdxBuf = makeBuffer(gl.ELEMENT_ARRAY_BUFFER, coreSphere.indices);

    const haloPosBuf = makeBuffer(gl.ARRAY_BUFFER, haloSphere.positions);
    const haloNormBuf = makeBuffer(gl.ARRAY_BUFFER, haloSphere.normals);
    const haloIdxBuf = makeBuffer(gl.ELEMENT_ARRAY_BUFFER, haloSphere.indices);

    const diskPosBuf = makeBuffer(gl.ARRAY_BUFFER, diskRing.positions);
    const diskUvBuf = makeBuffer(gl.ARRAY_BUFFER, diskRing.uvs);
    const diskIdxBuf = makeBuffer(gl.ELEMENT_ARRAY_BUFFER, diskRing.indices);

    const starPosBuf = makeBuffer(gl.ARRAY_BUFFER, stars.positions);
    const starColBuf = makeBuffer(gl.ARRAY_BUFFER, stars.colors);
    const starSizeBuf = makeBuffer(gl.ARRAY_BUFFER, stars.sizes);

    const quadPosBuf = makeBuffer(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])
    );

    // FBOs (3-level multi-scale bloom pyramid + scene FBO)
    let sceneFbo: FBO | null = null;
    let bloomMips: [FBO, FBO][] = [];
    let cssW = 1;
    let cssH = 1;
    let dpr = 1;
    let dprCap = mobileInit ? 1.25 : 1.75;

    const rebuildFbos = () => {
      cssW = Math.max(1, stage.clientWidth - 4);
      cssH = Math.max(1, stage.clientHeight - 4);
      dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      const pw = Math.max(2, Math.round(cssW * dpr));
      const ph = Math.max(2, Math.round(cssH * dpr));

      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }

      if (!sceneFbo || sceneFbo.w !== pw || sceneFbo.h !== ph) {
        destroyFbo(gl, sceneFbo);
        for (const [a, b] of bloomMips) {
          destroyFbo(gl, a);
          destroyFbo(gl, b);
        }
        sceneFbo = createFbo(gl, pw, ph, useHdrFbo, true);
        bloomMips = [2, 4, 8].map((div) => [
          createFbo(gl, Math.max(2, Math.round(pw / div)), Math.max(2, Math.round(ph / div)), useHdrFbo, false),
          createFbo(gl, Math.max(2, Math.round(pw / div)), Math.max(2, Math.round(ph / div)), useHdrFbo, false),
        ]);
      }
    };

    rebuildFbos();
    const ro = new ResizeObserver(rebuildFbos);
    ro.observe(stage);

    // Pre-computed constant matrices (Three.js XYZ Euler: Rx * Rz)
    const diskTiltMat = mat4Identity();
    mat4Multiply(diskTiltMat, mat4RotateX(PARAMS.diskTiltRad), mat4RotateZ(PARAMS.diskBankRad));
    const diskRollMat = mat4RotateZ(PARAMS.diskRollRad);
    const diskLocalMat = mat4Identity();
    mat4Multiply(diskLocalMat, diskTiltMat, diskRollMat);

    const camUp: Vec3 = [Math.sin(PARAMS.cameraRollRad), Math.cos(PARAMS.cameraRollRad), 0];
    const viewMat = mat4LookAt(PARAMS.cameraPos, [0, 0, 0], camUp);

    // Interpolated palette state
    const curPalette = {
      hot: [...PALETTES[0].colorHot] as Vec3,
      mid: [...PALETTES[0].colorMid] as Vec3,
      accent: [...PALETTES[0].colorAccent] as Vec3,
      ember: [...PALETTES[0].colorEmber] as Vec3,
      outer: [...PALETTES[0].colorOuter] as Vec3,
    };

    // Drag & spring-back interaction state
    let corePos: Vec3 = [0, 0, 0];
    let vel: Vec3 = [0, 0, 0];
    let dragging = false;
    let returning = false;
    let returnStart = 0;
    let returnFrom: Vec3 = [0, 0, 0];
    let releaseBoost: Vec3 = [0, 0, 0];
    let pointerDownInsideStage = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let pointerMoved = false;
    let grabOffset: Vec3 = [0, 0, 0];
    let lastDragTs = 0;
    let currentLensing = PARAMS.lensingStrength * 0.35;

    // Intersect screen point with view plane z = 0 around current core position
    const screenToWorldPlane = (clientX: number, clientY: number): Vec3 | null => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return null;
      const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
      const aspect = rect.width / Math.max(1, rect.height);
      const tanHalfFov = Math.tan((PARAMS.cameraFovDeg * Math.PI) / 360);

      // Camera right & up vectors in world space from viewMat rows
      const camRight: Vec3 = [viewMat[0], viewMat[4], viewMat[8]];
      const camUpVec: Vec3 = [viewMat[1], viewMat[5], viewMat[9]];
      const camFwd: Vec3 = [-viewMat[2], -viewMat[6], -viewMat[10]];

      const rx = ndcX * aspect * tanHalfFov;
      const ry = ndcY * tanHalfFov;
      const rayDir = normalize3([
        camFwd[0] + camRight[0] * rx + camUpVec[0] * ry,
        camFwd[1] + camRight[1] * rx + camUpVec[1] * ry,
        camFwd[2] + camRight[2] * rx + camUpVec[2] * ry,
      ]);

      const denom = rayDir[2];
      if (Math.abs(denom) < 1e-4) return null;
      const t = (corePos[2] - PARAMS.cameraPos[2]) / denom;
      return [
        PARAMS.cameraPos[0] + rayDir[0] * t,
        PARAMS.cameraPos[1] + rayDir[1] * t,
        corePos[2],
      ];
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      pointerDownInsideStage = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      pointerMoved = false;

      const grabEl = grabRef.current;
      const hitGrab =
        grabEl &&
        (() => {
          const r = grabEl.getBoundingClientRect();
          const cx = r.left + r.width * 0.5;
          const cy = r.top + r.height * 0.5;
          return Math.hypot(e.clientX - cx, e.clientY - cy) <= Math.max(64, r.width * 0.5);
        })();

      if (hitGrab) {
        dragging = true;
        returning = false;
        vel = [0, 0, 0];
        lastDragTs = performance.now();
        const hit = screenToWorldPlane(e.clientX, e.clientY);
        grabOffset = hit
          ? [corePos[0] - hit[0], corePos[1] - hit[1], 0]
          : [0, 0, 0];
        grabEl.classList.add("cursor-grabbing");
        try {
          stage.setPointerCapture(e.pointerId);
        } catch {
          // ignore if capture is unsupported
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 5) {
        pointerMoved = true;
      }
      const prev: Vec3 = [corePos[0], corePos[1], corePos[2]];
      const hit = screenToWorldPlane(e.clientX, e.clientY);
      if (hit) {
        let nx = hit[0] + grabOffset[0];
        let ny = hit[1] + grabOffset[1];
        const dist = Math.hypot(nx, ny);
        if (dist > 8) {
          nx *= 8 / dist;
          ny *= 8 / dist;
        }
        corePos = [nx, ny, 0];
      }
      const now = performance.now();
      const dt = Math.max(0.008, (now - lastDragTs) / 1000);
      const vx = (corePos[0] - prev[0]) / dt;
      const vy = (corePos[1] - prev[1]) / dt;
      vel = [
        Math.max(-9, Math.min(9, vel[0] * 0.5 + vx * 0.5)),
        Math.max(-9, Math.min(9, vel[1] * 0.5 + vy * 0.5)),
        0,
      ];
      lastDragTs = now;
    };

    const finishDrag = (e: PointerEvent) => {
      grabRef.current?.classList.remove("cursor-grabbing");
      try {
        if (stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
      if (dragging) {
        dragging = false;
        returning = true;
        returnStart = performance.now();
        returnFrom = [corePos[0], corePos[1], corePos[2]];
        if (performance.now() - lastDragTs > 100) {
          releaseBoost = [0, 0, 0];
        } else {
          releaseBoost = [vel[0] * 0.12, vel[1] * 0.12, 0];
        }
      }
      if (pointerDownInsideStage && !pointerMoved && e.type === "pointerup") {
        setPaletteIdx((prev) => (prev + 1) % PALETTES.length);
      }
      pointerDownInsideStage = false;
    };

    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);

    // Pre-allocate uniform scratch matrices
    const modelMat = mat4Identity();
    const mvMat = mat4Identity();
    const mvpMat = mat4Identity();
    const diskModelMat = mat4Identity();
    const starRotY = mat4Identity();
    const starRotX = mat4Identity();
    const starModelMat = mat4Identity();
    const normalMat = new Float32Array(9);
    const vpMat = mat4Identity();

    const startTime = performance.now();
    let prevTime = startTime;
    let introTimerStart = startTime;
    let perfAccum = 0;
    let perfFrames = 0;
    let blurCountdown = 0;
    let contextLost = false;

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
      rebuildFbos();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    const drawQuad = (prog: WebGLProgram) => {
      const loc = gl.getAttribLocation(prog, "position");
      gl.bindBuffer(gl.ARRAY_BUFFER, quadPosBuf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disableVertexAttribArray(loc);
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (disposed || !visible || contextLost || !sceneFbo || bloomMips.length < 3) {
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      prevTime = now;
      const elapsed = (now - startTime) / 1000;
      const uTime = elapsed * PARAMS.timeScale;

      // Adaptive performance guard matching Vittesh 90-frame check
      if (frameCount < 90 && elapsed > 4.0) {
        frameCount++;
        perfAccum += dt * 1000;
        perfFrames++;
        if (perfFrames === 90 && perfAccum / 90 > 18 && dprCap > 1.25) {
          dprCap = 1.25;
          rebuildFbos();
        }
      }

      // Color lerp transition (2.6/s)
      const targetPal = PALETTES[paletteIdxRef.current];
      const colorStep = 1 - Math.exp(-2.6 * dt);
      for (let i = 0; i < 3; i++) {
        curPalette.hot[i] += (targetPal.colorHot[i] - curPalette.hot[i]) * colorStep;
        curPalette.mid[i] += (targetPal.colorMid[i] - curPalette.mid[i]) * colorStep;
        curPalette.accent[i] += (targetPal.colorAccent[i] - curPalette.accent[i]) * colorStep;
        curPalette.ember[i] += (targetPal.colorEmber[i] - curPalette.ember[i]) * colorStep;
        curPalette.outer[i] += (targetPal.colorOuter[i] - curPalette.outer[i]) * colorStep;
      }

      // Camera FOV zoom preserves canonical world-space disk flatness while scaling screen footprint
      const aspect = cssW / Math.max(1, cssH);
      const mobile = isMobileLike();
      const targetScale = mobile
        ? Math.min(1.05, 0.54 * aspect)
        : 1.12;
      const activeFov = mobile ? 36 : PARAMS.cameraFovDeg;
      const lensScale =
        (targetScale / 1.12) *
        (Math.tan((48 * Math.PI) / 360) / Math.tan((activeFov * Math.PI) / 360));
      const introElapsed = Math.max(0, now - introTimerStart - 80);
      const introT = Math.min(1, introElapsed / 3800);
      const easeOut = 1 - Math.pow(1 - introT, 3);
      const introScaleMul = mobile ? 1.2 : 2.35;
      const curScale =
        introT < 1
          ? targetScale * (introScaleMul + (1 - introScaleMul) * easeOut)
          : targetScale;

      // Spring-back physics after drag release
      if (returning) {
        const rt = Math.min(1, (now - returnStart) / 1600);
        const ek = rt < 0.5 ? 4 * rt * rt * rt : 1 - Math.pow(-2 * rt + 2, 3) / 2;
        const boostFactor = (1 - ek) * (1 - rt);
        corePos = [
          returnFrom[0] * (1 - ek) + releaseBoost[0] * boostFactor,
          returnFrom[1] * (1 - ek) + releaseBoost[1] * boostFactor,
          0,
        ];
        if (rt >= 1) {
          returning = false;
          corePos = [0, 0, 0];
        }
      }

      const targetLens = dragging
        ? Math.min(0.22, PARAMS.lensingStrength + 0.03)
        : PARAMS.lensingStrength * (0.35 + 0.65 * easeOut);
      currentLensing += (targetLens - currentLensing) * Math.min(1, 8 * dt);
      const activeLensRadius = mobile && cssW <= 640 ? 0.25 : PARAMS.lensingRadius;

      // Camera & model matrices
      const projMat = mat4Perspective(activeFov, aspect, 0.1, 4000);
      mat4Multiply(vpMat, projMat, viewMat);

      const coreMat = mat4TranslateScaleRotZ(corePos[0], corePos[1], corePos[2], curScale, 0);
      mat4Multiply(mvpMat, vpMat, coreMat);

      // Update invisible grab circle coordinates
      const projCenter = projectPoint(mvpMat, [0, 0, 0]);
      const projEdge = projectPoint(mvpMat, [1.3, 0, 0]);
      const centerX = (projCenter.x * 0.5 + 0.5) * cssW;
      const centerY = (-projCenter.y * 0.5 + 0.5) * cssH;
      const edgeX = (projEdge.x * 0.5 + 0.5) * cssW;
      const grabR = 1.2 * Math.max(36, Math.abs(edgeX - centerX)) + (mobile ? 18 : 24);
      holeScreenRef.current = {
        x: centerX,
        y: centerY,
        r:
          visibleHoleRadius(
            Math.abs(edgeX - centerX) / Math.max(1, cssH),
            currentLensing,
            activeLensRadius,
            lensScale
          ) * cssH,
      };
      if (grabRef.current) {
        grabRef.current.style.width = `${grabR * 2}px`;
        grabRef.current.style.height = `${grabR * 2}px`;
        grabRef.current.style.left = `${centerX - grabR}px`;
        grabRef.current.style.top = `${centerY - grabR}px`;
      }

      // -------------------------------------------------------------------
      // Pass 1: Render black hole core, Fresnel halo, disk -> sceneFbo
      // -------------------------------------------------------------------
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo.fb);
      gl.viewport(0, 0, sceneFbo.w, sceneFbo.h);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      // 1a. Event horizon shadow sphere (writes depth)
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);

      gl.useProgram(coreProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(coreProg, "uMVP"), false, mvpMat);
      gl.bindBuffer(gl.ARRAY_BUFFER, corePosBuf);
      const corePosLoc = gl.getAttribLocation(coreProg, "position");
      gl.enableVertexAttribArray(corePosLoc);
      gl.vertexAttribPointer(corePosLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, coreIdxBuf);
      gl.drawElements(gl.TRIANGLES, coreSphere.indices.length, gl.UNSIGNED_SHORT, 0);
      gl.disableVertexAttribArray(corePosLoc);

      // 1b. Fresnel photon halo (BackSide + Additive)
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.cullFace(gl.FRONT);

      // Extract upper-left 3x3 inverse-transpose (uniform scale -> scaled identity normal matrix)
      const invS = 1 / Math.max(0.001, curScale);
      normalMat[0] = invS; normalMat[1] = 0; normalMat[2] = 0;
      normalMat[3] = 0; normalMat[4] = invS; normalMat[5] = 0;
      normalMat[6] = 0; normalMat[7] = 0; normalMat[8] = invS;

      gl.useProgram(haloProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(haloProg, "uMVP"), false, mvpMat);
      gl.uniformMatrix4fv(gl.getUniformLocation(haloProg, "uModel"), false, coreMat);
      gl.uniformMatrix3fv(gl.getUniformLocation(haloProg, "uNormalMat"), false, normalMat);
      gl.uniform1f(gl.getUniformLocation(haloProg, "uTime"), uTime);
      gl.uniform3fv(gl.getUniformLocation(haloProg, "uCameraPosition"), PARAMS.cameraPos);
      gl.uniform3fv(gl.getUniformLocation(haloProg, "uGlowColor"), curPalette.mid);

      gl.bindBuffer(gl.ARRAY_BUFFER, haloPosBuf);
      const hPosLoc = gl.getAttribLocation(haloProg, "position");
      gl.enableVertexAttribArray(hPosLoc);
      gl.vertexAttribPointer(hPosLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, haloNormBuf);
      const hNormLoc = gl.getAttribLocation(haloProg, "normal");
      gl.enableVertexAttribArray(hNormLoc);
      gl.vertexAttribPointer(hNormLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, haloIdxBuf);
      gl.drawElements(gl.TRIANGLES, haloSphere.indices.length, gl.UNSIGNED_SHORT, 0);
      gl.disableVertexAttribArray(hPosLoc);
      gl.disableVertexAttribArray(hNormLoc);

      // 1c. Accretion disk (DoubleSide + Additive)
      gl.disable(gl.CULL_FACE);
      mat4Multiply(diskModelMat, coreMat, diskLocalMat);
      mat4Multiply(modelMat, vpMat, diskModelMat);

      gl.useProgram(diskProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(diskProg, "uMVP"), false, modelMat);
      gl.uniform1f(gl.getUniformLocation(diskProg, "uTime"), uTime);
      gl.uniform3fv(gl.getUniformLocation(diskProg, "uColorHot"), curPalette.hot);
      gl.uniform3fv(gl.getUniformLocation(diskProg, "uColorMid"), curPalette.mid);
      gl.uniform3fv(gl.getUniformLocation(diskProg, "uColorAccent"), curPalette.accent);
      gl.uniform3fv(gl.getUniformLocation(diskProg, "uColorEmber"), curPalette.ember);
      gl.uniform3fv(gl.getUniformLocation(diskProg, "uColorOuter"), curPalette.outer);
      gl.uniform1f(gl.getUniformLocation(diskProg, "uNoiseScale"), PARAMS.noiseScale);
      gl.uniform1f(gl.getUniformLocation(diskProg, "uFlowSpeed"), PARAMS.flowSpeed);
      gl.uniform1f(gl.getUniformLocation(diskProg, "uDensity"), PARAMS.diskDensity);
      gl.uniform1f(gl.getUniformLocation(diskProg, "uDiskInner"), PARAMS.diskInner);
      gl.uniform1f(gl.getUniformLocation(diskProg, "uDiskOuter"), PARAMS.diskOuter);

      gl.bindBuffer(gl.ARRAY_BUFFER, diskPosBuf);
      const dPosLoc = gl.getAttribLocation(diskProg, "position");
      gl.enableVertexAttribArray(dPosLoc);
      gl.vertexAttribPointer(dPosLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, diskUvBuf);
      const dUvLoc = gl.getAttribLocation(diskProg, "uv");
      gl.enableVertexAttribArray(dUvLoc);
      gl.vertexAttribPointer(dUvLoc, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, diskIdxBuf);
      gl.drawElements(gl.TRIANGLES, diskRing.indices.length, gl.UNSIGNED_SHORT, 0);
      gl.disableVertexAttribArray(dPosLoc);
      gl.disableVertexAttribArray(dUvLoc);

      // -------------------------------------------------------------------
      // Pass 2: Extract & 3-level multi-scale separable bloom pyramid
      // -------------------------------------------------------------------
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);

      const mip0 = bloomMips[0];
      gl.viewport(0, 0, mip0[0].w, mip0[0].h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, mip0[0].fb);
      gl.useProgram(extractProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, sceneFbo.tex);
      gl.uniform1i(gl.getUniformLocation(extractProg, "tSource"), 0);
      gl.uniform1f(gl.getUniformLocation(extractProg, "uThreshold"), PARAMS.bloomThreshold);
      drawQuad(extractProg);

      gl.useProgram(blurProg);
      for (let m = 0; m < bloomMips.length; m++) {
        const [fboA, fboB] = bloomMips[m];
        const srcTex = m === 0 ? fboA.tex : bloomMips[m - 1][0].tex;
        gl.viewport(0, 0, fboA.w, fboA.h);

        // Horizontal (from srcTex into fboB)
        gl.bindFramebuffer(gl.FRAMEBUFFER, fboB.fb);
        gl.bindTexture(gl.TEXTURE_2D, srcTex);
        gl.uniform1i(gl.getUniformLocation(blurProg, "tSource"), 0);
        gl.uniform2f(gl.getUniformLocation(blurProg, "uTexelStep"), 1.35 / fboA.w, 0);
        drawQuad(blurProg);

        // Vertical (from fboB into fboA)
        gl.bindFramebuffer(gl.FRAMEBUFFER, fboA.fb);
        gl.bindTexture(gl.TEXTURE_2D, fboB.tex);
        gl.uniform1i(gl.getUniformLocation(blurProg, "tSource"), 0);
        gl.uniform2f(gl.getUniformLocation(blurProg, "uTexelStep"), 0, 1.35 / fboA.h);
        drawQuad(blurProg);

        // Second gentle widening pass
        gl.bindFramebuffer(gl.FRAMEBUFFER, fboB.fb);
        gl.bindTexture(gl.TEXTURE_2D, fboA.tex);
        gl.uniform2f(gl.getUniformLocation(blurProg, "uTexelStep"), 2.4 / fboA.w, 0);
        drawQuad(blurProg);

        gl.bindFramebuffer(gl.FRAMEBUFFER, fboA.fb);
        gl.bindTexture(gl.TEXTURE_2D, fboB.tex);
        gl.uniform2f(gl.getUniformLocation(blurProg, "uTexelStep"), 0, 2.4 / fboA.h);
        drawQuad(blurProg);
      }

      // -------------------------------------------------------------------
      // Pass 3: Render Starfield into sceneFbo (post-bloom, pre-lensing)
      // -------------------------------------------------------------------
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFbo.fb);
      gl.viewport(0, 0, sceneFbo.w, sceneFbo.h);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

      const starAngleY = ((2 * Math.PI) / 240) * elapsed;
      const starAngleX = starAngleY * 0.1;
      const cy = Math.cos(starAngleY), sy = Math.sin(starAngleY);
      const cx = Math.cos(starAngleX), sx = Math.sin(starAngleX);
      starRotY.set([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]);
      starRotX.set([1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1]);
      mat4Multiply(starModelMat, starRotX, starRotY);
      mat4Multiply(mvMat, viewMat, starModelMat);

      gl.useProgram(starProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(starProg, "uMV"), false, mvMat);
      gl.uniformMatrix4fv(gl.getUniformLocation(starProg, "uProj"), false, projMat);
      gl.uniform1f(gl.getUniformLocation(starProg, "uPixelRatio"), dpr);
      gl.uniform1f(gl.getUniformLocation(starProg, "uTime"), elapsed);

      const sPosLoc = gl.getAttribLocation(starProg, "position");
      const sColLoc = gl.getAttribLocation(starProg, "color");
      const sSizeLoc = gl.getAttribLocation(starProg, "size");
      gl.bindBuffer(gl.ARRAY_BUFFER, starPosBuf);
      gl.enableVertexAttribArray(sPosLoc);
      gl.vertexAttribPointer(sPosLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, starColBuf);
      gl.enableVertexAttribArray(sColLoc);
      gl.vertexAttribPointer(sColLoc, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, starSizeBuf);
      gl.enableVertexAttribArray(sSizeLoc);
      gl.vertexAttribPointer(sSizeLoc, 1, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.POINTS, 0, starCount);
      gl.disableVertexAttribArray(sPosLoc);
      gl.disableVertexAttribArray(sColLoc);
      gl.disableVertexAttribArray(sSizeLoc);

      // -------------------------------------------------------------------
      // Pass 4: Gravitational Lensing + Bloom Composite + ACES ToneMapping
      // -------------------------------------------------------------------
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.BLEND);

      gl.useProgram(compositeProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, sceneFbo.tex);
      gl.uniform1i(gl.getUniformLocation(compositeProg, "tScene"), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, bloomMips[0][0].tex);
      gl.uniform1i(gl.getUniformLocation(compositeProg, "tBloom0"), 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, bloomMips[1][0].tex);
      gl.uniform1i(gl.getUniformLocation(compositeProg, "tBloom1"), 2);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, bloomMips[2][0].tex);
      gl.uniform1i(gl.getUniformLocation(compositeProg, "tBloom2"), 3);

      gl.uniform1f(gl.getUniformLocation(compositeProg, "uBloomStrength"), PARAMS.bloomStrength);
      gl.uniform2f(
        gl.getUniformLocation(compositeProg, "uHolePos"),
        (projCenter.x + 1) * 0.5,
        (projCenter.y + 1) * 0.5
      );
      gl.uniform1f(gl.getUniformLocation(compositeProg, "uLensingStrength"), currentLensing);
      gl.uniform1f(gl.getUniformLocation(compositeProg, "uLensingRadius"), activeLensRadius);
      gl.uniform1f(gl.getUniformLocation(compositeProg, "uLensScale"), lensScale);
      gl.uniform1f(gl.getUniformLocation(compositeProg, "uAspectRatio"), aspect);
      gl.uniform1f(gl.getUniformLocation(compositeProg, "uChromatic"), PARAMS.chromaticAberration);
      gl.uniform1f(gl.getUniformLocation(compositeProg, "uExposure"), PARAMS.exposure);

      drawQuad(compositeProg);

      // Sync 0.25x blurred aura backdrop canvas at ~20fps without main-thread stalls
      blurCountdown++;
      const blurCanvas = blurCanvasRef.current;
      if (blurCanvas && blurCountdown % 3 === 1) {
        const bCtx = blurCanvas.getContext("2d");
        const bw = Math.max(1, Math.round(stage.clientWidth * 0.25));
        const bh = Math.max(1, Math.round(stage.clientHeight * 0.25));
        if (bCtx && bw > 1 && bh > 1) {
          if (blurCanvas.width !== bw || blurCanvas.height !== bh) {
            blurCanvas.width = bw;
            blurCanvas.height = bh;
          }
          bCtx.drawImage(canvas, 0, 0, bw, bh);
        }
      }

      if (!disposed && visible) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (!rafId && visible && !disposed) {
        prevTime = performance.now();
        introTimerStart = prevTime;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !document.hidden) startLoop();
        else stopLoop();
      },
      { rootMargin: "200px", threshold: 0 }
    );
    io.observe(stage);

    const onVisChange = () => {
      if (document.hidden) stopLoop();
      else if (visible) startLoop();
    };
    document.addEventListener("visibilitychange", onVisChange);

    // Trigger reveal animation shortly after first WebGL setup
    requestAnimationFrame(() => {
      if (!disposed) stage.setAttribute("data-shown", "true");
    });
    startLoop();

    return () => {
      disposed = true;
      stopLoop();
      motionQuery.removeEventListener("change", onMotionChange);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", finishDrag);
      window.removeEventListener("pointercancel", finishDrag);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      destroyFbo(gl, sceneFbo);
      for (const [a, b] of bloomMips) {
        destroyFbo(gl, a);
        destroyFbo(gl, b);
      }
      gl.deleteBuffer(corePosBuf);
      gl.deleteBuffer(coreIdxBuf);
      gl.deleteBuffer(haloPosBuf);
      gl.deleteBuffer(haloNormBuf);
      gl.deleteBuffer(haloIdxBuf);
      gl.deleteBuffer(diskPosBuf);
      gl.deleteBuffer(diskUvBuf);
      gl.deleteBuffer(diskIdxBuf);
      gl.deleteBuffer(starPosBuf);
      gl.deleteBuffer(starColBuf);
      gl.deleteBuffer(starSizeBuf);
      gl.deleteBuffer(quadPosBuf);
      gl.deleteProgram(coreProg);
      gl.deleteProgram(haloProg);
      gl.deleteProgram(diskProg);
      gl.deleteProgram(starProg);
      gl.deleteProgram(extractProg);
      gl.deleteProgram(blurProg);
      gl.deleteProgram(compositeProg);
    };
  }, [reducedMotion]);

  // Comets: simulated under the hole's gravity on a Canvas 2D layer
  useEffect(() => {
    const cometCanvas = cometCanvasRef.current;
    if (!cometCanvas) return;
    if (reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cometCanvas.getContext("2d");
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let rafId = 0;
    let timerId = 0;
    let lastNow = 0;
    let disposed = false;
    let spawnCount = 0;
    const comets: Comet[] = [];
    const glints: Glint[] = [];

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cw = cometCanvas.clientWidth;
      ch = cometCanvas.clientHeight;
      cometCanvas.width = Math.round(cw * dpr);
      cometCanvas.height = Math.round(ch * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cometCanvas);

    // The GL canvas sits 2px inside this one.
    const getHole = () => {
      const h = holeScreenRef.current;
      return h && h.r > 4 ? { x: h.x + 2, y: h.y + 2, r: h.r } : null;
    };
    const baseSpeed = () => Math.min(320, Math.max(130, cw * 0.36));

    const spawn = () => {
      const hole = getHole();
      if (!hole) return;
      // Aim to pass the hole at a chosen distance. The first comet is a
      // near miss that slingshots, the second gets captured; after that it's
      // a mix of both.
      const fromLeft = Math.random() < 0.6;
      const tilt = randRange(-0.5, 0.5);
      const dirX = (fromLeft ? 1 : -1) * Math.cos(tilt);
      const dirY = Math.sin(tilt);
      const missR = spawnCount === 0 ? 1.95 : spawnCount === 1 ? 0.9 : randRange(0.6, 3.8);
      const miss = (Math.random() < 0.5 ? -1 : 1) * missR * hole.r;
      let x = hole.x - dirY * miss;
      let y = hole.y + dirX * miss;
      for (let i = 0; i < 400; i++) {
        if (x < -24 || x > cw + 24 || y < -24 || y > ch + 24) break;
        x -= dirX * 6;
        y -= dirY * 6;
      }
      const speed = baseSpeed() * randRange(0.9, 1.1);
      comets.push({ x, y, vx: dirX * speed, vy: dirY * speed, age: 0, trail: [] });
      spawnCount++;
    };

    const scheduleNext = (delay?: number) => {
      if (disposed) return;
      const ms = delay ?? randRange(3200, 6500);
      timerId = window.setTimeout(() => {
        const r = cometCanvas.getBoundingClientRect();
        const visible = r.bottom > 0 && r.top < window.innerHeight;
        if (!document.hidden && visible && cw > 10 && ch > 10 && comets.length < 3) spawn();
        if (!rafId && comets.length) {
          lastNow = performance.now();
          rafId = requestAnimationFrame(draw);
        }
        scheduleNext();
      }, ms);
    };

    /** Free flight: Newtonian pull towards the hole, until it's captured. */
    const fly = (c: Comet, dt: number, hole: { x: number; y: number; r: number }) => {
      const R = hole.r;
      const v0 = baseSpeed();
      const gm = COMET_GRAVITY * R * v0 * v0;
      const soft2 = 0.0225 * R * R;
      const steps = Math.max(1, Math.ceil(dt * 240));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        const dx = hole.x - c.x;
        const dy = hole.y - c.y;
        const r2 = dx * dx + dy * dy;
        if (r2 < COMET_CAPTURE_ZONE * COMET_CAPTURE_ZONE * R * R) {
          // Closest approach of the current (softening-free) orbit.
          const r0 = Math.sqrt(r2);
          const cross = -dx * c.vy + dy * c.vx;
          const l = Math.abs(cross);
          const energy = 0.5 * (c.vx * c.vx + c.vy * c.vy) - gm / r0;
          const ecc = Math.sqrt(Math.max(0, 1 + (2 * energy * l * l) / (gm * gm)));
          const periapsis = (l * l) / (gm * (1 + ecc));
          const vr = -(dx * c.vx + dy * c.vy) / r0;
          if (periapsis < COMET_CAPTURE_PERIAPSIS * R && vr < 0) {
            const duration = randRange(1.2, 1.7);
            c.fall = {
              r0,
              angle: Math.atan2(-dy, -dx),
              spin: cross >= 0 ? 1 : -1,
              l,
              power: Math.min(6, Math.max(1.2, (-vr * duration) / Math.max(1, r0 - R))),
              t: 0,
              duration,
            };
            return;
          }
        }
        const pull = gm / Math.pow(r2 + soft2, 1.5);
        c.vx += dx * pull * h;
        c.vy += dy * pull * h;
        c.x += c.vx * h;
        c.y += c.vy * h;
      }
    };

    /** Captured: spiral in, faster and tighter, until it crosses the horizon. */
    const fall = (c: Comet, dt: number, hole: { x: number; y: number; r: number }) => {
      const f = c.fall!;
      f.t += dt;
      const u = Math.min(1, f.t / f.duration);
      const r = hole.r + (f.r0 - hole.r) * Math.pow(1 - u, f.power);
      // Conserved angular momentum spins it up as it closes in; the extra
      // term winds it faster near the end.
      const omega = Math.min(14, (f.l / (r * r)) * (1 + 1.5 * u * u) + 0.8 * u);
      f.angle += f.spin * omega * dt;
      c.x = hole.x + Math.cos(f.angle) * r;
      c.y = hole.y + Math.sin(f.angle) * r;
      return u;
    };

    const draw = (now: number) => {
      rafId = 0;
      if (disposed) return;
      const dt = Math.min(1 / 30, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      const hole = getHole();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = comets.length - 1; i >= 0; i--) {
        const c = comets[i];
        c.age += dt;
        let fallen = 0;
        let swallowed = false;
        if (c.fall && hole) {
          fallen = fall(c, dt, hole);
          if (fallen >= 1) {
            swallowed = true;
            glints.push({ x: c.x, y: c.y, age: 0 });
          }
        } else if (hole) {
          fly(c, dt, hole);
        } else {
          c.x += c.vx * dt;
          c.y += c.vy * dt;
        }
        if (!swallowed) c.trail.push({ x: c.x, y: c.y, t: c.age });
        const tail = COMET_TAIL_SECONDS * (1 - 0.35 * fallen);
        while (c.trail.length > 1 && c.age - c.trail[0].t > tail) c.trail.shift();

        const leaving =
          !c.fall &&
          c.age > 0.5 &&
          (c.x < -80 || c.x > cw + 80 || c.y < -80 || c.y > ch + 80) &&
          (!hole || (c.x - hole.x) * c.vx + (c.y - hole.y) * c.vy > 0);
        if (swallowed || leaving || c.age > 12) {
          comets.splice(i, 1);
          continue;
        }

        // Fades in on arrival; reddens, dims and thins as it falls in.
        const alpha = Math.min(1, c.age / 0.35) * (1 - 0.7 * fallen);
        const g = Math.round(250 - 80 * fallen);
        const b = Math.round(244 - 130 * fallen);
        const first = c.trail[0];
        const grad = ctx.createLinearGradient(first.x, first.y, c.x, c.y);
        grad.addColorStop(0, "rgba(214, 228, 255, 0)");
        grad.addColorStop(0.55, `rgba(228, 238, 255, ${0.42 * alpha})`);
        grad.addColorStop(1, `rgba(255, ${g}, ${b}, ${0.95 * alpha})`);
        ctx.beginPath();
        ctx.moveTo(first.x, first.y);
        for (let k = 1; k < c.trail.length; k++) ctx.lineTo(c.trail[k].x, c.trail[k].y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6 * (1 - 0.45 * fallen);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(c.x, c.y, 1.35 * (1 - 0.4 * fallen), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, ${g}, ${b}, ${alpha})`;
        ctx.shadowBlur = 12 * alpha;
        ctx.shadowColor = "#fff5ee";
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // A brief flash where a comet crosses the event horizon.
      for (let i = glints.length - 1; i >= 0; i--) {
        const gl = glints[i];
        gl.age += dt;
        const t = gl.age / 0.55;
        if (t >= 1) {
          glints.splice(i, 1);
          continue;
        }
        const rad = 3 + 12 * t;
        const rg = ctx.createRadialGradient(gl.x, gl.y, 0, gl.x, gl.y, rad);
        rg.addColorStop(0, `rgba(255, 214, 170, ${0.8 * (1 - t)})`);
        rg.addColorStop(1, "rgba(255, 214, 170, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(gl.x, gl.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      if (comets.length || glints.length) rafId = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, cw, ch);
    };

    scheduleNext(2800);
    return () => {
      disposed = true;
      window.clearTimeout(timerId);
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div className="relative w-full">
      <div
        ref={stageRef}
        data-shown="false"
        role="region"
        aria-label="Interactive singularity. Drag to move, click to change color."
        className="relative mx-auto w-full select-none overflow-hidden bg-transparent transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.215,0.61,0.355,1)] motion-reduce:opacity-100 motion-reduce:transition-none motion-reduce:transform-none aspect-[1.85/1] min-h-[11.25rem] max-h-[14rem] md:aspect-auto md:h-[14rem] data-[shown=false]:scale-[1.035] data-[shown=false]:opacity-0 data-[shown=true]:scale-100 data-[shown=true]:opacity-100"
        style={{ touchAction: "pan-y" }}
      >
        {/* Ambient blurred glow layer behind the canvas */}
        <canvas
          ref={blurCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full blur-[28px]"
        />

        {/* Core stage container */}
        <div
          className="absolute inset-[2px] z-[1] overflow-hidden bg-black"
          style={{
            WebkitMaskImage:
              "linear-gradient(#0000,#000 20px calc(100% - 20px),#0000),linear-gradient(90deg,#0000,#000 28px calc(100% - 28px),#0000)",
            WebkitMaskComposite: "source-in",
            maskImage:
              "linear-gradient(#0000,#000 20px calc(100% - 20px),#0000),linear-gradient(90deg,#0000,#000 28px calc(100% - 28px),#0000)",
            maskComposite: "intersect",
          }}
        >
          <div
            ref={fallbackRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden"
            style={{
              background:
                "radial-gradient(22% 36% at 50% 50%, #000 54%, rgba(197,212,232,0.5) 60%, rgba(184,137,92,0.28) 68%, transparent 78%), radial-gradient(46% 30% at 50% 50%, rgba(111,152,192,0.3), rgba(0,0,0,0) 70%), radial-gradient(30% 22% at 50% 52%, rgba(184,137,92,0.22), rgba(0,0,0,0) 64%), #000",
            }}
          />
          <canvas
            ref={glCanvasRef}
            aria-hidden="true"
            className="block h-full w-full object-cover"
          />
        </div>

        {/* Interactive grab zone */}
        <div
          ref={grabRef}
          aria-hidden="true"
          className="pointer-events-auto absolute z-[4] rounded-full cursor-grab touch-none"
        />

        {/* Comets pulled in by the hole's gravity */}
        <canvas
          ref={cometCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] h-full w-full mix-blend-screen"
        />

        {/* Organic noisy feathered edge mask adapting seamlessly to light/dark page background */}
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute inset-0 z-[6] h-full w-full overflow-visible"
          style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
        >
          <defs>
            <filter
              id={filterId}
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur
                ref={featherBlurRef}
                in="SourceGraphic"
                stdDeviation="14"
                result="soft"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.011"
                numOctaves={2}
                seed={7}
                result="wobble"
              />
              <feDisplacementMap
                ref={featherWobbleRef}
                in="soft"
                in2="wobble"
                scale="14"
                xChannelSelector="R"
                yChannelSelector="G"
                result="wavy"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves={2}
                seed={3}
                result="grain"
              />
              <feDisplacementMap
                ref={featherGrainRef}
                in="wavy"
                in2="grain"
                scale="18"
                xChannelSelector="R"
                yChannelSelector="B"
              />
            </filter>
            <path id={shapeId} ref={featherPathRef} />
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="#fff" />
              <use href={`#${shapeId}`} fill="#000" filter={`url(#${filterId})`} />
            </mask>
          </defs>
          <rect
            width="100%"
            height="100%"
            mask={`url(#${maskId})`}
            style={{ fill: "var(--background)" }}
          />
        </svg>
      </div>
    </div>
  );
}
