<script setup>
import { useCartStore } from '@/stores/cart'
import { useConfirm } from '@/composables/useConfirm'
import { useToast } from '@/composables/useToast'
import CartItem from './CartItem.vue'

defineProps({ open: Boolean })
const emit = defineEmits(['close'])

const cart = useCartStore()
const { confirm } = useConfirm()
const { show } = useToast()

// 任務1：結帳前確認；修正 example.html 問題12：結帳含載入狀態與成功提示
async function checkout() {
  if (!(await confirm('確定要結帳嗎？'))) return
  const ok = await cart.checkout()
  if (ok) {
    show('結帳成功！感謝您的購買。')
    emit('close')
  }
}
</script>

<template>
  <!-- 修正 example.html 問題16：以遮罩點擊關閉，取代全域 document 監聽 -->
  <div class="cart-backdrop" :class="{ open }" @click="$emit('close')"></div>

  <aside class="cart-sidebar" :class="{ open }">
    <div class="cart-header">
      <h2>購物車</h2>
      <button class="close-cart" aria-label="關閉" @click="$emit('close')">×</button>
    </div>

    <div v-if="cart.isEmpty" class="cart-empty">購物車是空的</div>
    <div v-else class="cart-items">
      <CartItem v-for="item in cart.items" :key="item.product.id" :item="item" />
    </div>

    <div class="cart-total">
      <div class="total-price">
        總計: NT$ <span>{{ cart.totalPrice }}</span>
      </div>
      <button class="checkout-btn" :disabled="cart.isEmpty || cart.isCheckingOut" @click="checkout">
        {{ cart.isCheckingOut ? '結帳中...' : '結帳' }}
      </button>
    </div>
  </aside>
</template>

<style scoped>
.cart-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease;
  z-index: 900;
}

.cart-backdrop.open {
  opacity: 1;
  visibility: visible;
}

.cart-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 400px;
  max-width: 100vw;
  height: 100vh;
  padding: 20px;
  background-color: white;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  transform: translateX(100%);
  transition: transform 0.3s ease;
  z-index: 1000;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.cart-sidebar.open {
  transform: translateX(0);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #ddd;
}

.close-cart {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
}

.cart-empty {
  flex: 1;
  text-align: center;
  color: #999;
  margin-top: 50px;
}

.cart-items {
  flex: 1;
}

.cart-total {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid #ddd;
}

.total-price {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  text-align: center;
}

.checkout-btn {
  width: 100%;
  margin-top: 15px;
  padding: 15px;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
}

.checkout-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
