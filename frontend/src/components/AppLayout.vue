<template>
  <div class="app-layout">
    <NavBar />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <footer class="app-footer">
      <p>&copy; 2026 AI 数据分析工作台 — 基于 Vue3 + Element Plus + ECharts 构建</p>
    </footer>
  </div>
</template>

<script setup>
import NavBar from './NavBar.vue'
</script>
