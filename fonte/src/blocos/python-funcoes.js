AULAS.push({
  id: "python-funcoes",
  modulo: "python",
  titulo: "Funções em Python",
  resumo: "def, valores padrão, *args e lambda.",
  ideia: `
<p>Funções em Python se criam com <code>def</code>. Não é preciso dizer o tipo dos parâmetros nem do retorno.</p>
<ul>
  <li><strong>Valor padrão</strong>: <code>def saudar(nome, saudacao="Olá")</code>. Se ninguém passar a saudação, usa "Olá".</li>
  <li><strong>Argumento nomeado</strong>: <code>saudar(nome="Ana", saudacao="Oi")</code>. A ordem deixa de importar.</li>
  <li><strong>*args</strong>: aceita quantos argumentos vierem, recebidos como uma tupla.</li>
  <li><strong>lambda</strong>: uma função pequena, de uma expressão só, escrita sem nome. Muito usada como critério de ordenação.</li>
</ul>
<p>Uma função que não tem <code>return</code> devolve <code>None</code>.</p>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "Os jeitos de passar argumentos",
      codigo: R`def saudar(nome, saudacao="Olá", pontuacao="!"):
    return f"{saudacao}, {nome}{pontuacao}"

print(saudar("Ana"))
print(saudar("Bruno", "Bom dia"))
print(saudar("Carol", pontuacao="."))


def media(*valores):
    if not valores:              # nenhum valor recebido
        return 0
    return sum(valores) / len(valores)

print(media(7, 8, 9))
print(media(6, 7, 8, 9, 10))
print(media())


# lambda como critério de ordenação
alunos = [("Ana", 8.5), ("Beto", 9.7), ("Caio", 6.0)]
alunos.sort(key=lambda aluno: aluno[1], reverse=True)
print(alunos)


# Função que devolve outra função
def multiplicador(fator):
    return lambda x: x * fator

dobro = multiplicador(2)
print(dobro(21))`
    }
  ],
  pegadinhas: [
    "Nunca use lista ou dicionário como valor padrão: <code>def f(itens=[])</code>. A mesma lista é reaproveitada entre chamadas. Use <code>itens=None</code> e crie a lista dentro.",
    "Esquecer o <code>return</code> faz a função devolver None, e o erro aparece longe dali.",
    "Lambda serve para coisas curtas. Se precisar de mais de uma linha, escreva um def."
  ],
  lembrar: [
    "def nome(parametros): e o corpo indentado.",
    "Parâmetros com padrão vêm depois dos obrigatórios."
  ],
  exercicios: [
    {
      titulo: "Calculadora com dicionário",
      enunciado: "Crie calcular(op, a, b), em que op é \"soma\", \"sub\", \"mul\" ou \"div\". Trate divisão por zero e operação desconhecida.",
      dica: "Um dicionário que liga o nome da operação a uma função: {\"soma\": lambda a, b: a + b, ...}.",
      lang: "python",
      solucao: R`OPERACOES = {
    "soma": lambda a, b: a + b,
    "sub":  lambda a, b: a - b,
    "mul":  lambda a, b: a * b,
    "div":  lambda a, b: a / b,
}

def calcular(op, a, b):
    if op not in OPERACOES:
        return f"Operação desconhecida: {op}"
    if op == "div" and b == 0:
        return "Não dá para dividir por zero"
    return OPERACOES[op](a, b)

print(calcular("soma", 2, 3))
print(calcular("div", 10, 4))
print(calcular("div", 1, 0))
print(calcular("pot", 2, 3))`
    },
    {
      titulo: "Filtrar e transformar",
      enunciado: "Dada a lista [1, 2, 3, 4, 5, 6, 7, 8], pegue só os pares e eleve cada um ao quadrado. Faça de dois jeitos: com filter/map e com list comprehension.",
      dica: "filter(lambda x: x % 2 == 0, nums) e depois map(lambda x: x ** 2, ...). Lembre de envolver com list().",
      lang: "python",
      solucao: R`nums = [1, 2, 3, 4, 5, 6, 7, 8]

# Jeito 1: filter e map
pares = list(filter(lambda x: x % 2 == 0, nums))
quadrados = list(map(lambda x: x ** 2, pares))
print(quadrados)

# Jeito 2: list comprehension (mais comum em Python)
print([x ** 2 for x in nums if x % 2 == 0])`
    },
    {
      titulo: "Maior e menor de uma vez",
      enunciado: "Escreva extremos(lista) que devolve o menor e o maior valor ao mesmo tempo, sem usar min() e max().",
      dica: "Uma função Python pode devolver dois valores: return menor, maior. Quem chama recebe com a, b = extremos(...).",
      lang: "python",
      solucao: R`def extremos(lista):
    menor = maior = lista[0]
    for x in lista[1:]:
        if x < menor:
            menor = x
        if x > maior:
            maior = x
    return menor, maior

mn, mx = extremos([7, -2, 15, 3, 9])
print(f"Menor: {mn}, maior: {mx}")`
    }
  ]
});
