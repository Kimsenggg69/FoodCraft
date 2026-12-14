import React from 'react';
import { Order } from '../types';
import { X, Printer, Download, CheckCircle2, ShieldCheck, FileText, Store, MapPin } from 'lucide-react';
import { formatCurrency } from '../utils/geoUtils';
import { useDelivery } from '../context/DeliveryContext';
import { getLocalizedRestaurant, getLocalizedDish } from '../utils/localizedMenu';

interface ReceiptModalProps {
  order: Order;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ order, onClose }) => {
  const { language, t } = useDelivery();
  const locRest = getLocalizedRestaurant(order.restaurant, language);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-65 flex items-center justify-center p-3 bg-stone-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 flex flex-col max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-stone-900 text-base">{t.taxInvoiceTitle}</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              title={t.printReceipt}
              className="p-2 rounded-xl bg-stone-100 text-stone-700 hover:bg-stone-200 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div className="py-6 space-y-6 text-stone-800">
          
          {/* Header */}
          <div className="text-center space-y-1">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center mx-auto mb-2 font-black text-xl shadow-md">
              FC
            </div>
            <h2 className="text-xl font-extrabold font-display text-stone-950">FoodCraft Express</h2>
            <p className="text-xs text-stone-500">{t.officialReceiptSubtitle}</p>
            <p className="text-[11px] font-mono text-stone-400">{t.orderId}: #{order.id}</p>
          </div>

          {/* Meta Info Table */}
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-stone-500">{language === 'km' ? 'ភោជនីយដ្ឋាន:' : language === 'zh' ? '商家餐厅:' : 'Restaurant:'}</span>
              <span className="font-bold text-stone-900">{locRest.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">{t.deliveryAddress}:</span>
              <span className="font-medium text-stone-900 text-right max-w-[200px] truncate">
                {order.customerAddressName}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">{t.dateTime}:</span>
              <span className="font-medium text-stone-900">
                {new Date(order.orderCreatedAt).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">{t.paymentMethod}:</span>
              <span className="font-bold uppercase text-stone-900">
                {order.payment.method} {order.payment.cardLast4 ? `(•••• ${order.payment.cardLast4})` : ''}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">{t.authTxId}:</span>
              <span className="font-mono text-[11px] text-stone-700">{order.payment.transactionId}</span>
            </div>
          </div>

          {/* Itemized breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
              {t.orderedItems}
            </h4>
            <div className="divide-y divide-stone-100">
              {order.items.map((item, idx) => {
                const locDish = getLocalizedDish(item.menuItem, language);
                return (
                  <div key={idx} className="py-2.5 flex justify-between items-start text-xs">
                    <div className="flex-1 pr-2">
                      <div className="font-bold text-stone-900">
                        {item.quantity}x {locDish.name}
                      </div>
                      {item.selectedOptions.length > 0 && (
                        <p className="text-[11px] text-stone-500 mt-0.5">
                          {item.selectedOptions.map(o => o.choiceName).join(', ')}
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-stone-900 shrink-0">
                      {formatCurrency(item.itemTotalPrice)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Financials Totals */}
          <div className="pt-3 border-t-2 border-dashed border-stone-200 space-y-1.5 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>{t.subtotal}</span>
              <span className="font-semibold text-stone-900">{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>{t.deliveryFee}</span>
              <span className="font-semibold text-stone-900">
                {order.deliveryFee === 0 ? (language === 'km' ? 'ឥតគិតថ្លៃ' : language === 'zh' ? '免配送费' : 'FREE') : formatCurrency(order.deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>{t.platformFee}</span>
              <span className="font-semibold text-stone-900">{formatCurrency(order.serviceFee)}</span>
            </div>
            {order.tip > 0 && (
              <div className="flex justify-between">
                <span>{t.courierTip}</span>
                <span className="font-semibold text-stone-900">{formatCurrency(order.tip)}</span>
              </div>
            )}
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>{t.promoDiscount} ({order.promoCode})</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="pt-2 border-t border-stone-200 flex justify-between text-base font-extrabold text-stone-950">
              <span>{t.total}</span>
              <span className="text-amber-600">{formatCurrency(order.total)}</span>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-center gap-2 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>
              {language === 'km'
                ? 'បានទូទាត់ និងផ្ទៀងផ្ទាត់ដោយសុវត្ថិភាព 256-Bit SSL'
                : language === 'zh'
                ? '已通过 256位 SSL 安全网关核验并支付成功'
                : 'Paid & Verified via 256-Bit SSL Gateway'}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
