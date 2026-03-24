import { motion } from 'motion/react';
import { History, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import type { Receipt } from '../types';

interface ReceiptHistoryProps {
  receipts: Receipt[];
  onSelect: (receipt: Receipt) => void;
}

export function ReceiptHistory({ receipts, onSelect }: ReceiptHistoryProps) {
  if (receipts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <History className="w-8 h-8 text-gray-300" />
        </div>
        <p className="text-gray-500 font-medium">No receipts yet</p>
        <p className="text-sm text-gray-400">Your food purchases will appear here</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Recent Purchases</h3>
      </div>
      
      <div className="space-y-3">
        {receipts.map((receipt, index) => (
          <motion.button
            key={receipt.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelect(receipt)}
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all group text-left"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                <History className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  {receipt.items[0]?.name} {receipt.items.length > 1 ? `+${receipt.items.length - 1}` : ''}
                </p>
                <p className="text-xs text-gray-500">
                  {format(new Date(receipt.date), 'MMM d, HH:mm')} • {receipt.items[0]?.vendor}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <p className="font-bold text-gray-900">KES {receipt.total.toLocaleString()}</p>
              <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-orange-500 transition-colors" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
