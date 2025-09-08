import type { CharacterGender } from './character-gender'
import type { CharacterStatus } from './character-status'
import type { Location } from './location'
import type { Origin } from './origin'

export interface Character {
  id: number
  name: string
  status: CharacterStatus
  species: string
  image: string
  gender: CharacterGender
  origin: Origin
  location: Location
  episode: string
  created: string
}
