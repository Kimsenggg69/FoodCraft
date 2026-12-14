import React, { useState, useRef, useEffect } from 'react';
import { Order } from '../types';
import { useDelivery } from '../context/DeliveryContext';
import { X, Send, Bot, User, Phone, CheckCheck, Sparkles } from 'lucide-react';

interface DriverChatModalProps {
  order: Order;
  onClose: () => void;
  onOpenCall: () => void;
}

export const DriverChatModal: React.FC<DriverChatModalProps> = ({ order, onClose, onOpenCall }) => {
  const { sendChatMessage, language } = useDelivery();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const driver = order.driver;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [order.chatMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(order.id, inputText);
    setInputText('');
  };

  const quickPrompts = React.useMemo(() => {
    if (language === 'km') {
      return [
        'សូមទុកនៅមាត់ទ្វារ 🚪',
        'លេខកូដទ្វារគឺ #402 🔑',
        'សូមចុចកណ្ដឹងទ្វារ 🔔',
        'មិនបាច់ប្រញាប់ទេ បើកបរដោយសុវត្ថិភាព! 👍',
      ];
    }
    if (language === 'zh') {
      return [
        '请放在门前台阶即可 🚪',
        '大门密码是 #402 🔑',
        '送达时请按门铃 🔔',
        '不着急，请注意骑行安全！👍',
      ];
    }
    return [
      'Leave at front porch please 🚪',
      'Gate code is #402 🔑',
      'Please ring the door bell 🔔',
      'Take your time, no rush! 👍',
    ];
  }, [language]);

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-3 bg-stone-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full h-[580px] shadow-2xl border border-stone-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Chat Header */}
        <div className="p-4 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={driver?.photo}
                alt={driver?.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border-2 border-amber-500"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white" />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-sm">{driver?.name || 'Courier'}</h4>
              <p className="text-[11px] text-stone-500 flex items-center gap-1">
                <span>{driver?.vehicleModel}</span>
                <span>•</span>
                <span className="text-emerald-600 font-semibold">Active GPS</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={onOpenCall}
              title="Voice Call Courier"
              className="p-2.5 rounded-xl bg-amber-100 text-amber-800 hover:bg-amber-200 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-50/40">
          {order.chatMessages.map(msg => {
            const isCustomer = msg.sender === 'customer';
            const isSystem = msg.sender === 'system';

            if (isSystem) {
              return (
                <div key={msg.id} className="flex justify-center my-2">
                  <span className="px-3 py-1 rounded-full bg-stone-200/80 text-stone-600 text-[10px] font-semibold">
                    {msg.text}
                  </span>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isCustomer ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs font-medium ${
                    isCustomer
                      ? 'bg-amber-500 text-stone-950 rounded-br-xs shadow-2xs font-semibold'
                      : 'bg-white text-stone-800 border border-stone-200 rounded-bl-xs shadow-2xs'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-stone-400 mt-1 px-1">{msg.timestamp}</span>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="px-3 py-2 bg-stone-100/70 border-t border-stone-200 flex gap-1.5 overflow-x-auto no-scrollbar">
          {quickPrompts.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => sendChatMessage(order.id, q)}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-stone-200 text-stone-700 hover:text-amber-800 text-[10px] font-semibold whitespace-nowrap cursor-pointer transition-all shadow-2xs shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 border-t border-stone-200 bg-white flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder={language === 'km' ? 'សរសេរសារផ្ញើទៅអ្នកដឹកជញ្ជូន...' : language === 'zh' ? '给配送骑手留言...' : 'Type a message to your courier...'}
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-100 border border-stone-200 text-xs text-stone-900 focus:bg-white focus:outline-hidden focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-stone-950 font-bold transition-all cursor-pointer shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
