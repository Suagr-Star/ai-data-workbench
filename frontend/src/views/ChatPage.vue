<template>
  <div class="chat-page">
    <!-- Conversation Sidebar -->
    <ConversationSidebar
      :class="{ 'is-open': sidebarOpen }"
      :conversations="chatStore.conversationList"
      :activeId="chatStore.activeConversationId"
      @create="chatStore.createConversation()"
      @select="chatStore.setActiveConversation($event)"
      @delete="chatStore.deleteConversation($event)"
    />

    <!-- Main Chat Area -->
    <div class="chat-main">
      <div class="chat-main-header">
        <div style="display:flex;align-items:center;gap:8px;">
          <el-button
            :icon="Expand"
            size="small"
            text
            @click="sidebarOpen = !sidebarOpen"
            class="sidebar-toggle-btn"
          />
          <h3>{{ chatStore.activeConversation?.title || 'AI 对话' }}</h3>
        </div>
        <div style="display:flex;gap:8px;">
          <el-button :icon="Delete" size="small" text @click="chatStore.clearCurrentConversation()" title="清空对话" />
          <el-button :icon="Setting" size="small" text @click="settingsVisible = true" title="API 设置" />
        </div>
      </div>

      <!-- Messages -->
      <div class="chat-messages" ref="messagesRef">
        <div v-if="!chatStore.activeConversation || !chatStore.activeConversation.messages.length" class="chat-empty-state">
          <el-icon :size="48"><ChatDotRound /></el-icon>
          <p>开始一段新对话</p>
          <span>先在设置中配置 API Key，然后发送消息即可开始</span>
        </div>
        <ChatMessage
          v-for="msg in chatStore.activeConversation?.messages"
          :key="msg.id"
          :role="msg.role"
          :content="msg.content"
          :timestamp="msg.timestamp"
        />
      </div>

      <!-- Input -->
      <div class="chat-input-area">
        <ChatInput
          :disabled="!settingsStore.hasApiKey"
          :isStreaming="chatStore.isStreaming"
          @send="chatStore.sendMessage($event)"
          @stop="chatStore.stopGeneration()"
        />
        <div v-if="!settingsStore.hasApiKey" style="color:var(--color-danger);font-size:0.8rem;margin-top:4px;">
          请先在<el-button type="danger" size="small" text @click="settingsVisible = true">设置</el-button>中配置 API Key
        </div>
      </div>
    </div>

    <!-- Settings Dialog -->
    <SettingsDialog v-model="settingsVisible" />
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import { Expand, Delete, Setting, ChatDotRound } from '@element-plus/icons-vue'
import { useChatStore } from '@/stores/chat'
import { useSettingsStore } from '@/stores/settings'
import ConversationSidebar from '@/components/chat/ConversationSidebar.vue'
import ChatMessage from '@/components/chat/ChatMessage.vue'
import ChatInput from '@/components/chat/ChatInput.vue'
import SettingsDialog from '@/components/chat/SettingsDialog.vue'

const chatStore = useChatStore()
const settingsStore = useSettingsStore()
const settingsVisible = ref(false)
const sidebarOpen = ref(false)
const messagesRef = ref(null)

// Auto-scroll to bottom when messages change
watch(
  () => chatStore.activeConversation?.messages?.length,
  () => {
    nextTick(() => {
      if (messagesRef.value) {
        messagesRef.value.scrollTop = messagesRef.value.scrollHeight
      }
    })
  }
)

// Scroll as streaming content arrives
watch(
  () => chatStore.activeConversation?.messages,
  () => {
    nextTick(() => {
      if (messagesRef.value && chatStore.isStreaming) {
        messagesRef.value.scrollTop = messagesRef.value.scrollHeight
      }
    })
  },
  { deep: true }
)
</script>

<style scoped>
.sidebar-toggle-btn {
  display: none;
}
@media (max-width: 768px) {
  .sidebar-toggle-btn {
    display: inline-flex;
  }
}
</style>
