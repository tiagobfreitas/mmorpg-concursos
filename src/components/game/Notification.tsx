/**
 * 🔔 NOTIFICAÇÕES
 * Sistema de alertas e mensagens temporárias
 */

import { useEffect } from 'react';
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react';

interface NotificationProps {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  onClose: () => void;
}

export default function Notification({ 
  message, 
  type, 
  duration = 5000,
  onClose 
}: NotificationProps) {
  
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-6 h-6" />,
    error: <XCircle className="w-6 h-6" />,
    info: <Info className="w-6 h-6" />,
    warning: <AlertTriangle className="w-6 h-6" />
  };

  const colors = {
    success: 'from-green-600 to-green-700 border-green-500',
    error: 'from-red-600 to-red-700 border-red-500',
    info: 'from-blue-600 to-blue-700 border-blue-500',
    warning: 'from-yellow-600 to-yellow-700 border-yellow-500'
  };

  return (
    <div className={`
      bg-gradient-to-r ${colors[type]} 
      border-2 rounded-xl p-4 shadow-2xl 
      min-w-[300px] max-w-md
      animate-slide-down
    `}>
      <div className="flex items-start gap-3">
        <div className="text-white">
          {icons[type]}
        </div>
        <div className="flex-1">
          <p className="text-white font-medium">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-white/70 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-1 bg-white/20 rounded-full overflow-hidden">
        <div 
          className="h-full bg-white/50 animate-notification-progress"
          style={{
            animation: `notificationProgress ${duration}ms linear`
          }}
        />
      </div>
    </div>
  );
}
