<template>
  <div class="conversation-sidebar">
    <div class="sidebar-header">
      <h3>对话列表</h3>
      <el-button type="primary" :icon="Plus" size="small" circle @click="$emit('create')" />
    </div>
    <div class="sidebar-list">
      <div
        v-for="conv in conversations"
        :key="conv.id"
        class="sidebar-item"
        :class="{ active: conv.id === activeId }"
        @click="$emit('select', conv.id)"
      >
        <div class="sidebar-item-content">
          <span class="sidebar-item-title">{{ conv.title }}</span>
          <span class="sidebar-item-date">{{ formatDate(conv.updatedAt) }}</span>
        </div>
        <el-popconfirm title="确定删除此对话？" @confirm="$emit('delete', conv.id)">
          <template #reference>
            <button class="sidebar-item-delete" @click.stop>
              <el-icon :size="14"><Delete /></el-icon>
            </button>
          </template>
        </el-popconfirm>
      </div>
      <div v-if="!conversations.length" class="sidebar-empty">
        暂无对话，点击 + 新建
      </div>
    </div>
  </div>
</template>

<script setup>
import { Plus, Delete } from '@element-plus/icons-vue'

defineProps({
  conversations: { type: Array, default: () => [] },
  activeId: { type: String, default: null }
})

defineEmits(['create', 'select', 'delete'])

function formatDate(ts) {
  const d = new Date(ts)
  const now = new Date()
  const diff = now - d
  if (diff < 86400000) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  if (diff < 604800000) return d.toLocaleDateString([], { weekday: 'short' })
  return d.toLocaleDateString()
}
</script>
