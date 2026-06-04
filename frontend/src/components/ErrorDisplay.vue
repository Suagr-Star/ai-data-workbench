<template>
  <div class="error-display">
    <el-icon :size="20"><WarningFilled /></el-icon>
    <span class="error-message">{{ message }}</span>
    <el-button v-if="retry" size="small" type="primary" @click="$emit('retry')">
      重试
    </el-button>
  </div>
</template>

<script setup>
defineProps({
  message: { type: String, default: '出错了' },
  retry: { type: Function, default: null }
})

defineEmits(['retry'])
</script>
