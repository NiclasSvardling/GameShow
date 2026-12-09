
interface NiButtonProps {
  Text: string
  onClick: () => void
  disable?: boolean
  className?: string
}

export const NiButton: React.FC<NiButtonProps> = ({ Text, onClick, disable, className }) => {
  return (
    <button
      type='button'
      disabled={disable}
      className={`inline-flex items-center justify-center rounded-lg border border-cyan-300/40 bg-slate-950/80 px-6 py-3 font-bold text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,.10)] transition duration-300 hover:border-fuchsia-400/60 hover:bg-fuchsia-500/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${className ?? ''}`}
      onClick={onClick}>
      {Text}
    </button>
  )
}