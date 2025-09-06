import type { CharacterStatus } from './character-status'

export interface Character {
  id: number
  name: string
  status: CharacterStatus
  species: string
  image: string
}
