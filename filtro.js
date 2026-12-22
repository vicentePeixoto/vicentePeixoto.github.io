// Filtro por categoria. O endereço guarda a escolha (?categoria=futebol), para poder compartilhar.
const botoes = [...document.querySelectorAll('.filtros button')];
const projetos = [...document.querySelectorAll('.projeto')];
const contagem = document.querySelector('.contagem');

function filtrar(pedida) {
  const botao = botoes.find((b) => b.dataset.categoria === pedida) ?? botoes[0];
  const categoria = botao.dataset.categoria;
  for (const b of botoes) b.setAttribute('aria-pressed', String(b === botao));
  let total = 0;
  for (const p of projetos) {
    const mostra = !categoria || p.dataset.categorias.split(' ').includes(categoria);
    p.hidden = !mostra;
    if (mostra) p.classList.toggle('verde', total++ % 2 === 0);
  }
  contagem.textContent = total === 1 ? '1 projeto' : `${total} projetos`;
  return categoria;
}

const doEndereco = () => filtrar(new URLSearchParams(location.search).get('categoria') ?? '');

document.addEventListener('click', (evento) => {
  const alvo = evento.target.closest('.filtros button, .projeto .categorias a');
  if (!alvo || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
  evento.preventDefault();
  const pedida = alvo.dataset.categoria ?? new URL(alvo.href).searchParams.get('categoria');
  const categoria = filtrar(pedida);
  history.pushState(null, '', categoria ? `?categoria=${categoria}` : location.pathname);
  if (!alvo.matches('button')) {
    document.querySelector('#projetos').scrollIntoView();
    botoes.find((b) => b.dataset.categoria === categoria).focus({ preventScroll: true });
  }
});
addEventListener('popstate', doEndereco);
document.querySelector('.filtros').hidden = false;
doEndereco();
