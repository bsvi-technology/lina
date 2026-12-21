/* Lina — offline bar.
 *
 * The list is stored on the phone first, so losing the network never loses work.
 * What was missing was telling the person that: this shows one quiet line while
 * the device is offline, and takes it away when the connection returns.
 * Self-contained: no dependency on the app's internals, no writes to storage. */
(function () {
  var ID = 'lina-offline-bar'
  function ensure() {
    var bar = document.getElementById(ID)
    if (bar) return bar
    bar = document.createElement('div')
    bar.id = ID
    bar.setAttribute('role', 'status')
    bar.setAttribute('aria-live', 'polite')
    bar.dir = 'rtl'
    bar.style.cssText = [
      'position:fixed',
      'inset-inline:0',
      'bottom:0',
      'z-index:9999',
      'display:none',
      'padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px))',
      'background:#0f1a2b',
      'color:#e8eef7',
      'font-family:system-ui,Segoe UI,Arial,sans-serif',
      'font-size:13px',
      'line-height:1.6',
      'text-align:center',
      'border-top:1px solid rgba(255,255,255,.12)',
      'box-shadow:0 -8px 24px rgba(0,0,0,.35)',
    ].join(';')
    bar.textContent = 'مش متصل بالنت — تعديلاتك محفوظة على الجهاز، وهتتزامن لوحدها لما النت يرجع.'
    ;(document.body || document.documentElement).appendChild(bar)
    return bar
  }
  function render() {
    var bar = ensure()
    var off = navigator.onLine === false
    bar.style.display = off ? 'block' : 'none'
    document.documentElement.style.setProperty('--lina-offline', off ? '1' : '0')
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render, { once: true })
  } else {
    render()
  }
  window.addEventListener('online', render)
  window.addEventListener('offline', render)
})()
