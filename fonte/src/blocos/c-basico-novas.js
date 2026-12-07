AULAS.push({
  id: "c-primeiro-programa",
  titulo: "Seu primeiro programa em C",
  resumo: "A estrutura de um programa, como compilar e executar, e como ler as mensagens de erro.",
  ideia: `
<p>C é uma linguagem <strong>compilada</strong>. Você escreve o código-fonte num arquivo de texto (por exemplo, <code>ola.c</code>), e um programa chamado <strong>compilador</strong> traduz esse texto para a linguagem da máquina, gerando um executável. Só depois disso dá para rodar.</p>
<p>Pense numa receita escrita em português que precisa ser traduzida para um cozinheiro que só fala japonês. O compilador é o tradutor. Se a receita tiver um erro de escrita grave, ele se recusa a traduzir e diz em que linha está o problema.</p>
<h3>Compilando e executando</h3>
<p>Com o compilador gcc instalado, no terminal:</p>
<table class="tabela">
  <thead><tr><th>Comando</th><th>Faz</th></tr></thead>
  <tbody>
    <tr><td><code>gcc ola.c -o ola</code></td><td>compila <code>ola.c</code> e gera o executável <code>ola</code> (no Windows, <code>ola.exe</code>)</td></tr>
    <tr><td><code>./ola</code></td><td>executa no Linux e no macOS</td></tr>
    <tr><td><code>ola</code></td><td>executa no Windows</td></tr>
    <tr><td><code>gcc -Wall ola.c -o ola</code></td><td>compila mostrando avisos (<em>warnings</em>). Use sempre: os avisos apontam erros antes que eles virem problema.</td></tr>
  </tbody>
</table>
<p>Se você usa uma IDE como Code::Blocks, Dev-C++ ou VS Code, o botão "Compilar e executar" faz esses dois passos por você.</p>
<h3>As peças de todo programa em C</h3>
<ul>
  <li><code>#include &lt;stdio.h&gt;</code> traz as funções de entrada e saída, como <code>printf</code> e <code>scanf</code>. Sem ele, o compilador não sabe o que é <code>printf</code>.</li>
  <li><code>int main(void)</code> é onde o programa começa. Todo programa em C tem exatamente um <code>main</code>.</li>
  <li>As <strong>chaves</strong> <code>{ }</code> marcam o começo e o fim de um bloco de código.</li>
  <li>Cada instrução termina com <strong>ponto e vírgula</strong>.</li>
  <li><code>return 0;</code> avisa ao sistema que o programa terminou sem erros.</li>
  <li><strong>Comentários</strong> são ignorados pelo compilador: <code>// até o fim da linha</code> ou <code>/* entre estes símbolos */</code>.</li>
</ul>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Olá, mundo",
      codigo: R`#include <stdio.h>

int main(void) {
    printf("Olá, mundo!\n");
    printf("Este é meu primeiro programa em C.\n");
    return 0;
}`,
      explica: [
        "Linha 1: inclui a biblioteca de entrada e saída padrão (<em>standard input/output</em>).",
        "Linha 3: começa a função <code>main</code>. <code>int</code> diz que ela devolve um número inteiro ao sistema; <code>void</code> diz que ela não recebe nada.",
        "Linhas 4 e 5: <code>printf</code> mostra o texto entre aspas. O <code>\\n</code> é uma quebra de linha. Sem ele, o texto seguinte sairia grudado na mesma linha.",
        "Linha 6: <code>return 0</code> indica sucesso."
      ]
    },
    {
      lang: "c",
      titulo: "Sequências de escape e comentários",
      codigo: R`#include <stdio.h>

/* Este programa mostra os caracteres especiais
   mais usados dentro do printf. */
int main(void) {
    printf("Linha 1\nLinha 2\n");          // \n quebra a linha
    printf("Nome:\tAna\n");               // \t é uma tabulação
    printf("Ela disse: \"oi\"\n");        // \" coloca aspas no texto
    printf("Caminho: C:\\aulas\\c\n");    // \\ mostra uma barra invertida
    printf("100%% concluído\n");          // %% mostra o símbolo %
    return 0;
}`
    }
  ],
  pegadinhas: [
    "Esquecer o ponto e vírgula. O compilador costuma acusar o erro na linha <em>seguinte</em>, porque só percebe a falta quando encontra a próxima instrução. Olhe também a linha anterior à indicada.",
    "Usar aspas \"curvas\" copiadas do Word ou do WhatsApp (“ ”). O C só entende as aspas retas: <code>\"</code>.",
    "C diferencia maiúsculas de minúsculas: <code>Printf</code> e <code>Main</code> não existem.",
    "Editar o código e executar o executável antigo, sem compilar de novo. Toda mudança no .c exige uma nova compilação.",
    "Ler só a primeira mensagem de erro. Na verdade, corrija só ela e compile de novo: um único erro costuma gerar vários outros em cascata."
  ],
  lembrar: [
    "Escrever, compilar, executar. Mudou o código? Compile de novo.",
    "Todo programa: #include, int main(void), chaves, ponto e vírgula, return 0.",
    "Leia a mensagem de erro: ela diz o arquivo, a linha e o motivo."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Cartão de apresentação",
      enunciado: "Escreva um programa que mostre seu nome, seu curso e sua cidade, cada um em uma linha, dentro de uma moldura feita com asteriscos.",
      dica: "Vários printf, um por linha. Use espaços para alinhar a moldura.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    printf("****************************\n");
    printf("*  Nome:   Ana Souza       *\n");
    printf("*  Curso:  Sistemas        *\n");
    printf("*  Cidade: Recife          *\n");
    printf("****************************\n");
    return 0;
}`
    },
    {
      nivel: 1,
      titulo: "Ache os erros",
      enunciado: "Este programa tem 4 erros e não compila. Encontre todos:",
      trecho: R`#include <stdio.h>

int Main(void) {
    printf("Bem-vindo ao curso\n")
    printf("Bons estudos!\n);
    return 0;
`,
      dica: "Olhe com atenção: maiúsculas, ponto e vírgula, aspas e chaves.",
      lang: "texto",
      solucao: R`1. Main com M maiúsculo: o certo é main.
2. Falta o ; no fim do primeiro printf.
3. No segundo printf, falta fechar as aspas: "Bons estudos!\n"
4. Falta a chave } que fecha o main, depois do return 0;`
    },
    {
      nivel: 2,
      titulo: "Tabela com tabulação",
      enunciado: "Mostre uma pequena tabela com 3 produtos e seus preços, usando \\t para alinhar as colunas e um cabeçalho \"Produto\" e \"Preço\".",
      dica: "printf(\"Produto\\tPreço\\n\"); e depois uma linha para cada produto.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    printf("Produto\t\tPreço\n");
    printf("-------\t\t-----\n");
    printf("Caderno\t\tR$ 18,90\n");
    printf("Caneta\t\tR$ 3,50\n");
    printf("Mochila\t\tR$ 129,90\n");
    return 0;
}`
    }
  ]
});

AULAS.push({
  id: "c-operadores",
  titulo: "Operadores e expressões",
  resumo: "Contas, atalhos como ++ e +=, precedência, conversão de tipos e a biblioteca math.h.",
  ideia: `
<p>Uma <strong>expressão</strong> é qualquer coisa que o C consegue calcular e transformar num valor: <code>2 + 3</code>, <code>preco * 0.9</code>, <code>idade &gt;= 18</code>. Esta aula reúne todos os operadores que você vai usar no dia a dia.</p>
<h3>Aritméticos</h3>
<p><code>+</code> <code>-</code> <code>*</code> <code>/</code> e <code>%</code> (resto). Lembre: se os dois lados da divisão são <code>int</code>, o resultado é <code>int</code> e a parte decimal é descartada. <code>%</code> só funciona com inteiros.</p>
<h3>Atribuição composta</h3>
<p>Atalhos para "pegue o valor atual, faça uma conta e guarde de volta":</p>
<table class="tabela">
  <thead><tr><th>Atalho</th><th>É o mesmo que</th></tr></thead>
  <tbody>
    <tr><td><code>x += 5;</code></td><td><code>x = x + 5;</code></td></tr>
    <tr><td><code>x -= 2;</code></td><td><code>x = x - 2;</code></td></tr>
    <tr><td><code>x *= 3;</code></td><td><code>x = x * 3;</code></td></tr>
    <tr><td><code>x /= 2;</code></td><td><code>x = x / 2;</code></td></tr>
    <tr><td><code>x++;</code></td><td><code>x = x + 1;</code></td></tr>
    <tr><td><code>x--;</code></td><td><code>x = x - 1;</code></td></tr>
  </tbody>
</table>
<h3>Relacionais e lógicos</h3>
<p>Comparações devolvem 1 (verdadeiro) ou 0 (falso): <code>==</code> igual, <code>!=</code> diferente, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>. E elas se combinam com <code>&amp;&amp;</code> (e), <code>||</code> (ou) e <code>!</code> (não).</p>
<h3>Precedência: quem é calculado primeiro</h3>
<ol>
  <li>Parênteses</li>
  <li><code>!</code>, <code>++</code>, <code>--</code>, conversões de tipo</li>
  <li><code>*</code> <code>/</code> <code>%</code></li>
  <li><code>+</code> <code>-</code></li>
  <li><code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code></li>
  <li><code>==</code> <code>!=</code></li>
  <li><code>&amp;&amp;</code></li>
  <li><code>||</code></li>
  <li><code>=</code> <code>+=</code> <code>-=</code> e as outras atribuições, por último</li>
</ol>
<p>Ninguém decora essa lista inteira. A regra prática: <strong>se você precisou pensar, coloque parênteses</strong>.</p>
<h3>Conversão de tipos (cast)</h3>
<p>Para forçar uma conta a ser feita com vírgula, converta um dos lados: <code>(double) soma / quantidade</code>. Ao contrário, guardar um <code>double</code> num <code>int</code> corta a parte decimal sem arredondar: <code>int x = 9.99;</code> guarda 9.</p>
<h3>math.h</h3>
<p>A biblioteca <code>math.h</code> traz funções matemáticas prontas. No Linux, compile com <code>-lm</code> no final: <code>gcc prog.c -o prog -lm</code>.</p>
<table class="tabela">
  <thead><tr><th>Função</th><th>Calcula</th><th>Exemplo</th></tr></thead>
  <tbody>
    <tr><td><code>sqrt(x)</code></td><td>raiz quadrada</td><td><code>sqrt(16)</code> = 4</td></tr>
    <tr><td><code>pow(b, e)</code></td><td>potência</td><td><code>pow(2, 10)</code> = 1024</td></tr>
    <tr><td><code>fabs(x)</code></td><td>valor absoluto</td><td><code>fabs(-3.5)</code> = 3.5</td></tr>
    <tr><td><code>round(x)</code>, <code>floor(x)</code>, <code>ceil(x)</code></td><td>arredonda, para baixo, para cima</td><td><code>ceil(2.1)</code> = 3</td></tr>
  </tbody>
</table>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Atalhos, cast e math.h",
      codigo: R`#include <stdio.h>
#include <math.h>

int main(void) {
    int pontos = 10;
    pontos += 5;      // 15
    pontos *= 2;      // 30
    pontos--;         // 29
    printf("Pontos: %d\n", pontos);

    int soma = 17, quantidade = 4;
    printf("Média errada: %d\n", soma / quantidade);
    printf("Média certa: %.2f\n", (double) soma / quantidade);

    int truncado = 9.99;   // a parte decimal é cortada
    printf("int x = 9.99 guarda %d\n", truncado);

    double catetoA = 3, catetoB = 4;
    double hipotenusa = sqrt(pow(catetoA, 2) + pow(catetoB, 2));
    printf("Hipotenusa: %.1f\n", hipotenusa);
    printf("ceil(2.1) = %.0f, floor(2.9) = %.0f, round(2.5) = %.0f\n",
           ceil(2.1), floor(2.9), round(2.5));
    return 0;
}`,
      explica: [
        "<code>pontos += 5</code> lê-se \"pontos recebe pontos mais 5\". Os atalhos não fazem nada que a forma longa não faça, só economizam digitação.",
        "<code>(double) soma / quantidade</code>: o cast transforma <code>soma</code> em 17.0 antes da divisão, então a conta é feita com vírgula.",
        "<code>sqrt(pow(catetoA, 2) + pow(catetoB, 2))</code> é o teorema de Pitágoras. As funções podem ser usadas dentro de outras funções.",
        "<code>%.0f</code> mostra um double sem casas decimais."
      ]
    },
    {
      lang: "c",
      titulo: "x++ e ++x: a diferença",
      codigo: R`#include <stdio.h>

int main(void) {
    int a = 5;
    int b = a++;   // primeiro usa (b = 5), depois soma (a = 6)
    printf("a = %d, b = %d\n", a, b);

    int c = 5;
    int d = ++c;   // primeiro soma (c = 6), depois usa (d = 6)
    printf("c = %d, d = %d\n", c, d);
    return 0;
}`,
      nota: "Sozinhos numa linha (x++; ou ++x;) os dois fazem o mesmo. A diferença só aparece quando o resultado é usado na mesma expressão. Evite misturar ++ com outras contas: fica difícil de ler."
    }
  ],
  pegadinhas: [
    "<code>%</code> com double não compila. Para o resto de números reais existe a função <code>fmod</code> da math.h.",
    "Esquecer o <code>-lm</code> ao compilar no Linux gera o erro <em>undefined reference to 'sqrt'</em>.",
    "<code>^</code> não é potência em C! <code>2 ^ 3</code> dá 1 (é uma operação com bits). Use <code>pow(2, 3)</code>.",
    "Comparar números double com <code>==</code> pode falhar: <code>0.1 + 0.2 == 0.3</code> é falso, por causa de arredondamentos internos. Compare a diferença com uma tolerância pequena: <code>fabs(a - b) &lt; 0.0001</code>."
  ],
  lembrar: [
    "x += 5 é x = x + 5. x++ é x = x + 1.",
    "Precisou pensar na precedência? Use parênteses.",
    "Potência é pow(b, e), nunca ^."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Preço com desconto",
      enunciado: "Leia o preço de um produto e o percentual de desconto. Mostre o valor do desconto e o preço final.",
      dica: "desconto = preco * percentual / 100. Use double para tudo.",
      lang: "c",
      teste: "250 15",
      solucao: R`#include <stdio.h>

int main(void) {
    double preco, percentual;
    printf("Preço e desconto (%%): ");
    scanf("%lf %lf", &preco, &percentual);

    double desconto = preco * percentual / 100;
    double final = preco - desconto;

    printf("Desconto: R$ %.2f\n", desconto);
    printf("Preço final: R$ %.2f\n", final);
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Distância entre dois pontos",
      enunciado: "Leia as coordenadas (x1, y1) e (x2, y2) de dois pontos e mostre a distância entre eles: raiz de (x2 - x1)² + (y2 - y1)².",
      dica: "Use sqrt e pow da math.h. Lembre de compilar com -lm.",
      lang: "c",
      teste: "1 2 4 6",
      solucao: R`#include <stdio.h>
#include <math.h>

int main(void) {
    double x1, y1, x2, y2;
    printf("x1 y1 x2 y2: ");
    scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2);

    double d = sqrt(pow(x2 - x1, 2) + pow(y2 - y1, 2));
    printf("Distância: %.2f\n", d);
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Previsão de x++",
      enunciado: "Sem executar, diga o que este trecho imprime. Depois confira rodando.",
      trecho: R`int x = 3;
int y = x++ + 2;
int z = ++x * 2;
printf("%d %d %d\n", x, y, z);`,
      dica: "Faça um teste de mesa. x++ usa o valor antes de somar; ++x soma antes de usar.",
      lang: "texto",
      solucao: R`x = 3
y = x++ + 2  -> usa x = 3, então y = 5; depois x vira 4
z = ++x * 2  -> x vira 5 primeiro, então z = 10

Saída: 5 5 10`
    },
    {
      nivel: 3,
      titulo: "Parcelas arredondadas",
      enunciado: "Uma loja divide compras em parcelas iguais, arredondando cada parcela para cima, em centavos. Leia o valor total e o número de parcelas e mostre o valor de cada parcela e o total que o cliente vai pagar de fato.",
      dica: "Trabalhe em centavos: ceil(total * 100 / parcelas) / 100.",
      lang: "c",
      teste: "100 3",
      solucao: R`#include <stdio.h>
#include <math.h>

int main(void) {
    double total;
    int parcelas;
    printf("Total e número de parcelas: ");
    scanf("%lf %d", &total, &parcelas);

    double parcela = ceil(total * 100 / parcelas) / 100;
    printf("%d x R$ %.2f\n", parcelas, parcela);
    printf("Total pago: R$ %.2f\n", parcela * parcelas);
    return 0;
}`
    }
  ]
});

AULAS.push({
  id: "c-vetores",
  titulo: "Vetores e matrizes",
  resumo: "Guardar muitos valores do mesmo tipo numa única variável, acessando cada um pela posição.",
  ideia: `
<p>Se você precisa guardar a nota de 40 alunos, não vai criar 40 variáveis (<code>nota1</code>, <code>nota2</code>…). Você cria um <strong>vetor</strong> (em inglês, <em>array</em>): uma fileira de caixas do mesmo tipo, lado a lado na memória, todas com o mesmo nome e diferenciadas por um número, o <strong>índice</strong>.</p>
<p>Pense num prédio de apartamentos: o endereço é o mesmo para todos, e o número do apartamento diz qual é qual.</p>
<table class="tabela">
  <thead><tr><th>Código</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>double notas[5];</code></td><td>cria 5 caixas de double: notas[0] até notas[4]</td></tr>
    <tr><td><code>int v[4] = {7, 2, 9, 4};</code></td><td>cria e já preenche</td></tr>
    <tr><td><code>notas[2] = 8.5;</code></td><td>guarda 8.5 na <strong>terceira</strong> caixa</td></tr>
    <tr><td><code>printf("%d", v[0]);</code></td><td>mostra a primeira caixa</td></tr>
  </tbody>
</table>
<p><strong>O índice começa em 0.</strong> Num vetor de tamanho N, os índices vão de 0 a N - 1. Isso confunde todo mundo no começo, então repita: o primeiro é o 0, o último é o N - 1.</p>
<h3>Percorrer um vetor</h3>
<p>Vetor e laço <code>for</code> andam sempre juntos. O padrão é este, e você vai escrevê-lo centenas de vezes:</p>
<p><code>for (int i = 0; i &lt; N; i++) { ... v[i] ... }</code></p>
<h3>Matrizes</h3>
<p>Uma <strong>matriz</strong> é um vetor de duas dimensões, como uma planilha: linhas e colunas. <code>int m[3][4];</code> cria 3 linhas com 4 colunas cada. Para acessar, use dois índices: <code>m[linha][coluna]</code>. Para percorrer, use dois <code>for</code>, um dentro do outro.</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Notas da turma",
      entrada: "7.5 9 6 8.5 5",
      codigo: R`#include <stdio.h>

#define N 5   // tamanho do vetor, definido num lugar só

int main(void) {
    double notas[N];
    double soma = 0;

    printf("Digite as %d notas: ", N);
    for (int i = 0; i < N; i++) {
        scanf("%lf", &notas[i]);
        soma += notas[i];
    }

    double media = soma / N;
    printf("Média: %.2f\n", media);

    printf("Acima da média:");
    for (int i = 0; i < N; i++) {
        if (notas[i] > media) {
            printf(" %.1f (aluno %d)", notas[i], i + 1);
        }
    }
    printf("\n");
    return 0;
}`,
      explica: [
        "<code>#define N 5</code> cria uma constante. Se a turma mudar para 30 alunos, você altera só essa linha.",
        "O primeiro <code>for</code> lê e soma ao mesmo tempo. Repare no <code>&amp;notas[i]</code>: cada caixa do vetor se comporta como uma variável comum.",
        "Precisamos de dois laços: só dá para saber quem ficou acima da média depois de ter lido todas as notas. É exatamente para isso que o vetor existe: lembrar os valores.",
        "<code>i + 1</code> mostra o número do aluno começando em 1, que é mais natural para quem lê, embora o índice comece em 0."
      ]
    },
    {
      lang: "c",
      titulo: "Matriz: notas por aluno e por prova",
      codigo: R`#include <stdio.h>

int main(void) {
    // 3 alunos (linhas) x 4 provas (colunas)
    int notas[3][4] = {
        {7, 8, 6, 9},
        {5, 6, 7, 4},
        {9, 9, 10, 8}
    };

    for (int aluno = 0; aluno < 3; aluno++) {
        int soma = 0;
        printf("Aluno %d:", aluno + 1);
        for (int prova = 0; prova < 4; prova++) {
            printf(" %2d", notas[aluno][prova]);
            soma += notas[aluno][prova];
        }
        printf("  | média %.2f\n", soma / 4.0);
    }
    return 0;
}`,
      nota: "O laço de fora anda pelas linhas; o de dentro anda pelas colunas de cada linha. A variável soma é zerada a cada aluno porque foi declarada dentro do laço de fora."
    }
  ],
  pegadinhas: [
    "Acessar <code>v[N]</code> num vetor de tamanho N. O último índice válido é N - 1. O C não avisa: lê ou escreve lixo na memória vizinha, e o erro aparece em outro lugar.",
    "<code>for (i = 0; i &lt;= N; i++)</code> com <code>&lt;=</code> passa uma vez do limite. Com vetores, use <code>&lt; N</code>.",
    "Não dá para copiar um vetor com <code>a = b;</code> nem comparar com <code>a == b</code>. É preciso copiar ou comparar elemento por elemento, num laço.",
    "O tamanho de um vetor comum é fixo. Para tamanhos decididos durante a execução, usa-se memória dinâmica (malloc), um assunto de C mais avançado."
  ],
  lembrar: [
    "Índices de 0 a N - 1.",
    "Vetor + for: <code>for (int i = 0; i &lt; N; i++)</code>.",
    "Matriz: m[linha][coluna], dois for aninhados."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Ao contrário",
      enunciado: "Leia 6 números inteiros num vetor e mostre-os na ordem inversa.",
      dica: "Para mostrar invertido, o for começa em 5 (N - 1) e vai diminuindo até 0.",
      lang: "c",
      teste: "1 2 3 4 5 6",
      solucao: R`#include <stdio.h>
#define N 6

int main(void) {
    int v[N];
    for (int i = 0; i < N; i++) scanf("%d", &v[i]);

    for (int i = N - 1; i >= 0; i--) printf("%d ", v[i]);
    printf("\n");
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Procurar um valor",
      enunciado: "Com o vetor {12, 45, 7, 23, 56, 89, 7}, leia um número e diga em quais posições ele aparece, ou que não aparece.",
      dica: "Percorra o vetor inteiro (o número pode aparecer mais de uma vez) e use uma variável achou que começa em 0.",
      lang: "c",
      teste: "7",
      solucao: R`#include <stdio.h>

int main(void) {
    int v[] = {12, 45, 7, 23, 56, 89, 7};
    int n = sizeof v / sizeof v[0];   // quantidade de elementos: 7
    int alvo, achou = 0;

    printf("Procurar: ");
    scanf("%d", &alvo);

    for (int i = 0; i < n; i++) {
        if (v[i] == alvo) {
            printf("Encontrado na posição %d\n", i);
            achou = 1;
        }
    }
    if (!achou) printf("%d não está no vetor\n", alvo);
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Matriz transposta",
      enunciado: "Leia uma matriz 2x3 e mostre a sua transposta, 3x2 (as linhas viram colunas).",
      dica: "A transposta t é tal que t[j][i] = m[i][j].",
      lang: "c",
      teste: "1 2 3\n4 5 6",
      solucao: R`#include <stdio.h>

int main(void) {
    int m[2][3], t[3][2];

    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++)
            scanf("%d", &m[i][j]);

    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++)
            t[j][i] = m[i][j];

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2; j++) printf("%3d", t[i][j]);
        printf("\n");
    }
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Ordenação pelo método da bolha",
      enunciado: "Ordene o vetor {29, 10, 14, 37, 13} em ordem crescente usando o bubble sort: percorra o vetor comparando vizinhos e troque-os se estiverem fora de ordem; repita até não haver mais trocas.",
      dica: "Dois laços: o de fora repete as passadas; o de dentro compara v[j] com v[j + 1]. Para trocar, use uma variável aux.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    int v[] = {29, 10, 14, 37, 13};
    int n = 5;

    for (int passada = 0; passada < n - 1; passada++) {
        int trocou = 0;
        for (int j = 0; j < n - 1 - passada; j++) {
            if (v[j] > v[j + 1]) {
                int aux = v[j];
                v[j] = v[j + 1];
                v[j + 1] = aux;
                trocou = 1;
            }
        }
        if (!trocou) break;   // já está ordenado
    }

    for (int i = 0; i < n; i++) printf("%d ", v[i]);
    printf("\n");
    return 0;
}

/* A cada passada, o maior valor ainda fora do lugar
   "borbulha" até o fim. Por isso o laço de dentro
   pode parar uma casa antes a cada passada. */`
    }
  ]
});

AULAS.push({
  id: "c-strings",
  titulo: "Textos (strings)",
  resumo: "Como o C guarda textos, o terminador '\\0' e as funções de string.h.",
  ideia: `
<p>O C não tem um tipo "texto" de verdade. Um texto é um <strong>vetor de char</strong>, um caractere em cada caixa, com um caractere especial no final: o <code>'\\0'</code> (barra zero), chamado <strong>terminador</strong>. É ele que avisa às funções "o texto acaba aqui".</p>
<p>A palavra <code>"Ana"</code> ocupa <strong>4</strong> caixas: <code>'A'</code>, <code>'n'</code>, <code>'a'</code> e <code>'\\0'</code>. Por isso, para guardar um nome de até 49 letras, declare <code>char nome[50]</code>: sempre uma caixa a mais para o terminador.</p>
<h3>Lendo textos</h3>
<ul>
  <li><code>scanf("%49s", nome)</code> lê uma palavra, para no primeiro espaço. Note: sem <code>&amp;</code>, porque o nome de um vetor já é um endereço.</li>
  <li><code>fgets(nome, sizeof nome, stdin)</code> lê a linha inteira, com espaços. Ele guarda também o Enter (<code>'\\n'</code>) no fim, que normalmente removemos.</li>
</ul>
<h3>Funções de string.h</h3>
<table class="tabela">
  <thead><tr><th>Função</th><th>Faz</th><th>Em vez de…</th></tr></thead>
  <tbody>
    <tr><td><code>strlen(s)</code></td><td>quantos caracteres (sem contar o '\\0')</td><td></td></tr>
    <tr><td><code>strcpy(destino, origem)</code></td><td>copia um texto para outro</td><td><code>destino = origem</code>, que não funciona</td></tr>
    <tr><td><code>strcat(destino, origem)</code></td><td>junta origem no fim de destino</td><td><code>destino + origem</code>, que não funciona</td></tr>
    <tr><td><code>strcmp(a, b)</code></td><td>compara: devolve 0 se iguais, &lt;0 se a vem antes na ordem alfabética, &gt;0 se depois</td><td><code>a == b</code>, que compara endereços, não textos</td></tr>
  </tbody>
</table>
<p>E de <code>ctype.h</code>: <code>toupper(c)</code> e <code>tolower(c)</code> convertem uma letra; <code>isdigit(c)</code>, <code>isalpha(c)</code> e <code>isspace(c)</code> testam o tipo de caractere.</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Funções de texto em ação",
      entrada: "Maria Clara",
      codigo: R`#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char nome[50];
    printf("Seu nome: ");
    fgets(nome, sizeof nome, stdin);
    nome[strcspn(nome, "\n")] = '\0';     // tira o Enter do final

    printf("Você digitou \"%s\", com %zu caracteres\n", nome, strlen(nome));

    // Percorrer caractere por caractere até o '\0'
    printf("Em maiúsculas: ");
    for (int i = 0; nome[i] != '\0'; i++) {
        putchar(toupper(nome[i]));
    }
    printf("\n");

    char saudacao[80] = "Olá, ";
    strcat(saudacao, nome);               // junta o nome no fim
    printf("%s!\n", saudacao);

    if (strcmp(nome, "Maria Clara") == 0) {
        printf("Mesmo nome da professora!\n");
    }
    return 0;
}`,
      explica: [
        "<code>strcspn(nome, \"\\n\")</code> devolve a posição do Enter dentro do texto. Colocar <code>'\\0'</code> nessa posição corta o texto ali.",
        "<code>%zu</code> é o formato do printf para o tipo devolvido por <code>strlen</code>.",
        "O laço <code>for (i = 0; nome[i] != '\\0'; i++)</code> é o jeito clássico de percorrer um texto: anda até encontrar o terminador.",
        "<code>saudacao</code> foi declarado com 80 caixas para ter espaço de sobra para o nome. <code>strcat</code> não confere o tamanho: se não couber, invade a memória vizinha."
      ]
    }
  ],
  pegadinhas: [
    "Comparar textos com <code>==</code>. Compila, mas compara endereços de memória e quase sempre dá falso. Use <code>strcmp(a, b) == 0</code>.",
    "Atribuir texto com <code>=</code> depois da declaração: <code>nome = \"Ana\";</code> não compila. Na declaração pode (<code>char nome[50] = \"Ana\";</code>); depois, use <code>strcpy</code>.",
    "Esquecer a caixa do <code>'\\0'</code>: <code>char sigla[3] = \"ABC\";</code> não tem lugar para o terminador.",
    "<code>'A'</code> (aspas simples) é um único char. <code>\"A\"</code> (aspas duplas) é um texto com 2 caixas: 'A' e '\\0'."
  ],
  lembrar: [
    "Texto em C = vetor de char terminado em '\\0'.",
    "Comparar: strcmp. Copiar: strcpy. Juntar: strcat. Tamanho: strlen.",
    "Declare sempre uma caixa a mais que o maior texto esperado."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Contar vogais",
      enunciado: "Leia uma frase e conte quantas vogais ela tem, maiúsculas ou minúsculas.",
      dica: "Percorra até o '\\0'. Converta cada letra com tolower e compare com 'a', 'e', 'i', 'o' e 'u'.",
      lang: "c",
      teste: "Programar em C e Divertido",
      solucao: R`#include <stdio.h>
#include <ctype.h>

int main(void) {
    char frase[200];
    printf("Frase: ");
    fgets(frase, sizeof frase, stdin);

    int vogais = 0;
    for (int i = 0; frase[i] != '\0'; i++) {
        char c = tolower(frase[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            vogais++;
        }
    }
    printf("Vogais: %d\n", vogais);
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Palíndromo",
      enunciado: "Leia uma palavra e diga se ela é um palíndromo (igual de trás para frente, como \"arara\" e \"radar\").",
      dica: "Compare o primeiro com o último caractere, o segundo com o penúltimo, e assim por diante, até o meio.",
      lang: "c",
      teste: "radar",
      solucao: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char p[100];
    printf("Palavra: ");
    scanf("%99s", p);

    int n = strlen(p);
    int ehPalindromo = 1;
    for (int i = 0; i < n / 2; i++) {
        if (p[i] != p[n - 1 - i]) {
            ehPalindromo = 0;
            break;
        }
    }
    printf("%s %s palíndromo\n", p, ehPalindromo ? "é" : "não é");
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Ordem alfabética",
      enunciado: "Leia dois nomes (uma palavra cada) e mostre-os em ordem alfabética.",
      dica: "strcmp(a, b) < 0 quer dizer que a vem antes de b.",
      lang: "c",
      teste: "Bruno Ana",
      solucao: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char a[50], b[50];
    printf("Dois nomes: ");
    scanf("%49s %49s", a, b);

    if (strcmp(a, b) <= 0) printf("%s\n%s\n", a, b);
    else                   printf("%s\n%s\n", b, a);
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Iniciais e contagem de palavras",
      enunciado: "Leia um nome completo e mostre as iniciais em maiúsculas (\"ana maria lima\" vira \"A.M.L.\") e quantas palavras ele tem.",
      dica: "Uma letra é inicial se for a primeira do texto ou se o caractere anterior for um espaço. Use isspace e toupper.",
      lang: "c",
      teste: "ana maria lima",
      solucao: R`#include <stdio.h>
#include <ctype.h>

int main(void) {
    char nome[100];
    printf("Nome completo: ");
    fgets(nome, sizeof nome, stdin);

    int palavras = 0;
    printf("Iniciais: ");
    for (int i = 0; nome[i] != '\0'; i++) {
        int comeco = !isspace(nome[i]) && (i == 0 || isspace(nome[i - 1]));
        if (comeco) {
            printf("%c.", toupper(nome[i]));
            palavras++;
        }
    }
    printf("\nPalavras: %d\n", palavras);
    return 0;
}`
    }
  ]
});

AULAS.push({
  id: "c-funcoes",
  titulo: "Funções",
  resumo: "Dividir o programa em partes com nome, que recebem dados e devolvem resultados.",
  ideia: `
<p>Uma função é uma <strong>receita com nome</strong>. Você escreve a receita uma vez e depois só diz o nome dela quando precisar. Você já usa funções desde o primeiro dia: <code>printf</code>, <code>scanf</code> e <code>sqrt</code> são funções que alguém escreveu. Agora você vai escrever as suas.</p>
<h3>Por que usar funções</h3>
<ul>
  <li><strong>Evitar repetição</strong>: um cálculo usado em 5 lugares é escrito uma vez só. Se tiver um erro, você corrige num lugar.</li>
  <li><strong>Organizar</strong>: um <code>main</code> com 200 linhas é difícil de entender. Com funções, ele vira uma lista de passos com nomes: <code>lerNotas()</code>, <code>calcularMedia()</code>, <code>mostrarResultado()</code>.</li>
  <li><strong>Testar por partes</strong>: dá para conferir cada função separadamente.</li>
</ul>
<h3>Anatomia de uma função</h3>
<p><code>double media(double a, double b) { return (a + b) / 2; }</code></p>
<table class="tabela">
  <thead><tr><th>Parte</th><th>No exemplo</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td>tipo de retorno</td><td><code>double</code></td><td>o tipo do valor que a função devolve. <code>void</code> se não devolve nada.</td></tr>
    <tr><td>nome</td><td><code>media</code></td><td>como ela será chamada</td></tr>
    <tr><td>parâmetros</td><td><code>(double a, double b)</code></td><td>os dados que ela recebe. <code>(void)</code> se não recebe nada.</td></tr>
    <tr><td>corpo</td><td><code>{ ... }</code></td><td>o que ela faz</td></tr>
    <tr><td>retorno</td><td><code>return ...;</code></td><td>devolve o resultado e encerra a função na hora</td></tr>
  </tbody>
</table>
<h3>Parâmetros são cópias</h3>
<p>Quando você chama <code>dobrar(x)</code>, a função recebe uma <strong>cópia</strong> do valor de x. Se ela alterar o parâmetro, a variável x original não muda. (Para uma função alterar a variável de quem a chamou, usam-se ponteiros, um assunto mais avançado.)</p>
<h3>Escopo: onde a variável existe</h3>
<p>Uma variável declarada dentro de uma função só existe ali dentro, e some quando a função termina. Duas funções diferentes podem ter variáveis com o mesmo nome sem nenhum conflito: são caixas diferentes.</p>
<h3>Protótipo</h3>
<p>O C lê o arquivo de cima para baixo. Se o <code>main</code> chama uma função escrita mais abaixo, coloque antes do <code>main</code> o <strong>protótipo</strong>: a primeira linha da função, terminada em ponto e vírgula. Ele avisa: "essa função existe e tem este formato".</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Um boletim organizado em funções",
      codigo: R`#include <stdio.h>

// Protótipos
double media(double n1, double n2, double n3);
const char *situacao(double m);
void linha(int tamanho);

int main(void) {
    double m = media(7.0, 8.5, 6.0);

    linha(30);
    printf("Média: %.2f\n", m);
    printf("Situação: %s\n", situacao(m));
    linha(30);

    printf("Outra aluna: %.2f, %s\n", media(4, 5, 6), situacao(media(4, 5, 6)));
    return 0;
}

double media(double n1, double n2, double n3) {
    return (n1 + n2 + n3) / 3;
}

const char *situacao(double m) {
    if (m >= 7) return "aprovado";
    if (m >= 5) return "recuperação";
    return "reprovado";
}

void linha(int tamanho) {
    for (int i = 0; i < tamanho; i++) {
        printf("-");
    }
    printf("\n");
}`,
      explica: [
        "As três primeiras linhas depois do include são protótipos. Sem eles, o compilador chegaria no <code>main</code> sem saber que <code>media</code> existe.",
        "<code>situacao</code> devolve um texto. <code>const char *</code> é o tipo de um texto que não será alterado. Repare que cada <code>return</code> já encerra a função: não precisa de <code>else</code>.",
        "<code>linha</code> é <code>void</code>: só faz algo (desenha), não devolve nada. Por isso é chamada sozinha numa linha, sem guardar o resultado.",
        "Uma função pode ser usada dentro da chamada de outra: <code>situacao(media(4, 5, 6))</code>."
      ]
    },
    {
      lang: "c",
      titulo: "Parâmetros são cópias",
      codigo: R`#include <stdio.h>

void tentaDobrar(int n) {
    n = n * 2;                        // muda só a cópia
    printf("Dentro da função: n = %d\n", n);
}

int dobra(int n) {
    return n * 2;                     // devolve o resultado
}

int main(void) {
    int x = 10;
    tentaDobrar(x);
    printf("Depois de tentaDobrar: x = %d\n", x);

    x = dobra(x);                     // guarda o valor devolvido
    printf("Depois de dobra: x = %d\n", x);
    return 0;
}`,
      nota: "Para uma função \"mudar\" uma variável sem ponteiros, faça ela devolver o novo valor e guarde o resultado: x = dobra(x);"
    }
  ],
  pegadinhas: [
    "Chamar a função e esquecer de usar o resultado: <code>media(7, 8, 9);</code> sozinho calcula e joga fora. Guarde numa variável ou use direto no printf.",
    "Esquecer o <code>return</code> numa função que não é void. O compilador às vezes só avisa, e a função devolve lixo.",
    "Escrever código depois de um <code>return</code> esperando que ele execute. O return encerra a função na hora.",
    "Passar os argumentos na ordem errada. <code>potencia(2, 10)</code> e <code>potencia(10, 2)</code> são coisas diferentes, e o compilador não tem como saber qual você quis."
  ],
  lembrar: [
    "tipo nome(parâmetros) { corpo; return valor; }",
    "void: não devolve nada. Parâmetros recebem cópias.",
    "Uma função, uma tarefa, um nome que diz o que ela faz."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Área do círculo",
      enunciado: "Escreva double areaCirculo(double raio) e use-a para mostrar a área de círculos com raio 1, 2.5 e 10.",
      dica: "Área = 3.14159 * raio * raio. Chame a função três vezes no main.",
      lang: "c",
      solucao: R`#include <stdio.h>

double areaCirculo(double raio) {
    const double PI = 3.14159265;
    return PI * raio * raio;
}

int main(void) {
    printf("Raio 1:   %.2f\n", areaCirculo(1));
    printf("Raio 2.5: %.2f\n", areaCirculo(2.5));
    printf("Raio 10:  %.2f\n", areaCirculo(10));
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "É primo?",
      enunciado: "Escreva int ehPrimo(int n), que devolve 1 se n é primo e 0 se não é. No main, mostre todos os primos de 2 a 50.",
      dica: "Teste divisores de 2 até a raiz de n (condição i * i <= n). Se algum dividir, devolva 0 na hora.",
      lang: "c",
      solucao: R`#include <stdio.h>

int ehPrimo(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    for (int n = 2; n <= 50; n++) {
        if (ehPrimo(n)) printf("%d ", n);
    }
    printf("\n");
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Média de um vetor",
      enunciado: "Escreva double mediaVetor(double v[], int n), que devolve a média dos n elementos do vetor. Teste com {8, 6.5, 9, 7}.",
      dica: "Vetores são passados para funções junto com o tamanho, porque a função não tem como descobrir o tamanho sozinha.",
      lang: "c",
      solucao: R`#include <stdio.h>

double mediaVetor(double v[], int n) {
    double soma = 0;
    for (int i = 0; i < n; i++) soma += v[i];
    return soma / n;
}

int main(void) {
    double notas[] = {8, 6.5, 9, 7};
    printf("Média: %.2f\n", mediaVetor(notas, 4));
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Menu de conversões",
      enunciado: "Faça um programa com um menu que repete: 1) Celsius para Fahrenheit, 2) quilômetros para milhas, 0) sair. Cada conversão deve ser uma função.",
      dica: "Funções celsiusParaF e kmParaMilhas devolvendo double. O menu fica num do-while no main, com switch.",
      lang: "c",
      teste: "1\n100\n2\n42.195\n0",
      solucao: R`#include <stdio.h>

double celsiusParaF(double c) { return c * 9.0 / 5 + 32; }
double kmParaMilhas(double km) { return km / 1.609344; }

int main(void) {
    int op;
    double valor;
    do {
        printf("\n1) C para F  2) km para milhas  0) sair: ");
        scanf("%d", &op);
        switch (op) {
            case 1:
                printf("Celsius: ");
                scanf("%lf", &valor);
                printf("= %.1f F\n", celsiusParaF(valor));
                break;
            case 2:
                printf("km: ");
                scanf("%lf", &valor);
                printf("= %.2f milhas\n", kmParaMilhas(valor));
                break;
            case 0:
                printf("Até logo!\n");
                break;
            default:
                printf("Opção inválida\n");
        }
    } while (op != 0);
    return 0;
}`
    }
  ]
});

AULAS.push({
  id: "c-recursao",
  titulo: "Recursão",
  resumo: "Funções que chamam a si mesmas para resolver um problema maior a partir de um menor.",
  ideia: `
<p><strong>Recursão</strong> é quando uma função chama a si mesma. Parece um truque estranho, mas é uma forma natural de resolver problemas que contêm versões menores de si mesmos.</p>
<p>Pense em bonecas russas (matrioscas): para ver a menor boneca, você abre a boneca de fora e repete o mesmo processo com a de dentro, até chegar numa que não abre. Essa última é o <strong>caso base</strong>: o ponto em que você para de repetir.</p>
<h3>Toda função recursiva tem duas partes</h3>
<ol>
  <li><strong>Caso base</strong>: um caso tão simples que a resposta é direta, sem chamar a função de novo. Sem ele, a função chama a si mesma para sempre.</li>
  <li><strong>Passo recursivo</strong>: a função chama a si mesma com um problema <em>menor</em>, que chega cada vez mais perto do caso base.</li>
</ol>
<p>Exemplo clássico, o fatorial: 5! = 5 × 4 × 3 × 2 × 1. Repare que 5! = 5 × 4!. E 4! = 4 × 3!. O problema de tamanho 5 é resolvido usando o de tamanho 4. O caso base é 1! = 1 (e 0! = 1).</p>
<h3>A volta</h3>
<p>Cada chamada fica "esperando" a de dentro terminar. Quando o caso base responde, as respostas voltam de dentro para fora, como as bonecas sendo fechadas. O teste de mesa abaixo mostra isso: a função imprime na ida e na volta.</p>
`,
  trace: {
    lang: "c",
    codigo: R`void conta(int n) {
    if (n == 0) return;
    printf("ida %d\n", n);
    conta(n - 1);
    printf("volta %d\n", n);
}
// no main: conta(3);`,
    vars: ["chamada", "n"],
    passos: [
      { l: 1, v: { chamada: "conta(3)", n: 3 }, n: "O main chama conta(3)." },
      { l: 2, v: {}, n: "3 == 0? Não. Segue." },
      { l: 3, v: {}, o: "ida 3\n", n: "Imprime \"ida 3\"." },
      { l: 4, v: { chamada: "conta(2)", n: 2 }, n: "conta(3) chama conta(2) e fica esperando, parada na linha 4." },
      { l: 3, v: {}, o: "ida 2\n", n: "2 == 0? Não. Imprime \"ida 2\"." },
      { l: 4, v: { chamada: "conta(1)", n: 1 }, n: "conta(2) chama conta(1) e também espera." },
      { l: 3, v: {}, o: "ida 1\n", n: "Imprime \"ida 1\"." },
      { l: 4, v: { chamada: "conta(0)", n: 0 }, n: "conta(1) chama conta(0)." },
      { l: 2, v: {}, n: "0 == 0: caso base! conta(0) termina sem chamar mais ninguém." },
      { l: 5, v: { chamada: "conta(1)", n: 1 }, o: "volta 1\n", n: "Voltamos para conta(1), que continua da linha 5 com o seu n, que ainda é 1. Imprime \"volta 1\" e termina." },
      { l: 5, v: { chamada: "conta(2)", n: 2 }, o: "volta 2\n", n: "conta(2) continua de onde parou e imprime \"volta 2\"." },
      { l: 5, v: { chamada: "conta(3)", n: 3 }, o: "volta 3\n", n: "conta(3) imprime \"volta 3\"." },
      { l: 6, v: { chamada: "(fim)" }, n: "Todas as chamadas terminaram. Repare: as voltas saíram na ordem inversa das idas." }
    ]
  },
  exemplos: [
    {
      lang: "c",
      titulo: "Fatorial, potência e soma de dígitos",
      codigo: R`#include <stdio.h>

// n! = n * (n-1)!     caso base: 0! = 1! = 1
long long fatorial(int n) {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
}

// b^e = b * b^(e-1)   caso base: b^0 = 1
double potencia(double b, int e) {
    if (e == 0) return 1;
    return b * potencia(b, e - 1);
}

// soma dos dígitos de 1234 = 4 + soma dos dígitos de 123
int somaDigitos(int n) {
    if (n < 10) return n;
    return n % 10 + somaDigitos(n / 10);
}

int main(void) {
    printf("5! = %lld\n", fatorial(5));
    printf("20! = %lld\n", fatorial(20));
    printf("2^10 = %.0f\n", potencia(2, 10));
    printf("Soma dos dígitos de 1234 = %d\n", somaDigitos(1234));
    return 0;
}`,
      explica: [
        "Em todas as funções, o caso base vem primeiro, logo na entrada. É um bom hábito: deixa claro quando a recursão para.",
        "Cada chamada recursiva diminui o problema: <code>n - 1</code>, <code>e - 1</code>, <code>n / 10</code>. É isso que garante que o caso base vai chegar.",
        "<code>fatorial</code> usa <code>long long</code> porque o fatorial cresce muito rápido: com <code>int</code>, a conta estoura a partir de 13!."
      ]
    }
  ],
  pegadinhas: [
    "Esquecer o caso base, ou escrever um que nunca é alcançado (por exemplo, <code>if (n == 0)</code> quando n pode ficar negativo). O programa trava e fecha com erro de <em>stack overflow</em>.",
    "Chamar com o mesmo problema, sem diminuir: <code>return n * fatorial(n);</code> nunca termina.",
    "Recursão nem sempre é a melhor escolha. O Fibonacci recursivo ingênuo recalcula os mesmos valores milhões de vezes: fib(45) leva segundos, enquanto um laço resolve na hora.",
    "Esquecer o <code>return</code> na chamada recursiva: escrever <code>fatorial(n - 1);</code> sem usar o resultado."
  ],
  lembrar: [
    "Caso base + chamada com problema menor.",
    "Escreva o caso base primeiro.",
    "As respostas voltam na ordem inversa das chamadas."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Soma de 1 a N",
      enunciado: "Escreva int soma(int n) recursiva, que devolve 1 + 2 + … + n. Teste com soma(100).",
      dica: "soma(n) = n + soma(n - 1). Caso base: soma(0) = 0.",
      lang: "c",
      solucao: R`#include <stdio.h>

int soma(int n) {
    if (n == 0) return 0;
    return n + soma(n - 1);
}

int main(void) {
    printf("%d\n", soma(100));   // 5050
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Contagem regressiva",
      enunciado: "Escreva void regressiva(int n) recursiva, que mostra n, n-1, … 1 e depois \"Fogo!\". Depois, mude uma única linha de lugar para que ela mostre 1, 2, … n.",
      dica: "Lembre do teste de mesa: o que vem antes da chamada acontece na ida; o que vem depois, na volta.",
      lang: "c",
      solucao: R`#include <stdio.h>

void regressiva(int n) {
    if (n == 0) {
        printf("Fogo!\n");
        return;
    }
    printf("%d\n", n);      // na ida: 3, 2, 1
    regressiva(n - 1);
}

void crescente(int n) {
    if (n == 0) return;
    crescente(n - 1);
    printf("%d\n", n);      // na volta: 1, 2, 3
}

int main(void) {
    regressiva(3);
    crescente(3);
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "MDC de Euclides",
      enunciado: "O máximo divisor comum de a e b pode ser calculado assim: se b é 0, o MDC é a; senão, é o MDC de b e (a % b). Implemente int mdc(int a, int b).",
      dica: "A própria definição já é recursiva: é só traduzir para C.",
      lang: "c",
      solucao: R`#include <stdio.h>

int mdc(int a, int b) {
    if (b == 0) return a;
    return mdc(b, a % b);
}

int main(void) {
    printf("mdc(48, 18) = %d\n", mdc(48, 18));   // 6
    printf("mdc(17, 5)  = %d\n", mdc(17, 5));    // 1
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Número em binário",
      enunciado: "Escreva void binario(int n) recursiva, que mostra n em binário. Por exemplo, binario(13) mostra 1101.",
      dica: "O último dígito binário é n % 2. Os outros são o binário de n / 2. Para que saiam na ordem certa, imprima n % 2 depois da chamada (na volta).",
      lang: "c",
      solucao: R`#include <stdio.h>

void binario(int n) {
    if (n >= 2) binario(n / 2);
    printf("%d", n % 2);
}

int main(void) {
    binario(13);  printf("\n");   // 1101
    binario(255); printf("\n");   // 11111111
    return 0;
}`
    }
  ]
});
