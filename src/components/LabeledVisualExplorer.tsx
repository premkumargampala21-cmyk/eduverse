import { useRef, useState, type PointerEvent, type WheelEvent } from 'react';
import { Eye, Layers, RotateCcw, RotateCw, Tag, ZoomIn, ZoomOut } from 'lucide-react';
import { TOPIC_PARTS } from '../data/topicParts';
import type { Topic, TopicPartHotspot } from '../data/types';
import { Class10Illustration } from './Class10Illustration';
import { SafeImage } from './SafeImage';
import { ThreeViewer } from './ThreeViewer';
import { TopicIllustration } from './TopicIllustration';

const THREE_D_SCIENCE_SOCIAL_MODELS = new Set([
  'human-heart',
  'human-ear',
  'human-respiratory-system',
  'human-digestive-system',
  'human-eye',
  'brain',
  'nervous-system',
  'plant-cell',
  'animal-cell',
  'solar-system',
  'atom',
  'electric-circuit',
  'magnetism',
  'light-reflection',
  'earth-structure',
  'plate-tectonics',
  'volcano',
  'continents',
  'history',
  'geography',
  'civics',
  'economics',
]);

interface LabeledVisualExplorerProps {
  topic: Topic;
  aspectClass?: string;
}

export function LabeledVisualExplorer({
  topic,
  aspectClass = 'aspect-[16/10]',
}: LabeledVisualExplorerProps) {
  const hotspots: TopicPartHotspot[] = TOPIC_PARTS[topic.id] ?? [];
  const hasThreeDModel = THREE_D_SCIENCE_SOCIAL_MODELS.has(topic.modelType);

  const [mode, setMode] = useState<'labeled' | '360'>('labeled');
  const [showLabels, setShowLabels] = useState(true);
  const [selectedPart, setSelectedPart] = useState<TopicPartHotspot | null>(
    hotspots[0] ?? null
  );

  // Zoom & pan state for Labeled Realistic Visual
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  // 360 turntable state for historical dioramas without bespoke Three.js meshes
  const [rotY, setRotY] = useState(0);
  const [rotX, setRotX] = useState(0);
  const [turnZoom, setTurnZoom] = useState(1);
  const turnDragRef = useRef<{ active: boolean; startX: number; startY: number; origY: number; origX: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origY: 0,
    origX: 0,
  });

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setRotY(0);
    setRotX(0);
    setTurnZoom(1);
  };

  const onLabeledPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (zoom <= 1) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onLabeledPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const maxOffset = (zoom - 1) * 180;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.origX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.origY + dy)),
    });
  };

  const onLabeledPointerUp = () => {
    dragRef.current.active = false;
  };

  const onWheelZoom = (e: WheelEvent<HTMLDivElement>) => {
    if (mode !== 'labeled') return;
    e.preventDefault();
    setZoom((prev) => {
      const next = Math.max(1, Math.min(2.6, prev + (e.deltaY < 0 ? 0.18 : -0.18)));
      if (next <= 1.02) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const onTurnPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    turnDragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origY: rotY,
      origX: rotX,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onTurnPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!turnDragRef.current.active) return;
    const dx = e.clientX - turnDragRef.current.startX;
    const dy = e.clientY - turnDragRef.current.startY;
    setRotY(turnDragRef.current.origY + dx * 0.55);
    setRotX(Math.max(-24, Math.min(24, turnDragRef.current.origX - dy * 0.3)));
  };

  const onTurnPointerUp = () => {
    turnDragRef.current.active = false;
  };

  const renderBaseVisual = () => {
    if (topic.staticImage) {
      return (
        <SafeImage
          src={topic.staticImage}
          alt={topic.staticImageAlt || topic.title}
          className="w-full h-full object-cover select-none pointer-events-none"
          fallbackTitle={topic.title}
        />
      );
    }
    if (topic.staticIllustrationKind) {
      return (
        <Class10Illustration
          kind={topic.staticIllustrationKind}
          alt={topic.staticImageAlt || topic.title}
        />
      );
    }
    return <TopicIllustration modelType={topic.modelType} />;
  };

  return (
    <div className="space-y-3">
      {/* Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center p-1 rounded-xl bg-indigo-50 border border-indigo-100">
          <button
            type="button"
            onClick={() => setMode('labeled')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              mode === 'labeled'
                ? 'bg-white text-indigo-950 shadow-sm'
                : 'text-indigo-700 hover:text-indigo-950'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Labeled Visual</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('360')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              mode === '360'
                ? 'bg-white text-indigo-950 shadow-sm'
                : 'text-indigo-700 hover:text-indigo-950'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>360° Interactive View</span>
          </button>
        </div>

        {mode === 'labeled' && (
          <div className="flex items-center gap-1.5">
            {hotspots.length > 0 && (
              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                aria-pressed={showLabels}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  showLabels
                    ? 'bg-violet-600 text-white border-violet-600'
                    : 'bg-white text-indigo-800 border-indigo-200 hover:bg-indigo-50'
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                <span>Labels</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.6, +(z + 0.3).toFixed(2)))}
              aria-label="Zoom in"
              className="w-8 h-8 rounded-lg bg-white border border-indigo-200 text-indigo-800 hover:bg-indigo-50 inline-flex items-center justify-center cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setZoom((z) => {
                  const n = Math.max(1, +(z - 0.3).toFixed(2));
                  if (n <= 1.02) setPan({ x: 0, y: 0 });
                  return n;
                })
              }
              aria-label="Zoom out"
              className="w-8 h-8 rounded-lg bg-white border border-indigo-200 text-indigo-800 hover:bg-indigo-50 inline-flex items-center justify-center cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset zoom"
              className="w-8 h-8 rounded-lg bg-white border border-indigo-200 text-indigo-800 hover:bg-indigo-50 inline-flex items-center justify-center cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Main Viewport */}
      {mode === '360' ? (
        hasThreeDModel ? (
          <div className="min-h-[340px] lg:min-h-[420px]">
            <ThreeViewer
              modelType={topic.modelType}
              title={topic.title}
              hint={`Rotate 360° around ${topic.title} and zoom to inspect every detail.`}
            />
          </div>
        ) : (
          <div className="space-y-2.5">
            <div
              onPointerDown={onTurnPointerDown}
              onPointerMove={onTurnPointerMove}
              onPointerUp={onTurnPointerUp}
              onPointerCancel={onTurnPointerUp}
              className={`relative ${aspectClass} w-full overflow-hidden rounded-2xl bg-gradient-to-br from-sky-100 via-indigo-50 to-violet-100 border border-indigo-100 flex items-center justify-center cursor-grab active:cursor-grabbing touch-none select-none`}
              style={{ perspective: '1100px' }}
            >
              <div
                className="w-[88%] h-[88%] rounded-2xl overflow-hidden shadow-xl border-2 border-white transition-transform duration-75"
                style={{
                  transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${turnZoom})`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {renderBaseVisual()}
              </div>
              <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 text-[11px] font-semibold text-indigo-900 shadow-sm">
                Drag horizontally to orbit 360° · Tilt to inspect
              </span>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1.5 rounded-xl bg-white/95 border border-indigo-100 shadow-md">
                <button
                  type="button"
                  onClick={() => setRotY((y) => y - 45)}
                  className="px-2.5 h-8 rounded-lg text-xs font-semibold text-indigo-800 hover:bg-indigo-50 cursor-pointer"
                >
                  −45°
                </button>
                <button
                  type="button"
                  onClick={() => setRotY((y) => y + 45)}
                  className="px-2.5 h-8 rounded-lg text-xs font-semibold text-indigo-800 hover:bg-indigo-50 cursor-pointer"
                >
                  +45°
                </button>
                <button
                  type="button"
                  onClick={() => setTurnZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))}
                  aria-label="Zoom in diorama"
                  className="w-8 h-8 rounded-lg text-indigo-800 hover:bg-indigo-50 inline-flex items-center justify-center cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setTurnZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
                  aria-label="Zoom out diorama"
                  className="w-8 h-8 rounded-lg text-indigo-800 hover:bg-indigo-50 inline-flex items-center justify-center cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset 360 view"
                  className="w-8 h-8 rounded-lg text-indigo-800 hover:bg-indigo-50 inline-flex items-center justify-center cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="text-xs text-slate-600 px-1">
              360° Museum Diorama View — drag left/right or click −45°/+45° to rotate {topic.title}.
            </p>
          </div>
        )
      ) : (
        <div className="space-y-3">
          <div
            onPointerDown={onLabeledPointerDown}
            onPointerMove={onLabeledPointerMove}
            onPointerUp={onLabeledPointerUp}
            onPointerCancel={onLabeledPointerUp}
            onWheel={onWheelZoom}
            className={`relative ${aspectClass} w-full overflow-hidden rounded-2xl bg-gradient-to-br from-sky-50 to-violet-50 border border-indigo-100 select-none ${
              zoom > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : ''
            }`}
          >
            <div
              className="w-full h-full relative origin-center transition-transform duration-100"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              }}
            >
              {renderBaseVisual()}

              {/* SVG Connecting Leader Lines */}
              {showLabels && hotspots.length > 0 && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  {hotspots.map((part) => {
                    const active = selectedPart?.id === part.id;
                    return (
                      <g key={part.id}>
                        <line
                          x1={part.x}
                          y1={part.y}
                          x2={part.lx}
                          y2={part.ly}
                          stroke="#ffffff"
                          strokeWidth={active ? 1.15 : 0.85}
                          strokeLinecap="round"
                        />
                        <line
                          x1={part.x}
                          y1={part.y}
                          x2={part.lx}
                          y2={part.ly}
                          stroke={active ? '#7c3aed' : '#1e3a8a'}
                          strokeWidth={active ? 0.6 : 0.42}
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  })}
                </svg>
              )}

              {/* Clickable target dots + label tags */}
              {showLabels &&
                hotspots.map((part) => {
                  const active = selectedPart?.id === part.id;
                  return (
                    <div key={part.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedPart(part)}
                        aria-label={`Inspect ${part.name}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md transition-transform cursor-pointer ${
                          active
                            ? 'w-4 h-4 bg-violet-600 scale-125 z-20'
                            : 'w-3 h-3 bg-sky-600 hover:scale-125 z-10'
                        }`}
                        style={{ left: `${part.x}%`, top: `${part.y}%` }}
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedPart(part)}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-bold shadow-md border whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'bg-violet-700 text-white border-violet-300 z-20'
                            : 'bg-white/95 text-indigo-950 border-indigo-200 hover:bg-indigo-50 z-10'
                        }`}
                        style={{ left: `${part.lx}%`, top: `${part.ly}%` }}
                      >
                        {part.name}
                      </button>
                    </div>
                  );
                })}
            </div>

            {zoom > 1 && (
              <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/90 text-[10px] font-bold text-indigo-900 shadow-sm">
                {Math.round(zoom * 100)}% · Drag to pan
              </span>
            )}
          </div>

          {/* Clickable Part Chips + Selected Explanation Card */}
          {hotspots.length > 0 && (
            <div className="rounded-2xl bg-indigo-50/70 border border-indigo-100 p-3.5 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-950">
                <Layers className="w-3.5 h-3.5 text-violet-600" />
                <span>Click any part to learn its function</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {hotspots.map((part) => {
                  const active = selectedPart?.id === part.id;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => setSelectedPart(part)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-violet-600 text-white border-violet-600'
                          : 'bg-white text-indigo-900 border-indigo-200 hover:bg-indigo-100/60'
                      }`}
                    >
                      {part.name}
                    </button>
                  );
                })}
              </div>
              {selectedPart && (
                <div className="rounded-xl bg-white border border-indigo-100 p-3">
                  <p className="font-display font-bold text-sm text-indigo-950">
                    {selectedPart.name}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-0.5">
                    {selectedPart.explanation}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
