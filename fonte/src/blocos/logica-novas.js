AULAS.push({
  id: "logica-algoritmos",
  titulo: "O que é um algoritmo",
  resumo: "Uma sequência finita de passos claros que resolve um problema. É a base de todo programa.",
  ideia: `
<p>Antes de qualquer linguagem de programação, existe o <strong>algoritmo</strong>: a lista de passos que resolve um problema. Você já segue algoritmos todos os dias. Uma receita de bolo é um algoritmo. As instruções para montar um móvel também.</p>
<p>O computador é muito rápido, mas não tem bom senso. Ele faz <em>exatamente</em> o que foi pedido, na ordem pedida. Se a receita diz "asse o bolo" e esquece de dizer por quanto tempo, uma pessoa adivinha; o computador não. Por isso, um bom algoritmo precisa ter:</p>
<ul>
  <li><strong>Passos claros</strong>, sem ambiguidade. "Coloque um pouco de sal" é vago; "coloque 5 g de sal" é claro.</li>
  <li><strong>Ordem definida</strong>. Bater os ovos depois de assar não funciona.</li>
  <li><strong>Fim</strong>. Um algoritmo precisa terminar em algum momento.</li>
</ul>
<h3>Entrada, processamento e saída</h3>
<p>Quase todo programa segue o mesmo formato, e reconhecer essas três partes é o primeiro passo para resolver qualquer exercício:</p>
<table class="tabela">
  <thead><tr><th>Parte</th><th>O que é</th><th>No cálculo da média de duas notas</th></tr></thead>
  <tbody>
    <tr><td>Entrada</td><td>os dados que o programa recebe</td><td>nota 1 e nota 2</td></tr>
    <tr><td>Processamento</td><td>as contas e decisões feitas com esses dados</td><td>somar as notas e dividir por 2</td></tr>
    <tr><td>Saída</td><td>o resultado mostrado</td><td>a média</td></tr>
  </tbody>
</table>
<h3>Pseudocódigo</h3>
<p>Para escrever algoritmos sem se preocupar com os detalhes de uma linguagem, usamos o <strong>pseudocódigo</strong>: instruções em português, com uma estrutura parecida com a de um programa. Nos cursos no Brasil, o mais comum é o <strong>Portugol</strong>, usado em ferramentas como o VisuAlg e o Portugol Studio.</p>
<p>Comandos básicos do Portugol que você vai ver nesta página:</p>
<table class="tabela">
  <thead><tr><th>Comando</th><th>Faz</th></tr></thead>
  <tbody>
    <tr><td><code>leia(x)</code></td><td>lê um valor digitado e guarda em x</td></tr>
    <tr><td><code>escreva("texto", x)</code></td><td>mostra texto e valores na tela</td></tr>
    <tr><td><code>x &lt;- 5</code></td><td>guarda 5 em x (atribuição; lê-se "x recebe 5")</td></tr>
  </tbody>
</table>
`,
  exemplos: [
    {
      lang: "pseudo",
      titulo: "Média de duas notas em Portugol",
      codigo: R`algoritmo "MediaDeDuasNotas"
var
   nota1, nota2, media: real
inicio
   // Entrada
   escreva("Digite a primeira nota: ")
   leia(nota1)
   escreva("Digite a segunda nota: ")
   leia(nota2)

   // Processamento
   media <- (nota1 + nota2) / 2

   // Saída
   escreva("A média é ", media)
fimalgoritmo`,
      explica: [
        "<code>var</code> abre a seção onde declaramos as variáveis, as \"caixas\" que guardam os dados. Aqui são três, todas do tipo <code>real</code> (número com vírgula).",
        "Entre <code>inicio</code> e <code>fimalgoritmo</code> ficam os passos, executados de cima para baixo.",
        "<code>escreva</code> antes de <code>leia</code> mostra uma mensagem para o usuário saber o que digitar. Sem ela, o programa ficaria parado esperando, sem explicar nada.",
        "Os parênteses em <code>(nota1 + nota2) / 2</code> são essenciais: sem eles, a divisão aconteceria antes da soma."
      ]
    },
    {
      lang: "c",
      titulo: "O mesmo algoritmo em C",
      entrada: "7.5\n9",
      codigo: R`#include <stdio.h>

int main(void) {
    double nota1, nota2, media;

    printf("Digite a primeira nota: ");
    scanf("%lf", &nota1);
    printf("Digite a segunda nota: ");
    scanf("%lf", &nota2);

    media = (nota1 + nota2) / 2;

    printf("A média é %.2f\n", media);
    return 0;
}`,
      nota: "Compare linha por linha com o Portugol: leia virou scanf, escreva virou printf, e <- virou =. A lógica é exatamente a mesma."
    }
  ],
  pegadinhas: [
    "Começar a programar antes de entender o problema. Antes de escrever código, responda: quais são as entradas? Qual é a saída esperada? Que conta liga uma à outra?",
    "Esquecer a ordem: usar uma variável antes de ler o valor dela. No papel parece óbvio; no código, é um dos erros mais comuns.",
    "Passos vagos, como \"calcule o resultado\". Se você não consegue explicar a conta para outra pessoa, ainda não dá para ensinar ao computador."
  ],
  lembrar: [
    "Algoritmo = passos claros, em ordem, que terminam.",
    "Todo exercício: identifique entrada, processamento e saída.",
    "Pseudocódigo primeiro, linguagem depois."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Algoritmo do dia a dia",
      enunciado: "Escreva, em passos numerados, o algoritmo para trocar uma lâmpada queimada. Inclua pelo menos uma decisão (\"se…\").",
      dica: "Pense no que pode dar errado: a lâmpada nova também pode não acender. Onde entra o \"se\"?",
      lang: "texto",
      solucao: R`1. Desligar o interruptor.
2. Pegar uma escada e uma lâmpada nova.
3. Subir na escada.
4. Desrosquear a lâmpada queimada.
5. Rosquear a lâmpada nova.
6. Descer da escada e ligar o interruptor.
7. Se a lâmpada acender: fim.
   Senão: desligar o interruptor e voltar ao passo 3
          (a lâmpada nova pode estar com defeito).

Repare: o passo 7 é uma decisão e a volta para o passo 3
é uma repetição. Todo algoritmo é feito de sequência,
decisão e repetição.`
    },
    {
      nivel: 1,
      titulo: "Entrada, processamento e saída",
      enunciado: "Para cada problema, diga quais são as entradas, o processamento e a saída: (a) converter um valor em reais para dólares; (b) calcular a área de um retângulo; (c) saber se uma pessoa pode votar.",
      dica: "Entrada é o que o usuário precisa informar. Saída é a resposta que ele quer ver.",
      lang: "texto",
      solucao: R`(a) Reais para dólares
    Entrada: valor em reais e a cotação do dólar
    Processamento: dolares = reais / cotacao
    Saída: valor em dólares

(b) Área do retângulo
    Entrada: largura e altura
    Processamento: area = largura * altura
    Saída: a área

(c) Pode votar?
    Entrada: idade
    Processamento: comparar a idade com 16
    Saída: "pode votar" ou "não pode votar"`
    },
    {
      nivel: 2,
      titulo: "Consumo de combustível",
      enunciado: "Escreva em Portugol um algoritmo que lê a distância percorrida (km) e os litros gastos, e mostra o consumo médio em km por litro.",
      dica: "Três variáveis reais. O processamento é uma divisão: consumo <- distancia / litros.",
      lang: "pseudo",
      solucao: R`algoritmo "ConsumoMedio"
var
   distancia, litros, consumo: real
inicio
   escreva("Distância percorrida (km): ")
   leia(distancia)
   escreva("Litros gastos: ")
   leia(litros)

   consumo <- distancia / litros

   escreva("Consumo médio: ", consumo, " km/l")
fimalgoritmo`
    },
    {
      nivel: 3,
      titulo: "Troco em notas",
      enunciado: "Uma compra custa um valor inteiro em reais e o cliente paga com um valor maior. Escreva em Portugol um algoritmo que mostra o troco e quantas notas de 50, 20 e 10 e moedas de 1 real ele recebe, usando o mínimo de notas.",
      dica: "Use divisão inteira (\\) e resto (%). Quantas notas de 50 cabem no troco? O que sobra vai para as notas de 20, e assim por diante.",
      lang: "pseudo",
      solucao: R`algoritmo "Troco"
var
   preco, pago, troco, n50, n20, n10, m1: inteiro
inicio
   escreva("Preço: ")
   leia(preco)
   escreva("Valor pago: ")
   leia(pago)

   troco <- pago - preco
   n50 <- troco \ 50        // divisão inteira
   troco <- troco % 50      // o que sobrou
   n20 <- troco \ 20
   troco <- troco % 20
   n10 <- troco \ 10
   m1  <- troco % 10

   escreva("Notas de 50: ", n50)
   escreva("Notas de 20: ", n20)
   escreva("Notas de 10: ", n10)
   escreva("Moedas de 1: ", m1)
fimalgoritmo

// Exemplo: preço 113, pago 200 -> troco 87
// 1 nota de 50, 1 de 20, 1 de 10 e 7 moedas de 1`
    }
  ]
});

AULAS.push({
  id: "logica-variaveis",
  titulo: "Variáveis, tipos e operadores",
  resumo: "Onde os dados ficam guardados, de que tipo eles são e como fazer contas com eles.",
  ideia: `
<p>Uma <strong>variável</strong> é uma caixa com etiqueta na memória do computador. A etiqueta é o <strong>nome</strong>; o que está dentro é o <strong>valor</strong>. O valor pode mudar ao longo do programa (por isso "variável"), mas a caixa guarda um valor por vez: quando você coloca um novo, o antigo é jogado fora.</p>
<h3>Tipos de dados</h3>
<p>Cada caixa tem um tipo, que diz o que cabe nela:</p>
<table class="tabela">
  <thead><tr><th>Tipo (Portugol)</th><th>Guarda</th><th>Exemplos</th><th>Em C</th></tr></thead>
  <tbody>
    <tr><td><code>inteiro</code></td><td>números sem vírgula</td><td>idade, quantidade, ano</td><td><code>int</code></td></tr>
    <tr><td><code>real</code></td><td>números com vírgula</td><td>altura, preço, média</td><td><code>double</code></td></tr>
    <tr><td><code>caractere</code></td><td>texto</td><td>nome, CPF, endereço</td><td><code>char[]</code></td></tr>
    <tr><td><code>logico</code></td><td>verdadeiro ou falso</td><td>aprovado? maior de idade?</td><td><code>int</code> (0 ou 1)</td></tr>
  </tbody>
</table>
<p>Um CPF é feito de números, mas é do tipo texto: ninguém soma CPFs, e ele pode começar com zero. Pergunte-se: "vou fazer contas com isso?". Se não, provavelmente é texto.</p>
<h3>Atribuição</h3>
<p>Atribuir é guardar um valor numa variável. Em Portugol se escreve <code>x &lt;- 10</code>, e em C, <code>x = 10;</code>. Leia sempre como "x <strong>recebe</strong> 10", nunca "x é igual a 10". Isso explica por que <code>contador &lt;- contador + 1</code> faz sentido: o lado direito é calculado primeiro, com o valor antigo, e o resultado vai para dentro da caixa.</p>
<h3>Operadores aritméticos</h3>
<table class="tabela">
  <thead><tr><th>Operação</th><th>Portugol</th><th>C</th><th>Exemplo</th><th>Resultado</th></tr></thead>
  <tbody>
    <tr><td>soma</td><td><code>+</code></td><td><code>+</code></td><td>7 + 2</td><td>9</td></tr>
    <tr><td>subtração</td><td><code>-</code></td><td><code>-</code></td><td>7 - 2</td><td>5</td></tr>
    <tr><td>multiplicação</td><td><code>*</code></td><td><code>*</code></td><td>7 * 2</td><td>14</td></tr>
    <tr><td>divisão</td><td><code>/</code></td><td><code>/</code></td><td>7 / 2</td><td>3.5 (em C, entre inteiros: 3)</td></tr>
    <tr><td>divisão inteira</td><td><code>\\</code></td><td><code>/</code> entre inteiros</td><td>7 \\ 2</td><td>3</td></tr>
    <tr><td>resto</td><td><code>%</code></td><td><code>%</code></td><td>7 % 2</td><td>1</td></tr>
  </tbody>
</table>
<p>O <strong>resto</strong> parece estranho no começo, mas é um dos operadores mais úteis: <code>n % 2 == 0</code> diz se n é par, <code>n % 10</code> dá o último dígito, <code>minutos % 60</code> dá os minutos que sobram depois de tirar as horas.</p>
<h3>Ordem das operações</h3>
<p>Igual à matemática da escola: primeiro parênteses, depois <code>*</code>, <code>/</code> e <code>%</code>, por último <code>+</code> e <code>-</code>. Na dúvida, use parênteses. <code>2 + 3 * 4</code> dá 14, e <code>(2 + 3) * 4</code> dá 20.</p>
<p>O teste de mesa abaixo mostra um clássico: trocar o valor de duas variáveis. Repare que é preciso uma terceira caixa, a <code>aux</code>.</p>
`,
  trace: {
    lang: "c",
    codigo: R`int a = 5, b = 8, aux;
aux = a;
a = b;
b = aux;
printf("a = %d, b = %d\n", a, b);`,
    vars: ["a", "b", "aux"],
    passos: [
      { l: 1, v: { a: 5, b: 8, aux: "?" }, n: "a recebe 5, b recebe 8. aux foi criada mas ainda não tem valor: contém lixo." },
      { l: 2, v: { aux: 5 }, n: "Guardamos uma cópia de a em aux, antes de perder esse valor." },
      { l: 3, v: { a: 8 }, n: "a recebe o valor de b. O 5 que estava em a foi sobrescrito, mas ainda temos a cópia em aux." },
      { l: 4, v: { b: 5 }, n: "b recebe a cópia guardada em aux. Troca feita." },
      { l: 5, v: {}, o: "a = 8, b = 5\n", n: "Sem a variável aux, o valor original de a teria se perdido na linha 3." }
    ]
  },
  exemplos: [
    {
      lang: "c",
      titulo: "Operadores na prática",
      codigo: R`#include <stdio.h>

int main(void) {
    int totalMinutos = 135;
    int horas   = totalMinutos / 60;   // divisão inteira: 2
    int minutos = totalMinutos % 60;   // resto: 15
    printf("%d minutos = %dh%02d\n", totalMinutos, horas, minutos);

    int numero = 4827;
    printf("Último dígito de %d: %d\n", numero, numero % 10);
    printf("%d é par? %d\n", numero, numero % 2 == 0);   // 0 = falso

    printf("2 + 3 * 4 = %d\n", 2 + 3 * 4);
    printf("(2 + 3) * 4 = %d\n", (2 + 3) * 4);

    int contador = 0;
    contador = contador + 1;   // lê-se: contador recebe contador + 1
    contador = contador + 1;
    printf("contador = %d\n", contador);
    return 0;
}`,
      explica: [
        "<code>totalMinutos / 60</code>: como os dois lados são inteiros, o C descarta a parte decimal. 135 / 60 dá 2, não 2.25.",
        "<code>totalMinutos % 60</code>: o resto da divisão, ou seja, os 15 minutos que sobram depois das 2 horas.",
        "<code>%02d</code> mostra o número com 2 dígitos, completando com zero: 5 vira 05.",
        "<code>numero % 2 == 0</code> é uma comparação. Em C, ela vale 1 quando é verdadeira e 0 quando é falsa."
      ]
    }
  ],
  pegadinhas: [
    "Usar uma variável sem dar valor a ela. Em C, a caixa contém lixo de memória, e as contas saem com números absurdos.",
    "Confundir <code>=</code> (atribuição) com <code>==</code> (comparação). <code>x = 5</code> guarda; <code>x == 5</code> pergunta.",
    "Escrever <code>3,5</code> no código. Em programação o separador decimal é o ponto: <code>3.5</code>.",
    "Nomes de variáveis não podem ter espaço, acento (em C e Java), nem começar com número. Prefira <code>notaFinal</code> ou <code>nota_final</code>."
  ],
  lembrar: [
    "Variável é uma caixa com nome: guarda um valor por vez.",
    "Leia <code>x = y</code> como \"x recebe y\".",
    "<code>/</code> entre inteiros corta a parte decimal; <code>%</code> dá o resto."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Escolha o tipo",
      enunciado: "Qual tipo (inteiro, real, caractere ou logico) você usaria para: idade, salário, nome da rua, número de filhos, CEP, temperatura, \"está matriculado?\"",
      dica: "Lembre da pergunta: vou fazer contas com isso? E pode ter vírgula?",
      lang: "texto",
      solucao: R`idade ............... inteiro
salário ............. real
nome da rua ......... caractere
número de filhos .... inteiro
CEP ................. caractere (não se faz conta com CEP,
                      e ele tem hífen e pode começar com 0)
temperatura ......... real
está matriculado? ... logico`
    },
    {
      nivel: 1,
      titulo: "Calcule de cabeça",
      enunciado: "Sem executar, diga o resultado em C de: (a) 17 / 5; (b) 17 % 5; (c) 17.0 / 5; (d) 2 + 10 / 2; (e) (2 + 10) / 2; (f) 20 % 7 * 2.",
      dica: "Entre inteiros, a divisão descarta a parte decimal. *, / e % têm a mesma prioridade e são feitos da esquerda para a direita.",
      lang: "texto",
      solucao: R`(a) 17 / 5      = 3     (divisão inteira)
(b) 17 % 5      = 2     (17 = 3*5 + 2)
(c) 17.0 / 5    = 3.4   (um lado é real, a conta é real)
(d) 2 + 10 / 2  = 7     (divisão primeiro: 2 + 5)
(e) (2 + 10) / 2 = 6
(f) 20 % 7 * 2  = 12    (20 % 7 = 6, depois 6 * 2)`
    },
    {
      nivel: 2,
      titulo: "Separar os dígitos",
      enunciado: "Leia um número inteiro de 3 dígitos (por exemplo, 482) e mostre a centena, a dezena e a unidade separadas.",
      dica: "Unidade: n % 10. Dezena: (n / 10) % 10. Centena: n / 100.",
      lang: "c",
      teste: "482",
      solucao: R`#include <stdio.h>

int main(void) {
    int n;
    printf("Número de 3 dígitos: ");
    scanf("%d", &n);

    int centena = n / 100;
    int dezena  = (n / 10) % 10;
    int unidade = n % 10;

    printf("Centena: %d\nDezena: %d\nUnidade: %d\n", centena, dezena, unidade);
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Trocar sem auxiliar",
      enunciado: "É possível trocar os valores de a e b sem usar uma terceira variável, usando apenas somas e subtrações. Descubra como e confira com um teste de mesa para a = 5 e b = 8.",
      dica: "Primeiro guarde a soma dos dois em a. Depois, com uma subtração, dá para recuperar o valor antigo de a.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    int a = 5, b = 8;

    a = a + b;   // a = 13
    b = a - b;   // b = 13 - 8 = 5   (o a original)
    a = a - b;   // a = 13 - 5 = 8   (o b original)

    printf("a = %d, b = %d\n", a, b);
    return 0;
}

/* Curiosidade: funciona, mas na prática a versão com aux
   é melhor. É mais fácil de ler e não corre o risco de
   estourar o limite do int quando a e b são grandes. */`
    }
  ]
});

AULAS.push({
  id: "logica-decisoes",
  titulo: "Decisões: se, senão e escolha",
  resumo: "Fazer o algoritmo escolher caminhos diferentes conforme os dados.",
  ideia: `
<p>Até aqui, os algoritmos executavam todos os passos, sempre na mesma ordem. Mas a vida real é cheia de "depende": <em>se</em> estiver chovendo, leve o guarda-chuva. É isso que a estrutura de <strong>decisão</strong> faz.</p>
<h3>Decisão simples: se</h3>
<p>Executa um bloco <strong>só se</strong> a condição for verdadeira. Se for falsa, pula o bloco e segue.</p>
<h3>Decisão composta: se / senão</h3>
<p>Dois caminhos: um para verdadeiro, outro para falso. Exatamente um dos dois sempre é executado.</p>
<h3>Decisões encadeadas</h3>
<p>Quando há mais de dois caminhos, colocamos um <code>se</code> dentro do <code>senao</code>. A primeira condição verdadeira vence e as outras nem são testadas. Por isso a ordem dos testes importa.</p>
<h3>Escolha (caso)</h3>
<p>Quando a decisão é "qual destes valores exatos a variável tem?", como numa opção de menu, a estrutura <code>escolha</code> é mais limpa que uma fila de <code>se</code>. Em C, ela se chama <code>switch</code>.</p>
<p>Uma dica para montar as condições: escreva primeiro, em português, a frase completa. "O aluno passa se a média for pelo menos 7 <strong>e</strong> a frequência for pelo menos 75%." Os conectivos "e" e "ou" da frase viram os operadores lógicos.</p>
`,
  exemplos: [
    {
      lang: "pseudo",
      titulo: "Situação do aluno em Portugol",
      codigo: R`algoritmo "SituacaoDoAluno"
var
   media, frequencia: real
inicio
   escreva("Média: ")
   leia(media)
   escreva("Frequência (%): ")
   leia(frequencia)

   se frequencia < 75 entao
      escreva("Reprovado por falta")
   senao
      se media >= 7 entao
         escreva("Aprovado")
      senao
         se media >= 4 entao
            escreva("Recuperação")
         senao
            escreva("Reprovado por nota")
         fimse
      fimse
   fimse
fimalgoritmo`,
      explica: [
        "A falta é testada primeiro: quem reprova por falta reprova independentemente da nota. A ordem dos testes reflete a regra.",
        "Cada <code>se</code> tem o seu <code>fimse</code>. A indentação (o recuo) mostra o que está dentro de quê.",
        "Quando o programa chega em <code>media &gt;= 4</code>, já sabemos que a média é menor que 7, porque o teste anterior foi falso. Não é preciso escrever <code>media &gt;= 4 e media &lt; 7</code>."
      ]
    },
    {
      lang: "c",
      titulo: "A mesma regra em C",
      entrada: "6.5\n90",
      codigo: R`#include <stdio.h>

int main(void) {
    double media, frequencia;
    printf("Média: ");
    scanf("%lf", &media);
    printf("Frequência (%%): ");
    scanf("%lf", &frequencia);

    if (frequencia < 75) {
        printf("Reprovado por falta\n");
    } else if (media >= 7) {
        printf("Aprovado\n");
    } else if (media >= 4) {
        printf("Recuperação\n");
    } else {
        printf("Reprovado por nota\n");
    }
    return 0;
}`,
      nota: "Em C, o else if deixa a cadeia de decisões \"reta\", sem o recuo crescente do Portugol. A lógica é a mesma."
    }
  ],
  pegadinhas: [
    "Ordem errada nas faixas: testar <code>media &gt;= 4</code> antes de <code>media &gt;= 7</code> faz um aluno com 9 cair em \"Recuperação\", porque 9 também é maior que 4.",
    "Usar dois <code>se</code> separados quando os casos são exclusivos. Com <code>se/senão</code>, só um caminho executa; com dois <code>se</code> independentes, os dois podem executar.",
    "Esquecer os casos de fronteira. Se a regra é \"7 ou mais\", use <code>&gt;=</code>. Teste sempre com o valor exato da fronteira: 7, 75, 4.",
    "Comparar com <code>=</code> em C. Em Portugol <code>=</code> compara, mas em C compara-se com <code>==</code>."
  ],
  lembrar: [
    "se: um caminho opcional. se/senão: dois caminhos, exatamente um executa.",
    "Faixas: teste da mais restrita para a mais ampla.",
    "Teste os valores de fronteira."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Maior de idade",
      enunciado: "Leia a idade de uma pessoa e mostre \"Maior de idade\" ou \"Menor de idade\".",
      dica: "Um único se/senão com idade >= 18.",
      lang: "c",
      teste: "17",
      solucao: R`#include <stdio.h>

int main(void) {
    int idade;
    printf("Idade: ");
    scanf("%d", &idade);

    if (idade >= 18) {
        printf("Maior de idade\n");
    } else {
        printf("Menor de idade\n");
    }
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Maior de três",
      enunciado: "Leia três números diferentes e mostre o maior deles.",
      dica: "Guarde o primeiro numa variável maior. Depois compare com o segundo e com o terceiro, trocando quando encontrar um maior.",
      lang: "c",
      teste: "4 11 7",
      solucao: R`#include <stdio.h>

int main(void) {
    int a, b, c;
    printf("Três números: ");
    scanf("%d %d %d", &a, &b, &c);

    int maior = a;
    if (b > maior) maior = b;
    if (c > maior) maior = c;

    printf("Maior: %d\n", maior);
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Tipo de triângulo",
      enunciado: "Leia três lados de um triângulo válido e diga se ele é equilátero (3 lados iguais), isósceles (2 iguais) ou escaleno (todos diferentes).",
      dica: "Teste primeiro o mais restrito: os três iguais. Depois, se pelo menos dois são iguais (a == b ou a == c ou b == c).",
      lang: "c",
      teste: "5 5 8",
      solucao: R`#include <stdio.h>

int main(void) {
    double a, b, c;
    printf("Lados: ");
    scanf("%lf %lf %lf", &a, &b, &c);

    if (a == b && b == c) {
        printf("Equilátero\n");
    } else if (a == b || a == c || b == c) {
        printf("Isósceles\n");
    } else {
        printf("Escaleno\n");
    }
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Dia da semana",
      enunciado: "Leia um número de 1 a 7 e mostre o dia da semana correspondente (1 = domingo). Use escolha (switch). Para qualquer outro número, mostre \"Dia inválido\".",
      dica: "Um case para cada número, cada um terminando com break, e um default para o resto.",
      lang: "c",
      teste: "4",
      solucao: R`#include <stdio.h>

int main(void) {
    int dia;
    printf("Número do dia (1 a 7): ");
    scanf("%d", &dia);

    switch (dia) {
        case 1: printf("Domingo\n"); break;
        case 2: printf("Segunda-feira\n"); break;
        case 3: printf("Terça-feira\n"); break;
        case 4: printf("Quarta-feira\n"); break;
        case 5: printf("Quinta-feira\n"); break;
        case 6: printf("Sexta-feira\n"); break;
        case 7: printf("Sábado\n"); break;
        default: printf("Dia inválido\n");
    }
    return 0;
}`
    }
  ]
});

AULAS.push({
  id: "logica-repeticao",
  titulo: "Repetição: enquanto, para e repita",
  resumo: "Executar um bloco várias vezes, com contadores, acumuladores e condição de parada.",
  ideia: `
<p>Imagine somar as notas de 40 alunos escrevendo 40 vezes "leia, some". Repetição resolve isso: você escreve o bloco uma vez e diz <strong>quantas vezes</strong> ou <strong>até quando</strong> ele deve rodar.</p>
<h3>As três estruturas</h3>
<table class="tabela">
  <thead><tr><th>Portugol</th><th>C</th><th>Quando usar</th></tr></thead>
  <tbody>
    <tr><td><code>para i de 1 ate 10 faca</code></td><td><code>for</code></td><td>você sabe quantas vezes vai repetir</td></tr>
    <tr><td><code>enquanto condição faca</code></td><td><code>while</code></td><td>repete enquanto algo for verdadeiro; pode não executar nenhuma vez</td></tr>
    <tr><td><code>repita … ate condição</code></td><td><code>do … while</code></td><td>executa pelo menos uma vez, depois testa</td></tr>
  </tbody>
</table>
<p>Atenção: o <code>repita … ate</code> do Portugol para quando a condição fica <strong>verdadeira</strong>. O <code>do … while</code> do C continua enquanto a condição é <strong>verdadeira</strong>. As condições ficam invertidas uma em relação à outra.</p>
<h3>Três papéis que as variáveis assumem dentro de laços</h3>
<ul>
  <li><strong>Contador</strong>: soma 1 a cada volta. Responde "quantos?". Começa em 0. <code>cont &lt;- cont + 1</code></li>
  <li><strong>Acumulador</strong>: soma um valor variável a cada volta. Responde "quanto no total?". Começa em 0 (ou 1, se for produto). <code>soma &lt;- soma + nota</code></li>
  <li><strong>Sentinela</strong>: um valor especial que avisa "acabou". Por exemplo: "digite as notas; digite -1 para terminar". Usado quando não sabemos quantos dados virão.</li>
</ul>
<h3>Laço infinito</h3>
<p>Se nada dentro do laço faz a condição ficar falsa, ele nunca termina. Antes de escrever um laço, pergunte: "o que muda a cada volta, e quando isso vai fazer o laço parar?"</p>
`,
  exemplos: [
    {
      lang: "pseudo",
      titulo: "Média de uma turma com sentinela (Portugol)",
      codigo: R`algoritmo "MediaComSentinela"
var
   nota, soma: real
   quantidade: inteiro
inicio
   soma <- 0
   quantidade <- 0

   escreva("Nota (-1 para terminar): ")
   leia(nota)
   enquanto nota <> -1 faca
      soma <- soma + nota              // acumulador
      quantidade <- quantidade + 1     // contador
      escreva("Nota (-1 para terminar): ")
      leia(nota)
   fimenquanto

   se quantidade > 0 entao
      escreva("Média da turma: ", soma / quantidade)
   senao
      escreva("Nenhuma nota digitada")
   fimse
fimalgoritmo`,
      explica: [
        "A primeira nota é lida <strong>antes</strong> do laço. Assim, se o usuário digitar -1 logo de cara, o laço nem começa.",
        "A última linha dentro do laço lê a próxima nota. Ela é que permite que o laço termine um dia.",
        "O -1 (a sentinela) nunca entra na soma, porque a condição é testada antes de somar.",
        "O <code>se quantidade &gt; 0</code> no final evita dividir por zero quando nenhuma nota foi digitada."
      ]
    },
    {
      lang: "c",
      titulo: "O mesmo algoritmo em C",
      entrada: "8\n6.5\n9\n-1",
      codigo: R`#include <stdio.h>

int main(void) {
    double nota, soma = 0;
    int quantidade = 0;

    printf("Nota (-1 para terminar): ");
    scanf("%lf", &nota);
    while (nota != -1) {
        soma = soma + nota;
        quantidade = quantidade + 1;
        printf("Nota (-1 para terminar): ");
        scanf("%lf", &nota);
    }

    if (quantidade > 0) {
        printf("Média da turma: %.2f (%d notas)\n", soma / quantidade, quantidade);
    } else {
        printf("Nenhuma nota digitada\n");
    }
    return 0;
}`
    },
    {
      lang: "c",
      titulo: "Contador e acumulador com for",
      codigo: R`#include <stdio.h>

int main(void) {
    int pares = 0;      // contador
    int soma = 0;       // acumulador

    for (int i = 1; i <= 20; i++) {
        if (i % 2 == 0) {
            pares = pares + 1;
            soma = soma + i;
        }
    }
    printf("Entre 1 e 20 há %d pares, que somam %d\n", pares, soma);
    return 0;
}`
    }
  ],
  pegadinhas: [
    "Esquecer de iniciar contadores e acumuladores com 0 antes do laço. Dentro do laço é pior ainda: eles voltam a 0 a cada volta.",
    "Esquecer de ler o próximo valor dentro do while com sentinela. O laço fica preso no mesmo valor para sempre.",
    "Errar o limite por um: <code>para i de 1 ate 10</code> roda 10 vezes; em C, <code>for (i = 0; i &lt;= 10; i++)</code> roda 11.",
    "Somar a sentinela por engano. Teste a sentinela antes de usar o valor."
  ],
  lembrar: [
    "Sei quantas vezes: para/for. Depende de uma condição: enquanto/while. Pelo menos uma vez: repita/do-while.",
    "Contador conta (+1); acumulador soma valores. Os dois começam em 0, fora do laço.",
    "Todo laço precisa de algo que mude e o faça parar."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Tabuada",
      enunciado: "Leia um número e mostre a tabuada dele de 1 a 10.",
      dica: "Um for de 1 a 10, mostrando n, i e n * i.",
      lang: "c",
      teste: "6",
      solucao: R`#include <stdio.h>

int main(void) {
    int n;
    printf("Número: ");
    scanf("%d", &n);

    for (int i = 1; i <= 10; i++) {
        printf("%d x %2d = %3d\n", n, i, n * i);
    }
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Maior e menor da série",
      enunciado: "Leia números inteiros positivos até que seja digitado 0. Mostre o maior, o menor e quantos números foram digitados (sem contar o 0).",
      dica: "Use o primeiro número lido para iniciar maior e menor. Depois compare cada novo número com eles.",
      lang: "c",
      teste: "12\n5\n30\n8\n0",
      solucao: R`#include <stdio.h>

int main(void) {
    int n, maior, menor, qtd = 0;

    printf("Número (0 para parar): ");
    scanf("%d", &n);
    maior = menor = n;

    while (n != 0) {
        qtd++;
        if (n > maior) maior = n;
        if (n < menor) menor = n;
        printf("Número (0 para parar): ");
        scanf("%d", &n);
    }

    if (qtd > 0) printf("%d números. Maior: %d, menor: %d\n", qtd, maior, menor);
    else         printf("Nenhum número digitado\n");
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Senha com tentativas",
      enunciado: "A senha é 4321. Peça a senha até o usuário acertar ou errar 3 vezes. Mostre \"Acesso liberado\" ou \"Conta bloqueada\".",
      dica: "do-while com duas condições de parada: continue enquanto a senha estiver errada E as tentativas forem menores que 3.",
      lang: "c",
      teste: "1111\n2222\n4321",
      solucao: R`#include <stdio.h>

int main(void) {
    const int SENHA = 4321;
    int digitada, tentativas = 0;

    do {
        printf("Senha: ");
        scanf("%d", &digitada);
        tentativas++;
        if (digitada != SENHA && tentativas < 3) {
            printf("Senha errada. Restam %d tentativas.\n", 3 - tentativas);
        }
    } while (digitada != SENHA && tentativas < 3);

    if (digitada == SENHA) printf("Acesso liberado\n");
    else                   printf("Conta bloqueada\n");
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Sequência de Fibonacci",
      enunciado: "Leia N e mostre os N primeiros termos da sequência de Fibonacci: 0, 1, 1, 2, 3, 5, 8… (cada termo é a soma dos dois anteriores).",
      dica: "Guarde os dois últimos termos em duas variáveis (anterior e atual). A cada volta, calcule o próximo e \"ande\" as duas variáveis uma casa para a frente.",
      lang: "c",
      teste: "10",
      solucao: R`#include <stdio.h>

int main(void) {
    int n;
    printf("Quantos termos? ");
    scanf("%d", &n);

    long long anterior = 0, atual = 1;
    for (int i = 1; i <= n; i++) {
        printf("%lld ", anterior);
        long long proximo = anterior + atual;
        anterior = atual;
        atual = proximo;
    }
    printf("\n");
    return 0;
}`
    }
  ]
});
