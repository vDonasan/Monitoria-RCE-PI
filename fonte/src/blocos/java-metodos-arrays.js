AULAS.push({
  id: "java-metodos-arrays",
  modulo: "java",
  titulo: "Métodos e arrays",
  resumo: "Organizar o código em métodos e guardar vários valores num array.",
  ideia: `
<p>Em Java, função se chama <strong>método</strong>. Por enquanto, todos os seus métodos levam <code>public static</code> na frente: isso permite chamá-los direto do <code>main</code>, sem criar objetos. Na próxima aula você vai ver quando tirar o <code>static</code>.</p>
<p>Um <strong>array</strong> é uma fileira de caixas do mesmo tipo, numeradas a partir de 0. Diferente de C, o array em Java sabe o próprio tamanho: <code>notas.length</code>.</p>
<p>Para percorrer, há duas formas:</p>
<ul>
  <li><code>for (int i = 0; i &lt; v.length; i++)</code> quando você precisa da posição <code>i</code>.</li>
  <li><code>for (int x : v)</code>, o for-each, quando só precisa de cada valor. Lê-se "para cada x em v".</li>
</ul>
`,
  exemplos: [
    {
      lang: "java",
      titulo: "Métodos que trabalham com arrays",
      codigo: R`public class Main {

    static double media(double[] valores) {
        double soma = 0;
        for (double v : valores) {
            soma += v;
        }
        return soma / valores.length;
    }

    static String situacao(double media) {
        if (media >= 7) return "Aprovado";
        if (media >= 5) return "Recuperação";
        return "Reprovado";
    }

    static int posicaoDoMaior(double[] valores) {
        int pos = 0;
        for (int i = 1; i < valores.length; i++) {
            if (valores[i] > valores[pos]) pos = i;
        }
        return pos;
    }

    public static void main(String[] args) {
        double[] notas = {6.5, 8.0, 4.5, 9.5, 7.0};

        double m = media(notas);
        System.out.printf("Média: %.2f (%s)%n", m, situacao(m));

        int p = posicaoDoMaior(notas);
        System.out.println("Maior nota: " + notas[p] + " na prova " + (p + 1));

        String[] dias = new String[3];   // array vazio de tamanho 3
        dias[0] = "seg";
        dias[1] = "ter";
        dias[2] = "qua";
        System.out.println(String.join(", ", dias));
    }
}`
    }
  ],
  pegadinhas: [
    "Acessar <code>v[v.length]</code> dá <code>ArrayIndexOutOfBoundsException</code>. O último índice é <code>v.length - 1</code>.",
    "<code>System.out.println(v)</code> mostra algo como <code>[I@1b6d3586</code>, não os valores. Use <code>Arrays.toString(v)</code>.",
    "O tamanho do array é fixo depois de criado. Para uma lista que cresce, use <code>ArrayList</code>."
  ],
  lembrar: [
    "Índices vão de 0 a length - 1.",
    "Método pequeno, nome claro, uma tarefa."
  ],
  exercicios: [
    {
      titulo: "Tabuada em método",
      enunciado: "Crie static void tabuada(int n) que mostra a tabuada de n de 1 a 10. Chame para 3 e 7.",
      dica: "Um for de 1 a 10 com System.out.printf(\"%d x %2d = %3d%n\", n, i, n * i).",
      lang: "java",
      solucao: R`public class Main {

    static void tabuada(int n) {
        System.out.println("Tabuada do " + n);
        for (int i = 1; i <= 10; i++) {
            System.out.printf("%d x %2d = %3d%n", n, i, n * i);
        }
        System.out.println();
    }

    public static void main(String[] args) {
        tabuada(3);
        tabuada(7);
    }
}`
    },
    {
      titulo: "Primos até 100",
      enunciado: "Crie static boolean ehPrimo(int n). No main, mostre todos os primos de 2 a 100 na mesma linha.",
      dica: "Igual à versão em C, mas devolvendo true e false.",
      lang: "java",
      solucao: R`public class Main {

    static boolean ehPrimo(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        for (int n = 2; n <= 100; n++) {
            if (ehPrimo(n)) System.out.print(n + " ");
        }
        System.out.println();
    }
}`
    },
    {
      titulo: "Contar acima da média",
      enunciado: "Dado o array {12, 7, 19, 3, 15, 8}, calcule a média e conte quantos valores estão acima dela.",
      dica: "Dois laços: o primeiro soma tudo para a média, o segundo conta. Não dá para contar antes de saber a média.",
      lang: "java",
      solucao: R`public class Main {
    public static void main(String[] args) {
        int[] v = {12, 7, 19, 3, 15, 8};

        int soma = 0;
        for (int x : v) soma += x;
        double media = (double) soma / v.length;

        int acima = 0;
        for (int x : v) {
            if (x > media) acima++;
        }
        System.out.printf("Média %.2f, %d valores acima%n", media, acima);
    }
}`
    }
  ]
});
