import type { Episode } from '../domain/episode'

const API_URL = 'https://rickandmortyapi.com/api/episode'

interface EpisodeResponse {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Episode[]
}

export async function fetchEpisodes(page = 1, name = ''): Promise<EpisodeResponse> {
  const url = new URL(API_URL)
  url.searchParams.append('page', page.toString())
  if (name) url.searchParams.append('name', name)

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error('Erro ao buscar episódios')
  return res.json()
}
