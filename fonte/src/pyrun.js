  /* =================== PYTHON NA PÁGINA (Pyodide) =================== */
  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
  const WORKER_SRC = `
    let py = null, erroCarga = null;
    const pronto = (async () => {
      try {
        importScripts("${PYODIDE}pyodide.js");
        py = await loadPyodide({ indexURL: "${PYODIDE}" });
        py.runPython(\`
import builtins
def _input(prompt=""):
    r = __ler(str(prompt))
    if r is None:
        raise EOFError("a entrada acabou: escreva mais linhas na caixa Entrada")
    return r
builtins.input = _input
\`);
      } catch (e) { erroCarga = String(e && e.message || e); }
    })();
    let bytes = [];
    const dec = new TextDecoder();
    const flush = () => { if (bytes.length) { postMessage({ t: "out", s: dec.decode(new Uint8Array(bytes)) }); bytes = []; } };
    onmessage = async (ev) => {
      await pronto;
      if (erroCarga) { postMessage({ t: "falha", s: erroCarga }); return; }
      postMessage({ t: "pronto" });
      const fila = ev.data.entradas.slice();
      py.setStdout({ raw: c => { bytes.push(c); if (c === 10) flush(); } });
      py.setStderr({ batched: s => { flush(); postMessage({ t: "err", s: s + "\\n" }); } });
      py.globals.set("__ler", (prompt) => {
        flush();
        if (prompt) postMessage({ t: "out", s: prompt });
        if (!fila.length) return undefined;
        const v = fila.shift();
        postMessage({ t: "in", s: v });
        return v;
      });
      const ns = py.globals.get("dict")();
      ns.set("__name__", "__main__");
      ns.set("__builtins__", py.globals.get("__builtins__"));
      try {
        await py.runPythonAsync(ev.data.codigo, { globals: ns, filename: "programa.py" });
        flush();
        postMessage({ t: "fim" });
      } catch (e) {
        flush();
        postMessage({ t: "erro", s: String(e && e.message || e) });
      } finally { ns.destroy(); }
    };`;

  let worker = null, workerCarregado = false;
  function novoWorker() {
    const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: "text/javascript" }));
    worker = new Worker(url);
    workerCarregado = false;
  }
  // Mostra só a parte do Traceback que fala do código do aluno
  function limparTraceback(msg) {
    const linhas = msg.split("\n");
    const ini = linhas.findIndex(l => /File "programa\.py"/.test(l) || /File "<exec>"/.test(l));
    const corpo = ini >= 0 ? ["Traceback (most recent call last):"].concat(linhas.slice(ini)) : linhas;
    return corpo.join("\n").replace(/File "<exec>"/g, 'File "programa.py"').trim();
  }

  function montarExecutor(box, codigoOriginal, entradaPadrao) {
    if (box.parentElement && box.parentElement.querySelector(":scope > .executor")) return;
    const pre = box.querySelector("pre");
    const editor = el("textarea", { class: "editor", spellcheck: "false", "aria-label": "Código editável" });
    editor.value = codigoOriginal;
    const ajustar = () => { editor.style.height = "auto"; editor.style.height = (editor.scrollHeight + 4) + "px"; };
    editor.addEventListener("input", ajustar);
    editor.addEventListener("keydown", e => {
      if (e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        const i = editor.selectionStart;
        editor.setRangeText("    ", i, editor.selectionEnd, "end");
      }
    });
    pre.replaceWith(editor);
    requestAnimationFrame(ajustar);

    const usaInput = /\binput\s*\(/.test(codigoOriginal);
    const ex = el("div", { class: "executor" });
    const idEnt = "ent-" + Math.random().toString(36).slice(2, 8);
    ex.innerHTML = `
      ${usaInput ? `<label class="ex-ent-rot" for="${idEnt}">Entrada: o que o usuário digitaria, uma resposta por linha</label>
        <textarea id="${idEnt}" class="ex-entrada" rows="3" spellcheck="false"></textarea>` : ""}
      <div class="lab-controles">
        <button type="button" class="botao ativo b-rodar">Executar</button>
        <button type="button" class="botao b-parar" disabled>Parar</button>
        <button type="button" class="botao b-orig">Voltar ao código original</button>
        <span class="ex-status" aria-live="polite"></span>
      </div>
      <div class="terminal ex-saida" hidden></div>
      <p class="nota">Pode mudar o código à vontade e executar de novo. Este Python roda no seu navegador, sem instalar nada.</p>`;
    // o executor entra depois da saída de exemplo (se houver), para não ficar no meio
    let ancora = box;
    if (box.nextElementSibling && box.nextElementSibling.classList.contains("terminal")) ancora = box.nextElementSibling;
    ancora.after(ex);
    const entrada = ex.querySelector(".ex-entrada");
    if (entrada) entrada.value = entradaPadrao || "";
    const saida = ex.querySelector(".ex-saida"), status = ex.querySelector(".ex-status");
    const bRodar = ex.querySelector(".b-rodar"), bParar = ex.querySelector(".b-parar");

    function rodar() {
      if (!worker) novoWorker();
      saida.hidden = false; saida.innerHTML = "";
      status.textContent = workerCarregado ? "Executando…" : "Carregando o Python (só na primeira vez, pode levar alguns segundos)…";
      bRodar.disabled = true; bParar.disabled = false;
      const escrever = (txt, cls) => { const s = el("span", cls ? { class: cls } : {}); s.textContent = txt; saida.appendChild(s); };
      const fim = (txt) => { status.textContent = txt; bRodar.disabled = false; bParar.disabled = true; worker.onmessage = null; };
      worker.onmessage = ({ data: m }) => {
        if (m.t === "pronto") { workerCarregado = true; status.textContent = "Executando…"; }
        else if (m.t === "out") escrever(m.s);
        else if (m.t === "in") escrever(m.s + "\n", "in");
        else if (m.t === "err") escrever(m.s, "err");
        else if (m.t === "erro") { escrever((saida.textContent && !saida.textContent.endsWith("\n") ? "\n" : "") + limparTraceback(m.s), "err"); fim("O programa parou com um erro. Leia a última linha da mensagem."); }
        else if (m.t === "fim") { if (!saida.textContent) escrever("(o programa não mostrou nada)", "vazio"); fim("Terminou."); }
        else if (m.t === "falha") { worker.terminate(); worker = null; escrever("Não foi possível carregar o Python aqui. Copie o código e rode no seu computador.\n" + m.s, "err"); fim(""); }
      };
      worker.onerror = () => { escrever("Não foi possível carregar o Python aqui. Copie o código e rode no seu computador.", "err"); worker.terminate(); worker = null; fim(""); };
      worker.postMessage({ codigo: editor.value, entradas: entrada ? entrada.value.replace(/\n$/, "").split("\n") : [] });
    }
    bRodar.addEventListener("click", rodar);
    bParar.addEventListener("click", () => {
      if (worker) { worker.terminate(); worker = null; }
      const s = el("span", { class: "err" }); s.textContent = "\n[interrompido pelo botão Parar]"; saida.appendChild(s);
      status.textContent = "Parado."; bRodar.disabled = false; bParar.disabled = true;
    });
    ex.querySelector(".b-orig").addEventListener("click", () => { editor.value = codigoOriginal; ajustar(); });
    rodar();
  }
