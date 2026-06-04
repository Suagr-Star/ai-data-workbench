<template>
  <div class="date-range-filter">
    <el-date-picker
      v-model="dateRange"
      type="daterange"
      range-separator="to"
      start-placeholder="Start"
      end-placeholder="End"
      :shortcuts="shortcuts"
      @change="onChange"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['update:dateRange'])

const dateRange = ref(null)

const shortcuts = [
  { text: 'Last 7 days', value: () => { const e = new Date(); const s = new Date(); s.setDate(s.getDate() - 7); return [s, e] } },
  { text: 'Last 30 days', value: () => { const e = new Date(); const s = new Date(); s.setDate(s.getDate() - 30); return [s, e] } },
  { text: 'Last 3 months', value: () => { const e = new Date(); const s = new Date(); s.setMonth(s.getMonth() - 3); return [s, e] } },
  { text: 'Last year', value: () => { const e = new Date(); const s = new Date(); s.setFullYear(s.getFullYear() - 1); return [s, e] } }
]

function onChange(val) {
  emit('update:dateRange', val)
}
</script>
