<script setup>
import { useProductsStore } from '@/stores/products'
import ProductCard from './ProductCard.vue'

const products = useProductsStore()
</script>

<template>
  <section>
    <p v-if="products.isLoading" class="state-msg">載入中...</p>
    <p v-else-if="products.error" class="state-msg error">{{ products.error }}</p>
    <p v-else-if="!products.filteredProducts.length" class="state-msg">找不到符合的商品</p>
    <div v-else class="products-grid">
      <ProductCard
        v-for="product in products.filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
</template>

<style scoped>
/* 修正 example.html 問題3/4：auto-fill 自動換行，各尺寸皆不破版 */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.state-msg {
  text-align: center;
  color: #999;
  padding: 40px 20px;
}

.state-msg.error {
  color: #ff6b6b;
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}
</style>
