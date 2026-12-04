import { SKILL_CATEGORIES } from '@/lib/skills';

export interface SphereLogo {
  name: string;
  badge: string;
  color: string;
}

/** Every unique skill in the verified stack, used for the 3D constellation. */
export const SPHERE_LOGOS: SphereLogo[] = (() => {
  const seen = new Set<string>();
  const items: SphereLogo[] = [];
  for (const category of SKILL_CATEGORIES) {
    for (const tech of category.technologies) {
      if (seen.has(tech.id)) continue;
      seen.add(tech.id);
      items.push({ name: tech.name, badge: `/textures/skills/${tech.id}.png`, color: tech.color });
    }
  }
  return items;
})();

interface Placement {
  x: number;
  y: number;
  z: number;
  scale: number;
  speed: number;
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function seeded(n: number): number {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const SPHERE_PLACEMENTS: Placement[] = SPHERE_LOGOS.map((_, index) => {
  const count = SPHERE_LOGOS.length;
  const t = (index + 0.5) / count;
  const r = Math.sqrt(t);
  const angle = index * GOLDEN_ANGLE;
  return {
    x: Math.cos(angle) * r,
    y: Math.sin(angle) * r * 0.74,
    z: -1.35 + seeded(index + 3) * 2.7,
    scale: 0.46 + seeded(index + 7) * 0.28,
    speed: 0.85 + seeded(index + 11) * 0.75,
  };
});
