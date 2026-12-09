import { useEffect, useState } from 'react'
import useLocalStorage from '../../Hooks/localStorageHook'
import { TranslateSongModel } from '../../Model/TranslateSongModel'
import { NiButton } from './NiButton'

interface TranslateSongGameBoxProps {
  controller: boolean
}

export const TranslateSongGameBox: React.FC<TranslateSongGameBoxProps> = ({ controller }) => {
  const [state, setState] = useLocalStorage<TranslateSongModel[] | undefined>(
    'TranslateSong',
    undefined,
  )

  const [internalState, setInternalState] = useState<TranslateSongModel | undefined>(
    state?.find(t => t.isCurrent),
  )
  const [tts, setTts] = useLocalStorage<string | undefined>('TextToSpeech', undefined)

  useEffect(() => {
    setInternalState(state?.find(t => t.isCurrent))
  }, [state])

  useEffect(() => {
    setState(prev => {
      return prev?.map(p => {
        if (p.isCurrent && internalState) {
          return internalState
        }
        return p
      })
    })
  }, [internalState])

  useEffect(() => {}, [internalState?.lyrics])

  const switchCurrent = (nextOrPrev: boolean) => {
    const nextId = nextOrPrev ? (internalState?.id ?? 0) + 1 : (internalState?.id ?? 0) - 1

    setState(prev => {
      return prev?.map(p => {
        return { ...p, isCurrent: p.id === nextId }
      })
    })
  }

  const style = controller ? 'text-lg leading-snug' : 'text-3xl leading-tight md:text-4xl'

  const updateLyricPlay = (lyr: { lyric: string; play: boolean; id: number }): void => {
    if (!lyr.play) {
      setTts(lyr.lyric)
      // const u = new SpeechSynthesisUtterance(lyr.lyric)
      // const synth = window.speechSynthesis
      // window.speechSynthesis.cancel()
      // synth.speak(u)
    }

    setState(prev => {
      return prev?.map(p => {
        if (p.isCurrent) {
          return {
            ...p,
            lyrics: p?.lyrics?.map(l => {
              if (lyr.id === l.id) {
                return {
                  ...l,
                  play: !l.play,
                }
              }
              return l
            }),
          }
        }
        return p
      })
    })
  }

  const getEmbededLink = (link: string): string | undefined => {
    try {
      const url = new URL(link)
      const videoId =
        url.hostname === 'youtu.be'
          ? url.pathname.slice(1)
          : url.searchParams.get('v')

      if (!videoId) return undefined

      const start = url.searchParams.get('t') ?? url.searchParams.get('start')
      const startSeconds = start ? start.replace(/s$/, '') : ''
      return `https://www.youtube.com/embed/${videoId}${startSeconds ? `?start=${startSeconds}` : ''}`
    } catch {
      return undefined
    }
  }

  if (!internalState) {
    return (
      <div className='rounded-2xl border border-cyan-400/30 bg-slate-950/70 px-10 py-8 text-xl tracking-[0.18em] text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,.12)]'>
        WAITING FOR SIGNAL
      </div>
    )
  }

  return (
    <div
      className={`flex items-start justify-center gap-8 ${
        controller ? 'w-full' : 'w-full max-w-[1100px]'
      }`}>
      <div className={controller ? 'w-full max-w-[760px]' : 'w-full max-w-[820px]'}>
        <div className='relative overflow-hidden rounded-[2rem] border border-cyan-300/40 bg-slate-950/85 p-5 shadow-[0_0_0_1px_rgba(168,85,247,.18),0_24px_70px_rgba(7,11,40,.75),0_0_36px_rgba(34,211,238,.12)] md:p-8'>
          <div className='pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-300' />
          <div className='mb-5 flex items-center justify-between border-b border-cyan-300/15 pb-3'>
            <div className='text-xs font-bold tracking-[0.28em] text-cyan-300'>
              LYRIC BUFFER
            </div>
            <div className='rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-3 py-1 text-xs font-bold text-fuchsia-200'>
              TRACK {(internalState.id ?? 0) + 1}
            </div>
          </div>

          <div className='flex flex-col gap-2'>
            {internalState?.lyrics?.map((lyr, index) => (
              <div
                key={lyr.id}
                className={`group flex items-center gap-3 rounded-xl border px-3 py-2 transition-all duration-300 ${
                  lyr.play
                    ? 'border-cyan-300/35 bg-gradient-to-r from-cyan-400/15 via-fuchsia-400/10 to-transparent shadow-[inset_3px_0_0_rgba(34,211,238,.9)]'
                    : 'border-transparent bg-white/[0.025]'
                } ${!lyr.play && !controller ? 'min-h-[3.25rem]' : ''}`}>
                {controller && (
                  <button
                    type='button'
                    onClick={() => updateLyricPlay(lyr)}
                    className={`min-w-20 rounded-lg border px-3 py-2 text-sm font-black uppercase tracking-wider transition ${
                      lyr.play
                        ? 'border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-100'
                        : 'border-cyan-400/40 bg-cyan-400/10 text-cyan-100 hover:bg-cyan-400/20'
                    }`}>
                    {lyr.play ? 'Hide' : 'Play'}
                  </button>
                )}

                {!controller && !lyr.play ? (
                  <div className='h-8 w-full' aria-hidden='true' />
                ) : (
                  <div className='flex items-baseline gap-3'>
                    <span className='text-xs font-black text-fuchsia-300/70'>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div
                      id={'Lyric-' + lyr.id}
                      className={`font-semibold text-white ${style}`}>
                      {lyr.lyric}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {controller && (
          <div className='mt-5 flex items-center justify-between gap-4'>
            <NiButton
              disable={internalState.id == 0}
              Text='< Previous'
              onClick={() => switchCurrent(false)}
            />
            <NiButton
              Text={internalState.revealTitle ? 'Hide title' : 'Reveal title'}
              onClick={() =>
                setInternalState({
                  ...internalState,
                  revealTitle: !internalState.revealTitle,
                })
              }
            />
            <NiButton
              disable={internalState.id === (state?.length ?? 0) - 1}
              Text='Next >'
              onClick={() => switchCurrent(true)}
            />
          </div>
        )}
      </div>

      {internalState?.revealTitle && !controller && (
        <div className='w-[520px] overflow-hidden rounded-[2rem] border border-amber-300/40 bg-slate-950 p-3 shadow-[0_0_40px_rgba(251,191,36,.16)]'>
          <div className='mb-3 px-2 pt-1 text-center text-xs font-bold uppercase tracking-[0.32em] text-amber-300'>
            Source restored
          </div>
          <iframe
            className='aspect-video w-full rounded-2xl'
            src={getEmbededLink(internalState.youTubeLink ?? '')}
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
            allowFullScreen
            title={internalState.songTitle ?? 'Embedded YouTube video'}
          />
          <div className='px-2 pb-1 pt-4 text-center text-3xl font-black text-white'>
            {internalState.songTitle}
          </div>
        </div>
      )}
    </div>
  )
}
