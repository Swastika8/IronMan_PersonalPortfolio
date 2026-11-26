import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, RotateCw, ScanLine } from 'lucide-react';
import { useEffects } from '../hooks/useEffects';
import { ArmorPoster } from './ArmorPoster';
import type { ArmorScene } from '../three/armorScene';

export function IronManStage() {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ArmorScene | null>(null);
  const { effects } = useEffects();
  const [paused, setPaused] = useState(false);
  const [blueprint, setBlueprint] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const spinning = effects && !paused;
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let started = false;
    const start = async () => {
      if (started || cancelled) return;
      started = true;
      try {
        if (!window.WebGL2RenderingContext) throw new Error('WebGL2 unavailable');
        const { createArmorScene } = await import('../three/armorScene');
        if (cancelled) return;
        scene.current = createArmorScene(
          element,
          () => setPaused(true),
          () => setStatus('unavailable'),
        );
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('unavailable');
      }
    };
    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                void start();
                observer?.disconnect();
              }
            },
            { rootMargin: '120px' },
          )
        : null;
    if (observer) observer.observe(element);
    else void start();
    return () => {
      cancelled = true;
      observer?.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);
  useEffect(() => {
    scene.current?.setSpinning(spinning && status === 'ready');
  }, [spinning, status]);
  useEffect(() => {
    scene.current?.setBlueprint(blueprint);
  }, [blueprint, status]);
  const turn = (angle: number) => {
    setPaused(true);
    scene.current?.setSpinning(false);
    scene.current?.rotate(angle);
  };
  const reset = () => {
    setPaused(true);
    scene.current?.setSpinning(false);
    scene.current?.reset();
  };
  return (
    <section className="iron-stage" aria-label="Interactive Iron Man armor display">
      <div className="armor-halo" aria-hidden="true">
        <span />
        <span />
        <i />
      </div>
      <span className="armor-stage-tag">THE ORIGINAL SPARK</span>
      <div
        className="armor-viewport"
        tabIndex={status === 'ready' ? 0 : undefined}
        role="group"
        aria-label="3D Iron Man. Drag horizontally or use left and right arrow keys to rotate; Home resets the view."
        aria-describedby="armor-help"
        onKeyDown={(event) => {
          if (status !== 'ready') return;
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            turn(-Math.PI / 8);
          }
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            turn(Math.PI / 8);
          }
          if (event.key === 'Home') {
            event.preventDefault();
            reset();
          }
        }}
      >
        <div
          ref={host}
          className="armor-canvas"
          style={{ visibility: status === 'ready' ? 'visible' : 'hidden' }}
        />
        {status !== 'ready' && <ArmorPoster />}
      </div>
      <span className="armor-side-label" aria-hidden="true">
        CURIOSITY, GIVEN FORM.
      </span>
      <div className="armor-controls" aria-label="Armor controls">
        <button
          type="button"
          onClick={() => turn(-Math.PI / 8)}
          disabled={status !== 'ready'}
          aria-label="Rotate armor left"
          title="Rotate left"
        >
          <RotateCcw size={17} />
        </button>
        <button
          type="button"
          className="armor-spin"
          onClick={() => setPaused(!paused)}
          disabled={status !== 'ready' || !effects}
          aria-label={spinning ? 'Pause armor rotation' : 'Resume armor rotation'}
          aria-pressed={spinning}
        >
          {spinning ? <Pause size={15} /> : <Play size={15} />}
          <span>{spinning ? 'Pause' : 'Spin'}</span>
        </button>
        <button
          type="button"
          onClick={() => turn(Math.PI / 8)}
          disabled={status !== 'ready'}
          aria-label="Rotate armor right"
          title="Rotate right"
        >
          <RotateCw size={17} />
        </button>
        <span className="armor-control-divider" />
        <button
          type="button"
          onClick={() => setBlueprint(!blueprint)}
          disabled={status !== 'ready'}
          aria-pressed={blueprint}
          aria-label="Blueprint view"
          title="Toggle blueprint view"
        >
          <ScanLine size={17} />
        </button>
        <button type="button" className="armor-reset" onClick={reset} disabled={status !== 'ready'}>
          Reset
        </button>
      </div>
      <p id="armor-help" className="armor-help" role="status">
        {status === 'unavailable'
          ? 'Illustration mode · 3D is unavailable in this browser.'
          : status === 'loading'
            ? 'Preparing the armor display…'
            : !effects
              ? 'Motion off · You can still rotate the armor manually.'
              : 'Drag to explore · Scroll to meet the engineer'}
      </p>
    </section>
  );
}
