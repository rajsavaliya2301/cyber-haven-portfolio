import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Color, DynamicDrawUsage, MathUtils, type BufferGeometry, type Group } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildGraph } from "./graph";

gsap.registerPlugin(ScrollTrigger);

const GREEN = "#00FF99";
const AMBER = "#FFAB1A";
const CYAN = "#13ECEC";
const BACKGROUND = "#060908";
const CAMERA_Z = 14;
const PULL_BACK = 10;
const PACKETS = 40;

const pick = (list: number[]) => list[Math.floor(Math.random() * list.length)];

type Pointer = MutableRefObject<{ x: number; y: number }>;

const Network = ({ pull, pointer }: { pull: MutableRefObject<number>; pointer: Pointer }) => {
  const graph = useMemo(() => {
    const { pos, threat, edges } = buildGraph();
    const colors = { safe: new Color(GREEN), threat: new Color(AMBER) };
    const linePos = new Float32Array(edges.length * 6);
    const lineCol = new Float32Array(edges.length * 6);
    const adj: number[][] = threat.map(() => []);
    edges.forEach(([a, b], e) => {
      adj[a].push(b);
      adj[b].push(a);
      [a, b].forEach((node, end) => {
        linePos.set(pos.subarray(node * 3, node * 3 + 3), e * 6 + end * 3);
        (threat[node] ? colors.threat : colors.safe).toArray(lineCol, e * 6 + end * 3);
      });
    });
    const nodes = (flag: boolean) =>
      Float32Array.from(threat.flatMap((t, i) => (t === flag ? [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]] : [])));
    return { pos, adj, linePos, lineCol, safe: nodes(false), flagged: nodes(true) };
  }, []);

  const packets = useMemo(
    () =>
      Array.from({ length: PACKETS }, () => {
        const from = Math.floor(Math.random() * graph.adj.length);
        return { from, to: pick(graph.adj[from]), t: Math.random(), speed: 0.3 + Math.random() * 0.5 };
      }),
    [graph],
  );
  const packetPos = useMemo(() => new Float32Array(PACKETS * 3), []);
  const packetGeo = useRef<BufferGeometry>(null);
  const group = useRef<Group>(null);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05); // no jump after a pause
    camera.position.x = MathUtils.damp(camera.position.x, pointer.current.x * 1.5, 3, dt);
    camera.position.y = MathUtils.damp(camera.position.y, pointer.current.y, 3, dt);
    camera.position.z = CAMERA_Z + pull.current * PULL_BACK;
    camera.lookAt(0, 0, 0);
    if (group.current) group.current.rotation.y += dt * 0.04;

    packets.forEach((p, i) => {
      p.t += dt * p.speed;
      if (p.t >= 1) {
        p.t -= 1;
        p.from = p.to;
        p.to = pick(graph.adj[p.from]);
      }
      for (let k = 0; k < 3; k++) {
        packetPos[i * 3 + k] = MathUtils.lerp(graph.pos[p.from * 3 + k], graph.pos[p.to * 3 + k], p.t);
      }
    });
    if (packetGeo.current) packetGeo.current.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[graph.linePos, 3]} />
          <bufferAttribute attach="attributes-color" args={[graph.lineCol, 3]} />
        </bufferGeometry>
        <lineBasicMaterial vertexColors transparent opacity={0.22} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[graph.safe, 3]} />
        </bufferGeometry>
        <pointsMaterial color={GREEN} size={0.12} />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[graph.flagged, 3]} />
        </bufferGeometry>
        <pointsMaterial color={AMBER} size={0.24} />
      </points>
      <points frustumCulled={false}>
        <bufferGeometry ref={packetGeo}>
          <bufferAttribute attach="attributes-position" args={[packetPos, 3]} usage={DynamicDrawUsage} />
        </bufferGeometry>
        <pointsMaterial color={CYAN} size={0.14} />
      </points>
    </group>
  );
};

export default function HeroScene({ onContextLost }: { onContextLost: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const pull = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const [hidden, setHidden] = useState(() => document.hidden);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    const onVisibility = () => setHidden(document.hidden);
    // window-level so the text layer above the canvas doesn't block parallax
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (e.clientY / window.innerHeight) * 2;
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onMove, { passive: true });
    // camera pull-back and fade-out, scrubbed over the hero's height
    const tl = gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } })
      .to(fade.current, { opacity: 0, ease: "none" }, 0)
      .to(pull, { current: 1, ease: "none" }, 0);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <div ref={fade} className="h-full w-full">
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView && !hidden ? "always" : "never"}
          camera={{ position: [0, 0, CAMERA_Z], fov: 50 }}
          style={{ pointerEvents: "none" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", onContextLost, { once: true });
            setReady(true);
          }}
        >
          <color attach="background" args={[BACKGROUND]} />
          <fog attach="fog" args={[BACKGROUND, 10, 26]} />
          <Network pull={pull} pointer={pointer} />
        </Canvas>
      </div>
    </div>
  );
}
