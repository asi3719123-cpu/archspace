import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { ChevronDown, ChevronUp, Download, RotateCcw, X } from 'lucide-react';

interface ThreeDViewerModalProps {
  open: boolean;
  onClose: () => void;
}

type RenderMode = 'pbr' | 'clay' | 'wireframe';
type LightingMode = 'dusk' | 'day';
type CameraPreset = 'perspective' | 'aerial' | 'terrace';

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  perspective: { pos: [16, 8.5, 17], target: [0, 2.2, 0] },
  aerial: { pos: [0.1, 22, 14], target: [0, 1.5, 0] },
  terrace: { pos: [-11, 4.2, 12], target: [0, 2.5, -1] },
};

export const ThreeDViewerModal: React.FC<ThreeDViewerModalProps> = ({ open, onClose }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [renderMode, setRenderMode] = useState<RenderMode>('pbr');
  const [lightingMode, setLightingMode] = useState<LightingMode>('dusk');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('perspective');
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [exporting, setExporting] = useState(false);

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    houseGroup: THREE.Group;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    keyLight: THREE.DirectionalLight;
    hemiLight: THREE.HemisphereLight;
    requestRender: () => void;
    setPreset: (preset: CameraPreset) => void;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !mountRef.current) return;
    const container = mountRef.current;

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 580;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xebe6dc);
    scene.fog = new THREE.FogExp2(0xebe6dc, 0.014);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 200);
    camera.position.set(...CAMERA_PRESETS.perspective.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 7;
    controls.maxDistance = 38;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(...CAMERA_PRESETS.perspective.target);

    const hemiLight = new THREE.HemisphereLight(0xdce6f2, 0x8b7e6d, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe1b8, 2.3);
    keyLight.position.set(16, 18, 12);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -16;
    keyLight.shadow.camera.right = 16;
    keyLight.shadow.camera.top = 16;
    keyLight.shadow.camera.bottom = -16;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb9cde0, 0.65);
    rimLight.position.set(-14, 10, -12);
    scene.add(rimLight);

    // Architectural Grid & Ground Base
    const gridHelper = new THREE.GridHelper(34, 34, 0x9b9384, 0xd4cdc0);
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);

    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xe3ddd1,
      roughness: 0.92,
      metalness: 0.02,
    });
    const groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), groundMat);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Procedural Materials
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0xb7b1a6,
      roughness: 0.86,
      metalness: 0.05,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x45433f,
      roughness: 0.78,
      metalness: 0.12,
    });
    const timberMat = new THREE.MeshStandardMaterial({
      color: 0x8f623e,
      roughness: 0.68,
      metalness: 0.04,
    });
    const zincRoofMat = new THREE.MeshStandardMaterial({
      color: 0x3b3d40,
      roughness: 0.36,
      metalness: 0.72,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xcfe0ea,
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.42,
      clearcoat: 1.0,
    });
    const interiorGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffdfad,
      emissive: 0xffb86b,
      emissiveIntensity: 0.65,
      roughness: 0.5,
    });
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x5c717a,
      roughness: 0.12,
      metalness: 0.65,
    });

    // Composite Architectural Group (12+ distinct parts)
    const houseGroup = new THREE.Group();
    houseGroup.name = 'ArchiView_LakeHouse';

    const addPart = (
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      pos: [number, number, number],
      name: string,
      cast = true,
    ) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.name = name;
      mesh.position.set(...pos);
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      mesh.userData.originalMaterial = mat;
      houseGroup.add(mesh);
      return mesh;
    };

    // 1. Concrete Plinth & Waterfront Terrace
    addPart(new THREE.BoxGeometry(13.5, 0.5, 8.6), concreteMat, [0, 0.25, 0], 'Plinth_Slab');
    // 2. Reflecting Lake Plane beside Terrace
    addPart(new THREE.BoxGeometry(15, 0.12, 5.2), waterMat, [0, 0.08, 6.9], 'Lake_Water', false);
    // 3. Timber Deck
    addPart(new THREE.BoxGeometry(8.4, 0.14, 3.6), timberMat, [0.4, 0.57, 2.2], 'Timber_Deck');
    // 4. Ground Floor Stone Core
    addPart(new THREE.BoxGeometry(11.4, 2.9, 4.6), darkStoneMat, [-0.5, 1.95, -1.2], 'Ground_Stone_Core');
    // 5. Ground Floor Glass Curtain Wall
    addPart(new THREE.BoxGeometry(8.8, 2.7, 0.16), glassMat, [-0.2, 1.9, 1.1], 'Ground_Glass_Wall');
    // 6. Warm Interior Living Glow Volume
    addPart(new THREE.BoxGeometry(7.8, 2.2, 3.2), interiorGlowMat, [-0.2, 1.8, -0.7], 'Interior_Glow_Core', false);
    // 7. Cantilevered Mid Concrete Slab
    addPart(new THREE.BoxGeometry(13.8, 0.42, 6.2), concreteMat, [0.2, 3.6, -0.4], 'Cantilever_Mid_Slab');
    // 8. Second Floor Timber Wing
    addPart(new THREE.BoxGeometry(9.6, 2.75, 4.3), timberMat, [-0.8, 5.18, -1.1], 'Upper_Timber_Wing');
    // 9. Second Floor Glass Gallery
    addPart(new THREE.BoxGeometry(8.2, 2.55, 0.16), glassMat, [-0.6, 5.15, 1.05], 'Upper_Glass_Wall');
    // 10. Side Guest Pavilion Volume
    addPart(new THREE.BoxGeometry(3.8, 4.4, 4.2), concreteMat, [4.6, 2.7, -0.5], 'Side_Pavilion');
    // 11. Sloped Architectural Zinc Roof
    const mainRoof = addPart(new THREE.BoxGeometry(10.6, 0.34, 5.4), zincRoofMat, [-0.7, 6.72, -0.9], 'Main_Roof');
    mainRoof.rotation.x = 0.06;
    // 12. Side Pavilion Roof
    const sideRoof = addPart(new THREE.BoxGeometry(4.4, 0.28, 4.8), zincRoofMat, [4.6, 5.05, -0.5], 'Side_Roof');
    sideRoof.rotation.z = -0.08;
    // 13. Glass Balcony Railings
    addPart(new THREE.BoxGeometry(8.6, 0.85, 0.08), glassMat, [-0.4, 4.22, 2.65], 'Balcony_Railing');

    // Architectural Pines around perimeter
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x3f4e3c, roughness: 0.88 });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4738, roughness: 0.9 });
    const treePositions: [number, number][] = [
      [-8.6, -4.2],
      [-9.4, 1.8],
      [8.4, -3.8],
      [9.2, 2.2],
      [-5.5, -6.2],
    ];
    treePositions.forEach(([tx, tz], idx) => {
      addPart(new THREE.CylinderGeometry(0.14, 0.2, 2.2, 8), trunkMat, [tx, 1.1, tz], `Tree_Trunk_${idx}`);
      addPart(new THREE.ConeGeometry(1.15, 3.2, 7), foliageMat, [tx, 3.3, tz], `Tree_Crown_${idx}`);
    });

    scene.add(houseGroup);

    // On-demand render + smooth camera preset interpolation
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let transitionActive = false;
    let targetCamPos = new THREE.Vector3(...CAMERA_PRESETS.perspective.pos);
    let targetLookAt = new THREE.Vector3(...CAMERA_PRESETS.perspective.target);
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        renderDirty = false;
        const delta = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        if (transitionActive) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamPos.x, 6, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamPos.y, 6, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamPos.z, 6, delta);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, targetLookAt.x, 6, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, targetLookAt.y, 6, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, targetLookAt.z, 6, delta);
          if (camera.position.distanceTo(targetCamPos) < 0.05) {
            transitionActive = false;
          } else {
            renderDirty = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    controls.addEventListener('start', () => {
      transitionActive = false;
    });
    controls.addEventListener('change', requestRender);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    sceneRefs.current = {
      scene,
      houseGroup,
      camera,
      controls,
      keyLight,
      hemiLight,
      requestRender,
      setPreset: (preset) => {
        targetCamPos = new THREE.Vector3(...CAMERA_PRESETS[preset].pos);
        targetLookAt = new THREE.Vector3(...CAMERA_PRESETS[preset].target);
        transitionActive = true;
        lastTime = performance.now();
        requestRender();
      },
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material.dispose();
        }
      });
      renderer.dispose();
      sceneRefs.current = null;
    };
  }, [open]);

  // Update Render Mode (PBR / Clay / Wireframe)
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;

    const clayMaterial = new THREE.MeshStandardMaterial({
      color: 0xe7e1d6,
      roughness: 0.9,
      metalness: 0.02,
    });
    const wireMaterial = new THREE.MeshStandardMaterial({
      color: 0x2c2a27,
      wireframe: true,
      roughness: 0.5,
    });

    refs.houseGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (renderMode === 'pbr' && mesh.userData.originalMaterial) {
          mesh.material = mesh.userData.originalMaterial;
        } else if (renderMode === 'clay') {
          mesh.material = clayMaterial;
        } else if (renderMode === 'wireframe') {
          mesh.material = wireMaterial;
        }
      }
    });
    refs.requestRender();
  }, [renderMode]);

  // Update Lighting Mode (Dusk vs Day)
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;

    if (lightingMode === 'dusk') {
      refs.scene.background = new THREE.Color(0x282623);
      refs.scene.fog = new THREE.FogExp2(0x282623, 0.015);
      refs.keyLight.color.setHex(0xffb978);
      refs.keyLight.intensity = 2.1;
      refs.hemiLight.intensity = 0.55;
    } else {
      refs.scene.background = new THREE.Color(0xebe6dc);
      refs.scene.fog = new THREE.FogExp2(0xebe6dc, 0.013);
      refs.keyLight.color.setHex(0xfff1dc);
      refs.keyLight.intensity = 2.4;
      refs.hemiLight.intensity = 0.95;
    }
    refs.requestRender();
  }, [lightingMode]);

  const handlePreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    sceneRefs.current?.setPreset(preset);
  };

  const handleExportGlb = () => {
    const refs = sceneRefs.current;
    if (!refs) return;
    setExporting(true);
    const exporter = new GLTFExporter();
    exporter.parse(
      refs.houseGroup,
      (result) => {
        const blob =
          result instanceof ArrayBuffer
            ? new Blob([result], { type: 'model/gltf-binary' })
            : new Blob([JSON.stringify(result)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'archi-view-lake-house.glb';
        link.click();
        URL.revokeObjectURL(url);
        setExporting(false);
      },
      () => setExporting(false),
      { binary: true },
    );
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="3D GLB 웹 뷰어"
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative w-full max-w-[1200px] h-[85vh] bg-[#EBE6DC] border border-[#C9C1B2] overflow-hidden shadow-2xl">
        {/* Top Minimal Header */}
        <div className="absolute top-0 left-0 right-0 z-20 px-5 py-4 flex items-center justify-between pointer-events-none">
          <div className="pointer-events-auto bg-[#F4F1EA]/92 border border-[#D4CDC0] px-4 py-2 text-[#1F1E1C]">
            <p className="text-[10px] tracking-[0.2em] text-[#6E6A63]">
              3D WEB VIEWER · INTERACTIVE GLB MODEL
            </p>
            <h3 className="font-serif-kr text-sm font-medium mt-0.5">
              호숫가에 머무는 집 — 3D 건축 매스 뷰어
            </h3>
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportGlb}
              disabled={exporting}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1F1E1C] text-[#F4F1EA] text-[11px] tracking-[0.16em] hover:bg-[#3A3733] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{exporting ? 'EXPORTING...' : 'GLB 다운로드'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="3D 뷰어 닫기"
              className="p-2.5 bg-[#F4F1EA]/95 border border-[#D4CDC0] text-[#1F1E1C] hover:bg-[#1F1E1C] hover:text-[#F4F1EA] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dedicated Unobstructed Three.js Mount */}
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Collapsible Unified Bottom Control Dock */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center max-w-[94vw]">
          <button
            type="button"
            onClick={() => setHudCollapsed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1F1E1C] text-[#F4F1EA] text-[10px] tracking-[0.16em] cursor-pointer"
          >
            {hudCollapsed ? (
              <>
                <ChevronUp className="w-3 h-3" />
                <span>SHOW CONTROLS</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3 h-3" />
                <span>HIDE CONTROLS</span>
              </>
            )}
          </button>

          {!hudCollapsed && (
            <div className="bg-[#F4F1EA]/95 border border-[#D4CDC0] px-4 py-2.5 flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#1F1E1C] shadow-lg">
              {/* Render Mode */}
              <div className="flex items-center gap-1">
                {(['pbr', 'clay', 'wireframe'] as RenderMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setRenderMode(mode)}
                    className={`px-2.5 py-1 tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      renderMode === mode
                        ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                        : 'text-[#5A564F] hover:bg-[#E2DDD2]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <span className="h-4 w-[1px] bg-[#CEC7B8]" aria-hidden="true" />

              {/* Lighting */}
              <div className="flex items-center gap-1">
                {(['day', 'dusk'] as LightingMode[]).map((lMode) => (
                  <button
                    key={lMode}
                    type="button"
                    onClick={() => setLightingMode(lMode)}
                    className={`px-2.5 py-1 tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      lightingMode === lMode
                        ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                        : 'text-[#5A564F] hover:bg-[#E2DDD2]'
                    }`}
                  >
                    {lMode === 'day' ? 'DAYLIGHT' : 'DUSK'}
                  </button>
                ))}
              </div>

              <span className="h-4 w-[1px] bg-[#CEC7B8]" aria-hidden="true" />

              {/* Camera Presets */}
              <div className="flex items-center gap-1">
                {(['perspective', 'aerial', 'terrace'] as CameraPreset[]).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handlePreset(preset)}
                    className={`px-2.5 py-1 tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      cameraPreset === preset
                        ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                        : 'text-[#5A564F] hover:bg-[#E2DDD2]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handlePreset('perspective')}
                  aria-label="카메라 초기화"
                  className="p-1.5 text-[#5A564F] hover:text-[#1F1E1C] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
