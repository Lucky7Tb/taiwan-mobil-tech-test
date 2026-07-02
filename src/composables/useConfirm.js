import { reactive } from 'vue'

// 任務1：結帳 / 移除商品前的確認對話框
// 以 Promise 包裝，呼叫端可 `if (await confirm('...'))`，免去逐層傳遞事件
// ponytail: 單例，一次只顯示一個對話框；若需同時多個再改為佇列
const state = reactive({
  show: false,
  message: '',
  resolve: null,
})

export function useConfirm() {
  function confirm(message) {
    state.message = message
    state.show = true
    return new Promise((resolve) => {
      state.resolve = resolve
    })
  }

  function respond(value) {
    state.show = false
    state.resolve?.(value)
    state.resolve = null
  }

  return { state, confirm, respond }
}
