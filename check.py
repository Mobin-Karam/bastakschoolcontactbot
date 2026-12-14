from pathlib import Path
import subprocess,re,json
root=Path(__file__).resolve().parent
files=list((root/'tgcloud').rglob('*.js'))+[root/'source/bot.js']
for p in files:
    subprocess.run(['node','--check',str(p)],check=True)
html=(root/'web/index.html').read_text()
for s in re.findall(r'<script type="module">(.*?)</script>',html,re.S):
    subprocess.run(['node','--input-type=module','--check'],input=s,text=True,check=True)
for p in (root/'web').glob('*.js'):
    subprocess.run(['node','--check',str(p)],check=True)
assert json.loads((root/'tgcloud.jsonc').read_text())['static']['source']=='web'
assert re.search(r'const OWNER_ID = (\d+)',(root/'source/bot.js').read_text())[1]==re.search(r'const OWNER=(\d+)',(root/'tgcloud/endpoints/game.js').read_text())[1]
print('Syntax, static config and owner consistency checks passed.')
