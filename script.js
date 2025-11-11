const produtos = {
  'Masculino': [
    { id: 1, nome: 'Camiseta Básica', preco: 50, img: 'https://source.unsplash.com/featured/?tshirt,men' },
    { id: 2, nome: 'Jaqueta Jeans', preco: 180, img: 'https://source.unsplash.com/featured/?jacket,men' },
    { id: 3, nome: 'Calça Chino', preco: 140, img: 'https://source.unsplash.com/featured/?pants,men' }
  ],
  'Feminino': [
    { id: 4, nome: 'Vestido Floral', preco: 130, img: 'https://source.unsplash.com/featured/?dress,women' },
    { id: 5, nome: 'Blusa de Seda', preco: 110, img: 'https://source.unsplash.com/featured/?blouse,women' },
    { id: 6, nome: 'Saia Midi', preco: 90, img: 'https://source.unsplash.com/featured/?skirt,women' }
  ],
  'Acessórios': [
    { id: 7, nome: 'Boné Clássico', preco: 40, img: 'https://source.unsplash.com/featured/?cap,accessory' },
    { id: 8, nome: 'Relógio Casual', preco: 200, img: 'https://source.unsplash.com/featured/?watch,accessory' },
    { id: 9, nome: 'Óculos de Sol', preco: 150, img: 'https://source.unsplash.com/featured/?sunglasses,accessory' }
  ]
};

let carrinho = [];
let categoriaAtual = 'Masculino';

function login() {
  const user = document.getElementById('user').value;
  const pass = document.getElementById('pass').value;
  if (user && pass) {
    document.getElementById('login').classList.add('hidden');
    document.getElementById('loja').classList.remove('hidden');
    mostrarCategorias();
    mostrarProdutos('Masculino');
  } else {
    alert('Preencha usuário e senha!');
  }
}

function logout() {
  document.getElementById('login').classList.remove('hidden');
  document.getElementById('loja').classList.add('hidden');
  carrinho = [];
  atualizarCarrinho();
}

function mostrarCategorias() {
  const nav = document.getElementById('categorias');
  nav.innerHTML = '';
  for (let cat in produtos) {
    const btn = document.createElement('button');
    btn.textContent = cat;
    btn.onclick = () => mostrarProdutos(cat);
    if (cat === categoriaAtual) btn.classList.add('active');
    nav.appendChild(btn);
  }
}

function mostrarProdutos(categoria) {
  categoriaAtual = categoria;
  mostrarCategorias();
  const div = document.getElementById('produtos');
  div.innerHTML = '';
  produtos[categoria].forEach(p => {
    const card = document.createElement('div');
    card.className = 'produto';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nome}">
      <div class="produto-info">
        <h4>${p.nome}</h4>
        <p>R$ ${p.preco}</p>
        <button class="btn" onclick="adicionar(${p.id}, '${categoria}')">Adicionar</button>
      </div>
    `;
    div.appendChild(card);
  });
}

function adicionar(id, categoria) {
  const produto = produtos[categoria].find(p => p.id === id);
  carrinho.push(produto);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById('carrinho');
  lista.innerHTML = '';
  carrinho.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.nome} - R$ ${p.preco}`;
    lista.appendChild(li);
  });
}

function finalizarCompra() {
  if (carrinho.length === 0) return alert('Carrinho vazio!');
  alert('Compra fictícia finalizada com sucesso!');
  carrinho = [];
  atualizarCarrinho();
}
