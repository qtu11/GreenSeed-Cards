"use client";
import React, { useState, useEffect } from 'react';
import { Award, TrendingUp, Package, Wand2, RefreshCw, ShieldAlert } from 'lucide-react';
import { Order } from '../types';

export const AdminPanel: React.FC = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    ordersCount: 0,
    designsCount: 0,
    aiGenerations: 0,
    ordersList: [] as Order[]
  });
  const [isLoading, setIsLoading] = useState(true);

  const fetchStats = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleUpdateStatus = async (orderId: string, newStatus: Order['trackingStatus']) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ trackingStatus: newStatus })
      });
      if (res.ok) {
        fetchStats(); // Refresh stats & lists
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 select-none text-left">
      {/* Title */}
      <div className="flex justify-between items-center mb-8 border-b border-warm-border pb-4">
        <div>
          <h1 className="font-serif font-black text-3xl text-brand-green tracking-tight flex items-center gap-2.5">
            <ShieldAlert className="w-7 h-7 text-brand-green" />
            Admin CMS - Quản Trị Hệ Thống
          </h1>
          <p className="text-dark-charcoal/60 text-xs sm:text-sm font-semibold">
            Bảng điều khiển doanh thu đặt in thiệp thật, trạng thái xưởng sản xuất và giám sát lượt gọi API AI.
          </p>
        </div>
        <button
          onClick={fetchStats}
          className="p-2.5 border border-warm-border rounded-xl hover:bg-warm-beige text-dark-charcoal/70 transition-all cursor-pointer bg-white"
          title="Tải lại dữ liệu"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-brand-green/10 border-t-brand-green rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {/* Quick Statistics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-warm-border p-5 rounded-3xl shadow-sm flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-dark-charcoal/45 font-bold uppercase">Doanh thu in thiệp</span>
                <TrendingUp className="w-4 h-4 text-brand-green" />
              </div>
              <p className="font-mono font-black text-lg text-brand-green">
                {stats.totalRevenue.toLocaleString('vi-VN')} đ
              </p>
              <span className="text-[9px] text-brand-green font-bold uppercase tracking-wider">Tăng trưởng 100%</span>
            </div>

            <div className="bg-white border border-warm-border p-5 rounded-3xl shadow-sm flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-dark-charcoal/45 font-bold uppercase">Tổng đơn đặt hàng</span>
                <Package className="w-4 h-4 text-warm-gold" />
              </div>
              <p className="font-serif font-black text-lg text-dark-charcoal">{stats.ordersCount} đơn</p>
              <span className="text-[9px] text-dark-charcoal/50 font-bold uppercase">Từ người dùng hệ thống</span>
            </div>

            <div className="bg-white border border-warm-border p-5 rounded-3xl shadow-sm flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-dark-charcoal/45 font-bold uppercase">Thiết kế được tạo</span>
                <Award className="w-4 h-4 text-accent-green" />
              </div>
              <p className="font-serif font-black text-lg text-dark-charcoal">{stats.designsCount} mẫu</p>
              <span className="text-[9px] text-dark-charcoal/50 font-bold uppercase">Đã ghim trong cơ sở dữ liệu</span>
            </div>

            <div className="bg-white border border-warm-border p-5 rounded-3xl shadow-sm flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-dark-charcoal/45 font-bold uppercase">AI API Calls Cost</span>
                <Wand2 className="w-4 h-4 text-brand-green" />
              </div>
              <p className="font-serif font-black text-lg text-dark-charcoal">{stats.aiGenerations} lượt</p>
              <span className="text-[9px] text-dark-charcoal/50 font-bold uppercase">Gemini 3.5 Flash server call</span>
            </div>
          </div>

          {/* Detailed Orders table list */}
          <div className="bg-white border border-warm-border rounded-3xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-warm-border flex justify-between items-center bg-[#FAF7F0]/20">
              <h3 className="text-xs font-black text-brand-green uppercase tracking-wider">Danh Sách Đơn Hàng Cần Sản Xuất</h3>
              <span className="text-[10px] text-dark-charcoal/40 font-mono font-bold">Real-time DB rows</span>
            </div>

            {stats.ordersList.length === 0 ? (
              <p className="p-10 text-center text-xs text-dark-charcoal/50 font-semibold leading-relaxed">Chưa có đơn hàng nào cần sản xuất.</p>
            ) : (
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#FAF7F0]/35 border-b border-warm-border text-dark-charcoal/50 font-black uppercase text-[9px] tracking-wider">
                      <th className="p-3.5">Mã đơn</th>
                      <th className="p-3.5">Khách hàng</th>
                      <th className="p-3.5">Sản phẩm thiệp</th>
                      <th className="p-3.5">SL</th>
                      <th className="p-3.5">Hạt giống</th>
                      <th className="p-3.5">Hóa đơn</th>
                      <th className="p-3.5 text-right">Cập nhật xưởng</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.ordersList.map((order) => (
                      <tr key={order.id} className="border-b border-warm-border/40 hover:bg-[#FAF7F0]/15 last:border-0 transition-colors font-semibold">
                        <td className="p-3.5 font-mono font-black text-[11px] text-dark-charcoal">{order.id}</td>
                        <td className="p-3.5">
                          <p className="font-bold text-dark-charcoal">{order.userName}</p>
                          <p className="text-[10px] text-dark-charcoal/50 font-bold">{order.userPhone}</p>
                        </td>
                        <td className="p-3.5 max-w-[180px] truncate text-dark-charcoal/80" title={order.designName}>{order.designName}</td>
                        <td className="p-3.5 font-black text-dark-charcoal/90">{order.quantity}</td>
                        <td className="p-3.5">
                          <span className="bg-brand-green/10 border border-brand-green/20 text-brand-green px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wide">
                            {order.paperType}
                          </span>
                        </td>
                        <td className="p-3.5 font-mono font-black text-brand-green">{order.total.toLocaleString('vi-VN')} đ</td>
                        <td className="p-3.5 text-right">
                          <select
                            value={order.trackingStatus}
                            onChange={(e) => handleUpdateStatus(order.id, e.target.value as Order['trackingStatus'])}
                            className="text-[11px] font-black p-1.5 rounded-lg border border-warm-border bg-[#FAF7F0]/25 focus:outline-none focus:border-brand-green cursor-pointer"
                          >
                            <option value="Pending">Đang xử lý (Pending)</option>
                            <option value="Printing">Đang in ấn (Printing)</option>
                            <option value="Shipping">Đang giao (Shipping)</option>
                            <option value="Delivered">Đã giao (Delivered)</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
