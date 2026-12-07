AULAS.push({
  id: "c-memoria",
  modulo: "c-avancado",
  titulo: "Memória dinâmica",
  resumo: "Pedir memória durante a execução com malloc e devolver com free.",
  ideia: `
<p>Um vetor normal, como <code>int v[100]</code>, tem tamanho fixo, decidido quando você escreve o código. E se só durante a execução você souber quantos dados vêm?</p>
<p>Aí você pede memória ao sistema na hora, com <code>malloc</code>. É como reservar mesas num restaurante: você diz quantas precisa, recebe o endereço delas, usa e, quando terminar, avisa que liberou com <code>free</code>.</p>
<table class="tabela">
  <thead><tr><th>Função</th><th>Faz</th></tr></thead>
  <tbody>
    <tr><td><code>malloc(n * sizeof(int))</code></td><td>reserva espaço para n inteiros (com lixo dentro)</td></tr>
    <tr><td><code>calloc(n, sizeof(int))</code></td><td>reserva e preenche com zeros</td></tr>
    <tr><td><code>realloc(p, novoTamanho)</code></td><td>aumenta ou diminui uma reserva</td></tr>
    <tr><td><code>free(p)</code></td><td>devolve a memória</td></tr>
  </tbody>
</table>
<p>Se não houver memória disponível, essas funções devolvem <code>NULL</code>. Sempre confira.</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Vetor do tamanho que o usuário pedir",
      entrada: "4\n8 6.5 9 7",
      codigo: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    printf("Quantas notas? ");
    scanf("%d", &n);
    if (n <= 0) return 1;

    double *notas = malloc(n * sizeof(double));
    if (notas == NULL) {
        printf("Sem memória\n");
        return 1;
    }

    double soma = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lf", &notas[i]);   // usa como um vetor comum
        soma += notas[i];
    }
    printf("\nMédia: %.2f\n", soma / n);

    free(notas);      // devolve a memória
    notas = NULL;     // evita usar por engano depois
    return 0;
}`
    },
    {
      lang: "c",
      titulo: "Aumentando com realloc",
      codigo: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int capacidade = 2, usados = 0;
    int *v = malloc(capacidade * sizeof(int));
    if (v == NULL) return 1;

    for (int valor = 10; valor <= 50; valor += 10) {
        if (usados == capacidade) {
            capacidade *= 2;
            int *maior = realloc(v, capacidade * sizeof(int));
            if (maior == NULL) { free(v); return 1; }
            v = maior;
            printf("(capacidade agora é %d)\n", capacidade);
        }
        v[usados++] = valor;
    }

    for (int i = 0; i < usados; i++) printf("%d ", v[i]);
    printf("\n");
    free(v);
    return 0;
}`,
      nota: "O resultado do realloc vai para outra variável. Se fosse direto para v e desse NULL, o endereço antigo se perderia."
    }
  ],
  pegadinhas: [
    "Todo malloc precisa de um free. Memória que nunca é devolvida é um vazamento (memory leak).",
    "Usar o ponteiro depois do free é um erro grave e silencioso. Por isso, coloque NULL nele depois de liberar.",
    "Lembre de multiplicar por sizeof: <code>malloc(n)</code> reserva n bytes, não n inteiros."
  ],
  lembrar: [
    "malloc, confere NULL, usa, free.",
    "Depois de malloc, o ponteiro funciona como um vetor: v[i]."
  ],
  exercicios: [
    {
      titulo: "Inverter no lugar",
      enunciado: "Leia N e N inteiros num vetor alocado com malloc. Inverta a ordem sem usar outro vetor e mostre o resultado.",
      dica: "Dois ponteiros: um no começo, outro no fim. Troque os valores e aproxime um do outro até se cruzarem.",
      lang: "c",
      teste: "5\n1 2 3 4 5",
      solucao: R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n <= 0) return 1;

    int *v = malloc(n * sizeof(int));
    if (v == NULL) return 1;
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);

    int *ini = v, *fim = v + n - 1;
    while (ini < fim) {
        int tmp = *ini;
        *ini = *fim;
        *fim = tmp;
        ini++;
        fim--;
    }

    for (int i = 0; i < n; i++) printf("%d ", v[i]);
    printf("\n");
    free(v);
    return 0;
}`
    },
    {
      titulo: "Turma dinâmica",
      enunciado: "Crie struct Aluno { char nome[50]; double nota; }. Leia N alunos num vetor alocado com malloc e mostre só os aprovados (nota 6 ou mais).",
      dica: "malloc(n * sizeof(struct Aluno)). Acesse com turma[i].nome e turma[i].nota.",
      lang: "c",
      teste: "3\nAna 8.5\nBeto 5\nCaio 6",
      solucao: R`#include <stdio.h>
#include <stdlib.h>

struct Aluno {
    char nome[50];
    double nota;
};

int main(void) {
    int n;
    scanf("%d", &n);
    if (n <= 0) return 1;

    struct Aluno *turma = malloc(n * sizeof(struct Aluno));
    if (turma == NULL) return 1;

    for (int i = 0; i < n; i++) {
        scanf("%49s %lf", turma[i].nome, &turma[i].nota);
    }

    printf("Aprovados:\n");
    for (int i = 0; i < n; i++) {
        if (turma[i].nota >= 6) {
            printf("  %s (%.1f)\n", turma[i].nome, turma[i].nota);
        }
    }
    free(turma);
    return 0;
}`
    }
  ]
});
