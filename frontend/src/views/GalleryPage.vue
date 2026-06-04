<template>
  <div class="gallery-page">
    <div class="gallery-header">
      <h2>多媒体展示</h2>
    </div>

    <el-tabs v-model="activeTab" @tab-change="onTabChange">
      <el-tab-pane label="文本数据" name="text">
        <TextTab
          :data="store.textData"
          :loading="store.loading.text"
          :error="error"
          @retry="loadTab('text')"
        />
      </el-tab-pane>
      <el-tab-pane label="图片展示" name="images">
        <ImageTab
          :data="store.imageData"
          :loading="store.loading.images"
          :error="error"
          @retry="loadTab('images')"
        />
      </el-tab-pane>
      <el-tab-pane label="视频资源" name="videos">
        <VideoTab
          :data="store.videoData"
          :loading="store.loading.videos"
          :error="error"
          @retry="loadTab('videos')"
        />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useGalleryStore } from '@/stores/gallery'
import TextTab from '@/components/gallery/TextTab.vue'
import ImageTab from '@/components/gallery/ImageTab.vue'
import VideoTab from '@/components/gallery/VideoTab.vue'

const store = useGalleryStore()
const activeTab = ref('text')

const error = computed(() => store.error)

function onTabChange(tab) {
  store.setActiveTab(tab)
  loadTab(tab)
}

function loadTab(tab) {
  if (tab === 'text' && !store.textData.length) store.loadTextData()
  if (tab === 'images' && !store.imageData.length) store.loadImageData()
  if (tab === 'videos' && !store.videoData.length) store.loadVideoData()
}

onMounted(() => {
  loadTab('text')
})
</script>
