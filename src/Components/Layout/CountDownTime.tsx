import { useEffect, useState } from 'react'
import useLocalStorage from '../../Hooks/localStorageHook'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHourglass } from '@fortawesome/free-regular-svg-icons/faHourglass'

export const CountDownTime: React.FC = () => {
  const [endsAt, setEndsAt] = useLocalStorage<number | undefined>('CountDownEndsAt', undefined)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (endsAt === undefined) return

    let timeout: number | undefined
    const updateTime = () => {
      const currentTime = Date.now()
      setNow(currentTime)

      const remainingMilliseconds = endsAt - currentTime
      if (remainingMilliseconds <= 0) {
        setEndsAt(undefined)
        return
      }

      const displayedSeconds = Math.ceil(remainingMilliseconds / 1000)
      const millisecondsToNextSecond =
        remainingMilliseconds - Math.max(0, displayedSeconds - 1) * 1000
      timeout = window.setTimeout(updateTime, millisecondsToNextSecond)
    }

    updateTime()
    return () => {
      if (timeout !== undefined) window.clearTimeout(timeout)
    }
  }, [endsAt, setEndsAt])

  if (endsAt === undefined || !Number.isFinite(endsAt)) return null

  const remaining = Math.ceil((endsAt - now) / 1000)
  if (remaining <= 0) return null

  const hours = Math.floor(remaining / 3600)
  const minutes = Math.floor((remaining % 3600) / 60)
  const seconds = remaining % 60
  const timeLabel =
    hours > 0
      ? `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  const isUrgent = remaining <= 10

  return (
    <aside
      role='timer'
    aria-label={`${remaining} seconds remaining`}
    aria-live='off'
    className={`fixed right-5 top-28 z-40 min-w-44 rounded-2xl border px-5 py-3 text-center shadow-2xl backdrop-blur-md transition-colors ${
        isUrgent
          ? 'border-rose-400/70 bg-slate-950/90 shadow-[0_0_30px_rgba(244,63,94,.25)]'
          : 'border-cyan-300/50 bg-slate-950/85 shadow-[0_0_30px_rgba(34,211,238,.18)]'
      }`}>
      <div
        className={`mb-1 text-[10px] font-black uppercase tracking-[0.3em] ${
          isUrgent ? 'text-rose-300' : 'text-cyan-300'
        }`}>
        Countdown
      </div>
      <div
        className={`flex items-center justify-center gap-3 font-mono text-5xl font-black tabular-nums ${
          isUrgent ? 'text-rose-100' : 'text-white'
        }`}>
        <FontAwesomeIcon className='text-2xl opacity-80' icon={faHourglass} />
        <span>{timeLabel}</span>
      </div>
      <div className='mt-1 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400'>
        Remaining
      </div>
    </aside>
  )
}
