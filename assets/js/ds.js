/* Hora do Remédio — demonstrações do design system */
(function () {
  const { icon, toast } = window.HR;
  const $ = (s) => document.querySelector(s);

  /* Cor */
  const AMOSTRAS = [['tinta', '--hr-neutro-tinta'], ['cinza', '--hr-neutro-cinza'], ['pedra', '--hr-neutro-pedra'], ['pétala', '--hr-neutro-petala'], ['névoa', '--hr-neutro-nevoa'], ['verde', '--hr-marca-verde'], ['vermelho', '--hr-marca-vermelho']];
  $('#amostras').innerHTML = AMOSTRAS.map(([n, v]) => `<span class="amostra"><i style="--c:var(${v})"></i>${n}</span>`).join('');
  const TEMAS = [['claro', 'Claro'], ['escuro', 'Escuro'], ['alto-contraste', 'Alto contraste']];
  $('#temas').innerHTML = TEMAS.map(([k, n]) => `<div class="tema-cartao" data-theme="${k}"><span class="rotulo">${n}</span>
    <span class="hr-grupo"><span class="t-corpo-g-forte">Losartana 50 mg</span><span class="t-corpo-p hr-sec">1 comprimido depois do café</span></span>
    <span class="hr-btn hr-btn--bloco">${icon('check')}<span>Já tomei</span></span></div>`).join('');

  /* Tipografia */
  const TIPOS = [['Display', 't-display', 'Fraunces', 'display', 'Bom dia, Lúcia'], ['Título/H1', 't-h1', 'Fraunces', 'h1', 'Consulta marcada'], ['Título/H2', 't-h2', 'Fraunces', 'h2', '08:00'], ['Título/H3', 't-h3', 'Fraunces', 'h3', 'Mais tarde hoje'],
    ['Corpo/G Forte', 't-corpo-g-forte', 'Atkinson Bold', 'corpo-g', 'Losartana 50 mg'], ['Corpo/G', 't-corpo-g', 'Atkinson', 'corpo-g', 'Tomar 1 comprimido depois do café.'], ['Corpo/M', 't-corpo', 'Atkinson', 'corpo', 'Ela recebe a data e o endereço.'], ['Corpo/P', 't-corpo-p', 'Atkinson', 'corpo-p', 'Dra. Helena Prado · 9h30'], ['Rótulo', 't-rotulo', 'Atkinson Bold', 'rotulo', 'Já tomei'], ['Legenda', 't-legenda', 'Atkinson', 'legenda', 'Terça, 14 de outubro']];
  const desenhaTipos = () => {
    const cs = getComputedStyle(document.documentElement);
    $('#tipos').innerHTML = TIPOS.map(([n, c, f, k, ex]) => `<div class="tipo"><span class="meta"><b>${n}</b><span>${f} · ${cs.getPropertyValue('--hr-fs-' + k).trim().replace('px', '')}/${cs.getPropertyValue('--hr-lh-' + k).trim().replace('px', '')}</span></span><span class="${c}">${ex}</span></div>`).join('');
  };

  /* Espaço e forma */
  $('#regua').innerHTML = [4, 8, 16, 24, 32, 48, 64].map((n) => `<div><span>${n}</span><i style="width:${n * 5}px"></i></div>`).join('');
  $('#raios').innerHTML = [['sm', '8'], ['md', '16'], ['lg', '24'], ['2xl', '32'], ['full', 'pílula']].map(([r, l]) => `<div><i style="border-radius:var(--hr-radius-${r});${r === 'full' ? 'width:136px' : ''}"></i>${l}</div>`).join('');

  /* Ícones */
  $('#lista-icones').innerHTML = Object.keys(window.HRIcons.ICONS).map((n) => `<button type="button" data-copia="${n}">${icon(n, 28)}<span>${n}</span></button>`).join('');
  $('#lista-icones').addEventListener('click', async (e) => { const b = e.target.closest('[data-copia]'); if (!b) return; try { await navigator.clipboard.writeText(b.dataset.copia); } catch (er) { /* sem permissão */ } toast(`“${b.dataset.copia}” copiado`, { tipo: 'info' }); });

  /* Botões */
  const ESTILOS = [['Primário', ''], ['Secundário', 'hr-btn--secundario'], ['Texto', 'hr-btn--texto'], ['Perigo', 'hr-btn--perigo']];
  const ESTADOS = [['Padrão', ''], ['Pressionado', 'is-active'], ['Foco', 'is-focus'], ['Desabilitado', 'is-disabled'], ['Carregando', 'load']];
  $('#matriz-botoes').innerHTML = '<span class="cab cab--col"></span>' + ESTILOS.map(([n]) => `<span class="cab cab--col">${n}</span>`).join('') +
    ESTADOS.map(([e, s]) => `<span class="cab cab--lin">${e}</span>` + ESTILOS.map(([, c]) => s === 'load'
      ? `<span class="hr-btn ${c}" aria-busy="true"><span class="hr-spinner"></span><span>Salvando</span></span>`
      : `<span class="hr-btn ${c} ${s}"><span>Marcar</span></span>`).join('')).join('');
  document.querySelectorAll('[data-carrega]').forEach((b) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-busy') === 'true') return;
    const html = b.innerHTML; b.style.minWidth = b.offsetWidth + 'px'; b.setAttribute('aria-busy', 'true'); b.innerHTML = '<span class="hr-spinner"></span><span>Salvando</span>';
    setTimeout(() => { b.innerHTML = html; b.removeAttribute('aria-busy'); b.style.minWidth = ''; toast('Losartana marcada como tomada.', { acao: { rotulo: 'Desfazer', fn: () => toast('Desfeito.', { tipo: 'info' }) } }); }, 1000);
  }));

  /* Campos */
  const CAMPOS = [['Padrão', '', '', 'Com DDD.'], ['Foco', 'is-focus', '', 'Com DDD.'], ['Preenchido', '', '(11) 98765-4321', 'Com DDD.'], ['Erro', 'is-erro', '(11) 9876', 'Faltam 5 números.'], ['Desabilitado', 'is-disabled', '', 'Peça para a Carla liberar.']];
  $('#campos').innerHTML = CAMPOS.map(([n, c, v, a], i) => `<div class="celula"><span class="rotulo">${n}</span><div class="hr-campo ${c}"><label class="hr-campo__rotulo" for="c${i}">Celular</label><div class="hr-campo__caixa"><input class="hr-campo__input" id="c${i}" value="${v}" placeholder="(11) 98765-4321" tabindex="-1" ${c === 'is-disabled' ? 'disabled' : ''}></div><span class="hr-campo__ajuda">${c === 'is-erro' ? icon('alerta', 20) : ''}${a}</span></div></div>`).join('');
  const tel = $('#tel'), campo = $('#campo-tel'), ajuda = $('#tel-ajuda');
  tel.addEventListener('input', () => {
    const d = tel.value.replace(/\D/g, '').slice(0, 11);
    tel.value = d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}${d.length > 7 ? '-' + d.slice(7) : ''}` : d;
    campo.classList.remove('is-erro'); ajuda.textContent = 'Com DDD.';
  });
  tel.addEventListener('blur', () => { const n = tel.value.replace(/\D/g, '').length; if (n && n < 11) { campo.classList.add('is-erro'); ajuda.innerHTML = icon('alerta', 20) + `Faltam ${11 - n} números.`; } });

  $('#demo-toast').addEventListener('click', () => toast('Losartana marcada como tomada.', { acao: { rotulo: 'Desfazer', fn: () => toast('Desfeito.', { tipo: 'info' }) } }));

  /* Cartões de remédio */
  const rem = (estado, nome, dose, hora, extra = '') => `<div class="celula"><span class="rotulo">${estado}</span><article class="hr-remedio hr-remedio--${estado.toLowerCase()}"><div class="hr-remedio__topo"><span class="hr-bolha">${icon('remédio')}</span><span class="hr-grupo"><span class="hr-remedio__nome">${nome}</span><span class="hr-remedio__dose">${dose}</span></span><span class="hr-remedio__hora">${hora}</span></div>${extra}</article></div>`;
  const acoesAgora = `<button class="hr-btn hr-btn--bloco" data-tomar>${icon('check')}<span>Já tomei</span></button><div class="hr-remedio__acoes"><button class="hr-btn hr-btn--texto">Adiar 15 min</button><button class="hr-btn hr-btn--texto">Pular</button></div>`;
  $('#remedios').innerHTML = [
    rem('Agora', 'Losartana 50 mg', '1 comprimido depois do café', '08:00', acoesAgora),
    rem('Tomado', 'Losartana 50 mg', '1 comprimido depois do café', '08:00', `<span class="hr-selo hr-selo--sucesso">${icon('check', 20)}Tomado às 08:05</span>`),
    rem('Pendente', 'Metformina 850 mg', '1 comprimido com o almoço', '12:30'),
    rem('Atrasado', 'Sinvastatina 20 mg', '1 comprimido antes de dormir', '21:00', `<span class="hr-selo hr-selo--erro">${icon('alerta', 20)}Atrasado 40 min</span>`),
    rem('Pulado', 'Vitamina D', '1 cápsula no almoço', '13:00', `<span class="hr-selo hr-selo--neutro">${icon('pular', 20)}Pulado</span>`),
  ].join('');
  $('#remedios').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tomar]'); if (!b) return;
    const card = b.closest('.hr-remedio'); const antes = card.outerHTML;
    card.className = 'hr-remedio hr-remedio--tomado';
    card.querySelector('[data-tomar]').remove(); card.querySelector('.hr-remedio__acoes').outerHTML = `<span class="hr-selo hr-selo--sucesso">${icon('check', 20)}Tomado agora</span>`;
    toast('Losartana marcada como tomada.', { acao: { rotulo: 'Desfazer', fn: () => { card.outerHTML = antes; } } });
  });

  /* Horários */
  const HORAS = [['8:00', 1], ['9:30', 0], ['11:00', 0], ['14:00', 0], ['15:30', 1], ['17:00', 0]];
  $('#horarios').innerHTML = HORAS.map(([h, ocupado], i) => `<button class="hr-horario" aria-pressed="${i === 1}" ${ocupado ? 'disabled aria-label="' + h + ', ocupado"' : ''}>${i === 1 ? icon('check', 20) : ''}${h}</button>`).join('');
  $('#horarios').addEventListener('click', (e) => { const b = e.target.closest('.hr-horario'); if (!b || b.disabled) return; $('#horarios').querySelectorAll('.hr-horario').forEach((x) => { x.setAttribute('aria-pressed', 'false'); x.querySelector('.hr-icon')?.remove(); }); b.setAttribute('aria-pressed', 'true'); b.insertAdjacentHTML('afterbegin', icon('check', 20)); });

  /* Opções */
  const OPS = [['estetoscópio', 'Clínico geral', 'Rotina e check-up'], ['coração', 'Cardiologia', 'Coração e pressão'], ['olho', 'Oftalmologia', 'Olhos e visão']];
  $('#opcoes-lista').innerHTML = OPS.map(([i, t, d], k) => `<button class="hr-opcao" role="radio" aria-checked="${k === 1}"><span class="hr-bolha">${icon(i)}</span><span class="hr-grupo"><span class="hr-opcao__titulo">${t}</span><span class="hr-opcao__desc">${d}</span></span>${icon('check', 24, 'hr-opcao__marca')}</button>`).join('');
  $('#opcoes-lista').addEventListener('click', (e) => { const b = e.target.closest('.hr-opcao'); if (!b) return; $('#opcoes-lista').querySelectorAll('.hr-opcao').forEach((x) => x.setAttribute('aria-checked', String(x === b))); });
  document.querySelectorAll('[data-tam]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-tam]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    window.HR.texto(b.dataset.tam === 'ampliado-mais' ? 'maior' : b.dataset.tam);
  }));
  document.querySelectorAll('[data-switch]').forEach((s) => s.addEventListener('click', () => s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true'))));

  /* Barra de abas */
  const TABS = [['Hoje', 'casa'], ['Remédios', 'remédio'], ['Consultas', 'calendário'], ['Família', 'família']];
  $('#tabbar').innerHTML = TABS.map(([n, i], k) => `<button class="hr-tab" ${k === 0 ? 'aria-current="page"' : ''}><span class="hr-tab__ind">${icon(i)}</span>${n}</button>`).join('');
  $('#tabbar').addEventListener('click', (e) => { const b = e.target.closest('.hr-tab'); if (!b) return; $('#tabbar').querySelectorAll('.hr-tab').forEach((x) => x.removeAttribute('aria-current')); b.setAttribute('aria-current', 'page'); });

  /* Índice */
  const links = [...document.querySelectorAll('.indice a')];
  const obs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle('is-atual', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main > section').forEach((s) => obs.observe(s));

  window.HR.iniciar();
  const sincTam = () => { const t = document.documentElement.getAttribute('data-texto'); document.querySelectorAll('[data-tam]').forEach((x) => x.setAttribute('aria-checked', String((t === 'padrao' && x.dataset.tam === 'padrao') || (t === 'ampliado' && x.dataset.tam === 'ampliado') || (t === 'maior' && x.dataset.tam === 'ampliado-mais')))); desenhaTipos(); };
  new MutationObserver(sincTam).observe(document.documentElement, { attributes: true, attributeFilter: ['data-texto'] });
  sincTam();
  window.HRIcons.hydrate();
})();
