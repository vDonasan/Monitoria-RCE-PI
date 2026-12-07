AULAS.push({
  id: "logica-fluxograma",
  modulo: "logica",
  titulo: "Fluxograma",
  resumo: "Desenhar o caminho do algoritmo antes de escrever código.",
  ideia: `
<p>O fluxograma é o mapa do algoritmo. Antes de pensar em ponto e vírgula, você desenha que passos existem e para onde cada decisão leva.</p>
<p>Cada forma tem um significado, e toda linguagem de programação tem um comando equivalente:</p>
<table class="tabela">
  <thead><tr><th>Forma</th><th>Significa</th><th>Vira no código</th></tr></thead>
  <tbody>
    <tr><td>Oval</td><td>Início ou fim</td><td><code>int main()</code> / <code>return 0;</code></td></tr>
    <tr><td>Paralelogramo</td><td>Entrada ou saída de dados</td><td><code>scanf</code>, <code>printf</code></td></tr>
    <tr><td>Retângulo</td><td>Processamento, um cálculo</td><td><code>resto = n % 2;</code></td></tr>
    <tr><td>Losango</td><td>Decisão com saída Sim e Não</td><td><code>if</code> / <code>else</code></td></tr>
  </tbody>
</table>
<p>Abaixo, o fluxograma de "par ou ímpar" ao lado do código que ele vira. Note que cada forma vira uma ou duas linhas.</p>
<div class="fluxo-par">
<svg class="fluxo" viewBox="0 0 320 470" role="img" aria-label="Fluxograma: Início, Ler n, decisão n % 2 == 0, se sim mostrar Par, se não mostrar Ímpar, Fim">
  <defs><marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="f-seta"/></marker></defs>
  <rect x="110" y="10" width="100" height="40" rx="20" class="f-forma"/>
  <text x="160" y="35" class="f-txt">Início</text>
  <line x1="160" y1="50" x2="160" y2="80" class="f-linha" marker-end="url(#seta)"/>
  <polygon points="105,82 225,82 215,122 95,122" class="f-forma"/>
  <text x="160" y="107" class="f-txt">Ler n</text>
  <line x1="160" y1="122" x2="160" y2="152" class="f-linha" marker-end="url(#seta)"/>
  <polygon points="160,154 240,204 160,254 80,204" class="f-forma f-dec"/>
  <text x="160" y="209" class="f-txt">n % 2 == 0 ?</text>
  <line x1="80" y1="204" x2="45" y2="204" class="f-linha"/>
  <line x1="45" y1="204" x2="45" y2="290" class="f-linha" marker-end="url(#seta)"/>
  <text x="58" y="196" class="f-rot">Sim</text>
  <line x1="240" y1="204" x2="275" y2="204" class="f-linha"/>
  <line x1="275" y1="204" x2="275" y2="290" class="f-linha" marker-end="url(#seta)"/>
  <text x="258" y="196" class="f-rot">Não</text>
  <polygon points="10,292 90,292 80,332 0,332" class="f-forma"/>
  <text x="45" y="317" class="f-txt">"Par"</text>
  <polygon points="240,292 320,292 310,332 230,332" class="f-forma"/>
  <text x="275" y="317" class="f-txt">"Ímpar"</text>
  <polyline points="45,332 45,380 155,380" class="f-linha" fill="none"/>
  <polyline points="275,332 275,380 165,380" class="f-linha" fill="none"/>
  <line x1="160" y1="380" x2="160" y2="412" class="f-linha" marker-end="url(#seta)"/>
  <rect x="110" y="414" width="100" height="40" rx="20" class="f-forma"/>
  <text x="160" y="439" class="f-txt">Fim</text>
</svg>
</div>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "O mesmo algoritmo em C",
      entrada: "7",
      codigo: R`#include <stdio.h>

int main(void) {                 // Início
    int n;
    printf("Digite um número: ");
    scanf("%d", &n);             // Ler n

    if (n % 2 == 0) {            // Losango: n % 2 == 0 ?
        printf("Par\n");         // Sim
    } else {
        printf("Ímpar\n");       // Não
    }
    return 0;                    // Fim
}`
    }
  ],
  pegadinhas: [
    "Todo losango precisa de exatamente duas saídas rotuladas, Sim e Não.",
    "Um laço no fluxograma é uma seta que volta para um losango que já apareceu antes. Se a seta volta, no código é while ou for.",
    "Todo caminho precisa chegar ao Fim. Se algum caminho fica solto, o algoritmo está incompleto."
  ],
  lembrar: [
    "Oval: início e fim. Paralelogramo: entrada e saída. Retângulo: cálculo. Losango: decisão.",
    "Desenhe primeiro, programe depois. É mais fácil apagar uma seta do que reescrever um programa."
  ],
  exercicios: [
    {
      titulo: "Maior de dois",
      enunciado: "Descreva (ou desenhe) o fluxograma que lê dois números e mostra o maior. Depois escreva o código.",
      dica: "Um único losango resolve: a &gt; b ?",
      lang: "c",
      teste: "4 9",
      solucao: R`/* Fluxograma:
   Início -> Ler a, b -> [a > b ?]
       Sim -> Mostrar a
       Não -> Mostrar b
   -> Fim */
#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    if (a > b) printf("Maior: %d\n", a);
    else       printf("Maior: %d\n", b);
    return 0;
}`
    },
    {
      titulo: "Contagem regressiva",
      enunciado: "Faça o fluxograma de um programa que mostra 10, 9, 8 … 1 e depois \"Fogo!\". Onde fica a seta que volta?",
      dica: "Há uma variável que começa em 10 e diminui. O losango pergunta se ela ainda é maior que 0.",
      lang: "c",
      solucao: R`/* Fluxograma:
   Início -> [n = 10] -> <n > 0 ?>
       Sim -> Mostrar n -> [n = n - 1] -> volta para o losango
       Não -> Mostrar "Fogo!" -> Fim
   A seta que volta para o losango é o laço. */
#include <stdio.h>

int main(void) {
    int n = 10;
    while (n > 0) {
        printf("%d\n", n);
        n = n - 1;
    }
    printf("Fogo!\n");
    return 0;
}`
    }
  ]
});
