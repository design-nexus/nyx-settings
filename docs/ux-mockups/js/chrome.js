/** Shared window chrome HTML helpers for complete-app mockups. */
export function header() {
  return `<div class="header">
    <div class="brand"><span class="brand-mark"></span><span class="brand-name">Settings</span></div>
    <div class="search"><span>⌕</span><input readonly placeholder="Search all settings (Ctrl+F)" /></div>
    <div class="header-actions"><span class="mock-pill">Mockup</span><span class="win-dots"><i></i><i></i><i></i></span></div>
  </div>`;
}

export function shellStart() {
  return `${header()}<div class="body"><aside class="sidebar"><nav class="sidebar-nav" data-nav></nav><div class="sidebar-foot">Complete app mockup</div></aside>`;
}

export function shellEnd() {
  return `</div>`;
}
