<template>
  <div class="data-card" :style="{ '--accent': color }">
    <div class="data-card-icon">
      <el-icon :size="28"><component :is="icon" /></el-icon>
    </div>
    <div class="data-card-info">
      <span class="data-card-value">
        <template v-if="loading">
          <el-skeleton animated :rows="1" style="width: 60px" />
        </template>
        <template v-else>{{ formattedValue }}</template>
      </span>
      <span class="data-card-title">{{ title }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  value: { type: [Number, String], default: 0 },
  icon: { type: String, default: 'TrendCharts' },
  color: { type: String, default: '#409EFF' },
  loading: { type: Boolean, default: false },
  format: { type: String, default: 'number' }
})

const formattedValue = computed(() => {
  if (props.format === 'bytes') {
    return props.value + ' GB'
  }
  if (props.format === 'ms') {
    return props.value + ' ms'
  }
  if (typeof props.value === 'number' && props.value >= 1000) {
    return props.value.toLocaleString()
  }
  return props.value
})
</script>
