<template>
  <v-container v-if="!store.error">
    <header class="d-flex flex-column justify-center text-center ga-4 mb-4 mt-4">
      <h2 class="h2-title">Episodios do Rick e Morty</h2>
      <p>Explore todos os episódios da série</p>
    </header>
    <v-row>
      <v-col v-for="ep in store.episodes" :key="ep.id" cols="12" sm="6" md="4" lg="3">
        <EpisodeCard :episode="ep" />
      </v-col>
    </v-row>

    <v-pagination
      v-model="store.page"
      :length="store.totalPages"
      @update:model-value="store.setPage"
      class="mt-4"
    />
  </v-container>
  <div v-if="store.error" class="d-flex flex-column w-100 align-center">
    <h4 class="error-text">{{ store.error }}</h4>
    <img src="./assets/rick-icon.svg" alt="wabalab dub dub" height="250px" width="250px" />
    <h4 class="error-text">Tente novamente</h4>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useEpisodeStore } from '../../store/episode.store'
import EpisodeCard from '../components/EpisodeCard.vue'

const store = useEpisodeStore()
onMounted(() => {
  store.loadEpisodes()
})
</script>
