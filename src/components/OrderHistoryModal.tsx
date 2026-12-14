import React, { useState, useEffect } from 'react';
import { useDelivery } from '../context/DeliveryContext';
import {
  X,
  History,
  ArrowRight,
  RotateCcw,
  FileText,
  CheckCircle2,
  AlertCircle,
  Star,
} from 'lucide-react';
import { formatCurrency } from '../utils/geoUtils';
import { Order } from '../types';
import { ReceiptModal } from './ReceiptModal';
import { OrderRatingModal } from './OrderRatingModal';
import { getLocalizedRestaurant, getLocalizedDish } from '../utils/localizedMenu';

export const OrderHistoryModal: React.FC = () => {
  const {
    isHistoryModalOpen,
    setIsHistoryModalOpen,
    orders,
    setActiveOrderId,
    setIsTrackingModalOpen,
    reorderPastOrder,
    language,
    t,
  } = useDelivery();

  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null);
  const [ratingOrder, setRatingOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!isHistoryModalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !receiptOrder && !ratingOrder) {
        setIsHistoryModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isHistoryModalOpen, receiptOrder, ratingOrder, setIsHistoryModalOpen]);

  if (!isHistoryModalOpen) return null;

  const handleTrackOrder = (orderId: string) => {
    setActiveOrderId(orderId);
    setIsHistoryModalOpen(false);
    setIsTrackingModalOpen(true);
  };

  const handleReorder = (order: Order) => {
    reorderPastOrder(order);
  };

  return (
    <>
      <div
        onClick={() => setIsHistoryModalOpen(false)}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
      >
        <div
          onClick={e => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Order History"
          className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] shadow-2xl border border-stone-200 flex flex-col my-auto overflow-hidden animate-in zoom-in-95 duration-200"
        >
          
          {/* Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 font-display text-lg">
                  {language === 'km' ? 'ប្រវត្តិកម្ម៉ង់ និងបង្កាន់ដៃ' : language === 'zh' ? '历史订单与收据' : 'Order History & Receipts'}
                </h3>
                <p className="text-xs text-stone-500">
                  {language === 'km' ? 'តាមដានការដឹកជញ្ជូនបន្តផ្ទាល់ ឬពិនិត្យការបញ្ជាទិញកន្លងមក' : language === 'zh' ? '查看实时GPS配送轨迹及历史订餐' : 'Track current or past food deliveries'}
                </p>
              </div>
            </div>

            <button
              id="btn-close-history-modal"
              onClick={() => setIsHistoryModalOpen(false)}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Orders List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {orders.length === 0 ? (
              <div className="py-16 text-center text-stone-400 space-y-2">
                <History className="w-12 h-12 text-stone-300 mx-auto" />
                <p className="text-sm font-bold text-stone-600">{t.noPastOrders}</p>
                <p className="text-xs">
                  {language === 'km' ? 'សូមបញ្ជាទិញលើកដំបូងរបស់អ្នក ដើម្បីតាមដានអ្នកដឹកតាម GPS ផ្ទាល់!' : language === 'zh' ? '开启您的第一笔订餐，享受实时GPS亚米级轨迹追踪！' : 'Place your first order to track live GPS courier delivery!'}
                </p>
              </div>
            ) : (
              orders.map(order => {
                const isDelivered = order.status === 'delivered';
                const isCancelled = order.status === 'cancelled';
                const isLive = !isDelivered && !isCancelled;
                const locRest = getLocalizedRestaurant(order.restaurant, language);

                return (
                  <div
                    key={order.id}
                    className="p-4 rounded-2xl border border-stone-200 bg-white hover:border-amber-300 transition-all space-y-3 shadow-2xs"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-stone-900 text-sm">
                            {locRest.name}
                          </span>
                          <span className="text-xs font-mono text-stone-400">#{order.id}</span>
                        </div>
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          {new Date(order.orderCreatedAt).toLocaleString()}
                        </p>
                      </div>

                      {/* Status pill */}
                      {isLive && (
                        <span className="px-2.5 py-1 rounded-xl bg-amber-500 text-stone-950 text-xs font-extrabold flex items-center gap-1.5 shadow-xs">
                          <span className="w-2 h-2 rounded-full bg-stone-900" />
                          {language === 'km' ? 'កំពុងដឹកជញ្ជូន (GPS)' : language === 'zh' ? '实时GPS配送中' : 'Live GPS In Progress'}
                        </span>
                      )}

                      {isDelivered && (
                        <span className="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {t.orderStatusDelivered}
                        </span>
                      )}

                      {isCancelled && (
                        <span className="px-2.5 py-1 rounded-xl bg-red-100 text-red-800 text-xs font-bold flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {t.orderStatusCancelled}
                        </span>
                      )}
                    </div>

                    {/* Items snippet */}
                    <div className="text-xs text-stone-600 space-y-1 bg-stone-50 p-2.5 rounded-xl">
                      {order.items.map((item, i) => {
                        const locDish = getLocalizedDish(item.menuItem, language);
                        return (
                          <div key={i} className="flex justify-between">
                            <span>
                              {item.quantity}x {locDish.name}
                            </span>
                            <span className="font-semibold text-stone-800">
                              {formatCurrency(item.itemTotalPrice)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="text-xs tabular-nums">
                        <span className="text-stone-500">{t.total}: </span>
                        <span className="font-extrabold text-stone-950 font-mono text-sm">
                          {formatCurrency(order.total)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setReceiptOrder(order)}
                          className="px-3 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-stone-500" />
                          <span>{t.viewReceipt}</span>
                        </button>

                        {isDelivered && (
                          <button
                            onClick={() => setRatingOrder(order)}
                            className="px-3 py-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-800 text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>
                              {order.review
                                ? (language === 'km' ? 'បានវាយតម្លៃ' : language === 'zh' ? '已评价' : 'Reviewed')
                                : t.rateOrder}
                            </span>
                          </button>
                        )}

                        {isLive ? (
                          <button
                            onClick={() => handleTrackOrder(order.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold flex items-center gap-1 shadow-xs cursor-pointer"
                          >
                            <span>{language === 'km' ? 'តាមដាន GPS ផ្ទាល់' : language === 'zh' ? '查看实时轨迹' : 'Live GPS Tracking'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleReorder(order)}
                            className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                            <span>{t.reorder}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>
      </div>

      {receiptOrder && (
        <ReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />
      )}

      {ratingOrder && (
        <OrderRatingModal order={ratingOrder} onClose={() => setRatingOrder(null)} />
      )}
    </>
  );
};
