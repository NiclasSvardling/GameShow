import { useEffect, useRef } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { TeamsFooter } from '../Shared/TeamsFooter'
import useLocalStorage from '../../Hooks/localStorageHook'

export const GamePageNavigator: React.FC = () => {
  const navigate = useNavigate()
  const [gameType] = useLocalStorage<string>('GameType', '')

  const currentPlaying = useRef<HTMLAudioElement | undefined>(undefined)
  const currentPlayingCommand = useRef<{ audio: string; seed?: number } | undefined>(undefined)
  useEffect(() => {
    if (gameType !== undefined) {
      switch (gameType.toString()) {
        case '-1':
          navigate('')
          break
        case '0':
          navigate('NameGame')
          break
        case '1':
          navigate('Trivia')
          break
        case '2':
          navigate('TranslateQuiz')
          break
        case '3':
          navigate('SurveyGuess')
          break
        case '4':
          navigate('JeopardyGame')
          break
        case '5':
          navigate('MysteryImageReveal')
          break
        case '6':
          navigate('Scoreboard')
          break
        case '7':
          navigate('TimelineShowdown')
          break
        case '8':
          navigate('RealOrFakeHeadlines')
          break
        case '9':
          navigate('PoetryOrNoetry')
          break
      }
    }
  }, [gameType, navigate])

  const [audioPlay] = useLocalStorage<
    { audio: string; play: boolean; seed?: number; loop?: boolean } | undefined
  >('audioPlay', undefined)
  const [tts, setTts] = useLocalStorage<string | undefined>('TextToSpeech', undefined)

  useEffect(() => {
    if (tts) {
      const u = new SpeechSynthesisUtterance(tts)
      u.lang = 'en-US'
      const synth = window.speechSynthesis
      window.speechSynthesis.cancel()
      synth.speak(u)
      setTts(undefined)
    }
  }, [setTts, tts])

  useEffect(() => {
    console.log(audioPlay)
    if (audioPlay === undefined) return

    const activeAudio = currentPlaying.current
    if (activeAudio) activeAudio.loop = audioPlay.loop ?? false

    if (!audioPlay.play) {
      activeAudio?.pause()
      return
    }

    const samePlayback =
      activeAudio !== undefined &&
      audioPlay.seed !== undefined &&
      currentPlayingCommand.current?.audio === audioPlay.audio &&
      currentPlayingCommand.current.seed === audioPlay.seed

    if (samePlayback) return

    activeAudio?.pause()
    const audio = new Audio(audioPlay.audio)
    audio.loop = audioPlay.loop ?? false
    void audio.play().catch(error => {
      console.error('Failed to play audio cue:', error)
    })
    currentPlaying.current = audio
    currentPlayingCommand.current = { audio: audioPlay.audio, seed: audioPlay.seed }
  }, [audioPlay])

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 't') {
        window.open('#/controller', '_blank')
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [navigate])

  return (
    <>
      <Outlet />
      {gameType !== '6' && <TeamsFooter />}
    </>
  )
}
