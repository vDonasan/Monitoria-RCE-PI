AULAS.push({
  id: "python-arquivos",
  modulo: "python",
  titulo: "Arquivos: TXT, JSON e CSV",
  resumo: "Salvar e carregar dados com with open, json e csv.",
  ideia: `
<p>Em Python, a forma certa de abrir arquivos é com <code>with open(...) as f:</code>. Quando o bloco termina, o arquivo é fechado sozinho, mesmo se der erro no meio.</p>
<table class="tabela">
  <thead><tr><th>Formato</th><th>Bom para</th><th>Módulo</th></tr></thead>
  <tbody>
    <tr><td>TXT</td><td>texto livre, logs</td><td>nenhum, só <code>open</code></td></tr>
    <tr><td>JSON</td><td>listas e dicionários, com qualquer estrutura</td><td><code>json</code></td></tr>
    <tr><td>CSV</td><td>tabelas que abrem no Excel</td><td><code>csv</code></td></tr>
  </tbody>
</table>
<p>Sempre passe <code>encoding="utf-8"</code>. Sem isso, no Windows, "ação" pode virar "aÃ§Ã£o".</p>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "Os três formatos",
      codigo: R`import csv
import json

# --- TXT ---
with open("diario.txt", "w", encoding="utf-8") as f:
    f.write("Estudei ponteiros\n")
    f.write("Fiz 3 exercícios\n")

with open("diario.txt", encoding="utf-8") as f:
    for linha in f:
        print("TXT:", linha.strip())

# --- JSON ---
dados = {"nome": "Ana", "notas": [8, 9, 10], "ativa": True}
with open("aluna.json", "w", encoding="utf-8") as f:
    json.dump(dados, f, indent=2, ensure_ascii=False)

with open("aluna.json", encoding="utf-8") as f:
    lido = json.load(f)
print("JSON:", lido["nome"], lido["notas"])

# --- CSV ---
alunos = [{"Nome": "Ana", "Nota": 9}, {"Nome": "Bruno", "Nota": 7}]
with open("notas.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["Nome", "Nota"])
    w.writeheader()
    w.writerows(alunos)

with open("notas.csv", newline="", encoding="utf-8") as f:
    for linha in csv.DictReader(f):
        print("CSV:", linha["Nome"], float(linha["Nota"]))`,
      nota: "O CSV devolve tudo como texto. Por isso há o float() na última linha."
    }
  ],
  pegadinhas: [
    "Abrir com \"w\" apaga o conteúdo anterior. Para acrescentar, use \"a\".",
    "Ler um arquivo que não existe dá <code>FileNotFoundError</code>. Use try/except para começar com dados vazios na primeira execução.",
    "No CSV, esquecer <code>newline=\"\"</code> cria linhas em branco extras no Windows.",
    "<code>json.dump</code> sem <code>ensure_ascii=False</code> grava \"Jo\\u00e3o\" em vez de \"João\". Funciona, mas fica ilegível."
  ],
  lembrar: [
    "with open(arquivo, modo, encoding=\"utf-8\") as f:",
    "JSON para estrutura, CSV para tabela."
  ],
  exercicios: [
    {
      titulo: "Lista de tarefas que não se perde",
      enunciado: "Guarde tarefas em tarefas.json. Cada tarefa tem descrição e feita (True/False). Faça as funções carregar, salvar, adicionar e concluir.",
      dica: "carregar() usa try/except FileNotFoundError e devolve [] na primeira vez. Toda alteração termina com salvar().",
      lang: "python",
      solucao: R`import json

ARQUIVO = "tarefas.json"

def carregar():
    try:
        with open(ARQUIVO, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def salvar(tarefas):
    with open(ARQUIVO, "w", encoding="utf-8") as f:
        json.dump(tarefas, f, indent=2, ensure_ascii=False)

def adicionar(tarefas, descricao):
    tarefas.append({"descricao": descricao, "feita": False})
    salvar(tarefas)

def concluir(tarefas, posicao):
    if 0 <= posicao < len(tarefas):
        tarefas[posicao]["feita"] = True
        salvar(tarefas)

def listar(tarefas):
    for i, t in enumerate(tarefas):
        marca = "x" if t["feita"] else " "
        print(f"{i} [{marca}] {t['descricao']}")

tarefas = carregar()
adicionar(tarefas, "Revisar ponteiros")
adicionar(tarefas, "Lista de Python")
concluir(tarefas, 0)
listar(tarefas)`
    },
    {
      titulo: "Boletim em CSV",
      enunciado: "Com uma lista de alunos (nome e 3 notas), calcule a média de cada um e salve boletim.csv com as colunas Nome, Média e Situação.",
      dica: "csv.DictWriter com fieldnames=[\"Nome\", \"Média\", \"Situação\"]. Formate a média com f\"{media:.1f}\".",
      lang: "python",
      solucao: R`import csv

alunos = [
    {"nome": "Ana",   "notas": [8, 9, 7.5]},
    {"nome": "Bruno", "notas": [5, 6, 4]},
    {"nome": "Carla", "notas": [7, 7, 6.5]},
]

with open("boletim.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=["Nome", "Média", "Situação"])
    w.writeheader()
    for a in alunos:
        media = sum(a["notas"]) / len(a["notas"])
        w.writerow({
            "Nome": a["nome"],
            "Média": f"{media:.1f}",
            "Situação": "Aprovado" if media >= 6 else "Reprovado",
        })

with open("boletim.csv", encoding="utf-8") as f:
    print(f.read())`
    }
  ]
});
