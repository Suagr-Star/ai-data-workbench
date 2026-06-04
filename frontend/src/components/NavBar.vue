<template>
  <header class="navbar">
    <div class="navbar-inner">
      <router-link to="/" class="navbar-logo">
        <el-icon :size="24"><DataAnalysis /></el-icon>
        <span class="logo-text">AI 数据分析工作台</span>
      </router-link>
      <nav class="navbar-links" :class="{ 'is-open': mobileMenuOpen }">
        <router-link to="/" exact-active-class="active">首页</router-link>
        <router-link to="/chat" active-class="active">AI 对话</router-link>
        <router-link to="/dashboard" active-class="active">数据看板</router-link>
        <router-link to="/gallery" active-class="active">多媒体库</router-link>
      </nav>
      <button class="navbar-toggle" @click="mobileMenuOpen = !mobileMenuOpen">
        <el-icon :size="20"><component :is="mobileMenuOpen ? 'Close' : 'Menu'" /></el-icon>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)
</script>
