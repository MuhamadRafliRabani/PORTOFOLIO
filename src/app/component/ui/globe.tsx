"use client";

import { Mesh, Group, BufferAttribute, Vector3 } from "three";
import { MeshBasicMaterial } from "three";
import { useGLTF } from "@react-three/drei";
import { themeColorMesh } from "@/app/data/theme";
import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useHandleTheme } from "@/app/hooks/use-handle-theme";
import gsap from "gsap";

const LID_R = 1.012;       // kelopak tepat di atas permukaan globe (globe maks ≈ 1.006)
const PUPIL_R = 1.018;     // pupil di atas kelopak
const PUPIL_SHRINK = 0.6;  // area pupil dikecilkan supaya menyatu dengan globe
const BLINK_DUR = 0.26;

type Morph = {
  pos: BufferAttribute;
  dirs: Float32Array;
  center: Vector3;
  radius: number;
};

// simpan arah tiap vertex dari pusat, opsional diperkecil, lalu tempel ke permukaan bola
function prepare(mesh: Mesh, radius: number, shrink = 1): Morph {
  const pos = mesh.geometry.attributes.position as BufferAttribute;
  const n = pos.count;
  const raw = new Float32Array(n * 3);
  const center = new Vector3();
  const v = new Vector3();
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    raw[i * 3] = v.x;
    raw[i * 3 + 1] = v.y;
    raw[i * 3 + 2] = v.z;
    center.add(v);
  }
  center.divideScalar(n).normalize();

  const dirs = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const x = center.x + (raw[i * 3] - center.x) * shrink;
    const y = center.y + (raw[i * 3 + 1] - center.y) * shrink;
    const z = center.z + (raw[i * 3 + 2] - center.z) * shrink;
    const inv = 1 / Math.hypot(x, y, z);
    dirs[i * 3] = x * inv;
    dirs[i * 3 + 1] = y * inv;
    dirs[i * 3 + 2] = z * inv;
  }

  const m: Morph = { pos, dirs, center, radius };
  writeMorph(m, 1);
  return m;
}

// k = 1 terbuka, k = 0 tertutup (vertex dikempiskan ke garis tengah)
function writeMorph(m: Morph, k: number) {
  const { pos, dirs, center, radius } = m;
  const cy = center.y;
  for (let i = 0; i < pos.count; i++) {
    const x = dirs[i * 3];
    const y = cy + (dirs[i * 3 + 1] - cy) * k;
    const z = dirs[i * 3 + 2];
    const inv = radius / Math.hypot(x, y, z);
    pos.setXYZ(i, x * inv, y * inv, z * inv);
  }
  pos.needsUpdate = true;
}

// GlobeModel.tsx
const GlobeModel = (props: any) => {
  const group = useRef<Group>(null);
  const parts = useRef<{ lid?: Mesh; cornea?: Mesh }>({});
  const look = useRef({ x: 0, y: 0 });
  const blinkStart = useRef(-10);
  const nextBlink = useRef(2.5);
  const { theme } = useHandleTheme();
  const { scene } = useGLTF("/models/globe-wireframe.glb");
  const [targetRotation, setTargetRotation] = useState({ x: 0, y: 0 });

  const MAX_X_ROTATION = 0.07;
  const MAX_Y_ROTATION = 0.1;
  const translateGlobe = 60;

  // Apply theme materials
  useEffect(() => {
    const applyMaterial = (
      name: string,
      color: string | number,
      isWireframe = false,
    ) => {
      const mesh = scene.getObjectByName(name) as Mesh;
      if (mesh) {
        mesh.material = new MeshBasicMaterial({
          color,
          wireframe: isWireframe,
        });
      }
      return mesh;
    };

    applyMaterial("globe", themeColorMesh[`${theme}Globe`], true);
    applyMaterial("eye-border", themeColorMesh[`${theme}Eye`]);
    applyMaterial("cornea", themeColorMesh[`${theme}Cornea`]);
  }, [scene, theme]);

  // Tempelkan kelopak & pupil ke permukaan globe (sekali saja per model)
  useEffect(() => {
    const lid = scene.getObjectByName("eye-border") as Mesh | undefined;
    const cornea = scene.getObjectByName("cornea") as Mesh | undefined;
    if (!lid || !cornea) return;
    if (!lid.userData.morph) lid.userData.morph = prepare(lid, LID_R);
    if (!cornea.userData.morph) {
      cornea.userData.morph = prepare(cornea, PUPIL_R, PUPIL_SHRINK);
    }
    parts.current = { lid, cornea };
  }, [scene]);

  // Mouse movement
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const canvas = document.querySelector("canvas");
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const correctedMouseY = event.clientY + translateGlobe;

      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((correctedMouseY - rect.top) / rect.height - 0.5) * 2;

      setTargetRotation({
        x: Math.max(-MAX_X_ROTATION, Math.min(MAX_X_ROTATION, y * 0.2)),
        y: Math.max(-MAX_Y_ROTATION, Math.min(MAX_Y_ROTATION, x * 0.16)),
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Intro animation (globe diam setelah masuk)
  useEffect(() => {
    const globe = group.current;
    if (!globe) return;

    globe.visible = false;
    globe.position.set(0, -50, -0.5);
    globe.scale.set(0, 0, 0);

    requestAnimationFrame(() => {
      globe.visible = true;

      gsap
        .timeline()
        .to(globe.position, { y: 0, duration: 3, ease: "power4.out" }, 0)
        .to(
          globe.scale,
          { x: 2.6, y: 2.6, z: 2.6, duration: 3, ease: "back.out(1.7)" },
          0,
        );
    });
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // globe condong pelan mengikuti kursor
    if (group.current) {
      group.current.rotation.x +=
        (targetRotation.x - group.current.rotation.x) * 0.8;
      group.current.rotation.y +=
        (targetRotation.y - group.current.rotation.y) * 0.8;
    }

    // kedip otomatis
    if (t > nextBlink.current) {
      blinkStart.current = t;
      nextBlink.current = t + 2.5 + Math.random() * 4;
    }
    const bt = (t - blinkStart.current) / BLINK_DUR;
    const k = bt >= 0 && bt < 1 ? Math.abs(Math.cos(bt * Math.PI)) : 1;

    const lidMorph = parts.current.lid?.userData.morph as Morph | undefined;
    const pupilMorph = parts.current.cornea?.userData.morph as Morph | undefined;
    if (lidMorph) writeMorph(lidMorph, k);
    if (pupilMorph) writeMorph(pupilMorph, Math.max(k, 0.04));

    // pupil bergeser di atas permukaan globe, mengikuti kursor
    const cornea = parts.current.cornea;
    if (cornea && pupilMorph) {
      look.current.x += (targetRotation.y * 2 - look.current.x) * 0.12;
      look.current.y += (targetRotation.x * 2 - look.current.y) * 0.12;
      const target = pupilMorph.center
        .clone()
        .add(new Vector3(look.current.x, look.current.y, 0))
        .normalize();
      cornea.quaternion.setFromUnitVectors(pupilMorph.center, target);
    }
  });

  return <primitive ref={group} object={scene} {...props} />;
};

// Globe.tsx
const Globe = () => (
  <Canvas
    onCreated={({ gl }) => {
      gl.setClearColor(0x000000, 0);
    }}
    gl={{ alpha: true }}
    className="globe max-h-3/4"
  >
    <ambientLight intensity={0} />
    <directionalLight position={[10, 10, 5]} intensity={0} />
    <pointLight position={[10, 10, -10]} intensity={0} />

    <Suspense fallback={null}>
      <GlobeModel />
    </Suspense>
  </Canvas>
);

export default Globe;
