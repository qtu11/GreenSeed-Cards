"use client";
import React, { useState } from 'react';
import { ShoppingBag, CreditCard, User, Phone, MapPin, Truck, CheckCircle, ArrowRight, ShieldCheck, Trash2 } from 'lucide-react';
import { CardDesign, Order } from '../types';

interface CartCheckoutProps {
  cart: { design: CardDesign; quantity: number; paperType: string }[];
  onRemoveFromCart: (index: number) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: Order) => void;
  onNavigate: (path: string) => void;
}

export const CartCheckout: React.FC<CartCheckoutProps> = ({
  cart,
  onRemoveFromCart,
  onClearCart,
  onPlaceOrder,
  onNavigate,
}) => {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'vnpay' | 'stripe'>('momo');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaidSuccess, setIsPaidSuccess] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const seedPrices: Record<string, { label: string; price: number }> = {
    wildflowers: { label: 'Hạt giống Hoa dại (Wildflowers)', price: 15000 },
    herbs: { label: 'Hạt giống Thảo mộc hỗn hợp (Herbs)', price: 18000 },
    lavender: { label: 'Hạt giống Lavender xứ lạnh', price: 20000 },
    marigold: { label: 'Hạt giống Cúc vạn thọ ta', price: 14000 }
  };

  const getSubtotal = () => {
    return cart.reduce((sum, item) => {
      const price = seedPrices[item.paperType]?.price || 15000;
      return sum + (price * item.quantity);
    }, 0);
  };

  const shippingFee = 30000; // Flat fee in VND
  const subtotal = getSubtotal();
  const total = subtotal > 0 ? subtotal + shippingFee : 0;

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!userName || !userEmail || !userPhone || !shippingAddress) {
      alert('Vui lòng hoàn thành đầy đủ thông tin nhận hàng.');
      return;
    }

    setIsProcessing(true);

    // Simulate payment loading screen
    setTimeout(async () => {
      try {
        const primaryCartItem = cart[0]; // For demonstration, map primary design to order
        
        const newOrder: any = {
          userId: 'current-user',
          userName,
          userEmail,
          userPhone,
          designId: primaryCartItem.design.id,
          designName: primaryCartItem.design.name,
          quantity: primaryCartItem.quantity,
          paperType: primaryCartItem.paperType,
          shippingAddress,
          paymentMethod,
          paymentStatus: 'Paid',
          trackingStatus: 'Pending',
          total: total
        };

        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newOrder)
        });

        const data = await res.json();
        if (res.ok && data.success) {
          setCreatedOrder(data.order);
          setIsPaidSuccess(true);
          onClearCart();
        } else {
          throw new Error(data.error || 'Failed to place order.');
        }
      } catch (error) {
        console.error(error);
        alert('Gặp lỗi khi tạo đơn hàng. Vui lòng kiểm tra kết nối mạng.');
      } finally {
        setIsProcessing(false);
      }
    }, 2000);
  };

  if (isPaidSuccess && createdOrder) {
    return (
      <div className="w-full max-w-xl mx-auto px-6 py-12 select-none text-center bg-white border border-warm-border rounded-3xl shadow-sm my-10">
        <div className="w-16 h-16 bg-brand-green/10 border border-brand-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-brand-green" />
        </div>

        <h2 className="font-serif font-black text-3xl text-brand-green tracking-tight mb-2">Thanh Toán Thành Công!</h2>
        <p className="text-dark-charcoal/60 text-xs sm:text-sm mb-6 max-w-sm mx-auto leading-relaxed font-semibold">
          Đơn hàng <span className="font-mono font-black text-dark-charcoal">{createdOrder.id}</span> của bạn đã được thanh toán qua cổng điện tử {paymentMethod.toUpperCase()} và chuyển về xưởng in hạt mầm.
        </p>

        <div className="bg-[#FAF7F0]/30 border border-warm-border rounded-2xl p-4 text-left flex flex-col gap-3 text-xs mb-8 font-semibold">
          <div className="flex justify-between border-b border-warm-border/50 pb-2">
            <span className="text-dark-charcoal/50">Sản phẩm:</span>
            <span className="font-black text-dark-charcoal truncate max-w-[240px]">{createdOrder.designName}</span>
          </div>
          <div className="flex justify-between border-b border-warm-border/50 pb-2">
            <span className="text-dark-charcoal/50">Số lượng:</span>
            <span className="font-black text-dark-charcoal">{createdOrder.quantity} chiếc</span>
          </div>
          <div className="flex justify-between border-b border-warm-border/50 pb-2">
            <span className="text-dark-charcoal/50">Địa chỉ giao:</span>
            <span className="font-black text-dark-charcoal max-w-[240px] text-right truncate">{createdOrder.shippingAddress}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-dark-charcoal/50">Tổng hóa đơn:</span>
            <span className="font-black text-brand-green font-mono">{createdOrder.total.toLocaleString('vi-VN')} đ</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onNavigate('orders')}
            className="px-6 py-3.5 bg-brand-green hover:bg-hover-green text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow cursor-pointer transition-all"
          >
            Theo dõi hành trình đơn hàng
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="px-6 py-3.5 bg-[#FAF7F0] hover:bg-warm-border/30 text-dark-charcoal font-bold rounded-xl text-xs border border-warm-border cursor-pointer transition-all"
          >
            Về trang chủ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 select-none text-left">
      {/* Title */}
      <div className="mb-8 flex flex-col gap-1.5">
        <h1 className="font-serif font-black text-3xl text-brand-green tracking-tight flex items-center gap-2.5">
          <ShoppingBag className="w-7 h-7 text-brand-green" />
          Giỏ Hàng & Thanh Toán Đặt In
        </h1>
        <p className="text-dark-charcoal/60 text-xs sm:text-sm font-semibold">
          Xem xét lại thiết kế của bạn, cập nhật số lượng và điền thông tin in gửi giao thiệp thật.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white border border-warm-border rounded-3xl p-12 text-center text-dark-charcoal/40 max-w-md mx-auto flex flex-col items-center gap-3">
          <ShoppingBag className="w-12 h-12 text-brand-green" />
          <div>
            <p className="text-sm font-black text-dark-charcoal">Giỏ hàng trống</p>
            <p className="text-xs text-dark-charcoal/50 mt-1 max-w-[260px] leading-relaxed font-semibold">
              Bạn chưa có thiết kế nào trong giỏ hàng. Vui lòng thiết kế thiệp và nhấn nút "Thêm vào giỏ hàng".
            </p>
          </div>
          <button
            onClick={() => onNavigate('dashboard')}
            className="mt-4 bg-brand-green hover:bg-hover-green text-white px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer transition-all"
          >
            Khám phá thiết kế AI
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Checkout Form & Payment Methods */}
          <form onSubmit={handleCheckoutSubmit} className="lg:col-span-7 flex flex-col gap-6">
            {/* Delivery address specifications */}
            <div className="bg-white border border-warm-border p-5 rounded-3xl shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-black text-brand-green uppercase tracking-wider flex items-center gap-2 border-b border-warm-border/40 pb-3">
                <Truck className="w-5 h-5 text-brand-green" />
                1. Thông Tin Giao Nhận Thiệp Thật
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-dark-charcoal/50 font-bold">Họ và tên người nhận</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-dark-charcoal/40 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="w-full text-xs pl-9 pr-3 py-3 rounded-xl border border-warm-border focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-[#FAF7F0]/25 font-semibold"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] text-dark-charcoal/50 font-bold">Số điện thoại liên hệ</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-dark-charcoal/40 absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      required
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      placeholder="0912 345 678"
                      className="w-full text-xs pl-9 pr-3 py-3 rounded-xl border border-warm-border focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-[#FAF7F0]/25 font-semibold"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] text-dark-charcoal/50 font-bold">Địa chỉ nhận thư tay (gồm ngõ hẻm, phường, thành phố)</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-dark-charcoal/40 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Số 12 ngõ 45 Đường Láng, phường Láng Thượng, Hà Nội"
                    className="w-full text-xs pl-9 pr-3 py-3 rounded-xl border border-warm-border focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-[#FAF7F0]/25 font-semibold"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] text-dark-charcoal/50 font-bold">Địa chỉ Email nhận hóa đơn điện tử</label>
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="khachhang@gmail.com"
                  className="w-full text-xs px-3 py-3 rounded-xl border border-warm-border focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-[#FAF7F0]/25 font-semibold"
                />
              </div>
            </div>

            {/* Payment options gateway choices */}
            <div className="bg-white border border-warm-border p-5 rounded-3xl shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-black text-brand-green uppercase tracking-wider flex items-center gap-2 border-b border-warm-border/40 pb-3">
                <CreditCard className="w-5 h-5 text-brand-green" />
                2. Lựa Chọn Cổng Thanh Toán An Toàn
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('momo')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    paymentMethod === 'momo' 
                      ? 'border-brand-green bg-brand-green/10 text-brand-green font-black shadow-sm' 
                      : 'border-warm-border hover:border-brand-green/30 bg-[#FAF7F0]/20 font-bold text-dark-charcoal/85'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-pink-600 flex items-center justify-center text-white text-[9px] font-black">M</div>
                  <span className="text-[10px]">Ví Momo</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('vnpay')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    paymentMethod === 'vnpay' 
                      ? 'border-brand-green bg-brand-green/10 text-brand-green font-black shadow-sm' 
                      : 'border-warm-border hover:border-brand-green/30 bg-[#FAF7F0]/20 font-bold text-dark-charcoal/85'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-[8px] font-black">VN</div>
                  <span className="text-[10px]">VNPay QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('stripe')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                    paymentMethod === 'stripe' 
                      ? 'border-brand-green bg-brand-green/10 text-brand-green font-black shadow-sm' 
                      : 'border-warm-border hover:border-brand-green/30 bg-[#FAF7F0]/20 font-bold text-dark-charcoal/85'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center text-white text-[8px] font-black">S</div>
                  <span className="text-[10px]">Stripe Card</span>
                </button>
              </div>

              <div className="p-3 bg-[#FAF7F0]/30 rounded-xl border border-warm-border text-[10px] text-dark-charcoal/60 flex items-center gap-2 font-bold">
                <ShieldCheck className="w-4.5 h-4.5 text-brand-green shrink-0" />
                <span>Mã hóa bảo mật SSL 256-bit. Giao dịch được bảo vệ trực tiếp bởi hệ thống Momo/VNPay/Stripe.</span>
              </div>
            </div>

            {/* Trigger checkout */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-brand-green hover:bg-hover-green disabled:bg-brand-green/60 text-white font-black py-4 rounded-xl shadow-md text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-all hover:shadow-lg"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Đang chuyển tiếp tới cổng bảo mật {paymentMethod.toUpperCase()}...
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4 fill-white/10" />
                  Thanh Toán Ngay - {(total).toLocaleString('vi-VN')} đ
                </>
              )}
            </button>
          </form>

          {/* Right Panel: Cart Content Items */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white border border-warm-border p-5 rounded-3xl shadow-sm flex flex-col gap-4">
              <h3 className="text-xs font-black text-brand-green uppercase tracking-wider border-b border-warm-border/40 pb-3">
                Sản Phẩm Trong Giỏ Hàng ({cart.length})
              </h3>

              <div className="flex flex-col gap-4 max-h-72 overflow-y-auto pr-1">
                {cart.map((item, idx) => {
                  const seedInfo = seedPrices[item.paperType] || seedPrices.wildflowers;
                  const itemTotal = seedInfo.price * item.quantity;
                  
                  return (
                    <div key={idx} className="flex gap-3 border-b border-warm-border/40 pb-3 last:border-0 last:pb-0">
                      <div className="w-14 h-20 bg-[#FAF7F0]/20 border border-warm-border rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-1">
                        {item.design.previewUrl ? (
                          <img
                            src={item.design.previewUrl}
                            alt="Preview"
                            className="w-full h-full object-cover rounded-md"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-full h-full border border-dashed border-warm-border rounded bg-white flex flex-col items-center justify-center text-[7px] text-dark-charcoal/50 font-mono font-bold">
                            <span>{item.design.paperFormat}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col justify-between text-left font-semibold">
                        <div>
                          <p className="text-xs font-black text-dark-charcoal leading-tight line-clamp-1">
                            {item.design.name}
                          </p>
                          <p className="text-[10px] text-dark-charcoal/50 mt-1">
                            Giấy: {seedInfo.label}
                          </p>
                          <p className="text-[10px] text-dark-charcoal/50">
                            Số lượng: {item.quantity} bản • Khổ {item.design.paperFormat}
                          </p>
                        </div>
                        <div className="flex justify-between items-end mt-1">
                          <span className="font-mono text-xs font-black text-brand-green">
                            {itemTotal.toLocaleString('vi-VN')} đ
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveFromCart(idx)}
                            className="p-1 hover:bg-rose-50 text-rose-500 rounded transition-all cursor-pointer"
                            title="Xóa sản phẩm"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total review invoice panel */}
              <div className="border-t border-warm-border/40 pt-4 flex flex-col gap-2 font-semibold">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-dark-charcoal/50">Tạm tính thiệp in:</span>
                  <span className="font-mono text-dark-charcoal font-bold">{subtotal.toLocaleString('vi-VN')} đ</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-dark-charcoal/50">Phí giao hàng bảo đảm:</span>
                  <span className="font-mono text-dark-charcoal font-bold">{shippingFee.toLocaleString('vi-VN')} đ</span>
                </div>
                <div className="flex justify-between items-center text-xs font-black border-t border-warm-border/40 pt-3">
                  <span className="text-dark-charcoal">TỔNG HÓA ĐƠN:</span>
                  <span className="font-mono text-brand-green text-sm">{(total).toLocaleString('vi-VN')} đ</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
};
