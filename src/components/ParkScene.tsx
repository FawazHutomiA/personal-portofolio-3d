'use client';

import { memo, useMemo } from 'react';
import { buildPark, type Shape } from '@/lib/park';

const BURSTS = [
  { x: 760, y: 360, c: '#FF4F8B', d: '0s' },
  { x: 850, y: 330, c: '#FFC93C', d: '-1.2s' },
  { x: 805, y: 280, c: '#2EC4B6', d: '-2.4s' },
];
const PARTY = [
  { x: 560, y: 560, c: '#FF4F8B', d: '0s' },
  { x: 700, y: 620, c: '#FFC93C', d: '-3s' },
  { x: 420, y: 520, c: '#7B5CFF', d: '-6s' },
  { x: 900, y: 640, c: '#2EC4B6', d: '-9s' },
  { x: 1100, y: 560, c: '#FF8A3D', d: '-11s' },
];

function Layer({ shapes }: { shapes: Shape[] }) {
  return (
    <>
      {shapes.map((s, i) =>
        s.kind === 'poly' ? (
          <polygon key={i} points={s.pts} fill={s.fill} className={s.cls} style={s.d ? { animationDelay: s.d } : undefined} />
        ) : (
          <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={s.fill} className={s.cls} style={s.d ? { animationDelay: s.d } : undefined} />
        ),
      )}
    </>
  );
}

function ParkSceneInner({ night, accent, gateText }: { night: boolean; accent: string; gateText: string }) {
  const sc = useMemo(() => buildPark(night, accent), [night, accent]);
  const rim = night ? '#E9DDFF' : '#FFFFFF';
  const bulb = night ? '#FFE48A' : '#FFD866';

  return (
    <svg className="park-svg" viewBox="0 0 1400 900" width="100%" height="100%" aria-hidden="true">
      <g className="park">
        <Layer shapes={sc.L0} />

        {/* Ferris wheel */}
        <g transform={`translate(${sc.hub.x} ${sc.hub.y})`}>
          <g className="spin">
            <circle r={84} fill="none" stroke={rim} strokeWidth={6} />
            <circle r={64} fill="none" stroke={rim} strokeWidth={2} opacity={0.55} />
            {sc.spokes.map((k, i) => (
              <line key={i} x1={0} y1={0} x2={k.x} y2={k.y} stroke={rim} strokeWidth={2.5} />
            ))}
            {sc.gondolas.map((g, i) => (
              <rect key={i} x={g.x} y={g.y} width={18} height={15} rx={5} fill={g.c} stroke="#fff" strokeWidth={2} />
            ))}
            {sc.bulbs.map((b, i) => (
              <circle key={i} className="tw" cx={b.x} cy={b.y} r={3.2} fill={bulb} style={{ animationDelay: b.d }} />
            ))}
            <circle r={11} fill={accent} stroke="#fff" strokeWidth={3} />
          </g>
        </g>

        <Layer shapes={sc.L2} />

        {/* Roller coaster */}
        <path d={sc.track} fill="none" stroke={accent} strokeWidth={7} strokeLinejoin="round" />
        <path d={sc.track} fill="none" stroke="#fff" strokeWidth={1.6} strokeDasharray="3 6" opacity={0.85} />
        <g>
          <animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path={sc.track} />
          <rect x={-30} y={-13} width={17} height={10} rx={3} fill="#FFC93C" stroke="#2A1B3D" strokeWidth={1.5} />
          <rect x={-10} y={-13} width={17} height={10} rx={3} fill="#2EC4B6" stroke="#2A1B3D" strokeWidth={1.5} />
          <rect x={10} y={-13} width={17} height={10} rx={3} fill={accent} stroke="#2A1B3D" strokeWidth={1.5} />
          <circle cx={-21} cy={-16} r={3.5} fill="#2A1B3D" />
          <circle cx={-1} cy={-16} r={3.5} fill="#2A1B3D" />
          <circle cx={19} cy={-16} r={3.5} fill="#2A1B3D" />
        </g>

        <Layer shapes={sc.L3} />

        {/* Gate sign */}
        <text transform={sc.signTransform} textAnchor="middle" className="gate-text" fill="#fff">
          {gateText}
        </text>

        {/* Fireworks */}
        {BURSTS.map((f, i) => (
          <g key={i} transform={`translate(${f.x} ${f.y})`}>
            <g className="burst" style={{ animationDelay: f.d }}>
              {sc.dots.map((o, j) => (
                <circle key={j} cx={o.x} cy={o.y} r={3.2} fill={f.c} />
              ))}
              <circle r={4} fill="#fff" />
            </g>
          </g>
        ))}

        {/* Party balloons */}
        {PARTY.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <g className="flyup" style={{ animationDelay: p.d }}>
              <line x1={0} y1={0} x2={0} y2={26} stroke="#2A1B3D" strokeWidth={1} opacity={0.4} />
              <ellipse cx={0} cy={-8} rx={9} ry={11} fill={p.c} />
              <ellipse cx={-3} cy={-12} rx={2.5} ry={3.5} fill="#fff" opacity={0.6} />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

export const ParkScene = memo(ParkSceneInner);
