import { reactive } from 'vue'

// 任務2：加入購物車等操作的使用者提示（修正 example.html 問題10）
// 單例狀態，讓任何元件共用同一組通知
let seq = 0
const toasts = reactive([])

export function useToast() {
  function dismiss(id) {
    const i = toasts.findIndex((t) => t.id === id)
    if (i !== -1) toasts.splice(i, 1)
  }

  function show(message, duration = 2000) {
    const id = ++seq
    toasts.push({ id, message })
    setTimeout(() => dismiss(id), duration)
  }

  return { toasts, show, dismiss }
}
