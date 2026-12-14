import React, { useState, useMemo } from 'react';
import { Order, OrderReview } from '../types';
import { useDelivery } from '../context/DeliveryContext';
import { X, Star, Heart, Check, ThumbsUp, Sparkles, MessageSquare } from 'lucide-react';
import { getLocalizedRestaurant } from '../utils/localizedMenu';

interface OrderRatingModalProps {
  order: Order;
  onClose: () => void;
}

export const OrderRatingModal: React.FC<OrderRatingModalProps> = ({ order, onClose }) => {
  const { submitOrderReview, language, t } = useDelivery();
  const locRest = getLocalizedRestaurant(order.restaurant, language);
  const [foodRating, setFoodRating] = useState(5);
  const [driverRating, setDriverRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableTags = useMemo(() => {
    if (language === 'km') {
      return [
        '⚡ លឿនរហ័សខ្លាំង',
        '🔥 ម្ហូបនៅក្តៅស្រួយ',
        '🤝 អ្នកដឹកគួរសមរួសរាយ',
        '🌿 ការវេចខ្ចប់បរិស្ថាន',
        '✨ ម្ហូបត្រឹមត្រូវគ្រប់មុខ',
        '😋 រសជាតិឆ្ងាញ់ពិសា',
      ];
    }
    if (language === 'zh') {
      return [
        '⚡ 极速神速送达',
        '🔥 菜品滚烫鲜美',
        '🤝 骑手礼貌周到',
        '🌿 环保精致包装',
        '✨ 订单准确无差错',
        '😋 风味绝佳超美味',
      ];
    }
    return [
      'Super Fast ⚡',
      'Piping Hot Food 🔥',
      'Polite Courier 🤝',
      'Eco Packaging 🌿',
      'Accurate Order ✨',
      'Delicious Taste 😋',
    ];
  }, [language]);

  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const handleToggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const review: OrderReview = {
      foodRating,
      driverRating,
      comment,
      tags: selectedTags,
      reviewedAt: new Date().toISOString(),
    };
    submitOrderReview(order.id, review);
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-65 flex items-center justify-center p-3 bg-stone-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 text-stone-800 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-stone-900 text-base font-display">{t.rateExperience}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h4 className="font-bold text-stone-900 text-lg">{t.thankYouFeedback}</h4>
            <p className="text-xs text-stone-500">{t.reviewFeedbackDesc}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="py-4 space-y-5">
            
            {/* Food Rating */}
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-stone-600 block">
                {language === 'km'
                  ? `តើរសជាតិម្ហូបពី ${locRest.name} យ៉ាងណាដែរ?`
                  : language === 'zh'
                  ? `${locRest.name} 的菜品风味如何？`
                  : `How was the food from ${locRest.name}?`}
              </span>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFoodRating(star)}
                    className="p-1.5 transition-transform hover:scale-125 cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= foodRating
                          ? 'text-amber-500 fill-amber-500'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Courier Rating */}
            <div className="text-center space-y-2 pt-2 border-t border-stone-100">
              <span className="text-xs font-bold text-stone-600 block">
                {language === 'km'
                  ? `តើអ្នកដឹកជញ្ជូន ${order.driver?.name || ''} យ៉ាងណាដែរ?`
                  : language === 'zh'
                  ? `骑手 ${order.driver?.name || ''} 的配送服务如何？`
                  : `How was your courier ${order.driver?.name || ''}?`}
              </span>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setDriverRating(star)}
                    className="p-1.5 transition-transform hover:scale-125 cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= driverRating
                          ? 'text-amber-500 fill-amber-500'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Compliment Tags */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              <span className="text-xs font-bold text-stone-600 block">
                {language === 'km' ? 'តើចំណុចណាដែលធ្វើបានល្អពិសេស?' : language === 'zh' ? '您对哪些体验最满意？' : 'What went especially well?'}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {availableTags.map(tag => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleToggleTag(tag)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500 text-stone-950 font-bold shadow-2xs'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comment */}
            <div>
              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder={
                  language === 'km'
                    ? 'សរសេរការយល់ឃើញបន្ថែមជូនចុងភៅ ឬអ្នកដឹកជញ្ជូន...'
                    : language === 'zh'
                    ? '留下您对主厨或骑手的宝贵意见...'
                    : 'Leave an optional comment for the chef or courier...'
                }
                rows={2}
                className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-800 focus:bg-white focus:outline-hidden focus:border-amber-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              {language === 'km' ? 'ផ្ញើការវាយតម្លៃ' : language === 'zh' ? '提交评价' : 'Submit Feedback'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
