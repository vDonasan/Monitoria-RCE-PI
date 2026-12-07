AULAS.push({
  id: "java-decisoes-lacos",
  titulo: "Decisões e laços",
  resumo: "if, else, switch, for, while e do-while em Java, com os cuidados próprios da linguagem.",
  ideia: `
<p>Decisões e laços são o que dão "inteligência" ao programa: escolher caminhos e repetir tarefas. Em Java, eles funcionam com uma regra importante: <strong>as condições precisam ser do tipo boolean</strong>, ou seja, <code>true</code> ou <code>false</code>. Não dá para usar um número no lugar.</p>
<h3>Decisões</h3>
<ul>
  <li><code>if (condição) { … }</code>: executa só se a condição for verdadeira.</li>
  <li><code>if … else</code>: dois caminhos; exatamente um executa.</li>
  <li><code>if … else if … else</code>: vários caminhos; o primeiro verdadeiro vence.</li>
  <li><code>switch</code>: compara um valor com várias opções fixas. Funciona com <code>int</code>, <code>char</code>, <code>String</code> e enums.</li>
  <li>Operador ternário: <code>condição ? valorSeVerdadeiro : valorSeFalso</code>. Útil para escolher entre dois valores numa linha só.</li>
</ul>
<h3>Operadores lógicos</h3>
<p><code>&amp;&amp;</code> (e), <code>||</code> (ou) e <code>!</code> (não). Eles param de avaliar assim que o resultado está definido: em <code>a != null &amp;&amp; a.length() &gt; 0</code>, se <code>a</code> é null, a segunda parte nem é executada. Isso evita erros.</p>
<h3>Laços</h3>
<table class="tabela">
  <thead><tr><th>Laço</th><th>Use quando</th></tr></thead>
  <tbody>
    <tr><td><code>for (int i = 0; i &lt; n; i++)</code></td><td>sabe quantas vezes vai repetir</td></tr>
    <tr><td><code>for (Tipo x : colecao)</code></td><td>quer passar por cada elemento de um array ou lista (for-each)</td></tr>
    <tr><td><code>while (condição)</code></td><td>repete enquanto algo for verdadeiro; pode não executar nenhuma vez</td></tr>
    <tr><td><code>do { … } while (condição);</code></td><td>executa pelo menos uma vez</td></tr>
  </tbody>
</table>
<p>Dentro de laços: <code>break</code> sai do laço na hora; <code>continue</code> pula para a próxima volta.</p>
<h3>Switch moderno</h3>
<p>Desde o Java 14 existe uma forma mais curta de <code>switch</code>, com setas. Ela não precisa de <code>break</code> e pode devolver um valor. Se o seu curso usa uma versão antiga do Java, use a forma clássica, com <code>case X:</code> e <code>break</code>.</p>
`,
  exemplos: [
    {
      lang: "java",
      titulo: "Classificação, switch e ternário",
      codigo: R`public class Main {
    public static void main(String[] args) {
        double imc = 27.3;

        String faixa;
        if (imc < 18.5) {
            faixa = "abaixo do peso";
        } else if (imc < 25) {
            faixa = "normal";
        } else if (imc < 30) {
            faixa = "sobrepeso";
        } else {
            faixa = "obesidade";
        }
        System.out.println("IMC " + imc + ": " + faixa);

        // switch clássico
        int mes = 2;
        switch (mes) {
            case 12:
            case 1:
            case 2:
                System.out.println("Verão");
                break;
            case 6:
            case 7:
            case 8:
                System.out.println("Inverno");
                break;
            default:
                System.out.println("Outra estação");
        }

        // switch moderno (Java 14+): devolve um valor, sem break
        String dia = "sab";
        String tipo = switch (dia) {
            case "sab", "dom" -> "fim de semana";
            default -> "dia útil";
        };
        System.out.println(dia + " é " + tipo);

        // ternário
        int idade = 16;
        System.out.println(idade >= 18 ? "Pode dirigir" : "Ainda não pode dirigir");
    }
}`,
      explica: [
        "A variável <code>faixa</code> é declarada antes do <code>if</code> e recebe valor em todos os caminhos. O compilador Java confere isso: se algum caminho deixasse a variável sem valor, o código não compilaria.",
        "No switch clássico, vários <code>case</code> seguidos sem <code>break</code> compartilham o mesmo código: 12, 1 e 2 são verão.",
        "No switch moderno, <code>case \"sab\", \"dom\" -&gt;</code> junta opções com vírgula, e o resultado vai direto para a variável <code>tipo</code>.",
        "O ternário <code>idade &gt;= 18 ? A : B</code> vale A se a condição for verdadeira e B se for falsa."
      ]
    },
    {
      lang: "java",
      titulo: "Os laços, com break e continue",
      codigo: R`public class Main {
    public static void main(String[] args) {
        // for: soma dos múltiplos de 3 até 30
        int soma = 0;
        for (int i = 3; i <= 30; i += 3) {
            soma += i;
        }
        System.out.println("Soma dos múltiplos de 3: " + soma);

        // while: quantas vezes dá para dividir por 2
        int n = 1000, divisoes = 0;
        while (n > 1) {
            n /= 2;
            divisoes++;
        }
        System.out.println("1000 dividido por 2 até chegar a 1: " + divisoes + " vezes");

        // continue pula os pares; break para no primeiro múltiplo de 7
        for (int i = 1; i <= 20; i++) {
            if (i % 2 == 0) continue;
            if (i % 7 == 0) {
                System.out.println("\nParou no " + i);
                break;
            }
            System.out.print(i + " ");
        }

        // for-each
        String[] frutas = {"maçã", "banana", "uva"};
        for (String f : frutas) {
            System.out.println(f.toUpperCase());
        }
    }
}`
    }
  ],
  pegadinhas: [
    "<code>if (x = 5)</code> não compila em Java, porque o resultado não é boolean. Bom: o compilador pega esse erro clássico. Use <code>==</code>.",
    "Comparar Strings com <code>==</code> no if. Use <code>.equals()</code>. (No <code>switch</code> com String, o Java já usa equals internamente.)",
    "Esquecer o <code>break</code> no switch clássico faz a execução continuar no próximo case.",
    "Ponto e vírgula logo depois do for ou do while: <code>for (...);</code> cria um laço vazio, e o bloco seguinte executa uma vez só.",
    "Declarar a variável do for dentro dele (<code>for (int i …)</code>) e tentar usá-la depois do laço: ela só existe ali dentro."
  ],
  lembrar: [
    "Condições em Java são sempre boolean.",
    "for para contar, for-each para percorrer, while para condição, do-while para pelo menos uma vez.",
    "break sai do laço; continue pula para a próxima volta."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Par ou ímpar, positivo ou negativo",
      enunciado: "Leia um inteiro e diga se ele é par ou ímpar e se é positivo, negativo ou zero.",
      dica: "Duas decisões independentes. Para a primeira, use o resto: n % 2 == 0.",
      lang: "java",
      teste: "-8",
      solucao: R`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Número: ");
        int n = sc.nextInt();

        String paridade = (n % 2 == 0) ? "par" : "ímpar";
        String sinal;
        if (n > 0) sinal = "positivo";
        else if (n < 0) sinal = "negativo";
        else sinal = "zero";

        System.out.println(n + " é " + paridade + " e " + sinal);
        sc.close();
    }
}`
    },
    {
      nivel: 2,
      titulo: "Jogo de adivinhação",
      enunciado: "Sorteie um número de 1 a 100 com java.util.Random e peça palpites até o usuário acertar, dizendo \"maior\" ou \"menor\". No fim, mostre o número de tentativas.",
      dica: "new Random().nextInt(100) + 1 sorteia de 1 a 100. Use do-while.",
      lang: "java",
      teste: "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n54\n55\n56\n57\n58\n59\n60\n61\n62\n63\n64\n65\n66\n67\n68\n69\n70\n71\n72\n73\n74\n75\n76\n77\n78\n79\n80\n81\n82\n83\n84\n85\n86\n87\n88\n89\n90\n91\n92\n93\n94\n95\n96\n97\n98\n99\n100",
      solucao: R`import java.util.Random;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int secreto = new Random().nextInt(100) + 1;
        int palpite, tentativas = 0;

        do {
            System.out.print("Palpite: ");
            palpite = sc.nextInt();
            tentativas++;
            if (palpite < secreto) System.out.println("É maior");
            else if (palpite > secreto) System.out.println("É menor");
        } while (palpite != secreto);

        System.out.println("Acertou em " + tentativas + " tentativas!");
        sc.close();
    }
}`
    },
    {
      nivel: 2,
      titulo: "Calculadora com switch",
      enunciado: "Leia dois números e um operador (+, -, * ou /) e mostre o resultado. Trate divisão por zero e operador inválido.",
      dica: "Leia o operador como String com sc.next() e use switch com case \"+\" etc.",
      lang: "java",
      teste: "9 / 0",
      solucao: R`import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        System.out.print("Conta (ex: 8 * 3): ");
        double a = sc.nextDouble();
        String op = sc.next();
        double b = sc.nextDouble();

        switch (op) {
            case "+": System.out.println(a + b); break;
            case "-": System.out.println(a - b); break;
            case "*": System.out.println(a * b); break;
            case "/":
                if (b == 0) System.out.println("Não dá para dividir por zero");
                else System.out.println(a / b);
                break;
            default:
                System.out.println("Operador inválido: " + op);
        }
        sc.close();
    }
}`
    },
    {
      nivel: 3,
      titulo: "Números perfeitos",
      enunciado: "Um número é perfeito se é igual à soma dos seus divisores menores que ele (6 = 1 + 2 + 3). Mostre todos os números perfeitos de 1 a 10000.",
      dica: "Dois laços: o de fora passa por cada número; o de dentro soma os divisores dele.",
      lang: "java",
      solucao: R`public class Main {
    public static void main(String[] args) {
        for (int n = 2; n <= 10000; n++) {
            int soma = 1;   // 1 divide todos
            for (int d = 2; d * d <= n; d++) {
                if (n % d == 0) {
                    soma += d;
                    if (d != n / d) soma += n / d;   // o divisor "par"
                }
            }
            if (soma == n) System.out.println(n);
        }
    }
}`
    }
  ]
});

AULAS.push({
  id: "java-strings",
  titulo: "Trabalhando com textos (String)",
  resumo: "Os métodos mais usados da classe String, comparação correta e StringBuilder.",
  ideia: `
<p>Em Java, texto é um objeto da classe <code>String</code>. Por ser um objeto, ele vem com <strong>métodos</strong>: ações que você chama com um ponto, como <code>nome.length()</code>. Esta aula reúne os que você vai usar quase todo dia.</p>
<h3>Strings são imutáveis</h3>
<p>Nenhum método altera a String original. <code>nome.toUpperCase()</code> <strong>devolve uma String nova</strong>, em maiúsculas, e deixa <code>nome</code> como estava. Para guardar o resultado, atribua: <code>nome = nome.toUpperCase();</code>.</p>
<h3>Métodos essenciais</h3>
<table class="tabela">
  <thead><tr><th>Método</th><th>Exemplo com s = "Programação"</th><th>Resultado</th></tr></thead>
  <tbody>
    <tr><td><code>length()</code></td><td><code>s.length()</code></td><td>11</td></tr>
    <tr><td><code>charAt(i)</code></td><td><code>s.charAt(0)</code></td><td>'P'</td></tr>
    <tr><td><code>substring(ini, fim)</code></td><td><code>s.substring(0, 3)</code></td><td>"Pro" (o fim não entra)</td></tr>
    <tr><td><code>indexOf(texto)</code></td><td><code>s.indexOf("gra")</code></td><td>3 (ou -1 se não achar)</td></tr>
    <tr><td><code>contains(texto)</code></td><td><code>s.contains("ama")</code></td><td>true</td></tr>
    <tr><td><code>toUpperCase()</code>, <code>toLowerCase()</code></td><td><code>s.toLowerCase()</code></td><td>"programação"</td></tr>
    <tr><td><code>trim()</code></td><td><code>"  oi  ".trim()</code></td><td>"oi"</td></tr>
    <tr><td><code>replace(a, b)</code></td><td><code>s.replace("a", "4")</code></td><td>"Progr4m4ção"</td></tr>
    <tr><td><code>split(sep)</code></td><td><code>"a,b,c".split(",")</code></td><td>array {"a", "b", "c"}</td></tr>
    <tr><td><code>equals(t)</code>, <code>equalsIgnoreCase(t)</code></td><td><code>s.equalsIgnoreCase("PROGRAMAÇÃO")</code></td><td>true</td></tr>
    <tr><td><code>compareTo(t)</code></td><td><code>"Ana".compareTo("Bia")</code></td><td>negativo (Ana vem antes)</td></tr>
  </tbody>
</table>
<h3>Juntando textos</h3>
<p>O <code>+</code> junta textos: <code>"Olá, " + nome</code>. Para formatar números, use <code>String.format("%.2f", valor)</code>. Para montar um texto grande pedaço por pedaço (por exemplo, dentro de um laço), use <code>StringBuilder</code>: ele é feito para ser alterado e é muito mais rápido que somar Strings repetidamente.</p>
`,
  exemplos: [
    {
      lang: "java",
      titulo: "Os métodos na prática",
      codigo: R`public class Main {
    public static void main(String[] args) {
        String email = "  Maria.Silva@Escola.edu.br  ";

        email = email.trim().toLowerCase();       // encadeando métodos
        System.out.println("Limpo: " + email);

        int arroba = email.indexOf("@");
        String usuario = email.substring(0, arroba);
        String dominio = email.substring(arroba + 1);
        System.out.println("Usuário: " + usuario + " | Domínio: " + dominio);

        System.out.println("É de escola? " + dominio.endsWith(".edu.br"));

        String[] partes = usuario.split("\\.");   // ponto precisa de \\ no split
        System.out.println("Primeiro nome: " + partes[0]);

        // Comparar corretamente
        String a = "java";
        String b = new String("java");
        System.out.println("a == b: " + (a == b));            // false!
        System.out.println("a.equals(b): " + a.equals(b));    // true

        // StringBuilder para montar texto em laço
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) {
            sb.append(i);
            if (i < 5) sb.append(" - ");
        }
        System.out.println(sb.toString());
        System.out.println(sb.reverse());
    }
}`,
      explica: [
        "<code>email.trim().toLowerCase()</code>: cada método devolve uma String nova, e o próximo método é chamado sobre ela. O resultado final é guardado de volta em <code>email</code>.",
        "<code>substring(0, arroba)</code> pega do início até antes do @. <code>substring(arroba + 1)</code>, com um só argumento, vai do caractere depois do @ até o fim.",
        "No <code>split</code>, o separador é uma expressão regular, em que o ponto significa \"qualquer caractere\". Por isso é preciso escrever <code>\"\\\\.\"</code> para dizer \"um ponto de verdade\".",
        "<code>a == b</code> deu false porque <code>new String</code> criou outro objeto, embora com o mesmo conteúdo. <code>equals</code> compara o conteúdo."
      ]
    }
  ],
  pegadinhas: [
    "Comparar com <code>==</code>. Às vezes até funciona, por coincidência, e isso torna o erro ainda mais traiçoeiro. Sempre <code>equals</code>.",
    "Chamar <code>s.toUpperCase();</code> sozinho e esperar que s mude. Strings são imutáveis: guarde o resultado.",
    "<code>charAt(s.length())</code> dá <code>StringIndexOutOfBoundsException</code>. O último índice é <code>length() - 1</code>.",
    "Chamar um método numa variável null: <code>String s = null; s.length();</code> dá <code>NullPointerException</code>. Para comparar com um texto fixo sem esse risco, escreva <code>\"sim\".equals(resposta)</code>."
  ],
  lembrar: [
    "Strings são imutáveis: métodos devolvem uma String nova.",
    "Comparar: equals. Ignorando maiúsculas: equalsIgnoreCase.",
    "Texto montado em laço: StringBuilder."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Contar vogais",
      enunciado: "Leia uma frase e conte quantas vogais ela tem, incluindo as acentuadas.",
      dica: "Percorra com charAt. Para testar se um caractere é vogal, use \"aeiouáéíóúâêôãõà\".indexOf(c) >= 0.",
      lang: "java",
      teste: "Programação Orientada a Objetos",
      solucao: R`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Frase: ");
        String frase = sc.nextLine().toLowerCase();

        String vogais = "aeiouáéíóúâêôãõà";
        int total = 0;
        for (int i = 0; i < frase.length(); i++) {
            if (vogais.indexOf(frase.charAt(i)) >= 0) total++;
        }
        System.out.println("Vogais: " + total);
        sc.close();
    }
}`
    },
    {
      nivel: 2,
      titulo: "Formatar nome",
      enunciado: "Leia um nome em qualquer formato (\"mARIA   dA silva\") e mostre-o com a primeira letra de cada palavra maiúscula e o resto minúsculo, com um espaço só entre as palavras.",
      dica: "trim(), depois split(\"\\\\s+\") separa por um ou mais espaços. Para cada palavra: primeira letra com toUpperCase e o resto com toLowerCase.",
      lang: "java",
      teste: "mARIA   dA silva",
      solucao: R`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nome: ");
        String[] palavras = sc.nextLine().trim().split("\\s+");

        StringBuilder sb = new StringBuilder();
        for (String p : palavras) {
            if (sb.length() > 0) sb.append(" ");
            sb.append(p.substring(0, 1).toUpperCase());
            sb.append(p.substring(1).toLowerCase());
        }
        System.out.println(sb);
        sc.close();
    }
}`
    },
    {
      nivel: 3,
      titulo: "Validar CPF (formato)",
      enunciado: "Leia um CPF no formato 000.000.000-00 e diga se o formato está certo: 14 caracteres, pontos nas posições 3 e 7, hífen na 11 e dígitos em todas as outras.",
      dica: "Confira length() == 14. Depois percorra: nas posições especiais, compare com '.' ou '-'; nas outras, use Character.isDigit.",
      lang: "java",
      teste: "123.456.789-09",
      solucao: R`import java.util.Scanner;

public class Main {

    static boolean formatoValido(String cpf) {
        if (cpf.length() != 14) return false;
        for (int i = 0; i < 14; i++) {
            char c = cpf.charAt(i);
            if (i == 3 || i == 7) {
                if (c != '.') return false;
            } else if (i == 11) {
                if (c != '-') return false;
            } else if (!Character.isDigit(c)) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("CPF: ");
        String cpf = sc.nextLine().trim();
        System.out.println(formatoValido(cpf) ? "Formato válido" : "Formato inválido");
        sc.close();
    }
}`
    }
  ]
});

AULAS.push({
  id: "java-heranca",
  titulo: "Herança e polimorfismo",
  resumo: "Criar classes a partir de outras, reaproveitando código, e tratar objetos diferentes de forma uniforme.",
  ideia: `
<p>Num sistema de uma escola há alunos e professores. Os dois têm nome, CPF e e-mail; o aluno tem matrícula e o professor tem salário. Escrever nome, CPF e e-mail duas vezes é repetição. Com <strong>herança</strong>, você cria uma classe <code>Pessoa</code> com o que é comum, e <code>Aluno</code> e <code>Professor</code> <strong>herdam</strong> tudo dela, acrescentando só o que é específico.</p>
<p>A pergunta para saber se herança faz sentido é: "<em>X é um tipo de Y?</em>". Aluno é um tipo de Pessoa: sim. Carro é um tipo de Motor: não (carro <em>tem</em> um motor, e isso é um atributo, não herança).</p>
<h3>As palavras-chave</h3>
<table class="tabela">
  <thead><tr><th>Código</th><th>Significa</th></tr></thead>
  <tbody>
    <tr><td><code>class Aluno extends Pessoa</code></td><td>Aluno herda atributos e métodos de Pessoa</td></tr>
    <tr><td><code>super(nome)</code></td><td>no construtor, chama o construtor da classe mãe. Tem que ser a primeira linha.</td></tr>
    <tr><td><code>@Override</code></td><td>indica que o método substitui um método da classe mãe. O compilador confere se o nome e os parâmetros batem.</td></tr>
    <tr><td><code>protected</code></td><td>visível na própria classe e nas filhas (e no mesmo pacote)</td></tr>
    <tr><td><code>abstract class</code></td><td>classe que serve só de modelo: não dá para fazer <code>new</code> dela</td></tr>
  </tbody>
</table>
<h3>Polimorfismo</h3>
<p>Uma variável do tipo da classe mãe pode guardar um objeto de qualquer classe filha: <code>Pessoa p = new Aluno(...)</code>. Quando você chama <code>p.apresentar()</code>, roda a versão do <strong>objeto real</strong>, a do Aluno. "Polimorfismo" quer dizer "muitas formas": o mesmo comando, <code>apresentar()</code>, faz coisas diferentes conforme o objeto.</p>
<p>Na prática, isso permite colocar alunos e professores na mesma lista e tratar todos do mesmo jeito, sem um <code>if</code> para cada tipo.</p>
<h3>toString</h3>
<p>Toda classe em Java herda, no fim das contas, de <code>Object</code>. Um dos métodos herdados é <code>toString()</code>, usado quando você imprime o objeto. Sobrescrevê-lo faz <code>System.out.println(obj)</code> mostrar algo legível em vez de <code>Aluno@1b6d3586</code>.</p>
`,
  exemplos: [
    {
      lang: "java",
      titulo: "Pessoa, Aluno e Professor",
      codigo: R`public class Main {
    public static void main(String[] args) {
        Pessoa[] pessoas = {
            new Aluno("Ana", 2025001),
            new Professor("Carlos", 8500),
            new Aluno("Bruno", 2025002)
        };

        for (Pessoa p : pessoas) {
            p.apresentar();          // cada um do seu jeito
        }

        System.out.println(pessoas[1]);   // usa o toString

        if (pessoas[0] instanceof Aluno a) {
            System.out.println("Matrícula da primeira: " + a.getMatricula());
        }
    }
}

abstract class Pessoa {
    protected String nome;

    public Pessoa(String nome) {
        this.nome = nome;
    }

    public abstract void apresentar();   // cada filha é obrigada a escrever o seu

    @Override
    public String toString() {
        return getClass().getSimpleName() + "(" + nome + ")";
    }
}

class Aluno extends Pessoa {
    private int matricula;

    public Aluno(String nome, int matricula) {
        super(nome);                     // inicializa a parte de Pessoa
        this.matricula = matricula;
    }

    public int getMatricula() { return matricula; }

    @Override
    public void apresentar() {
        System.out.println("Sou " + nome + ", aluno de matrícula " + matricula);
    }
}

class Professor extends Pessoa {
    private double salario;

    public Professor(String nome, double salario) {
        super(nome);
        this.salario = salario;
    }

    @Override
    public void apresentar() {
        System.out.println("Sou o professor " + nome);
    }
}`,
      explica: [
        "<code>Pessoa</code> é <code>abstract</code>: não existe \"uma pessoa genérica\" no sistema, só alunos e professores. O método abstrato <code>apresentar()</code> obriga cada filha a ter a sua versão.",
        "O array é do tipo <code>Pessoa[]</code>, mas guarda alunos e professores. No laço, <code>p.apresentar()</code> chama a versão certa de cada objeto: isso é polimorfismo.",
        "<code>super(nome)</code> chama o construtor de Pessoa, que guarda o nome. Só depois o construtor do Aluno cuida da matrícula.",
        "<code>nome</code> é <code>protected</code>, por isso Aluno e Professor podem usá-lo diretamente.",
        "<code>instanceof Aluno a</code> testa se o objeto é um Aluno e, se for, já cria a variável <code>a</code> do tipo Aluno (Java 16+). Só assim dá para chamar <code>getMatricula()</code>, que Pessoa não tem."
      ],
      nota: "Aqui as classes estão num arquivo só para caber no exemplo. Num projeto, cada uma iria para o seu próprio arquivo .java."
    }
  ],
  pegadinhas: [
    "Esquecer o <code>super(...)</code> quando a classe mãe não tem construtor sem parâmetros. O erro é <em>constructor Pessoa in class Pessoa cannot be applied</em>.",
    "Errar o nome ou os parâmetros ao sobrescrever (<code>apresenta()</code> em vez de <code>apresentar()</code>). Sem <code>@Override</code>, isso vira um método novo, e o polimorfismo não acontece. Com <code>@Override</code>, o compilador avisa.",
    "Usar herança só para reaproveitar código, quando a relação não é \"é um tipo de\". Isso cria hierarquias confusas. Prefira ter um objeto como atributo.",
    "Java não tem herança múltipla de classes: uma classe só pode ter um <code>extends</code>."
  ],
  lembrar: [
    "extends herda; super chama a mãe; @Override substitui um método.",
    "Polimorfismo: variável do tipo mãe, comportamento do objeto real.",
    "Pergunta-chave: X é um tipo de Y?"
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Animais",
      enunciado: "Crie a classe Animal com nome e o método emitirSom(). Crie Cachorro e Gato, que sobrescrevem emitirSom(). Ponha 3 animais num array de Animal e chame emitirSom() em todos.",
      dica: "Animal pode ser abstract, com emitirSom() abstract. Cada filha usa super(nome) no construtor.",
      lang: "java",
      solucao: R`public class Main {
    public static void main(String[] args) {
        Animal[] bichos = { new Cachorro("Rex"), new Gato("Mimi"), new Cachorro("Bob") };
        for (Animal a : bichos) a.emitirSom();
    }
}

abstract class Animal {
    protected String nome;
    public Animal(String nome) { this.nome = nome; }
    public abstract void emitirSom();
}

class Cachorro extends Animal {
    public Cachorro(String nome) { super(nome); }
    @Override
    public void emitirSom() { System.out.println(nome + ": Au au!"); }
}

class Gato extends Animal {
    public Gato(String nome) { super(nome); }
    @Override
    public void emitirSom() { System.out.println(nome + ": Miau!"); }
}`
    },
    {
      nivel: 2,
      titulo: "Folha de pagamento",
      enunciado: "Crie Funcionario (nome, salarioBase) com o método double salario(). Gerente herda de Funcionario e ganha um bônus de 20% sobre o salário base. Monte uma lista com funcionários e gerentes e mostre o total da folha.",
      dica: "Gerente sobrescreve salario() e pode reaproveitar a versão da mãe com super.salario() * 1.2.",
      lang: "java",
      solucao: R`public class Main {
    public static void main(String[] args) {
        Funcionario[] equipe = {
            new Funcionario("Ana", 3000),
            new Gerente("Bia", 6000),
            new Funcionario("Caio", 3500)
        };
        double total = 0;
        for (Funcionario f : equipe) {
            System.out.printf("%-5s R$ %.2f%n", f.getNome(), f.salario());
            total += f.salario();
        }
        System.out.printf("Total: R$ %.2f%n", total);
    }
}

class Funcionario {
    private String nome;
    protected double salarioBase;

    public Funcionario(String nome, double salarioBase) {
        this.nome = nome;
        this.salarioBase = salarioBase;
    }
    public String getNome() { return nome; }
    public double salario() { return salarioBase; }
}

class Gerente extends Funcionario {
    public Gerente(String nome, double salarioBase) { super(nome, salarioBase); }

    @Override
    public double salario() { return super.salario() * 1.2; }
}`
    },
    {
      nivel: 3,
      titulo: "Formas geométricas",
      enunciado: "Crie a classe abstrata Forma com os métodos abstratos area() e perimetro(), e as classes Retangulo, Circulo e Triangulo (equilátero, pelo lado). Mostre todas ordenadas pela área, da maior para a menor.",
      dica: "Para ordenar um array de objetos: Arrays.sort(formas, (a, b) -> Double.compare(b.area(), a.area())).",
      lang: "java",
      solucao: R`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        Forma[] formas = { new Retangulo(3, 4), new Circulo(2), new Triangulo(5) };
        Arrays.sort(formas, (a, b) -> Double.compare(b.area(), a.area()));
        for (Forma f : formas) System.out.println(f);
    }
}

abstract class Forma {
    public abstract double area();
    public abstract double perimetro();

    @Override
    public String toString() {
        return String.format("%-10s área %6.2f  perímetro %6.2f",
                getClass().getSimpleName(), area(), perimetro());
    }
}

class Retangulo extends Forma {
    private final double l, a;
    Retangulo(double l, double a) { this.l = l; this.a = a; }
    public double area() { return l * a; }
    public double perimetro() { return 2 * (l + a); }
}

class Circulo extends Forma {
    private final double r;
    Circulo(double r) { this.r = r; }
    public double area() { return Math.PI * r * r; }
    public double perimetro() { return 2 * Math.PI * r; }
}

class Triangulo extends Forma {
    private final double lado;
    Triangulo(double lado) { this.lado = lado; }
    public double area() { return Math.sqrt(3) / 4 * lado * lado; }
    public double perimetro() { return 3 * lado; }
}`
    }
  ]
});

AULAS.push({
  id: "java-arraylist",
  titulo: "ArrayList e coleções",
  resumo: "Listas que crescem sozinhas, e um primeiro contato com HashMap.",
  ideia: `
<p>Um array tem tamanho fixo: se você criou com 10 posições, são 10 para sempre. Na vida real, quase nunca sabemos quantos itens teremos: alunos se matriculam, produtos entram no carrinho. Para isso existe a <strong>ArrayList</strong>, uma lista que cresce e diminui sozinha.</p>
<h3>Criando</h3>
<p><code>ArrayList&lt;String&gt; nomes = new ArrayList&lt;&gt;();</code></p>
<p>O tipo entre <code>&lt; &gt;</code> diz o que a lista guarda. Ela só aceita objetos, não tipos primitivos: para números, use as classes "embrulho" <code>Integer</code>, <code>Double</code>, <code>Boolean</code>, <code>Character</code>. O Java converte entre <code>int</code> e <code>Integer</code> automaticamente.</p>
<h3>Métodos principais</h3>
<table class="tabela">
  <thead><tr><th>Método</th><th>Faz</th><th>Equivalente no array</th></tr></thead>
  <tbody>
    <tr><td><code>add(x)</code></td><td>adiciona no fim</td><td>(não existe)</td></tr>
    <tr><td><code>add(i, x)</code></td><td>insere na posição i, empurrando os outros</td><td>(não existe)</td></tr>
    <tr><td><code>get(i)</code></td><td>lê a posição i</td><td><code>v[i]</code></td></tr>
    <tr><td><code>set(i, x)</code></td><td>troca o valor da posição i</td><td><code>v[i] = x</code></td></tr>
    <tr><td><code>remove(i)</code> / <code>remove(obj)</code></td><td>remove pela posição ou pelo valor</td><td>(não existe)</td></tr>
    <tr><td><code>size()</code></td><td>quantidade de elementos</td><td><code>v.length</code></td></tr>
    <tr><td><code>contains(x)</code>, <code>indexOf(x)</code></td><td>procura</td><td>(laço manual)</td></tr>
    <tr><td><code>isEmpty()</code>, <code>clear()</code></td><td>está vazia? / esvazia</td><td></td></tr>
  </tbody>
</table>
<p>A classe <code>Collections</code> traz utilidades: <code>Collections.sort(lista)</code>, <code>Collections.max(lista)</code>, <code>Collections.shuffle(lista)</code>.</p>
<h3>HashMap: buscar por chave</h3>
<p>Quando você quer achar algo pelo nome, e não pela posição, use um <code>HashMap</code>. Ele guarda pares <strong>chave → valor</strong>, como uma agenda: a chave é o nome, o valor é o telefone. <code>put(chave, valor)</code> guarda, <code>get(chave)</code> busca, <code>containsKey(chave)</code> testa se existe.</p>
`,
  exemplos: [
    {
      lang: "java",
      titulo: "Lista de compras e contagem de palavras",
      codigo: R`import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> compras = new ArrayList<>();
        compras.add("arroz");
        compras.add("feijão");
        compras.add("café");
        compras.add(1, "macarrão");          // insere na posição 1
        System.out.println(compras + " (" + compras.size() + " itens)");

        compras.remove("feijão");
        compras.set(0, "arroz integral");
        Collections.sort(compras);
        System.out.println(compras);

        for (int i = 0; i < compras.size(); i++) {
            System.out.println((i + 1) + ". " + compras.get(i));
        }

        // Lista de números: Integer, não int
        ArrayList<Integer> notas = new ArrayList<>();
        notas.add(7);
        notas.add(10);
        notas.add(4);
        int soma = 0;
        for (int n : notas) soma += n;
        System.out.println("Maior: " + Collections.max(notas) + ", soma: " + soma);

        // HashMap: contar quantas vezes cada palavra aparece
        String frase = "o rato roeu a roupa do rei de roma e o rato fugiu";
        Map<String, Integer> contagem = new HashMap<>();
        for (String palavra : frase.split(" ")) {
            contagem.put(palavra, contagem.getOrDefault(palavra, 0) + 1);
        }
        System.out.println("\"rato\" aparece " + contagem.get("rato") + " vezes");
        System.out.println("\"gato\" aparece? " + contagem.containsKey("gato"));
    }
}`,
      explica: [
        "<code>System.out.println(compras)</code> mostra a lista inteira entre colchetes. Com arrays isso não funciona; com listas, sim.",
        "<code>add(1, \"macarrão\")</code> insere na posição 1 e empurra os seguintes uma casa para a frente. A lista se reorganiza sozinha.",
        "<code>ArrayList&lt;Integer&gt;</code>: no <code>add(7)</code>, o Java transforma o <code>int</code> 7 em <code>Integer</code> automaticamente. No for-each, faz o caminho inverso.",
        "<code>getOrDefault(palavra, 0)</code> devolve a contagem atual, ou 0 se a palavra ainda não estiver no mapa. Somamos 1 e guardamos de volta com <code>put</code>."
      ]
    }
  ],
  pegadinhas: [
    "<code>ArrayList&lt;int&gt;</code> não compila. Use <code>ArrayList&lt;Integer&gt;</code>.",
    "Remover elementos dentro de um for-each sobre a mesma lista gera <code>ConcurrentModificationException</code>. Use <code>lista.removeIf(x -&gt; condição)</code> ou um laço com índice, de trás para frente.",
    "Com <code>ArrayList&lt;Integer&gt;</code>, <code>remove(2)</code> remove a <strong>posição</strong> 2, não o valor 2. Para remover o valor, use <code>remove(Integer.valueOf(2))</code>.",
    "<code>get(i)</code> fora do intervalo dá <code>IndexOutOfBoundsException</code>, assim como nos arrays."
  ],
  lembrar: [
    "Tamanho variável: ArrayList. Busca por nome: HashMap.",
    "Lista de números: Integer, Double.",
    "add, get, set, remove, size."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Notas até digitar -1",
      enunciado: "Leia notas até o usuário digitar -1, guardando numa ArrayList. Mostre quantas foram, a média, a maior e a menor.",
      dica: "Collections.max e Collections.min resolvem maior e menor. Cuidado com a lista vazia.",
      lang: "java",
      teste: "8\n5.5\n9\n7\n-1",
      solucao: R`import java.util.ArrayList;
import java.util.Collections;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);
        ArrayList<Double> notas = new ArrayList<>();

        System.out.print("Nota (-1 para sair): ");
        double n = sc.nextDouble();
        while (n != -1) {
            notas.add(n);
            System.out.print("Nota (-1 para sair): ");
            n = sc.nextDouble();
        }

        if (notas.isEmpty()) {
            System.out.println("Nenhuma nota.");
        } else {
            double soma = 0;
            for (double x : notas) soma += x;
            System.out.printf("%n%d notas, média %.2f, maior %.1f, menor %.1f%n",
                    notas.size(), soma / notas.size(),
                    Collections.max(notas), Collections.min(notas));
        }
        sc.close();
    }
}`
    },
    {
      nivel: 2,
      titulo: "Remover os reprovados",
      enunciado: "Crie uma ArrayList com as notas {4.5, 8.0, 6.0, 3.0, 9.5, 5.0}. Remova todas as menores que 6 e mostre a lista que sobrou.",
      dica: "notas.removeIf(n -> n < 6) faz isso numa linha. Tente também a versão com laço de trás para frente.",
      lang: "java",
      solucao: R`import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        ArrayList<Double> notas = new ArrayList<>(List.of(4.5, 8.0, 6.0, 3.0, 9.5, 5.0));

        // Jeito 1: removeIf
        ArrayList<Double> copia = new ArrayList<>(notas);
        copia.removeIf(n -> n < 6);
        System.out.println(copia);

        // Jeito 2: laço de trás para frente
        for (int i = notas.size() - 1; i >= 0; i--) {
            if (notas.get(i) < 6) notas.remove(i);
        }
        System.out.println(notas);
    }
}

/* Por que de trás para frente? Se você remove a posição 0
   andando para a frente, todos os elementos andam uma casa
   e o laço pula o elemento seguinte. */`
    },
    {
      nivel: 3,
      titulo: "Estoque com HashMap",
      enunciado: "Crie um estoque como HashMap<String, Integer> (produto → quantidade). Faça um menu: 1) entrada de produto, 2) saída (sem deixar ficar negativo), 3) listar em ordem alfabética, 0) sair.",
      dica: "Para listar em ordem, use um TreeMap: new TreeMap<>(estoque) já vem ordenado pela chave.",
      lang: "java",
      teste: "1\ncaneta\n50\n1\nlapis\n20\n2\ncaneta\n70\n2\ncaneta\n30\n3\n0",
      solucao: R`import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<String, Integer> estoque = new HashMap<>();
        int op;

        do {
            System.out.print("\n1 Entrada | 2 Saída | 3 Listar | 0 Sair: ");
            op = sc.nextInt();
            if (op == 1 || op == 2) {
                System.out.print("Produto: ");
                String produto = sc.next();
                System.out.print("Quantidade: ");
                int qtd = sc.nextInt();
                int atual = estoque.getOrDefault(produto, 0);

                if (op == 1) {
                    estoque.put(produto, atual + qtd);
                } else if (qtd > atual) {
                    System.out.println("Só há " + atual + " em estoque.");
                } else {
                    estoque.put(produto, atual - qtd);
                }
            } else if (op == 3) {
                for (Map.Entry<String, Integer> e : new TreeMap<>(estoque).entrySet()) {
                    System.out.println(e.getKey() + ": " + e.getValue());
                }
            }
        } while (op != 0);
        sc.close();
    }
}`
    }
  ]
});

AULAS.push({
  id: "java-excecoes",
  titulo: "Tratamento de erros (exceções)",
  resumo: "try, catch e finally: como um programa reage a erros sem fechar de repente.",
  ideia: `
<p>Programas encontram problemas: o usuário digita "abc" onde se esperava um número, o arquivo não existe, alguém divide por zero. Em Java, esses problemas viram <strong>exceções</strong>: objetos que representam o erro. Se ninguém trata uma exceção, o programa para e mostra uma mensagem longa em vermelho, o <em>stack trace</em>.</p>
<h3>Lendo um stack trace</h3>
<p>Não se assuste com o tamanho. Olhe só duas coisas: a <strong>primeira linha</strong>, que diz o tipo do erro e a mensagem (por exemplo, <code>java.lang.ArithmeticException: / by zero</code>), e a primeira linha que cita <strong>o seu arquivo</strong> com um número, como <code>Main.java:12</code>. É ali que o erro aconteceu.</p>
<h3>try / catch / finally</h3>
<ul>
  <li><code>try { … }</code>: o código que pode dar erro.</li>
  <li><code>catch (TipoDeErro e) { … }</code>: o que fazer se aquele erro acontecer. Pode haver vários catch, um por tipo.</li>
  <li><code>finally { … }</code>: roda sempre, com ou sem erro. Usado para fechar recursos.</li>
</ul>
<h3>Exceções comuns</h3>
<table class="tabela">
  <thead><tr><th>Exceção</th><th>Quando acontece</th></tr></thead>
  <tbody>
    <tr><td><code>ArithmeticException</code></td><td>divisão de inteiro por zero</td></tr>
    <tr><td><code>NumberFormatException</code></td><td><code>Integer.parseInt("abc")</code></td></tr>
    <tr><td><code>InputMismatchException</code></td><td><code>sc.nextInt()</code> quando o usuário digita texto</td></tr>
    <tr><td><code>ArrayIndexOutOfBoundsException</code></td><td>índice fora do array</td></tr>
    <tr><td><code>NullPointerException</code></td><td>chamar um método numa variável que vale null</td></tr>
    <tr><td><code>IllegalArgumentException</code></td><td>um método recebeu um argumento inválido (você mesmo pode lançar)</td></tr>
  </tbody>
</table>
<h3>Lançando suas próprias exceções</h3>
<p>Com <code>throw new IllegalArgumentException("mensagem")</code>, um método avisa que recebeu algo inválido, em vez de continuar com dados errados. Quem chamou decide como reagir.</p>
<p>Algumas exceções, como as de leitura de arquivo (<code>IOException</code>), são <strong>verificadas</strong>: o compilador obriga você a tratá-las com try/catch ou a declarar <code>throws</code> no método.</p>
`,
  exemplos: [
    {
      lang: "java",
      titulo: "Lendo um número com segurança",
      entrada: "abc\n-5\n42",
      codigo: R`import java.util.Scanner;

public class Main {

    static int lerIdade(Scanner sc) {
        while (true) {
            System.out.print("Idade: ");
            String linha = sc.nextLine();
            try {
                int idade = Integer.parseInt(linha.trim());
                if (idade < 0) {
                    throw new IllegalArgumentException("idade não pode ser negativa");
                }
                return idade;
            } catch (NumberFormatException e) {
                System.out.println("\"" + linha + "\" não é um número inteiro. Tente de novo.");
            } catch (IllegalArgumentException e) {
                System.out.println("Valor inválido: " + e.getMessage());
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int idade = lerIdade(sc);
        System.out.println("Idade registrada: " + idade);

        int[] v = {1, 2, 3};
        try {
            System.out.println(v[5]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Erro: " + e.getMessage());
        } finally {
            System.out.println("O finally roda sempre.");
        }
        sc.close();
    }
}`,
      explica: [
        "Lemos a linha inteira como texto e convertemos com <code>Integer.parseInt</code>. Se o texto não for um número, a conversão lança <code>NumberFormatException</code>, que é capturada pelo primeiro catch.",
        "<code>throw new IllegalArgumentException(...)</code> lança um erro de propósito quando a idade é negativa. Ele é pego pelo segundo catch, e <code>e.getMessage()</code> devolve a mensagem que escrevemos.",
        "<code>while (true)</code> repete até um <code>return</code> sair do método, ou seja, até a idade ser válida.",
        "O bloco <code>finally</code> executa depois do try ou do catch, aconteça o que acontecer."
      ]
    }
  ],
  pegadinhas: [
    "<code>catch (Exception e) { }</code> vazio. O erro some sem deixar rastro, e você perde horas procurando. No mínimo, mostre <code>e.getMessage()</code>.",
    "Usar exceções no lugar de um <code>if</code> simples. Se dá para testar antes (<code>if (b != 0)</code>), teste.",
    "A ordem dos catch importa: o mais específico vem antes do mais genérico. <code>catch (Exception e)</code> primeiro captura tudo, e os seguintes nem compilam.",
    "Depois de um <code>nextInt()</code> que falhou, o texto inválido continua no Scanner. Se você tentar ler de novo com nextInt, falha de novo. Por isso o exemplo lê linhas inteiras."
  ],
  lembrar: [
    "try: o que pode falhar. catch: como reagir. finally: sempre roda.",
    "Stack trace: leia a primeira linha e a linha do seu arquivo.",
    "throw new IllegalArgumentException(\"…\") para recusar valores inválidos."
  ],
  exercicios: [
    {
      nivel: 1,
      titulo: "Divisão protegida",
      enunciado: "Leia dois inteiros como texto e mostre a divisão inteira do primeiro pelo segundo. Trate texto inválido e divisão por zero com mensagens claras.",
      dica: "Dois catch: NumberFormatException e ArithmeticException.",
      lang: "java",
      teste: "10\n0",
      solucao: R`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            System.out.print("Dividendo: ");
            int a = Integer.parseInt(sc.nextLine().trim());
            System.out.print("Divisor: ");
            int b = Integer.parseInt(sc.nextLine().trim());
            System.out.println("Resultado: " + (a / b));
        } catch (NumberFormatException e) {
            System.out.println("Digite apenas números inteiros.");
        } catch (ArithmeticException e) {
            System.out.println("Não é possível dividir por zero.");
        }
        sc.close();
    }
}`
    },
    {
      nivel: 2,
      titulo: "Conta que recusa saques inválidos",
      enunciado: "Crie a classe Conta com o método sacar(double valor), que lança IllegalArgumentException se o valor for negativo ou zero e IllegalStateException se não houver saldo. No main, tente três saques e trate cada erro.",
      dica: "Dentro de sacar, teste as condições e use throw. No main, cada saque fica no seu try/catch.",
      lang: "java",
      solucao: R`public class Main {
    public static void main(String[] args) {
        Conta c = new Conta(100);
        double[] saques = {30, -10, 500};

        for (double valor : saques) {
            try {
                c.sacar(valor);
                System.out.println("Saque de " + valor + " ok. Saldo: " + c.getSaldo());
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println("Saque de " + valor + " recusado: " + e.getMessage());
            }
        }
    }
}

class Conta {
    private double saldo;

    public Conta(double saldoInicial) { saldo = saldoInicial; }

    public double getSaldo() { return saldo; }

    public void sacar(double valor) {
        if (valor <= 0) throw new IllegalArgumentException("valor deve ser positivo");
        if (valor > saldo) throw new IllegalStateException("saldo insuficiente");
        saldo -= valor;
    }
}`
    },
    {
      nivel: 3,
      titulo: "Somar os números de um texto",
      enunciado: "Dado o texto \"10, 20, abc, 30, , 5.5, 40\", some apenas os inteiros válidos e mostre quais partes foram ignoradas.",
      dica: "split(\",\"), depois trim() em cada parte, e tente Integer.parseInt dentro de um try. No catch, guarde a parte numa lista de ignoradas.",
      lang: "java",
      solucao: R`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        String texto = "10, 20, abc, 30, , 5.5, 40";
        int soma = 0;
        ArrayList<String> ignoradas = new ArrayList<>();

        for (String parte : texto.split(",")) {
            String p = parte.trim();
            try {
                soma += Integer.parseInt(p);
            } catch (NumberFormatException e) {
                ignoradas.add("\"" + p + "\"");
            }
        }
        System.out.println("Soma: " + soma);
        System.out.println("Ignoradas: " + ignoradas);
    }
}`
    }
  ]
});
