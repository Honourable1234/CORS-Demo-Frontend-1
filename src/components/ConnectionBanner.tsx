import type { BannerState } from '../types'

interface Props {
  state: BannerState
  onRecheck: () => void
}

const config: Record<BannerState, { cls: string; text: string }> = {
  checking: { cls: 'bg-gray-200 text-gray-700', text: 'Checking connection to backend...' },
  connected: { cls: 'bg-green-100 text-green-800 border border-green-300', text: `Connected — ${window.location.origin} is allowed` },
  blocked: { cls: 'bg-red-100 text-red-800 border border-red-300', text: 'Blocked — this origin is not permitted. Go to the dashboard to enable access.' },
}

export default function ConnectionBanner({ state, onRecheck }: Props) {
  return (
    <div className={`flex items-center justify-between rounded-lg px-4 py-3 ${config[state].cls}`}>
      <span className="text-sm font-medium">{config[state].text}</span>
      <button
        onClick={onRecheck}
        className="ml-4 shrink-0 cursor-pointer rounded bg-white/70 px-3 py-1 text-xs font-semibold shadow-sm hover:bg-white transition"
      >
        Re-check
      </button>
    </div>
  )
}
