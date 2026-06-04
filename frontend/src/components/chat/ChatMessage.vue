<template>
  <div class="chat-message" :class="'chat-message--' + role">
    <div class="chat-message-avatar">
      <el-icon :size="20">
        <component :is="role === 'user' ? 'UserFilled' : 'Service'" />
      </el-icon>
    </div>
    <div class="chat-message-body">
      <div class="chat-message-content" v-html="renderedContent"></div>
      <div class="chat-message-meta">
        <span class="chat-message-time">{{ formatTime(timestamp) }}</span>
        <button
          v-if="role === 'assistant' && content"
          class="chat-message-copy"
          @click="copyContent"
          title="复制"
        >
          <el-icon :size="14"><CopyDocument /></el-icon>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ElMessage } from 'element-plus'
import { renderMarkdown } from '@/utils/markdown'

const props = defineProps({
  role: { type: String, required: true },
  content: { type: String, default: '' },
  timestamp: { type: Number, default: Date.now() }
})

const renderedContent = computed(() => {
  if (props.role === 'user') {
    return escapeHtml(props.content)
  }
  return renderMarkdown(props.content)
})

function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
}

function copyContent() {
  navigator.clipboard.writeText(props.content).then(() => {
    ElMessage.success('已复制')
  }).catch(() => {
    ElMessage.error('复制失败')
  })
}
</script>
