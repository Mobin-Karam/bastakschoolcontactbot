from pathlib import Path
import hashlib,re
w=Path(__file__).resolve().parent/'web'
a=w/'assets';a.mkdir(exist_ok=True)
for p in a.glob('*.generated.*'):p.unlink()
def emit(name,content,ext):
    h=hashlib.sha256(content).hexdigest()[:16];p=a/f'{name}.{h}.generated.{ext}';p.write_bytes(content);return p.name
api=emit('api',(w/'api.js').read_bytes(),'js')
app=emit('app',(w/'app.js').read_text().replace('./api.js','./'+api).encode(),'js')
css=emit('style',(w/'style.css').read_bytes(),'css')
p=w/'index.html';s=p.read_text();s=re.sub(r'href="\./(?:style.css|assets/style\.[^"]+)"',f'href="./assets/{css}"',s);s=re.sub(r'src="\./(?:app.js|assets/app\.[^"]+)"',f'src="./assets/{app}"',s);p.write_text(s)
