
import { TranslateSongGameBox } from '../Shared/TranslateSongGameBox'

export const TranslateSongQuiz: React.FC = () => {
  return (
    <main className='relative min-h-[70vh] w-full overflow-hidden px-6 py-4 text-white'>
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
        <div className='mb-2 inline-flex items-center gap-3 text-sm font-bold tracking-[0.38em] text-cyan-300'>
          <span className='h-px w-12 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
          TRANSLATION ERROR
          <span className='h-px w-12 bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,.9)]' />
        </div>
        <h1 className='text-4xl font-black uppercase tracking-tight md:text-6xl'>
          <span className='text-white drop-shadow-[0_0_18px_rgba(255,255,255,.35)]'>
            Oops!
          </span>{' '}
          <span className='bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent'>
            Google scrambled my songs
          </span>
        </h1>
      </header>

      <div className='relative z-10 flex justify-center'>
        <TranslateSongGameBox controller={false} />
      </div>
    </main>
  )
}
