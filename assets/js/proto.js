/* Hora do Remédio — protótipo navegável */
(function () {
  const { icon, toast, tema, texto } = window.HR;
  const raiz = document.getElementById('telas');
  const area = document.getElementById('toasts');
  const avisar = (m, o = {}) => toast(m, { area, ...o });

  const inicial = () => ({
    remedios: [
      { id: 1, nome: 'Losartana 50 mg', dose: '1 comprimido depois do café', hora: '08:00', estado: 'agora' },
      { id: 2, nome: 'Metformina 850 mg', dose: '1 comprimido com o almoço', hora: '12:30', estado: 'pendente' },
      { id: 3, nome: 'Sinvastatina 20 mg', dose: '1 comprimido antes de dormir', hora: '21:00', estado: 'pendente' },
    ],
    esp: 'Cardiologia', dia: 'Quinta-feira, 23 de outubro', diaCurto: 'quinta', hora: '9h30', avisarCarla: true, marcada: false,
    familia: { remedios: true, consultas: true, esquecer: true },
  });
  let S = inicial();
  const pilha = []; let atual = null;

  const status = () => `<div class="hr-statusbar" aria-hidden="true"><span>9:41</span><span><i style="width:18px"></i><i style="width:16px"></i><i style="width:26px"></i></span></div>`;
  const tabbar = (ativa) => `<nav class="hr-tabbar" aria-label="Menu principal">${[['hoje', 'Hoje', 'casa'], ['remedios', 'Remédios', 'remédio'], ['consultas', 'Consultas', 'calendário'], ['familia', 'Família', 'família']].map(([k, n, i]) => `<button class="hr-tab" data-ir="${k}" data-modo="tab" ${k === ativa ? 'aria-current="page"' : ''}><span class="hr-tab__ind">${icon(i)}</span>${n}</button>`).join('')}</nav>`;
  const topoInicio = (sub, titulo) => `<div class="hr-header"><span class="hr-grupo"><span class="t-corpo-p hr-sec">${sub}</span><h1 class="t-h1" tabindex="-1">${titulo}</h1></span><button class="hr-icon-btn" data-ir="tamanho" aria-label="Tamanho do texto">T</button></div>`;
  const topoVoltar = (titulo) => `<div class="hr-header hr-header--voltar"><button class="hr-link" data-acao="voltar">${icon('voltar')}Voltar</button><span class="t-corpo-forte">${titulo}</span></div>`;
  const passos = (n) => `<div class="hr-passos"><span class="t-legenda-forte hr-sec">Passo ${n} de 3</span><span class="hr-passos__barras">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'is-on' : ''}"></i>`).join('')}</span></div>`;

  const cartaoRemedio = (r) => {
    const sel = { tomado: `<span class="hr-selo hr-selo--sucesso">${icon('check', 20)}Tomado às ${r.tomadoAs || '08:05'}</span>`, pulado: `<span class="hr-selo hr-selo--neutro">${icon('pular', 20)}Pulado</span>` }[r.estado] || '';
    const acoes = r.estado === 'agora' ? `<button class="hr-btn hr-btn--bloco" data-acao="tomar" data-id="${r.id}">${icon('check')}<span>Já tomei</span></button><div class="hr-remedio__acoes"><button class="hr-btn hr-btn--texto" data-acao="adiar" data-id="${r.id}">Adiar 15 min</button><button class="hr-btn hr-btn--texto" data-acao="pular" data-id="${r.id}">Pular</button></div>` : '';
    return `<article class="hr-remedio hr-remedio--${r.estado}"><div class="hr-remedio__topo"><span class="hr-bolha">${icon('remédio')}</span><span class="hr-grupo"><span class="hr-remedio__nome">${r.nome}</span><span class="hr-remedio__dose">${r.dose}</span></span><span class="hr-remedio__hora">${r.hora}</span></div>${acoes}${sel}</article>`;
  };
  const cartaoConsulta = () => `<button class="hr-consulta" data-ir="consultas" data-modo="tab" style="text-align:left;cursor:pointer;font:inherit"><span class="hr-linha"><span class="hr-data"><b>QUI</b><span>23</span></span><span class="hr-grupo"><span class="t-corpo-g-forte">${S.esp}</span><span class="t-corpo-p hr-sec">Dra. Helena Prado · ${S.hora}</span></span></span><span class="hr-consulta__local">${icon('local', 20)}Clínica Bem Viver · Rua Tupi, 120</span></button>`;

  const T = {};
  T.tamanho = () => {
    const t = document.documentElement.getAttribute('data-texto');
    const ac = document.documentElement.getAttribute('data-theme') === 'alto-contraste';
    const opc = (k, n, px, on) => `<button class="hr-tamanho" role="radio" aria-checked="${on}" data-acao="tamanho" data-t="${k}"><b style="font-size:${px}px;line-height:1">Aa</b><span>${n}</span></button>`;
    return `${status()}<div class="tela__rolagem"><div class="tela__corpo" style="padding-top:16px">
      <span class="hr-logo">hora do remédio</span>
      <h1 class="t-h1" tabindex="-1">Como fica melhor para você ler?</h1>
      <div class="tamanhos" role="radiogroup" aria-label="Tamanho do texto">${opc('padrao', 'Padrão', 20, t === 'padrao')}${opc('ampliado', 'Grande', 28, t === 'ampliado')}${opc('maior', 'Muito grande', 36, t === 'maior')}</div>
      <div class="hr-card"><span class="t-legenda hr-sec">Prévia</span><span class="hr-grupo" style="gap:8px"><span class="t-h2">Losartana 50 mg</span><span class="t-corpo-g">Tomar 1 comprimido depois do café.</span></span></div>
      <div class="hr-card"><div class="hr-linha" style="align-items:center"><span class="hr-bolha">${icon('contraste')}</span><span class="t-corpo-forte" style="flex:1">Cores de alto contraste</span><button class="hr-switch" role="switch" aria-checked="${ac}" aria-label="Cores de alto contraste" data-acao="contraste"></button></div></div>
    </div></div>
    <div class="tela__rodape"><button class="hr-btn hr-btn--bloco" data-ir="hoje" data-modo="tab">Continuar</button></div>`;
  };

  T.hoje = () => {
    const agora = S.remedios.filter((r) => r.estado === 'agora' || (r.id === 1 && r.estado !== 'pendente'));
    const tarde = S.remedios.filter((r) => !agora.includes(r));
    return `${status()}<div class="tela__rolagem">${topoInicio('Terça, 14 de outubro', 'Bom dia, Lúcia')}<div class="tela__corpo">
      ${agora.length ? `<section class="secao-app"><h2>Agora</h2>${agora.map(cartaoRemedio).join('')}</section>` : ''}
      <section class="secao-app"><h2>Mais tarde hoje</h2>${tarde.map(cartaoRemedio).join('')}</section>
      <section class="secao-app"><h2>Próxima consulta</h2>${cartaoConsulta()}</section>
    </div></div>${tabbar('hoje')}`;
  };

  T.remedios = () => `${status()}<div class="tela__rolagem">${topoInicio('3 remédios', 'Remédios')}<div class="tela__corpo">
      <div class="secao-app">${S.remedios.map((r) => `<div class="hr-card"><div class="hr-linha"><span class="hr-bolha">${icon('remédio')}</span><span class="hr-grupo"><span class="t-corpo-g-forte">${r.nome}</span><span class="t-corpo-p hr-sec">${r.dose}</span></span><span class="t-h3 t-hora">${r.hora}</span></div></div>`).join('')}</div>
      <button class="hr-btn hr-btn--secundario hr-btn--bloco" data-acao="novo-remedio">${icon('mais')}<span>Adicionar remédio</span></button>
    </div></div>${tabbar('remedios')}`;

  T.consultas = () => `${status()}<div class="tela__rolagem">${topoInicio(S.marcada ? '1 marcada' : 'Nenhuma marcada', 'Consultas')}<div class="tela__corpo">
      ${S.marcada ? `<section class="secao-app"><h2>Próxima</h2>${cartaoConsulta()}</section>` : '<p class="vazio t-corpo">Nenhuma consulta marcada.</p>'}
      <button class="hr-btn hr-btn--bloco" data-ir="especialidade">${icon('mais')}<span>Marcar consulta</span></button>
    </div></div>${tabbar('consultas')}`;

  T.especialidade = () => {
    const OPS = [['estetoscópio', 'Clínico geral', 'Rotina e check-up'], ['coração', 'Cardiologia', 'Coração e pressão'], ['remédio', 'Endocrinologia', 'Diabetes e tireoide'], ['olho', 'Oftalmologia', 'Olhos e visão'], ['pessoa', 'Ortopedia', 'Ossos e articulações']];
    return `${status()}${topoVoltar('Marcar consulta')}<div class="tela__rolagem"><div class="tela__corpo">${passos(1)}
      <h1 class="t-h1" tabindex="-1">Com que tipo de médico?</h1>
      <div class="secao-app" role="radiogroup" aria-label="Especialidade">${OPS.map(([i, t, d]) => `<button class="hr-opcao" role="radio" aria-checked="${S.esp === t}" data-acao="esp" data-v="${t}"><span class="hr-bolha">${icon(i)}</span><span class="hr-grupo"><span class="hr-opcao__titulo">${t}</span><span class="hr-opcao__desc">${d}</span></span>${icon('check', 24, 'hr-opcao__marca')}</button>`).join('')}</div>
    </div></div><div class="tela__rodape"><button class="hr-btn hr-btn--bloco" data-ir="horario">Escolher ${S.esp}</button></div>`;
  };

  T.horario = () => {
    const DIAS = [['Quinta-feira, 23 de outubro', 'quinta', [['8:00', 1], ['9h30', 0], ['11:00', 0]]], ['Sexta-feira, 24 de outubro', 'sexta', [['8:30', 0], ['10:00', 1], ['14:00', 0]]], ['Segunda-feira, 27 de outubro', 'segunda', [['9:00', 0], ['13:30', 0], ['15:00', 0]]]];
    return `${status()}${topoVoltar('Marcar consulta')}<div class="tela__rolagem"><div class="tela__corpo">${passos(2)}
      <h1 class="t-h1" tabindex="-1">Quando fica bom para você?</h1>
      <div class="dias">${DIAS.map(([d, curto, hs]) => `<div class="dia"><h3>${d}</h3><div class="grade" role="group" aria-label="${d}">${hs.map(([h, oc]) => { const on = S.dia === d && S.hora === h; return `<button class="hr-horario" aria-pressed="${on}" ${oc ? `disabled aria-label="${h}, ocupado"` : ''} data-acao="horario" data-d="${d}" data-c="${curto}" data-h="${h}">${on ? icon('check', 20) : ''}${h.replace('h', ':')}</button>`; }).join('')}</div></div>`).join('')}</div>
    </div></div><div class="tela__rodape"><button class="hr-btn hr-btn--bloco" data-ir="confirmar">Continuar com ${S.diaCurto}, ${S.hora}</button></div>`;
  };

  T.confirmar = () => `${status()}${topoVoltar('Marcar consulta')}<div class="tela__rolagem"><div class="tela__corpo">${passos(3)}
      <h1 class="t-h1" tabindex="-1">Confere se está tudo certo</h1>
      <div class="lista-linhas">
        <div class="hr-linha"><span class="hr-bolha">${icon('estetoscópio')}</span><span class="hr-grupo"><span class="t-corpo-g-forte">${S.esp}</span><span class="t-corpo-p hr-sec">Dra. Helena Prado</span></span><button class="hr-btn hr-btn--texto" data-ir="especialidade" data-modo="esq">Mudar</button></div>
        <div class="hr-linha"><span class="hr-bolha">${icon('calendário')}</span><span class="hr-grupo"><span class="t-corpo-g-forte">${S.dia}</span><span class="t-corpo-p hr-sec">às ${S.hora} · chegue 15 min antes</span></span><button class="hr-btn hr-btn--texto" data-ir="horario" data-modo="esq">Mudar</button></div>
        <div class="hr-linha"><span class="hr-bolha">${icon('local')}</span><span class="hr-grupo"><span class="t-corpo-g-forte">Clínica Bem Viver</span><span class="t-corpo-p hr-sec">Rua Tupi, 120 · Vila Mathias</span></span></div>
      </div>
      <div class="hr-card"><div class="hr-linha" style="align-items:center"><span class="hr-grupo"><span class="t-corpo-forte">Avisar a Carla</span><span class="t-corpo-p hr-sec">Por mensagem</span></span><button class="hr-switch" role="switch" aria-checked="${S.avisarCarla}" aria-label="Avisar a Carla" data-acao="carla"></button></div></div>
    </div></div><div class="tela__rodape"><button class="hr-btn hr-btn--bloco" data-acao="marcar">Marcar consulta de ${S.diaCurto}, ${S.hora}</button></div>`;

  T.marcada = () => `${status()}<div class="tela__rolagem"><div class="tela__corpo">
      <div class="sucesso-topo"><span class="selo-ok">${icon('check', 48)}</span><h1 class="t-h1" tabindex="-1">Consulta marcada</h1><p class="t-corpo-g hr-sec">${S.dia}, às ${S.hora}.</p></div>
      ${S.avisarCarla ? `<div class="hr-aviso hr-aviso--sucesso">${icon('sucesso')}<div><b class="hr-aviso__titulo">Carla foi avisada</b></div></div>` : ''}
      ${cartaoConsulta()}
    </div></div><div class="tela__rodape"><button class="hr-btn hr-btn--bloco" data-acao="inicio">Voltar para o início</button><button class="hr-btn hr-btn--secundario hr-btn--bloco" data-acao="rota">${icon('local')}<span>Ver como chegar</span></button></div>`;

  T.familia = () => {
    const sw = (k, t, d) => `<div class="hr-card"><div class="hr-linha" style="align-items:center"><span class="hr-grupo"><span class="t-corpo-forte">${t}</span><span class="t-corpo-p hr-sec">${d}</span></span><button class="hr-switch" role="switch" aria-checked="${S.familia[k]}" aria-label="${t}" data-acao="fam" data-k="${k}"></button></div></div>`;
    return `${status()}<div class="tela__rolagem">${topoInicio('Quem acompanha você', 'Família')}<div class="tela__corpo">
      <div class="hr-card"><div class="hr-linha" style="align-items:center"><span class="hr-avatar">C</span><span class="hr-grupo"><span class="t-h3">Carla</span><span class="t-corpo-p hr-sec">Filha</span></span><button class="hr-icon-btn" data-acao="ligar" aria-label="Ligar para a Carla">${icon('telefone')}</button></div>
        <span class="hr-selo hr-selo--sucesso" style="white-space:normal">${icon('check', 20)}Viu hoje: Losartana tomada</span></div>
      <section class="secao-app"><h2>O que a Carla pode ver</h2>${sw('remedios', 'Remédios do dia', 'Tomado, atrasado ou pulado')}${sw('consultas', 'Consultas', 'Data, hora e endereço')}${sw('esquecer', 'Avisar se eu esquecer', 'Depois de 30 minutos')}</section>
    </div></div>${tabbar('familia')}`;
  };

  const ROTEIRO = [['tamanho', 'Tamanho do texto'], ['hoje', 'Hoje'], ['especialidade', 'Consulta: especialidade'], ['horario', 'Consulta: dia e hora'], ['confirmar', 'Consulta: confirmar'], ['familia', 'Família']];

  function render(nome, modo = 'dir') {
    if (!T[nome]) nome = 'tamanho';
    const y = modo === 'none' && raiz.querySelector('.tela__rolagem') ? raiz.querySelector('.tela__rolagem').scrollTop : 0;
    const el = document.createElement('section');
    el.className = 'tela ' + ({ tab: 'entra-fade', esq: 'entra-esq', none: '' }[modo] ?? 'entra-dir');
    el.setAttribute('aria-label', (ROTEIRO.find((r) => r[0] === nome) || [, nome])[1]);
    el.innerHTML = T[nome]();
    raiz.replaceChildren(el); atual = nome;
    if (modo === 'none') { const r = el.querySelector('.tela__rolagem'); if (r) r.scrollTop = y; }
    try { if (location.hash.slice(1) !== nome) history.replaceState(null, '', '#' + nome); } catch (e) { /* iframe */ }
    document.querySelectorAll('#roteiro button').forEach((b) => { if (b.dataset.ir === nome) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    const h = el.querySelector('h1[tabindex]'); if (h && modo !== 'none') h.focus({ preventScroll: true });
  }
  const ir = (n, modo) => { if (modo === 'tab') pilha.length = 0; else if (atual && modo !== 'esq') pilha.push(atual); render(n, modo || 'dir'); };
  const voltar = () => render(pilha.pop() || 'hoje', 'esq');
  const redesenha = (foco) => { render(atual, 'none'); if (foco) { const n = raiz.querySelector(foco); if (n) n.focus(); } };
  const achar = (id) => S.remedios.find((r) => r.id === Number(id));

  const ACOES = {
    voltar,
    tamanho: (b) => { texto(b.dataset.t); redesenha(`[data-acao="tamanho"][aria-checked="true"]`); },
    contraste: (b) => { const on = b.getAttribute('aria-checked') !== 'true'; tema(on ? 'alto-contraste' : 'claro'); redesenha('[data-acao="contraste"]'); },
    tomar: (b) => { const r = achar(b.dataset.id); const antes = { ...r }; r.estado = 'tomado'; r.tomadoAs = '08:05'; redesenha(); avisar(`${r.nome.split(' ')[0]} marcada como tomada.`, { acao: { rotulo: 'Desfazer', fn: () => { Object.assign(r, antes); redesenha(); } } }); },
    pular: (b) => { const r = achar(b.dataset.id); const antes = { ...r }; r.estado = 'pulado'; redesenha(); avisar(`${r.nome.split(' ')[0]} pulada.`, { tipo: 'info', acao: { rotulo: 'Desfazer', fn: () => { Object.assign(r, antes); redesenha(); } } }); },
    adiar: (b) => { const r = achar(b.dataset.id); const [h, m] = r.hora.split(':').map(Number); const t = h * 60 + m + 15; r.hora = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; redesenha(); avisar(`Lembro de novo às ${r.hora}.`, { tipo: 'info' }); },
    esp: (b) => { S.esp = b.dataset.v; redesenha(`[data-v="${S.esp}"]`); },
    horario: (b) => { S.dia = b.dataset.d; S.diaCurto = b.dataset.c; S.hora = b.dataset.h; redesenha(`[data-h="${S.hora}"][data-d="${S.dia}"]`); },
    carla: () => { S.avisarCarla = !S.avisarCarla; redesenha('[data-acao="carla"]'); },
    marcar: (b) => { if (b.getAttribute('aria-busy') === 'true') return; b.setAttribute('aria-busy', 'true'); b.innerHTML = '<span class="hr-spinner"></span><span>Marcando</span>'; setTimeout(() => { S.marcada = true; pilha.length = 0; render('marcada'); }, 1100); },
    inicio: () => { pilha.length = 0; render('hoje', 'tab'); },
    rota: () => avisar('Abriria o mapa com o endereço.', { tipo: 'info' }),
    'novo-remedio': () => avisar('Aqui entraria a câmera para ler a receita.', { tipo: 'info' }),
    fam: (b) => { S.familia[b.dataset.k] = !S.familia[b.dataset.k]; redesenha(`[data-k="${b.dataset.k}"]`); },
    ligar: () => avisar('Ligando para a Carla…', { tipo: 'info' }),
  };

  raiz.addEventListener('click', (e) => {
    const a = e.target.closest('[data-ir], [data-acao]');
    if (!a || a.disabled) return;
    if (a.dataset.ir) return ir(a.dataset.ir, a.dataset.modo);
    const fn = ACOES[a.dataset.acao]; if (fn) fn(a);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pilha.length) voltar(); });

  const rot = document.getElementById('roteiro');
  rot.innerHTML = ROTEIRO.map(([k, n]) => `<li><button data-ir="${k}">${n}</button></li>`).join('');
  rot.addEventListener('click', (e) => { const b = e.target.closest('[data-ir]'); if (!b) return; pilha.length = 0; if (['horario', 'confirmar'].includes(b.dataset.ir)) pilha.push('especialidade'); render(b.dataset.ir, 'tab'); });
  document.getElementById('recomecar').addEventListener('click', () => { S = inicial(); pilha.length = 0; tema('claro'); texto('padrao'); render('tamanho', 'tab'); });

  function escala() { const k = window.innerWidth <= 440 ? 1 : Math.min(1, (window.innerHeight - 48) / 868, (window.innerWidth - 32) / 414); document.documentElement.style.setProperty('--k', Math.max(0.5, k).toFixed(3)); }
  escala(); window.addEventListener('resize', escala);

  window.HR.iniciar();
  new MutationObserver(() => { if (atual === 'tamanho') redesenha(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-texto', 'data-theme'] });
  window.addEventListener('hashchange', () => { const n = location.hash.slice(1); if (n && n !== atual && T[n]) { pilha.length = 0; render(n, 'tab'); } });
  render(T[location.hash.slice(1)] ? location.hash.slice(1) : 'tamanho', 'none');
})();
