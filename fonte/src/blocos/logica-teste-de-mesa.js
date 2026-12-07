AULAS.push({
  id: "logica-teste-de-mesa",
  modulo: "logica",
  titulo: "Teste de mesa",
  resumo: "Executar o código no papel, linha por linha, para entender e achar erros.",
  ideia: `
<p>O teste de mesa é fingir que você é o computador. Você pega uma folha, faz uma coluna para cada variável e vai anotando o valor delas a cada linha executada.</p>
<p>Parece lento, mas é a forma mais segura de entender um laço e de achar o erro quando o programa "roda mas dá resultado errado".</p>
<ol class="passos">
  <li>Faça uma coluna para cada variável e uma para a saída.</li>
  <li>Siga o código na ordem em que ele roda, não na ordem em que está escrito. No laço, volte para a condição.</li>
  <li>Quando uma variável mudar, escreva o valor novo numa linha nova. Nunca apague o antigo.</li>
</ol>
<p>Use os botões abaixo para fazer o teste de mesa deste código passo a passo.</p>
`,
  trace: {
    lang: "c",
    codigo: R`int a = 1, b = 2, c = 0;
while (a < 5) {
    c = a + b;
    a = b;
    b = c;
    printf("%d ", c);
}`,
    vars: ["a", "b", "c"],
    passos: [
      { l: 1, v: { a: 1, b: 2, c: 0 }, n: "As três variáveis são criadas com seus valores iniciais." },
      { l: 2, v: {}, n: "Testa a condição: 1 &lt; 5 é verdadeiro, então entra no laço." },
      { l: 3, v: { c: 3 }, n: "c recebe a + b, ou seja, 1 + 2." },
      { l: 4, v: { a: 2 }, n: "a recebe o valor de b." },
      { l: 5, v: { b: 3 }, n: "b recebe o valor de c." },
      { l: 6, v: {}, o: "3 ", n: "Imprime c." },
      { l: 2, v: {}, n: "Volta para a condição: 2 &lt; 5, verdadeiro." },
      { l: 3, v: { c: 5 }, n: "c = 2 + 3." },
      { l: 4, v: { a: 3 }, n: "a = 3." },
      { l: 5, v: { b: 5 }, n: "b = 5." },
      { l: 6, v: {}, o: "5 ", n: "Imprime 5." },
      { l: 2, v: {}, n: "3 &lt; 5, verdadeiro." },
      { l: 3, v: { c: 8 }, n: "c = 3 + 5." },
      { l: 4, v: { a: 5 }, n: "a = 5." },
      { l: 5, v: { b: 8 }, n: "b = 8." },
      { l: 6, v: {}, o: "8 ", n: "Imprime 8." },
      { l: 2, v: {}, n: "5 &lt; 5 é falso. O laço termina. A saída foi 3 5 8, que são números da sequência de Fibonacci." }
    ]
  },
  exemplos: [],
  pegadinhas: [
    "O erro mais comum é esquecer de voltar à condição do laço depois da última linha do bloco.",
    "Anote a saída exatamente como o printf faria, com espaços e quebras de linha. Muita resposta \"quase certa\" erra só nisso.",
    "Variável sem valor inicial em C guarda lixo de memória. No teste de mesa, escreva \"?\" e desconfie."
  ],
  lembrar: [
    "Uma coluna por variável, uma linha por mudança.",
    "No for, a ordem é: inicializa, testa, executa o bloco, incrementa, testa de novo."
  ],
  exercicios: [
    {
      titulo: "Siga o laço",
      enunciado: "Sem executar, faça o teste de mesa e diga o que é impresso:",
      trecho: R`int soma = 0;
for (int i = 1; i <= 4; i++) {
    soma += i * i;
}
printf("%d", soma);`,
      dica: "Faça colunas para i e soma. O laço roda com i = 1, 2, 3 e 4.",
      lang: "texto",
      solucao: R`i | soma
--+-----
- |  0
1 |  1   (0 + 1)
2 |  5   (1 + 4)
3 | 14   (5 + 9)
4 | 30   (14 + 16)
5 |  -   (5 <= 4 é falso, sai do laço)

Saída: 30, a soma dos quadrados de 1 a 4.`
    },
    {
      titulo: "Ache o bug",
      enunciado: "Este código deveria calcular 5! (fatorial de 5, que é 120), mas imprime 0. Use o teste de mesa para achar o motivo:",
      trecho: R`int f = 0;
for (int i = 1; i <= 5; i++) {
    f *= i;
}
printf("%d", f);`,
      dica: "Olhe a primeira linha da sua tabela. Qualquer número vezes zero dá…",
      lang: "texto",
      solucao: R`i | f
--+---
- | 0
1 | 0   (0 * 1)
2 | 0   (0 * 2)
...  sempre 0

O bug: f começa em 0. Numa multiplicação acumulada,
o valor inicial tem que ser 1 (o "neutro" da multiplicação).
Correção: int f = 1;

Regra geral: soma acumulada começa em 0,
produto acumulado começa em 1.`
    },
    {
      titulo: "Busca no vetor",
      enunciado: "Escreva uma busca linear que procura o valor 30 no vetor {10, 20, 30, 40, 50}. Depois faça o teste de mesa dela.",
      dica: "Percorra com for. Quando arr[i] for igual ao alvo, imprima a posição e use break para parar.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5, alvo = 30, posicao = -1;

    for (int i = 0; i < n; i++) {
        if (arr[i] == alvo) {
            posicao = i;
            break;
        }
    }

    if (posicao >= 0) printf("Achei %d na posição %d\n", alvo, posicao);
    else              printf("%d não está no vetor\n", alvo);
    return 0;
}

/* Teste de mesa:
   i=0: 10 != 30
   i=1: 20 != 30
   i=2: 30 == 30  -> posicao = 2, break
   Saída: Achei 30 na posição 2 */`
    }
  ]
});
