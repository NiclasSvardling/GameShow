export interface RealOrFakeHeadline {
  id: string
  category: string
  headline: string
  isReal: boolean
  explanation: string
  sourceLabel?: string
  sourceUrl?: string
}

export interface RealOrFakeGameState {
  headlines: RealOrFakeHeadline[]
  currentIndex: number
  answerRevealed: boolean
}
