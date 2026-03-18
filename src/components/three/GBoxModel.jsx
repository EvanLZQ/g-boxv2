import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function GBoxModel({ className = '', size = 'large' }) {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const boxRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 1000);
    camera.position.set(6, 3, 6);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const backLight = new THREE.DirectionalLight(0xffffff, 0.3);
    backLight.position.set(-10, 5, -5);
    scene.add(backLight);

    // G-Box Model
    const scale = size === 'small' ? 0.6 : 1;
    const boxGroup = new THREE.Group();
    boxRef.current = boxGroup;

    // Main body (4m x 4m x 8m ratio = 2 x 2 x 4)
    const bodyGeometry = new THREE.BoxGeometry(4 * scale, 2 * scale, 2 * scale);
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x1B4332,
      metalness: 0.3,
      roughness: 0.4
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    boxGroup.add(body);

    // Gold stripe
    const stripeGeometry = new THREE.PlaneGeometry(3.2 * scale, 0.15 * scale);
    const stripeMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xD4AF37,
      metalness: 0.6,
      roughness: 0.3
    });
    
    const stripeFront = new THREE.Mesh(stripeGeometry, stripeMaterial);
    stripeFront.position.z = 1.01 * scale;
    boxGroup.add(stripeFront);

    const stripeBack = new THREE.Mesh(stripeGeometry, stripeMaterial);
    stripeBack.position.z = -1.01 * scale;
    stripeBack.rotation.y = Math.PI;
    boxGroup.add(stripeBack);

    // Door indication
    const doorGeometry = new THREE.PlaneGeometry(1.2 * scale, 1.7 * scale);
    const doorMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x0D2818,
      metalness: 0.2,
      roughness: 0.6
    });
    const door = new THREE.Mesh(doorGeometry, doorMaterial);
    door.position.x = 2.01 * scale;
    door.rotation.y = Math.PI / 2;
    boxGroup.add(door);

    // Window
    const windowGeometry = new THREE.PlaneGeometry(1.2 * scale, 0.6 * scale);
    const windowMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x87CEEB,
      metalness: 0.8,
      roughness: 0.1,
      transparent: true,
      opacity: 0.7
    });
    const windowMesh = new THREE.Mesh(windowGeometry, windowMaterial);
    windowMesh.position.set(-1 * scale, 0.4 * scale, 1.02 * scale);
    boxGroup.add(windowMesh);

    // Logo area (gold rectangle)
    const logoGeometry = new THREE.PlaneGeometry(0.8 * scale, 0.3 * scale);
    const logoMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xD4AF37,
      metalness: 0.7,
      roughness: 0.2
    });
    const logo = new THREE.Mesh(logoGeometry, logoMaterial);
    logo.position.set(1 * scale, 0.6 * scale, 1.02 * scale);
    boxGroup.add(logo);

    scene.add(boxGroup);

    // Ground shadow
    const groundGeometry = new THREE.PlaneGeometry(10, 10);
    const groundMaterial = new THREE.ShadowMaterial({ opacity: 0.2 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.2 * scale;
    ground.receiveShadow = true;
    scene.add(ground);

    // Animation
    let time = 0;
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      time += 0.01;
      
      if (boxRef.current) {
        boxRef.current.rotation.y += 0.003;
        boxRef.current.position.y = Math.sin(time) * 0.1;
      }
      
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (rendererRef.current && container) {
        container.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
    };
  }, [size]);

  return (
    <div 
      ref={containerRef} 
      className={`w-full h-full ${className}`}
      style={{ minHeight: '300px' }}
    />
  );
}