// Roda antes do primeiro desenho para a página não piscar no tema errado.
// A escolha fica só neste navegador; sem escolha, vale o tema do sistema.
(() => {
  let saved = null;
  try { saved = localStorage.getItem('perspicio-theme'); } catch { /* armazenamento bloqueado */ }
  const system = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = saved === 'light' || saved === 'dark' ? saved : system;
})();
