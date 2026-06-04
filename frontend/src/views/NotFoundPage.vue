<template>
  <div class="not-found-page">
    <div class="not-found-code">404</div>
    <h2>页面未找到</h2>
    <p>您访问的页面不存在或已被移动</p>
    <el-button type="primary" size="large" @click="$router.push('/')">
      <el-icon style="margin-right:4px;"><ArrowLeft /></el-icon>
      返回首页
    </el-button>
  </div>
</template>

<script setup>
import { ArrowLeft } from '@element-plus/icons-vue'
</script>
