import useLocalStorage from '../../Hooks/localStorageHook'
import {
  TimelineShowdownEvent,
  TimelineShowdownState,
} from '../../Model/TimelineShowdownModel'
import { NiButton } from '../Shared/NiButton'

interface TimelineShowdownProps {
  isController?: boolean
}

const eventDateFormatter = new Intl.DateTimeFormat('sv-SE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

const getEventTimestamp = (event: TimelineShowdownEvent) =>
  event.date ? Date.parse(`${event.date}T00:00:00Z`) : Date.UTC(event.year, 0, 1)

const formatEventDate = (event: TimelineShowdownEvent) =>
  event.date
    ? eventDateFormatter.format(new Date(`${event.date}T00:00:00Z`))
    : String(event.year)

export const TimelineShowdown: React.FC<TimelineShowdownProps> = ({ isController }) => {
  const [game, setGame] = useLocalStorage<TimelineShowdownState | undefined>(
    'TimelineShowdown',
    undefined,
  )

  if (!game?.rounds.length) {
    return (
      <div className='rounded-2xl border border-cyan-400/30 bg-slate-950/70 px-8 py-6 text-center text-lg font-black tracking-[0.18em] text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,.12)]'>
        WAITING FOR TIMELINE ROUND
      </div>
    )
  }

  const round = game.rounds[game.currentRoundIndex]
  if (!round) return null

  const orderedEvents = [...round.events].sort(
    (first, second) =>
      getEventTimestamp(first) - getEventTimestamp(second) ||
      first.id.localeCompare(second.id),
  )
  const revealedCount = Math.max(0, Math.min(game.revealedCount, orderedEvents.length))
  const revealedEvents = orderedEvents.slice(0, revealedCount)

  const setRound = (index: number) => {
    setGame(previous =>
      previous
        ? { ...previous, currentRoundIndex: index, revealedCount: 0 }
        : previous,
    )
  }

  return (
    <main
      className={`mx-auto w-full text-white ${
        isController ? 'max-w-[900px] px-2 py-1' : 'max-w-[1900px] px-4 py-6'
      }`}>
      {!isController && (
        <header className='mb-6 text-center'>
          <div className='mb-2 inline-flex items-center gap-3 text-xs font-black tracking-[0.4em] text-cyan-300'>
            <span className='h-px w-10 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
            TIMELINE SHOWDOWN
            <span className='h-px w-10 bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,.9)]' />
          </div>
          <h1 className='text-4xl font-black uppercase tracking-wide text-white drop-shadow-[0_0_18px_rgba(34,211,238,.35)] md:text-6xl'>
            When did it happen?
          </h1>
        </header>
      )}

      <section
        className={`mx-auto w-full rounded-[2rem] border border-cyan-300/30 bg-slate-950/85 shadow-[0_0_0_1px_rgba(168,85,247,.18),0_24px_70px_rgba(7,11,40,.75),0_0_36px_rgba(34,211,238,.12)] ${
          isController
            ? 'max-w-[760px] p-2'
            : 'max-w-[1600px] p-5 md:p-8'
        }`}>
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b border-cyan-300/15 ${
            isController ? 'mb-2 pb-2' : 'mb-5 pb-4'
          }`}>
          <div>
            <div
              className={`font-black uppercase tracking-[0.28em] text-cyan-300 ${
                isController ? 'text-[10px]' : 'text-xs'
              }`}>
              {round.category}
            </div>
            <h2
              className={`mt-2 font-bold ${
                isController ? 'text-sm' : 'text-2xl md:text-3xl'
              }`}>
              {round.title}
            </h2>
          </div>
          <div
            className={`rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 font-black text-fuchsia-200 ${
              isController ? 'px-2 py-1 text-[10px]' : 'px-4 py-2 text-sm'
            }`}>
            ROUND {String(game.currentRoundIndex + 1).padStart(2, '0')} /{' '}
            {String(game.rounds.length).padStart(2, '0')}
          </div>
        </div>

        <div
          className={`font-black uppercase tracking-[0.2em] text-slate-400 ${
            isController ? 'mb-2 text-[10px]' : 'mb-3 text-xs'
          }`}>
          Arrange these from earliest to latest
        </div>
        <div className={`grid sm:grid-cols-2 ${isController ? 'gap-2' : 'gap-3 2xl:grid-cols-4'}`}>
          {round.events.map((event, index) => (
            <div
              key={event.id}
              className={`flex items-center rounded-xl border border-cyan-300/15 bg-slate-900/80 ${
                isController
                  ? 'min-h-12 gap-1.5 p-1.5'
                  : 'min-h-32 gap-4 p-5 md:p-6'
              }`}>
              <span
                className={`flex shrink-0 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10 font-black text-cyan-200 ${
                  isController ? 'h-7 w-7 text-xs' : 'h-12 w-12 text-lg'
                }`}>
                {String.fromCharCode(65 + index)}
              </span>
              <span
                className={`font-semibold leading-snug ${
                  isController ? 'text-xs' : 'text-xl md:text-2xl'
                }`}>
                {event.description}
              </span>
            </div>
          ))}
        </div>

        {!isController && (
          <div className='mt-6 rounded-2xl border border-fuchsia-300/20 bg-slate-900/70 p-5 md:p-8'>
            <div className='mb-4 flex flex-wrap items-center justify-between gap-2'>
              <h3 className='text-base font-black uppercase tracking-[0.22em] text-fuchsia-200'>
                Timeline reveal
              </h3>
              <span className='text-xs font-bold uppercase tracking-[0.16em] text-slate-400'>
                {revealedCount} / {orderedEvents.length} revealed
              </span>
            </div>
            {revealedEvents.length === 0 ? (
              <div className='rounded-xl border border-dashed border-slate-600/70 px-4 py-6 text-center text-base font-semibold text-slate-400'>
                The correct order is still sealed
              </div>
            ) : (
              <ol className='grid gap-2 sm:grid-cols-2 2xl:grid-cols-4'>
                {revealedEvents.map((event, index) => (
                  <li
                    key={event.id}
                    className='flex items-center gap-3 rounded-xl border border-fuchsia-300/20 bg-fuchsia-500/5 p-4'>
                    <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fuchsia-400/15 text-base font-black text-fuchsia-200'>
                      {index + 1}
                    </span>
                    <span className='min-w-0 flex-1 text-base font-semibold text-slate-100'>
                      {event.description}
                    </span>
                    <span className='text-2xl font-black tabular-nums text-amber-200'>
                      {formatEventDate(event)}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </section>

      {isController && (
        <section className='mx-auto mt-2 flex max-w-[760px] flex-col gap-1.5 rounded-2xl border border-fuchsia-400/25 bg-slate-950/75 p-2 shadow-[0_0_28px_rgba(168,85,247,.1)]'>
          <div className='flex flex-wrap justify-center gap-2'>
            <NiButton
              Text='< Previous round'
              className='px-3 py-1.5 text-xs'
              disable={game.currentRoundIndex === 0}
              onClick={() => setRound(game.currentRoundIndex - 1)}
            />
            <NiButton
              Text='Next round >'
              className='px-3 py-1.5 text-xs'
              disable={game.currentRoundIndex === game.rounds.length - 1}
              onClick={() => setRound(game.currentRoundIndex + 1)}
            />
            <NiButton
              Text='Reveal next event'
              className='px-3 py-1.5 text-xs'
              disable={revealedCount === orderedEvents.length}
              onClick={() =>
                setGame(previous =>
                  previous
                    ? {
                        ...previous,
                        revealedCount: Math.min(
                          previous.revealedCount + 1,
                          orderedEvents.length,
                        ),
                      }
                    : previous,
                )
              }
            />
            <NiButton
              Text='Reveal full timeline'
              className='px-3 py-1.5 text-xs'
              disable={revealedCount === orderedEvents.length}
              onClick={() =>
                setGame(previous =>
                  previous
                    ? { ...previous, revealedCount: orderedEvents.length }
                    : previous,
                )
              }
            />
            <NiButton
              Text='Reset round'
              className='border-slate-500/40 px-3 py-1.5 text-xs text-slate-300 shadow-none'
              disable={revealedCount === 0}
              onClick={() =>
                setGame(previous =>
                  previous ? { ...previous, revealedCount: 0 } : previous,
                )
              }
            />
          </div>
          <div className='text-center text-xs font-semibold text-amber-200'>
            {revealedCount} / {orderedEvents.length} revealed · Award points using the scoreboard.
          </div>
          <details className='rounded-xl border border-slate-700/70 bg-slate-950/60 p-3'>
            <summary className='cursor-pointer text-xs font-black uppercase tracking-[0.18em] text-slate-300'>
              Presenter answer key
            </summary>
            <ol className='mt-3 grid gap-2 sm:grid-cols-2'>
              {orderedEvents.map((event, index) => (
                <li key={event.id} className='text-sm text-slate-300'>
                  <span className='mr-2 font-black text-cyan-300'>{index + 1}.</span>
                  {formatEventDate(event)} — {event.description}
                </li>
              ))}
            </ol>
          </details>
        </section>
      )}
    </main>
  )
}
