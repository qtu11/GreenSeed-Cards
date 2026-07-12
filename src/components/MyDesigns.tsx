"use client";
import React, { useState, useEffect } from 'react';
import { Edit3, Trash2, Copy, Plus, Calendar, AlertCircle } from 'lucide-react';
import { CardDesign } from '../types';

interface MyDesignsProps {
  designs: CardDesign[];
  onNavigateToEditor: (id: string) => void;
  onNavigate: (path: string) => void;
  onDeleteDesign: (id: string) => void;
  onSaveDesign: (design: CardDesign) => void;
}

export const MyDesigns: React.FC<MyDesignsProps> = ({
  designs,
  onNavigateToEditor,
  onNavigate,
  onDeleteDesign,
  onSaveDesign,
}) => {
  const [localDesigns, setLocalDesigns] = useState<CardDesign[]>(designs);

  useEffect(() => {
    setLocalDesigns(designs);
  }, [designs]);

  const handleDuplicate = (d: CardDesign) => {
    const duplicated: CardDesign = {
      ...JSON.parse(JSON.stringify(d)), // deep copy
      id: "design-" + Math.random().toString(36).substr(2, 9),
      name: `${d.name} (Bản sao)`,
      createdAt: new Date().toISOString()
    };
    onSaveDesign(duplicated);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 select-none text-left">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-serif font-black text-3xl text-brand-green tracking-tight">Sáng Tạo Của Tôi</h1>
          <p className="text-dark-charcoal/60 text-xs sm:text-sm font-semibold">
            Danh sách tất cả các bản thiết kế, bản vẽ nháp hoặc thiệp sinh nhật gieo mầm bạn đã lưu.
          </p>
        </div>
        <button
          onClick={() => onNavigate('dashboard')}
          className="bg-brand-green hover:bg-hover-green text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Thiết kế thiệp mới
        </button>
      </div>

      {localDesigns.length === 0 ? (
        <div className="bg-white border border-warm-border rounded-3xl p-12 text-center text-dark-charcoal/40 max-w-md mx-auto flex flex-col items-center gap-3">
          <AlertCircle className="w-12 h-12 text-brand-green" />
          <div>
            <p className="text-sm font-black text-dark-charcoal">Chưa có thiết kế nào</p>
            <p className="text-xs text-dark-charcoal/50 mt-1 max-w-[260px] leading-relaxed font-semibold">
              Bạn chưa có bản vẽ thiệp nào được lưu. Hãy sử dụng công cụ thiết kế AI để phác thảo tác phẩm đầu tiên!
            </p>
          </div>
          <button
            onClick={() => onNavigate('dashboard')}
            className="mt-4 bg-brand-green hover:bg-hover-green text-white px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
          >
            Sáng tạo cùng AI ngay
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {localDesigns.map((d) => (
            <div
              key={d.id}
              className="bg-white border border-warm-border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
            >
              {/* Card visual rendering preview */}
              <div 
                className="relative aspect-[1/1.25] flex items-center justify-center p-4 border-b border-warm-border cursor-pointer overflow-hidden"
                style={{ backgroundColor: d.backgroundColor || '#FAF7F0' }}
                onClick={() => onNavigateToEditor(d.id)}
              >
                {/* Seed texture preview */}
                <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />

                <div className="w-full h-full border border-dashed border-warm-border/50 rounded-md flex flex-col items-center justify-center p-3 text-center bg-white/40">
                  <span className="text-[8px] font-mono font-black tracking-widest text-brand-green uppercase block mb-1">
                    {d.paperFormat}
                  </span>
                  {/* Pull first few text lines to make preview realistic */}
                  <h4 className="text-[11px] font-bold text-dark-charcoal line-clamp-2 leading-snug">
                    {d.layers.find(l => l.type === 'text')?.content || 'Thiệp hạt giống'}
                  </h4>
                  <span className="text-[8px] text-dark-charcoal/50 block mt-2 font-mono font-bold">
                    {d.layers.length} Layers
                  </span>
                </div>

                {/* Quick actions hover overlay */}
                <div className="absolute inset-0 bg-dark-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-10 p-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigateToEditor(d.id);
                    }}
                    className="p-2 bg-white text-dark-charcoal rounded-full hover:scale-105 transition-transform cursor-pointer"
                    title="Chỉnh sửa chi tiết"
                  >
                    <Edit3 className="w-4 h-4 text-brand-green" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDuplicate(d);
                    }}
                    className="p-2 bg-white text-dark-charcoal rounded-full hover:scale-105 transition-transform cursor-pointer"
                    title="Nhân bản thiết kế"
                  >
                    <Copy className="w-4 h-4 text-warm-gold" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if(confirm('Bạn có thực sự muốn xóa vĩnh viễn thiết kế này?')) onDeleteDesign(d.id);
                    }}
                    className="p-2 bg-white text-dark-charcoal rounded-full hover:bg-rose-50 hover:scale-105 transition-transform cursor-pointer"
                    title="Xóa thiết kế"
                  >
                    <Trash2 className="w-4 h-4 text-rose-600" />
                  </button>
                </div>
              </div>

              {/* Card Meta details */}
              <div className="p-4 text-left flex-1 flex flex-col justify-between bg-[#FAF7F0]/25">
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif font-bold text-dark-charcoal text-xs truncate leading-tight">
                    {d.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[9px] text-dark-charcoal/50 font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Đã lưu: {new Date(d.createdAt).toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigateToEditor(d.id)}
                  className="mt-3 w-full py-2 border border-warm-border hover:border-brand-green hover:bg-white text-[10px] font-bold text-dark-charcoal/80 hover:text-brand-green rounded-xl transition-all text-center cursor-pointer"
                >
                  Mở Trình Biên Tập
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
