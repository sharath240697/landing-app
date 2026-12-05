import { RefObject, useCallback, useEffect, useRef, useState } from 'react';

interface RoadGeometry {
  viewBox: string;
  pathD: string;
}

const INITIAL_GEOMETRY: RoadGeometry = {
  viewBox: '0 0 100 100',
  pathD: '',
};

/**
 * Computes the cubic-Bezier SVG climbing road weaving through milestone stones
 * and updates scroll progress stroke directly on the path DOM node for smooth 60fps scrolling.
 */
export function useClimbingRoad(
  climbRef: RefObject<HTMLDivElement>,
  footRef: RefObject<HTMLDivElement>,
  peakRef: RefObject<HTMLDivElement>,
  donePathRef: RefObject<SVGPathElement>,
): { geometry: RoadGeometry; recalculateRoad: () => void } {
  const [geometry, setGeometry] = useState<RoadGeometry>(INITIAL_GEOMETRY);
  const totalLengthRef = useRef<number>(0);

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia) &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateProgress = useCallback(() => {
    const climbEl = climbRef.current;
    const donePath = donePathRef.current;
    const len = totalLengthRef.current;
    if (!climbEl || !donePath || !len) return;

    if (isReducedMotion()) {
      donePath.style.strokeDashoffset = '0';
      return;
    }

    const rect = climbEl.getBoundingClientRect();
    if (!rect.height) return;
    const t = Math.max(0, Math.min(1, (window.innerHeight * 0.65 - rect.top) / rect.height));
    donePath.style.strokeDashoffset = String(len * (1 - t));
  }, [climbRef, donePathRef]);

  const recalculateRoad = useCallback(() => {
    const climbEl = climbRef.current;
    const footEl = footRef.current;
    const peakEl = peakRef.current;
    const donePath = donePathRef.current;
    if (!climbEl || !footEl || !peakEl) return;

    const r = climbEl.getBoundingClientRect();
    const width = r.width;
    const height = r.height;
    if (!width || !height) return;

    const narrow = window.innerWidth <= 760;
    const stones = Array.from(climbEl.querySelectorAll<HTMLElement>('.stone'));
    const pts: Array<[number, number]> = stones.map((stone) => {
      const box = stone.getBoundingClientRect();
      return [box.left - r.left + box.width / 2, box.top - r.top + box.height / 2];
    });

    const footRect = footEl.getBoundingClientRect();
    const peakRect = peakEl.getBoundingClientRect();
    const x0 = pts[0] ? pts[0][0] : width / 2;
    const xl = pts.length ? pts[pts.length - 1][0] : width / 2;
    const amplitude = narrow ? 34 : 70;

    const allPoints: Array<[number, number]> = [
      [x0, footRect.top - r.top],
      ...pts,
      [xl, peakRect.bottom - r.top],
    ];

    let d = `M${allPoints[0][0]} ${allPoints[0][1]}`;
    for (let k = 1; k < allPoints.length; k++) {
      const [x1, y1] = allPoints[k - 1];
      const [x2, y2] = allPoints[k];
      const dy = y2 - y1;
      if (Math.abs(x2 - x1) > 40) {
        d += ` C${x1} ${y1 + dy * 0.55} ${x2} ${y2 - dy * 0.55} ${x2} ${y2}`;
      } else {
        const dir = k % 2 ? 1 : -1;
        const sx = Math.max(8, Math.min(width - 8, x1 + dir * amplitude));
        d += ` C${sx} ${y1 + dy * 0.1} ${sx} ${y2 - dy * 0.1} ${x2} ${y2}`;
      }
    }

    if (donePath) {
      donePath.setAttribute('d', d);
      const measuredLength = donePath.getTotalLength();
      totalLengthRef.current = measuredLength;
      donePath.style.strokeDasharray = String(measuredLength);
    }

    const nextViewBox = `0 0 ${width} ${height}`;
    setGeometry((prev) =>
      prev.viewBox === nextViewBox && prev.pathD === d
        ? prev
        : { viewBox: nextViewBox, pathD: d },
    );

    updateProgress();
  }, [climbRef, footRef, peakRef, donePathRef, updateProgress]);

  useEffect(() => {
    const climbEl = climbRef.current;
    if (!climbEl) return;

    recalculateRoad();

    const resizeObserver = new ResizeObserver(() => recalculateRoad());
    resizeObserver.observe(climbEl);

    const handleScroll = () => updateProgress();
    const handleResize = () => recalculateRoad();
    const handleToggle = () => recalculateRoad();
    const handleLoad = () => recalculateRoad();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    climbEl.addEventListener('toggle', handleToggle, true);
    climbEl.addEventListener('load', handleLoad, true);

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    motionQuery?.addEventListener('change', handleScroll);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) recalculateRoad();
    });

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      climbEl.removeEventListener('toggle', handleToggle, true);
      climbEl.removeEventListener('load', handleLoad, true);
      motionQuery?.removeEventListener('change', handleScroll);
    };
  }, [climbRef, recalculateRoad, updateProgress]);

  return { geometry, recalculateRoad };
}
