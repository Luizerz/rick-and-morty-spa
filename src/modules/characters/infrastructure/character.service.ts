import type { Character } from '../domain/character'
import type { CharacterGender } from '../domain/character-gender'
import type { CharacterStatus } from '../domain/character-status'

const BASE_URL = 'https://rickandmortyapi.com/api/character'

export interface CharacterResponse {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Character[]
}

export async function fetchCharacters(
  page = 1,
  search: string = '',
  status: CharacterStatus | null = null,
  gender: CharacterGender | null = null,
): Promise<CharacterResponse> {
  const url = new URL(`${BASE_URL}`)
  url.searchParams.set('page', page.toString())
  if (search) url.searchParams.set('name', search)
  if (status) url.searchParams.set('status', status)
  if (gender) url.searchParams.set('gender', gender)

  const res = await fetch(url)
  if (!res.ok) throw new Error('Erro ao buscar personagens')
  return res.json() as Promise<CharacterResponse>
}

export async function fetchCharacterById(id: string | number): Promise<Character> {
  const res = await fetch(`${BASE_URL}/${id}`)
  if (!res.ok) throw new Error('Erro ao buscar personagem')
  return res.json()
}
