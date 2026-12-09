import { SetStateAction, useEffect, useState } from 'react'
import { TeamModel } from '../../Model/TeamModel'

interface TeamBoxProps {
  team: TeamModel
  allowEdit: boolean
  setTeams: React.Dispatch<SetStateAction<TeamModel[] | undefined>>
}

export const TeamBox: React.FC<TeamBoxProps> = ({ team, allowEdit, setTeams }) => {
  const [openContex, setOpenContext] = useState(false)
  const [teamClassName, setTeamClassName] = useState('')
  const [teamItem, setTeamItem] = useState(team)

  const deleteTeam = (team: TeamModel) => {
    if (!window.confirm(`Delete ${team.TeamName} from the scoreboard?`)) return

    const storage = localStorage.getItem('Teams')
    const allTeams: TeamModel[] = storage ? JSON.parse(storage) : []

    setTeams(allTeams.filter(existingTeam => existingTeam.TeamId !== team.TeamId))
    setOpenContext(false)
  }

  useEffect(() => {
    if (team.Score != teamItem.Score) {
      const scoreChangeStyle =
        team.Score > teamItem.Score
          ? 'ring-2 ring-emerald-400/70 shadow-[0_0_20px_rgba(52,211,153,.22)]'
          : 'ring-2 ring-rose-400/70 shadow-[0_0_20px_rgba(251,113,133,.22)]'

      setTeamClassName(scoreChangeStyle)
      setTeamItem(team)
      const timeoutId = setTimeout(() => {
        setTeamClassName('')
      }, 500)

      return () => clearTimeout(timeoutId)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [team])

  return (
    <div
      className={`relative flex min-w-0 items-center gap-2 rounded-xl border border-cyan-300/20 bg-slate-950/85 px-3 py-2 shadow-[inset_0_0_18px_rgba(34,211,238,.04)] ${teamClassName}`}
      onContextMenu={event => {
        if (!allowEdit) return
        event.preventDefault()
        setOpenContext(!openContex)
      }}>
      <span
        aria-hidden='true'
        className={`h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white/10 ${teamItem.Color || 'bg-cyan-400'}`}
      />
      <span className='max-w-36 truncate text-sm font-bold text-white' title={teamItem.TeamName}>
        {teamItem.TeamName}
      </span>
      <span className='h-6 w-px shrink-0 bg-cyan-300/20' />
      <span className='rounded-lg border border-fuchsia-300/25 bg-fuchsia-400/10 px-2 py-1 font-mono text-lg font-black leading-none text-fuchsia-100'>
        {teamItem.Score}
      </span>
      <span className='text-[9px] font-black uppercase tracking-[0.12em] text-slate-400'>PTS</span>
      {allowEdit && (
        <button
          type='button'
          aria-label={`Delete ${teamItem.TeamName}`}
          title={`Delete ${teamItem.TeamName}`}
          onClick={() => deleteTeam(teamItem)}
          className='ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-rose-300/25 bg-rose-400/5 text-base font-bold text-rose-200 transition hover:border-rose-300/70 hover:bg-rose-400/15'>
          ×
        </button>
      )}
      {openContex && allowEdit && (
        <div className='absolute bottom-full left-0 z-50 mb-2 w-40 rounded-xl border border-rose-300/25 bg-slate-950/95 p-2 text-sm shadow-xl backdrop-blur-xl'>
          <button
            type='button'
            onClick={() => deleteTeam(teamItem)}
            className='w-full rounded-lg px-3 py-2 text-left font-bold text-rose-200 transition hover:bg-rose-400/10'>
            Remove team
          </button>
        </div>
      )}
    </div>
  )
}
