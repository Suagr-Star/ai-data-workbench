<template>
  <div class="chat-input">
    <el-input
      v-model="inputText"
      type="textarea"
      :rows="2"
      :disabled="disabled"
      placeholder="输入消息... (Enter 发送，Shift+Enter 换行)"
      resize="none"
      @keydown.enter.exact.prevent="send"
      @keydown.enter.shift.exact="noop"
    />
    <div class="chat-input-actions">
      <span class="char-count">{{ inputText.length }}</span>
      <el-button
        v-if="isStreaming"
        type="danger"
        :icon="VideoPause"
        @click="$emit('stop')"
      >
        停止
      </el-button>
      <el-button
        v-else
        type="primary"
        :disabled="!inputText.trim() || disabled"
        :icon="Promotion"
        @click="send"
      >
        发送
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Promotion, VideoPause } from '@element-plus/icons-vue'

const props = defineProps({
  disabled: { type: Boolean, default: false },
  isStreaming: { type: Boolean, default: false }
})

const emit = defineEmits(['send', 'stop'])

const inputText = ref('')

function send() {
  const text = inputText.value.trim()
  if (!text || props.disabled) return
  emit('send', text)
  inputText.value = ''
}

function noop() {
  // Shift+Enter for newline — default behavior
}
</script>
