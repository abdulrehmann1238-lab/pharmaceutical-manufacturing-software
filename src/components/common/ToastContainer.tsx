import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import type { ToastMessage } from '../../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const iconMap = {
          success: <CheckCircle2 className="w-4 h-4 text-[#3D8064] shrink-0" />,
          warning: <AlertTriangle className="w-4 h-4 text-[#B68A48] shrink-0" />,
          danger: <XCircle className="w-4 h-4 text-[#B85E59] shrink-0" />,
          info: <Info className="w-4 h-4 text-[#64869A] shrink-0" />,
        };
        return (
          <div
            key={toast.id}
            className="pointer-events-auto bg-white border border-[#E4EAE5] rounded-lg shadow-lg p-3.5 flex items-start gap-3 animate-page-enter"
          >
            <div className="mt-0.5">{iconMap[toast.tone]}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#26342F]">{toast.title}</p>
              {toast.description && (
                <p className="text-xs text-[#718079] mt-0.5">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="text-[#718079] hover:text-[#26342F] p-0.5 rounded"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
