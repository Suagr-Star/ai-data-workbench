<template>
  <el-dialog v-model="visible" title="API 设置" width="500px" :close-on-click-modal="false">
    <el-form label-position="top">
      <el-form-item label="API Key">
        <el-input
          v-model="form.apiKey"
          type="password"
          show-password
          placeholder="sk-..."
        />
        <div style="font-size:0.8rem;color:var(--color-text-lighter);margin-top:4px;">
          Key 使用 AES-GCM 加密存储，不会明文泄露
        </div>
      </el-form-item>
      <el-form-item label="模型">
        <el-select v-model="form.model" style="width: 100%">
          <el-option
            v-for="m in models"
            :key="m.value"
            :label="m.label"
            :value="m.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="温度 (Temperature)">
        <el-slider v-model="form.temperature" :min="0" :max="2" :step="0.1" show-input />
      </el-form-item>
      <el-form-item label="最大 Token 数">
        <el-input-number v-model="form.maxTokens" :min="256" :max="8192" :step="256" style="width: 100%" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="testConnection" :loading="testing">测试连接</el-button>
      <el-button type="primary" @click="save">保存设置</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { useSettingsStore } from '@/stores/settings'
import { CHAT_MODELS } from '@/utils/constants'

const props = defineProps({
  modelValue: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue'])

const settingsStore = useSettingsStore()
const testing = ref(false)
const models = CHAT_MODELS

const visible = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

const form = reactive({
  apiKey: '',
  model: 'deepseek-chat',
  temperature: 0.7,
  maxTokens: 2048
})

watch(visible, (v) => {
  if (v) {
    form.apiKey = settingsStore.apiKey
    form.model = settingsStore.model
    form.temperature = settingsStore.temperature
    form.maxTokens = settingsStore.maxTokens
  }
})

function save() {
  settingsStore.updateSettings({ ...form })
  ElMessage.success('设置已保存')
  emit('update:modelValue', false)
}

async function testConnection() {
  if (!form.apiKey) {
    ElMessage.warning('请先输入 API Key')
    return
  }
  testing.value = true
  try {
    const resp = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${form.apiKey}`
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'Hi' }],
        model: form.model,
        max_tokens: 10,
        stream: false
      })
    })
    if (resp.ok) {
      ElMessage.success('连接成功！API 可用')
    } else {
      const err = await resp.json().catch(() => ({ message: '未知错误' }))
      ElMessage.error(err.message || `HTTP ${resp.status}`)
    }
  } catch (e) {
    ElMessage.error('连接失败：' + e.message)
  } finally {
    testing.value = false
  }
}
</script>
