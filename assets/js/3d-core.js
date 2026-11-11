// Interactive 3D Monochrome Kinetic Sculpture (Three.js WebGL)
(function init3DCore() {
  function start() {
    const canvas = document.getElementById('canvas3d');
    const stage = document.getElementById('heroStage');
    if (!canvas || !stage || typeof THREE === 'undefined') {
      setTimeout(start, 40);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Studio Monochrome Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.6);
    rimLight.position.set(-5, -4, -4);
    scene.add(rimLight);

    // Dynamic mouse specular point light
    const mouseLight = new THREE.PointLight(0xffffff, 2.5, 15);
    mouseLight.position.set(0, 0, 4.5);
    scene.add(mouseLight);

    // Group container
    const group = new THREE.Group();
    scene.add(group);

    // 1. Central Core: Chrome / Obsidian Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.45, 0.44, 128, 32, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x141418,
      roughness: 0.14,
      metalness: 0.95,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    group.add(knot);

    // 2. Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(2.75, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.14
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    group.add(cage);

    // 3. Gyro Rings
    const ring1Geo = new THREE.TorusGeometry(2.3, 0.02, 16, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.85
    });
    const ring1 = new THREE.Mesh(ring1Geo, ringMat);
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.55, 0.018, 16, 100);
    const ring2 = new THREE.Mesh(ring2Geo, ringMat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    group.add(ring2);

    // 4. Stardust Particles
    const partCount = 150;
    const partGeo = new THREE.BufferGeometry();
    const partPos = new Float32Array(partCount * 3);
    for (let i = 0; i < partCount * 3; i += 3) {
      partPos[i] = (Math.random() - 0.5) * 8.5;
      partPos[i + 1] = (Math.random() - 0.5) * 8.5;
      partPos[i + 2] = (Math.random() - 0.5) * 8.5;
    }
    partGeo.setAttribute('position', new THREE.BufferAttribute(partPos, 3));
    const partMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.045,
      transparent: true,
      opacity: 0.5
    });
    const particles = new THREE.Points(partGeo, partMat);
    group.add(particles);

    // Mouse Interaction
    let isDragging = false;
    let prevMouseX = 0, prevMouseY = 0;
    let targetRotX = 0, targetRotY = 0;
    let autoRotY = 0;

    window.addEventListener('pointermove', (e) => {
      const rx = (e.clientX / window.innerWidth) * 2 - 1;
      const ry = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseLight.position.x = rx * 4.5;
      mouseLight.position.y = ry * 4.5;

      if (isDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        targetRotY += deltaX * 0.008;
        targetRotX += deltaY * 0.008;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      } else {
        targetRotX = ry * 0.45;
        targetRotY = rx * 0.65;
      }
    });

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
    });

    function handleResize() {
      if (!stage) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', handleResize);
    if (window.ResizeObserver) {
      new ResizeObserver(handleResize).observe(stage);
    }

    let clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();

      autoRotY += delta * 0.35;
      cage.rotation.y -= delta * 0.15;
      cage.rotation.x += delta * 0.08;
      ring1.rotation.z += delta * 0.22;
      ring2.rotation.z -= delta * 0.18;
      particles.rotation.y += delta * 0.04;

      group.rotation.x += (targetRotX - group.rotation.x) * 0.06;
      group.rotation.y += (targetRotY + (isDragging ? 0 : autoRotY * 0.2) - group.rotation.y) * 0.06;

      renderer.render(scene, camera);
    }
    animate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
