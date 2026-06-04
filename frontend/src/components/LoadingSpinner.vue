<template>
  <div class="loading-spinner">
    <el-icon class="is-loading" :size="24"><Loading /></el-icon>
    <span v-if="text" class="loading-text">{{ text }}</span>
  </div>
</template>

<script setup>
defineProps({
  text: { type: String, default: '' }
})
</script>
