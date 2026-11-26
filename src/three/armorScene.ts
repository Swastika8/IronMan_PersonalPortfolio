import {
  ACESFilmicToneMapping,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PCFSoftShadowMap,
  PMREMGenerator,
  PointLight,
  Scene,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
  type WebGLRenderTarget,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createIronMan, disposeObject } from './createIronMan';

export interface ArmorScene {
  setSpinning(value: boolean): void;
  setBlueprint(value: boolean): void;
  rotate(radians: number): void;
  reset(): void;
  dispose(): void;
}

/** Loaded only when the home-page armor display comes into view. */
export function createArmorScene(
  host: HTMLDivElement,
  onInteract: () => void,
  onContextLost: () => void,
): ArmorScene {
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const scene = new Scene();
  // Generated studio reflections: no HDR file, network request, or external texture.
  const studio = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  let reflectionMap: WebGLRenderTarget;
  try {
    reflectionMap = pmrem.fromScene(studio, 0.06);
  } catch (error) {
    // A driver may reject environment-map allocation even after accepting a
    // WebGL context. Release it before the React view switches to its poster.
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
    throw error;
  } finally {
    studio.dispose();
    pmrem.dispose();
  }
  scene.environment = reflectionMap.texture;
  scene.environmentIntensity = 0.9;
  const camera = new PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 3.1, 11.8);
  camera.lookAt(0, 2.75, 0);
  scene.add(new HemisphereLight(0xcbeeff, 0x382329, 1.2));
  const key = new DirectionalLight(0xffeedb, 3.5);
  key.position.set(3, 6, 5);
  key.target.position.set(0, 2.5, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 20;
  key.shadow.camera.left = key.shadow.camera.bottom = -4;
  key.shadow.camera.right = key.shadow.camera.top = 4;
  key.shadow.normalBias = 0.025;
  key.shadow.bias = -0.0001;
  scene.add(key.target);
  scene.add(key);
  const fill = new DirectionalLight(0x91eaff, 1.6);
  fill.position.set(-4, 3, 1);
  scene.add(fill);
  const rim = new DirectionalLight(0xffb79c, 3);
  rim.position.set(1, 4, -4);
  scene.add(rim);
  const coreLight = new PointLight(0x64efff, 1.5, 3);
  coreLight.position.set(0, 3.7, 1.2);
  scene.add(coreLight);

  const model = createIronMan();
  model.rotation.y = -0.18;
  scene.add(model);
  const platform = new Group();
  const base = new Mesh(
    new CylinderGeometry(1.36, 1.5, 0.12, 64),
    new MeshStandardMaterial({ color: 0x111c25, metalness: 0.65, roughness: 0.3 }),
  );
  base.position.y = -0.1;
  base.receiveShadow = true;
  platform.add(base);
  for (const radius of [1.22, 1.42]) {
    const ring = new Mesh(
      new TorusGeometry(radius, 0.012, 6, 96),
      new MeshStandardMaterial({ color: 0x8edce2, emissive: 0x54ccdb, emissiveIntensity: 2 }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.025;
    platform.add(ring);
  }
  scene.add(platform);

  let disposed = false;
  let spinning = false;
  let inView = true;
  let lost = false;
  let frame = 0;
  let previous = 0;
  let pointer: { id: number; x: number; y: number; lastX: number; dragging: boolean } | null = null;
  const canDraw = () => !disposed && !lost && inView && !document.hidden;
  const draw = () => {
    if (canDraw()) renderer.render(scene, camera);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
  };
  const tick = (time: number) => {
    frame = 0;
    if (!canDraw() || !spinning || pointer?.dragging) return;
    const delta = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
    previous = time;
    model.rotation.y += delta * 0.32;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    stop();
    draw();
    if (canDraw() && spinning && !pointer?.dragging) frame = requestAnimationFrame(tick);
  };
  const resize = () => {
    const width = Math.max(host.clientWidth, 1);
    const height = Math.max(host.clientHeight, 1);
    camera.aspect = width / height;
    // Fit the entire suit on narrow mobile screens, without changing its proportions.
    camera.position.z = Math.max(11.8, 5.6 / camera.aspect);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    draw();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const observer =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          sync();
        })
      : null;
  observer?.observe(host);
  document.addEventListener('visibilitychange', sync);

  const down = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX,
      dragging: false,
    };
  };
  const move = (event: PointerEvent) => {
    if (!pointer || event.pointerId !== pointer.id) return;
    const dx = event.clientX - pointer.x;
    if (!pointer.dragging) {
      if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(event.clientY - pointer.y)) return;
      pointer.dragging = true;
      canvas.setPointerCapture(event.pointerId);
      spinning = false;
      stop();
      onInteract();
    }
    model.rotation.y += (event.clientX - pointer.lastX) * 0.012;
    pointer.lastX = event.clientX;
    draw();
  };
  const up = (event: PointerEvent) => {
    if (event.pointerId !== pointer?.id) return;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    pointer = null;
    sync();
  };
  const leave = (event: PointerEvent) => {
    if (!pointer?.dragging) up(event);
  };
  const contextLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    stop();
    onContextLost();
  };
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', leave);
  canvas.addEventListener('webglcontextlost', contextLost);
  resize();

  return {
    setSpinning(value) {
      spinning = value;
      sync();
    },
    setBlueprint(value) {
      model.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        for (const material of materials) {
          if (!(material instanceof MeshStandardMaterial)) continue;
          if (!material.userData.originalColor)
            material.userData.originalColor = material.color.clone();
          material.wireframe = value;
          material.color.copy(value ? new Color(0x72dce9) : material.userData.originalColor);
        }
      });
      draw();
    },
    rotate(radians) {
      model.rotation.y += radians;
      draw();
    },
    reset() {
      model.rotation.y = -0.18;
      draw();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      resizeObserver.disconnect();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('webglcontextlost', contextLost);
      disposeObject(scene);
      key.shadow.dispose();
      reflectionMap.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
