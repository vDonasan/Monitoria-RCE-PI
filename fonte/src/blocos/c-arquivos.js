AULAS.push({
  id: "c-arquivos",
  modulo: "c-avancado",
  titulo: "Arquivos",
  resumo: "Guardar dados no disco para que existam depois que o programa fecha.",
  ideia: `
<p>Tudo o que fica em variáveis some quando o programa termina. Para guardar de verdade, você escreve num arquivo.</p>
<p>O roteiro é sempre o mesmo, como usar um caderno: <strong>abrir</strong>, <strong>ler ou escrever</strong>, <strong>fechar</strong>.</p>
<table class="tabela">
  <thead><tr><th>Modo do fopen</th><th>Faz</th></tr></thead>
  <tbody>
    <tr><td><code>"r"</code></td><td>lê. O arquivo precisa existir.</td></tr>
    <tr><td><code>"w"</code></td><td>escreve. Cria o arquivo ou apaga o que havia.</td></tr>
    <tr><td><code>"a"</code></td><td>acrescenta no final, sem apagar.</td></tr>
    <tr><td><code>"rb"</code>, <code>"wb"</code></td><td>o mesmo, para arquivos binários.</td></tr>
  </tbody>
</table>
<p><code>fprintf</code> e <code>fscanf</code> funcionam como printf e scanf, só que com um arquivo como primeiro argumento.</p>
`,
  exemplos: [
    {
      lang: "c",
      titulo: "Escrever e depois ler",
      codigo: R`#include <stdio.h>

int main(void) {
    // 1. Escrever
    FILE *arq = fopen("notas.txt", "w");
    if (arq == NULL) {
        perror("Erro ao criar notas.txt");
        return 1;
    }
    fprintf(arq, "Ana 9.5\n");
    fprintf(arq, "Bruno 7.0\n");
    fprintf(arq, "Carla 8.2\n");
    fclose(arq);

    // 2. Ler de volta
    arq = fopen("notas.txt", "r");
    if (arq == NULL) {
        perror("Erro ao abrir notas.txt");
        return 1;
    }
    char nome[50];
    double nota;
    // fscanf devolve quantos itens leu; 2 = linha completa
    while (fscanf(arq, "%49s %lf", nome, &nota) == 2) {
        printf("%-6s %4.1f\n", nome, nota);
    }
    fclose(arq);
    return 0;
}`
    }
  ],
  pegadinhas: [
    "fopen devolve NULL quando falha (arquivo inexistente, pasta sem permissão). Teste sempre antes de usar.",
    "O modo \"w\" apaga o conteúdo anterior sem perguntar. Para adicionar, use \"a\".",
    "Não use <code>while (!feof(arq))</code> para ler. Ele faz uma volta a mais e repete a última linha. Teste o retorno do fscanf ou do fgets.",
    "Esquecer fclose pode deixar dados sem gravar."
  ],
  lembrar: [
    "Abrir, conferir NULL, usar, fechar.",
    "Ler linha a linha: <code>while (fgets(linha, sizeof linha, arq) != NULL)</code>."
  ],
  exercicios: [
    {
      titulo: "Agenda em arquivo",
      enunciado: "Leia N contatos (nome e telefone) e salve em agenda.txt. Depois reabra o arquivo e mostre todos.",
      dica: "Primeiro fopen com \"w\" e fprintf no laço. Feche. Depois fopen com \"r\" e fscanf num while.",
      lang: "c",
      teste: "2\nAna 99999-0001\nBia 98888-1234",
      solucao: R`#include <stdio.h>

int main(void) {
    int n;
    char nome[50], tel[20];

    FILE *arq = fopen("agenda.txt", "w");
    if (arq == NULL) { perror("agenda.txt"); return 1; }

    printf("Quantos contatos? ");
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%49s %19s", nome, tel);
        fprintf(arq, "%s %s\n", nome, tel);
    }
    fclose(arq);

    arq = fopen("agenda.txt", "r");
    if (arq == NULL) { perror("agenda.txt"); return 1; }
    printf("\nAgenda:\n");
    while (fscanf(arq, "%49s %19s", nome, tel) == 2) {
        printf("  %-10s %s\n", nome, tel);
    }
    fclose(arq);
    return 0;
}`
    },
    {
      titulo: "Contar linhas e palavras",
      enunciado: "Crie um arquivo texto com algumas frases (pode ser pelo próprio programa) e conte quantas linhas e quantas palavras ele tem.",
      dica: "fgets lê uma linha. strtok(linha, \" \\t\\n\") separa as palavras. Inclua &lt;string.h&gt;.",
      lang: "c",
      solucao: R`#include <stdio.h>
#include <string.h>

int main(void) {
    FILE *arq = fopen("texto.txt", "w");
    if (arq == NULL) { perror("texto.txt"); return 1; }
    fprintf(arq, "Programar é treinar.\nUm pouco por dia\nvale mais que tudo na véspera.\n");
    fclose(arq);

    arq = fopen("texto.txt", "r");
    if (arq == NULL) { perror("texto.txt"); return 1; }

    char linha[256];
    int linhas = 0, palavras = 0;
    while (fgets(linha, sizeof linha, arq) != NULL) {
        linhas++;
        for (char *t = strtok(linha, " \t\n"); t != NULL; t = strtok(NULL, " \t\n")) {
            palavras++;
        }
    }
    fclose(arq);
    printf("%d linhas, %d palavras\n", linhas, palavras);
    return 0;
}`
    }
  ]
});
