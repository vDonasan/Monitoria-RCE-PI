AULAS.push({
  id: "python-colecoes",
  modulo: "python",
  titulo: "Listas e dicionários",
  resumo: "Guardar vários valores: em fila, com list, ou por nome, com dict.",
  ideia: `
<p>Uma <strong>lista</strong> é uma fila numerada que pode crescer, diminuir e misturar tipos: <code>[8.5, 7.0, 9.2]</code>. Você acessa pela posição, a partir de 0.</p>
<p>Um <strong>dicionário</strong> é como uma agenda de contatos: você procura pelo nome (a <strong>chave</strong>) e encontra o telefone (o <strong>valor</strong>). <code>{"Ana": "9999-0001"}</code>.</p>
<table class="tabela">
  <thead><tr><th>Quero…</th><th>Lista</th><th>Dicionário</th></tr></thead>
  <tbody>
    <tr><td>Criar vazio</td><td><code>notas = []</code></td><td><code>agenda = {}</code></td></tr>
    <tr><td>Adicionar</td><td><code>notas.append(9)</code></td><td><code>agenda["Bia"] = "9888"</code></td></tr>
    <tr><td>Ler</td><td><code>notas[0]</code></td><td><code>agenda["Bia"]</code></td></tr>
    <tr><td>Testar se existe</td><td><code>9 in notas</code></td><td><code>"Bia" in agenda</code></td></tr>
    <tr><td>Tamanho</td><td><code>len(notas)</code></td><td><code>len(agenda)</code></td></tr>
  </tbody>
</table>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "Listas na prática",
      codigo: R`notas = [8.5, 7.0, 9.2, 6.8]
notas.append(10.0)
notas.insert(0, 5.0)
print(notas)
print("Primeira:", notas[0], "| Última:", notas[-1])
print("Do índice 1 ao 3:", notas[1:4])

media = sum(notas) / len(notas)
print(f"Média: {media:.2f} | Maior: {max(notas)} | Menor: {min(notas)}")

# List comprehension: uma lista nova a partir de outra
aprovadas = [n for n in notas if n >= 7]
print("Notas 7 ou mais:", aprovadas)

for i, n in enumerate(notas, start=1):
    print(f"Prova {i}: {n}")`
    },
    {
      lang: "python",
      titulo: "Dicionários na prática",
      codigo: R`aluno = {"nome": "João", "curso": "ADS", "notas": [8, 9, 7]}

print(aluno["nome"])
aluno["turma"] = "A1"                    # adiciona uma chave nova
print(aluno.get("email", "sem e-mail"))  # get não dá erro se faltar

for chave, valor in aluno.items():
    print(f"{chave}: {valor}")

# Contar palavras: o uso clássico de dicionário
frase = "o rato roeu a roupa do rei de roma e o rato fugiu"
contagem = {}
for palavra in frase.split():
    contagem[palavra] = contagem.get(palavra, 0) + 1
print(contagem["rato"], contagem["o"])`
    }
  ],
  pegadinhas: [
    "<code>dic[\"chave\"]</code> com uma chave que não existe dá <code>KeyError</code>. Use <code>dic.get(\"chave\")</code> ou teste com <code>in</code> antes.",
    "<code>b = a</code> com listas não copia: as duas variáveis apontam para a mesma lista. Mudou uma, mudou a outra. Para copiar, use <code>b = a.copy()</code>.",
    "<code>lista.sort()</code> ordena a própria lista e devolve None. <code>sorted(lista)</code> devolve uma lista nova ordenada."
  ],
  lembrar: [
    "Acessa por posição? Lista. Acessa por nome? Dicionário.",
    "notas[-1] é o último elemento."
  ],
  exercicios: [
    {
      titulo: "Agenda com menu",
      enunciado: "Faça uma agenda com dicionário {nome: telefone} e um menu: 1 adicionar, 2 buscar, 3 listar, 4 sair.",
      dica: "while True com break na opção 4. Para buscar, agenda.get(nome, \"Não encontrado\").",
      lang: "python",
      teste: "1\nAna\n9999-0001\n2\nAna\n3\n4",
      solucao: R`agenda = {}

while True:
    op = input("\n1 Adicionar | 2 Buscar | 3 Listar | 4 Sair: ")
    if op == "1":
        nome = input("Nome: ")
        agenda[nome] = input("Telefone: ")
        print("Salvo.")
    elif op == "2":
        nome = input("Buscar: ")
        print(agenda.get(nome, "Não encontrado"))
    elif op == "3":
        if not agenda:
            print("Agenda vazia.")
        for nome, tel in sorted(agenda.items()):
            print(f"  {nome}: {tel}")
    elif op == "4":
        break
    else:
        print("Opção inválida.")`
    },
    {
      titulo: "Raio-x de uma frase",
      enunciado: "Leia uma frase e mostre: número de palavras, número de vogais (incluindo acentuadas) e a palavra mais longa.",
      dica: "max(palavras, key=len) acha a mais longa. Para as vogais, use uma string com todas: \"aeiouáéíóúâêôãõà\".",
      lang: "python",
      teste: "A programação é uma ferramenta incrível",
      solucao: R`frase = input("Frase: ")
palavras = frase.split()
VOGAIS = "aeiouáéíóúâêôãõà"

qtd_vogais = 0
for letra in frase.lower():
    if letra in VOGAIS:
        qtd_vogais += 1

print(f"Palavras: {len(palavras)}")
print(f"Vogais: {qtd_vogais}")
print(f"Mais longa: {max(palavras, key=len)}")`
    },
    {
      titulo: "Matriz 3x3",
      enunciado: "Leia uma matriz 3x3, uma linha por vez com os números separados por espaço. Mostre a soma de cada linha, de cada coluna e da diagonal principal.",
      dica: "Matriz é lista de listas: m[linha][coluna]. Para a coluna j, some m[0][j] + m[1][j] + m[2][j].",
      lang: "python",
      teste: "1 2 3\n4 5 6\n7 8 9",
      solucao: R`m = []
for i in range(3):
    linha = [int(x) for x in input(f"Linha {i + 1}: ").split()]
    m.append(linha)

for i in range(3):
    print(f"Linha {i + 1}: {sum(m[i])}")

for j in range(3):
    print(f"Coluna {j + 1}: {sum(m[i][j] for i in range(3))}")

print(f"Diagonal: {sum(m[i][i] for i in range(3))}")`
    }
  ]
});
