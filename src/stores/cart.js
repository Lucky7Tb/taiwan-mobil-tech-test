import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 購物車狀態集中管理（取代 example.html 的全域 cart 變數，問題6）
export const useCartStore = defineStore('cart', () => {
  // items: [{ product, quantity }]
  const items = ref([])
  const isCheckingOut = ref(false)

  const isEmpty = computed(() => items.value.length === 0)

  // 任務3：計算購物車商品總數量
  const totalQuantity = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  )

  function findItem(productId) {
    return items.value.find((item) => item.product.id === productId)
  }

  function addItem(product, quantity = 1) {
    const existing = findItem(product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({ product, quantity })
    }
  }

  function removeItem(productId) {
    items.value = items.value.filter((item) => item.product.id !== productId)
  }

  // 任務5：修正數量無法以倍數更新——可直接設定任意數量，無效值退回 1
  function setQuantity(productId, quantity) {
    const item = findItem(productId)
    if (!item) return
    const next = Math.floor(Number(quantity))
    item.quantity = Number.isFinite(next) && next >= 1 ? next : 1
  }

  function changeQuantity(productId, delta) {
    const item = findItem(productId)
    if (item) setQuantity(productId, item.quantity + delta)
  }

  function clear() {
    items.value = []
  }

  // 修正 example.html 問題12：結帳含載入狀態
  async function checkout() {
    if (isEmpty.value) return false
    isCheckingOut.value = true
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      clear()
      return true
    } finally {
      isCheckingOut.value = false
    }
  }

  return {
    items,
    isCheckingOut,
    isEmpty,
    totalQuantity,
    totalPrice,
    addItem,
    removeItem,
    setQuantity,
    changeQuantity,
    clear,
    checkout,
  }
})
