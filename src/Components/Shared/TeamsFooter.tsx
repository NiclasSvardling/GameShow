import { TeamModel } from '../../Model/TeamModel'
import { TeamBox } from './TeamBox'
import useLocalStorage from '../../Hooks/localStorageHook'

interface TeamsFooterProps {
  isController?: boolean
}

export const TeamsFooter: React.FC<TeamsFooterProps> = ({ isController }) => {
  const editable = isController ?? false
  const [teams, setTeams] = useLocalStorage<TeamModel[] | undefined>('Teams', undefined)

  const updateTeam = (team: TeamModel): void => {
    setTeams(prevTeams => {
      const updatedTeams = prevTeams?.map(t => {
        if (t.TeamId === team.TeamId) {
          return { ...t, Score: team.Score }
        }
        return t
      })
      return updatedTeams
    })
  }

  if (!teams?.length) return null

  return (
    <footer className='fixed inset-x-0 bottom-0 z-30 px-3 pb-3'>
      <div className='mx-auto flex w-full max-w-[1600px] items-center gap-2 rounded-2xl border border-cyan-300/25 bg-slate-950/90 p-2 text-white shadow-[0_0_30px_rgba(34,211,238,.12)] backdrop-blur-xl sm:gap-3 sm:px-3'>
        <div className='hidden shrink-0 px-2 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300 md:block'>
          Scoreboard
        </div>
        <div className='flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1'>
          {teams.map(t => (
            <div
              key={t.TeamId}
              className='flex shrink-0 items-center gap-1 rounded-2xl border border-cyan-300/15 bg-slate-900/70 p-1'>
              {editable && (
                <button
                  type='button'
                  aria-label={`Decrease ${t.TeamName} score`}
                  onClick={() => updateTeam({ ...t, Score: t.Score - 1 })}
                  className='flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/25 bg-slate-950 text-lg font-black text-cyan-100 transition hover:border-rose-300/60 hover:bg-rose-400/10 hover:text-rose-200'>
                  −
                </button>
              )}
              <TeamBox setTeams={setTeams} allowEdit={editable} team={t}></TeamBox>
              {editable && (
                <button
                  type='button'
                  aria-label={`Increase ${t.TeamName} score`}
                  onClick={() => updateTeam({ ...t, Score: t.Score + 1 })}
                  className='flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/25 bg-slate-950 text-lg font-black text-cyan-100 transition hover:border-emerald-300/60 hover:bg-emerald-400/10 hover:text-emerald-200'>
                  +
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
