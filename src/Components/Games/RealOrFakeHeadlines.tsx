import useLocalStorage from '../../Hooks/localStorageHook'
import {
  RealOrFakeGameState,
  RealOrFakeHeadline,
} from '../../Model/RealOrFakeHeadlineModel'
import { NiButton } from '../Shared/NiButton'

interface RealOrFakeHeadlinesProps {
  isController?: boolean
}

const SourceLink: React.FC<{ headline: RealOrFakeHeadline }> = ({ headline }) => {
  if (!headline.sourceLabel) return null

  return (
    <p className='mt-3 text-xs font-semibold text-slate-400'>
      Källa:{' '}
      {headline.sourceUrl ? (
        <a
          href={headline.sourceUrl}
          target='_blank'
          rel='noopener noreferrer'
          className='text-cyan-300 underline decoration-cyan-300/40 underline-offset-2'>
          {headline.sourceLabel}
        </a>
      ) : (
        headline.sourceLabel
      )}
    </p>
  )
}

export const RealOrFakeHeadlines: React.FC<RealOrFakeHeadlinesProps> = ({
  isController,
}) => {
  const [game, setGame] = useLocalStorage<RealOrFakeGameState | undefined>(
    'RealOrFakeHeadlines',
    undefined,
  )

  if (!game?.headlines.length) {
    return (
      <div className='rounded-2xl border border-cyan-400/30 bg-slate-950/70 px-8 py-6 text-center text-lg font-black tracking-[0.12em] text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,.12)]'>
        WAITING FOR HEADLINES
      </div>
    )
  }

  const currentIndex = Math.max(0, Math.min(game.currentIndex, game.headlines.length - 1))
  const currentHeadline = game.headlines[currentIndex]

  const setHeadline = (index: number) => {
    setGame({
      ...game,
      currentIndex: index,
      answerRevealed: false,
    })
  }

  return (
    <main
      className={`mx-auto w-full text-white ${
        isController ? 'max-w-[900px] px-2 py-1' : 'max-w-[1500px] px-4 py-8'
      }`}>
      {!isController && (
        <header className='mb-8 text-center'>
          <div className='mb-2 inline-flex items-center gap-3 text-xs font-black tracking-[0.4em] text-cyan-300'>
            <span className='h-px w-10 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
            NEW YEAR NEWS CHECK
            <span className='h-px w-10 bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,.9)]' />
          </div>
          <h1 className='text-4xl font-black uppercase tracking-wide text-white drop-shadow-[0_0_18px_rgba(34,211,238,.35)] md:text-6xl'>
            Real or fake?
          </h1>
          <p className='mt-3 text-lg font-semibold text-slate-300 md:text-xl'>
            Diskutera med laget: är rubriken äkta eller påhittad?
          </p>
        </header>
      )}

      <section
        className={`mx-auto w-full rounded-[2rem] border border-cyan-300/30 bg-slate-950/85 shadow-[0_0_0_1px_rgba(168,85,247,.18),0_24px_70px_rgba(7,11,40,.75),0_0_36px_rgba(34,211,238,.12)] ${
          isController ? 'max-w-[760px] p-3' : 'max-w-[1200px] p-5 md:p-10'
        }`}>
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b border-cyan-300/15 ${
            isController ? 'mb-3 pb-3' : 'mb-8 pb-5'
          }`}>
          <div className='font-black uppercase tracking-[0.28em] text-cyan-300'>
            {currentHeadline.category}
          </div>
          <div className='rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-4 py-2 text-sm font-black text-fuchsia-200'>
            HEADLINE {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(game.headlines.length).padStart(2, '0')}
          </div>
        </div>

        <div
          className={`flex min-h-56 items-center justify-center rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-cyan-400/[0.08] via-slate-900 to-fuchsia-400/[0.08] text-center font-black leading-tight text-white ${
            isController ? 'min-h-32 px-4 py-5 text-xl' : 'px-6 py-10 text-3xl md:px-12 md:text-5xl'
          }`}>
          “{currentHeadline.headline}”
        </div>

        {game.answerRevealed ? (
          <div
            aria-live='polite'
            className={`mt-5 rounded-2xl border p-5 ${
              currentHeadline.isReal
                ? 'border-emerald-300/40 bg-emerald-400/[0.08]'
                : 'border-rose-300/40 bg-rose-400/[0.08]'
            }`}>
            <div
              className={`text-sm font-black uppercase tracking-[0.24em] ${
                currentHeadline.isReal ? 'text-emerald-300' : 'text-rose-300'
              }`}>
              {currentHeadline.isReal ? 'ÄKTA RUBRIK' : 'FEJKAD RUBRIK'}
            </div>
            <p className='mt-2 text-lg font-semibold leading-relaxed text-slate-100 md:text-xl'>
              {currentHeadline.explanation}
            </p>
            <SourceLink headline={currentHeadline} />
          </div>
        ) : (
          <div className='mt-5 rounded-xl border border-dashed border-slate-600/70 px-4 py-4 text-center text-sm font-bold uppercase tracking-[0.16em] text-slate-400'>
            Lås era gissningar – svaret är fortfarande hemligt
          </div>
        )}
      </section>

      {isController && (
        <section className='mx-auto mt-3 flex max-w-[760px] flex-col gap-3 rounded-2xl border border-fuchsia-400/25 bg-slate-950/75 p-3 shadow-[0_0_28px_rgba(168,85,247,.1)]'>
          <div className='flex flex-wrap justify-center gap-2'>
            <NiButton
              Text='< Previous'
              className='px-3 py-1.5 text-xs'
              disable={currentIndex === 0}
              onClick={() => setHeadline(currentIndex - 1)}
            />
            <NiButton
              Text={game.answerRevealed ? 'Answer revealed' : 'Reveal answer'}
              className='px-3 py-1.5 text-xs'
              disable={game.answerRevealed}
              onClick={() => setGame({ ...game, answerRevealed: true })}
            />
            <NiButton
              Text='Next headline >'
              className='px-3 py-1.5 text-xs'
              disable={currentIndex === game.headlines.length - 1}
              onClick={() => setHeadline(currentIndex + 1)}
            />
            <NiButton
              Text='Reset game'
              className='border-slate-500/40 px-3 py-1.5 text-xs text-slate-300 shadow-none'
              disable={currentIndex === 0 && !game.answerRevealed}
              onClick={() =>
                setGame({ ...game, currentIndex: 0, answerRevealed: false })
              }
            />
          </div>
          <p className='text-center text-xs font-semibold text-amber-200'>
            Låt lagen gissa innan du avslöjar svaret. Dela ut poäng via scoreboarden.
          </p>
          <details className='rounded-xl border border-slate-700/70 bg-slate-950/60 p-3'>
            <summary className='cursor-pointer text-xs font-black uppercase tracking-[0.18em] text-slate-300'>
              Presenter answer key
            </summary>
            <ol className='mt-3 grid gap-2'>
              {game.headlines.map((headline, index) => (
                <li key={headline.id} className='text-sm text-slate-300'>
                  <span className='mr-2 font-black text-cyan-300'>{index + 1}.</span>
                  <span
                    className={
                      headline.isReal ? 'font-bold text-emerald-300' : 'font-bold text-rose-300'
                    }>
                    {headline.isReal ? 'REAL' : 'FAKE'}
                  </span>
                  {' — '}
                  {headline.headline}
                </li>
              ))}
            </ol>
          </details>
        </section>
      )}
    </main>
  )
}
