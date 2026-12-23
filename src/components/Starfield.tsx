import { useMemo } from 'react';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  dur: string;
  delay: string;
}

export function Starfield() {
  const stars = useMemo<StarSpec[]>(() => {
    const items: StarSpec[] = [];
    // Deterministic pseudo-random layout so hydration/renders never jump
    let seed = 29062005;
    const next = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let i = 0; i < 90; i++) {
      items.push({
        id: i,
        left: `${(next() * 100).toFixed(2)}%`,
        top: `${(next() * 100).toFixed(2)}%`,
        size: Number((1.4 + next() * 2.4).toFixed(1)),
        dur: `${(2.8 + next() * 4.2).toFixed(2)}s`,
        delay: `${(next() * 4).toFixed(2)}s`,
      });
    }
    return items;
  }, []);

  return (
    <div className="starfield" aria-hidden="true">
      <div className="nebula nebula-1" />
      <div className="nebula nebula-2" />
      <div className="nebula nebula-3" />
      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            ['--dur' as string]: s.dur,
            ['--delay' as string]: s.delay,
          }}
        />
      ))}
    </div>
  );
}
