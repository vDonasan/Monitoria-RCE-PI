AULAS.push({
  id: "java-classes",
  modulo: "java",
  titulo: "Classes e objetos",
  resumo: "Criar seus próprios tipos com dados e comportamento juntos.",
  ideia: `
<p>Uma <strong>classe</strong> é a planta de uma casa. Um <strong>objeto</strong> é uma casa construída a partir dela. Com uma planta você constrói várias casas, cada uma com sua cor e seus moradores.</p>
<ul>
  <li><strong>Atributos</strong> são os dados que cada objeto guarda, como <code>saldo</code> e <code>titular</code>.</li>
  <li><strong>Métodos</strong> são o que o objeto sabe fazer, como <code>depositar()</code>.</li>
  <li>O <strong>construtor</strong> roda uma vez, no <code>new</code>, e prepara o objeto.</li>
  <li><code>this</code> quer dizer "o objeto atual". <code>this.saldo</code> é o saldo desta conta.</li>
</ul>
<p>Atributos ficam <code>private</code>: ninguém de fora mexe direto no saldo. Para alterar, só pelos métodos, que podem verificar se a operação faz sentido. Isso se chama <strong>encapsulamento</strong>.</p>
`,
  exemplos: [
    {
      lang: "java",
      titulo: "Uma conta bancária",
      codigo: R`public class Main {
    public static void main(String[] args) {
        ContaBancaria c1 = new ContaBancaria("Ana", 1001);
        ContaBancaria c2 = new ContaBancaria("Bruno", 1002);

        c1.depositar(1500);
        c1.depositar(-50);              // ignorado: valor inválido
        boolean ok = c1.sacar(200);
        System.out.println("Saque de 200: " + (ok ? "feito" : "recusado"));

        ok = c2.sacar(100);             // c2 está com saldo 0
        System.out.println("Saque de 100: " + (ok ? "feito" : "recusado"));

        c1.extrato();
        c2.extrato();
    }
}

class ContaBancaria {
    private String titular;
    private int numero;
    private double saldo;

    public ContaBancaria(String titular, int numero) {
        this.titular = titular;
        this.numero = numero;
        this.saldo = 0;
    }

    public void depositar(double valor) {
        if (valor > 0) saldo += valor;
    }

    public boolean sacar(double valor) {
        if (valor > 0 && valor <= saldo) {
            saldo -= valor;
            return true;
        }
        return false;
    }

    public double getSaldo() {
        return saldo;
    }

    public void extrato() {
        System.out.printf("Conta %d | %s | R$ %.2f%n", numero, titular, saldo);
    }
}`,
      nota: "Aqui as duas classes estão no mesmo arquivo para facilitar. Num projeto, ContaBancaria iria para ContaBancaria.java."
    }
  ],
  pegadinhas: [
    "Esquecer o <code>this</code> quando o parâmetro tem o mesmo nome do atributo: <code>titular = titular;</code> atribui o parâmetro a ele mesmo e o atributo fica null.",
    "Declarar <code>ContaBancaria c;</code> não cria a conta. Sem <code>new</code>, chamar um método dá <code>NullPointerException</code>.",
    "Os métodos de objeto não levam <code>static</code>. Com static, o método pertence à classe e não enxerga os atributos de cada objeto."
  ],
  lembrar: [
    "Classe é o molde, objeto é a peça feita com new.",
    "Atributos private, acesso por métodos que validam."
  ],
  exercicios: [
    {
      titulo: "Produto com estoque",
      enunciado: "Crie a classe Produto com nome, preço e estoque. O método boolean vender(int qtd) só vende se qtd for positiva e houver estoque suficiente.",
      dica: "Valide as duas coisas: qtd &gt; 0 e qtd &lt;= estoque. Sem a primeira, vender(-5) aumentaria o estoque.",
      lang: "java",
      solucao: R`public class Main {
    public static void main(String[] args) {
        Produto p = new Produto("Caderno", 18.90, 10);
        System.out.println(p.vender(3));    // true
        System.out.println(p.vender(-5));   // false
        System.out.println(p.vender(20));   // false
        System.out.println("Restam " + p.getEstoque());
    }
}

class Produto {
    private String nome;
    private double preco;
    private int estoque;

    public Produto(String nome, double preco, int estoque) {
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    public boolean vender(int qtd) {
        if (qtd > 0 && qtd <= estoque) {
            estoque -= qtd;
            return true;
        }
        return false;
    }

    public String getNome()  { return nome; }
    public double getPreco() { return preco; }
    public int getEstoque()  { return estoque; }
}`
    },
    {
      titulo: "Retângulo",
      enunciado: "Crie Retangulo com largura e altura e os métodos area(), perimetro() e ehQuadrado().",
      dica: "Cada método é uma linha só com return.",
      lang: "java",
      solucao: R`public class Main {
    public static void main(String[] args) {
        Retangulo r = new Retangulo(4, 3);
        System.out.println("Área: " + r.area());
        System.out.println("Perímetro: " + r.perimetro());
        System.out.println("Quadrado? " + r.ehQuadrado());
    }
}

class Retangulo {
    private double largura, altura;

    public Retangulo(double largura, double altura) {
        this.largura = largura;
        this.altura = altura;
    }

    public double area()       { return largura * altura; }
    public double perimetro()  { return 2 * (largura + altura); }
    public boolean ehQuadrado() { return largura == altura; }
}`
    },
    {
      titulo: "O produto mais caro",
      enunciado: "Monte um array com 4 objetos Produto e escreva um método estático que devolve o mais caro.",
      dica: "Comece supondo que o primeiro é o mais caro e compare com os outros usando getPreco().",
      lang: "java",
      solucao: R`public class Main {

    static Produto maisCaro(Produto[] produtos) {
        Produto maior = produtos[0];
        for (Produto p : produtos) {
            if (p.getPreco() > maior.getPreco()) maior = p;
        }
        return maior;
    }

    public static void main(String[] args) {
        Produto[] loja = {
            new Produto("Caneta", 3.50),
            new Produto("Mochila", 129.90),
            new Produto("Caderno", 18.90),
            new Produto("Estojo", 24.00)
        };
        Produto p = maisCaro(loja);
        System.out.printf("Mais caro: %s (R$ %.2f)%n", p.getNome(), p.getPreco());
    }
}

class Produto {
    private String nome;
    private double preco;

    public Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    public String getNome()  { return nome; }
    public double getPreco() { return preco; }
}`
    }
  ]
});
