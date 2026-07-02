<script setup>
import { useCartStore } from '@/stores/cart'
import { useConfirm } from '@/composables/useConfirm'

const props = defineProps({
  item: { type: Object, required: true },
})

const cart = useCartStore()
const { confirm } = useConfirm()

// 任務1：移除商品前顯示確認對話框
async function remove() {
  if (await confirm(`確定要移除「${props.item.product.name}」嗎？`)) {
    cart.removeItem(props.item.product.id)
  }
}

// 任務5：可直接輸入數量（倍數更新），送出時套用
function onQuantityChange(event) {
  cart.setQuantity(props.item.product.id, event.target.value)
}
</script>

<template>
  <div class="cart-item">
    <div class="cart-item-image"></div>
    <div class="cart-item-details">
      <div class="cart-item-title">{{ item.product.name }}</div>
      <div class="cart-item-price">NT$ {{ item.product.price }}</div>
      <div class="quantity-controls">
        <button class="quantity-btn" @click="cart.changeQuantity(item.product.id, -1)">−</button>
        <input
          class="quantity-input"
          type="number"
          min="1"
          :value="item.quantity"
          @change="onQuantityChange"
        />
        <button class="quantity-btn" @click="cart.changeQuantity(item.product.id, 1)">+</button>
        <button class="remove-btn" aria-label="移除商品" @click="remove">🗑</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.cart-item-image {
  width: 60px;
  height: 60px;
  flex-shrink: 0;
  margin-right: 15px;
  background-color: #eee;
  border-radius: 4px;
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="50" font-size="14" text-anchor="middle" fill="%23999">圖片</text></svg>');
  background-repeat: no-repeat;
  background-position: center;
}

.cart-item-details {
  flex: 1;
}

.cart-item-title {
  font-size: 14px;
  margin-bottom: 5px;
}

.cart-item-price {
  color: #ff6b6b;
  font-weight: bold;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}

.quantity-btn {
  width: 28px;
  height: 28px;
  background-color: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}

.quantity-input {
  width: 48px;
  height: 28px;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.remove-btn {
  margin-left: auto;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
}
</style>
