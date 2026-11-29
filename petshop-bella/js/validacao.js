document.addEventListener('DOMContentLoaded', function() {
  var campoTel = document.getElementById('telefone');
  if (campoTel) {
    campoTel.addEventListener('input', function(e) {
      var v = e.target.value.replace(/[^0-9]/g, '');
      if (v.length > 11) v = v.slice(0, 11);
      if (v.length > 6) {
        v = '(' + v.slice(0,2) + ') ' + v.slice(2,7) + '-' + v.slice(7);
      } else if (v.length > 2) {
        v = '(' + v.slice(0,2) + ') ' + v.slice(2);
      } else if (v.length > 0) {
        v = '(' + v;
      }
      e.target.value = v;
    });
  }
});

document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('formAgendamento');
  if (!form) return;
  var campoData = document.getElementById('data');
  var hoje = new Date().toISOString().split('T')[0];
  campoData.min = hoje;
  campoData.addEventListener('change', function() {
    atualizarHorarios(campoData.value);
  });
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (validarFormulario()) {
      var dados = coletarDados();
      adicionarAgendamento(dados);
      mostrarToast('Agendamento realizado com sucesso!');
      setTimeout(function() {
        window.location.href = 'meus-agendamentos.html';
      }, 1200);
    }
  });
});

function atualizarHorarios(dataSelecionada) {
  var campoHorario = document.getElementById('horario');
  campoHorario.innerHTML = '<option value="">Selecione um horario</option>';
  if (!dataSelecionada) return;
  HORARIOS_DISPONIVEIS.forEach(function(h) {
    var ocupado = horarioOcupado(dataSelecionada, h);
    var opt = document.createElement('option');
    opt.value = h;
    opt.textContent = h + (ocupado ? ' - indisponivel' : '');
    opt.disabled = ocupado;
    campoHorario.appendChild(opt);
  });
}

function validarFormulario() {
  var valido = true;
  var campos = [
    { id: 'nomeTutor', mensagem: 'Informe seu nome completo' },
    { id: 'telefone', mensagem: 'Informe um telefone valido', minimo: 14 },
    { id: 'nomePet', mensagem: 'Informe o nome do pet' },
    { id: 'servico', mensagem: 'Selecione o servico' },
    { id: 'data', mensagem: 'Selecione a data' },
    { id: 'horario', mensagem: 'Selecione o horario' }
  ];
  campos.forEach(function(c) {
    var el = document.getElementById(c.id);
    var erro = document.getElementById('erro-' + c.id);
    var valor = el.value.trim();
    if (!valor || (c.minimo && valor.length < c.minimo)) {
      marcarErro(el, erro, c.mensagem);
      valido = false;
    } else {
      limparErro(el, erro);
    }
  });
  return valido;
}

function marcarErro(el, erro, msg) {
  el.classList.add('erro');
  erro.textContent = msg;
  erro.classList.add('visivel');
}

function limparErro(el, erro) {
  el.classList.remove('erro');
  erro.classList.remove('visivel');
}

function coletarDados() {
  return {
    nomeTutor: document.getElementById('nomeTutor').value.trim(),
    telefone: document.getElementById('telefone').value.trim(),
    nomePet: document.getElementById('nomePet').value.trim(),
    raca: document.getElementById('raca').value.trim(),
    porte: document.getElementById('porte').value,
    servico: document.getElementById('servico').value,
    data: document.getElementById('data').value,
    horario: document.getElementById('horario').value,
    observacoes: document.getElementById('observacoes').value.trim()
  };
}
