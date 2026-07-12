"use client";
import React, { useRef, useState, useEffect } from 'react';
import { CardLayer, PaperFormat } from '../types';

interface CardCanvasProps {
  layers: CardLayer[];
  backgroundColor: string;
  paperFormat: PaperFormat;
  activeLayerId?: string | null;
  onSelectLayer?: (id: string) => void;
  onUpdateLayer?: (updatedLayer: CardLayer) => void;
  isEditor?: boolean;
  showFlecks?: boolean;
}

// Organic Botanical SVG paths for design stickers
export const BOTANICAL_SHAPES: Record<string, { viewBox: string; path: string }> = {
  leaf: {
    viewBox: '0 0 24 24',
    path: 'M12 2C11.3 2 8 6 8 10C8 14.4 11.6 18 16 18C20 18 22 14.7 22 14C17 14 13.5 10.5 13.5 5.5C13.5 3.3 12.7 2 12 2Z M12 2C12.7 2 16 6 16 10C16 14.4 12.4 18 8 18C4 18 2 14.7 2 14C7 14 10.5 10.5 10.5 5.5C10.5 3.3 11.3 2 12 2Z M12 18V22'
  },
  sprout: {
    viewBox: '0 0 24 24',
    path: 'M2 22C2 22 10 22 12 15C13 11 11 8 8 8C5 8 3 11 4 14C4.5 15.5 6 16 6 16 M22 22C22 22 14 22 12 15C11 11 13 8 16 8C19 8 21 11 20 14C19.5 15.5 18 16 18 16 M12 15V22'
  },
  flower: {
    viewBox: '0 0 24 24',
    path: 'M12 8C12 8 9 3 12 3C15 3 12 8 12 8Z M12 16C12 16 15 21 12 21C9 21 12 16 12 16Z M8 12C8 12 3 9 3 12C3 15 8 12 8 12Z M16 12C16 12 21 15 21 12C21 9 16 12 16 12Z M12 12C10.9 12 10 11.1 10 10C10 8.9 10.9 8 12 8C13.1 8 14 8.9 14 10C14 11.1 13.1 12 12 12Z M12 12C10.9 12 10 12.9 10 14C10 15.1 10.9 16 12 16C13.1 16 14 15.1 14 14C14 12.9 13.1 12 12 12Z M12 12C13.1 12 14 11.1 14 10C14 8.9 13.1 8 12 8'
  },
  heart: {
    viewBox: '0 0 24 24',
    path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'
  },
  branch: {
    viewBox: '0 0 24 24',
    path: 'M2 22C2 22 7 21 12 15C14 12.5 15.5 9 19 8C21 7.5 22 8.5 21 9.5C19 11.5 16 13 14 16C10 21 2 22 2 22Z M12 15C11.5 13 10.5 11 9 10C8 9.5 7 10 8 11C9.5 12.5 10.5 14 11 15.5Z M16 12C16.5 9.5 16 7.5 14.5 6.5C13.5 6 13 6.5 14 7.5C15 8.5 15.5 10.5 15.5 11.5Z'
  }
};

export const CardCanvas: React.FC<CardCanvasProps> = ({
  layers,
  backgroundColor,
  paperFormat,
  activeLayerId,
  onSelectLayer,
  onUpdateLayer,
  isEditor = false,
  showFlecks = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [layerStartPos, setLayerStartPos] = useState({ x: 0, y: 0, w: 0, h: 0 });

  // Get dimensions of canvas container to convert pixels to percentages
  const getContainerSize = () => {
    if (containerRef.current) {
      return {
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      };
    }
    return { width: 400, height: 600 };
  };

  // Handle drag move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isEditor || !activeLayerId || (!isDragging && !isResizing)) return;

      const activeLayer = layers.find(l => l.id === activeLayerId);
      if (!activeLayer || !onUpdateLayer) return;

      const { width: containerW, height: containerH } = getContainerSize();
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;

      if (isDragging) {
        // Convert pixel changes to relative percentage coords
        const pctDeltaX = (deltaX / containerW) * 100;
        const pctDeltaY = (deltaY / containerH) * 100;

        let newX = Math.round(layerStartPos.x + pctDeltaX);
        let newY = Math.round(layerStartPos.y + pctDeltaY);

        // Constrain boundaries (0 - 100)
        newX = Math.max(0, Math.min(100 - activeLayer.width, newX));
        newY = Math.max(0, Math.min(100 - activeLayer.height, newY));

        onUpdateLayer({
          ...activeLayer,
          x: newX,
          y: newY,
        });
      } else if (isResizing) {
        // Handle resizing (percentage change)
        const pctDeltaW = (deltaX / containerW) * 100;
        const pctDeltaH = (deltaY / containerH) * 100;

        let newW = Math.round(layerStartPos.w + pctDeltaW);
        let newH = Math.round(layerStartPos.h + pctDeltaH);

        // Min limit for width & height
        newW = Math.max(5, Math.min(100 - activeLayer.x, newW));
        newH = Math.max(5, Math.min(100 - activeLayer.y, newH));

        onUpdateLayer({
          ...activeLayer,
          width: newW,
          height: newH,
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, dragStart, layerStartPos, activeLayerId, layers, isEditor, onUpdateLayer]);

  const handleLayerMouseDown = (e: React.MouseEvent, layer: CardLayer) => {
    if (!isEditor) return;
    e.stopPropagation();
    
    if (onSelectLayer) {
      onSelectLayer(layer.id);
    }

    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setLayerStartPos({ x: layer.x, y: layer.y, w: layer.width, h: layer.height });
  };

  const handleResizeMouseDown = (e: React.MouseEvent, layer: CardLayer) => {
    if (!isEditor) return;
    e.stopPropagation();
    
    setIsResizing(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setLayerStartPos({ x: layer.x, y: layer.y, w: layer.width, h: layer.height });
  };

  // Get Aspect Ratio classes based on format
  const getFormatStyle = () => {
    switch (paperFormat) {
      case 'A4':
        return 'aspect-[1/1.41]'; // Vertical A4
      case 'A5':
        return 'aspect-[1/1.41] max-w-[450px]';
      case 'A6':
        return 'aspect-[1/1.41] max-w-[380px]';
      case 'Square':
        return 'aspect-[1/1] max-w-[400px]';
      case 'Folded':
        return 'aspect-[2/1.41] max-w-[600px]'; // Gate folded style side-by-side
      case 'Bookmark':
        return 'aspect-[1/2.5] max-w-[200px]';
      case 'GiftTag':
        return 'aspect-[1/1.5] max-w-[240px]';
      case 'Postcard':
        return 'aspect-[1.5/1] max-w-[500px]';
      default:
        return 'aspect-[1/1.41]';
    }
  };

  return (
    <div className="w-full flex items-center justify-center p-2 select-none">
      <div
        id="greenseed-card-stage"
        ref={containerRef}
        className={`w-full relative shadow-lg rounded-md overflow-hidden bg-white border border-stone-200/60 transition-all ${getFormatStyle()}`}
        style={{ backgroundColor: backgroundColor || '#FAF7F0' }}
        onClick={() => isEditor && onSelectLayer && onSelectLayer('')}
      >
        {/* Subtle seed paper texture overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        {/* Realistic seed flecks texture overlay */}
        {showFlecks && (
          <div className="absolute inset-0 pointer-events-none opacity-[0.25] mix-blend-multiply">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
              {/* Scattered organic seed flecks */}
              <circle cx="15%" cy="20%" r="1.5" fill="#4E6548" opacity="0.6" transform="rotate(15 15 20)" />
              <ellipse cx="45%" cy="12%" rx="1" ry="2" fill="#8C7355" opacity="0.5" transform="rotate(-30 45 12)" />
              <circle cx="75%" cy="30%" r="1" fill="#4E6548" opacity="0.7" />
              <ellipse cx="85%" cy="15%" rx="1.5" ry="0.8" fill="#5C4D3C" opacity="0.6" transform="rotate(45 85 15)" />
              <ellipse cx="25%" cy="40%" rx="2" ry="1" fill="#7D8B67" opacity="0.5" transform="rotate(60 25 40)" />
              <circle cx="60%" cy="50%" r="1.2" fill="#5C4D3C" opacity="0.7" />
              <ellipse cx="10%" cy="65%" rx="1" ry="2.5" fill="#4E6548" opacity="0.6" transform="rotate(-15 10 65)" />
              <circle cx="35%" cy="75%" r="1.5" fill="#8C7355" opacity="0.5" />
              <ellipse cx="80%" cy="70%" rx="2" ry="0.8" fill="#7D8B67" opacity="0.7" transform="rotate(20 80 70)" />
              <ellipse cx="50%" cy="85%" rx="1.2" ry="2" fill="#4E6548" opacity="0.6" transform="rotate(40 50 85)" />
              <circle cx="90%" cy="90%" r="1" fill="#8C7355" opacity="0.6" />
              <circle cx="20%" cy="92%" r="1.2" fill="#5C4D3C" opacity="0.5" />
              <circle cx="30%" cy="10%" r="0.8" fill="#5C4D3C" opacity="0.4" />
              <ellipse cx="70%" cy="45%" rx="1.5" ry="0.6" fill="#4E6548" opacity="0.5" transform="rotate(-40 70 45)" />
              <ellipse cx="5%" cy="35%" rx="0.7" ry="1.4" fill="#8C7355" opacity="0.4" transform="rotate(10 5 35)" />
              <circle cx="95%" cy="55%" r="1.2" fill="#7D8B67" opacity="0.5" />
              <ellipse cx="52%" cy="28%" rx="1.8" ry="0.9" fill="#5C4D3C" opacity="0.6" transform="rotate(50 52 28)" />
              <circle cx="68%" cy="82%" r="1" fill="#4E6548" opacity="0.6" />
            </svg>
          </div>
        )}

        {/* Bleed Safety Zone Line for print preview in editor */}
        {isEditor && (
          <div className="absolute inset-4 border border-dashed border-stone-400/30 pointer-events-none rounded-sm">
            <div className="absolute top-1 left-1 text-[8px] text-stone-400 font-mono tracking-tight uppercase">
              Vùng An Toàn In (Bleed Zone)
            </div>
          </div>
        )}

        {/* Dynamic Layers */}
        {[...layers]
          .sort((a, b) => a.zIndex - b.zIndex)
          .map((layer) => {
            const isActive = activeLayerId === layer.id;
            const textStyle: React.CSSProperties = {
              fontFamily: layer.fontFamily ? `"${layer.fontFamily}", sans-serif` : 'sans-serif',
              fontSize: layer.fontSize ? `${layer.fontSize}px` : '16px',
              fontWeight: layer.fontWeight === 'bold' ? 'bold' : 'normal',
              color: layer.color || '#2B2B2B',
              textAlign: layer.align || 'center',
              opacity: layer.opacity !== undefined ? layer.opacity : 1,
            };

            return (
              <div
                key={layer.id}
                id={`layer-${layer.id}`}
                className={`absolute flex items-center justify-center transition-shadow group ${
                  isEditor ? 'hover:outline hover:outline-dashed hover:outline-emerald-500/50 cursor-move' : ''
                } ${isActive ? 'outline outline-2 outline-emerald-600 shadow-md bg-emerald-50/10' : ''}`}
                style={{
                  left: `${layer.x}%`,
                  top: `${layer.y}%`,
                  width: `${layer.width}%`,
                  height: `${layer.height}%`,
                  transform: layer.rotation ? `rotate(${layer.rotation}deg)` : undefined,
                  zIndex: layer.zIndex,
                }}
                onMouseDown={(e) => handleLayerMouseDown(e, layer)}
              >
                {/* Content Renderers */}
                {layer.type === 'text' && (
                  <div className="w-full h-full flex items-center justify-center overflow-hidden break-words p-1">
                    <p style={textStyle} className="leading-tight w-full">
                      {layer.content}
                    </p>
                  </div>
                )}

                {layer.type === 'image' && (
                  <div className="w-full h-full relative overflow-hidden flex items-center justify-center rounded-sm">
                    {layer.content.startsWith('http') || layer.content.startsWith('data:') ? (
                      <img
                        src={layer.content}
                        alt="Card element"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-stone-200 flex flex-col items-center justify-center text-[10px] text-stone-500 font-mono">
                        <span>[ PLACEHOLDER ]</span>
                        <span className="text-[8px] opacity-75">{layer.content}</span>
                      </div>
                    )}
                  </div>
                )}

                {layer.type === 'shape' && (
                  <div className="w-full h-full flex items-center justify-center p-1">
                    {BOTANICAL_SHAPES[layer.content] ? (
                      <svg
                        viewBox={BOTANICAL_SHAPES[layer.content].viewBox}
                        className="w-full h-full"
                        style={{ fill: 'none', stroke: layer.color || '#2F6844', strokeWidth: 1.5, opacity: layer.opacity !== undefined ? layer.opacity : 1 }}
                      >
                        <path
                          d={BOTANICAL_SHAPES[layer.content].path}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : layer.content.includes('<svg') ? (
                      // Handle custom SVG content embedded in LLM output
                      <div
                        className="w-full h-full flex items-center justify-center [&_svg]:w-full [&_svg]:h-full"
                        style={{ color: layer.color || '#2F6844' }}
                        dangerouslySetInnerHTML={{ __html: layer.content }}
                      />
                    ) : (
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: layer.color || '#2F6844' }} />
                    )}
                  </div>
                )}

                {/* Editor Resize Handle in Bottom Right Corner */}
                {isEditor && isActive && (
                  <div
                    className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-600 rounded-full cursor-se-resize shadow-md hover:scale-125 transition-transform z-50 border border-white"
                    onMouseDown={(e) => handleResizeMouseDown(e, layer)}
                  />
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
};
