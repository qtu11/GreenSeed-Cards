import React, { useState } from 'react';
import { Sparkles, Wand2, ArrowRight, Layers, ChevronRight, Eye, RefreshCw } from 'lucide-react';
import { CardDesign, PaperFormat } from '../types';
import { CardCanvas } from './CardCanvas';

interface DashboardProps {
  onSaveDesign: (design: CardDesign) => void;
  onNavigateToEditor: (designId: string) => void;
  templates: any;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onSaveDesign,
  onNavigateToEditor,
  templates,
}) => {
  const [occasion, setOccasion] = useState('Wedding');
  const [style, setStyle] = useState('Minimalist');
  const [textContent, setTextContent] = useState('');
  const [colorPalette, setColorPalette] = useState<string[]>(['#2F6844', '#FAF7F0']);
  const [paperFormat, setPaperFormat] = useState<PaperFormat>('A6');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [generatedDesign, setGeneratedDesign] = useState<CardDesign | null>(null);

  const occasions = [
    { value: 'Wedding', label: 'Thiệp Đám Cưới' },
    { value: 'Thank You', label: 'Thư Cảm Ơn' },
    { value: 'Birthday', label: 'Sinh Nhật' },
    { value: 'Business', label: 'Doanh Nghiệp / Đối Tác' },
    { value: 'Seasonal', label: 'Lễ Tết / Sự Kiện' }
  ];

  const styles = [
    { value: 'Minimalist', label: 'Tối Giản' },
    { value: 'Rustic', label: 'Mộc Mạc (Rustic)' },
    { value: 'Elegant', label: 'Lãng Mạn & Sang Trọng' },
    { value: 'Fun', label: 'Vui Nhộn, Sáng Tạo' },
    { value: 'Eco Story', label: 'Thông Điệp Xanh' }
  ];

  const quickColors = [
    { name: 'Xanh Lá mầm', hex: '#2F6844' },
    { name: 'Vàng Kraft', hex: '#C8A165' },
    { name: 'Hồng Đào', hex: '#F4A6A0' },
    { name: 'Than Đậm', hex: '#2B2B2B' },
    { name: 'Xanh Mint', hex: '#8BC34A' },
    { name: 'Trắng Ngà', hex: '#FAF7F0' }
  ];

  const toggleColor = (hex: string) => {
    if (colorPalette.includes(hex)) {
      setColorPalette(colorPalette.filter(c => c !== hex));
    } else {
      setColorPalette([...colorPalette, hex]);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setErrorMsg('');
    setGeneratedDesign(null);

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          occasion,
          style,
          textContent,
          colorPalette,
          paperFormat
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to communicate with generation server.');
      }

      // Convert server format into client design model
      const newDesign: CardDesign = {
        id: 'design-' + Math.random().toString(36).substr(2, 9),
        userId: 'current-user',
        name: data.name || `Thiệp ${occasion} ${style}`,
        backgroundColor: data.backgroundColor || '#FAF7F0',
        layers: data.layers || [],
        paperFormat: paperFormat,
        previewUrl: '',
        createdAt: new Date().toISOString()
      };

      setGeneratedDesign(newDesign);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Hệ thống AI bận. Vui lòng kiểm tra lại cấu hình phím API trong Secrets.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEditGenerated = () => {
    if (generatedDesign) {
      onSaveDesign(generatedDesign);
      onNavigateToEditor(generatedDesign.id);
    }
  };

  const handleUseTemplate = (tpl: any) => {
    const newDesign: CardDesign = {
      id: 'design-' + Math.random().toString(36).substr(2, 9),
      userId: 'current-user',
      name: `Thiệp ${tpl.name} (Bản sao)`,
      backgroundColor: tpl.backgroundColor || '#FAF7F0',
      layers: JSON.parse(JSON.stringify(tpl.layers)), // Deep copy layers
      paperFormat: 'A6',
      previewUrl: tpl.thumbnail,
      createdAt: new Date().toISOString()
    };
    
    onSaveDesign(newDesign);
    onNavigateToEditor(newDesign.id);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 select-none">
      {/* Title section */}
      <div className="text-left mb-8 flex flex-col gap-1.5">
        <h1 className="font-serif font-black text-3xl text-brand-green tracking-tight flex items-center gap-2.5">
          <Sparkles className="w-7 h-7 text-brand-green fill-brand-green/10" />
          Sáng Tạo Thiết Kế Với AI
        </h1>
        <p className="text-dark-charcoal/60 text-xs sm:text-sm font-semibold">
          Nhập mô tả mong muốn và để trí tuệ nhân tạo thiết kế các layer thiệp tự hủy sinh thái gieo mầm.
        </p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column - Control Form */}
        <div className="lg:col-span-5 bg-white border border-warm-border p-6 rounded-3xl shadow-sm text-left flex flex-col gap-5">
          {/* Occasion Option */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black text-brand-green uppercase tracking-wider">1. Lựa chọn Dịp</label>
            <div className="grid grid-cols-2 gap-2">
              {occasions.map((occ) => (
                <button
                  key={occ.value}
                  onClick={() => setOccasion(occ.value)}
                  className={`px-3 py-2 text-xs rounded-xl border text-left transition-all cursor-pointer font-bold ${
                    occasion === occ.value 
                      ? 'border-brand-green bg-brand-green/10 text-brand-green font-black shadow-sm' 
                      : 'border-warm-border bg-[#FAF7F0]/30 hover:border-brand-green/35 hover:bg-white'
                  }`}
                >
                  {occ.label}
                </button>
              ))}
            </div>
          </div>

          {/* Style Option */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black text-brand-green uppercase tracking-wider">2. Phong cách Thiết Kế</label>
            <div className="grid grid-cols-2 gap-2">
              {styles.map((st) => (
                <button
                  key={st.value}
                  onClick={() => setStyle(st.value)}
                  className={`px-3 py-2 text-xs rounded-xl border text-left transition-all cursor-pointer font-bold ${
                    style === st.value 
                      ? 'border-brand-green bg-brand-green/10 text-brand-green font-black shadow-sm' 
                      : 'border-warm-border bg-[#FAF7F0]/30 hover:border-brand-green/35 hover:bg-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Text content parameter */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-black text-brand-green uppercase tracking-wider">3. Nội Dung Chữ In Lên Thiệp</label>
              <span className="text-[10px] text-dark-charcoal/50 font-bold">Không bắt buộc</span>
            </div>
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="Ví dụ: Save the Date • Khánh Minh & Tường Vy • 28.12.2026. Lễ cưới mộc mạc làm từ giấy hạt mầm."
              rows={3}
              className="w-full text-xs p-3 rounded-xl border border-warm-border focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-[#FAF7F0]/10 font-medium"
            />
          </div>

          {/* Color Palettes */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black text-brand-green uppercase tracking-wider">4. Tông màu ưa thích</label>
            <div className="flex flex-wrap gap-2">
              {quickColors.map((color) => {
                const isSelected = colorPalette.includes(color.hex);
                return (
                  <button
                    key={color.hex}
                    onClick={() => toggleColor(color.hex)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-bold transition-all cursor-pointer ${
                      isSelected 
                        ? 'border-brand-green bg-brand-green/10 text-brand-green shadow-sm' 
                        : 'border-warm-border bg-white hover:border-brand-green/30'
                    }`}
                  >
                    <div className="w-3 h-3 rounded-full border border-warm-border" style={{ backgroundColor: color.hex }} />
                    {color.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Paper Dimensions */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-black text-brand-green uppercase tracking-wider">5. Khổ giấy in mong muốn</label>
            <div className="grid grid-cols-4 gap-2">
              {(['A6', 'A5', 'Square', 'Folded'] as PaperFormat[]).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setPaperFormat(fmt)}
                  className={`py-2 text-xs font-bold rounded-xl border text-center transition-all cursor-pointer ${
                    paperFormat === fmt 
                      ? 'border-brand-green bg-brand-green/10 text-brand-green font-black shadow-sm' 
                      : 'border-warm-border bg-white hover:border-brand-green/30'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Trigger Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full bg-brand-green hover:bg-hover-green disabled:bg-brand-green/60 text-white font-bold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg text-xs sm:text-sm flex items-center justify-center gap-2 mt-2 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                AI đang tính toán bố cục & vẽ vector...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 fill-white/10" />
                Bắt đầu vẽ thiệp AI độc bản
              </>
            )}
          </button>

          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs leading-relaxed font-semibold">
              ⚠️ {errorMsg}
            </div>
          )}
        </div>

        {/* Right Column - Generation Preview Results */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-white border border-warm-border p-4 sm:p-6 rounded-3xl shadow-sm flex flex-col items-center">
            <div className="w-full border-b border-warm-border/50 pb-3 mb-4 flex justify-between items-center text-left">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-dark-charcoal/40 font-bold">Live Stage Preview</span>
                <h4 className="text-xs font-bold text-dark-charcoal">
                  {generatedDesign ? generatedDesign.name : "Thiệp hạt giống AI thiết kế"}
                </h4>
              </div>
              {generatedDesign && (
                <span className="text-[9px] bg-brand-green/10 border border-brand-green/20 text-brand-green px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">
                  Sẵn sàng biên tập
                </span>
              )}
            </div>

            {/* Display Canvas with layers */}
            {generatedDesign ? (
              <div className="w-full max-w-[340px]">
                <CardCanvas
                  layers={generatedDesign.layers}
                  backgroundColor={generatedDesign.backgroundColor}
                  paperFormat={generatedDesign.paperFormat}
                  isEditor={false}
                />
              </div>
            ) : (
              <div className="w-full max-w-[340px] aspect-[1/1.41] bg-[#FAF7F0]/30 border border-dashed border-warm-border rounded-xl flex flex-col items-center justify-center text-dark-charcoal/45 gap-3 p-8 text-center">
                {isGenerating ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full border-4 border-brand-green/10 border-t-brand-green animate-spin" />
                      <Sparkles className="w-5 h-5 text-warm-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <p className="text-xs font-bold text-dark-charcoal">Đang phác thảo bằng LLM...</p>
                      <p className="text-[10px] text-dark-charcoal/50 leading-normal max-w-[200px] font-semibold">
                        AI đang sắp xếp bố cục vector, chọn phông chữ và ghim tọa độ để bạn biên tập được như Photoshop.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center text-brand-green">
                      <Layers className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-bold text-dark-charcoal">Mẫu thiệp AI trống</p>
                      <p className="text-[10px] text-dark-charcoal/50 max-w-[240px] leading-relaxed font-semibold">
                        Thiết lập các tiêu chí bên trái và nhấn nút vẽ để AI tự động sắp đặt các dòng chữ, hoạ tiết sinh thái.
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Action edit buttons after AI generates card */}
            {generatedDesign && (
              <div className="w-full mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleEditGenerated}
                  className="flex-1 bg-brand-green hover:bg-hover-green text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow cursor-pointer transition-all"
                >
                  Chỉnh sửa chi tiết mẫu này
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleGenerate}
                  className="bg-[#FAF7F0] hover:bg-warm-border/30 text-dark-charcoal font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 border border-warm-border cursor-pointer transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Vẽ mẫu khác
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Templates library */}
      <section className="mt-16 border-t border-warm-border pt-12 text-left">
        <div className="mb-8 flex flex-col gap-1">
          <h2 className="font-serif font-black text-2xl text-brand-green tracking-tight">Hoặc Bắt Đầu Bằng Thư Viện Mẫu Có Sẵn</h2>
          <p className="text-dark-charcoal/60 text-xs sm:text-sm font-semibold">
            Lựa chọn trực tiếp các thiết kế mẫu từ chuyên gia dưới đây để tùy biến trong editor.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {(templates.defaultTemplates || []).map((tpl: any) => (
            <div
              key={tpl.id}
              className="bg-white border border-warm-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
            >
              <div className="relative aspect-[1/1.2] overflow-hidden bg-[#FAF7F0]/20 border-b border-warm-border">
                <img
                  src={tpl.thumbnail}
                  alt={tpl.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-dark-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                  <button
                    onClick={() => handleUseTemplate(tpl)}
                    className="bg-white text-dark-charcoal font-bold px-4 py-2 rounded-full text-[11px] shadow hover:scale-105 transition-transform flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Sử dụng mẫu này
                  </button>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[8px] font-mono font-bold bg-brand-green/10 text-brand-green border border-brand-green/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {tpl.category}
                  </span>
                  <h4 className="font-serif font-bold text-dark-charcoal text-xs mt-2 truncate">{tpl.name}</h4>
                </div>
                <button
                  onClick={() => handleUseTemplate(tpl)}
                  className="mt-4 text-[10px] font-bold text-brand-green hover:text-hover-green flex items-center gap-1 self-start cursor-pointer transition-all"
                >
                  Chọn biên tập
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
