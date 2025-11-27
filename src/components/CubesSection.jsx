'use client';
import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function ImageCube({ position, imageUrl, rotationOffset, scrollProgress }) {
  const meshRef = useRef();
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      imageUrl,
      (loadedTexture) => {
        setTexture(loadedTexture);
      },
      undefined,
      (error) => {
        console.error('Error loading texture:', error);
      }
    );
  }, [imageUrl]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = scrollProgress * Math.PI * 2 + rotationOffset;
      meshRef.current.rotation.x = scrollProgress * Math.PI * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      {texture ? (
        <meshStandardMaterial map={texture} />
      ) : (
        <meshStandardMaterial color="#4a90e2" />
      )}
    </mesh>
  );
}

function Scene({ scrollProgress }) {
  const { viewport } = useThree();
  
  const spacing = viewport.width > 6 ? 2.5 : 1.8;
  const verticalOffset = scrollProgress * 4;
  
  const scatteredPositions = [
    [-spacing * 1.2, 2 - verticalOffset, 0],
    [-spacing * 0.4, 2.5 - verticalOffset, -0.5],
    [spacing * 0.4, 2.2 - verticalOffset, 0.3],
    [spacing * 1.2, 2.8 - verticalOffset, -0.2],
    [-spacing * 0.8, 1.5 - verticalOffset, 0.5],
    [spacing * 0.8, 1.8 - verticalOffset, -0.3],
  ];
  
  const arrangedPositions = [
    [-spacing * 1.5, 1, 0],
    [-spacing * 1.5, -0.5, 0],
    [-spacing * 1.5, -2, 0],
    [spacing * 1.5, 1, 0],
    [spacing * 1.5, -0.5, 0],
    [spacing * 1.5, -2, 0],
  ];
  
  
  const progress = Math.min(scrollProgress * 2, 1);
  const positions = scatteredPositions.map((start, i) => {
    const end = arrangedPositions[i];
    return [
      start[0] + (end[0] - start[0]) * progress,
      start[1] + (end[1] - start[1]) * progress,
      start[2] + (end[2] - start[2]) * progress,
    ];
  });

const images = [
  '/images/img1.jpg',
  '/images/img2.jpg',
  '/images/img3.jpg',
  '/images/img4.jpg',
  '/images/img5.jpg',
  '/images/img6.jpg',
];
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, -5, -5]} intensity={0.4} />
      
      {positions.map((pos, i) => (
        <ImageCube
          key={i}
          position={pos}
          imageUrl={images[i]}
          rotationOffset={i * Math.PI / 3}
          scrollProgress={scrollProgress}
        />
      ))}
    </>
  );
}

export default function CubesSection() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;
      
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / (sectionHeight - windowHeight)));
      
      setScrollProgress(progress);
      
      setContentVisible(progress > 0.4 && progress < 0.9);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="cubes-section">
      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ antialias: true }}
        >
          <Scene scrollProgress={scrollProgress} />
        </Canvas>
      </div>
      
      <div className={`content-overlay ${contentVisible ? 'visible' : ''}`}>
        <h2 className="content-title">Where innovation meets precision.</h2>
        <p className="content-description">
          Symphonia unites visionary thinkers, creative architects, and analytical 
          experts, collaborating seamlessly to transform challenges into opportunities. 
          Together, we deliver tailored solutions that drive impact and inspire growth.
        </p>
      </div>
    </section>
  );
}