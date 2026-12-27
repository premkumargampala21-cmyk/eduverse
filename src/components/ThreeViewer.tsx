import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Compass, Pause, Play, RotateCcw, Tag, ZoomIn, ZoomOut } from 'lucide-react';
import { createTopicModel } from '../three/createModel';
import type { ShapeDimensions } from '../data/types';
import { TopicIllustration } from './TopicIllustration';

interface ThreeViewerProps {
  modelType: string;
  title: string;
  hint?: string;
  dimensions?: ShapeDimensions;
  unit?: string;
  highlightParts?: string[];
  compact?: boolean;
}

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ThreeViewer({
  modelType,
  title,
  hint,
  dimensions,
  unit,
  highlightParts,
  compact = false,
}: ThreeViewerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultCamRef = useRef<THREE.Vector3>(new THREE.Vector3(3.8, 2.7, 4.4));
  const defaultTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const guideRef = useRef<THREE.Group | null>(null);
  const labelRef = useRef<THREE.Group | null>(null);
  const autoRotateRef = useRef<boolean>(false);

  const [autoRotate, setAutoRotate] = useState(false);
  const [showGuides, setShowGuides] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [hasLabels, setHasLabels] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const dimsKey = dimensions ? JSON.stringify(dimensions) : '';
  const highlightKey = highlightParts ? highlightParts.join('|') : '';

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    if (guideRef.current) {
      guideRef.current.visible = showGuides;
    }
  }, [showGuides]);

  useEffect(() => {
    if (labelRef.current) {
      labelRef.current.visible = showLabels;
    }
  }, [showLabels]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let disposed = false;
    let frameId = 0;

    try {
      const isSoftwareGl = detectSoftwareGl();
      const width = container.clientWidth || 420;
      const height = container.clientHeight || 420;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xedf1f8);
      scene.fog = new THREE.Fog(0xedf1f8, 14, 28);

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      cameraRef.current = camera;

      renderer = new THREE.WebGLRenderer({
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
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';

      // Environment reflection map for realistic glass/metal shading
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmrem.dispose();

      // Balanced studio 3-point warm/cool lighting
      const hemi = new THREE.HemisphereLight(0xf3f7ff, 0xc7cff5, 1.1);
      scene.add(hemi);

      const key = new THREE.DirectionalLight(0xfff5e4, 1.85);
      key.position.set(5, 8, 6);
      key.castShadow = !isSoftwareGl;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -5;
      key.shadow.camera.right = 5;
      key.shadow.camera.top = 5;
      key.shadow.camera.bottom = -5;
      key.shadow.bias = -0.0005;
      key.shadow.normalBias = 0.02;
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xb9c9ff, 0.9);
      rim.position.set(-5, 3, -6);
      scene.add(rim);

      // Subtle floor grid for spatial orientation
      const grid = new THREE.GridHelper(10, 20, 0xc4d0f8, 0xdce4fb);
      grid.position.y = -1.65;
      scene.add(grid);

      // Build requested topic 3D model
      const built = createTopicModel(modelType, {
        dimensions,
        unit,
        highlightParts,
      });
      scene.add(built.group);
      guideRef.current = built.guideGroup;
      built.guideGroup.visible = showGuides;
      labelRef.current = built.labelGroup ?? null;
      const labelsExist = Boolean(built.labelGroup && built.labelGroup.children.length > 0);
      setHasLabels(labelsExist);
      if (built.labelGroup) {
        built.labelGroup.visible = showLabels;
      }

      defaultCamRef.current = built.defaultCameraPos.clone();
      defaultTargetRef.current = built.target.clone();

      camera.position.copy(built.defaultCameraPos);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.copy(built.target);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.minDistance = 2.0;
      controls.maxDistance = 12.0;
      controls.autoRotate = autoRotateRef.current;
      controls.autoRotateSpeed = 2.2;
      controls.update();
      controlsRef.current = controls;

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);

      const resizeObserver = new ResizeObserver((entries) => {
        if (!renderer || disposed) return;
        const entry = entries[0];
        if (!entry) return;
        const w = Math.max(200, Math.floor(entry.contentRect.width));
        const h = Math.max(220, Math.floor(entry.contentRect.height));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.render(scene, camera);
      });
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      const gl = renderer.getContext() as WebGL2RenderingContext;

      const afterDraw = (cb: () => void) => {
        if (disposed) return;
        const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!sync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        gl.flush();
        const poll = () => {
          if (disposed) {
            gl.deleteSync(sync);
            return;
          }
          const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 10);
          } else {
            gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 10);
      };

      const renderLoop = () => {
        if (disposed || !renderer) return;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();
        if (built.animate) {
          built.animate(elapsed, delta);
        }
        controls.update();
        renderer.render(scene, camera);
        if (isSoftwareGl) {
          afterDraw(renderLoop);
        } else {
          frameId = window.requestAnimationFrame(renderLoop);
        }
      };

      setWebglFailed(false);
      renderLoop();

      return () => {
        disposed = true;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        resizeObserver.disconnect();
        renderer?.domElement.removeEventListener('webglcontextlost', onContextLost);
        controls.dispose();
        envTex.dispose();
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
            obj.geometry?.dispose();
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => {
              if ('map' in m && m.map instanceof THREE.Texture) {
                m.map.dispose();
              }
              m.dispose();
            });
          } else if (obj instanceof THREE.Sprite) {
            if (obj.material.map instanceof THREE.Texture) {
              obj.material.map.dispose();
            }
            obj.material.dispose();
          }
        });
        renderer?.dispose();
      };
    } catch {
      setWebglFailed(true);
      return () => {
        disposed = true;
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelType, dimsKey, unit, highlightKey]);

  const handleZoom = (factor: number) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    const offset = camera.position.clone().sub(controls.target);
    const nextLen = THREE.MathUtils.clamp(offset.length() * factor, 2.1, 11.5);
    offset.setLength(nextLen);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  };

  const handleReset = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    camera.position.copy(defaultCamRef.current);
    controls.target.copy(defaultTargetRef.current);
    controls.update();
  };

  return (
    <div className="flex flex-col h-full">
      <div
        className={`relative flex-1 rounded-xl overflow-hidden bg-[#edf1f8] border border-slate-200 ${
          compact ? 'min-h-[290px] lg:min-h-[340px]' : 'min-h-[340px] lg:min-h-[450px]'
        }`}
      >
        {webglFailed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#edf1f8]">
            <div className="w-40">
              <TopicIllustration modelType={modelType} />
            </div>
            <p className="font-display font-semibold text-slate-900 mt-2">{title}</p>
            <p className="text-xs text-slate-600 mt-1 max-w-xs">
              3D preview fallback active because WebGL is unavailable on this device.
            </p>
          </div>
        ) : (
          <div
            ref={mountRef}
            className="absolute inset-0 cursor-grab active:cursor-grabbing touch-none"
            aria-label={`Interactive 3D model of ${title}. Drag to rotate and scroll to zoom.`}
          />
        )}

        {/* Solid translucent top caption — no backdrop-filter over WebGL */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-md bg-white/92 border border-slate-200/80 text-[11px] font-medium text-slate-700 shadow-xs">
            Drag to rotate 360° · Scroll to zoom
          </span>
        </div>

        {/* Bottom consolidated control dock */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 rounded-xl bg-white/96 border border-slate-200 shadow-sm max-w-[96%]">
          <button
            type="button"
            onClick={() => handleZoom(0.8)}
            title="Zoom in"
            aria-label="Zoom in"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.25)}
            title="Zoom out"
            aria-label="Zoom out"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset rotation"
            aria-label="Reset rotation"
            className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-pressed={autoRotate}
            className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              autoRotate
                ? 'bg-[#1E40AF] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">Spin</span>
          </button>
          <button
            type="button"
            onClick={() => setShowGuides((v) => !v)}
            aria-pressed={showGuides}
            className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showGuides
                ? 'bg-[#0F766E] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Lines</span>
          </button>
          {hasLabels && (
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              aria-pressed={showLabels}
              className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showLabels
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Labels</span>
            </button>
          )}
        </div>
      </div>

      {hint && (
        <p className="text-xs text-slate-600 mt-2.5 px-1 leading-relaxed">{hint}</p>
      )}
    </div>
  );
}
