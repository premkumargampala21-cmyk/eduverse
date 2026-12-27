import * as THREE from 'three';
import { getDefaultDimensions } from '../data/mathMeasurements';
import type { ShapeDimensions } from '../data/types';

export interface MathModelOptions {
  dimensions?: ShapeDimensions;
  unit?: string;
  highlightParts?: string[];
}

export interface BuiltModel {
  group: THREE.Group;
  guideGroup: THREE.Group;
  labelGroup?: THREE.Group;
  defaultCameraPos: THREE.Vector3;
  target: THREE.Vector3;
  animate?: (elapsed: number, delta: number) => void;
}

const fmtVal = (n: number): string =>
  Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, '');

function makeMat(
  color: number,
  options: Partial<THREE.MeshPhysicalMaterialParameters> = {}
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.32,
    metalness: 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.25,
    transparent: false,
    ...options,
  });
}

function makeGuideRod(
  a: THREE.Vector3,
  b: THREE.Vector3,
  color: number,
  radius = 0.025,
  highlighted = false
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = Math.max(dir.length(), 0.01);
  const geo = new THREE.CylinderGeometry(
    highlighted ? radius * 1.45 : radius,
    highlighted ? radius * 1.45 : radius,
    len,
    12
  );
  const mat = new THREE.MeshStandardMaterial({
    color: highlighted ? 0xf59e0b : color,
    roughness: 0.32,
    metalness: 0.25,
    emissive: highlighted ? 0xf59e0b : color,
    emissiveIntensity: highlighted ? 0.55 : 0.16,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

function makeDot(pos: THREE.Vector3, color: number, radius = 0.075): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 18, 18),
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.25,
      metalness: 0.3,
      emissive: color,
      emissiveIntensity: 0.22,
    })
  );
  mesh.position.copy(pos);
  return mesh;
}

function makeLabelSprite(
  text: string,
  pos: THREE.Vector3,
  accentHex = '#3730a3',
  highlighted = false
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const fontSize = 36;
  const padX = 22;
  const padY = 14;
  if (ctx) {
    ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
    const metrics = ctx.measureText(text);
    const w = Math.max(120, Math.ceil(metrics.width + padX * 2));
    const h = fontSize + padY * 2;
    canvas.width = w;
    canvas.height = h;

    ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';

    // Rounded pill background
    const r = 18;
    ctx.beginPath();
    ctx.moveTo(r, 4);
    ctx.lineTo(w - r, 4);
    ctx.quadraticCurveTo(w - 4, 4, w - 4, r);
    ctx.lineTo(w - 4, h - r);
    ctx.quadraticCurveTo(w - 4, h - 4, w - r, h - 4);
    ctx.lineTo(r, h - 4);
    ctx.quadraticCurveTo(4, h - 4, 4, h - r);
    ctx.lineTo(4, r);
    ctx.quadraticCurveTo(4, 4, r, 4);
    ctx.closePath();

    ctx.fillStyle = highlighted ? '#fef3c7' : 'rgba(255, 255, 255, 0.96)';
    ctx.fill();
    ctx.lineWidth = highlighted ? 5 : 3.5;
    ctx.strokeStyle = highlighted ? '#d97706' : accentHex;
    ctx.stroke();

    ctx.fillStyle = highlighted ? '#92400e' : '#1e1b4b';
    ctx.fillText(text, w / 2, h / 2 + 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.position.copy(pos);
  const aspect = canvas.width / Math.max(canvas.height, 1);
  const scaleH = highlighted ? 0.36 : 0.31;
  sprite.scale.set(scaleH * aspect, scaleH, 1);
  sprite.renderOrder = 999;
  return sprite;
}

function addEdges(mesh: THREE.Mesh, color = 0x1e2a66, threshold = 18): THREE.LineSegments {
  const edges = new THREE.EdgesGeometry(mesh.geometry, threshold);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.65 })
  );
  line.position.copy(mesh.position);
  line.rotation.copy(mesh.rotation);
  return line;
}

function addPedestal(group: THREE.Group, y = -1.25, radius = 1.95): void {
  const baseGeo = new THREE.CylinderGeometry(radius, radius * 1.06, 0.14, 48);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0xe6ecff,
    roughness: 0.72,
    metalness: 0.06,
  });
  const base = new THREE.Mesh(baseGeo, baseMat);
  base.position.y = y - 0.07;
  base.receiveShadow = true;
  group.add(base);

  const ringGeo = new THREE.TorusGeometry(radius * 0.94, 0.025, 12, 64);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x9cb1ff,
    roughness: 0.35,
    metalness: 0.4,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = y + 0.005;
  group.add(ring);
}

function shouldHighlight(highlights: string[], ...terms: string[]): boolean {
  if (!highlights.length) return false;
  return highlights.some((h) => {
    const low = h.toLowerCase();
    return terms.some((t) => low.includes(t));
  });
}

export function buildMathModel(
  modelType: string,
  options?: MathModelOptions
): BuiltModel {
  const group = new THREE.Group();
  const guideGroup = new THREE.Group();
  const labelGroup = new THREE.Group();
  group.add(guideGroup);
  group.add(labelGroup);

  const defaults = getDefaultDimensions(modelType);
  const dims: ShapeDimensions = { ...defaults.dimensions, ...(options?.dimensions || {}) };
  const unit = options?.unit || defaults.unit || 'cm';
  const highlights = options?.highlightParts || [];

  const rVal = dims.radius ?? (dims.diameter ? dims.diameter / 2 : 7);
  const dVal = dims.diameter ?? rVal * 2;
  const hVal = dims.height ?? 10;
  const lVal = dims.length ?? 10;
  const bVal = dims.breadth ?? 6;
  const sVal = dims.side ?? 6;
  const baseVal = dims.base ?? sVal;

  const defaultCameraPos = new THREE.Vector3(4.0, 2.7, 4.7);
  const target = new THREE.Vector3(0, 0, 0);

  switch (modelType) {
    case 'cone': {
      const slVal = dims.slantHeight ?? Math.hypot(rVal, hVal);
      // Proportional visual scaling clamped to fit viewer nicely
      const ratio = Math.min(Math.max(hVal / Math.max(rVal * 2, 0.5), 0.7), 1.65);
      const radius = 1.15;
      const height = Math.min(2.65, Math.max(1.75, radius * 1.35 * ratio));
      const pedY = -height / 2;
      addPedestal(group, pedY, 1.95);

      const coneGeo = new THREE.ConeGeometry(radius, height, 48, 1, false);
      const body = new THREE.Mesh(
        coneGeo,
        makeMat(0x7c5cff, { transparent: true, opacity: 0.78, roughness: 0.28 })
      );
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      const baseDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.005, radius * 1.005, 0.06, 48),
        makeMat(0x2f7df6, { roughness: 0.42, metalness: 0.15 })
      );
      baseDisc.position.y = pedY + 0.03;
      group.add(baseDisc);

      const curvedEdge = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.035, 16, 64),
        makeMat(0x1b3ea8, { roughness: 0.25, metalness: 0.45 })
      );
      curvedEdge.rotation.x = Math.PI / 2;
      curvedEdge.position.y = pedY + 0.04;
      group.add(curvedEdge);

      const apex = makeDot(new THREE.Vector3(0, height / 2, 0), 0xf2a93b, 0.11);
      group.add(apex);

      const center = new THREE.Vector3(0, pedY + 0.04, 0);
      const top = new THREE.Vector3(0, height / 2, 0);
      const edgePt = new THREE.Vector3(radius, pedY + 0.04, 0);

      const hlH = shouldHighlight(highlights, 'height', 'volume');
      const hlR = shouldHighlight(highlights, 'radius', 'diameter', 'base');
      const hlL = shouldHighlight(highlights, 'slant', 'csa', 'curved');

      guideGroup.add(makeGuideRod(center, top, 0xee6f57, 0.034, hlH));
      guideGroup.add(makeGuideRod(center, edgePt, 0x0fa3a3, 0.034, hlR));
      guideGroup.add(makeGuideRod(top, edgePt, 0xf2a93b, 0.03, hlL));
      guideGroup.add(makeDot(center, 0x0fa3a3, 0.075));
      guideGroup.add(makeDot(edgePt, 0x0fa3a3, 0.065));

      const ra = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.18, 0.02),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })
      );
      ra.position.set(0.1, pedY + 0.13, 0);
      guideGroup.add(ra);

      labelGroup.add(makeLabelSprite(`Height (h) = ${fmtVal(hVal)} ${unit}`, new THREE.Vector3(-0.62, 0.14, 0.25), '#b91c1c', hlH));
      labelGroup.add(makeLabelSprite(`Radius (r) = ${fmtVal(rVal)} ${unit}`, new THREE.Vector3(radius * 0.56, pedY - 0.16, 0.38), '#0f766e', hlR));
      labelGroup.add(makeLabelSprite(`Slant height (l) = ${fmtVal(slVal)} ${unit}`, new THREE.Vector3(radius * 0.78 + 0.55, 0.22, 0.18), '#b45309', hlL));
      break;
    }

    case 'cylinder': {
      const ratio = Math.min(Math.max(hVal / Math.max(rVal * 2, 0.5), 0.65), 1.6);
      const r = 1.02;
      const h = Math.min(2.55, Math.max(1.65, r * 1.6 * ratio));
      addPedestal(group, -h / 2 - 0.04, 1.9);

      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r, h, 48),
        makeMat(0x2f7df6, { transparent: true, opacity: 0.78 })
      );
      body.castShadow = true;
      group.add(body);

      const topCap = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.01, r * 1.01, 0.07, 48),
        makeMat(0x0fa3a3, { roughness: 0.35 })
      );
      topCap.position.y = h / 2 - 0.02;
      group.add(topCap);

      const botCap = topCap.clone();
      botCap.position.y = -h / 2 + 0.02;
      group.add(botCap);

      const rimTop = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.035, 14, 64),
        makeMat(0x163b8a, { metalness: 0.4, roughness: 0.25 })
      );
      rimTop.rotation.x = Math.PI / 2;
      rimTop.position.y = h / 2;
      group.add(rimTop);

      const rimBot = rimTop.clone();
      rimBot.position.y = -h / 2;
      group.add(rimBot);

      const hlH = shouldHighlight(highlights, 'height', 'volume', 'csa');
      const hlR = shouldHighlight(highlights, 'radius', 'diameter', 'base');

      guideGroup.add(makeGuideRod(new THREE.Vector3(r + 0.24, -h / 2, 0), new THREE.Vector3(r + 0.24, h / 2, 0), 0xee6f57, 0.032, hlH));
      guideGroup.add(makeGuideRod(new THREE.Vector3(0, h / 2 + 0.05, 0), new THREE.Vector3(r, h / 2 + 0.05, 0), 0xf2a93b, 0.034, hlR));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-r, -h / 2 + 0.06, 0), new THREE.Vector3(r, -h / 2 + 0.06, 0), 0x0fa3a3, 0.026, hlR));
      guideGroup.add(makeDot(new THREE.Vector3(0, h / 2 + 0.05, 0), 0xf2a93b, 0.07));
      guideGroup.add(makeDot(new THREE.Vector3(r, h / 2 + 0.05, 0), 0xf2a93b, 0.06));

      labelGroup.add(makeLabelSprite(`h = ${fmtVal(hVal)} ${unit}`, new THREE.Vector3(r + 0.68, 0, 0), '#dc2626', hlH));
      labelGroup.add(makeLabelSprite(`r = ${fmtVal(rVal)} ${unit}`, new THREE.Vector3(r * 0.45, h / 2 + 0.34, 0.1), '#d97706', hlR));
      labelGroup.add(makeLabelSprite(`d = ${fmtVal(dVal)} ${unit}`, new THREE.Vector3(0, -h / 2 + 0.12, r + 0.36), '#0d9488', hlR));
      break;
    }

    case 'sphere': {
      addPedestal(group, -1.35, 1.85);
      const r = 1.2;
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(r, 48, 36),
        makeMat(0x5b6ef5, { transparent: true, opacity: 0.78, roughness: 0.2 })
      );
      body.castShadow = true;
      group.add(body);

      const equator = new THREE.Mesh(
        new THREE.TorusGeometry(r + 0.012, 0.028, 16, 64),
        makeMat(0xf2a93b, { metalness: 0.35, roughness: 0.25 })
      );
      equator.rotation.x = Math.PI / 2;
      group.add(equator);

      const hlR = shouldHighlight(highlights, 'radius', 'diameter', 'surface', 'volume');
      const meridian = new THREE.Mesh(
        new THREE.TorusGeometry(r + 0.012, 0.022, 14, 64),
        makeMat(0x0fa3a3, { metalness: 0.35, roughness: 0.25 })
      );
      guideGroup.add(meridian);
      guideGroup.add(makeDot(new THREE.Vector3(0, 0, 0), 0xee6f57, 0.09));
      guideGroup.add(makeGuideRod(new THREE.Vector3(0, 0, 0), new THREE.Vector3(r, 0, 0), 0xee6f57, 0.036, hlR));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-r, -0.05, 0), new THREE.Vector3(r, -0.05, 0), 0x0fa3a3, 0.022, hlR));
      guideGroup.add(makeDot(new THREE.Vector3(r, 0, 0), 0xf2a93b, 0.08));

      labelGroup.add(makeLabelSprite(`r = ${fmtVal(rVal)} ${unit}`, new THREE.Vector3(r * 0.52, 0.34, 0.35), '#dc2626', hlR));
      labelGroup.add(makeLabelSprite(`d = ${fmtVal(dVal)} ${unit}`, new THREE.Vector3(0, -r - 0.14, 0.45), '#0d9488', hlR));
      break;
    }

    case 'hemisphere': {
      addPedestal(group, -0.65, 2.0);
      const r = 1.32;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(r, 48, 28, 0, Math.PI * 2, 0, Math.PI / 2),
        makeMat(0x7c5cff, { transparent: true, opacity: 0.82, side: THREE.DoubleSide })
      );
      dome.position.y = -0.58;
      dome.castShadow = true;
      group.add(dome);

      const baseCap = new THREE.Mesh(
        new THREE.CircleGeometry(r, 48),
        makeMat(0x2f7df6, { roughness: 0.35, side: THREE.DoubleSide })
      );
      baseCap.rotation.x = Math.PI / 2;
      baseCap.position.y = -0.58;
      group.add(baseCap);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.035, 14, 64),
        makeMat(0xf2a93b, { metalness: 0.4, roughness: 0.2 })
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = -0.58;
      group.add(rim);

      const hlR = shouldHighlight(highlights, 'radius', 'diameter', 'surface', 'volume');
      guideGroup.add(makeDot(new THREE.Vector3(0, -0.56, 0), 0xee6f57, 0.08));
      guideGroup.add(makeGuideRod(new THREE.Vector3(0, -0.56, 0), new THREE.Vector3(r, -0.56, 0), 0x0fa3a3, 0.034, hlR));
      guideGroup.add(makeGuideRod(new THREE.Vector3(0, -0.56, 0), new THREE.Vector3(0, r - 0.58, 0), 0xee6f57, 0.03, hlR));

      labelGroup.add(makeLabelSprite(`r = ${fmtVal(rVal)} ${unit}`, new THREE.Vector3(r * 0.58, -0.68, 0.45), '#0d9488', hlR));
      labelGroup.add(makeLabelSprite(`d = ${fmtVal(dVal)} ${unit}`, new THREE.Vector3(-0.35, -0.7, r + 0.28), '#2563eb', hlR));
      labelGroup.add(makeLabelSprite(`h = r = ${fmtVal(rVal)} ${unit}`, new THREE.Vector3(-0.55, 0.22, 0.35), '#dc2626', hlR));
      break;
    }

    case 'cube': {
      addPedestal(group, -1.2, 1.95);
      const s = 1.85;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(s, s, s),
        makeMat(0x7357f6, { transparent: true, opacity: 0.76, roughness: 0.28 })
      );
      body.castShadow = true;
      group.add(body);
      group.add(addEdges(body, 0x1e2458, 12));

      const half = s / 2;
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          for (const sz of [-1, 1]) {
            group.add(makeDot(new THREE.Vector3(sx * half, sy * half, sz * half), 0xf2a93b, 0.08));
          }
        }
      }

      const hl = shouldHighlight(highlights, 'side', 'edge', 'length', 'surface', 'volume');
      guideGroup.add(makeGuideRod(new THREE.Vector3(-half, -half, -half), new THREE.Vector3(half, half, half), 0xee6f57, 0.03, shouldHighlight(highlights, 'diagonal')));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-half, -half, half + 0.08), new THREE.Vector3(half, -half, half + 0.08), 0x0fa3a3, 0.04, hl));
      guideGroup.add(makeGuideRod(new THREE.Vector3(half + 0.08, -half, half + 0.08), new THREE.Vector3(half + 0.08, half, half + 0.08), 0x2f7df6, 0.036, hl));

      labelGroup.add(makeLabelSprite(`a = ${fmtVal(sVal)} ${unit}`, new THREE.Vector3(0, -half - 0.14, half + 0.34), '#0d9488', hl));
      labelGroup.add(makeLabelSprite(`h = ${fmtVal(sVal)} ${unit}`, new THREE.Vector3(half + 0.52, 0, half + 0.1), '#2563eb', hl));
      labelGroup.add(makeLabelSprite(`b = ${fmtVal(sVal)} ${unit}`, new THREE.Vector3(half + 0.42, -half - 0.1, 0), '#7c3aed', hl));
      break;
    }

    case 'cuboid': {
      const maxDim = Math.max(lVal, bVal, hVal, 1);
      const scale = 2.6 / maxDim;
      const l = Math.max(1.25, Math.min(2.8, lVal * scale));
      const b = Math.max(0.95, Math.min(2.0, bVal * scale));
      const h = Math.max(0.95, Math.min(2.1, hVal * scale));
      addPedestal(group, -h / 2 - 0.04, 2.25);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(l, h, b),
        makeMat(0x0fa3a3, { transparent: true, opacity: 0.78, roughness: 0.28 })
      );
      body.castShadow = true;
      group.add(body);
      group.add(addEdges(body, 0x124e58, 12));

      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          for (const sz of [-1, 1]) {
            group.add(makeDot(new THREE.Vector3(sx * (l / 2), sy * (h / 2), sz * (b / 2)), 0xf2a93b, 0.075));
          }
        }
      }

      const hlL = shouldHighlight(highlights, 'length', 'volume', 'surface');
      const hlB = shouldHighlight(highlights, 'breadth', 'width', 'volume');
      const hlH = shouldHighlight(highlights, 'height', 'volume');

      guideGroup.add(makeGuideRod(new THREE.Vector3(-l / 2, -h / 2, b / 2 + 0.1), new THREE.Vector3(l / 2, -h / 2, b / 2 + 0.1), 0xee6f57, 0.036, hlL));
      guideGroup.add(makeGuideRod(new THREE.Vector3(l / 2 + 0.1, -h / 2, -b / 2), new THREE.Vector3(l / 2 + 0.1, -h / 2, b / 2), 0x7357f6, 0.036, hlB));
      guideGroup.add(makeGuideRod(new THREE.Vector3(l / 2 + 0.1, -h / 2, b / 2 + 0.1), new THREE.Vector3(l / 2 + 0.1, h / 2, b / 2 + 0.1), 0x2f7df6, 0.036, hlH));

      labelGroup.add(makeLabelSprite(`l = ${fmtVal(lVal)} ${unit}`, new THREE.Vector3(0, -h / 2 - 0.12, b / 2 + 0.42), '#dc2626', hlL));
      labelGroup.add(makeLabelSprite(`b = ${fmtVal(bVal)} ${unit}`, new THREE.Vector3(l / 2 + 0.56, -h / 2 - 0.08, 0), '#7c3aed', hlB));
      labelGroup.add(makeLabelSprite(`h = ${fmtVal(hVal)} ${unit}`, new THREE.Vector3(l / 2 + 0.56, 0.12, b / 2 + 0.15), '#2563eb', hlH));
      break;
    }

    case 'triangle': {
      addPedestal(group, -1.2, 2.0);
      const shape = new THREE.Shape();
      shape.moveTo(-1.35, -0.95);
      shape.lineTo(1.35, -0.95);
      shape.lineTo(0, 1.3);
      shape.closePath();

      const extrude = new THREE.ExtrudeGeometry(shape, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 3,
      });
      extrude.center();
      const body = new THREE.Mesh(extrude, makeMat(0xee6f57, { roughness: 0.3 }));
      body.castShadow = true;
      group.add(body);
      group.add(addEdges(body, 0x7a2b1c, 22));

      const vA = new THREE.Vector3(-1.35, -1.12, 0.22);
      const vB = new THREE.Vector3(1.35, -1.12, 0.22);
      const vC = new THREE.Vector3(0, 1.13, 0.22);
      group.add(makeDot(vA, 0x2f7df6, 0.095));
      group.add(makeDot(vB, 0x2f7df6, 0.095));
      group.add(makeDot(vC, 0xf2a93b, 0.095));

      const hlB = shouldHighlight(highlights, 'base', 'area', 'perimeter');
      const hlH = shouldHighlight(highlights, 'height', 'altitude', 'area');
      guideGroup.add(makeGuideRod(new THREE.Vector3(0, -1.12, 0.24), vC, 0x0fa3a3, 0.034, hlH));
      guideGroup.add(makeGuideRod(vA, vB, 0x7357f6, 0.034, hlB));

      const ra = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.18, 0.04),
        new THREE.MeshStandardMaterial({ color: 0xffffff })
      );
      ra.position.set(0.1, -1.03, 0.24);
      guideGroup.add(ra);

      labelGroup.add(makeLabelSprite(`b = ${fmtVal(baseVal)} ${unit}`, new THREE.Vector3(0, -1.42, 0.32), '#7c3aed', hlB));
      labelGroup.add(makeLabelSprite(`h = ${fmtVal(hVal)} ${unit}`, new THREE.Vector3(0.54, 0.05, 0.35), '#0d9488', hlH));
      defaultCameraPos.set(0.7, 1.2, 4.9);
      break;
    }

    case 'rectangle': {
      addPedestal(group, -1.15, 2.2);
      const maxDim = Math.max(lVal, bVal, 1);
      const rw = Math.max(1.15, Math.min(1.75, (lVal / maxDim) * 1.65));
      const rh = Math.max(0.72, Math.min(1.15, (bVal / maxDim) * 1.65));
      const shape = new THREE.Shape();
      shape.moveTo(-rw, -rh);
      shape.lineTo(rw, -rh);
      shape.lineTo(rw, rh);
      shape.lineTo(-rw, rh);
      shape.closePath();

      const extrude = new THREE.ExtrudeGeometry(shape, {
        depth: 0.3,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 3,
      });
      extrude.center();
      const body = new THREE.Mesh(extrude, makeMat(0x2f7df6, { roughness: 0.3 }));
      body.castShadow = true;
      group.add(body);
      group.add(addEdges(body, 0x16397d, 20));

      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          group.add(makeDot(new THREE.Vector3(sx * rw, sy * rh, 0.2), 0xf2a93b, 0.085));
        }
      }

      const hlL = shouldHighlight(highlights, 'length', 'area', 'perimeter');
      const hlB = shouldHighlight(highlights, 'breadth', 'width', 'area', 'perimeter');
      guideGroup.add(makeGuideRod(new THREE.Vector3(-rw, -rh, 0.22), new THREE.Vector3(rw, rh, 0.22), 0xee6f57, 0.028, shouldHighlight(highlights, 'diagonal')));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-rw, -rh, 0.23), new THREE.Vector3(rw, -rh, 0.23), 0x0fa3a3, 0.036, hlL));
      guideGroup.add(makeGuideRod(new THREE.Vector3(rw, -rh, 0.23), new THREE.Vector3(rw, rh, 0.23), 0x7357f6, 0.036, hlB));

      labelGroup.add(makeLabelSprite(`l = ${fmtVal(lVal)} ${unit}`, new THREE.Vector3(0, -rh - 0.28, 0.3), '#0d9488', hlL));
      labelGroup.add(makeLabelSprite(`b = ${fmtVal(bVal)} ${unit}`, new THREE.Vector3(rw + 0.56, 0, 0.3), '#7c3aed', hlB));
      defaultCameraPos.set(0.6, 1.2, 4.9);
      break;
    }

    case 'square': {
      addPedestal(group, -1.2, 2.0);
      const half = 1.05;
      const shape = new THREE.Shape();
      shape.moveTo(-half, -half);
      shape.lineTo(half, -half);
      shape.lineTo(half, half);
      shape.lineTo(-half, half);
      shape.closePath();

      const extrude = new THREE.ExtrudeGeometry(shape, {
        depth: 0.32,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 3,
      });
      extrude.center();
      const body = new THREE.Mesh(extrude, makeMat(0x7c5cff, { roughness: 0.3 }));
      body.castShadow = true;
      group.add(body);
      group.add(addEdges(body, 0x2c1b75, 20));

      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          group.add(makeDot(new THREE.Vector3(sx * half, sy * half, 0.21), 0x0fa3a3, 0.09));
        }
      }

      const hl = shouldHighlight(highlights, 'side', 'length', 'area', 'perimeter');
      guideGroup.add(makeGuideRod(new THREE.Vector3(-half, -half, 0.23), new THREE.Vector3(half, half, 0.23), 0xf2a93b, 0.028, shouldHighlight(highlights, 'diagonal')));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-half, half, 0.23), new THREE.Vector3(half, -half, 0.23), 0xee6f57, 0.028));
      guideGroup.add(makeDot(new THREE.Vector3(0, 0, 0.24), 0xffffff, 0.07));

      labelGroup.add(makeLabelSprite(`a = ${fmtVal(sVal)} ${unit}`, new THREE.Vector3(0, -half - 0.3, 0.32), '#0d9488', hl));
      labelGroup.add(makeLabelSprite(`a = ${fmtVal(sVal)} ${unit}`, new THREE.Vector3(half + 0.56, 0, 0.32), '#7c3aed', hl));
      defaultCameraPos.set(0.7, 1.1, 4.7);
      break;
    }

    case 'circle': {
      addPedestal(group, -1.25, 1.9);
      const r = 1.25;
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r, 0.24, 64),
        makeMat(0x0fa3a3, { roughness: 0.28, transparent: true, opacity: 0.9 })
      );
      disc.rotation.x = Math.PI / 2;
      disc.castShadow = true;
      group.add(disc);

      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.045, 16, 72),
        makeMat(0x2f7df6, { metalness: 0.35, roughness: 0.2 })
      );
      group.add(rim);

      const hlR = shouldHighlight(highlights, 'radius', 'diameter', 'area', 'circumference');
      guideGroup.add(makeDot(new THREE.Vector3(0, 0, 0.14), 0xee6f57, 0.09));
      guideGroup.add(makeGuideRod(new THREE.Vector3(0, 0, 0.15), new THREE.Vector3(r, 0, 0.15), 0xf2a93b, 0.036, hlR));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-r, -0.02, 0.14), new THREE.Vector3(0, -0.02, 0.14), 0x7357f6, 0.028, hlR));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-0.9, 0.82, 0.15), new THREE.Vector3(0.9, 0.82, 0.15), 0xffffff, 0.026));

      labelGroup.add(makeLabelSprite(`r = ${fmtVal(rVal)} ${unit}`, new THREE.Vector3(r * 0.55, 0.28, 0.3), '#d97706', hlR));
      labelGroup.add(makeLabelSprite(`d = ${fmtVal(dVal)} ${unit}`, new THREE.Vector3(0, -0.35, 0.3), '#7c3aed', hlR));
      defaultCameraPos.set(0.6, 0.9, 4.7);
      break;
    }

    case 'pyramid': {
      const slVal = dims.slantHeight ?? Math.hypot(baseVal / 2, hVal);
      const r = 1.38;
      const h = 2.25;
      addPedestal(group, -h / 2 - 0.02, 2.0);
      const pyrGeo = new THREE.ConeGeometry(r, h, 4, 1);
      pyrGeo.rotateY(Math.PI / 4);
      const body = new THREE.Mesh(
        pyrGeo,
        makeMat(0xf2a93b, { transparent: true, opacity: 0.8, roughness: 0.3 })
      );
      body.castShadow = true;
      group.add(body);
      group.add(addEdges(body, 0x804c00, 15));

      const s = r * Math.SQRT2 * 0.5;
      const basePlate = new THREE.Mesh(
        new THREE.BoxGeometry(s * 2, 0.06, s * 2),
        makeMat(0xee6f57, { roughness: 0.45 })
      );
      basePlate.position.y = -h / 2 + 0.03;
      group.add(basePlate);

      const apex = new THREE.Vector3(0, h / 2, 0);
      group.add(makeDot(apex, 0x7357f6, 0.1));
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          group.add(makeDot(new THREE.Vector3(sx * s, -h / 2 + 0.03, sz * s), 0x2f7df6, 0.08));
        }
      }

      const hlH = shouldHighlight(highlights, 'height', 'volume');
      const hlL = shouldHighlight(highlights, 'slant', 'surface');
      const hlB = shouldHighlight(highlights, 'base', 'side', 'length');

      guideGroup.add(makeGuideRod(new THREE.Vector3(0, -h / 2 + 0.04, 0), apex, 0xee6f57, 0.032, hlH));
      guideGroup.add(makeGuideRod(apex, new THREE.Vector3(0, -h / 2 + 0.04, s), 0x0fa3a3, 0.03, hlL));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-s, -h / 2 + 0.04, s + 0.06), new THREE.Vector3(s, -h / 2 + 0.04, s + 0.06), 0x2f7df6, 0.03, hlB));

      labelGroup.add(makeLabelSprite(`h = ${fmtVal(hVal)} ${unit}`, new THREE.Vector3(-0.56, 0.1, 0.25), '#dc2626', hlH));
      labelGroup.add(makeLabelSprite(`l = ${fmtVal(slVal)} ${unit}`, new THREE.Vector3(0.62, 0.16, s * 0.55 + 0.2), '#0d9488', hlL));
      labelGroup.add(makeLabelSprite(`a = ${fmtVal(baseVal)} ${unit}`, new THREE.Vector3(0, -h / 2 - 0.12, s + 0.36), '#2563eb', hlB));
      break;
    }

    case 'prism':
    default: {
      addPedestal(group, -1.2, 2.2);
      const triShape = new THREE.Shape();
      triShape.moveTo(-1.05, -0.82);
      triShape.lineTo(1.05, -0.82);
      triShape.lineTo(0, 0.96);
      triShape.closePath();

      const depth = 2.4;
      const geo = new THREE.ExtrudeGeometry(triShape, { depth, bevelEnabled: false });
      geo.center();
      const body = new THREE.Mesh(
        geo,
        makeMat(0x52c4e8, { transparent: true, opacity: 0.68, roughness: 0.15, clearcoat: 0.9 })
      );
      body.castShadow = true;
      group.add(body);
      group.add(addEdges(body, 0x1e3c78, 12));

      const capGeo = new THREE.ExtrudeGeometry(triShape, { depth: 0.05, bevelEnabled: false });
      capGeo.center();
      const capFront = new THREE.Mesh(capGeo, makeMat(0x7357f6, { transparent: true, opacity: 0.85 }));
      capFront.position.z = depth / 2 + 0.01;
      group.add(capFront);
      const capBack = capFront.clone();
      capBack.position.z = -depth / 2 - 0.01;
      group.add(capBack);

      for (const sz of [-1, 1]) {
        const z = sz * (depth / 2);
        group.add(makeDot(new THREE.Vector3(-1.05, -0.89, z), 0xf2a93b, 0.08));
        group.add(makeDot(new THREE.Vector3(1.05, -0.89, z), 0xf2a93b, 0.08));
        group.add(makeDot(new THREE.Vector3(0, 0.89, z), 0xee6f57, 0.085));
      }

      const hlL = shouldHighlight(highlights, 'length', 'volume');
      const hlH = shouldHighlight(highlights, 'height', 'area');
      const hlB = shouldHighlight(highlights, 'base', 'breadth');

      guideGroup.add(makeGuideRod(new THREE.Vector3(0, 0.89, -depth / 2), new THREE.Vector3(0, 0.89, depth / 2), 0xee6f57, 0.032, hlL));
      guideGroup.add(makeGuideRod(new THREE.Vector3(0, -0.89, depth / 2 + 0.08), new THREE.Vector3(0, 0.89, depth / 2 + 0.08), 0x0fa3a3, 0.032, hlH));
      guideGroup.add(makeGuideRod(new THREE.Vector3(-1.05, -0.89, depth / 2 + 0.08), new THREE.Vector3(1.05, -0.89, depth / 2 + 0.08), 0x2f7df6, 0.032, hlB));

      labelGroup.add(makeLabelSprite(`L = ${fmtVal(lVal)} ${unit}`, new THREE.Vector3(0.42, 1.18, 0), '#dc2626', hlL));
      labelGroup.add(makeLabelSprite(`h = ${fmtVal(hVal)} ${unit}`, new THREE.Vector3(0.42, 0.02, depth / 2 + 0.25), '#0d9488', hlH));
      labelGroup.add(makeLabelSprite(`b = ${fmtVal(baseVal)} ${unit}`, new THREE.Vector3(0, -1.16, depth / 2 + 0.3), '#2563eb', hlB));
      defaultCameraPos.set(3.8, 2.5, 4.9);
      break;
    }
  }

  return { group, guideGroup, labelGroup, defaultCameraPos, target };
}
