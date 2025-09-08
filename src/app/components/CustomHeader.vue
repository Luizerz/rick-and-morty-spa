<template>
  <header class="custom-header">
    <div class="d-flex home-link" @click="goTo('/')">
      <div class="circle">
        <h1>R&M</h1>
      </div>
      <div class="d-flex flex-column justify-center ml-3">
        <h2>Rick & Morty SPA</h2>
        <span>Explorador Multiversal</span>
      </div>
    </div>
    <div class="d-flex align-center ga-4">
      <v-btn variant="flat" :class="getRoute() === '/' ? 'selected-tab' : ''" @click="goTo('/')">
        <span class="teste">Personagens</span>
      </v-btn>
      <v-btn
        variant="flat"
        :class="getRoute() === '/episodes' ? 'selected-tab' : ''"
        @click="goTo('/episodes')"
      >
        <span class="teste">Episodios</span>
      </v-btn>
      <v-btn
        variant="flat"
        :class="getRoute() === '/favoritos' ? 'selected-tab' : ''"
        @click="goTo('/favorites')"
      >
        <span class="teste">Favoritos</span>
      </v-btn>
    </div>
  </header>
</template>

<script lang="ts" setup>
import router from '../router'

function goTo(path: string) {
  router.push(path)
}

function getRoute() {
  return router.currentRoute.value.path
}
</script>
<style scoped>
.selected-tab {
  background-color: hsla(84, 100%, 59%, 0.25);
}

.selected-tab span {
  color: green !important;
}

.circle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: green;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 35px;
}

.custom-header {
  color: white;
  padding: 12px 16px;
  border-bottom: 5px solid green;
  display: flex;
  justify-content: space-between;
}

.custom-header h1 {
  font-size: 24px;
  font-weight: 600;
}

.custom-header h2,
.custom-header span {
  color: black;
}

.home-link {
  cursor: pointer;
}

.home-link:hover {
  opacity: 0.8;
}
</style>
