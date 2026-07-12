"use client";
import React, { useState, useEffect } from 'react';
import { 
  Undo2, Redo2, Trash2, ChevronUp, ChevronDown, 
  AlignLeft, AlignCenter, AlignRight, Bold, Type, 
  Sparkles, Leaf, Eye, FileText, ShoppingCart, Image as ImageIcon, Save, ArrowLeft, Download,
   Copy, ArrowUpToLine, ArrowDownToLine, ZoomIn, ZoomOut, Check, RefreshCw, Settings2, X, Play, Sliders, Layers, Sprout
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CardDesign, CardLayer, PaperFormat } from '../types';
import { CardCanvas, BOTANICAL_SHAPES } from './CardCanvas';
import { SeedGerminationSimulator } from './SeedGerminationSimulator';

interface EditorProps {
  designId: string;
  designs: CardDesign[];
  onUpdateDesign: (design: CardDesign) => void;
  onNavigate: (path: string) => void;
  onAddToCart: (design: CardDesign, quantity: number, paperType: string) => void;
}

type TabType = 'layout' | 'text' | 'shape' | 'ai' | 'layers' | 'print';

export const Editor: React.FC<EditorProps> = ({
  designId,
  designs,
  onUpdateDesign,
  onNavigate,
  onAddToCart,
}) => {
  // Find the active design
  const initialDesign = designs.find(d => d.id === designId);
  
  if (!initialDesign) {
    return (
      <div className="p-12 text-center text-stone-600 font-sans select-none">
        <p>Không tìm thấy mẫu thiết kế yêu cầu.</p>
        <button onClick={() => onNavigate('dashboard')} className="mt-4 bg-brand-green hover:bg-hover-green text-white px-6 py-3 rounded-xl text-xs font-bold cursor-pointer transition-all">
          Quay lại Dashboard
        </button>
      </div>
    );
  }

  const [design, setDesign] = useState<CardDesign>(initialDesign);
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null);

  // Active Tab state
  const [activeTab, setActiveTab] = useState<TabType>('layout');

  // Expanded editor states
  const [zoomScale, setZoomScale] = useState(1);
  const [showFlecks, setShowFlecks] = useState(true);
  const [isSimOpen, setIsSimOpen] = useState(false);

  // AI Greeting helper states
  const [aiGreetingPrompt, setAiGreetingPrompt] = useState('');
  const [aiGreetingStyle, setAiGreetingStyle] = useState('Chân thành');
  const [aiGreetings, setAiGreetings] = useState<string[]>([]);
  const [isGeneratingGreeting, setIsGeneratingGreeting] = useState(false);
  const [greetingError, setGreetingError] = useState('');

  // Undo/Redo State Stacks
  const [history, setHistory] = useState<CardLayer[][]>([initialDesign.layers]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // Sync state if initial design loads
  useEffect(() => {
    const current = designs.find(d => d.id === designId);
    if (current) {
      setDesign(current);
      setHistory([current.layers]);
      setHistoryIndex(0);
    }
  }, [designId]);

  // Helper to push a new state to history for undo/redo
  const pushToHistory = (newLayers: CardLayer[]) => {
    const updatedHistory = history.slice(0, historyIndex + 1);
    updatedHistory.push(newLayers);
    setHistory(updatedHistory);
    setHistoryIndex(updatedHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1;
      setHistoryIndex(prevIndex);
      const prevLayers = history[prevIndex];
      const updated = { ...design, layers: prevLayers };
      setDesign(updated);
      onUpdateDesign(updated);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      const nextLayers = history[nextIndex];
      const updated = { ...design, layers: nextLayers };
      setDesign(updated);
      onUpdateDesign(updated);
    }
  };

  const handleUpdateLayer = (updatedLayer: CardLayer) => {
    const updatedLayers = design.layers.map(l => l.id === updatedLayer.id ? updatedLayer : l);
    const updatedDesign = { ...design, layers: updatedLayers };
    setDesign(updatedDesign);
    onUpdateDesign(updatedDesign);
    pushToHistory(updatedLayers);
  };

  // Add new layer (Text or Shape)
  const handleAddTextLayer = () => {
    const newLayer: CardLayer = {
      id: 'layer-' + Math.random().toString(36).substr(2, 9),
      type: 'text',
      content: 'Nhập nội dung mới...',
      x: 20,
      y: 40,
      width: 60,
      height: 10,
      color: '#2B2B2B',
      fontSize: 16,
      fontFamily: 'Inter',
      fontWeight: 'normal',
      align: 'center',
      zIndex: design.layers.length + 1
    };
    const updatedLayers = [...design.layers, newLayer];
    const updatedDesign = { ...design, layers: updatedLayers };
    setDesign(updatedDesign);
    onUpdateDesign(updatedDesign);
    setActiveLayerId(newLayer.id);
    pushToHistory(updatedLayers);
  };

  const handleAddShapeLayer = (shapeName: string) => {
    const newLayer: CardLayer = {
      id: 'layer-' + Math.random().toString(36).substr(2, 9),
      type: 'shape',
      content: shapeName,
      x: 40,
      y: 45,
      width: 20,
      height: 10,
      color: '#2F6844',
      zIndex: design.layers.length + 1
    };
    const updatedLayers = [...design.layers, newLayer];
    const updatedDesign = { ...design, layers: updatedLayers };
    setDesign(updatedDesign);
    onUpdateDesign(updatedDesign);
    setActiveLayerId(newLayer.id);
    pushToHistory(updatedLayers);
  };

  // Delete layer
  const handleDeleteLayer = (id: string) => {
    const updatedLayers = design.layers.filter(l => l.id !== id);
    const updatedDesign = { ...design, layers: updatedLayers };
    setDesign(updatedDesign);
    onUpdateDesign(updatedDesign);
    setActiveLayerId(null);
    pushToHistory(updatedLayers);
  };

  // Move layer order (up / down)
  const handleLayerOrder = (id: string, direction: 'up' | 'down') => {
    const active = design.layers.find(l => l.id === id);
    if (!active) return;

    const layersSorted = [...design.layers].sort((a, b) => a.zIndex - b.zIndex);
    const idx = layersSorted.findIndex(l => l.id === id);

    if (direction === 'up' && idx < layersSorted.length - 1) {
      const next = layersSorted[idx + 1];
      const tempZ = active.zIndex;
      active.zIndex = next.zIndex;
      next.zIndex = tempZ;
    } else if (direction === 'down' && idx > 0) {
      const prev = layersSorted[idx - 1];
      const tempZ = active.zIndex;
      active.zIndex = prev.zIndex;
      prev.zIndex = tempZ;
    }

    const updatedDesign = { ...design, layers: [...design.layers] };
    setDesign(updatedDesign);
    onUpdateDesign(updatedDesign);
    pushToHistory(design.layers);
  };

  // Bring to Front
  const handleBringToFront = (id: string) => {
    const active = design.layers.find(l => l.id === id);
    if (!active) return;
    const maxZ = design.layers.reduce((max, l) => l.zIndex > max ? l.zIndex : max, 0);
    active.zIndex = maxZ + 1;
    const updatedLayers = [...design.layers];
    const updatedDesign = { ...design, layers: updatedLayers };
    setDesign(updatedDesign);
    onUpdateDesign(updatedDesign);
    pushToHistory(updatedLayers);
  };

  // Send to Back
  const handleSendToBack = (id: string) => {
    const active = design.layers.find(l => l.id === id);
    if (!active) return;
    const minZ = design.layers.reduce((min, l) => l.zIndex < min ? l.zIndex : min, 0);
    active.zIndex = Math.max(1, minZ - 1);
    const updatedLayers = [...design.layers];
    const updatedDesign = { ...design, layers: updatedLayers };
    setDesign(updatedDesign);
    onUpdateDesign(updatedDesign);
    pushToHistory(updatedLayers);
  };

  // Duplicate active layer
  const handleDuplicateLayer = (layer: CardLayer) => {
    const newLayer: CardLayer = {
      ...layer,
      id: 'layer-' + Math.random().toString(36).substr(2, 9),
      x: Math.min(layer.x + 5, 80),
      y: Math.min(layer.y + 5, 80),
      zIndex: design.layers.length + 1
    };
    const updatedLayers = [...design.layers, newLayer];
    const updatedDesign = { ...design, layers: updatedLayers };
    setDesign(updatedDesign);
    onUpdateDesign(updatedDesign);
    setActiveLayerId(newLayer.id);
    pushToHistory(updatedLayers);
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      
      // Ctrl+Z
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        handleUndo();
      }
      // Ctrl+Y
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        handleRedo();
      }
      // Delete/Backspace to remove layer
      if ((e.key === 'Delete' || e.key === 'Backspace') && activeLayerId) {
        e.preventDefault();
        handleDeleteLayer(activeLayerId);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLayerId, historyIndex, history]);

  // Generate greeting templates via Gemini API
  const handleGenerateGreeting = async () => {
    if (!aiGreetingPrompt.trim()) return;
    setIsGeneratingGreeting(true);
    setGreetingError('');
    setAiGreetings([]);
    try {
      const res = await fetch('/api/ai/greeting', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          occasion: design.name,
          style: aiGreetingStyle,
          keywords: aiGreetingPrompt
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate greetings');
      setAiGreetings(data.greetings || []);
    } catch (err: any) {
      console.error(err);
      setGreetingError(err.message || 'Hệ thống AI viết lời chúc bận. Vui lòng kiểm tra lại.');
    } finally {
      setIsGeneratingGreeting(false);
    }
  };

  // Apply selected greeting to active layer or create a new text layer
  const handleApplyGreeting = (text: string) => {
    if (activeLayer && activeLayer.type === 'text') {
      handleUpdateLayer({
        ...activeLayer,
        content: text
      });
    } else {
      const newLayer: CardLayer = {
        id: 'layer-' + Math.random().toString(36).substr(2, 9),
        type: 'text',
        content: text,
        x: 15,
        y: 40,
        width: 70,
        height: 20,
        color: '#2B2B2B',
        fontSize: 14,
        fontFamily: 'Inter',
        fontWeight: 'normal',
        align: 'center',
        zIndex: design.layers.length + 1
      };
      const updatedLayers = [...design.layers, newLayer];
      const updatedDesign = { ...design, layers: updatedLayers };
      setDesign(updatedDesign);
      onUpdateDesign(updatedDesign);
      setActiveLayerId(newLayer.id);
      pushToHistory(updatedLayers);
    }
  };

  const activeLayer = design.layers.find(l => l.id === activeLayerId);

  // Shopping cart settings
  const [printQty, setPrintQty] = useState(50);
  const [paperSeeds, setPaperSeeds] = useState('wildflowers');
  const [paperMaterial, setPaperMaterial] = useState(design.paperMaterial || 'sugarcane');
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);

  const paperSeedOptions = [
    { value: 'wildflowers', label: 'Hạt giống Hoa dại (Wildflowers)', price: 15000 },
    { value: 'herbs', label: 'Hạt giống Thảo mộc hỗn hợp (Herbs)', price: 18000 },
    { value: 'lavender', label: 'Hạt giống Lavender xứ lạnh', price: 20000 },
    { value: 'marigold', label: 'Hạt giống Cúc vạn thọ ta', price: 14000 },
    { value: 'mustard', label: 'Hạt giống Cây cải (Mustard)', price: 13000 },
    { value: 'microgreens', label: 'Hạt giống Rau mầm (Microgreens)', price: 16000 },
    { value: 'chili', label: 'Hạt giống Ớt chỉ thiên (Chili)', price: 17000 }
  ];

  const materialOptions = {
    sugarcane: { label: 'Bã mía tự nhiên', price: 0 },
    cotton: { label: 'Cotton tái chế', price: 3000 },
    kraft: { label: 'Bột giấy Kraft', price: 1000 }
  };

  const currentSeed = paperSeedOptions.find(p => p.value === paperSeeds) || paperSeedOptions[0];
  const unitPrice = currentSeed.price + materialOptions[paperMaterial as keyof typeof materialOptions].price;
  const totalPrice = unitPrice * printQty;

  const handleProceedToCart = () => {
    const finalDesignToCart = {
      ...design,
      paperMaterial: paperMaterial,
      name: `${design.name} (${paperSeedOptions.find(p => p.value === paperSeeds)?.label} - ${materialOptions[paperMaterial as keyof typeof materialOptions].label})`
    };
    onAddToCart(finalDesignToCart, printQty, paperSeeds);
    onNavigate('cart');
  };

  const handleExport = (format: string) => {
    setIsExportMenuOpen(false);
    
    if (format === 'PDF' || format === 'PNG') {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        const stageEl = document.getElementById('greenseed-card-stage')?.cloneNode(true) as HTMLElement;
        if (stageEl) {
          const bleedTxt = stageEl.querySelector('.text-[8px]');
          if (bleedTxt) bleedTxt.remove();
          
          stageEl.style.width = '100vw';
          stageEl.style.height = '141vw';
          stageEl.style.boxShadow = 'none';
          stageEl.style.border = 'none';
          
          printWindow.document.write(`
            <html>
              <head>
                <title>${design.name}</title>
                <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@300;400;700&family=Inter:wght@400;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
                <style>
                  body { margin: 0; padding: 0; display: flex; align-items: center; justify-content: center; background: #fff; }
                  @page { size: auto; margin: 0; }
                  ${Array.from(document.styleSheets)
                    .map(sh => {
                      try { return Array.from(sh.cssRules).map(r => r.cssText).join('\n'); } catch (e) { return ''; }
                    })
                    .join('\n')}
                </style>
              </head>
              <body>
                ${stageEl.outerHTML}
                <script>
                  window.onload = function() {
                    window.print();
                    setTimeout(function() { window.close(); }, 500);
                  };
                </script>
              </body>
            </html>
          `);
          printWindow.document.close();
        }
      }
    } else {
      alert(`Đã khởi tạo đóng gói tài nguyên ${format} thành công. Tải xuống bắt đầu sau vài giây!`);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-80px)] flex flex-col bg-[#FAF7F0] select-none text-left">
      {/* Dynamic Top Utility Bar */}
      <div className="w-full bg-white border-b border-stone-200/50 px-6 py-4 flex justify-between items-center z-25">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('dashboard')}
            className="p-2 hover:bg-stone-50 rounded-xl transition-all text-stone-600 bg-white border border-stone-200 cursor-pointer"
            title="Quay lại Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-[9px] font-mono font-bold bg-[#EAF2EC] text-brand-green border border-brand-green/20 px-2 py-0.5 rounded-lg uppercase tracking-wider">
              Studio Sáng Tạo
            </span>
            <h1 className="font-serif text-lg text-stone-900 mt-0.5 font-normal">{design.name}</h1>
          </div>
        </div>

        {/* Undo/Redo & Utility Actions */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-stone-50 border border-stone-200/60 rounded-xl p-0.5">
            <button
              onClick={handleUndo}
              disabled={historyIndex === 0}
              className="p-2 rounded-lg hover:bg-white disabled:opacity-30 transition-all text-stone-700 cursor-pointer"
              title="Undo (Ctrl+Z)"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              className="p-2 rounded-lg hover:bg-white disabled:opacity-30 transition-all text-stone-700 cursor-pointer"
              title="Redo (Ctrl+Y)"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
              className="px-4 py-2 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold text-stone-700 flex items-center gap-2 transition-all cursor-pointer shadow-sm"
            >
              <Download className="w-4 h-4" />
              Tải file in
            </button>
            <AnimatePresence>
              {isExportMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-52 bg-white border border-stone-200/80 rounded-2xl shadow-xl p-2 flex flex-col gap-1 z-50"
                >
                  <button
                    onClick={() => handleExport('PDF')}
                    className="w-full text-left px-3 py-2.5 text-xs text-stone-755 hover:bg-[#FAF7F0] rounded-xl flex items-center gap-2.5 font-bold cursor-pointer transition-colors"
                  >
                    <FileText className="w-4 h-4 text-rose-500" />
                    Bản in PDF Vector
                  </button>
                  <button
                    onClick={() => handleExport('PNG')}
                    className="w-full text-left px-3 py-2.5 text-xs text-stone-755 hover:bg-[#FAF7F0] rounded-xl flex items-center gap-2.5 font-bold cursor-pointer transition-colors"
                  >
                    <ImageIcon className="w-4 h-4 text-blue-500" />
                    File ảnh PNG chất lượng
                  </button>
                  <button
                    onClick={() => handleExport('PPTX')}
                    className="w-full text-left px-3 py-2.5 text-xs text-stone-755 hover:bg-[#FAF7F0] rounded-xl flex items-center gap-2.5 font-bold cursor-pointer transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Slide PPTX sửa được
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => {
              onUpdateDesign(design);
              alert('Thiết kế đã được lưu thành công vào cơ sở dữ liệu!');
            }}
            className="px-4 py-2 bg-brand-green/10 border border-brand-green/20 text-brand-green hover:bg-brand-green/20 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <Save className="w-4 h-4" />
            Lưu nháp
          </button>
        </div>
      </div>

      {/* Main Studio Canvas Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Cột 1: Left Vertical Icon Tabs Bar (Canva style) */}
        <div className="w-[72px] bg-white border-r border-stone-200/50 flex flex-col items-center py-4 gap-2 z-20">
          {[
            { id: 'layout', label: 'Bố cục', icon: Settings2 },
            { id: 'text', label: 'Văn bản', icon: Type },
            { id: 'shape', label: 'Họa tiết', icon: Leaf },
            { id: 'ai', label: 'Trợ lý AI', icon: Sparkles },
            { id: 'layers', label: 'Lớp vẽ', icon: Layers },
            { id: 'print', label: 'Đặt in', icon: ShoppingCart }
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-brand-green/10 text-brand-green shadow-sm' 
                    : 'text-stone-500 hover:text-stone-850 hover:bg-stone-50'
                }`}
                title={tab.label}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[9px] font-bold tracking-wide">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Cột 2: Left Sub-Panel (Slide-out panel) */}
        <div className="w-[340px] bg-white border-r border-stone-200/40 flex flex-col relative z-10 shadow-[5px_0_15px_rgba(0,0,0,0.015)]">
          <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
            
            {/* TAB: Bố Cục Trang Giấy */}
            {activeTab === 'layout' && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="font-serif text-lg text-stone-900">Bố cục & Kích cỡ</h2>
                  <p className="text-[11px] text-stone-400 mt-1 font-semibold">Cấu hình khổ giấy in và màu nền bột giấy mía organic.</p>
                </div>
                
                {/* Format choice */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] text-stone-500 font-bold uppercase tracking-wider">Khổ in thiệp</label>
                  <select
                    value={design.paperFormat}
                    onChange={(e) => {
                      const updated = { ...design, paperFormat: e.target.value as PaperFormat };
                      setDesign(updated);
                      onUpdateDesign(updated);
                    }}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 focus:outline-none focus:border-brand-green bg-stone-50 font-bold cursor-pointer transition-all"
                  >
                    <option value="A6">A6 (105 x 148 mm)</option>
                    <option value="A5">A5 (148 x 210 mm)</option>
                    <option value="Square">Khổ vuông (150 x 150 mm)</option>
                    <option value="Folded">Thiệp gấp ngang (A4 gấp đôi)</option>
                    <option value="Bookmark">Thẻ kẹp sách (50 x 150 mm)</option>
                    <option value="GiftTag">Thẻ treo quà (55 x 85 mm)</option>
                    <option value="Postcard">Postcard ngang (150 x 100 mm)</option>
                  </select>
                </div>

                {/* Background color choice */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] text-stone-500 font-bold uppercase tracking-wider">Màu phôi giấy hạt giống</label>
                  <div className="grid grid-cols-5 gap-2.5">
                    {['#FAF7F0', '#F2EFE9', '#FFFDF9', '#E6EFE9', '#FAF2F1'].map((hex) => (
                      <button
                        key={hex}
                        onClick={() => {
                          const updated = { ...design, backgroundColor: hex };
                          setDesign(updated);
                          onUpdateDesign(updated);
                        }}
                        className={`aspect-square rounded-xl border transition-all cursor-pointer hover:scale-105 ${
                          design.backgroundColor === hex 
                            ? 'ring-2 ring-brand-green border-white scale-110 shadow-md' 
                            : 'border-stone-200 shadow-sm'
                        }`}
                        style={{ backgroundColor: hex }}
                        title={hex}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: Thêm văn bản */}
            {activeTab === 'text' && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="font-serif text-lg text-stone-900">Văn bản</h2>
                  <p className="text-[11px] text-stone-400 mt-1 font-semibold">Chèn các khối văn bản chúc mừng độc đáo vào thiệp.</p>
                </div>

                <button
                  onClick={handleAddTextLayer}
                  className="w-full py-4 bg-brand-green hover:bg-hover-green text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer hover:-translate-y-0.5"
                >
                  <Type className="w-4 h-4" />
                  Thêm khối chữ mới
                </button>
              </motion.div>
            )}

            {/* TAB: Thêm họa tiết */}
            {activeTab === 'shape' && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="font-serif text-lg text-stone-900">Họa tiết thảo mộc</h2>
                  <p className="text-[11px] text-stone-400 mt-1 font-semibold">Chọn dán các sticker mầm cây, nhành hoa xanh ép chìm sang trọng.</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {Object.keys(BOTANICAL_SHAPES).map((shape) => (
                    <button
                      key={shape}
                      onClick={() => handleAddShapeLayer(shape)}
                      className="aspect-square bg-stone-50 rounded-2xl hover:bg-brand-green/5 border border-stone-200 hover:border-brand-green/30 flex flex-col items-center justify-center p-3 cursor-pointer transition-all gap-2 group"
                    >
                      <svg
                        viewBox={BOTANICAL_SHAPES[shape].viewBox}
                        className="w-8 h-8 text-stone-650 group-hover:text-brand-green stroke-current fill-none stroke-[1.2] transition-colors"
                      >
                        <path d={BOTANICAL_SHAPES[shape].path} />
                      </svg>
                      <span className="text-[9px] font-bold text-stone-500 uppercase tracking-wide group-hover:text-brand-green transition-colors">{shape}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB: Trợ lý AI */}
            {activeTab === 'ai' && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-5"
              >
                <div>
                  <h2 className="font-serif text-lg text-stone-900">Trợ Lý Lời Chúc AI</h2>
                  <p className="text-[11px] text-stone-400 mt-1 font-semibold">Tự sinh văn chúc giàu cảm xúc, mộc mạc bằng Gemini AI.</p>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[11px] text-stone-500 font-bold uppercase tracking-wider">Từ khóa / Ý tưởng chính</label>
                  <input
                    type="text"
                    value={aiGreetingPrompt}
                    onChange={(e) => setAiGreetingPrompt(e.target.value)}
                    placeholder="Ví dụ: Đám cưới cỏ xanh mộc mạc..."
                    className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:border-brand-green text-xs font-semibold"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[11px] text-stone-500 font-bold uppercase tracking-wider">Văn phong diễn đạt</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Chân thành', 'Hài hước', 'Eco Mộc mạc', 'Trang trọng'].map((styleOpt) => (
                      <button
                        key={styleOpt}
                        onClick={() => setAiGreetingStyle(styleOpt)}
                        className={`py-2 px-2.5 rounded-xl border font-bold text-[10px] tracking-wide transition-all cursor-pointer ${
                          aiGreetingStyle === styleOpt 
                            ? 'border-brand-green bg-brand-green/5 text-brand-green font-black shadow-sm' 
                            : 'border-stone-200 bg-white text-stone-500'
                        }`}
                      >
                        {styleOpt}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleGenerateGreeting}
                  disabled={isGeneratingGreeting || !aiGreetingPrompt.trim()}
                  className="w-full bg-brand-green hover:bg-hover-green disabled:bg-brand-green/35 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  {isGeneratingGreeting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      AI đang soạn thảo...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 fill-white/10" />
                      Viết lời chúc AI
                    </>
                  )}
                </button>

                {greetingError && (
                  <p className="text-[10px] text-rose-600 font-bold bg-rose-50 border border-rose-100 rounded-xl p-3 mt-1 leading-relaxed">
                    {greetingError}
                  </p>
                )}

                {aiGreetings.length > 0 && (
                  <div className="flex flex-col gap-2.5 mt-3 pt-3 border-t border-stone-150">
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Nhấp để dán vào thiệp:</span>
                    <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-1">
                      {aiGreetings.map((greet, idx) => (
                        <div 
                          key={idx}
                          onClick={() => handleApplyGreeting(greet)}
                          className="p-3 border border-stone-200 hover:border-brand-green bg-stone-50/50 hover:bg-brand-green/5 rounded-xl text-[11px] leading-relaxed cursor-pointer font-semibold transition-all hover:shadow-sm"
                        >
                          {greet}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB: Danh sách các Layer */}
            {activeTab === 'layers' && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-4"
              >
                <div>
                  <h2 className="font-serif text-lg text-stone-900">Danh sách lớp vẽ</h2>
                  <p className="text-[11px] text-stone-400 mt-1 font-semibold">Quản lý thứ tự hiển thị và xóa các phần tử.</p>
                </div>

                {design.layers.length === 0 ? (
                  <p className="text-[11px] text-stone-400 text-center py-8 font-bold">Bản vẽ chưa có layer nào.</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {[...design.layers]
                      .sort((a, b) => b.zIndex - a.zIndex)
                      .map((layer) => {
                        const isActive = activeLayerId === layer.id;
                        return (
                          <div
                            key={layer.id}
                            onClick={() => setActiveLayerId(layer.id)}
                            className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                              isActive 
                                ? 'border-brand-green bg-brand-green/5 text-brand-green font-bold shadow-sm' 
                                : 'border-stone-200/80 bg-stone-50/50 hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate pr-2">
                              {layer.type === 'text' ? (
                                <Type className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                              ) : (
                                <Leaf className="w-3.5 h-3.5 text-brand-green shrink-0" />
                              )}
                              <span className="truncate font-mono text-[10px] text-stone-700">
                                {layer.type === 'text' ? layer.content : `Sticker [${layer.content}]`}
                              </span>
                            </div>

                            <div className="flex items-center gap-0.5 shrink-0" onClick={e => e.stopPropagation()}>
                              <button
                                onClick={() => handleLayerOrder(layer.id, 'up')}
                                className="p-1 hover:bg-stone-100 rounded text-stone-600 cursor-pointer"
                                title="Đưa lên trên"
                              >
                                <ChevronUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleLayerOrder(layer.id, 'down')}
                                className="p-1 hover:bg-stone-100 rounded text-stone-600 cursor-pointer"
                                title="Đưa xuống dưới"
                              >
                                <ChevronDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteLayer(layer.id)}
                                className="p-1 hover:bg-rose-50 text-rose-600 rounded cursor-pointer"
                                title="Xóa lớp"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB: Đặt in thiệp vật lý */}
            {activeTab === 'print' && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col gap-5"
              >
                <div>
                  <h2 className="font-serif text-lg text-stone-900">Đặt in thiệp vật lý</h2>
                  <p className="text-[11px] text-stone-400 mt-1 font-semibold">Đặt in bằng bột giấy tự nhiên bã mía và mực đậu nành hữu cơ.</p>
                </div>

                {/* Seeds Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-stone-500 font-bold uppercase tracking-wider">Loại hạt giống giấy</label>
                  <select
                    value={paperSeeds}
                    onChange={(e) => setPaperSeeds(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 font-bold cursor-pointer focus:outline-none focus:border-brand-green focus:ring-1"
                  >
                    {paperSeedOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Material Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-stone-500 font-bold uppercase tracking-wider">Bột giấy chế tác</label>
                  <select
                    value={paperMaterial}
                    onChange={(e) => setPaperMaterial(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-stone-200 bg-stone-50 font-bold cursor-pointer focus:outline-none focus:border-brand-green focus:ring-1"
                  >
                    <option value="sugarcane">Bã mía thô mộc tự nhiên</option>
                    <option value="cotton">Bông Cotton mịn tái chế (+3k/thiệp)</option>
                    <option value="kraft">Bột gỗ Kraft nâu mộc (+1k/thiệp)</option>
                  </select>
                </div>

                {/* Print Quantity */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-stone-500 font-bold uppercase tracking-wider">Số lượng in</label>
                  <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden bg-stone-50">
                    <button
                      onClick={() => setPrintQty(Math.max(10, printQty - 50))}
                      className="px-4 py-2.5 text-stone-600 hover:bg-stone-150 font-bold transition-all cursor-pointer"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={printQty}
                      onChange={(e) => setPrintQty(Math.max(10, parseInt(e.target.value) || 10))}
                      className="flex-1 text-center bg-transparent text-xs font-black focus:outline-none"
                      min={10}
                    />
                    <button
                      onClick={() => setPrintQty(printQty + 50)}
                      className="px-4 py-2.5 text-stone-600 hover:bg-stone-150 font-bold transition-all cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-[9px] text-stone-400 font-semibold mt-0.5">Đặt in tối thiểu 10 bản. Hỗ trợ in test mẫu trước.</span>
                </div>

                {/* Total Invoice */}
                <div className="bg-stone-50 border border-stone-150 rounded-2xl p-4 flex flex-col gap-2 mt-2">
                  <div className="flex justify-between items-center text-xs font-medium text-stone-500">
                    <span>Đơn giá chi tiết:</span>
                    <span className="font-mono font-bold text-stone-800">{unitPrice.toLocaleString('vi-VN')} đ / thiệp</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-bold text-stone-800 border-t border-stone-200/60 pt-2">
                    <span>Tổng hóa đơn in:</span>
                    <span className="font-mono text-sm text-brand-green font-black">{totalPrice.toLocaleString('vi-VN')} đ</span>
                  </div>
                </div>

                <button
                  onClick={handleProceedToCart}
                  className="w-full bg-brand-green hover:bg-hover-green text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-xl text-xs flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Thêm vào giỏ hàng
                </button>
              </motion.div>
            )}

          </div>
        </div>

        {/* Cột 3: Center Canvas (Flex-1) */}
        <div className="flex-1 bg-[#F5F2EA] flex flex-col items-center justify-center relative p-6 overflow-hidden">
          
          {/* Floating Contextual Property Toolbar (Canva-style) */}
          <AnimatePresence>
            {activeLayer && (
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md border border-stone-200/50 shadow-xl rounded-2xl px-4 py-2.5 flex flex-wrap items-center gap-3.5 z-30 max-w-[90%] sm:max-w-max"
              >
                {/* Duplicate / Layers actions */}
                <div className="flex items-center gap-1 pr-3 border-r border-stone-200">
                  <button
                    onClick={() => handleDuplicateLayer(activeLayer)}
                    className="p-2 hover:bg-stone-50 rounded-lg text-stone-700 cursor-pointer transition-colors"
                    title="Nhân bản đối tượng"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleBringToFront(activeLayer.id)}
                    className="p-2 hover:bg-stone-50 rounded-lg text-stone-700 cursor-pointer transition-colors"
                    title="Đưa lên trên cùng"
                  >
                    <ArrowUpToLine className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleSendToBack(activeLayer.id)}
                    className="p-2 hover:bg-stone-50 rounded-lg text-stone-700 cursor-pointer transition-colors"
                    title="Đưa xuống dưới cùng"
                  >
                    <ArrowDownToLine className="w-4 h-4" />
                  </button>
                </div>

                {/* TEXT LAYER FORMAT CONTROLS */}
                {activeLayer.type === 'text' && (
                  <>
                    {/* Font Family selector */}
                    <div className="flex items-center gap-1.5">
                      <select
                        value={activeLayer.fontFamily || 'Inter'}
                        onChange={(e) => handleUpdateLayer({ ...activeLayer, fontFamily: e.target.value })}
                        className="text-xs p-1.5 bg-stone-50 border border-stone-200 rounded-lg font-bold cursor-pointer"
                      >
                        <option value="Inter">Inter</option>
                        <option value="Playfair Display">Playfair</option>
                        <option value="Fraunces">Fraunces</option>
                        <option value="JetBrains Mono">Mono</option>
                      </select>
                    </div>

                    {/* Font Size controls */}
                    <div className="flex items-center gap-1 border-r border-stone-200 pr-3">
                      <button 
                        onClick={() => handleUpdateLayer({ ...activeLayer, fontSize: Math.max(8, (activeLayer.fontSize || 16) - 1) })}
                        className="w-7 h-7 bg-stone-50 hover:bg-stone-100 rounded-lg flex items-center justify-center text-xs font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-7 text-center text-xs font-mono font-bold">{activeLayer.fontSize || 16}</span>
                      <button 
                        onClick={() => handleUpdateLayer({ ...activeLayer, fontSize: Math.min(72, (activeLayer.fontSize || 16) + 1) })}
                        className="w-7 h-7 bg-stone-50 hover:bg-stone-100 rounded-lg flex items-center justify-center text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Alignment and Bold */}
                    <div className="flex items-center gap-1 border-r border-stone-200 pr-3">
                      <button
                        onClick={() => handleUpdateLayer({ ...activeLayer, fontWeight: activeLayer.fontWeight === 'bold' ? 'normal' : 'bold' })}
                        className={`p-2 rounded-lg transition-all cursor-pointer ${
                          activeLayer.fontWeight === 'bold' ? 'bg-brand-green/15 text-brand-green font-bold' : 'hover:bg-stone-50 text-stone-600'
                        }`}
                        title="In đậm"
                      >
                        <Bold className="w-4 h-4" />
                      </button>

                      {/* Align selectors */}
                      {(['left', 'center', 'right'] as const).map((align) => (
                        <button
                          key={align}
                          onClick={() => handleUpdateLayer({ ...activeLayer, align })}
                          className={`p-2 rounded-lg transition-all cursor-pointer ${
                            (activeLayer.align || 'center') === align 
                              ? 'bg-brand-green/15 text-brand-green font-bold' 
                              : 'hover:bg-stone-50 text-stone-600'
                          }`}
                          title={`Căn ${align}`}
                        >
                          {align === 'left' && <AlignLeft className="w-4 h-4" />}
                          {align === 'center' && <AlignCenter className="w-4 h-4" />}
                          {align === 'right' && <AlignRight className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {/* Color swatches */}
                <div className="flex items-center gap-1.5 border-r border-stone-200 pr-3">
                  {['#2F6844', '#C8A165', '#2B2B2B', '#F4A6A0'].map((hex) => (
                    <button
                      key={hex}
                      onClick={() => handleUpdateLayer({ ...activeLayer, color: hex })}
                      className={`w-5.5 h-5.5 rounded-full border transition-all cursor-pointer ${
                        activeLayer.color === hex ? 'ring-2 ring-brand-green border-white scale-110' : 'border-stone-200 shadow-sm'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                  <input
                    type="color"
                    value={activeLayer.color || '#2B2B2B'}
                    onChange={(e) => handleUpdateLayer({ ...activeLayer, color: e.target.value })}
                    className="w-5.5 h-5.5 rounded-lg cursor-pointer border border-stone-250 bg-white"
                  />
                </div>

                {/* Advanced parameters: Opacity, Rotate sliders (Compact layout) */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-stone-400 font-bold uppercase">Mờ</span>
                    <input
                      type="range"
                      min="0.1"
                      max="1"
                      step="0.1"
                      value={activeLayer.opacity !== undefined ? activeLayer.opacity : 1}
                      onChange={(e) => handleUpdateLayer({ ...activeLayer, opacity: parseFloat(e.target.value) })}
                      className="w-16 accent-brand-green cursor-pointer h-1"
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-stone-400 font-bold uppercase">Xoay</span>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={activeLayer.rotation || 0}
                      onChange={(e) => handleUpdateLayer({ ...activeLayer, rotation: parseInt(e.target.value) })}
                      className="w-16 accent-brand-green cursor-pointer h-1"
                    />
                  </div>
                </div>

                {/* Delete Layer button */}
                <button
                  onClick={() => handleDeleteLayer(activeLayer.id)}
                  className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg cursor-pointer transition-colors ml-2"
                  title="Xóa layer này"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Central Live Canvas Area */}
          <div className="w-full max-w-[420px] bg-white rounded-3xl p-5 shadow-xl border border-stone-200/50 flex flex-col items-center justify-center z-10 transition-transform duration-300">
            {/* Stage containing canvas */}
            <div 
              id="greenseed-card-stage-container"
              className="w-full overflow-hidden flex items-center justify-center"
              style={{
                transform: `scale(${zoomScale})`, 
                transformOrigin: 'center center', 
                transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)' 
              }}
            >
              <CardCanvas
                layers={design.layers}
                backgroundColor={design.backgroundColor}
                paperFormat={design.paperFormat}
                activeLayerId={activeLayerId}
                onSelectLayer={setActiveLayerId}
                onUpdateLayer={handleUpdateLayer}
                isEditor={true}
                showFlecks={showFlecks}
              />
            </div>

            {/* Bottom floating zoom/flecks controllers */}
            <div className="flex items-center gap-3.5 mt-5 bg-stone-50 border border-stone-200 p-1.5 rounded-2xl shadow-sm z-20">
              <div className="flex items-center gap-1 text-[11px] font-bold text-stone-700">
                <button 
                  onClick={() => setZoomScale(Math.max(0.6, zoomScale - 0.1))} 
                  className="p-1.5 hover:bg-white rounded-lg cursor-pointer transition-all"
                  title="Thu nhỏ"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="w-12 text-center font-mono">{Math.round(zoomScale * 100)}%</span>
                <button 
                  onClick={() => setZoomScale(Math.min(1.4, zoomScale + 0.1))} 
                  className="p-1.5 hover:bg-white rounded-lg cursor-pointer transition-all"
                  title="Phóng to"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
              
              <div className="w-[1px] h-4 bg-stone-200" />

              <button 
                onClick={() => setShowFlecks(!showFlecks)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                  showFlecks 
                    ? 'bg-brand-green/10 text-brand-green border border-brand-green/20 font-black' 
                    : 'bg-white text-stone-500 border border-stone-200'
                }`}
              >
                Vân giấy: {showFlecks ? 'Hiện' : 'Ẩn'}
              </button>

              <button 
                onClick={() => setIsSimOpen(true)}
                className="px-3.5 py-1.5 bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 rounded-xl text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all"
              >
                <Sprout className="w-3.5 h-3.5 text-sky-600" />
                Gieo thử
              </button>
            </div>
          </div>

          {/* Guidelines info */}
          <div className="absolute bottom-4 left-6 text-[10px] text-stone-400 font-semibold tracking-wide">
            💡 Drag to move elements • Drag bottom-right corner to resize • Double click text to edit inline
          </div>
        </div>

      </div>
      
      {/* Seed Germination Simulator Modal */}
      <SeedGerminationSimulator
        isOpen={isSimOpen}
        onClose={() => setIsSimOpen(false)}
        initialSeedType={paperSeeds}
      />
    </div>
  );
};
