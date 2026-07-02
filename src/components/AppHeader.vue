<script setup>
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
defineEmits(['toggle-cart'])
</script>

<template>
  <header class="header">
    <h1 class="store-name">精品商店</h1>
    <button class="cart-icon" aria-label="購物車" @click="$emit('toggle-cart')">
      🛒 購物車
      <!-- 任務3：顯示購物車商品總數量 -->
      <span v-if="cart.totalQuantity" class="cart-count">{{ cart.totalQuantity }}</span>
    </button>
  </header>
</template>

<style scoped>
/* 修正 example.html 問題2：以 flex 排版取代 float，小螢幕不再跑版 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background-color: #333;
  color: white;
  padding: 20px;
  margin-bottom: 30px;
  border-radius: 4px;
}

.store-name {
  font-size: 24px;
}

.cart-icon {
  position: relative;
  cursor: pointer;
  background-color: #ff6b6b;
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 5px;
  font-size: 15px;
  white-space: nowrap;
}

.cart-count {
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  background-color: #fff;
  color: #ff6b6b;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}
</style>
