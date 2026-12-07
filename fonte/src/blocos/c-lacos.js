AULAS.push({
  id: "c-lacos",
  modulo: "c-basico",
  titulo: "Laços: for, while, do-while",
  resumo: "Repetir instruções sem copiar e colar.",
  ideia: `
<p>Laço é repetição. Em vez de escrever <code>printf</code> dez vezes, você escreve uma vez e diz quantas vezes repetir, ou até quando.</p>
<table class="tabela">
  <thead><tr><th>Laço</th><th>Use quando</th><th>Exemplo do dia a dia</th></tr></thead>
  <tbody>
    <tr><td><code>for</code></td><td>você sabe quantas vezes vai repetir</td><td>dar 10 voltas na quadra</td></tr>
    <tr><td><code>while</code></td><td>repete enquanto algo for verdadeiro, pode nem começar</td><td>mexer o arroz enquanto tiver água</td></tr>
    <tr><td><code>do-while</code></td><td>precisa executar pelo menos uma vez</td><td>provar a comida e repetir até ficar bom</td></tr>
  </tbody>
</table>
<p>Todo laço precisa de algo que mude a cada volta e faça a condição ficar falsa um dia. Se nada muda, o laço é infinito.</p>
<p>Siga o <code>for</code> abaixo passo a passo e repare na ordem: inicializa, testa, executa, incrementa, testa de novo.</p>
`,
  trace: {
    lang: "c",
    codigo: R`int soma = 0;
for (int i = 1; i <= 4; i++) {
    soma = soma + i;
}
printf("%d\n", soma);`,
    vars: ["i", "soma"],
    passos: [
      { l: 1, v: { soma: 0 }, n: "soma começa em 0, o neutro da adição." },
      { l: 2, v: { i: 1 }, n: "Inicializa i = 1 e testa: 1 &lt;= 4, verdadeiro." },
      { l: 3, v: { soma: 1 }, n: "soma = 0 + 1." },
      { l: 2, v: { i: 2 }, n: "i++ faz i virar 2. Testa: 2 &lt;= 4, verdadeiro." },
      { l: 3, v: { soma: 3 }, n: "soma = 1 + 2." },
      { l: 2, v: { i: 3 }, n: "i = 3. 3 &lt;= 4, verdadeiro." },
      { l: 3, v: { soma: 6 }, n: "soma = 3 + 3." },
      { l: 2, v: { i: 4 }, n: "i = 4. 4 &lt;= 4, verdadeiro." },
      { l: 3, v: { soma: 10 }, n: "soma = 6 + 4." },
      { l: 2, v: { i: 5 }, n: "i = 5. 5 &lt;= 4 é falso: o laço termina." },
      { l: 5, v: {}, o: "10\n", n: "Imprime 10, a soma de 1 a 4." }
    ]
  },
  exemplos: [
    {
      lang: "c",
      titulo: "Os três laços lado a lado",
      entrada: "5\n1",
      codigo: R`#include <stdio.h>

int main(void) {
    // for: tabuada do 7 até 5
    for (int i = 1; i <= 5; i++) {
        printf("7 x %d = %2d\n", i, 7 * i);
    }

    // while: potências de 2 até passar de 100
    int p = 1;
    while (p <= 100) {
        printf("%d ", p);
        p = p * 2;
    }
    printf("\n");

    // do-while: pede a opção até ser 1 ou 2
    int op;
    do {
        printf("Digite 1 ou 2: ");
        scanf("%d", &op);
    } while (op != 1 && op != 2);
    printf("\nVocê escolheu %d\n", op);
    return 0;
}`,
      nota: "Nesta execução o usuário digitou 5 (inválido, o laço pede de novo) e depois 1."
    }
  ],
  pegadinhas: [
    "<code>for (int i = 0; i &lt; 10; i++)</code> roda 10 vezes (0 a 9). Com <code>&lt;=</code> roda 11. Esse \"um a mais\" é o erro mais comum com laços.",
    "Um <code>;</code> logo depois do for, como em <code>for (...);</code>, cria um laço vazio. O bloco de baixo roda uma vez só.",
    "Se a variável da condição nunca muda dentro do while, o laço não termina."
  ],
  lembrar: [
    "Sabe quantas vezes? for. Depende de algo? while. Pelo menos uma vez? do-while.",
    "Contador começa em 0, soma em 0, produto em 1."
  ],
  exercicios: [
    {
      titulo: "FizzBuzz",
      enunciado: "De 1 a 30, mostre \"Fizz\" para múltiplos de 3, \"Buzz\" para múltiplos de 5, \"FizzBuzz\" para múltiplos dos dois, e o número nos outros casos.",
      dica: "Teste o caso de 15 (múltiplo dos dois) primeiro. Se testar o 3 antes, o 15 nunca chega no FizzBuzz.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 30; i++) {
        if (i % 15 == 0)     printf("FizzBuzz\n");
        else if (i % 3 == 0) printf("Fizz\n");
        else if (i % 5 == 0) printf("Buzz\n");
        else                 printf("%d\n", i);
    }
    return 0;
}`
    },
    {
      titulo: "Adivinhe o número",
      enunciado: "O número secreto é 42. Peça palpites até o usuário acertar, dizendo \"maior\" ou \"menor\". No fim, mostre quantas tentativas foram.",
      dica: "do-while, porque é preciso pedir pelo menos um palpite. Um contador soma 1 a cada volta.",
      lang: "c",
      teste: "50\n30\n42",
      solucao: R`#include <stdio.h>

int main(void) {
    const int SECRETO = 42;
    int palpite, tentativas = 0;

    do {
        printf("Palpite: ");
        scanf("%d", &palpite);
        tentativas++;

        if (palpite < SECRETO)      printf("É maior\n");
        else if (palpite > SECRETO) printf("É menor\n");
    } while (palpite != SECRETO);

    printf("Acertou em %d tentativas!\n", tentativas);
    return 0;
}`
    },
    {
      titulo: "Triângulo de asteriscos",
      enunciado: "Leia N e desenhe um triângulo com N linhas: a primeira com 1 asterisco, a segunda com 2, e assim por diante.",
      dica: "Um for de fora conta as linhas. Um for de dentro imprime i asteriscos na linha i.",
      lang: "c",
      teste: "4",
      solucao: R`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\n");
    }
    return 0;
}`
    }
  ]
});
