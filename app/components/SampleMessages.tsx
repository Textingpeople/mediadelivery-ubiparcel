import { colors, sampleMessages } from '@/lib/siteConfig';

export default function SampleMessages() {
  return (
    <ol className="space-y-4 list-none p-0 m-0">
      {sampleMessages.map((m, i) => (
        <li
          key={i}
          className="flex gap-4 rounded-xl p-4"
          style={{ background: '#fff', border: `1px solid ${colors.border}` }}
        >
          <span
            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: colors.accentBg, color: colors.accent }}
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: colors.accent }}
            >
              {m.type}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: colors.text }}>{m.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
