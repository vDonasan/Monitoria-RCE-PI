"""Testa os experimentos e o Python na página, servindo Prism e Pyodide localmente."""
import pathlib
from playwright.sync_api import sync_playwright

raiz = pathlib.Path(__file__).resolve().parent
nm = raiz / "node_modules"
TIPOS = {".js": "application/javascript", ".wasm": "application/wasm", ".json": "application/json", ".zip": "application/zip", ".mjs": "application/javascript"}

def rota(route):
    u = route.request.url
    if "/pyodide/" in u:
        nome = u.split("/full/")[1]
        arq = nm / "pyodide" / nome
        if arq.exists():
            return route.fulfill(path=str(arq), content_type=TIPOS.get(arq.suffix, "application/octet-stream"),
                                 headers={"Access-Control-Allow-Origin": "*"})
        return route.fulfill(status=404, body="")
    if "prism" in u:
        nome = u.split("/1.29.0/")[1]
        nome = "prism.js" if nome == "prism.min.js" else nome
        return route.fulfill(path=str(nm / "prismjs" / nome), content_type="application/javascript")
    return route.abort()

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1360, "height": 1800})
    ctx.route("https://**/*", rota)
    msgs = []
    pg = ctx.new_page()
    pg.on("console", lambda m: msgs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: msgs.append(str(e)))
    dist = raiz.parent / "dist"

    # 1. bem me quer em Python
    pg.goto((dist / "python.html").as_uri() + "#python-lacos")
    pg.wait_for_timeout(400)
    lab = pg.locator(".lab").first
    lab.locator("button[data-p='1']").click()
    for _ in range(3):
        lab.locator(".b-passo").click()
    pg.wait_for_timeout(700)
    lab.scroll_into_view_if_needed()
    lab.screenshot(path=str(raiz / "lab1.png"))
    print("saida bmq:", repr(lab.locator(".lab-saida").inner_text()))
    lab.locator(".b-todas").evaluate("b => { window.matchMedia = () => ({matches: true}); b.click(); }")
    print("msg final:", lab.locator(".lab-msg").inner_text())

    # 2. Python na página: exemplo com input()
    pg.goto((dist / "python.html").as_uri() + "#python-lacos")
    pg.wait_for_timeout(300)
    bt = pg.locator(".exemplo .botao.rodar").nth(1)
    bt.scroll_into_view_if_needed()
    bt.click()
    ex = pg.locator(".executor").first
    ex.locator(".ex-status").filter(has_text="Terminou").or_(ex.locator(".ex-status").filter(has_text="erro")).wait_for(timeout=120000)
    print("runner saida:\n" + ex.locator(".ex-saida").inner_text())
    # erro de propósito
    ed = pg.locator("textarea.editor").first
    ed.fill("nomes = ['Ana']\nprint(nomes[3])")
    ex.locator(".b-rodar").click()
    ex.locator(".ex-status").filter(has_text="erro").wait_for(timeout=60000)
    print("runner erro:\n" + ex.locator(".ex-saida").inner_text())
    ex.scroll_into_view_if_needed()
    pg.locator(".exemplo").nth(1).screenshot(path=str(raiz / "lab2.png"))

    # 3. portas em C e gavetas em C
    pg.goto((dist / "c-basico.html").as_uri() + "#c-decisoes")
    pg.wait_for_timeout(300)
    lab = pg.locator(".lab").first
    lab.locator(".fronteiras button[data-v='71']").click()
    lab.screenshot(path=str(raiz / "lab3.png"))
    pg.goto((dist / "c-basico.html").as_uri() + "#c-vetores")
    pg.wait_for_timeout(300)
    lab = pg.locator(".lab").first
    lab.locator(".indices button[data-i='5']").click()
    print("gaveta 5 em C:", lab.locator(".lab-saida").inner_text())
    # 4. ponteiros e pratos
    pg.goto((dist / "c-avancado.html").as_uri() + "#c-ponteiros")
    pg.wait_for_timeout(300)
    lab = pg.locator(".lab").first
    lab.locator(".cod-bt").nth(0).click(); lab.locator(".cod-bt").nth(3).click(); lab.locator(".cod-bt").nth(1).click()
    lab.screenshot(path=str(raiz / "lab4.png"))
    pg.goto((dist / "c-basico.html").as_uri() + "#c-recursao")
    pg.wait_for_timeout(300)
    lab = pg.locator(".lab").first
    for _ in range(5): lab.locator(".b-prox").click()
    lab.screenshot(path=str(raiz / "lab5.png"))
    # 5. portugol
    pg.goto((dist / "logica.html").as_uri() + "#logica-repeticao")
    pg.wait_for_timeout(300)
    lab = pg.locator(".lab").first
    for _ in range(2): lab.locator(".b-passo").click()
    print("portugol linha 1:", lab.locator(".ln").first.inner_text())
    print("erros console:", msgs)
    b.close()
