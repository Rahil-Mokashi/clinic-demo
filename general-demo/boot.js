// Runs before the first paint: remembered text size, a mark that JavaScript works, and whether the
// board's line should draw itself. It does that once a visit, never on a slow phone or with reduced motion.
(function () {
  var d = document.documentElement, n = navigator, c = n.connection || {}
  d.classList.add('js')
  try { var s = localStorage.getItem('clinic:size'); if (s === '1' || s === '2') d.dataset.size = s } catch (e) {}
  try {
    var slow = c.saveData || /2g|3g/.test(c.effectiveType || '') || n.deviceMemory <= 2 || matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!slow && d.dataset.motion !== 'calm' && !sessionStorage.getItem('clinic:drawn')) d.classList.add('draw')
    sessionStorage.setItem('clinic:drawn', '1')
  } catch (e) {}
})()
