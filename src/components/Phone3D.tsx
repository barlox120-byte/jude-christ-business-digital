import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface Phone3DProps {
  className?: string;
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw, hh);
  s.moveTo(-hw + rad, -hh);
  s.lineTo(hw - rad, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  s.lineTo(hw, hh - rad);
  s.quadraticCurveTo(hw, hh, hw - rad, hh);
  s.lineTo(-hw + rad, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  s.lineTo(-hw, -hh + rad);
  s.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
  return s;
}

function createRoundedRectScreenGeometry(
  w: number,
  h: number,
  r: number,
  curveSegments = 16,
): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(w, h, r);
  const geo = new THREE.ShapeGeometry(shape, curveSegments);
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uvs[i * 2] = (x + w / 2) / w;
    uvs[i * 2 + 1] = (y + h / 2) / h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geo;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function createScreenTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const W = 1024;
  const H = 2120;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Rich brand navy-to-cobalt OLED backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0c3a8a');
  bg.addColorStop(0.32, '#072254');
  bg.addColorStop(0.7, '#051433');
  bg.addColorStop(1, '#030a1a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Top-left azure radial glow
  const glow = ctx.createRadialGradient(220, 420, 30, 260, 460, 620);
  glow.addColorStop(0, 'rgba(0, 153, 255, 0.34)');
  glow.addColorStop(0.55, 'rgba(48, 131, 236, 0.12)');
  glow.addColorStop(1, 'rgba(0, 153, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Status bar (9:41 + signal + battery)
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 38px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('9:41', 74, 96);

  // Signal bars
  for (let i = 0; i < 4; i++) {
    const bh = 12 + i * 7;
    drawRoundedRect(ctx, 816 + i * 13, 108 - bh, 8, bh, 2);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fill();
  }
  // Battery icon
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 3.5;
  drawRoundedRect(ctx, 886, 80, 52, 28, 8);
  ctx.stroke();
  drawRoundedRect(ctx, 892, 86, 40, 16, 4);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  drawRoundedRect(ctx, 942, 89, 5, 10, 2);
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fill();

  // Brand lockup & PROMO tag
  ctx.fillStyle = '#ffffff';
  ctx.font = 'italic 600 62px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Jude Christ', 68, 224);

  drawRoundedRect(ctx, 712, 194, 244, 56, 16);
  ctx.fillStyle = 'rgba(15, 94, 204, 0.45)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(129, 181, 255, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#cfe5ff';
  ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PROMO · 15K', 834, 223);
  ctx.textAlign = 'left';

  // Hero card: +50 Élèves
  drawRoundedRect(ctx, 56, 294, W - 112, 344, 42);
  const heroGrad = ctx.createLinearGradient(56, 294, W - 56, 638);
  heroGrad.addColorStop(0, 'rgba(15, 94, 204, 0.64)');
  heroGrad.addColorStop(0.55, 'rgba(10, 56, 134, 0.64)');
  heroGrad.addColorStop(1, 'rgba(7, 32, 79, 0.82)');
  ctx.fillStyle = heroGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(129, 181, 255, 0.42)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#cbe4ff';
  ctx.font = '800 29px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('RÉSULTATS VÉRIFIÉS', 102, 360);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 106px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('+50 Élèves', 98, 466);

  drawRoundedRect(ctx, 100, 540, 300, 54, 27);
  ctx.fillStyle = 'rgba(0, 153, 255, 0.28)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(124, 224, 255, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#9ce9ff';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('↗ 100% Organique', 124, 568);

  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('EN LIGNE', W - 102, 568);
  ctx.textAlign = 'left';

  // Dual platform cards: MakeTou & Chariow
  const cardW = (W - 112 - 28) / 2;
  const platforms = [
    { x: 56, name: 'MAKETOU', val: '92 004 F', sub: '25 clients' },
    { x: 56 + cardW + 28, name: 'CHARIOW', val: '40 500 F', sub: '38 clients' },
  ];
  for (const p of platforms) {
    drawRoundedRect(ctx, p.x, 674, cardW, 258, 34);
    ctx.fillStyle = 'rgba(8, 28, 64, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(129, 181, 255, 0.34)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#b4d0f2';
    ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(p.name, p.x + 36, 730);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 52px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(p.val, p.x + 36, 804);

    ctx.fillStyle = '#9ac8ff';
    ctx.font = '700 30px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(p.sub, p.x + 36, 868);
  }

  // Main sales chart card
  drawRoundedRect(ctx, 56, 968, W - 112, 818, 42);
  ctx.fillStyle = 'rgba(6, 22, 52, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(129, 181, 255, 0.24)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#b4d0f2';
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('VENTES COMBINÉES', 102, 1034);

  ctx.fillStyle = '#9ce9ff';
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('DIRECT · ORGANIQUE', W - 102, 1034);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 62px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('132 504 FCFA', 102, 1112);

  // Horizontal subtle chart grid lines
  const chartX = 96;
  const chartY = 1220;
  const chartW = W - 192;
  const chartH = 470;
  ctx.strokeStyle = 'rgba(129, 181, 255, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const gy = chartY + (chartH / 3) * i;
    ctx.beginPath();
    ctx.moveTo(chartX, gy);
    ctx.lineTo(chartX + chartW, gy);
    ctx.stroke();
  }

  // Zigzag luminous growth curve
  const pts: Array<[number, number]> = [
    [chartX + 12, chartY + 410],
    [chartX + 135, chartY + 215],
    [chartX + 250, chartY + 365],
    [chartX + 385, chartY + 150],
    [chartX + 505, chartY + 340],
    [chartX + 615, chartY + 195],
    [chartX + 700, chartY + 370],
    [chartX + 812, chartY + 42],
  ];

  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.lineTo(pts[pts.length - 1][0], chartY + chartH);
  ctx.lineTo(pts[0][0], chartY + chartH);
  ctx.closePath();
  const areaGrad = ctx.createLinearGradient(0, chartY, 0, chartY + chartH);
  areaGrad.addColorStop(0, 'rgba(0, 153, 255, 0.48)');
  areaGrad.addColorStop(1, 'rgba(0, 153, 255, 0)');
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Outer glow stroke
  ctx.save();
  ctx.shadowColor = '#0099ff';
  ctx.shadowBlur = 24;
  ctx.strokeStyle = '#3cb4ff';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
  ctx.restore();

  // Crisp inner highlight line
  const lineGrad = ctx.createLinearGradient(pts[0][0], 0, pts[pts.length - 1][0], 0);
  lineGrad.addColorStop(0, '#81b5ff');
  lineGrad.addColorStop(0.55, '#0099ff');
  lineGrad.addColorStop(1, '#ffffff');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();

  // Glowing end point
  const lastPt = pts[pts.length - 1];
  ctx.beginPath();
  ctx.arc(lastPt[0], lastPt[1], 24, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 153, 255, 0.36)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(lastPt[0], lastPt[1], 12, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Bottom CTA bar inside phone (high-contrast cobalt-azure gradient + crisp white ink)
  drawRoundedRect(ctx, 56, 1824, W - 112, 168, 42);
  const ctaGrad = ctx.createLinearGradient(56, 1824, W - 56, 1824);
  ctaGrad.addColorStop(0, '#1466e0');
  ctaGrad.addColorStop(1, '#0099ff');
  ctx.fillStyle = ctaGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(180, 224, 255, 0.55)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 41px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Démarrer · 15 000 FCFA', 104, 1910);

  // Circular arrow icon in CTA
  ctx.beginPath();
  ctx.arc(W - 144, 1908, 42, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#0f5ecc';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(W - 156, 1920);
  ctx.lineTo(W - 132, 1896);
  ctx.moveTo(W - 152, 1896);
  ctx.lineTo(W - 132, 1896);
  ctx.lineTo(W - 132, 1916);
  ctx.stroke();

  // Home indicator bar
  drawRoundedRect(ctx, W / 2 - 148, 2046, 296, 14, 7);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.max(1, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

export function Phone3D({ className = '' }: Phone3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    // Detect software WebGL per threejs skill
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = 'pan-y';
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 0, 5.1);

    // Mandatory studio environment map for crisp metallic bevel reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Three-point studio lighting (warm/cool contrast + azure rim)
    const hemi = new THREE.HemisphereLight(0xd9ecff, 0x06142e, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6ea, 2.2);
    keyLight.position.set(-3.4, 4.2, 5.2);
    scene.add(keyLight);

    const azureFill = new THREE.DirectionalLight(0x0099ff, 1.55);
    azureFill.position.set(-4.5, -1.2, 2.4);
    scene.add(azureFill);

    const rimLight = new THREE.DirectionalLight(0x81b5ff, 1.85);
    rimLight.position.set(3.8, 2.6, -3.5);
    scene.add(rimLight);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Dimensions of iPhone-Pro proportion hero phone (~1.06 x 2.18 units)
    const W = 1.06;
    const H = 2.18;
    const R = 0.175;
    const DEPTH = 0.11;

    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    // 1. Titanium mid-frame chassis (chamfered extruded unibody)
    const bodyShape = createRoundedRectShape(W, H, R);
    const bodyGeo = trackGeo(
      new THREE.ExtrudeGeometry(bodyShape, {
        depth: DEPTH,
        bevelEnabled: true,
        bevelThickness: 0.022,
        bevelSize: 0.018,
        bevelSegments: 5,
        curveSegments: 24,
      }),
    );
    bodyGeo.translate(0, 0, -DEPTH / 2);

    const titaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x38547d,
        metalness: 0.92,
        roughness: 0.22,
        clearcoat: 0.45,
        clearcoatRoughness: 0.16,
        envMapIntensity: 1.45,
      }),
    );
    const bodyMesh = new THREE.Mesh(bodyGeo, titaniumMat);
    phoneGroup.add(bodyMesh);

    // 2. Front black OLED bezel surround
    const bezelShape = createRoundedRectShape(W - 0.028, H - 0.028, R - 0.014);
    const bezelGeo = trackGeo(
      createRoundedRectScreenGeometry(W - 0.028, H - 0.028, R - 0.014, 18),
    );
    const bezelMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x050911,
        metalness: 0.1,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      }),
    );
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = DEPTH / 2 + 0.0225;
    phoneGroup.add(bezelMesh);

    // Keep unused shape reference clean by also framing inner glass
    void bezelShape;

    // 3. Active OLED display panel with procedural canvas dashboard texture
    const screenW = W - 0.088;
    const screenH = H - 0.088;
    const screenGeo = trackGeo(
      createRoundedRectScreenGeometry(screenW, screenH, R - 0.038, 18),
    );
    const screenTexture = createScreenTexture(
      renderer.capabilities.getMaxAnisotropy(),
    );
    textures.push(screenTexture);

    const screenMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: screenTexture,
        emissiveMap: screenTexture,
        emissive: new THREE.Color(0xdbeeff),
        emissiveIntensity: 0.45,
        roughness: 0.14,
        metalness: 0.04,
      }),
    );
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = DEPTH / 2 + 0.0245;
    phoneGroup.add(screenMesh);

    // 4. Dynamic Island recessed pill & front selfie lens
    const islandW = 0.255;
    const islandH = 0.066;
    const islandGeo = trackGeo(
      new THREE.ExtrudeGeometry(
        createRoundedRectShape(islandW, islandH, islandH / 2),
        {
          depth: 0.004,
          bevelEnabled: true,
          bevelThickness: 0.002,
          bevelSize: 0.002,
          bevelSegments: 2,
          curveSegments: 12,
        },
      ),
    );
    const islandMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x03050a,
        roughness: 0.25,
        metalness: 0.2,
      }),
    );
    const islandMesh = new THREE.Mesh(islandGeo, islandMat);
    islandMesh.position.set(0, screenH / 2 - 0.072, DEPTH / 2 + 0.025);
    phoneGroup.add(islandMesh);

    const frontLensGeo = trackGeo(new THREE.CylinderGeometry(0.017, 0.017, 0.005, 18));
    frontLensGeo.rotateX(Math.PI / 2);
    const frontLensMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f4fb8,
        metalness: 0.7,
        roughness: 0.08,
        clearcoat: 1.0,
      }),
    );
    const frontLens = new THREE.Mesh(frontLensGeo, frontLensMat);
    frontLens.position.set(0.075, screenH / 2 - 0.072, DEPTH / 2 + 0.0285);
    phoneGroup.add(frontLens);

    // 5. Side hardware buttons (Action + Volume Left, Power Right)
    const buttonMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x5c7da8,
        metalness: 0.96,
        roughness: 0.16,
        envMapIntensity: 1.6,
      }),
    );
    const addSideButton = (
      x: number,
      y: number,
      height: number,
      protrude = 0.024,
    ) => {
      const geo = trackGeo(
        new THREE.CapsuleGeometry(0.012, Math.max(0.02, height), 6, 12),
      );
      const btn = new THREE.Mesh(geo, buttonMat);
      btn.position.set(x, y, 0);
      btn.scale.set(protrude / 0.024, 1, 0.9);
      phoneGroup.add(btn);
    };

    const leftX = -(W / 2 + 0.018);
    const rightX = W / 2 + 0.018;
    addSideButton(leftX, 0.56, 0.065); // Action button
    addSideButton(leftX, 0.36, 0.145); // Volume Up
    addSideButton(leftX, 0.16, 0.145); // Volume Down
    addSideButton(rightX, 0.28, 0.23); // Side Power button

    // 6. Antenna bands (subtle dark flush strips along titanium edges)
    const bandMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x18263d,
        roughness: 0.45,
        metalness: 0.2,
      }),
    );
    const bandGeo = trackGeo(new THREE.BoxGeometry(W + 0.037, 0.016, DEPTH + 0.012));
    for (const by of [H * 0.37, -H * 0.37]) {
      const band = new THREE.Mesh(bandGeo, bandMat);
      band.position.y = by;
      phoneGroup.add(band);
    }

    // 7. Rear frosted cobalt glass backplate + triple-camera island
    const backGlassGeo = trackGeo(
      new THREE.ExtrudeGeometry(
        createRoundedRectShape(W - 0.036, H - 0.036, R - 0.016),
        {
          depth: 0.008,
          bevelEnabled: false,
          curveSegments: 18,
        },
      ),
    );
    const backGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0d2147,
        metalness: 0.25,
        roughness: 0.36,
        clearcoat: 0.35,
        clearcoatRoughness: 0.25,
      }),
    );
    const backGlass = new THREE.Mesh(backGlassGeo, backGlassMat);
    backGlass.position.z = -(DEPTH / 2 + 0.025);
    phoneGroup.add(backGlass);

    // Camera plateau bump
    const camBumpGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.45, 0.47, 0.09), {
        depth: 0.028,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.01,
        bevelSegments: 3,
        curveSegments: 14,
      }),
    );
    const camBumpMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x163163,
        metalness: 0.38,
        roughness: 0.22,
        clearcoat: 0.85,
        clearcoatRoughness: 0.1,
      }),
    );
    const camBump = new THREE.Mesh(camBumpGeo, camBumpMat);
    camBump.position.set(W / 2 - 0.285, H / 2 - 0.295, -(DEPTH / 2 + 0.056));
    phoneGroup.add(camBump);

    // 3 Rear camera barrels + sapphire lens discs
    const barrelGeo = trackGeo(new THREE.CylinderGeometry(0.082, 0.086, 0.026, 28));
    barrelGeo.rotateX(Math.PI / 2);
    const lensDiscGeo = trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.028, 24));
    lensDiscGeo.rotateX(Math.PI / 2);
    const lensEyeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x091f4d,
        metalness: 0.85,
        roughness: 0.06,
        clearcoat: 1.0,
      }),
    );

    const camCoords: Array<[number, number]> = [
      [W / 2 - 0.18, H / 2 - 0.18],
      [W / 2 - 0.18, H / 2 - 0.40],
      [W / 2 - 0.39, H / 2 - 0.29],
    ];
    for (const [cx, cy] of camCoords) {
      const barrel = new THREE.Mesh(barrelGeo, buttonMat);
      barrel.position.set(cx, cy, -(DEPTH / 2 + 0.066));
      phoneGroup.add(barrel);

      const eye = new THREE.Mesh(lensDiscGeo, lensEyeMat);
      eye.position.set(cx, cy, -(DEPTH / 2 + 0.068));
      phoneGroup.add(eye);
    }

    // Hero pose angles
    const BASE_RY = -0.34;
    const BASE_RX = 0.08;
    const BASE_RZ = -0.04;

    const state = {
      ry: BASE_RY,
      rx: BASE_RX,
      rz: BASE_RZ,
      targetRy: BASE_RY,
      targetRx: BASE_RX,
      targetRz: BASE_RZ,
      dragging: false,
      pointerId: -1,
      lastX: 0,
      lastY: 0,
      lastInteract: 0,
      inView: true,
    };

    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const applySize = () => {
      const w = Math.max(1, mount.clientWidth);
      const h = Math.max(1, mount.clientHeight);
      camera.aspect = w / h;
      // Frame the phone generously (~88-90% of stage height) while leaving room to bob without clipping
      camera.position.z = w < 290 ? 5.05 : 4.25;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    applySize();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interaction: pointer drag rotates 3D phone smoothly, hover subtly steers
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== undefined && e.button > 0) return;
      state.dragging = true;
      state.pointerId = e.pointerId;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.lastInteract = performance.now();
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on synthetic pointer events
      }
      requestTick();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (state.dragging && e.pointerId === state.pointerId) {
        const dx = e.clientX - state.lastX;
        const dy = e.clientY - state.lastY;
        state.lastX = e.clientX;
        state.lastY = e.clientY;
        state.targetRy += dx * 0.011;
        state.targetRx = THREE.MathUtils.clamp(
          state.targetRx + dy * 0.008,
          -0.65,
          0.65,
        );
        state.lastInteract = performance.now();
        requestTick();
        return;
      }

      if (e.pointerType !== 'touch' && !state.dragging && !reducedMotion) {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        const now = performance.now();
        if (now - state.lastInteract > 1600) {
          state.targetRy = BASE_RY + nx * 0.34;
          state.targetRx = BASE_RX + ny * 0.22;
          state.targetRz = BASE_RZ - nx * 0.06;
          requestTick();
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (state.dragging && e.pointerId === state.pointerId) {
        state.dragging = false;
        state.lastInteract = performance.now();
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore
        }
      }
    };

    const onPointerLeave = () => {
      if (!state.dragging && performance.now() - state.lastInteract > 1600) {
        state.targetRy = BASE_RY;
        state.targetRx = BASE_RX;
        state.targetRz = BASE_RZ;
        requestTick();
      }
    };

    const onDoubleClick = () => {
      state.targetRy = BASE_RY;
      state.targetRx = BASE_RX;
      state.targetRz = BASE_RZ;
      state.lastInteract = 0;
      requestTick();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
    };
    const onContextRestored = () => {
      requestTick();
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('dblclick', onDoubleClick);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver(() => {
      applySize();
      requestTick();
    });
    resizeObserver.observe(mount);

    let frameId = 0;
    let timeoutId = 0;
    let alive = true;
    let looping = false;
    let lastTime = performance.now();
    const startTime = lastTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (!alive) return;
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            timeoutId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            timeoutId = window.setTimeout(cb, 80);
          }
        };
        timeoutId = window.setTimeout(poll, 5);
      } else {
        timeoutId = window.setTimeout(cb, 80);
      }
    }

    function renderFrame(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      // Gently glide back toward hero pose after drag settles
      if (
        !state.dragging &&
        state.lastInteract > 0 &&
        now - state.lastInteract > 2200
      ) {
        state.targetRy = BASE_RY;
        state.targetRx = BASE_RX;
        state.targetRz = BASE_RZ;
      }

      const dampLambda = state.dragging ? 16 : 6.5;
      state.ry = THREE.MathUtils.damp(state.ry, state.targetRy, dampLambda, dt);
      state.rx = THREE.MathUtils.damp(state.rx, state.targetRx, dampLambda, dt);
      state.rz = THREE.MathUtils.damp(state.rz, state.targetRz, dampLambda, dt);

      const bobY = reducedMotion ? 0 : Math.sin(elapsed * 1.45) * 0.055;
      const microSpin =
        reducedMotion || state.dragging ? 0 : Math.sin(elapsed * 0.85) * 0.04;

      phoneGroup.position.set(0, bobY, 0);
      phoneGroup.rotation.set(state.rx, state.ry + microSpin, state.rz);

      renderer.render(scene, camera);
    }

    function tick(now: number) {
      frameId = 0;
      if (!alive || !state.inView) {
        looping = false;
        return;
      }

      renderFrame(now);

      if (reducedMotion) {
        const settled =
          Math.abs(state.ry - state.targetRy) < 0.002 &&
          Math.abs(state.rx - state.targetRx) < 0.002;
        if (settled) {
          looping = false;
          return;
        }
      }

      if (isSoftwareGl) {
        afterDraw(() => {
          if (alive && state.inView) {
            frameId = requestAnimationFrame(tick);
          } else {
            looping = false;
          }
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    function requestTick() {
      if (!alive || !state.inView) return;
      if (!looping) {
        looping = true;
        lastTime = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      looping = false;
      cancelAnimationFrame(frameId);
      clearTimeout(timeoutId);
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        state.inView = entry.isIntersecting;
        if (state.inView) {
          requestTick();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(mount);

    // Draw initial crisp frame immediately so first screenshot has the 3D phone
    renderFrame(performance.now());
    if (!reducedMotion) {
      requestTick();
    }

    return () => {
      alive = false;
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('dblclick', onDoubleClick);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTexture.dispose();
      renderer.dispose();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`rounded-[38px] bg-[#0b1830] border border-[#4a658c]/60 p-5 text-white shadow-2xl ${className}`}
      >
        <div className="text-[11px] font-bold uppercase tracking-widest text-[#81b5ff]">
          Jude Christ
        </div>
        <div className="mt-2 text-2xl font-extrabold">+50 Élèves</div>
        <div className="mt-1 text-sm text-white/80">132 504 FCFA vérifiés</div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Aperçu 3D interactif des résultats Jude Christ (glisser pour faire pivoter)"
      className={`w-full h-full cursor-grab active:cursor-grabbing select-none ${className}`}
    />
  );
}
