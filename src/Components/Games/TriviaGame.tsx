import { TriviaQuestionBox } from '../Shared/TriviaQuestionbox'
import { TriviaQuestionModel } from '../../Model/TriviaModel'
import useLocalStorage from '../../Hooks/localStorageHook'

export const TriviaGame: React.FC = () => {
  const [currentQuestion] = useLocalStorage<TriviaQuestionModel[] | undefined>(
    'TriviaGame',
    undefined,
  )

  return (
    <main className='relative min-h-[75vh] w-full overflow-hidden px-6 py-8 text-white'>
      <div
        className='pointer-events-none absolute inset-0 opacity-25'
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,211,238,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,.12) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'linear-gradient(to bottom, black, transparent 82%)',
        }}
      />
      <header className='relative z-10 mb-8 text-center'>
        <div className='mb-2 inline-flex items-center gap-3 text-sm font-bold tracking-[0.4em] text-cyan-300'>
          <span className='h-px w-12 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
          LIVE QUIZ
          <span className='h-px w-12 bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,.9)]' />
        </div>
        <h1 className='text-5xl font-black uppercase tracking-[0.12em] text-white drop-shadow-[0_0_20px_rgba(34,211,238,.4)] md:text-7xl'>
          Trivia
        </h1>
      </header>
      <div className='relative z-10 flex justify-center'>
        {currentQuestion ? (
          <TriviaQuestionBox isController={false} />
        ) : (
          <div className='rounded-2xl border border-cyan-400/30 bg-slate-950/70 px-10 py-8 text-xl tracking-[0.18em] text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,.12)]'>
            WAITING FOR SIGNAL
          </div>
        )}
      </div>
    </main>
  )
}
