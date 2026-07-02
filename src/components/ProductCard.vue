<script setup>
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  product: { type: Object, required: true },
})

const cart = useCartStore()
const { show } = useToast()

function addToCart() {
  cart.addItem(props.product)
  // 任務2：加入購物車後給予提示（修正 example.html 問題10）
  show(`「${props.product.name}」已加入購物車`)
}
</script>

<template>
  <div class="product-card">
    <div class="product-image"></div>
    <h3 class="product-title">{{ product.name }}</h3>
    <p class="product-price">NT$ {{ product.price }}</p>
    <button class="add-to-cart-btn" @click="addToCart">加入購物車</button>
  </div>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-2px);
}

/* 沿用 example.html 的 SVG 佔位圖（問題5：改為單層 class，不再過度巢狀） */
.product-image {
  height: 200px;
  margin-bottom: 10px;
  background-color: #eee;
  border-radius: 4px;
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="50" font-size="14" text-anchor="middle" fill="%23999">圖片</text></svg>');
  background-repeat: no-repeat;
  background-position: center;
}

.product-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
  color: #333;
}

.product-price {
  font-size: 20px;
  color: #ff6b6b;
  font-weight: bold;
  margin-bottom: 15px;
}

.add-to-cart-btn {
  margin-top: auto;
  width: 100%;
  background-color: #4caf50;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.add-to-cart-btn:hover {
  background-color: #45a049;
}
</style>
