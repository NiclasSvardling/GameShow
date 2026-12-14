import { useEffect, useRef, useState } from 'react'
import useLocalStorage from '../../Hooks/localStorageHook'
import { MysteryImageGameState } from '../../Model/MysteryImageModel'
import { NiButton } from '../Shared/NiButton'

const PIXEL_SIZE_BY_LEVEL = [48, 34, 24, 16, 10, 6, 3, 1]
const MAX_REVEAL_LEVEL = PIXEL_SIZE_BY_LEVEL.length - 1

interface PixelatedImageProps {
  src: string
  revealLevel: number
}

const PixelatedImage: React.FC<PixelatedImageProps> = ({ src, revealLevel }) => {
  const imageRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    setImageLoaded(false)
    setImageError(false)
  }, [src])

  useEffect(() => {
    const image = imageRef.current
    const canvas = canvasRef.current
    if (!imageLoaded || !image || !canvas || !image.naturalWidth || !image.naturalHeight) return

    const context = canvas.getContext('2d')
    if (!context) {
      setImageError(true)
      return
    }

    const pixelSize = PIXEL_SIZE_BY_LEVEL[
      Math.max(0, Math.min(revealLevel, MAX_REVEAL_LEVEL))
    ]
    canvas.width = Math.max(1, Math.ceil(image.naturalWidth / pixelSize))
    canvas.height = Math.max(1, Math.ceil(image.naturalHeight / pixelSize))
    context.imageSmoothingEnabled = false
    context.clearRect(0, 0, canvas.width, canvas.height)
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
  }, [imageLoaded, revealLevel, src])

  const clarity = Math.max(0, Math.min(revealLevel, MAX_REVEAL_LEVEL)) / MAX_REVEAL_LEVEL
  const distortion = 1 - clarity

  return (
    <div className='absolute inset-0 overflow-hidden rounded-2xl bg-slate-950'>
      <img
        ref={imageRef}
        src={src}
        alt=''
        className='hidden'
        onLoad={() => {
          setImageLoaded(true)
          setImageError(false)
        }}
        onError={() => setImageError(true)}
      />
      {imageError ? (
        <div
          role='alert'
          className='flex h-full items-center justify-center px-6 text-center text-lg font-bold text-rose-200'>
          Image could not be loaded. Check the image path in the rounds JSON.
        </div>
      ) : (
        <>
          <canvas
            ref={canvasRef}
            role='img'
            aria-label={`Mystery image, clarity level ${revealLevel + 1} of ${MAX_REVEAL_LEVEL + 1}`}
            className='absolute inset-0 h-full w-full object-contain'
            style={{
              imageRendering: 'pixelated',
              filter: `saturate(${1.8 - clarity * 0.8}) contrast(${0.82 + clarity * 0.18}) hue-rotate(${Math.round(distortion * 42)}deg)`,
            }}
          />
          <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 mix-blend-screen'
            style={{
              opacity: distortion * 0.42,
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent 0px, transparent 5px, rgba(34,211,238,.32) 6px), linear-gradient(90deg, rgba(244,63,94,.22), transparent 38%, rgba(34,211,238,.24))',
            }}
          />
        </>
      )}
    </div>
  )
}

interface MysteryImageRevealProps {
  isController?: boolean
}

export const MysteryImageReveal: React.FC<MysteryImageRevealProps> = ({ isController }) => {
  const [game, setGame] = useLocalStorage<MysteryImageGameState | undefined>(
    'MysteryImageGame',
    undefined,
  )

  if (!game?.rounds.length) {
    return (
      <div className='rounded-2xl border border-cyan-400/30 bg-slate-950/70 px-10 py-8 text-xl tracking-[0.18em] text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,.12)]'>
        WAITING FOR IMAGE ROUND
      </div>
    )
  }

  const currentRound = game.rounds[game.currentRoundIndex]
  if (!currentRound) return null

  const revealLevel = Math.max(0, Math.min(game.revealLevel ?? 0, MAX_REVEAL_LEVEL))
  const setRound = (index: number) => {
    setGame(previous =>
      previous
        ? {
            ...previous,
            currentRoundIndex: index,
            revealLevel: 0,
            answerRevealed: false,
          }
        : previous,
    )
  }

  return (
    <main
      className={`relative mx-auto w-full text-white ${
        isController ? 'max-w-[900px] px-2 py-2' : 'max-w-[1600px] px-4 py-6'
      }`}>
      <div
        className='pointer-events-none absolute inset-0 opacity-20'
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,211,238,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,.12) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'linear-gradient(to bottom, black, transparent 88%)',
        }}
      />

      <header
        className={`relative z-10 text-center ${isController ? 'mb-3' : 'mb-6'}`}>
        <div className='mb-2 inline-flex items-center gap-3 text-xs font-black tracking-[0.4em] text-cyan-300'>
          <span className='h-px w-10 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
          MYSTERY IMAGE
          <span className='h-px w-10 bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,.9)]' />
        </div>
        <h1
          className={`font-black uppercase tracking-wide text-white drop-shadow-[0_0_18px_rgba(34,211,238,.35)] ${
            isController ? 'text-2xl md:text-3xl' : 'text-4xl md:text-6xl'
          }`}>
          What are we looking at?
        </h1>
      </header>

      <section
        className={`relative z-10 mx-auto rounded-[2rem] border border-cyan-300/40 bg-slate-950/85 shadow-[0_0_0_1px_rgba(168,85,247,.18),0_24px_70px_rgba(7,11,40,.75),0_0_36px_rgba(34,211,238,.12)] ${
          isController
            ? 'max-w-[600px] p-3'
            : 'w-full max-w-[1280px] p-4 md:p-6'
        }`}>
        <div className='mb-4 flex items-center justify-between border-b border-cyan-300/15 pb-3'>
          <div className='text-xs font-black uppercase tracking-[0.28em] text-cyan-300'>
            {currentRound.category}
          </div>
          <div className='rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-4 py-1 text-sm font-black text-fuchsia-200'>
            ROUND {String(game.currentRoundIndex + 1).padStart(2, '0')} /{' '}
            {String(game.rounds.length).padStart(2, '0')}
          </div>
        </div>

        <div
          key={currentRound.id}
          className='relative aspect-video overflow-hidden rounded-2xl border border-cyan-300/20 bg-slate-900'>
          <PixelatedImage src={currentRound.image} revealLevel={revealLevel} />
          {game.answerRevealed && (
            <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent px-4 pb-5 pt-16 text-center md:pb-7'>
              <div className='text-xs font-black uppercase tracking-[0.35em] text-amber-300'>
                The answer
              </div>
              <div className='mt-1 text-3xl font-black text-white drop-shadow-[0_0_16px_rgba(251,191,36,.5)] md:text-5xl'>
                {currentRound.answer}
              </div>
            </div>
          )}
        </div>

        {currentRound.imageAttribution && (
          <div className='mt-2 text-center text-xs text-slate-400'>
            {currentRound.imageAttribution.text}{' · '}
            <a
              href={currentRound.imageAttribution.sourceUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-cyan-300 underline decoration-cyan-300/40 underline-offset-2'>
              {currentRound.imageAttribution.sourceLabel}
            </a>
            {currentRound.imageAttribution.licenseLabel &&
              currentRound.imageAttribution.licenseUrl && (
                <>
                  {' · '}
                  <a
                    href={currentRound.imageAttribution.licenseUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-cyan-300 underline decoration-cyan-300/40 underline-offset-2'>
                    {currentRound.imageAttribution.licenseLabel}
                  </a>
                </>
              )}
          </div>
        )}

        <div className='mt-4 flex items-center justify-between text-xs font-bold uppercase tracking-[0.2em] text-slate-400'>
          <span>Clarity {revealLevel + 1} / {MAX_REVEAL_LEVEL + 1}</span>
          <span>{game.answerRevealed ? 'Round revealed' : 'Decode the image'}</span>
        </div>
      </section>

      {isController && (
        <section className='relative z-10 mx-auto mt-5 flex max-w-[920px] flex-col gap-4 rounded-2xl border border-fuchsia-400/25 bg-slate-950/75 p-4 shadow-[0_0_28px_rgba(168,85,247,.1)] md:flex-row md:items-center md:justify-between'>
          <div className='flex flex-wrap justify-center gap-2'>
            <NiButton
              Text='< Previous'
              disable={game.currentRoundIndex === 0}
              onClick={() => setRound(game.currentRoundIndex - 1)}
            />
            <NiButton
              Text='Next >'
              disable={game.currentRoundIndex === game.rounds.length - 1}
              onClick={() => setRound(game.currentRoundIndex + 1)}
            />
          </div>
          <div className='flex flex-wrap justify-center gap-2'>
            <NiButton
              Text='Increase clarity'
              disable={revealLevel === MAX_REVEAL_LEVEL || game.answerRevealed}
              onClick={() =>
                setGame(previous =>
                  previous
                    ? {
                        ...previous,
                        revealLevel: Math.min(
                          (previous.revealLevel ?? 0) + 1,
                          MAX_REVEAL_LEVEL,
                        ),
                      }
                    : previous,
                )
              }
            />
            <NiButton
              Text='Clear image'
              disable={revealLevel === MAX_REVEAL_LEVEL}
              onClick={() =>
                setGame(previous =>
                  previous ? { ...previous, revealLevel: MAX_REVEAL_LEVEL } : previous,
                )
              }
            />
            <NiButton
              Text={game.answerRevealed ? 'Answer revealed' : 'Reveal answer'}
              disable={game.answerRevealed}
              onClick={() =>
                setGame(previous =>
                  previous
                    ? {
                        ...previous,
                        revealLevel: MAX_REVEAL_LEVEL,
                        answerRevealed: true,
                      }
                    : previous,
                )
              }
            />
            <NiButton
              Text='Reset round'
              disable={revealLevel === 0 && !game.answerRevealed}
              onClick={() =>
                setGame(previous =>
                  previous
                    ? { ...previous, revealLevel: 0, answerRevealed: false }
                    : previous,
                )
              }
            />
          </div>
          <div className='text-center text-sm font-semibold text-amber-200 md:text-right'>
            Host answer: {currentRound.answer}
          </div>
        </section>
      )}
    </main>
  )
}
