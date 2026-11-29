const CHAVE_STORAGE = 'petshop_bella_agendamentos';

const HORARIOS_DISPONIVEIS = ['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];

const SERVICOS = {
    banho: { nome: 'Banho', preco: 40 },
    tosa: { nome: 'Tosa', preco: 60 },
    combo: { nome: 'Banho + Tosa', preco: 90 }
};

function obterAgendamentos() {
    const dados = localStorage.getItem(CHAVE_STORAGE);
    return dados ? JSON.parse(dados) : [];
}

function salvarAgendamentos(lista) {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
}

function adicionarAgendamento(agendamento) {
    const lista = obterAgendamentos();
    agendamento.id = Date.now().toString();
    agendamento.criadoEm = new Date().toISOString();
    lista.push(agendamento);
    salvarAgendamentos(lista);
    return agendamento;
}

function removerAgendamento(id) {
    const lista = obterAgendamentos().filter(a => a.id !== id);
    salvarAgendamentos(lista);
}

function horarioOcupado(data, horario) {
    return obterAgendamentos().some(a => a.data === data && a.horario === horario);
}

function formatarData(dataISO) {
    const partes = dataISO.split('-');
    return partes[2] + '/' + partes[1] + '/' + partes[0];
}
