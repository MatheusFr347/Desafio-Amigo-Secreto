// script.js

const friendInput = document.getElementById("friendInput");
const friendList = document.getElementById("friendList");
const resultList = document.getElementById("resultList");

let friends = [];

// Adiciona amigo à lista
function addFriend() {
  const name = friendInput.value.trim();

  if (name == "") {
    alert("Digite um nome válido!");
    return;
  }

  if (friends.includes(name)) {
    alert("Este nome já foi adicionado!");
    return;
  }

  friends.push(name);
  updateFriendList();
  friendInput.value = "";
}

// Atualiza a lista de amigos na tela
function updateFriendList() {
  friendList.innerHTML = "";
  friends.forEach((friend) => {
    const li = document.createElement("li");
    li.textContent = friend;
    friendList.appendChild(li);
  });
}

// Função para sortear amigos
function drawNames() {
  if (friends.length === 0) {
    alert("Adicione pelo menos um amigo para sortear.");
    return;
  }

  // Escolhe um índice aleatório
  const randomIndex = Math.floor(Math.random() * friends.length);
  const sorteado = friends[randomIndex];

  // Mostra o resultado
  resultList.innerHTML = ""; // limpa resultados anteriores
  const li = document.createElement("li");
  li.textContent = `Sorteado: ${sorteado}`;
  resultList.appendChild(li);
}


  // Exibe o resultado
  resultList.innerHTML = "";
  for (let i = 0; i < friends.length; i++) {
    const li = document.createElement("li");
    li.textContent = `${friends[i]} → ${shuffled[i]}`;
    resultList.appendChild(li);
  }

