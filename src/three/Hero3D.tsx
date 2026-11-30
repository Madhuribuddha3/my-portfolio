import { useEffect, useRef } from "react";
import * as THREE from "three";
import { themeColors } from "./theme";
import { reduced } from "../hooks";

export default function Hero3D() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const mobile = innerWidth < 760;
    const c = themeColors();
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !mobile });
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.75));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    cam.position.z = 8;
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(3, 4, 5); scene.add(d);
    const p1 = new THREE.PointLight(c.secondary, 25, 20); p1.position.set(-3, -2, 3); scene.add(p1);

    const mk = (geo: THREE.BufferGeometry, color: THREE.Color, wire = true) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.35, metalness: 0.1 })));
      if (wire) g.add(new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })));
      return g;
    };
    const gem = mk(new THREE.IcosahedronGeometry(1, 0), c.primary); gem.position.set(1.9, 1.7, 0); gem.scale.setScalar(0.95);
    const knot = mk(new THREE.TorusKnotGeometry(0.5, 0.17, 48, 8), c.accent); knot.position.set(-1.5, -1.9, 0.5);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.05, 8, 40), new THREE.MeshStandardMaterial({ color: c.secondary })); ring.position.set(-1.5, 2.0, 0);
    const orbs: THREE.Mesh[] = [];
    const nOrb = mobile ? 3 : 6;
    for (let i = 0; i < nOrb; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), new THREE.MeshStandardMaterial({ color: i % 2 ? c.secondary : c.primary }));
      orbs.push(m); scene.add(m);
    }
    scene.add(gem, knot, ring);

    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
    addEventListener("pointermove", onMove);
    const still = reduced();
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(canvas);

    let raf = 0; const t0 = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = (performance.now() - t0) / 1000, sy = scrollY * 0.003;
      const k = still ? 0 : 1;
      gem.rotation.y = t * 0.4 * k + sy + mouse.x * 1.2; gem.rotation.x = t * 0.25 * k + mouse.y * 1.0;
      gem.position.y = 1.7 + Math.sin(t) * 0.15 * k - scrollY * 0.002;
      knot.rotation.x = t * 0.5 * k - sy; knot.rotation.y = t * 0.3 * k + mouse.x;
      knot.position.y = -1.9 + Math.cos(t * 0.8) * 0.15 * k;
      ring.rotation.x = 1 + mouse.y + sy; ring.rotation.y = t * 0.4 * k;
      orbs.forEach((o, i) => {
        const a = t * 0.5 * k + (i / orbs.length) * Math.PI * 2, r = 2.6 + (i % 2) * 0.4;
        o.position.set(Math.cos(a) * r, Math.sin(a * 1.3) * 2.3, Math.sin(a) * 1);
      });
      renderer.render(scene, cam);
    };
    loop();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", onMove); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} className="canvas3d" aria-hidden="true" />;
}
