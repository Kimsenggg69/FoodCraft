import React, { useEffect } from 'react';
import { DeliveryProvider, useDelivery } from './context/DeliveryContext';
import { Navbar } from './components/Navbar';
import { DiscoveryView } from './components/DiscoveryView';
import { AddressPickerModal } from './components/AddressPickerModal';
import { RestaurantDetailModal } from './components/RestaurantDetailModal';
import { DishCustomizerModal } from './components/DishCustomizerModal';
import { FoodEditorModal } from './components/FoodEditorModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { LiveTrackingView } from './components/LiveTrackingView';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { ClickFeedbackEffect } from './components/ClickFeedbackEffect';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastContainer } from './components/ToastContainer';
import { FavoritesModal } from './components/FavoritesModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { FloatingLiveOrderBar } from './components/FloatingLiveOrderBar';
import { MobileCheckoutBar } from './components/MobileCheckoutBar';
import { ShieldCheck, Navigation } from 'lucide-react';

function AppContent() {
  const { language } = useDelivery();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div
      className={`min-h-screen flex flex-col bg-stone-50 text-stone-900 selection:bg-amber-500 selection:text-white ${
        language === 'km' ? 'font-khmer' : language === 'zh' ? 'font-mandarin' : ''
      }`}
    >
      {/* Global Interactive Click Feedback & Haptics */}
      <ErrorBoundary fallbackTitle="Feedback System Alert">
        <ClickFeedbackEffect />
      </ErrorBoundary>

      {/* Navigation Header */}
      <ErrorBoundary fallbackTitle="Navigation Encountered an Issue">
        <Navbar />
      </ErrorBoundary>

      {/* Main Discovery & Food Catalog wrapped in ErrorBoundary */}
      <main className="flex-1">
        <ErrorBoundary fallbackTitle="Discovery View Encountered an Issue">
          <DiscoveryView />
        </ErrorBoundary>
      </main>

      {/* Persistent Floating Live Tracking Island when an order is active */}
      <ErrorBoundary fallbackTitle="Floating Order Bar Alert">
        <FloatingLiveOrderBar />
      </ErrorBoundary>

      {/* Sticky Bottom Checkout Bar on Mobile when Cart has items */}
      <ErrorBoundary fallbackTitle="Mobile Checkout Bar Alert">
        <MobileCheckoutBar />
      </ErrorBoundary>

      {/* Footer */}
      <footer className="mt-16 border-t py-8 text-xs bg-white border-stone-200 text-stone-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-display">
            <div className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-black text-xs">
              <Navigation className="w-3.5 h-3.5 rotate-45" />
            </div>
            <span className="font-extrabold text-sm text-stone-800">
              FoodCraft Express
            </span>
            <span>•</span>
            <span>{language === 'km' ? 'ប្រព័ន្ធបញ្ជាទិញម្ហូប GPS ពេលវេលាជាក់ស្ដែង' : language === 'zh' ? '实时 GPS 定位外卖订餐平台' : 'Real-Time GPS Food Ordering Platform'}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-500 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              {language === 'km' ? 'សុវត្ថិភាព 256-Bit SSL' : language === 'zh' ? '256 位 SSL 银行级加密' : '256-Bit SSL Encrypted'}
            </span>
            <span>•</span>
            <span>{language === 'km' ? 'ផ្ទៀងផ្ទាត់ 3D Secure 2.0' : language === 'zh' ? '3D Secure 2.0 交易安全认证' : '3D Secure 2.0 Authenticated'}</span>
          </div>
        </div>
      </footer>

      {/* Interactive Global Modals wrapped in ErrorBoundaries */}
      <ErrorBoundary fallbackTitle="Address Picker Encountered an Issue">
        <AddressPickerModal />
      </ErrorBoundary>
      <ErrorBoundary fallbackTitle="Restaurant View Encountered an Issue">
        <RestaurantDetailModal />
      </ErrorBoundary>
      <ErrorBoundary fallbackTitle="Dish Customizer Encountered an Issue">
        <DishCustomizerModal />
      </ErrorBoundary>
      <ErrorBoundary fallbackTitle="Food Editor Encountered an Issue">
        <FoodEditorModal />
      </ErrorBoundary>
      <ErrorBoundary fallbackTitle="Cart Drawer Encountered an Issue">
        <CartDrawer />
      </ErrorBoundary>
      <ErrorBoundary fallbackTitle="Checkout Encountered an Issue">
        <CheckoutModal />
      </ErrorBoundary>
      <ErrorBoundary fallbackTitle="Live Tracking Encountered an Issue">
        <LiveTrackingView />
      </ErrorBoundary>
      <ErrorBoundary fallbackTitle="Order History Encountered an Issue">
        <OrderHistoryModal />
      </ErrorBoundary>

      {/* Auxiliary Modals */}
      <ErrorBoundary fallbackTitle="Favorites Encountered an Issue">
        <FavoritesModal />
      </ErrorBoundary>
      <ErrorBoundary fallbackTitle="AI Assistant Encountered an Issue">
        <AiAssistantModal />
      </ErrorBoundary>

      {/* Global Toast Notification System */}
      <ErrorBoundary fallbackTitle="Notification System Alert">
        <ToastContainer />
      </ErrorBoundary>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary fallbackTitle="Delivery Provider Service Notice">
      <DeliveryProvider>
        <AppContent />
      </DeliveryProvider>
    </ErrorBoundary>
  );
}
