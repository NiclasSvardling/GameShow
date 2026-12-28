import React, { useCallback, useEffect } from 'react'
import useLocalStorage from '../../Hooks/localStorageHook'
import { JeopardyGameModel, JeopardyQuestionModel } from '../../Model/JeopardyGameModel'

interface JeopardyGameProps {
  isController?: boolean
}

const getQuestionCharacters = (text?: string | null) => Array.from(text ?? '')

export const JeopardyGame: React.FC<JeopardyGameProps> = ({ isController }) => {
  const [jeopardyGame, setJeopardyGame] = useLocalStorage<JeopardyGameModel[] | undefined>(
    'JeopardyGame',
    undefined,
  )
  const [savedAudienceZoom, setAudienceZoom] = useLocalStorage<number>('JeopardyAudienceZoom', 100)
  const audienceZoom = savedAudienceZoom ?? 100

  const width = isController ? 'w-40 h-28' : 'w-40 h-28'
  const zoomButtonClass =
    'inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-[#d59e4c]/50 bg-[#06106e] px-2 font-semibold text-[#d59e4c] transition-colors hover:bg-[#111d82] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d59e4c] disabled:cursor-not-allowed disabled:border-slate-600 disabled:bg-slate-800 disabled:text-slate-500 disabled:opacity-70'
  const readingButtonClass =
    'rounded-md border border-[#d59e4c]/50 bg-[#111d82] px-4 py-2 text-lg font-semibold text-[#d59e4c] transition-colors hover:bg-[#1b2b9a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d59e4c] disabled:cursor-not-allowed disabled:opacity-50'

  const updateQuestion = useCallback(
    (
      categoryIndex: number,
      questionIndex: number,
      update: (question: JeopardyQuestionModel) => JeopardyQuestionModel,
    ) => {
      setJeopardyGame(
        prev =>
          prev?.map((category, currentCategoryIndex) =>
            currentCategoryIndex !== categoryIndex
              ? category
              : {
                  ...category,
                  questions: category.questions.map((question, currentQuestionIndex) =>
                    currentQuestionIndex === questionIndex ? update(question) : question,
                  ),
                },
          ),
      )
    },
    [setJeopardyGame],
  )

  const handleQuestionClick = (categoryIndex: number, questionIndex: number) => {
    updateQuestion(categoryIndex, questionIndex, question => {
      if (question.isDailyDouble && question.isRevealed) {
        return {
          ...question,
          isDailyDouble: false,
          readingProgress: 0,
          isReadingPaused: false,
        }
      }

      return {
        ...question,
        isRevealed: !question.isRevealed,
        isDone: true,
        readingProgress: 0,
        isReadingPaused: false,
      }
    })
  }

  useEffect(() => {
    if (!isController) return

    const activeReading = jeopardyGame
      ?.flatMap((category, categoryIndex) =>
        category.questions.map((question, questionIndex) => ({
          categoryIndex,
          questionIndex,
          question,
        })),
      )
      .find(
        ({ question }) =>
          question.isRevealed &&
          !question.isDailyDouble &&
          !question.isReadingPaused &&
          (question.readingProgress ?? 0) < getQuestionCharacters(question.question).length,
      )

    if (!activeReading) return

    const characterCount = getQuestionCharacters(activeReading.question.question).length
    const timeoutId = window.setTimeout(() => {
      updateQuestion(activeReading.categoryIndex, activeReading.questionIndex, question => ({
        ...question,
        readingProgress: Math.min((question.readingProgress ?? 0) + 1, characterCount),
      }))
    }, 50)

    return () => window.clearTimeout(timeoutId)
  }, [jeopardyGame, isController, updateQuestion])

  const activeQuestion = jeopardyGame
    ?.flatMap((category, categoryIndex) =>
      category.questions.map((question, questionIndex) => ({
        categoryIndex,
        questionIndex,
        question,
      })),
    )
    .find(({ question }) => question.isRevealed)
  const isReadingQuestion =
    !!activeQuestion &&
    !activeQuestion.question.isDailyDouble &&
    !activeQuestion.question.isReadingPaused &&
    (activeQuestion.question.readingProgress ?? 0) <
      getQuestionCharacters(activeQuestion.question.question).length
  const activeCategoryIndex = activeQuestion?.categoryIndex
  const activeQuestionIndex = activeQuestion?.questionIndex

  useEffect(() => {
    if (
      !isController ||
      !isReadingQuestion ||
      activeCategoryIndex === undefined ||
      activeQuestionIndex === undefined
    ) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code !== 'Space' || event.repeat) return
      if (
        event.target instanceof HTMLElement &&
        event.target.closest('button, input, textarea, select, [contenteditable="true"]')
      ) {
        return
      }

      event.preventDefault()
      updateQuestion(activeCategoryIndex, activeQuestionIndex, question => ({
        ...question,
        isReadingPaused: true,
      }))
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    activeCategoryIndex,
    activeQuestionIndex,
    isController,
    isReadingQuestion,
    updateQuestion,
  ])

  return (
    <>
      {isController && (
        <div className='mb-3 flex items-center justify-end gap-2 text-sm text-slate-200'>
          <span>Audience size</span>
          <button
            type='button'
            aria-label='Zoom out audience Jeopardy board'
            disabled={audienceZoom <= 50}
            onClick={() => setAudienceZoom(zoom => Math.max(50, (zoom ?? 100) - 10))}
            className={zoomButtonClass}>
            −
          </button>
          <span className='min-w-12 text-center tabular-nums'>{audienceZoom}%</span>
          <button
            type='button'
            aria-label='Zoom in audience Jeopardy board'
            onClick={() => setAudienceZoom(zoom => (zoom ?? 100) + 10)}
            className={zoomButtonClass}>
            +
          </button>
          <button
            type='button'
            disabled={audienceZoom === 100}
            onClick={() => setAudienceZoom(100)}
            className={`${zoomButtonClass} px-3 text-xs`}>
            Reset
          </button>
        </div>
      )}
      <div
        style={
          !isController
            ? { transform: `scale(${audienceZoom / 100})`, transformOrigin: 'center center' }
            : undefined
        }
        className={`flex justify-center gap-4  ${!isController ? 'h-[100vh] items-center' : ''}`}>
        {jeopardyGame?.map((jeop, index) => (
          <React.Fragment key={index}>
            <div className='flex flex-col gap-2'>
              <div
                className={`text-2xl text-[#d59e4c] bg-[#06106e] text-center content-center p-1 ${width}`}>
                {jeop.theme}
              </div>
              <div className='flex flex-col gap-2'>
                {jeop.questions?.map((question, i) => (
                  <div
                    key={i}
                    id={`jeop${index}${i}`}
                    onClick={() => handleQuestionClick(index, i)}
                    className={`cursor-pointer  text-5xl text-[#d59e4c] bg-[#06106e] text-center content-center p-1 ${width}`}>
                    {!question.isDone && <div> {(i + 1) * 200}$</div>}
                  </div>
                ))}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
      {activeQuestion && (
        <div
          style={{
            backgroundImage: activeQuestion.question.isDailyDouble
              ? 'url("/GameShow/DailyDouble.jpg")'
              : '',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
          }}
          onClick={() =>
            handleQuestionClick(activeQuestion.categoryIndex, activeQuestion.questionIndex)
          }
          className='fixed inset-0 z-50 flex flex-col items-center justify-center gap-20 bg-[#06106e] p-32 text-center text-6xl font-semibold text-[#d59e4c]'>
          {!activeQuestion.question.isDailyDouble && (
            <>
              <div>
                <span className='sr-only'>{activeQuestion.question.question}</span>
                <span aria-hidden='true'>
                  {getQuestionCharacters(activeQuestion.question.question).map(
                    (character, index) => (
                      <span
                        key={index}
                        style={{
                          opacity: index < (activeQuestion.question.readingProgress ?? 0) ? 1 : 0,
                          transition: 'opacity 160ms ease-out',
                        }}>
                        {character}
                      </span>
                    ),
                  )}
                </span>
              </div>
              {isController &&
                (activeQuestion.question.readingProgress ?? 0) <
                  getQuestionCharacters(activeQuestion.question.question).length && (
                  <div
                    className='flex flex-wrap justify-center gap-3'
                    onClick={event => event.stopPropagation()}>
                    {activeQuestion.question.isReadingPaused ? (
                      <button
                        type='button'
                        className={readingButtonClass}
                        onClick={() =>
                          updateQuestion(
                            activeQuestion.categoryIndex,
                            activeQuestion.questionIndex,
                            current => ({ ...current, isReadingPaused: false }),
                          )
                        }>
                        Continue reading
                      </button>
                    ) : (
                      <button
                        type='button'
                        className={readingButtonClass}
                        onClick={() =>
                          updateQuestion(
                            activeQuestion.categoryIndex,
                            activeQuestion.questionIndex,
                            current => ({ ...current, isReadingPaused: true }),
                          )
                        }>
                        Pause reading
                      </button>
                    )}
                    <button
                      type='button'
                      className={readingButtonClass}
                      onClick={() =>
                        updateQuestion(
                          activeQuestion.categoryIndex,
                          activeQuestion.questionIndex,
                          current => ({
                            ...current,
                            readingProgress: getQuestionCharacters(current.question).length,
                            isReadingPaused: true,
                          }),
                        )
                      }>
                      Show full question
                    </button>
                  </div>
                )}
              {isController && (
                <div className='text-5xl text-green-500'>{activeQuestion.question.answer}</div>
              )}
            </>
          )}
        </div>
      )}
    </>
  )
}
