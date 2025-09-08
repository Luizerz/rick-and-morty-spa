import { defineStore } from 'pinia'
import type { Character } from '../domain/character'
import { fetchCharacters } from '../infrastructure/character.service'
import { CharacterStatus } from '../domain/character-status'

export const useCharacterStore = defineStore('characters', {
  state: () => ({
    characters: [] as Character[],
    loading: false,
    error: null as string | null,
    page: 1,
    totalPages: 1,
    search: '',
    status: null as CharacterStatus | null,
  }),
  actions: {
    async loadCharacters() {
      this.loading = true
      this.error = null
      try {
        const data = await fetchCharacters(this.page, this.search, this.status)
        this.characters = data.results
        this.totalPages = data.info.pages
      } catch (e) {
        this.error = (e as Error).message
      } finally {
        this.loading = false
      }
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
  },
})
