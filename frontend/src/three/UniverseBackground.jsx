
import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Create a reusable 3D particle universe
function ParticleUniverse() {
  const universeRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  // Generate background stars
  const stars = useMemo(() => {
    const positions = [];

    for (let i = 0; i < 450; i++) {
      positions.push(
        (Math.random() - 0.5) * 36,
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 18
      );
    }

    return new Float32Array(positions);
  }, []);

  // Generate glowing network nodes
  const nodes = useMemo(() => {
    const points = [];

    for (let i = 0; i < 65; i++) {
      points.push([
        (Math.random() - 0.5) * 28,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 10,
      ]);
    }

    return points;
  }, []);

  // Connect selected nodes with thin digital lines
  const networkLines = useMemo(() => {
    const positions = [];

    nodes.forEach((point, index) => {
      for (let j = index + 1; j < nodes.length; j++) {
        const other = nodes[j];

        const dx = point[0] - other[0];
        const dy = point[1] - other[1];
        const dz = point[2] - other[2];

        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (distance < 3.5 && Math.random() > 0.55) {
          positions.push(...point, ...other);
        }
      }
    });

    return new Float32Array(positions);
  }, [nodes]);

  // Follow mouse movement without blocking page interaction
  useEffect(() => {
    const handleMouseMove = (event) => {
      mouse.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;

      mouse.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Animate the universe and camera smoothly
  useFrame((state, delta) => {
    if (universeRef.current) {
      universeRef.current.rotation.y += delta * 0.012;
      universeRef.current.rotation.x += delta * 0.003;
    }

    const targetX = mouse.current.x * 0.55;
    const targetY = mouse.current.y * 0.35;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      targetX,
      1.2,
      delta
    );

    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetY,
      1.2,
      delta
    );

    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={universeRef}>
      {/* Tiny cyan stars */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[stars, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#5eead4"
          size={0.035}
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Purple network particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                nodes.flatMap((point) => point)
              ),
              3,
            ]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#a78bfa"
          size={0.075}
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Digital network connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[networkLines, 3]}
          />
        </bufferGeometry>

        <lineBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </lineSegments>

      {/* A few larger glowing cyan points */}
      {nodes.filter((_, index) => index % 7 === 0).map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? "#5eead4" : "#a78bfa"}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

// Full-page background component
export default function UniverseBackground() {
  return (
    <div className="universe-background" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 16], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        }}
        fallback={null}
      >
        <color attach="background" args={["#070b16"]} />
        <fog attach="fog" args={["#070b16", 12, 35]} />

        <ParticleUniverse />
      </Canvas>
    </div>
  );
}
