"use client";
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sprout, Droplets, Sparkles, RefreshCw, X, Flower, CheckCircle } from 'lucide-react';

interface SimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  initialSeedType?: string;
}

export const SeedGerminationSimulator: React.FC<SimulatorProps> = ({
  isOpen,
  onClose,
  initialSeedType = 'wildflowers',
}) => {
  const [step, setStep] = useState(1);
  const [seedType, setSeedType] = useState(initialSeedType);
  const [waterCount, setWaterCount] = useState(0);
  const [isWatering, setIsWatering] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Sync mounted for SSR portal bypass
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const seedOptions = [
    { value: 'wildflowers', label: 'Hoa dại (Wildflowers)', color: '#F4A6A0', desc: 'Nở ra những đóa cúc dại, hoa cánh bướm rực rỡ sắc màu hoang dã.' },
    { value: 'herbs', label: 'Thảo mộc (Herbs)', color: '#8BC34A', desc: 'Mọc lên lá húng quế mọng nước, mùi tây thơm và cỏ xạ hương hữu dụng.' },
    { value: 'marigold', label: 'Cúc vạn thọ (Marigold)', color: '#FFB001', desc: 'Cho ra những đóa cúc vạn thọ vàng ươm nhiều tầng cánh ngào ngạt hương thơm.' },
    { value: 'lavender', label: 'Oải hương (Lavender)', color: '#B57EDC', desc: 'Phát triển thành những nhành oải hương tím mọc thẳng e ấp thư giãn.' },
    { value: 'mustard', label: 'Cây cải (Mustard)', color: '#F4D03F', desc: 'Mọc lên khóm hoa cải vàng nhỏ xinh tươi tắn đậm chất đồng nội.' },
    { value: 'microgreens', label: 'Rau mầm (Microgreens)', color: '#4CAF50', desc: 'Nảy mầm siêu tốc thành những thảm mầm xanh non tơ mọng nước.' },
    { value: 'chili', label: 'Ớt chỉ thiên (Chili)', color: '#E53935', desc: 'Đâm chồi nhánh ớt chỉ thiên nhỏ nhắn đơm quả đỏ rực kiêu hãnh.' }
  ];

  const currentSeed = seedOptions.find((s) => s.value === seedType) || seedOptions[0];

  const handleNextStep = () => {
    setStep((prev) => prev + 1);
  };

  const handleReset = () => {
    setStep(1);
    setWaterCount(0);
    setIsWatering(false);
  };

  const triggerWatering = () => {
    if (isWatering || waterCount >= 3) return;
    setIsWatering(true);
    setTimeout(() => {
      setIsWatering(false);
      setWaterCount((prev) => prev + 1);
      if (waterCount + 1 === 3) {
        setTimeout(() => {
          handleNextStep();
        }, 1500);
      }
    }, 1000);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999] p-4 select-none font-sans">
          {/* Backdrop blur smooth overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Main Modal Box Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FAF7F0] border border-stone-200/50 max-w-lg w-full rounded-[32px] overflow-hidden shadow-2xl relative flex flex-col min-h-[580px] z-10"
          >
            {/* Elegant Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 bg-white/70 hover:bg-white border border-stone-200/60 rounded-full text-stone-600 hover:text-stone-900 shadow-sm transition-all cursor-pointer z-20"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Premium Top Line Progress Bar */}
            <div className="w-full bg-stone-200/50 h-1.5 flex z-10">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`flex-1 h-full transition-all duration-550 ease-out ${
                    step >= s ? 'bg-brand-green' : 'bg-transparent'
                  }`}
                />
              ))}
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between text-left">
              
              {/* STEP 1: LỰA CHỌN HẠT GIỐNG */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4 flex-1 justify-center"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono font-bold bg-[#EAF2EC] text-brand-green px-3 py-1 rounded-full uppercase tracking-wider self-start">
                      Bước 1: Lựa chọn loài mầm
                    </span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal">Bạn muốn gieo trồng loài cây nào?</h3>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold">
                      Thiệp giấy GreenSeed chứa vô vàn hạt giống hữu cơ nhỏ bé lồng ghép trong các thớ cellulose. Hãy chọn loài mầm chủ tịch muốn ươm lớn:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 max-h-60 overflow-y-auto pr-1">
                    {seedOptions.map((opt) => {
                      const isSelected = seedType === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => setSeedType(opt.value)}
                          className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                            isSelected
                              ? 'border-brand-green bg-white shadow-md shadow-brand-green/5'
                              : 'border-stone-200 bg-white/40 hover:bg-white hover:border-stone-300'
                          }`}
                        >
                          <div
                            className="p-2.5 rounded-xl text-white shrink-0 mt-0.5 shadow-inner"
                            style={{ backgroundColor: opt.color }}
                          >
                            <Sprout className="w-4 h-4" />
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <h4 className="text-xs font-bold text-stone-855">{opt.label}</h4>
                            <p className="text-[10px] text-stone-400 leading-normal font-semibold">
                              {opt.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={handleNextStep}
                    className="mt-4 w-full bg-brand-green hover:bg-hover-green text-white font-bold py-4 rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-350"
                  >
                    Tiến hành xé thiệp gieo hạt
                    <Sparkles className="w-4 h-4 fill-white/10" />
                  </button>
                </motion.div>
              )}

              {/* STEP 2: XÉ NHỎ THIỆP */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4 flex-1 justify-center"
                >
                  <div className="flex flex-col gap-1.5 text-center items-center">
                    <span className="text-[9px] font-mono font-bold bg-[#EAF2EC] text-brand-green px-3 py-1 rounded-full uppercase tracking-wider self-center">
                      Bước 2: Chuẩn bị phôi hạt giống
                    </span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Xé nhỏ thiệp hạt giống</h3>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold max-w-sm">
                      Xé nhỏ thiệp thành từng mẩu khoảng 2cm để phá vỡ các thớ xơ bã mía bó chặt, tạo điều kiện thuận lợi nhất để hạt giống dễ nảy mầm vươn ra.
                    </p>
                  </div>

                  {/* SVG Ripped pieces simulation */}
                  <div className="h-48 w-full flex items-center justify-center relative overflow-hidden bg-white/40 border border-dashed border-stone-200/80 rounded-3xl mt-2 shadow-inner">
                    <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
                    
                    <div className="flex gap-2 relative z-10">
                      {[
                        { d: "M 0 0 L 25 5 L 35 45 L 5 40 Z", rot: -15, yDist: 40 },
                        { d: "M 5 0 L 30 2 L 25 48 L 0 35 Z", rot: 8, yDist: 60 },
                        { d: "M 0 5 L 28 0 L 35 45 L 8 49 Z", rot: -28, yDist: 35 },
                        { d: "M 2 2 L 32 5 L 20 45 L 0 40 Z", rot: 18, yDist: 55 },
                        { d: "M 5 0 L 30 8 L 28 42 L 2 48 Z", rot: -5, yDist: 45 }
                      ].map((piece, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ y: 0, rotate: 0, scale: 0.9, opacity: 1 }}
                          animate={{ 
                            y: piece.yDist, 
                            rotate: piece.rot, 
                            scale: 1,
                            opacity: 1
                          }}
                          transition={{ 
                            delay: 0.3 + idx * 0.1, 
                            duration: 0.8, 
                            type: 'spring', 
                            stiffness: 70 
                          }}
                          className="w-10 h-14 relative cursor-pointer"
                        >
                          <svg className="w-full h-full filter drop-shadow-sm" viewBox="0 0 40 50">
                            {/* Jagged fiber paper scrap */}
                            <path 
                              d={piece.d} 
                              fill="#FAF7F0" 
                              stroke="#C8A165" 
                              strokeWidth="1" 
                              strokeDasharray="1,1"
                            />
                            {/* Tiny dark seeds inside fiber */}
                            <circle cx="15" cy="20" r="1.5" fill="#3D2919" opacity="0.8" />
                            <circle cx="24" cy="32" r="1.2" fill="#5A4027" opacity="0.6" />
                            {/* Tiny sprout leaf starting line */}
                            <path d="M14 20 Q12 18 10 20" stroke="#8BC34A" strokeWidth="0.8" fill="none" />
                          </svg>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleNextStep}
                    className="mt-4 w-full bg-brand-green hover:bg-hover-green text-white font-bold py-4 rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                  >
                    Đặt mảnh giấy vào chậu đất
                  </button>
                </motion.div>
              )}

              {/* STEP 3: ƯƠM MẦM VÀ TƯỚI NƯỚC */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4 flex-1 justify-center"
                >
                  <div className="flex flex-col gap-1.5 text-center items-center">
                    <span className="text-[9px] font-mono font-bold bg-[#EAF2EC] text-brand-green px-3 py-1 rounded-full uppercase tracking-wider self-center">
                      Bước 3: Ươm mầm giữ ẩm
                    </span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Tưới nước giữ độ ẩm đất</h3>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold max-w-sm">
                      Phủ các mẩu giấy hạt giống dưới một lớp đất mỏng 1cm. Tưới nước giữ ẩm đều đặn để lớp cellulose mềm rã, giúp hạt thức giấc và nảy mầm.
                    </p>
                  </div>

                  {/* Detailed Terracotta Pot SVG Simulator */}
                  <div className="h-48 w-full flex items-center justify-center relative overflow-hidden bg-white/40 border border-stone-200/50 rounded-3xl mt-2 shadow-inner">
                    {/* Floating Circular moisture progress ring */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-stone-200 px-3.5 py-1.5 rounded-2xl shadow-sm text-[10px] font-bold text-stone-700 flex items-center gap-2">
                      <svg className="w-5 h-5 -rotate-95" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="16" fill="none" stroke="#E4DDD0" strokeWidth="2.5" />
                        <motion.circle 
                          cx="18" cy="18" r="16" 
                          fill="none" 
                          stroke="#38BDF8" 
                          strokeWidth="2.5" 
                          strokeDasharray="100"
                          animate={{ strokeDashoffset: 100 - (waterCount * 33.3) }}
                          transition={{ duration: 0.4 }}
                        />
                      </svg>
                      <span className="font-mono">Độ ẩm đất: {Math.round(waterCount * 33.3)}%</span>
                    </div>

                    {/* Raindrops animations */}
                    <AnimatePresence>
                      {isWatering && (
                        <div className="absolute inset-x-0 top-0 bottom-16 flex justify-around pointer-events-none z-10">
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((drop) => (
                            <motion.div
                              key={drop}
                              initial={{ y: -20, opacity: 0, scale: 0.7 }}
                              animate={{ y: 130, opacity: [0, 1, 0], scale: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{
                                repeat: Infinity,
                                duration: 0.55,
                                delay: drop * 0.06,
                                ease: 'linear',
                              }}
                              className="w-[1.5px] h-4 bg-sky-400/90 rounded-full"
                            />
                          ))}
                        </div>
                      )}
                    </AnimatePresence>

                    {/* Terracotta Clay Pot */}
                    <svg className="w-40 h-32 mt-6 overflow-visible" viewBox="0 0 100 80">
                      {/* Dark rich soil layer */}
                      <path d="M 12 25 Q 50 20 88 25 L 82 70 Q 50 74 18 70 Z" fill="#4A3423" />
                      <ellipse cx="50" cy="25" rx="38" ry="4" fill="#3D2718" />

                      {/* Seed scraps partially buried */}
                      <g className="opacity-90">
                        <motion.path 
                          d="M 28 24 L 38 23 L 34 29 Z" 
                          animate={{ fill: waterCount > 0 ? '#BFD3C1' : '#FAF7F0', stroke: waterCount > 0 ? '#2F6844' : '#C8A165' }}
                          strokeWidth="0.5"
                        />
                        <motion.path 
                          d="M 60 25 L 68 22 L 65 28 Z" 
                          animate={{ fill: waterCount > 1 ? '#BFD3C1' : '#FAF7F0', stroke: waterCount > 1 ? '#2F6844' : '#C8A165' }}
                          strokeWidth="0.5"
                        />
                      </g>

                      {/* Ripple ring water loops */}
                      <AnimatePresence>
                        {isWatering && (
                          <motion.ellipse 
                            cx="50" cy="25" rx="30" ry="3.5"
                            fill="none" stroke="#7DD3FC" strokeWidth="1"
                            initial={{ scale: 0.7, opacity: 0 }}
                            animate={{ scale: [0.7, 1.2], opacity: [0, 0.7, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                          />
                        )}
                      </AnimatePresence>

                      {/* Clay Pot Container */}
                      <path d="M 8 20 L 92 20 L 92 24 L 8 24 Z" fill="#D37C50" />
                      <path d="M 12 24 L 88 24 L 78 72 L 22 72 Z" fill="#BF6D43" />
                      <path d="M 12 24 L 50 24 L 22 72 L 22 72 Z" fill="#D37C50" opacity="0.15" />
                      <ellipse cx="50" cy="72" rx="28" ry="2" fill="#2E1B10" opacity="0.2" />
                    </svg>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={triggerWatering}
                      disabled={waterCount >= 3 || isWatering}
                      className="flex-1 bg-sky-500 hover:bg-sky-600 disabled:bg-sky-400/50 text-white font-bold py-4 rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
                    >
                      <Droplets className="w-4 h-4 fill-white/10" />
                      {waterCount >= 3 ? 'Độ ẩm đạt 100%!' : 'Tưới nước ẩm (Bấm 3 lần)'}
                    </button>
                    {waterCount >= 3 && (
                      <button
                        onClick={handleNextStep}
                        className="bg-brand-green hover:bg-hover-green text-white font-bold px-6 py-4 rounded-2xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-md animate-pulse"
                      >
                        Đợi cây nở hoa
                      </button>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: NẢY MẦM THÀCH CÔNG */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4 flex-1 justify-center"
                >
                  <div className="flex flex-col gap-1.5 text-center items-center">
                    <span className="text-[9px] font-mono font-bold bg-[#EAF2EC] text-brand-green px-3 py-1 rounded-full uppercase tracking-wider self-center flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-brand-green animate-pulse" />
                      Thành quả gieo hạt
                    </span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Hạt mầm đã sinh trưởng!</h3>
                    <p className="text-xs text-stone-500 leading-relaxed font-semibold max-w-sm">
                      Tuyệt vời! Sau 7 - 10 ngày tưới ẩm nhẹ nhàng, các hạt giống {currentSeed.label} đầu tiên đã vươn mình đâm chồi đơm bông hoa rực rỡ từ chiếc thiệp cũ!
                    </p>
                  </div>

                  {/* Botanical Growth Canvas Stage */}
                  <div className="h-52 w-full flex items-center justify-center relative overflow-hidden bg-[#EAF2EC]/45 border border-brand-green/20 rounded-3xl mt-2 shadow-inner">
                    {/* Glowing sparkles */}
                    {[1, 2, 3, 4, 5, 6].map((s) => (
                      <motion.div
                        key={s}
                        initial={{ scale: 0, opacity: 0, y: 80 }}
                        animate={{
                          scale: [0, 1.2, 0],
                          opacity: [0, 0.75, 0],
                          y: [80, -20 - s * 12],
                          x: [0, Math.sin(s) * 35],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 2.2 + s * 0.4,
                          delay: s * 0.25,
                        }}
                        className="absolute pointer-events-none"
                        style={{ color: '#FFB001', left: `${25 + s * 10}%` }}
                      >
                        <Sparkles className="w-3.5 h-3.5 fill-current" />
                      </motion.div>
                    ))}

                    {/* SVG Botanical Growing Plant Animation */}
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 200 120">
                      {/* Pot at bottom */}
                      <g transform="translate(68, 86) scale(0.65)">
                        <path d="M 12 25 Q 50 20 88 25 L 82 70 Q 50 74 18 70 Z" fill="#4A3423" />
                        <path d="M 8 20 L 92 20 L 92 24 L 8 24 Z" fill="#D37C50" />
                        <path d="M 12 24 L 88 24 L 78 72 L 22 72 Z" fill="#BF6D43" />
                        <path d="M 12 24 L 50 24 L 22 72 L 22 72 Z" fill="#D37C50" opacity="0.12" />
                      </g>

                      {/* Plant 1: Central flower */}
                      <g className="origin-bottom">
                        <motion.path 
                          d="M 100 100 Q 95 70 100 45" 
                          fill="none" 
                          stroke="#2F6844" 
                          strokeWidth="2.5" 
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.6, ease: 'easeOut' }}
                        />
                        <motion.path 
                          d="M 98 75 Q 85 70 82 62 Q 95 62 98 72" 
                          fill="#8BC34A" 
                          stroke="#2F6844" 
                          strokeWidth="0.8"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.8, duration: 0.5 }}
                          className="origin-[98px_75px]"
                        />
                        <motion.path 
                          d="M 99 60 Q 112 55 116 48 Q 103 48 99 57" 
                          fill="#8BC34A" 
                          stroke="#2F6844" 
                          strokeWidth="0.8"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 1.1, duration: 0.5 }}
                          className="origin-[99px_60px]"
                        />
                        <motion.g
                          initial={{ scale: 0, rotate: -40 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 1.6, duration: 0.8, type: 'spring', stiffness: 90 }}
                          className="origin-[100px_45px]"
                        >
                          <circle cx="100" cy="45" r="4.5" fill="#FAF7F0" stroke="#C8A165" strokeWidth="1" />
                          {[0, 60, 120, 180, 240, 300].map((angle, pIdx) => {
                            const rad = (angle * Math.PI) / 180;
                            const cxVal = 100 + Math.sin(rad) * 6;
                            const cyVal = 45 - Math.cos(rad) * 6;
                            return (
                              <circle 
                                key={pIdx} 
                                cx={cxVal} 
                                cy={cyVal} 
                                r="4.2" 
                                fill={currentSeed.color} 
                                opacity="0.9" 
                              />
                            );
                          })}
                          {seedType === 'marigold' && (
                            <circle cx="100" cy="45" r="7" fill="#E65100" opacity="0.65" />
                          )}
                          {seedType === 'lavender' && (
                            <g transform="translate(0, -6)">
                              <ellipse cx="100" cy="45" rx="3.5" ry="6" fill="#8E24AA" />
                              <ellipse cx="100" cy="38" rx="2.5" ry="4" fill="#B57EDC" />
                            </g>
                          )}
                          {seedType === 'chili' && (
                            <path d="M 100 45 Q 103 52 101 62" fill="none" stroke="#E53935" strokeWidth="4" strokeLinecap="round" />
                          )}
                          <circle cx="100" cy="45" r="2.5" fill="#F4D03F" />
                        </motion.g>
                      </g>

                      {/* Plant 2: Sprout */}
                      <g className="origin-bottom">
                        <motion.path 
                          d="M 85 100 Q 82 82 78 68" 
                          fill="none" 
                          stroke="#2F6844" 
                          strokeWidth="1.8" 
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.4, delay: 0.3 }}
                        />
                        <motion.path 
                          d="M 78 68 Q 72 63 68 66 Q 73 70 78 68" 
                          fill="#8BC34A"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 1.2, duration: 0.4 }}
                          className="origin-[78px_68px]"
                        />
                        <motion.path 
                          d="M 78 68 Q 84 63 88 66 Q 83 70 78 68" 
                          fill="#8BC34A"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 1.3, duration: 0.4 }}
                          className="origin-[78px_68px]"
                        />
                      </g>

                      {/* Plant 3: Right side */}
                      <g className="origin-bottom">
                        <motion.path 
                          d="M 115 100 Q 120 78 122 55" 
                          fill="none" 
                          stroke="#2F6844" 
                          strokeWidth="2" 
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.7, delay: 0.1 }}
                        />
                        <motion.path 
                          d="M 121 72 Q 132 70 134 64 Q 124 64 121 70" 
                          fill="#8BC34A" 
                          stroke="#2F6844" 
                          strokeWidth="0.6"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 1.0 }}
                          className="origin-[121px_72px]"
                        />
                        <motion.g
                          initial={{ scale: 0 }}
                          animate={{ scale: 0.8 }}
                          transition={{ delay: 1.8, duration: 0.7, type: 'spring' }}
                          className="origin-[122px_55px]"
                        >
                          <circle cx="122" cy="55" r="3.5" fill="#FAF7F0" stroke="#C8A165" strokeWidth="0.8" />
                          {[0, 72, 144, 216, 288].map((angle, pIdx) => {
                            const rad = (angle * Math.PI) / 180;
                            const cxVal = 122 + Math.sin(rad) * 4.5;
                            const cyVal = 55 - Math.cos(rad) * 4.5;
                            return (
                              <circle 
                                key={pIdx} 
                                cx={cxVal} 
                                cy={cyVal} 
                                r="3.5" 
                                fill={currentSeed.color} 
                                opacity="0.85" 
                              />
                            );
                          })}
                        </motion.g>
                      </g>
                    </svg>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={handleReset}
                      className="flex-1 bg-white hover:bg-stone-50 border border-stone-200 text-stone-700 font-bold py-3.5 rounded-2xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-sm"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Gieo hạt lại
                    </button>
                    <button
                      onClick={onClose}
                      className="flex-1 bg-brand-green hover:bg-hover-green text-white font-bold py-3.5 rounded-2xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-md"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Tôi đã hiểu, đóng lại
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
