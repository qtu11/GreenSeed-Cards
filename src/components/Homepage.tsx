"use client";
import React, { useState } from 'react';
import { Leaf, Sparkles, Wand2, Sprout, ArrowRight, Layers, CheckCircle2, ChevronRight, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { SeedGerminationSimulator } from './SeedGerminationSimulator';

interface HomepageProps {
  onNavigate?: (path: string) => void;
  onStartDesigning?: () => void;
  onOpenLoginModal?: () => void;
}

export const Homepage: React.FC<HomepageProps> = ({ onNavigate, onStartDesigning, onOpenLoginModal }) => {
  const [isSimOpen, setIsSimOpen] = useState(false);
  
  // 3D Parallax Card Rotate Logic
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isOpened, setIsOpened] = useState(false);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    setRotate({
      x: -y / 15,
      y: x / 15
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const navigateTo = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else if (onStartDesigning) {
      onStartDesigning();
    }
  };

  // Color Swatch Swapper State
  const [selectedPalette, setSelectedPalette] = useState({
    name: 'Sprout Fresh',
    primary: '#2F6844', // Brand green
    accent: '#8BC34A',  // Leaf green
    bg: '#FAF7F0',      // Ivory Cream
    kraft: '#C8A165'
  });

  const colorPalettes = [
    {
      name: 'Sprout Fresh',
      primary: '#2F6844',
      accent: '#8BC34A',
      bg: '#FAF7F0',
      kraft: '#C8A165'
    },
    {
      name: 'Blossom Wedding',
      primary: '#5B3E31',
      accent: '#F4A6A0',
      bg: '#FFFDF9',
      kraft: '#E0B589'
    },
    {
      name: 'Autumn Kraft',
      primary: '#704214',
      accent: '#D4A373',
      bg: '#F4F1EA',
      kraft: '#C8A165'
    },
    {
      name: 'Wildflower Bloom',
      primary: '#1D3557',
      accent: '#E63946',
      bg: '#F6F5F2',
      kraft: '#A8DADC'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Mô tả ý tưởng thiệp',
      desc: 'Mô tả ngắn gọn gu thẩm mỹ bạn hướng tới (ví dụ: Thiệp cưới tối giản mộc mạc phong cách vintage Nhật Bản).'
    },
    {
      num: '02',
      title: 'AI khởi tạo bản vẽ',
      desc: 'Trí tuệ nhân tạo bố cục các layer vector, font chữ và sticker họa tiết một cách có tính toán nghệ thuật.'
    },
    {
      num: '03',
      title: 'Chỉnh sửa tự do',
      desc: 'Tự do xê dịch vị trí các layer, thay màu sắc, font chữ, dán nhãn hoa lá dập nổi một cách mượt mà.'
    },
    {
      num: '04',
      title: 'Đặt in bột giấy hạt giống',
      desc: 'Chọn loại giấy bã mía, hạt mầm yêu thích. Chúng tôi sẽ in bằng mực đậu nành hữu cơ và giao tận tay bạn.'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <div className="w-full bg-[#FAF7F0] min-h-screen text-stone-800 pb-20 relative overflow-hidden select-none">
      {/* Floating leaves in background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-24 h-24 bg-brand-green/5 blur-2xl rounded-full" />
        <div className="absolute top-[40%] right-[10%] w-36 h-36 bg-accent-green/5 blur-3xl rounded-full" />
        <div className="absolute bottom-[20%] left-[15%] w-32 h-32 bg-warm-gold/5 blur-2xl rounded-full" />
        
        {/* Soft wind leaves animation */}
        <div className="absolute top-20 right-[25%] opacity-20 animate-[bounce_4s_infinite]">
          <Leaf className="w-6 h-6 text-brand-green rotate-12" />
        </div>
        <div className="absolute bottom-40 left-[8%] opacity-20 animate-[bounce_6s_infinite_1s]">
          <Sprout className="w-5 h-5 text-accent-green -rotate-45" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Hero Section - Asymmetrical Design */}
        <section className="relative pt-12 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Info Column (7 cols on large) */}
          <motion.div 
            className="lg:col-span-7 flex flex-col gap-8 text-left"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 self-start bg-white/80 backdrop-blur-md border border-stone-200/50 rounded-2xl px-4 py-1.5 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-brand-green animate-pulse" />
              <span className="text-xs font-bold text-stone-700 tracking-wide">
                Nền tảng thiệp hạt giống tích hợp AI thế hệ mới
              </span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="font-serif text-5xl sm:text-6xl lg:text-[72px] tracking-tight leading-[1.05] text-stone-900"
            >
              Thiệp để đọc, <br />
              <span className="italic font-light text-brand-green relative inline-block">
                và để gieo trồng
                <svg className="absolute left-0 bottom-1.5 w-full h-2.5 text-accent-green/40 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,5 Q50,9 100,5" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-xl font-medium"
            >
              Biến đổi lời chúc mừng của bạn thành những đóa hoa dại tươi thắm. Sử dụng AI tạo mẫu độc bản tức thì trên chất liệu giấy sợi mía hạt giống hữu cơ, hòa quyện vẻ đẹp thẩm mỹ nghệ thuật cùng trách nhiệm sinh thái.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                onClick={() => navigateTo('dashboard')}
                className="bg-brand-green hover:bg-hover-green text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 text-sm flex items-center justify-center gap-2.5 cursor-pointer group"
              >
                <Wand2 className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                Bắt đầu thiết kế với AI
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => setIsSimOpen(true)}
                className="bg-[#EAF2EC] hover:bg-[#deebdf] text-[#2F6844] font-bold px-8 py-4 rounded-2xl transition-all duration-300 text-sm flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Sprout className="w-4 h-4 text-brand-green animate-bounce" />
                Gieo hạt ảo 🌱
              </button>

              <button
                onClick={() => navigateTo('dashboard')}
                className="bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 rounded-2xl font-bold px-8 py-4 transition-all duration-300 text-sm flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                Xem thư viện mẫu
              </button>
            </motion.div>

            {/* Statistics */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-8 border-t border-stone-200/60 pt-8 mt-4"
            >
              <div>
                <p className="font-serif font-black text-2xl text-brand-green leading-none">100%</p>
                <p className="text-[11px] text-stone-500 font-bold uppercase tracking-wider mt-1.5">Tự phân hủy hữu cơ</p>
              </div>
              <div>
                <p className="font-serif font-black text-2xl text-brand-green leading-none">Vector AI</p>
                <p className="text-[11px] text-stone-500 font-bold uppercase tracking-wider mt-1.5">Layer thiết kế độc bản</p>
              </div>
              <div>
                <p className="font-serif font-black text-2xl text-brand-green leading-none">15 +</p>
                <p className="text-[11px] text-stone-500 font-bold uppercase tracking-wider mt-1.5">Mẫu hạt giống hoa lá</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Parallax Card (5 cols on large) */}
          <motion.div 
            className="lg:col-span-5 flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-full max-w-[320px] aspect-[1/1.4] perspective-1000 group">
              <div
                className={`w-full h-full relative transition-transform duration-700 preserve-3d cursor-pointer ${
                  isOpened ? 'rotate-y-180' : ''
                }`}
                style={{
                  transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y + (isOpened ? 180 : 0)}deg)`,
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => setIsOpened(!isOpened)}
              >
                {/* Card Front Face */}
                <div 
                  className="absolute inset-0 backface-hidden rounded-2xl border border-stone-200/40 shadow-[0_15px_35px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col p-7 transition-colors"
                  style={{ backgroundColor: selectedPalette.bg }}
                >
                  {/* Grain Overlay */}
                  <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
                  
                  <div className="flex justify-between items-start border-b border-stone-200/40 pb-4">
                    <span className="text-[10px] font-mono tracking-widest font-bold uppercase" style={{ color: selectedPalette.primary }}>
                      SAVE THE DATE
                    </span>
                    <Leaf className="w-4 h-4" style={{ color: selectedPalette.primary }} />
                  </div>

                  <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 border transition-all duration-300"
                      style={{ borderColor: `${selectedPalette.primary}20`, backgroundColor: `${selectedPalette.accent}15` }}
                    >
                      <Sprout className="w-5 h-5" style={{ color: selectedPalette.primary }} />
                    </div>
                    <h3 
                      className="font-serif text-3xl leading-tight font-normal text-stone-900"
                      style={{ color: selectedPalette.primary }}
                    >
                      Khánh Minh <br />& Tường Vy
                    </h3>
                    <p 
                      className="font-serif text-sm italic mt-3 font-medium opacity-80"
                      style={{ color: selectedPalette.accent }}
                    >
                      Đám cưới sinh thái bền vững
                    </p>
                  </div>

                  <div className="border-t border-stone-200/40 pt-4 flex flex-col items-center text-center">
                    <span className="text-xs font-bold text-stone-700 tracking-wide uppercase">28 THÁNG 12, 2026</span>
                    <span className="text-[10px] text-stone-400 font-semibold tracking-wide mt-1">
                      Nhấp để lật mặt sau →
                    </span>
                  </div>
                </div>

                {/* Card Back Face */}
                <div 
                  className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-stone-200/40 shadow-[0_15px_35px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col p-7 bg-[#FAF7F0] border-l-[6px]"
                  style={{ borderLeftColor: selectedPalette.primary }}
                >
                  <div className="absolute inset-0 bg-noise opacity-[0.04] pointer-events-none" />
                  
                  <div className="flex items-center gap-1.5 border-b border-stone-200/50 pb-4">
                    <Sprout className="w-4 h-4" style={{ color: selectedPalette.primary }} />
                    <span className="text-[10px] font-mono tracking-widest font-bold uppercase" style={{ color: selectedPalette.primary }}>
                      HƯỚNG DẪN GIEO TRỒNG
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-center gap-4 py-4 text-stone-700 text-[13px] text-left">
                    <p className="italic font-serif text-stone-500 leading-relaxed">
                      "Tấm thiệp này mang theo mầm sống xanh. Xin hãy mang ươm mầm để trao thêm sự sống cho trái đất."
                    </p>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-lg bg-stone-200/60 flex items-center justify-center text-[10px] font-mono font-bold text-stone-600 shrink-0 mt-0.5">1</div>
                      <p className="leading-tight font-medium">Xé nhỏ thiệp thành từng mẩu 2cm.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-lg bg-stone-200/60 flex items-center justify-center text-[10px] font-mono font-bold text-stone-600 shrink-0 mt-0.5">2</div>
                      <p className="leading-tight font-medium">Ngâm trong nước ấm ẩm 24 giờ.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-lg bg-stone-200/60 flex items-center justify-center text-[10px] font-mono font-bold text-stone-600 shrink-0 mt-0.5">3</div>
                      <p className="leading-tight font-medium">Phủ dưới lớp đất mỏng 1cm, tưới ẩm nhẹ mỗi ngày.</p>
                    </div>
                  </div>

                  <div className="border-t border-stone-200/40 pt-4 text-center text-[10px] text-stone-400 font-semibold">
                    Cây cải, cúc hoặc rau thơm nảy mầm sau 7 ngày.
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 text-xs text-stone-500 font-bold flex items-center gap-2 bg-white/70 backdrop-blur-md border border-stone-200/50 rounded-2xl px-4 py-2 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
              <span>Di chuột để xoay 3D • Nhấp lật thiệp</span>
            </div>
          </motion.div>
        </section>

        {/* Live Swatch Customizer Section */}
        <section className="border-t border-stone-200/60 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Swatch Selector (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6 text-left">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-green bg-brand-green/5 border border-brand-green/10 px-3 py-1 rounded-full self-start">
                Tương tác trực quan
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight leading-tight">
                Hệ màu Hữu cơ tinh tế
              </h2>
              <p className="text-stone-500 text-sm leading-relaxed font-semibold">
                Bảng sắc độ hữu cơ được lựa chọn tỉ mỉ, mô phỏng chân thực bột màu thực vật nguyên bản. Hãy thử thay đổi hệ màu cho mẫu thiệp của bạn:
              </p>

              <div className="flex flex-col gap-3 mt-2">
                {colorPalettes.map((palette) => {
                  const isSelected = selectedPalette.name === palette.name;
                  return (
                    <button
                      key={palette.name}
                      onClick={() => setSelectedPalette(palette)}
                      className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 text-left cursor-pointer ${
                        isSelected 
                          ? 'border-brand-green bg-white shadow-md shadow-brand-green/5' 
                          : 'border-stone-200 bg-white/40 hover:bg-white hover:border-stone-300'
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-bold text-stone-850">{palette.name}</span>
                        <span className="text-[10px] text-stone-400 font-mono font-bold uppercase">Màu chính: {palette.primary}</span>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-6 h-6 rounded-xl border border-stone-250/50 shadow-sm" style={{ backgroundColor: palette.primary }} />
                        <div className="w-6 h-6 rounded-xl border border-stone-250/50 shadow-sm" style={{ backgroundColor: palette.accent }} />
                        <div className="w-6 h-6 rounded-xl border border-stone-250/50 shadow-sm" style={{ backgroundColor: palette.bg }} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Showcase details (7 cols) */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div 
                className="w-full max-w-[340px] aspect-[1/1.4] rounded-2xl border border-stone-200/50 shadow-xl p-6 flex flex-col transition-all duration-700 bg-white"
                style={{ backgroundColor: selectedPalette.bg }}
              >
                <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
                <div className="flex justify-between items-center text-[10px] font-mono tracking-wider border-b border-stone-200/30 pb-3">
                  <span style={{ color: selectedPalette.primary }} className="font-bold">Eco Wedding Card</span>
                  <Leaf className="w-4 h-4" style={{ color: selectedPalette.accent }} />
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <div 
                    className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4 border transition-all duration-500"
                    style={{ borderColor: `${selectedPalette.primary}30`, backgroundColor: `${selectedPalette.accent}15` }}
                  >
                    <Sprout className="w-5 h-5 animate-pulse" style={{ color: selectedPalette.primary }} />
                  </div>
                  <h4 className="font-serif text-2xl font-light leading-tight" style={{ color: selectedPalette.primary }}>
                    The Sprout Wedding
                  </h4>
                  <p className="text-xs mt-2 font-medium opacity-80" style={{ color: selectedPalette.accent }}>
                    100% plantable wildflower paper
                  </p>
                  <div 
                    className="mt-6 px-4 py-1.5 rounded-xl text-[10px] font-bold tracking-wider uppercase transition-all duration-500"
                    style={{ backgroundColor: selectedPalette.primary, color: selectedPalette.bg }}
                  >
                    Save The Date
                  </div>
                </div>
                <div className="border-t border-stone-200/30 pt-3 text-center text-[9px] text-stone-400 font-semibold leading-relaxed">
                  Được in bằng mực đậu nành hữu cơ thân thiện trên nền giấy hạt giống bã mía tự nhiên.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Concept Cards Section */}
        <section className="py-20 border-t border-stone-200/60">
          <div className="text-center max-w-xl mx-auto mb-16 flex flex-col items-center gap-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-green bg-brand-green/5 border border-brand-green/10 px-3 py-1 rounded-full">
              Giá trị cốt lõi
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
              Sứ mệnh của tấm thiệp gieo hạt
            </h2>
            <p className="text-stone-500 text-sm font-semibold">
              Mỗi sản phẩm trao đi đại diện cho phong cách thiết kế độc bản hòa quyện cùng giải pháp phát triển bền vững tốt đẹp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div 
              className="bg-white/60 backdrop-blur-sm border border-stone-200/60 p-8 rounded-2xl flex flex-col gap-5 text-left shadow-sm hover:shadow-md transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-brand-green/10 border border-brand-green/20 flex items-center justify-center text-brand-green shrink-0">
                <Wand2 className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-stone-950">1. Sáng tạo tối giản cùng AI</h3>
              <p className="text-stone-600 text-sm leading-relaxed font-semibold">
                Khởi tạo bộ bố cục vector chỉ từ vài dòng mô tả. Trí tuệ nhân tạo sẽ tự sắp xếp text, họa tiết tinh tế, mang lại tác phẩm độc quyền không trùng lặp.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              className="bg-white/60 backdrop-blur-sm border border-stone-200/60 p-8 rounded-2xl flex flex-col gap-5 text-left shadow-sm hover:shadow-md transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-warm-gold/10 border border-warm-gold/20 flex items-center justify-center text-warm-gold shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-stone-950">2. Biên tập trực quan như Canva</h3>
              <p className="text-stone-600 text-sm leading-relaxed font-semibold">
                Các họa tiết, văn bản được phân tách thành từng lớp (layer) riêng biệt. Bạn có thể tự do co giãn, xoay, thay phông chữ và đổi sắc độ cực kỳ dễ dàng.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              className="bg-white/60 backdrop-blur-sm border border-stone-200/60 p-8 rounded-2xl flex flex-col gap-5 text-left shadow-sm hover:shadow-md transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-[#EAF2EC] border border-brand-green/20 flex items-center justify-center text-brand-green shrink-0">
                <Leaf className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl text-stone-950">3. Khởi tạo mầm sống</h3>
              <p className="text-stone-600 text-sm leading-relaxed font-semibold">
                Chất liệu giấy chứa hạt hoa dại, cải hay lavender được dệt ép thủ công. Sau khi sử dụng, thiệp tự biến mất trong lòng đất nhường chỗ cho hoa lá khoe sắc.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Timeline Process Redesign (Vertical/Horizontal timeline combination) */}
        <section className="py-20 border-t border-stone-200/60">
          <div className="text-center max-w-xl mx-auto mb-16 flex flex-col items-center gap-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-green bg-brand-green/5 border border-brand-green/10 px-3 py-1 rounded-full">
              Quy trình Eco-Craft
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
              Hành trình chế tác giấy bã mía gieo hạt
            </h2>
            <p className="text-stone-500 text-sm font-semibold">
              Tái sinh phế phẩm nông nghiệp thành những tác phẩm chứa đựng sự sống hữu cơ lành mạnh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Thu gom xơ bã mía', desc: 'Bã mía thô được gom lại từ các nhà máy đường địa phương, giảm thiểu việc đốt thải nông nghiệp gây khí nhà kính.' },
              { num: '02', title: 'Xử lý cơ học sinh học', desc: 'Làm sạch và nghiền nhỏ xơ sợi bằng enzym hữu cơ nhẹ nhàng, bảo toàn cấu trúc tự nhiên không hóa chất.' },
              { num: '03', title: 'Ủ bột giấy không tẩy', desc: 'Giữ nguyên tông màu vàng kem thô mộc của cellulose xơ tự nhiên, không sử dụng bột tẩy trắng Clo.' },
              { num: '04', title: 'Gieo hạt mầm ẩm', desc: 'Trộn đều các hạt giống thảo mộc, hoa dại sạch vào bột giấy mía đã nguội để giữ nguyên hoạt tính sinh học mầm.' },
              { num: '05', title: 'Ép lưới & sấy gió', desc: 'Dàn bột giấy mịn trên các lưới thủ công, ép bớt nước rồi sấy khô tự nhiên bằng luồng khí mát ấm dịu nhẹ.' },
              { num: '06', title: 'In ấn mực hữu cơ', desc: 'In các vector màu sắc của bạn trực tiếp bằng mực đậu nành hữu cơ, không chứa dung môi độc hại.' }
            ].map((p, idx) => (
              <div key={idx} className="bg-white border border-stone-200/50 p-6 rounded-2xl flex flex-col gap-4 text-left shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-stone-50 rounded-bl-[100px] -z-10 group-hover:bg-brand-green/5 transition-colors" />
                <div className="w-8 h-8 rounded-xl bg-brand-green text-white font-mono font-bold flex items-center justify-center text-xs">
                  {p.num}
                </div>
                <h3 className="font-serif text-lg text-stone-950 font-normal mt-2">{p.title}</h3>
                <p className="text-stone-500 text-xs leading-relaxed font-semibold">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Formats Section */}
        <section className="py-20 border-t border-stone-200/60">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div className="flex flex-col gap-2 text-left">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-green bg-brand-green/5 border border-brand-green/10 px-3 py-1 rounded-full self-start">
                Kích cỡ đa dạng
              </span>
              <h2 className="font-serif text-3xl text-stone-900 tracking-tight">
                Các khổ thiệp thông dụng
              </h2>
              <p className="text-stone-500 text-sm font-semibold max-w-md">
                Tự do lựa chọn tỷ lệ khổ in phù hợp nhất cho lời nhắn gửi tâm sự của bạn.
              </p>
            </div>
            
            <button
              onClick={() => navigateTo('dashboard')}
              className="bg-white hover:bg-stone-50 text-brand-green border border-brand-green/20 hover:border-brand-green px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-sm"
            >
              Xem tất cả khổ thiệp
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Khổ A6 dọc', size: '105 x 148 mm', tag: 'Phổ biến nhất', desc: 'Thích hợp thiệp mừng, cảm ơn gửi kèm hộp quà.' },
              { name: 'Khổ A5 đứng', size: '148 x 210 mm', tag: 'Trang trọng', desc: 'Phù hợp thư tay dài cảm ơn đối tác doanh nghiệp.' },
              { name: 'Khổ Vuông', size: '150 x 150 mm', tag: 'Sáng tạo', desc: 'Thiệp mời sự kiện, thiệp sinh nhật cá tính trẻ trung.' },
              { name: 'Khổ Gấp ngang', size: '210 x 148 mm', tag: 'Kín đáo', desc: 'Mẫu thiệp chúc mừng mở đôi truyền thống tinh tế.' }
            ].map((f, idx) => (
              <div key={idx} className="flex flex-col gap-4 group cursor-pointer" onClick={() => navigateTo('dashboard')}>
                <div className="aspect-[1/1.3] bg-white border border-stone-200/60 rounded-2xl flex items-center justify-center p-6 group-hover:border-brand-green transition-all shadow-sm">
                  <div className="w-full h-full border border-dashed border-stone-200/80 rounded-xl flex flex-col items-center justify-center font-mono text-[11px] text-stone-500 gap-1 bg-[#FAF7F0]/30">
                    <span className="font-bold text-stone-800">{f.name}</span>
                    <span>{f.size}</span>
                    <span className="mt-4 text-[9px] bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-lg font-bold uppercase tracking-wider">{f.tag}</span>
                  </div>
                </div>
                <div className="text-left px-2">
                  <h4 className="text-xs font-bold text-stone-800">{f.name}</h4>
                  <p className="text-[11px] text-stone-400 font-semibold leading-relaxed mt-1">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Eco Storytelling Section (Full Width Accent) */}
        <section className="my-20 bg-brand-green rounded-3xl text-white p-8 md:p-16 relative overflow-hidden text-left shadow-lg">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent-green/10 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-3xl flex flex-col items-start gap-6 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-accent-green">
              <Leaf className="w-6 h-6" />
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[45px] tracking-tight leading-tight">
              Mỗi chiếc thiệp gửi đi là một mầm xanh gieo xuống đất
            </h2>

            <p className="text-stone-200 text-sm sm:text-base leading-relaxed font-light">
              Mỗi năm, hàng triệu tấm thiệp cưới và chúc mừng thông thường bị chôn lấp vứt bỏ vô ích. Greenseed Cards sử dụng bông cotton tái chế thô và xơ mía dệt nén không hóa chất tẩy rửa. Chúng phân hủy hoàn toàn tự nhiên và nảy mầm thành khóm hoa cỏ sau 7 ngày chăm sóc.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mt-6">
              <div className="bg-white/10 border border-white/20 p-4 rounded-2xl flex flex-col gap-1.5">
                <span className="text-xs font-bold text-accent-green">Wildflowers</span>
                <span className="text-[11px] text-stone-200 leading-normal font-semibold">Tạo thảm cỏ hoa dại bản địa thu hút ong bướm thụ phấn.</span>
              </div>
              <div className="bg-white/10 border border-white/20 p-4 rounded-2xl flex flex-col gap-1.5">
                <span className="text-xs font-bold text-accent-green">Rau thơm hữu cơ</span>
                <span className="text-[11px] text-stone-200 leading-normal font-semibold">Ươm hạt cải hoặc húng quế sạch dùng ngay cho bếp nhà.</span>
              </div>
              <div className="bg-white/10 border border-white/20 p-4 rounded-2xl flex flex-col gap-1.5">
                <span className="text-xs font-bold text-accent-green">Mực in đậu nành</span>
                <span className="text-[11px] text-stone-200 leading-normal font-semibold">Soy Ink gốc dầu tự nhiên cực kỳ an toàn cho rễ cây và vi sinh.</span>
              </div>
            </div>

            <button
              onClick={() => navigateTo('dashboard')}
              className="bg-white hover:bg-stone-50 text-brand-green font-serif font-black px-8 py-4 rounded-2xl transition-all duration-300 shadow-md text-sm mt-8 cursor-pointer"
            >
              Thiết kế mẫu thiệp xanh đầu tiên
            </button>
          </div>
        </section>

        {/* Editorial Testimonials Section */}
        <section className="py-20 border-t border-stone-200/60">
          <div className="text-center max-w-xl mx-auto mb-16 flex flex-col items-center gap-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-green bg-brand-green/5 border border-brand-green/10 px-3 py-1 rounded-full">
              Khách hàng chia sẻ
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
              Lựa chọn của lối sống bền vững
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Chúng mình dùng thiệp cưới Greenseed cho tiệc cưới sân vườn ở Đà Lạt. Khách khứa đều vô cùng thích thú, ai cũng thi nhau trồng hạt và khoe ảnh mầm hoa nhỏ nảy mầm sau 10 ngày. Rất hạnh phúc!",
                author: "Thùy Linh & Quốc Khánh",
                role: "Cô dâu & Chú rể",
                avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60"
              },
              {
                text: "Là thương hiệu mỹ phẩm eco, chúng tôi đặt 500 thiệp cảm ơn bằng giấy bã mía hạt cải kèm mỗi đơn hàng. Khách hàng đánh giá rất cao tinh thần trách nhiệm môi trường của hãng, tăng uy tín thương hiệu rõ rệt.",
                author: "Trần Hoàng Long",
                role: "Founder, GreenTech Mỹ Phẩm",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60"
              },
              {
                text: "Trình editor AI của Greenseed thiết kế cực nhàn, đổi font chọn hoa dệt dập nổi rất mượt. Tôi đã thiết kế thiệp và in 200 thiệp hạt giống cúc vạn thọ chúc mừng sinh nhật các em học sinh tiểu học của mình.",
                author: "Nguyễn Mai Phương",
                role: "Giáo viên Tiểu học (Hà Nội)",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60"
              }
            ].map((t, idx) => (
              <div key={idx} className="bg-white border border-stone-200/50 p-8 rounded-2xl flex flex-col justify-between text-left shadow-sm hover:shadow-md transition-all duration-300 relative">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-stone-100/80 -z-10" />
                <p className="text-stone-600 text-[13px] leading-relaxed font-semibold italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3.5 mt-8 border-t border-stone-150 pt-5">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="w-10 h-10 rounded-full object-cover border border-stone-200 shadow-sm"
                  />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-stone-850">{t.author}</span>
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider mt-0.5">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer minimal */}
      <footer className="border-t border-stone-200/60 max-w-7xl mx-auto px-6 pt-16 text-stone-550 text-xs text-left bg-transparent">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-stone-200/50">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-green/5 flex items-center justify-center border border-brand-green/10">
                <Leaf className="w-4.5 h-4.5 text-brand-green" />
              </div>
              <span className="font-serif font-bold text-stone-900 text-lg leading-none">Greenseed</span>
            </div>
            <p className="text-stone-500 leading-relaxed text-[11px] font-semibold">
              Khởi sinh mầm sống tốt lành từ thiệp giấy tái dệt tự phân hủy hữu cơ. Bố cục nghệ thuật tối giản tích hợp AI.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-stone-800 mb-4 text-[11px] uppercase tracking-wider">Khám phá</h4>
            <ul className="flex flex-col gap-3 font-bold text-stone-500 text-[11px]">
              <li><button onClick={() => navigateTo('dashboard')} className="hover:text-brand-green text-left cursor-pointer transition-colors">Thiết kế AI</button></li>
              <li><button onClick={() => navigateTo('dashboard')} className="hover:text-brand-green text-left cursor-pointer transition-colors">Thư viện thiệp cưới</button></li>
              <li><button onClick={() => navigateTo('mydesigns')} className="hover:text-brand-green text-left cursor-pointer transition-colors">Sáng tạo của tôi</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-stone-800 mb-4 text-[11px] uppercase tracking-wider">Sinh thái</h4>
            <ul className="flex flex-col gap-3 font-bold text-stone-500 text-[11px]">
              <li><button onClick={() => setIsSimOpen(true)} className="hover:text-brand-green text-left cursor-pointer transition-colors">Vườn gieo hạt ảo</button></li>
              <li><a href="#about" className="hover:text-brand-green transition-colors">Chất liệu bã mía</a></li>
              <li><a href="#safe" className="hover:text-brand-green transition-colors">Mực in tự phân hủy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-stone-800 mb-4 text-[11px] uppercase tracking-wider">Liên hệ</h4>
            <p className="text-stone-500 leading-relaxed font-semibold text-[11px]">
              Hà Nội, Việt Nam <br />
              Email: hello@greenseedcards.vn <br />
              Hotline: 098 765 4321
            </p>
          </div>
        </div>

        <div className="py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-stone-400 font-bold">
          <span>© 2026 Greenseed Cards. Bảo tồn sự sống sinh thái Việt Nam.</span>
          <div className="flex gap-6">
            <a href="#terms" className="hover:text-stone-600 transition-colors">Điều khoản dịch vụ</a>
            <a href="#privacy" className="hover:text-stone-600 transition-colors">Chính sách bảo mật</a>
          </div>
        </div>
      </footer>

      {/* Simulator Modal overlay */}
      <SeedGerminationSimulator
        isOpen={isSimOpen}
        onClose={() => setIsSimOpen(false)}
        initialSeedType="wildflowers"
      />
    </div>
  );
};
