const lista = document.getElementById("lista");

const emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

function validarTexto(t) {
  return t && t.length >= 3 && t.length <= 50;
}

function validarNum(n) {
  return n > 0 && n < 120;
}

function validarURL(u) {
  try { new URL(u); return true; } catch { return false; }
}

function criarCard(u) {
  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <img src="${u.image}" alt="foto">
    <h3>${u.firstName} ${u.lastName}</h3>
    <p>${u.email}</p>
    <p>Idade: ${u.age}</p>
    <button class="remove-btn">Remover</button>
  `;

  div.querySelector('.remove-btn').onclick = () => div.remove();
  lista.appendChild(div);
}

async function carregarAPI() {
  try {
    const r = await fetch("https://dummyjson.com/users");
    const data = await r.json();
    data.users.forEach(u => criarCard({
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      age: u.age,
      image: u.image || 'https://placehold.co/300'
    }));
  } catch (err) {
    console.error('Erro ao carregar usuários:', err);
  }
}

carregarAPI();

document.getElementById("formUser").onsubmit = e => {
  e.preventDefault();

  const fn = document.getElementById('firstName').value.trim();
  const ln = document.getElementById('lastName').value.trim();
  const em = document.getElementById('email').value.trim();
  const ag = Number(document.getElementById('age').value);
  const img = document.getElementById('image').value.trim() || 'https://placehold.co/300';

  if (!validarTexto(fn)) return alert("Nome inválido!");
  if (!validarTexto(ln)) return alert("Sobrenome inválido!");
  if (!emailRegex.test(em)) return alert("Email inválido!");
  if (!validarNum(ag)) return alert("Idade inválida!");
  if (document.getElementById('image').value && !validarURL(img)) return alert("URL inválida!");

  criarCard({ firstName: fn, lastName: ln, email: em, age: ag, image: img });

  // limpa formulário
  document.getElementById('formUser').reset();
};
