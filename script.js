function abrirAba(abaId) {
  // Oculta todas as abas
  document.querySelectorAll('.tab').forEach(aba => aba.classList.remove('active'));
  
  // Exibe a aba desejada
  document.getElementById(abaId).classList.add('active');
  
  // Rola para o topo da página com animação
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function mostrarDetalhe(tipo) {
  const detalheId = 'detalhe-' + tipo;
  
  // Oculta todos os detalhes de planos
  document.querySelectorAll('.plano-detalhe').forEach(div => div.classList.remove('active'));
  
  // Exibe o detalhe do plano desejado
  document.getElementById(detalheId).classList.add('active');
  
  // Rola a página para perto do detalhe do plano com animação
  const detalheElement = document.getElementById(detalheId);
  window.scrollTo({ top: detalheElement.offsetTop - 100, behavior: 'smooth' });
}

// Opcional: Chama a função para garantir que a aba 'home' esteja ativa ao carregar
// document.addEventListener('DOMContentLoaded', () => {
//   abrirAba('home');
// });