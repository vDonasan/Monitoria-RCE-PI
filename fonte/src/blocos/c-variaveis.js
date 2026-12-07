AULAS.push({
  id: "c-variaveis",
  modulo: "c-basico",
  titulo: "Variáveis e tipos",
  resumo: "Caixas com nome e tamanho: int, double, char e as conversões entre eles.",
  ideia: `
<p>Uma variável é uma caixa na memória com um nome e um tipo. O tipo diz o tamanho da caixa e o que cabe nela. Em C você sempre declara o tipo antes de usar.</p>
<table class="tabela">
  <thead><tr><th>Tipo</th><th>Guarda</th><th>Exemplo</th><th>No printf</th></tr></thead>
  <tbody>
    <tr><td><code>int</code></td><td>número inteiro</td><td><code>int idade = 20;</code></td><td><code>%d</code></td></tr>
    <tr><td><code>double</code></td><td>número com vírgula (mais preciso)</td><td><code>double pi = 3.14159;</code></td><td><code>%f</code> ou <code>%.2f</code></td></tr>
    <tr><td><code>float</code></td><td>número com vírgula (menos preciso)</td><td><code>float preco = 19.99f;</code></td><td><code>%f</code></td></tr>
    <tr><td><code>char</code></td><td>um único caractere</td><td><code>char letra = 'A';</code></td><td><code>%c</code></td></tr>
    <tr><td><code>char[]</code></td><td>texto (vetor de char)</td><td><code>char nome[50] = "Ana";</code></td><td><code>%s</code></td></tr>
  </tbody>
</table>
<p>No código, o número com vírgula se escreve com ponto: <code>3.14</code>, nunca <code>3,14</code>. Prefira <code>double</code> a <code>float</code>: é o padrão das contas em C e erra menos.</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Declarando e mostrando",
      codigo: R`#include <stdio.h>

int main(void) {
    int    idade   = 20;
    double altura  = 1.75;
    char   turma   = 'B';
    char   nome[50] = "Ana";
    const double TAXA = 0.11;   // const: não pode mudar depois

    printf("Nome: %s\n", nome);
    printf("Idade: %d anos\n", idade);
    printf("Altura: %.2f m\n", altura);
    printf("Turma: %c\n", turma);
    printf("Desconto: %.0f%%\n", TAXA * 100);   // %% imprime o símbolo %
    return 0;
}`
    },
    {
      lang: "c",
      titulo: "A divisão que surpreende",
      codigo: R`#include <stdio.h>

int main(void) {
    int a = 7, b = 2;

    printf("7 / 2 com int:     %d\n", a / b);           // corta a parte decimal
    printf("7 %% 2 (resto):     %d\n", a % b);
    printf("7 / 2 com cast:    %.1f\n", (double) a / b);
    printf("7.0 / 2:           %.1f\n", 7.0 / 2);
    return 0;
}`,
      nota: "Quando os dois lados da divisão são int, o resultado também é int e a parte decimal some. Basta um dos lados ser double para a conta ser feita com vírgula."
    }
  ],
  pegadinhas: [
    "<code>(double)(a / b)</code> não resolve: a divisão inteira já aconteceu dentro dos parênteses. O cast tem que vir antes: <code>(double)a / b</code>.",
    "<code>'A'</code> com aspas simples é um caractere. <code>\"A\"</code> com aspas duplas é um texto. Não são a mesma coisa.",
    "Variável declarada e não inicializada contém lixo. Dê um valor inicial sempre que puder."
  ],
  lembrar: [
    "int para contar, double para medir.",
    "Divisão entre inteiros descarta a parte decimal.",
    "Nomes de variáveis dizem o que guardam: <code>totalAlunos</code>, não <code>x</code>."
  ],
  exercicios: [
    {
      titulo: "Ficha do aluno",
      enunciado: "Crie variáveis para nome, matrícula, coeficiente de rendimento e situação ('A' para ativo, 'T' para trancado). Mostre tudo numa linha.",
      dica: "Use char[] para o nome, int para matrícula, double para o coeficiente e char para a situação.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    char   nome[50]  = "Maria Souza";
    int    matricula = 20251234;
    double cr        = 8.75;
    char   situacao  = 'A';

    printf("Nome: %s | Matrícula: %d | CR: %.2f | Situação: %c\n",
           nome, matricula, cr, situacao);
    return 0;
}`
    },
    {
      titulo: "Divisão inteira e real",
      enunciado: "Leia dois inteiros e mostre a divisão inteira, o resto e a divisão com casas decimais. Não deixe o programa dividir por zero.",
      dica: "Teste se o divisor é 0 antes de dividir. Para a divisão real, use (double) antes do primeiro número.",
      lang: "c",
      teste: "17 5",
      solucao: R`#include <stdio.h>

int main(void) {
    int x, y;
    printf("Digite dois inteiros: ");
    scanf("%d %d", &x, &y);

    if (y == 0) {
        printf("Não dá para dividir por zero.\n");
        return 1;
    }
    printf("Divisão inteira: %d\n", x / y);
    printf("Resto: %d\n", x % y);
    printf("Divisão real: %.2f\n", (double) x / y);
    return 0;
}`
    },
    {
      titulo: "Calculadora de IMC",
      enunciado: "Leia peso (kg) e altura (m). Calcule IMC = peso / (altura × altura) e mostre com 1 casa decimal. Guarde os limites 18.5 e 25.0 em constantes.",
      dica: "const double ABAIXO = 18.5; e const double ACIMA = 25.0; Depois compare com if/else.",
      lang: "c",
      teste: "70 1.75",
      solucao: R`#include <stdio.h>

int main(void) {
    const double ABAIXO = 18.5;
    const double ACIMA  = 25.0;
    double peso, altura;

    printf("Peso (kg) e altura (m): ");
    scanf("%lf %lf", &peso, &altura);

    double imc = peso / (altura * altura);
    printf("IMC: %.1f\n", imc);

    if (imc < ABAIXO)     printf("Abaixo do peso\n");
    else if (imc < ACIMA) printf("Peso normal\n");
    else                  printf("Acima do peso\n");
    return 0;
}`
    }
  ]
});
