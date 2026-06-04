<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <h1>AI 数据分析工作台</h1>
      <p>基于大模型驱动的智能分析平台 — 实时 AI 对话、交互式图表、统一数据探索</p>
      <el-button type="default" size="large" round @click="$router.push('/chat')" style="color: var(--color-primary); font-weight: 600;">
        开始对话 <el-icon style="margin-left: 4px;"><ArrowRight /></el-icon>
      </el-button>
    </section>

    <!-- Feature Cards -->
    <section class="feature-cards">
      <div class="feature-card">
        <div class="feature-icon" style="background: rgba(64,158,255,0.1); color: #409EFF;">
          <el-icon :size="28"><ChatLineSquare /></el-icon>
        </div>
        <h3>AI 智能对话</h3>
        <p>接入 DeepSeek 大模型，支持流式实时响应、Markdown 渲染、多轮对话管理，让你的数据分析更高效。</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon" style="background: rgba(103,194,58,0.1); color: #67C23A;">
          <el-icon :size="28"><DataAnalysis /></el-icon>
        </div>
        <h3>数据可视化</h3>
        <p>基于 ECharts 的交互式图表看板，支持折线图、柱状图、饼图等多种类型，数据动态加载、实时筛选。</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon" style="background: rgba(230,162,60,0.1); color: #E6A23C;">
          <el-icon :size="28"><Connection /></el-icon>
        </div>
        <h3>API 集成</h3>
        <p>自定义 Express.js 后端，提供 RESTful API 接口，支持 JSON 数据、图片/视频静态文件服务、SSE 流式代理。</p>
      </div>
    </section>

    <!-- Stats Overview -->
    <section class="stats-section">
      <h2>平台概览</h2>
      <div class="stats-grid">
        <DataCard title="总对话数" :value="stats?.total_conversations" icon="ChatDotRound" color="#409EFF" :loading="loading" />
        <DataCard title="生成图表" :value="stats?.total_charts" icon="TrendCharts" color="#67C23A" :loading="loading" />
        <DataCard title="分析次数" :value="stats?.total_analyses" icon="DataAnalysis" color="#E6A23C" :loading="loading" />
        <DataCard title="活跃用户" :value="stats?.active_users" icon="UserFilled" color="#F56C6C" :loading="loading" />
        <DataCard title="数据吞吐" :value="stats?.data_processed_gb" icon="FolderOpened" color="#36CFC9" format="bytes" :loading="loading" />
        <DataCard title="平均响应" :value="stats?.avg_response_time_ms" icon="Timer" color="#B37FEB" format="ms" :loading="loading" />
      </div>
    </section>

    <!-- Getting Started -->
    <section class="getting-started">
      <h2>快速上手</h2>
      <div class="steps">
        <div class="step-item">
          <span class="step-num">1</span>
          <span>进入 <strong>AI 对话</strong> 页面，在设置中配置 DeepSeek API Key</span>
        </div>
        <div class="step-item">
          <span class="step-num">2</span>
          <span>开始对话 — 提问数据分析问题、生成代码、探索想法</span>
        </div>
        <div class="step-item">
          <span class="step-num">3</span>
          <span>访问 <strong>数据看板</strong>，查看交互式 ECharts 图表和实时筛选</span>
        </div>
        <div class="step-item">
          <span class="step-num">4</span>
          <span>浏览 <strong>多媒体库</strong>，查看后端 API 提供的文本、图片和视频数据</span>
        </div>
      </div>
      <el-button type="primary" size="large" style="margin-top: 20px;" @click="$router.push('/dashboard')">
        探索看板 <el-icon style="margin-left: 4px;"><Right /></el-icon>
      </el-button>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ArrowRight, Right } from '@element-plus/icons-vue'
import DataCard from '@/components/DataCard.vue'
import { useDashboardStore } from '@/stores/dashboard'
import { storeToRefs } from 'pinia'

const dashboardStore = useDashboardStore()
const { stats } = storeToRefs(dashboardStore)
const loading = ref(true)

onMounted(async () => {
  await dashboardStore.loadStats()
  loading.value = false
})
</script>
