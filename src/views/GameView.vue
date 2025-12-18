<script lang="ts" setup>
import {ref} from "vue"

const count = ref<number>(0)

const increment = (step: number) => {
  count.value += step
}

setInterval(() => {
  increment(1)
}, 1000)
</script>

<template>
  Hallo From Game
  <hr>

  <h1 class="bg-red-500 text-2xl">Hallo from Code</h1>
  <h2>{{ count }}</h2>

  <button @click="increment(1)">
    Klick mich!
  </button>
</template>

<style scoped>

</style>