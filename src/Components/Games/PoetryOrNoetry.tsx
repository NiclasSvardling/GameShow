import useLocalStorage from '../../Hooks/localStorageHook'
import {
  PoetryOrNoetryGameState,
  PoetryOrNoetryPoem,
} from '../../Model/PoetryOrNoetryModel'
import { NiButton } from '../Shared/NiButton'

interface PoetryOrNoetryProps {
  isController?: boolean
}

const PoemSource: React.FC<{ poem: PoetryOrNoetryPoem }> = ({ poem }) => {
  if (!poem.sourceLabel) return null

  return (
    <p className='mt-3 text-xs font-semibold text-slate-400'>
      Source:{' '}
      {poem.sourceUrl ? (
        <a
          href={poem.sourceUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='text-cyan-300 underline decoration-cyan-300/40 underline-offset-2'>
          {poem.sourceLabel}
        </a>
      ) : (
        poem.sourceLabel
      )}
    </p>
  )
}

const PoemCard: React.FC<{
  poem: PoetryOrNoetryPoem
  index: number
  isController?: boolean
  revealed: boolean
  onReveal?: () => void
}> = ({ poem, index, isController, revealed, onReveal }) => (
  <article className='flex min-w-0 flex-col rounded-2xl border border-fuchsia-300/20 bg-slate-900/80 p-3 sm:p-4'>
    <header className='mb-3 flex items-center justify-between gap-2 border-b border-fuchsia-300/15 pb-3'>
      <h3 className='text-xs font-black uppercase tracking-[0.2em] text-cyan-300'>
        Poem {index + 1}
      </h3>
      <div className='flex items-center gap-2'>
        {revealed && (
          <span className='text-[10px] font-black uppercase tracking-wider text-emerald-300'>
            Identity revealed
          </span>
        )}
        {isController && onReveal && (
          <NiButton
            Text={revealed ? 'Revealed' : 'Reveal'}
            className='px-2 py-1 text-[10px]'
            disable={revealed}
            onClick={onReveal}
          />
        )}
      </div>
    </header>

    <div
      aria-label={`Poem ${index + 1}`}
      className={`${
        isController ? 'max-h-[24vh] min-h-28' : 'max-h-[52vh] min-h-40'
      } gameshow-scrollbar flex-1 overflow-y-auto rounded-xl bg-slate-950/70 px-3 py-4 font-serif leading-relaxed text-slate-100 ${
        isController ? 'text-sm sm:text-base' : 'text-base md:text-lg'
      } text-left`}>
      <p className='whitespace-pre-line'>{poem.text}</p>
    </div>

    {revealed ? (
      <div
        aria-live='polite'
        className='mt-3 rounded-xl border border-emerald-300/35 bg-emerald-400/[0.08] p-3'>
        <div className='text-xs font-black uppercase tracking-[0.18em] text-emerald-300'>
          {poem.revealLabel}
        </div>
        <p className='mt-2 text-sm font-bold text-white'>{poem.byline}</p>
        <p className='mt-2 text-xs leading-relaxed text-slate-300'>{poem.explanation}</p>
        <PoemSource poem={poem} />
      </div>
    ) : (
      <div className='mt-3 rounded-xl border border-dashed border-slate-600/70 px-3 py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-400'>
        The author is still a mystery
      </div>
    )}

  </article>
)

export const PoetryOrNoetry: React.FC<PoetryOrNoetryProps> = ({ isController }) => {
  const [game, setGame] = useLocalStorage<PoetryOrNoetryGameState | undefined>(
    'PoetryOrNoetry',
    undefined,
  )

  if (!game?.rounds?.length) {
    return (
      <div className='rounded-2xl border border-fuchsia-400/30 bg-slate-950/70 px-8 py-6 text-center text-lg font-black tracking-[0.12em] text-fuchsia-200 shadow-[0_0_40px_rgba(232,121,249,.12)]'>
        WAITING FOR POETRY
      </div>
    )
  }

  const roundIndex = Math.max(0, Math.min(game.currentRoundIndex, game.rounds.length - 1))
  const round = game.rounds[roundIndex]
  const currentPoemIndex = Math.max(
    0,
    Math.min(game.currentPoemIndex, round.poems.length - 1),
  )
  const currentPoem = round.poems[currentPoemIndex]
  const revealedIds = game.revealedPoemIdsByRound[roundIndex] ?? []
  const allPoemsRevealed = round.poems.every(poem => revealedIds.includes(poem.id))
  const isLastRound = roundIndex === game.rounds.length - 1

  const setCurrentPoem = (index: number) => {
    setGame({ ...game, currentPoemIndex: index })
  }

  const revealPoem = (poemId: string) => {
    const revealedPoemIdsByRound = game.revealedPoemIdsByRound.map(ids => [...ids])
    const idsForRound = new Set(revealedPoemIdsByRound[roundIndex] ?? [])
    idsForRound.add(poemId)
    revealedPoemIdsByRound[roundIndex] = [...idsForRound]
    setGame({ ...game, revealedPoemIdsByRound })
  }

  const goToNextRound = () => {
    if (!allPoemsRevealed || isLastRound) return

    setGame({
      ...game,
      currentRoundIndex: roundIndex + 1,
      stage: 'reading',
      currentPoemIndex: 0,
    })
  }

  const goToPreviousRound = () => {
    if (roundIndex === 0) return

    setGame({
      ...game,
      currentRoundIndex: roundIndex - 1,
      stage: 'review',
      currentPoemIndex: 0,
    })
  }

  const resetGame = () => {
    setGame({
      ...game,
      currentRoundIndex: 0,
      stage: 'intro',
      currentPoemIndex: 0,
      revealedPoemIdsByRound: game.rounds.map(() => []),
    })
  }

  return (
    <main
      className={`mx-auto w-full text-white ${
        isController ? 'max-w-[1100px] px-2 py-1' : 'max-w-[1600px] px-4 py-8'
      }`}>
      {!isController && (
        <header className='mb-8 text-center'>
          <div className='mb-2 inline-flex items-center gap-3 text-xs font-black tracking-[0.4em] text-fuchsia-300'>
            <span className='h-px w-10 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
            POETRY OR NO-ETRY
            <span className='h-px w-10 bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,.9)]' />
          </div>
          <h1 className='text-4xl font-black uppercase tracking-wide text-white drop-shadow-[0_0_18px_rgba(232,121,249,.35)] md:text-6xl'>
            Poetry or No-etry?
          </h1>
          <p className='mt-3 text-lg font-semibold text-slate-300 md:text-xl'>
            Three rounds. Three poems per round. Who wrote each one?
          </p>
        </header>
      )}

      <section className='mx-auto w-full rounded-[2rem] border border-fuchsia-300/30 bg-slate-950/85 p-4 shadow-[0_0_0_1px_rgba(34,211,238,.18),0_24px_70px_rgba(7,11,40,.75),0_0_36px_rgba(232,121,249,.12)] sm:p-6'>
        <header className='mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-fuchsia-300/15 pb-4'>
          <div>
            <div className='font-black uppercase tracking-[0.24em] text-fuchsia-300'>
              {game.stage === 'intro'
                ? 'How to play'
                : game.stage === 'reading'
                  ? 'Read each poem aloud'
                  : 'Review the round'}
            </div>
            <p className='mt-1 text-sm text-slate-300'>
              {game.stage === 'intro'
                ? 'Three rounds. Three poems per round. Make your guesses before the reveal.'
                : game.stage === 'reading'
                  ? 'Save your guesses. The authors are revealed after all three poems.'
                  : 'Read the poems together. The host can reveal each author one at a time.'}
            </p>
          </div>
          {game.stage !== 'intro' && (
            <div className='rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm font-black text-cyan-200'>
              ROUND {roundIndex + 1} / {game.rounds.length}
            </div>
          )}
        </header>

        {game.stage === 'intro' ? (
          <section className='mx-auto max-w-[900px] rounded-2xl border border-cyan-300/15 bg-slate-900/60 p-5 sm:p-7'>
            <ol className='grid gap-4 text-left text-base leading-relaxed text-slate-200 sm:text-lg'>
              <li>
                <span className='mr-3 font-black text-cyan-300'>1.</span>
                Each round has three poems: one famous prize-winning poem, one written by AI, and
                one written by the host.
              </li>
              <li>
                <span className='mr-3 font-black text-cyan-300'>2.</span>
                The presenter reads the poems aloud one at a time. Discuss and guess who wrote each
                one.
              </li>
              <li>
                <span className='mr-3 font-black text-cyan-300'>3.</span>
                After all three poems have been read, they appear together so everyone can review
                them.
              </li>
              <li>
                <span className='mr-3 font-black text-cyan-300'>4.</span>
                The presenter reveals each author one at a time. The next round starts after all
                three identities are revealed.
              </li>
            </ol>
          </section>
        ) : game.stage === 'reading' ? (
          <section className='mx-auto max-w-[1050px]'>
            <div className='mb-3 text-center text-xs font-black uppercase tracking-[0.2em] text-cyan-300'>
              Poem {currentPoemIndex + 1} of {round.poems.length}
            </div>
            <div
              aria-label={`Round ${roundIndex + 1}, poem ${currentPoemIndex + 1}`}
              className='gameshow-scrollbar flex max-h-[62vh] min-h-[45vh] items-center justify-center overflow-y-auto rounded-2xl border border-fuchsia-300/15 bg-gradient-to-br from-fuchsia-400/[0.08] via-slate-900 to-cyan-400/[0.08] px-6 py-8 text-left font-serif text-xl leading-relaxed text-white md:px-12 md:text-3xl'>
              <p className='w-full whitespace-pre-line'>{currentPoem.text}</p>
            </div>
          </section>
        ) : (
          <div
            className={`grid gap-3 lg:grid-cols-3 ${
              isController
                ? 'gameshow-scrollbar max-h-[60vh] overflow-y-auto overscroll-contain pr-1'
                : ''
            }`}>
            {round.poems.map((poem, index) => {
              const revealed = revealedIds.includes(poem.id)
              return (
                <PoemCard
                  key={poem.id}
                  poem={poem}
                  index={index}
                  isController={isController}
                  revealed={revealed}
                  onReveal={isController ? () => revealPoem(poem.id) : undefined}
                />
              )
            })}
          </div>
        )}
      </section>

      {isController && (
        <section className='mx-auto mt-3 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-fuchsia-400/25 bg-slate-950/75 p-3 shadow-[0_0_28px_rgba(168,85,247,.1)]'>
          {game.stage === 'intro' ? (
            <NiButton
              Text='Start the game'
              className='px-4 py-2 text-sm'
              onClick={() =>
                setGame({ ...game, stage: 'reading', currentPoemIndex: 0 })
              }
            />
          ) : game.stage === 'reading' ? (
            <>
              <NiButton
                Text='< Previous poem'
                className='px-3 py-1.5 text-xs'
                disable={currentPoemIndex === 0}
                onClick={() => setCurrentPoem(currentPoemIndex - 1)}
              />
              <NiButton
                Text='Next poem >'
                className='px-3 py-1.5 text-xs'
                disable={currentPoemIndex === round.poems.length - 1}
                onClick={() => setCurrentPoem(currentPoemIndex + 1)}
              />
              <NiButton
                Text='Review all three poems'
                className='px-3 py-1.5 text-xs'
                onClick={() => setGame({ ...game, stage: 'review' })}
              />
            </>
          ) : (
            <>
              <NiButton
                Text='Back to reading'
                className='px-3 py-1.5 text-xs'
                onClick={() => setGame({ ...game, stage: 'reading' })}
              />
              {roundIndex > 0 && (
                <NiButton
                  Text='< Previous round'
                  className='px-3 py-1.5 text-xs'
                  onClick={goToPreviousRound}
                />
              )}
              {!isLastRound && (
                <NiButton
                  Text='Next round >'
                  className='px-3 py-1.5 text-xs'
                  disable={!allPoemsRevealed}
                  onClick={goToNextRound}
                />
              )}
              {isLastRound && allPoemsRevealed && (
                <NiButton
                  Text='Reset game'
                  className='border-slate-500/40 px-3 py-1.5 text-xs text-slate-300 shadow-none'
                  onClick={resetGame}
                />
              )}
            </>
          )}
          <p className='basis-full text-center text-xs font-semibold text-amber-200'>
            {game.stage === 'intro'
              ? 'Start when the audience is ready.'
              : game.stage === 'reading'
                ? 'Read all three poems before opening the round review.'
                : allPoemsRevealed
                  ? isLastRound
                    ? 'All three rounds are complete.'
                    : 'All three authors are revealed. Continue to the next round.'
                  : 'Reveal the authors one at a time after the audience has made its guesses.'}
          </p>
        </section>
      )}
    </main>
  )
}
