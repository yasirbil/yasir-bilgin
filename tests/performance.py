"""Local Lighthouse comparison of the checkout and a fixed pre-optimization revision."""
import io, json, subprocess, tempfile, threading, gzip
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial

pages = ['index.html','faith/quran-and-hadith/kuran-ilimleri-atlasi.html','life/family/family-therapy.html','spirit/spiritual-therapy/spiritual-guidance.html', 'arts/aesthetics/home-design-philosophies.html', 'atlas/big-questions/nursi-big-questions.html', 'civilization/civilizations/atlas-of-melody-muslim-world.html', 'tech/ai-and-mlops/ai-field-guide.html']
baseline='6a45b703be7d81291ba5aca6605edbe5d3e12e87'
out=Path('performance-results')
out.mkdir(exist_ok=True)

class Static(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def send_head(self):
        path=Path(self.translate_path(self.path))
        if path.suffix in {'.html','.css','.js','.json','.xml','.svg'} and path.is_file() and 'gzip' in self.headers.get('Accept-Encoding',''):
            payload=gzip.compress(path.read_bytes(),compresslevel=6)
            self.send_response(200)
            self.send_header('Content-Type',self.guess_type(str(path)))
            self.send_header('Content-Encoding','gzip')
            self.send_header('Content-Length',str(len(payload)))
            self.send_header('Vary','Accept-Encoding')
            self.end_headers()
            return io.BytesIO(payload)
        return super().send_head()
    def end_headers(self):
        self.send_header('Content-Security-Policy',"default-src 'self' data: blob: 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com")
        super().end_headers()

for rev,label in [(baseline,'before'),('HEAD','after')]:
  with tempfile.TemporaryDirectory() as folder:
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Static,directory=folder))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}'
    subprocess.run(['git','archive','--format=tar','-o',folder+'/snapshot.tar',rev,'--',
                    *pages,'assets','nav.js','sw.js','sitemap.xml','404.html'],check=True)
    subprocess.run(['tar','xf','snapshot.tar'],cwd=folder,check=True)
    for name in [*pages,'nav.js']:
        p=Path(folder,name)
        p.write_text(p.read_text().replace('https://yasirbilgin.com',origin))
    for name in pages:
        report=out/(label+'-'+Path(name).stem+'.json')
        subprocess.run(['lighthouse',origin+'/'+name,'--quiet','--only-categories=performance,accessibility',
                        '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage',
                        '--output=json','--output-path='+str(report)],check=True,timeout=120)
        data=json.loads(report.read_text())
        print('BENCH',label,name,round(100*data['categories']['performance']['score']),
              'accessibility',round(100*data['categories']['accessibility']['score']),
              {k:round(data['audits'][k]['numericValue'],3) for k in
               ['first-contentful-paint','largest-contentful-paint','cumulative-layout-shift','total-blocking-time','dom-size']
               if data['audits'].get(k,{}).get('numericValue') is not None},
              'gzip',len(gzip.compress(Path(folder,name).read_bytes(),compresslevel=6)),flush=True)
        print('A11Y',label,name,{a['id']:len(a.get('details',{}).get('items',[]))
             for ref in data['categories']['accessibility']['auditRefs']
             if (a:=data['audits'][ref['id']]).get('score') is not None and a['score']<1},flush=True)
    server.shutdown()
    server.server_close()
