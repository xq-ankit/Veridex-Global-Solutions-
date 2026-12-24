import { useEffect, useRef } from "react";
import * as THREE from "three";

// A restrained, low-poly data field. It is decorative only and gracefully disappears
// if WebGL is unavailable or the visitor prefers reduced motion.
export default function ThreeAccent({ dark }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const host = mountRef.current;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer, frameId, observer;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const points = [];
    const rows = 9;
    const cols = 13;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * 0.72;
        const y = (r - (rows - 1) / 2) * 0.62;
        const z = Math.sin(c * 0.48) * 0.22 + Math.cos(r * 0.6) * 0.18;
        points.push(new THREE.Vector3(x, y, z));
      }
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.PointsMaterial({
      color: dark ? 0x55c8ff : 0x0879c9,
      size: 0.055,
      transparent: true,
      opacity: dark ? 0.82 : 0.68,
      sizeAttenuation: true
    });
    const cloud = new THREE.Points(geometry, material);
    group.add(cloud);

    const linePositions = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (c < cols - 1) linePositions.push(points[i], points[i + 1]);
        if (r < rows - 1) linePositions.push(points[i], points[i + cols]);
        if (r < rows - 1 && c < cols - 1 && (r + c) % 3 === 0) linePositions.push(points[i], points[i + cols + 1]);
      }
    }
    const wireGeometry = new THREE.BufferGeometry().setFromPoints(linePositions.flat());
    const wireMaterial = new THREE.LineBasicMaterial({
      color: dark ? 0x168ed3 : 0x3c9bd2,
      transparent: true,
      opacity: dark ? 0.24 : 0.19
    });
    const wires = new THREE.LineSegments(wireGeometry, wireMaterial);
    group.add(wires);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.7, 0.012, 6, 100),
      new THREE.MeshBasicMaterial({ color: dark ? 0x27b9ed : 0x0b79c7, transparent: true, opacity: 0.2 })
    );
    ring.rotation.x = 1.15;
    ring.rotation.y = -0.3;
    group.add(ring);

    const resize = () => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    let active = true;
    observer = new IntersectionObserver(([entry]) => { active = entry.isIntersecting; });
    observer.observe(host);

    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!active) return;
      const t = clock.getElapsedTime();
      group.rotation.y = Math.sin(t * 0.16) * 0.12;
      group.rotation.x = Math.cos(t * 0.13) * 0.07;
      ring.rotation.z = t * 0.035;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      geometry.dispose(); material.dispose(); wireGeometry.dispose(); wireMaterial.dispose();
      ring.geometry.dispose(); ring.material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [dark]);

  return <div className="three-accent" ref={mountRef} aria-hidden="true" />;
}
