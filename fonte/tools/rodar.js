// Executa todos os exemplos e soluções; grava as saídas reais em dist/dados.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync, spawnSync } = require("child_process");
const os = require("os");

const raiz = path.resolve(__dirname, "..");
const ctx = {};
vm.createContext(ctx);
const pasta = path.join(raiz, "src/blocos");
const fonte = "const R = String.raw; const AULAS = [];\n" +
  fs.readdirSync(pasta).filter(f => f.endsWith(".js")).sort()
    .map(f => fs.readFileSync(path.join(pasta, f), "utf8")).join("\n") + "\nthis.AULAS = AULAS;";
vm.runInContext(fonte, ctx);
const AULAS = ctx.AULAS;

let falhas = 0;

function rodar(lang, codigo, entrada, rotulo, comoTerminal) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aula-"));
  let cmd, args;
  if (lang === "c") {
    fs.writeFileSync(path.join(dir, "p.c"), codigo);
    const r = spawnSync("gcc", ["-std=c11", "-Wall", "-Wextra", "-o", "p", "p.c", "-lm"], { cwd: dir, encoding: "utf8" });
    if (r.status !== 0 || r.stderr.trim()) {
      console.log(`!! ${rotulo}: gcc\n${r.stderr}`);
      if (r.status !== 0) { falhas++; return null; }
    }
    cmd = "./p"; args = [];
  } else if (lang === "java") {
    fs.writeFileSync(path.join(dir, "Main.java"), codigo);
    cmd = "java"; args = ["-Dstdout.encoding=UTF-8", "Main.java"];
  } else if (lang === "python") {
    fs.writeFileSync(path.join(dir, "p.py"), codigo);
    cmd = "python3"; args = ["-I", "p.py"];
  } else return null;   // pseudocódigo e texto não são executados

  if (comoTerminal) {
    const t = spawnSync("python3", [path.join(__dirname, "transcrito.py"), dir, entrada, cmd, ...args], {
      encoding: "utf8", env: { ...process.env, JAVA_TOOL_OPTIONS: "", _JAVA_OPTIONS: "", LANG: "C.UTF-8" }
    });
    const segs = JSON.parse(t.stdout);
    return segs.map(s => [s[0], s[1].replace(/^Picked up.*\n/gm, "")]).filter(s => s[1]);
  }
  const r = spawnSync(cmd, args, {
    cwd: dir, input: entrada ? entrada + "\n" : "", encoding: "utf8", timeout: 20000,
    env: { ...process.env, JAVA_TOOL_OPTIONS: "", _JAVA_OPTIONS: "", LANG: "C.UTF-8", PYTHONIOENCODING: "utf-8" }
  });
  const err = (r.stderr || "").replace(/^Picked up.*$/gm, "").trim();
  if (r.status !== 0 || err) {
    console.log(`!! ${rotulo}: status ${r.status}\n${err}`);
    if (r.status !== 0) falhas++;
  }
  return r.stdout;
}

for (const a of AULAS) {
  (a.exemplos || []).forEach((ex, i) => {
    const out = rodar(ex.lang, ex.codigo, ex.entrada, `${a.id} exemplo ${i + 1}`);
    if (out != null) ex.saida = out;
    if (ex.entrada) {
      ex.terminal = rodar(ex.lang, ex.codigo, ex.entrada, `${a.id} exemplo ${i + 1} (terminal)`, true);
      if (process.env.VER) console.log(a.id, JSON.stringify(ex.terminal));
    }
  });
  (a.exercicios || []).forEach((ex, i) => {
    if (ex.lang === "texto") return;
    const out = rodar(ex.lang, ex.solucao, ex.teste, `${a.id} exercício ${i + 1}`);
    if (process.env.VER && out != null) console.log(`--- ${a.id} ex ${i + 1}\n${out}`);
  });
}

fs.mkdirSync(path.join(raiz, "dist"), { recursive: true });
fs.writeFileSync(path.join(raiz, "dist/aulas.json"), JSON.stringify(AULAS));
console.log(`${AULAS.length} aulas, falhas: ${falhas}`);
