// Pesquisa e filtro combinados do catálogo.
const busca = document.querySelector('#busca');
const categoria = document.querySelector('#categoria');
const produtos = document.querySelectorAll('.produto');
function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}
function filtrar() {
  let total = 0;
  produtos.forEach(produto => {
    const corresponde = normalizar(produto.dataset.nome).includes(normalizar(busca.value));
    const mesmaCategoria = !categoria.value || produto.dataset.categoria === categoria.value;
    produto.hidden = !(corresponde && mesmaCategoria);
    if (!produto.hidden) total++;
  });
  document.querySelector('#resultado').textContent = total ? `${total} peça(s) encontrada(s)` : 'Nenhuma peça encontrada.';
}
busca.addEventListener('input', filtrar);
categoria.addEventListener('change', filtrar);
// Consulta individual com referência e tamanho.
function abrirWhatsApp(texto) {
  window.location.href = 'https://wa.me/5527988239122?text=' + encodeURIComponent(texto);
}
document.querySelectorAll('.consultar').forEach(botao => {
  botao.addEventListener('click', () => {
    const tamanho = botao.closest('.produto').querySelector('.tamanho').value;
    abrirWhatsApp(`Olá, Santa Pimenta! Gostaria de consultar ${botao.dataset.descricao}, referência ${botao.dataset.ref}, tamanho ${tamanho}.`);
  });
});
// Contador de caracteres em tempo real.
const mensagem = document.querySelector('#mensagem');
const contador = document.querySelector('#contador');
mensagem.addEventListener('input', () => {
  contador.textContent = `${mensagem.value.length}/500`;
  contador.classList.toggle('alerta', mensagem.value.length > 450);
});
// Validação e preparação da mensagem do formulário.
const form = document.querySelector('#formContato');
form.addEventListener('submit', e => {
  e.preventDefault();
  const nome = document.querySelector('#nome').value.trim();
  const telefone = document.querySelector('#telefone').value.trim();
  const interesse = document.querySelector('#interesse').value;
  const feedback = document.querySelector('#feedback');
  if (nome.length < 3 || !/^\d{10,11}$/.test(telefone.replace(/\D/g, ''))) {
    feedback.textContent = 'Informe um nome válido e um telefone com DDD.';
    return;
  }
  feedback.textContent = 'Revise e confirme sua mensagem no WhatsApp.';
  abrirWhatsApp(`Olá, Santa Pimenta! Meu nome é ${nome}. Telefone: ${telefone}. Interesse: ${interesse}. ${mensagem.value.trim()}`);
});
// Botão de retorno ao início da página.
const topo = document.querySelector('#topo');
window.addEventListener('scroll', () => { topo.hidden = window.scrollY < 400; });
topo.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'auto'}));
