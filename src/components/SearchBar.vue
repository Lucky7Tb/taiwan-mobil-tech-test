<script setup>
import { ref, watch } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useDebounceFn } from '@/composables/useDebounce'

// 任務4：搜尋框。修正 example.html 問題9：輸入以防抖套用到 store
const products = useProductsStore()
const keyword = ref(products.searchQuery)

const applyQuery = useDebounceFn((value) => {
  products.searchQuery = value
}, 300)

watch(keyword, applyQuery)
</script>

<template>
  <div class="search-bar">
    <input v-model="keyword" type="search" class="search-input" placeholder="搜尋商品..." />
  </div>
</template>

<style scoped>
.search-bar {
  margin-bottom: 20px;
}

.search-input {
  width: 100%;
  padding: 12px 16px;
  font-size: 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
}

.search-input:focus {
  border-color: #ff6b6b;
}
</style>
