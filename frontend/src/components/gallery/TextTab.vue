<template>
  <div class="text-tab">
    <div class="text-tab-header">
      <el-input
        v-model="searchQuery"
        placeholder="搜索文本..."
        :prefix-icon="Search"
        clearable
        @input="onSearch"
      />
    </div>
    <div v-if="loading" class="text-tab-loading">
      <LoadingSpinner text="加载文本数据..." />
    </div>
    <div v-else-if="error" class="text-tab-error">
      <ErrorDisplay :message="error" @retry="$emit('retry')" />
    </div>
    <div v-else-if="!filteredData.length" class="text-tab-empty">
      <el-empty description="暂无文本数据" />
    </div>
    <div v-else class="text-tab-grid">
      <div v-for="item in paginatedData" :key="item.id" class="text-card" @click="toggleExpand(item.id)">
        <div class="text-card-header">
          <h4>{{ item.title }}</h4>
          <el-tag size="small" type="info">{{ item.category }}</el-tag>
        </div>
        <p class="text-card-content" :class="{ expanded: expandedIds.has(item.id) }">
          {{ item.content }}
        </p>
        <span class="text-card-date">{{ item.created_at }}</span>
      </div>
    </div>
    <div v-if="totalPages > 1" class="text-tab-pagination">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pageSize"
        :total="filteredData.length"
        layout="prev, pager, next"
        small
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Search } from '@element-plus/icons-vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorDisplay from '@/components/ErrorDisplay.vue'

const props = defineProps({
  data: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  error: { type: String, default: null }
})

defineEmits(['retry'])

const searchQuery = ref('')
const expandedIds = ref(new Set())
const currentPage = ref(1)
const pageSize = 8

const filteredData = computed(() => {
  if (!searchQuery.value) return props.data
  const q = searchQuery.value.toLowerCase()
  return props.data.filter(item =>
    item.title?.toLowerCase().includes(q) ||
    item.content?.toLowerCase().includes(q) ||
    item.category?.toLowerCase().includes(q)
  )
})

const totalPages = computed(() => Math.ceil(filteredData.value.length / pageSize))

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredData.value.slice(start, start + pageSize)
})

function toggleExpand(id) {
  if (expandedIds.value.has(id)) {
    expandedIds.value.delete(id)
  } else {
    expandedIds.value.add(id)
  }
}

function onSearch() {
  currentPage.value = 1
}

watch(() => props.data, () => {
  currentPage.value = 1
})
</script>
