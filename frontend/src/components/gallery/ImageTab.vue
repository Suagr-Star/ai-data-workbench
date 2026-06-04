<template>
  <div class="image-tab">
    <div v-if="loading" class="image-tab-loading">
      <LoadingSpinner text="加载图片..." />
    </div>
    <div v-else-if="error" class="image-tab-error">
      <ErrorDisplay :message="error" @retry="$emit('retry')" />
    </div>
    <div v-else-if="!data.length" class="image-tab-empty">
      <el-empty description="暂无图片" />
    </div>
    <div v-else class="image-tab-grid">
      <div
        v-for="img in data"
        :key="img.id"
        class="image-card"
        @click="openLightbox(img)"
      >
        <img :src="img.thumbnail || img.url" :alt="img.title" loading="lazy" />
        <div class="image-card-overlay">
          <span>{{ img.title }}</span>
        </div>
      </div>
    </div>

    <!-- Lightbox -->
    <el-dialog v-model="lightboxVisible" :title="currentImage?.title" width="80%" top="5vh">
      <div class="lightbox-content">
        <img :src="currentImage?.url" :alt="currentImage?.title" />
        <p v-if="currentImage?.description" class="lightbox-desc">{{ currentImage.description }}</p>
        <div class="lightbox-nav">
          <el-button :disabled="currentIndex <= 0" @click="prevImage">上一张</el-button>
          <span>{{ currentIndex + 1 }} / {{ data.length }}</span>
          <el-button :disabled="currentIndex >= data.length - 1" @click="nextImage">下一张</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorDisplay from '@/components/ErrorDisplay.vue'

const props = defineProps({
  data: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  error: { type: String, default: null }
})

defineEmits(['retry'])

const lightboxVisible = ref(false)
const currentIndex = ref(0)
const currentImage = ref(null)

function openLightbox(img) {
  currentIndex.value = props.data.indexOf(img)
  currentImage.value = img
  lightboxVisible.value = true
}

function prevImage() {
  if (currentIndex.value > 0) {
    currentIndex.value--
    currentImage.value = props.data[currentIndex.value]
  }
}

function nextImage() {
  if (currentIndex.value < props.data.length - 1) {
    currentIndex.value++
    currentImage.value = props.data[currentIndex.value]
  }
}

function handleKeydown(e) {
  if (!lightboxVisible.value) return
  if (e.key === 'ArrowLeft') prevImage()
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'Escape') lightboxVisible.value = false
}

onMounted(() => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))
</script>
