const lista = document.getElementById("lista");

function validarTexto(t) {
  return t && t.length >= 3 && t.length <= 50;
}

function validarNum(n) {
  return n > 0 && n < 120;
}

function validarURL(u) {
  try { new URL(u); return true; } catch { return false; }
}

function criarCard(p) {
  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <img src="${p.thumbnail}" alt="foto">
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <p>Preço: R$${p.price}</p>
    <p>Marca: ${p.brand}</p>
    <p>Categoria: ${p.category}</p>
    <button class="remove-btn">Remover</button>
  `;

  div.querySelector('.remove-btn').onclick = () => div.remove();
  lista.appendChild(div);
}

async function carregarAPI() {
  try {
    const r = await fetch("https://dummyjson.com/products");
    const data = await r.json();
    data.products.forEach(p => criarCard({
      title: p.title,
      description: p.description,
      price: p.price,
      brand: p.brand,
      category: p.category,
      thumbnail: p.thumbnail || 'https://placehold.co/300'
    }));
  } catch (err) {
    console.error('Erro ao carregar produtos:', err);
  }
}

carregarAPI();

document.getElementById("formProd").onsubmit = e => {
  e.preventDefault();

  const t = document.getElementById('title').value.trim();
  const d = document.getElementById('description').value.trim();
  const pr = Number(document.getElementById('price').value);
  const b = document.getElementById('brand').value.trim();
  const c = document.getElementById('category').value.trim();
  const th = document.getElementById('thumbnail').value.trim() || 'https://placehold.co/300';

  if (!validarTexto(t)) return alert("Título inválido!");
  if (!validarTexto(d)) return alert("Descrição inválida!");
  if (!validarNum(pr)) return alert("Preço inválido!");
  if (!validarTexto(b)) return alert("Marca inválida!");
  if (!validarTexto(c)) return alert("Categoria inválida!");
  if (document.getElementById('thumbnail').value && !validarURL(th)) return alert("URL inválida!");

  criarCard({ title: t, description: d, price: pr, brand: b, category: c, thumbnail: th });

  // limpa formulário
  document.getElementById('formProd').reset();
};
