'use client';

import React, { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Shape,
  ExtrudeGeometry,
  MeshPhysicalMaterial,
  InstancedMesh,
  Object3D,
  Group,
  Color,
  FrontSide,
} from 'three';

type Vec3 = [number, number, number];

const BOX_COUNT = 50;
const CAMERA_CONFIG = { position: [5, 5, 20] as Vec3, fov: 40 };

const AnimatedBoxes = () => {
  const groupRef = useRef<Group | null>(null);
  const instancedRef = useRef<InstancedMesh | null>(null);

  // Une seule géométrie et un seul matériau partagés pour les 50 instances (1 seul draw call)
  const geometry = useMemo(() => {
    const shape = new Shape();
    const angleStep = Math.PI * 0.5;
    const radius = 1;

    shape.absarc(2, 2, radius, angleStep * 0, angleStep * 1);
    shape.absarc(-2, 2, radius, angleStep * 1, angleStep * 2);
    shape.absarc(-2, -2, radius, angleStep * 2, angleStep * 3);
    shape.absarc(2, -2, radius, angleStep * 3, angleStep * 4);

    const extrudeSettings = {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 8,
      curveSegments: 12,
    };

    const geo = new ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }, []);

  const material = useMemo(
    () =>
      new MeshPhysicalMaterial({
        color: new Color('#232323'),
        metalness: 1,
        roughness: 0.3,
        reflectivity: 0.5,
        ior: 1.5,
        emissive: new Color('#000000'),
        emissiveIntensity: 0,
        transparent: false,
        opacity: 1.0,
        transmission: 0.0,
        thickness: 0.5,
        clearcoat: 0.0,
        clearcoatRoughness: 0.0,
        sheen: 0,
        sheenRoughness: 1.0,
        sheenColor: new Color('#ffffff'),
        specularIntensity: 1.0,
        specularColor: new Color('#ffffff'),
        iridescence: 1,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [100, 400],
        flatShading: false,
        side: FrontSide,
        alphaTest: 0,
        depthWrite: true,
        depthTest: true,
      }),
    []
  );

  // Positionnement des 50 instances une seule fois
  useLayoutEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;

    const dummy = new Object3D();
    for (let index = 0; index < BOX_COUNT; index++) {
      dummy.position.set((index - 25) * 0.75, 0, 0);
      dummy.rotation.set((index - 10) * 0.1, Math.PI / 2, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [geometry, material]);

  // Libération explicite de la mémoire GPU au démontage
  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={instancedRef}
        args={[geometry, material, BOX_COUNT]}
      />
    </group>
  );
};

export const Scene = () => {
  return (
    <div className="w-full h-full z-0">
      <Canvas dpr={[1, 1.5]} camera={CAMERA_CONFIG}>
        <ambientLight intensity={15} />
        <directionalLight position={[10, 10, 5]} intensity={15} />
        <AnimatedBoxes />
      </Canvas>
    </div>
  );
};