// NAME: NeoWave Stage
// AUTHOR: Renaud
// DESCRIPTION: Ciel, soleil, montagnes et grille de la page 404, en three.js derrière Spotify.

(function NeoWaveStage() {
  if (!window.THREE || !document.body) {
    setTimeout(NeoWaveStage, 80);
    return;
  }

  if (document.getElementById("neowave-stage")) return;

  const { THREE } = window;
  const PATH_BACK = "M0 220V168l120-78 90 52 150-112 100 70 80-96 120 88 160-130 100 74 90-48 130 92 160-120 90 64 50-30V220Z";
  const PATH_FRONT = "M0 220V190l80-36 70 28 110-62 90 48 70-40 100 56 140-78 90 50 80-28 120 64 130-70 90 42 80-24 90 38 100-46V220Z";

  function parsePath(path) {
    const tokens = path.match(/[a-zA-Z]|-?\d*\.?\d+/g) || [];
    const points = [];
    let command = "";
    let x = 0;
    let y = 0;
    let index = 0;

    while (index < tokens.length) {
      if (/[a-zA-Z]/.test(tokens[index])) {
        command = tokens[index];
        index += 1;
        continue;
      }
      if (command === "M") {
        x = Number(tokens[index]);
        y = Number(tokens[index + 1]);
        index += 2;
      } else if (command === "V") {
        y = Number(tokens[index]);
        index += 1;
      } else if (command === "l") {
        x += Number(tokens[index]);
        y += Number(tokens[index + 1]);
        index += 2;
      } else {
        break;
      }
      points.push([x, Math.max(0, Math.min(220, y))]);
    }

    return points;
  }

  function mountainGeometry(path) {
    const points = parsePath(path);
    const shape = new THREE.Shape();
    points.forEach(([px, py], pointIndex) => {
      const x = px / 1440 - 0.5;
      const y = 1 - py / 220;
      if (pointIndex === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
    return new THREE.ShapeGeometry(shape);
  }

  function canvasTexture(width, height, draw) {
    const plate = document.createElement("canvas");
    plate.width = width;
    plate.height = height;
    draw(plate.getContext("2d"), width, height);
    const texture = new THREE.CanvasTexture(plate);
    texture.flipY = false;
    texture.needsUpdate = true;
    return texture;
  }

  const skyTexture = canvasTexture(8, 512, (context, width, height) => {
    const gradient = context.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "#050010");
    gradient.addColorStop(0.28, "#120326");
    gradient.addColorStop(0.56, "#3a0a4e");
    gradient.addColorStop(0.78, "#c4185a");
    gradient.addColorStop(0.92, "#ff7a3c");
    gradient.addColorStop(1, "#ffd27a");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
  });

  // Same disc as .nfSun on renaudfradin.vercel.app: 420px circle, stripes centered
  // on the background-position stops, plus the three box-shadows (40 / 90 / 160).
  const SUN_PX = 420;
  const SUN_GLOW = 160;
  const SUN_FRAME = SUN_PX + SUN_GLOW * 2;
  const sunTexture = canvasTexture(1024, 1024, (context, size) => {
    const scale = size / SUN_FRAME;
    const center = size / 2;
    const bands = [
      [0.18, 2],
      [0.28, 3],
      [0.38, 4],
      [0.49, 6],
      [0.61, 9],
      [0.74, 12],
      [0.88, 16],
    ];

    context.translate(center, center);
    context.scale(scale, scale);
    context.shadowColor = "#7b2cff59";
    context.shadowBlur = SUN_GLOW;
    context.fillStyle = "#7b2cff";
    context.beginPath();
    context.arc(0, 0, SUN_PX / 2, 0, Math.PI * 2);
    context.fill();
    context.shadowColor = "#ff2a6d73";
    context.shadowBlur = 90;
    context.fillStyle = "#ff2a6d";
    context.beginPath();
    context.arc(0, 0, SUN_PX / 2, 0, Math.PI * 2);
    context.fill();
    context.shadowColor = "#ffa03cbf";
    context.shadowBlur = 40;
    context.fillStyle = "#ffa03c";
    context.beginPath();
    context.arc(0, 0, SUN_PX / 2, 0, Math.PI * 2);
    context.fill();
    context.shadowColor = "transparent";
    context.shadowBlur = 0;

    const gradient = context.createLinearGradient(0, -SUN_PX / 2, 0, SUN_PX / 2);
    gradient.addColorStop(0, "#fff6c8");
    gradient.addColorStop(0.18, "#ffd15a");
    gradient.addColorStop(0.4, "#ff8a3d");
    gradient.addColorStop(0.68, "#ff3d6e");
    gradient.addColorStop(1, "#b026ff");
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(0, 0, SUN_PX / 2, 0, Math.PI * 2);
    context.fill();

    context.save();
    context.beginPath();
    context.arc(0, 0, SUN_PX / 2, 0, Math.PI * 2);
    context.clip();
    context.fillStyle = "#1a0630";
    bands.forEach(([position, thickness]) => {
      const y = -SUN_PX / 2 + position * SUN_PX - thickness / 2;
      context.fillRect(-SUN_PX / 2, y, SUN_PX, thickness);
    });
    context.restore();
    context.setTransform(1, 0, 0, 1, 0, 0);
  });
  sunTexture.flipY = true;

  const canvas = document.createElement("canvas");
  canvas.id = "neowave-stage";
  document.body.prepend(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x050010, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 200);
  camera.position.set(0, 1.15, 7.2);

  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: skyTexture, depthWrite: false })
  );
  sky.position.z = -28;
  scene.add(sky);

  const starPositions = [];
  for (let index = 0; index < 90; index += 1) {
    starPositions.push((Math.random() - 0.5) * 48, 1.2 + Math.random() * 14, -12 - Math.random() * 14);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xfff6ff,
      size: 0.045,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.55,
    })
  );
  scene.add(stars);

  const sun = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: sunTexture, transparent: true, depthWrite: false })
  );
  scene.add(sun);

  const backRidge = new THREE.Mesh(
    mountainGeometry(PATH_BACK),
    new THREE.MeshBasicMaterial({ color: 0x2a0c3c })
  );
  const frontRidge = new THREE.Mesh(
    mountainGeometry(PATH_FRONT),
    new THREE.MeshBasicMaterial({ color: 0x120318 })
  );
  scene.add(backRidge, frontRidge);

  const horizonTexture = canvasTexture(1024, 128, (context, width, height) => {
    const y = height / 2;
    const gradient = context.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, "rgba(8, 253, 216, 0)");
    gradient.addColorStop(0.18, "#08fdd8");
    gradient.addColorStop(0.42, "#ffffff");
    gradient.addColorStop(0.62, "#ff2a6d");
    gradient.addColorStop(0.82, "#08fdd8");
    gradient.addColorStop(1, "rgba(8, 253, 216, 0)");
    context.shadowColor = "#ff2a6d";
    context.shadowBlur = 28;
    context.fillStyle = gradient;
    context.fillRect(0, y - 1, width, 2);
    context.shadowColor = "#08fdd8";
    context.shadowBlur = 12;
    context.fillStyle = gradient;
    context.fillRect(0, y - 1, width, 2);
    context.shadowBlur = 0;
    context.fillRect(0, y - 1, width, 2);
  });
  horizonTexture.flipY = true;

  const horizon = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: horizonTexture, transparent: true, depthWrite: false })
  );
  scene.add(horizon);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(160, 160),
    new THREE.ShaderMaterial({
      uniforms: { offset: { value: 0 } },
      vertexShader: `
        varying vec3 vWorld;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vWorld = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,
      fragmentShader: `
        varying vec3 vWorld;
        uniform float offset;
        void main() {
          float dist = cameraPosition.z - vWorld.z;
          float fromHorizon = clamp(dist / 36.0, 0.0, 1.0);
          vec3 ridge = vec3(0.102, 0.0235, 0.188);
          vec3 mid = vec3(0.0275, 0.0, 0.0784);
          vec3 deep = vec3(0.0196, 0.0, 0.0627);
          vec3 ground = mix(ridge, mid, smoothstep(0.0, 0.28, fromHorizon));
          ground = mix(ground, deep, smoothstep(0.28, 1.0, fromHorizon));

          float spacing = 0.58;
          float gx = vWorld.x / spacing;
          float gz = -vWorld.z / spacing + offset;
          float distX = min(fract(gx), 1.0 - fract(gx));
          float distZ = min(fract(gz), 1.0 - fract(gz));
          float verticalLine = 1.0 - smoothstep(fwidth(gx) * 0.35, fwidth(gx) * 1.05, distX);
          float horizontalLine = 1.0 - smoothstep(fwidth(gz) * 0.35, fwidth(gz) * 1.05, distZ);
          float mask = smoothstep(1.2, 4.0, dist) * (1.0 - smoothstep(28.0, 46.0, dist));
          vec3 pink = vec3(1.0, 0.165, 0.427);
          vec3 cyan = vec3(0.0314, 0.992, 0.847);
          vec3 color = mix(ground, pink, verticalLine * 0.9 * mask);
          color = mix(color, cyan, horizontalLine * 0.85 * mask);
          gl_FragColor = vec4(color, 1.0);
        }
      `,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -18);
  scene.add(floor);

  const FRAME_MS = 50;
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reduceMotion = motionQuery.matches;

  function viewSize(distance) {
    const height = 2 * Math.tan((camera.fov * Math.PI) / 360) * distance;
    return { height, width: height * camera.aspect };
  }

  function layout() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.lookAt(0, 1.72, -8);
    camera.updateProjectionMatrix();

    const skyView = viewSize(camera.position.z - sky.position.z);
    sky.scale.set(skyView.width * 1.35, skyView.height * 1.15, 1);
    sky.position.y = skyView.height * 0.18;

    const ridgeView = viewSize(camera.position.z - -8.2);
    backRidge.position.set(0, 0, -8.6);
    frontRidge.position.set(0, 0, -7.4);
    backRidge.scale.set(ridgeView.width * 1.12, ridgeView.height * 0.24, 1);
    frontRidge.scale.set(ridgeView.width * 1.12, ridgeView.height * 0.17, 1);

    const sunDisc = ridgeView.height * 0.42;
    const sunFrame = sunDisc * (SUN_FRAME / SUN_PX);
    sun.position.set(0, sunDisc * 0.22, -9.4);
    sun.scale.set(sunFrame, sunFrame, 1);

    horizon.position.set(0, 0.02, -7.15);
    horizon.scale.set(ridgeView.width * 1.2, ridgeView.height * 0.07, 1);
  }

  let rafId = 0;
  let timerId = 0;
  let lastDraw = 0;
  let needsDraw = true;
  const startedAt = performance.now();

  function draw(now) {
    if (!reduceMotion) {
      const tick = ((now - startedAt) / 1000) * 60;
      floor.material.uniforms.offset.value = tick * (1.0 / 108.0);
      stars.material.opacity = 0.55 + Math.sin(tick * 0.02) * 0.25;
    }
    renderer.render(scene, camera);
    lastDraw = now;
    needsDraw = false;
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (timerId) {
      clearTimeout(timerId);
      timerId = 0;
    }
  }

  function loop(now) {
    rafId = 0;
    if (document.hidden) return;
    if (reduceMotion) {
      if (needsDraw) draw(now);
      return;
    }
    if (needsDraw || now - lastDraw >= FRAME_MS) draw(now);
    schedule();
  }

  function schedule() {
    if (document.hidden || rafId || timerId) return;
    if (reduceMotion) {
      if (needsDraw) rafId = requestAnimationFrame(loop);
      return;
    }
    const wait = Math.max(0, FRAME_MS - (performance.now() - lastDraw));
    timerId = setTimeout(() => {
      timerId = 0;
      if (!document.hidden) rafId = requestAnimationFrame(loop);
    }, wait);
  }

  function requestDraw() {
    needsDraw = true;
    schedule();
  }

  layout();
  window.addEventListener("resize", () => {
    layout();
    requestDraw();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop();
      return;
    }
    requestDraw();
  });
  motionQuery.addEventListener("change", (event) => {
    reduceMotion = event.matches;
    requestDraw();
  });
  requestDraw();
})();
