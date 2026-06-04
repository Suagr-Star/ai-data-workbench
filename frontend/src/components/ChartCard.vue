<template>
  <div class="chart-card" ref="cardRef">
    <div class="chart-card-header">
      <span class="chart-card-title">{{ title }}</span>
      <slot name="actions" />
    </div>
    <div class="chart-card-body" ref="chartRef" :style="{ height }"></div>
    <div v-if="loading" class="chart-card-loading">
      <LoadingSpinner :text="'Loading chart...'" />
    </div>
    <div v-if="error" class="chart-card-error">
      <ErrorDisplay :message="error" @retry="$emit('retry')" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'
import LoadingSpinner from './LoadingSpinner.vue'
import ErrorDisplay from './ErrorDisplay.vue'

const props = defineProps({
  title: { type: String, required: true },
  chartOption: { type: Object, default: null },
  loading: { type: Boolean, default: false },
  error: { type: String, default: null },
  height: { type: String, default: '400px' }
})

defineEmits(['retry'])

const chartRef = ref(null)
const cardRef = ref(null)
let chartInstance = null
let resizeObserver = null

function initChart() {
  if (!chartRef.value) return
  if (!chartInstance) {
    chartInstance = echarts.init(chartRef.value)
  }
  if (props.chartOption) {
    chartInstance.setOption(props.chartOption, true)
  }
}

function disposeChart() {
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
}

watch(() => props.chartOption, () => {
  nextTick(initChart)
})

onMounted(() => {
  nextTick(() => {
    initChart()
    if (chartRef.value) {
      resizeObserver = new ResizeObserver(() => {
        chartInstance?.resize()
      })
      resizeObserver.observe(chartRef.value)
    }
  })
})

onUnmounted(() => {
  disposeChart()
})
</script>
