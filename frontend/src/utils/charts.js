import { CHART_COLORS } from './constants'

export function createLineChartOption(data) {
  if (!data) return null
  return {
    tooltip: { trigger: 'axis' },
    legend: { data: data.series?.map(s => s.name) || [], bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: data.labels || []
    },
    yAxis: { type: 'value' },
    series: (data.series || []).map((s, i) => ({
      name: s.name,
      type: 'line',
      smooth: true,
      data: s.data,
      color: CHART_COLORS[i % CHART_COLORS.length],
      areaStyle: { opacity: 0.1 }
    })),
    animationDuration: 800
  }
}

export function createBarChartOption(data) {
  if (!data) return null
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: data.series?.map(s => s.name) || [], bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: data.labels || [],
      axisLabel: { rotate: data.labels?.length > 6 ? 30 : 0 }
    },
    yAxis: { type: 'value' },
    series: (data.series || []).map((s, i) => ({
      name: s.name,
      type: 'bar',
      data: s.data,
      color: CHART_COLORS[i % CHART_COLORS.length],
      barMaxWidth: 50
    })),
    animationDuration: 800
  }
}

export function createPieChartOption(data) {
  if (!data) return null
  return {
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { orient: 'vertical', left: 'left' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['55%', '50%'],
      roseType: 'area',
      itemStyle: { borderRadius: 6 },
      data: (data.items || []).map((item, i) => ({
        ...item,
        itemStyle: { color: CHART_COLORS[i % CHART_COLORS.length] }
      })),
      emphasis: {
        label: { fontSize: 16, fontWeight: 'bold' }
      }
    }],
    animationDuration: 800
  }
}
