"use client";
import React, { useState } from 'react';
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

  const seedOptions = [
    { value: 'wildflowers', label: 'Hoa dại (Wildflowers)', color: '#F4A6A0', icon: Flower, desc: 'Nở ra những khóm cúc dại, hoa cánh bướm nhiều sắc màu.' },
    { value: 'herbs', label: 'Thảo mộc (Herbs)', color: '#8BC34A', icon: Sprout, desc: 'Mọc lên rau húng quế, cỏ xạ hương, mùi tây thơm mát.' },
    { value: 'lavender', label: 'Oải hương (Lavender)', color: '#B57EDC', icon: Flower, desc: 'Mọc bụi oải hương tím ngát, hương thơm dịu thư giãn.' },
    { value: 'marigold', label: 'Cúc vạn thọ (Marigold)', color: '#FFB001', icon: Flower, desc: 'Cho ra những đóa cúc vạn thọ vàng ươm rực rỡ nắng mai.' },
    { value: 'mustard', label: 'Cây cải (Mustard)', color: '#2E7D32', icon: Sprout, desc: 'Đâm chồi những mầm cải xanh rờn, mọng nước và tươi tắn.' },
    { value: 'microgreens', label: 'Rau mầm (Microgreens)', color: '#4CAF50', icon: Sprout, desc: 'Nảy mầm nhanh chóng thành những thảm mầm xanh giàu dinh dưỡng.' },
    { value: 'chili', label: 'Ớt chỉ thiên (Chili)', color: '#E53935', icon: Flower, desc: 'Mọc lên những cây ớt nhỏ nhỏ xinh xinh với những trái ớt đỏ rực.' }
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
        // Tự động chuyển sang bước nảy mầm sau khi tưới đủ
        setTimeout(() => {
          handleNextStep();
        }, 1200);
      }
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-dark-charcoal/60 backdrop-blur-md flex items-center justify-center z-50 p-4 select-none font-sans">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#FAF7F0] border border-warm-border max-w-lg w-full rounded-[32px] overflow-hidden shadow-2xl relative flex flex-col min-h-[520px]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white border border-warm-border rounded-full text-dark-charcoal/70 transition-all cursor-pointer z-10"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Top Progress bar */}
          <div className="w-full bg-warm-border/30 h-1.5 flex">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex-1 h-full transition-all duration-300 ${
                  step >= s ? 'bg-brand-green' : 'bg-transparent'
                }`}
              />
            ))}
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between text-left">
            {/* Step 1: Lựa chọn loại hạt giống */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-4 flex-1 justify-center"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono font-bold bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-full uppercase tracking-wider self-start">
                    Bước 1: Chọn Hạt Mầm
                  </span>
                  <h3 className="font-serif font-black text-2xl text-brand-green">Bạn Muốn Trồng Loài Cây Nào?</h3>
                  <p className="text-xs text-dark-charcoal/60 leading-relaxed font-semibold">
                    Mỗi tấm thiệp chứa hàng trăm hạt giống nhỏ li ti ép giữa các lớp xơ giấy. Hãy chọn loài hoa/thảo mộc yêu thích của bạn.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {seedOptions.map((opt) => {
                    const OptIcon = opt.icon;
                    const isSelected = seedType === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => setSeedType(opt.value)}
                        className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-brand-green bg-brand-green/5 shadow-sm'
                            : 'border-warm-border bg-white hover:bg-warm-beige/30'
                        }`}
                      >
                        <div
                          className="p-2 rounded-xl text-white shrink-0 mt-0.5"
                          style={{ backgroundColor: opt.color }}
                        >
                          <OptIcon className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <h4 className="text-xs font-black text-dark-charcoal">{opt.label}</h4>
                          <p className="text-[10px] text-dark-charcoal/60 leading-normal font-semibold">
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={handleNextStep}
                  className="mt-4 w-full bg-brand-green hover:bg-hover-green text-white font-bold py-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all"
                >
                  Tiến hành xé thiệp gieo hạt
                  <Sparkles className="w-4 h-4 fill-white/10" />
                </button>
              </motion.div>
            )}

            {/* Step 2: Xé thiệp gieo hạt */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-4 flex-1 justify-center"
              >
                <div className="flex flex-col gap-1 text-center items-center">
                  <span className="text-[9px] font-mono font-bold bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-full uppercase tracking-wider self-center">
                    Bước 2: Xé Nhỏ Thiệp
                  </span>
                  <h3 className="font-serif font-black text-2xl text-brand-green mt-1">Xé Nhỏ Thành Từng Mảnh</h3>
                  <p className="text-xs text-dark-charcoal/60 leading-relaxed font-semibold max-w-sm">
                    Để các mầm hạt giống dễ vươn mình ra ngoài, chúng ta xé thiệp thành các mẩu khoảng 2cm và ngâm nước ấm trong 24 giờ.
                  </p>
                </div>

                {/* Animation xé thiệp giả lập */}
                <div className="h-44 w-full flex items-center justify-center relative overflow-hidden bg-white/40 border border-dashed border-warm-border rounded-3xl mt-2">
                  <motion.div
                    className="flex gap-1.5"
                    initial="combined"
                    animate="ripped"
                  >
                    {[1, 2, 3, 4, 5].map((piece) => (
                      <motion.div
                        key={piece}
                        variants={{
                          combined: { y: 0, rotate: 0, opacity: 1 },
                          ripped: {
                            y: [0, -10, 10 + piece * 5],
                            rotate: piece * 12 - 36,
                            scale: 0.9,
                            transition: { delay: 0.2 + piece * 0.1, duration: 0.6, ease: 'easeOut' },
                          },
                        }}
                        className="w-10 h-14 bg-emerald-50 border border-brand-green/30 rounded shadow-sm relative p-1 text-[8px] font-mono text-brand-green/60 overflow-hidden flex flex-col justify-between"
                      >
                        {/* Flecks inside pieces */}
                        <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none" />
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-700/50 absolute top-2 left-3" />
                        <div className="w-1 h-2 rounded-full bg-emerald-700/50 absolute bottom-3 right-2 rotate-45" />
                        <div className="border-t border-brand-green/10 flex-1 pt-1 overflow-hidden truncate">
                          🌱 seed
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>

                <button
                  onClick={handleNextStep}
                  className="mt-4 w-full bg-brand-green hover:bg-hover-green text-white font-bold py-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg transition-all"
                >
                  Đặt vào chậu đất & Tưới nước
                </button>
              </motion.div>
            )}

            {/* Step 3: Ươm mầm và tưới nước */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-4 flex-1 justify-center"
              >
                <div className="flex flex-col gap-1 text-center items-center">
                  <span className="text-[9px] font-mono font-bold bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-full uppercase tracking-wider self-center">
                    Bước 3: Tưới Nước Giữ Ẩm
                  </span>
                  <h3 className="font-serif font-black text-2xl text-brand-green mt-1">Cung Cấp Độ Ẩm Cho Hạt</h3>
                  <p className="text-xs text-dark-charcoal/60 leading-relaxed font-semibold max-w-sm">
                    Phủ các mảnh giấy dưới 1cm lớp đất xốp và tưới nước đều đặn hằng ngày để kích hoạt hạt giống nảy mầm.
                  </p>
                </div>

                {/* Pot simulator */}
                <div className="h-44 w-full flex items-center justify-center relative overflow-hidden bg-white/40 border border-warm-border rounded-3xl mt-2">
                  {/* Soil surface */}
                  <div className="absolute bottom-0 inset-x-0 h-2/5 bg-amber-900/25 border-t border-amber-900/10 flex flex-col justify-center items-center">
                    <span className="text-[9px] text-amber-900/60 font-mono font-bold">LỚP ĐẤT ẤM VÀ XỐP</span>
                  </div>

                  {/* Seed pieces in soil */}
                  <div className="absolute bottom-6 flex gap-2">
                    {[1, 2, 3].map((p) => (
                      <motion.div
                        key={p}
                        animate={{
                          backgroundColor: waterCount > 0 ? '#C2D9C9' : '#ECF5EE',
                          borderColor: waterCount > 0 ? '#2F6844' : '#C2D9C9',
                        }}
                        className="w-8 h-10 border border-dashed rounded relative opacity-85 transition-colors duration-500"
                      >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-800 animate-pulse" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Rain drops animation during watering */}
                  {isWatering && (
                    <div className="absolute inset-x-0 top-0 bottom-12 flex justify-around pointer-events-none">
                      {[1, 2, 3, 4, 5, 6, 7].map((drop) => (
                        <motion.div
                          key={drop}
                          initial={{ y: -20, opacity: 0 }}
                          animate={{ y: 150, opacity: [0, 1, 0] }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.6,
                            delay: drop * 0.08,
                            ease: 'linear',
                          }}
                          className="w-1 h-3.5 bg-sky-400 rounded-full"
                        />
                      ))}
                    </div>
                  )}

                  {/* Germination Progress Info */}
                  <div className="absolute top-4 right-4 bg-white border border-warm-border px-3 py-1 rounded-full shadow-sm text-[10px] font-bold text-dark-charcoal flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-sky-500" />
                    <span>Độ ẩm đất: {waterCount * 33}%</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={triggerWatering}
                    disabled={waterCount >= 3 || isWatering}
                    className="flex-1 bg-sky-500 hover:bg-sky-600 disabled:bg-sky-500/50 text-white font-bold py-3.5 rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
                  >
                    <Droplets className="w-4 h-4 fill-white/10" />
                    {waterCount >= 3 ? 'Đã tưới đủ nước!' : 'Tưới nước ảo (Bấm 3 lần)'}
                  </button>
                  {waterCount >= 3 && (
                    <button
                      onClick={handleNextStep}
                      className="bg-brand-green hover:bg-hover-green text-white font-bold px-5 py-3.5 rounded-2xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-md"
                    >
                      Bỏ qua đợi cây lớn
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 4: Nảy mầm và nở hoa thành quả */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-4 flex-1 justify-center"
              >
                <div className="flex flex-col gap-1 text-center items-center">
                  <span className="text-[9px] font-mono font-bold bg-brand-green/10 text-brand-green px-2.5 py-0.5 rounded-full uppercase tracking-wider self-center flex items-center gap-1">
                    <Sparkles className="w-3 h-3 fill-brand-green/20" />
                    Thành Quả Xanh
                  </span>
                  <h3 className="font-serif font-black text-2xl text-brand-green mt-1">Cây Đã Nảy Mầm Thành Công!</h3>
                  <p className="text-xs text-dark-charcoal/60 leading-relaxed font-semibold max-w-sm">
                    Sau 7 - 10 ngày tưới ẩm, những hạt giống {currentSeed.label} đầu tiên đã vươn mình đâm chồi nở hoa rực rỡ!
                  </p>
                </div>

                {/* Germination plant growth showcase */}
                <div className="h-44 w-full flex items-center justify-center relative overflow-hidden bg-emerald-50/50 border border-brand-green/20 rounded-3xl mt-2 shadow-inner">
                  {/* Floating sparkles */}
                  {[1, 2, 3, 4, 5].map((s) => (
                    <motion.div
                      key={s}
                      initial={{ scale: 0, opacity: 0, y: 100 }}
                      animate={{
                        scale: [0, 1.2, 0],
                        opacity: [0, 0.8, 0],
                        y: [-10, -70 - s * 10],
                        x: [0, Math.sin(s) * 30],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 2 + s * 0.5,
                        delay: s * 0.3,
                      }}
                      className="absolute text-amber-400 pointer-events-none"
                    >
                      <Sparkles className="w-4 h-4 fill-current" />
                    </motion.div>
                  ))}

                  {/* Grown Plants */}
                  <div className="absolute bottom-0 flex gap-10 items-end justify-center w-full">
                    {/* Plant 1 */}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 110 }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      className="w-1.5 bg-emerald-600 rounded-t relative origin-bottom flex flex-col items-center"
                    >
                      {/* Leaf Left */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.4 }}
                        className="w-4 h-2 bg-emerald-500 absolute bottom-12 right-1.5 rounded-l-full rotate-12"
                      />
                      {/* Leaf Right */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.9, duration: 0.4 }}
                        className="w-4 h-2 bg-emerald-500 absolute bottom-20 left-1.5 rounded-r-full -rotate-12"
                      />
                      {/* Bloom Flower */}
                      <motion.div
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 1.3, duration: 0.6, type: 'spring' }}
                        className="absolute -top-3 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ color: currentSeed.color }}
                      >
                        <Flower className="w-8 h-8 fill-current" />
                      </motion.div>
                    </motion.div>

                    {/* Plant 2 (Small Sprout beside) */}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 75 }}
                      transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
                      className="w-1 bg-emerald-600 rounded-t relative origin-bottom flex flex-col items-center"
                    >
                      {/* Sprout wings */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.0 }}
                        className="w-3 h-1.5 bg-emerald-500 absolute -top-1 left-1.5 rounded-r-full -rotate-45"
                      />
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.1 }}
                        className="w-3 h-1.5 bg-emerald-500 absolute -top-1 right-1.5 rounded-l-full rotate-45"
                      />
                    </motion.div>

                    {/* Plant 3 */}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 100 }}
                      transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
                      className="w-1.5 bg-emerald-600 rounded-t relative origin-bottom flex flex-col items-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 }}
                        className="w-3.5 h-2 bg-emerald-500 absolute bottom-16 left-1.5 rounded-r-full -rotate-12"
                      />
                      <motion.div
                        initial={{ scale: 0, rotate: 45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 1.4, duration: 0.5 }}
                        className="absolute -top-2.5 w-6 h-6"
                        style={{ color: currentSeed.color }}
                      >
                        <Flower className="w-6 h-6 fill-current" />
                      </motion.div>
                    </motion.div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleReset}
                    className="flex-1 bg-white hover:bg-warm-beige border border-warm-border text-dark-charcoal font-bold py-3.5 rounded-2xl text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Trồng lại từ đầu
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
    </AnimatePresence>
  );
};
