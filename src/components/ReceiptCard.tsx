import { format } from 'date-fns';
import { Receipt as ReceiptIcon, Download, Share2, CheckCircle2 } from 'lucide-react';
import type { Receipt } from '../types';

interface ReceiptCardProps {
  receipt: Receipt;
}

export function ReceiptCard({ receipt }: ReceiptCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 bg-orange-50 flex items-center justify-between border-b border-orange-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
            <ReceiptIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-xs text-orange-600 font-semibold uppercase tracking-wider">Payment Receipt</p>
            <p className="text-sm text-gray-500">{format(new Date(receipt.date), 'MMM d, yyyy • HH:mm')}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-medium">
          <CheckCircle2 className="w-3 h-3" />
          Paid
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-4">
          {receipt.items.map((item) => (
            <div key={item.id} className="flex justify-between items-start">
              <div>
                <p className="font-medium text-gray-900">{item.name}</p>
                <p className="text-xs text-gray-500">{item.vendor}</p>
              </div>
              <p className="font-semibold text-gray-900">KES {item.price.toLocaleString()}</p>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-dashed border-gray-200">
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm text-gray-500">Total Amount</p>
            <p className="text-2xl font-bold text-gray-900">KES {receipt.total.toLocaleString()}</p>
          </div>
          <p className="text-[10px] text-gray-400 font-mono uppercase">TX ID: {receipt.transactionId}</p>
        </div>

        <div className="flex gap-3 pt-2">
          <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium transition-colors">
            <Download className="w-4 h-4" />
            Save PDF
          </button>
          <button className="w-12 flex items-center justify-center py-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
