import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scan, 
  History as HistoryIcon, 
  Wallet, 
  Utensils, 
  ChevronLeft,
  CheckCircle2,
  XCircle,
  Bell,
  User
} from 'lucide-react';
import { QRScanner } from './components/QRScanner';
import { USSDPrompt } from './components/USSDPrompt';
import { ReceiptCard } from './components/ReceiptCard';
import { ReceiptHistory } from './components/ReceiptHistory';
import type { FoodItem, Receipt, UserProfile } from './types';
import { cn } from './lib/utils';

// Mock Data
const MOCK_FOOD_ITEMS: Record<string, FoodItem> = {
  'food_001': {
    id: 'food_001',
    name: 'Classic Beef Burger',
    price: 850,
    description: 'Juicy beef patty with fresh lettuce and cheese',
    vendor: 'Burger Haven'
  },
  'food_002': {
    id: 'food_002',
    name: 'Margherita Pizza',
    price: 1200,
    description: 'Fresh mozzarella and basil on thin crust',
    vendor: 'Pizza Palace'
  },
  'food_003': {
    id: 'food_003',
    name: 'Chicken Shawarma',
    price: 450,
    description: 'Spiced chicken with garlic sauce and pickles',
    vendor: 'Middle East Delights'
  }
};

export default function App() {
  const [user, setUser] = useState<UserProfile>({
    phoneNumber: '+254 712 345 678',
    balance: 5420
  });

  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedItem, setScannedItem] = useState<FoodItem | null>(null);
  const [showUSSD, setShowUSSD] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'history'>('home');

  // Handle QR Scan
  const handleScan = (data: string) => {
    const item = MOCK_FOOD_ITEMS[data];
    if (item) {
      setScannedItem(item);
      setIsScanning(false);
      setShowUSSD(true);
    } else {
      alert('Invalid QR Code. Try scanning food_001, food_002, or food_003');
      setIsScanning(false);
    }
  };

  // Handle Payment Confirmation
  const handlePaymentConfirm = (pin: string) => {
    setShowUSSD(false);
    setPaymentStatus('processing');

    // Simulate network delay
    setTimeout(() => {
      if (pin === '1234') { // Mock PIN validation
        const newReceipt: Receipt = {
          id: Math.random().toString(36).substr(2, 9),
          items: [scannedItem!],
          total: scannedItem!.price,
          date: new Date().toISOString(),
          transactionId: `TXN-${Math.random().toString(36).toUpperCase().substr(2, 12)}`,
          status: 'completed'
        };

        setReceipts(prev => [newReceipt, ...prev]);
        setUser(prev => ({ ...prev, balance: prev.balance - scannedItem!.price }));
        setPaymentStatus('success');
        setSelectedReceipt(newReceipt);
      } else {
        setPaymentStatus('failed');
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-gray-900 font-sans selection:bg-orange-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200">
            <Utensils className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">FoodPass</h1>
            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest">Digital Wallet</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors relative">
            <Bell className="w-5 h-5 text-gray-400" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
            <User className="w-6 h-6 text-gray-400" />
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-6 pb-24 space-y-8">
        {/* Wallet Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-gray-900 rounded-[2.5rem] p-8 text-white overflow-hidden shadow-2xl shadow-gray-200"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl -ml-12 -mb-12"></div>
          
          <div className="relative z-10 flex justify-between items-start mb-10">
            <div>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-1">Available Balance</p>
              <h2 className="text-4xl font-bold tracking-tight">KES {user.balance.toLocaleString()}</h2>
            </div>
            <Wallet className="w-8 h-8 text-orange-500" />
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-widest">Linked Phone</p>
              <p className="text-sm font-medium">{user.phoneNumber}</p>
            </div>
            <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-xs font-semibold transition-all backdrop-blur-sm">
              Top Up
            </button>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setIsScanning(true)}
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all group"
          >
            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center group-hover:bg-orange-500 transition-colors">
              <Scan className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors" />
            </div>
            <span className="font-bold text-gray-900">Scan to Pay</span>
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group"
          >
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 transition-colors">
              <HistoryIcon className="w-7 h-7 text-blue-500 group-hover:text-white transition-colors" />
            </div>
            <span className="font-bold text-gray-900">Receipts</span>
          </button>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {activeTab === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">Quick Scan Simulation</h3>
                <span className="text-xs text-orange-500 font-bold bg-orange-50 px-3 py-1 rounded-full">Demo Mode</span>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {Object.values(MOCK_FOOD_ITEMS).map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleScan(item.id)}
                    className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 hover:border-orange-200 transition-all text-left group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-xl">
                        {item.id === 'food_001' ? '🍔' : item.id === 'food_002' ? '🍕' : '🌯'}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.vendor}</p>
                      </div>
                    </div>
                    <p className="font-bold text-orange-600">KES {item.price}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <ReceiptHistory 
                receipts={receipts} 
                onSelect={(r) => {
                  setSelectedReceipt(r);
                  setPaymentStatus('success');
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-t border-gray-100 px-8 py-4 flex justify-around items-center">
        <button 
          onClick={() => setActiveTab('home')}
          className={cn(
            "flex flex-col items-center gap-1 transition-all",
            activeTab === 'home' ? "text-orange-500 scale-110" : "text-gray-400 hover:text-gray-600"
          )}
        >
          <Utensils className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => setIsScanning(true)}
          className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center -mt-12 shadow-xl shadow-orange-200 border-4 border-white active:scale-90 transition-transform"
        >
          <Scan className="w-8 h-8 text-white" />
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={cn(
            "flex flex-col items-center gap-1 transition-all",
            activeTab === 'history' ? "text-orange-500 scale-110" : "text-gray-400 hover:text-gray-600"
          )}
        >
          <HistoryIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">History</span>
        </button>
      </nav>

      {/* Modals & Overlays */}
      <AnimatePresence>
        {isScanning && (
          <QRScanner 
            onScan={handleScan} 
            onClose={() => setIsScanning(false)} 
          />
        )}

        {showUSSD && scannedItem && (
          <USSDPrompt 
            amount={scannedItem.price}
            vendor={scannedItem.vendor}
            onConfirm={handlePaymentConfirm}
            onCancel={() => setShowUSSD(false)}
          />
        )}

        {paymentStatus === 'processing' && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white p-8 rounded-[2.5rem] flex flex-col items-center gap-6 shadow-2xl">
              <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="font-bold text-gray-900">Processing Payment...</p>
              <p className="text-sm text-gray-500">Communicating with your provider</p>
            </div>
          </div>
        )}

        {paymentStatus === 'success' && selectedReceipt && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-md p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full max-w-md relative"
            >
              <button 
                onClick={() => setPaymentStatus('idle')}
                className="absolute -top-12 right-0 text-white flex items-center gap-2 font-bold"
              >
                <ChevronLeft className="w-5 h-5" />
                Close
              </button>
              
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-20 h-20 bg-green-500 rounded-full flex items-center justify-center border-4 border-white shadow-xl z-10">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>

              <div className="pt-8">
                <ReceiptCard receipt={selectedReceipt} />
              </div>
            </motion.div>
          </div>
        )}

        {paymentStatus === 'failed' && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-md p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-10 rounded-[2.5rem] flex flex-col items-center text-center gap-6 max-w-xs"
            >
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
                <XCircle className="w-12 h-12 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Payment Failed</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  The PIN you entered was incorrect. Please try again or check your balance.
                </p>
              </div>
              <button 
                onClick={() => setPaymentStatus('idle')}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
