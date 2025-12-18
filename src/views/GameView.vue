<script lang="ts" setup>
import {ref} from "vue"
import ProgressHeader from "@/components/ProgressHeader.vue";
import EventLog from "@/components/EventLog.vue";
import Game from "@/components/Game.vue";
import {Progress} from "@/models/ProgressModels";

const progress = ref<Progress[]>([
  {name: "etcs", value: 0, decimalPlaces: 0, label: "ETCs"},
  {name: "note", value: 1, decimalPlaces: 1, label: "Note"},
])

const count = ref<number>(0)


const increment = (step: number) => {
  count.value += step
}

setInterval(() => {
  increment(1)
  progress.value.find((item) => item.name == "etcs").value += 5
  progress.value.find((item) => item.name == "note").value += 1
}, 1000)
</script>

<template>
  <div class="p-4">
    <ProgressHeader :progresses="progress"></ProgressHeader>
    <EventLog></EventLog>
    <Game></Game>
  </div>

  <hr>

  <h1 class="bg-red-500 text-2xl">Hallo from Code</h1>
  <h2>{{ count }}</h2>

  <button @click="increment(1)">
    Klick mich!
  </button>
</template>

<style scoped>

</style>