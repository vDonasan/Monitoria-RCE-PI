"""Roda um programa num terminal falso, digitando a entrada linha a linha.
Devolve JSON com segmentos [["out", texto], ["in", texto], ...] na ordem real.
Uso: transcrito.py <dir> <entrada> <cmd...>"""
import json, os, pty, select, sys, termios, time

pasta, entrada, cmd = sys.argv[1], sys.argv[2], sys.argv[3:]
linhas = entrada.split("\n") if entrada else []

pid, fd = pty.fork()
if pid == 0:
    os.chdir(pasta)
    attrs = termios.tcgetattr(0)
    attrs[3] &= ~termios.ECHO          # sem eco: a entrada é registrada à parte
    termios.tcsetattr(0, termios.TCSANOW, attrs)
    os.execvp(cmd[0], cmd)

segs = []
def add(tipo, txt):
    if not txt:
        return
    if segs and segs[-1][0] == tipo:
        segs[-1][1] += txt
    else:
        segs.append([tipo, txt])

def ler(quieto, inicial=0.0):
    """Lê até ficar `quieto` segundos sem nada novo. Devolve False se o programa acabou."""
    buf = b""
    inicio = time.time()
    ultimo = time.time()
    while True:
        espera = max(quieto, inicial - (time.time() - inicio))
        r, _, _ = select.select([fd], [], [], 0.05)
        if r:
            try:
                d = os.read(fd, 4096)
            except OSError:
                add("out", buf.decode("utf-8", "replace"))
                return False
            if not d:
                add("out", buf.decode("utf-8", "replace"))
                return False
            buf += d
            ultimo = time.time()
        elif time.time() - ultimo > espera:
            add("out", buf.decode("utf-8", "replace"))
            return True

java = cmd[0] == "java"
vivo = ler(0.4, 4.0 if java else 0.3)
for ln in linhas:
    if not vivo:
        break
    os.write(fd, (ln + "\n").encode())
    add("in", ln + "\n")
    vivo = ler(0.4)
while vivo:
    vivo = ler(1.0)
os.waitpid(pid, 0)
for s in segs:
    s[1] = s[1].replace("\r\n", "\n")
print(json.dumps(segs, ensure_ascii=False))
