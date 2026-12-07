AULAS.push({
  id: "c-ponteiros",
  modulo: "c-avancado",
  titulo: "Ponteiros",
  resumo: "Variáveis que guardam endereços de outras variáveis.",
  ideia: `
<p>Toda variável mora num endereço da memória, como uma casa numa rua. Um ponteiro é uma variável que guarda um endereço, como um papel com o endereço da casa anotado.</p>
<ul>
  <li><code>&amp;x</code> lê-se "endereço de x".</li>
  <li><code>int *p</code> declara p como ponteiro para int.</li>
  <li><code>*p</code> lê-se "o que está no endereço guardado em p". Mudar <code>*p</code> muda a variável original.</li>
</ul>
<p>Para que serve? Para uma função mudar variáveis de quem a chamou, para percorrer vetores e para pedir memória durante a execução, com malloc.</p>
`,
  trace: {
    lang: "c",
    codigo: R`int x = 10;
int *p = &x;
*p = 25;
x = x + 1;
printf("%d %d\n", x, *p);`,
    vars: ["x", "p", "*p"],
    passos: [
      { l: 1, v: { x: 10 }, n: "x é criado com 10." },
      { l: 2, v: { p: "&amp;x", "*p": 10 }, n: "p guarda o endereço de x. Logo, *p é o próprio x: vale 10." },
      { l: 3, v: { x: 25, "*p": 25 }, n: "Escrever em *p é escrever em x. Os dois passam a valer 25." },
      { l: 4, v: { x: 26, "*p": 26 }, n: "Mudando x, *p também enxerga 26, porque é a mesma caixa." },
      { l: 5, v: {}, o: "26 26\n", n: "x e *p sempre mostram o mesmo valor." }
    ]
  },
  exemplos: [
    {
      lang: "c",
      titulo: "Função que troca dois valores",
      codigo: R`#include <stdio.h>

// Recebe ENDEREÇOS, por isso consegue mudar as variáveis originais
void trocar(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int x = 3, y = 8;
    printf("Antes:  x = %d, y = %d\n", x, y);
    trocar(&x, &y);
    printf("Depois: x = %d, y = %d\n", x, y);

    // Ponteiro andando num vetor
    int v[] = {10, 20, 30, 40};
    int *q = v;               // o nome do vetor é o endereço do 1º elemento
    for (int i = 0; i < 4; i++) {
        printf("%d ", *(q + i));  // o mesmo que v[i]
    }
    printf("\n");
    return 0;
}`
    }
  ],
  pegadinhas: [
    "Ponteiro não inicializado aponta para qualquer lugar. Use <code>int *p = NULL;</code> até ter um endereço válido.",
    "Na declaração <code>int *p</code>, o asterisco diz \"é ponteiro\". Fora da declaração, <code>*p</code> quer dizer \"o valor apontado\". É o mesmo símbolo com dois papéis.",
    "<code>int *a, b;</code> cria a como ponteiro e b como int comum. Declare um por linha para não se confundir."
  ],
  lembrar: [
    "&amp; pega o endereço. * segue o endereço.",
    "Quer que a função altere sua variável? Passe &amp;variavel e use *parametro lá dentro."
  ],
  exercicios: [
    {
      titulo: "Mínimo e máximo de uma vez",
      enunciado: "Escreva void minMax(int v[], int n, int *min, int *max) que encontra o menor e o maior valor do vetor e guarda nos endereços recebidos.",
      dica: "Comece com *min = *max = v[0] e percorra do índice 1 em diante.",
      lang: "c",
      solucao: R`#include <stdio.h>

void minMax(int v[], int n, int *min, int *max) {
    *min = *max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *min) *min = v[i];
        if (v[i] > *max) *max = v[i];
    }
}

int main(void) {
    int dados[] = {7, -2, 15, 3, 9};
    int menor, maior;
    minMax(dados, 5, &menor, &maior);
    printf("Menor: %d, maior: %d\n", menor, maior);
    return 0;
}`
    },
    {
      titulo: "Contar vogais com ponteiro",
      enunciado: "Percorra a frase \"Estudar Ponteiros\" com um ponteiro char*, sem usar índice, e conte as vogais, maiúsculas ou minúsculas.",
      dica: "while (*p != '\\0') { ... p++; }. Use tolower de &lt;ctype.h&gt; para não ter que testar maiúsculas separadamente.",
      lang: "c",
      solucao: R`#include <stdio.h>
#include <ctype.h>

int main(void) {
    char frase[] = "Estudar Ponteiros";
    int vogais = 0;

    for (char *p = frase; *p != '\0'; p++) {
        char c = tolower(*p);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            vogais++;
        }
    }
    printf("Vogais: %d\n", vogais);
    return 0;
}`
    },
    {
      titulo: "Dobrar pelo endereço",
      enunciado: "Escreva void dobrar(int *n) que dobra o valor da variável recebida. Chame duas vezes seguidas sobre a mesma variável e mostre o resultado.",
      dica: "Dentro da função: *n = *n * 2; Na chamada: dobrar(&valor);",
      lang: "c",
      solucao: R`#include <stdio.h>

void dobrar(int *n) {
    *n = *n * 2;
}

int main(void) {
    int valor = 5;
    dobrar(&valor);
    dobrar(&valor);
    printf("%d\n", valor);   // 20
    return 0;
}`
    }
  ]
});
