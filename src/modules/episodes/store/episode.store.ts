// src/episodes/store/episode.store.ts
import { defineStore } from 'pinia'
import type { Episode } from '../domain/episode'
import { fetchEpisodes } from '../infrastructure/episode.service'

export const useEpisodeStore = defineStore('episodes', {
  state: () => ({
    episodes: [] as Episode[],
    loading: false,
    error: null as string | null,
    page: 1,
    totalPages: 1,
    search: '',
    currentEpisode: null as Episode | null,
  }),

  actions: {
    async loadEpisodes() {
      this.loading = true
      this.error = null
      try {
        const data = await fetchEpisodes(this.page, this.search)
        this.episodes = data.results
        this.totalPages = data.info.pages
      } catch (e) {
        this.error = (e as Error).message
      } finally {
        this.loading = false
      }
    },
    setPage(page: number) {
      this.page = page
      this.loadEpisodes()
    },
  },
})
