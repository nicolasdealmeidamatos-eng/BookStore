import { AlertTriangle, X } from 'lucide-react';

interface Props {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({ message, onConfirm, onCancel }: Props) {
  return (
    <div 
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-label="Confirmar ação"
    >
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-slate-800 p-6 animate-[scaleIn_0.2s_ease-out] shadow-2xl">
        <div className="flex items-start justify-between mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20">
            <AlertTriangle size={24} className="text-amber-400" />
          </div>
          <button onClick={onCancel} className="rounded-lg p-1 text-slate-400 hover:bg-white/5 transition-colors" aria-label="Fechar">
            <X size={18} />
          </button>
        </div>
        <h3 className="text-lg font-bold text-white mb-2">Confirmar ação</h3>
        <p className="text-sm text-slate-400 mb-6">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-xl border border-white/10 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/5 transition-all"
          >
            Cancelar
          </button>
          <button
            onClick={() => { onConfirm(); onCancel(); }}
            className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-bold text-white hover:bg-red-600 transition-all"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
