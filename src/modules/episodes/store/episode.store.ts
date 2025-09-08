import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Episode } from '../domain/episode'
import { fetchEpisodes } from '../infrastructure/episode.service'

export const useEpisodeStore = defineStore('episodes', () => {
  const episodes = ref<Episode[]>([])
  const page = ref(1)
  const totalPages = ref(0)
  const search = ref('')

  async function loadEpisodes() {
    const data = await fetchEpisodes(page.value, search.value)
    episodes.value = data.results
    totalPages.value = data.info.pages
  }

  function setSearch(query: string) {
    search.value = query
    page.value = 1
    loadEpisodes()
  }

  function setPage(newPage: number) {
    page.value = newPage
    loadEpisodes()
  }

  return { episodes, page, totalPages, search, loadEpisodes, setSearch, setPage }
})
