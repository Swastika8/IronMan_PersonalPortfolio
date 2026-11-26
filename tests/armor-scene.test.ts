import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { createArmorScene } from '../src/three/armorScene';

const graphics = vi.hoisted(() => ({
  render: vi.fn(),
  dispose: vi.fn(),
  forceContextLoss: vi.fn(),
  setSize: vi.fn(),
  reflectionDispose: vi.fn(),
  failEnvironment: false,
}));
vi.mock('three', async (importOriginal) => {
  const three = await importOriginal<typeof import('three')>();
  return {
    ...three,
    WebGLRenderer: class {
      domElement = document.createElement('canvas');
      shadowMap = { enabled: false, type: 0 };
      render = graphics.render;
      dispose = graphics.dispose;
      forceContextLoss = graphics.forceContextLoss;
      setSize = graphics.setSize;
      setPixelRatio() {}
      setClearColor() {}
    },
    PMREMGenerator: class {
      fromScene() {
        if (graphics.failEnvironment) throw new Error('Environment allocation failed');
        return { texture: new three.Texture(), dispose: graphics.reflectionDispose };
      }
      dispose() {}
    },
  };
});

let visibility: (entries: { isIntersecting: boolean }[]) => void;
const frames = new Map<number, FrameRequestCallback>();
let nextFrame = 0;
let hidden = false;
beforeEach(() => {
  vi.clearAllMocks();
  graphics.failEnvironment = false;
  frames.clear();
  hidden = false;
  vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden);
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: typeof visibility) {
        visibility = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    const id = ++nextFrame;
    frames.set(id, callback);
    return id;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('scene lifecycle with a substituted GPU renderer', () => {
  it('releases the renderer if studio-reflection initialization fails', () => {
    const host = document.createElement('div');
    graphics.failEnvironment = true;
    expect(() => createArmorScene(host, vi.fn(), vi.fn())).toThrow('Environment allocation failed');
    expect(host.childElementCount).toBe(0);
    expect(graphics.dispose).toHaveBeenCalledOnce();
    expect(graphics.forceContextLoss).toHaveBeenCalledOnce();
  });
  it('suspends animation offscreen and in hidden tabs, then disposes the canvas', () => {
    const host = document.createElement('div');
    Object.defineProperty(host, 'clientWidth', { value: 400 });
    Object.defineProperty(host, 'clientHeight', { value: 600 });
    const scene = createArmorScene(host, vi.fn(), vi.fn());
    expect(host.querySelector('canvas')).not.toBeNull();
    expect(graphics.setSize).toHaveBeenCalledWith(400, 600);
    expect(frames.size).toBe(0);
    scene.setSpinning(true);
    expect(frames.size).toBe(1);
    const [id, callback] = [...frames][0];
    frames.delete(id);
    callback(100);
    expect(frames.size).toBe(1);
    visibility([{ isIntersecting: false }]);
    expect(frames.size).toBe(0);
    visibility([{ isIntersecting: true }]);
    expect(frames.size).toBe(1);
    hidden = true;
    document.dispatchEvent(new Event('visibilitychange'));
    expect(frames.size).toBe(0);
    hidden = false;
    document.dispatchEvent(new Event('visibilitychange'));
    expect(frames.size).toBe(1);
    scene.setSpinning(false);
    expect(frames.size).toBe(0);
    scene.dispose();
    scene.dispose();
    expect(host.childElementCount).toBe(0);
    expect(graphics.dispose).toHaveBeenCalledOnce();
    expect(graphics.forceContextLoss).toHaveBeenCalledOnce();
    expect(graphics.reflectionDispose).toHaveBeenCalledOnce();
    document.dispatchEvent(new Event('visibilitychange'));
    expect(frames.size).toBe(0);
  });

  it('stops a lost context and notifies the view to show its fallback', () => {
    const host = document.createElement('div');
    const lost = vi.fn();
    const scene = createArmorScene(host, vi.fn(), lost);
    scene.setSpinning(true);
    const event = new Event('webglcontextlost', { cancelable: true });
    host.querySelector('canvas')!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(lost).toHaveBeenCalledOnce();
    expect(frames.size).toBe(0);
    const draws = graphics.render.mock.calls.length;
    scene.rotate(1);
    expect(graphics.render).toHaveBeenCalledTimes(draws);
    scene.dispose();
  });
});
