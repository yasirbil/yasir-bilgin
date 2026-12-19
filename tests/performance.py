"""Local Lighthouse comparison of the checkout and a fixed pre-optimization revision."""
import json, os, subprocess, tempfile, threading, gzip
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial

pages = ['index.html','life/family/family-therapy.html','spirit/spiritual-therapy/spiritual-guidance.html']
baseline='847a34dc0961dae345941cd1d4b37c4fcf1f7ac5'
out=Path('performance-results')
out.mkdir(exist_ok=True)

class Static(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def end_headers(self):
        self.send_header('Content-Security-Policy',"default-src 'self' data: blob: 'unsafe-inline' 'unsafe-eval'")
        super().end_headers()

with tempfile.TemporaryDirectory() as folder:
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Static,directory=folder))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}'
    for rev,label in [(baseline,'before'),('HEAD','after')]:
        subprocess.run(['git','archive','--format=tar','-o',folder+'/snapshot.tar',rev,'--',
                        *pages,'assets','nav.js','sw.js','sitemap.xml','404.html'],check=True)
        subprocess.run(['tar','xf','snapshot.tar'],cwd=folder,check=True)
        for name in [*pages,'nav.js']:
            p=Path(folder,name)
            p.write_text(p.read_text().replace('https://yasirbilgin.com',origin))
        for name in pages:
            report=out/(label+'-'+Path(name).stem+'.json')
            subprocess.run(['lighthouse',origin+'/'+name,'--quiet','--only-categories=performance',
                            '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage',
                            '--output=json','--output-path='+str(report)],check=True,timeout=120)
            data=json.loads(report.read_text())
            print('BENCH',label,name,round(100*data['categories']['performance']['score']),
                  {k:round(data['audits'][k]['numericValue'],3) for k in
                   ['first-contentful-paint','largest-contentful-paint','cumulative-layout-shift','total-blocking-time','dom-size']
                   if data['audits'].get(k,{}).get('numericValue') is not None},
                  'gzip',len(gzip.compress(Path(folder,name).read_bytes())),flush=True)
    server.shutdown()
