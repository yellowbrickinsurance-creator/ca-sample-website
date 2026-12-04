import React from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts } = useApp();
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border text-sm font-medium transition-all ${
            t.type === 'error'
              ? 'bg-red-950 text-white border-red-800'
              : t.type === 'info'
              ? 'bg-[#0B1F3A] text-white border-[#C99A3B]/40'
              : 'bg-[#0B1F3A] text-white border-[#C99A3B]'
          }`}
        >
          {t.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
          ) : t.type === 'info' ? (
            <Info className="w-4 h-4 text-[#C99A3B] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#C99A3B] shrink-0" />
          )}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
