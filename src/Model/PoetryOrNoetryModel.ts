export type PoetryAuthorship = 'famous' | 'ai' | 'host'

export interface PoetryOrNoetryPoem {
  id: string
  text: string
  authorship: PoetryAuthorship
  revealLabel: string
  byline: string
  explanation: string
  sourceLabel?: string
  sourceUrl?: string
}

export interface PoetryOrNoetryRound {
  id: string
  poems: PoetryOrNoetryPoem[]
}

export type PoetryOrNoetryStage = 'intro' | 'reading' | 'review'

export interface PoetryOrNoetryGameState {
  rounds: PoetryOrNoetryRound[]
  currentRoundIndex: number
  stage: PoetryOrNoetryStage
  currentPoemIndex: number
  revealedPoemIdsByRound: string[][]
}
