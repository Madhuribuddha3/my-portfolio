import { useEffect, useRef } from "react";
import * as THREE from "three";
import { themeColors } from "./theme";
import { reduced } from "../hooks";

export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const mobile = innerWidth < 760;
    const c = themeColors();
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100); cam.position.z = 12;
    const n = mobile ? 50 : 130;
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const palette = [c.primary, c.secondary, c.accent];
    for (let i = 0; i < n; i++) {
      pos.set([(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 24, (Math.random() - 0.5) * 16], i * 3);
      const k = palette[i % 3]; col.set([k.r, k.g, k.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const sz = 32, data = new Uint8Array(sz * sz * 4);
    for (let i = 0; i < sz; i++) for (let j = 0; j < sz; j++) { const o = (i * sz + j) * 4, dd = Math.hypot(i - 15.5, j - 15.5); data.set([255, 255, 255, dd < 14 ? 255 : 0], o); }
    const tex = new THREE.DataTexture(data, sz, sz); tex.needsUpdate = true;
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.35, vertexColors: true, map: tex, transparent: true, alphaTest: 0.1, depthWrite: false }));
    scene.add(pts);
    const shapes: THREE.Mesh[] = [];
    if (!mobile) for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(i % 2 ? new THREE.OctahedronGeometry(0.5) : new THREE.TetrahedronGeometry(0.6), new THREE.MeshBasicMaterial({ color: palette[i % 3], wireframe: true, transparent: true, opacity: 0.6 }));
      m.position.set((Math.random() - 0.5) * 22, (Math.random() - 0.5) * 14, -2 - Math.random() * 4); shapes.push(m); scene.add(m);
    }
    const resize = () => { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
    resize(); addEventListener("resize", resize);
    const still = reduced(); let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = performance.now() / 1000, k = still ? 0 : 1;
      pts.rotation.y = t * 0.02 * k + scrollY * 0.0004; pts.rotation.x = scrollY * 0.0002;
      shapes.forEach((s, i) => { s.rotation.x = t * 0.2 * k + i; s.rotation.y = t * 0.25 * k; });
      renderer.render(scene, cam);
    };
    loop();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} className="bg-canvas" aria-hidden="true" />;
}
