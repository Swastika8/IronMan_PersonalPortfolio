import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Box3, Mesh, Vector3 } from 'three';
import { IronManStage } from '../src/components/IronManStage';
import { EffectsContext } from '../src/hooks/useEffects';
import { createIronMan, disposeObject } from '../src/three/createIronMan';

const sceneMock = vi.hoisted(() => ({
  setSpinning: vi.fn(),
  setBlueprint: vi.fn(),
  rotate: vi.fn(),
  reset: vi.fn(),
  dispose: vi.fn(),
  interact: () => {},
  lost: () => {},
}));
vi.mock('../src/three/armorScene', () => ({
  createArmorScene: vi.fn((_host, interact: () => void, lost: () => void) => {
    sceneMock.interact = interact;
    sceneMock.lost = lost;
    return sceneMock;
  }),
}));

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal('WebGL2RenderingContext', class {});
});
afterEach(() => vi.unstubAllGlobals());

const stage = (effects = true) => (
  <EffectsContext.Provider value={{ effects, toggle: () => {} }}>
    <IronManStage />
  </EffectsContext.Provider>
);

describe('armor display controls without a browser or GPU', () => {
  it('supports pause, manual rotation, reset, and blueprint controls', async () => {
    render(stage());
    const pause = await screen.findByRole('button', { name: 'Pause armor rotation' });
    await waitFor(() => expect(pause).toBeEnabled());
    expect(sceneMock.setSpinning).toHaveBeenLastCalledWith(true);
    fireEvent.click(pause);
    expect(sceneMock.setSpinning).toHaveBeenLastCalledWith(false);
    fireEvent.click(screen.getByRole('button', { name: 'Rotate armor right' }));
    expect(sceneMock.rotate).toHaveBeenLastCalledWith(Math.PI / 8);
    fireEvent.click(screen.getByRole('button', { name: 'Blueprint view' }));
    expect(sceneMock.setBlueprint).toHaveBeenLastCalledWith(true);
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(sceneMock.reset).toHaveBeenCalledOnce();
    const viewport = screen.getByRole('group', { name: /^3D Iron Man/ });
    fireEvent.keyDown(viewport, { key: 'ArrowLeft' });
    expect(sceneMock.rotate).toHaveBeenLastCalledWith(-Math.PI / 8);
    fireEvent.keyDown(viewport, { key: 'Home' });
    expect(sceneMock.reset).toHaveBeenCalledTimes(2);
  });

  it('honors motion preference changes while preserving manual inspection', async () => {
    const result = render(stage());
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Rotate armor left' })).toBeEnabled(),
    );
    result.rerender(stage(false));
    expect(sceneMock.setSpinning).toHaveBeenLastCalledWith(false);
    expect(screen.getByRole('button', { name: 'Resume armor rotation' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Rotate armor left' }));
    expect(sceneMock.rotate).toHaveBeenLastCalledWith(-Math.PI / 8);
    expect(screen.getByRole('status')).toHaveTextContent('Motion off');
  });

  it('pauses after dragging and restores the illustration after context loss', async () => {
    const result = render(stage());
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Rotate armor left' })).toBeEnabled(),
    );
    act(() => sceneMock.interact());
    expect(sceneMock.setSpinning).toHaveBeenLastCalledWith(false);
    act(() => sceneMock.lost());
    expect(screen.getByRole('img', { name: /Stylized red and gold/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Rotate armor left' })).toBeDisabled();
    result.unmount();
    expect(sceneMock.dispose).toHaveBeenCalledOnce();
  });

  it('keeps a meaningful illustration when WebGL2 is unavailable', async () => {
    vi.stubGlobal('WebGL2RenderingContext', undefined);
    render(stage());
    expect(await screen.findByText(/Illustration mode/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Stylized red and gold/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Blueprint view' })).toBeDisabled();
    expect(sceneMock.setSpinning).not.toHaveBeenCalled();
  });
});

describe('real armor geometry (CPU only)', () => {
  it('is grounded, centered, finite, bounded in complexity, and releases shared resources once', () => {
    const model = createIronMan();
    const bounds = new Box3().setFromObject(model);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    expect(size.y).toBeCloseTo(5.5, 5);
    expect(bounds.min.y).toBeCloseTo(0, 5);
    expect(center.x).toBeCloseTo(0, 5);
    expect(center.z).toBeCloseTo(0, 5);
    expect(size.x).toBeLessThan(3.2);
    for (const name of ['helmet', 'arc-reactor', 'left-arm', 'right-arm'])
      expect(model.getObjectByName(name)).toBeDefined();
    let triangles = 0;
    const geometries = new Set<Mesh['geometry']>();
    const materials = new Set();
    const disposed: ReturnType<typeof vi.fn>[] = [];
    model.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      const geometry = object.geometry;
      triangles += (geometry.index?.count ?? geometry.attributes.position.count) / 3;
      expect(Array.from(geometry.attributes.position.array).every(Number.isFinite)).toBe(true);
      if (!geometries.has(geometry)) {
        const dispose = vi.fn();
        geometry.addEventListener('dispose', dispose);
        disposed.push(dispose);
        geometries.add(geometry);
      }
      for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
        if (materials.has(material)) continue;
        const dispose = vi.fn();
        material.addEventListener('dispose', dispose);
        disposed.push(dispose);
        materials.add(material);
      }
    });
    expect(triangles).toBeGreaterThan(1000);
    expect(triangles).toBeLessThan(120000);
    disposeObject(model);
    disposed.forEach((dispose) => expect(dispose).toHaveBeenCalledOnce());
  });
});
