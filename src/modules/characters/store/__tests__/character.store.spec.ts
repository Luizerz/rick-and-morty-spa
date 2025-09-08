import { setActivePinia, createPinia } from 'pinia'
import { beforeEach, describe, it, expect, vi } from 'vitest'
import { useCharacterStore } from '@/modules/characters/store/character.store'
import * as characterService from '@/modules/characters/infrastructure/character.service'
import { CharacterStatus } from '@/modules/characters/domain/character-status'
import { CharacterGender } from '@/modules/characters/domain/character-gender'
import type { Character } from '@/modules/characters/domain/character'
import type { CharacterResponse } from '@/modules/characters/infrastructure/character.service'

const mockFetchCharacters = vi.spyOn(characterService, 'fetchCharacters')
const mockFetchCharacterById = vi.spyOn(characterService, 'fetchCharacterById')

const localStorageMock = (function () {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] || null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value.toString()
    }),
    clear: vi.fn(() => {
      store = {}
    }),
  }
})()

Object.defineProperty(global, 'localStorage', { value: localStorageMock })

const mockCharacterData: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    status: CharacterStatus.Alive,
    species: 'Human',
    image: 'rick.jpg',
    gender: CharacterGender.Male,
    origin: { name: 'Earth (C-137)', url: '' },
    location: { name: 'Citadel of Ricks', url: '' },
    episode: 'S01E01',
    created: '2017-11-04T18:48:46.250Z',
  },
  {
    id: 2,
    name: 'Morty Smith',
    status: CharacterStatus.Alive,
    species: 'Human',
    image: 'morty.jpg',
    gender: CharacterGender.Male,
    origin: { name: 'Earth (C-137)', url: '' },
    location: { name: 'Citadel of Ricks', url: '' },
    episode: 'S01E01',
    created: '2017-11-04T18:48:46.250Z',
  },
]

const mockSingleCharacter: Character = {
  id: 3,
  name: 'Summer Smith',
  status: CharacterStatus.Alive,
  species: 'Human',
  image: 'summer.jpg',
  gender: CharacterGender.Female,
  origin: { name: 'Earth (C-137)', url: '' },
  location: { name: 'Earth (Replacement Dimension)', url: '' },
  episode: 'S01E01',
  created: '2017-11-04T18:48:46.250Z',
}

const mockApiResponse: CharacterResponse = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character/?page=2',
    prev: null,
  },
  results: mockCharacterData,
}

describe('useCharacterStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  // Testes para a ação loadCharacters
  describe('loadCharacters', () => {
    it('deve carregar personagens e atualizar o estado com sucesso', async () => {
      mockFetchCharacters.mockResolvedValueOnce(mockApiResponse)
      const store = useCharacterStore()

      await store.loadCharacters()

      expect(store.loading).toBe(false)
      expect(store.error).toBe(null)
      expect(store.characters).toEqual(mockApiResponse.results)
      expect(store.totalPages).toBe(mockApiResponse.info.pages)
      expect(mockFetchCharacters).toHaveBeenCalledWith(
        store.page,
        store.search,
        store.status,
        store.gender,
      )
    })

    it('deve lidar com erros na chamada da API', async () => {
      const errorMessage = 'API error'
      mockFetchCharacters.mockRejectedValueOnce(new Error(errorMessage))
      const store = useCharacterStore()

      await store.loadCharacters()

      expect(store.loading).toBe(false)
      expect(store.error).toBe(errorMessage)
      expect(store.characters).toEqual([])
    })
  })

  // Testes para a ação loadCharacterById
  describe('loadCharacterById', () => {
    it('deve carregar um personagem pelo ID', async () => {
      mockFetchCharacterById.mockResolvedValueOnce(mockSingleCharacter)
      const store = useCharacterStore()

      await store.loadCharacterById(3)

      expect(store.currentCharacter).toEqual(mockSingleCharacter)
      expect(mockFetchCharacterById).toHaveBeenCalledWith(3)
    })
  })

  // Testes para as ações de paginação e filtro
  describe('actions that trigger loadCharacters', () => {
    it('setPage deve atualizar a página e chamar loadCharacters', () => {
      const store = useCharacterStore()
      const loadCharactersSpy = vi.spyOn(store, 'loadCharacters')

      store.setPage(5)

      expect(store.page).toBe(5)
      expect(store.loading).toBe(true)
      expect(loadCharactersSpy).toHaveBeenCalled()
    })

    it('setSearch deve atualizar a busca, resetar a página e chamar loadCharacters', () => {
      const store = useCharacterStore()
      const loadCharactersSpy = vi.spyOn(store, 'loadCharacters')

      store.setSearch('Rick')

      expect(store.search).toBe('Rick')
      expect(store.page).toBe(1)
      expect(loadCharactersSpy).toHaveBeenCalled()
    })

    it('setStatus deve atualizar o status, resetar a página e chamar loadCharacters', () => {
      const store = useCharacterStore()
      const loadCharactersSpy = vi.spyOn(store, 'loadCharacters')

      store.setStatus(CharacterStatus.Dead)

      expect(store.status).toBe(CharacterStatus.Dead)
      expect(store.page).toBe(1)
      expect(loadCharactersSpy).toHaveBeenCalled()
    })

    it('setGender deve atualizar o gênero, resetar a página e chamar loadCharacters', () => {
      const store = useCharacterStore()
      const loadCharactersSpy = vi.spyOn(store, 'loadCharacters')

      store.setGender(CharacterGender.Female)

      expect(store.gender).toBe(CharacterGender.Female)
      expect(store.page).toBe(1)
      expect(loadCharactersSpy).toHaveBeenCalled()
    })
  })

  // Testes para as ações de favoritos
  describe('favorites actions', () => {
    it('toggleFavorite deve adicionar um personagem aos favoritos se ele não existir', () => {
      const store = useCharacterStore()
      store.toggleFavorite(mockSingleCharacter)

      expect(store.favorites).toEqual([mockSingleCharacter])
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'favorites',
        JSON.stringify([mockSingleCharacter]),
      )
    })

    it('toggleFavorite deve remover um personagem dos favoritos se ele já existir', () => {
      const existingCharacter = mockCharacterData[0]
      localStorageMock.setItem('favorites', JSON.stringify([existingCharacter]))
      const store = useCharacterStore()
      ;(store.favorites as Character[]) = [existingCharacter]

      store.toggleFavorite(existingCharacter)

      expect(store.favorites).toEqual([])
      expect(localStorageMock.setItem).toHaveBeenCalledWith('favorites', '[]')
    })

    it('isFavorite deve retornar true se o personagem estiver nos favoritos', () => {
      const store = useCharacterStore()
      ;(store.favorites as Character[]) = [mockCharacterData[0]]

      const isFav = store.isFavorite(1)

      expect(isFav).toBe(true)
    })

    it('isFavorite deve retornar false se o personagem não estiver nos favoritos', () => {
      const store = useCharacterStore()
      ;(store.favorites as Character[]) = [mockCharacterData[0]]

      const isFav = store.isFavorite(2)

      expect(isFav).toBe(false)
    })
  })

  // Testes para o estado inicial
  describe('initial state', () => {
    it('deve carregar favoritos do localStorage na inicialização', () => {
      localStorageMock.setItem('favorites', JSON.stringify(mockCharacterData))
      const store = useCharacterStore()
      expect(store.favorites).toEqual(mockCharacterData)
    })
  })
})
