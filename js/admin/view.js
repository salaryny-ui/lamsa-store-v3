// يربط منطقة في الصفحة ببيانات: Loading ثم العرض أو Error، ويُعيد العرض عند تغيّر البيانات
import { loadingBlock, errorState } from '../ui.js'

export function createView(container, fetchData, render, loadingText) {
  let token = 0
  let timer = null
  let data = null

  function paint() {
    if (!data) return
    const focusKey = container.contains(document.activeElement) ? document.activeElement.dataset.focus : null
    render(data)
    if (focusKey) container.querySelector(`[data-focus="${focusKey}"]`)?.focus()
  }

  async function run({ silent = false } = {}) {
    const mine = ++token
    if (!silent) container.innerHTML = loadingBlock(loadingText)
    try {
      const result = await fetchData()
      if (mine !== token) return
      data = result
      paint()
    } catch (error) {
      if (mine !== token) return
      console.error(error)
      data = null
      container.innerHTML = errorState(error.message)
      container.querySelector('[data-retry]').addEventListener('click', () => run(), { once: true })
    }
  }

  window.addEventListener('lamsa:data', () => {
    clearTimeout(timer)
    timer = setTimeout(() => run({ silent: true }), 60)
  })
  run()

  return { paint, reload: () => run(), get data() { return data } }
}
