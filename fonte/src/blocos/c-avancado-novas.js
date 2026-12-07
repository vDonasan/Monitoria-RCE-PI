AULAS.push({
  id: "c-ponteiros-vetores",
  titulo: "Ponteiros e vetores",
  resumo: "Por que vetor e ponteiro são quase a mesma coisa, aritmética de ponteiros e vetores em funções.",
  ideia: `
<p>Em C, vetores e ponteiros estão tão ligados que muitas vezes são intercambiáveis. Entender essa ligação explica várias coisas que pareciam regras soltas: por que o <code>scanf</code> de texto não leva <code>&amp;</code>, por que uma função consegue alterar um vetor recebido e por que ela não sabe o tamanho dele.</p>
<h3>O nome do vetor é o endereço do primeiro elemento</h3>
<p>Se você declara <code>int v[5];</code>, o nome <code>v</code>, sozinho, vale o mesmo que <code>&amp;v[0]</code>. Por isso dá para escrever <code>int *p = v;</code>, sem <code>&amp;</code>.</p>
<h3>Aritmética de ponteiros</h3>
<p>Somar 1 a um ponteiro não soma 1 byte: avança <strong>um elemento</strong>. Se <code>p</code> aponta para <code>v[0]</code>, então <code>p + 1</code> aponta para <code>v[1]</code>, e <code>*(p + 2)</code> é o valor de <code>v[2]</code>. O compilador multiplica pelo tamanho do tipo automaticamente.</p>
<table class="tabela">
  <thead><tr><th>Com índice</th><th>Com ponteiro</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>&amp;v[i]</code></td><td><code>v + i</code></td><td>endereço do elemento i</td></tr>
    <tr><td><code>v[i]</code></td><td><code>*(v + i)</code></td><td>valor do elemento i</td></tr>
    <tr><td><code>v[0]</code></td><td><code>*v</code></td><td>valor do primeiro elemento</td></tr>
  </tbody>
</table>
<p>A notação com colchetes é só uma forma mais confortável de escrever a de ponteiro. O próprio compilador transforma <code>v[i]</code> em <code>*(v + i)</code>.</p>
<h3>Vetores em funções</h3>
<p>Quando você passa um vetor para uma função, o C não copia o vetor inteiro: ele passa <strong>só o endereço do primeiro elemento</strong>. Duas consequências:</p>
<ul>
  <li>A função <strong>consegue alterar</strong> o vetor original, porque mexe direto na memória dele.</li>
  <li>A função <strong>não sabe o tamanho</strong> do vetor. Por isso sempre passamos o tamanho como outro parâmetro.</li>
</ul>
<p>Os parâmetros <code>int v[]</code> e <code>int *v</code> são idênticos. Se a função só lê o vetor e não deve alterá-lo, declare <code>const int *v</code>: o compilador acusa erro se alguém tentar escrever nele.</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Três jeitos de percorrer o mesmo vetor",
      codigo: R`#include <stdio.h>

int main(void) {
    int v[5] = {10, 20, 30, 40, 50};
    int *p = v;                       // o mesmo que &v[0]

    // 1. índice
    for (int i = 0; i < 5; i++) printf("%d ", v[i]);
    printf("\n");

    // 2. ponteiro + deslocamento
    for (int i = 0; i < 5; i++) printf("%d ", *(p + i));
    printf("\n");

    // 3. ponteiro andando
    for (int *q = v; q < v + 5; q++) printf("%d ", *q);
    printf("\n");

    printf("p + 2 aponta para %d\n", *(p + 2));
    printf("Distância entre &v[4] e &v[1]: %td elementos\n", &v[4] - &v[1]);
    return 0;
}`,
      explica: [
        "As três formas produzem a mesma saída. Na prática, use índices, que são mais claros; mas reconheça as outras, que aparecem muito em código real.",
        "Na forma 3, <code>q</code> começa no primeiro elemento e anda com <code>q++</code>. A condição <code>q &lt; v + 5</code> para quando ele passa do último.",
        "Subtrair dois ponteiros do mesmo vetor dá a distância em elementos, não em bytes. <code>%td</code> é o formato do printf para esse resultado."
      ]
    },
    {
      lang: "c",
      titulo: "Funções que recebem vetores",
      codigo: R`#include <stdio.h>

// Só lê: const impede alterações por engano
int soma(const int *v, int n) {
    int total = 0;
    for (int i = 0; i < n; i++) total += v[i];
    return total;
}

// Altera o vetor original
void dobrar(int v[], int n) {
    for (int i = 0; i < n; i++) v[i] *= 2;
}

void mostrar(const int v[], int n) {
    for (int i = 0; i < n; i++) printf("%d ", v[i]);
    printf("\n");
}

int main(void) {
    int dados[] = {1, 2, 3, 4};
    int n = sizeof dados / sizeof dados[0];

    mostrar(dados, n);
    printf("Soma: %d\n", soma(dados, n));
    dobrar(dados, n);
    mostrar(dados, n);        // o original mudou
    mostrar(dados + 2, 2);    // só a segunda metade
    return 0;
}`,
      nota: "sizeof dados / sizeof dados[0] calcula a quantidade de elementos, mas só funciona onde o vetor foi declarado. Dentro de uma função, o parâmetro é um ponteiro e sizeof dá o tamanho do ponteiro, não do vetor."
    }
  ],
  pegadinhas: [
    "Usar <code>sizeof v</code> dentro de uma função para descobrir o tamanho do vetor recebido. Dá o tamanho do ponteiro (8 bytes, em geral). Passe o tamanho como parâmetro.",
    "Andar com o ponteiro além do fim do vetor. Aritmética de ponteiros não confere limites.",
    "Um vetor não pode receber outro endereço: <code>v = p;</code> não compila. Já um ponteiro pode apontar para lugares diferentes ao longo do programa.",
    "Esquecer que a função altera o original. Se não quer isso, trabalhe numa cópia ou declare o parâmetro como <code>const</code>."
  ],
  lembrar: [
    "v é o mesmo que &v[0]; v[i] é o mesmo que *(v + i).",
    "p + 1 avança um elemento, não um byte.",
    "Vetor em função: passe também o tamanho; use const se for só leitura."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Maior com ponteiro",
      enunciado: "Escreva int *maior(int *v, int n), que devolve o endereço do maior elemento. No main, use o endereço devolvido para zerar esse elemento e mostre o vetor.",
      dica: "Guarde um ponteiro para o maior encontrado até agora. Compare *(v + i) com *maior.",
      lang: "c",
      solucao: R`#include <stdio.h>

int *maior(int *v, int n) {
    int *m = v;
    for (int i = 1; i < n; i++) {
        if (*(v + i) > *m) m = v + i;
    }
    return m;
}

int main(void) {
    int v[] = {4, 19, 7, 12};
    int *p = maior(v, 4);
    printf("Maior: %d (posição %td)\n", *p, p - v);
    *p = 0;
    for (int i = 0; i < 4; i++) printf("%d ", v[i]);
    printf("\n");
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Copiar texto sem string.h",
      enunciado: "Escreva void copia(char *destino, const char *origem), que copia um texto caractere por caractere, usando apenas ponteiros (sem índices). Não esqueça do '\\0'.",
      dica: "Enquanto *origem não for '\\0', copie e avance os dois ponteiros. No fim, escreva o '\\0' no destino.",
      lang: "c",
      solucao: R`#include <stdio.h>

void copia(char *destino, const char *origem) {
    while (*origem != '\0') {
        *destino = *origem;
        destino++;
        origem++;
    }
    *destino = '\0';
}

int main(void) {
    char a[] = "ponteiros";
    char b[20];
    copia(b, a);
    printf("%s\n", b);
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Inverter no lugar",
      enunciado: "Escreva void inverte(int *v, int n), que inverte a ordem dos elementos do próprio vetor usando dois ponteiros: um no início e outro no fim, que se aproximam.",
      dica: "int *ini = v, *fim = v + n - 1; while (ini < fim) troque *ini com *fim e mova os dois.",
      lang: "c",
      solucao: R`#include <stdio.h>

void inverte(int *v, int n) {
    int *ini = v, *fim = v + n - 1;
    while (ini < fim) {
        int aux = *ini;
        *ini = *fim;
        *fim = aux;
        ini++;
        fim--;
    }
}

int main(void) {
    int v[] = {1, 2, 3, 4, 5, 6};
    inverte(v, 6);
    for (int i = 0; i < 6; i++) printf("%d ", v[i]);
    printf("\n");
    return 0;
}`
    }
  ]
});

AULAS.push({
  id: "c-structs",
  titulo: "Structs: seus próprios tipos",
  resumo: "Agrupar dados diferentes que pertencem à mesma coisa, como nome, matrícula e notas de um aluno.",
  ideia: `
<p>Um aluno tem nome (texto), matrícula (inteiro) e média (double). Com o que vimos até agora, guardaríamos isso em três variáveis soltas, ou em três vetores paralelos para uma turma inteira. Funciona, mas é fácil se perder: a posição 7 do vetor de nomes corresponde mesmo à posição 7 do vetor de médias?</p>
<p>A <strong>struct</strong> resolve isso: ela cria um <strong>tipo novo</strong> que agrupa campos de tipos diferentes. É como uma ficha de cadastro: um único papel com vários campos.</p>
<h3>Declarando e usando</h3>
<table class="tabela">
  <thead><tr><th>Código</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>typedef struct { char nome[50]; int matricula; double media; } Aluno;</code></td><td>cria o tipo <code>Aluno</code></td></tr>
    <tr><td><code>Aluno a;</code></td><td>cria uma variável desse tipo</td></tr>
    <tr><td><code>a.matricula = 123;</code></td><td>acessa um campo com ponto</td></tr>
    <tr><td><code>Aluno turma[30];</code></td><td>um vetor de alunos</td></tr>
    <tr><td><code>turma[2].media</code></td><td>a média do terceiro aluno</td></tr>
    <tr><td><code>Aluno *p = &amp;a; p-&gt;media</code></td><td>acessa um campo através de um ponteiro, com seta</td></tr>
  </tbody>
</table>
<p>O <code>typedef</code> dá um nome curto ao tipo. Sem ele, você teria que escrever <code>struct Aluno</code> toda vez.</p>
<h3>Ponto ou seta?</h3>
<p>Use <strong>ponto</strong> quando tem a struct em si (<code>a.media</code>) e <strong>seta</strong> quando tem um ponteiro para ela (<code>p-&gt;media</code>). A seta é só um atalho: <code>p-&gt;media</code> é o mesmo que <code>(*p).media</code>.</p>
<h3>Structs em funções</h3>
<p>Passar uma struct por valor copia todos os campos (como qualquer parâmetro). Para structs grandes, ou quando a função deve alterar a original, passe um ponteiro.</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Cadastro de alunos",
      codigo: R`#include <stdio.h>
#include <string.h>

typedef struct {
    char nome[50];
    int matricula;
    double notas[3];
} Aluno;

double media(const Aluno *a) {
    return (a->notas[0] + a->notas[1] + a->notas[2]) / 3;
}

void mostrar(const Aluno *a) {
    printf("%-8s mat. %d  média %.1f\n", a->nome, a->matricula, media(a));
}

void corrigirNota(Aluno *a, int prova, double novaNota) {
    a->notas[prova] = novaNota;          // altera a struct original
}

int main(void) {
    Aluno turma[3] = {
        {"Ana",   101, {8.0, 9.0, 7.5}},
        {"Bruno", 102, {5.0, 6.0, 4.0}},
        {"Carla", 103, {7.0, 7.0, 8.0}}
    };

    for (int i = 0; i < 3; i++) mostrar(&turma[i]);

    corrigirNota(&turma[1], 2, 8.0);
    printf("\nDepois da revisão de prova:\n");
    mostrar(&turma[1]);

    // Copiar uma struct inteira com = funciona
    Aluno copia = turma[0];
    strcpy(copia.nome, "Ana (cópia)");
    printf("%s / %s\n", turma[0].nome, copia.nome);
    return 0;
}`,
      explica: [
        "O campo <code>notas</code> é um vetor dentro da struct. Acessa-se com <code>a-&gt;notas[0]</code>.",
        "<code>media</code> e <code>mostrar</code> recebem <code>const Aluno *</code>: um ponteiro (evita copiar a struct) somado a <code>const</code> (garante que não vão alterá-la).",
        "<code>corrigirNota</code> recebe um ponteiro sem const, porque precisa mudar a struct original.",
        "Diferente dos vetores, structs podem ser copiadas com <code>=</code>. A cópia é independente: mudar o nome dela não muda o original."
      ]
    }
  ],
  pegadinhas: [
    "Usar ponto com ponteiro (<code>p.media</code>) ou seta com struct (<code>a-&gt;media</code>). O compilador acusa erro; troque pelo operador certo.",
    "Esquecer o ponto e vírgula depois da chave que fecha a struct: <code>} Aluno;</code>.",
    "Comparar structs com <code>==</code>. Não compila: compare campo a campo.",
    "Atribuir texto a um campo com <code>a.nome = \"Ana\";</code>. Igual a qualquer vetor de char: use <code>strcpy</code>."
  ],
  lembrar: [
    "struct agrupa dados que pertencem à mesma coisa.",
    "Ponto na struct, seta no ponteiro.",
    "Em funções, passe ponteiro; use const se for só leitura."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Ponto no plano",
      enunciado: "Crie typedef struct { double x, y; } Ponto; e uma função double distancia(Ponto a, Ponto b). Mostre a distância entre (0, 0) e (3, 4).",
      dica: "sqrt((b.x - a.x)² + (b.y - a.y)²). Inclua math.h e compile com -lm.",
      lang: "c",
      solucao: R`#include <stdio.h>
#include <math.h>

typedef struct {
    double x, y;
} Ponto;

double distancia(Ponto a, Ponto b) {
    double dx = b.x - a.x, dy = b.y - a.y;
    return sqrt(dx * dx + dy * dy);
}

int main(void) {
    Ponto origem = {0, 0}, p = {3, 4};
    printf("Distância: %.1f\n", distancia(origem, p));
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Produto mais caro",
      enunciado: "Crie a struct Produto (nome, preço, quantidade em estoque). Leia 3 produtos e mostre o mais caro e o valor total em estoque (preço × quantidade, somado).",
      dica: "Um vetor Produto loja[3]. Leia com scanf(\"%49s %lf %d\", ...). Guarde o índice do mais caro.",
      lang: "c",
      teste: "Caneta 3.5 100\nMochila 129.9 4\nCaderno 18.9 30",
      solucao: R`#include <stdio.h>

typedef struct {
    char nome[50];
    double preco;
    int qtd;
} Produto;

int main(void) {
    Produto loja[3];
    double total = 0;
    int caro = 0;

    for (int i = 0; i < 3; i++) {
        printf("Nome, preço e quantidade: ");
        scanf("%49s %lf %d", loja[i].nome, &loja[i].preco, &loja[i].qtd);
        total += loja[i].preco * loja[i].qtd;
        if (loja[i].preco > loja[caro].preco) caro = i;
    }

    printf("\nMais caro: %s (R$ %.2f)\n", loja[caro].nome, loja[caro].preco);
    printf("Valor em estoque: R$ %.2f\n", total);
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Ordenar por nota",
      enunciado: "Com um vetor de 4 alunos (nome e nota), ordene do maior para o menor pela nota e mostre o ranking.",
      dica: "Bubble sort comparando v[j].nota com v[j + 1].nota. Como structs podem ser copiadas com =, a troca usa uma variável Aluno aux.",
      lang: "c",
      solucao: R`#include <stdio.h>

typedef struct {
    char nome[30];
    double nota;
} Aluno;

int main(void) {
    Aluno v[4] = {{"Ana", 7.5}, {"Beto", 9.2}, {"Caio", 6.0}, {"Dani", 8.8}};
    int n = 4;

    for (int p = 0; p < n - 1; p++) {
        for (int j = 0; j < n - 1 - p; j++) {
            if (v[j].nota < v[j + 1].nota) {
                Aluno aux = v[j];
                v[j] = v[j + 1];
                v[j + 1] = aux;
            }
        }
    }

    for (int i = 0; i < n; i++) {
        printf("%dº %-5s %.1f\n", i + 1, v[i].nome, v[i].nota);
    }
    return 0;
}`
    }
  ]
});

AULAS.push({
  id: "c-lista-ligada",
  titulo: "Lista ligada",
  resumo: "Uma estrutura que cresce item por item, juntando structs, ponteiros e malloc.",
  ideia: `
<p>Um vetor guarda os elementos lado a lado, num bloco fixo de memória. Para inserir um elemento no meio, é preciso empurrar todos os seguintes. Para crescer, é preciso realocar tudo.</p>
<p>A <strong>lista ligada</strong> resolve isso de outro jeito. Cada elemento, chamado <strong>nó</strong>, é alocado separadamente com <code>malloc</code> e guarda, além do dado, o <strong>endereço do próximo nó</strong>. É como uma caça ao tesouro: cada pista diz onde está a próxima. A última pista aponta para <code>NULL</code>, que quer dizer "acabou".</p>
<h3>O nó</h3>
<p><code>typedef struct No { int valor; struct No *prox; } No;</code></p>
<p>O campo <code>prox</code> é um ponteiro para outro nó do mesmo tipo. Por isso a struct precisa de um nome (<code>struct No</code>) já na própria declaração.</p>
<h3>Operações básicas</h3>
<ul>
  <li><strong>Inserir no início</strong>: cria um nó, faz ele apontar para o antigo primeiro, e ele vira o novo primeiro. Rápido, não importa o tamanho da lista.</li>
  <li><strong>Percorrer</strong>: começa no primeiro e segue os <code>prox</code> até chegar em <code>NULL</code>.</li>
  <li><strong>Remover</strong>: faz o nó anterior apontar para o seguinte, "pulando" o removido, e libera o removido com <code>free</code>.</li>
  <li><strong>Liberar tudo</strong>: percorre a lista dando <code>free</code> em cada nó. Cuidado para guardar o próximo antes de liberar o atual.</li>
</ul>
<table class="tabela">
  <thead><tr><th></th><th>Vetor</th><th>Lista ligada</th></tr></thead>
  <tbody>
    <tr><td>Acessar o 500º elemento</td><td>imediato: <code>v[499]</code></td><td>lento: precisa passar pelos 499 anteriores</td></tr>
    <tr><td>Inserir no início</td><td>lento: empurra todos</td><td>imediato</td></tr>
    <tr><td>Tamanho</td><td>fixo, ou realloc</td><td>cresce um nó por vez</td></tr>
  </tbody>
</table>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Uma lista ligada completa",
      codigo: R`#include <stdio.h>
#include <stdlib.h>

typedef struct No {
    int valor;
    struct No *prox;
} No;

// Insere no início e devolve o novo primeiro nó
No *inserirInicio(No *lista, int valor) {
    No *novo = malloc(sizeof(No));
    if (novo == NULL) return lista;
    novo->valor = valor;
    novo->prox = lista;          // aponta para o antigo primeiro
    return novo;
}

void mostrar(const No *lista) {
    for (const No *p = lista; p != NULL; p = p->prox) {
        printf("%d -> ", p->valor);
    }
    printf("NULL\n");
}

// Remove a primeira ocorrência de valor
No *remover(No *lista, int valor) {
    No *anterior = NULL, *atual = lista;
    while (atual != NULL && atual->valor != valor) {
        anterior = atual;
        atual = atual->prox;
    }
    if (atual == NULL) return lista;            // não achou
    if (anterior == NULL) lista = atual->prox;  // era o primeiro
    else anterior->prox = atual->prox;          // pula o nó
    free(atual);
    return lista;
}

void liberar(No *lista) {
    while (lista != NULL) {
        No *prox = lista->prox;   // guarda antes de liberar
        free(lista);
        lista = prox;
    }
}

int main(void) {
    No *lista = NULL;             // lista vazia
    for (int i = 1; i <= 4; i++) lista = inserirInicio(lista, i * 10);
    mostrar(lista);

    lista = remover(lista, 20);
    mostrar(lista);
    lista = remover(lista, 40);   // remove o primeiro
    mostrar(lista);

    liberar(lista);
    return 0;
}`,
      explica: [
        "Uma lista vazia é simplesmente um ponteiro <code>NULL</code>. Não há nada alocado ainda.",
        "<code>inserirInicio</code> devolve o novo início, e o main guarda: <code>lista = inserirInicio(...)</code>. Se esquecer de guardar, o nó novo se perde.",
        "Como inserimos sempre no início, os valores aparecem na ordem inversa da inserção: 40, 30, 20, 10.",
        "Em <code>remover</code>, dois ponteiros andam juntos: <code>anterior</code> fica uma casa atrás de <code>atual</code>, porque é o anterior que precisa mudar o seu <code>prox</code>.",
        "Em <code>liberar</code>, se você desse <code>free(lista)</code> antes de guardar <code>lista-&gt;prox</code>, perderia o caminho para o resto da lista."
      ]
    }
  ],
  pegadinhas: [
    "Acessar <code>p-&gt;prox</code> quando p é <code>NULL</code>. É o erro mais comum com listas e fecha o programa com <em>segmentation fault</em>. Sempre teste <code>p != NULL</code> antes.",
    "Usar um nó depois de dar <code>free</code> nele.",
    "Perder o início da lista: se você andar com a própria variável <code>lista</code> para percorrer, não consegue mais voltar ao começo. Percorra com um ponteiro auxiliar.",
    "Esquecer de liberar a lista no final, causando vazamento de memória."
  ],
  lembrar: [
    "Nó = dado + ponteiro para o próximo. O último aponta para NULL.",
    "Percorrer: for (p = lista; p != NULL; p = p->prox).",
    "Antes de free, guarde o próximo."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Tamanho e soma",
      enunciado: "Usando a lista do exemplo, escreva int tamanho(const No *lista) e int soma(const No *lista).",
      dica: "Percorra com um ponteiro auxiliar, contando ou somando a cada nó.",
      lang: "c",
      solucao: R`#include <stdio.h>
#include <stdlib.h>

typedef struct No { int valor; struct No *prox; } No;

No *inserirInicio(No *lista, int valor) {
    No *novo = malloc(sizeof(No));
    if (novo == NULL) return lista;
    novo->valor = valor;
    novo->prox = lista;
    return novo;
}

int tamanho(const No *lista) {
    int n = 0;
    for (const No *p = lista; p != NULL; p = p->prox) n++;
    return n;
}

int soma(const No *lista) {
    int s = 0;
    for (const No *p = lista; p != NULL; p = p->prox) s += p->valor;
    return s;
}

int main(void) {
    No *lista = NULL;
    for (int i = 1; i <= 5; i++) lista = inserirInicio(lista, i);
    printf("Tamanho: %d, soma: %d\n", tamanho(lista), soma(lista));

    while (lista) { No *p = lista->prox; free(lista); lista = p; }
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Inserir no fim",
      enunciado: "Escreva No *inserirFim(No *lista, int valor), que coloca o novo nó depois do último. Insira 1, 2 e 3 e mostre que a ordem foi mantida.",
      dica: "Caso especial: lista vazia (o novo vira o primeiro). Senão, ande até o nó cujo prox é NULL e pendure o novo ali.",
      lang: "c",
      solucao: R`#include <stdio.h>
#include <stdlib.h>

typedef struct No { int valor; struct No *prox; } No;

No *inserirFim(No *lista, int valor) {
    No *novo = malloc(sizeof(No));
    if (novo == NULL) return lista;
    novo->valor = valor;
    novo->prox = NULL;

    if (lista == NULL) return novo;

    No *p = lista;
    while (p->prox != NULL) p = p->prox;   // para no último
    p->prox = novo;
    return lista;
}

int main(void) {
    No *lista = NULL;
    for (int i = 1; i <= 3; i++) lista = inserirFim(lista, i);

    for (No *p = lista; p != NULL; p = p->prox) printf("%d -> ", p->valor);
    printf("NULL\n");

    while (lista) { No *p = lista->prox; free(lista); lista = p; }
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Inverter a lista",
      enunciado: "Escreva No *inverter(No *lista), que inverte a ordem dos nós mudando apenas os ponteiros prox (sem criar nós novos e sem trocar valores).",
      dica: "Três ponteiros: anterior (começa NULL), atual e proximo. A cada passo, faça atual->prox apontar para anterior e ande uma casa.",
      lang: "c",
      solucao: R`#include <stdio.h>
#include <stdlib.h>

typedef struct No { int valor; struct No *prox; } No;

No *inserirInicio(No *lista, int valor) {
    No *novo = malloc(sizeof(No));
    if (novo == NULL) return lista;
    novo->valor = valor;
    novo->prox = lista;
    return novo;
}

No *inverter(No *lista) {
    No *anterior = NULL, *atual = lista;
    while (atual != NULL) {
        No *proximo = atual->prox;   // guarda o caminho
        atual->prox = anterior;      // vira a seta
        anterior = atual;            // anda uma casa
        atual = proximo;
    }
    return anterior;                 // o antigo último é o novo primeiro
}

void mostrar(const No *l) {
    for (; l != NULL; l = l->prox) printf("%d -> ", l->valor);
    printf("NULL\n");
}

int main(void) {
    No *lista = NULL;
    for (int i = 4; i >= 1; i--) lista = inserirInicio(lista, i);
    mostrar(lista);
    lista = inverter(lista);
    mostrar(lista);

    while (lista) { No *p = lista->prox; free(lista); lista = p; }
    return 0;
}`
    }
  ]
});

AULAS.push({
  id: "c-arquivos-binarios",
  titulo: "Arquivos binários",
  resumo: "Gravar e ler structs inteiras com fwrite e fread, e pular para qualquer registro com fseek.",
  ideia: `
<p>Num arquivo de texto, o número 1234567 vira os caracteres '1', '2', '3'… e precisa ser convertido de volta ao ler. Num <strong>arquivo binário</strong>, os bytes são gravados exatamente como estão na memória. É como tirar uma foto da variável em vez de descrevê-la por escrito.</p>
<table class="tabela">
  <thead><tr><th></th><th>Texto (fprintf / fscanf)</th><th>Binário (fwrite / fread)</th></tr></thead>
  <tbody>
    <tr><td>Dá para abrir no bloco de notas?</td><td>sim</td><td>não, aparecem símbolos estranhos</td></tr>
    <tr><td>Gravar uma struct</td><td>campo por campo, formatando</td><td>a struct inteira, numa linha</td></tr>
    <tr><td>Ir direto ao 50º registro</td><td>difícil: as linhas têm tamanhos diferentes</td><td>fácil: todos os registros têm o mesmo tamanho</td></tr>
    <tr><td>Abrir em outro computador ou sistema</td><td>funciona</td><td>pode não funcionar</td></tr>
  </tbody>
</table>
<h3>As funções</h3>
<ul>
  <li><code>fwrite(&amp;dado, sizeof(Tipo), quantidade, arq)</code> grava. Devolve quantos itens gravou.</li>
  <li><code>fread(&amp;dado, sizeof(Tipo), quantidade, arq)</code> lê. Devolve quantos itens leu; 0 quando chega ao fim.</li>
  <li><code>fseek(arq, deslocamento, origem)</code> posiciona a leitura. A origem pode ser <code>SEEK_SET</code> (início), <code>SEEK_CUR</code> (posição atual) ou <code>SEEK_END</code> (fim).</li>
  <li><code>ftell(arq)</code> diz a posição atual, em bytes.</li>
</ul>
<p>Os modos do <code>fopen</code> ganham um <code>b</code>: <code>"wb"</code>, <code>"rb"</code>, <code>"ab"</code>, e <code>"r+b"</code> para ler e escrever no mesmo arquivo.</p>
<p>Como todos os registros têm o mesmo tamanho, o registro de número <code>i</code> (começando em 0) está na posição <code>i * sizeof(Tipo)</code>. É isso que permite ir direto a ele, como um índice de vetor, só que no disco.</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Gravar, ler e alterar um registro",
      codigo: R`#include <stdio.h>

typedef struct {
    int codigo;
    char nome[30];
    double preco;
} Produto;

int main(void) {
    Produto itens[3] = {
        {1, "Caderno", 18.90},
        {2, "Caneta", 3.50},
        {3, "Mochila", 129.90}
    };

    // 1. Gravar o vetor inteiro de uma vez
    FILE *arq = fopen("produtos.dat", "wb");
    if (arq == NULL) { perror("produtos.dat"); return 1; }
    fwrite(itens, sizeof(Produto), 3, arq);
    fclose(arq);

    // 2. Ler registro por registro
    arq = fopen("produtos.dat", "rb");
    if (arq == NULL) { perror("produtos.dat"); return 1; }
    Produto p;
    while (fread(&p, sizeof(Produto), 1, arq) == 1) {
        printf("%d %-8s R$ %6.2f\n", p.codigo, p.nome, p.preco);
    }

    // Tamanho do arquivo e quantidade de registros
    fseek(arq, 0, SEEK_END);
    long bytes = ftell(arq);
    printf("%ld bytes, %ld registros\n", bytes, bytes / (long) sizeof(Produto));
    fclose(arq);

    // 3. Alterar só o segundo registro (índice 1)
    arq = fopen("produtos.dat", "r+b");
    if (arq == NULL) { perror("produtos.dat"); return 1; }
    fseek(arq, 1 * sizeof(Produto), SEEK_SET);
    fread(&p, sizeof(Produto), 1, arq);
    p.preco = 4.25;
    fseek(arq, 1 * sizeof(Produto), SEEK_SET);   // volta para o início dele
    fwrite(&p, sizeof(Produto), 1, arq);
    fclose(arq);

    // 4. Conferir
    arq = fopen("produtos.dat", "rb");
    if (arq == NULL) { perror("produtos.dat"); return 1; }
    fseek(arq, 1 * sizeof(Produto), SEEK_SET);
    fread(&p, sizeof(Produto), 1, arq);
    printf("Novo preço de %s: R$ %.2f\n", p.nome, p.preco);
    fclose(arq);
    return 0;
}`,
      explica: [
        "<code>fwrite(itens, sizeof(Produto), 3, arq)</code> grava os 3 produtos de uma vez. <code>itens</code> não leva &amp; porque é um vetor.",
        "O laço de leitura para quando <code>fread</code> devolve algo diferente de 1, ou seja, quando não há mais registros.",
        "Para alterar um registro, o arquivo é aberto com <code>\"r+b\"</code>: leitura e escrita, sem apagar o conteúdo.",
        "Depois do <code>fread</code>, a posição do arquivo andou para o próximo registro. Por isso há um segundo <code>fseek</code>, voltando para o início do registro antes de regravá-lo."
      ]
    }
  ],
  pegadinhas: [
    "Abrir com <code>\"w\"</code> ou <code>\"wb\"</code> quando queria alterar: o conteúdo é apagado. Para alterar, use <code>\"r+b\"</code>.",
    "Esquecer de voltar com <code>fseek</code> entre um fread e um fwrite no mesmo registro: a escrita vai parar no registro seguinte.",
    "Gravar structs que contêm ponteiros. O que vai para o arquivo é o endereço, não o conteúdo apontado, e esse endereço não vale nada na próxima execução.",
    "Usar <code>!feof(arq)</code> como condição do laço. Teste o retorno do <code>fread</code>."
  ],
  lembrar: [
    "Binário: fwrite e fread, com sizeof do tipo.",
    "Registro i está na posição i * sizeof(Tipo).",
    "Alterar no lugar: \"r+b\", fseek, fwrite."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Gravar e somar",
      enunciado: "Grave os números inteiros de 1 a 100 num arquivo binário. Depois, leia o arquivo e mostre a soma.",
      dica: "Pode gravar um por um num laço, ou montar um vetor e gravar tudo com um fwrite.",
      lang: "c",
      solucao: R`#include <stdio.h>

int main(void) {
    FILE *arq = fopen("numeros.dat", "wb");
    if (arq == NULL) { perror("numeros.dat"); return 1; }
    for (int i = 1; i <= 100; i++) fwrite(&i, sizeof(int), 1, arq);
    fclose(arq);

    arq = fopen("numeros.dat", "rb");
    if (arq == NULL) { perror("numeros.dat"); return 1; }
    int n, soma = 0;
    while (fread(&n, sizeof(int), 1, arq) == 1) soma += n;
    fclose(arq);

    printf("Soma: %d\n", soma);   // 5050
    return 0;
}`
    },
    {
      nivel: 2,
      titulo: "Ler o registro pedido",
      enunciado: "Grave 5 alunos (matrícula e nota) num arquivo binário. Depois, leia um número de 1 a 5 e mostre só aquele aluno, indo direto a ele com fseek.",
      dica: "O aluno número k (contando de 1) está na posição (k - 1) * sizeof(Aluno).",
      lang: "c",
      teste: "4",
      solucao: R`#include <stdio.h>

typedef struct {
    int matricula;
    double nota;
} Aluno;

int main(void) {
    Aluno v[5] = {{101, 7.5}, {102, 8.0}, {103, 5.5}, {104, 9.5}, {105, 6.0}};

    FILE *arq = fopen("alunos.dat", "wb");
    if (arq == NULL) { perror("alunos.dat"); return 1; }
    fwrite(v, sizeof(Aluno), 5, arq);
    fclose(arq);

    int k;
    printf("Qual aluno (1 a 5)? ");
    scanf("%d", &k);
    if (k < 1 || k > 5) { printf("Número inválido\n"); return 1; }

    arq = fopen("alunos.dat", "rb");
    if (arq == NULL) { perror("alunos.dat"); return 1; }
    Aluno a;
    fseek(arq, (long) (k - 1) * sizeof(Aluno), SEEK_SET);
    fread(&a, sizeof(Aluno), 1, arq);
    fclose(arq);

    printf("Matrícula %d, nota %.1f\n", a.matricula, a.nota);
    return 0;
}`
    },
    {
      nivel: 3,
      titulo: "Reajuste de preços",
      enunciado: "Grave 4 produtos (nome e preço) num arquivo binário. Depois, abra com \"r+b\" e aplique um aumento de 10% em todos, regravando cada registro no lugar. Por fim, leia e mostre os novos preços.",
      dica: "Para cada registro i: fseek para i * sizeof, fread, altere, fseek de novo para o mesmo lugar, fwrite.",
      lang: "c",
      solucao: R`#include <stdio.h>

typedef struct {
    char nome[20];
    double preco;
} Produto;

int main(void) {
    Produto v[4] = {{"Arroz", 25.0}, {"Feijão", 8.5}, {"Café", 18.0}, {"Leite", 5.2}};
    FILE *arq = fopen("precos.dat", "wb");
    if (arq == NULL) { perror("precos.dat"); return 1; }
    fwrite(v, sizeof(Produto), 4, arq);
    fclose(arq);

    arq = fopen("precos.dat", "r+b");
    if (arq == NULL) { perror("precos.dat"); return 1; }
    Produto p;
    for (long i = 0; i < 4; i++) {
        fseek(arq, i * (long) sizeof(Produto), SEEK_SET);
        fread(&p, sizeof(Produto), 1, arq);
        p.preco *= 1.10;
        fseek(arq, i * (long) sizeof(Produto), SEEK_SET);
        fwrite(&p, sizeof(Produto), 1, arq);
    }
    fclose(arq);

    arq = fopen("precos.dat", "rb");
    if (arq == NULL) { perror("precos.dat"); return 1; }
    while (fread(&p, sizeof(Produto), 1, arq) == 1) {
        printf("%-7s R$ %.2f\n", p.nome, p.preco);
    }
    fclose(arq);
    return 0;
}`
    }
  ]
});
