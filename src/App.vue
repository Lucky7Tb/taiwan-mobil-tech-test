<script setup>
import { onMounted, ref } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useConfirm } from '@/composables/useConfirm'
import AppHeader from '@/components/AppHeader.vue'
import SearchBar from '@/components/SearchBar.vue'
import ProductList from '@/components/ProductList.vue'
import CartSidebar from '@/components/CartSidebar.vue'
import BaseDialog from '@/components/BaseDialog.vue'
import ToastContainer from '@/components/ToastContainer.vue'

const products = useProductsStore()
const { state: dialog, respond } = useConfirm()
const isCartOpen = ref(false)

// 修正 example.html 問題15：於元件掛載時載入，交由 store 處理錯誤
onMounted(products.loadProducts)
</script>

<template>
  <div class="container">
    <AppHeader @toggle-cart="isCartOpen = !isCartOpen" />
    <SearchBar />
    <ProductList />
  </div>

  <CartSidebar :open="isCartOpen" @close="isCartOpen = false" />

  <BaseDialog
    :show="dialog.show"
    :message="dialog.message"
    @confirm="respond(true)"
    @cancel="respond(false)"
  />
  <ToastContainer />
</template>
