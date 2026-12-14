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
const feedback = document.querySelector('#feedback');
const linkEnvio = document.querySelector('#enviarWhatsApp');
form.addEventListener('submit', e => {
  e.preventDefault();
  feedback.textContent = '';
  linkEnvio.hidden = true;
  linkEnvio.removeAttribute('href');
  const campos = [...form.querySelectorAll('[required]')];
  let primeiroErro = null;
  campos.forEach(campo => {
    campo.classList.remove('is-invalid');
    campo.removeAttribute('aria-invalid');
    const erroAnterior = document.getElementById('erro-' + campo.id);
    if (erroAnterior) erroAnterior.remove();
    campo.removeAttribute('aria-errormessage');
    let erro = '';
    if (!campo.value.trim()) erro = 'Preencha este campo.';
    else if (campo.id === 'email' && campo.validity.typeMismatch) erro = 'Informe um e-mail válido.';
    else if (campo.id === 'nome' && campo.value.trim().length < 3) erro = 'Informe seu nome completo.';
    else if (campo.id === 'telefone' && !/^\d{10,11}$/.test(campo.value.replace(/\D/g, ''))) erro = 'Informe um telefone com DDD.';
    if (erro) {
      campo.classList.add('is-invalid');
      campo.setAttribute('aria-invalid', 'true');
      const aviso = document.createElement('div');
      aviso.id = 'erro-' + campo.id;
      aviso.className = 'invalid-feedback d-block mb-3';
      aviso.textContent = erro;
      campo.after(aviso);
      campo.setAttribute('aria-errormessage', aviso.id);
      if (!primeiroErro) primeiroErro = campo;
    }
  });
  if (primeiroErro) {
    feedback.className = 'text-danger';
    feedback.textContent = 'Confira os campos destacados antes de continuar.';
    primeiroErro.focus();
    return;
  }
  const nome = form.elements.nome.value.trim();
  const telefone = form.elements.telefone.value.trim();
  const email = form.elements.email.value.trim();
  const interesse = form.elements.interesse.value;
  const texto = `Olá, Santa Pimenta! Meu nome é ${nome}. Telefone: ${telefone}. E-mail: ${email}. Interesse: ${interesse}. Mensagem: ${mensagem.value.trim()}`;
  linkEnvio.href = 'https://wa.me/5527988239122?text=' + encodeURIComponent(texto);
  linkEnvio.hidden = false;
  feedback.className = 'text-success';
  feedback.textContent = `Obrigado, ${nome}! Sua mensagem está pronta. Confirme o envio pelo WhatsApp.`;
  form.reset();
  contador.textContent = '0/500';
  contador.classList.remove('alerta');
});
// Botão de retorno ao início da página.
const topo = document.querySelector('#topo');
window.addEventListener('scroll', () => { topo.hidden = window.scrollY < 400; });
topo.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'auto'}));
