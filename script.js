const inputNome = document.getElementById('nome-tarefa');
const inputDescricao = document.getElementById('descricao-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaTarefas = document.getElementById('lista-tarefas');
const mensagemEl = document.getElementById('mensagem');
const listaVaziaEl = document.getElementById('lista-vazia');

let tarefas = [];

function exibirMensagem(texto, tipo) {
    mensagemEl.textContent = texto;
    mensagemEl.className = `mensagem ${tipo}`;

    setTimeout(() => {
        mensagemEl.classList.add('oculto');
    }, 3000);
}

function renderizarTarefas() {
    listaTarefas.innerHTML = '';

    if (tarefas.length === 0) {
        listaVaziaEl.classList.remove('oculto');
        return;
    }

    listaVaziaEl.classList.add('oculto');

    tarefas.forEach((tarefa, indice) => {
        const li = document.createElement('li');
        li.className = `item-tarefa ${tarefa.concluida ? 'concluida' : ''}`;

        li.innerHTML = `
            <div class="info-tarefa">
                <h3>${tarefa.nome}</h3>
                <p>${tarefa.descricao}</p>
            </div>
            <div class="acoes">
                <button class="btn-concluir" onclick="alternarConclusao(${indice})">
                    ${tarefa.concluida ? 'Desfazer' : 'Concluir'}
                </button>
                <button class="btn-excluir" onclick="excluirTarefa(${indice})">
                    Excluir
                </button>
            </div>
        `;

        listaTarefas.appendChild(li);
    });
}

function adicionarTarefa() {
    const nome = inputNome.value.trim();
    const descricao = inputDescricao.value.trim();

    if (nome === '' || descricao === '') {
        exibirMensagem('Por favor, preencha o nome e a descrição da tarefa.', 'erro');
        return;
    }

    tarefas.push({
        nome: nome,
        descricao: descricao,
        concluida: false
    });

    inputNome.value = '';
    inputDescricao.value = '';
    inputNome.focus();

    renderizarTarefas();
    exibirMensagem('Tarefa adicionada com sucesso!', 'sucesso');
}

function alternarConclusao(indice) {
    tarefas[indice].concluida = !tarefas[indice].concluida;
    renderizarTarefas();
}

function excluirTarefa(indice) {
    tarefas.splice(indice, 1);
    renderizarTarefas();
}

btnAdicionar.addEventListener('click', adicionarTarefa);