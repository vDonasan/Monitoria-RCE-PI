AULAS.push({
  id: "c-revisao-recursao",
  modulo: "c-avancado",
  titulo: "Revisão: recursão",
  resumo: "Relembrar como a recursão funciona por dentro, antes de entrar em ponteiros.",
  ideia: `
<p>Recursão costuma aparecer logo no começo do estudo de C, e muita gente passa por ela rápido demais. Vale relembrar agora, porque ponteiros e recursão aparecem juntos o tempo todo: percorrer um vetor, uma string ou uma lista ligada "um pedaço por vez".</p>
<p>A regra continua a mesma: <strong>caso base</strong> (quando parar) e <strong>chamada com um problema menor</strong>. O que muda agora é olhar para dentro da memória: cada chamada ganha sua própria cópia das variáveis, empilhada sobre a anterior. Essa pilha de chamadas é a <strong>pilha de execução</strong>.</p>
<p>Pense numa pilha de pratos para lavar. Cada chamada põe um prato em cima. Nada é resolvido até chegar ao último prato, o caso base. Daí em diante, os pratos saem de cima para baixo, cada um usando o resultado do de cima.</p>
<p>Acompanhe a pilha crescer e depois esvaziar no teste de mesa abaixo.</p>
`,
  trace: {
    lang: "c",
    codigo: R`long long fatorial(int n) {
    if (n <= 1) return 1;
    return n * fatorial(n - 1);
}

int main(void) {
    printf("%lld\n", fatorial(4));
}`,
    vars: ["pilha", "n", "devolve"],
    passos: [
      { l: 7, v: { pilha: "f(4)" }, n: "O main chama fatorial(4). Uma chamada entra na pilha." },
      { l: 1, v: { n: 4 }, n: "Dentro de f(4), n vale 4." },
      { l: 2, v: {}, n: "4 &lt;= 1 é falso. Ainda não é o caso base." },
      { l: 3, v: { pilha: "f(4) f(3)" }, n: "Para calcular 4 * fatorial(3), f(4) fica esperando e f(3) entra na pilha." },
      { l: 1, v: { n: 3 }, n: "f(3) tem o seu próprio n, que vale 3. O n de f(4) continua guardado." },
      { l: 3, v: { pilha: "f(4) f(3) f(2)" }, n: "3 &lt;= 1 é falso. f(3) espera por f(2)." },
      { l: 1, v: { n: 2 }, n: "Agora n vale 2 em f(2)." },
      { l: 3, v: { pilha: "f(4) f(3) f(2) f(1)" }, n: "f(2) espera por f(1). A pilha tem 4 chamadas." },
      { l: 1, v: { n: 1 }, n: "Em f(1), n vale 1." },
      { l: 2, v: { pilha: "f(4) f(3) f(2)", devolve: 1 }, n: "1 &lt;= 1: caso base! f(1) devolve 1 e sai da pilha. A partir daqui a pilha só diminui." },
      { l: 3, v: { pilha: "f(4) f(3)", n: 2, devolve: 2 }, n: "f(2) volta de onde parou: 2 * 1 = 2. Devolve 2 e sai." },
      { l: 3, v: { pilha: "f(4)", n: 3, devolve: 6 }, n: "f(3): 3 * 2 = 6." },
      { l: 3, v: { pilha: "(vazia)", n: 4, devolve: 24 }, n: "f(4): 4 * 6 = 24. A pilha esvaziou." },
      { l: 7, v: {}, o: "24\n", n: "O main recebe 24 e imprime." }
    ]
  },
  exemplos: [
    {
      lang: "c",
      titulo: "Recursão com ponteiro: somar um vetor",
      codigo: R`#include <stdio.h>

// Soma o primeiro elemento com a soma do RESTO do vetor.
// v + 1 é um ponteiro para o restante: o problema fica menor.
int soma(const int *v, int n) {
    if (n == 0) return 0;                 // caso base: vetor vazio
    return *v + soma(v + 1, n - 1);
}

// O mesmo raciocínio com strings: o fim é o '\0'
int tamanho(const char *s) {
    if (*s == '\0') return 0;
    return 1 + tamanho(s + 1);
}

int main(void) {
    int dados[] = {4, 8, 15, 16, 23, 42};
    printf("Soma: %d\n", soma(dados, 6));
    printf("Tamanho de \"recursao\": %d\n", tamanho("recursao"));
    return 0;
}`,
      nota: "Repare no padrão: tratar o primeiro elemento e chamar a função para o resto, com o ponteiro andando uma posição."
    }
  ],
  pegadinhas: [
    "Cada chamada tem suas próprias variáveis locais. O n de f(3) e o n de f(4) são caixas diferentes, mesmo com o mesmo nome.",
    "Recursão profunda demais (milhares de níveis) estoura a pilha e o programa fecha com <em>segmentation fault</em> ou <em>stack overflow</em>. Para listas enormes, prefira um laço.",
    "Se o problema não diminui a cada chamada (esqueceu o <code>n - 1</code> ou o <code>v + 1</code>), o caso base nunca chega.",
    "Nunca devolva o endereço de uma variável local: ela some quando a chamada sai da pilha."
  ],
  lembrar: [
    "Caso base primeiro, chamada menor depois.",
    "A pilha cresce até o caso base e depois esvazia de cima para baixo.",
    "Vetor e string: trate o primeiro, chame para v + 1."
  ],
  exercicios: [
    {
      titulo: "Contar um caractere",
      enunciado: "Escreva int conta(const char *s, char c) recursiva, que conta quantas vezes c aparece em s. Teste com conta(\"banana\", 'a').",
      dica: "Caso base: *s == '\\0' devolve 0. Senão, (1 se *s == c, senão 0) + conta(s + 1, c).",
      lang: "c",
      solucao: R`#include <stdio.h>

int conta(const char *s, char c) {
    if (*s == '\0') return 0;
    return (*s == c) + conta(s + 1, c);
}

int main(void) {
    printf("%d\n", conta("banana", 'a'));   // 3
    printf("%d\n", conta("ponteiro", 'z')); // 0
    return 0;
}`
    },
    {
      titulo: "Maior valor do vetor",
      enunciado: "Escreva int maior(const int *v, int n) recursiva, sem laços. Teste com {7, 3, 19, 2, 11}.",
      dica: "Caso base: n == 1 devolve *v. Senão, calcule o maior do resto, maior(v + 1, n - 1), e compare com *v.",
      lang: "c",
      solucao: R`#include <stdio.h>

int maior(const int *v, int n) {
    if (n == 1) return *v;
    int doResto = maior(v + 1, n - 1);
    return *v > doResto ? *v : doResto;
}

int main(void) {
    int dados[] = {7, 3, 19, 2, 11};
    printf("Maior: %d\n", maior(dados, 5));
    return 0;
}`
    },
    {
      titulo: "Busca binária recursiva",
      enunciado: "Num vetor ordenado, a busca binária olha o meio: se o alvo é menor, procura na metade da esquerda; se é maior, na da direita. Escreva int busca(const int *v, int ini, int fim, int alvo) que devolve a posição ou -1.",
      dica: "Caso base: ini &gt; fim, não achou. Calcule meio = ini + (fim - ini) / 2 e chame de novo com só uma das metades.",
      lang: "c",
      solucao: R`#include <stdio.h>

int busca(const int *v, int ini, int fim, int alvo) {
    if (ini > fim) return -1;               // intervalo vazio
    int meio = ini + (fim - ini) / 2;
    if (v[meio] == alvo) return meio;
    if (alvo < v[meio]) return busca(v, ini, meio - 1, alvo);
    return busca(v, meio + 1, fim, alvo);
}

int main(void) {
    int v[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    printf("23 está na posição %d\n", busca(v, 0, 9, 23));
    printf("40 está na posição %d\n", busca(v, 0, 9, 40));
    return 0;
}`
    }
  ]
});
