// Lista para armazenar os nomes dos amigos
let listaDeAmigos = [];

// Função para limpar o campo de input
function limparCampo() {
    const input = document.getElementById("amigo");
    input.value = "";
}

// Função para adicionar um amigo à lista
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Por favor, insira um nome válido!");
        return;
    }

    // Verificar se o nome já existe na lista
    if (listaDeAmigos.includes(nome)) {
        alert("Esse nome já foi adicionado!");
        limparCampo();
        return;
    }

    listaDeAmigos.push(nome);
    atualizarLista();
    limparCampo();
}

// Função para atualizar a lista exibida no HTML
function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpa a lista antes de atualizar

    for (let i = 0; i < listaDeAmigos.length; i++) {
        const item = document.createElement("li");
        item.textContent = listaDeAmigos[i];
        lista.appendChild(item);
    }
}

// Função para sortear um amigo aleatoriamente
function sortearAmigo() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // limpa o resultado anterior

    if (listaDeAmigos.length === 0) {
        alert("Adicione pelo menos um nome para realizar o sorteio!");
        return;
    }

    if (listaDeAmigos.length < 3) {
        alert("Adicione pelo menos 3 amigos para realizar o sorteio!");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
    const amigoSorteado = listaDeAmigos[indiceAleatorio];

    const item = document.createElement("li");
    item.innerHTML = `<strong>Amigo sorteado:</strong> ${amigoSorteado}`;
    resultado.appendChild(item);
}
// Função para reiniciar o jogo
function reiniciarJogo() {
    listaDeAmigos = []; // esvazia o array
    document.getElementById("listaAmigos").innerHTML = ""; // limpa a lista de amigos
    document.getElementById("resultado").innerHTML = "";   // limpa o resultado do sorteio
    alert("Jogo reiniciado! Você pode começar de novo.");
}