AULAS.push({
  id: "java-fundamentos",
  modulo: "java",
  titulo: "Primeiros passos em Java",
  resumo: "Estrutura de um programa, tipos, String e leitura com Scanner.",
  ideia: `
<p>Se você já viu C, Java vai parecer familiar: tipos, <code>if</code>, <code>for</code> e <code>while</code> são quase iguais. A grande diferença é que <strong>tudo em Java mora dentro de uma classe</strong>, até o <code>main</code>.</p>
<table class="tabela">
  <thead><tr><th>Em C</th><th>Em Java</th></tr></thead>
  <tbody>
    <tr><td><code>printf("%d\\n", x);</code></td><td><code>System.out.println(x);</code> ou <code>System.out.printf("%d%n", x);</code></td></tr>
    <tr><td><code>scanf("%d", &amp;x);</code></td><td><code>x = sc.nextInt();</code></td></tr>
    <tr><td><code>char nome[50]</code></td><td><code>String nome</code></td></tr>
    <tr><td><code>int ok = 1;</code></td><td><code>boolean ok = true;</code></td></tr>
  </tbody>
</table>
<p><code>String</code> começa com letra maiúscula porque não é um tipo primitivo: é uma classe, e por isso tem métodos como <code>length()</code>, <code>toUpperCase()</code> e <code>equals()</code>.</p>
`,
  exemplos: [
    {
      lang: "java",
      titulo: "Lendo e mostrando dados",
      entrada: "Carla\n21",
      codigo: R`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Nome: ");
        String nome = sc.nextLine();

        System.out.print("Idade: ");
        int idade = sc.nextInt();

        boolean maior = idade >= 18;
        double altura = 1.68;

        System.out.println("Olá, " + nome + "!");
        System.out.println("Maior de idade: " + maior);
        System.out.printf("Altura: %.2f m%n", altura);
        System.out.println("Seu nome tem " + nome.length() + " letras");
        System.out.println("Em maiúsculas: " + nome.toUpperCase());

        sc.close();
    }
}`,
      nota: "O nome do arquivo precisa ser igual ao da classe pública: este código vai em Main.java."
    }
  ],
  pegadinhas: [
    "Compare textos com <code>a.equals(b)</code>, nunca com <code>a == b</code>. O <code>==</code> compara se são o mesmo objeto, não se têm o mesmo conteúdo.",
    "Depois de <code>nextInt()</code>, o Enter fica no buffer. Se o próximo for <code>nextLine()</code>, ele lê uma linha vazia. Chame um <code>sc.nextLine();</code> extra para descartar.",
    "Com o computador em português, <code>nextDouble()</code> espera vírgula: digite 1,75 e não 1.75. Ou crie o Scanner com <code>.useLocale(Locale.US)</code>.",
    "Java diferencia maiúsculas: <code>string</code> e <code>String</code> são coisas diferentes, e só a segunda existe."
  ],
  lembrar: [
    "Tudo dentro de uma classe. O programa começa em public static void main.",
    "Texto se compara com equals."
  ],
  exercicios: [
    {
      titulo: "Salário líquido",
      enunciado: "Leia o nome, as horas trabalhadas e o valor da hora. Mostre o salário bruto, o desconto de 11% e o líquido.",
      dica: "bruto = horas * valorHora; desconto = bruto * 0.11; liquido = bruto - desconto. Use printf com %.2f.",
      lang: "java",
      teste: "Davi\n160\n25.5",
      solucao: R`import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);

        System.out.print("Nome: ");
        String nome = sc.nextLine();
        System.out.print("Horas: ");
        int horas = sc.nextInt();
        System.out.print("Valor da hora: ");
        double valorHora = sc.nextDouble();

        double bruto = horas * valorHora;
        double desconto = bruto * 0.11;
        double liquido = bruto - desconto;

        System.out.printf("%n%s%n", nome);
        System.out.printf("Bruto:    R$ %9.2f%n", bruto);
        System.out.printf("Desconto: R$ %9.2f%n", desconto);
        System.out.printf("Líquido:  R$ %9.2f%n", liquido);
        sc.close();
    }
}`
    },
    {
      titulo: "Celsius para Fahrenheit e Kelvin",
      enunciado: "Leia uma temperatura em Celsius e mostre em Fahrenheit (F = C × 9/5 + 32) e Kelvin (K = C + 273.15).",
      dica: "Escreva 9.0 / 5 e não 9 / 5. Entre inteiros, 9 / 5 dá 1.",
      lang: "java",
      teste: "36.5",
      solucao: R`import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        System.out.print("Celsius: ");
        double c = sc.nextDouble();

        double f = c * 9.0 / 5 + 32;
        double k = c + 273.15;

        System.out.printf("%.1f °C = %.1f °F = %.2f K%n", c, f, k);
        sc.close();
    }
}`
    },
    {
      titulo: "Palíndromo",
      enunciado: "Leia uma palavra e diga se ela é um palíndromo, ou seja, se é igual de trás para frente, como \"arara\" e \"Radar\".",
      dica: "new StringBuilder(palavra).reverse().toString() inverte. Converta para minúsculas antes e compare com equals.",
      lang: "java",
      teste: "Radar",
      solucao: R`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Palavra: ");
        String palavra = sc.next().toLowerCase();

        String invertida = new StringBuilder(palavra).reverse().toString();

        if (palavra.equals(invertida)) {
            System.out.println(palavra + " é palíndromo");
        } else {
            System.out.println(palavra + " não é palíndromo");
        }
        sc.close();
    }
}`
    }
  ]
});
