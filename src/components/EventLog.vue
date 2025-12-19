<script lang="ts" setup>

interface Props {
  events: string[]
}

const props = defineProps<Props>()
</script>

<template>
  <div class="p-4 flex flex-col gap-2 border-2 max-h-80 min-h-80 overflow-y-scroll">

    <template v-for="event in props.events">
      <div>{{ event }}</div>
      <hr>
    </template>
  </div>

</template>
