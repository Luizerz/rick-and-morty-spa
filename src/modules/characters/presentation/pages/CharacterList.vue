<template>
  <v-container class="d-flex flex-column ga-4">
    <header class="d-flex flex-column justify-center text-center ga-4 mb-4 mt-4">
      <h2 class="h2-title">Personagens do Rick e Morty</h2>
      <p>Explore todos os personagens do multiverso de Rick e Morty</p>
    </header>
    <CharacterSearchField></CharacterSearchField>
    <v-container v-if="!store.loading && !store.error">
      <v-row>
        <v-col
          v-for="character in store.characters"
          :key="character.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
          class="d-flex justify-center w-full"
        >
          <CharacterCard :character="character" />
        </v-col>
      </v-row>

      <v-pagination
        :model-value="store.page"
        :length="store.totalPages"
        @update:model-value="(val) => store.setPage(val)"
        class="mt-4"
        :disabled="store.totalPages <= 1"
      />
    </v-container>

    <v-progress-circular
      class="loading"
      indeterminate
      :size="71"
      :width="12"
      v-if="store.loading"
    ></v-progress-circular>

    <div v-if="store.error" class="d-flex flex-column w-100 align-center">
      <h4 class="error-text">{{ store.error }}</h4>
      <img src="./assets/rick-icon.svg" alt="wabalab dub dub" height="250px" width="250px" />
      <h4 class="error-text">Tente novamente</h4>
    </div>
  </v-container>
</template>

<script setup lang="ts">
import { useCharacterStore } from '../../store/character.store'
import CharacterCard from '@/modules/characters/presentation/components/CharacterCard.vue'
import { onMounted } from 'vue'
import CharacterSearchField from '../components/CharacterSearchField.vue'

const store = useCharacterStore()

onMounted(() => {
  store.loadCharacters()
})
</script>

<style scoped>
.error-text {
  font-size: 26px;
}

.loading {
  align-self: center;
  place-self: center;
  display: block;
}

.h2-title {
  font-weight: 700;
  font-size: 32px;
  line-height: 39px;
}
</style>
