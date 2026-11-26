import {
  Box3,
  BufferGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  Shape,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  type Material,
  type Object3D,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

type Point = readonly [number, number];
type HullLevel = {
  y: number;
  width: number;
  depth: number;
  z?: number;
};

/**
 * Original geometry-built armor study. Front is +Z and the figure stands at Y=0.
 * Materials and geometries belong to the returned object; use disposeObject on
 * unmount. No renderer, animation loop, DOM, textures, or external assets.
 */
export function createIronMan(): Group {
  const root = new Group();
  root.name = 'iron-man';
  const suit = new Group();
  suit.name = 'armor-sculpture';
  root.add(suit);

  const red = new MeshPhysicalMaterial({
    name: 'crimson-enamel',
    color: 0xa81022,
    metalness: 0.79,
    roughness: 0.245,
    clearcoat: 1,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.15,
  });
  const redLight = new MeshPhysicalMaterial({
    name: 'scarlet-plate-edges',
    color: 0xc6212b,
    metalness: 0.76,
    roughness: 0.23,
    clearcoat: 1,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.15,
  });
  const redDark = new MeshPhysicalMaterial({
    name: 'oxblood-under-armor',
    color: 0x5c1020,
    metalness: 0.8,
    roughness: 0.3,
    clearcoat: 0.75,
    clearcoatRoughness: 0.21,
  });
  const gold = new MeshPhysicalMaterial({
    name: 'brushed-gold',
    color: 0xd9ad60,
    metalness: 0.91,
    roughness: 0.285,
    clearcoat: 0.4,
    clearcoatRoughness: 0.24,
    envMapIntensity: 1.15,
  });
  const goldDark = new MeshPhysicalMaterial({
    name: 'recessed-gold',
    color: 0x926c38,
    metalness: 0.89,
    roughness: 0.33,
    clearcoat: 0.25,
  });
  const graphite = new MeshPhysicalMaterial({
    name: 'graphite-joints',
    color: 0x18212c,
    metalness: 0.76,
    roughness: 0.38,
  });
  const cyan = new MeshPhysicalMaterial({
    name: 'cyan-energy',
    color: 0xbdf9ff,
    emissive: 0x40e7ff,
    emissiveIntensity: 2.2,
    metalness: 0.12,
    roughness: 0.2,
    toneMapped: false,
  });
  const whiteCore = new MeshPhysicalMaterial({
    name: 'reactor-white-core',
    color: 0xe8ffff,
    emissive: 0xb5f8ff,
    emissiveIntensity: 2.6,
    metalness: 0.08,
    roughness: 0.22,
    toneMapped: false,
  });

  function mesh(
    parent: Object3D,
    name: string,
    geometry: BufferGeometry,
    material: MeshPhysicalMaterial,
    x = 0,
    y = 0,
    z = 0,
  ): Mesh {
    const part = new Mesh(geometry, material);
    part.name = name;
    part.position.set(x, y, z);
    part.castShadow = true;
    part.receiveShadow = true;
    parent.add(part);
    return part;
  }

  function group(parent: Object3D, name: string, x = 0, y = 0, z = 0): Group {
    const part = new Group();
    part.name = name;
    part.position.set(x, y, z);
    parent.add(part);
    return part;
  }

  // A beveled XY polygon with a real side wall, rather than a flat decal.
  function plate(
    parent: Object3D,
    name: string,
    points: readonly Point[],
    thickness: number,
    material: MeshPhysicalMaterial,
    x = 0,
    y = 0,
    z = 0,
    bevel = 0.025,
    crown = 0,
  ): Mesh {
    const shape = new Shape();
    points.forEach(([px, py], index) => {
      if (index === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    });
    shape.closePath();
    const geometry = new ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 3,
      curveSegments: 1,
      steps: 1,
    });
    geometry.translate(0, 0, -thickness / 2);
    if (crown) {
      geometry.computeBoundingBox();
      const bounds = geometry.boundingBox!;
      const center = (bounds.min.x + bounds.max.x) / 2;
      const radius = (bounds.max.x - bounds.min.x) / 2;
      const positions = geometry.attributes.position;
      for (let index = 0; index < positions.count; index += 1) {
        const u = (positions.getX(index) - center) / radius;
        positions.setZ(index, positions.getZ(index) + crown * Math.max(0, 1 - u * u));
      }
    }
    // Weld the bevels before recalculating normals so the enamel catches broad,
    // continuous highlights. UVs are not needed by these untextured materials.
    geometry.deleteAttribute('normal');
    geometry.deleteAttribute('uv');
    const smooth = mergeVertices(geometry);
    smooth.computeVertexNormals();
    geometry.dispose();
    return mesh(parent, name, smooth, material, x, y, z);
  }

  // Rounded rectangular sections retain hard-surface armor proportions while
  // giving shoulders, limbs, and boots continuous metal-shell highlights.
  // Levels run from the bottom to the top and may offset toward the toe/front.
  function hull(
    parent: Object3D,
    name: string,
    levels: readonly HullLevel[],
    material: MeshPhysicalMaterial,
  ): Mesh {
    const vertices: number[] = [];
    const indices: number[] = [];
    const segments = 32;
    const ring: Point[] = Array.from({ length: segments }, (_, index) => {
      const angle = (index / segments) * Math.PI * 2;
      const x = Math.sin(angle);
      const z = Math.cos(angle);
      return [Math.sign(x) * Math.abs(x) ** 0.65, Math.sign(z) * Math.abs(z) ** 0.65];
    });
    levels.forEach((level, levelIndex) => {
      ring.forEach(([px, pz]) => {
        vertices.push(px * level.width, level.y, pz * level.depth + (level.z ?? 0));
      });
      if (levelIndex === 0) return;
      const lower = (levelIndex - 1) * segments;
      const upper = levelIndex * segments;
      for (let i = 0; i < segments; i += 1) {
        const next = (i + 1) % segments;
        indices.push(lower + i, lower + next, upper + next);
        indices.push(lower + i, upper + next, upper + i);
      }
    });
    const lowerCenter = vertices.length / 3;
    vertices.push(0, levels[0].y, levels[0].z ?? 0);
    const last = levels[levels.length - 1];
    const upperCenter = vertices.length / 3;
    vertices.push(0, last.y, last.z ?? 0);
    for (let i = 0; i < segments; i += 1) {
      const next = (i + 1) % segments;
      indices.push(lowerCenter, next, i);
      const top = (levels.length - 1) * segments;
      indices.push(upperCenter, top + i, top + next);
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return mesh(parent, name, geometry, material);
  }

  function ellipsoid(
    parent: Object3D,
    name: string,
    material: MeshPhysicalMaterial,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
  ): Mesh {
    const part = mesh(parent, name, new SphereGeometry(1, 24, 16), material, x, y, z);
    part.scale.set(sx, sy, sz);
    return part;
  }

  function cylinder(
    parent: Object3D,
    name: string,
    radius: number,
    length: number,
    material: MeshPhysicalMaterial,
    x: number,
    y: number,
    z: number,
    axis: 'x' | 'y' | 'z' = 'y',
    segments = 24,
  ): Mesh {
    const part = mesh(
      parent,
      name,
      new CylinderGeometry(radius, radius, length, segments, 1),
      material,
      x,
      y,
      z,
    );
    if (axis === 'x') part.rotation.z = Math.PI / 2;
    if (axis === 'z') part.rotation.x = Math.PI / 2;
    return part;
  }

  function box(
    parent: Object3D,
    name: string,
    material: MeshPhysicalMaterial,
    width: number,
    height: number,
    depth: number,
    x: number,
    y: number,
    z: number,
  ): Mesh {
    const radius = Math.min(width, height, depth) * 0.18;
    return mesh(
      parent,
      name,
      new RoundedBoxGeometry(width, height, depth, 2, radius),
      material,
      x,
      y,
      z,
    );
  }

  const helmet = group(suit, 'helmet', 0, 5.08);
  helmet.scale.setScalar(0.94);
  const helmetShell = mesh(helmet, 'red-cranial-shell', new SphereGeometry(1, 40, 24), red);
  helmetShell.scale.set(0.355, 0.414, 0.335);
  plate(
    helmet,
    'gold-faceplate',
    [
      [-0.222, 0.3],
      [0.222, 0.3],
      [0.276, 0.136],
      [0.255, -0.093],
      [0.154, -0.311],
      [-0.154, -0.311],
      [-0.255, -0.093],
      [-0.276, 0.136],
    ],
    0.059,
    gold,
    0,
    0,
    0.306,
    0.016,
  );
  plate(
    helmet,
    'forehead-crown',
    [
      [-0.3, 0.2],
      [-0.25, 0.349],
      [-0.12, 0.396],
      [0.12, 0.396],
      [0.25, 0.349],
      [0.3, 0.2],
      [0.236, 0.244],
      [0.203, 0.316],
      [-0.203, 0.316],
      [-0.236, 0.244],
    ],
    0.038,
    redLight,
    0,
    0,
    0.249,
    0.012,
  );
  for (const side of [-1, 1] as const) {
    const eyePoints: Point[] = [
      [side * 0.239, 0.087],
      [side * 0.054, 0.064],
      [side * 0.061, 0.008],
      [side * 0.219, 0.037],
    ];
    plate(
      helmet,
      `${side < 0 ? 'right' : 'left'}-eye-socket`,
      eyePoints,
      0.014,
      graphite,
      0,
      0,
      0.35,
      0.005,
    );
    const eye = eyePoints.map(([x, y]) => [x * 0.92, 0.049 + (y - 0.049) * 0.55] as const);
    plate(
      helmet,
      `${side < 0 ? 'right' : 'left'}-glowing-eye`,
      eye,
      0.012,
      cyan,
      side * 0.009,
      0,
      0.365,
      0.003,
    );
    plate(
      helmet,
      `${side < 0 ? 'right' : 'left'}-cheek-facet`,
      [
        [side * 0.25, -0.04],
        [side * 0.136, -0.123],
        [side * 0.135, -0.277],
        [side * 0.203, -0.185],
      ],
      0.02,
      goldDark,
      0,
      0,
      0.337,
      0.006,
    );
    cylinder(
      helmet,
      `${side < 0 ? 'right' : 'left'}-ear-mechanism`,
      0.132,
      0.043,
      goldDark,
      side * 0.342,
      0.016,
      -0.014,
      'x',
      10,
    );
    plate(
      helmet,
      `${side < 0 ? 'right' : 'left'}-temple-rail`,
      [
        [-0.047, 0.17],
        [0.047, 0.11],
        [0.047, -0.18],
        [-0.04, -0.223],
      ],
      0.035,
      redLight,
      side * 0.304,
      -0.025,
      0.19,
      0.009,
    );
  }
  plate(
    helmet,
    'nose-bridge',
    [
      [-0.044, 0.075],
      [0.044, 0.075],
      [0.061, -0.109],
      [0, -0.14],
      [-0.061, -0.109],
    ],
    0.035,
    gold,
    0,
    0,
    0.352,
    0.005,
  );
  plate(
    helmet,
    'mouth-recess',
    [
      [-0.107, 0.015],
      [0.107, 0.015],
      [0.083, -0.009],
      [-0.083, -0.009],
    ],
    0.008,
    graphite,
    0,
    -0.204,
    0.35,
    0.002,
  );
  plate(
    helmet,
    'chin-facet',
    [
      [-0.111, 0.057],
      [0.111, 0.057],
      [0.078, -0.037],
      [-0.078, -0.037],
    ],
    0.028,
    goldDark,
    0,
    -0.28,
    0.304,
    0.008,
  );
  const nape = plate(
    helmet,
    'rear-helmet-spine',
    [
      [-0.083, 0.235],
      [0.083, 0.235],
      [0.109, -0.192],
      [-0.109, -0.192],
    ],
    0.025,
    redDark,
    0,
    -0.02,
    -0.315,
    0.009,
  );
  nape.rotation.y = Math.PI;

  cylinder(suit, 'neck-flex-joint', 0.218, 0.28, graphite, 0, 4.65, 0, 'y', 12);
  cylinder(suit, 'gold-collar', 0.292, 0.112, goldDark, 0, 4.545, 0, 'y', 10);
  const torso = group(suit, 'torso');
  hull(
    torso,
    'torso-under-armor',
    [
      { y: 3.1, width: 0.39, depth: 0.275 },
      { y: 3.57, width: 0.485, depth: 0.29 },
      { y: 4.19, width: 0.715, depth: 0.325 },
      { y: 4.49, width: 0.64, depth: 0.285 },
    ],
    redDark,
  );

  for (const side of [-1, 1] as const) {
    const prefix = side < 0 ? 'right' : 'left';
    const mirror = (points: readonly Point[]): Point[] => points.map(([x, y]) => [x * side, y]);
    plate(
      torso,
      `${prefix}-pectoral`,
      mirror([
        [0.115, 0.235],
        [0.285, 0.394],
        [0.68, 0.302],
        [0.693, 0.035],
        [0.443, -0.157],
        [0.172, -0.091],
      ]),
      0.106,
      red,
      0,
      4.13,
      0.351,
      0.033,
      0.045,
    );
    plate(
      torso,
      `${prefix}-clavicle`,
      mirror([
        [0.181, 0.015],
        [0.3, 0.115],
        [0.68, 0.063],
        [0.563, -0.037],
        [0.327, -0.03],
      ]),
      0.044,
      gold,
      0,
      4.47,
      0.268,
      0.017,
    );
    const oblique = plate(
      torso,
      `${prefix}-gold-oblique`,
      [
        [-0.078, 0.281],
        [0.064, 0.203],
        [0.075, -0.238],
        [-0.054, -0.303],
      ],
      0.065,
      goldDark,
      side * 0.451,
      3.56,
      0.249,
      0.017,
    );
    oblique.rotation.y = side * 0.4;
    plate(
      torso,
      `${prefix}-rib-cut`,
      mirror([
        [0.49, 0.083],
        [0.63, 0.16],
        [0.564, -0.109],
        [0.449, -0.2],
      ]),
      0.067,
      redLight,
      0,
      3.905,
      0.255,
      0.018,
    );
  }
  const reactor = group(torso, 'arc-reactor', 0, 4.145, 0.431);
  cylinder(reactor, 'reactor-machined-housing', 0.226, 0.067, graphite, 0, 0, 0, 'z', 32);
  mesh(reactor, 'reactor-gold-ring', new TorusGeometry(0.19, 0.024, 8, 32), gold, 0, 0, 0.042);
  cylinder(reactor, 'reactor-cyan-lens', 0.161, 0.019, cyan, 0, 0, 0.052, 'z', 32);
  cylinder(reactor, 'reactor-luminous-core', 0.116, 0.022, whiteCore, 0, 0, 0.065, 'z', 32);
  for (let index = 0; index < 3; index += 1) {
    const angle = (index * Math.PI * 2) / 3 + Math.PI / 2;
    const lug = box(
      reactor,
      `reactor-retaining-lug-${index + 1}`,
      goldDark,
      0.024,
      0.056,
      0.026,
      Math.cos(angle) * 0.187,
      Math.sin(angle) * 0.187,
      0.063,
    );
    lug.rotation.z = angle - Math.PI / 2;
  }

  for (let index = 0; index < 3; index += 1) {
    const halfWidth = 0.475 - index * 0.053;
    plate(
      torso,
      `abdominal-segment-${index + 1}`,
      [
        [-halfWidth, 0.097],
        [-0.16, 0.153],
        [0, 0.106],
        [0.16, 0.153],
        [halfWidth, 0.097],
        [halfWidth * 0.82, -0.111],
        [0, -0.152],
        [-halfWidth * 0.82, -0.111],
      ],
      0.073,
      index === 1 ? redLight : red,
      0,
      3.78 - index * 0.225,
      0.304 - index * 0.017,
      0.021,
      0.025,
    );
  }

  const back = group(torso, 'back-armor');
  const backPlate = plate(
    back,
    'scapular-shell',
    [
      [-0.61, 0.32],
      [-0.24, 0.403],
      [0.24, 0.403],
      [0.61, 0.32],
      [0.579, -0.141],
      [0.328, -0.326],
      [-0.328, -0.326],
      [-0.579, -0.141],
    ],
    0.079,
    red,
    0,
    4.12,
    -0.319,
    0.026,
  );
  backPlate.rotation.y = Math.PI;
  box(back, 'gold-spinal-channel', goldDark, 0.151, 0.59, 0.047, 0, 4.13, -0.383);
  for (const side of [-1, 1] as const) {
    const vent = plate(
      back,
      `${side < 0 ? 'right' : 'left'}-scapular-vent`,
      [
        [-0.106, 0.142],
        [0.106, 0.092],
        [0.091, -0.134],
        [-0.09, -0.09],
      ],
      0.028,
      graphite,
      side * 0.36,
      4.255,
      -0.376,
      0.009,
    );
    vent.rotation.y = Math.PI;
    for (let index = 0; index < 3; index += 1) {
      box(
        back,
        `vent-fin-${side}-${index}`,
        redLight,
        0.177,
        0.022,
        0.024,
        side * 0.36,
        4.18 + index * 0.069,
        -0.403,
      );
    }
  }
  for (let index = 0; index < 2; index += 1) {
    const lumbar = plate(
      back,
      `lumbar-plate-${index + 1}`,
      [
        [-0.37, 0.09],
        [0.37, 0.09],
        [0.305, -0.092],
        [-0.305, -0.092],
      ],
      0.06,
      redDark,
      0,
      3.67 - index * 0.23,
      -0.293,
      0.019,
    );
    lumbar.rotation.y = Math.PI;
  }

  const pelvis = group(suit, 'pelvis');
  hull(
    pelvis,
    'hip-shell',
    [
      { y: 2.69, width: 0.36, depth: 0.245 },
      { y: 2.91, width: 0.53, depth: 0.276 },
      { y: 3.19, width: 0.405, depth: 0.264 },
    ],
    redDark,
  );
  plate(
    pelvis,
    'central-hip-plate',
    [
      [-0.29, 0.2],
      [0.29, 0.2],
      [0.227, -0.041],
      [0.109, -0.229],
      [-0.109, -0.229],
      [-0.227, -0.041],
    ],
    0.092,
    red,
    0,
    2.946,
    0.291,
    0.025,
  );
  plate(
    pelvis,
    'belt-keystone',
    [
      [-0.131, 0.065],
      [0.131, 0.065],
      [0.1, -0.055],
      [-0.1, -0.055],
    ],
    0.037,
    goldDark,
    0,
    3.126,
    0.32,
    0.013,
  );
  for (const side of [-1, 1] as const) {
    plate(
      pelvis,
      `hip-flare-${side}`,
      [
        [-0.113, 0.12],
        [0.092, 0.175],
        [0.14, -0.108],
        [-0.075, -0.137],
      ],
      0.132,
      redLight,
      side * 0.402,
      2.98,
      0.145,
      0.021,
    );
  }

  for (const side of [-1, 1] as const) {
    const prefix = side < 0 ? 'right' : 'left';
    const arm = group(suit, `${prefix}-arm`, side * 0.867, 4.375, 0);
    arm.rotation.z = side * 0.155;
    cylinder(arm, `${prefix}-shoulder-joint`, 0.233, 0.4, graphite, 0, -0.093, 0, 'x');
    ellipsoid(
      arm,
      `${prefix}-pauldron-volume`,
      redDark,
      0.021 * side,
      -0.005,
      0,
      0.375,
      0.318,
      0.343,
    );
    plate(
      arm,
      `${prefix}-pauldron`,
      [
        [-0.315, -0.095],
        [-0.297, 0.164],
        [-0.111, 0.29],
        [0.169, 0.26],
        [0.337, 0.046],
        [0.282, -0.216],
        [-0.228, -0.224],
      ],
      0.23,
      red,
      0,
      0,
      0.122,
      0.037,
      0.04,
    );
    plate(
      arm,
      `${prefix}-shoulder-gold-inlay`,
      [
        [-0.221, 0.073],
        [-0.094, 0.166],
        [0.144, 0.139],
        [0.227, 0.026],
        [0.112, 0.04],
        [-0.099, 0.08],
      ],
      0.028,
      gold,
      0,
      0.025,
      0.277,
      0.012,
    );
    hull(
      arm,
      `${prefix}-upper-arm-armor`,
      [
        { y: -0.928, width: 0.181, depth: 0.172 },
        { y: -0.666, width: 0.229, depth: 0.211 },
        { y: -0.282, width: 0.231, depth: 0.215 },
      ],
      red,
    );
    plate(
      arm,
      `${prefix}-bicep-gold-panel`,
      [
        [-0.13, 0.267],
        [0.13, 0.267],
        [0.15, 0.057],
        [0.099, -0.262],
        [-0.099, -0.262],
        [-0.15, 0.057],
      ],
      0.036,
      gold,
      0,
      -0.6,
      0.213,
      0.019,
    );
    cylinder(arm, `${prefix}-elbow-hinge`, 0.185, 0.394, graphite, 0, -1.015, 0, 'x');
    cylinder(
      arm,
      `${prefix}-elbow-hinge-cap`,
      0.112,
      0.028,
      goldDark,
      side * 0.208,
      -1.015,
      0,
      'x',
      10,
    );
    hull(
      arm,
      `${prefix}-forearm-gauntlet`,
      [
        { y: -1.73, width: 0.146, depth: 0.145 },
        { y: -1.46, width: 0.241, depth: 0.224 },
        { y: -1.151, width: 0.204, depth: 0.181 },
      ],
      red,
    );
    plate(
      arm,
      `${prefix}-forearm-inset`,
      [
        [-0.1, 0.26],
        [0.1, 0.26],
        [0.135, 0.057],
        [0.072, -0.258],
        [-0.072, -0.258],
        [-0.135, 0.057],
      ],
      0.041,
      gold,
      0,
      -1.451,
      0.218,
      0.018,
    );
    plate(
      arm,
      `${prefix}-gauntlet-ridge`,
      [
        [-0.067, 0.176],
        [0.067, 0.176],
        [0.087, -0.078],
        [0, -0.165],
        [-0.087, -0.078],
      ],
      0.055,
      redLight,
      0,
      -1.474,
      -0.21,
      0.016,
    ).rotation.y = Math.PI;
    cylinder(arm, `${prefix}-wrist-joint`, 0.123, 0.163, graphite, 0, -1.776, 0);
    const hand = group(arm, `${prefix}-hand`, 0, -1.837, 0.035);
    hull(
      hand,
      `${prefix}-palm-armor`,
      [
        { y: -0.215, width: 0.151, depth: 0.106 },
        { y: -0.049, width: 0.165, depth: 0.131 },
        { y: 0.041, width: 0.134, depth: 0.103 },
      ],
      redLight,
    );
    cylinder(
      hand,
      `${prefix}-palm-repulsor-rim`,
      0.085,
      0.018,
      goldDark,
      0,
      -0.083,
      0.138,
      'z',
      16,
    );
    cylinder(hand, `${prefix}-palm-repulsor`, 0.059, 0.021, cyan, 0, -0.083, 0.151, 'z', 16);
    for (let finger = 0; finger < 4; finger += 1) {
      const digit = group(
        hand,
        `${prefix}-finger-${finger + 1}`,
        (finger - 1.5) * 0.076,
        -0.213,
        0.025,
      );
      const length = [0.92, 1, 0.96, 0.8][finger];
      digit.rotation.x = -0.16;
      for (let segment = 0; segment < 3; segment += 1) {
        box(
          digit,
          `${prefix}-finger-${finger + 1}-plate-${segment + 1}`,
          red,
          0.06 - segment * 0.004,
          0.065 * length,
          0.095 - segment * 0.012,
          0,
          -(0.035 + segment * 0.077) * length,
          segment * 0.013,
        );
        if (segment < 2) {
          cylinder(
            digit,
            `${prefix}-finger-${finger + 1}-hinge-${segment + 1}`,
            0.026,
            0.049,
            graphite,
            0,
            -(0.075 + segment * 0.077) * length,
            segment * 0.013,
            'x',
            12,
          );
        }
      }
    }
    const thumb = group(hand, `${prefix}-thumb`, -side * 0.183, -0.11, 0.028);
    thumb.rotation.z = -side * 0.43;
    box(thumb, `${prefix}-thumb-proximal`, red, 0.092, 0.105, 0.12, 0, 0, 0);
    cylinder(thumb, `${prefix}-thumb-hinge`, 0.034, 0.076, graphite, 0, -0.067, 0, 'x', 12);
    box(thumb, `${prefix}-thumb-tip`, redLight, 0.077, 0.086, 0.102, 0, -0.116, 0.018);
    const backHand = plate(
      hand,
      `${prefix}-backhand-inlay`,
      [
        [-0.101, 0.085],
        [0.101, 0.085],
        [0.117, -0.073],
        [0, -0.123],
        [-0.117, -0.073],
      ],
      0.02,
      goldDark,
      0,
      -0.066,
      -0.123,
      0.009,
    );
    backHand.rotation.y = Math.PI;
  }

  for (const side of [-1, 1] as const) {
    const prefix = side < 0 ? 'right' : 'left';
    const leg = group(suit, `${prefix}-leg`, side * 0.351, 2.8, 0);
    leg.rotation.z = side * 0.025;
    ellipsoid(leg, `${prefix}-hip-joint`, graphite, 0, -0.062, 0, 0.222, 0.236, 0.233);
    hull(
      leg,
      `${prefix}-thigh-armor`,
      [
        { y: -1.005, width: 0.205, depth: 0.192 },
        { y: -0.711, width: 0.251, depth: 0.238 },
        { y: -0.19, width: 0.281, depth: 0.259 },
        { y: -0.045, width: 0.223, depth: 0.211 },
      ],
      red,
    );
    plate(
      leg,
      `${prefix}-gold-thigh-plate`,
      [
        [-0.172, 0.393],
        [0.172, 0.393],
        [0.199, 0.124],
        [0.132, -0.368],
        [0, -0.425],
        [-0.132, -0.368],
        [-0.199, 0.124],
      ],
      0.047,
      gold,
      0,
      -0.529,
      0.245,
      0.022,
    );
    const thighRear = plate(
      leg,
      `${prefix}-rear-thigh-channel`,
      [
        [-0.092, 0.274],
        [0.092, 0.274],
        [0.073, -0.288],
        [-0.073, -0.288],
      ],
      0.031,
      goldDark,
      0,
      -0.546,
      -0.231,
      0.012,
    );
    thighRear.rotation.y = Math.PI;
    cylinder(leg, `${prefix}-knee-flex-joint`, 0.179, 0.388, graphite, 0, -1.106, 0, 'x');
    plate(
      leg,
      `${prefix}-knee-shield`,
      [
        [-0.173, 0.171],
        [0.173, 0.171],
        [0.218, -0.015],
        [0, -0.219],
        [-0.218, -0.015],
      ],
      0.111,
      redLight,
      0,
      -1.109,
      0.216,
      0.026,
    );
    plate(
      leg,
      `${prefix}-knee-inlay`,
      [
        [-0.112, 0.035],
        [0.112, 0.035],
        [0, -0.078],
      ],
      0.019,
      goldDark,
      0,
      -1.083,
      0.307,
      0.008,
    );
    hull(
      leg,
      `${prefix}-shin-armor`,
      [
        { y: -2.386, width: 0.183, depth: 0.193 },
        { y: -2.092, width: 0.219, depth: 0.221 },
        { y: -1.483, width: 0.247, depth: 0.234 },
        { y: -1.272, width: 0.194, depth: 0.189 },
      ],
      red,
    );
    plate(
      leg,
      `${prefix}-shin-gold-inset`,
      [
        [-0.131, 0.427],
        [0.131, 0.427],
        [0.154, 0.236],
        [0.096, -0.412],
        [0, -0.487],
        [-0.096, -0.412],
        [-0.154, 0.236],
      ],
      0.044,
      gold,
      0,
      -1.847,
      0.234,
      0.02,
    );
    plate(
      leg,
      `${prefix}-calf-ridge`,
      [
        [-0.071, 0.344],
        [0.071, 0.344],
        [0.119, 0.138],
        [0.073, -0.323],
        [-0.073, -0.323],
        [-0.119, 0.138],
      ],
      0.05,
      redLight,
      0,
      -1.854,
      -0.214,
      0.014,
    ).rotation.y = Math.PI;
    cylinder(leg, `${prefix}-ankle-ring`, 0.188, 0.107, goldDark, 0, -2.361, 0.023);
    const boot = group(leg, `${prefix}-boot`);
    box(boot, `${prefix}-boot-sole`, graphite, 0.507, 0.088, 0.795, 0, -2.733, 0.17);
    hull(
      boot,
      `${prefix}-boot-armor`,
      [
        { y: -2.719, width: 0.247, depth: 0.368, z: 0.173 },
        { y: -2.58, width: 0.253, depth: 0.397, z: 0.192 },
        { y: -2.389, width: 0.189, depth: 0.225, z: 0.06 },
      ],
      red,
    );
    plate(
      boot,
      `${prefix}-toe-cap`,
      [
        [-0.194, 0.064],
        [0.194, 0.064],
        [0.208, -0.052],
        [-0.208, -0.052],
      ],
      0.029,
      redLight,
      0,
      -2.623,
      0.572,
      0.014,
    );
    const heel = plate(
      boot,
      `${prefix}-heel-inlay`,
      [
        [-0.116, 0.07],
        [0.116, 0.07],
        [0.133, -0.058],
        [-0.133, -0.058],
      ],
      0.023,
      goldDark,
      0,
      -2.583,
      -0.205,
      0.01,
    );
    heel.rotation.y = Math.PI;
  }

  // Normalize without giving the caller a transformed root. This also accounts
  // for the small standing-angle and bevel extensions on the two boot soles.
  suit.updateMatrixWorld(true);
  const bounds = new Box3().setFromObject(suit);
  const size = bounds.getSize(new Vector3());
  const center = bounds.getCenter(new Vector3());
  const scale = 5.5 / size.y;
  suit.scale.setScalar(scale);
  suit.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
  root.updateMatrixWorld(true);
  return root;
}

/** Dispose shared resources once; the caller owns removing the root from scene. */
export function disposeObject(root: Object3D): void {
  const geometries = new Set<BufferGeometry>();
  const materials = new Set<Material>();
  root.traverse((object) => {
    const renderable = object as Object3D & {
      geometry?: BufferGeometry;
      material?: Material | Material[];
    };
    if (renderable.geometry) geometries.add(renderable.geometry);
    if (Array.isArray(renderable.material)) {
      renderable.material.forEach((material) => materials.add(material));
    } else if (renderable.material) {
      materials.add(renderable.material);
    }
  });
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}
