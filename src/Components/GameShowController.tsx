import { useEffect, useState } from 'react'
import { NameGameBox } from './Shared/NameGameBox'
import { NameGameItemReveal, NameGameModel } from '../Model/NameGameModel'
import { NiButton } from './Shared/NiButton'
import { TriviaQuestionBox } from './Shared/TriviaQuestionbox'
import { TriviaGameModel, TriviaQuestionModel } from '../Model/TriviaModel'
import { TeamModel } from '../Model/TeamModel'
import { ScoreboardView } from './Shared/ScoreboardView'
import { TeamsFooter } from './Shared/TeamsFooter'
import { TranslateSongGameBox } from './Shared/TranslateSongGameBox'
import { TranslateSongModel } from '../Model/TranslateSongModel'
import useLocalStorage from '../Hooks/localStorageHook'
import { SurveryGuessModel } from '../Model/SurveryGuessModel'
import { SurveyFieldBox } from './Shared/SurveyFieldBox'
import { JeopardyGameModel } from '../Model/JeopardyGameModel'
import { JeopardyGame } from './Games/JeopardyGame'
import { MYSTERY_IMAGE_GAME_VERSION, MysteryImageGameState } from '../Model/MysteryImageModel'
import { TimelineShowdownState } from '../Model/TimelineShowdownModel'
import { RealOrFakeGameState } from '../Model/RealOrFakeHeadlineModel'
import { PoetryOrNoetryGameState } from '../Model/PoetryOrNoetryModel'
import { MysteryImageReveal } from './Games/MysteryImageReveal'
import { TimelineShowdown } from './Games/TimelineShowdown'
import { RealOrFakeHeadlines } from './Games/RealOrFakeHeadlines'
import { PoetryOrNoetry } from './Games/PoetryOrNoetry'
import { Dropdown, optionProps } from './Shared/Dropdown'
import {
  fetchJeopardy,
  fetchMysteryImageGame,
  fetchNameGame,
  fetchPoetryOrNoetry,
  fetchRealOrFakeHeadlines,
  fetchSurveyGame,
  fetchTimelineShowdown,
  fetchTranslateGame,
  fetchTriviaGame,
} from '../FakeApi'

export const GameShowController: React.FC = () => {
  const possibleColors = ['bg-[#1cb8ef]', 'bg-[#f1c968]', 'bg-[#82cb80]', 'bg-[#e45861]']

  const [emergencyAdd, setEmergencyAdd] = useState<string>('')
  const [nameGameSearch, setNameGameSearch] = useState('')

  const [timeForCountDown, setTimeForCountDown] = useState(0)
  const [, setCountdownEndsAt] = useLocalStorage<number | undefined>('CountDownEndsAt', undefined)
  const [nameGameField, setNameGameField] = useLocalStorage<NameGameModel | undefined>(
    'NameGame',
    undefined,
  )

  const [jeopardyGame, setJeopardyGame] = useLocalStorage<JeopardyGameModel[] | undefined>(
    'JeopardyGame',
    undefined,
  )
  const [mysteryImageGame, setMysteryImageGame] = useLocalStorage<
    MysteryImageGameState | undefined
  >('MysteryImageGame', undefined)
  const [timelineShowdown, setTimelineShowdown] = useLocalStorage<
    TimelineShowdownState | undefined
  >('TimelineShowdown', undefined)
  const [realOrFakeGame, setRealOrFakeGame] = useLocalStorage<RealOrFakeGameState | undefined>(
    'RealOrFakeHeadlines',
    undefined,
  )
  const [poetryGame, setPoetryGame] = useLocalStorage<PoetryOrNoetryGameState | undefined>(
    'PoetryOrNoetry',
    undefined,
  )

  useEffect(() => {
    if (!mysteryImageGame || mysteryImageGame.version === MYSTERY_IMAGE_GAME_VERSION) return

    let active = true
    fetchMysteryImageGame()
      .then(rounds => {
        if (active) {
          setMysteryImageGame({
            version: MYSTERY_IMAGE_GAME_VERSION,
            rounds,
            currentRoundIndex: 0,
            revealLevel: 0,
            answerRevealed: false,
          })
        }
      })
      .catch(error => {
        console.error('Failed to update saved Mystery Image rounds:', error)
      })

    return () => {
      active = false
    }
  }, [mysteryImageGame, setMysteryImageGame])

  const [currentQuestion, setCurrentQuestion] = useLocalStorage<TriviaGameModel | undefined>(
    'TriviaGame',
    undefined,
  )
  const [translateSong, setTranslateSong] = useLocalStorage<TranslateSongModel[] | undefined>(
    'TranslateSong',
    undefined,
  )
  const [surveyGuess, setSurveyGuess] = useLocalStorage<SurveryGuessModel | undefined>(
    'SurveyGuess',
    undefined,
  )

  const [addedTeam, setAddedTeam] = useState<string | undefined>()
  const [teams, setTeams] = useLocalStorage<TeamModel[] | undefined>('Teams', undefined)
  const [gameType, setGameType] = useLocalStorage<string | undefined>('GameType', undefined)

  const [localAudio, setLocalAudio] = useState<string>('/GameShow/intro.mp3')
  const [loopAudio, setLoopAudio] = useState(false)

  const [audioPlay, setAudioPlay] = useLocalStorage<
    { audio: string; play: boolean; seed?: number; loop?: boolean } | undefined
  >('audioPlay', { audio: '/GameShow/intro.mp3', play: false, seed: Math.random() })

  const startNameGame = async () => {
    //fetchGame()
    const data = await fetchNameGame()
    const temp: NameGameModel = new NameGameModel(data)
    setNameGameSearch('')
    setTimelineShowdown(undefined)
    setRealOrFakeGame(undefined)
    setNameGameField(temp)
    setCurrentQuestion(undefined)
    setTranslateSong(undefined)
    setSurveyGuess(undefined)
    setJeopardyGame(undefined)
    setMysteryImageGame(undefined)
    localStorage.setItem('GameType', '0')
    setPoetryGame(undefined)

    setAudioPlay({ audio: '/GameShow/Transition.mp3', play: true, seed: Math.random() })
  }

  const toStartpage = () => {
    setTimelineShowdown(undefined)
    setRealOrFakeGame(undefined)
    setNameGameField(undefined)
    setCurrentQuestion(undefined)
    setTranslateSong(undefined)
    setSurveyGuess(undefined)
    setJeopardyGame(undefined)
    setMysteryImageGame(undefined)
    localStorage.setItem('GameType', '-1')
    setPoetryGame(undefined)
  }

  const startTriviaGame = async () => {
    // fetchGameTrivia()
    const trivia = await fetchTriviaGame()

    const temp = trivia.map((m, i) => {
      return {
        question: m.question,
        id: m.id,
        options: m.options,
        showOptions: false,
        isCurrent: i === 0,
      } as TriviaQuestionModel
    })
    setTimelineShowdown(undefined)
    setRealOrFakeGame(undefined)
    setCurrentQuestion({ isTransition: false, triviaQuestions: temp })
    setNameGameField(undefined)
    setTranslateSong(undefined)
    setSurveyGuess(undefined)
    setJeopardyGame(undefined)
    setMysteryImageGame(undefined)

    localStorage.setItem('GameType', '1')
    setPoetryGame(undefined)
    setAudioPlay({ audio: '/GameShow/Transition.mp3', play: true, seed: Math.random() })
  }

  const startTranslateGame = async () => {
    //fetchTranslateSong()
    const translate = await fetchTranslateGame()
    const temp = translate.map(m => new TranslateSongModel(m))

    setTimelineShowdown(undefined)
    setRealOrFakeGame(undefined)
    setTranslateSong(temp)
    setNameGameField(undefined)
    setCurrentQuestion(undefined)
    setSurveyGuess(undefined)
    setJeopardyGame(undefined)
    setMysteryImageGame(undefined)
    localStorage.setItem('GameType', '2')
    setPoetryGame(undefined)
    setAudioPlay({ audio: '/GameShow/Transition.mp3', play: true, seed: Math.random() })
  }
  const startSurveyGuessGame = async () => {
    //fetchSurveyGuess()
    const survey = await fetchSurveyGame()
    console.log(survey)
    const temp = new SurveryGuessModel(survey)
    setTimelineShowdown(undefined)
    setRealOrFakeGame(undefined)
    setTranslateSong(undefined)
    setNameGameField(undefined)
    setCurrentQuestion(undefined)
    setJeopardyGame(undefined)
    setMysteryImageGame(undefined)

    setSurveyGuess(temp)

    localStorage.setItem('GameType', '3')
    setPoetryGame(undefined)
    setAudioPlay({ audio: '/GameShow/Transition.mp3', play: true, seed: Math.random() })
  }
  const startJeopardyGame = async () => {
    //fetchJeopardyData()
    const jeopardy = await fetchJeopardy()
    const temp = jeopardy.map(j => new JeopardyGameModel(j))
    setTimelineShowdown(undefined)
    setRealOrFakeGame(undefined)
    setJeopardyGame(temp)
    setTranslateSong(undefined)
    setNameGameField(undefined)
    setCurrentQuestion(undefined)
    setSurveyGuess(undefined)
    setMysteryImageGame(undefined)
    localStorage.setItem('GameType', '4')
    setPoetryGame(undefined)
    setAudioPlay({ audio: '/GameShow/Transition.mp3', play: true, seed: Math.random() })
  }

  const startMysteryImageGame = async () => {
    const rounds = await fetchMysteryImageGame()
    setTimelineShowdown(undefined)
    setRealOrFakeGame(undefined)
    setMysteryImageGame({
      version: MYSTERY_IMAGE_GAME_VERSION,
      rounds,
      currentRoundIndex: 0,
      revealLevel: 0,
      answerRevealed: false,
    })
    setNameGameField(undefined)
    setCurrentQuestion(undefined)
    setTranslateSong(undefined)
    setSurveyGuess(undefined)
    setJeopardyGame(undefined)
    localStorage.setItem('GameType', '5')
    setPoetryGame(undefined)
    setAudioPlay({ audio: '/GameShow/Transition.mp3', play: true, seed: Math.random() })
  }

  const startTimelineShowdown = async () => {
    const rounds = await fetchTimelineShowdown()
    setTimelineShowdown({
      rounds,
      currentRoundIndex: 0,
      revealedCount: 0,
    })
    setRealOrFakeGame(undefined)
    setNameGameField(undefined)
    setCurrentQuestion(undefined)
    setTranslateSong(undefined)
    setSurveyGuess(undefined)
    setJeopardyGame(undefined)
    setMysteryImageGame(undefined)
    localStorage.setItem('GameType', '7')
    setPoetryGame(undefined)
    setAudioPlay({ audio: '/GameShow/Transition.mp3', play: true, seed: Math.random() })
  }

  const startRealOrFakeGame = async () => {
    const headlines = await fetchRealOrFakeHeadlines()
    setRealOrFakeGame({
      headlines,
      currentIndex: 0,
      answerRevealed: false,
    })
    setTimelineShowdown(undefined)
    setNameGameField(undefined)
    setCurrentQuestion(undefined)
    setTranslateSong(undefined)
    setSurveyGuess(undefined)
    setJeopardyGame(undefined)
    setMysteryImageGame(undefined)
    localStorage.setItem('GameType', '8')
    setPoetryGame(undefined)
  }

  const startPoetryOrNoetry = async () => {
    const rounds = await fetchPoetryOrNoetry()
    const shuffledRounds = rounds.map(round => {
      const poems = [...round.poems]
      for (let index = poems.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1))
        const poem = poems[index]
        poems[index] = poems[randomIndex]
        poems[randomIndex] = poem
      }

      return { ...round, poems }
    })

    setPoetryGame({
      rounds: shuffledRounds,
      currentRoundIndex: 0,
      stage: 'intro',
      currentPoemIndex: 0,
      revealedPoemIdsByRound: shuffledRounds.map(() => []),
    })
    setTimelineShowdown(undefined)
    setRealOrFakeGame(undefined)
    setNameGameField(undefined)
    setCurrentQuestion(undefined)
    setTranslateSong(undefined)
    setSurveyGuess(undefined)
    setJeopardyGame(undefined)
    setMysteryImageGame(undefined)
    localStorage.setItem('GameType', '9')
    setAudioPlay({ audio: '/GameShow/Transition.mp3', play: true, seed: Math.random() })
  }

  const revealItem = (nameGame: NameGameItemReveal) => {
    setNameGameField(prev => {
      if (!prev?.NameGame) return prev

      return {
        ...prev,
        NameGame: prev.NameGame.map(n => {
          if (n.id === nameGame.id) {
            return {
              ...n,
              revealed: !n.revealed,
            }
          }
          return n
        }),
      }
    })
  }
  const addTeam = (team: string | undefined) => {
    if (!team) {
      return
    }

    if (teams && teams.length > 0) {
      const freeColor = possibleColors.filter(p => !teams.some(r => r.Color === p)).at(0)
      const newTeam: TeamModel = {
        TeamName: team,
        Score: 0,
        Color: freeColor ?? '',
        TeamId: Math.max(...teams.map(r => r.TeamId)) + 1,
      }

      setTeams([...teams, newTeam])
    } else {
      const newTeam: TeamModel = {
        TeamName: team,
        Score: 0,
        Color: possibleColors.at(0) ?? '',
        TeamId: 0,
      }
      setTeams([newTeam])
    }

    setAddedTeam('')
  }

  const getAudioDropDown = (): optionProps[] => {
    const list: optionProps[] = [
      { id: '1', value: 'intro', label: 'Show intro' },
      { id: '2', value: 'tense', label: 'Suspense bed' },
      { id: '3', value: 'Transition', label: 'Transition sting' },
      { id: '4', value: 'MonkeysSpinningMonkeys', label: 'Goofy: Monkeys Spinning Monkeys' },
      { id: '5', value: 'SneakySnitch', label: 'Sneaky: Sneaky Snitch' },
    ]
    return list
  }

  const openScoreboard = () => {
    const storedGameType = localStorage.getItem('GameType')
    const currentGameType = storedGameType === null ? '-1' : String(JSON.parse(storedGameType))
    localStorage.setItem('ScoreboardReturnGameType', JSON.stringify(currentGameType))
    setGameType('6')
  }

  const closeScoreboard = () => {
    const storedReturnGameType = localStorage.getItem('ScoreboardReturnGameType')
    const returnGameType =
      storedReturnGameType === null ? '-1' : String(JSON.parse(storedReturnGameType))
    localStorage.removeItem('ScoreboardReturnGameType')
    setGameType(returnGameType)
  }

  const nameGameSearchTerm = nameGameSearch.trim().toLocaleLowerCase()
  const filteredNameGameItems =
    nameGameField?.NameGame.filter(item =>
      item.title.toLocaleLowerCase().includes(nameGameSearchTerm),
    ) ?? []

  return (
    <main className='mx-auto flex w-full max-w-[2400px] flex-col gap-3 px-3 pb-40 pt-24 text-white'>
      <header className='relative z-40 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-300/20 bg-slate-950/80 px-4 py-2 shadow-[0_0_24px_rgba(34,211,238,.06)]'>
        <div className='flex items-center gap-3'>
          <div className='text-xs font-black uppercase tracking-[0.22em] text-cyan-300'>
            Presenter console
          </div>
          <span className='hidden h-4 w-px bg-cyan-300/20 sm:block' />
          <span className='hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300 sm:inline-flex'>
            <span className='h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400' />
            Ready
          </span>
        </div>
        <div className='flex items-center gap-2'>
          <NiButton
            Text='Full scoreboard'
            className='min-h-10 px-4 py-2 text-sm'
            onClick={openScoreboard}
          />
          <NiButton
            Text='Standby'
            className='min-h-10 border-slate-500/40 px-4 py-2 text-sm text-slate-300 shadow-none hover:border-rose-400/60 hover:bg-rose-500/10'
            onClick={toStartpage}
          />
        </div>
      </header>

      <div className='grid min-w-0 gap-3 md:grid-cols-[14rem_minmax(0,1fr)] md:items-start lg:grid-cols-[17rem_minmax(0,1fr)]'>
        <aside className='flex min-w-0 flex-col gap-3'>
          <nav
            aria-label='Launch a game'
            className='grid grid-cols-2 gap-2 rounded-xl border border-cyan-300/15 bg-slate-950/75 p-2 md:grid-cols-1'>
            <NiButton
              Text='Name Game'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startNameGame}
            />
            <NiButton
              Text='Trivia'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startTriviaGame}
            />
            <NiButton
              Text='Translate Song'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startTranslateGame}
            />
            <NiButton
              Text='Survey Guess'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startSurveyGuessGame}
            />
            <NiButton
              Text='Jeopardy'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startJeopardyGame}
            />
            <NiButton
              Text='Mystery Image'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startMysteryImageGame}
            />
            <NiButton
              Text='Timeline Showdown'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startTimelineShowdown}
            />
            <NiButton
              Text='Real or Fake'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startRealOrFakeGame}
            />
            <NiButton
              Text='Poetry or No-etry'
              className='min-h-10 w-full px-2 py-2 text-xs sm:text-sm'
              onClick={startPoetryOrNoetry}
            />
          </nav>

          <div className='grid gap-3'>
            <section className='min-w-0 rounded-xl border border-cyan-300/20 bg-slate-900/80 p-4'>
              <h2 className='mb-3 text-xs font-black uppercase tracking-[0.2em] text-cyan-300'>
                Teams
              </h2>
              <div className='flex gap-2'>
                <input
                  value={addedTeam ?? ''}
                  onChange={change => setAddedTeam(change.target.value)}
                  onKeyDown={event => {
                    if (event.key === 'Enter') addTeam(addedTeam?.trim())
                  }}
                  aria-label='Team name'
                  placeholder='Team name'
                  className='min-w-0 flex-1 rounded-lg border border-cyan-300/25 bg-slate-950 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-300'
                  type='text'
                />
                <NiButton
                  Text='Add'
                  className='px-3 py-2 text-sm'
                  disable={!addedTeam?.trim()}
                  onClick={() => addTeam(addedTeam?.trim())}
                />
              </div>
            </section>

            <section className='min-w-0 rounded-xl border border-fuchsia-300/20 bg-slate-900/80 p-4'>
              <h2 className='mb-3 text-xs font-black uppercase tracking-[0.2em] text-fuchsia-300'>
                Countdown
              </h2>
              <div className='flex flex-wrap items-center gap-2'>
                <input
                  value={timeForCountDown}
                  onChange={change =>
                    setTimeForCountDown(
                      change.target.value === '' ? 0 : Number(change.target.value),
                    )
                  }
                  min={1}
                  step={1}
                  aria-label='Countdown duration in seconds'
                  className='w-24 rounded-lg border border-cyan-300/25 bg-slate-950 px-3 py-2 text-center font-mono text-white outline-none focus:border-cyan-300'
                  type='number'
                />
                <span className='mr-auto text-xs text-slate-400'>seconds</span>
                <NiButton
                  Text='Start'
                  className='px-3 py-2 text-sm'
                  disable={!Number.isSafeInteger(timeForCountDown) || timeForCountDown <= 0}
                  onClick={() => {
                    localStorage.removeItem('CountDown')
                    setCountdownEndsAt(Date.now() + timeForCountDown * 1000)
                  }}
                />
                <NiButton
                  Text='Clear'
                  className='border-slate-500/40 px-3 py-2 text-sm text-slate-300 shadow-none hover:border-rose-400/60 hover:bg-rose-500/10'
                  onClick={() => {
                    localStorage.removeItem('CountDown')
                    setCountdownEndsAt(undefined)
                  }}
                />
              </div>
            </section>

            <section className='min-w-0 rounded-xl border border-violet-300/20 bg-slate-900/80 p-4'>
              <h2 className='mb-3 text-xs font-black uppercase tracking-[0.2em] text-violet-300'>
                Audio cues
              </h2>
              <div className='flex flex-wrap gap-2'>
                <Dropdown
                  className='min-h-10 min-w-28 flex-1 rounded-lg border border-violet-300/30 bg-slate-950 px-3 text-sm text-white outline-none focus:border-violet-300'
                  onChange={event => {
                    const selectedAudio = '/GameShow/' + event.currentTarget.value + '.mp3'
                    setLocalAudio(selectedAudio)
                    setAudioPlay({
                      audio: selectedAudio,
                      play: false,
                      loop: loopAudio,
                    })
                  }}
                  options={getAudioDropDown()}
                />
                <NiButton
                  Text='Play'
                  className='px-3 py-2 text-sm'
                  onClick={() => {
                    if (audioPlay) {
                      setAudioPlay({
                        audio: localAudio,
                        play: true,
                        seed: Math.random(),
                        loop: loopAudio,
                      })
                    }
                  }}
                />
                <NiButton
                  Text='Pause'
                  className='border-slate-500/40 px-3 py-2 text-sm text-slate-300 shadow-none'
                  onClick={() => {
                    if (audioPlay) {
                      setAudioPlay({
                        audio: localAudio,
                        play: false,
                        seed: Math.random(),
                        loop: loopAudio,
                      })
                    }
                  }}
                />
              </div>
              <label className='mt-3 inline-flex cursor-pointer items-center gap-2 text-sm text-slate-200'>
                <input
                  type='checkbox'
                  checked={loopAudio}
                  onChange={event => {
                    const loop = event.currentTarget.checked
                    setLoopAudio(loop)
                    setAudioPlay({
                      ...(audioPlay ?? { audio: localAudio, play: false }),
                      loop,
                    })
                  }}
                  className='h-4 w-4 accent-violet-400'
                />
                Loop selected cue
              </label>
            </section>
          </div>
        </aside>

        <div className='flex min-w-0 flex-col gap-3'>
          {nameGameField && nameGameField.NameGame.length > 0 && (
            <section className='min-w-0 rounded-2xl border border-fuchsia-300/20 bg-slate-950/75 p-5'>
              <div className='mb-4 flex flex-wrap items-end gap-3'>
                <div className='mr-auto'>
                  <div className='text-[10px] font-black uppercase tracking-[0.25em] text-fuchsia-300'>
                    Name Game
                  </div>
                  <h2 className='mt-1 text-xl font-bold'>Find or add an item</h2>
                </div>
                <input
                  value={nameGameSearch}
                  onChange={event => setNameGameSearch(event.target.value)}
                  aria-label='Search Name Game items'
                  placeholder='Search guessed item...'
                  className='min-w-0 flex-1 rounded-lg border border-cyan-300/25 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300'
                  type='search'
                />
                <input
                  value={emergencyAdd}
                  onChange={change => setEmergencyAdd(change.target.value)}
                  aria-label='Emergency Name Game item'
                  placeholder='Add an item'
                  className='min-w-0 flex-1 rounded-lg border border-fuchsia-300/25 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-fuchsia-300'
                  type='text'
                />
                <NiButton
                  disable={emergencyAdd.trim() === ''}
                  Text='Add item'
                  onClick={() => {
                    setNameGameField({
                      ...nameGameField,
                      NameGame: [
                        ...nameGameField.NameGame,
                        {
                          id: nameGameField.NameGame.length + 1,
                          title: emergencyAdd.trim(),
                          revealed: false,
                        },
                      ],
                    })
                    setEmergencyAdd('')
                  }}
                />
              </div>
              <div
                style={{
                  gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))',
                }}
                className='gameshow-scrollbar grid max-h-[60vh] min-w-0 max-w-full gap-4 overflow-x-hidden overflow-y-auto overscroll-contain pr-2'>
                {filteredNameGameItems.length > 0 ? (
                  filteredNameGameItems.map(item => (
                    <div onClick={() => revealItem(item)} className='cursor-pointer' key={item.id}>
                      <NameGameBox item={item} hidden={false} controllerView />
                    </div>
                  ))
                ) : (
                  <p className='col-span-full rounded-xl border border-dashed border-slate-600/70 p-4 text-center text-sm text-slate-400'>
                    No items match “{nameGameSearch.trim()}”.
                  </p>
                )}
              </div>
              <p aria-live='polite' className='mt-2 text-right text-xs text-slate-400'>
                {nameGameSearchTerm
                  ? `${filteredNameGameItems.length} match${filteredNameGameItems.length === 1 ? '' : 'es'}`
                  : `${nameGameField.NameGame.length} items`}
              </p>
            </section>
          )}

          {currentQuestion && (
            <section className='rounded-2xl border border-cyan-300/20 bg-slate-950/70 p-5'>
              <div className='mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-cyan-300'>
                Active round // Trivia
              </div>
              <div className='flex flex-col items-center gap-4'>
                <TriviaQuestionBox isController />
              </div>
            </section>
          )}
          {translateSong && localStorage.getItem('TranslateSong') && (
            <section className='rounded-2xl border border-fuchsia-300/20 bg-slate-950/70 p-5'>
              <div className='mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-fuchsia-300'>
                Active round // Translate Song
              </div>
              <div className='self-center'>
                <TranslateSongGameBox controller />
              </div>
            </section>
          )}
          {surveyGuess && localStorage.getItem('SurveyGuess') && (
            <section className='rounded-2xl border border-cyan-300/20 bg-slate-950/70 p-4 sm:p-5'>
              <div className='mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-cyan-300'>
                Active round // Survey Guess
              </div>
              <SurveyFieldBox controller />
            </section>
          )}
          {jeopardyGame && jeopardyGame.length > 0 && (
            <section className='rounded-2xl border border-amber-300/20 bg-slate-950/70 p-5'>
              <div className='mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-amber-300'>
                Active round // Jeopardy
              </div>
              <JeopardyGame isController />
            </section>
          )}
          {mysteryImageGame && (
            <section className='rounded-2xl border border-fuchsia-300/20 bg-slate-950/70 p-5'>
              <div className='mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-fuchsia-300'>
                Active round // Mystery Image
              </div>
              <MysteryImageReveal isController />
            </section>
          )}
          {timelineShowdown && (
            <section className='rounded-2xl border border-cyan-300/20 bg-slate-950/70 p-5'>
              <div className='mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-cyan-300'>
                Active round // Timeline Showdown
              </div>
              <TimelineShowdown isController />
            </section>
          )}
          {realOrFakeGame && (
            <section className='rounded-2xl border border-fuchsia-300/20 bg-slate-950/70 p-5'>
              <div className='mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-fuchsia-300'>
                Active round // Real or Fake
              </div>
              <RealOrFakeHeadlines isController />
            </section>
          )}
          {poetryGame && (
            <section className='rounded-2xl border border-fuchsia-300/20 bg-slate-950/70 p-5'>
              <div className='mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-fuchsia-300'>
                Active round // Poetry or No-etry
              </div>
              <PoetryOrNoetry isController />
            </section>
          )}
        </div>
      </div>
      <TeamsFooter isController={true}></TeamsFooter>
      {gameType === '6' && <ScoreboardView onClose={closeScoreboard} />}
    </main>
  )
}
