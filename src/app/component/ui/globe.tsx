"use client";

import {
  AdditiveBlending,
  Color,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  Plane,
  ShaderMaterial,
  Vector3,
} from "three";
import { useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { blackHoleColors, themeColorMesh } from "@/app/data/theme";
import { useHandleTheme } from "@/app/hooks/use-handle-theme";
import { useHandleMood } from "@/app/hooks/use-handle-mood";

/* ================================================================ SETTINGS
 * Semua angka di bawah memakai satuan dunia 3D.
 * Kamera melihat kira-kira 10 satuan tinggi layar, jadi 1 satuan ≈ 10% tinggi.
 */

// FOV kecil + kamera jauh = perspektif landai, globe tidak terlihat cembung.
const CAM_FOV = 35;
const CAM_Z = 16;

// Globe melayang di atas lubang.
const GLOBE_R = 1.8; // jari-jari globe
const GLOBE_Y = 0.2; // tinggi pusat globe (sedikit di atas mulut lubang)

// Lubang hitam: cakram datar di bawah globe.
const HOLE_Y = -1.9; // tinggi pusat lubang
const HOLE_R = 1.95; // mulut gelap, sedikit lebih lebar dari globe
const RING_R = 3.2; // tepi luar cincin cahaya
const HOLE_TILT = 0.16; // seberapa menghadap kamera (0 = rata, terlihat garis)

// Luas area yang harus selalu muat di layar. Dipakai untuk skala responsive.
const SCENE_W = 6.8;
const SCENE_H = 5.4;

const AXIS_TILT: [number, number, number] = [0.13, 0, -0.19];
const BLINK_DUR = 0.26;
// batas gerak pupil (radian), elips supaya tidak keluar dari kelopak
const LOOK_X = 0.27;
const LOOK_Y = 0.095;

/* ================================================================= SHADERS */

const VERT = `
  varying vec2 vP;
  void main() {
    vP = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const NOISE = `
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
`;

// cincin akresi: gas berputar, makin dalam makin cepat dan terang
const RING_FRAG = `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 cHot;
  uniform vec3 cMid;
  uniform vec3 cCool;
  uniform float rIn;
  uniform float rOut;
  uniform float uAdditive;
  varying vec2 vP;
  ${NOISE}
  void main() {
    float r = length(vP);
    float a = atan(vP.y, vP.x);
    float t = clamp((r - rIn) / (rOut - rIn), 0.0, 1.0);

    float spin = uTime * (0.6 / pow(0.3 + t, 1.3));
    vec2 q = vec2(a * 2.2 + spin, t * 4.0);
    float n = noise(q * 2.5) * 0.6 + noise(q * 6.0) * 0.3 + noise(q * 13.0) * 0.15;

    float falloff = smoothstep(0.0, 0.04, t) * pow(1.0 - t, 1.4);
    float inner = pow(1.0 - t, 6.0);
    float heat = pow(1.0 - t, 2.2);

    vec3 col = mix(cCool, cMid, smoothstep(0.0, 0.55, 1.0 - t));
    col = mix(col, cHot, heat * heat);

    // sisi yang mendekat sedikit lebih terang
    float dop = 0.45 + 0.8 * smoothstep(-1.0, 1.0, sin(a));

    float v = (falloff * (0.35 + n * 0.95) * dop + inner * 0.8) * uIntensity * 1.2;
    // additive: cahaya ditambahkan (latar gelap); normal: warna dicat apa adanya (latar terang)
    gl_FragColor = uAdditive > 0.5 ? vec4(col * v, v) : vec4(col, clamp(v, 0.0, 1.0));
  }
`;

// mulut lubang: lingkaran gelap dengan tepi menyala tipis
const HOLE_FRAG = `
  uniform float uIntensity;
  uniform vec3 cDark;
  uniform vec3 cHot;
  varying vec2 vP;
  void main() {
    float r = length(vP);
    float a = smoothstep(1.0, 0.7, r);
    float rim = smoothstep(0.84, 0.99, r) * smoothstep(1.02, 0.95, r);
    vec3 col = mix(cDark, cHot, clamp(rim * 0.8 * uIntensity, 0.0, 1.0));
    gl_FragColor = vec4(col, a);
  }
`;

// kabut lembut di sekitar cincin
const GLOW_FRAG = `
  uniform float uIntensity;
  uniform vec3 cCool;
  uniform float uAdditive;
  varying vec2 vP;
  void main() {
    float v = pow(max(0.0, 1.0 - length(vP)), 3.0) * 0.45 * uIntensity;
    gl_FragColor = uAdditive > 0.5 ? vec4(cCool * v, v) : vec4(cCool, v);
  }
`;

/* =============================================================== BLACKHOLE */

type BlackHoleProps = {
  intensity: React.RefObject<number>;
  clipPlane: Plane;
  theme: string;
};

const BlackHole = ({ intensity, clipPlane, theme }: BlackHoleProps) => {
  const disk = useRef<Group>(null);

  const mats = useMemo(() => {
    const base = { transparent: true, depthWrite: false, side: DoubleSide };
    const color = () => ({ value: new Color() });

    return {
      ring: new ShaderMaterial({
        ...base,
        blending: AdditiveBlending,
        vertexShader: VERT,
        fragmentShader: RING_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 1 },
          cHot: color(),
          cMid: color(),
          cCool: color(),
          rIn: { value: HOLE_R },
          rOut: { value: RING_R },
          uAdditive: { value: 1 },
        },
      }),
      hole: new ShaderMaterial({
        ...base,
        blending: NormalBlending,
        vertexShader: VERT,
        fragmentShader: HOLE_FRAG,
        uniforms: { uIntensity: { value: 1 }, cDark: color(), cHot: color() },
      }),
      glow: new ShaderMaterial({
        ...base,
        blending: AdditiveBlending,
        vertexShader: VERT,
        fragmentShader: GLOW_FRAG,
        uniforms: { uIntensity: { value: 1 }, cCool: color(), uAdditive: { value: 1 } },
      }),
    };
  }, []);

  // warna lubang diambil dari palet tema (lihat blackHoleColors di data/theme.ts)
  useEffect(() => {
    const p = blackHoleColors[theme as keyof typeof blackHoleColors] ?? blackHoleColors.night;
    const blending = p.additive ? AdditiveBlending : NormalBlending;

    mats.ring.uniforms.cHot.value.set(p.hot);
    mats.ring.uniforms.cMid.value.set(p.mid);
    mats.ring.uniforms.cCool.value.set(p.cool);
    mats.hole.uniforms.cHot.value.set(p.hot);
    mats.hole.uniforms.cDark.value.set(p.dark);
    mats.glow.uniforms.cCool.value.set(p.glow);

    for (const m of [mats.ring, mats.glow]) {
      m.blending = blending;
      m.uniforms.uAdditive.value = p.additive ? 1 : 0;
    }
  }, [theme, mats]);

  // bidang cakram (normal +Z lokal) dipakai untuk memotong globe:
  // bagian globe di bawah cakram tidak digambar, jadi terlihat keluar dari lubang
  const localPlane = useMemo(() => new Plane(new Vector3(0, 0, 1), 0), []);

  useFrame(({ clock }) => {
    const i = intensity.current;
    mats.ring.uniforms.uTime.value = clock.getElapsedTime();
    mats.ring.uniforms.uIntensity.value = i;
    mats.hole.uniforms.uIntensity.value = i;
    mats.glow.uniforms.uIntensity.value = i;

    if (disk.current) {
      clipPlane.copy(localPlane).applyMatrix4(disk.current.matrixWorld);
    }
  });

  return (
    <group
      ref={disk}
      position={[0, HOLE_Y, 0]}
      rotation={[-Math.PI / 2 + HOLE_TILT, 0, 0]}
    >
      {/* shader glow & hole membaca jari-jari 0..1, jadi ukurannya lewat scale */}
      <mesh material={mats.glow} renderOrder={-3} scale={RING_R * 1.3}>
        <circleGeometry args={[1, 96]} />
      </mesh>
      <mesh material={mats.hole} renderOrder={-2} scale={HOLE_R * 1.02}>
        <circleGeometry args={[1, 128]} />
      </mesh>
      <mesh material={mats.ring} renderOrder={-1}>
        <ringGeometry args={[HOLE_R, RING_R, 256, 1]} />
      </mesh>
    </group>
  );
};

/* ================================================================== GLOBE */

type GlobeProps = {
  intensity: React.RefObject<number>;
  clipPlane: Plane;
  theme: string;
};

const GlobeModel = ({ intensity, clipPlane, theme }: GlobeProps) => {
  const rise = useRef<Group>(null); // gsap: naik keluar dari lubang (sekali)
  const hover = useRef<Group>(null); // useFrame: mengambang & menengok
  const lidRef = useRef<Mesh | null>(null);
  const corneaRef = useRef<Mesh | null>(null);
  const blinkStart = useRef(-10);
  const nextBlink = useRef(3);
  const pointer = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const { mood } = useHandleMood();
  const { scene } = useGLTF("/models/globe-wireframe.glb");

  // warna globe mengikuti tema
  useEffect(() => {
    const paint = (name: string, color: string) => {
      const mesh = scene.getObjectByName(name) as Mesh | undefined;
      if (mesh) {
        mesh.material = new MeshBasicMaterial({
          color,
          clippingPlanes: [clipPlane],
        });
      }
      return mesh ?? null;
    };

    const c = themeColorMesh as Record<string, string>;
    paint("globe", c[`${theme}Globe`]);
    lidRef.current = paint("eye-border", c[`${theme}Eye`]);
    corneaRef.current = paint("cornea", c[`${theme}Cornea`]);
    setReady(true);
  }, [scene, theme, clipPlane]);

  // posisi kursor, -1..1
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Globe sembunyi di dalam lubang sampai user menekan "SET MOOD",
  // lalu naik keluar dari lubang.
  useEffect(() => {
    const g = rise.current;
    if (!g || !ready) return;

    gsap.set(g.position, { y: HOLE_Y - GLOBE_R });
    gsap.set(g.scale, { x: GLOBE_R * 0.6, y: GLOBE_R * 0.6, z: GLOBE_R * 0.6 });
    gsap.set(g.rotation, { y: -3 });
    if (mood !== "true") return;

    const flare = { v: 1 };
    const setFlare = () => {
      intensity.current = flare.v;
    };

    const tl = gsap.timeline({ delay: 0.8 });
    tl.to(flare, { v: 2.6, duration: 0.5, ease: "power2.out", onUpdate: setFlare }, 0)
      .to(flare, { v: 1, duration: 2.2, ease: "power2.inOut", onUpdate: setFlare }, 0.5)
      .to(g.position, { y: GLOBE_Y, duration: 2.6, ease: "power3.out" }, 0.15)
      .to(g.scale, { x: GLOBE_R, y: GLOBE_R, z: GLOBE_R, duration: 2.4, ease: "power2.out" }, 0.15)
      .to(g.rotation, { y: 0, duration: 3, ease: "power3.out" }, 0.15);

    return () => {
      tl.kill();
    };
  }, [ready, mood, intensity]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const p = pointer.current;

    // mengambang pelan dan sedikit menengok ke arah kursor
    if (hover.current) {
      const o = hover.current;
      const floatY = Math.sin(t * 0.45) * 0.08 + Math.sin(t * 0.77) * 0.03;
      o.position.y += (floatY - o.position.y) * 0.03;
      o.rotation.x += (-p.y * 0.17 - o.rotation.x) * 0.05;
      o.rotation.y += (p.x * 0.36 - o.rotation.y) * 0.05;
    }

    // pupil mengikuti kursor
    if (corneaRef.current) {
      let nx = p.x;
      let ny = -p.y;
      const m = Math.hypot(nx, ny);
      if (m > 1) {
        nx /= m;
        ny /= m;
      }
      const c = corneaRef.current;
      c.rotation.y += (nx * LOOK_X - c.rotation.y) * 0.13;
      c.rotation.x += (ny * LOOK_Y - c.rotation.x) * 0.13;
    }

    // berkedip acak setiap 3-8 detik
    if (t > nextBlink.current) {
      blinkStart.current = t;
      nextBlink.current = t + 3 + Math.random() * 5;
    }
    const bt = (t - blinkStart.current) / BLINK_DUR;
    const w = bt >= 0 && bt < 1 ? 1 - Math.abs(Math.cos(bt * Math.PI)) : 0;
    if (lidRef.current?.morphTargetInfluences) lidRef.current.morphTargetInfluences[0] = w;
    if (corneaRef.current?.morphTargetInfluences) corneaRef.current.morphTargetInfluences[0] = w;
  });

  return (
    <group ref={rise}>
      <group ref={hover}>
        <primitive object={scene} rotation={AXIS_TILT} />
      </group>
    </group>
  );
};

useGLTF.preload("/models/globe-wireframe.glb");

/* ============================================================== RESPONSIVE
 * Mengecilkan seluruh scene supaya selalu muat di layar.
 * Di layar tegak (HP/tablet) scene digeser sedikit ke atas,
 * memberi ruang untuk teks intro di bawahnya.
 */
const FitToScreen = ({ children }: { children: React.ReactNode }) => {
  const { width, height } = useThree((s) => s.viewport);
  const portrait = width < height;

  const scale = Math.min(1.1, width / SCENE_W, (height * 0.62) / SCENE_H);
  const offsetY = 0.5 + (portrait ? height * 0.07 : 0);

  return (
    <group scale={scale} position={[0, offsetY, 0]}>
      {children}
    </group>
  );
};

/* ================================================================== SCENE */

const Globe = () => {
  const intensity = useRef(1);
  const clipPlane = useMemo(() => new Plane(), []);
  const { theme } = useHandleTheme();

  return (
    <Canvas
      className="globe"
      camera={{ fov: CAM_FOV, position: [0, 0, CAM_Z] }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 2]}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.localClippingEnabled = true;
      }}
    >
      <FitToScreen>
        <BlackHole intensity={intensity} clipPlane={clipPlane} theme={theme} />
        <Suspense fallback={null}>
          <GlobeModel intensity={intensity} clipPlane={clipPlane} theme={theme} />
        </Suspense>
      </FitToScreen>
    </Canvas>
  );
};

export default Globe;
