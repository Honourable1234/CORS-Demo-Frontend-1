import { METHOD_COLORS } from '../utils'

interface Props {
  methods: string[]
}

export default function AllowedMethods({ methods }: Props) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white px-5 py-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
        Allowed Methods for {window.location.origin}
      </p>
      <div className="flex flex-wrap gap-2">
        {methods.length === 0
          ? <span className="text-sm text-gray-400">None retrieved</span>
          : methods.map(m => (
            <span key={m} className={`rounded border px-2 py-0.5 text-xs font-bold ${METHOD_COLORS[m] ?? 'bg-gray-100 text-gray-700 border-gray-200'}`}>
              {m}
            </span>
          ))}
      </div>
    </div>
  )
}
