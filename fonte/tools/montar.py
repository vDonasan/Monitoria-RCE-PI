"""Gera um arquivo HTML independente para cada aula (caderno)."""
import json, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
aulas = {a["id"]: a for a in json.loads((raiz / "dist/aulas.json").read_text())}
tpl = (raiz / "src/template.html").read_text()
tpl = tpl.replace("/*WIDGETS*/", (raiz / "src/widgets.js").read_text()).replace("/*PYRUN*/", (raiz / "src/pyrun.js").read_text())

tpl = tpl.replace("/*TEMAS*/", (raiz / "src/temas.css").read_text())
FONTES = {
    "logica": "family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=JetBrains+Mono:wght@400;600",
    "c": "family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans+Condensed:wght@600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,600;0,700;1,400",
    "java": "family=Archivo:wght@600;800&family=JetBrains+Mono:wght@400;600&family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400",
    "python": "family=Fira+Code:wght@400;600&family=Lexend:wght@400;600;700",
}
FONTE_DE = {"logica": "logica", "c-basico": "c", "c-avancado": "c", "java": "java", "python": "python"}
ASSINATURA = {"logica": "início … fimalgoritmo", "c-basico": "int main(void)", "c-avancado": "int *p = &amp;x;",
              "java": "public class Aula", "python": "&gt;&gt;&gt; import aula"}

LINGUA = {"logica": "pseudo", "c-basico": "c", "c-avancado": "c", "java": "java", "python": "python"}
LABS = {
    "logica-decisoes": ["portas"], "logica-repeticao": ["bemmequer"],
    "c-decisoes": ["portas"], "c-lacos": ["bemmequer"], "c-vetores": ["gavetas"], "c-recursao": ["pratos"],
    "c-revisao-recursao": ["pratos"], "c-ponteiros": ["enderecos"],
    "java-decisoes-lacos": ["portas", "bemmequer"], "java-metodos-arrays": ["gavetas"],
    "python-basico": ["portas"], "python-lacos": ["bemmequer"], "python-colecoes": ["gavetas"],
}

RODAR_C = """
<p>Para programar em C você precisa de um <strong>compilador</strong>. O mais usado é o gcc.</p>
<ul>
  <li><strong>Windows:</strong> instale uma IDE que já vem com o gcc, como o Code::Blocks (versão \"mingw-setup\") ou o Dev-C++. Crie um arquivo, cole o código e use o botão de compilar e executar.</li>
  <li><strong>Linux:</strong> o gcc normalmente já está instalado (ou instale com <code>sudo apt install gcc</code>).</li>
  <li><strong>macOS:</strong> rode <code>xcode-select --install</code> no Terminal.</li>
  <li><strong>Sem instalar nada:</strong> sites como o OnlineGDB permitem compilar e rodar C no navegador.</li>
</ul>
<p>No terminal, salve o código como <code>programa.c</code> e rode:</p>
<table class="tabela"><tbody>
  <tr><td><code>gcc -Wall programa.c -o programa -lm</code></td><td>compila (o <code>-Wall</code> mostra avisos úteis; o <code>-lm</code> é para a math.h)</td></tr>
  <tr><td><code>./programa</code> (Linux e macOS) ou <code>programa</code> (Windows)</td><td>executa</td></tr>
</tbody></table>
<p>Se acentos aparecerem estranhos no terminal do Windows, rode <code>chcp 65001</code> antes de executar o programa.</p>
"""

COMO = {
    "logica": """
<p>Os algoritmos em <strong>Portugol</strong> podem ser executados no <strong>VisuAlg</strong> ou no <strong>Portugol Studio</strong>, programas gratuitos feitos para ensino. Copie o algoritmo, cole no programa e execute. Há também a versão no navegador do Portugol Webstudio.</p>
<p>Os exemplos em <strong>C</strong> mostram como o mesmo raciocínio vira código numa linguagem de verdade.</p>""" + RODAR_C,
    "c-basico": RODAR_C,
    "c-avancado": RODAR_C,
    "java": """
<p>Você precisa do <strong>JDK</strong> (Java Development Kit), versão 17 ou mais nova. Baixe o \"Temurin\" no site adoptium.net. Para escrever o código, as opções mais comuns são IntelliJ IDEA Community, VS Code (com o pacote de extensões Java) e Eclipse; todas têm um botão de executar.</p>
<p>No terminal, salve o código como <code>Main.java</code> (o nome do arquivo precisa ser igual ao da classe pública) e rode:</p>
<table class="tabela"><tbody>
  <tr><td><code>java Main.java</code></td><td>compila e executa de uma vez (Java 11 ou mais novo)</td></tr>
  <tr><td><code>javac Main.java</code> e depois <code>java Main</code></td><td>o jeito clássico, em dois passos</td></tr>
</tbody></table>
<p>Sem instalar nada: sites como o OnlineGDB também rodam Java no navegador.</p>
<p>Atenção: se o seu computador estiver configurado em português, o <code>Scanner</code> espera números decimais com vírgula (1,75). Alguns exemplos usam <code>.useLocale(Locale.US)</code> para aceitar ponto.</p>""",
    "python": """
<p>Baixe o Python 3 em python.org. No Windows, marque a opção <strong>Add Python to PATH</strong> durante a instalação. Para escrever o código, o VS Code com a extensão Python é uma ótima escolha; o próprio Python vem com um editor simples, o IDLE.</p>
<p>Salve o código como <code>programa.py</code> e rode no terminal:</p>
<table class="tabela"><tbody>
  <tr><td><code>python programa.py</code> (Windows) ou <code>python3 programa.py</code> (Linux e macOS)</td><td>executa</td></tr>
  <tr><td><code>python</code> sozinho</td><td>abre o modo interativo, ótimo para testar uma linha de cada vez</td></tr>
</tbody></table>
<p>Sem instalar nada: sites como o OnlineGDB, o Replit e o Google Colab rodam Python no navegador.</p>""",
}

CADERNOS = [
    dict(id="logica", arquivo="logica.html", nome="Lógica de programação", nivel="Iniciante",
         descricao="Aprenda a pensar como o computador antes de escrever código: algoritmos, variáveis, operadores, decisões, repetições, teste de mesa e fluxograma. Os algoritmos aparecem em Portugol e em C.",
         aulas=["logica-algoritmos", "logica-variaveis", "logica-operadores", "logica-decisoes",
                "logica-repeticao", "logica-teste-de-mesa", "logica-fluxograma"]),
    dict(id="c-basico", arquivo="c-basico.html", nome="C básico", nivel="Iniciante",
         descricao="Do primeiro programa até funções e recursão: compilar, variáveis, operadores, entrada e saída, decisões, laços, vetores, textos, funções e recursão.",
         aulas=["c-primeiro-programa", "c-variaveis", "c-operadores", "c-entrada-saida", "c-decisoes",
                "c-lacos", "c-vetores", "c-strings", "c-funcoes", "c-recursao"]),
    dict(id="c-avancado", arquivo="c-avancado.html", nome="C avançado", nivel="Intermediário",
         descricao="A parte do C que mexe direto com a memória. Começa relembrando recursão e segue por ponteiros, structs, memória dinâmica, lista ligada e arquivos de texto e binários.",
         aulas=["c-revisao-recursao", "c-ponteiros", "c-ponteiros-vetores", "c-structs", "c-memoria",
                "c-lista-ligada", "c-arquivos", "c-arquivos-binarios"]),
    dict(id="java", arquivo="java.html", nome="Java", nivel="Iniciante a intermediário",
         descricao="Do primeiro programa à orientação a objetos: tipos e Scanner, decisões e laços, textos, métodos e arrays, classes, herança e polimorfismo, ArrayList e tratamento de erros.",
         aulas=["java-fundamentos", "java-decisoes-lacos", "java-strings", "java-metodos-arrays",
                "java-classes", "java-heranca", "java-arraylist", "java-excecoes"]),
    dict(id="python", arquivo="python.html", nome="Python", nivel="Iniciante a intermediário",
         descricao="A linguagem com menos cerimônia: variáveis e entrada, textos, laços, listas e dicionários, funções, erros e exceções, arquivos TXT, JSON e CSV, classes e módulos.",
         aulas=["python-basico", "python-strings", "python-lacos", "python-colecoes", "python-funcoes",
                "python-excecoes", "python-arquivos", "python-classes", "python-modulos"]),
]

import subprocess
glos = json.loads(subprocess.run(["node", "-e",
    "const vm=require('vm');const c={};vm.createContext(c);"
    "vm.runInContext(require('fs').readFileSync('src/extras/glossario.js','utf8')+';this.G=GLOSSARIO;',c);"
    "process.stdout.write(JSON.stringify(c.G))"], cwd=raiz, capture_output=True, text=True, check=True).stdout)
erros = json.loads((raiz / "dist/erros.json").read_text())

LER_C = """
<p>O gcc mostra cada problema assim: <code>programa.c:5:20: error: …</code>. Os números são a <strong>linha</strong> e a <strong>coluna</strong>. Embaixo, ele repete a linha do código e marca o ponto com <code>^</code>.</p>
<ul>
  <li><strong>error</strong> impede a compilação. <strong>warning</strong> (aviso) deixa compilar, mas quase sempre aponta um erro de verdade: trate os dois.</li>
  <li><strong>Corrija só o primeiro erro e compile de novo.</strong> Um único erro costuma provocar vários outros em cascata, que somem sozinhos.</li>
  <li>Se a linha indicada parece certa, olhe a <strong>linha anterior</strong>: faltas de <code>;</code> e de <code>}</code> só são percebidas depois.</li>
  <li>Mensagens com <em>undefined reference</em> e <em>collect2</em> vêm do ligador, a última etapa: o código compilou, mas faltou encontrar alguma função.</li>
  <li>Erros na execução, como <em>Segmentation fault</em>, não dizem a linha. Para descobrir, compile com <code>-g -fsanitize=address</code> (Linux e macOS) e rode de novo.</li>
</ul>"""
LER = {
    "logica": LER_C.replace("<p>O gcc", "<p>Nesta aula os algoritmos aparecem em Portugol e em C. Os erros abaixo são os do C, os mais comuns para quem está começando, mais três erros de lógica que não geram mensagem nenhuma.</p>\n<p>O gcc"),
    "c-basico": LER_C, "c-avancado": LER_C,
    "java": """
<p>Há dois momentos em que o Java reclama:</p>
<ul>
  <li><strong>Na compilação</strong> (javac): <code>Main.java:4: error: …</code>. O número é a <strong>linha</strong>; embaixo vem a linha de código com um <code>^</code> no ponto exato. No fim, o total: <code>1 error</code>. Corrija o primeiro e compile de novo.</li>
  <li><strong>Na execução</strong>: <code>Exception in thread "main" java.lang.AlgumaCoisaException: detalhe</code>, seguido de várias linhas começando com <code>at</code> (o <em>stack trace</em>). Ignore as linhas de <code>java.base</code> e procure a primeira que cita <strong>o seu arquivo</strong>, como <code>at Main.main(Main.java:7)</code>: é ali o problema.</li>
</ul>
<p>O nome da exceção já diz muito: <em>NullPointer</em> (algo valia null), <em>IndexOutOfBounds</em> (posição que não existe), <em>NumberFormat</em> (texto que não é número), <em>Arithmetic</em> (conta impossível).</p>""",
    "python": """
<p>O Python mostra um <strong>Traceback</strong>. Leia de <strong>baixo para cima</strong>:</p>
<ul>
  <li>A <strong>última linha</strong> diz o tipo do erro e o detalhe: <code>NameError: name 'totla' is not defined</code>.</li>
  <li>Logo acima vêm o arquivo e a <strong>linha</strong> (<code>File "programa.py", line 2</code>), a linha de código e os sinais <code>^</code> ou <code>~</code> marcando a parte exata.</li>
  <li>Se o erro aconteceu dentro de uma função, há várias entradas <code>File …</code>: a última é onde quebrou; as de cima mostram o caminho de chamadas até lá.</li>
</ul>
<p><strong>SyntaxError</strong> e <strong>IndentationError</strong> aparecem antes de o programa começar: o código está escrito de um jeito que o Python não entende. Os outros aparecem durante a execução, e as linhas anteriores ao erro já rodaram.</p>""",
}
FERRAMENTAS = {"logica": "gcc 13", "c-basico": "gcc 13", "c-avancado": "gcc 13, no Linux", "java": "Java 21", "python": "Python 3.13"}

usadas = [i for c in CADERNOS for i in c["aulas"]]
assert sorted(usadas) == sorted(aulas), set(aulas) ^ set(usadas)

for c in CADERNOS:
    lista = [dict(aulas[i], labs=LABS.get(i, [])) for i in c["aulas"]]
    pagina = dict(id=c["id"], nome=c["nome"], nivel=c["nivel"], descricao=c["descricao"], comoRodar=COMO[c["id"]],
                  lerErro=LER[c["id"]], ferramentas=FERRAMENTAS[c["id"]], lingua=LINGUA[c["id"]])
    ordem_tipo = {"compilacao": 0, "aviso": 1, "execucao": 2, "logica": 3}
    meus_erros = sorted([e for e in erros if c["id"] in e["cad"]], key=lambda e: ordem_tipo[e["tipo"]])
    js = lambda x: json.dumps(x, ensure_ascii=False).replace("</", "<\\/")
    dados = (f"const AULAS = {js(lista)};\nconst PAGINA = {js(pagina)};\n"
             f"const ERROS = {js(meus_erros)};\nconst GLOSSARIO = {js(glos[c['id']])};\n")
    html = (tpl.replace("/*TITULO*/", c["nome"]).replace("/*DADOS*/", dados)
              .replace("/*TEMA*/", "tema-" + c["id"]).replace("/*FONTES*/", FONTES[FONTE_DE[c["id"]]])
              .replace("/*ASSINATURA*/", ASSINATURA[c["id"]]))
    (raiz / "dist" / c["arquivo"]).write_text(html)
    nex = sum(len(a["exercicios"]) for a in lista)
    print(f'{c["arquivo"]:16} {len(lista):2} aulas {nex:3} exercícios {len(meus_erros):3} erros {len(glos[c["id"]]):3} termos {len(html)//1024:4} KB')
