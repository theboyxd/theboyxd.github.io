// Claro ou escuro, antes de a primeira tela aparecer (a política de segurança da Central não deixa script dentro da página,
// por isso é um arquivo). Sem escolha guardada, segue o aparelho; o botão de sol e lua guarda a escolha neste aparelho.
(function () {
  var K = 'sn-admin-tema', raiz = document.documentElement, aparelho = matchMedia('(prefers-color-scheme: dark)');
  function guardado() { try { var t = localStorage.getItem(K); return t === 'claro' || t === 'escuro' ? t : ''; } catch (e) { return ''; } }
  function poe() {
    var t = guardado() || (aparelho.matches ? 'escuro' : 'claro');
    raiz.dataset.tema = t;
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = t === 'escuro' ? '#0a0a0a' : '#ffffff';
    try { dispatchEvent(new CustomEvent('sn-tema', { detail: t })); } catch (e) { /* ok */ }
  }
  poe();
  if (aparelho.addEventListener) aparelho.addEventListener('change', poe);
  window.__snTema = {
    atual: function () { return raiz.dataset.tema; },
    troca: function () {
      var t = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
      try { localStorage.setItem(K, t); } catch (e) { /* vale só até fechar a página */ }
      raiz.classList.add('trocando'); // sem animação de cor em centenas de peças ao mesmo tempo
      poe();
      setTimeout(function () { raiz.classList.remove('trocando'); }, 60);
      return t;
    },
  };
})();
