// Provoca cada erro do catálogo e guarda a mensagem exata em dist/erros.json
const fs = require("fs");
const path = require("path");
const os = require("os");
const vm = require("vm");
const { spawnSync } = require("child_process");

const raiz = path.resolve(__dirname, "..");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(raiz, "src/extras/erros.js"), "utf8") + "\nthis.ERROS = ERROS;", ctx);
const ERROS = ctx.ERROS;

const SINAIS = {
  SIGSEGV: "Segmentation fault (core dumped)",
  SIGFPE: "Floating point exception (core dumped)",
  SIGABRT: "Aborted (core dumped)"
};
const env = { ...process.env, LANG: "C.UTF-8", LC_ALL: "C.UTF-8", JAVA_TOOL_OPTIONS: "", _JAVA_OPTIONS: "", JDK_JAVA_OPTIONS: "" };
const run = (cmd, args, cwd, input) => spawnSync(cmd, args, { cwd, input: input ? input + "\n" : "", encoding: "utf8", timeout: 20000, env });
const limpa = s => (s || "").split("\n").filter(l => !/Picked up/.test(l)).join("\n");

function trechoGcc(stderr, filtro) {
  let linhas = limpa(stderr).split("\n")
    .filter(l => !/: In function|: At top level/.test(l))
    .map(l => l.replace(/\/tmp\/[^ :]+\.o/g, "/tmp/ccA1b2C3.o"));
  const re = new RegExp(filtro || "error|warning|undefined reference");
  const ini = linhas.findIndex(l => re.test(l));
  if (ini < 0) return null;
  // inclui a linha anterior se for do ligador ("in function `main'")
  let comeco = ini > 0 && /in function `/.test(linhas[ini - 1]) ? ini - 1 : ini;
  const out = [];
  for (let i = comeco; i < linhas.length && out.length < 9; i++) {
    const l = linhas[i];
    const cabecalho = /^programa\.c:\d+:\d+: (error|warning):/.test(l);
    if (i > ini && cabecalho) break;
    out.push(l);
  }
  const collect = linhas.find(l => /collect2/.test(l));
  if (collect && !out.includes(collect)) out.push(collect);
  return out.join("\n").replace(/\s+$/, "");
}

let falhas = 0;
for (const e of ERROS) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "erro-"));
  let msg = null, saida = null;

  if (e.lang === "c") {
    fs.writeFileSync(path.join(dir, "programa.c"), e.codigo);
    const args = ["-std=c11", "-Wall", "-Wextra", "programa.c", "-o", "programa"];
    if (!e.semLm) args.push("-lm");
    const c = run("gcc", args, dir);
    if (c.status !== 0 || (e.tipo === "aviso")) msg = trechoGcc(c.stderr, e.filtro);
    if (c.status === 0 && !e.naoExecuta && (e.tipo === "execucao" || e.tipo === "logica")) {
      const r = run("./programa", [], dir, e.entrada);
      const err = limpa(r.stderr).trim();
      const partes = [];
      if (err) partes.push(err);
      if (r.signal && SINAIS[r.signal]) partes.push(SINAIS[r.signal]);
      if (e.tipo === "execucao") msg = partes.join("\n") || null;
      else saida = r.stdout;
    }
  } else if (e.lang === "java") {
    if (e.comando) {
      const r = run(e.comando[0], e.comando.slice(1), dir);
      msg = limpa(r.stderr).trim();
    } else {
      const arq = e.arquivo || "Main.java";
      fs.writeFileSync(path.join(dir, arq), e.codigo);
      const c = run("javac", ["-g", arq], dir);
      if (c.status !== 0) {
        msg = limpa(c.stderr).trim();
      } else {
        const r = run("java", ["Main"], dir, e.entrada);
        msg = limpa(r.stderr).trim();
        saida = r.stdout;
      }
    }
  } else if (e.lang === "python") {
    fs.writeFileSync(path.join(dir, "programa.py"), e.codigo);
    const r = run("python3", ["-I", "programa.py"], dir, e.entrada);
    msg = limpa(r.stderr).trim().replace(/File "[^"]*programa\.py"/g, 'File "programa.py"');
    saida = r.stdout;
  }

  e.mensagem = msg;
  if (saida != null && (e.semMensagem || e.tipo === "execucao")) e.saida = saida;
  const esperaMsg = !e.semMensagem;
  if (esperaMsg && !msg) { falhas++; console.log(`!! ${e.id}: nenhuma mensagem capturada`); }
  if (process.env.VER) console.log(`\n=== ${e.id} [${e.tipo}]\n${msg || "(sem mensagem)"}${e.saida ? "\n--- saída:\n" + e.saida : ""}`);
}

fs.writeFileSync(path.join(raiz, "dist/erros.json"), JSON.stringify(ERROS));
console.log(`${ERROS.length} erros, sem mensagem inesperada: ${falhas}`);
