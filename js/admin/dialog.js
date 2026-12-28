import { ICONS } from './icons.js'

// نافذة منبثقة مبنية على <dialog>: تحبس التركيز وتُغلق بـ Esc وتُعيد التركيز لمكانه
export function openDialog({ title, body, className = '' }) {
  const opener = document.activeElement
  const dialog = document.createElement('dialog')
  dialog.className = `modal ${className}`
  dialog.setAttribute('aria-labelledby', 'modal-title')
  dialog.innerHTML = `
    <div class="modal-head">
      <h2 id="modal-title">${title}</h2>
      <button type="button" class="icon-btn" data-close aria-label="إغلاق">${ICONS.close}</button>
    </div>
    <div class="modal-body">${body}</div>`
  document.body.append(dialog)

  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]') || e.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    dialog.remove()
    if (opener?.isConnected) opener.focus()
    else document.querySelector(`[data-focus="${opener?.dataset?.focus}"]`)?.focus()
  })
  dialog.showModal()
  return dialog
}

export function confirmDialog({ title, message, confirmLabel = 'تأكيد' }) {
  return new Promise((resolve) => {
    const dialog = openDialog({
      title,
      className: 'modal-sm',
      body: `<p>${message}</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-danger" data-confirm>${confirmLabel}</button>
          <button type="button" class="btn btn-outline" data-close autofocus>تراجع</button>
        </div>`,
    })
    let confirmed = false
    dialog.querySelector('[data-confirm]').addEventListener('click', () => {
      confirmed = true
      dialog.close()
    })
    dialog.addEventListener('close', () => resolve(confirmed))
  })
}
