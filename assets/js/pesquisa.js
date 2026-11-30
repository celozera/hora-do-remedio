/* Hora do Remédio — pesquisa simulada: dados fictícios e gráficos */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pct = (n, d) => Math.round((n / d) * 100);

  /* ---------- Dados ---------- */
  const PESSOAS = [
    { id: 'P1', quem: '81 anos' }, { id: 'P2', quem: '70 anos' }, { id: 'P3', quem: '74 anos' },
    { id: 'P4', quem: '77 anos' }, { id: 'P5', quem: '68 anos' },
    { id: 'C1', quem: 'filho, 52' }, { id: 'C2', quem: 'filha, 47' }, { id: 'C3', quem: 'filha, 39' },
  ];
  const DORES = [
    { dor: 'Esquecer ou repetir dose', quem: ['P1', 'P2', 'P3', 'P4', 'P5', 'C1', 'C2'] },
    { dor: 'Letra pequena, contraste fraco', quem: ['P1', 'P2', 'P3', 'P4', 'P5', 'C1'] },
    { dor: 'Medo de "estragar" o app', quem: ['P1', 'P3', 'P4', 'P5', 'C2'] },
    { dor: 'Muitos passos para marcar consulta', quem: ['P1', 'P2', 'P3', 'C1', 'C3'] },
    { dor: 'Depender de alguém para usar', quem: ['P3', 'P4', 'C2', 'C3'] },
  ];
  const QUESTIONARIO = {
    total: 46,
    perguntas: [
      { p: 'Com que frequência confere se a pessoa tomou o remédio?', r: [['Todo dia', 24], ['Algumas vezes por semana', 14], ['Raramente', 8]] },
      { p: 'Quem marca as consultas?', r: [['Eu', 29], ['A própria pessoa', 11], ['Outra pessoa', 6]] },
      { p: 'O que mais preocupa?', obs: 'Mais de uma resposta por pessoa.', r: [['Dose esquecida', 37], ['Dose repetida', 22], ['Consulta perdida', 19], ['Golpe pelo celular', 15]] },
      { p: 'Usaria um resumo diário do que foi tomado?', r: [['Sim, se a pessoa aprovar', 33], ['Sim', 9], ['Não', 4]] },
    ],
  };
  const NIVEIS = ['Aliviada', 'Tranquila', 'Preocupada', 'Frustrada'];
  const JORNADA = [
    { passo: 'Lembrar do remédio', sente: 'Tranquila', pensa: 'Esse é o da pressão ou o do açúcar?' },
    { passo: 'Tomar e registrar', sente: 'Aliviada', pensa: 'Já tomei hoje? Acho que sim…' },
    { passo: 'Perceber que precisa de consulta', sente: 'Preocupada', pensa: 'Melhor ver o médico, mas que trabalheira.' },
    { passo: 'Marcar a consulta', sente: 'Frustrada', pensa: 'Vou pedir para a Carla marcar.' },
    { passo: 'Ir à consulta', sente: 'Aliviada', pensa: 'Ainda bem que ela pôde vir.' },
  ];
  const TAREFAS = [
    ['Marcar o remédio das 8h como tomado', 4, 5],
    ['Marcar uma consulta de cardiologia na quinta', 2, 4],
    ['Aumentar o tamanho do texto', 3, 5],
    ['Avisar a filha sobre a consulta', 2, 4],
  ];
  const SUS = [61, 84];
  const DECISOES = [
    ['"O celular era do meu neto."', 'P4, 77 anos', 'Aparelhos antigos com a fonte no máximo quebram os apps.', 'Layout aguenta texto 2× maior.'],
    ['"Eu tomo depois do café."', 'P2, 70 anos', 'A rotina é por momento do dia, não por hora.', 'Horário e momento: "08:00 · depois do café".'],
    ['"Se aparece janela, eu fecho."', 'P1, 81 anos', 'Confirmações dão medo de ter feito algo errado.', 'Desfazer em vez de "Tem certeza?".'],
    ['"Será que apertei?"', 'P5, 68 anos', 'Feedback fraco gera toque repetido.', 'Confirmação visível e bloqueio do 2º toque.'],
    ['"Ligo todo dia às 9h."', 'C2, filha, 47', 'Quem cuida quer tranquilidade, não controle.', 'Família vê um resumo, se a pessoa permitir.'],
    ['"Marcar consulta é no telefone."', 'P3, 74 anos', 'Agendar em apps pede de 9 a 14 toques.', '3 passos, horários em lista, sem calendário.'],
  ];

  const tabela = (cab, linhas) => '<details class="dados"><summary>Ver os dados em tabela</summary><div class="rolagem"><table><thead><tr>' +
    cab.map((c) => `<th scope="col">${esc(c)}</th>`).join('') + '</tr></thead><tbody>' +
    linhas.map((l) => '<tr>' + l.map((c) => `<td>${esc(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div></details>';

  /* ---------- Matriz de dores ---------- */
  const n = PESSOAS.length;
  $('#matriz').innerHTML =
    '<div class="rolagem"><table class="matriz-dores"><caption class="sr">Dores citadas por participante</caption><thead><tr><th scope="col"></th>' +
    PESSOAS.map((p, i) => `<th scope="col"${i === 5 ? ' class="sep"' : ''}>${p.id}<small>${esc(p.quem)}</small></th>`).join('') +
    '<th scope="col" class="total">Total</th></tr></thead><tbody>' +
    DORES.map((d) => `<tr><th scope="row">${esc(d.dor)}</th>` +
      PESSOAS.map((p, i) => {
        const sim = d.quem.includes(p.id);
        return `<td${i === 5 ? ' class="sep"' : ''}><span class="ponto${sim ? ' sim' : ''}" role="img" aria-label="${p.id} ${sim ? 'citou' : 'não citou'}" tabindex="0" data-dica="<b>${p.id}, ${esc(p.quem)}</b>${sim ? 'Citou' : 'Não citou'}: ${esc(d.dor.toLowerCase())}"></span></td>`;
      }).join('') +
      `<td class="total"><div><span class="trilho trilho--fino"><i style="--v:${pct(d.quem.length, n)}%"></i></span><span class="valor">${d.quem.length}<span> de ${n}</span></span></div></td></tr>`
    ).join('') + '</tbody></table></div>';

  /* ---------- Questionário ---------- */
  const T = QUESTIONARIO.total;
  $('#questionario').innerHTML = QUESTIONARIO.perguntas.map((q) =>
    `<div class="grafico"><h3>${esc(q.p)}${q.obs ? `<small>${esc(q.obs)}</small>` : ''}</h3><dl class="barras">` +
    q.r.map(([r, v]) => `<dt>${esc(r)}</dt><dd><span class="trilho" tabindex="0" data-dica="<b>${esc(r)}</b>${v} de ${T} cuidadores (${pct(v, T)}%)"><i style="--v:${pct(v, T)}%"></i></span><span class="valor">${pct(v, T)}%<span> · ${v}</span></span></dd>`).join('') +
    '</dl>' + tabela(['Resposta', 'Pessoas', '%'], q.r.map(([r, v]) => [r, v, pct(v, T) + '%'])) + '</div>'
  ).join('');

  /* ---------- Jornada ---------- */
  const xs = JORNADA.map((_, i) => 10 + i * 20);
  const ys = JORNADA.map((j) => 32 + NIVEIS.indexOf(j.sente) * 64);
  const pior = ys.indexOf(Math.max(...ys));
  $('#jornada').innerHTML =
    '<div class="rolagem"><div class="jornada"><div class="niveis" aria-hidden="true">' + NIVEIS.map((nv) => `<span>${nv}</span>`).join('') + '</div>' +
    '<div class="plano"><svg viewBox="0 0 100 256" preserveAspectRatio="none" aria-hidden="true"><polyline points="' +
    xs.map((x, i) => `${x},${ys[i]}`).join(' ') + '"/></svg>' +
    JORNADA.map((j, i) => `<button type="button" class="marco${i === pior ? ' baixo' : ''}" style="left:${xs[i]}%;top:${ys[i]}px" aria-label="${i + 1}. ${esc(j.passo)}: ${j.sente}. ${esc(j.pensa)}" data-dica="<b>${i + 1}. ${esc(j.passo)} · ${j.sente}</b>&quot;${esc(j.pensa)}&quot;"></button>`).join('') +
    '</div><ol class="passos-j" aria-hidden="true">' + JORNADA.map((j, i) => `<li><b>${i + 1}</b><span>${esc(j.passo)}</span></li>`).join('') + '</ol></div></div>' +
    tabela(['Etapa', 'Sente', 'Pensa'], JORNADA.map((j, i) => [`${i + 1}. ${j.passo}`, j.sente, j.pensa]));

  /* ---------- Teste de usabilidade ---------- */
  $('#tarefas').innerHTML = TAREFAS.map(([t, a, b]) =>
    `<div class="tarefa"><b>${esc(t)}</b><dl class="barras">` +
    [['1ª rodada', a, 'ctx'], ['2ª rodada', b, '']].map(([r, v, c]) =>
      `<dt>${r}</dt><dd><span class="trilho ${c}" tabindex="0" data-dica="<b>${r}</b>${v} de 5 pessoas concluíram"><i style="--v:${pct(v, 5)}%"></i></span><span class="valor">${pct(v, 5)}%</span></dd>`).join('') +
    '</dl></div>').join('') +
    tabela(['Tarefa', '1ª rodada', '2ª rodada'], TAREFAS.map(([t, a, b]) => [t, `${a} de 5`, `${b} de 5`]));

  $('#sus').innerHTML =
    '<div class="escala"><div class="linha"></div><div class="ref" style="left:68%"><span>média 68</span></div>' +
    SUS.map((v, i) => `<div class="nota-sus${i ? '' : ' ctx'}" style="left:${v}%" tabindex="0" data-dica="<b>${i + 1}ª rodada</b>SUS ${v}"><em>${i + 1}ª · ${v}</em><i></i></div>`).join('') +
    '</div><div class="extremos" aria-hidden="true"><span>0</span><span>100</span></div>';

  /* ---------- Do dado à decisão ---------- */
  $('#decisoes').innerHTML = '<thead><tr><th scope="col">Fala</th><th scope="col">Achado</th><th scope="col">Decisão</th></tr></thead><tbody>' +
    DECISOES.map(([f, q, a, d]) => `<tr><td>${esc(f)}<small>${esc(q)} · participante fictício</small></td><td>${esc(a)}</td><td>${esc(d)}</td></tr>`).join('') + '</tbody>';

  /* ---------- Dica ---------- */
  const dica = document.createElement('div');
  dica.className = 'dica'; dica.setAttribute('aria-hidden', 'true');
  document.body.appendChild(dica);
  const mostrar = (el) => {
    dica.innerHTML = el.dataset.dica;
    const r = el.getBoundingClientRect();
    dica.classList.add('on');
    const w = dica.offsetWidth, h = dica.offsetHeight;
    let x = r.left + r.width / 2 - w / 2, y = r.top - h - 12;
    if (y < 8) y = r.bottom + 12;
    dica.style.left = Math.max(8, Math.min(x, innerWidth - w - 8)) + 'px';
    dica.style.top = y + 'px';
  };
  const esconder = () => dica.classList.remove('on');
  document.addEventListener('pointerover', (e) => { const el = e.target.closest('[data-dica]'); el ? mostrar(el) : esconder(); });
  document.addEventListener('focusin', (e) => { const el = e.target.closest('[data-dica]'); el ? mostrar(el) : esconder(); });
  document.addEventListener('focusout', esconder);
  addEventListener('scroll', esconder, { passive: true });
})();
