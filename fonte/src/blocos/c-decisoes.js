AULAS.push({
  id: "c-decisoes",
  modulo: "c-basico",
  titulo: "Decisões: if e switch",
  resumo: "Fazer o programa escolher um caminho conforme os dados.",
  ideia: `
<p>Sem decisões, um programa faz sempre a mesma coisa. Com <code>if</code>, ele olha para os dados e escolhe o que fazer.</p>
<ul>
  <li><code>if</code> sozinho: faz algo só se a condição for verdadeira.</li>
  <li><code>if / else</code>: escolhe entre dois caminhos.</li>
  <li><code>if / else if / else</code>: escolhe entre vários caminhos. O primeiro verdadeiro vence e os outros nem são testados.</li>
  <li><code>switch</code>: compara uma variável com valores fixos. Ótimo para menus.</li>
</ul>
<p>Na cadeia de <code>else if</code>, a ordem importa. Teste do mais restrito para o mais amplo: primeiro "nota ≥ 9", depois "nota ≥ 7".</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Faixas com else if",
      entrada: "16",
      codigo: R`#include <stdio.h>

int main(void) {
    int idade;
    printf("Idade: ");
    scanf("%d", &idade);

    if (idade < 0) {
        printf("Idade inválida\n");
    } else if (idade < 16) {
        printf("Não vota\n");
    } else if (idade < 18 || idade > 70) {
        printf("Voto facultativo\n");
    } else {
        printf("Voto obrigatório\n");
    }
    return 0;
}`
    },
    {
      lang: "c",
      titulo: "Menu com switch",
      entrada: "2",
      codigo: R`#include <stdio.h>

int main(void) {
    int opcao;
    printf("1 - Café  2 - Chá  3 - Suco\nEscolha: ");
    scanf("%d", &opcao);

    switch (opcao) {
        case 1:
            printf("Café saindo\n");
            break;
        case 2:
            printf("Chá saindo\n");
            break;
        case 3:
            printf("Suco saindo\n");
            break;
        default:
            printf("Opção inválida\n");
    }
    return 0;
}`,
      nota: "O break encerra o switch. Sem ele, o programa continua executando os cases de baixo."
    }
  ],
  pegadinhas: [
    "Esquecer o <code>break</code> no switch faz o código \"cair\" no próximo case.",
    "<code>switch</code> só funciona com valores inteiros ou char. Para faixas (nota ≥ 7) use if.",
    "Um <code>;</code> logo depois do if, como em <code>if (x &gt; 0);</code>, termina o if ali. O bloco seguinte sempre executa.",
    "Use chaves mesmo com uma linha só. Evita erro quando alguém adiciona uma segunda linha depois."
  ],
  lembrar: [
    "if para condições e faixas, switch para opções fixas.",
    "Em else if, o primeiro verdadeiro vence."
  ],
  exercicios: [
    {
      titulo: "Par, ímpar e sinal",
      enunciado: "Leia um inteiro e diga se é par ou ímpar e se é positivo, negativo ou zero.",
      dica: "São duas decisões independentes: uma usa n % 2, a outra compara com 0.",
      lang: "c",
      teste: "-7",
      solucao: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    if (n % 2 == 0) printf("%d é par\n", n);
    else            printf("%d é ímpar\n", n);

    if (n > 0)      printf("e positivo\n");
    else if (n < 0) printf("e negativo\n");
    else            printf("e zero\n");
    return 0;
}`
    },
    {
      titulo: "Calculadora com switch",
      enunciado: "Leia dois números e uma operação (+, -, * ou /). Mostre o resultado. Trate divisão por zero e operação inválida.",
      dica: "Leia a operação com scanf(\" %c\", &op). O espaço antes do %c pula o Enter que ficou para trás.",
      lang: "c",
      teste: "8 / 2",
      solucao: R`#include <stdio.h>

int main(void) {
    double a, b;
    char op;
    printf("Conta (ex: 8 / 2): ");
    scanf("%lf %c %lf", &a, &op, &b);

    switch (op) {
        case '+': printf("%.2f\n", a + b); break;
        case '-': printf("%.2f\n", a - b); break;
        case '*': printf("%.2f\n", a * b); break;
        case '/':
            if (b == 0) printf("Divisão por zero\n");
            else        printf("%.2f\n", a / b);
            break;
        default:
            printf("Operação inválida: %c\n", op);
    }
    return 0;
}`
    },
    {
      titulo: "Ano bissexto",
      enunciado: "Leia um ano e diga se é bissexto. Regra: divisível por 4 e não por 100, ou divisível por 400.",
      dica: "Uma expressão só: (ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0",
      lang: "c",
      teste: "1900",
      solucao: R`#include <stdio.h>

int main(void) {
    int ano;
    scanf("%d", &ano);

    int bissexto = (ano % 4 == 0 && ano % 100 != 0) || (ano % 400 == 0);

    printf("%d %s bissexto\n", ano, bissexto ? "é" : "não é");
    return 0;
}`
    }
  ]
});
