AULAS.push({
  id: "c-entrada-saida",
  modulo: "c-basico",
  titulo: "printf e scanf",
  resumo: "Mostrar dados formatados na tela e ler o que o usuário digita.",
  ideia: `
<p><code>printf</code> escreve na tela e <code>scanf</code> lê do teclado. Os dois usam o mesmo "molde": um texto com marcadores como <code>%d</code> que serão trocados por valores.</p>
<p>O <code>scanf</code> precisa saber <em>onde</em> guardar o que leu, por isso recebe o endereço da variável com <code>&amp;</code>. A exceção é texto (<code>char[]</code>): o nome do vetor já é um endereço.</p>
<table class="tabela">
  <thead><tr><th>Você escreve</th><th>Aparece</th><th>Para que serve</th></tr></thead>
  <tbody>
    <tr><td><code>%.2f</code></td><td><code>3.14</code></td><td>2 casas decimais</td></tr>
    <tr><td><code>%5d</code></td><td><code>&nbsp;&nbsp;&nbsp;42</code></td><td>ocupa 5 espaços, alinhado à direita</td></tr>
    <tr><td><code>%-10s</code></td><td><code>Ana&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</code></td><td>10 espaços, alinhado à esquerda</td></tr>
    <tr><td><code>%02d</code></td><td><code>07</code></td><td>completa com zero à esquerda</td></tr>
    <tr><td><code>\\n</code> / <code>\\t</code></td><td>quebra de linha / tabulação</td><td>organizar a saída</td></tr>
  </tbody>
</table>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Um pequeno relatório",
      entrada: "Bruno\n19\n2350.5",
      codigo: R`#include <stdio.h>

int main(void) {
    char  nome[50];
    int   idade;
    double salario;

    printf("Nome: ");
    scanf("%49s", nome);        // 49 = tamanho - 1, evita estourar o vetor
    printf("Idade: ");
    scanf("%d", &idade);
    printf("Salário: ");
    scanf("%lf", &salario);     // %lf para ler double

    printf("\n--- Relatório ---\n");
    printf("Nome:    %-12s|\n", nome);
    printf("Idade:   %3d anos\n", idade);
    printf("Salário: R$ %9.2f\n", salario);
    return 0;
}`,
      nota: "No terminal, o que aparece destacado foi digitado pelo usuário. O resto é o que o programa imprimiu."
    },
    {
      lang: "c",
      titulo: "Ler um nome com espaço",
      entrada: "Maria da Silva",
      codigo: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char nome[60];
    printf("Nome completo: ");
    fgets(nome, sizeof nome, stdin);     // lê a linha inteira, com espaços
    nome[strcspn(nome, "\n")] = '\0';    // tira o Enter do final

    printf("Olá, %s!\n", nome);
    return 0;
}`,
      nota: "O scanf com %s para no primeiro espaço. Para ler uma linha inteira, use fgets."
    }
  ],
  pegadinhas: [
    "Esquecer o <code>&amp;</code> no scanf de int ou double faz o programa travar ou dar resultado estranho.",
    "Para ler <code>double</code> use <code>%lf</code> no scanf. No printf, <code>%f</code> serve para os dois.",
    "Sempre limite o tamanho ao ler texto: <code>%49s</code> para um vetor de 50. Sem limite, um nome longo invade a memória vizinha.",
    "Misturar <code>scanf(\"%d\")</code> com <code>fgets</code> depois: o Enter que sobrou é lido pelo fgets como linha vazia. Use <code>getchar()</code> para consumir esse Enter."
  ],
  lembrar: [
    "printf mostra, scanf lê.",
    "scanf de número precisa de &amp;. De texto, não.",
    "%d int, %lf double (no scanf), %c char, %s texto."
  ],
  exercicios: [
    {
      titulo: "Tabela de temperaturas",
      enunciado: "Leia 3 temperaturas e mostre numa tabela com bordas, cada valor com 1 casa decimal e 8 espaços de largura.",
      dica: "printf(\"| %8.1f | %8.1f | %8.1f |\\n\", t1, t2, t3);",
      lang: "c",
      teste: "21.5 -3 37.25",
      solucao: R`#include <stdio.h>

int main(void) {
    double t1, t2, t3;
    printf("Três temperaturas: ");
    scanf("%lf %lf %lf", &t1, &t2, &t3);

    printf("+----------+----------+----------+\n");
    printf("| %8.1f | %8.1f | %8.1f |\n", t1, t2, t3);
    printf("+----------+----------+----------+\n");
    return 0;
}`
    },
    {
      titulo: "Segundos para HH:MM:SS",
      enunciado: "Leia um total de segundos e mostre no formato de relógio, por exemplo 3725 vira 01:02:05.",
      dica: "Horas = total / 3600. Minutos = (total % 3600) / 60. Segundos = total % 60. Use %02d.",
      lang: "c",
      teste: "3725",
      solucao: R`#include <stdio.h>

int main(void) {
    int total;
    printf("Segundos: ");
    scanf("%d", &total);

    int h = total / 3600;
    int m = (total % 3600) / 60;
    int s = total % 60;

    printf("%02d:%02d:%02d\n", h, m, s);
    return 0;
}`
    },
    {
      titulo: "Nota e conceito",
      enunciado: "Leia o nome do aluno (pode ter espaços) e a nota. Mostre o conceito: A (9 ou mais), B (7 ou mais), C (5 ou mais), F (abaixo de 5).",
      dica: "Use fgets para o nome e scanf(\"%lf\") para a nota. Para o conceito, uma cadeia de if / else if.",
      lang: "c",
      teste: "Ana Lima\n8.2",
      solucao: R`#include <stdio.h>
#include <string.h>

int main(void) {
    char nome[60];
    double nota;

    printf("Nome: ");
    fgets(nome, sizeof nome, stdin);
    nome[strcspn(nome, "\n")] = '\0';
    printf("Nota: ");
    scanf("%lf", &nota);

    char conceito;
    if (nota >= 9)      conceito = 'A';
    else if (nota >= 7) conceito = 'B';
    else if (nota >= 5) conceito = 'C';
    else                conceito = 'F';

    printf("%s tirou %.1f, conceito %c\n", nome, nota, conceito);
    return 0;
}`
    }
  ]
});
