'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { SPHERE_LOGOS, SPHERE_PLACEMENTS } from './sphere-logos';

const GEOMETRY = new THREE.SphereGeometry(1, 20, 20);

const REPEL_RADIUS = 2.35;
const REPEL_STRENGTH = 26;
const SPRING = 9.5;
const DRIFT_AMP = 0.16;
// Leave room inside the clamped field so the outer balls are not pinned to the
// box and the constellation keeps breathing.
const FIELD_FILL = 0.84;

function Ball({
  badge,
  color,
  placement,
  pointer,
  pointerActive,
  boundsScale,
}: {
  badge: string;
  color: string;
  placement: (typeof SPHERE_PLACEMENTS)[number];
  pointer: React.RefObject<THREE.Vector3>;
  pointerActive: React.RefObject<boolean>;
  boundsScale: { x: number; y: number; scale: number };
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [map, setMap] = useState<THREE.Texture | null>(null);

  // Load the badge texture without suspending the canvas: the ivory spheres are
  // visible straight away and the marks fill in as each texture decodes.
  useEffect(() => {
    let cancelled = false;
    const texture = new THREE.TextureLoader().load(badge, (loaded) => {
      if (cancelled) {
        loaded.dispose();
        return;
      }
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.anisotropy = 2;
      loaded.needsUpdate = true;
      setMap(loaded);
    });

    return () => {
      cancelled = true;
      texture.dispose();
    };
  }, [badge]);

  const badgeMaterial = useMemo(
    () =>
      map
        ? new THREE.SpriteMaterial({
            map,
            transparent: true,
            depthTest: true,
            depthWrite: false,
            toneMapped: false,
          })
        : null,
    [map],
  );

  useEffect(() => () => badgeMaterial?.dispose(), [badgeMaterial]);

  const sphereMaterial = useMemo(() => {
    const base = new THREE.Color(color);
    return new THREE.MeshStandardMaterial({
      color: base,
      roughness: 0.4,
      metalness: 0.12,
    });
  }, [color]);

  useEffect(() => () => sphereMaterial.dispose(), [sphereMaterial]);

  const position = useRef(
    new THREE.Vector3(
      placement.x * boundsScale.x * FIELD_FILL,
      placement.y * boundsScale.y * FIELD_FILL,
      placement.z,
    ),
  );
  const velocity = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime * 0.9;
    target.current.set(
      placement.x * boundsScale.x * FIELD_FILL + Math.sin(t * 0.38 + phase) * DRIFT_AMP,
      placement.y * boundsScale.y * FIELD_FILL + Math.cos(t * 0.46 + phase * 1.3) * DRIFT_AMP,
      placement.z,
    );

    const aim = target.current;

    if (pointerActive.current) {
      const dx = position.current.x - pointer.current.x;
      const dy = position.current.y - pointer.current.y;
      const dist = Math.hypot(dx, dy) || 0.001;
      if (dist < REPEL_RADIUS) {
        const f = 1 - dist / REPEL_RADIUS;
        const force = f * f * REPEL_STRENGTH;
        velocity.current.x += (dx / dist) * force * dt;
        velocity.current.y += (dy / dist) * force * dt;
      }
    }

    velocity.current.x += (aim.x - position.current.x) * SPRING * dt;
    velocity.current.y += (aim.y - position.current.y) * SPRING * dt;
    velocity.current.z += (aim.z - position.current.z) * SPRING * dt;

    const damp = Math.exp(-3.4 * dt);
    velocity.current.multiplyScalar(damp);
    position.current.addScaledVector(velocity.current, dt);

    const bx = boundsScale.x - 0.7;
    const by = boundsScale.y - 0.7;
    if (position.current.x > bx) {
      position.current.x = bx;
      velocity.current.x *= -0.35;
    }
    if (position.current.x < -bx) {
      position.current.x = -bx;
      velocity.current.x *= -0.35;
    }
    if (position.current.y > by) {
      position.current.y = by;
      velocity.current.y *= -0.35;
    }
    if (position.current.y < -by) {
      position.current.y = -by;
      velocity.current.y *= -0.35;
    }

    meshRef.current.position.copy(position.current);
    meshRef.current.rotation.z = Math.sin(t * 0.22 + phase) * 0.06;
  });

  const scale = placement.scale * boundsScale.scale;

  return (
    <mesh
      ref={meshRef}
      scale={scale}
      geometry={GEOMETRY}
      material={sphereMaterial}
    >
      {badgeMaterial && (
        <sprite
          scale={[1.24, 1.24, 1]}
          position={[0, 0, 1.06]}
          material={badgeMaterial}
          renderOrder={10}
        />
      )}
    </mesh>
  );
}

function BallField() {
  const { viewport, gl } = useThree();
  const pointer = useRef(new THREE.Vector3(999, 999, 0));
  const pointerActive = useRef(false);
  const unprojectVec = useRef(new THREE.Vector3());
  const dirVec = useRef(new THREE.Vector3());

  useEffect(() => {
    const canvas = gl.domElement;
    const enter = () => {
      pointerActive.current = true;
    };
    const leave = () => {
      pointerActive.current = false;
    };
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerActive.current =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
    };
    canvas.addEventListener('pointerenter', enter);
    canvas.addEventListener('pointerleave', leave);
    window.addEventListener('pointermove', move);
    return () => {
      canvas.removeEventListener('pointerenter', enter);
      canvas.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointermove', move);
    };
  }, [gl]);

  useFrame((state) => {
    const { camera } = state;
    const v = unprojectVec.current.set(state.pointer.x, state.pointer.y, 0.5).unproject(camera);
    const dir = dirVec.current.copy(v).sub(camera.position).normalize();
    const distance = -camera.position.z / dir.z;
    pointer.current.copy(camera.position).addScaledVector(dir, distance);
  });

  const boundsScale = useMemo(() => {
    const height = Math.max(4.8, viewport.height);
    const width = Math.max(9, viewport.width);
    return {
      x: Math.min(7.3, width * 0.42),
      y: Math.min(3.2, height * 0.42),
      scale: Math.max(0.82, Math.min(1.18, viewport.width / 13.5)),
    };
  }, [viewport.width, viewport.height]);

  return (
    <group>
      {SPHERE_LOGOS.map((logo, index) => {
        const placement = SPHERE_PLACEMENTS[index];
        return (
          <Ball
            key={logo.name}
            badge={logo.badge}
            color={logo.color}
            placement={placement}
            pointer={pointer}
            pointerActive={pointerActive}
            boundsScale={boundsScale}
          />
        );
      })}
    </group>
  );
}

export default function TechSpheresScene({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.25]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 8.2], fov: 42 }}
      style={{ touchAction: 'pan-y' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 6]} intensity={2.1} color="#FFF6EC" />
      <directionalLight position={[-5, -2, 3]} intensity={0.8} color="#FFB79E" />
      <pointLight position={[-4, 2, 3]} intensity={20} color="#FF4D2E" distance={14} decay={2} />
      <pointLight position={[5, -3, 2]} intensity={12} color="#FFD9B0" distance={16} decay={2} />
      <spotLight
        position={[0, 7, 5]}
        angle={0.5}
        penumbra={1}
        intensity={34}
        distance={24}
        color="#FFFFFF"
      />
      <BallField />
    </Canvas>
  );
}
