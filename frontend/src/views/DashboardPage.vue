<template>
  <div class="dashboard-page">
    <div class="dashboard-header">
      <h2>数据看板</h2>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <DateRangeFilter @update:dateRange="onDateRange" />
        <el-button type="primary" :icon="Refresh" @click="refreshAll" :loading="loading">
          刷新数据
        </el-button>
      </div>
    </div>

    <div v-if="error" style="margin-bottom:16px;">
      <ErrorDisplay :message="error" @retry="refreshAll" />
    </div>

    <div class="charts-grid">
      <ChartCard
        title="营收趋势（折线图）"
        :chartOption="lineOption"
        :loading="loading"
        :error="chartError('line')"
        @retry="loadSingle('line')"
      />
      <ChartCard
        title="各行业营收与成本对比（柱状图）"
        :chartOption="barOption"
        :loading="loading"
        :error="chartError('bar')"
        @retry="loadSingle('bar')"
      />
      <ChartCard
        title="行业分布（饼图）"
        :chartOption="pieOption"
        :loading="loading"
        :error="chartError('pie')"
        @retry="loadSingle('pie')"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { Refresh } from '@element-plus/icons-vue'
import { useDashboardStore } from '@/stores/dashboard'
import { storeToRefs } from 'pinia'
import ChartCard from '@/components/ChartCard.vue'
import DateRangeFilter from '@/components/dashboard/DateRangeFilter.vue'
import ErrorDisplay from '@/components/ErrorDisplay.vue'
import { createLineChartOption, createBarChartOption, createPieChartOption } from '@/utils/charts'

const store = useDashboardStore()
const { chartData, loading, error } = storeToRefs(store)

const lineOption = computed(() => createLineChartOption(chartData.value.line))
const barOption = computed(() => createBarChartOption(chartData.value.bar))
const pieOption = computed(() => createPieChartOption(chartData.value.pie))

function chartError(type) {
  return error.value ? `加载 ${type} 图表数据失败` : null
}

async function refreshAll() {
  await store.refreshAll()
}

async function loadSingle(type) {
  await store.loadChartData(type)
}

function onDateRange(range) {
  console.log('日期范围:', range)
}

onMounted(() => {
  refreshAll()
})
</script>
