import { useRef, useState, type PointerEvent, type WheelEvent } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { Topic } from '../data/types';
import { Class10Illustration } from './Class10Illustration';
import { SafeImage } from './SafeImage';
import { TopicIllustration } from './TopicIllustration';

interface LabeledVisualExplorerProps {
  topic: Topic;
  aspectClass?: string;
}

/**
 * Displays exactly ONE clean topic-specific educational image with zero text
 * overlaid on top of the visual. Students can zoom/pan to inspect details.
 */
export function LabeledVisualExplorer({
  topic,
  aspectClass = 'aspect-[16/10]',
}: LabeledVisualExplorerProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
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

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const maxOffset = (zoom - 1) * 180;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.origX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.origY + dy)),
    });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const onWheelZoom = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    setZoom((prev) => {
      const next = Math.max(1, Math.min(2.6, prev + (e.deltaY < 0 ? 0.18 : -0.18)));
      if (next <= 1.02) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const renderBaseVisual = () => {
    if (topic.staticImage) {
      return (
        <SafeImage
          src={topic.staticImage}
          alt={topic.staticImageAlt || topic.title}
          className="w-full h-full object-contain bg-white select-none pointer-events-none"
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
    <figure className="m-0 bg-white">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheelZoom}
        className={`relative ${aspectClass} w-full overflow-hidden bg-slate-50 select-none ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : ''
        }`}
      >
        <div
          className="w-full h-full origin-center transition-transform duration-100"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {renderBaseVisual()}
        </div>
      </div>

      {/* Separate clean footer bar below the image (zero words over the image) */}
      <figcaption className="px-4 py-2.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">
          {topic.title}
          {zoom > 1 ? ` · ${Math.round(zoom * 100)}%` : ''}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.6, +(z + 0.3).toFixed(2)))}
            aria-label="Zoom in"
            className="w-7 h-7 rounded-md bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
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
            className="w-7 h-7 rounded-md bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset zoom"
            className="w-7 h-7 rounded-md bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
