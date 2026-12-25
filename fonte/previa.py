"""Prévia local com o jogo e o app de estudo no mesmo endereço, como no site.
python previa.py [pasta do app]  ->  http://localhost:8802/plantao-24h/plantao-24h.html"""
import http.server
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
JOGO = os.path.dirname(AQUI)
APP = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(os.path.dirname(JOGO), 'app-pcpe')


class Pedido(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        for pre, pasta in (('/plantao-24h/', JOGO), ('/pcpe-estudo/', APP)):
            if p.startswith(pre):
                self.directory = pasta
                return super().translate_path('/' + p[len(pre):])
        self.directory = os.path.join(JOGO, 'nada')
        return super().translate_path(p)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *a):
        pass


http.server.ThreadingHTTPServer(('127.0.0.1', 8802), Pedido).serve_forever()
