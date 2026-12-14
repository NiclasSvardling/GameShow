export const MYSTERY_IMAGE_GAME_VERSION = 3

export interface MysteryImageRound {
  id: string
  category: string
  image: string
  answer: string
  imageAttribution?: {
    text: string
    sourceUrl: string
    sourceLabel: string
    licenseUrl?: string
    licenseLabel?: string
  }
}

export interface MysteryImageGameState {
  version: number
  rounds: MysteryImageRound[]
  currentRoundIndex: number
  revealLevel: number
  answerRevealed: boolean
}
