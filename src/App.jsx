import { useState, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  PerspectiveCamera,
  Html,
  Float
} from '@react-three/drei'
import * as THREE from 'three'

// --- Components ---

function Wall({ position, rotation, args = [12, 7], color = "#ffffff" }) {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={args} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  )
}

function BoxMesh({ args, position, color, rotation = [0, 0, 0], onClick }) {
  return (
    <mesh position={position} rotation={rotation} onClick={onClick}>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

function Frame({ position, rotation, width = 0.8, height = 1, title, content }) {
  return (
    <group position={position} rotation={rotation}>
      <BoxMesh args={[width + 0.1, height + 0.1, 0.05]} position={[0, 0, 0]} color="#333" />
      <BoxMesh args={[width, height, 0.06]} position={[0, 0, 0.01]} color="#fff" />
      <Html
        transform
        distanceFactor={1.5}
        position={[0, 0, 0.07]}
        occlude
      >
        <div style={{ width: `${width * 150}px`, textAlign: 'center', color: '#333' }}>
          <h4 style={{ margin: '0 0 4px 0', fontSize: '10px', color: '#2c9faf' }}>{title}</h4>
          <div style={{ fontSize: '8px' }}>{content}</div>
        </div>
      </Html>
    </group>
  )
}

function Character3D({ position, isNight }) {
  const shirtColor = "#f0ece4" // Base white for the plaid shirt
  const skinColor = "#dfc4b2"
  const hairColor = "#1a1a1a"

  return (
    <group position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <BoxMesh args={[1, 0.5, 1.8]} position={[0, 0.3, 0]} color={shirtColor} />
      <BoxMesh args={[1.02, 0.52, 0.05]} position={[0, 0.3, 0.4]} color="#b0bec5" />
      <BoxMesh args={[1.02, 0.52, 0.05]} position={[0, 0.3, -0.4]} color="#b0bec5" />
      <BoxMesh args={[0.05, 0.52, 1.82]} position={[0.2, 0.3, 0]} color="#b0bec5" />
      <BoxMesh args={[0.05, 0.52, 1.82]} position={[-0.2, 0.3, 0]} color="#b0bec5" />

      <group position={[0, 0.5, 1.3]}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
        <mesh position={[0, 0.05, 0.05]}>
          <sphereGeometry args={[0.37, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>
        <BoxMesh args={[0.5, 0.2, 0.3]} position={[0, 0.25, -0.1]} color={hairColor} />
      </group>

      <group position={[0.65, 0.3, 0.3]} rotation={[0, -0.4, -0.2]}>
        <BoxMesh args={[0.2, 0.2, 0.8]} position={[0, 0, 0]} color={shirtColor} />
        <BoxMesh args={[0.18, 0.18, 0.2]} position={[0, 0, 0.45]} color={skinColor} />
      </group>
      <group position={[-0.65, 0.3, 0.3]} rotation={[0, 0.4, 0.2]}>
        <BoxMesh args={[0.2, 0.2, 0.8]} position={[0, 0, 0]} color={shirtColor} />
        <BoxMesh args={[0.18, 0.18, 0.2]} position={[0, 0, 0.45]} color={skinColor} />
      </group>

      <BoxMesh args={[0.8, 0.4, 1]} position={[0, 0.25, -1.2]} color="#333" />
    </group>
  )
}

function Lamp({ position, isNight, onToggle }) {
  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onToggle(); }} style={{ cursor: 'pointer' }}>
      <BoxMesh args={[0.3, 0.1, 0.3]} position={[0, 0, 0]} color="#333" />
      <BoxMesh args={[0.05, 0.5, 0.05]} position={[0, 0.25, 0]} color="#555" />
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.2, 0.4, 0.4, 16]} />
        <meshStandardMaterial
          color={isNight ? "#ffeb3b" : "#fff"}
          emissive={isNight ? "#ffeb3b" : "#000"}
          emissiveIntensity={isNight ? 1.5 : 0}
        />
      </mesh>
      {isNight && (
        <pointLight position={[0, 0.6, 0]} intensity={2.0} distance={10} color="#fff1e0" />
      )}
    </group>
  )
}

function BedScene({ position, isNight, onToggleLamp }) {
  return (
    <group position={position}>
      <BoxMesh args={[0.8, 0.8, 0.8]} position={[-2.4, 0.4, -2]} color="#8b5e3c" />
      <BoxMesh args={[0.8, 0.8, 0.8]} position={[2.4, 0.4, -2]} color="#8b5e3c" />
      <Lamp position={[-2.4, 0.8, -2]} isNight={isNight} onToggle={onToggleLamp} />
      <BoxMesh args={[3.8, 0.5, 5.5]} position={[0, 0.25, 0]} color="#5d4037" />
      <BoxMesh args={[3.6, 0.6, 5.3]} position={[0, 0.8, 0]} color="#ffffff" />
      <Character3D position={[0, 1.1, -0.5]} isNight={isNight} />
      <BoxMesh args={[3.7, 0.4, 4.2]} position={[0, 1.25, 0.8]} color="#2c9faf" />
      <group position={[0, 1.15, -2.1]}>
        <BoxMesh args={[1.4, 0.4, 1.0]} position={[-0.8, 0, 0]} color="#fdfdfd" />
        <BoxMesh args={[1.4, 0.4, 1.0]} position={[0.8, 0, 0]} color="#fdfdfd" />
      </group>
    </group>
  )
}

function ScandiChair({ position, rotation, isNight }) {
  const cushionColor = isNight ? "#607d8b" : "#adc9d1"
  return (
    <group position={position} rotation={rotation}>
      <BoxMesh args={[1.5, 0.3, 1.5]} position={[0, 0.5, 0]} color="#8b5e3c" />
      <BoxMesh args={[1.4, 0.4, 1.4]} position={[0, 0.8, 0]} color={cushionColor} />
      <BoxMesh args={[1.5, 1.5, 0.2]} position={[0, 1.4, -0.7]} color="#8b5e3c" />
      <BoxMesh args={[1.3, 1.2, 0.2]} position={[0, 1.6, -0.6]} color={cushionColor} />
      <BoxMesh args={[0.1, 0.5, 0.1]} position={[-0.6, 0.25, -0.6]} color="#5d4037" />
      <BoxMesh args={[0.1, 0.5, 0.1]} position={[0.6, 0.25, -0.6]} color="#5d4037" />
      <BoxMesh args={[0.1, 0.5, 0.1]} position={[-0.6, 0.25, 0.6]} color="#5d4037" />
      <BoxMesh args={[0.1, 0.5, 0.1]} position={[0.6, 0.25, 0.6]} color="#5d4037" />
    </group>
  )
}

function ResumeWallCard({ title, content, position, rotation, width = "450px", isNight }) {
  const bgColor = isNight ? "rgba(30, 41, 59, 0.95)" : "rgba(255,255,255,0.95)"
  const textColor = isNight ? "#e2e8f0" : "#4d4d4d"

  return (
    <Html
      transform
      distanceFactor={4}
      position={position}
      rotation={rotation}
      occlude
    >
      <div className="resume-panel" style={{
        width,
        maxHeight: '400px',
        overflowY: 'auto',
        padding: '24px',
        background: bgColor,
        borderRadius: '12px',
        boxShadow: isNight ? '0 20px 40px rgba(0,0,0,0.6)' : '0 20px 40px rgba(0,0,0,0.1)',
        transition: 'all 0.5s ease',
        pointerEvents: 'auto',
        border: isNight ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)'
      }}>
        <h2 style={{ fontSize: '1.5rem', color: '#2c9faf', margin: '0 0 15px 0', borderLeft: '4px solid #2c9faf', paddingLeft: '12px' }}>{title}</h2>
        <div style={{ fontSize: '0.9rem', lineHeight: '1.6', color: textColor }}>
          {content}
        </div>
      </div>
    </Html>
  )
}

// --- Main Scene ---

function Scene({ isNight, setIsNight }) {
  const backWallColor = isNight ? "#1e293b" : "#adc9d1"
  const wallColor = isNight ? "#0f172a" : "#f8fafc"
  const floorColor = isNight ? "#2c1e14" : "#e8e0d5"

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 4, 10]} fov={50} />
      <OrbitControls
        target={[0, 1.5, 0]}
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
      />

      <ambientLight intensity={isNight ? 0.2 : 0.6} />
      <directionalLight position={[-10, 12, 10]} intensity={isNight ? 0.1 : 0.7} color="#ffffff" />

      <Wall position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} args={[14, 14]} color={floorColor} />

      {/* --- BACK WALL: ABOUT & EXPERIENCE --- */}
      <group position={[0, 3.5, -5]}>
        <Wall color={backWallColor} args={[12, 7]} />
        <BoxMesh args={[6, 0.15, 0.6]} position={[0, 0.8, 0.3]} color="#8b5e3c" />
        <Frame position={[-1.8, 1.4, 0.1]} title="TECH" content="Next.js" />
        <Frame position={[-0.6, 1.4, 0.1]} title="CORES" content="Python" />
        <Frame position={[0.6, 1.4, 0.1]} title="DATA" content="Tableau" />
        <Frame position={[1.8, 1.4, 0.1]} title="FRONT" content="React" />

        <ResumeWallCard
          title="ABOUT"
          position={[-2.8, 2.8, 0.1]}
          width="320px"
          isNight={isNight}
          content={
            <p style={{ margin: 0 }}>
              Data Analyst and Frontend Developer blending logic with creativity.
              Currently exploring data science and crafting impactful solutions.
              Passionate about turning data into actionable insights 🚀
            </p>
          }
        />

        <ResumeWallCard
          title="WORK EXPERIENCE"
          position={[1.8, 2.8, 0.1]}
          width="480px"
          isNight={isNight}
          content={
            <>
              <div style={{ marginBottom: '15px' }}>
                <strong style={{ color: '#2c9faf' }}>Zidio Development (Frontend Dev)</strong>
                <p style={{ margin: '2px 0', fontSize: '0.8rem', opacity: 0.8 }}>Jun 2024 - Sep 2024</p>
                <ul style={{ paddingLeft: '15px', margin: '5px 0' }}>
                  <li>Integrated APIs for auth/payments, boosting efficiency by 40%</li>
                  <li>Built 10+ interactive components and dynamic dashboards</li>
                  <li>Optimized load times by 30% using Redux and lazy loading</li>
                </ul>
              </div>
              <div>
                <strong style={{ color: '#2c9faf' }}>Ingelt Marketing (Frontend Dev)</strong>
                <p style={{ margin: '2px 0', fontSize: '0.8rem', opacity: 0.8 }}>Feb 2024 - Apr 2024</p>
                <ul style={{ paddingLeft: '15px', margin: '5px 0' }}>
                  <li>Developed responsive UIs with React and Tailwind CSS</li>
                  <li>Implemented interactive animations to enhance engagement</li>
                </ul>
              </div>
            </>
          }
        />
      </group>

      {/* --- LEFT WALL: PROJECTS & HACKATHONS --- */}
      <group position={[-6, 3.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <Wall color={wallColor} args={[10, 7]} />
        <ResumeWallCard
          title="MY PROJECTS"
          position={[-2, 1.2, 0.1]}
          width="400px"
          isNight={isNight}
          content={
            <>
              <div style={{ marginBottom: '15px' }}>
                <strong>Skycaster (Map Application)</strong>
                <p style={{ margin: '3px 0' }}>Interactive map for route planning with real-time weather integration. React, TS, Mapbox, Prisma.</p>
              </div>
              <div>
                <strong>Dukaan Portal</strong>
                <p style={{ margin: '3px 0' }}>Animated UI component store for developers. React, Stripe, Shadcn, Tailwind.</p>
              </div>
            </>
          }
        />
        <ResumeWallCard
          title="HACKATHONS"
          position={[-2, 4.2, 0.1]}
          width="400px"
          isNight={isNight}
          content={
            <>
              <div style={{ marginBottom: '10px' }}>
                <strong>Sainya Ranakshetram 2.0 (Indian Army)</strong>
                <p style={{ margin: 0, fontSize: '0.85rem' }}>Qualified for Level 3 in Cybersecurity hackathon. Demonstrated expertise in ethical hacking.</p>
              </div>
              <div>
                <strong>IBM Hack Challenge</strong>
                <p style={{ margin: 0, fontSize: '0.85rem' }}>Built EV Charging Infrastructure search tools and data systems.</p>
              </div>
            </>
          }
        />
      </group>

      {/* --- RIGHT WALL: SKILLS & EDUCATION --- */}
      <group position={[6, 3.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <Wall color={wallColor} args={[10, 7]} />
        <ResumeWallCard
          title="SKILLS"
          position={[-1, 4.2, 0.1]}
          width="350px"
          isNight={isNight}
          content={
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <span style={{ color: '#2c9faf' }}>• React / Next.js</span>
              <span style={{ color: '#2c9faf' }}>• JavaScript / Python</span>
              <span style={{ color: '#2c9faf' }}>• SQL / Excel</span>
              <span style={{ color: '#2c9faf' }}>• Data Analytics</span>
              <span style={{ color: '#2c9faf' }}>• Tableau / Power BI</span>
              <span style={{ color: '#2c9faf' }}>• NumPy / Pandas</span>
              <span style={{ color: '#2c9faf' }}>• Matplotlib / Git</span>
              <span style={{ color: '#2c9faf' }}>• Tailwind CSS</span>
            </div>
          }
        />
        <ResumeWallCard
          title="EDUCATION"
          position={[-1, 1.0, 0.1]}
          width="350px"
          isNight={isNight}
          content={
            <>
              <strong>Inderprastha Engg College</strong>
              <p style={{ margin: '2px 0' }}>B.Tech Information Technology (2020 - 2024)</p>
              <hr style={{ opacity: 0.1, margin: '10px 0' }} />
              <strong>Carmel Convent School</strong>
              <p style={{ margin: '2px 0' }}>General Education (2006 - 2020)</p>
            </>
          }
        />
        <ScandiChair position={[-2, -3, 2]} rotation={[0, -Math.PI / 4, 0]} isNight={isNight} />
      </group>

      <BedScene position={[0, -0.5, -2]} isNight={isNight} onToggleLamp={() => setIsNight(!isNight)} />
      <Wall position={[0, 7, 0]} rotation={[Math.PI / 2, 0, 0]} args={[13, 13]} color={isNight ? "#121212" : "#ffffff"} />
    </>
  )
}

export default function App() {
  const [isNight, setIsNight] = useState(false)

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: isNight ? '#020617' : '#f8fafc',
      transition: 'background 0.5s ease',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      <div className="overlay" style={{
        position: 'absolute',
        top: '2rem',
        left: '2rem',
        textAlign: 'left',
        zIndex: 10
      }}>
        <h1 style={{ color: '#2c9faf', fontWeight: 'bold', fontSize: '2.5rem', margin: 0 }}>DIVYANSH SRIVASTAVA</h1>
        <p style={{ color: isNight ? '#94a3b8' : '#64748b', fontSize: '1.2rem', margin: '5px 0' }}>Frontend Developer & Data Analyst</p>
      </div>

      <div className="instructions" style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        color: isNight ? '#94a3b8' : '#64748b',
        zIndex: 10,
        pointerEvents: 'none',
        fontSize: '0.9rem',
        letterSpacing: '0.05em'
      }}>
        {isNight ? "TURN ON THE LIGHTS" : "EXPERIENCE THE NIGHT"}
      </div>

      <Canvas>
        <Scene isNight={isNight} setIsNight={setIsNight} />
      </Canvas>
    </div>
  )
}
