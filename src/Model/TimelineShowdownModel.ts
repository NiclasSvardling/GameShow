export interface TimelineShowdownEvent {
  id: string
  description: string
  year: number
}

export interface TimelineShowdownRound {
  id: string
  category: string
  title: string
  events: TimelineShowdownEvent[]
}

export interface TimelineShowdownState {
  rounds: TimelineShowdownRound[]
  currentRoundIndex: number
  revealedCount: number
}
