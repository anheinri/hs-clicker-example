<script lang="ts" setup>
import {onMounted, ref} from "vue"
import ProgressHeader from "@/components/ProgressHeader.vue";
import EventLog from "@/components/EventLog.vue";
import Game from "@/components/Game.vue";
import {useGameDataStore} from "@/stores/game-data.store";

const gameDataStore = useGameDataStore()
const count = ref<number>(0)


const increment = (step: number) => {
  count.value += step
}

onMounted(() => {
  gameDataStore.start()
})

</script>

<template>
  <div class="p-4 flex flex-col gap-2">
    <ProgressHeader :progresses="gameDataStore.progress"></ProgressHeader>
    <EventLog :events="gameDataStore.evenLog"></EventLog>
    <Game></Game>
  </div>

  <hr>

  <h1 class="bg-red-500 text-2xl">Hallo from Code</h1>
  <h2>{{ count }}</h2>

  <button @click="increment(1)">
    Klick mich!
  </button>

  <RouterLink to="/">
    <div class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-8 px-16 rounded-full text-3xl">
      Jetzt Spielen!
    </div>
  </RouterLink>
</template>
