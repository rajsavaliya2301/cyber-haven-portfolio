import type { CSSProperties } from "react";
import { buildGraph } from "./graph";

// Static 2D projection of the same graph the 3D scene draws; the only hero backdrop on phones.
const { pos, threat, edges } = buildGraph();
const x = (i: number) => pos[i * 3];
const y = (i: number) => -pos[i * 3 + 1];
const flagged = (e: [number, number]) => threat[e[0]] || threat[e[1]];

const fadeMask = "radial-gradient(ellipse at 65% 50%, black 25%, transparent 75%)";
const backdrop: CSSProperties = {
  backgroundImage:
    "linear-gradient(hsl(var(--border) / 0.45) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / 0.45) 1px, transparent 1px)",
  backgroundSize: "64px 64px",
  maskImage: fadeMask,
  WebkitMaskImage: fadeMask,
};

const Edges = ({ list, className }: { list: [number, number][]; className: string }) => (
  <g className={className} strokeWidth={0.02}>
    {list.map(([a, b]) => (
      <line key={`${a}-${b}`} x1={x(a)} y1={y(a)} x2={x(b)} y2={y(b)} />
    ))}
  </g>
);

export const HeroFallback = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={backdrop}>
    <svg className="h-full w-full" viewBox="-12 -7.5 24 15" preserveAspectRatio="xMidYMid slice">
      <Edges list={edges.filter((e) => !flagged(e))} className="stroke-primary/20" />
      <Edges list={edges.filter(flagged)} className="stroke-warn/40" />
      {threat.map((isThreat, i) =>
        isThreat ? (
          <g key={i} className="stroke-warn fill-warn" strokeWidth={0.02}>
            <circle cx={x(i)} cy={y(i)} r={0.12} />
            <circle cx={x(i)} cy={y(i)} r={0.34} fill="none" strokeOpacity={0.6} />
          </g>
        ) : (
          <circle key={i} cx={x(i)} cy={y(i)} r={0.07} className="fill-primary/60" />
        ),
      )}
    </svg>
  </div>
);
