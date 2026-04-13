import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const HeroCanvas = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Scene Setup ─────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    let renderer;
    let isWebGL = true;

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      console.warn('Hero Engine: WebGL restricted. Switching to 2D Fallback.', e);
      isWebGL = false;
    }

    if (!isWebGL || !renderer) {
      render2DFallback(mount);
      return;
    }

    // ── 3D Initialization (Scroll Responsive) ────────────────
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Massive Particle Swarm ────────────────────────────────
    const particleCount = 2000;
    const posArray = new Float32Array(particleCount * 3);
    const colArray = new Float32Array(particleCount * 3);
    const palette = [new THREE.Color('#6366f1'), new THREE.Color('#8b5cf6'), new THREE.Color('#06b6d4')];

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3] = (Math.random() - 0.5) * 20;
      posArray[i * 3 + 1] = (Math.random() - 0.5) * 20;
      posArray[i * 3 + 2] = (Math.random() - 0.5) * 10;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colArray[i * 3] = c.r; colArray[i * 3 + 1] = c.g; colArray[i * 3 + 2] = c.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colArray, 3));
    const particles = new THREE.Points(particleGeo, new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.7 }));
    scene.add(particles);

    // ── Hero Objects ────────────────────────────────────────
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(1.8, 0.3, 24, 80),
      new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.12 })
    );
    torus.position.set(3.5, -0.5, -2);
    scene.add(torus);

    const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.8, 1),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.18 })
    );
    ico.position.set(-3.5, 1.2, -1);
    scene.add(ico);

    // ── Interaction State ────────────────────────────────────
    let mouseX = 0, mouseY = 0;
    let scrollY = 0;
    let targetScrollY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => { targetScrollY = window.scrollY; };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll);

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // ── Animation Loop ───────────────────────────────────────
    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      scrollY += (targetScrollY - scrollY) * 0.05;
      const sf = scrollY * 0.002;

      particles.rotation.y = t * 0.03 + sf * 0.5;
      particles.position.y = -sf * 2;

      torus.rotation.x = t * 0.25 + sf * 2;
      torus.rotation.y = t * 0.15 + sf;
      torus.position.y = -0.5 - sf * 3;

      ico.rotation.z = t * 0.18 + sf * 1.5;
      ico.position.y = 1.2 - sf * 2.5;

      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 0.3 - camera.position.y - sf) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount && mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  // ── 2D Engine Fallback (Scroll Responsive) ───────────────
  const render2DFallback = (mount) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    mount.appendChild(canvas);
    let w, h;
    const resize = () => { w = canvas.width = mount.clientWidth; h = canvas.height = mount.clientHeight; };
    window.addEventListener('resize', resize);
    resize();

    const particles2D = Array.from({ length: 150 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      s: Math.random() * 2,
      vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5
    }));

    const animate2D = () => {
      ctx.clearRect(0, 0, w, h);
      const offset = window.scrollY * 0.2;
      ctx.fillStyle = 'rgba(99, 102, 241, 0.4)';
      particles2D.forEach(p => {
        p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
        const dy = (p.y - offset + h) % h;
        ctx.beginPath(); ctx.arc(p.x, dy, p.s, 0, Math.PI * 2); ctx.fill();
        particles2D.forEach(p2 => {
          const dy2 = (p2.y - offset + h) % h;
          const dist = Math.hypot(p.x - p2.x, dy - dy2);
          if (dist < 100) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - dist / 100)})`;
            ctx.beginPath(); ctx.moveTo(p.x, dy); ctx.lineTo(p2.x, dy2); ctx.stroke();
          }
        });
      });
      requestAnimationFrame(animate2D);
    };
    animate2D();
  };

  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
};

export default HeroCanvas;