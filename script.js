function obterTarefas() {
    return JSON.parse(localStorage.getItem("tarefas") || "[]");
}

function salvarTarefas(tarefas) {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function formatarData(dataIso) {
    const data = new Date(dataIso);

    const dia = String(data.getDate()).padStart(2, "0");
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const ano = data.getFullYear();

    const hora = String(data.getHours()).padStart(2, "0");
    const minuto = String(data.getMinutes()).padStart(2, "0");

    return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}

function cadastrarTarefa(event) {
    event.preventDefault();

    let prioridade = document.getElementById("prioridade").value;
    let descricao = document.getElementById("descricao").value;
    let local = document.getElementById("local").value;
    let recursos = document.getElementById("recursos").value;
    let data = document.getElementById("data").value;
    let matricula = document.getElementById("matricula").value;

    if (!["Baixa", "Normal", "Urgente"].includes(prioridade)) {
        alert("Prioridade inválida!");
        return;
    }

    if (!descricao || !local || !data || !matricula) {
        alert("Preencha todos os campos!");
        return;
    }

    let recursosLista =
        recursos.length > 0 ? recursos.split(",").map(r => r.trim()) : [];

    let novaTarefa = {
        prioridade,
        descricao,
        local,
        recursosNecessarios: recursosLista,
        dataLimite: data,
        matricula
    };

    let tarefas = obterTarefas();
    tarefas.push(novaTarefa);
    salvarTarefas(tarefas);

    alert("Tarefa cadastrada com sucesso!");
    window.location.href = "index.html";
}

function carregarTarefas() {
    let tarefas = obterTarefas();
    let divLista = document.getElementById("lista");

    if (tarefas.length === 0) {
        divLista.innerHTML = "<p>Nenhuma tarefa cadastrada</p>";
        return;
    }

    let tabela = `
        <table border="4">
            <tr>
                <th>Prioridade</th>
                <th>Descrição</th>
                <th>Local</th>
                <th>Recursos</th>
                <th>Data limite</th>
                <th>Matrícula</th>
            </tr>
    `;

    tarefas.forEach(t => {
        let cor = t.prioridade === "Urgente" ? "class='urgente'" : "";

        tabela += `
        <tr ${cor}>
            <td>${t.prioridade}</td>
            <td>${t.descricao}</td>
            <td>${t.local}</td>
            <td>${t.recursosNecessarios.join(", ")}</td>
            <td>${formatarData(t.dataLimite)}</td>
            <td>${t.matricula}</td>
        </tr>`;
    });

    tabela += "</table>";

    divLista.innerHTML = tabela;
}
