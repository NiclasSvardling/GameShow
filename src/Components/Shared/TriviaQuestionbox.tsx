import React, { useEffect } from 'react'
import { TriviaGameModel } from '../../Model/TriviaModel'
import useLocalStorage from '../../Hooks/localStorageHook'
import { NiButton } from './NiButton'

interface TriviaQuestionBoxProps {
  isController: boolean
}

export const TriviaQuestionBox: React.FC<TriviaQuestionBoxProps> = ({ isController }) => {
  const [questions, setQuestions] = useLocalStorage<TriviaGameModel | undefined>(
    'TriviaGame',
    undefined,
  )

  const currentIndex = questions?.triviaQuestions.findIndex(q => q.isCurrent) ?? -1
  const currentQuestion = currentIndex >= 0 ? questions?.triviaQuestions[currentIndex] : undefined

  const switchCurrent = (nextOrPrev: boolean) => {
    const nextIndex = currentIndex + (nextOrPrev ? 1 : -1)
    if (!questions || nextIndex < 0 || nextIndex >= questions.triviaQuestions.length) return

    setQuestions(prev => {
      return {
        isTransition: true,
        triviaQuestions: !prev?.triviaQuestions
          ? []
          : prev.triviaQuestions.map((question, index) => {
              return { ...question, isCurrent: nextIndex === index, showOptions: false }
            }),
      }
    })
  }

  useEffect(() => {
    if (questions?.isTransition) {
      const timer = setTimeout(() => {
        setQuestions(prev => (prev ? { ...prev, isTransition: false } : prev))
      }, 500) // match this duration with your CSS animation duration

      return () => clearTimeout(timer)
    }
  }, [questions?.isTransition, setQuestions])

  const slideOutRight = {
    animation: 'slideOutRight 0.5s forwards',
  }

  const slideInLeft = {
    animation: 'slideInLeft 0.5s forwards',
  }

  const keyframes = `
  @keyframes slideOutRight {
    from { transform: translateX(0); }
    to { transform: translateX(100%); }
  }
  @keyframes slideInLeft {
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
  }
`

  if (!questions || !currentQuestion) {
    return (
      <div className='rounded-2xl border border-cyan-400/30 bg-slate-950/70 px-10 py-8 text-xl tracking-[0.18em] text-cyan-200 shadow-[0_0_40px_rgba(34,211,238,.12)]'>
        WAITING FOR QUESTION
      </div>
    )
  }

  return (
    <div className='flex w-full flex-col items-center gap-4'>
      <style>{keyframes}</style>
      {isController && (
        <div className='flex flex-wrap items-center justify-center gap-3'>
          <NiButton
            Text='< Previous'
            disable={currentIndex === 0}
            onClick={() => switchCurrent(false)}
          />
          <NiButton
            Text='Next >'
            disable={currentIndex === questions.triviaQuestions.length - 1}
            onClick={() => switchCurrent(true)}
          />
        </div>
      )}
      <div
        key={`question-${currentQuestion.id ?? currentIndex}`}
        id='box'
        style={questions.isTransition ? slideOutRight : slideInLeft}
        className={`relative mt-4 w-full overflow-hidden rounded-[2rem] border border-cyan-300/40 bg-slate-950/90 p-5 shadow-[0_0_0_1px_rgba(168,85,247,.18),0_24px_70px_rgba(7,11,40,.75),0_0_36px_rgba(34,211,238,.12)] md:p-8 ${
          isController ? 'max-w-[900px]' : 'max-w-[1100px]'
        }`}>
        <div className='pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-300' />
        <div className='mb-6 flex items-center justify-between border-b border-cyan-300/15 pb-4'>
          <div className='text-xs font-black tracking-[0.3em] text-cyan-300'>
            QUESTION FEED
          </div>
          <div className='rounded-full border border-fuchsia-400/40 bg-fuchsia-500/10 px-4 py-1 text-sm font-black tracking-wider text-fuchsia-200'>
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(questions.triviaQuestions.length).padStart(2, '0')}
          </div>
        </div>
        <div className='mb-8 min-h-40 content-center text-center text-3xl font-black leading-tight text-white drop-shadow-[0_0_14px_rgba(255,255,255,.15)] md:min-h-48 md:text-5xl'>
          {currentQuestion.question}
        </div>
        {currentQuestion.showOptions ? (
          <div
            key={`answers-${currentQuestion.id ?? currentIndex}`}
            className='grid gap-3 md:grid-cols-2'>
            {currentQuestion.options?.map((opt, index) => (
              <div
                key={opt.id ?? index}
                className={`flex min-h-20 items-center gap-4 rounded-2xl border px-5 py-4 text-xl font-bold transition md:text-2xl ${
                  isController && opt.isCorrect
                    ? 'border-emerald-300/70 bg-emerald-400/15 text-emerald-100 shadow-[0_0_24px_rgba(52,211,153,.14)]'
                    : 'border-cyan-300/20 bg-gradient-to-r from-cyan-400/[0.08] to-fuchsia-400/[0.05] text-white'
                }`}>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-lg font-black ${
                    isController && opt.isCorrect
                      ? 'border-emerald-300/60 bg-emerald-400/20 text-emerald-200'
                      : 'border-fuchsia-300/40 bg-fuchsia-400/10 text-fuchsia-200'
                  }`}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{opt.optionText}</span>
              </div>
            ))}
          </div>
        ) : (
          <div
            key={`locked-${currentQuestion.id ?? currentIndex}`}
            className='flex items-center justify-center gap-3 rounded-xl border border-dashed border-cyan-300/25 bg-cyan-400/[0.04] px-4 py-5 text-sm font-bold tracking-[0.22em] text-cyan-200/70'>
            <span className='h-2 w-2 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
            ANSWER OPTIONS LOCKED
          </div>
        )}
      </div>
      {isController && (
        <NiButton
          Text={currentQuestion.showOptions ? 'Hide options' : 'Reveal options'}
          onClick={() => {
            setQuestions(prev =>
              prev
                ? {
                    ...prev,
                    triviaQuestions: prev.triviaQuestions.map(question =>
                      question.isCurrent
                        ? { ...question, showOptions: !question.showOptions }
                        : question,
                    ),
                  }
                : prev,
            )
          }}
        />
      )}
    </div>
  )
}
