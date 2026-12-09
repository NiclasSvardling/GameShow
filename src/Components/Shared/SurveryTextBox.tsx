import type { Dispatch, SetStateAction } from 'react'
import type {
  SurveryEntryClientModel,
  SurveryGuessModel,
} from '../../Model/SurveryGuessModel'

interface SurveryTextBoxProps {
  surveyBox: SurveryEntryClientModel
  index: number
  controller: boolean
  setSurvey: Dispatch<SetStateAction<SurveryGuessModel | undefined>>
}

export const SurveryTextBox: React.FC<SurveryTextBoxProps> = ({
  surveyBox,
  index,
  controller,
  setSurvey,
}) => {
  const revealed = surveyBox.isRevealed
  const hiddenFaceStyle = controller
    ? 'border-cyan-300/25 bg-gradient-to-br from-slate-950 via-slate-950 to-indigo-950'
    : 'border-cyan-300/30 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950'
  const revealedFaceStyle = controller
    ? 'border-emerald-300/60 bg-gradient-to-br from-emerald-950 via-slate-950 to-cyan-950 shadow-[0_0_24px_rgba(52,211,153,.12)]'
    : 'border-fuchsia-300/60 bg-gradient-to-br from-fuchsia-950 via-slate-950 to-cyan-950 shadow-[0_0_24px_rgba(232,121,249,.12)]'

  return (
    <button
      type='button'
      disabled={!controller}
      aria-pressed={controller ? revealed : undefined}
      aria-label={`Response ${index}: ${
        controller || revealed ? surveyBox.entry : `option ${index}, locked`
      }`}
      onClick={() => {
        if (!controller) return
        if (!revealed) {
          const audio = new Audio('/GameShow/correct.mp3')
          void audio.play()
        }
        setSurvey(previous => {
          if (!previous?.surveyEntries) return previous
          return {
            ...previous,
            surveyEntries: previous.surveyEntries.map(entry =>
              entry.id === surveyBox.id ? { ...entry, isRevealed: !entry.isRevealed } : entry,
            ),
          }
        })
      }}
      className={`relative min-h-28 w-full min-w-0 appearance-none border-0 bg-transparent p-0 text-center text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:min-h-32 ${
        controller ? 'cursor-pointer' : 'cursor-default'
      } disabled:cursor-default disabled:opacity-100`}
      style={{ perspective: '1000px' }}>
      <span
        className='relative block min-h-28 w-full sm:min-h-32'
        style={{
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s',
          transform: revealed ? 'rotateX(180deg)' : 'rotateX(0)',
        }}>
        <span
          className={`absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border px-4 py-4 text-white sm:px-5 ${hiddenFaceStyle}`}
          style={{ backfaceVisibility: 'hidden' }}>
          <span className='pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-300 opacity-80' />
          <span className='flex w-full items-center justify-between gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-cyan-200/70 sm:text-[10px]'>
            <span>Response {String(index).padStart(2, '0')}</span>
            <span className='text-slate-400'>
              {controller ? 'Click to reveal' : 'Locked'}
            </span>
          </span>
          <span className='break-words text-xl font-bold leading-tight sm:text-2xl'>
            {controller ? surveyBox.entry : String(index)}
          </span>
        </span>

        <span
          className={`absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border px-4 py-4 text-white sm:px-5 ${revealedFaceStyle}`}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateX(180deg)',
          }}>
          <span className='pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-300 opacity-80' />
          <span className='flex w-full items-center justify-between gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-cyan-100/80 sm:text-[10px]'>
            <span>Response {String(index).padStart(2, '0')}</span>
            <span className='text-emerald-200'>Revealed</span>
          </span>
          <span className='break-words text-xl font-bold leading-tight sm:text-2xl'>
            {surveyBox.entry}
          </span>
        </span>
      </span>
    </button>
  )
}
