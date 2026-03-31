
const formLista = document.getElementById('formLista');
const itemInput = document.getElementById('itemInput');
const valorInput = document.getElementById('valorInput');
const listaDeCompras = document.getElementById('listaDeCompras');
const totalCompra = document.getElementById('totalCompra');

let itens = []; // Array para armazenar itens {nome, valor, comprado}

formLista.addEventListener('submit', function(event) {
  event.preventDefault();

  const nome = itemInput.value.trim();

  if (nome === '') {
    alert('Por favor, insira um nome válido.');
    return;
  }

  const novoItem = {
    nome: nome,
    valor: 0, // Valor inicial é zero
    comprado: false
  };

  itens.push(novoItem);
  atualizarLista();
  salvarLocalStorage();

  formLista.reset();
  itemInput.focus();
});

function atualizarLista() {
  listaDeCompras.innerHTML = ''; // Limpa lista

  let total = 0;

  itens.forEach((item, index) => {
    total += item.valor;

    const li = document.createElement('li');
    li.className = item.comprado ? 'comprado' : '';

    li.innerHTML = `
      <span>${item.nome} - R$ <input type="number" min="0" step="0.01" value="${item.valor.toFixed(2)}" onchange="atualizarValor(${index}, this.value)" /></span>
      <span class="acoes">
        <button onclick="toggleComprado(${index})" title="Marcar como comprado">&#10003;</button>
        <button onclick="removerItem(${index})" title="Remover">&#128465;</button>
      </span>
    `;

    listaDeCompras.appendChild(li);
  });

  totalCompra.textContent = total.toFixed(2);
}

// Função para atualizar valor do item
function atualizarValor(index, novoValor) {
  itens[index].valor = parseFloat(novoValor) || 0;
  atualizarLista();
  salvarLocalStorage();
}

function removerItem(index) {
  itens.splice(index, 1);
  atualizarLista();
  salvarLocalStorage();
}

function salvarLocalStorage() {
  localStorage.setItem('listaDeCompras', JSON.stringify(itens));
}

function carregarLocalStorage() {
  const dados = localStorage.getItem('listaDeCompras');
  if (dados) {
    itens = JSON.parse(dados);
  }
  atualizarLista();
}

// Carrega lista ao abrir a página

const limparBtn = document.getElementById('limparLista');
const modal = document.getElementById('alertaModal');
const confirmarBtn = document.getElementById('confirmar');
const cancelarBtn = document.getElementById('cancelar');

limparBtn.addEventListener('click', () => {
  modal.style.display = 'flex'; // mostra o modal
});

confirmarBtn.addEventListener('click', () => {
  itens = [];
  atualizarLista();
  salvarLocalStorage();
  modal.style.display = 'none'; // esconde o modal
});

cancelarBtn.addEventListener('click', () => {
  modal.style.display = 'none'; // esconde o modal sem fazer nada
});

// Para fechar o modal clicando fora da caixa:
window.addEventListener('click', e => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

/*

// Carrega lista ao abrir a página
carregarLocalStorage();

document.getElementById('limparLista').addEventListener('click', () => {
  if (confirm('Deseja realmente limpar toda a lista?')) {
    itens = [];
    atualizarLista();
    salvarLocalStorage();
  }
});*/
