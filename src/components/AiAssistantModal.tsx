import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { X, Sparkles, Send, Bot, User, Plus, Square, RotateCcw, RefreshCw } from 'lucide-react';
import { useDelivery } from '../context/DeliveryContext';
import { SafeImage } from './SafeImage';
import { formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { MenuItem } from '../types';
import { getLocalizedDish } from '../utils/localizedMenu';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  recommendedDishes?: MenuItem[];
  isStreaming?: boolean;
  isError?: boolean;
  retryQuery?: string;
}

function getWelcomeText(language: string): string {
  if (language === 'km') {
    return 'សួស្តី! ខ្ញុំជាជំនួយការម្ហូបឆ្លាតវៃ FoodCraft AI ✨ តើអ្នកចង់ញ៉ាំម្ហូបបែបណាថ្ងៃនេះ? ប្រាប់ខ្ញុំពីចំណូលចិត្ត ឬថវិការបស់អ្នកបាន!';
  }
  if (language === 'zh') {
    return '您好！我是您的 FoodCraft AI 美食侍酒师 ✨ 请告诉我您的口味偏好、预算或忌口，我将为您精准推荐完美珍馐！';
  }
  return "Hello! I'm your FoodCraft AI Sommelier ✨ Tell me what you're craving, your budget, or dietary preferences, and I'll recommend the best dishes right away!";
}

export const AiAssistantModal: React.FC = () => {
  const {
    isAiModalOpen,
    setIsAiModalOpen,
    restaurants,
    addToCart,
    setSelectedDishModal,
    language,
    t,
  } = useDelivery();

  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: 'welcome',
      sender: 'ai',
      text: getWelcomeText(language),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const dishMap = React.useMemo(() => {
    const map = new Map<string, MenuItem>();
    restaurants.forEach(r => {
      (r.menu || []).forEach(d => {
        if (d?.id) map.set(d.id, d);
      });
    });
    return map;
  }, [restaurants]);

  // Keep welcome message localized if user switches language before chatting
  useEffect(() => {
    setMessages(prev =>
      prev.map(m => (m.id === 'welcome' ? { ...m, text: getWelcomeText(language) } : m))
    );
  }, [language]);

  // Auto-focus input when modal opens & cancel any running request on close
  useEffect(() => {
    if (isAiModalOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
  }, [isAiModalOpen]);

  // Fast, jitter-free auto-scroll
  useEffect(() => {
    if (isAiModalOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: isStreaming ? 'auto' : 'smooth' });
    }
  }, [messages, isAiModalOpen, isStreaming]);

  const handleStop = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
    setMessages(prev => prev.map(m => (m.isStreaming ? { ...m, isStreaming: false } : m)));
  }, []);

  const handleResetChat = useCallback(() => {
    soundFx.playTap();
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
    setMessages([
      {
        id: 'welcome',
        sender: 'ai',
        text: getWelcomeText(language),
      },
    ]);
    inputRef.current?.focus();
  }, [language]);

  if (!isAiModalOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isStreaming) return;

    soundFx.playTap();
    const userMsgId = `usr-${Date.now()}`;
    const aiMsgId = `ai-${Date.now() + 1}`;

    // Build compact history from prior valid messages (excluding welcome/errors)
    const history = messages
      .filter(m => m.id !== 'welcome' && !m.isError && m.text.trim().length > 0)
      .slice(-6)
      .map(m => ({ sender: m.sender, text: m.text }));

    setMessages(prev => [
      ...prev,
      { id: userMsgId, sender: 'user', text: query },
      { id: aiMsgId, sender: 'ai', text: '', isStreaming: true },
    ]);
    setInput('');
    setIsStreaming(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
        },
        body: JSON.stringify({
          message: query,
          language,
          history,
          stream: true,
        }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        let errorMsg = 'Unable to get a recommendation right now. Please try again.';
        try {
          const errData = await response.json();
          if (errData?.error) errorMsg = errData.error;
        } catch {
          // ignore non-json error body
        }
        throw new Error(errorMsg);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let streamError: string | null = null;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const rawEvent of events) {
          const line = rawEvent.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          try {
            const payload = JSON.parse(jsonStr);
            if (payload.type === 'delta' && typeof payload.text === 'string') {
              setMessages(prev =>
                prev.map(m => (m.id === aiMsgId ? { ...m, text: m.text + payload.text } : m))
              );
            } else if (payload.type === 'dishes' && Array.isArray(payload.recommendedDishIds)) {
              const matched: MenuItem[] = [];
              payload.recommendedDishIds.forEach((id: string) => {
                const found = dishMap.get(id);
                if (found) matched.push(found);
              });
              if (matched.length > 0) {
                setMessages(prev =>
                  prev.map(m => (m.id === aiMsgId ? { ...m, recommendedDishes: matched } : m))
                );
              }
            } else if (payload.type === 'error') {
              streamError = payload.error || 'Failed to generate recommendation.';
            }
          } catch {
            // ignore malformed SSE fragment
          }
        }
      }

      if (streamError) {
        throw new Error(streamError);
      }

      soundFx.playGoldDing();
      setMessages(prev =>
        prev.map(m =>
          m.id === aiMsgId
            ? {
                ...m,
                isStreaming: false,
                text: m.text.trim() || "Here's what I picked for your palate:",
              }
            : m
        )
      );
    } catch (err: unknown) {
      if ((err as { name?: string })?.name === 'AbortError') {
        setMessages(prev =>
          prev
            .map(m => (m.id === aiMsgId ? { ...m, isStreaming: false } : m))
            .filter(m => !(m.id === aiMsgId && !m.text.trim()))
        );
      } else {
        const errMessage =
          err instanceof Error && err.message
            ? err.message
            : 'Unable to reach our AI chef right now. Please try again.';
        setMessages(prev =>
          prev.map(m =>
            m.id === aiMsgId
              ? {
                  ...m,
                  isStreaming: false,
                  isError: true,
                  text: errMessage,
                  retryQuery: query,
                }
              : m
          )
        );
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setIsStreaming(false);
      inputRef.current?.focus();
    }
  };

  const samplePrompts = [
    language === 'km' ? 'ម្ហូបខ្មែរប្រពៃណីពិសេស' : language === 'zh' ? '高棉经典招牌名菜' : 'Royal Khmer Specialties',
    language === 'km' ? 'មីជប៉ុន ឬ ភីហ្សាអ៊ីតាលី' : language === 'zh' ? '日式拉面或意式披萨' : 'Japanese Ramen or Pizza',
    language === 'km' ? 'អាហារ២នាក់ ក្រោម $35' : language === 'zh' ? '双人精致晚餐低于$35' : 'Dinner for 2 under $35',
    language === 'km' ? 'ម្ហូបហិរឈ្ងុយឆ្ងាញ់' : language === 'zh' ? '香辣过瘾重口味' : 'Spicy & Fiery Craving',
    language === 'km' ? 'ម្ហូបបួសឆ្ងាញ់' : language === 'zh' ? '健康纯素与素食' : 'Vegetarian Delights',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={() => setIsAiModalOpen(false)}
        className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-modal-title"
        className="relative bg-stone-900 text-stone-100 rounded-3xl max-w-xl w-full max-h-[88vh] shadow-2xl border border-amber-500/30 overflow-hidden flex flex-col z-10"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between bg-stone-950/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-stone-950 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 id="ai-modal-title" className="text-sm font-black font-display text-white">
                FoodCraft AI Sommelier
              </h3>
              <p className="text-[11px] text-stone-400">
                {language === 'km'
                  ? 'ការណែនាំម្ហូបឆ្លាតវៃរហ័សទាន់ចិត្តតាមចំណូលចិត្ត'
                  : language === 'zh'
                  ? '实时流式响应，按口味与预算即时推荐'
                  : 'Instant mood, budget & dietary dish pairing'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {messages.length > 1 && (
              <button
                type="button"
                onClick={handleResetChat}
                aria-label="New conversation"
                title="New conversation"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-amber-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsAiModalOpen(false)}
              aria-label="Close AI Sommelier"
              className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chat Thread */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 max-h-[52vh]">
          {messages.map(msg => {
            const isAi = msg.sender === 'ai';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
              >
                {isAi && (
                  <div className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] space-y-2 ${isAi ? 'text-left' : 'text-right'}`}>
                  <div
                    className={`inline-block p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.isError
                        ? 'bg-rose-950/60 text-rose-200 border border-rose-500/40 rounded-tl-xs'
                        : isAi
                        ? 'bg-stone-800/90 text-stone-200 border border-stone-700/80 rounded-tl-xs shadow-sm'
                        : 'bg-amber-500 text-stone-950 font-semibold rounded-tr-xs shadow-md'
                    }`}
                  >
                    {msg.text ? (
                      <>
                        {msg.text}
                        {msg.isStreaming && (
                          <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-amber-400 animate-pulse rounded-xs" />
                        )}
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1 py-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:-0.2s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce [animation-delay:-0.1s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" />
                      </span>
                    )}
                  </div>

                  {/* Retry Button on Error */}
                  {msg.isError && msg.retryQuery && (
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setMessages(prev => prev.filter(m => m.id !== msg.id));
                          handleSend(msg.retryQuery);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 text-[11px] font-bold border border-stone-700 transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>{language === 'km' ? 'ព្យាយាមម្ដងទៀត' : language === 'zh' ? '重试' : 'Try again'}</span>
                      </button>
                    </div>
                  )}

                  {/* Recommended Dishes Cards if present */}
                  {msg.recommendedDishes && msg.recommendedDishes.length > 0 && (
                    <div className="grid grid-cols-1 gap-2 pt-1">
                      {msg.recommendedDishes.map(dish => {
                        const locDish = getLocalizedDish(dish, language);
                        return (
                          <div
                            key={dish.id}
                            onClick={() => {
                              soundFx.playTap();
                              setIsAiModalOpen(false);
                              setSelectedDishModal(dish);
                            }}
                            className="bg-stone-950/80 border border-amber-500/30 rounded-2xl p-2.5 flex items-center gap-3 hover:border-amber-400 transition-colors shadow-md text-left cursor-pointer group"
                          >
                            <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-stone-900 border border-stone-800">
                              <SafeImage
                                src={dish.image}
                                alt={locDish.name}
                                fallbackType="default"
                                wrapperClassName="w-full h-full"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h5 className="text-xs font-black text-white group-hover:text-amber-300 transition-colors truncate">
                                {locDish.name}
                              </h5>
                              <p className="text-[10px] text-stone-400 line-clamp-1">{locDish.description}</p>
                              <span className="text-xs font-black text-amber-400 font-mono mt-0.5 block">
                                {formatCurrency(dish.price)}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={e => {
                                  e.stopPropagation();
                                  soundFx.playAddToCart();
                                  addToCart(dish, 1, [], '');
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-[11px] flex items-center gap-1 shadow-sm transition-transform active:scale-95 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>{t.addDish}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {!isAi && (
                  <div className="w-7 h-7 rounded-xl bg-stone-800 text-stone-300 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips */}
        <div className="px-4 py-2 bg-stone-950/50 border-t border-stone-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {samplePrompts.map(prompt => (
            <button
              key={prompt}
              type="button"
              disabled={isStreaming}
              onClick={() => handleSend(prompt)}
              className="px-2.5 py-1 rounded-full bg-stone-800 hover:bg-stone-700 disabled:opacity-50 text-stone-300 hover:text-amber-300 text-[10px] font-bold whitespace-nowrap transition-colors border border-stone-700 cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-stone-950 border-t border-stone-800">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={
                language === 'km'
                  ? 'សួរអំពីមុខម្ហូប រសជាតិ ឬថវិកា...'
                  : language === 'zh'
                  ? '询问菜品口味、双人预算或特色忌口...'
                  : 'Ask about tastes, group budget, or dietary needs...'
              }
              className="flex-1 bg-stone-900 border border-stone-700 rounded-2xl px-4 py-2.5 text-xs text-stone-100 placeholder-stone-500 focus:outline-hidden focus:border-amber-500"
            />
            {isStreaming ? (
              <button
                type="button"
                onClick={handleStop}
                aria-label="Stop generating"
                className="w-10 h-10 rounded-2xl bg-stone-800 hover:bg-stone-700 text-amber-400 border border-stone-700 flex items-center justify-center transition-all cursor-pointer shrink-0"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message to AI"
                className="w-10 h-10 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-stone-950 flex items-center justify-center transition-all cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </form>
        </div>
      </motion.div>
    </div>
  );
};
