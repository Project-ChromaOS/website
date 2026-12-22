<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  value: string
  label?: string
  copiedLabel?: string
}>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

async function handleCopy() {
  try {
    await navigator.clipboard.writeText(props.value)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = props.value
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 1800)
}
</script>

<template>
  <button type="button" class="chroma-copy-chip" :title="props.value" @click="handleCopy">
    <span>{{ copied ? (props.copiedLabel || 'Copied!') : (props.label || props.value) }}</span>
  </button>
</template>

<style scoped>
.chroma-copy-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 5px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.chroma-copy-chip:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
</style>
