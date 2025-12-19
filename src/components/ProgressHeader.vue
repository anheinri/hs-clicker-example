<script lang="ts" setup>
import ProgressBox from "@/components/ProgressBox.vue";
import {Progress} from "@/models/progress.models";

interface Props {
  progresses: Progress[]
}

const props = defineProps<Props>()

</script>

<template>
  <div class="flex flex-row gap-4">
    <ProgressBox v-for="progress in props.progresses" :progress="progress"></ProgressBox>
  </div>
</template>

<style scoped>

</style>