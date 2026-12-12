import { useStore } from '../../context/StoreContext'

export default function Toast() {
  const { toast, dismissToast } = useStore()
  if (!toast) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[80] flex justify-center px-4">
      <div
        className={`pointer-events-auto flex items-center gap-3 rounded-[10px] border px-4 py-3 shadow-card ${
          toast.type === 'error'
            ? 'border-[#F0D2D2] bg-[#FFF8F8] text-[#A83E3E]'
            : 'border-[#DCEFE2] bg-white text-ink'
        }`}
        role="status"
        aria-live="polite"
      >
        <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[13px] ${toast.type === 'error' ? 'bg-[#FBEAEA]' : 'bg-successBg text-success'}`}>
          {toast.type === 'error' ? '!' : '✓'}
        </span>
        <p className="text-[14px] font-medium">{toast.message}</p>
        <button onClick={dismissToast} className="ml-2 text-[13px] text-muted hover:text-ink" aria-label="Dismiss notification">
          Close
        </button>
      </div>
    </div>
  )
}
