// Registro do app instalável + atualização automática
// (só funciona com o site publicado em https ou no localhost)
if ('serviceWorker' in navigator) {
  const tinhaControle = !!navigator.serviceWorker.controller;
  let recarregou = false;
  let registro = null;
  let escondidaEm = Date.now();

  // Quando uma versão nova assume, recarrega uma única vez
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (tinhaControle && !recarregou) {
      recarregou = true;
      window.location.reload();
    }
  });

  function procurarAtualizacao() {
    if (registro) registro.update().catch(() => {});
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').then((reg) => {
      registro = reg;
      procurarAtualizacao();
    }).catch(() => { /* sem service worker o site continua funcionando */ });
  });

  // Voltou ao app pelo atalho: se ficou fora por um tempo, recarrega para pegar a versão nova
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      escondidaEm = Date.now();
      return;
    }
    const ficouFora = Date.now() - escondidaEm;
    if (ficouFora > 3 * 60 * 1000) {
      window.location.reload();
    } else {
      procurarAtualizacao();
    }
  });
}
