# Código-fonte das aulas

As cinco páginas na raiz do repositório (`logica.html`, `c-basico.html`, `c-avancado.html`, `java.html` e `python.html`) são geradas a partir desta pasta.

## Onde fica cada coisa

| Pasta / arquivo | Conteúdo |
|---|---|
| `src/blocos/` | O conteúdo das aulas: explicações, exemplos, pegadinhas e exercícios |
| `src/extras/erros.js` | O catálogo de erros comuns de cada linguagem |
| `src/extras/glossario.js` | Os glossários |
| `src/template.html` | O layout e o comportamento da página |
| `src/temas.css` | O visual de cada aula: cores, letras e fundo combinando com a linguagem |
| `src/widgets.js` | Os experimentos interativos (bem me quer, portas do if, gavetas, endereços, pilha de pratos) |
| `src/pyrun.js` | O botão "Executar aqui" das aulas de Python |
| `tools/montar.py` | Diz quais aulas vão em cada arquivo e monta as páginas |

## Como gerar as páginas de novo

Precisa de Node.js, Python 3, gcc e Java 21 instalados.

```sh
cd fonte
node tools/rodar.js     # compila e roda todos os exemplos e soluções, guardando as saídas reais
node tools/erros.js     # provoca cada erro do catálogo e guarda a mensagem exata
python3 tools/montar.py # gera as páginas em fonte/dist/
cp dist/*.html ..       # copia para a raiz do repositório
```

O `rodar.js` mostra uma linha começando com `!!` para qualquer exemplo que não compile ou que termine com erro.
