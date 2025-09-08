<template>
  <v-container class="mt-6">
    <h1>Meus Favoritos</h1>

    <v-row v-if="store.favorites.length > 0">
      <v-col v-for="char in store.favorites" :key="char.id" cols="12" sm="6" md="4" lg="3">
        <CharacterCard :character="char" />
      </v-col>
    </v-row>

    <v-alert v-else type="info" class="mt-4"> Você ainda não favoritou nenhum personagem. </v-alert>
  </v-container>
</template>

<script setup lang="ts">
import { useCharacterStore } from '../../store/character.store'
import CharacterCard from '../components/CharacterCard.vue'

const store = useCharacterStore()
</script>
