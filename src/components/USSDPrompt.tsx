import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, PhoneCall } from 'lucide-react';

interface USSDPromptProps {
  amount: number;
  vendor: string;
  onConfirm: (pin: string) => void;
  onCancel: () => void;
}

export function USSDPrompt({ amount, vendor, onConfirm, onCancel }: USSDPromptProps) {
  const [pin, setPin] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length === 4) {
      onConfirm(pin);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-[#1C1C1E] text-white rounded-[2rem] w-full max-w-[320px] overflow-hidden shadow-2xl border border-white/10"
      >
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <PhoneCall className="w-8 h-8 text-blue-400" />
          </div>
          
          <h2 className="text-xl font-medium mb-2">USSD Payment</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Pay <span className="text-white font-semibold">KES {amount.toLocaleString()}</span> to <br/>
            <span className="text-white font-semibold">{vendor}</span>
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 4-digit PIN"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-center text-2xl tracking-[1em] focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-sm placeholder:tracking-normal placeholder:text-gray-600"
                autoFocus
              />
              <p className="text-[10px] text-gray-500 mt-2">Hint: Use 1234 for demo</p>
              <ShieldCheck className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="py-4 rounded-xl bg-white/5 hover:bg-white/10 font-medium transition-colors text-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={pin.length !== 4}
                className="py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm
              </button>
            </div>
          </form>
        </div>
        
        <div className="bg-white/5 py-3 px-8 text-[10px] text-center text-gray-500 uppercase tracking-widest">
          Secure Transaction via Mobile Money
        </div>
      </motion.div>
    </div>
  );
}
