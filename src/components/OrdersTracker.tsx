"use client";
import React, { useState, useEffect } from 'react';
import { Package, MapPin, RefreshCw, ShoppingBag } from 'lucide-react';
import { Order } from '../types';

interface OrdersTrackerProps {
  onNavigate: (path: string) => void;
}

export const OrdersTracker: React.FC<OrdersTrackerProps> = ({ onNavigate }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusStep = (status: Order['trackingStatus']) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Printing': return 2;
      case 'Shipping': return 3;
      case 'Delivered': return 4;
      default: return 1;
    }
  };

  const stepsList = [
    { label: 'Đang xử lý', desc: 'Duyệt file in' },
    { label: 'Đang in ấn', desc: 'Ép hạt mầm' },
    { label: 'Đang giao', desc: 'Vận chuyển nhanh' },
    { label: 'Đã giao', desc: 'Hoàn tất' }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 select-none text-left">
      {/* Title */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-serif font-black text-3xl text-brand-green tracking-tight">Theo Dõi Đơn Hàng</h1>
          <p className="text-dark-charcoal/60 text-xs sm:text-sm font-semibold">
            Cập nhật thời gian thực về hành trình in ấn hạt giống và vận chuyển bưu tá đến tay bạn.
          </p>
        </div>
        <button
          onClick={fetchOrders}
          className="p-2.5 border border-warm-border rounded-xl hover:bg-warm-beige text-dark-charcoal/70 transition-all cursor-pointer bg-white"
          title="Tải lại đơn hàng"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-brand-green/10 border-t-brand-green rounded-full animate-spin" />
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-warm-border rounded-3xl p-12 text-center text-dark-charcoal/40 max-w-md mx-auto flex flex-col items-center gap-3">
          <Package className="w-12 h-12 text-brand-green" />
          <div>
            <p className="text-sm font-black text-dark-charcoal">Chưa có đơn hàng nào</p>
            <p className="text-xs text-dark-charcoal/50 mt-1 max-w-[240px] leading-relaxed font-semibold">
              Bạn chưa tiến hành đặt in thiệp vật lý nào trên hệ thống Greenseed. Hãy thiết kế và checkout!
            </p>
          </div>
          <button
            onClick={() => onNavigate('dashboard')}
            className="mt-4 bg-brand-green hover:bg-hover-green text-white px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer transition-all"
          >
            Tạo đơn in đầu tiên
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {orders.map((order) => {
            const currentStep = getStatusStep(order.trackingStatus);

            return (
              <div
                key={order.id}
                className="bg-white border border-warm-border rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col gap-5"
              >
                {/* Order Top Meta block */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-warm-border/40 pb-3">
                  <div>
                    <span className="text-[10px] text-dark-charcoal/40 font-mono tracking-wider font-bold">MÃ ĐƠN HÀNG</span>
                    <h3 className="font-mono font-black text-sm text-dark-charcoal mt-0.5">{order.id}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-dark-charcoal/70">
                    <span>
                      Ngày đặt: {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                    <span className="bg-brand-green/10 border border-brand-green/20 text-brand-green px-2.5 py-0.5 rounded-full text-[10px] font-black">
                      ĐÃ THANH TOÁN
                    </span>
                  </div>
                </div>

                {/* Vertical/Horizontal step tracker timeline */}
                <div className="w-full py-4 px-2">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-2 relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden md:block absolute top-[14px] left-[10%] right-[10%] h-1 bg-[#FAF7F0] -z-10" />
                    <div 
                      className="hidden md:block absolute top-[14px] left-[10%] h-1 bg-brand-green -z-10 transition-all duration-500"
                      style={{ width: `${(currentStep - 1) * 26.6}%` }}
                    />

                    {stepsList.map((step, idx) => {
                      const stepNum = idx + 1;
                      const isCompleted = currentStep >= stepNum;
                      const isCurrent = currentStep === stepNum;

                      return (
                        <div
                          key={idx}
                          className="flex flex-row md:flex-col items-center gap-3 md:gap-2 w-full md:w-auto text-left md:text-center"
                        >
                          {/* Dot Circle */}
                          <div
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-sans font-black text-xs shrink-0 transition-all duration-300 ${
                              isCompleted
                                ? 'bg-brand-green border-brand-green text-white'
                                : 'bg-white border-warm-border text-dark-charcoal/40'
                            } ${isCurrent ? 'ring-4 ring-brand-green/20 animate-pulse' : ''}`}
                          >
                            {isCompleted ? '✓' : stepNum}
                          </div>

                          <div className="flex flex-col md:items-center">
                            <span className={`text-xs font-black leading-none ${isCompleted ? 'text-brand-green' : 'text-dark-charcoal/40'}`}>
                              {step.label}
                            </span>
                            <span className="text-[10px] text-dark-charcoal/50 mt-1 font-bold">{step.desc}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Receipt invoice item summary */}
                <div className="bg-[#FAF7F0]/35 border border-warm-border rounded-2xl p-4 flex flex-col md:flex-row justify-between gap-4 text-xs font-semibold">
                  <div className="flex-1 flex flex-col gap-2">
                    <p className="font-serif font-black text-sm text-brand-green flex items-center gap-1.5">
                      <ShoppingBag className="w-4 h-4 text-brand-green" />
                      {order.designName}
                    </p>
                    <p className="text-dark-charcoal/70">Số lượng: {order.quantity} chiếc • Khổ giấy: {order.paperType.toUpperCase()}</p>
                    <div className="flex items-start gap-1.5 mt-2">
                      <MapPin className="w-4 h-4 text-dark-charcoal/40 shrink-0" />
                      <p className="text-dark-charcoal/60 leading-tight">Giao đến: {order.shippingAddress} (SĐT: {order.userPhone})</p>
                    </div>
                  </div>

                  <div className="border-t md:border-t-0 md:border-l border-warm-border/50 pt-3 md:pt-0 md:pl-5 flex flex-col justify-center gap-1 text-left md:text-right shrink-0 min-w-[150px]">
                    <span className="text-dark-charcoal/50">Tổng thanh toán:</span>
                    <span className="font-mono text-brand-green text-lg font-black">
                      {order.total.toLocaleString('vi-VN')} đ
                    </span>
                    <span className="text-[9px] text-dark-charcoal/40 font-bold">Đã bao gồm bưu điện vận chuyển.</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
