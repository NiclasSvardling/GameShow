import useLocalStorage from '../../Hooks/localStorageHook'
import type { TeamModel } from '../../Model/TeamModel'
import { NiButton } from './NiButton'

interface ScoreboardViewProps {
  onClose?: () => void
}

export const ScoreboardView: React.FC<ScoreboardViewProps> = ({ onClose }) => {
  const [teams] = useLocalStorage<TeamModel[] | undefined>('Teams', undefined)
  const rankedTeams = [...(teams ?? [])].sort(
    (first, second) => second.Score - first.Score || first.TeamId - second.TeamId,
  )

  return (
    <div className='fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-[#060818] text-white'>
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-30'
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,211,238,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,.12) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to bottom, black, transparent 90%)',
        }}
      />
      <header className='relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-cyan-300/15 bg-slate-950/80 px-4 py-3 shadow-[0_8px_40px_rgba(2,6,23,.4)] backdrop-blur-xl sm:px-8'>
        <div className='text-xs font-black uppercase tracking-[0.25em] text-cyan-300'>
          Game Show // Standings
        </div>
        {onClose && (
          <NiButton
            Text='Return to console'
            className='px-4 py-2 text-sm'
            onClick={onClose}
          />
        )}
      </header>

      <div className='relative z-10 mx-auto flex w-full max-w-[1300px] flex-1 flex-col justify-center gap-8 px-4 py-8 sm:px-8'>
        <div className='text-center'>
          <div className='mb-3 inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.35em] text-fuchsia-300 sm:text-xs'>
            <span className='h-px w-8 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
            Live scoreboard
            <span className='h-px w-8 bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,.9)]' />
          </div>
          <h1 className='text-4xl font-black uppercase tracking-wide text-white drop-shadow-[0_0_20px_rgba(34,211,238,.22)] sm:text-6xl'>
            Current standings
          </h1>
          <p className='mt-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 sm:text-sm'>
            Teams ranked by points
          </p>
        </div>

        {rankedTeams.length > 0 ? (
          <ol aria-label='Teams ranked by score' className='grid gap-3 sm:gap-4'>
            {rankedTeams.map((team, index) => (
              <li
                key={team.TeamId}
                className={`grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border px-3 py-4 shadow-[0_12px_36px_rgba(2,6,23,.35)] sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:gap-5 sm:px-6 sm:py-5 ${
                  index === 0
                    ? 'border-amber-300/45 bg-gradient-to-r from-amber-400/10 via-fuchsia-400/[0.05] to-cyan-400/[0.04]'
                    : 'border-cyan-300/20 bg-slate-950/75'
                }`}>
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border font-mono text-lg font-black sm:h-14 sm:w-14 sm:text-xl ${
                    index === 0
                      ? 'border-amber-300/50 bg-amber-300/10 text-amber-100 shadow-[0_0_24px_rgba(252,211,77,.14)]'
                      : 'border-cyan-300/25 bg-cyan-400/[0.06] text-cyan-100'
                  }`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className='flex min-w-0 items-center gap-3 sm:gap-4'>
                  <span
                    aria-hidden='true'
                    className={`h-3 w-3 shrink-0 rounded-full ring-2 ring-white/10 ${team.Color || 'bg-cyan-400'}`}
                  />
                  <div className='min-w-0'>
                    <div className='truncate text-lg font-black text-white sm:text-2xl'>
                      {team.TeamName}
                    </div>
                    {index === 0 && (
                      <div className='mt-1 text-[9px] font-black uppercase tracking-[0.2em] text-amber-200 sm:text-[10px]'>
                        Current leader
                      </div>
                    )}
                  </div>
                </div>
                <div className='flex items-baseline gap-2 text-right'>
                  <span
                    className={`font-mono text-3xl font-black tabular-nums sm:text-5xl ${
                      index === 0 ? 'text-amber-100' : 'text-fuchsia-100'
                    }`}>
                    {team.Score}
                  </span>
                  <span className='text-[9px] font-black uppercase tracking-[0.15em] text-slate-400 sm:text-xs'>
                    PTS
                  </span>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className='rounded-2xl border border-cyan-300/20 bg-slate-950/75 px-6 py-10 text-center shadow-[0_12px_36px_rgba(2,6,23,.35)]'>
            <div className='text-lg font-black uppercase tracking-[0.18em] text-cyan-100'>
              No teams yet
            </div>
            <p className='mt-2 text-sm text-slate-400'>The scoreboard will appear here once teams are added.</p>
          </div>
        )}
      </div>
    </div>
  )
}
