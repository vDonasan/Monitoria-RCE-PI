AULAS.push({
  id: "python-basico",
  modulo: "python",
  titulo: "Primeiros passos em Python",
  resumo: "Variáveis sem declarar tipo, input, f-strings e a indentação que manda.",
  ideia: `
<p>Python tem menos cerimônia. Não há <code>main</code>, nem ponto e vírgula, nem declaração de tipo: você escreve <code>idade = 20</code> e o Python entende que é um inteiro.</p>
<p>Em vez de chaves, Python usa a <strong>indentação</strong> (os espaços no começo da linha) para saber o que está dentro de um <code>if</code> ou de um laço. Ela não é estética: é parte da sintaxe. Use sempre 4 espaços.</p>
<table class="tabela">
  <thead><tr><th>Em C</th><th>Em Python</th></tr></thead>
  <tbody>
    <tr><td><code>if (x &gt; 0) { ... }</code></td><td><code>if x &gt; 0:</code> e o bloco indentado</td></tr>
    <tr><td><code>for (i = 0; i &lt; 5; i++)</code></td><td><code>for i in range(5):</code></td></tr>
    <tr><td><code>&amp;&amp;</code>, <code>||</code>, <code>!</code></td><td><code>and</code>, <code>or</code>, <code>not</code></td></tr>
    <tr><td><code>printf("%d", x)</code></td><td><code>print(x)</code> ou <code>print(f"{x}")</code></td></tr>
  </tbody>
</table>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "Lendo, convertendo e mostrando",
      entrada: "Lia\n2004\n1.62",
      codigo: R`nome = input("Nome: ")
ano = int(input("Ano de nascimento: "))      # input sempre devolve texto
altura = float(input("Altura: "))

idade = 2026 - ano
print(f"Olá, {nome}! Você faz {idade} anos em 2026.")
print(f"Altura: {altura:.2f} m")
print(type(nome), type(ano), type(altura))

# Troca de valores sem variável auxiliar
a, b = 1, 2
a, b = b, a
print(a, b)

# Divisões
print(7 / 2)    # divisão real
print(7 // 2)   # divisão inteira
print(7 % 2)    # resto`
    },
    {
      lang: "python",
      titulo: "if, for e while",
      codigo: R`nota = 7.5
if nota >= 9:
    print("A")
elif nota >= 7:
    print("B")
else:
    print("C")

for i in range(1, 6):        # 1, 2, 3, 4, 5 (o 6 fica de fora)
    print(i, end=" ")
print()

n = 1
while n <= 100:
    print(n, end=" ")
    n *= 3
print()

# Python aceita comparação encadeada
idade = 30
print(18 <= idade <= 65)`
    }
  ],
  pegadinhas: [
    "<code>input()</code> devolve texto. <code>input() + 1</code> dá erro: converta com <code>int()</code> ou <code>float()</code> antes.",
    "Misturar Tab e espaços na indentação gera <code>IndentationError</code>. Configure o editor para usar 4 espaços.",
    "<code>range(1, 10)</code> vai até 9. O número final nunca entra.",
    "<code>7 / 2</code> dá 3.5 em Python, diferente de C. Para a divisão inteira, use <code>//</code>."
  ],
  lembrar: [
    "Dois pontos no fim do if/for/while, bloco indentado embaixo.",
    "f-string: <code>f\"Texto {variavel:.2f}\"</code>."
  ],
  exercicios: [
    {
      titulo: "Média ponderada",
      enunciado: "Leia 3 notas e 3 pesos. Mostre a média ponderada com 2 casas e se o aluno foi aprovado (média 6 ou mais).",
      dica: "media = (n1*p1 + n2*p2 + n3*p3) / (p1 + p2 + p3)",
      lang: "python",
      teste: "8\n2\n6\n3\n9\n5",
      solucao: R`notas = []
pesos = []
for i in range(1, 4):
    notas.append(float(input(f"Nota {i}: ")))
    pesos.append(float(input(f"Peso {i}: ")))

soma = 0
for n, p in zip(notas, pesos):
    soma += n * p
media = soma / sum(pesos)

situacao = "Aprovado" if media >= 6 else "Reprovado"
print(f"Média: {media:.2f} ({situacao})")`
    },
    {
      titulo: "FizzBuzz curto",
      enunciado: "Resolva o FizzBuzz de 1 a 20 em poucas linhas, usando o operador ternário do Python.",
      dica: "\"Fizz\" if i % 3 == 0 else i. Encadeie para os outros casos.",
      lang: "python",
      solucao: R`for i in range(1, 21):
    print("FizzBuzz" if i % 15 == 0 else
          "Fizz" if i % 3 == 0 else
          "Buzz" if i % 5 == 0 else i)`
    },
    {
      titulo: "Iniciais do nome",
      enunciado: "Leia um nome completo e mostre as iniciais em maiúsculas, por exemplo \"maria da silva\" vira \"M.D.S.\".",
      dica: "nome.split() separa em palavras. palavra[0] pega a primeira letra. .upper() deixa maiúscula.",
      lang: "python",
      teste: "maria da silva",
      solucao: R`nome = input("Nome completo: ")

iniciais = ""
for palavra in nome.split():
    iniciais += palavra[0].upper() + "."

print(iniciais)`
    }
  ]
});
