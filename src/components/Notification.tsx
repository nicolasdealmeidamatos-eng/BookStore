import { CheckCircle, XCircle, Info, X } from 'lucide-react';

interface Props {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
}

export function Notification({ message, type, onClose }: Props) {
  const config = {
    success: { bg: 'bg-emerald-500/95', icon: <CheckCircle size={20} /> },
    error: { bg: 'bg-red-500/95', icon: <XCircle size={20} /> },
    info: { bg: 'bg-blue-500/95', icon: <Info size={20} /> },
  };

  const { bg, icon } = config[type];

  return (
    <div 
      className="fixed top-4 right-4 z-[100] animate-[slideIn_0.3s_ease-out]"
      role="alert"
      aria-live="assertive"
    >
      <div className={`flex items-center gap-3 rounded-xl px-5 py-3.5 shadow-2xl backdrop-blur-sm text-white ${bg}`}>
        {icon}
        <span className="font-medium text-sm max-w-xs">{message}</span>
        <button 
          onClick={onClose} 
          className="ml-2 hover:opacity-70 transition-opacity"
          aria-label="Fechar notificação"
        >
          <X size={16} />
        </button>
      </div>
      {/* Progress bar */}
      <div className="mt-1 h-0.5 rounded-full bg-white/20 overflow-hidden mx-1">
        <div className="h-full bg-white/60 rounded-full animate-[progress_3.5s_linear_forwards]" />
      </div>
    </div>
  );
}
