
import React from "react";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";

function DigitalAvatar({ readiness }) {
  const glow =
    readiness >= 70
      ? "#2dd4bf"
      : readiness >= 35
        ? "#818cf8"
        : "#38bdf8";

  return (
    <group>
      <Float
        speed={1.5}
        rotationIntensity={0.15}
        floatIntensity={0.2}
      >
        {/* Head */}
        <mesh position={[0, 0.72, 0]}>
          <sphereGeometry args={[0.38, 40, 40]} />
          <meshStandardMaterial
            color="#172554"
            emissive={glow}
            emissiveIntensity={0.7 + readiness / 60}
            metalness={0.65}
            roughness={0.2}
          />
        </mesh>

        {/* Face visor */}
        <mesh position={[0, 0.73, 0.31]} scale={[1, 0.58, 0.18]}>
          <sphereGeometry args={[0.27, 32, 32]} />
          <meshStandardMaterial
            color="#020617"
            emissive={glow}
            emissiveIntensity={1.2}
            metalness={0.8}
            roughness={0.15}
          />
        </mesh>

        {/* Left eye */}
        <mesh position={[-0.12, 0.76, 0.36]}>
          <sphereGeometry args={[0.035, 20, 20]} />
          <meshBasicMaterial color={glow} />
        </mesh>

        {/* Right eye */}
        <mesh position={[0.12, 0.76, 0.36]}>
          <sphereGeometry args={[0.035, 20, 20]} />
          <meshBasicMaterial color={glow} />
        </mesh>

        {/* Body */}
        <mesh position={[0, -0.05, 0]}>
          <capsuleGeometry args={[0.36, 0.62, 8, 20]} />
          <meshStandardMaterial
            color="#1e293b"
            emissive={glow}
            emissiveIntensity={0.5 + readiness / 100}
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>

        {/* Chest energy core */}
        <mesh position={[0, -0.02, 0.34]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial
            color={glow}
            emissive={glow}
            emissiveIntensity={3}
          />
        </mesh>

        {/* Shoulder details */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.42, 0.03, 0]}
            rotation={[0, 0, side * -0.2]}
          >
            <capsuleGeometry args={[0.09, 0.35, 6, 12]} />
            <meshStandardMaterial
              color="#334155"
              emissive={glow}
              emissiveIntensity={0.8}
              metalness={0.65}
            />
          </mesh>
        ))}
      </Float>

      {/* Holographic rings */}
      {[1.05, 1.3].map((radius, index) => (
        <mesh
          key={radius}
          rotation={[
            Math.PI / 2.5,
            index * 0.35,
            index * 0.25,
          ]}
        >
          <torusGeometry args={[radius, 0.008, 8, 100]} />
          <meshBasicMaterial
            color={glow}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}

      <Sparkles
        count={70}
        scale={[3.5, 3.5, 2]}
        size={2}
        speed={0.4}
        color={glow}
      />
    </group>
  );
}

export default function CareerAvatar3D({ readiness = 0 }) {
  const safeReadiness = Math.max(
    0,
    Math.min(100, Number(readiness) || 0)
  );

  return (
    <div
      style={{
        width: "100%",
        height: "300px",
        borderRadius: "20px",
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at center, #172554 0%, #0b1020 60%, #050914 100%)",
        border: "1px solid #334155",
      }}
    >
      <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
        <ambientLight intensity={1.4} />

        <pointLight
          position={[2, 3, 4]}
          intensity={2.5}
          color="#60a5fa"
        />

        <pointLight
          position={[-2, -2, 2]}
          intensity={1.8}
          color="#a78bfa"
        />

        <DigitalAvatar readiness={safeReadiness} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
