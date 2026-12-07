AULAS.push({
  id: "python-strings",
  titulo: "Textos (strings)",
  resumo: "Índices, fatiamento, os métodos mais úteis e formatação com f-strings.",
  ideia: `
<p>Em Python, texto é do tipo <code>str</code> e pode ser escrito com aspas simples ou duplas: <code>'Ana'</code> e <code>"Ana"</code> são a mesma coisa. Para textos de várias linhas, use três aspas: <code>"""…"""</code>.</p>
<h3>Índices e fatiamento</h3>
<p>Cada caractere tem uma posição, começando em 0. Índices negativos contam do fim: <code>-1</code> é o último.</p>
<table class="tabela">
  <thead><tr><th>Com s = "Python"</th><th>Resultado</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>s[0]</code></td><td>'P'</td><td>primeiro caractere</td></tr>
    <tr><td><code>s[-1]</code></td><td>'n'</td><td>último caractere</td></tr>
    <tr><td><code>s[0:3]</code></td><td>'Pyt'</td><td>do 0 até antes do 3</td></tr>
    <tr><td><code>s[2:]</code></td><td>'thon'</td><td>do 2 até o fim</td></tr>
    <tr><td><code>s[:2]</code></td><td>'Py'</td><td>do começo até antes do 2</td></tr>
    <tr><td><code>s[::-1]</code></td><td>'nohtyP'</td><td>de trás para frente</td></tr>
    <tr><td><code>len(s)</code></td><td>6</td><td>tamanho</td></tr>
  </tbody>
</table>
<p>Fatiar nunca dá erro por passar do fim: <code>s[2:100]</code> simplesmente devolve até onde existe.</p>
<h3>Métodos mais usados</h3>
<table class="tabela">
  <thead><tr><th>Método</th><th>Exemplo</th><th>Resultado</th></tr></thead>
  <tbody>
    <tr><td><code>upper()</code>, <code>lower()</code>, <code>title()</code></td><td><code>"maria silva".title()</code></td><td>'Maria Silva'</td></tr>
    <tr><td><code>strip()</code></td><td><code>"  oi  ".strip()</code></td><td>'oi'</td></tr>
    <tr><td><code>split(sep)</code></td><td><code>"a;b;c".split(";")</code></td><td>['a', 'b', 'c']</td></tr>
    <tr><td><code>sep.join(lista)</code></td><td><code>"-".join(["a", "b"])</code></td><td>'a-b'</td></tr>
    <tr><td><code>replace(a, b)</code></td><td><code>"3,14".replace(",", ".")</code></td><td>'3.14'</td></tr>
    <tr><td><code>find(t)</code></td><td><code>"banana".find("na")</code></td><td>2 (ou -1)</td></tr>
    <tr><td><code>count(t)</code></td><td><code>"banana".count("a")</code></td><td>3</td></tr>
    <tr><td><code>startswith(t)</code>, <code>endswith(t)</code></td><td><code>"foto.png".endswith(".png")</code></td><td>True</td></tr>
    <tr><td><code>isdigit()</code>, <code>isalpha()</code></td><td><code>"2025".isdigit()</code></td><td>True</td></tr>
    <tr><td><code>in</code></td><td><code>"py" in "python"</code></td><td>True</td></tr>
  </tbody>
</table>
<p>Strings são <strong>imutáveis</strong>: os métodos devolvem um texto novo e não alteram o original. Para guardar o resultado, atribua: <code>nome = nome.strip()</code>.</p>
<h3>f-strings: formatação</h3>
<p>Coloque um <code>f</code> antes das aspas e escreva variáveis ou contas entre chaves: <code>f"Total: {preco * qtd}"</code>. Depois de dois pontos vem o formato:</p>
<table class="tabela">
  <thead><tr><th>Formato</th><th>Exemplo</th><th>Resultado</th></tr></thead>
  <tbody>
    <tr><td><code>:.2f</code></td><td><code>f"{3.14159:.2f}"</code></td><td>'3.14'</td></tr>
    <tr><td><code>:&gt;8</code> e <code>:&lt;8</code></td><td><code>f"[{'oi':&gt;8}]"</code></td><td>'[      oi]'</td></tr>
    <tr><td><code>:05d</code></td><td><code>f"{42:05d}"</code></td><td>'00042'</td></tr>
    <tr><td><code>:,</code></td><td><code>f"{1234567:,}"</code></td><td>'1,234,567'</td></tr>
    <tr><td><code>:.1%</code></td><td><code>f"{0.256:.1%}"</code></td><td>'25.6%'</td></tr>
  </tbody>
</table>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "Limpando e analisando um texto",
      codigo: R`nome = "   joão   DA silva  "
nome = " ".join(nome.split()).title()      # tira espaços extras e capitaliza
print(f"[{nome}]")

partes = nome.split()
print("Primeiro nome:", partes[0])
print("Último sobrenome:", partes[-1])
print("Iniciais:", "".join(p[0] for p in partes))

palavra = "Arara"
limpa = palavra.lower()
print(f"{palavra} é palíndromo? {limpa == limpa[::-1]}")

data = "19/11/2026"
dia, mes, ano = data.split("/")
print(f"Dia {dia}, mês {mes}, ano {ano}")

# Tabela alinhada com f-strings
produtos = [("Caderno", 18.9), ("Caneta", 3.5), ("Mochila", 129.9)]
for nome_p, preco in produtos:
    print(f"{nome_p:<10}R$ {preco:>8.2f}")`,
      explica: [
        "<code>nome.split()</code> sem argumento separa por qualquer quantidade de espaços e ignora os das pontas. Juntando de volta com <code>\" \".join</code>, sobra só um espaço entre as palavras.",
        "<code>partes[-1]</code> pega o último elemento, seja qual for o tamanho da lista.",
        "<code>limpa[::-1]</code> inverte o texto. Comparar com o original diz se é palíndromo.",
        "<code>dia, mes, ano = data.split(\"/\")</code> desempacota a lista de 3 partes em 3 variáveis de uma vez.",
        "<code>{nome_p:&lt;10}</code> alinha à esquerda em 10 espaços; <code>{preco:&gt;8.2f}</code> alinha à direita em 8, com 2 casas decimais."
      ]
    }
  ],
  pegadinhas: [
    "<code>s.upper()</code> sozinho numa linha não muda s. Strings são imutáveis: <code>s = s.upper()</code>.",
    "<code>s[0] = \"X\"</code> dá erro (<em>'str' object does not support item assignment</em>). Monte um texto novo: <code>s = \"X\" + s[1:]</code>.",
    "Somar texto com número: <code>\"Idade: \" + 20</code> dá <code>TypeError</code>. Use f-string ou <code>str(20)</code>.",
    "Esquecer o <code>f</code> antes das aspas: <code>\"Total: {total}\"</code> imprime as chaves literalmente."
  ],
  lembrar: [
    "s[0] primeiro, s[-1] último, s[a:b] do a até antes do b.",
    "split separa, join junta.",
    "f\"{valor:.2f}\" para formatar."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Contar letras",
      enunciado: "Leia uma palavra e uma letra, e mostre quantas vezes a letra aparece na palavra, sem diferenciar maiúsculas de minúsculas.",
      dica: "Converta as duas para minúsculas com lower() e use count().",
      lang: "python",
      teste: "Paralelepípedo\np",
      solucao: R`palavra = input("Palavra: ").lower()
letra = input("Letra: ").lower()
print(f"A letra '{letra}' aparece {palavra.count(letra)} vez(es).")`
    },
    {
      nivel: 2,
      titulo: "Censurar palavras",
      enunciado: "Leia uma frase e troque as palavras \"chato\" e \"feio\" por asteriscos do mesmo tamanho, sem diferenciar maiúsculas.",
      dica: "Separe com split(). Para cada palavra, se palavra.lower() estiver na lista proibida, troque por \"*\" * len(palavra). Junte com \" \".join.",
      lang: "python",
      teste: "Que filme Chato e feio",
      solucao: R`PROIBIDAS = {"chato", "feio"}

frase = input("Frase: ")
resultado = []
for palavra in frase.split():
    if palavra.lower() in PROIBIDAS:
        resultado.append("*" * len(palavra))
    else:
        resultado.append(palavra)

print(" ".join(resultado))`
    },
    {
      nivel: 3,
      titulo: "Cifra de César",
      enunciado: "Leia uma mensagem e um deslocamento N. Troque cada letra pela letra N posições à frente no alfabeto (com N = 3, \"abc\" vira \"def\" e \"xyz\" vira \"abc\"). Mantenha espaços e pontuação.",
      dica: "ord(c) dá o código de uma letra, chr(n) faz o caminho inverso. A posição no alfabeto é ord(c) - ord('a'). Use % 26 para dar a volta.",
      lang: "python",
      teste: "ataque ao amanhecer, zebra!\n3",
      solucao: R`def cifrar(texto, n):
    saida = ""
    for c in texto:
        if "a" <= c <= "z":
            saida += chr((ord(c) - ord("a") + n) % 26 + ord("a"))
        elif "A" <= c <= "Z":
            saida += chr((ord(c) - ord("A") + n) % 26 + ord("A"))
        else:
            saida += c
    return saida

msg = input("Mensagem: ")
n = int(input("Deslocamento: "))
codificada = cifrar(msg, n)
print("Cifrada:  ", codificada)
print("Decifrada:", cifrar(codificada, -n))`
    }
  ]
});

AULAS.push({
  id: "python-lacos",
  titulo: "Laços a fundo: for, range e while",
  resumo: "Repetir com for e while, range, enumerate, zip, break, continue e laços aninhados.",
  ideia: `
<p>O <code>for</code> do Python é diferente do de C e Java: ele não conta de um número a outro; ele <strong>percorre os itens de uma coleção</strong>, um de cada vez. "Para cada letra desta palavra", "para cada aluno desta lista".</p>
<p><code>for letra in "python":</code> roda 6 vezes, com <code>letra</code> valendo 'p', depois 'y', e assim por diante.</p>
<h3>range: quando você quer números</h3>
<table class="tabela">
  <thead><tr><th>Chamada</th><th>Gera</th></tr></thead>
  <tbody>
    <tr><td><code>range(5)</code></td><td>0, 1, 2, 3, 4</td></tr>
    <tr><td><code>range(1, 6)</code></td><td>1, 2, 3, 4, 5</td></tr>
    <tr><td><code>range(0, 20, 5)</code></td><td>0, 5, 10, 15</td></tr>
    <tr><td><code>range(10, 0, -1)</code></td><td>10, 9, … 1</td></tr>
  </tbody>
</table>
<p>O número final <strong>nunca</strong> entra. <code>range(1, 11)</code> vai de 1 a 10.</p>
<h3>Ajudantes do for</h3>
<ul>
  <li><code>enumerate(lista)</code> dá a posição e o item ao mesmo tempo: <code>for i, nome in enumerate(nomes):</code></li>
  <li><code>zip(a, b)</code> percorre duas listas lado a lado: <code>for nome, nota in zip(nomes, notas):</code></li>
  <li><code>reversed(lista)</code> percorre de trás para frente; <code>sorted(lista)</code>, em ordem.</li>
</ul>
<h3>while</h3>
<p>Repete enquanto a condição for verdadeira. Use quando não sabe quantas vezes vai repetir: "pergunte até a resposta ser válida". Um padrão muito comum em Python é <code>while True:</code> com um <code>break</code> lá dentro, quando a condição de saída aparece no meio do bloco.</p>
<h3>break, continue e else</h3>
<ul>
  <li><code>break</code>: sai do laço imediatamente.</li>
  <li><code>continue</code>: pula o resto desta volta e vai para a próxima.</li>
  <li><code>else</code> no laço: executa se o laço terminou <em>sem</em> break. Útil em buscas: "procurei em tudo e não achei".</li>
</ul>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "Os jeitos de usar o for",
      codigo: R`nomes = ["Ana", "Bruno", "Carla"]
notas = [8.5, 6.0, 9.2]

for nome in nomes:
    print(nome, end=" ")
print()

for i, nome in enumerate(nomes, start=1):
    print(f"{i}. {nome}")

for nome, nota in zip(nomes, notas):
    situacao = "aprovado" if nota >= 7 else "recuperação"
    print(f"{nome:<6} {nota:>4} {situacao}")

for n in range(10, 0, -2):
    print(n, end=" ")
print()

# Tabuada do 1 ao 3: laço dentro de laço
for a in range(1, 4):
    linha = ""
    for b in range(1, 6):
        linha += f"{a * b:4}"
    print(linha)`,
      explica: [
        "<code>print(nome, end=\" \")</code> troca a quebra de linha do final por um espaço, para imprimir tudo na mesma linha.",
        "<code>enumerate(nomes, start=1)</code> numera a partir de 1, que é mais natural para quem lê.",
        "<code>zip</code> anda nas duas listas ao mesmo tempo: na primeira volta, Ana e 8.5; na segunda, Bruno e 6.0.",
        "No laço aninhado, para cada valor de <code>a</code> o laço de dentro roda completo. São 3 × 5 = 15 contas."
      ]
    },
    {
      lang: "python",
      titulo: "while, break, continue e else",
      entrada: "abc\n-3\n7",
      codigo: R`# Repetir até a entrada ser válida
while True:
    texto = input("Digite um número positivo: ")
    if not texto.isdigit():
        print("  Isso não é um número inteiro positivo.")
        continue
    numero = int(texto)
    if numero > 0:
        break
    print("  Precisa ser maior que zero.")
print("Número aceito:", numero)

# else no for: só roda se não houve break
for d in range(2, numero):
    if numero % d == 0:
        print(f"{numero} não é primo: divisível por {d}")
        break
else:
    print(f"{numero} é primo")`,
      nota: "\"-3\" não passa no isdigit(), porque o sinal de menos não é um dígito. Por isso a mensagem é a de \"não é um número\"."
    }
  ],
  pegadinhas: [
    "Esperar que <code>range(1, 10)</code> inclua o 10. Não inclui.",
    "Alterar uma lista (remover itens) enquanto percorre a própria lista com for. Itens são pulados. Percorra uma cópia (<code>for x in lista[:]</code>) ou monte uma lista nova.",
    "Esquecer de atualizar a variável da condição no while: laço infinito. Para interromper um programa preso, use Ctrl+C no terminal.",
    "Indentação errada: uma linha que devia estar dentro do laço ficou fora (ou o contrário). Em Python, o recuo decide o que repete."
  ],
  lembrar: [
    "for percorre itens; range gera números (o final não entra).",
    "enumerate: posição e item. zip: duas listas juntas.",
    "while True + break quando a condição de saída aparece no meio."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Soma dos pares",
      enunciado: "Leia N e mostre a soma de todos os números pares de 1 até N.",
      dica: "range(2, n + 1, 2) gera só os pares. A função sum() soma tudo.",
      lang: "python",
      teste: "10",
      solucao: R`n = int(input("N: "))

# Jeito com laço
total = 0
for i in range(2, n + 1, 2):
    total += i
print("Soma dos pares:", total)

# Jeito curto
print("Conferindo:", sum(range(2, n + 1, 2)))`
    },
    {
      nivel: 2,
      titulo: "Caixa eletrônico",
      enunciado: "Leia um valor inteiro de saque e mostre quantas notas de 100, 50, 20, 10, 5 e 2 serão entregues, usando o menor número de notas. Valores impossíveis (como 1 ou 3) devem ser recusados.",
      dica: "Percorra a lista de notas da maior para a menor. Para cada uma: quantidade = valor // nota; valor = valor % nota. Se sobrar algo no fim, o valor é impossível.",
      lang: "python",
      teste: "387",
      solucao: R`NOTAS = [100, 50, 20, 10, 5, 2]

valor = int(input("Valor do saque: "))
resto = valor
entregar = []
for nota in NOTAS:
    qtd = resto // nota
    if qtd > 0:
        entregar.append((qtd, nota))
        resto -= qtd * nota

if resto != 0:
    print(f"Não é possível sacar R$ {valor} com essas notas.")
else:
    for qtd, nota in entregar:
        print(f"{qtd} nota(s) de R$ {nota}")

# Observação: este método "guloso" funciona para a maioria dos valores,
# mas falha em casos como 6 (5 + ? não fecha) apesar de 6 = 2 + 2 + 2.
# Tratar esses casos exige tentar combinações, um bom desafio extra.`
    },
    {
      nivel: 3,
      titulo: "Losango de asteriscos",
      enunciado: "Leia um número ímpar N e desenhe um losango de asteriscos com N linhas, centralizado. Para N = 5: 1, 3, 5, 3 e 1 asteriscos.",
      dica: "Para cada linha, calcule quantos asteriscos (largura) e quantos espaços à esquerda ((N - largura) // 2). Duas metades: crescendo e diminuindo.",
      lang: "python",
      teste: "7",
      solucao: R`n = int(input("N (ímpar): "))

larguras = list(range(1, n + 1, 2)) + list(range(n - 2, 0, -2))
for largura in larguras:
    espacos = (n - largura) // 2
    print(" " * espacos + "*" * largura)`
    }
  ]
});

AULAS.push({
  id: "python-excecoes",
  titulo: "Erros e exceções",
  resumo: "Entender as mensagens de erro do Python e tratar problemas com try e except.",
  ideia: `
<p>Quando algo dá errado durante a execução, o Python <strong>lança uma exceção</strong> e, se ninguém tratar, o programa para e mostra um <em>Traceback</em>. Ele assusta, mas é um ótimo amigo: diz exatamente o que e onde.</p>
<h3>Lendo um Traceback</h3>
<p>Leia de <strong>baixo para cima</strong>. A última linha diz o tipo do erro e a mensagem, por exemplo <code>ValueError: invalid literal for int() with base 10: 'abc'</code>. Logo acima vem o arquivo e a linha onde aconteceu.</p>
<h3>Erros mais comuns</h3>
<table class="tabela">
  <thead><tr><th>Erro</th><th>Exemplo que causa</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>ValueError</code></td><td><code>int("abc")</code></td><td>o tipo está certo, mas o valor não serve</td></tr>
    <tr><td><code>TypeError</code></td><td><code>"idade: " + 20</code></td><td>operação com tipos incompatíveis</td></tr>
    <tr><td><code>ZeroDivisionError</code></td><td><code>10 / 0</code></td><td>divisão por zero</td></tr>
    <tr><td><code>IndexError</code></td><td><code>[1, 2][5]</code></td><td>posição que não existe na lista</td></tr>
    <tr><td><code>KeyError</code></td><td><code>{"a": 1}["b"]</code></td><td>chave que não existe no dicionário</td></tr>
    <tr><td><code>NameError</code></td><td><code>print(nome)</code> sem criar nome</td><td>variável não definida (muitas vezes, erro de digitação)</td></tr>
    <tr><td><code>FileNotFoundError</code></td><td><code>open("naoexiste.txt")</code></td><td>arquivo não encontrado</td></tr>
    <tr><td><code>IndentationError</code></td><td>recuo errado</td><td>espaços no começo da linha inconsistentes</td></tr>
  </tbody>
</table>
<h3>try / except / else / finally</h3>
<ul>
  <li><code>try:</code> o código que pode falhar.</li>
  <li><code>except TipoDeErro:</code> o que fazer se aquele erro acontecer. Pode haver vários.</li>
  <li><code>else:</code> roda se <em>não</em> houve erro.</li>
  <li><code>finally:</code> roda sempre.</li>
</ul>
<p>Com <code>except ValueError as e:</code>, a variável <code>e</code> guarda o erro, e <code>print(e)</code> mostra a mensagem.</p>
<h3>raise: lançando o seu próprio erro</h3>
<p>Se uma função recebe um valor que não faz sentido, ela pode recusá-lo: <code>raise ValueError("a idade não pode ser negativa")</code>. Isso é melhor do que devolver um resultado errado em silêncio.</p>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "Ler um número sem o programa quebrar",
      entrada: "dez\n0\n4",
      codigo: R`def ler_inteiro(mensagem):
    while True:
        try:
            return int(input(mensagem))
        except ValueError:
            print("  Digite um número inteiro, como 7 ou 42.")


total = 120
while True:
    pessoas = ler_inteiro("Dividir a conta entre quantas pessoas? ")
    try:
        parte = total / pessoas
    except ZeroDivisionError:
        print("  Precisa ser pelo menos 1 pessoa.")
    else:
        print(f"Cada pessoa paga R$ {parte:.2f}")
        break
    finally:
        print("  (tentativa registrada)")`,
      explica: [
        "<code>return int(input(...))</code> dentro do try: se a conversão funcionar, a função já devolve o número e sai do laço. Se falhar, cai no except e o laço repete.",
        "No segundo bloco, o <code>else</code> só roda quando a divisão deu certo, e é lá que fica o <code>break</code>.",
        "O <code>finally</code> roda nas duas situações: com erro e sem erro. Repare que ele roda até depois do <code>break</code>."
      ]
    },
    {
      lang: "python",
      titulo: "raise: recusando valores inválidos",
      codigo: R`def calcular_imc(peso, altura):
    if peso <= 0 or altura <= 0:
        raise ValueError("peso e altura precisam ser positivos")
    return peso / altura ** 2


for peso, altura in [(70, 1.75), (80, 0), (-5, 1.6)]:
    try:
        print(f"IMC: {calcular_imc(peso, altura):.1f}")
    except ValueError as erro:
        print(f"Não calculado ({peso}, {altura}): {erro}")`
    }
  ],
  pegadinhas: [
    "<code>except:</code> sozinho, sem tipo, captura <em>tudo</em>, até o Ctrl+C e erros de digitação no seu código. Sempre diga qual erro espera.",
    "Colocar código demais dentro do try. Deixe ali só a linha que pode falhar; assim você sabe exatamente de onde veio o erro.",
    "Usar try/except para esconder um bug. Se o erro é do seu código (NameError, TypeError por descuido), corrija o código.",
    "Ler o Traceback de cima para baixo e se perder. Comece pela última linha."
  ],
  lembrar: [
    "Traceback: leia de baixo para cima.",
    "try / except Tipo / else / finally.",
    "raise ValueError(\"…\") para recusar valores inválidos."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Idade válida",
      enunciado: "Peça a idade até o usuário digitar um número inteiro entre 0 e 120. Mostre mensagens diferentes para texto inválido e para número fora da faixa.",
      dica: "while True com try: int(input()). Depois do try, teste a faixa com if.",
      lang: "python",
      teste: "trinta\n150\n30",
      solucao: R`while True:
    try:
        idade = int(input("Idade: "))
    except ValueError:
        print("Digite apenas números.")
        continue
    if 0 <= idade <= 120:
        break
    print("A idade precisa estar entre 0 e 120.")

print(f"Idade registrada: {idade}")`
    },
    {
      nivel: 2,
      titulo: "Busca segura no dicionário",
      enunciado: "Com o dicionário de preços {\"café\": 18.0, \"pão\": 0.8, \"leite\": 5.5}, leia o nome de um produto e a quantidade, e mostre o total. Trate produto inexistente (KeyError) e quantidade inválida (ValueError).",
      dica: "Dois except no mesmo try. Para o KeyError, mostre também a lista de produtos disponíveis.",
      lang: "python",
      teste: "café\n2",
      solucao: R`precos = {"café": 18.0, "pão": 0.8, "leite": 5.5}

try:
    produto = input("Produto: ").strip().lower()
    preco = precos[produto]
    qtd = int(input("Quantidade: "))
except KeyError:
    print(f"Produto não encontrado. Temos: {', '.join(precos)}")
except ValueError:
    print("A quantidade precisa ser um número inteiro.")
else:
    print(f"Total: R$ {preco * qtd:.2f}")`
    },
    {
      nivel: 3,
      titulo: "Média de um arquivo bagunçado",
      enunciado: "Crie um arquivo notas.txt com uma nota por linha, incluindo algumas linhas inválidas (vazias, com texto). Leia o arquivo, calcule a média só das notas válidas e informe em quais linhas havia problemas. Se o arquivo não existir, mostre uma mensagem clara.",
      dica: "enumerate(f, start=1) dá o número da linha. Troque vírgula por ponto antes do float(), porque muita gente digita 7,5.",
      lang: "python",
      solucao: R`with open("notas.txt", "w", encoding="utf-8") as f:
    f.write("8.5\n7,0\n\ndez\n9\n6.5\n")

try:
    with open("notas.txt", encoding="utf-8") as f:
        validas, problemas = [], []
        for numero, linha in enumerate(f, start=1):
            texto = linha.strip().replace(",", ".")
            try:
                validas.append(float(texto))
            except ValueError:
                problemas.append(numero)
except FileNotFoundError:
    print("O arquivo notas.txt não foi encontrado.")
else:
    if validas:
        print(f"Média de {len(validas)} notas: {sum(validas) / len(validas):.2f}")
    print(f"Linhas ignoradas: {problemas}")`
    }
  ]
});

AULAS.push({
  id: "python-classes",
  titulo: "Classes e objetos",
  resumo: "Criar seus próprios tipos com dados e comportamentos: __init__, self, métodos e herança.",
  ideia: `
<p>Até agora você guardou dados em variáveis soltas, listas e dicionários. Um aluno poderia ser <code>{"nome": "Ana", "notas": [8, 9]}</code>. Funciona, mas as funções que mexem nesse aluno ficam espalhadas pelo programa. Uma <strong>classe</strong> junta os dados <em>e</em> as ações sobre eles num lugar só.</p>
<p>Pense na classe como uma <strong>forma de bolo</strong> e nos objetos como os <strong>bolos</strong>: uma forma, vários bolos, cada um com sua cobertura.</p>
<h3>As peças</h3>
<table class="tabela">
  <thead><tr><th>Código</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>class Aluno:</code></td><td>define a classe (o nome começa com maiúscula, por convenção)</td></tr>
    <tr><td><code>def __init__(self, nome):</code></td><td>o construtor: roda quando o objeto é criado e prepara os atributos</td></tr>
    <tr><td><code>self.nome = nome</code></td><td>cria um atributo: um dado que pertence a este objeto</td></tr>
    <tr><td><code>def media(self):</code></td><td>um método: uma função que pertence à classe</td></tr>
    <tr><td><code>a = Aluno("Ana")</code></td><td>cria um objeto (o Python chama o __init__)</td></tr>
    <tr><td><code>a.media()</code></td><td>chama o método desse objeto</td></tr>
  </tbody>
</table>
<h3>O que é o self</h3>
<p><code>self</code> é o próprio objeto. Quando você escreve <code>ana.media()</code>, o Python chama <code>Aluno.media(ana)</code>, passando <code>ana</code> como <code>self</code>. Por isso todo método tem <code>self</code> como primeiro parâmetro, e por isso dentro dele os atributos se acessam com <code>self.nome</code>.</p>
<h3>__str__</h3>
<p>Definir o método <code>__str__</code> diz como o objeto aparece no <code>print</code>. Sem ele, aparece algo como <code>&lt;__main__.Aluno object at 0x7f…&gt;</code>.</p>
<h3>Herança</h3>
<p><code>class Bolsista(Aluno):</code> cria uma classe que herda tudo de Aluno e pode acrescentar ou substituir coisas. <code>super().__init__(…)</code> chama o construtor da classe mãe.</p>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "Uma classe Aluno completa",
      codigo: R`class Aluno:
    MEDIA_APROVACAO = 7       # atributo da classe: igual para todos

    def __init__(self, nome, matricula):
        self.nome = nome
        self.matricula = matricula
        self.notas = []        # cada aluno tem a sua própria lista

    def adicionar_nota(self, nota):
        if not 0 <= nota <= 10:
            raise ValueError("a nota precisa estar entre 0 e 10")
        self.notas.append(nota)

    def media(self):
        if not self.notas:
            return 0
        return sum(self.notas) / len(self.notas)

    def aprovado(self):
        return self.media() >= self.MEDIA_APROVACAO

    def __str__(self):
        situacao = "aprovado" if self.aprovado() else "reprovado"
        return f"{self.nome} ({self.matricula}): média {self.media():.1f}, {situacao}"


class Bolsista(Aluno):
    MEDIA_APROVACAO = 8       # bolsistas precisam de média maior

    def __init__(self, nome, matricula, bolsa):
        super().__init__(nome, matricula)
        self.bolsa = bolsa

    def __str__(self):
        return super().__str__() + f", bolsa de R$ {self.bolsa:.2f}"


ana = Aluno("Ana", 101)
ana.adicionar_nota(8)
ana.adicionar_nota(6.5)

beto = Bolsista("Beto", 102, 700)
beto.adicionar_nota(7.5)
beto.adicionar_nota(8)

for aluno in [ana, beto]:
    print(aluno)

try:
    ana.adicionar_nota(15)
except ValueError as e:
    print("Erro:", e)`,
      explica: [
        "<code>self.notas = []</code> dentro do <code>__init__</code> cria uma lista nova para cada aluno. Se a lista fosse criada fora, no corpo da classe, todos os alunos dividiriam a mesma.",
        "<code>MEDIA_APROVACAO</code> é um atributo da classe, compartilhado. <code>Bolsista</code> define o seu próprio valor, e <code>self.MEDIA_APROVACAO</code> encontra o certo para cada objeto.",
        "<code>aprovado()</code> chama outro método do mesmo objeto com <code>self.media()</code>.",
        "Em <code>Bolsista</code>, <code>super().__init__(nome, matricula)</code> reaproveita o construtor de Aluno, e <code>super().__str__()</code> reaproveita o texto, acrescentando a bolsa.",
        "Beto tem média 7.75: seria aprovado como aluno comum, mas não como bolsista. O mesmo método <code>aprovado()</code> deu respostas diferentes conforme a classe."
      ]
    }
  ],
  pegadinhas: [
    "Esquecer o <code>self</code> nos parâmetros do método: o erro é <em>takes 0 positional arguments but 1 was given</em>.",
    "Esquecer o <code>self.</code> antes do atributo: <code>nome = nome</code> cria uma variável local que some, em vez de guardar no objeto.",
    "Criar listas ou dicionários no corpo da classe esperando que cada objeto tenha o seu. Crie dentro do <code>__init__</code>.",
    "Chamar o método sem parênteses: <code>ana.media</code> é o método em si, não o resultado. Use <code>ana.media()</code>."
  ],
  lembrar: [
    "Classe é a forma; objeto é o bolo.",
    "__init__ prepara; self é o próprio objeto; __str__ define o print.",
    "Herança: class Filha(Mae) e super()."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Retângulo",
      enunciado: "Crie a classe Retangulo com largura e altura, e os métodos area(), perimetro() e eh_quadrado(). Crie dois retângulos e mostre os resultados.",
      dica: "Cada método é uma linha com return, usando self.largura e self.altura.",
      lang: "python",
      solucao: R`class Retangulo:
    def __init__(self, largura, altura):
        self.largura = largura
        self.altura = altura

    def area(self):
        return self.largura * self.altura

    def perimetro(self):
        return 2 * (self.largura + self.altura)

    def eh_quadrado(self):
        return self.largura == self.altura

    def __str__(self):
        return f"Retângulo {self.largura}x{self.altura}"


for r in [Retangulo(3, 4), Retangulo(5, 5)]:
    print(f"{r}: área {r.area()}, perímetro {r.perimetro()}, quadrado? {r.eh_quadrado()}")`
    },
    {
      nivel: 2,
      titulo: "Conta bancária com extrato",
      enunciado: "Crie a classe Conta com titular e saldo. Métodos: depositar(valor), sacar(valor) (que recusa valores inválidos ou maiores que o saldo, com raise) e extrato(), que mostra todas as operações feitas.",
      dica: "Guarde as operações numa lista self.historico, com tuplas como (\"depósito\", 100).",
      lang: "python",
      solucao: R`class Conta:
    def __init__(self, titular, saldo=0):
        self.titular = titular
        self.saldo = saldo
        self.historico = []

    def depositar(self, valor):
        if valor <= 0:
            raise ValueError("depósito precisa ser positivo")
        self.saldo += valor
        self.historico.append(("depósito", valor))

    def sacar(self, valor):
        if valor <= 0:
            raise ValueError("saque precisa ser positivo")
        if valor > self.saldo:
            raise ValueError(f"saldo insuficiente (saldo: {self.saldo:.2f})")
        self.saldo -= valor
        self.historico.append(("saque", valor))

    def extrato(self):
        print(f"Extrato de {self.titular}")
        for tipo, valor in self.historico:
            sinal = "+" if tipo == "depósito" else "-"
            print(f"  {tipo:<9} {sinal}{valor:>8.2f}")
        print(f"  {'saldo':<9} {self.saldo:>9.2f}")


c = Conta("Ana")
c.depositar(500)
c.sacar(120)
try:
    c.sacar(1000)
except ValueError as e:
    print("Operação recusada:", e)
c.extrato()`
    },
    {
      nivel: 3,
      titulo: "Biblioteca",
      enunciado: "Crie as classes Livro (título, autor, disponível) e Biblioteca (lista de livros). A Biblioteca deve ter: adicionar(livro), emprestar(titulo), devolver(titulo) e disponiveis(). Emprestar um livro já emprestado ou inexistente deve gerar um erro com mensagem clara.",
      dica: "Biblioteca guarda self.livros = []. Um método auxiliar _buscar(titulo) evita repetir o laço de busca em emprestar e devolver.",
      lang: "python",
      solucao: R`class Livro:
    def __init__(self, titulo, autor):
        self.titulo = titulo
        self.autor = autor
        self.disponivel = True

    def __str__(self):
        return f"{self.titulo}, de {self.autor}"


class Biblioteca:
    def __init__(self):
        self.livros = []

    def adicionar(self, livro):
        self.livros.append(livro)

    def _buscar(self, titulo):
        for livro in self.livros:
            if livro.titulo.lower() == titulo.lower():
                return livro
        raise ValueError(f"não temos o livro \"{titulo}\"")

    def emprestar(self, titulo):
        livro = self._buscar(titulo)
        if not livro.disponivel:
            raise ValueError(f"\"{livro.titulo}\" já está emprestado")
        livro.disponivel = False

    def devolver(self, titulo):
        self._buscar(titulo).disponivel = True

    def disponiveis(self):
        return [l for l in self.livros if l.disponivel]


b = Biblioteca()
b.adicionar(Livro("Dom Casmurro", "Machado de Assis"))
b.adicionar(Livro("Vidas Secas", "Graciliano Ramos"))
b.adicionar(Livro("O Cortiço", "Aluísio Azevedo"))

b.emprestar("vidas secas")
for pedido in ["Vidas Secas", "Harry Potter"]:
    try:
        b.emprestar(pedido)
    except ValueError as e:
        print("Não foi possível:", e)

print("Disponíveis:")
for livro in b.disponiveis():
    print(" ", livro)`
    }
  ]
});

AULAS.push({
  id: "python-modulos",
  titulo: "Módulos e bibliotecas",
  resumo: "Usar código pronto com import: math, random, datetime, e criar seus próprios módulos.",
  ideia: `
<p>Uma das maiores vantagens do Python é a quantidade de código pronto que vem com ele, a chamada <strong>biblioteca padrão</strong>. Para usar, basta importar o <strong>módulo</strong> certo. Um módulo é simplesmente um arquivo .py com funções e variáveis.</p>
<h3>Formas de importar</h3>
<table class="tabela">
  <thead><tr><th>Forma</th><th>Como usa depois</th><th>Quando preferir</th></tr></thead>
  <tbody>
    <tr><td><code>import math</code></td><td><code>math.sqrt(16)</code></td><td>padrão: fica claro de onde veio cada função</td></tr>
    <tr><td><code>from math import sqrt, pi</code></td><td><code>sqrt(16)</code></td><td>quando usa poucas funções, muitas vezes</td></tr>
    <tr><td><code>import datetime as dt</code></td><td><code>dt.date.today()</code></td><td>para encurtar nomes longos</td></tr>
  </tbody>
</table>
<p>Evite <code>from modulo import *</code>: ele traz tudo, e você perde a noção de onde cada nome veio.</p>
<h3>Módulos que você vai usar muito</h3>
<table class="tabela">
  <thead><tr><th>Módulo</th><th>Para</th><th>Exemplos</th></tr></thead>
  <tbody>
    <tr><td><code>math</code></td><td>matemática</td><td><code>sqrt</code>, <code>ceil</code>, <code>floor</code>, <code>pi</code>, <code>factorial</code></td></tr>
    <tr><td><code>random</code></td><td>sorteios</td><td><code>randint(1, 6)</code>, <code>choice(lista)</code>, <code>shuffle(lista)</code>, <code>sample(lista, k)</code></td></tr>
    <tr><td><code>datetime</code></td><td>datas e horas</td><td><code>date.today()</code>, <code>timedelta(days=30)</code>, <code>strftime</code></td></tr>
    <tr><td><code>statistics</code></td><td>estatística</td><td><code>mean</code>, <code>median</code>, <code>mode</code>, <code>stdev</code></td></tr>
    <tr><td><code>os</code>, <code>pathlib</code></td><td>arquivos e pastas</td><td><code>Path("dados").exists()</code></td></tr>
    <tr><td><code>json</code>, <code>csv</code></td><td>formatos de arquivo</td><td><code>json.dump</code>, <code>csv.reader</code></td></tr>
  </tbody>
</table>
<h3>Seus próprios módulos</h3>
<p>Qualquer arquivo .py seu é um módulo. Se você tem <code>calculos.py</code> com uma função <code>media</code>, outro arquivo na mesma pasta pode fazer <code>from calculos import media</code>.</p>
<p>Dentro de um módulo, o bloco <code>if __name__ == "__main__":</code> só roda quando o arquivo é executado diretamente, e não quando é importado. É o lugar dos testes rápidos do módulo.</p>
<h3>Bibliotecas de fora: pip</h3>
<p>Além da biblioteca padrão, há milhares de pacotes instaláveis com o comando <code>pip install nome</code> no terminal, como <code>requests</code> (acessar sites) e <code>pandas</code> (planilhas e dados).</p>
`,
  exemplos: [
    {
      lang: "python",
      titulo: "math, statistics e datetime",
      codigo: R`import math
from statistics import mean, median
from datetime import date, timedelta

# math
print("Raiz de 2:", round(math.sqrt(2), 4))
print("Área de um círculo de raio 3:", round(math.pi * 3 ** 2, 2))
print("Caixas de 12 para 100 ovos:", math.ceil(100 / 12))
print("5! =", math.factorial(5))

# statistics
notas = [7.5, 8.0, 6.0, 9.5, 8.0]
print(f"Média {mean(notas):.2f}, mediana {median(notas)}")

# datetime, com uma data fixa para o exemplo dar sempre o mesmo resultado
compra = date(2026, 11, 19)
vencimento = compra + timedelta(days=30)
print("Vence em:", vencimento.strftime("%d/%m/%Y"))
print("Dia da semana (0 = segunda):", vencimento.weekday())

nascimento = date(2005, 3, 14)
idade = compra.year - nascimento.year - ((compra.month, compra.day) < (nascimento.month, nascimento.day))
print("Idade na data da compra:", idade)`,
      explica: [
        "<code>math.ceil(100 / 12)</code> arredonda para cima: 8.33 caixas viram 9, porque não dá para comprar parte de uma caixa.",
        "<code>timedelta(days=30)</code> representa um intervalo de 30 dias. Somado a uma data, dá outra data, e o Python cuida de virar o mês e o ano.",
        "<code>strftime(\"%d/%m/%Y\")</code> formata a data no padrão brasileiro. <code>%d</code> é o dia, <code>%m</code> o mês, <code>%Y</code> o ano com 4 dígitos.",
        "No cálculo da idade, a comparação de tuplas <code>(mês, dia) &lt; (mês, dia)</code> vale True (que conta como 1) se o aniversário ainda não chegou naquele ano."
      ]
    },
    {
      lang: "python",
      titulo: "random: sorteios reproduzíveis",
      codigo: R`import random

random.seed(42)   # fixa a sequência: útil para testes e para este exemplo

print("Dado:", random.randint(1, 6))
print("Sorteado:", random.choice(["Ana", "Bruno", "Carla", "Davi"]))

baralho = ["A", "2", "3", "4", "5", "6", "7"]
random.shuffle(baralho)
print("Embaralhado:", baralho)

print("3 números da Mega:", sorted(random.sample(range(1, 61), 3)))

# 10 mil lançamentos de dado: cada face deve sair cerca de 1/6 das vezes
contagem = [0] * 7
for _ in range(10_000):
    contagem[random.randint(1, 6)] += 1
for face in range(1, 7):
    print(f"Face {face}: {contagem[face] / 10_000:.1%}")`,
      nota: "Sem o random.seed, cada execução dá resultados diferentes, que é o que se quer num jogo. Com seed, a sequência se repete, o que ajuda a testar."
    }
  ],
  pegadinhas: [
    "Dar a um arquivo seu o mesmo nome de um módulo da biblioteca, como <code>random.py</code> ou <code>math.py</code>. O <code>import</code> passa a carregar o seu arquivo, e nada funciona.",
    "Esquecer o prefixo: com <code>import math</code>, escreva <code>math.sqrt</code>, não <code>sqrt</code>.",
    "<code>random.randint(1, 6)</code> inclui o 6, diferente de <code>range</code>.",
    "Instalar um pacote com pip e rodar o programa com outro Python (há computadores com várias versões instaladas). Use <code>python -m pip install nome</code> para garantir que é o mesmo."
  ],
  lembrar: [
    "import modulo, depois modulo.funcao().",
    "math, random, datetime e statistics resolvem muita coisa.",
    "if __name__ == \"__main__\": só roda quando o arquivo é executado direto."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Dados de RPG",
      enunciado: "Simule o lançamento de 3 dados de 6 faces e mostre cada resultado e a soma. Depois, lance 2 dados de 20 faces e mostre o maior.",
      dica: "random.randint(1, 6) para cada dado. Uma list comprehension cria a lista de lançamentos de uma vez.",
      lang: "python",
      solucao: R`import random

d6 = [random.randint(1, 6) for _ in range(3)]
print(f"3d6: {d6} = {sum(d6)}")

d20 = [random.randint(1, 20) for _ in range(2)]
print(f"2d20: {d20}, maior: {max(d20)}")`
    },
    {
      nivel: 2,
      titulo: "Quanto falta?",
      enunciado: "Leia uma data no formato dd/mm/aaaa e mostre quantos dias faltam para ela a partir de 19/11/2026 (ou quantos dias se passaram, se for no passado), e em que dia da semana ela cai.",
      dica: "datetime.strptime(texto, \"%d/%m/%Y\").date() converte o texto. Subtrair duas datas dá um timedelta, com o atributo .days.",
      lang: "python",
      teste: "25/12/2026",
      solucao: R`from datetime import date, datetime

DIAS = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"]

hoje = date(2026, 11, 19)
texto = input("Data (dd/mm/aaaa): ")
alvo = datetime.strptime(texto, "%d/%m/%Y").date()

diferenca = (alvo - hoje).days
if diferenca > 0:
    print(f"Faltam {diferenca} dias.")
elif diferenca < 0:
    print(f"Passaram-se {-diferenca} dias.")
else:
    print("É hoje!")
print(f"Cai numa {DIAS[alvo.weekday()]}-feira" if alvo.weekday() < 5
      else f"Cai num {DIAS[alvo.weekday()]}")`
    },
    {
      nivel: 3,
      titulo: "Gerador de senhas",
      enunciado: "Escreva gerar_senha(tamanho), que cria uma senha aleatória com pelo menos uma letra maiúscula, uma minúscula, um dígito e um símbolo. Use o módulo secrets, feito para senhas, e o módulo string, que tem os conjuntos de caracteres prontos.",
      dica: "Garanta um caractere de cada tipo primeiro, complete o resto com secrets.choice sobre todos os caracteres, e embaralhe no final.",
      lang: "python",
      solucao: R`import secrets
import string


def gerar_senha(tamanho=12):
    if tamanho < 4:
        raise ValueError("a senha precisa de pelo menos 4 caracteres")
    grupos = [string.ascii_uppercase, string.ascii_lowercase,
              string.digits, "!@#$%&*?"]
    todos = "".join(grupos)

    senha = [secrets.choice(g) for g in grupos]          # um de cada
    senha += [secrets.choice(todos) for _ in range(tamanho - 4)]
    secrets.SystemRandom().shuffle(senha)
    return "".join(senha)


if __name__ == "__main__":
    for _ in range(3):
        print(gerar_senha(12))`
    }
  ]
});
