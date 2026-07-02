import { onScopeDispose } from 'vue'

// 修正 example.html 問題9/14：提供防抖，並在元件卸載時清除計時器（問題16）
export function useDebounceFn(fn, delay = 300) {
  let timer

  function debounced(...args) {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }

  onScopeDispose(() => clearTimeout(timer))

  return debounced
}
