import { useStore } from '../../context/StoreContext'

export default function Toast() {
  const { toast, dismissToast } = useStore()
  if (!toast) return null
  return (
    <div className="pointer-events-none fixed inset-x-0 top-5 z-[80] flex justify-center px-4">
      <div
        className={`pointer-events-auto flex items-center gap-3 rounded-full border px-5 py-2.5 shadow-card backdrop-blur-md ${
          toast.type === 'error'
            ? 'border-[#EBCACA] bg-[#FFF8F8]/95 text-[#A13B3B]'
            : 'border-line bg-white/95 text-ink'
        }`}
        role="status"
        aria-live="polite"
      >
        <span
          className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
            toast.type === 'error' ? 'bg-[#FBEAEA] text-[#A13B3B]' : 'bg-successBg text-success'
          }`}
        >
          {toast.type === 'error' ? '!' : '✓'}
        </span>
        <p className="text-[13px] font-medium">{toast.message}</p>
        <button
          type="button"
          onClick={dismissToast}
          className="ml-1 text-[12px] text-soft transition-colors hover:text-ink"
          aria-label="Dismiss notification"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
