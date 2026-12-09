export const MYSTERY_IMAGE_GAME_VERSION = 2

export interface MysteryImageRound {
  id: string
  category: string
  image: string
  answer: string
}

export interface MysteryImageGameState {
  version: number
  rounds: MysteryImageRound[]
  currentRoundIndex: number
  revealLevel: number
  answerRevealed: boolean
}
