import * as THREE from "three";
export function themeColors() {
  const s = getComputedStyle(document.documentElement);
  const g = (n: string) => new THREE.Color(s.getPropertyValue(n).trim());
  return { primary: g("--color-primary"), secondary: g("--color-secondary"), accent: g("--color-accent"), soft: g("--color-primary-soft") };
}
