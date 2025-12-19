<script lang="ts" setup>
import {Progress} from "@/models/progress.models";

interface Props {
  progress: Progress
}

const props = defineProps<Props>()
</script>

<template>
  <div class="px-4 py-2 border-2 text-4xl">
    {{ props.progress.value.toFixed(props.progress.decimalPlaces) }}

    {{ props.progress.label }}

  </div>
</template>

<style scoped>

</style>