/**
 * Giriş bölümündeki üç boyutlu çekirdek.
 *
 * OpenLandingPage koleksiyonundaki "Arc & Signal" tasarımından uyarlandı (MIT, licenses/OpenLandingPage-MIT.txt).
 * Renkler ATUSTECH logosuna göre değişti; çizim yalnız ekrandayken ve sekme öndeyken çalışır.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type Alan = "yazilim" | "donanim";

function createArcRingShape(
  innerRadius: number,
  outerRadius: number,
  startAngle: number,
  endAngle: number
): THREE.Shape {
  const shape = new THREE.Shape();
  const span = Math.abs(endAngle - startAngle);
  if (span >= Math.PI * 1.999) {
    shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);
    if (innerRadius > 0.001) {
      const hole = new THREE.Path();
      hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }
    return shape;
  }
  shape.absarc(0, 0, outerRadius, startAngle, endAngle, false);
  if (innerRadius > 0.001) {
    shape.absarc(0, 0, innerRadius, endAngle, startAngle, true);
  } else {
    shape.lineTo(0, 0);
  }
  shape.closePath();
  return shape;
}

/**
 * Generates a procedural radial brushed gunmetal bump/roughness CanvasTexture.
 */
function createProceduralMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#505a7b';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 96; i++) {
      const r = 8 + (i / 96) * 118;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(180,192,230,0.22)' : 'rgba(12,16,32,0.42)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(128, 128, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Çekirdeği kaba yerleştirir. Tarayıcı WebGL desteklemiyorsa hata fırlatır; o durumda duran görsel kalır. */
export function cekirdekKur(kap: HTMLElement, durum: { odak: Alan | null }, hazir: () => void): () => void {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  // Hata denetimi her gölgelendiriciyi sırayla bekletir; kapalıyken derleme arka planda sürer.
  renderer.debug.checkShaderErrors = false;
  const olc = () => [Math.max(1, kap.clientWidth), Math.max(1, kap.clientHeight)] as const;
  const [width, height] = olc();
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.setSize(width, height);
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.style.display = "block";
  kap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
  camera.position.set(-0.08, 0.04, 9.35);
  camera.lookAt(0, 0, 0);

  // High-contrast architectural lighting: dim warm-neutral key + localized cool rim + deep aperture point light
  const hemiLight = new THREE.HemisphereLight(0x9da7c7, 0x060812, 0.9);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xeef0fa, 1.55);
  keyLight.position.set(4.5, 5.0, 6.5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x1f90f0, 2.2);
  rimLight.position.set(-5.2, -3.2, 4.8);
  scene.add(rimLight);

  const coreChamberLight = new THREE.PointLight(0x1e8fff, 2.8, 6.5, 1.6);
  coreChamberLight.position.set(0.0, 0.0, -0.35);
  scene.add(coreChamberLight);

  const coreGroup = new THREE.Group();
  const baseRotX = -0.44;
  const baseRotY = -0.34;
  const baseRotZ = 0.22;
  coreGroup.rotation.set(baseRotX, baseRotY, baseRotZ);
  coreGroup.position.set(0.22, 0.04, 0);
  scene.add(coreGroup);

  const geometriesToDispose: THREE.BufferGeometry[] = [];
  const materialsToDispose: THREE.Material[] = [];

  const bumpTex = createProceduralMetalTexture();
  bumpTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  // Dark obsidian / gunmetal / titanium material hierarchy (no pale washed-out white rings)
  const matAbyssChamber = new THREE.MeshStandardMaterial({
    color: 0x060913,
    emissive: new THREE.Color(0x03050b),
    emissiveIntensity: 0.2,
    metalness: 0.75,
    roughness: 0.85,
  });
  const matDarkGraphite = new THREE.MeshStandardMaterial({
    color: 0x10162a,
    emissive: new THREE.Color(0x070a16),
    emissiveIntensity: 0.25,
    metalness: 0.78,
    roughness: 0.62,
    bumpMap: bumpTex,
    bumpScale: 0.016,
  });
  const matGunmetalTitanium = new THREE.MeshStandardMaterial({
    color: 0x2b3a58,
    emissive: new THREE.Color(0x0f1a30),
    emissiveIntensity: 0.28,
    metalness: 0.88,
    roughness: 0.34,
    bumpMap: bumpTex,
    bumpScale: 0.02,
  });
  const matBrushedSteel = new THREE.MeshPhysicalMaterial({
    color: 0x8794ae,
    emissive: new THREE.Color(0x1c2740),
    emissiveIntensity: 0.26,
    metalness: 0.9,
    roughness: 0.22,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18,
  });
  const matCobaltStructural = new THREE.MeshStandardMaterial({
    color: 0x1f4d94,
    emissive: new THREE.Color(0x0f2c5e),
    emissiveIntensity: 0.38,
    metalness: 0.82,
    roughness: 0.28,
  });
  const matOpticalWaveguide = new THREE.MeshPhysicalMaterial({
    color: 0x0a62b8,
    emissive: new THREE.Color(0x053f7e),
    emissiveIntensity: 0.42,
    metalness: 0.15,
    roughness: 0.18,
    transparent: true,
    opacity: 0.62,
    clearcoat: 1.0,
    envMapIntensity: 0.35,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const matOpticalActive = new THREE.MeshPhysicalMaterial({
    color: 0x0f93e8,
    emissive: new THREE.Color(0x0567b8),
    emissiveIntensity: 0.65,
    metalness: 0.18,
    roughness: 0.14,
    transparent: true,
    opacity: 0.74,
    clearcoat: 1.0,
    envMapIntensity: 0.35,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const matRimAccent = new THREE.MeshBasicMaterial({
    color: 0xc6dcf5,
    transparent: true,
    opacity: 0.78,
  });

  materialsToDispose.push(
    matAbyssChamber,
    matDarkGraphite,
    matGunmetalTitanium,
    matBrushedSteel,
    matCobaltStructural,
    matOpticalWaveguide,
    matOpticalActive,
    matRimAccent
  );

  // =========================================================================
  // LAYER 1–3: RECESSED CENTRAL CHAMBER & MID-DEPTH MECHANICAL APERTURE
  // =========================================================================
  const wellGroup = new THREE.Group();
  coreGroup.add(wellGroup);

  // Deep dark chamber floor disk creating true occlusion tunnel
  const floorGeo = new THREE.CircleGeometry(0.46, 48);
  geometriesToDispose.push(floorGeo);
  const floorMesh = new THREE.Mesh(floorGeo, matAbyssChamber);
  floorMesh.position.z = -1.02;
  wellGroup.add(floorMesh);

  // Subtle deep-well optical core ring (parallax anchor deep inside chamber)
  const innerCoreLensGeo = new THREE.TorusGeometry(0.24, 0.022, 16, 48);
  geometriesToDispose.push(innerCoreLensGeo);
  const innerCoreLensMat = new THREE.MeshBasicMaterial({
    color: 0x35b4ff,
    transparent: true,
    opacity: 0.85,
  });
  materialsToDispose.push(innerCoreLensMat);
  const innerCoreLens = new THREE.Mesh(innerCoreLensGeo, innerCoreLensMat);
  innerCoreLens.position.z = -0.88;
  wellGroup.add(innerCoreLens);

  const wellSteps = [
    { rIn: 0.24, rOut: 0.48, depth: 0.22, z: -0.92, mat: matAbyssChamber },
    { rIn: 0.42, rOut: 0.68, depth: 0.26, z: -0.7, mat: matDarkGraphite },
    { rIn: 0.6, rOut: 0.88, depth: 0.28, z: -0.46, mat: matGunmetalTitanium },
    { rIn: 0.78, rOut: 1.08, depth: 0.26, z: -0.22, mat: matDarkGraphite },
  ];
  wellSteps.forEach((step, idx) => {
    const shape = createArcRingShape(step.rIn, step.rOut, 0, Math.PI * 2);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: step.depth,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.018,
      bevelSegments: 2,
      curveSegments: 48,
    });
    geometriesToDispose.push(geo);
    const mesh = new THREE.Mesh(geo, step.mat);
    mesh.position.z = step.z;
    wellGroup.add(mesh);

    const lipGeo = new THREE.TorusGeometry(step.rIn + 0.02, 0.012, 12, 64);
    geometriesToDispose.push(lipGeo);
    const lipMesh = new THREE.Mesh(
      lipGeo,
      idx === 1 ? matRimAccent : matBrushedSteel
    );
    lipMesh.position.z = step.z + step.depth + 0.01;
    wellGroup.add(lipMesh);
  });

  // Mid-depth mechanical aperture blades (36 instanced dark-steel stator blades)
  const ribCount = 36;
  const ribGeo = new THREE.BoxGeometry(0.22, 0.028, 0.18);
  geometriesToDispose.push(ribGeo);
  const ribInstanced = new THREE.InstancedMesh(ribGeo, matBrushedSteel, ribCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < ribCount; i++) {
    const angle = (i / ribCount) * Math.PI * 2;
    const radius = 0.64;
    dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, -0.32);
    dummy.rotation.set(0, 0, angle + 0.28); // angled turbine iris blades
    dummy.scale.set(1, i % 3 === 0 ? 1.55 : 0.85, 1);
    dummy.updateMatrix();
    ribInstanced.setMatrixAt(i, dummy.matrix);
  }
  ribInstanced.instanceMatrix.needsUpdate = true;
  ribInstanced.computeBoundingSphere();
  wellGroup.add(ribInstanced);

  // =========================================================================
  // LAYER 4–7: OUTER STRUCTURAL GUNMETAL ASSEMBLY (Parts 5-8)
  // =========================================================================
  interface AnimatedRingLayer {
    group: THREE.Group;
    speed: number;
    baseZ: number;
    sectorCategory: Alan;
    emissiveMat?: THREE.MeshPhysicalMaterial;
    edgeMat?: THREE.LineBasicMaterial;
  }
  const animatedRings: AnimatedRingLayer[] = [];

  const mechanicalArcConfigs: {
    rIn: number;
    rOut: number;
    start: number;
    end: number;
    depth: number;
    z: number;
    mat: THREE.Material;
    speed: number;
    withBevelRim?: boolean;
    category: Alan;
  }[] = [
    {
      rIn: 0.92,
      rOut: 1.16,
      start: 0.18,
      end: 2.38,
      depth: 0.24,
      z: -0.02,
      mat: matGunmetalTitanium,
      speed: 0.045,
      withBevelRim: true,
      category: 'yazilim',
    },
    {
      rIn: 0.94,
      rOut: 1.14,
      start: 2.72,
      end: 4.58,
      depth: 0.22,
      z: -0.06,
      mat: matDarkGraphite,
      speed: 0.045,
      withBevelRim: true,
      category: 'donanim',
    },
    {
      rIn: 0.94,
      rOut: 1.14,
      start: 4.92,
      end: 6.08,
      depth: 0.2,
      z: -0.04,
      mat: matCobaltStructural,
      speed: 0.045,
      category: 'donanim',
    },
    {
      rIn: 1.22,
      rOut: 1.54,
      start: -0.32,
      end: 1.82,
      depth: 0.28,
      z: 0.02,
      mat: matDarkGraphite,
      speed: -0.032,
      withBevelRim: true,
      category: 'yazilim',
    },
    {
      rIn: 1.24,
      rOut: 1.52,
      start: 2.22,
      end: 4.15,
      depth: 0.26,
      z: 0.0,
      mat: matGunmetalTitanium,
      speed: -0.032,
      withBevelRim: true,
      category: 'yazilim',
    },
    {
      rIn: 1.26,
      rOut: 1.48,
      start: 4.48,
      end: 5.62,
      depth: 0.22,
      z: -0.02,
      mat: matBrushedSteel,
      speed: -0.032,
      withBevelRim: true,
      category: 'donanim',
    },
    {
      rIn: 1.6,
      rOut: 1.92,
      start: 0.68,
      end: 3.48,
      depth: 0.22,
      z: -0.04,
      mat: matGunmetalTitanium,
      speed: 0.022,
      withBevelRim: true,
      category: 'yazilim',
    },
    {
      rIn: 1.62,
      rOut: 1.9,
      start: 3.92,
      end: 6.38,
      depth: 0.22,
      z: -0.06,
      mat: matDarkGraphite,
      speed: 0.022,
      withBevelRim: true,
      category: 'donanim',
    },
  ];

  mechanicalArcConfigs.forEach((cfg) => {
    const layerGroup = new THREE.Group();
    const shape = createArcRingShape(cfg.rIn, cfg.rOut, cfg.start, cfg.end);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: cfg.depth,
      bevelEnabled: true,
      bevelThickness: 0.026,
      bevelSize: 0.022,
      bevelSegments: 3,
      curveSegments: 56,
    });
    geometriesToDispose.push(geo);

    const mesh = new THREE.Mesh(geo, cfg.mat);
    layerGroup.add(mesh);

    if (cfg.withBevelRim) {
      const rimShape = createArcRingShape(
        cfg.rOut - 0.018,
        cfg.rOut + 0.004,
        cfg.start + 0.04,
        cfg.end - 0.04
      );
      const rimGeo = new THREE.ExtrudeGeometry(rimShape, {
        depth: 0.012,
        bevelEnabled: false,
        curveSegments: 48,
      });
      geometriesToDispose.push(rimGeo);
      const rimMesh = new THREE.Mesh(rimGeo, matRimAccent);
      rimMesh.position.z = cfg.depth + 0.015;
      layerGroup.add(rimMesh);
    }

    layerGroup.position.z = cfg.z;
    coreGroup.add(layerGroup);
    animatedRings.push({
      group: layerGroup,
      speed: cfg.speed,
      baseZ: cfg.z,
      sectorCategory: cfg.category,
    });
  });

  // =========================================================================
  // LAYER 8–9: OPTICAL ROUTING RING & SELECTIVE EMISSIVE WAVEGUIDES
  // =========================================================================
  const glassShellConfigs: {
    rIn: number;
    rOut: number;
    start: number;
    end: number;
    depth: number;
    z: number;
    bright?: boolean;
    speed: number;
    category: Alan;
  }[] = [
    {
      rIn: 1.7,
      rOut: 2.08,
      start: 1.28,
      end: 3.45,
      depth: 0.09,
      z: 0.22,
      bright: true,
      speed: 0.018,
      category: 'yazilim',
    },
    {
      rIn: 1.72,
      rOut: 2.1,
      start: 4.55,
      end: 6.38,
      depth: 0.09,
      z: 0.24,
      bright: false,
      speed: -0.016,
      category: 'yazilim',
    },
    {
      rIn: 1.0,
      rOut: 1.22,
      start: 1.05,
      end: 3.12,
      depth: 0.08,
      z: 0.3,
      bright: true,
      speed: -0.025,
      category: 'yazilim',
    },
    {
      rIn: 1.02,
      rOut: 1.24,
      start: 4.2,
      end: 6.12,
      depth: 0.08,
      z: 0.28,
      bright: false,
      speed: 0.025,
      category: 'donanim',
    },
    {
      rIn: 2.16,
      rOut: 2.34,
      start: 1.42,
      end: 3.18,
      depth: 0.045,
      z: 0.12,
      bright: false,
      speed: 0.012,
      category: 'donanim',
    },
    {
      rIn: 2.16,
      rOut: 2.32,
      start: 4.72,
      end: 6.08,
      depth: 0.045,
      z: 0.12,
      bright: false,
      speed: -0.012,
      category: 'donanim',
    },
  ];

  glassShellConfigs.forEach((shell, idx) => {
    const shellGroup = new THREE.Group();
    const shape = createArcRingShape(shell.rIn, shell.rOut, shell.start, shell.end);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: shell.depth,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 56,
    });
    geometriesToDispose.push(geo);

    const mat = (shell.bright ? matOpticalActive : matOpticalWaveguide).clone();
    materialsToDispose.push(mat);

    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 10 + idx;
    shellGroup.add(mesh);

    const edgeGeo = new THREE.EdgesGeometry(geo, 22);
    geometriesToDispose.push(edgeGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: shell.bright ? 0xc9e4ff : 0x4fa6e0,
      transparent: true,
      opacity: shell.bright ? 0.85 : 0.48,
    });
    materialsToDispose.push(edgeMat);
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    edgeLines.renderOrder = 12 + idx;
    shellGroup.add(edgeLines);

    shellGroup.position.z = shell.z;
    coreGroup.add(shellGroup);
    animatedRings.push({
      group: shellGroup,
      speed: shell.speed,
      baseZ: shell.z,
      sectorCategory: shell.category,
      emissiveMat: mat,
      edgeMat,
    });
  });

  // =========================================================================
  // LAYER 10: CALIBRATION TRACKS & RADIAL GRADUATION TICKS (InstancedMesh)
  // =========================================================================
  const tickCount = 120;
  const tickGeo = new THREE.BoxGeometry(0.07, 0.012, 0.016);
  geometriesToDispose.push(tickGeo);
  const tickMat = new THREE.MeshBasicMaterial({
    color: 0xb4c6de,
    transparent: true,
    opacity: 0.68,
  });
  materialsToDispose.push(tickMat);
  const tickInstanced = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
  for (let i = 0; i < tickCount; i++) {
    const angle = (i / tickCount) * Math.PI * 2;
    const r = i % 2 === 0 ? 1.96 : 1.56;
    dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0.34);
    dummy.rotation.set(0, 0, angle);
    dummy.scale.set(i % 6 === 0 ? 1.85 : 0.95, 1, 1);
    dummy.updateMatrix();
    tickInstanced.setMatrixAt(i, dummy.matrix);
  }
  tickInstanced.instanceMatrix.needsUpdate = true;
  tickInstanced.computeBoundingSphere();
  coreGroup.add(tickInstanced);

  // Fine concentric technical reference rings
  [1.16, 1.58, 2.12, 2.48].forEach((r, idx) => {
    const trackGeo = new THREE.RingGeometry(r, r + 0.01, 96);
    geometriesToDispose.push(trackGeo);
    const trackMat = new THREE.MeshBasicMaterial({
      color: idx % 2 === 0 ? 0x3f93f5 : 0x6c78a4,
      transparent: true,
      opacity: idx >= 2 ? 0.28 : 0.45,
      side: THREE.DoubleSide,
    });
    materialsToDispose.push(trackMat);
    const trackMesh = new THREE.Mesh(trackGeo, trackMat);
    trackMesh.position.z = idx >= 2 ? -0.08 : 0.14;
    coreGroup.add(trackMesh);
  });

  // =========================================================================
  // LAYER 11–12: PHYSICAL INTAKE / OUTPUT PORTS & CURVED INTERNAL ROUTING MANIFOLD
  // (Routes around the recessed central aperture rather than cutting across the hole!)
  // =========================================================================
  // Machined 3D Port Collars at Upper-Right Intake & Lower-Left Output
  const portCollarGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.14, 24);
  portCollarGeo.rotateX(Math.PI / 2);
  geometriesToDispose.push(portCollarGeo);

  const portEmitterGeo = new THREE.SphereGeometry(0.065, 16, 16);
  geometriesToDispose.push(portEmitterGeo);

  const intakePortMat = new THREE.MeshBasicMaterial({
    color: 0xdcefff,
    transparent: true,
    opacity: 0.92,
  });
  const outputPortMat = new THREE.MeshBasicMaterial({
    color: 0xf3f4fa,
    transparent: true,
    opacity: 0.95,
  });
  materialsToDispose.push(intakePortMat, outputPortMat);

  const intakePos = new THREE.Vector3(1.24, 1.12, 0.26);
  const outputPos = new THREE.Vector3(-0.92, -1.24, 0.24);

  const intakeCollar = new THREE.Mesh(portCollarGeo, matBrushedSteel);
  intakeCollar.position.copy(intakePos);
  const intakeEmitter = new THREE.Mesh(portEmitterGeo, intakePortMat);
  intakeEmitter.position.copy(intakePos).setZ(0.32);

  const outputCollar = new THREE.Mesh(portCollarGeo, matBrushedSteel);
  outputCollar.position.copy(outputPos);
  const outputEmitter = new THREE.Mesh(portEmitterGeo, outputPortMat);
  outputEmitter.position.copy(outputPos).setZ(0.3);

  coreGroup.add(intakeCollar, intakeEmitter, outputCollar, outputEmitter);

  // Internal curved routing waveguides that wrap AROUND the central chamber (r ~ 0.95..1.35)
  // so streams enter the intake port, route through the left/right ring manifold, and exit the output port!
  const manifoldDefinitions = [
    {
      // Upper-left MODELS / DATA perimeter manifold curve
      pts: [
        intakePos.clone(),
        new THREE.Vector3(0.45, 1.32, 0.26),
        new THREE.Vector3(-0.62, 1.12, 0.26),
        new THREE.Vector3(-1.18, 0.25, 0.25),
        new THREE.Vector3(-1.16, -0.58, 0.24),
        outputPos.clone(),
      ],
      coreRadius: 0.018,
      haloRadius: 0.052,
      color: 0xf3f4fa,
      haloColor: 0x3f93f5,
      category: 'yazilim' as Alan,
    },
    {
      // Lower-right AGENTS / TOOLS perimeter manifold curve
      pts: [
        intakePos.clone(),
        new THREE.Vector3(1.38, 0.38, 0.25),
        new THREE.Vector3(1.18, -0.54, 0.24),
        new THREE.Vector3(0.52, -1.18, 0.24),
        new THREE.Vector3(-0.24, -1.32, 0.24),
        outputPos.clone(),
      ],
      coreRadius: 0.015,
      haloRadius: 0.044,
      color: 0xcfe6ff,
      haloColor: 0x1f7af0,
      category: 'yazilim' as Alan,
    },
  ];

  const pulseMeshes: {
    mesh: THREE.Mesh;
    haloMesh: THREE.Mesh;
    curve: THREE.CatmullRomCurve3;
    offset: number;
    category: Alan;
  }[] = [];

  manifoldDefinitions.forEach((def, idx) => {
    const curve = new THREE.CatmullRomCurve3(def.pts);
    const coreTubeGeo = new THREE.TubeGeometry(curve, 72, def.coreRadius, 12, false);
    const haloTubeGeo = new THREE.TubeGeometry(curve, 72, def.haloRadius, 12, false);
    geometriesToDispose.push(coreTubeGeo, haloTubeGeo);

    const coreMat = new THREE.MeshBasicMaterial({
      color: def.color,
      transparent: true,
      opacity: 0.88,
    });
    const haloMat = new THREE.MeshBasicMaterial({
      color: def.haloColor,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    materialsToDispose.push(coreMat, haloMat);

    const coreMesh = new THREE.Mesh(coreTubeGeo, coreMat);
    const haloMesh = new THREE.Mesh(haloTubeGeo, haloMat);
    coreMesh.renderOrder = 22;
    haloMesh.renderOrder = 21;
    coreGroup.add(coreMesh, haloMesh);

    const beadGeo = new THREE.SphereGeometry(def.coreRadius * 2.3, 14, 14);
    const beadHaloGeo = new THREE.SphereGeometry(def.haloRadius * 1.45, 14, 14);
    geometriesToDispose.push(beadGeo, beadHaloGeo);
    const beadMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.98,
    });
    const beadHaloMat = new THREE.MeshBasicMaterial({
      color: 0x35b4ff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    materialsToDispose.push(beadMat, beadHaloMat);
    const beadMesh = new THREE.Mesh(beadGeo, beadMat);
    const beadHaloMesh = new THREE.Mesh(beadHaloGeo, beadHaloMat);
    beadMesh.renderOrder = 25;
    beadHaloMesh.renderOrder = 24;
    coreGroup.add(beadMesh, beadHaloMesh);
    pulseMeshes.push({
      mesh: beadMesh,
      haloMesh: beadHaloMesh,
      curve,
      offset: idx * 0.48,
      category: def.category,
    });
  });


  const konum = new THREE.Vector3();
  let hedefX = 0, hedefY = 0, egimX = 0, egimY = 0;
  let onceki = 0, gecen = 0, kare = 0, gorunur = false, ilk = true, derlendi = false;

  const ciz = (simdi: number) => {
    const dt = onceki ? Math.min((simdi - onceki) / 1000, 0.1) : 0;
    onceki = simdi;
    gecen += dt;
    const sonum = 1 - Math.exp(-6 * dt);
    egimX += (hedefX - egimX) * sonum;
    egimY += (hedefY - egimY) * sonum;
    coreGroup.rotation.x = baseRotX + egimY;
    coreGroup.rotation.y = baseRotY + egimX;
    innerCoreLens.scale.setScalar(0.95 + 0.08 * Math.sin(gecen * 2.1));

    animatedRings.forEach((halka) => {
      const odakta = durum.odak === null ? halka.sectorCategory === "yazilim" : halka.sectorCategory === durum.odak;
      const secili = durum.odak !== null && odakta;
      halka.group.position.z += (halka.baseZ + (secili ? 0.12 : 0) - halka.group.position.z) * sonum;
      halka.group.rotation.z += halka.speed * (secili ? 2.2 : 0.9) * dt;
      if (halka.emissiveMat) {
        halka.emissiveMat.emissiveIntensity += ((odakta ? 1 : 0.32) - halka.emissiveMat.emissiveIntensity) * sonum;
      }
      if (halka.edgeMat) halka.edgeMat.opacity += ((odakta ? 0.95 : 0.42) - halka.edgeMat.opacity) * sonum;
    });
    pulseMeshes.forEach((s) => {
      s.curve.getPointAt((gecen * 0.3 + s.offset) % 1, konum);
      s.mesh.position.copy(konum);
      s.haloMesh.position.copy(konum);
    });

    renderer.render(scene, camera);
    if (ilk) {
      ilk = false;
      hazir();
    }
  };

  const dongu = (simdi: number) => {
    ciz(simdi);
    kare = requestAnimationFrame(dongu);
  };
  const guncelle = () => {
    cancelAnimationFrame(kare);
    onceki = 0;
    if (derlendi && gorunur && !document.hidden) kare = requestAnimationFrame(dongu);
  };

  const imlec = (e: PointerEvent) => {
    const k = kap.getBoundingClientRect();
    hedefX = THREE.MathUtils.clamp(((e.clientX - k.left) / k.width) * 2 - 1, -1, 1) * 0.09;
    hedefY = THREE.MathUtils.clamp(((e.clientY - k.top) / k.height) * 2 - 1, -1, 1) * 0.09;
  };
  const izleyici = new IntersectionObserver(([girdi]) => {
    gorunur = girdi.isIntersecting;
    guncelle();
  });
  const boyut = new ResizeObserver(() => {
    const [w, h] = olc();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (!ilk) renderer.render(scene, camera);
  });
  izleyici.observe(kap);
  boyut.observe(kap);
  window.addEventListener("pointermove", imlec, { passive: true });
  document.addEventListener("visibilitychange", guncelle);
  // İlk kare, gölgelendiriciler arka planda derlendikten sonra çizilir; sayfa bu sırada takılmaz.
  let kaldirildi = false;
  void renderer.compileAsync(scene, camera).then(() => {
    if (kaldirildi) return;
    derlendi = true;
    guncelle();
  });

  return () => {
    kaldirildi = true;
    cancelAnimationFrame(kare);
    izleyici.disconnect();
    boyut.disconnect();
    window.removeEventListener("pointermove", imlec);
    document.removeEventListener("visibilitychange", guncelle);
    geometriesToDispose.forEach((g) => g.dispose());
    materialsToDispose.forEach((m) => m.dispose());
    bumpTex.dispose();
    envTarget.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
