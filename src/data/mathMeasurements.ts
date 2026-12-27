import type { ShapeDimensions } from './types';

export interface MeasurementEntry {
  key: string;
  label: string;
  value: string;
}

const fmt = (n: number): string =>
  Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, '');

export function getDefaultDimensions(shapeType: string): {
  dimensions: ShapeDimensions;
  unit: string;
} {
  switch (shapeType) {
    case 'cone':
      return { dimensions: { radius: 7, height: 24, slantHeight: 25, diameter: 14 }, unit: 'cm' };
    case 'cylinder':
      return { dimensions: { radius: 7, diameter: 14, height: 10 }, unit: 'cm' };
    case 'sphere':
    case 'hemisphere':
      return { dimensions: { radius: 7, diameter: 14 }, unit: 'cm' };
    case 'cube':
      return { dimensions: { side: 6, length: 6, breadth: 6, height: 6 }, unit: 'cm' };
    case 'cuboid':
      return { dimensions: { length: 10, breadth: 6, height: 4 }, unit: 'cm' };
    case 'pyramid':
      return { dimensions: { side: 6, base: 6, height: 4, slantHeight: 5 }, unit: 'cm' };
    case 'prism':
      return { dimensions: { base: 6, height: 4, length: 10 }, unit: 'cm' };
    case 'triangle':
      return { dimensions: { base: 8, height: 6 }, unit: 'cm' };
    case 'rectangle':
      return { dimensions: { length: 12, breadth: 7 }, unit: 'cm' };
    case 'square':
      return { dimensions: { side: 8, length: 8, breadth: 8 }, unit: 'cm' };
    case 'circle':
      return { dimensions: { radius: 7, diameter: 14 }, unit: 'cm' };
    default:
      return { dimensions: { side: 6 }, unit: 'cm' };
  }
}

export function computeShapeMeasurements(
  shapeType: string,
  rawDims?: ShapeDimensions,
  unit = 'cm'
): MeasurementEntry[] {
  const defaults = getDefaultDimensions(shapeType).dimensions;
  const d: ShapeDimensions = { ...defaults, ...rawDims };
  const r = d.radius ?? (d.diameter ? d.diameter / 2 : 7);
  const diam = d.diameter ?? r * 2;
  const h = d.height ?? 10;
  const l = d.length ?? 10;
  const b = d.breadth ?? 6;
  const s = d.side ?? 6;
  const base = d.base ?? s;

  switch (shapeType) {
    case 'cone': {
      const sl = d.slantHeight ?? Math.hypot(r, h);
      const csa = Math.PI * r * sl;
      const tsa = Math.PI * r * (r + sl);
      const vol = (1 / 3) * Math.PI * r * r * h;
      return [
        { key: 'radius', label: 'Radius (r)', value: `${fmt(r)} ${unit}` },
        { key: 'diameter', label: 'Diameter (d)', value: `${fmt(diam)} ${unit}` },
        { key: 'height', label: 'Height (h)', value: `${fmt(h)} ${unit}` },
        { key: 'slantHeight', label: 'Slant Height (l)', value: `${fmt(sl)} ${unit}` },
        { key: 'curvedSurfaceArea', label: 'Curved Surface Area', value: `${fmt(csa)} ${unit}²` },
        { key: 'surfaceArea', label: 'Total Surface Area', value: `${fmt(tsa)} ${unit}²` },
        { key: 'volume', label: 'Volume', value: `${fmt(vol)} ${unit}³` },
      ];
    }
    case 'cylinder': {
      const csa = 2 * Math.PI * r * h;
      const tsa = 2 * Math.PI * r * (r + h);
      const vol = Math.PI * r * r * h;
      return [
        { key: 'radius', label: 'Radius (r)', value: `${fmt(r)} ${unit}` },
        { key: 'diameter', label: 'Diameter (d)', value: `${fmt(diam)} ${unit}` },
        { key: 'height', label: 'Height (h)', value: `${fmt(h)} ${unit}` },
        { key: 'curvedSurfaceArea', label: 'Curved Surface Area', value: `${fmt(csa)} ${unit}²` },
        { key: 'surfaceArea', label: 'Total Surface Area', value: `${fmt(tsa)} ${unit}²` },
        { key: 'volume', label: 'Volume', value: `${fmt(vol)} ${unit}³` },
      ];
    }
    case 'sphere': {
      const sa = 4 * Math.PI * r * r;
      const vol = (4 / 3) * Math.PI * r * r * r;
      return [
        { key: 'radius', label: 'Radius (r)', value: `${fmt(r)} ${unit}` },
        { key: 'diameter', label: 'Diameter (d)', value: `${fmt(diam)} ${unit}` },
        { key: 'surfaceArea', label: 'Surface Area', value: `${fmt(sa)} ${unit}²` },
        { key: 'volume', label: 'Volume', value: `${fmt(vol)} ${unit}³` },
      ];
    }
    case 'hemisphere': {
      const csa = 2 * Math.PI * r * r;
      const tsa = 3 * Math.PI * r * r;
      const vol = (2 / 3) * Math.PI * r * r * r;
      return [
        { key: 'radius', label: 'Radius (r)', value: `${fmt(r)} ${unit}` },
        { key: 'diameter', label: 'Diameter (d)', value: `${fmt(diam)} ${unit}` },
        { key: 'curvedSurfaceArea', label: 'Curved Surface Area', value: `${fmt(csa)} ${unit}²` },
        { key: 'surfaceArea', label: 'Total Surface Area', value: `${fmt(tsa)} ${unit}²` },
        { key: 'volume', label: 'Volume', value: `${fmt(vol)} ${unit}³` },
      ];
    }
    case 'cube': {
      const sa = 6 * s * s;
      const lsa = 4 * s * s;
      const vol = s * s * s;
      return [
        { key: 'length', label: 'Length (a)', value: `${fmt(s)} ${unit}` },
        { key: 'breadth', label: 'Breadth (a)', value: `${fmt(s)} ${unit}` },
        { key: 'height', label: 'Height (a)', value: `${fmt(s)} ${unit}` },
        { key: 'curvedSurfaceArea', label: 'Lateral Surface Area', value: `${fmt(lsa)} ${unit}²` },
        { key: 'surfaceArea', label: 'Total Surface Area', value: `${fmt(sa)} ${unit}²` },
        { key: 'volume', label: 'Volume', value: `${fmt(vol)} ${unit}³` },
      ];
    }
    case 'cuboid': {
      const lsa = 2 * h * (l + b);
      const tsa = 2 * (l * b + b * h + h * l);
      const vol = l * b * h;
      return [
        { key: 'length', label: 'Length (l)', value: `${fmt(l)} ${unit}` },
        { key: 'breadth', label: 'Breadth (b)', value: `${fmt(b)} ${unit}` },
        { key: 'height', label: 'Height (h)', value: `${fmt(h)} ${unit}` },
        { key: 'curvedSurfaceArea', label: 'Lateral Surface Area', value: `${fmt(lsa)} ${unit}²` },
        { key: 'surfaceArea', label: 'Total Surface Area', value: `${fmt(tsa)} ${unit}²` },
        { key: 'volume', label: 'Volume', value: `${fmt(vol)} ${unit}³` },
      ];
    }
    case 'pyramid': {
      const sl = d.slantHeight ?? Math.hypot(base / 2, h);
      const baseArea = base * base;
      const lsa = 2 * base * sl;
      const tsa = baseArea + lsa;
      const vol = (1 / 3) * baseArea * h;
      return [
        { key: 'length', label: 'Base Length (a)', value: `${fmt(base)} ${unit}` },
        { key: 'breadth', label: 'Base Breadth (a)', value: `${fmt(base)} ${unit}` },
        { key: 'height', label: 'Height (h)', value: `${fmt(h)} ${unit}` },
        { key: 'slantHeight', label: 'Slant Height (l)', value: `${fmt(sl)} ${unit}` },
        { key: 'surfaceArea', label: 'Total Surface Area', value: `${fmt(tsa)} ${unit}²` },
        { key: 'volume', label: 'Volume', value: `${fmt(vol)} ${unit}³` },
      ];
    }
    case 'prism': {
      const triArea = 0.5 * base * h;
      const sideEdge = Math.hypot(base / 2, h);
      const perim = base + 2 * sideEdge;
      const tsa = 2 * triArea + perim * l;
      const vol = triArea * l;
      return [
        { key: 'length', label: 'Prism Length (L)', value: `${fmt(l)} ${unit}` },
        { key: 'breadth', label: 'Base Width (b)', value: `${fmt(base)} ${unit}` },
        { key: 'height', label: 'Triangle Height (h)', value: `${fmt(h)} ${unit}` },
        { key: 'surfaceArea', label: 'Total Surface Area', value: `${fmt(tsa)} ${unit}²` },
        { key: 'volume', label: 'Volume', value: `${fmt(vol)} ${unit}³` },
      ];
    }
    case 'triangle': {
      const area = 0.5 * base * h;
      const sideEq = Math.hypot(base / 2, h);
      return [
        { key: 'base', label: 'Base (b)', value: `${fmt(base)} ${unit}` },
        { key: 'height', label: 'Height (h)', value: `${fmt(h)} ${unit}` },
        { key: 'perimeter', label: 'Perimeter (isosceles)', value: `${fmt(base + 2 * sideEq)} ${unit}` },
        { key: 'area', label: 'Area', value: `${fmt(area)} ${unit}²` },
      ];
    }
    case 'rectangle': {
      return [
        { key: 'length', label: 'Length (l)', value: `${fmt(l)} ${unit}` },
        { key: 'breadth', label: 'Breadth (b)', value: `${fmt(b)} ${unit}` },
        { key: 'perimeter', label: 'Perimeter', value: `${fmt(2 * (l + b))} ${unit}` },
        { key: 'area', label: 'Area', value: `${fmt(l * b)} ${unit}²` },
      ];
    }
    case 'square': {
      return [
        { key: 'length', label: 'Side (a)', value: `${fmt(s)} ${unit}` },
        { key: 'breadth', label: 'Breadth (a)', value: `${fmt(s)} ${unit}` },
        { key: 'perimeter', label: 'Perimeter', value: `${fmt(4 * s)} ${unit}` },
        { key: 'area', label: 'Area', value: `${fmt(s * s)} ${unit}²` },
      ];
    }
    case 'circle': {
      return [
        { key: 'radius', label: 'Radius (r)', value: `${fmt(r)} ${unit}` },
        { key: 'diameter', label: 'Diameter (d)', value: `${fmt(diam)} ${unit}` },
        { key: 'perimeter', label: 'Circumference', value: `${fmt(2 * Math.PI * r)} ${unit}` },
        { key: 'area', label: 'Area', value: `${fmt(Math.PI * r * r)} ${unit}²` },
      ];
    }
    default:
      return [];
  }
}
