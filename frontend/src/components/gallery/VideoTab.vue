<template>
  <div class="video-tab">
    <div v-if="loading" class="video-tab-loading">
      <LoadingSpinner text="加载视频..." />
    </div>
    <div v-else-if="error" class="video-tab-error">
      <ErrorDisplay :message="error" @retry="$emit('retry')" />
    </div>
    <div v-else-if="!data.length" class="video-tab-empty">
      <el-empty description="暂无视频" />
    </div>
    <div v-else class="video-tab-grid">
      <div
        v-for="video in data"
        :key="video.id"
        class="video-card"
        @click="openPlayer(video)"
      >
        <div class="video-card-poster">
          <img :src="video.thumbnail" :alt="video.title" v-if="video.thumbnail" />
          <div v-else class="video-card-placeholder">
            <el-icon :size="40"><VideoPlay /></el-icon>
          </div>
          <div class="video-card-duration" v-if="video.duration">{{ video.duration }}</div>
          <div class="video-card-play-btn">
            <el-icon :size="32"><VideoPlay /></el-icon>
          </div>
        </div>
        <div class="video-card-info">
          <h4>{{ video.title }}</h4>
          <p>{{ video.description }}</p>
        </div>
      </div>
    </div>

    <!-- Video Player Dialog -->
    <el-dialog v-model="playerVisible" :title="currentVideo?.title" width="70%" top="5vh">
      <div class="video-player-wrapper" v-if="currentVideo">
        <video
          :src="currentVideo.url"
          controls
          autoplay
          preload="none"
          style="width: 100%; border-radius: 8px;"
        >
          您的浏览器不支持视频播放
        </video>
        <p class="video-player-desc" v-if="currentVideo.description">{{ currentVideo.description }}</p>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { VideoPlay } from '@element-plus/icons-vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorDisplay from '@/components/ErrorDisplay.vue'

defineProps({
  data: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  error: { type: String, default: null }
})

defineEmits(['retry'])

const playerVisible = ref(false)
const currentVideo = ref(null)

function openPlayer(video) {
  currentVideo.value = video
  playerVisible.value = true
}
</script>
