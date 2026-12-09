import useLocalStorage from '../../Hooks/localStorageHook'
import { SurveryGuessModel } from '../../Model/SurveryGuessModel'
import { SurveryTextBox } from './SurveryTextBox'

interface SurveyFieldBoxProp {
  controller: boolean
}

export const SurveyFieldBox: React.FC<SurveyFieldBoxProp> = ({ controller }) => {
  const [surveyGuess, setSurveyGuess] = useLocalStorage<SurveryGuessModel | undefined>(
    'SurveyGuess',
    undefined,
  )
  const entries = surveyGuess?.surveyEntries ?? []

  return (
    <section className='mx-auto w-full max-w-[1100px] min-w-0 text-white'>
      <header className='mb-5 text-center sm:mb-6'>
        <div className='mb-3 inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-cyan-300 sm:text-xs'>
          <span className='h-px w-8 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,.9)]' />
          Survey // {controller ? 'Presenter view' : 'Top responses'}
          <span className='h-px w-8 bg-fuchsia-400 shadow-[0_0_12px_rgba(232,121,249,.9)]' />
        </div>
        <h1 className='mx-auto max-w-5xl break-words text-3xl font-black leading-tight text-white drop-shadow-[0_0_16px_rgba(34,211,238,.18)] sm:text-4xl lg:text-5xl'>
          {surveyGuess?.surveyTitle}
        </h1>
      </header>

      {entries.length > 0 ? (
        <div className='grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4'>
          {entries.map((survey, index) => (
            <SurveryTextBox
              key={survey.id ?? index}
              index={index + 1}
              surveyBox={survey}
              controller={controller}
              setSurvey={setSurveyGuess}
            />
          ))}
        </div>
      ) : (
        <div className='rounded-2xl border border-cyan-300/25 bg-slate-950/70 px-6 py-8 text-center text-sm font-bold tracking-wider text-cyan-100/70'>
          NO SURVEY RESPONSES
        </div>
      )}
    </section>
  )
}
