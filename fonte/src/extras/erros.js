// Catálogo de erros. A mensagem de cada um é capturada rodando o código de verdade (tools/erros.js).
// cad: em quais aulas o erro aparece. tipo: compilacao | aviso | execucao | logica
const R = String.raw;
const ERROS = [];
const E = e => ERROS.push(e);

/* ============================ C: básicos ============================ */

E({ id: "c-ponto-virgula", cad: ["logica", "c-basico", "c-avancado"], lang: "c", tipo: "compilacao",
  titulo: "Faltou o ponto e vírgula",
  codigo: R`#include <stdio.h>

int main(void) {
    printf("Olá\n")
    return 0;
}`,
  significa: "O compilador esperava um <code>;</code> antes da palavra indicada. Ele só percebe a falta quando chega na instrução seguinte, por isso aponta para a linha de <em>baixo</em>.",
  resolver: "Olhe a linha indicada e a linha <strong>anterior</strong>. Acrescente o <code>;</code> no fim da instrução que ficou sem ele." });

E({ id: "c-nao-declarada", cad: ["logica", "c-basico", "c-avancado"], lang: "c", tipo: "compilacao",
  titulo: "Variável não declarada",
  codigo: R`#include <stdio.h>

int main(void) {
    int total = 10;
    printf("%d\n", totla);
    return 0;
}`,
  significa: "<em>Undeclared</em> quer dizer \"não declarada\": você usou um nome que o compilador não conhece. Quase sempre é erro de digitação, ou a variável foi declarada dentro de outro bloco (outra função, outro <code>for</code>) e não existe aqui.",
  resolver: "Confira se o nome está escrito igual nos dois lugares, inclusive maiúsculas. Se o nome está certo, declare a variável antes de usar, no bloco onde ela é necessária. Repare que o gcc às vezes sugere o nome certo: <em>did you mean 'total'?</em>" });

E({ id: "c-sem-include", cad: ["logica", "c-basico"], lang: "c", tipo: "aviso",
  titulo: "Esqueceu o #include",
  codigo: R`int main(void) {
    printf("Olá\n");
    return 0;
}`,
  significa: "<em>Implicit declaration of function</em>: você chamou uma função que o compilador não conhece, porque o arquivo que a declara não foi incluído. Dependendo da versão do gcc, isso aparece como aviso (<em>warning</em>) ou como erro.",
  resolver: "Inclua o cabeçalho certo no topo: <code>stdio.h</code> para printf e scanf, <code>string.h</code> para strlen e strcmp, <code>math.h</code> para sqrt e pow, <code>stdlib.h</code> para malloc e free. O próprio gcc costuma sugerir qual é." });

E({ id: "c-funcao-digitada-errada", cad: ["c-basico", "c-avancado"], lang: "c", tipo: "compilacao",
  titulo: "Nome de função digitado errado",
  codigo: R`#include <stdio.h>

int main(void) {
    prinft("Olá\n");
    return 0;
}`,
  filtro: "undefined reference",
  significa: "<em>Undefined reference</em> é um erro do <strong>ligador</strong> (<em>linker</em>), a última etapa da compilação. Quer dizer: \"você chamou esta função, mas eu não achei o código dela em lugar nenhum\".",
  resolver: "Confira a grafia da função (aqui, <code>prinft</code> em vez de <code>printf</code>). Se é uma função sua, confira se ela foi escrita de fato, e não só o protótipo. Se é da math.h, veja o erro \"Esqueceu o -lm\"." });

E({ id: "c-sem-lm", cad: ["c-basico"], lang: "c", tipo: "compilacao",
  titulo: "Esqueceu o -lm (math.h)",
  semLm: true,
  codigo: R`#include <stdio.h>
#include <math.h>

int main(void) {
    double x;
    scanf("%lf", &x);
    printf("%f\n", sqrt(x));
    return 0;
}`,
  filtro: "undefined reference",
  significa: "No Linux, as funções da <code>math.h</code> ficam numa biblioteca separada, a libm. Sem pedir por ela, o ligador não encontra <code>sqrt</code>, <code>pow</code> etc.",
  resolver: "Acrescente <code>-lm</code> no <strong>fim</strong> do comando: <code>gcc programa.c -o programa -lm</code>. No Windows (MinGW) e no macOS isso normalmente não é necessário." });

E({ id: "c-main-maiusculo", cad: ["logica", "c-basico"], lang: "c", tipo: "compilacao",
  titulo: "Escreveu Main com maiúscula",
  codigo: R`#include <stdio.h>

int Main(void) {
    printf("Olá\n");
    return 0;
}`,
  filtro: "undefined reference",
  significa: "O programa precisa de uma função chamada exatamente <code>main</code>, em minúsculas. Como o C diferencia maiúsculas, <code>Main</code> é outra função, e o ligador reclama que não existe nenhum <code>main</code>.",
  resolver: "Troque para <code>int main(void)</code>." });

E({ id: "c-chave", cad: ["logica", "c-basico", "c-avancado"], lang: "c", tipo: "compilacao",
  titulo: "Faltou fechar uma chave",
  codigo: R`#include <stdio.h>

int main(void) {
    for (int i = 0; i < 3; i++) {
        printf("%d\n", i);

    return 0;
}`,
  significa: "<em>Expected declaration or statement at end of input</em>: o arquivo acabou, mas ainda havia um bloco aberto. O compilador aponta para o fim do arquivo, mesmo que a chave esquecida esteja bem antes.",
  resolver: "Conte as chaves: cada <code>{</code> precisa de um <code>}</code>. Mantenha a indentação certinha: um bloco sem fechamento fica visível porque o recuo não volta. A maioria dos editores destaca o par de uma chave quando o cursor está sobre ela." });

E({ id: "c-aspas-curvas", cad: ["logica", "c-basico"], lang: "c", tipo: "compilacao",
  titulo: "Aspas copiadas do Word ou do WhatsApp",
  codigo: R`#include <stdio.h>

int main(void) {
    printf(“Olá\n”);
    return 0;
}`,
  significa: "<em>Stray '\\342' in program</em>: apareceu um caractere que não faz parte da linguagem. Quase sempre são aspas curvas (“ ”) ou um travessão (–) que vieram de um texto copiado de documento, PDF ou mensagem. O gcc mostra esses caracteres por códigos, como <code>&lt;U+201C&gt;</code>, e o <code>\\342</code> é o primeiro byte deles.",
  resolver: "Apague as aspas e digite de novo no editor de código: <code>\"</code>. Ao copiar código de PDFs e slides, confira sempre as aspas e os sinais de menos." });

E({ id: "c-scanf-sem-e", cad: ["logica", "c-basico"], lang: "c", tipo: "aviso",
  titulo: "scanf sem o &",
  codigo: R`#include <stdio.h>

int main(void) {
    int idade;
    scanf("%d", idade);
    printf("%d\n", idade);
    return 0;
}`,
  filtro: "warning",
  significa: "O <code>scanf</code> precisa do <strong>endereço</strong> da variável (tipo <code>int *</code>), mas recebeu o valor dela (tipo <code>int</code>). É só um aviso, então o programa compila, mas ao executar costuma travar ou fechar sozinho.",
  resolver: "Coloque <code>&amp;</code> antes da variável: <code>scanf(\"%d\", &amp;idade);</code>. Exceção: texto (<code>char nome[50]</code>) vai sem &amp;. Compile sempre com <code>-Wall</code> para ver esse aviso." });

E({ id: "c-formato-errado", cad: ["c-basico"], lang: "c", tipo: "aviso",
  titulo: "Formato do printf não combina com o tipo",
  codigo: R`#include <stdio.h>

int main(void) {
    double media = 7.5;
    printf("%d\n", media);
    return 0;
}`,
  filtro: "warning",
  significa: "O <code>%d</code> espera um <code>int</code>, mas recebeu um <code>double</code>. O programa roda, mas mostra um número sem sentido.",
  resolver: "Use o formato do tipo certo: <code>%d</code> para int, <code>%f</code> (ou <code>%.2f</code>) para double no printf, <code>%lf</code> para double no scanf, <code>%c</code> para char, <code>%s</code> para texto." });

E({ id: "c-atribuicao-no-if", cad: ["logica", "c-basico"], lang: "c", tipo: "aviso",
  titulo: "= no lugar de == dentro do if",
  codigo: R`#include <stdio.h>

int main(void) {
    int x = 3;
    if (x = 5) {
        printf("x vale 5\n");
    }
    return 0;
}`,
  filtro: "warning",
  significa: "Dentro do <code>if</code> há uma atribuição (<code>=</code>), não uma comparação (<code>==</code>). O x passa a valer 5 e o teste dá sempre verdadeiro. O gcc desconfia e sugere parênteses caso você tenha feito de propósito.",
  resolver: "Troque por <code>==</code>: <code>if (x == 5)</code>." });

E({ id: "c-texto-com-igual", cad: ["c-basico"], lang: "c", tipo: "compilacao",
  titulo: "Atribuir texto com =",
  codigo: R`#include <stdio.h>

int main(void) {
    char nome[50];
    nome = "Ana";
    printf("%s\n", nome);
    return 0;
}`,
  significa: "Um vetor (inclusive um vetor de char) não pode receber outro valor com <code>=</code> depois de declarado.",
  resolver: "Use <code>strcpy(nome, \"Ana\");</code>, incluindo <code>&lt;string.h&gt;</code>. Ou dê o valor já na declaração: <code>char nome[50] = \"Ana\";</code>." });

E({ id: "c-comparar-texto", cad: ["c-basico", "c-avancado"], lang: "c", tipo: "aviso",
  titulo: "Comparar textos com ==",
  codigo: R`#include <stdio.h>

int main(void) {
    char resposta[10] = "sim";
    if (resposta == "sim") {
        printf("Confirmado\n");
    }
    return 0;
}`,
  filtro: "warning",
  significa: "<code>==</code> com textos compara os <strong>endereços</strong> de memória, não o conteúdo. O resultado é imprevisível e quase sempre falso.",
  resolver: "Use <code>strcmp</code>, que devolve 0 quando os textos são iguais: <code>if (strcmp(resposta, \"sim\") == 0)</code>." });

E({ id: "c-poucos-argumentos", cad: ["c-basico"], lang: "c", tipo: "compilacao",
  titulo: "Função chamada com argumentos a menos",
  codigo: R`#include <stdio.h>

double media(double a, double b) {
    return (a + b) / 2;
}

int main(void) {
    printf("%.1f\n", media(7.0));
    return 0;
}`,
  significa: "A função foi declarada com 2 parâmetros, mas foi chamada com 1. O gcc mostra também onde a função foi declarada, para você comparar.",
  resolver: "Passe todos os argumentos, na ordem certa: <code>media(7.0, 9.0)</code>." });

E({ id: "c-divisao-zero", cad: ["c-basico"], lang: "c", tipo: "execucao",
  titulo: "Divisão de inteiro por zero",
  entrada: "10 0",
  codigo: R`#include <stdio.h>

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    printf("%d\n", a / b);
    return 0;
}`,
  significa: "O programa compilou, mas ao dividir um inteiro por zero o sistema o encerrou. Apesar do nome (<em>floating point exception</em>), acontece com divisão de inteiros. No Windows, o programa simplesmente fecha.",
  resolver: "Teste o divisor antes: <code>if (b == 0) { printf(\"Divisor inválido\\n\"); return 1; }</code>." });

E({ id: "c-indice-fora", cad: ["c-basico", "c-avancado"], lang: "c", tipo: "logica",
  titulo: "Índice fora do vetor (sem mensagem nenhuma)",
  semMensagem: true,
  codigo: R`#include <stdio.h>

int main(void) {
    int v[3] = {10, 20, 30};
    int soma = 0;
    for (int i = 0; i <= 3; i++) {   // <= passa do limite
        soma += v[i];
    }
    printf("%d\n", soma);
    return 0;
}`,
  significa: "Este é o erro mais perigoso: o C <strong>não avisa</strong>. Acessar <code>v[3]</code> num vetor de 3 posições lê lixo da memória vizinha. O resultado sai errado, ou o programa fecha em outro lugar, longe da causa.",
  resolver: "Num vetor de tamanho N, os índices vão de 0 a N - 1. Use <code>i &lt; N</code> no for, nunca <code>i &lt;= N</code>. Para caçar esse tipo de erro, compile com <code>-fsanitize=address</code> (Linux e macOS): o programa passa a parar e mostrar a linha exata." });

/* ============================ C: avançados ============================ */

E({ id: "c-segfault", cad: ["c-avancado"], lang: "c", tipo: "execucao",
  titulo: "Segmentation fault (ponteiro NULL)",
  codigo: R`#include <stdio.h>

int main(void) {
    int *p = NULL;
    *p = 10;
    printf("%d\n", *p);
    return 0;
}`,
  significa: "O programa tentou ler ou escrever numa região de memória que não pertence a ele, e o sistema o encerrou. As causas mais comuns: usar um ponteiro <code>NULL</code> ou não inicializado, índice fora do vetor, usar memória depois do <code>free</code>, ou recursão sem fim. No Windows, o programa simplesmente fecha (às vezes com o código 0xC0000005).",
  resolver: "Antes de usar <code>*p</code> ou <code>p-&gt;campo</code>, confira <code>if (p != NULL)</code>. Inicialize ponteiros com um endereço válido. Para achar a linha exata, compile com <code>-g -fsanitize=address</code> ou use o depurador gdb." });

E({ id: "c-fopen-null", cad: ["c-avancado"], lang: "c", tipo: "execucao",
  titulo: "Arquivo não encontrado (perror)",
  codigo: R`#include <stdio.h>

int main(void) {
    FILE *arq = fopen("notas.txt", "r");
    if (arq == NULL) {
        perror("notas.txt");
        return 1;
    }
    fclose(arq);
    return 0;
}`,
  significa: "<em>No such file or directory</em>: o arquivo não existe na pasta onde o programa está rodando. Essa mensagem é escrita pelo <code>perror</code>, que traduz o motivo da falha do <code>fopen</code>. Sem o teste de NULL, o programa daria <em>segmentation fault</em> logo depois.",
  resolver: "Confira o nome e a extensão (no Windows, as extensões ficam escondidas por padrão: <code>notas.txt</code> pode ser na verdade <code>notas.txt.txt</code>). Confira também a pasta: IDEs costumam rodar o programa numa pasta diferente da do código-fonte. Outra mensagem comum é <em>Permission denied</em>: sem permissão para abrir." });

E({ id: "c-double-free", cad: ["c-avancado"], lang: "c", tipo: "execucao",
  titulo: "free duas vezes no mesmo ponteiro",
  codigo: R`#include <stdlib.h>

int main(void) {
    int *v = malloc(10 * sizeof(int));
    free(v);
    free(v);
    return 0;
}`,
  significa: "A memória já tinha sido devolvida, e o programa tentou devolvê-la de novo. A biblioteca do C detectou a confusão e abortou o programa.",
  resolver: "Depois de <code>free(p)</code>, faça <code>p = NULL;</code>. Chamar <code>free(NULL)</code> é permitido e não faz nada, então o segundo free deixa de ser um problema." });

E({ id: "c-free-invalido", cad: ["c-avancado"], lang: "c", tipo: "execucao",
  titulo: "free em memória que não veio do malloc",
  codigo: R`#include <stdlib.h>

int main(void) {
    int v[10];
    int *p = v;
    free(p);
    return 0;
}`,
  significa: "<code>free</code> só pode receber endereços que vieram de <code>malloc</code>, <code>calloc</code> ou <code>realloc</code>. Aqui o vetor é comum (alocado automaticamente). O resultado varia: às vezes aparece <em>free(): invalid pointer</em> seguido de <em>Aborted</em>, às vezes um <em>Segmentation fault</em>, como aqui. Em alguns casos o gcc já avisa na compilação.",
  resolver: "Só dê <code>free</code> no que você alocou com malloc, e no endereço exato devolvido por ele (não em <code>p + 1</code>, por exemplo)." });

E({ id: "c-malloc-sem-stdlib", cad: ["c-avancado"], lang: "c", tipo: "aviso",
  titulo: "malloc sem incluir stdlib.h",
  codigo: R`#include <stdio.h>

int main(void) {
    int *v = malloc(5 * sizeof(int));
    v[0] = 1;
    printf("%d\n", v[0]);
    free(v);
    return 0;
}`,
  significa: "<code>malloc</code> e <code>free</code> são declarados em <code>stdlib.h</code>. Sem ele, o compilador \"adivinha\" o tipo da função, e a adivinhação está errada.",
  resolver: "Acrescente <code>#include &lt;stdlib.h&gt;</code>." });

E({ id: "c-ponto-em-ponteiro", cad: ["c-avancado"], lang: "c", tipo: "compilacao",
  titulo: "Usou ponto num ponteiro para struct",
  codigo: R`#include <stdio.h>

typedef struct { char nome[20]; double nota; } Aluno;

void mostrar(Aluno *a) {
    printf("%s %.1f\n", a.nome, a.nota);
}

int main(void) {
    Aluno x = {"Ana", 9.0};
    mostrar(&x);
    return 0;
}`,
  significa: "<code>a</code> é um ponteiro, e com ponteiro se usa a seta. O próprio gcc dá a resposta: <em>did you mean to use '-&gt;'?</em>",
  resolver: "Troque <code>a.nome</code> por <code>a-&gt;nome</code>. Regra: ponto na struct, seta no ponteiro." });

E({ id: "c-seta-em-struct", cad: ["c-avancado"], lang: "c", tipo: "compilacao",
  titulo: "Usou seta numa struct comum",
  codigo: R`#include <stdio.h>

typedef struct { char nome[20]; double nota; } Aluno;

int main(void) {
    Aluno x = {"Ana", 9.0};
    printf("%s\n", x->nome);
    return 0;
}`,
  significa: "<em>Invalid type argument of '-&gt;'</em>: a seta só funciona com ponteiros, e <code>x</code> é uma struct comum.",
  resolver: "Use ponto: <code>x.nome</code>." });

E({ id: "c-tipo-desconhecido", cad: ["c-avancado"], lang: "c", tipo: "compilacao",
  titulo: "Tipo desconhecido (struct sem typedef)",
  codigo: R`#include <stdio.h>

struct Aluno { char nome[20]; double nota; };

int main(void) {
    Aluno a = {"Ana", 9.0};
    printf("%s\n", a.nome);
    return 0;
}`,
  significa: "<em>Unknown type name</em>: sem <code>typedef</code>, o nome do tipo é <code>struct Aluno</code>, com a palavra struct junto. <code>Aluno</code> sozinho não existe.",
  resolver: "Escreva <code>struct Aluno a;</code> ou crie o apelido: <code>typedef struct Aluno Aluno;</code> (ou declare a struct já com typedef)." });

E({ id: "c-ponteiro-incompativel", cad: ["c-avancado"], lang: "c", tipo: "aviso",
  titulo: "Ponteiro de um tipo apontando para outro",
  codigo: R`#include <stdio.h>

int main(void) {
    double nota = 8.5;
    int *p = &nota;
    printf("%d\n", *p);
    return 0;
}`,
  filtro: "warning",
  significa: "Um <code>int *</code> recebeu o endereço de um <code>double</code>. Ao ler <code>*p</code>, os bytes do double são interpretados como int, e o valor sai sem sentido.",
  resolver: "O tipo do ponteiro precisa combinar com o da variável: <code>double *p = &amp;nota;</code>." });

E({ id: "c-int-para-ponteiro", cad: ["c-avancado"], lang: "c", tipo: "aviso",
  titulo: "Ponteiro recebeu um número em vez de um endereço",
  codigo: R`#include <stdio.h>

int main(void) {
    int x = 10;
    int *p = x;
    printf("%d\n", x);
    return 0;
}`,
  filtro: "warning|error",
  significa: "<em>Makes pointer from integer without a cast</em>: o ponteiro deveria receber um endereço, mas recebeu o valor de x (10). Usar esse ponteiro depois quase certamente causa <em>segmentation fault</em>. No gcc 14 em diante, isso já é erro.",
  resolver: "Faltou o <code>&amp;</code>: <code>int *p = &amp;x;</code>." });

E({ id: "c-endereco-local", cad: ["c-avancado"], lang: "c", tipo: "aviso",
  titulo: "Função devolvendo endereço de variável local",
  codigo: R`#include <stdio.h>

int *criar(void) {
    int valor = 42;
    return &valor;
}

int main(void) {
    int *p = criar();
    printf("%p\n", (void *) p);
    return 0;
}`,
  filtro: "warning",
  significa: "A variável <code>valor</code> deixa de existir quando a função termina. O endereço devolvido aponta para memória que já foi liberada e será reaproveitada.",
  resolver: "Se a função precisa criar algo que sobreviva a ela, aloque com <code>malloc</code> e devolva esse endereço (lembrando de dar <code>free</code> depois). Ou receba do chamador um ponteiro para onde guardar o resultado." });

/* ============================ JAVA ============================ */

E({ id: "j-ponto-virgula", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "Faltou o ponto e vírgula",
  codigo: R`public class Main {
    public static void main(String[] args) {
        System.out.println("Olá")
    }
}`,
  significa: "O compilador esperava um <code>;</code> no ponto marcado. Diferente do gcc, o Java costuma apontar a própria linha onde ele falta.",
  resolver: "Acrescente o <code>;</code> no fim da instrução." });

E({ id: "j-cannot-find-symbol", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "cannot find symbol",
  codigo: R`public class Main {
    public static void main(String[] args) {
        int total = 10;
        System.out.println(totla);
    }
}`,
  significa: "\"Não encontrei o símbolo\": um nome de variável, método ou classe que o compilador não conhece. As linhas <em>symbol</em> e <em>location</em> dizem qual nome e onde.",
  resolver: "Confira a grafia, inclusive maiúsculas (<code>string</code> e <code>String</code> são diferentes). Confira se a variável foi declarada nesse bloco. Se o símbolo é uma classe como <code>Scanner</code> ou <code>ArrayList</code>, faltou o <code>import</code>." });

E({ id: "j-sem-import", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "Esqueceu o import",
  codigo: R`public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
    }
}`,
  significa: "É o mesmo <em>cannot find symbol</em>, mas para uma classe: <code>Scanner</code> existe, só que mora no pacote <code>java.util</code>, que não foi importado.",
  resolver: "Acrescente no topo do arquivo: <code>import java.util.Scanner;</code>. O mesmo vale para <code>ArrayList</code>, <code>HashMap</code>, <code>Random</code> e outras de java.util." });

E({ id: "j-nome-arquivo", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "Nome do arquivo diferente da classe",
  arquivo: "Programa.java",
  codigo: R`public class Main {
    public static void main(String[] args) {
        System.out.println("Olá");
    }
}`,
  significa: "Uma classe <code>public</code> precisa estar num arquivo com exatamente o mesmo nome. Aqui a classe se chama Main, mas o arquivo é Programa.java.",
  resolver: "Renomeie o arquivo para <code>Main.java</code> ou a classe para <code>Programa</code>. Maiúsculas contam: <code>main.java</code> também está errado." });

E({ id: "j-perda-precisao", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "possible lossy conversion from double to int",
  codigo: R`public class Main {
    public static void main(String[] args) {
        double media = 7.8;
        int arredondada = media;
        System.out.println(arredondada);
    }
}`,
  significa: "\"Possível perda na conversão\": guardar um double num int jogaria fora a parte decimal, e o Java não faz isso sem você pedir.",
  resolver: "Se é isso mesmo que você quer, peça explicitamente: <code>int x = (int) media;</code> (corta para 7). Para arredondar: <code>(int) Math.round(media)</code> (dá 8). Ou declare a variável como double." });

E({ id: "j-tipos-incompativeis", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "String cannot be converted to int",
  codigo: R`public class Main {
    public static void main(String[] args) {
        int idade = "20";
        System.out.println(idade);
    }
}`,
  significa: "Texto e número são tipos diferentes, e o Java não converte um no outro sozinho.",
  resolver: "Se o valor é fixo, tire as aspas: <code>int idade = 20;</code>. Se veio de um texto (por exemplo, lido do usuário), converta: <code>int idade = Integer.parseInt(texto);</code>." });

E({ id: "j-nao-inicializada", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "variable might not have been initialized",
  codigo: R`public class Main {
    public static void main(String[] args) {
        int nota = 8;
        String situacao;
        if (nota >= 7) {
            situacao = "aprovado";
        }
        System.out.println(situacao);
    }
}`,
  significa: "Existe pelo menos um caminho em que a variável chega ao uso sem ter recebido valor (aqui, quando a nota é menor que 7). O Java não deixa compilar, para evitar o lixo de memória que o C deixaria passar.",
  resolver: "Garanta um valor em todos os caminhos: acrescente um <code>else</code>, ou dê um valor inicial na declaração (<code>String situacao = \"\";</code>)." });

E({ id: "j-missing-return", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "missing return statement",
  codigo: R`public class Main {
    static String conceito(double nota) {
        if (nota >= 7) {
            return "bom";
        } else if (nota >= 5) {
            return "regular";
        }
    }

    public static void main(String[] args) {
        System.out.println(conceito(4));
    }
}`,
  significa: "O método promete devolver um valor, mas há um caminho em que ele chega ao fim sem <code>return</code> (aqui, nota menor que 5).",
  resolver: "Garanta um <code>return</code> em todos os caminhos. Normalmente basta um <code>return</code> no final, para o caso que sobrou." });

E({ id: "j-static", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "non-static method cannot be referenced from a static context",
  codigo: R`public class Main {
    int dobro(int x) {
        return x * 2;
    }

    public static void main(String[] args) {
        System.out.println(dobro(5));
    }
}`,
  significa: "O <code>main</code> é <code>static</code>: ele roda sem nenhum objeto criado. Um método sem static pertence a um objeto, e não há objeto nenhum aqui para chamá-lo.",
  resolver: "Se o método não usa atributos de objeto, declare-o como <code>static int dobro(int x)</code>. Se ele pertence a uma classe de verdade (como Conta ou Aluno), crie o objeto com <code>new</code> e chame por ele: <code>conta.depositar(100)</code>." });

E({ id: "j-fim-arquivo", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "reached end of file while parsing",
  codigo: R`public class Main {
    public static void main(String[] args) {
        System.out.println("Olá");
    }
`,
  significa: "O arquivo terminou com algum bloco ainda aberto: faltou fechar uma chave.",
  resolver: "Conte as chaves. Use o recurso de formatar o código da sua IDE (no IntelliJ, Ctrl+Alt+L; no VS Code, Shift+Alt+F): a indentação mostra onde está o bloco sem fechamento." });

E({ id: "j-else-sem-if", cad: ["java"], lang: "java", tipo: "compilacao",
  titulo: "'else' without 'if'",
  codigo: R`public class Main {
    public static void main(String[] args) {
        int x = 3;
        if (x > 5);
        {
            System.out.println("maior");
        }
        else {
            System.out.println("menor");
        }
    }
}`,
  significa: "Há um <code>else</code> que não está grudado num <code>if</code>. O culpado mais comum é um <code>;</code> logo depois do <code>if (...)</code>, que encerra o if ali mesmo.",
  resolver: "Tire o ponto e vírgula depois do parêntese do if. Confira também se não há código entre a chave que fecha o if e o else." });

E({ id: "j-main-nao-encontrada", cad: ["java"], lang: "java", tipo: "execucao",
  titulo: "Could not find or load main class",
  naoCompila: true,
  comando: ["java", "Programa"],
  codigo: R`(no terminal, numa pasta sem Programa.class)
java Programa`,
  significa: "O Java não achou a classe que você mandou executar. Acontece quando o nome está diferente (maiúsculas contam), quando você esqueceu de compilar com javac antes, ou quando está na pasta errada.",
  resolver: "Compile primeiro (<code>javac Main.java</code>) e execute pelo nome da classe, sem extensão (<code>java Main</code>), na mesma pasta. Ou use <code>java Main.java</code>, que compila e executa de uma vez." });

E({ id: "j-npe", cad: ["java"], lang: "java", tipo: "execucao",
  titulo: "NullPointerException",
  codigo: R`public class Main {
    public static void main(String[] args) {
        String nome = null;
        System.out.println(nome.length());
    }
}`,
  significa: "Você chamou um método (ou acessou um atributo) numa variável que vale <code>null</code>, ou seja, que não aponta para objeto nenhum. As versões novas do Java dizem exatamente qual variável era null.",
  resolver: "Descubra por que a variável está null: faltou o <code>new</code>? Um método devolveu null? Um elemento do array de objetos nunca foi preenchido? Antes de usar, teste <code>if (nome != null)</code> quando null for uma possibilidade real." });

E({ id: "j-indice-array", cad: ["java"], lang: "java", tipo: "execucao",
  titulo: "ArrayIndexOutOfBoundsException",
  codigo: R`public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 8, 9};
        for (int i = 0; i <= notas.length; i++) {
            System.out.println(notas[i]);
        }
    }
}`,
  significa: "Acesso a uma posição que não existe. A mensagem diz o índice usado e o tamanho do array: <em>Index 3 out of bounds for length 3</em>. Diferente do C, o Java para na hora, no lugar exato.",
  resolver: "Os índices vão de 0 a <code>length - 1</code>. Use <code>i &lt; notas.length</code>, ou o for-each, que nunca erra o limite." });

E({ id: "j-string-index", cad: ["java"], lang: "java", tipo: "execucao",
  titulo: "StringIndexOutOfBoundsException",
  codigo: R`public class Main {
    public static void main(String[] args) {
        String s = "Java";
        System.out.println(s.charAt(4));
    }
}`,
  significa: "O mesmo problema do array, só que com texto: <code>charAt</code> ou <code>substring</code> receberam uma posição que não existe.",
  resolver: "Em \"Java\", as posições vão de 0 a 3 (<code>length() - 1</code>). Lembre que <code>substring(ini, fim)</code> aceita <code>fim</code> igual ao tamanho, mas não maior." });

E({ id: "j-input-mismatch", cad: ["java"], lang: "java", tipo: "execucao",
  titulo: "InputMismatchException",
  entrada: "vinte",
  codigo: R`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Idade: ");
        int idade = sc.nextInt();
        System.out.println(idade);
    }
}`,
  significa: "O <code>nextInt()</code> esperava um número e o usuário digitou outra coisa. Também acontece com <code>nextDouble()</code> quando se digita 1.75 num computador configurado em português (que espera 1,75).",
  resolver: "Para números decimais com ponto, crie o Scanner com <code>.useLocale(Locale.US)</code>. Para não quebrar com entradas inválidas, leia a linha com <code>nextLine()</code> e converta dentro de um try/catch." });

E({ id: "j-number-format", cad: ["java"], lang: "java", tipo: "execucao",
  titulo: "NumberFormatException",
  codigo: R`public class Main {
    public static void main(String[] args) {
        String texto = "12a";
        int n = Integer.parseInt(texto);
        System.out.println(n);
    }
}`,
  significa: "<code>Integer.parseInt</code> (ou <code>Double.parseDouble</code>) recebeu um texto que não é um número válido. Espaços nas pontas também causam o erro.",
  resolver: "Use <code>texto.trim()</code> antes de converter e trate o erro com <code>try { … } catch (NumberFormatException e) { … }</code>." });

E({ id: "j-arithmetic", cad: ["java"], lang: "java", tipo: "execucao",
  titulo: "ArithmeticException: / by zero",
  codigo: R`public class Main {
    public static void main(String[] args) {
        int total = 100, pessoas = 0;
        System.out.println(total / pessoas);
    }
}`,
  significa: "Divisão de <strong>inteiro</strong> por zero. Curiosidade: com double, não há erro; o resultado é <code>Infinity</code> ou <code>NaN</code>.",
  resolver: "Teste o divisor antes: <code>if (pessoas != 0)</code>." });

E({ id: "j-concurrent", cad: ["java"], lang: "java", tipo: "execucao",
  titulo: "ConcurrentModificationException",
  codigo: R`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> notas = new ArrayList<>(List.of(4, 8, 3, 9));
        for (Integer n : notas) {
            if (n < 5) notas.remove(n);
        }
        System.out.println(notas);
    }
}`,
  significa: "A lista foi alterada (aqui, um elemento removido) enquanto um for-each passava por ela. O Java interrompe para não pular nem repetir elementos.",
  resolver: "Use <code>notas.removeIf(n -&gt; n &lt; 5);</code>, ou um for com índice de trás para frente, ou monte uma lista nova só com os elementos que ficam." });

/* ============================ PYTHON ============================ */

E({ id: "p-dois-pontos", cad: ["python"], lang: "python", tipo: "compilacao",
  titulo: "Faltaram os dois pontos",
  codigo: R`idade = 20
if idade >= 18
    print("Maior de idade")`,
  significa: "Toda linha que abre um bloco (<code>if</code>, <code>elif</code>, <code>else</code>, <code>for</code>, <code>while</code>, <code>def</code>, <code>class</code>, <code>try</code>…) termina com dois pontos. O Python aponta a linha e a posição com um <code>^</code>.",
  resolver: "Acrescente <code>:</code> no fim da linha: <code>if idade &gt;= 18:</code>." });

E({ id: "p-indentacao-faltando", cad: ["python"], lang: "python", tipo: "compilacao",
  titulo: "Bloco sem indentação",
  codigo: R`nota = 8
if nota >= 7:
print("Aprovado")`,
  significa: "Depois de uma linha com dois pontos, o Python espera um bloco recuado. Aqui o <code>print</code> ficou na mesma margem do <code>if</code>.",
  resolver: "Recue as linhas do bloco com 4 espaços. A maioria dos editores faz isso sozinha ao apertar Enter depois dos dois pontos." });

E({ id: "p-indentacao-sobrando", cad: ["python"], lang: "python", tipo: "compilacao",
  titulo: "Indentação inesperada",
  codigo: R`nome = "Ana"
    print(nome)`,
  significa: "Uma linha está recuada sem que nada tenha aberto um bloco antes dela. Também aparece ao colar código de outro lugar com espaços sobrando.",
  resolver: "Alinhe a linha com as outras do mesmo nível. Se o problema parece invisível, pode ser mistura de Tab com espaços: configure o editor para converter Tab em 4 espaços." });

E({ id: "p-parentese", cad: ["python"], lang: "python", tipo: "compilacao",
  titulo: "Parêntese ou aspas sem fechar",
  codigo: R`total = (10 + 20
print(total)`,
  significa: "Um parêntese (ou colchete, ou chave) foi aberto e nunca fechado. O Python mostra a linha onde ele foi <strong>aberto</strong>.",
  resolver: "Feche o parêntese na linha certa: <code>total = (10 + 20)</code>. Com aspas, a mensagem é parecida: <em>unterminated string literal</em>." });

E({ id: "p-name-error", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "NameError: name is not defined",
  codigo: R`total = 50
print(totla)`,
  significa: "Você usou um nome que não existe naquele ponto do programa. Pode ser erro de digitação, uma variável criada só mais abaixo, ou criada dentro de uma função e usada fora dela. O Python costuma sugerir o nome certo: <em>Did you mean</em>.",
  resolver: "Confira a grafia, inclusive maiúsculas. Garanta que a variável recebeu valor antes desta linha. Se for um módulo (<code>math</code>, <code>random</code>), faltou o <code>import</code>." });

E({ id: "p-concatenar", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "TypeError: can only concatenate str (not \"int\") to str",
  codigo: R`idade = 20
print("Idade: " + idade)`,
  significa: "O <code>+</code> entre texto e número não é permitido: o Python não sabe se você quer somar ou juntar.",
  resolver: "Use uma f-string: <code>print(f\"Idade: {idade}\")</code>. Ou converta: <code>\"Idade: \" + str(idade)</code>. Ou passe separado por vírgula: <code>print(\"Idade:\", idade)</code>." });

E({ id: "p-input-texto", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "TypeError ao comparar o resultado de input()",
  entrada: "20",
  codigo: R`idade = input("Idade: ")
if idade >= 18:
    print("Maior de idade")`,
  significa: "<code>input()</code> sempre devolve texto, mesmo que o usuário digite um número. Comparar texto com número dá erro.",
  resolver: "Converta logo na leitura: <code>idade = int(input(\"Idade: \"))</code>, ou <code>float(...)</code> para números com vírgula." });

E({ id: "p-value-error", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "ValueError: invalid literal for int()",
  entrada: "vinte",
  codigo: R`idade = int(input("Idade: "))
print(idade + 1)`,
  significa: "<code>int()</code> recebeu um texto que não representa um número inteiro. Acontece também com \"7.5\" (tem ponto) ou \"7,5\" (tem vírgula); para esses, use <code>float()</code>, trocando a vírgula por ponto antes.",
  resolver: "Trate com <code>try: … except ValueError: …</code> e peça de novo, como na aula de exceções." });

E({ id: "p-zero", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "ZeroDivisionError",
  codigo: R`notas = []
media = sum(notas) / len(notas)
print(media)`,
  significa: "Divisão por zero. Um caso muito comum é calcular a média de uma lista vazia: <code>len(notas)</code> vale 0.",
  resolver: "Teste antes: <code>if notas: media = sum(notas) / len(notas)</code>." });

E({ id: "p-index", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "IndexError: list index out of range",
  codigo: R`nomes = ["Ana", "Bruno", "Carla"]
print(nomes[3])`,
  significa: "A posição pedida não existe. Uma lista de 3 elementos tem as posições 0, 1 e 2 (ou -1, -2 e -3 contando do fim).",
  resolver: "Use <code>nomes[-1]</code> para o último. Para percorrer, prefira <code>for nome in nomes:</code>, que nunca erra o limite. Se a lista pode estar vazia, teste antes com <code>if nomes:</code>." });

E({ id: "p-key", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "KeyError",
  codigo: R`aluno = {"nome": "Ana", "curso": "ADS"}
print(aluno["email"])`,
  significa: "A chave pedida não existe no dicionário. A mensagem mostra só a chave: <code>KeyError: 'email'</code>.",
  resolver: "Use <code>aluno.get(\"email\")</code> (devolve None) ou <code>aluno.get(\"email\", \"sem e-mail\")</code> (devolve um valor padrão). Ou teste com <code>if \"email\" in aluno:</code>. Confira também maiúsculas e espaços na chave." });

E({ id: "p-attribute", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "AttributeError: object has no attribute",
  codigo: R`compras = ["arroz", "feijão"]
compras.push("café")
print(compras)`,
  significa: "O objeto não tem esse método ou atributo. Aqui, <code>push</code> existe em outras linguagens, mas a lista do Python usa <code>append</code>. Outra causa comum é a variável ter um tipo diferente do que você imagina (por exemplo, None).",
  resolver: "Use o nome certo: <code>compras.append(\"café\")</code>. Para ver o que um objeto oferece, rode <code>dir(compras)</code> no modo interativo." });

E({ id: "p-imutavel", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "'str' object does not support item assignment",
  codigo: R`nome = "ana"
nome[0] = "A"
print(nome)`,
  significa: "Strings são imutáveis: não dá para trocar um caractere no lugar.",
  resolver: "Monte um texto novo: <code>nome = \"A\" + nome[1:]</code>, ou use um método: <code>nome = nome.capitalize()</code>." });

E({ id: "p-none", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "'NoneType' object is not subscriptable",
  codigo: R`def extremos(lista):
    menor, maior = min(lista), max(lista)
    # esqueceu o return

r = extremos([4, 9, 1])
print(r[0])`,
  significa: "A variável vale <code>None</code>. O caso clássico é uma função sem <code>return</code>: ela devolve None automaticamente. Também acontece com <code>lista = lista.sort()</code>, porque sort() ordena a própria lista e devolve None.",
  resolver: "Acrescente o <code>return</code> que faltou (<code>return menor, maior</code>). Com sort, use só <code>lista.sort()</code>, sem atribuir, ou <code>nova = sorted(lista)</code>." });

E({ id: "p-self", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "Esqueceu o self no método",
  codigo: R`class Aluno:
    def __init__(self, nome):
        self.nome = nome

    def apresentar():
        print("Olá")

a = Aluno("Ana")
a.apresentar()`,
  significa: "Ao chamar <code>a.apresentar()</code>, o Python passa o próprio objeto como primeiro argumento. O método foi escrito sem parâmetro nenhum, então \"recebeu 1 argumento mas não aceita nenhum\".",
  resolver: "Todo método de objeto tem <code>self</code> como primeiro parâmetro: <code>def apresentar(self):</code>." });

E({ id: "p-unbound", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "UnboundLocalError",
  codigo: R`contador = 0

def incrementar():
    contador = contador + 1

incrementar()`,
  significa: "Dentro da função, <code>contador = …</code> cria uma variável <strong>local</strong> com esse nome. Mas o lado direito tenta ler essa variável local antes de ela ter valor.",
  resolver: "O melhor caminho é passar o valor como parâmetro e devolver o resultado: <code>def incrementar(c): return c + 1</code> e <code>contador = incrementar(contador)</code>. Existe também a palavra <code>global</code>, mas ela deixa o código difícil de acompanhar." });

E({ id: "p-file-not-found", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "FileNotFoundError",
  codigo: R`with open("dados.txt", encoding="utf-8") as f:
    print(f.read())`,
  significa: "O arquivo não existe no caminho indicado. O caminho é relativo à pasta <strong>de onde o programa foi executado</strong>, que nem sempre é a pasta do arquivo .py.",
  resolver: "Confira o nome e a extensão (no Windows, extensões ficam escondidas por padrão). Para usar sempre a pasta do próprio programa: <code>from pathlib import Path</code> e <code>Path(__file__).parent / \"dados.txt\"</code>. Na primeira execução de um programa que salva dados, trate o erro com try/except e comece com dados vazios." });

E({ id: "p-module", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "ModuleNotFoundError",
  codigo: R`import ramdom
print(ramdom.randint(1, 6))`,
  significa: "O Python não encontrou o módulo com esse nome. Aqui é um erro de digitação (<code>ramdom</code> em vez de <code>random</code>). A outra causa comum é um pacote de fora, como <code>requests</code> ou <code>pandas</code>, que não foi instalado (ou foi instalado para outra versão do Python que há no computador).",
  resolver: "Confira a grafia do nome. Se for um pacote de fora, instale com <code>python -m pip install nome-do-pacote</code>, usando o mesmo comando <code>python</code> com que você roda o programa. Se é um arquivo seu, confira se ele está na mesma pasta." });

E({ id: "p-recursion", cad: ["python"], lang: "python", tipo: "execucao",
  titulo: "RecursionError",
  codigo: R`def fatorial(n):
    return n * fatorial(n - 1)

print(fatorial(5))`,
  significa: "A função chamou a si mesma vezes demais (o limite padrão é por volta de 1000 chamadas). Quase sempre falta o caso base, ou ele nunca é alcançado.",
  resolver: "Acrescente o caso base antes da chamada recursiva: <code>if n &lt;= 1: return 1</code>." });

/* ============================ LÓGICA (erros sem mensagem) ============================ */

E({ id: "l-laco-infinito", cad: ["logica", "c-basico"], lang: "c", tipo: "logica",
  titulo: "Laço infinito (o programa não termina)",
  semMensagem: true, naoExecuta: true,
  codigo: R`#include <stdio.h>

int main(void) {
    int i = 1;
    while (i <= 10) {
        printf("%d\n", i);
        // esqueceu o i++
    }
    return 0;
}`,
  significa: "Não há mensagem de erro: o programa simplesmente nunca para, imprimindo sem fim ou parecendo travado. A condição do laço nunca fica falsa, porque nada dentro dele muda a variável testada.",
  resolver: "Interrompa com <strong>Ctrl+C</strong> no terminal. Depois, procure a variável da condição e confira se ela muda dentro do laço, e na direção certa (<code>i++</code> para um laço que vai até 10, não <code>i--</code>)." });

E({ id: "l-divisao-inteira", cad: ["logica", "c-basico"], lang: "c", tipo: "logica",
  titulo: "Média sem casas decimais",
  semMensagem: true,
  codigo: R`#include <stdio.h>

int main(void) {
    int soma = 17, quantidade = 2;
    double media = soma / quantidade;
    printf("%.2f\n", media);
    return 0;
}`,
  significa: "Sem mensagem de erro, mas o resultado é 8.00 em vez de 8.50. Como <code>soma</code> e <code>quantidade</code> são int, a divisão é inteira; a parte decimal some antes de o resultado ir para o double.",
  resolver: "Converta um dos lados antes de dividir: <code>(double) soma / quantidade</code>." });

E({ id: "l-acumulador-sem-zero", cad: ["logica", "c-basico"], lang: "c", tipo: "logica",
  titulo: "Soma com valor absurdo (acumulador sem valor inicial)",
  semMensagem: true, naoExecuta: true,
  codigo: R`#include <stdio.h>

int main(void) {
    int soma;               // sem valor inicial
    for (int i = 1; i <= 3; i++) {
        soma = soma + i;
    }
    printf("%d\n", soma);
    return 0;
}`,
  significa: "O resultado pode sair certo numa execução e absurdo em outra (como 32773 ou -858993454). <code>soma</code> começou com o lixo que havia naquela memória.",
  resolver: "Acumuladores começam em 0 e produtos em 1, sempre antes do laço: <code>int soma = 0;</code>. Compilar com <code>-Wall</code> costuma mostrar o aviso <em>'soma' is used uninitialized</em>." });
