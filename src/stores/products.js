import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 模擬後端商品資料（取代 example.html 的全域變數，問題6）
const MOCK_PRODUCTS = [
  { id: 1, name: '無線藍牙耳機', price: 2999 },
  { id: 2, name: '智慧手錶', price: 8999 },
  { id: 3, name: '便攜式充電器', price: 1299 },
  { id: 4, name: '無線滑鼠', price: 899 },
  { id: 5, name: '機械鍵盤', price: 3999 },
  { id: 6, name: '網路攝影機', price: 2199 },
  { id: 7, name: 'USB隨身碟', price: 599 },
  { id: 8, name: '桌面擴音器', price: 1599 },
]

// 模擬 API 呼叫，1.5 秒延遲
function fetchProducts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_PRODUCTS), 1500)
  })
}

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const isLoading = ref(false)
  const error = ref('')
  const searchQuery = ref('')

  // 修正 example.html 問題7/15：加入載入狀態與錯誤處理
  async function loadProducts() {
    isLoading.value = true
    error.value = ''
    try {
      products.value = await fetchProducts()
    } catch {
      error.value = '商品載入失敗，請稍後再試。'
    } finally {
      isLoading.value = false
    }
  }

  // 修正 example.html 問題8/9：以 computed 篩選，取代手動重繪整個列表
  const filteredProducts = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    if (!q) return products.value
    return products.value.filter((p) => p.name.toLowerCase().includes(q))
  })

  return { products, isLoading, error, searchQuery, filteredProducts, loadProducts }
})
