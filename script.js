// TEMA CLARO/ESCURO
var btnTema = document.getElementById('btn-tema');
var overlay = document.getElementById('overlay');

btnTema.onclick = function () {
  var escuro = document.body.getAttribute('data-theme') === 'dark';
  document.body.setAttribute('data-theme', escuro ? '' : 'dark');
  btnTema.textContent = escuro ? 'Modo Escuro' : 'Modo Claro';
};

overlay.onclick = function () {
  var card = document.querySelector('.card.centralizado');
  if (card) {
    card.classList.remove('centralizado');
    overlay.classList.remove('ativo');
  }
};

// CADA CARD
document.querySelectorAll('.card').forEach(function (card) {
  var btnCor = card.querySelector('.btn-cor');
  var btnSeguir = card.querySelector('.btn-seguir');
  var num = card.querySelector('.num-seguidores');
  var img = card.querySelector('.avatar');
  var btnAvatar = card.querySelector('.btn-avatar');

  var corAtual = 0;
  var seguindo = false;
  var seguidoresBase = parseInt(num.textContent, 10);
  var avatarIdx = 0;
  var avatares = ['imgs/eu1.jpg', 'imgs/eu2.jpg'];
  if (card.querySelector('h2').textContent.includes('Larissa')) avatares = ['imgs/larissa1.jpg', 'imgs/larissa2.jpg'];

  // Mudar cor do fundo (4 opções: padrão + 3 cores)
  btnCor.onclick = function (e) {
    e.stopPropagation();
    card.classList.remove('cor-1', 'cor-2', 'cor-3');
    corAtual = (corAtual + 1) % 4;
    if (corAtual > 0) card.classList.add('cor-' + corAtual);
  };

  // Seguir / Deixar de seguir
  btnSeguir.onclick = function (e) {
    e.stopPropagation();
    seguindo = !seguindo;
    btnSeguir.classList.toggle('seguindo', seguindo);
    btnSeguir.textContent = seguindo ? 'Deixar de Seguir' : 'Seguir';
    num.textContent = seguidoresBase + (seguindo ? 1 : 0);
  };

  // Trocar avatar (alterna entre 2 fotos locais)
  btnAvatar.onclick = function (e) {
    e.stopPropagation();
    avatarIdx = 1 - avatarIdx;
    img.src = avatares[avatarIdx];
  };

  // Clicar no card = centralizar; clicar de novo ou no overlay = fechar
  card.onclick = function (e) {
    if (e.target.closest('.btn') || e.target.closest('.btn-avatar')) return;
    if (card.classList.contains('centralizado')) {
      card.classList.remove('centralizado');
      overlay.classList.remove('ativo');
      return;
    }
    document.querySelectorAll('.card.centralizado').forEach(function (c) {
      c.classList.remove('centralizado');
    });
    overlay.classList.remove('ativo');
    card.classList.add('centralizado');
    overlay.classList.add('ativo');
  };
});