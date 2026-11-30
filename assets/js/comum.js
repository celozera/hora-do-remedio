/* Hora do Remédio — tema, tamanho do texto e toast */
(function () {
  const { icon } = window.HRIcons;
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sem armazenamento */ } };
  const ler = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const raiz = document.documentElement;

  function tema(v) {
    raiz.setAttribute('data-theme', v);
    document.querySelectorAll('[data-tema]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.tema === v)));
    guardar('hr-tema', v);
  }
  function texto(v) {
    raiz.setAttribute('data-texto', v);
    document.querySelectorAll('[data-texto-opcao]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.textoOpcao === v)));
    guardar('hr-texto', v);
  }
  function iniciar() {
    tema(ler('hr-tema') || 'claro');
    texto(ler('hr-texto') || 'padrao');
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tema]'); if (t) tema(t.dataset.tema);
      const x = e.target.closest('[data-texto-opcao]'); if (x) texto(x.dataset.textoOpcao);
    });
  }

  /** Toast por 5 s. acao = { rotulo, fn } opcional (ex.: Desfazer). */
  function toast(texto, { tipo = 'sucesso', acao = null, area = document.getElementById('toasts') } = {}) {
    if (!area) return;
    const el = document.createElement('div');
    el.className = 'hr-toast';
    el.setAttribute('role', 'status');
    el.innerHTML = icon(tipo === 'erro' ? 'erro' : tipo === 'info' ? 'info' : 'sucesso') + '<span class="hr-toast__texto"></span>';
    el.querySelector('.hr-toast__texto').textContent = texto;
    let fechar;
    if (acao) {
      const b = document.createElement('button');
      b.className = 'hr-btn hr-btn--texto'; b.type = 'button';
      b.innerHTML = icon('desfazer') + '<span></span>'; b.lastChild.textContent = acao.rotulo;
      b.addEventListener('click', () => { acao.fn(); fechar(); });
      el.appendChild(b);
    }
    area.appendChild(el);
    fechar = () => { el.classList.add('is-saindo'); setTimeout(() => el.remove(), 220); };
    setTimeout(fechar, 5000);
  }

  window.HR = { tema, texto, iniciar, toast, icon };
})();
