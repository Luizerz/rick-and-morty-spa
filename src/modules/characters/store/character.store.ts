import { defineStore } from 'pinia'
import type { Character } from '../domain/character'
import { fetchCharacterById, fetchCharacters } from '../infrastructure/character.service'
import { CharacterStatus } from '../domain/character-status'
import type { CharacterGender } from '../domain/character-gender'

export const useCharacterStore = defineStore('characters', {
  state: () => ({
    characters: [] as Character[],
    loading: false,
    error: null as string | null,
    page: 1,
    totalPages: 1,
    search: '',
    status: null as CharacterStatus | null,
    gender: null as CharacterGender | null,
    currentCharacter: null as Character | null,
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]') as Character[],
  }),
  actions: {
    async loadCharacters() {
      this.loading = true
      this.error = null
      try {
        const data = await fetchCharacters(this.page, this.search, this.status, this.gender)
        this.characters = data.results
        this.totalPages = data.info.pages
      } catch (e) {
        this.error = (e as Error).message
      } finally {
        this.loading = false
      }
    },
    async loadCharacterById(id: number) {
      this.currentCharacter = null
      this.currentCharacter = await fetchCharacterById(id)
    },
    setPage(page: number) {
      this.page = page
      this.loading = true
      this.loadCharacters()
    },
    setSearch(search: string) {
      this.search = search
      this.page = 1
      this.loadCharacters()
    },
    setStatus(status: CharacterStatus | null) {
      this.status = status
      this.page = 1
      this.loadCharacters()
    },
    setGender(gender: CharacterGender | null) {
      this.gender = gender
      this.page = 1
      this.loadCharacters()
    },
    toggleFavorite(character: Character) {
      const exists = this.favorites.find((c) => c.id === character.id)
      if (exists) {
        this.favorites = this.favorites.filter((c) => c.id !== character.id)
      } else {
        this.favorites.push(character)
      }
      localStorage.setItem('favorites', JSON.stringify(this.favorites))
    },
    isFavorite(id: number) {
      return this.favorites.some((c) => c.id === id)
    },
  },
})
