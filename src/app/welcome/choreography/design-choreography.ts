/* eslint-disable */
// @ts-nocheck
/**
 * VERBATIM port of the choreography <script> from ikash-design/index.html
 * (lines 1456-3620). Source of truth is the design file; regenerate this
 * file from it rather than hand-editing.
 */
export function runDesignChoreography(): void {
    // -------------------------------------------------------------------------
    // 1. Three.js Interactive 3D Holographic Earth (Real Continents + Graticule + Continuous Spin)
    // -------------------------------------------------------------------------
    (function initHolographicGlobe() {
      const container = document.getElementById('globe-container');
      if (!container || typeof THREE === 'undefined') return;

      // Natural Earth 110m equirectangular land mask (240x120 bitfield, Base64)
      const MASK_W = 240;
      const MASK_H = 120;
      const WORLD_MASK_B64 = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/z////3EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/++f///w8AAPADgAEAAOADAAAAAAAAAAAAAAAg3N4f/v///wcAAB8AAAAAAAA4AAAAAAAAAAAAAAADAOAH/P///wcAAA4AAAAAAAAwAAAAAAAAAAAAAAC8cQwBAP///wcAAAAAAIAHAMD/DwDwAAAAAAAAAOAAAAAAAPz//wMAAAAAAGAAAPz/AQAAAAAAAAAAAOBdc/MDAPj//wEAAAAAABjAwP///z9gAAAAA4AAAED8A/P/AOD//////////zjg/v///z//HwAAAPj/A0/8X4PwB/D//wAAAOA/AADh/v///////wM+/P///////////////////wMAnBMgAgAAAAAAAAAAyP///////////////////wEAOAAAAQAAAAAAAAAA5////////////////////8CBBwAAAAAAAAAAAAAAAOD//////88GH8AfAAwAwJ////////////////9/APz//////wNxDIAPAAAA8M///////////////98/APzf/////wHwAwAGAAAA+M///////////////+ADAPAB+P///wHwMwAAAAAA8A//////////////ZBgAAIACgP///wPgfwAAAAAQAAf///////////8fAA4AACAAAP///z/gfwAAAAAwYMf///////////8PAB8AAAQAAP7////5/wMAAABoQOj///////////8DAA8AAAAAgPz////5/wcAAADs+P////////////9/AAcAAAAAAPj////7/wMAAADg+f////////////9/AAEAAAAAAPj/////zwAAAAAw/v////////////+/AAAAAAAAAPD/////Gw4AAACg//////////////8fAAAAAAAAAOD/////HxAAAADA//////////////8fAAAAAAAAAOD//////wAAAACA//9P/vj///////8PAAAAAAAAAOD/////EwAAAACA//wHfPz////////HAAAAAAAAAOD/////AQAAAAD8g/EH8Pj////////gAAAAAAAAAOD/////AAAAAAD8Aebn+fH//////z8AAAAAAAAAAOD///9/AAAAAAD8AGT8//H//////xpgAAAAAAAAAMD///8/AAAAAAD8AMT8//H/////fzggAAAAAAAAAID///8fAAAAAABwdAD8/////////zE4AAAAAAAAAID///8fAAAAAACwfwBD/////////zA/AAAAAAAAAAD+//8PAAAAAAD4fwAA/////////wAHAAAAAAAAAAD8//8DAAAAAAD8/2OA/////////4EAAAAAAAAAAADo//8DAAAAAAD8/+///////////wEAAAAAAAAAAADo/wkCAAAAAAD+//////z//////wEAAAAAAAAAAADYfwACAAAAAID///8///n//////wEAAAAAAAAAAACgfwAWAAAAAMD///9//+H//////wAAAAAAAAAAAAAgfwAAAAAAAMD///9//jPg////fwAAAAAAAAAAAAAAfgAAAAAAAOD//////H/A////PwEAAAAAAAAAAAAAfAAIAAAAAOD//////f/A/+f/BwAAAAAAAAAAAAAAfDBwAAAAAOD/////+X8A/sN/AAAAAAAAAAAAAAAA+DgAAwAAAOD/////+T8A/oB/AwAAAAAAAAAAAAAA4B8AAAAAAOD/////8x8AfoB/AAMAAAAAAAAAAAAAgPwAAAAAAOD/////8wcAPoD+AAEAAAAAAAAAAAAAAPgBAAAAAOD/////7wEAHAD+AQEAAAAAAAAAAAAAAMAAAAAAAOD/////PwAAHAD8AQQAAAAAAAAAAAAAAICAAgAAAMD/////HwMAGADgAAoAAAAAAAAAAAAAAADBfgAAAID//////wMAGABAAAAAAAAAAAAAAAAAAADy/wAAAID//////wEAIAAGAAwAAAAAAAAAAAAAAADw/wEAAAD//////wEAIAAIAAgAAAAAAAAAAAAAAADw/x8AAAD8+P///wAAAAAZYAAAAAAAAAAAAAAAAADg/z8AAAAAwP///wAAAAAbMAAAAAAAAAAAAAAAAADw/z8AAAAAwP//fwAAAAAWfAAAAAAAAAAAAAAAAAD4/38AAAAAwP//HwAAAAAcficAAAAAAAAAAAAAAAD8//8BAAAAwP//DwAAAAAYPiABAAAAAAAAAAAAAAD8//8DAAAAwP//BwAAAAA4vgEaAAAAAAAAAAAAAAD8//8/AAAAgP//BwAAAABwEBL+AAAAAAAAAAAAAAD8////AAAAAP//AwAAAABgAADwAQAAAAAAAAAAAAD8////AQAAAP//AwAAAADABADyAwEAAAAAAAAAAAD4////AQAAAP7/AwAAAAAAHADwBgQAAAAAAAAAAADw////AAAAAP7/BwAAAAAAAAQADAAAAAAAAAAAAADw//9/AAAAAP7/BwAAAAAAAAAAAAAAAAAAAAAAAADg//9/AAAAAP7/BwAAAAAAAICHAAAAAAAAAAAAAADg//8/AAAAAP//BwEAAAAAANDHAAAAAAAAAAAAAADA//8/AAAAAP//hwMAAAAAAPjHAQAAAAAAAAAAAAAA//8/AAAAAP//4QEAAAAAAPzfAQAAAAAAAAAAAAAA/v8/AAAAAP//4AEAAAAAAP7/AwAAAAAAAAAAAAAA/v8fAAAAAP5/wAAAAAAAgP//ByAAAAAAAAAAAAAA/v8fAAAAAP7/4AAAAAAA4P//D0AAAAAAAAAAAAAA/v8HAAAAAPz/4AAAAAAA8P//HwAAAAAAAAAAAAAA/v8AAAAAAPx/YAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPw/AAAAAAAA8P//PwAAAAAAAAAAAAAA/v8AAAAAAPw/AAAAAAAA8P//PwAAAAAAAAAAAAAA/38AAAAAAPgfAAAAAAAA4P//PwAAAAAAAAAAAAAA/z8AAAAAAPAPAAAAAAAA4P//PwAAAAAAAAAAAAAA/x8AAAAAAPAHAAAAAAAA4B/+PwAAAAAAAAAAAAAA/w8AAAAAAPABAAAAAAAA4Af0HwAAAAAAAAAAAAAA/wMAAAAAAAAAAAAAAAAAAADwDwAIAAAAAAAAAACA/wMAAAAAAAAAAAAAAAAAAADgDwAQAAAAAAAAAACA/wEAAAAAAAAAAAAAAAAAAADAAgBwAAAAAAAAAACAfwAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAACAHwAAAAAAAAAAAAAAAAAAAAAABgAQAAAAAAAAAACAHwAAAAAAAAAAAAAAAAAAAAAABgAMAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAIADAAAAAAAAAADADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAgwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAADwAAAR4Pv4HAAAAAAAAAAAAAAAACAAAAAAAAAAA4P8/4P//////BwAAAAAAAAAAAAAAPwAAAAAAAADg//8//P///////wMAAAAAAAAAAACAewAAAADI/v////8///////////8BAAAAAAAAABAAeAAAAID///////////////////8DAAAAAAAe4P//fwAAAMD//////////////////38AAADA////////BwAAAPz//////////////////x8AAEDz//////8/AAAA8P///////////////////x8AABj///////8PAIAH/////////////////////38AAADA//////8/gPAD4P///////////////////wcAAAD+////////P4Dx/////////////////////w8AAAD8//////////////////////////////////8AAPz/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';

      const rawBin = atob(WORLD_MASK_B64);
      const maskBytes = new Uint8Array(rawBin.length);
      for (let i = 0; i < rawBin.length; i++) maskBytes[i] = rawBin.charCodeAt(i);

      function sampleLand(lonDeg, latDeg) {
        const u = (((lonDeg + 180) % 360) + 360) % 360 / 360;
        const v = (90 - latDeg) / 180;
        const col = Math.min(MASK_W - 1, Math.max(0, Math.floor(u * MASK_W)));
        const row = Math.min(MASK_H - 1, Math.max(0, Math.floor(v * MASK_H)));
        const idx = row * MASK_W + col;
        return ((maskBytes[idx >> 3] >> (idx & 7)) & 1) === 1;
      }

      function isCoastline(lonDeg, latDeg) {
        const step = 1.65;
        return !sampleLand(lonDeg + step, latDeg) ||
               !sampleLand(lonDeg - step, latDeg) ||
               !sampleLand(lonDeg, Math.min(89, latDeg + step)) ||
               !sampleLand(lonDeg, Math.max(-89, latDeg - step));
      }

      function latLonToVec3(latDeg, lonDeg, r) {
        const lat = latDeg * (Math.PI / 180);
        const lon = lonDeg * (Math.PI / 180);
        return new THREE.Vector3(
          r * Math.cos(lat) * Math.sin(lon),
          r * Math.sin(lat),
          r * Math.cos(lat) * Math.cos(lon)
        );
      }

      // Crisp circular dot texture (sharp halftone circle with tiny soft edge)
      function makeDotTexture() {
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = 64;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.58, 'rgba(255,255,255,0.98)');
        g.addColorStop(0.82, 'rgba(188,237,9,0.45)');
        g.addColorStop(1, 'rgba(188,237,9,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(c);
      }

      // Soft radial glow sprite texture (for atmospheric aura & city hotspot flares)
      function makeGlowTexture(stops) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
        for (const [offset, color] of stops) g.addColorStop(offset, color);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        return new THREE.CanvasTexture(c);
      }

      // Subtle continent silhouette + atmospheric plasma veil (FrontSide only, crisp contrast!)
      function makeContinentTexture() {
        const c = document.createElement('canvas');
        c.width = 720;
        c.height = 360;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, c.width, c.height);

        // Subtle dark-lime holographic cloud wisps over ocean (like reference texture, adapted to dark bg)
        for (let i = 0; i < 140; i++) {
          const x = Math.random() * c.width;
          const y = Math.random() * c.height;
          const rw = 26 + Math.random() * 80;
          const rh = 6 + Math.random() * 20;
          const g = ctx.createRadialGradient(x, y, 0, x, y, rw);
          g.addColorStop(0, 'rgba(160, 230, 30, 0.08)');
          g.addColorStop(1, 'rgba(160, 230, 30, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.ellipse(x, y, rw, rh, (Math.random() - 0.5) * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle landmass base fill so continent silhouettes read effortlessly
        const cellW = c.width / MASK_W;
        const cellH = c.height / MASK_H;
        for (let row = 0; row < MASK_H; row++) {
          for (let col = 0; col < MASK_W; col++) {
            const idx = row * MASK_W + col;
            if ((maskBytes[idx >> 3] >> (idx & 7)) & 1) {
              ctx.fillStyle = 'rgba(122, 200, 18, 0.22)';
              ctx.fillRect(col * cellW, row * cellH, cellW + 0.5, cellH + 0.5);
            }
          }
        }
        const tex = new THREE.CanvasTexture(c);
        tex.needsUpdate = true;
        return tex;
      }

      const width = container.clientWidth || 560;
      const height = container.clientHeight || 560;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      // Generous camera distance so the outer halo & orbital ring NEVER clip against canvas edges
      camera.position.z = 3.85;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Soft outer green atmospheric halo sprite behind globe (fades seamlessly to 0 — never clips!)
      const auraTex = makeGlowTexture([
        [0.0, 'rgba(188, 237, 9, 0.16)'],
        [0.45, 'rgba(140, 215, 16, 0.14)'],
        [0.64, 'rgba(188, 237, 9, 0.22)'],
        [0.74, 'rgba(120, 200, 15, 0.08)'],
        [1.0, 'rgba(0, 0, 0, 0)']
      ]);
      const auraSprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: auraTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }));
      auraSprite.scale.set(2.95, 2.95, 1);
      auraSprite.position.set(0, 0, -0.3);
      scene.add(auraSprite);

      // Outer mouse-reactive hologram tilt pivot
      const tiltPivot = new THREE.Group();
      scene.add(tiltPivot);

      // Natural planetary axial tilt
      const earthAxis = new THREE.Group();
      earthAxis.rotation.z = -0.16;
      earthAxis.rotation.x = 0.24;
      tiltPivot.add(earthAxis);

      const earthSpin = new THREE.Group();
      // Start centered nicely on Europe / Africa / Atlantic (just like reference image!) and keep rotating smoothly
      earthSpin.rotation.y = -0.22;
      earthAxis.add(earthSpin);

      const R = 1.0;

      // 1) Ghosted Back-Side Hologram Layer (softly reveals far-side continents & meridians through glass)
      const ghostDotPos = [];
      const latStep = 1.65;
      const dotPos = [];
      const dotCol = [];
      const cCoast = new THREE.Color(0xE8FF72);
      const cLime = new THREE.Color(0xBCED09);
      const cInner = new THREE.Color(0x78C814);

      for (let lat = -78; lat <= 81; lat += latStep) {
        const cosLat = Math.max(0.14, Math.cos((lat * Math.PI) / 180));
        const countOnRing = Math.max(12, Math.round(224 * cosLat));
        const lonStep = 360 / countOnRing;

        for (let i = 0; i < countOnRing; i++) {
          const lon = -180 + i * lonStep;
          if (!sampleLand(lon, lat)) continue;

          const v = latLonToVec3(lat, lon, R * 1.008);
          dotPos.push(v.x, v.y, v.z);
          if ((i + Math.round(lat)) % 2 === 0) {
            ghostDotPos.push(v.x * 0.992, v.y * 0.992, v.z * 0.992);
          }

          const coast = isCoastline(lon, lat);
          const col = coast ? cCoast : (Math.random() > 0.35 ? cLime : cInner);
          dotCol.push(col.r, col.g, col.b);
        }
      }

      const dotTex = makeDotTexture();

      // Ghosted far-side dots (renders before depth occluder so they peek softly through hologram glass)
      const ghostGeom = new THREE.BufferGeometry();
      ghostGeom.setAttribute('position', new THREE.Float32BufferAttribute(ghostDotPos, 3));
      const ghostDots = new THREE.Points(
        ghostGeom,
        new THREE.PointsMaterial({
          size: 0.022,
          map: dotTex,
          color: 0x4E8A12,
          transparent: true,
          opacity: 0.22,
          depthWrite: false
        })
      );
      ghostDots.renderOrder = 1;
      earthSpin.add(ghostDots);

      // 2) Translucent Dark Obsidian-Emerald Hologram Core with Crisp Neon Fresnel Rim
      const fresnelMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: true,
        side: THREE.FrontSide,
        uniforms: {
          uTime: { value: 0 },
          uCenterColor: { value: new THREE.Color(0x030B05) },
          uMidColor: { value: new THREE.Color(0x0B240A) },
          uRimColor: { value: new THREE.Color(0xBCED09) },
          uHotRim: { value: new THREE.Color(0xEEFF88) }
        },
        vertexShader: [
          'varying vec3 vNormal;',
          'varying vec3 vViewDir;',
          'varying vec2 vUv;',
          'void main() {',
          '  vUv = uv;',
          '  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);',
          '  vNormal = normalize(normalMatrix * normal);',
          '  vViewDir = normalize(-mvPos.xyz);',
          '  gl_Position = projectionMatrix * mvPos;',
          '}'
        ].join('\n'),
        fragmentShader: [
          'uniform float uTime;',
          'uniform vec3 uCenterColor;',
          'uniform vec3 uMidColor;',
          'uniform vec3 uRimColor;',
          'uniform vec3 uHotRim;',
          'varying vec3 vNormal;',
          'varying vec3 vViewDir;',
          'varying vec2 vUv;',
          'void main() {',
          '  float ndotv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);',
          '  float bodyGrad = pow(1.0 - ndotv, 1.8);',
          '  float rim = pow(1.0 - ndotv, 3.8);',
          '  float razorRim = pow(1.0 - ndotv, 8.0);',
          '  float scan = 0.5 + 0.5 * sin(vUv.y * 120.0 - uTime * 2.0);',
          '  vec3 col = mix(uCenterColor, uMidColor, bodyGrad * 0.9);',
          '  col = mix(col, uRimColor, rim * 0.95);',
          '  col += uHotRim * razorRim * 0.85;',
          '  col += uRimColor * scan * 0.025;',
          '  float alpha = 0.78 + rim * 0.22;',
          '  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));',
          '}'
        ].join('\n')
      });
      const glassCore = new THREE.Mesh(new THREE.SphereGeometry(R * 0.992, 64, 48), fresnelMat);
      glassCore.renderOrder = 2;
      earthSpin.add(glassCore);

      // 3) Subtle Front-Side Continent Base Silhouette + Plasma Texture (FrontSide only!)
      const landTex = makeContinentTexture();
      const landShell = new THREE.Mesh(
        new THREE.SphereGeometry(R * 0.998, 64, 48, -Math.PI / 2),
        new THREE.MeshBasicMaterial({
          map: landTex,
          transparent: true,
          opacity: 0.95,
          depthWrite: false,
          side: THREE.FrontSide
        })
      );
      landShell.renderOrder = 3;
      earthSpin.add(landShell);

      // 4) Crisp Latitude & Longitude Graticule Lines + Bright Polar Cap Rings
      const gridVerts = [];
      const gr = R * 1.003;
      for (let lon = -180; lon < 180; lon += 15) {
        const segs = 44;
        for (let s = 0; s < segs; s++) {
          const latA = -82 + (164 * s) / segs;
          const latB = -82 + (164 * (s + 1)) / segs;
          const a = latLonToVec3(latA, lon, gr);
          const b = latLonToVec3(latB, lon, gr);
          gridVerts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
      const parallelLats = [-82, -75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75, 82];
      for (const lat of parallelLats) {
        const segs = 96;
        for (let s = 0; s < segs; s++) {
          const lonA = -180 + (360 * s) / segs;
          const lonB = -180 + (360 * (s + 1)) / segs;
          const a = latLonToVec3(lat, lonA, gr);
          const b = latLonToVec3(lat, lonB, gr);
          gridVerts.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
      const gridGeom = new THREE.BufferGeometry();
      gridGeom.setAttribute('position', new THREE.Float32BufferAttribute(gridVerts, 3));
      const gridLines = new THREE.LineSegments(
        gridGeom,
        new THREE.LineBasicMaterial({
          color: 0x9AE812,
          transparent: true,
          opacity: 0.24,
          depthWrite: false
        })
      );
      gridLines.renderOrder = 4;
      earthSpin.add(gridLines);

      // Polar Cap Glowing Rings (North & South)
      for (const poleSign of [1, -1]) {
        const pVerts = [];
        for (let s = 0; s <= 72; s++) {
          const lon = (360 * s) / 72;
          pVerts.push(latLonToVec3(poleSign * 82.5, lon, R * 1.006));
        }
        const pLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(pVerts),
          new THREE.LineBasicMaterial({
            color: 0xDCFF4A,
            transparent: true,
            opacity: 0.78,
            depthWrite: false
          })
        );
        pLine.renderOrder = 5;
        earthSpin.add(pLine);
      }

      // 5) Razor-Sharp Front Halftone Dot-Matrix Continents (NormalBlending = zero overexposure!)
      const dotGeom = new THREE.BufferGeometry();
      dotGeom.setAttribute('position', new THREE.Float32BufferAttribute(dotPos, 3));
      dotGeom.setAttribute('color', new THREE.Float32BufferAttribute(dotCol, 3));

      const landDots = new THREE.Points(
        dotGeom,
        new THREE.PointsMaterial({
          size: 0.029,
          map: dotTex,
          vertexColors: true,
          transparent: true,
          opacity: 0.96,
          alphaTest: 0.05,
          depthWrite: false
        })
      );
      landDots.renderOrder = 6;
      earthSpin.add(landDots);

      // 6) Refined P2P Hub Flares + Curved Energy Corridors
      const flareTex = makeGlowTexture([
        [0.0, 'rgba(255, 255, 255, 1)'],
        [0.18, 'rgba(235, 255, 130, 0.95)'],
        [0.45, 'rgba(188, 237, 9, 0.45)'],
        [1.0, 'rgba(188, 237, 9, 0)']
      ]);
      const hubs = [
        { name: 'Bogota', lat: 4.7, lon: -74.1, scale: 0.13 },
        { name: 'CDMX', lat: 19.4, lon: -99.1, scale: 0.11 },
        { name: 'SaoPaulo', lat: -23.5, lon: -46.6, scale: 0.12 },
        { name: 'Miami', lat: 25.7, lon: -80.2, scale: 0.11 },
        { name: 'Madrid', lat: 40.4, lon: -3.7, scale: 0.12 },
        { name: 'Istanbul', lat: 41.0, lon: 29.0, scale: 0.19 }, // bright signature flare like reference
        { name: 'Lagos', lat: 6.5, lon: 3.4, scale: 0.10 },
        { name: 'Singapore', lat: 1.3, lon: 103.8, scale: 0.12 },
        { name: 'Tokyo', lat: 35.6, lon: 139.7, scale: 0.11 }
      ];

      const flareSprites = [];
      hubs.forEach((h, idx) => {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({
          map: flareTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 0.92
        }));
        const p = latLonToVec3(h.lat, h.lon, R * 1.022);
        sp.position.copy(p);
        sp.scale.set(h.scale, h.scale, 1);
        sp.userData = { baseScale: h.scale, phase: idx * 0.9 };
        sp.renderOrder = 7;
        earthSpin.add(sp);
        flareSprites.push(sp);
      });

      const arcPairs = [
        [0, 3], // Bogota -> Miami
        [0, 1], // Bogota -> CDMX
        [0, 2], // Bogota -> Sao Paulo
        [3, 4], // Miami -> Madrid
        [4, 5], // Madrid -> Istanbul
        [2, 6], // Sao Paulo -> Lagos
        [5, 7], // Istanbul -> Singapore
        [7, 8]  // Singapore -> Tokyo
      ];
      const arcPulses = [];
      arcPairs.forEach(([aIdx, bIdx], i) => {
        const pA = latLonToVec3(hubs[aIdx].lat, hubs[aIdx].lon, R * 1.012);
        const pB = latLonToVec3(hubs[bIdx].lat, hubs[bIdx].lon, R * 1.012);
        const dist = pA.distanceTo(pB);
        const mid = pA.clone().add(pB).multiplyScalar(0.5).normalize().multiplyScalar(R + 0.10 + dist * 0.18);
        const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
        const arcLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(36)),
          new THREE.LineBasicMaterial({
            color: 0xBCED09,
            transparent: true,
            opacity: 0.36,
            depthWrite: false
          })
        );
        arcLine.renderOrder = 7;
        earthSpin.add(arcLine);

        const spark = new THREE.Sprite(new THREE.SpriteMaterial({
          map: flareTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }));
        spark.scale.set(0.058, 0.058, 1);
        spark.renderOrder = 8;
        earthSpin.add(spark);
        arcPulses.push({ curve, spark, t: (i * 0.17) % 1, speed: 0.0042 + (i % 3) * 0.0012 });
      });

      // 7) Subtle Holographic Orbital Ring (stays comfortably inside camera frustum)
      const orbitRing = new THREE.Mesh(
        new THREE.RingGeometry(R * 1.18, R * 1.192, 96),
        new THREE.MeshBasicMaterial({
          color: 0xBCED09,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.22,
          depthWrite: false
        })
      );
      orbitRing.rotation.x = Math.PI / 2.25;
      tiltPivot.add(orbitRing);

      // Mouse Hologram Parallax + Drag-to-Spin (continuous rotation!)
      let targetTiltX = 0;
      let targetTiltY = 0;
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let dragVelX = 0;

      window.addEventListener('mousemove', (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetTiltY = nx * 0.34;
        targetTiltX = ny * 0.24;

        if (isDragging) {
          const dx = e.clientX - prevX;
          const dy = e.clientY - prevY;
          earthSpin.rotation.y += dx * 0.0075;
          earthAxis.rotation.x = Math.max(-0.7, Math.min(0.85, earthAxis.rotation.x + dy * 0.005));
          dragVelX = dx * 0.004;
          prevX = e.clientX;
          prevY = e.clientY;
        }
      });

      container.addEventListener('mousedown', (e) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
      });
      window.addEventListener('mouseup', () => { isDragging = false; });

      function resizeGlobeRenderer() {
        const w = container.clientWidth || 560;
        const h = container.clientHeight || 560;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
      window.addEventListener('resize', resizeGlobeRenderer);

      // Keep the hologram crisp while the scroll choreography scales it up
      let appliedPixelRatio = Math.min(window.devicePixelRatio, 2);
      window.addEventListener('globe-quality', (e) => {
        const s = Math.max(0.5, Math.min(6, Number(e.detail) || 1));
        const gEl = document.getElementById('globe-container');
        const maxSafePr = Math.max(1, 3840 / Math.max(300, (gEl && gEl.clientWidth) || 520));
        const pr = Math.min(maxSafePr, 4, Math.max(0.75, (window.devicePixelRatio || 1) * s));
        if (Math.abs(pr - appliedPixelRatio) > 0.12) {
          appliedPixelRatio = pr;
          renderer.setPixelRatio(pr);
          resizeGlobeRenderer();
        }
      });
      window.addEventListener('globe-box-resized', resizeGlobeRenderer);

      // Continuous Animation Loop (keeps rotating smoothly!)
      const clock = new THREE.Clock();
      function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        fresnelMat.uniforms.uTime.value = t;

        if (!isDragging) {
          earthSpin.rotation.y += 0.002 + dragVelX;
          dragVelX *= 0.94;
        }

        tiltPivot.rotation.y += (targetTiltY - tiltPivot.rotation.y) * 0.06;
        tiltPivot.rotation.x += (targetTiltX - tiltPivot.rotation.x) * 0.06;

        const bob = Math.sin(t * 1.1) * 0.025;
        tiltPivot.position.y = bob;
        auraSprite.position.y = bob;
        orbitRing.rotation.z = t * 0.08;

        for (const sp of flareSprites) {
          const s = sp.userData.baseScale * (0.86 + 0.26 * Math.sin(t * 2.8 + sp.userData.phase));
          sp.scale.set(s, s, 1);
        }

        for (const p of arcPulses) {
          p.t = (p.t + p.speed) % 1;
          p.spark.position.copy(p.curve.getPoint(p.t));
        }

        renderer.render(scene, camera);
      }
      animate();
    })();

    // -------------------------------------------------------------------------
    // 1B. Processor-Locked Alignment + Interactive Orbital Particles (PlanetParticles)
    // -------------------------------------------------------------------------
    (function initProcessorAnchorAndParticles() {
      const hero = document.getElementById('hero');
      const anchor = document.getElementById('globe-anchor');
      const globeContainer = document.getElementById('globe-container');
      const pCanvas = document.getElementById('planet-particles-canvas');
      if (!hero || !anchor || !globeContainer || !pCanvas) return;

      // Exact source coordinates in hero-processor.png (1774 x 887)
      const IMG_W = 1774;
      const IMG_H = 887;
      const GLOBE_CX_NORM = 1310 / IMG_W;  // center directly over chip cap
      const GLOBE_CY_NORM = 340 / IMG_H;   // hovering cleanly above chip surface showing all 4 rivets
      const GLOBE_DIAM_NORM = 368 / IMG_H; // sleek proportion matching reference
      const bgImg = document.getElementById('hero-bg-img');

      // Shared with the scroll choreography (document-space origin of the planet)
      const planetBase = window.__iKashPlanet || (window.__iKashPlanet = { x: 0, y: 0, r: 170, ready: false });

      function syncGlobeToProcessor() {
        const rect = hero.getBoundingClientRect();
        const W = rect.width;
        const H = rect.height;
        const scale = Math.max(W / IMG_W, H / IMG_H);
        const renderW = IMG_W * scale;
        const renderH = IMG_H * scale;

        // Keep processor + globe comfortably inside the right side even on 4:3 / narrow viewports
        const aspect = W / Math.max(1, H);
        const objPosX = aspect >= 1.85 ? 0.5 : Math.min(0.82, 0.5 + (1.85 - aspect) * 0.52);
        if (bgImg) bgImg.style.objectPosition = `${(objPosX * 100).toFixed(1)}% 50%`;

        const offsetX = (W - renderW) * objPosX;
        const offsetY = (H - renderH) * 0.5;

        // Document-space origin: the same spot on screen when the page is at scrollY = 0
        const gx = offsetX + GLOBE_CX_NORM * renderW;
        const gy = hero.offsetTop + offsetY + GLOBE_CY_NORM * renderH;
        const visibleDiameter = GLOBE_DIAM_NORM * renderH;

        // With camera.z=3.85 & fov=38deg, sphere diameter (~2.0) occupies ~76% of the square canvas
        const canvasSize = Math.round(visibleDiameter / 0.76);
        anchor.style.left = gx.toFixed(1) + 'px';
        anchor.style.top = gy.toFixed(1) + 'px';
        globeContainer.style.width = canvasSize + 'px';
        globeContainer.style.height = canvasSize + 'px';

        planetBase.x = gx;
        planetBase.y = gy;
        planetBase.r = visibleDiameter * 0.5;
        planetBase.ready = true;

        // Resize particle canvas & notify Three.js renderer
        pCanvas.width = window.innerWidth;
        pCanvas.height = window.innerHeight;
        window.dispatchEvent(new Event('globe-box-resized'));
      }

      // Hook Three.js renderer to custom box resize event too
      const origResize = () => { syncGlobeToProcessor(); };
      window.addEventListener('resize', origResize);
      syncGlobeToProcessor();
      // Re-sync after fonts/layout settle
      setTimeout(syncGlobeToProcessor, 150);

      // Interactive Orbital Particles around the Holographic Globe (inspired by welcome/page.tsx PlanetParticles)
      const ctx = pCanvas.getContext('2d');
      const mouse = { x: -1000, y: -1000 };

      hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      });
      hero.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
      });

      const particles = [];
      const MAX_PARTICLES = 46;

      function spawnParticle(initial = false) {
        const radiusMult = 0.88 + Math.random() * 0.78;
        const maxLife = 130 + Math.random() * 190;
        return {
          angle: Math.random() * Math.PI * 2,
          radiusMult,
          squashY: 0.36 + Math.random() * 0.24,
          speed: (0.0028 + Math.random() * 0.0045) * (Math.random() > 0.35 ? 1 : -1),
          size: 1.3 + Math.random() * 2.5,
          alpha: initial ? Math.random() * 0.8 : 0,
          fadeSpeed: 0.012 + Math.random() * 0.016,
          fadingIn: !initial,
          life: initial ? Math.floor(Math.random() * maxLife) : 0,
          maxLife,
          tilt: -0.26 + (Math.random() - 0.5) * 0.22,
          yOffset: (Math.random() - 0.5) * 0.45,
          repelX: 0,
          repelY: 0,
          isRising: Math.random() < 0.28 // some glowing sparks rise up from the processor chip!
        };
      }

      for (let i = 0; i < MAX_PARTICLES; i++) particles.push(spawnParticle(true));

      function animateParticles() {
        ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        // Read the planet's live box so particles follow it through the scroll choreography
        const box = globeContainer.getBoundingClientRect();
        const cx = box.left + box.width * 0.5;
        const cy = box.top + box.height * 0.5;
        const R = box.width * 0.38;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.life++;

          let targetX, targetY;
          if (p.isRising) {
            // Rising energy motes lifting off the processor pedestal around the globe
            const progress = p.life / p.maxLife;
            targetX = cx + Math.cos(p.angle + progress * 2.4) * R * (0.65 + 0.55 * Math.sin(progress * Math.PI));
            targetY = (cy + R * 0.92) - progress * R * 2.25;
          } else {
            p.angle += p.speed;
            const rx = R * p.radiusMult * 1.18;
            const ry = rx * p.squashY;
            const bx = Math.cos(p.angle) * rx;
            const by = Math.sin(p.angle) * ry;
            const cosT = Math.cos(p.tilt);
            const sinT = Math.sin(p.tilt);
            targetX = cx + (bx * cosT - by * sinT);
            targetY = cy + (bx * sinT + by * cosT) + p.yOffset * R;
          }

          // Smooth mouse repulsion
          const dx = targetX + p.repelX - mouse.x;
          const dy = targetY + p.repelY - mouse.y;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 95;
          if (dist < repelRadius && dist > 0.001) {
            const force = (repelRadius - dist) / repelRadius;
            const ang = Math.atan2(dy, dx);
            p.repelX += (Math.cos(ang) * 38 * force - p.repelX) * 0.16;
            p.repelY += (Math.sin(ang) * 38 * force - p.repelY) * 0.16;
          } else {
            p.repelX *= 0.92;
            p.repelY *= 0.92;
          }

          if (p.fadingIn) {
            p.alpha += p.fadeSpeed;
            if (p.alpha >= 0.88) { p.alpha = 0.88; p.fadingIn = false; }
          } else if (p.life > p.maxLife - 35) {
            p.alpha -= p.fadeSpeed;
            if (p.alpha < 0) p.alpha = 0;
          }

          if (p.life >= p.maxLife || p.alpha <= 0) {
            particles[i] = spawnParticle(false);
            continue;
          }

          const fx = targetX + p.repelX;
          const fy = targetY + p.repelY;

          ctx.beginPath();
          ctx.arc(fx, fy, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(188, 237, 9, ${p.alpha.toFixed(3)})`;
          if (p.size > 2.2) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#BCED09';
          } else {
            ctx.shadowBlur = 0;
          }
          ctx.fill();
        }
        ctx.shadowBlur = 0;
        requestAnimationFrame(animateParticles);
      }
      animateParticles();
    })();

    // -------------------------------------------------------------------------
    // 2. Planet Scroll Choreography + Monitor Parallax + Progress Rail
    //    Jump off the processor → descend while shrinking → park on the left
    // -------------------------------------------------------------------------
    (function initPlanetChoreography() {
      const anchor = document.getElementById('globe-anchor');
      const pCanvas = document.getElementById('planet-particles-canvas');
      const stage = document.getElementById('planet-stage');
      const horizonStage = document.getElementById('planet-horizon-stage');
      const narrativeEl = document.getElementById('narrative');
      const monitorTilt = document.getElementById('monitor-tilt');
      const heroHuds = document.querySelectorAll('.hero-hud');
      const planet = window.__iKashPlanet;

      // --- Tunable choreography (three frames, slow travel) -------------------
      const TRAVEL_SCREENS   = 2.4;   // scroll length of the whole sequence, in viewports
      const FRAME2_SCROLL_VH = 0.6;   // frame 2 fires once the hero has scrolled 60% of a screen
      const HOP_PEAK_PX      = 54;    // small hop that releases the planet
      const HOP_SPAN         = 0.14;  // fraction of the sequence the hop lasts
      const FRAME2_X_VW      = 0.60;  // frame 2 center: ~10% right of screen center
      const FRAME2_Y_VH      = 0.56;
      const FRAME2_SCALE     = 0.78;  // frame 2: 78% of its base size
      const FINAL_X_VW       = 0.10;  // frame 3 center: 10% inside the left border
      const FINAL_Y_VH       = 0.50;
      const FINAL_DIAM_VH    = 0.90;  // frame 3: globe diameter = 90% of viewport height (desktop)
      const FINAL_X_VW_MOBILE   = 0.22; // provisional: keep the globe clear of the copy
      const FINAL_Y_VH_MOBILE   = 0.28;
      const FINAL_DIAM_VH_MOBILE = 0.34;
      const FEATURES_ENTRY_AT   = 0.95; // features start entering at 95% of the park
      // ----------------------------------------------------------------------

      // The travel stage ends 5% early so the features section starts rising
      // into the viewport exactly when the planet is about to finish parking.
      if (stage) stage.style.height = (TRAVEL_SCREENS * FEATURES_ENTRY_AT * 100) + 'vh';

      let currentScroll = window.scrollY;
      let smoothScroll = currentScroll;
      let mouseX = 0;
      let mouseY = 0;
      let curMouseX = 0;
      let curMouseY = 0;
      let lastQualityScale = 1;

      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      // Cubic Hermite between two keyframes: v0/v1 values, m0/m1 slopes
      // (value per unit of progress) and h the progress span of the segment.
      const hermite = (t, v0, v1, m0, m1, h) => {
        const t2 = t * t;
        const t3 = t2 * t;
        return (2 * t3 - 3 * t2 + 1) * v0
          + (t3 - 2 * t2 + t) * (h * m0)
          + (-2 * t3 + 3 * t2) * v1
          + (t3 - t2) * (h * m1);
      };

      window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
      });

      function tick() {
        currentScroll = window.scrollY;
        // Tighter smoothing while the planet travels, looser once parked
        smoothScroll += (currentScroll - smoothScroll) * 0.14;

        // --- Planet: hop → frame 2 (shrink, right of center) → frame 3 (left) ---
        if (anchor && planet && planet.ready) {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const span = Math.max(1, vh * TRAVEL_SCREENS);
          const p = clamp01(smoothScroll / span);
          const p2 = clamp01((FRAME2_SCROLL_VH * vh) / span);
          const hop = HOP_PEAK_PX * Math.sin(Math.PI * clamp01(p / HOP_SPAN));

          const finalX = vw * (vw < 1024 ? FINAL_X_VW_MOBILE : FINAL_X_VW);
          const finalY = vh * (vw < 1024 ? FINAL_Y_VH_MOBILE : FINAL_Y_VH);
          const finalDiameter = vh * (vw < 1024 ? FINAL_DIAM_VH_MOBILE : FINAL_DIAM_VH);
          const finalScale = finalDiameter / Math.max(1, planet.r * 2);

          const frame2X = vw * FRAME2_X_VW;
          const frame2Y = vh * FRAME2_Y_VH;

          // One continuous ease-in-out through all three frames. Frame 2 is
          // the inflection point: x keeps its momentum, y/scale flatten
          // smoothly, so the planet never stops waiting at frame 2.
          const xSlope = finalX - planet.x; // px per unit of travel progress
          let x, y, scale;
          if (p <= p2) {
            const t = p / Math.max(0.0001, p2);
            const h = p2;
            x = hermite(t, planet.x, frame2X, 0, xSlope, h);
            y = hermite(t, planet.y, frame2Y, 0, 0, h);
            scale = hermite(t, 1, FRAME2_SCALE, 0, 0, h);
          } else {
            const t = (p - p2) / Math.max(0.0001, 1 - p2);
            const h = 1 - p2;
            x = hermite(t, frame2X, finalX, xSlope, 0, h);
            y = hermite(t, frame2Y, finalY, 0, 0, h);
            scale = hermite(t, FRAME2_SCALE, finalScale, 0, 0, h);
          }
          y -= hop;

          // --- Phase 2: start once the last slide leaves to ~10% visible at the top ---
          let globeOpacity = 1;
          if (horizonStage) {
            const hRect = horizonStage.getBoundingClientRect();
            const hStart = hRect.top + window.scrollY - vh; // where #features unpins
            const hTrigger = hStart + vh * 0.90; // last slide has only ~10% visible at the top
            const hSpan = Math.max(1, (horizonStage.offsetHeight - vh * 0.25) * 0.95);

            if (smoothScroll > hTrigger) {
              const rawT = clamp01((smoothScroll - hTrigger) / hSpan);
              const tH = rawT < 0.5
                ? 4 * rawT * rawT * rawT
                : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

              // Bottom arc geometry: crest at 82% vh (leaving ~80% above free),
              // chord spanning the viewport width so edges meet the bottom corners.
              const sagitta = vh * 0.20;
              const chord = vw * 1.02;
              const horizonR = Math.max(vh * 0.58, sagitta / 2 + (chord * chord) / (8 * sagitta));
              const horizonX = vw * 0.50;
              const horizonY = vh * 0.82 + horizonR;
              const horizonScale = (horizonR * 2) / Math.max(1, planet.r * 2);

              // Quadratic Bezier control point in lower-left so the globe sweeps down-left first
              const ctrlX = vw * 0.08;
              const ctrlY = vh * 1.06 + horizonR * 0.16;
              const u = 1 - tH;

              x = u * u * finalX + 2 * u * tH * ctrlX + tH * tH * horizonX;
              y = u * u * finalY + 2 * u * tH * ctrlY + tH * tH * horizonY;
              scale = finalScale + (horizonScale - finalScale) * tH;
              globeOpacity = 1 - 0.10 * tH;

              // Once Flow deconstructs, the globe arcs down and re-enters on the right side for #p2p-monitor,
              // then glides out when scrolling down into #corridors.
              if (narrativeEl) {
                const nBottom = narrativeEl.getBoundingClientRect().bottom + window.scrollY;
                const exitStart = nBottom - vh * 1.15;
                if (smoothScroll > exitStart) {
                  const eRaw = clamp01((smoothScroll - exitStart) / Math.max(1, vh * 1.10));
                  const eT = eRaw < 0.5
                    ? 4 * eRaw * eRaw * eRaw
                    : 1 - Math.pow(-2 * eRaw + 2, 3) / 2;

                  const rightX = vw * (vw < 1024 ? 0.88 : 0.92);
                  const rightY = vh * (vw < 1024 ? 0.74 : 0.56);
                  const rightDiam = vh * (vw < 1024 ? 0.36 : 0.82);
                  const rightScale = rightDiam / Math.max(1, planet.r * 2);

                  // Sweep through bottom-right so it enters cleanly from the right edge
                  const c2X = vw * 1.18;
                  const c2Y = vh * 1.05 + horizonR * 0.25;
                  const eu = 1 - eT;
                  x = eu * eu * x + 2 * eu * eT * c2X + eT * eT * rightX;
                  y = eu * eu * y + 2 * eu * eT * c2Y + eT * eT * rightY;
                  scale = scale + (rightScale - scale) * eT;
                  globeOpacity = 0.90;

                      const corEl = document.getElementById('corridors');
                  window.__iKashCorridors = window.__iKashCorridors || { planetReady: false, planetX: 0, planetY: 0, planetR: 0 };
                  window.__iKashCorridors.planetReady = false;
                  if (corEl) {
                    const corTop = corEl.getBoundingClientRect().top + window.scrollY;
                    const corEnterStart = corTop - vh * 0.95;
                    if (smoothScroll > corEnterStart) {
                      const cRaw = clamp01((smoothScroll - corEnterStart) / Math.max(1, vh * 0.85));
                      const cT = cRaw < 0.5
                        ? 4 * cRaw * cRaw * cRaw
                        : 1 - Math.pow(-2 * cRaw + 2, 3) / 2;

                      // Park centered at the very top showing ~25% of the globe's lower body
                      const topDiam = Math.min(vw * 0.86, vh * 1.08);
                      const topR = topDiam * 0.5;
                      const topX = vw * 0.50;
                      const topY = -topR * 0.50;
                      const topScale = topDiam / Math.max(1, planet.r * 2);

                      const ctrlTopX = vw * 0.94;
                      const ctrlTopY = -topR * 0.15;
                      const cu = 1 - cT;
                      x = cu * cu * x + 2 * cu * cT * ctrlTopX + cT * cT * topX;
                      y = cu * cu * y + 2 * cu * cT * ctrlTopY + cT * cT * topY;
                      scale = scale + (topScale - scale) * cT;
                      globeOpacity = 0.90;

                      let outFactor = 0;
                      const compEl = document.getElementById('comparison');
                      if (compEl) {
                        const compStart = compEl.getBoundingClientRect().top + window.scrollY - vh * 0.90;
                        if (smoothScroll > compStart) {
                          const xOut = clamp01((smoothScroll - compStart) / Math.max(1, vh * 0.55));
                          y -= xOut * (vh * 0.38);
                          globeOpacity = 0.90 * (1 - xOut);
                          outFactor = xOut;
                        }
                      }

                      window.__iKashCorridors.planetReady = cT >= 0.97 && outFactor < 0.45;
                      window.__iKashCorridors.planetX = x;
                      window.__iKashCorridors.planetY = y;
                      window.__iKashCorridors.planetR = topR;
                    }
                  }
                }
              }
            }
          }

          anchor.style.opacity = globeOpacity.toFixed(3);
          anchor.style.transform =
            `translate(-50%, -50%) translate3d(${(x - planet.x).toFixed(2)}px, ${(y - planet.y).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          anchor.style.pointerEvents = p > 0.25 ? 'none' : 'auto';
          anchor.classList.add('is-ready');

          // External, mouse-reactive particles leave as the globe starts to descend
          if (pCanvas) {
            const fade = clamp01((p - 0.05) / 0.07);
            pCanvas.style.opacity = (1 - fade).toFixed(3);
          }

          // Re-render the hologram at the right resolution while it grows
          if (Math.abs(scale - lastQualityScale) > 0.12) {
            lastQualityScale = scale;
            window.dispatchEvent(new CustomEvent('globe-quality', { detail: scale }));
          }
        }

        // Mouse Parallax for Hero HUD cards
        curMouseX += (mouseX - curMouseX) * 0.08;
        curMouseY += (mouseY - curMouseY) * 0.08;
        heroHuds.forEach(hud => {
          const depth = parseFloat(hud.getAttribute('data-depth') || '0.08');
          hud.style.transform = `translate3d(${(curMouseX * depth * 120).toFixed(1)}px, ${(curMouseY * depth * 90).toFixed(1)}px, 0)`;
        });

        // Subtle 3D perspective tilt on P2P Monitor
        if (monitorTilt) {
          const rect = monitorTilt.getBoundingClientRect();
          const centerOffset = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
          const tiltX = Math.max(-8, Math.min(8, centerOffset * 10));
          const tiltY = curMouseX * 4;
          monitorTilt.style.transform = `perspective(1400px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
        }

        requestAnimationFrame(tick);
      }
      tick();
    })();

    // -------------------------------------------------------------------------
    // 2B. Features: three scroll-driven slides + illuminated step dots
    // -------------------------------------------------------------------------
    (function initFeatureSlides() {
      const section = document.getElementById('features');
      if (!section) return;
      const slides = Array.from(section.querySelectorAll('.feature-slide'));
      const dots = Array.from(section.querySelectorAll('.feature-dot'));
      const dotsBox = section.querySelector('.feature-dots');
      if (!slides.length) return;

      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      // Ultra-smooth quintic curve so fades and motion never feel abrupt
      const easeSmooth = (t) => t < 0.5
        ? 16 * t * t * t * t * t
        : 1 - Math.pow(-2 * t + 2, 5) / 2;
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
      const win = (v, a, b) => clamp01((v - a) / Math.max(0.0001, b - a));

      // Wider transition windows over the 400vh track for gentle, unhurried crossfades
      const OUT_1 = [0.23, 0.34];
      const IN_2  = [0.32, 0.44];
      const OUT_2 = [0.57, 0.68];
      const IN_3  = [0.66, 0.78];

      // Per-layer parallax depth
      const DEPTH = { eyebrow: 0.28, title: 0.42, body: 0.62, cta: 0.74, polyBack: 0.78, media: 1.08, glow: 1.25, polyFront: 1.48 };

      // Uneven entry & exit offsets (0..0.48) per slide so elements arrive and leave in staggered, organic order
      const ORDER = [
        {
          in:  { polyBack: 0.00, media: 0.06, glow: 0.08, title: 0.16, eyebrow: 0.24, polyFront: 0.28, body: 0.34, cta: 0.44 },
          out: { cta: 0.00, body: 0.05, polyFront: 0.10, eyebrow: 0.16, title: 0.22, media: 0.28, glow: 0.30, polyBack: 0.36 },
        },
        {
          in:  { eyebrow: 0.00, title: 0.08, media: 0.15, polyBack: 0.18, glow: 0.20, body: 0.26, polyFront: 0.32, cta: 0.40 },
          out: { eyebrow: 0.00, title: 0.06, cta: 0.10, body: 0.16, polyFront: 0.20, media: 0.26, glow: 0.28, polyBack: 0.34 },
        },
        {
          in:  { polyBack: 0.00, body: 0.10, media: 0.16, glow: 0.18, title: 0.24, cta: 0.30, eyebrow: 0.34, polyFront: 0.38 },
          out: { title: 0.00, eyebrow: 0.06, body: 0.12, cta: 0.16, media: 0.22, polyBack: 0.28, polyFront: 0.30, glow: 0.30 },
        },
      ];

      let activeDot = -1;

      function subWindow(prog, delay, span) {
        return clamp01((prog - delay) / Math.max(0.05, span));
      }

      function render() {
        const vh = window.innerHeight;
        const rect = section.getBoundingClientRect();
        const pinSpan = Math.max(1, section.offsetHeight - vh);
        const q = clamp01(-rect.top / pinSpan);

        // Slide 1 begins a long, soft rise from below well before the panel pins (70% -> 104% of park)
        const sectionTopAbs = rect.top + window.scrollY;
        const park = Math.max(1, sectionTopAbs / 0.95);
        const enter1Raw = clamp01((window.scrollY - park * 0.70) / (park * 0.34));
        const enterDots = easeSmooth(clamp01((window.scrollY - park * 0.80) / (park * 0.18)));

        const o1Raw = win(q, OUT_1[0], OUT_1[1]);
        const i2Raw = win(q, IN_2[0],  IN_2[1]);
        const o2Raw = win(q, OUT_2[0], OUT_2[1]);
        const i3Raw = win(q, IN_3[0],  IN_3[1]);

        // Continuous slow upward drift while each slide is visible, so scroll always feels alive
        const drift = [
          win(q, 0.00, 0.28),
          win(q, 0.35, 0.64),
          win(q, 0.69, 0.98),
        ];

        const slideMeta = [
          { inRaw: enter1Raw, outRaw: o1Raw, risePx: 120, exitShift: 64 },
          { inRaw: i2Raw,     outRaw: o2Raw, risePx: 72,  exitShift: 64 },
          { inRaw: i3Raw,     outRaw: 0,     risePx: 72,  exitShift: 0  },
        ];

        slides.forEach((slide, i) => {
          const meta = slideMeta[i];
          const ord = ORDER[i];
          const active = meta.inRaw > 0.001 && meta.outRaw < 0.999;

          slide.style.opacity = active ? '1' : '0';
          slide.style.transform = 'translate3d(0, 0, 0)';

          const dNorm = (drift[i] - 0.5) * 2; // -1 .. +1 during visibility

          slide.querySelectorAll('[data-parallax]').forEach((el) => {
            const key = el.dataset.parallax;
            const d = DEPTH[key] || 1;
            const inDelay = ord.in[key] ?? 0.12;
            const outDelay = ord.out[key] ?? 0.12;

            const eIn = easeOutCubic(subWindow(meta.inRaw, inDelay, 1 - inDelay));
            const eOut = easeSmooth(subWindow(meta.outRaw, outDelay, 1 - outDelay));

            const op = eIn * (1 - eOut);

            // Entry from below (long trail on Slide 1), slow upward scroll drift while visible, soft exit
            const yEnter = (1 - eIn) * meta.risePx * (0.72 + d * 0.48);
            const yDrift = -dNorm * 22 * (0.65 + d * 0.45);
            const yExit = -eOut * 28 * (0.6 + d * 0.4);
            const xShift = -(1 - eIn) * (i === 0 ? 0 : 28 * d) + eOut * meta.exitShift * d;

            const isMedia = key === 'media' || key === 'glow';
            const scale = isMedia ? 0.94 + 0.06 * eIn - 0.04 * eOut : 1;
            const rot = key === 'media' ? (1 - eIn) * -2.2 + eOut * 2.2 : 0;

            el.style.opacity = op.toFixed(3);
            el.style.transform = `translate3d(${xShift.toFixed(2)}px, ${(yEnter + yDrift + yExit).toFixed(2)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
            if (key === 'cta') el.style.pointerEvents = op > 0.45 ? 'auto' : 'none';
          });
        });

        if (dotsBox) dotsBox.style.opacity = enterDots.toFixed(3);

        const idx = rect.top > 0 ? 0 : (q < 0.33 ? 0 : q < 0.67 ? 1 : 2);
        if (idx !== activeDot) {
          activeDot = idx;
          dots.forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
        }
      }

      function loop() {
        render();
        requestAnimationFrame(loop);
      }
      loop();
    })();

    // -------------------------------------------------------------------------
    // 2C. Flow Band: sticky center, assemble from left → hold → deconstruct right
    // -------------------------------------------------------------------------
    (function initFlowAssembly() {
      const section = document.getElementById('narrative');
      const header = document.getElementById('flow-header');
      const cards = Array.from(document.querySelectorAll('[data-flow-card]'));
      if (!section || !cards.length) return;

      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);
      const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const win = (v, a, b) => clamp01((v - a) / Math.max(0.0001, b - a));

      const IN_WIN = [
        [0.00, 0.48],
        [0.18, 0.72],
        [0.36, 0.98],
      ];
      const OUT_WIN = [
        [0.34, 1.00],
        [0.16, 0.78],
        [0.00, 0.58],
      ];
      const IN_OFFSET  = [-260, -440, -620];
      const OUT_OFFSET = [680, 520, 360];
      const OUT_Y      = [-16, 18, -12];

      function render() {
        const vh = window.innerHeight;
        const rect = section.getBoundingClientRect();
        const pinSpan = Math.max(1, section.offsetHeight - vh);

        // Only start assembling once #narrative-sticky is pinned at the center (rect.top <= 0),
        // so the cards never ride upward over the bottom horizon globe.
        const q = clamp01(-rect.top / pinSpan);
        const enterProg = rect.top > 0 ? 0 : win(q, 0.00, 0.34);
        const exitProg = win(q, 0.68, 1.00);

        if (header) {
          const hIn = easeOutQuint(win(enterProg, 0.05, 0.55));
          const hOut = easeInOutCubic(win(exitProg, 0.15, 0.85));
          const hOp = hIn * (1 - hOut);
          header.style.opacity = hOp.toFixed(3);
          header.style.transform = `translate3d(0, ${(-hOut * 22).toFixed(2)}px, 0)`;
        }

        cards.forEach((card, i) => {
          const cIn = easeOutQuint(win(enterProg, IN_WIN[i][0], IN_WIN[i][1]));
          const cOut = easeInOutCubic(win(exitProg, OUT_WIN[i][0], OUT_WIN[i][1]));

          const op = cIn * (1 - cOut);
          const x = (1 - cIn) * IN_OFFSET[i] + cOut * OUT_OFFSET[i];
          const y = cOut * OUT_Y[i];

          card.style.opacity = op.toFixed(3);
          card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
          card.style.pointerEvents = op > 0.5 ? 'auto' : 'none';
        });
      }

      function loop() {
        render();
        requestAnimationFrame(loop);
      }
      loop();
    })();

    // -------------------------------------------------------------------------
    // 2D. Clean Finance: sticky top-left text → staggered left-assembled polygon
    //     carousel → wheel-driven top progress bar auto-advancing each slide
    // -------------------------------------------------------------------------
    (function initCleanSectionParallax() {
      const section = document.getElementById('p2p-monitor');
      if (!section) return;
      const eyebrow = section.querySelector('[data-clean-parallax="eyebrow"]');
      const title = section.querySelector('[data-clean-parallax="title"]');
      const desc = section.querySelector('[data-clean-parallax="desc"]');
      const slides = Array.from(section.querySelectorAll('[data-clean-tab]'));
      const bars = Array.from(section.querySelectorAll('[data-clean-progress]'));
      if (!slides.length) return;

      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);
      const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const win = (v, a, b) => clamp01((v - a) / Math.max(0.0001, b - a));

      // Header enters first (as section pins), then slides assemble from the left
      const HEAD_CFG = [
        { el: eyebrow, depth: 0.42, inWin: [0.00, 0.11], outWin: [0.85, 0.96], inX: -30, outX: -48 },
        { el: title,   depth: 0.62, inWin: [0.03, 0.14], outWin: [0.87, 0.98], inX: -46, outX: -72 },
        { el: desc,    depth: 0.84, inWin: [0.06, 0.17], outWin: [0.89, 1.00], inX: -64, outX: -96 },
      ];

      const SLIDE_IN = [
        [0.14, 0.24],
        [0.18, 0.28],
        [0.22, 0.32],
      ];
      const SLIDE_IN_X  = [-240, -420, -600];
      const SLIDE_OUT_X = [-120, -200, -280];
      const PROG_WIN = [
        [0.28, 0.47],
        [0.47, 0.66],
        [0.66, 0.85],
      ];

      let activeIdx = -1;
      function setActive(idx) {
        if (idx === activeIdx) return;
        activeIdx = idx;
        slides.forEach((s, i) => {
          const on = i === idx;
          s.classList.toggle('is-open', on);
          s.setAttribute('aria-expanded', on ? 'true' : 'false');
        });
      }

      // Clicking a polygon tab scrolls smoothly to that slide's progress start
      slides.forEach((slide, i) => {
        slide.addEventListener('click', () => {
          const secTop = section.getBoundingClientRect().top + window.scrollY;
          const pinSpan = Math.max(1, section.offsetHeight - window.innerHeight);
          const targetQ = PROG_WIN[i][0] + 0.02;
          window.scrollTo({ top: Math.round(secTop + pinSpan * targetQ), behavior: 'smooth' });
        });
      });

      function render() {
        const vh = window.innerHeight;
        const rect = section.getBoundingClientRect();
        const pinSpan = Math.max(1, section.offsetHeight - vh);
        const q = clamp01(-rect.top / pinSpan);

        // Header positions first while pinned
        HEAD_CFG.forEach((c) => {
          if (!c.el) return;
          const eIn = rect.top > 0 ? 0 : easeOutQuint(win(q, c.inWin[0], c.inWin[1]));
          const eOut = easeInOutCubic(win(q, c.outWin[0], c.outWin[1]));
          const op = eIn * (1 - eOut);
          const x = (1 - eIn) * c.inX + eOut * c.outX;
          const y = (1 - eIn) * (24 * c.depth) - eOut * (42 * c.depth);
          c.el.style.opacity = op.toFixed(3);
          c.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        });

        // Carousel layers assemble from the left after header is positioned, then exit left
        slides.forEach((slide, i) => {
          const sIn = rect.top > 0 ? 0 : easeOutQuint(win(q, SLIDE_IN[i][0], SLIDE_IN[i][1]));
          const sOut = easeInOutCubic(win(q, 0.86 + i * 0.02, 0.96 + i * 0.02));
          const op = sIn * (1 - sOut);
          const x = (1 - sIn) * SLIDE_IN_X[i] + sOut * SLIDE_OUT_X[i];
          const y = -sOut * (28 + i * 10);
          slide.style.opacity = op.toFixed(3);
          slide.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
          slide.style.pointerEvents = op > 0.5 ? 'auto' : 'none';
        });

        // Top progress line per slide: fills 0 -> 1 as user wheels through its window
        let current = 0;
        if (q >= PROG_WIN[2][0]) current = 2;
        else if (q >= PROG_WIN[1][0]) current = 1;
        setActive(current);

        bars.forEach((bar, i) => {
          const p = i < current ? 1 : i > current ? 0 : win(q, PROG_WIN[i][0], PROG_WIN[i][1]);
          bar.style.transform = `scaleX(${p.toFixed(4)})`;
        });
      }

      function loop() {
        render();
        requestAnimationFrame(loop);
      }
      loop();
    })();

    // -------------------------------------------------------------------------
    // 3. Scroll Entrance Reveal Animations
    // -------------------------------------------------------------------------
    (function initScrollReveal() {
      const items = document.querySelectorAll('.reveal-item');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

      items.forEach(el => observer.observe(el));

      const midItems = document.querySelectorAll('.mid-fade');
      const midObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -45% 0px' });

      midItems.forEach(el => midObserver.observe(el));
    })();

    // -------------------------------------------------------------------------
    // 4. Cosmic Stars Background
    // -------------------------------------------------------------------------
    (function initStars() {
      const canvas = document.getElementById('stars-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let w, h;
      const stars = [];

      function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
      window.addEventListener('resize', resize);
      resize();

      for (let i = 0; i < 80; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.7 + 0.4,
          s: Math.random() * 0.25 + 0.05,
          c: Math.random() > 0.4 ? '#BCED09' : '#FFFFFF',
          a: Math.random() * 0.65 + 0.15
        });
      }

      function draw() {
        ctx.clearRect(0, 0, w, h);
        stars.forEach(st => {
          st.y -= st.s;
          if (st.y < 0) { st.y = h; st.x = Math.random() * w; }
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fillStyle = st.c;
          ctx.globalAlpha = st.a;
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
      }
      draw();
    })();

    // -------------------------------------------------------------------------
    // 5. Rising particles in the hero → page seam
    // -------------------------------------------------------------------------
    (function initSeamParticles() {
      const box = document.getElementById('seam-particles');
      if (!box) return;
      const count = window.innerWidth < 768 ? 16 : 28;
      const tints = [
        'rgba(188, 237, 9, 0.9)',
        'rgba(216, 255, 36, 0.85)',
        'rgba(255, 255, 255, 0.7)',
        'rgba(144, 211, 37, 0.8)',
      ];
      for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'seam-particle';
        p.style.left = (Math.random() * 100).toFixed(2) + '%';
        p.style.setProperty('--size', (Math.random() * 2.4 + 1.4).toFixed(2) + 'px');
        p.style.setProperty('--dur', (Math.random() * 7 + 7).toFixed(2) + 's');
        p.style.setProperty('--delay', (-Math.random() * 14).toFixed(2) + 's');
        p.style.setProperty('--drift', (Math.random() * 40 - 20).toFixed(1) + 'px');
        p.style.setProperty('--peak', (Math.random() * 0.5 + 0.35).toFixed(2));
        p.style.setProperty('--tint', tints[Math.floor(Math.random() * tints.length)]);
        box.appendChild(p);
      }
    })();

    // -------------------------------------------------------------------------
    // 6. 3D Holographic USDC Cylindrical Prism (Coin) + Glitch Assembly & Copy Fade
    // -------------------------------------------------------------------------
    (function initUsdcCoinHologram() {
      const section = document.getElementById('corridors');
      const container = document.getElementById('usdc-coin-container');
      const fadeLeft = section ? section.querySelector('[data-corridors-fade="left"]') : null;
      const fadeRight = section ? section.querySelector('[data-corridors-fade="right"]') : null;
      if (!section || !container || typeof THREE === 'undefined') return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
      camera.position.set(0, 0.12, 5.95);

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth || 560, container.clientHeight || 560);
      container.appendChild(renderer.domElement);

      function resize() {
        const w = container.clientWidth || 560;
        const h = container.clientHeight || 560;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
      window.addEventListener('resize', resize);

      // Draw crisp USDC emblem oriented upright (rotated -90deg for CylinderGeometry cap UVs)
      function createUsdcFaceTexture(isBump) {
        const size = 512;
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const ctx = c.getContext('2d');
        const cx = size / 2;
        const cy = size / 2;

        if (isBump) {
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, size, size);
        } else {
          const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, 250);
          bg.addColorStop(0, 'rgba(30, 56, 10, 0.92)');
          bg.addColorStop(0.65, 'rgba(12, 26, 8, 0.95)');
          bg.addColorStop(1, 'rgba(70, 112, 22, 0.98)');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, size, size);

          ctx.strokeStyle = 'rgba(188, 237, 9, 0.08)';
          ctx.lineWidth = 1;
          for (let y = 0; y < size; y += 6) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(size, y);
            ctx.stroke();
          }
        }

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-Math.PI / 2);
        ctx.translate(-cx, -cy);

        const fg = isBump ? '#ffffff' : '#D8FF24';
        const fgDim = isBump ? '#aaaaaa' : 'rgba(188, 237, 9, 0.55)';

        // Outer engraved ring
        ctx.strokeStyle = fgDim;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, 214, 0, Math.PI * 2);
        ctx.stroke();

        // Twin USDC parentheses arcs (left & right)
        ctx.strokeStyle = fg;
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, 146, Math.PI * 0.68, Math.PI * 1.32);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 146, -Math.PI * 0.32, Math.PI * 0.32);
        ctx.stroke();

        // Center vertical $ symbol
        ctx.fillStyle = fg;
        ctx.font = '900 186px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', cx, cy + 8);
        ctx.restore();

        const tex = new THREE.CanvasTexture(c);
        tex.anisotropy = 4;
        return tex;
      }

      const faceTex = createUsdcFaceTexture(false);
      const bumpTex = createUsdcFaceTexture(true);

      function createRimTexture() {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 64;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#182c08';
        ctx.fillRect(0, 0, 512, 64);
        for (let x = 0; x < 512; x += 8) {
          ctx.fillStyle = x % 16 === 0 ? '#BCED09' : '#467016';
          ctx.fillRect(x, 0, 3, 64);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.repeat.set(3, 1);
        return tex;
      }

      const coinGroup = new THREE.Group();
      scene.add(coinGroup);

      const radius = 1.08;
      const thickness = 0.22;

      // Hologram horizontal-slice distortion uniforms shared across coin materials
      const holoUniforms = {
        uTime: { value: 0 },
        uGlitch: { value: 0 },
      };
      function applyHoloGlitchShader(mat) {
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uTime = holoUniforms.uTime;
          shader.uniforms.uGlitch = holoUniforms.uGlitch;
          shader.vertexShader =
            `uniform float uTime;\nuniform float uGlitch;\n` +
            shader.vertexShader.replace(
              '#include <begin_vertex>',
              `#include <begin_vertex>
               float band = floor((transformed.y + 1.5) * 14.0);
               float sliceSeed = sin(band * 27.1 + floor(uTime * 18.0) * 13.7);
               float activeBand = step(0.32, abs(sliceSeed));
               transformed.x += sliceSeed * activeBand * uGlitch * 0.55;
               transformed.z += cos(band * 11.3 + uTime * 22.0) * activeBand * uGlitch * 0.14;`
            );
          shader.fragmentShader =
            `uniform float uTime;\nuniform float uGlitch;\n` +
            shader.fragmentShader.replace(
              '#include <dithering_fragment>',
              `float scan = 0.90 + 0.10 * sin(gl_FragCoord.y * 1.4 - uTime * 8.0);
               gl_FragColor.rgb *= scan;
               gl_FragColor.rgb += vec3(0.74, 0.93, 0.04) * (uGlitch * 0.25);
               #include <dithering_fragment>`
            );
        };
      }

      const rimMat = new THREE.MeshStandardMaterial({
        map: createRimTexture(),
        emissive: new THREE.Color('#467016'),
        emissiveIntensity: 0.75,
        metalness: 0.55,
        roughness: 0.28,
        transparent: true,
        opacity: 0.92,
      });
      const faceMat = new THREE.MeshStandardMaterial({
        map: faceTex,
        bumpMap: bumpTex,
        bumpScale: 0.04,
        emissive: new THREE.Color('#749629'),
        emissiveMap: bumpTex,
        emissiveIntensity: 0.95,
        metalness: 0.45,
        roughness: 0.22,
        transparent: true,
        opacity: 0.94,
      });
      applyHoloGlitchShader(rimMat);
      applyHoloGlitchShader(faceMat);

      const cylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, thickness, 72, 24, false),
        [rimMat, faceMat, faceMat]
      );
      cylinder.rotation.x = Math.PI / 2;
      coinGroup.add(cylinder);

      // Particle cloud sampled on the coin disc & rim for holographic dissolve/materialize
      const P_COUNT = 650;
      const pBase = new Float32Array(P_COUNT * 3);
      const pDir = new Float32Array(P_COUNT * 3);
      const pPos = new Float32Array(P_COUNT * 3);
      for (let i = 0; i < P_COUNT; i++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random()) * (radius * 1.06);
        const z = (Math.random() - 0.5) * (thickness * 1.3);
        const bx = Math.cos(ang) * rad;
        const by = Math.sin(ang) * rad;
        pBase[i * 3] = bx;
        pBase[i * 3 + 1] = by;
        pBase[i * 3 + 2] = z;

        // Horizontal-biased holographic dispersion vector kept well inside the wide canvas
        const sign = bx >= 0 ? 1 : -1;
        pDir[i * 3] = sign * (0.42 + Math.random() * 0.72);
        pDir[i * 3 + 1] = (Math.random() - 0.45) * 0.55;
        pDir[i * 3 + 2] = (Math.random() - 0.5) * 0.65;

        pPos[i * 3] = bx;
        pPos[i * 3 + 1] = by;
        pPos[i * 3 + 2] = z;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: '#D8FF24',
        size: 0.036,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const dissolvePoints = new THREE.Points(pGeo, pMat);
      coinGroup.add(dissolvePoints);

      const ringGeo = new THREE.TorusGeometry(radius, 0.022, 16, 72);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#BCED09',
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
      });
      const frontRing = new THREE.Mesh(ringGeo, ringMat);
      frontRing.position.z = thickness * 0.5;
      const backRing = new THREE.Mesh(ringGeo, ringMat);
      backRing.position.z = -thickness * 0.5;
      coinGroup.add(frontRing, backRing);

      const outerMat = new THREE.MeshBasicMaterial({
        color: '#D8FF24',
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
      });
      const outerOrbit = new THREE.Mesh(
        new THREE.TorusGeometry(1.36, 0.008, 12, 96),
        outerMat
      );
      outerOrbit.rotation.x = Math.PI * 0.38;
      coinGroup.add(outerOrbit);

      scene.add(new THREE.AmbientLight('#90D325', 1.1));
      const keyLight = new THREE.PointLight('#D8FF24', 2.4, 15);
      keyLight.position.set(2.5, 2.5, 4);
      scene.add(keyLight);
      const rimLight = new THREE.PointLight('#BCED09', 1.8, 15);
      rimLight.position.set(-2.5, -1.5, -3);
      scene.add(rimLight);

      let dragging = false;
      let prevX = 0;
      let velY = 0;
      container.addEventListener('pointerdown', (e) => { dragging = true; prevX = e.clientX; });
      window.addEventListener('pointerup', () => { dragging = false; });
      window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - prevX;
        prevX = e.clientX;
        velY = dx * 0.008;
        coinGroup.rotation.y += velY;
      });

      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      const easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const win = (v, a, b) => clamp01((v - a) / Math.max(0.0001, b - a));

      const clock = new THREE.Clock();
      function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const vh = window.innerHeight;
        const sRect = section.getBoundingClientRect();
        const pinSpan = Math.max(1, section.offsetHeight - vh);
        const q = clamp01(-sRect.top / pinSpan);

        // Copy stays vertically centered while pinned — pure fade in & fade out (no scroll motion)
        const copyIn = sRect.top > 0 ? 0 : easeInOut(win(q, 0.02, 0.24));
        const copyOut = easeInOut(win(q, 0.76, 0.98));
        const copyOp = copyIn * (1 - copyOut);

        if (fadeLeft) {
          fadeLeft.style.opacity = copyOp.toFixed(3);
          fadeLeft.style.transform = 'none';
        }
        if (fadeRight) {
          const rightIn = sRect.top > 0 ? 0 : easeInOut(win(q, 0.08, 0.30));
          const rightOp = rightIn * (1 - copyOut);
          fadeRight.style.opacity = rightOp.toFixed(3);
          fadeRight.style.transform = 'none';
        }

        // Coin moves slowly upward across the sticky span, materializing/dissolving with horizontal hologram distortion + particles
        const coinIn = sRect.top > 0 ? 0 : win(q, 0.06, 0.36);
        const coinOut = win(q, 0.72, 0.98);
        const eIn = easeInOut(coinIn);
        const eOut = easeInOut(coinOut);
        const solidVis = eIn * (1 - eOut);
        const dissolveAmt = Math.max(1 - eIn, eOut);
        const slowScrollY = (1 - q) * 44 - q * 36;

        // Keep container visible while either the solid coin or its dissolving particles are present
        const containerVis = clamp01(solidVis + dissolveAmt * (1 - eOut * 0.95) * (coinIn > 0.02 ? 1 : 0));
        const finalCoinVis = sRect.top > 0 ? 0 : containerVis;
        container.style.opacity = finalCoinVis.toFixed(3);
        container.style.transform = `translate3d(-50%, ${slowScrollY.toFixed(2)}px, 0)`;

        if (window.__iKashCorridors) {
          window.__iKashCorridors.coinAlpha = finalCoinVis * (1 - eOut);
        }

        // Update hologram glitch shader & particle cloud
        holoUniforms.uTime.value = t;
        holoUniforms.uGlitch.value = Math.min(1, dissolveAmt * 1.15);

        const posAttr = pGeo.getAttribute('position');
        const arr = posAttr.array;
        for (let i = 0; i < P_COUNT; i++) {
          const ix = i * 3;
          const wave = Math.sin(t * 4.5 + i * 0.7) * 0.08 * dissolveAmt;
          arr[ix]     = pBase[ix]     + pDir[ix]     * dissolveAmt + wave;
          arr[ix + 1] = pBase[ix + 1] + pDir[ix + 1] * dissolveAmt;
          arr[ix + 2] = pBase[ix + 2] + pDir[ix + 2] * dissolveAmt;
        }
        posAttr.needsUpdate = true;
        pMat.opacity = (sRect.top > 0 ? 0 : (0.12 + 0.78 * dissolveAmt) * (1 - Math.pow(eOut, 1.8)));

        outerMat.opacity = 0.32 * solidVis;
        ringMat.opacity = 0.75 * solidVis;
        faceMat.opacity = 0.94 * solidVis;
        rimMat.opacity = 0.92 * solidVis;

        // Slower, serene rotation
        if (!dragging) {
          coinGroup.rotation.y += 0.0032 + velY;
          velY *= 0.94;
        }
        coinGroup.rotation.x = Math.sin(t * 0.75) * 0.10;
        coinGroup.position.y = Math.sin(t * 0.9) * 0.04;
        outerOrbit.rotation.z = t * 0.14;
        renderer.render(scene, camera);
      }
      animate();
    })();

    // -------------------------------------------------------------------------
    // 7. Shooting-Star Particles falling from Top Globe into the USDC Coin
    // -------------------------------------------------------------------------
    (function initCorridorsMeteors() {
      const section = document.getElementById('corridors');
      const stickyEl = document.getElementById('corridors-sticky');
      const canvas = document.getElementById('corridors-meteors-canvas');
      const coinEl = document.getElementById('usdc-coin-container');
      if (!section || !stickyEl || !canvas || !coinEl) return;
      const ctx = canvas.getContext('2d');

      let w = 0, h = 0;
      function resize() {
        w = canvas.width = stickyEl.clientWidth || window.innerWidth;
        h = canvas.height = stickyEl.clientHeight || window.innerHeight;
      }
      window.addEventListener('resize', resize);
      resize();

      const meteors = [];
      const COUNT = 26;
      let wasReady = false;

      function spawn(delayFactor) {
        const cor = window.__iKashCorridors || {};
        const sRect = stickyEl.getBoundingClientRect();
        const r = cor.planetR || Math.min(w * 0.42, h * 0.5);
        const cx = cor.planetX || w * 0.5;
        const cy = cor.planetY || -r * 0.5;

        const angle = (Math.random() - 0.5) * Math.PI * 0.62;
        const startX = cx + Math.sin(angle) * r * 0.86;
        const startY = (cy - sRect.top) + Math.cos(angle) * r * 0.92;

        return {
          prog: delayFactor ? -Math.random() * 0.85 : 0,
          speed: 0.006 + Math.random() * 0.006,
          baseLen: 36 + Math.random() * 44,
          size: 1.2 + Math.random() * 1.6,
          startX,
          startY,
          arcOff: (Math.random() - 0.5) * 48,
        };
      }

      for (let i = 0; i < COUNT; i++) meteors.push(spawn(true));

      function draw() {
        requestAnimationFrame(draw);
        if (!w || !h) return;

        const cor = window.__iKashCorridors || { planetReady: false, coinAlpha: 0 };
        const sRect = stickyEl.getBoundingClientRect();
        const coinAlpha = cor.coinAlpha ?? 1;

        if (!cor.planetReady || coinAlpha < 0.04 || sRect.bottom < 0 || sRect.top > window.innerHeight) {
          if (wasReady) {
            ctx.clearRect(0, 0, w, h);
            wasReady = false;
          }
          return;
        }

        if (!wasReady) {
          wasReady = true;
          for (let i = 0; i < COUNT; i++) meteors[i] = spawn(true);
        }

        ctx.clearRect(0, 0, w, h);

        const cRect = coinEl.getBoundingClientRect();
        const targetX = (cRect.left - sRect.left) + cRect.width * 0.5;
        const targetY = (cRect.top - sRect.top) + cRect.height * 0.5;

        for (let i = 0; i < meteors.length; i++) {
          const m = meteors[i];
          m.prog += m.speed;
          if (m.prog < 0) continue;
          if (m.prog >= 1) {
            meteors[i] = spawn(false);
            continue;
          }

          const t = m.prog;
          const u = 1 - t;
          const midX = (m.startX + targetX) * 0.5 + m.arcOff;
          const midY = (m.startY + targetY) * 0.42;

          const px = u * u * m.startX + 2 * u * t * midX + t * t * targetX;
          const py = u * u * m.startY + 2 * u * t * midY + t * t * targetY;

          const tx = 2 * u * (midX - m.startX) + 2 * t * (targetX - midX);
          const ty = 2 * u * (midY - m.startY) + 2 * t * (targetY - midY);
          const mag = Math.hypot(tx, ty) || 1;
          const curLen = m.baseLen * (1 - 0.52 * t);
          const tailX = px - (tx / mag) * curLen;
          const tailY = py - (ty / mag) * curLen;

          const alpha = Math.sin(Math.PI * t) * 0.92 * coinAlpha;
          const grad = ctx.createLinearGradient(tailX, tailY, px, py);
          grad.addColorStop(0, 'rgba(188, 237, 9, 0)');
          grad.addColorStop(0.65, `rgba(188, 237, 9, ${(alpha * 0.55).toFixed(3)})`);
          grad.addColorStop(1, `rgba(216, 255, 36, ${alpha.toFixed(3)})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = m.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, m.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      draw();
    })();

    // -------------------------------------------------------------------------
    // 8. Flawless Architecture: Star trajectory lighting 3 nodes + exit fade up
    // -------------------------------------------------------------------------
    (function initFlawlessArchitecture() {
      const section = document.getElementById('comparison');
      const sticky = document.getElementById('arch-sticky');
      const canvas = document.getElementById('arch-star-canvas');
      const titleEl = document.getElementById('arch-title');
      const stageEl = document.getElementById('arch-stage');
      const nodes = Array.from(document.querySelectorAll('[data-arch-node]'));
      const copies = Array.from(document.querySelectorAll('[data-arch-copy]'));
      if (!section || !sticky || !canvas || nodes.length < 3) return;
      const ctx = canvas.getContext('2d');

      let w = 0, h = 0;
      function resize() {
        w = canvas.width = sticky.clientWidth || window.innerWidth;
        h = canvas.height = sticky.clientHeight || window.innerHeight;
      }
      window.addEventListener('resize', resize);
      resize();

      const clamp01 = (v) => Math.min(1, Math.max(0, v));
      const easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const win = (v, a, b) => clamp01((v - a) / Math.max(0.0001, b - a));

      const cubic = (p0, p1, p2, p3, t) => {
        const u = 1 - t;
        return {
          x: u*u*u*p0.x + 3*u*u*t*p1.x + 3*u*t*t*p2.x + t*t*t*p3.x,
          y: u*u*u*p0.y + 3*u*u*t*p1.y + 3*u*t*t*p2.y + t*t*t*p3.y,
        };
      };

      const trail = [];

      function getNodeCenter(el) {
        const sRect = sticky.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        return {
          x: (r.left - sRect.left) + r.width * 0.5,
          y: (r.top - sRect.top) + r.height * 0.5,
        };
      }

      function render() {
        requestAnimationFrame(render);
        const vh = window.innerHeight;
        const rect = section.getBoundingClientRect();
        const pinSpan = Math.max(1, section.offsetHeight - vh);
        const q = clamp01(-rect.top / pinSpan);

        // Title stays fixed at top during section, fades in at start, fades upward at end
        const titleIn = rect.top > 0 ? 0 : easeInOut(win(q, 0.00, 0.08));
        const allOut = easeInOut(win(q, 0.87, 1.00));
        const visOp = titleIn * (1 - allOut);
        const outY = -allOut * 48;

        if (titleEl) {
          titleEl.style.opacity = visOp.toFixed(3);
          titleEl.style.transform = `translate3d(0, ${outY.toFixed(2)}px, 0)`;
        }
        if (stageEl) {
          stageEl.style.opacity = (1 - allOut).toFixed(3);
          stageEl.style.transform = `translate3d(0, ${outY.toFixed(2)}px, 0)`;
        }

        // Light nodes & reveal messages once the star reaches each point
        const thresholds = [0.21, 0.43, 0.65];
        thresholds.forEach((th, i) => {
          const on = rect.top <= 0 && q >= th;
          if (nodes[i]) nodes[i].classList.toggle('is-lit', on);
          if (copies[i]) copies[i].classList.toggle('is-revealed', on);
        });

        ctx.clearRect(0, 0, w, h);
        if (rect.top > 0 || q >= 0.80 || !w || !h) {
          trail.length = 0;
          return;
        }

        const n1 = getNodeCenter(nodes[0]);
        const n2 = getNodeCenter(nodes[1]);
        const n3 = getNodeCenter(nodes[2]);
        const startPt = { x: Math.max(20, w * 0.06), y: -12 };
        const endPt = { x: Math.max(0, n3.x - 140), y: h + 30 };

        let pos = null;
        if (q <= 0.22) {
          const t = easeInOut(win(q, 0.02, 0.22));
          pos = cubic(startPt, { x: startPt.x, y: n1.y * 0.55 }, { x: n1.x - 36, y: n1.y - 44 }, n1, t);
        } else if (q <= 0.44) {
          const t = easeInOut(win(q, 0.24, 0.44));
          pos = cubic(n1, { x: n1.x + (n2.x - n1.x) * 0.35, y: n1.y + 42 }, { x: n2.x - 60, y: n2.y - 110 }, n2, t);
        } else if (q <= 0.66) {
          const t = easeInOut(win(q, 0.46, 0.66));
          pos = cubic(n2, { x: n2.x - 50, y: n2.y + 100 }, { x: n3.x + (n2.x - n3.x) * 0.38, y: n3.y - 110 }, n3, t);
        } else if (q <= 0.78) {
          const t = easeInOut(win(q, 0.68, 0.78));
          pos = cubic(n3, { x: n3.x - 20, y: n3.y + 60 }, { x: endPt.x + 30, y: h * 0.92 }, endPt, t);
        }

        if (pos) {
          trail.push({ x: pos.x, y: pos.y });
          if (trail.length > 26) trail.shift();

          // Luminous shooting-star tail
          if (trail.length > 1) {
            for (let i = 1; i < trail.length; i++) {
              const a = (i / trail.length) * 0.75 * (1 - allOut);
              ctx.strokeStyle = `rgba(188, 237, 9, ${a.toFixed(3)})`;
              ctx.lineWidth = (i / trail.length) * 3.2;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(trail[i - 1].x, trail[i - 1].y);
              ctx.lineTo(trail[i].x, trail[i].y);
              ctx.stroke();
            }
          }

          // Star core + glow + cross flare
          const starAlpha = (1 - win(q, 0.74, 0.78)) * (1 - allOut);
          const g = ctx.createRadialGradient(pos.x, pos.y, 1, pos.x, pos.y, 26);
          g.addColorStop(0, `rgba(255, 255, 255, ${starAlpha.toFixed(3)})`);
          g.addColorStop(0.28, `rgba(216, 255, 36, ${(starAlpha * 0.85).toFixed(3)})`);
          g.addColorStop(1, 'rgba(188, 237, 9, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 26, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 255, 255, ${(starAlpha * 0.9).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(pos.x - 10, pos.y);
          ctx.lineTo(pos.x + 10, pos.y);
          ctx.moveTo(pos.x, pos.y - 10);
          ctx.lineTo(pos.x, pos.y + 10);
          ctx.stroke();
        }
      }
      render();
    })();

    // -------------------------------------------------------------------------
    // 9. Final CTA Interactive Star-Emitter Canvas (from iKash-frontend)
    // -------------------------------------------------------------------------
    (function initCtaCanvas() {
      const cta = document.getElementById('cta-card');
      const canvas = document.getElementById('cta-star-canvas');
      const btn = document.getElementById('cta-connect-btn');
      if (!cta || !canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = cta.clientWidth;
      let height = cta.clientHeight;
      canvas.width = width;
      canvas.height = height;

      function handleResize() {
        width = cta.clientWidth;
        height = cta.clientHeight;
        canvas.width = width;
        canvas.height = height;
      }
      window.addEventListener('resize', handleResize);

      const mouse = { x: 0, y: 0 };
      let isInside = false;

      cta.addEventListener('mousemove', (e) => {
        const rect = cta.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      });
      cta.addEventListener('mouseenter', () => { isInside = true; });
      cta.addEventListener('mouseleave', () => { isInside = false; });

      const stars = [];
      const particles = [];
      let lastEmitTime = 0;
      let nextEmitDelay = 1000 + Math.random() * 1300;

      function drawStarShape(c, x, y, size, color) {
        c.beginPath();
        c.moveTo(x, y - size);
        c.quadraticCurveTo(x, y, x + size, y);
        c.quadraticCurveTo(x, y, x, y + size);
        c.quadraticCurveTo(x, y, x - size, y);
        c.quadraticCurveTo(x, y, x, y - size);
        c.closePath();
        c.fillStyle = color;
        c.fill();
      }

      function animate(timestamp) {
        ctx.clearRect(0, 0, width, height);

        const rect = cta.getBoundingClientRect();
        let targetX = width * 0.25;
        let targetY = height * 0.75;
        if (btn) {
          const btnRect = btn.getBoundingClientRect();
          targetX = btnRect.left - rect.left + btnRect.width / 2;
          targetY = btnRect.top - rect.top + btnRect.height / 2;
        }

        if (isInside) {
          if (!lastEmitTime) lastEmitTime = timestamp;
          if (timestamp - lastEmitTime > nextEmitDelay) {
            stars.push({
              startX: mouse.x,
              startY: mouse.y,
              t: 0,
              speed: 0.005 + Math.random() * 0.003,
              size: 6 + Math.random() * 5,
              waveAmp: 30 + Math.random() * 30,
              waveFreq: 1.5 + Math.random() * 1.5,
              color: Math.random() > 0.4 ? '#FFFFFF' : '#F4FFCA',
            });
            lastEmitTime = timestamp;
            nextEmitDelay = 1000 + Math.random() * 1300;
          }
        } else {
          lastEmitTime = timestamp;
        }

        for (let i = stars.length - 1; i >= 0; i--) {
          const s = stars[i];
          s.t += s.speed;

          if (s.t >= 1) {
            for (let k = 0; k < 12; k++) {
              particles.push({
                x: targetX,
                y: targetY,
                vx: (Math.random() - 0.5) * 5,
                vy: (Math.random() - 0.5) * 5,
                alpha: 1.0,
                size: 1.5 + Math.random() * 2.0,
                color: Math.random() > 0.3 ? '#010308' : '#FFFFFF',
              });
            }
            stars.splice(i, 1);
            continue;
          }

          const baseX = s.startX + (targetX - s.startX) * s.t;
          const baseY = s.startY + (targetY - s.startY) * s.t;
          const dx = targetX - s.startX;
          const dy = targetY - s.startY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let finalX = baseX;
          let finalY = baseY;
          if (dist > 10) {
            const nx = -dy / dist;
            const ny = dx / dist;
            const wave = Math.sin(s.t * Math.PI * 2 * s.waveFreq) * s.waveAmp;
            finalX = baseX + nx * wave;
            finalY = baseY + ny * wave;
          }

          ctx.shadowBlur = 12;
          ctx.shadowColor = s.color;
          drawStarShape(ctx, finalX, finalY, s.size, s.color);

          particles.push({
            x: finalX,
            y: finalY,
            vx: (Math.random() - 0.5) * 1.2,
            vy: (Math.random() - 0.5) * 1.2,
            alpha: 1.0,
            size: 1.5 + Math.random() * 2.0,
            color: s.color,
          });
        }

        ctx.shadowBlur = 0;

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.016;

          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle =
            p.color === '#010308'
              ? `rgba(1, 3, 8, ${p.alpha})`
              : `rgba(255, 255, 255, ${p.alpha * 0.7})`;
          ctx.fill();
        }

        requestAnimationFrame(animate);
      }

      requestAnimationFrame(animate);
    })();
}
