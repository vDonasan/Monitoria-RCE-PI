AULAS.push({
  id: "logica-operadores",
  modulo: "logica",
  titulo: "Verdadeiro ou falso",
  resumo: "Operadores lógicos E, OU e NÃO, e como montar uma tabela verdade.",
  ideia: `
<p>Todo <code>if</code> faz uma pergunta que só tem duas respostas: verdadeiro ou falso. Quando a pergunta tem mais de uma parte, juntamos as partes com operadores lógicos.</p>
<p>Pense na portaria de um prédio. O porteiro só libera quem <strong>tem crachá E está na lista</strong>. Já a cantina aceita quem <strong>paga em dinheiro OU no cartão</strong>. E o aviso "proibido fumar" é um <strong>NÃO</strong>: inverte o que vem depois.</p>
<table class="tabela">
  <thead><tr><th>Operador</th><th>Em C e Java</th><th>Em Python</th><th>É verdadeiro quando…</th></tr></thead>
  <tbody>
    <tr><td>E</td><td><code>&amp;&amp;</code></td><td><code>and</code></td><td>as duas partes são verdadeiras</td></tr>
    <tr><td>OU</td><td><code>||</code></td><td><code>or</code></td><td>pelo menos uma parte é verdadeira</td></tr>
    <tr><td>NÃO</td><td><code>!</code></td><td><code>not</code></td><td>a parte é falsa</td></tr>
  </tbody>
</table>
<p>Em C, falso é <code>0</code> e verdadeiro é qualquer outro número (normalmente <code>1</code>). Clique nos valores de A e B abaixo para ver cada operador reagir.</p>
<div class="verdade" data-widget="verdade"></div>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "A tabela verdade gerada pelo próprio programa",
      codigo: R`#include <stdio.h>

int main(void) {
    printf("A B | A&&B  A||B  !A\n");
    printf("----+----------------\n");

    // Dois laços geram as 4 combinações de A e B
    for (int A = 0; A <= 1; A++) {
        for (int B = 0; B <= 1; B++) {
            printf("%d %d |   %d     %d    %d\n", A, B, A && B, A || B, !A);
        }
    }
    return 0;
}`
    },
    {
      lang: "c",
      titulo: "Combinando condições de verdade",
      codigo: R`#include <stdio.h>

int main(void) {
    int idade = 17;
    int temAutorizacao = 1;   // 1 = sim, 0 = não

    // Pode entrar se for maior de idade OU tiver autorização
    if (idade >= 18 || temAutorizacao) {
        printf("Entrada liberada\n");
    } else {
        printf("Entrada negada\n");
    }

    // Faixa de valores: entre 10 e 20, inclusive
    int nota = 15;
    if (nota >= 10 && nota <= 20) {
        printf("%d está entre 10 e 20\n", nota);
    }
    return 0;
}`
    }
  ],
  pegadinhas: [
    `Não escreva <code>10 &lt;= nota &lt;= 20</code> em C ou Java. Em C ele compila, mas compara <code>(10 &lt;= nota)</code>, que dá 0 ou 1, com 20, e o resultado é sempre verdadeiro. Use <code>nota &gt;= 10 &amp;&amp; nota &lt;= 20</code>. (Python aceita a forma encadeada.)`,
    `<code>&amp;&amp;</code> vem antes de <code>||</code> na ordem de avaliação, como a multiplicação vem antes da soma. Na dúvida, use parênteses: eles deixam a intenção clara para quem lê.`,
    `<code>=</code> atribui, <code>==</code> compara. <code>if (x = 5)</code> guarda 5 em x e o teste dá sempre verdadeiro.`
  ],
  lembrar: [
    "E só é verdadeiro se tudo for verdadeiro.",
    "OU só é falso se tudo for falso.",
    "Com N variáveis, a tabela verdade tem 2<sup>N</sup> linhas."
  ],
  exercicios: [
    {
      titulo: "Triângulo existe?",
      enunciado: "Leia três lados. O triângulo existe quando cada lado é menor que a soma dos outros dois. Junte as três condições numa expressão só.",
      dica: "São três comparações ligadas por E: a &lt; b + c, b &lt; a + c, c &lt; a + b.",
      lang: "c",
      teste: "3 4 5",
      solucao: R`#include <stdio.h>

int main(void) {
    double a, b, c;
    printf("Digite os três lados: ");
    scanf("%lf %lf %lf", &a, &b, &c);

    int existe = (a < b + c) && (b < a + c) && (c < a + b);

    if (existe) printf("Forma um triângulo\n");
    else        printf("Não forma um triângulo\n");
    return 0;
}`
    },
    {
      titulo: "Login com mensagem certa",
      enunciado: "O usuário correto é admin e a senha é 1234. Leia os dois e mostre: acesso permitido, usuário incorreto, senha incorreta ou ambos incorretos.",
      dica: "Guarde cada teste numa variável (usuarioOk, senhaOk). Para comparar textos em C use strcmp, que devolve 0 quando são iguais.",
      lang: "c",
      teste: "admin 0000",
      solucao: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char usuario[30], senha[30];
    printf("Usuário: ");
    scanf("%29s", usuario);
    printf("Senha: ");
    scanf("%29s", senha);

    int usuarioOk = strcmp(usuario, "admin") == 0;
    int senhaOk   = strcmp(senha, "1234") == 0;

    if (usuarioOk && senhaOk)        printf("Acesso permitido\n");
    else if (!usuarioOk && !senhaOk) printf("Ambos incorretos\n");
    else if (!usuarioOk)             printf("Usuário incorreto\n");
    else                             printf("Senha incorreta\n");
    return 0;
}`
    },
    {
      titulo: "Tabela de três variáveis",
      enunciado: "Gere a tabela verdade de (A E B) OU (NÃO C) para as 8 combinações de A, B e C.",
      dica: "Três laços for, um dentro do outro, cada um indo de 0 a 1.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    printf("A B C | (A&&B)||!C\n");
    for (int A = 0; A <= 1; A++)
        for (int B = 0; B <= 1; B++)
            for (int C = 0; C <= 1; C++)
                printf("%d %d %d |     %d\n", A, B, C, (A && B) || !C);
    return 0;
}`
    }
  ]
});
