import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Sparkles,
  Stars,
} from "@react-three/drei";

const skills = [
  {
    name: "Python",
    color: "#38bdf8",
    position: [-1.65, 0.45, 0.15],
    description: "Python programming and problem solving.",
  },
  {
    name: "AI / ML",
    color: "#a78bfa",
    position: [0, 1.35, 0],
    description: "Artificial Intelligence and Machine Learning.",
  },
  {
    name: "Web Dev",
    color: "#2dd4bf",
    position: [1.65, 0.45, 0.15],
    description: "Frontend technologies and web development.",
  },
  {
    name: "Projects",
    color: "#f472b6",
    position: [0, -0.85, 0.15],
    description: "Practical projects and hands-on experiments.",
  },
];

function EnergyRing({ radius, color, rotation = [0, 0, 0] }) {
  return (
    <mesh rotation={rotation}>
      <torusGeometry args={[radius, 0.009, 12, 120]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

function AICore() {
  return (
    <group position={[0, 0.12, -0.65]}>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.15}>
        <mesh>
          <icosahedronGeometry args={[0.42, 2]} />
          <meshStandardMaterial
            color="#312e81"
            emissive="#4f46e5"
            emissiveIntensity={1.8}
            metalness={0.65}
            roughness={0.2}
            wireframe
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.24, 32, 32]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#2563eb"
            emissiveIntensity={2.5}
            transparent
            opacity={0.82}
            roughness={0.15}
            metalness={0.35}
          />
        </mesh>
      </Float>

      <EnergyRing
        radius={0.63}
        color="#38bdf8"
        rotation={[0.8, 0.2, 0.2]}
      />
      <EnergyRing
        radius={0.78}
        color="#8b5cf6"
        rotation={[1.1, 0.5, 0]}
      />

      <Sparkles
        count={35}
        scale={1.8}
        size={2.5}
        speed={0.5}
        color="#67e8f9"
      />
    </group>
  );
}

function SkillOrb({ skill, selected, onSelect }) {
  const isSelected = selected === skill.name;
  const scale = isSelected ? 1.12 : 1;

  return (
    <Float
      speed={isSelected ? 2 : 1.1}
      rotationIntensity={isSelected ? 0.3 : 0.12}
      floatIntensity={isSelected ? 0.45 : 0.22}
    >
      <group position={skill.position}>
        <mesh
          scale={scale}
          onClick={(event) => {
            event.stopPropagation();
            onSelect(skill.name);
          }}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
        >
          <sphereGeometry args={[0.24, 40, 40]} />
          <meshStandardMaterial
            color={skill.color}
            emissive={skill.color}
            emissiveIntensity={isSelected ? 1.9 : 0.7}
            roughness={0.18}
            metalness={0.45}
          />
        </mesh>

        <mesh scale={scale}>
          <sphereGeometry args={[0.29, 32, 32]} />
          <meshBasicMaterial
            color={skill.color}
            transparent
            opacity={0.09}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0.15, 0]}>
          <torusGeometry args={[0.34, 0.008, 8, 80]} />
          <meshBasicMaterial
            color={skill.color}
            transparent
            opacity={isSelected ? 0.85 : 0.4}
          />
        </mesh>

        <Sparkles
          count={isSelected ? 18 : 5}
          scale={0.85}
          size={2}
          speed={0.35}
          color={skill.color}
        />
      </group>
    </Float>
  );
}

export default function SkillScene() {
  const [selected, setSelected] = useState("Python");

  const selectedSkill = skills.find((skill) => skill.name === selected);

  return (
    <div className="skill-scene-container">
      <div
        style={{
          textAlign: "center",
          marginBottom: "4px",
        }}
      >
        <p
          style={{
            margin: "0 0 5px",
            color: "#67e8f9",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "3px",
          }}
        >
          SKILLVERSE AI
        </p>

        <h2
          style={{
            margin: 0,
            fontSize: "clamp(21px, 4vw, 30px)",
            color: "#f1f5f9",
          }}
        >
          Explore Your Skill Universe
        </h2>

        <p
          style={{
            margin: "8px 0 0",
            color: "#94a3b8",
            fontSize: "13px",
          }}
        >
          Explore the technologies and projects behind my journey
        </p>
      </div>

      <div
        style={{
          width: "100%",
          height: "clamp(280px, 43vw, 390px)",
          position: "relative",
          overflow: "hidden",
          borderRadius: "22px",
          background:
            "radial-gradient(ellipse at center, #111d43 0%, #080e1e 65%, #050914 100%)",
        }}
      >
        <Canvas
          camera={{ position: [0, 0, 5.7], fov: 48 }}
          dpr={[1, 1.7]}
          gl={{ antialias: true, alpha: true }}
        >
          <color attach="background" args={["#080e1e"]} />
          <ambientLight intensity={1.1} />

          <pointLight
            position={[2, 3, 4]}
            intensity={2.5}
            color="#60a5fa"
          />
          <pointLight
            position={[-3, -2, 2]}
            intensity={1.8}
            color="#8b5cf6"
          />

          <Stars
            radius={65}
            depth={45}
            count={700}
            factor={2}
            saturation={0}
            fade
            speed={0.45}
          />

          <EnergyRing radius={2.15} color="#1d4ed8" />
          <EnergyRing
            radius={1.65}
            color="#7c3aed"
            rotation={[0.2, 0.25, 0]}
          />

          <AICore />

          {skills.map((skill) => (
            <SkillOrb
              key={skill.name}
              skill={skill}
              selected={selected}
              onSelect={setSelected}
            />
          ))}

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.35}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={(Math.PI * 2) / 3}
          />
        </Canvas>
      </div>

      <div
        className="skill-node-buttons"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          padding: "18px 10px",
        }}
      >
        {skills.map((skill) => {
          const active = selected === skill.name;

          return (
            <button
              key={skill.name}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(skill.name)}
              style={{
                padding: "10px 16px",
                borderRadius: "25px",
                border: `1px solid ${active ? skill.color : "#34445f"}`,
                background: active ? `${skill.color}22` : "#111c32",
                color: active ? skill.color : "#cbd5e1",
                boxShadow: active ? `0 0 20px ${skill.color}44` : "none",
                fontWeight: active ? 750 : 500,
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
            >
              {skill.name}
            </button>
          );
        })}
      </div>

      {selectedSkill && (
        <div
          style={{
            margin: "0 10px 20px",
            padding: "20px",
            borderRadius: "16px",
            border: `1px solid ${selectedSkill.color}55`,
            background: `linear-gradient(135deg, ${selectedSkill.color}12, #0b1225)`,
            boxShadow: `0 0 25px ${selectedSkill.color}10`,
          }}
        >
          <p
            style={{
              margin: "0 0 6px",
              color: selectedSkill.color,
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "2px",
            }}
          >
            SELECTED SKILL
          </p>

          <h3
            style={{
              margin: 0,
              color: "#f8fafc",
              fontSize: "21px",
            }}
          >
            {selectedSkill.name}
          </h3>

          <p
            style={{
              margin: "12px 0 0",
              color: "#cbd5e1",
              lineHeight: 1.7,
              fontSize: "14px",
            }}
          >
            {selectedSkill.description}
          </p>
        </div>
      )}
    </div>
  );
}

