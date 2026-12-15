import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Floating glossy 3D shapes behind the hero, following the mouse.
export default function HeroScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the hero still works without the scene
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const key = new THREE.DirectionalLight(0xfff1dc, 2.4);
    key.position.set(5, 6, 8);
    scene.add(key);
    const rim = new THREE.PointLight(0x8f9bff, 40, 30);
    rim.position.set(-6, -3, 4);
    scene.add(rim);
    const warm = new THREE.PointLight(0xff7a4a, 30, 30);
    warm.position.set(6, -4, 2);
    scene.add(warm);

    const mat = (color, extra = {}) =>
      new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.15, ...extra });

    const group = new THREE.Group();
    scene.add(group);

    const objects = [
      { mesh: new THREE.Mesh(new THREE.TorusKnotGeometry(1.25, 0.42, 200, 32), mat(0xc6ff3d)), pos: [6.9, 2.95, -0.5], spin: [0.25, 0.35], scale: 0.55 },
      { mesh: new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 0), mat(0xffffff, { flatShading: true })), pos: [0.1, 2.9, -0.5], spin: [0.4, 0.2], scale: 0.7 },
      { mesh: new THREE.Mesh(new RoundedBoxGeometry(1.3, 1.3, 1.3, 6, 0.28), mat(0xff5a4e)), pos: [5.7, -3.0, 0.5], spin: [0.3, 0.45], scale: 0.85 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.5, 48, 48), mat(0x0d0f1a)), pos: [3.4, 3.4, -2], spin: [0, 0], scale: 0.8 },
      { mesh: new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.22, 32, 64), mat(0xffb3ff)), pos: [-0.2, -2.8, 0.5], spin: [0.5, 0.3], scale: 1 },
    ];
    objects.forEach((o, i) => {
      o.mesh.position.set(...o.pos);
      o.mesh.scale.setScalar(o.scale || 1);
      o.base = o.pos;
      o.phase = i * 1.3;
      group.add(o.mesh);
    });

    // Soft particle field
    const pCount = 220;
    const pGeo = new THREE.BufferGeometry();
    const arr = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.045, transparent: true, opacity: 0.5 }));
    scene.add(particles);

    // Layout: shapes sit right of the text on wide screens, behind it on narrow ones
    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const narrow = w < 760;
      // on wide screens the shapes frame the terminal card (right half of the hero)
      group.position.x = narrow ? -3.1 : (camera.aspect * 4.37) * 0.02;
      group.position.y = narrow ? -0.3 : 0;
      group.scale.setScalar(narrow ? 1.0 : 1);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let scrollY = 0;
    const onScroll = () => (scrollY = window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });

    const clock = new THREE.Clock();
    let raf;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(mount);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      objects.forEach((o) => {
        o.mesh.rotation.x = t * o.spin[0];
        o.mesh.rotation.y = t * o.spin[1];
        o.mesh.position.y = o.base[1] + Math.sin(t * 0.9 + o.phase) * 0.25;
      });
      group.rotation.y = mouse.x * 0.12;
      group.rotation.x = mouse.y * 0.08;
      group.position.z = Math.sin(t * 0.4) * 0.2;
      camera.position.y = -scrollY * 0.004;
      particles.rotation.y = t * 0.02;
      renderer.render(scene, camera);
    };

    if (reduce) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        obj.material?.dispose?.();
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="hero-scene" ref={mountRef} aria-hidden="true" />;
}
