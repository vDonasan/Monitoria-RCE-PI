  /* =================== EXPERIMENTOS INTERATIVOS =================== */
  // Cada experimento recebe o elemento alvo e a linguagem da aula: pseudo, c, java ou python.

  const reduzMovimento = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Bloco de código com linhas numeradas, onde dá para marcar linhas e anotar à direita
  function codigoVivo(linhas, lang) {
    const box = el("div", { class: "lab-codigo" });
    const realce = lang === "pseudo" ? linhas.map(esc) : realcar(linhas.join("\n"), lang).split("\n");
    box.innerHTML = linhas.map((_, i) =>
      `<div class="ln" data-i="${i}"><span class="num">${i + 1}</span><code>${realce[i] || " "}</code><span class="anot"></span></div>`).join("");
    return {
      el: box,
      limpar() { box.querySelectorAll(".ln").forEach(l => { l.className = "ln"; l.querySelector(".anot").textContent = ""; }); },
      marcar(i, classe = "atual", anot) {
        const l = box.querySelector(`.ln[data-i="${i}"]`); if (!l) return;
        l.classList.add(classe);
        if (anot != null) l.querySelector(".anot").textContent = anot;
      }
    };
  }

  const ROTULO_LANG = { pseudo: "Portugol", c: "C", java: "Java", python: "Python" };
  function cabecalhoLab(titulo, analogia) {
    return `<div class="lab-topo"><span class="lab-selo">Experimente</span><h3>${titulo}</h3><p>${analogia}</p></div>`;
  }

  /* ---------- 1. Bem-me-quer, mal-me-quer: o laço for ---------- */
  function codigoFlor(lang, n) {
    if (lang === "python") return [
      `for petala in range(1, ${n + 1}):`,
      `    if petala % 2 == 1:`,
      `        print(petala, "bem me quer")`,
      `    else:`,
      `        print(petala, "mal me quer")`];
    if (lang === "c") return [
      `for (int petala = 1; petala <= ${n}; petala++) {`,
      `    if (petala % 2 == 1)`,
      `        printf("%d bem me quer\\n", petala);`,
      `    else`,
      `        printf("%d mal me quer\\n", petala);`,
      `}`];
    if (lang === "java") return [
      `for (int petala = 1; petala <= ${n}; petala++) {`,
      `    if (petala % 2 == 1)`,
      `        System.out.println(petala + " bem me quer");`,
      `    else`,
      `        System.out.println(petala + " mal me quer");`,
      `}`];
    return [
      `para petala de 1 ate ${n} faca`,
      `   se petala % 2 = 1 entao`,
      `      escreval(petala, " bem me quer")`,
      `   senao`,
      `      escreval(petala, " mal me quer")`,
      `   fimse`,
      `fimpara`];
  }

  function labBemMeQuer(alvo, lang) {
    const igual = lang === "pseudo" ? "=" : "==";
    let n = 7, k = 0, palpite = null, timer = null;
    alvo.innerHTML = cabecalhoLab("Bem me quer, mal me quer",
      "Despetalar uma flor é um laço: o mesmo gesto (arrancar uma pétala e dizer a frase), repetido uma vez para cada pétala, até elas acabarem. Você não precisa saber quantas pétalas há para saber o que fazer com cada uma.") + `
      <div class="lab-corpo flor-corpo">
        <div class="flor-lado">
          <svg class="flor" viewBox="0 0 220 300" role="img" aria-label="Flor com pétalas"></svg>
          <div class="lab-controles">
            <label class="lab-campo">Pétalas: <strong class="v-n">7</strong>
              <input type="range" min="3" max="15" value="7" class="r-n" aria-label="Quantidade de pétalas"></label>
            <button type="button" class="botao b-sortear">Sortear outra flor</button>
          </div>
        </div>
        <div class="flor-codigo">
          <div class="palpite"><span>Antes de começar: com <strong class="v-n2">7</strong> pétalas, vai terminar em…</span>
            <span class="palpite-bts"><button type="button" class="botao" data-p="1">bem me quer</button><button type="button" class="botao" data-p="0">mal me quer</button></span></div>
          <div class="slot-codigo"></div>
          <div class="lab-estado"><span class="var-chip">petala = <strong class="v-petala">?</strong></span><span class="cond"></span></div>
          <div class="lab-saida" aria-live="polite"></div>
          <div class="lab-controles">
            <button type="button" class="botao ativo b-passo">Arrancar uma pétala</button>
            <button type="button" class="botao b-todas">Arrancar todas</button>
            <button type="button" class="botao b-reset">Recomeçar</button>
          </div>
          <p class="lab-msg" aria-live="polite"></p>
        </div>
      </div>
      <details class="lab-ponte"><summary>Ligando a brincadeira ao código</summary>
        <ul>
          <li><strong>A flor inteira</strong> é o que o laço percorre: os números de 1 até a quantidade de pétalas.</li>
          <li><strong>Cada pétala arrancada</strong> é uma <strong>volta</strong> (iteração) do laço.</li>
          <li><strong>petala</strong> é a variável de controle: guarda o número da pétala da vez e muda sozinha a cada volta.</li>
          <li><strong>O que está dentro do laço</strong> (o if com a frase) é o que se faz com <em>cada</em> pétala.</li>
          <li><strong>petala % 2 ${igual} 1</strong> alterna as frases: pétalas ímpares dizem "bem me quer", pares dizem "mal me quer".</li>
          <li><strong>O laço termina</strong> quando as pétalas acabam: a condição de continuar fica falsa.</li>
        </ul></details>`;

    const svg = alvo.querySelector(".flor");
    const saida = alvo.querySelector(".lab-saida");
    const msg = alvo.querySelector(".lab-msg");
    const slot = alvo.querySelector(".slot-codigo");
    let cod;

    function desenharFlor() {
      let s = `<line x1="110" y1="140" x2="110" y2="292" class="caule"/>
        <path d="M110 230 q-38 -8 -52 -34 q34 2 52 26z" class="folha"/>`;
      for (let i = 0; i < n; i++) {
        const ang = (360 / n) * i;
        s += `<g transform="rotate(${ang} 110 110)"><g class="petala" data-i="${i + 1}">
          <ellipse cx="110" cy="58" rx="${Math.max(9, 22 - n * 0.7)}" ry="40"/>
          <text x="110" y="${36}" transform="rotate(${-ang} 110 36)">${i + 1}</text></g></g>`;
      }
      s += `<circle cx="110" cy="110" r="24" class="miolo"/>`;
      svg.innerHTML = s;
    }
    function reiniciar() {
      clearInterval(timer); timer = null;
      k = 0; palpite = null;
      alvo.querySelectorAll(".v-n, .v-n2").forEach(e => e.textContent = n);
      alvo.querySelector(".r-n").value = n;
      alvo.querySelectorAll(".palpite-bts .botao").forEach(b => { b.disabled = false; b.setAttribute("aria-pressed", "false"); });
      desenharFlor();
      cod = codigoVivo(codigoFlor(lang, n), lang);
      slot.innerHTML = ""; slot.appendChild(cod.el);
      alvo.querySelector(".v-petala").textContent = "?";
      alvo.querySelector(".cond").textContent = "";
      saida.textContent = "";
      msg.textContent = "Clique em \"Arrancar uma pétala\" e acompanhe o código.";
      atualizarBotoes();
      marcarProxima();
    }
    function marcarProxima() {
      svg.querySelectorAll(".petala").forEach(p => p.classList.toggle("proxima", +p.dataset.i === k + 1));
    }
    function atualizarBotoes() {
      const fim = k > n;
      alvo.querySelector(".b-passo").disabled = fim;
      alvo.querySelector(".b-todas").disabled = fim;
      alvo.querySelector(".b-passo").textContent = k === n ? "Tentar mais uma volta" : "Arrancar uma pétala";
    }
    function passo() {
      if (k > n) return;
      cod.limpar();
      if (k === n) {   // as pétalas acabaram: o teste do laço dá falso
        k++;
        const teste = lang === "python" ? `range acabou: não há pétala ${n + 1}` : lang === "pseudo" ? `petala passaria de ${n}: fim` : `${n + 1} <= ${n} → falso`;
        cod.marcar(0, "fim", teste);
        alvo.querySelector(".v-petala").textContent = lang === "python" ? n : n + 1;
        alvo.querySelector(".cond").textContent = "";
        const bem = n % 2 === 1;
        let fecho = `Acabaram as pétalas, então o laço termina. A última pétala foi a ${n}, ${bem ? "ímpar: bem me quer!" : "par: mal me quer…"}`;
        if (palpite !== null) fecho += (palpite === bem ? " Você acertou o palpite." : " Seu palpite não bateu: repare que basta saber se a quantidade de pétalas é par ou ímpar.");
        msg.textContent = fecho;
        clearInterval(timer); timer = null;
        atualizarBotoes();
        return;
      }
      k++;
      const bem = k % 2 === 1;
      cod.marcar(0, "laco", (lang === "python" || lang === "pseudo") ? `petala = ${k}` : `petala = ${k}, ${k} <= ${n} → continua`);
      cod.marcar(1, "teste", `${k} % 2 ${igual} 1 → ${bem ? "verdadeiro" : "falso"}`);
      cod.marcar(bem ? 2 : 4, "atual");
      if (!bem) cod.marcar(3, "teste");
      alvo.querySelector(".v-petala").textContent = k;
      alvo.querySelector(".cond").textContent = `${k} % 2 = ${k % 2}`;
      saida.textContent += `${k} ${bem ? "bem me quer" : "mal me quer"}\n`;
      saida.scrollTop = saida.scrollHeight;
      const p = svg.querySelector(`.petala[data-i="${k}"]`);
      if (p) p.classList.add("caida");
      msg.textContent = `Volta ${k} de ${n}: a pétala ${k} é ${bem ? "ímpar" : "par"}, então o ${bem ? "if" : "else"} executa.`;
      marcarProxima();
      atualizarBotoes();
      if (palpite === null) alvo.querySelectorAll(".palpite-bts .botao").forEach(b => b.disabled = true);
    }

    alvo.querySelector(".r-n").addEventListener("input", e => { n = +e.target.value; reiniciar(); });
    alvo.querySelector(".b-sortear").addEventListener("click", () => { let m; do { m = 5 + Math.floor(Math.random() * 9); } while (m === n); n = m; reiniciar(); });
    alvo.querySelector(".b-passo").addEventListener("click", passo);
    alvo.querySelector(".b-reset").addEventListener("click", reiniciar);
    alvo.querySelector(".b-todas").addEventListener("click", () => {
      if (reduzMovimento()) { while (k <= n) passo(); return; }
      clearInterval(timer);
      timer = setInterval(passo, 650);
    });
    alvo.querySelector(".palpite-bts").addEventListener("click", e => {
      const b = e.target.closest("button[data-p]"); if (!b) return;
      palpite = b.dataset.p === "1";
      alvo.querySelectorAll(".palpite-bts .botao").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      msg.textContent = `Palpite anotado: ${palpite ? "bem me quer" : "mal me quer"}. Agora arranque as pétalas para conferir.`;
    });
    reiniciar();
  }

  /* ---------- 2. As portas do if ---------- */
  function codigoPortas(lang, v) {
    if (lang === "python") return {
      linhas: [`idade = ${v}`, `if idade < 0:`, `    print("Idade inválida")`, `elif idade < 16:`, `    print("Não vota")`,
        `elif idade < 18 or idade > 70:`, `    print("Voto facultativo")`, `else:`, `    print("Voto obrigatório")`],
      conds: [1, 3, 5], corpos: [2, 4, 6], senao: 7, corpoSenao: 8 };
    if (lang === "c" || lang === "java") {
      const p = t => lang === "c" ? `printf("${t}\\n");` : `System.out.println("${t}");`;
      return {
        linhas: [`int idade = ${v};`, `if (idade < 0) {`, `    ${p("Idade inválida")}`, `} else if (idade < 16) {`, `    ${p("Não vota")}`,
          `} else if (idade < 18 || idade > 70) {`, `    ${p("Voto facultativo")}`, `} else {`, `    ${p("Voto obrigatório")}`, `}`],
        conds: [1, 3, 5], corpos: [2, 4, 6], senao: 7, corpoSenao: 8 };
    }
    return {
      linhas: [`idade <- ${v}`, `se idade < 0 entao`, `   escreval("Idade inválida")`, `senao`, `   se idade < 16 entao`, `      escreval("Não vota")`,
        `   senao`, `      se (idade < 18) ou (idade > 70) entao`, `         escreval("Voto facultativo")`, `      senao`,
        `         escreval("Voto obrigatório")`, `      fimse`, `   fimse`, `fimse`],
      conds: [1, 4, 7], corpos: [2, 5, 8], senao: 9, corpoSenao: 10 };
  }

  function labPortas(alvo, lang) {
    const PORTAS = [
      { rot: "idade < 0", teste: v => v < 0, expr: v => `${v} < 0`, sai: "Idade inválida" },
      { rot: "idade < 16", teste: v => v < 16, expr: v => `${v} < 16`, sai: "Não vota" },
      { rot: "idade < 18 ou idade > 70", teste: v => v < 18 || v > 70, expr: v => `${v} < 18 ou ${v} > 70`, sai: "Voto facultativo" }
    ];
    let v = 17;
    alvo.innerHTML = cabecalhoLab("As portas do if",
      "Uma cadeia de if, else if e else é um corredor de portas. O programa tenta a primeira; se ela abrir (condição verdadeira), entra e <strong>nem olha as outras</strong>. Se estiver trancada, tenta a próxima. O else é a porta do fim do corredor, que está sempre aberta.") + `
      <div class="lab-corpo">
        <div class="portas-entrada">
          <label class="lab-campo">Idade: <strong class="v-idade">17</strong>
            <input type="range" min="-3" max="95" value="17" class="r-idade" aria-label="Idade"></label>
          <span class="fronteiras">Teste as fronteiras:
            ${[15, 16, 17, 18, 70, 71].map(x => `<button type="button" class="botao mini" data-v="${x}">${x}</button>`).join("")}</span>
        </div>
        <div class="corredor" aria-live="polite"></div>
        <div class="slot-codigo"></div>
        <div class="lab-saida curta"></div>
        <p class="lab-msg"></p>
      </div>`;
    const corredor = alvo.querySelector(".corredor");
    const slot = alvo.querySelector(".slot-codigo");
    function desenhar() {
      alvo.querySelector(".v-idade").textContent = v;
      alvo.querySelector(".r-idade").value = v;
      const spec = codigoPortas(lang, v);
      const cod = codigoVivo(spec.linhas, lang);
      slot.innerHTML = ""; slot.appendChild(cod.el);
      cod.marcar(0, "laco");
      let entrou = -1;
      const portasHtml = [];
      PORTAS.forEach((p, i) => {
        if (entrou >= 0) {
          cod.marcar(spec.conds[i], "pulado", "nem testado");
          portasHtml.push(`<div class="porta ignorada"><span class="porta-n">Porta ${i + 1}</span><code>${esc(p.rot)}</code><span class="porta-est">nem chegou aqui</span></div>`);
          return;
        }
        const ok = p.teste(v);
        cod.marcar(spec.conds[i], "teste", `${p.expr(v)} → ${ok ? "verdadeiro" : "falso"}`);
        if (ok) { entrou = i; cod.marcar(spec.corpos[i], "atual"); }
        portasHtml.push(`<div class="porta ${ok ? "aberta" : "fechada"}"><span class="porta-n">Porta ${i + 1}</span><code>${esc(p.rot)}</code><span class="porta-est">${ok ? "abriu: entrou aqui" : "trancada"}</span></div>`);
      });
      if (entrou < 0) { cod.marcar(spec.senao, "teste", "sobrou o else"); cod.marcar(spec.corpoSenao, "atual"); }
      else cod.marcar(spec.senao, "pulado", "nem chegou aqui");
      portasHtml.push(`<div class="porta ${entrou < 0 ? "aberta" : "ignorada"}"><span class="porta-n">else</span><code>sempre aberta</code><span class="porta-est">${entrou < 0 ? "entrou aqui" : "nem chegou aqui"}</span></div>`);
      corredor.innerHTML = portasHtml.join("");
      const texto = entrou < 0 ? "Voto obrigatório" : PORTAS[entrou].sai;
      alvo.querySelector(".lab-saida").textContent = texto;
      alvo.querySelector(".lab-msg").textContent = entrou < 0
        ? `Com ${v} anos, nenhuma das três portas abriu, então sobrou o else.`
        : entrou === 0 ? `Com ${v}, a primeira porta já abriu. As outras nem foram testadas.`
        : `Com ${v} anos, ${entrou === 1 ? "a primeira porta estava trancada e a segunda abriu" : "as duas primeiras portas estavam trancadas e a terceira abriu"}. O que vem depois nem é testado.`;
    }
    alvo.querySelector(".r-idade").addEventListener("input", e => { v = +e.target.value; desenhar(); });
    alvo.querySelector(".fronteiras").addEventListener("click", e => { const b = e.target.closest("button[data-v]"); if (b) { v = +b.dataset.v; desenhar(); } });
    desenhar();
  }

  /* ---------- 3. Gavetas: vetores, arrays e listas ---------- */
  function labGavetas(alvo, lang) {
    let v = [7.5, 9, 6, 8.5, 5];
    let aberta = null;
    const nome = "notas";
    const tam = () => lang === "python" ? `len(${nome})` : lang === "java" ? `${nome}.length` : "N";
    const fmt = x => (lang === "python" && Number.isInteger(x)) ? x.toFixed(1) : String(x);
    const decl = () => lang === "python" ? `${nome} = [${v.map(fmt).join(", ")}]`
      : lang === "java" ? `double[] ${nome} = {${v.join(", ")}};` : `double ${nome}[5] = {${v.join(", ")}};`;
    const ler = i => lang === "python" ? `print(${nome}[${i}])` : lang === "java" ? `System.out.println(${nome}[${i}]);` : `printf("%.1f\\n", ${nome}[${i}]);`;
    alvo.innerHTML = cabecalhoLab(lang === "python" ? "O armário de gavetas (lista)" : "O armário de gavetas (vetor)",
      "Um vetor é um armário com gavetas numeradas. Todas têm o mesmo nome de armário, e o número na frente diz qual abrir. A pegadinha: <strong>a primeira gaveta é a número 0</strong>. Clique num número para abrir a gaveta e veja o que o programa faria.") + `
      <div class="lab-corpo">
        <div class="slot-decl"></div>
        <div class="armario" role="group" aria-label="Gavetas"></div>
        <div class="indices"><span>Abrir a gaveta:</span></div>
        <div class="slot-ler"></div>
        <div class="lab-saida curta" aria-live="polite"></div>
        <p class="lab-msg"></p>
        <div class="lab-controles">
          ${lang === "python"
            ? `<button type="button" class="botao b-append">${nome}.append(10.0)</button>`
            : `<span class="nota-fixo">Em ${lang === "java" ? "Java" : "C"}, o tamanho do vetor é fixo: não dá para acrescentar gavetas depois de criado.</span>`}
          <button type="button" class="botao b-reset">Recomeçar</button>
        </div>
      </div>`;
    const armario = alvo.querySelector(".armario");
    const indices = alvo.querySelector(".indices");
    function desenhar() {
      const d = codigoVivo([decl()], lang);
      alvo.querySelector(".slot-decl").innerHTML = ""; alvo.querySelector(".slot-decl").appendChild(d.el);
      armario.innerHTML = v.map((x, i) => `<div class="gaveta${aberta === i ? " aberta" : ""}"><span class="g-valor">${fmt(x)}</span><span class="g-ind">[${i}]</span></div>`).join("")
        + `<div class="gaveta fora${aberta === "fora" ? " aberta" : ""}" aria-hidden="true"><span class="g-valor">?</span><span class="g-ind">fora</span></div>`;
      const ids = [];
      for (let i = -2; i <= v.length + 1; i++) ids.push(i);
      indices.innerHTML = `<span>Abrir a gaveta:</span>` + ids.map(i => `<button type="button" class="botao mini" data-i="${i}">${i}</button>`).join("");
    }
    function abrir(i) {
      const cod = codigoVivo([ler(i)], lang);
      cod.marcar(0, "atual");
      const slot = alvo.querySelector(".slot-ler"); slot.innerHTML = ""; slot.appendChild(cod.el);
      const n = v.length;
      const saida = alvo.querySelector(".lab-saida"), msg = alvo.querySelector(".lab-msg");
      saida.classList.remove("erro");
      if (i >= 0 && i < n) {
        aberta = i;
        saida.textContent = fmt(v[i]);
        msg.innerHTML = `A gaveta ${i} é a ${i + 1}ª. Os índices válidos vão de 0 até ${tam()} - 1 = ${n - 1}.`;
      } else if (lang === "python" && i < 0 && -i <= n) {
        aberta = n + i;
        saida.textContent = fmt(v[n + i]);
        msg.innerHTML = `Em Python, índice negativo conta do fim: ${i} é a gaveta ${n + i}. <code>${nome}[-1]</code> é sempre a última.`;
      } else {
        aberta = "fora";
        saida.classList.add("erro");
        if (lang === "python") {
          saida.textContent = "IndexError: list index out of range";
          msg.innerHTML = `Não existe a gaveta ${i}: a lista tem ${n} elementos. O Python para o programa e avisa.`;
        } else if (lang === "java") {
          saida.textContent = `Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index ${i} out of bounds for length ${n}`;
          msg.innerHTML = `Não existe a gaveta ${i}. O Java para o programa na hora e diz o índice e o tamanho.`;
        } else {
          saida.textContent = `${(1557353532 + i * 7919).toString()}   (lixo de memória)`;
          msg.innerHTML = `Não existe a gaveta ${i}, mas o C <strong>não avisa</strong>: ele lê o que estiver na memória ao lado e mostra um número sem sentido. Às vezes o programa fecha. Esse é um dos erros mais traiçoeiros do C.`;
        }
      }
      desenhar();
    }
    indices.addEventListener("click", e => { const b = e.target.closest("button[data-i]"); if (b) abrir(+b.dataset.i); });
    const bApp = alvo.querySelector(".b-append");
    if (bApp) bApp.addEventListener("click", () => {
      v.push(10); aberta = v.length - 1; desenhar();
      alvo.querySelector(".lab-msg").innerHTML = `A lista ganhou uma gaveta no fim, a de índice ${v.length - 1}. Listas do Python crescem; vetores de C e arrays de Java, não.`;
      alvo.querySelector(".lab-saida").textContent = "";
    });
    alvo.querySelector(".b-reset").addEventListener("click", () => {
      v = [7.5, 9, 6, 8.5, 5]; aberta = null; desenhar();
      alvo.querySelector(".slot-ler").innerHTML = ""; alvo.querySelector(".lab-saida").textContent = "";
      alvo.querySelector(".lab-msg").textContent = "";
    });
    desenhar();
  }

  /* ---------- 4. Endereços: ponteiros em C ---------- */
  function labEnderecos(alvo) {
    const END = { x: "0x1000", y: "0x1004", p: "0x1008" };
    let st, log;
    const ACOES = [
      { cod: "*p = 25;", faz: s => { s[s.p] = 25; }, exp: s => `Siga o endereço guardado em p (${END[s.p]}): é a casa de ${s.p}. Guarde 25 lá dentro.` },
      { cod: "*p = *p + 1;", faz: s => { s[s.p] += 1; }, exp: s => `Leia o valor na casa apontada (${s.p}), some 1 e guarde de volta na mesma casa.` },
      { cod: "x = 0;", faz: s => { s.x = 0; }, exp: s => s.p === "x" ? "Mudou x diretamente. Como p aponta para x, *p também passa a valer 0." : "Mudou x diretamente. p aponta para y, então *p não muda." },
      { cod: "p = &y;", faz: s => { s.p = "y"; }, exp: () => "Agora o papel p tem anotado o endereço de y (0x1004). x e y não mudaram: só o papel." },
      { cod: "p = &x;", faz: s => { s.p = "x"; }, exp: () => "O papel p volta a ter o endereço de x (0x1000)." },
      { cod: "y = *p;", faz: s => { s.y = s[s.p]; }, exp: s => `Copia para y o valor que está na casa apontada por p.` }
    ];
    alvo.innerHTML = cabecalhoLab("Casas e endereços",
      "Cada variável é uma casa numa rua, com um número (o endereço). Um ponteiro é um papel com um endereço anotado. <code>&amp;x</code> é \"o endereço da casa de x\"; <code>*p</code> é \"vá até o endereço anotado em p e mexa no que está lá dentro\". Clique nos comandos e veja o que muda.") + `
      <div class="lab-corpo">
        <div class="rua" aria-live="polite"></div>
        <div class="acoes lab-controles">${ACOES.map((a, i) => `<button type="button" class="botao cod-bt" data-i="${i}"><code>${esc(a.cod)}</code></button>`).join("")}
          <button type="button" class="botao b-reset">Recomeçar</button></div>
        <div class="lab-log"></div>
      </div>`;
    function desenhar() {
      const casa = (nome, val, extra = "") => `<div class="casa${st.p === nome ? " alvo" : ""}${extra}">
        <span class="c-nome">${nome}</span><span class="c-val">${val}</span><span class="c-end">${END[nome]}</span>
        ${st.p === nome ? `<span class="c-seta">p aponta aqui</span>` : ""}</div>`;
      alvo.querySelector(".rua").innerHTML =
        casa("x", st.x) + casa("y", st.y) +
        `<div class="casa ponteiro"><span class="c-nome">p</span><span class="c-val">${END[st.p]}</span><span class="c-end">${END.p}</span><span class="c-dica">*p vale ${st[st.p]}</span></div>`;
      alvo.querySelector(".lab-log").innerHTML = `<div class="lab-codigo">${log.map((l, i) =>
        `<div class="ln${i === log.length - 1 ? " atual" : ""}"><span class="num">${i + 1}</span><code>${realcar(l.cod, "c")}</code><span class="anot">${esc(l.exp)}</span></div>`).join("")}</div>`;
    }
    function reiniciar() {
      st = { x: 10, y: 3, p: "x" };
      log = [{ cod: "int x = 10, y = 3;", exp: "Duas casas, cada uma com seu endereço." },
             { cod: "int *p = &x;", exp: "p guarda o endereço de x." }];
      desenhar();
    }
    alvo.querySelector(".acoes").addEventListener("click", e => {
      const b = e.target.closest("button[data-i]"); if (!b) return;
      const a = ACOES[+b.dataset.i];
      const exp = a.exp(st);
      a.faz(st);
      log.push({ cod: a.cod, exp });
      if (log.length > 9) log.splice(2, 1);
      desenhar();
    });
    alvo.querySelector(".b-reset").addEventListener("click", reiniciar);
    reiniciar();
  }

  /* ---------- 5. Pilha de pratos: recursão ---------- */
  function labPratos(alvo) {
    let n = 4, passos = [], p = 0;
    const COD = [`long long fatorial(int n) {`, `    if (n <= 1) return 1;`, `    return n * fatorial(n - 1);`, `}`];
    alvo.innerHTML = cabecalhoLab("A pilha de pratos",
      "Cada chamada de função é um prato empilhado. Um prato não pode sair enquanto houver outro em cima dele. Na recursão, a pilha cresce até o caso base; depois os pratos saem de cima para baixo, cada um levando sua resposta para o de baixo.") + `
      <div class="lab-corpo pratos-corpo">
        <div class="pratos-lado">
          <div class="pilha" aria-live="polite"></div>
          <div class="mesa-base">main</div>
        </div>
        <div>
          <div class="lab-controles">
            <label class="lab-campo">fatorial(<strong class="v-n">4</strong>)
              <input type="range" min="1" max="6" value="4" class="r-n" aria-label="Valor de n"></label>
          </div>
          <div class="slot-codigo"></div>
          <p class="lab-msg"></p>
          <div class="lab-controles">
            <button type="button" class="botao b-ant">Voltar</button>
            <button type="button" class="botao ativo b-prox">Próximo passo</button>
            <span class="contador"></span>
          </div>
        </div>
      </div>`;
    const fat = m => m <= 1 ? 1 : m * fat(m - 1);
    function montar() {
      passos = [];
      for (let k = n; k >= 1; k--) {
        const pilha = []; for (let j = n; j >= k; j--) pilha.push({ n: j, txt: j <= 1 ? `fatorial(${j})` : `fatorial(${j}) espera ${j} × fatorial(${j - 1})` });
        passos.push({ pilha, linha: k <= 1 ? 1 : 2, msg: k === n ? `O main chama fatorial(${n}). Primeiro prato na pilha.` : k <= 1 ? `fatorial(${k}) chega ao caso base: ${k} <= 1. Não chama mais ninguém.` : `fatorial(${k + 1}) precisa de fatorial(${k}) e fica esperando. Mais um prato.` });
      }
      for (let k = 1; k <= n; k++) {
        const pilha = []; for (let j = n; j > k; j--) pilha.push({ n: j, txt: `fatorial(${j}) espera ${j} × fatorial(${j - 1})` });
        if (k > 0) pilha.push({ n: k, txt: k <= 1 ? `fatorial(${k}) devolve 1` : `fatorial(${k}) = ${k} × ${fat(k - 1)} = ${fat(k)}`, pronto: true });
        passos.push({ pilha, linha: k <= 1 ? 1 : 2, msg: k <= 1 ? `O prato de cima tem a resposta: 1. Ele sai da pilha e entrega o 1 para o prato de baixo.` : `fatorial(${k}) recebe ${fat(k - 1)} e calcula ${k} × ${fat(k - 1)} = ${fat(k)}. Sai da pilha.` });
      }
      passos.push({ pilha: [], linha: -1, msg: `A pilha esvaziou. O main recebe fatorial(${n}) = ${fat(n)}.`, final: true });
      p = 0;
    }
    function desenhar() {
      const s = passos[p];
      alvo.querySelector(".v-n").textContent = n;
      alvo.querySelector(".pilha").innerHTML = s.final
        ? `<div class="prato resultado">fatorial(${n}) = ${fat(n)}</div>`
        : s.pilha.map((pr, i) => `<div class="prato${i === s.pilha.length - 1 ? " topo" : ""}${pr.pronto ? " pronto" : ""}">${esc(pr.txt)}</div>`).reverse().join("");
      const cod = codigoVivo(COD, "c");
      cod.marcar(1, "teste", "caso base");
      if (s.linha >= 0) cod.marcar(s.linha, "atual");
      const slot = alvo.querySelector(".slot-codigo"); slot.innerHTML = ""; slot.appendChild(cod.el);
      alvo.querySelector(".lab-msg").textContent = s.msg;
      alvo.querySelector(".contador").textContent = `Passo ${p + 1} de ${passos.length}`;
      alvo.querySelector(".b-ant").disabled = p === 0;
      alvo.querySelector(".b-prox").disabled = p === passos.length - 1;
    }
    alvo.querySelector(".r-n").addEventListener("input", e => { n = +e.target.value; montar(); desenhar(); });
    alvo.querySelector(".b-prox").addEventListener("click", () => { if (p < passos.length - 1) { p++; desenhar(); } });
    alvo.querySelector(".b-ant").addEventListener("click", () => { if (p > 0) { p--; desenhar(); } });
    montar(); desenhar();
  }

  const LABS = { bemmequer: labBemMeQuer, portas: labPortas, gavetas: labGavetas, enderecos: labEnderecos, pratos: labPratos };
