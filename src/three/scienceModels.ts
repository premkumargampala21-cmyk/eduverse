import * as THREE from 'three';
import type { BuiltModel } from './mathModels';

function makeStd(
  color: number,
  options: Partial<THREE.MeshStandardMaterialParameters> = {}
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.42,
    metalness: 0.06,
    ...options,
  });
}

function makeEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Ocean
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#cfe9ff');
    grad.addColorStop(0.14, '#3fa2e8');
    grad.addColorStop(0.86, '#3693db');
    grad.addColorStop(1, '#cfe9ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle latitude/longitude grid
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 512; x += 42) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    for (let y = 32; y < 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Stylized pastel continents
    ctx.fillStyle = '#57c288';
    const landmasses = [
      // North America
      [85, 78, 52, 34, -0.2],
      // South America
      [135, 162, 26, 44, 0.2],
      // Europe/Asia
      [300, 78, 96, 38, 0.05],
      // Africa
      [272, 144, 34, 46, -0.05],
      // Australia
      [412, 184, 28, 18, 0.15],
      // Greenland
      [166, 36, 18, 12, 0.1],
    ];
    for (const [cx, cy, rx, ry, rot] of landmasses) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Slight sandy highlights
    ctx.fillStyle = '#d9d38a';
    ctx.beginPath();
    ctx.ellipse(268, 126, 22, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(358, 94, 24, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeJupiterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const bands = ['#d8b08a', '#b97f59', '#edd3b4', '#c9936d', '#e4c2a1', '#a9704c', '#e6cfb6'];
    bands.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, (i * 128) / bands.length, 256, 128 / bands.length + 2);
    });
    ctx.fillStyle = '#c95c48';
    ctx.beginPath();
    ctx.ellipse(150, 74, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildScienceOrSocialModel(modelType: string): BuiltModel {
  const group = new THREE.Group();
  const guideGroup = new THREE.Group();
  group.add(guideGroup);

  const defaultCameraPos = new THREE.Vector3(3.6, 2.4, 4.8);
  const target = new THREE.Vector3(0, 0, 0);

  switch (modelType) {
    case 'human-heart': {
      const heartRoot = new THREE.Group();
      group.add(heartRoot);

      // Left & Right ventricles
      const leftVentricle = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 32, 28),
        makeStd(0xd9485f, { roughness: 0.35 })
      );
      leftVentricle.scale.set(0.86, 1.28, 0.8);
      leftVentricle.position.set(0.28, -0.35, 0);
      leftVentricle.rotation.z = -0.25;
      heartRoot.add(leftVentricle);

      const rightVentricle = new THREE.Mesh(
        new THREE.SphereGeometry(0.82, 32, 28),
        makeStd(0x4c79d9, { roughness: 0.38 })
      );
      rightVentricle.scale.set(0.82, 1.12, 0.78);
      rightVentricle.position.set(-0.34, -0.25, 0.12);
      rightVentricle.rotation.z = 0.2;
      heartRoot.add(rightVentricle);

      // Left & Right atria
      const rightAtrium = new THREE.Mesh(
        new THREE.SphereGeometry(0.56, 26, 22),
        makeStd(0x3a63bd, { roughness: 0.4 })
      );
      rightAtrium.position.set(-0.56, 0.56, 0.05);
      heartRoot.add(rightAtrium);

      const leftAtrium = new THREE.Mesh(
        new THREE.SphereGeometry(0.54, 26, 22),
        makeStd(0xe46273, { roughness: 0.38 })
      );
      leftAtrium.position.set(0.52, 0.58, -0.05);
      heartRoot.add(leftAtrium);

      // Aorta arch
      const aortaCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.08, 0.65, 0),
        new THREE.Vector3(0.18, 1.38, 0),
        new THREE.Vector3(-0.32, 1.48, -0.18),
        new THREE.Vector3(-0.4, 0.82, -0.45),
      ]);
      const aorta = new THREE.Mesh(
        new THREE.TubeGeometry(aortaCurve, 32, 0.22, 16, false),
        makeStd(0xc9384e, { roughness: 0.32 })
      );
      heartRoot.add(aorta);

      // Aortic branches
      for (const offset of [-0.14, 0.04, 0.2]) {
        const branch = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.07, 0.48, 12),
          makeStd(0xc9384e, { roughness: 0.32 })
        );
        branch.position.set(offset, 1.66, -0.06);
        heartRoot.add(branch);
      }

      // Pulmonary artery
      const pulmCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.22, 0.45, 0.35),
        new THREE.Vector3(-0.08, 1.0, 0.38),
        new THREE.Vector3(0.55, 1.08, 0.2),
      ]);
      const pulm = new THREE.Mesh(
        new THREE.TubeGeometry(pulmCurve, 24, 0.16, 14, false),
        makeStd(0x2f7df6, { roughness: 0.35 })
      );
      heartRoot.add(pulm);

      // Superior vena cava
      const svc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.19, 1.0, 16),
        makeStd(0x2f5bb5, { roughness: 0.38 })
      );
      svc.position.set(-0.76, 1.16, -0.12);
      heartRoot.add(svc);

      // Coronary guide vessel
      const corCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.42, 0.62),
        new THREE.Vector3(-0.08, -0.1, 0.72),
        new THREE.Vector3(0.12, -0.78, 0.56),
      ]);
      const coronary = new THREE.Mesh(
        new THREE.TubeGeometry(corCurve, 20, 0.036, 10, false),
        makeStd(0xf2a93b, { roughness: 0.3 })
      );
      guideGroup.add(coronary);

      defaultCameraPos.set(2.4, 1.3, 4.6);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0.15, 0),
        animate: (elapsed) => {
          const cycle = elapsed % 0.95;
          const beat =
            cycle < 0.14
              ? Math.sin((cycle / 0.14) * Math.PI) * 0.075
              : cycle > 0.22 && cycle < 0.34
                ? Math.sin(((cycle - 0.22) / 0.12) * Math.PI) * 0.045
                : 0;
          heartRoot.scale.setScalar(1 + beat);
        },
      };
    }

    case 'human-digestive-system': {
      // Backdrop silhouette frame
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 3.6, 0.14),
        makeStd(0xe8effd, { roughness: 0.85, transparent: true, opacity: 0.65 })
      );
      plate.position.set(0, 0, -0.45);
      group.add(plate);

      // Esophagus
      const esoph = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.12, 1.3, 18),
        makeStd(0xee8a92, { roughness: 0.4 })
      );
      esoph.position.set(-0.05, 1.18, 0);
      group.add(esoph);

      // Liver lobe
      const liver = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 24, 18),
        makeStd(0xb5534f, { roughness: 0.45 })
      );
      liver.scale.set(1.2, 0.62, 0.65);
      liver.position.set(-0.46, 0.48, 0.16);
      liver.rotation.z = -0.25;
      group.add(liver);

      // Stomach (J-shape tube)
      const stomachCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.05, 0.56, 0),
        new THREE.Vector3(0.45, 0.42, 0.1),
        new THREE.Vector3(0.58, -0.02, 0.12),
        new THREE.Vector3(0.15, -0.18, 0.06),
      ]);
      const stomach = new THREE.Mesh(
        new THREE.TubeGeometry(stomachCurve, 28, 0.28, 16, false),
        makeStd(0xf28b6b, { roughness: 0.36 })
      );
      group.add(stomach);

      // Large intestine frame
      const colonCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.68, -1.05, 0.08),
        new THREE.Vector3(-0.72, -0.35, 0.12),
        new THREE.Vector3(0.0, -0.28, 0.18),
        new THREE.Vector3(0.72, -0.35, 0.12),
        new THREE.Vector3(0.68, -1.05, 0.06),
        new THREE.Vector3(0.08, -1.16, 0.0),
        new THREE.Vector3(0, -1.45, 0),
      ]);
      const colon = new THREE.Mesh(
        new THREE.TubeGeometry(colonCurve, 44, 0.16, 14, false),
        makeStd(0x8874e8, { roughness: 0.44 })
      );
      group.add(colon);

      // Small intestine coils
      const smallPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 26; i++) {
        const t = i / 26;
        const y = -0.45 - t * 0.62;
        const x = Math.sin(t * Math.PI * 5.2) * 0.42;
        const z = 0.08 + Math.cos(t * Math.PI * 5.2) * 0.08;
        smallPts.push(new THREE.Vector3(x, y, z));
      }
      const small = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(smallPts), 60, 0.085, 10, false),
        makeStd(0xf5b864, { roughness: 0.42 })
      );
      group.add(small);

      // Highlight bolus guide sphere moving through
      const bolus = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 16),
        makeStd(0x0fa3a3, { emissive: 0x0fa3a3, emissiveIntensity: 0.4 })
      );
      guideGroup.add(bolus);

      defaultCameraPos.set(1.8, 0.8, 5.2);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, -0.1, 0),
        animate: (elapsed) => {
          const t = (elapsed * 0.14) % 1;
          if (t < 0.25) {
            bolus.position.set(-0.05, 1.75 - (t / 0.25) * 1.2, 0.22);
          } else if (t < 0.5) {
            const p = stomachCurve.getPoint((t - 0.25) / 0.25);
            bolus.position.set(p.x, p.y, p.z + 0.32);
          } else {
            const p = colonCurve.getPoint((t - 0.5) / 0.5);
            bolus.position.set(p.x, p.y, p.z + 0.22);
          }
        },
      };
    }

    case 'plant-cell': {
      // Hexagonal cell wall
      const wallShape = new THREE.Shape();
      const R = 1.65;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const x = Math.cos(a) * R;
        const y = Math.sin(a) * R;
        if (i === 0) wallShape.moveTo(x, y);
        else wallShape.lineTo(x, y);
      }
      wallShape.closePath();

      const innerHole = new THREE.Path();
      const rIn = 1.44;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const x = Math.cos(a) * rIn;
        const y = Math.sin(a) * rIn;
        if (i === 0) innerHole.moveTo(x, y);
        else innerHole.lineTo(x, y);
      }
      innerHole.closePath();
      wallShape.holes.push(innerHole);

      const wall = new THREE.Mesh(
        new THREE.ExtrudeGeometry(wallShape, { depth: 0.75, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05 }),
        makeStd(0x2d9b72, { roughness: 0.45 })
      );
      wall.rotation.x = -Math.PI / 2;
      wall.position.y = -0.35;
      group.add(wall);

      // Cytoplasm floor
      const floorGeo = new THREE.CylinderGeometry(1.42, 1.42, 0.24, 6);
      const floor = new THREE.Mesh(
        floorGeo,
        makeStd(0xcaf2e2, { roughness: 0.65, transparent: true, opacity: 0.92 })
      );
      floor.position.y = -0.22;
      group.add(floor);

      // Large central vacuole
      const vacuole = new THREE.Mesh(
        new THREE.SphereGeometry(0.68, 28, 22),
        new THREE.MeshPhysicalMaterial({
          color: 0x52c4e8,
          transparent: true,
          opacity: 0.65,
          roughness: 0.15,
          clearcoat: 0.8,
        })
      );
      vacuole.scale.set(1.18, 0.56, 0.92);
      vacuole.position.set(-0.26, 0.16, 0.1);
      group.add(vacuole);

      // Nucleus + Nucleolus
      const nucleus = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 26, 22),
        makeStd(0x7c5cff, { roughness: 0.34 })
      );
      nucleus.position.set(0.68, 0.24, -0.32);
      group.add(nucleus);

      const nucleolus = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 18, 16),
        makeStd(0x41289f, { roughness: 0.3 })
      );
      nucleolus.position.set(0.68, 0.35, -0.22);
      group.add(nucleolus);

      // Chloroplasts
      const chloroplasts: THREE.Mesh[] = [];
      const cpPositions: [number, number, number, number][] = [
        [-0.78, 0.12, -0.62, 0.5],
        [0.45, 0.14, 0.72, -0.4],
        [-0.12, 0.12, -0.88, 1.1],
        [0.92, 0.14, 0.36, 0.8],
      ];
      for (const [x, y, z, rot] of cpPositions) {
        const cp = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.14, 0.24, 6, 14),
          makeStd(0x28b463, { roughness: 0.32 })
        );
        cp.position.set(x, y, z);
        cp.rotation.set(Math.PI / 2, 0, rot);
        group.add(cp);
        chloroplasts.push(cp);
      }

      // Mitochondria
      for (const [x, y, z] of [
        [-0.78, 0.12, 0.56],
        [0.12, 0.12, 0.92],
      ]) {
        const mito = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.11, 0.2, 6, 12),
          makeStd(0xee6f57, { roughness: 0.35 })
        );
        mito.position.set(x, y, z);
        mito.rotation.set(0, 0.6, Math.PI / 2);
        group.add(mito);
      }

      defaultCameraPos.set(2.5, 3.2, 3.6);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0.05, 0),
        animate: (elapsed) => {
          chloroplasts.forEach((cp, i) => {
            cp.position.y = 0.13 + Math.sin(elapsed * 1.8 + i * 1.4) * 0.03;
          });
        },
      };
    }

    case 'animal-cell': {
      // Half-cutaway soft membrane sphere
      const outer = new THREE.Mesh(
        new THREE.SphereGeometry(1.5, 38, 28, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
        makeStd(0x7aa9f5, { roughness: 0.4, side: THREE.DoubleSide })
      );
      group.add(outer);

      const cyto = new THREE.Mesh(
        new THREE.CylinderGeometry(1.48, 1.48, 0.12, 40),
        makeStd(0xdcebff, { roughness: 0.68 })
      );
      cyto.position.y = 0.22;
      group.add(cyto);

      // Nucleus
      const nuc = new THREE.Mesh(
        new THREE.SphereGeometry(0.48, 28, 22),
        makeStd(0x7c5cff, { roughness: 0.32 })
      );
      nuc.position.set(-0.08, 0.45, -0.08);
      group.add(nuc);

      const nolus = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 18, 16),
        makeStd(0x3a208f, { roughness: 0.28 })
      );
      nolus.position.set(-0.08, 0.58, 0.06);
      group.add(nolus);

      // Mitochondria
      const mitos: THREE.Mesh[] = [];
      for (const [x, z, rot] of [
        [0.78, 0.35, 0.6],
        [-0.82, 0.48, -0.4],
        [0.62, -0.68, 1.2],
      ]) {
        const m = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.13, 0.26, 6, 12),
          makeStd(0xee6f57, { roughness: 0.32 })
        );
        m.position.set(x, 0.38, z);
        m.rotation.set(Math.PI / 2, 0, rot);
        group.add(m);
        mitos.push(m);
      }

      // Lysosomes
      for (const [x, z] of [
        [-0.68, -0.65],
        [-0.12, 0.92],
        [0.24, 0.78],
      ]) {
        const lys = new THREE.Mesh(
          new THREE.SphereGeometry(0.13, 18, 16),
          makeStd(0xf2a93b, { roughness: 0.3 })
        );
        lys.position.set(x, 0.36, z);
        group.add(lys);
      }

      // Golgi stacks
      for (let i = 0; i < 3; i++) {
        const golgi = new THREE.Mesh(
          new THREE.TorusGeometry(0.26 + i * 0.09, 0.04, 10, 22, Math.PI * 0.9),
          makeStd(0x0fa3a3, { roughness: 0.35 })
        );
        golgi.rotation.x = Math.PI / 2;
        golgi.position.set(-0.68, 0.35, 0.05);
        group.add(golgi);
      }

      defaultCameraPos.set(2.4, 3.0, 3.6);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0.2, 0),
        animate: (elapsed) => {
          mitos.forEach((m, i) => {
            m.position.y = 0.38 + Math.sin(elapsed * 2 + i) * 0.025;
          });
        },
      };
    }

    case 'human-respiratory-system': {
      // Trachea
      const trachea = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.17, 1.5, 20),
        makeStd(0x7aa9f5, { roughness: 0.36 })
      );
      trachea.position.y = 1.0;
      group.add(trachea);

      // Cartilage rings
      for (let i = 0; i < 6; i++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.18, 0.028, 10, 24),
          makeStd(0xdcebff, { roughness: 0.45 })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.55 + i * 0.18;
        group.add(ring);
      }

      // Bronchi branches
      for (const side of [-1, 1]) {
        const bronchus = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.09, 0.72, 14),
          makeStd(0x7aa9f5, { roughness: 0.36 })
        );
        bronchus.position.set(side * 0.32, 0.2, 0);
        bronchus.rotation.z = side * 0.95;
        group.add(bronchus);
      }

      // Left and right lung lobes
      const lungMat = new THREE.MeshPhysicalMaterial({
        color: 0xf48a94,
        roughness: 0.35,
        transparent: true,
        opacity: 0.88,
        clearcoat: 0.3,
      });
      const leftLung = new THREE.Mesh(new THREE.SphereGeometry(0.84, 30, 24), lungMat);
      leftLung.scale.set(0.82, 1.25, 0.68);
      leftLung.position.set(0.85, -0.35, 0);
      group.add(leftLung);

      const rightLung = leftLung.clone();
      rightLung.position.x = -0.85;
      group.add(rightLung);

      // Diaphragm dome
      const diaphragm = new THREE.Mesh(
        new THREE.TorusGeometry(1.05, 0.14, 14, 42, Math.PI),
        makeStd(0x7c5cff, { roughness: 0.45 })
      );
      diaphragm.position.set(0, -1.35, 0);
      group.add(diaphragm);

      defaultCameraPos.set(1.8, 0.8, 4.9);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0, 0),
        animate: (elapsed) => {
          const breath = Math.sin(elapsed * 1.55) * 0.085;
          leftLung.scale.set(0.82 + breath, 1.25 + breath * 0.7, 0.68 + breath);
          rightLung.scale.set(0.82 + breath, 1.25 + breath * 0.7, 0.68 + breath);
          diaphragm.position.y = -1.35 - breath * 1.6;
        },
      };
    }

    case 'solar-system': {
      // Sun
      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(0.68, 32, 24),
        new THREE.MeshStandardMaterial({
          color: 0xffd35c,
          emissive: 0xff9f2e,
          emissiveIntensity: 0.75,
          roughness: 0.35,
        })
      );
      group.add(sun);

      const sunHalo = new THREE.Mesh(
        new THREE.TorusGeometry(0.82, 0.03, 12, 48),
        new THREE.MeshBasicMaterial({ color: 0xffd35c, transparent: true, opacity: 0.45 })
      );
      sunHalo.rotation.x = Math.PI / 2;
      group.add(sunHalo);

      const planetDefs = [
        { name: 'Mercury', r: 0.1, dist: 1.05, speed: 1.35, color: 0xb7b2aa },
        { name: 'Venus', r: 0.14, dist: 1.38, speed: 0.98, color: 0xe6bc7a },
        { name: 'Earth', r: 0.17, dist: 1.78, speed: 0.78, color: 0xffffff, tex: makeEarthTexture() },
        { name: 'Mars', r: 0.13, dist: 2.18, speed: 0.62, color: 0xd96b4a },
        { name: 'Jupiter', r: 0.3, dist: 2.75, speed: 0.4, color: 0xffffff, tex: makeJupiterTexture() },
        { name: 'Saturn', r: 0.25, dist: 3.38, speed: 0.28, color: 0xe4cfa0, rings: true },
        { name: 'Uranus', r: 0.18, dist: 3.92, speed: 0.2, color: 0x7fd4e8 },
        { name: 'Neptune', r: 0.17, dist: 4.38, speed: 0.15, color: 0x4b74e6 },
      ];

      const pivots: Array<{ pivot: THREE.Group; speed: number; mesh: THREE.Mesh }> = [];
      for (let i = 0; i < planetDefs.length; i++) {
        const p = planetDefs[i];
        const orbit = new THREE.Mesh(
          new THREE.RingGeometry(p.dist - 0.012, p.dist + 0.012, 72),
          new THREE.MeshBasicMaterial({
            color: 0x7c8bd6,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.4,
          })
        );
        orbit.rotation.x = Math.PI / 2;
        guideGroup.add(orbit);

        const pivot = new THREE.Group();
        pivot.rotation.y = i * 0.85;
        group.add(pivot);

        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(p.r, 24, 18),
          makeStd(p.color, {
            map: p.tex ?? null,
            roughness: p.tex ? 0.55 : 0.45,
          })
        );
        mesh.position.x = p.dist;
        pivot.add(mesh);

        if (p.rings) {
          const ring = new THREE.Mesh(
            new THREE.RingGeometry(p.r * 1.35, p.r * 2.05, 48),
            new THREE.MeshStandardMaterial({
              color: 0xd4be92,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.82,
              roughness: 0.6,
            })
          );
          ring.rotation.x = Math.PI / 2.35;
          mesh.add(ring);
        }

        pivots.push({ pivot, speed: p.speed, mesh });
      }

      defaultCameraPos.set(0, 4.4, 7.6);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0, 0),
        animate: (_elapsed, delta) => {
          sun.rotation.y += delta * 0.18;
          for (const item of pivots) {
            item.pivot.rotation.y += delta * item.speed * 0.45;
            item.mesh.rotation.y += delta * 0.5;
          }
        },
      };
    }

    case 'atom': {
      // Clustered protons & neutrons
      const nucleus = new THREE.Group();
      group.add(nucleus);
      const offsets: [number, number, number, number][] = [
        [0, 0, 0, 0xee6f57],
        [0.24, 0.12, 0.08, 0x2f7df6],
        [-0.22, -0.1, 0.14, 0xee6f57],
        [0.08, -0.22, -0.12, 0x2f7df6],
        [-0.12, 0.22, -0.1, 0x2f7df6],
        [0.04, 0.06, -0.24, 0xee6f57],
        [-0.08, -0.04, 0.26, 0xee6f57],
      ];
      for (const [x, y, z, col] of offsets) {
        const nucleon = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 22, 18),
          makeStd(col, { roughness: 0.28, metalness: 0.15 })
        );
        nucleon.position.set(x, y, z);
        nucleus.add(nucleon);
      }

      const orbits: Array<{ pivot: THREE.Group; speed: number }> = [];
      const tilts: [number, number, number, number][] = [
        [Math.PI / 3, 0, 0, 0x0fa3a3],
        [-Math.PI / 3, Math.PI / 3, 0, 0x7c5cff],
        [Math.PI / 2, -Math.PI / 4, 0, 0x2f7df6],
      ];
      tilts.forEach(([rx, ry, rz, color], idx) => {
        const holder = new THREE.Group();
        holder.rotation.set(rx, ry, rz);
        group.add(holder);

        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(1.65, 0.025, 12, 72),
          makeStd(color, { roughness: 0.35, metalness: 0.35 })
        );
        holder.add(ring);

        const pivot = new THREE.Group();
        holder.add(pivot);

        const electron = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 18, 16),
          makeStd(0xf2a93b, { emissive: 0xf2a93b, emissiveIntensity: 0.45, roughness: 0.2 })
        );
        electron.position.set(1.65, 0, 0);
        pivot.add(electron);

        const electron2 = electron.clone();
        electron2.position.set(-1.65, 0, 0);
        pivot.add(electron2);

        orbits.push({ pivot, speed: 1.1 + idx * 0.35 });
      });

      defaultCameraPos.set(2.8, 2.2, 4.4);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0, 0),
        animate: (_elapsed, delta) => {
          nucleus.rotation.y += delta * 0.3;
          orbits.forEach((o) => {
            o.pivot.rotation.z += delta * o.speed;
          });
        },
      };
    }

    case 'electric-circuit': {
      // Clean insulated base board
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 0.22, 2.8),
        makeStd(0xdce6fa, { roughness: 0.65 })
      );
      board.position.y = -0.35;
      board.receiveShadow = true;
      group.add(board);

      // Battery cell
      const battery = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 1.1, 24),
        makeStd(0x2f7df6, { roughness: 0.3 })
      );
      battery.rotation.z = Math.PI / 2;
      battery.position.set(-1.15, 0.12, 0.72);
      group.add(battery);

      const posCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 0.14, 16),
        makeStd(0xf2a93b, { metalness: 0.75, roughness: 0.22 })
      );
      posCap.rotation.z = Math.PI / 2;
      posCap.position.set(-0.54, 0.12, 0.72);
      group.add(posCap);

      // Light bulb assembly
      const socket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.32, 0.36, 20),
        makeStd(0x505b84, { metalness: 0.6, roughness: 0.3 })
      );
      socket.position.set(1.05, 0.0, -0.75);
      group.add(socket);

      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 26, 22),
        new THREE.MeshPhysicalMaterial({
          color: 0xffe48a,
          emissive: 0xffb72b,
          emissiveIntensity: 0.65,
          transparent: true,
          opacity: 0.85,
          roughness: 0.12,
        })
      );
      bulb.position.set(1.05, 0.56, -0.75);
      group.add(bulb);

      // Switch base
      const swBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.14, 0.4),
        makeStd(0x7357f6, { roughness: 0.4 })
      );
      swBase.position.set(0.95, -0.17, 0.72);
      group.add(swBase);

      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.05, 0.08),
        makeStd(0xe6b85c, { metalness: 0.8, roughness: 0.2 })
      );
      blade.position.set(0.95, -0.05, 0.72);
      group.add(blade);

      // Wire loop
      const wireCurve = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-0.5, 0.12, 0.72),
          new THREE.Vector3(0.65, -0.05, 0.72),
          new THREE.Vector3(1.55, -0.05, 0.72),
          new THREE.Vector3(1.55, -0.05, -0.75),
          new THREE.Vector3(1.05, 0.0, -0.75),
          new THREE.Vector3(-1.68, -0.05, -0.75),
          new THREE.Vector3(-1.68, 0.12, 0.72),
          new THREE.Vector3(-1.45, 0.12, 0.72),
        ],
        false
      );
      const wire = new THREE.Mesh(
        new THREE.TubeGeometry(wireCurve, 64, 0.045, 10, false),
        makeStd(0xd96b4a, { metalness: 0.45, roughness: 0.35 })
      );
      group.add(wire);

      // Animated electron spheres flowing along wire
      const electrons: THREE.Mesh[] = [];
      for (let i = 0; i < 8; i++) {
        const e = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 14, 12),
          makeStd(0x0fa3a3, { emissive: 0x0fa3a3, emissiveIntensity: 0.65 })
        );
        guideGroup.add(e);
        electrons.push(e);
      }

      defaultCameraPos.set(2.4, 3.0, 4.6);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0.1, 0),
        animate: (elapsed) => {
          electrons.forEach((e, idx) => {
            const t = (elapsed * 0.22 + idx / electrons.length) % 1;
            e.position.copy(wireCurve.getPoint(t));
          });
          bulb.material.emissiveIntensity = 0.58 + Math.sin(elapsed * 4) * 0.12;
        },
      };
    }

    case 'magnetism': {
      // Bar magnet (North red, South blue)
      const north = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.52, 0.62),
        makeStd(0xe04f5f, { roughness: 0.32 })
      );
      north.position.x = -0.575;
      group.add(north);

      const south = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.52, 0.62),
        makeStd(0x2f7df6, { roughness: 0.32 })
      );
      south.position.x = 0.575;
      group.add(south);

      // Field lines arching North -> South
      const arcs: Array<{ curve: THREE.CatmullRomCurve3; bead: THREE.Mesh }> = [];
      const specs = [
        [0, 1.35, 0],
        [0, -1.35, 0],
        [0, 0.72, 1.15],
        [0, 0.72, -1.15],
        [0, -0.72, 1.15],
        [0, -0.72, -1.15],
      ];
      specs.forEach(([x, y, z], i) => {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.12, 0, 0),
          new THREE.Vector3(-1.6, y * 0.6, z * 0.6),
          new THREE.Vector3(x, y, z),
          new THREE.Vector3(1.6, y * 0.6, z * 0.6),
          new THREE.Vector3(1.12, 0, 0),
        ]);
        const line = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 36, 0.024, 8, false),
          makeStd(0x7c5cff, { transparent: true, opacity: 0.72 })
        );
        guideGroup.add(line);

        const bead = new THREE.Mesh(
          new THREE.SphereGeometry(0.075, 14, 12),
          makeStd(0xf2a93b, { emissive: 0xf2a93b, emissiveIntensity: 0.45 })
        );
        guideGroup.add(bead);
        arcs.push({ curve, bead });
        void i;
      });

      defaultCameraPos.set(1.8, 2.2, 4.6);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0, 0),
        animate: (elapsed) => {
          arcs.forEach((a, idx) => {
            const t = (elapsed * 0.35 + idx * 0.16) % 1;
            a.bead.position.copy(a.curve.getPoint(t));
          });
        },
      };
    }

    case 'light-reflection': {
      // Base platform
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.2, 2.6),
        makeStd(0xe6ecff, { roughness: 0.7 })
      );
      base.position.y = -0.8;
      group.add(base);

      // Mirror plate
      const mirrorFrame = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.14, 1.5),
        makeStd(0x505b84, { metalness: 0.6, roughness: 0.3 })
      );
      mirrorFrame.position.y = -0.62;
      group.add(mirrorFrame);

      const mirrorSurface = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 0.04, 1.3),
        makeStd(0xbfe9ff, { metalness: 0.9, roughness: 0.08 })
      );
      mirrorSurface.position.y = -0.53;
      group.add(mirrorSurface);

      // Normal line (vertical)
      const normalLine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 2.1, 10),
        makeStd(0x7c5cff, { transparent: true, opacity: 0.8 })
      );
      normalLine.position.set(0, 0.54, 0);
      guideGroup.add(normalLine);

      // Laser emitter
      const emitter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.18, 0.6, 16),
        makeStd(0x2f7df6, { metalness: 0.4, roughness: 0.28 })
      );
      emitter.position.set(-1.75, 1.12, 0);
      emitter.rotation.z = Math.PI / 4;
      group.add(emitter);

      // Incident ray
      const incidentCurve = new THREE.LineCurve3(
        new THREE.Vector3(-1.6, 0.98, 0),
        new THREE.Vector3(0, -0.5, 0)
      );
      const incident = new THREE.Mesh(
        new THREE.TubeGeometry(incidentCurve, 8, 0.048, 12, false),
        makeStd(0xee6f57, { emissive: 0xee6f57, emissiveIntensity: 0.6 })
      );
      group.add(incident);

      // Reflected ray
      const reflectedCurve = new THREE.LineCurve3(
        new THREE.Vector3(0, -0.5, 0),
        new THREE.Vector3(1.65, 1.02, 0)
      );
      const reflected = new THREE.Mesh(
        new THREE.TubeGeometry(reflectedCurve, 8, 0.048, 12, false),
        makeStd(0x0fa3a3, { emissive: 0x0fa3a3, emissiveIntensity: 0.6 })
      );
      group.add(reflected);

      // Protractor arc
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.024, 10, 40, Math.PI),
        makeStd(0xf2a93b, { roughness: 0.3 })
      );
      arc.position.y = -0.5;
      guideGroup.add(arc);

      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 16, 14),
        makeStd(0xffd966, { emissive: 0xffc83b, emissiveIntensity: 0.7 })
      );
      guideGroup.add(pulse);

      defaultCameraPos.set(0.4, 1.6, 4.9);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0.15, 0),
        animate: (elapsed) => {
          const t = (elapsed * 0.65) % 1;
          if (t < 0.5) {
            pulse.position.copy(incidentCurve.getPoint(t * 2));
          } else {
            pulse.position.copy(reflectedCurve.getPoint((t - 0.5) * 2));
          }
        },
      };
    }

    case 'geography': {
      // Tilted Earth globe with meridian stand
      const standBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.98, 0.18, 36),
        makeStd(0xd9e1f8, { roughness: 0.55, metalness: 0.25 })
      );
      standBase.position.y = -1.6;
      group.add(standBase);

      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.09, 0.45, 14),
        makeStd(0xc6a15b, { metalness: 0.7, roughness: 0.25 })
      );
      stem.position.y = -1.3;
      group.add(stem);

      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(1.48, 0.045, 12, 56, Math.PI * 1.15),
        makeStd(0xc6a15b, { metalness: 0.72, roughness: 0.24 })
      );
      arc.rotation.z = -Math.PI * 0.58;
      group.add(arc);

      const earthGroup = new THREE.Group();
      earthGroup.rotation.z = THREE.MathUtils.degToRad(23.5);
      group.add(earthGroup);

      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1.28, 42, 32),
        makeStd(0xffffff, { map: makeEarthTexture(), roughness: 0.55 })
      );
      earth.castShadow = true;
      earthGroup.add(earth);

      // Axis line
      const axis = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 3.05, 10),
        makeStd(0xee6f57, { roughness: 0.3 })
      );
      guideGroup.add(axis);
      axis.rotation.z = THREE.MathUtils.degToRad(23.5);

      const equator = new THREE.Mesh(
        new THREE.TorusGeometry(1.31, 0.02, 10, 64),
        makeStd(0xf2a93b, { roughness: 0.3 })
      );
      equator.rotation.x = Math.PI / 2;
      earthGroup.add(equator);

      defaultCameraPos.set(2.4, 1.5, 4.4);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, -0.1, 0),
        animate: (_elapsed, delta) => {
          earth.rotation.y += delta * 0.28;
        },
      };
    }

    case 'history': {
      // Desert sandstone base
      const sand = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.22, 3.6),
        makeStd(0xefd3a2, { roughness: 0.85 })
      );
      sand.position.y = -0.82;
      group.add(sand);

      // Great Pyramid (stepped layers)
      const mainPyr = new THREE.Mesh(
        new THREE.ConeGeometry(1.45, 2.05, 4),
        makeStd(0xdfab63, { roughness: 0.72 })
      );
      mainPyr.rotation.y = Math.PI / 4;
      mainPyr.position.set(-0.35, 0.31, -0.2);
      mainPyr.castShadow = true;
      group.add(mainPyr);

      // Second smaller pyramid
      const smallPyr = new THREE.Mesh(
        new THREE.ConeGeometry(0.95, 1.35, 4),
        makeStd(0xe4b878, { roughness: 0.72 })
      );
      smallPyr.rotation.y = Math.PI / 4;
      smallPyr.position.set(1.1, -0.04, 0.52);
      group.add(smallPyr);

      // Obelisk
      const obBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.2, 0.45),
        makeStd(0xc99652, { roughness: 0.7 })
      );
      obBase.position.set(-1.55, -0.61, 0.95);
      group.add(obBase);

      const obShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.14, 1.45, 4),
        makeStd(0x7c5cff, { roughness: 0.55 })
      );
      obShaft.rotation.y = Math.PI / 4;
      obShaft.position.set(-1.55, 0.22, 0.95);
      group.add(obShaft);

      const obTip = new THREE.Mesh(
        new THREE.ConeGeometry(0.09, 0.22, 4),
        makeStd(0xf2a93b, { metalness: 0.7, roughness: 0.22 })
      );
      obTip.rotation.y = Math.PI / 4;
      obTip.position.set(-1.55, 1.05, 0.95);
      group.add(obTip);

      // Oasis strip
      const water = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.05, 2.8),
        makeStd(0x3fa2e8, { roughness: 0.22 })
      );
      water.position.set(1.65, -0.69, -0.1);
      guideGroup.add(water);

      defaultCameraPos.set(3.2, 2.6, 4.8);
      break;
    }

    case 'civics': {
      // Classical Parliament / Democracy Hall
      const plinth = new THREE.Mesh(
        new THREE.BoxGeometry(3.8, 0.36, 2.4),
        makeStd(0xe4ebfa, { roughness: 0.68 })
      );
      plinth.position.y = -0.82;
      group.add(plinth);

      const step = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.18, 2.0),
        makeStd(0xf4f7ff, { roughness: 0.62 })
      );
      step.position.y = -0.55;
      group.add(step);

      // Pillars (3 branches / citizens)
      for (const x of [-1.25, -0.75, -0.25, 0.25, 0.75, 1.25]) {
        const col = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.13, 1.25, 16),
          makeStd(0xffffff, { roughness: 0.48 })
        );
        col.position.set(x, 0.16, 0.65);
        group.add(col);
      }

      const hallBody = new THREE.Mesh(
        new THREE.BoxGeometry(2.9, 1.15, 1.25),
        makeStd(0xcfdcfb, { roughness: 0.62 })
      );
      hallBody.position.set(0, 0.12, -0.12);
      group.add(hallBody);

      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(3.3, 0.18, 1.85),
        makeStd(0x7c5cff, { roughness: 0.42 })
      );
      roof.position.set(0, 0.84, 0.05);
      group.add(roof);

      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.75, 30, 18, 0, Math.PI * 2, 0, Math.PI / 2),
        makeStd(0x2f7df6, { roughness: 0.3, metalness: 0.2 })
      );
      dome.position.set(0, 0.93, -0.02);
      group.add(dome);

      const finial = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 14),
        makeStd(0xf2a93b, { metalness: 0.75, roughness: 0.2 })
      );
      finial.position.set(0, 1.76, -0.02);
      group.add(finial);

      defaultCameraPos.set(2.4, 2.0, 4.9);
      break;
    }

    case 'human-ear': {
      // Pinna (outer ear funnel)
      const pinna = new THREE.Mesh(
        new THREE.TorusGeometry(0.72, 0.22, 16, 36, Math.PI * 1.45),
        makeStd(0xf2b59b, { roughness: 0.5 })
      );
      pinna.position.set(-1.55, 0.1, 0);
      pinna.rotation.z = Math.PI * 0.35;
      group.add(pinna);

      // Ear canal
      const canal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.16, 1.15, 18),
        makeStd(0xe49d86, { roughness: 0.55 })
      );
      canal.rotation.z = Math.PI / 2;
      canal.position.set(-0.78, 0.05, 0);
      group.add(canal);

      // Eardrum membrane
      const eardrum = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.04, 24),
        makeStd(0x7aa9f5, { transparent: true, opacity: 0.85, roughness: 0.25 })
      );
      eardrum.rotation.z = Math.PI / 2;
      eardrum.position.set(-0.16, 0.05, 0);
      group.add(eardrum);

      // Three ossicles (hammer, anvil, stirrup)
      const hammer = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.07), makeStd(0xf4efe6));
      hammer.position.set(0.05, 0.15, 0);
      hammer.rotation.z = 0.4;
      group.add(hammer);
      const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.08), makeStd(0xede4d3));
      anvil.position.set(0.28, 0.22, 0);
      anvil.rotation.z = -0.3;
      group.add(anvil);
      const stirrup = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 10, 18), makeStd(0xf4efe6));
      stirrup.position.set(0.5, 0.08, 0);
      group.add(stirrup);

      // Cochlea spiral
      const spiralPts: THREE.Vector3[] = [];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const a = t * Math.PI * 4.2;
        const rad = 0.56 - t * 0.42;
        spiralPts.push(new THREE.Vector3(1.02 + Math.cos(a) * rad, 0.05 + Math.sin(a) * rad, t * 0.18));
      }
      const cochlea = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 48, 0.11, 12, false),
        makeStd(0x7c5cff, { roughness: 0.35 })
      );
      group.add(cochlea);

      // Auditory nerve
      const nerve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.12, 0.85, 14),
        makeStd(0xf2a93b, { roughness: 0.35 })
      );
      nerve.rotation.z = Math.PI / 2.4;
      nerve.position.set(1.62, 0.36, 0.06);
      group.add(nerve);

      // Semicircular canals
      for (let i = 0; i < 3; i++) {
        const sc = new THREE.Mesh(
          new THREE.TorusGeometry(0.24, 0.042, 10, 24, Math.PI * 1.4),
          makeStd(0x0fa3a3, { roughness: 0.38 })
        );
        sc.position.set(0.88, 0.52, -0.05);
        sc.rotation.set(i * 0.65, i * 0.9, 0.3);
        group.add(sc);
      }

      defaultCameraPos.set(0.4, 0.8, 5.1);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0.05, 0.1, 0),
        animate: (elapsed) => {
          const vib = Math.sin(elapsed * 12) * 0.015;
          eardrum.position.x = -0.16 + vib;
        },
      };
    }

    case 'human-eye': {
      // Eyeball sclera shell
      const sclera = new THREE.Mesh(
        new THREE.SphereGeometry(1.32, 40, 32),
        makeStd(0xf4f7fc, { roughness: 0.32 })
      );
      group.add(sclera);

      // Inner retina layer hint (visible from side/back cutaway rim)
      const cornea = new THREE.Mesh(
        new THREE.SphereGeometry(0.68, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2.4),
        new THREE.MeshPhysicalMaterial({
          color: 0xc2e9ff,
          transparent: true,
          opacity: 0.55,
          roughness: 0.08,
          clearcoat: 1,
        })
      );
      cornea.rotation.x = Math.PI / 2;
      cornea.position.z = 0.86;
      group.add(cornea);

      // Iris
      const iris = new THREE.Mesh(
        new THREE.RingGeometry(0.24, 0.54, 36),
        makeStd(0x2f7df6, { side: THREE.DoubleSide, roughness: 0.3 })
      );
      iris.position.z = 1.26;
      group.add(iris);

      // Pupil
      const pupil = new THREE.Mesh(
        new THREE.CircleGeometry(0.24, 32),
        makeStd(0x111827, { side: THREE.DoubleSide, roughness: 0.2 })
      );
      pupil.position.z = 1.27;
      group.add(pupil);

      // Lens inside front (subtle translucent floating guide)
      const lens = new THREE.Mesh(
        new THREE.SphereGeometry(0.36, 24, 20),
        new THREE.MeshPhysicalMaterial({
          color: 0x7fd4e8,
          transparent: true,
          opacity: 0.55,
          roughness: 0.1,
        })
      );
      lens.scale.set(1, 1, 0.42);
      lens.position.z = 1.48;
      guideGroup.add(lens);

      // Optic nerve exiting rear
      const nerve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.2, 1.35, 20),
        makeStd(0xf2a93b, { roughness: 0.45 })
      );
      nerve.rotation.x = Math.PI / 2;
      nerve.position.set(0.2, -0.06, -1.65);
      group.add(nerve);

      // Eye muscle straps
      for (const sy of [-1, 1]) {
        const muscle = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.14, 1.25),
          makeStd(0xd9485f, { roughness: 0.5 })
        );
        muscle.position.set(0, sy * 1.32, -0.25);
        group.add(muscle);
      }

      defaultCameraPos.set(3.2, 1.3, 4.1);
      break;
    }

    case 'brain': {
      // Left and right cerebral hemispheres
      const cerebMat = makeStd(0xf2a0a6, { roughness: 0.52 });
      const leftHemi = new THREE.Mesh(new THREE.SphereGeometry(1.05, 32, 26), cerebMat);
      leftHemi.scale.set(0.76, 0.92, 1.18);
      leftHemi.position.set(-0.5, 0.35, 0);
      group.add(leftHemi);

      const rightHemi = leftHemi.clone();
      rightHemi.position.x = 0.5;
      group.add(rightHemi);

      // Folded gyrus ridges
      for (let i = 0; i < 6; i++) {
        const ridge = new THREE.Mesh(
          new THREE.TorusGeometry(0.45 + (i % 3) * 0.18, 0.09, 10, 26, Math.PI * 1.1),
          makeStd(i % 2 === 0 ? 0xe58690 : 0xf4b2b6, { roughness: 0.58 })
        );
        ridge.position.set(i < 3 ? -0.52 : 0.52, 0.42, -0.35 + (i % 3) * 0.38);
        ridge.rotation.y = i < 3 ? 0.4 : -0.4;
        group.add(ridge);
      }

      // Cerebellum (hindbrain)
      const cerebellum = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 26, 20),
        makeStd(0x8874e8, { roughness: 0.45 })
      );
      cerebellum.scale.set(1.22, 0.68, 0.72);
      cerebellum.position.set(0, -0.55, -0.68);
      group.add(cerebellum);

      // Brain stem
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.22, 1.28, 20),
        makeStd(0x52b8c8, { roughness: 0.42 })
      );
      stem.position.set(0, -1.05, -0.18);
      stem.rotation.x = 0.22;
      group.add(stem);

      // Corpus callosum indicator
      const cc = new THREE.Mesh(
        new THREE.TorusGeometry(0.48, 0.08, 12, 24, Math.PI),
        makeStd(0xf2a93b, { roughness: 0.3 })
      );
      cc.position.set(0, 0.35, 0.12);
      guideGroup.add(cc);

      defaultCameraPos.set(3.2, 1.5, 4.4);
      break;
    }

    case 'nervous-system': {
      // Stylized head + torso outline frame
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.56, 24, 20),
        makeStd(0xdcebff, { transparent: true, opacity: 0.35, roughness: 0.6 })
      );
      head.position.y = 1.5;
      group.add(head);

      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.56, 0.48, 1.75, 22),
        makeStd(0xdcebff, { transparent: true, opacity: 0.25, roughness: 0.6 })
      );
      torso.position.y = 0.1;
      group.add(torso);

      // Brain core
      const brainCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 22, 18),
        makeStd(0xf2a93b, { emissive: 0xd97706, emissiveIntensity: 0.35 })
      );
      brainCore.scale.set(1.05, 0.88, 1.1);
      brainCore.position.y = 1.55;
      group.add(brainCore);

      // Spinal cord
      const spine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.06, 2.75, 16),
        makeStd(0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.28 })
      );
      spine.position.y = -0.1;
      group.add(spine);

      // Branching peripheral nerves
      const pulses: Array<{ curve: THREE.CatmullRomCurve3; bead: THREE.Mesh }> = [];
      const branches = [
        [0.85, 0.72, 1.35, 0.15],
        [-0.85, 0.72, -1.35, 0.15],
        [0.62, 0.32, 0.92, -0.1],
        [-0.62, 0.32, -0.92, -0.1],
        [0.32, -1.15, 0.56, -1.82],
        [-0.32, -1.15, -0.56, -1.82],
      ];
      branches.forEach(([x1, y1, x2, y2]) => {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, y1 + 0.18, 0),
          new THREE.Vector3(x1 * 0.55, y1, 0.05),
          new THREE.Vector3(x2, y2, 0),
        ]);
        const nerve = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 22, 0.032, 8, false),
          makeStd(0x2f7df6, { roughness: 0.3 })
        );
        group.add(nerve);
        const bead = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 12, 12),
          makeStd(0x38bdf8, { emissive: 0x38bdf8, emissiveIntensity: 0.8 })
        );
        guideGroup.add(bead);
        pulses.push({ curve, bead });
      });

      defaultCameraPos.set(0.8, 1.1, 5.2);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0.1, 0),
        animate: (elapsed) => {
          pulses.forEach((p, idx) => {
            const t = (elapsed * 0.7 + idx * 0.18) % 1;
            p.bead.position.copy(p.curve.getPoint(t));
          });
        },
      };
    }

    case 'earth-structure': {
      // Three-quarter Earth Crust outer shell (cutaway revealing interior)
      const crust = new THREE.Mesh(
        new THREE.SphereGeometry(1.62, 42, 32, Math.PI * 0.5, Math.PI * 1.5),
        makeStd(0xffffff, { map: makeEarthTexture(), side: THREE.DoubleSide, roughness: 0.55 })
      );
      group.add(crust);

      // Mantle cutaway shell
      const mantle = new THREE.Mesh(
        new THREE.SphereGeometry(1.52, 36, 28, Math.PI * 0.5, Math.PI * 1.5),
        makeStd(0xe05d2f, { side: THREE.DoubleSide, roughness: 0.48 })
      );
      group.add(mantle);

      // Liquid outer core
      const outerCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.92, 32, 24),
        makeStd(0xf59e0b, { emissive: 0xd97706, emissiveIntensity: 0.32, roughness: 0.3 })
      );
      group.add(outerCore);

      // Solid glowing inner core
      const innerCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.46, 28, 22),
        makeStd(0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.65, roughness: 0.2 })
      );
      group.add(innerCore);

      // Cut-plane concentric discs so layers read cleanly
      const makeCutDisc = (r: number, color: number, rotY: number) => {
        const disc = new THREE.Mesh(
          new THREE.CircleGeometry(r, 40, -Math.PI / 2, Math.PI),
          makeStd(color, { side: THREE.DoubleSide, roughness: 0.5 })
        );
        disc.rotation.y = rotY;
        return disc;
      };
      group.add(makeCutDisc(1.54, 0xd94826, 0));
      group.add(makeCutDisc(0.94, 0xf59e0b, 0.01));
      group.add(makeCutDisc(1.54, 0xc2410c, -Math.PI / 2));
      group.add(makeCutDisc(0.94, 0xf59e0b, -Math.PI / 2 - 0.01));

      defaultCameraPos.set(3.2, 2.2, 4.3);
      break;
    }

    case 'plate-tectonics': {
      // Glowing mantle base
      const mantleBase = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.72, 2.4),
        makeStd(0xe05d2f, { emissive: 0xb45309, emissiveIntensity: 0.22, roughness: 0.55 })
      );
      mantleBase.position.y = -0.82;
      group.add(mantleBase);

      // Oceanic plate diving beneath continental plate
      const oceanWater = new THREE.Mesh(
        new THREE.BoxGeometry(2.05, 0.28, 2.38),
        makeStd(0x2f7df6, { transparent: true, opacity: 0.78, roughness: 0.2 })
      );
      oceanWater.position.set(-1.18, 0.14, 0);
      group.add(oceanWater);

      const oceanicPlate = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.36, 2.36),
        makeStd(0x475569, { roughness: 0.75 })
      );
      oceanicPlate.position.set(-0.78, -0.34, 0);
      oceanicPlate.rotation.z = -0.32;
      group.add(oceanicPlate);

      // Continental plate
      const contPlate = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 0.62, 2.38),
        makeStd(0x84a98c, { roughness: 0.75 })
      );
      contPlate.position.set(1.05, -0.05, 0);
      group.add(contPlate);

      // Fold mountains raised by collision
      for (const [x, z, h, r] of [
        [0.62, -0.45, 1.05, 0.55],
        [1.08, 0.35, 1.28, 0.62],
        [1.55, -0.25, 0.92, 0.48],
      ]) {
        const peak = new THREE.Mesh(
          new THREE.ConeGeometry(r, h, 5),
          makeStd(0x6b705c, { roughness: 0.8 })
        );
        peak.position.set(x, 0.26 + h / 2, z);
        group.add(peak);
      }

      // Convection arrows hint
      const magmaPlume = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.28, 1.35, 14),
        makeStd(0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.45 })
      );
      magmaPlume.position.set(1.08, -0.25, 0.95);
      guideGroup.add(magmaPlume);

      defaultCameraPos.set(2.4, 2.5, 5.2);
      break;
    }

    case 'volcano': {
      // Underground bedrock slab
      const ground = new THREE.Mesh(
        new THREE.BoxGeometry(4.0, 0.85, 2.6),
        makeStd(0x7c6f64, { roughness: 0.85 })
      );
      ground.position.y = -1.05;
      group.add(ground);

      // Half-cutaway volcano cone
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1.75, 2.1, 36, 1, false, 0, Math.PI * 1.45),
        makeStd(0x5c534a, { roughness: 0.82, side: THREE.DoubleSide })
      );
      cone.position.y = 0.4;
      cone.rotation.y = Math.PI * 0.28;
      group.add(cone);

      // Magma chamber
      const chamber = new THREE.Mesh(
        new THREE.SphereGeometry(0.68, 24, 20),
        makeStd(0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.65 })
      );
      chamber.scale.set(1.35, 0.56, 0.85);
      chamber.position.set(0, -0.98, 0.22);
      group.add(chamber);

      // Central vent conduit
      const vent = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.22, 2.38, 16),
        makeStd(0xff5500, { emissive: 0xea580c, emissiveIntensity: 0.72 })
      );
      vent.position.set(0, 0.25, 0.16);
      group.add(vent);

      // Glowing lava rim & flow
      const craterLava = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.16, 0.18, 18),
        makeStd(0xfacc15, { emissive: 0xf97316, emissiveIntensity: 0.8 })
      );
      craterLava.position.set(0, 1.4, 0.08);
      group.add(craterLava);

      // Ash puffs rising softly
      const ashPuffs: THREE.Mesh[] = [];
      for (let i = 0; i < 4; i++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(0.24 + i * 0.1, 16, 14),
          makeStd(0x9ca3af, { transparent: true, opacity: 0.68 - i * 0.1, roughness: 0.9 })
        );
        puff.position.set(i * 0.16, 1.85 + i * 0.26, 0);
        guideGroup.add(puff);
        ashPuffs.push(puff);
      }

      defaultCameraPos.set(1.6, 2.1, 5.1);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0.2, 0),
        animate: (elapsed) => {
          ashPuffs.forEach((p, idx) => {
            p.position.y = 1.82 + idx * 0.28 + Math.sin(elapsed * 2 + idx) * 0.05;
          });
        },
      };
    }

    case 'continents': {
      // Relief globe rotating cleanly
      const stand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.98, 0.16, 36),
        makeStd(0xd9e1f8, { roughness: 0.55 })
      );
      stand.position.y = -1.62;
      group.add(stand);

      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1.36, 48, 36),
        makeStd(0xffffff, { map: makeEarthTexture(), roughness: 0.5 })
      );
      earth.castShadow = true;
      group.add(earth);

      const equator = new THREE.Mesh(
        new THREE.TorusGeometry(1.39, 0.022, 12, 72),
        makeStd(0xf2a93b, { roughness: 0.3 })
      );
      equator.rotation.x = Math.PI / 2;
      guideGroup.add(equator);

      defaultCameraPos.set(2.4, 1.4, 4.4);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, -0.05, 0),
        animate: (_elapsed, delta) => {
          earth.rotation.y += delta * 0.26;
        },
      };
    }

    case 'economics':
    default: {
      // Balance Scale showing Supply & Demand equilibrium
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 1.05, 0.2, 32),
        makeStd(0xdce6fa, { roughness: 0.55 })
      );
      base.position.y = -1.05;
      group.add(base);

      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.14, 2.15, 16),
        makeStd(0x505b84, { metalness: 0.55, roughness: 0.28 })
      );
      pillar.position.y = 0.08;
      group.add(pillar);

      const beamGroup = new THREE.Group();
      beamGroup.position.y = 1.06;
      group.add(beamGroup);

      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(3.1, 0.1, 0.16),
        makeStd(0xf2a93b, { metalness: 0.68, roughness: 0.24 })
      );
      beamGroup.add(beam);

      // Left pan: Supply (coins)
      const leftPan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.45, 0.12, 24),
        makeStd(0x0fa3a3, { roughness: 0.36 })
      );
      leftPan.position.set(-1.35, -0.78, 0);
      beamGroup.add(leftPan);
      for (let i = 0; i < 3; i++) {
        const coin = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.28, 0.1, 20),
          makeStd(0xf2a93b, { metalness: 0.65, roughness: 0.25 })
        );
        coin.position.set(-1.35, -0.64 + i * 0.12, 0);
        beamGroup.add(coin);
      }

      // Right pan: Demand (goods cube)
      const rightPan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.45, 0.12, 24),
        makeStd(0x7c5cff, { roughness: 0.36 })
      );
      rightPan.position.set(1.35, -0.78, 0);
      beamGroup.add(rightPan);
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.48, 0.48),
        makeStd(0xee6f57, { roughness: 0.35 })
      );
      box.position.set(1.35, -0.46, 0);
      beamGroup.add(box);

      // Supporting strings
      for (const sx of [-1.35, 1.35]) {
        const rod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, 0.78, 8),
          makeStd(0x505b84)
        );
        rod.position.set(sx, -0.39, 0);
        beamGroup.add(rod);
      }

      defaultCameraPos.set(1.4, 1.4, 5.0);
      return {
        group,
        guideGroup,
        defaultCameraPos,
        target: new THREE.Vector3(0, 0.05, 0),
        animate: (elapsed) => {
          beamGroup.rotation.z = Math.sin(elapsed * 1.4) * 0.085;
        },
      };
    }
  }

  return { group, guideGroup, defaultCameraPos, target };
}
