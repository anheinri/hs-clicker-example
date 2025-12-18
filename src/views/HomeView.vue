<script lang="ts" setup>

</script>

<template>
  <div class="bg-[#005555] sm:bg-red-300  lg:bg-orange-300  h-screen">
    <div class="relative isolate px-6 pt-14 lg:px-8">
      <div class="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
        <div class="text-center">
          <h1 class="text-5xl font-semibold tracking-tight text-balance text-black sm:text-7xl">
            HS Esslingen Klicker
          </h1>
          <p class="mt-8 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
            Idle Game für Studienverlauf
          </p>
          <div class="mt-10 flex items-center justify-center gap-x-8">
            <RouterLink to="/game">
              <div class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-8 px-16 rounded-full text-3xl">
                Jetzt Spielen!
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>

</style>