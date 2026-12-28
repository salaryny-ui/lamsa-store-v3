// رسم أعمدة بدون مكتبات: يدعم المؤشر ولوحة المفاتيح (الأسهم)
import { formatPrice } from '../ui.js'

function niceStep(max) {
  const raw = Math.max(max, 4) / 4
  const power = 10 ** Math.floor(Math.log10(raw))
  return [1, 2, 2.5, 5, 10].map((m) => m * power).find((step) => step >= raw)
}

const short = (v) => (v >= 1000 ? `${Number((v / 1000).toFixed(1))}k` : String(v))

export function barChart(series, label) {
  const step = niceStep(Math.max(...series.map((d) => d.value), 0))
  const top = step * 4
  const last = series.length - 1
  return `<div class="chart" data-chart>
    <div class="chart-y" aria-hidden="true">${[4, 3, 2, 1, 0].map((i) => `<span>${short(step * i)}</span>`).join('')}</div>
    <div class="chart-area">
      <div class="chart-bars" role="group" aria-label="${label}. استخدم الأسهم للتنقل بين الأعمدة">
        ${series.map((d, i) => `<button type="button" class="chart-col" tabindex="${i === last ? 0 : -1}" data-bar="${i}" data-focus="bar-${i}"
          aria-label="${d.title}: ${formatPrice(d.value)}، ${d.count} طلب"><span class="chart-bar" style="height:${(d.value / top) * 100}%"></span></button>`).join('')}
      </div>
      <div class="chart-tip" data-tip hidden></div>
    </div>
    <div class="chart-x" aria-hidden="true">${series.map((d) => `<span><b>${d.label}</b></span>`).join('')}</div>
  </div>`
}

export function bindChart(root, series) {
  const chart = root.querySelector('[data-chart]')
  if (!chart) return
  const tip = chart.querySelector('[data-tip]')
  const bars = [...chart.querySelectorAll('[data-bar]')]
  const labels = [...chart.querySelectorAll('.chart-x span')]

  // نُظهر من التسميات ما يتّسع له العرض فقط
  const every = Math.max(1, Math.ceil(series.length / Math.max(1, Math.floor(chart.clientWidth / 64))))
  labels.forEach((el, i) => el.classList.toggle('is-hidden', (series.length - 1 - i) % every !== 0))

  function show(bar) {
    const d = series[Number(bar.dataset.bar)]
    tip.innerHTML = `<strong>${formatPrice(d.value)}</strong><span>${d.title}</span><span>${d.count} طلب</span>`
    tip.hidden = false
    const area = tip.parentElement.getBoundingClientRect()
    const rect = bar.getBoundingClientRect()
    const center = rect.left - area.left + rect.width / 2
    tip.style.left = `${Math.max(0, Math.min(center - tip.offsetWidth / 2, area.width - tip.offsetWidth))}px`
  }
  const hide = () => { tip.hidden = true }

  bars.forEach((bar) => {
    bar.addEventListener('pointerenter', () => show(bar))
    bar.addEventListener('focus', () => show(bar))
    bar.addEventListener('pointerleave', hide)
    bar.addEventListener('blur', hide)
    bar.addEventListener('keydown', (e) => {
      // الاتجاه من اليمين لليسار: السهم الأيسر يتقدم في الزمن
      const move = { ArrowLeft: 1, ArrowRight: -1 }[e.key]
      if (!move) return
      e.preventDefault()
      const next = bars[Number(bar.dataset.bar) + move]
      if (!next) return
      bar.tabIndex = -1
      next.tabIndex = 0
      next.focus()
    })
  })
}
