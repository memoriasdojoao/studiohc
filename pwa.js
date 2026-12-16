// Registro do app instalável + atualização automática
// (só funciona com o site publicado em https ou no localhost)
if ('serviceWorker' in navigator) {
  const tinhaControle = !!navigator.serviceWorker.controller;
  let recarregou = false;

  // Quando uma versão nova assume, recarrega uma única vez
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (tinhaControle && !recarregou) {
      recarregou = true;
      window.location.reload();
    }
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').then((registro) => {
      registro.update(); // procura atualização a cada abertura
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) registro.update();
      });
    }).catch(() => { /* sem service worker o site continua funcionando */ });
  });
}
