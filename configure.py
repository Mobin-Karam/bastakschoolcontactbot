import re, sys
from pathlib import Path
root=Path(__file__).resolve().parent
if len(sys.argv)!=2 or not re.fullmatch(r'https://app[0-9]+\.tgcloud\.ai/?',sys.argv[1]):
    sys.exit('Usage: python3 configure.py https://app123.tgcloud.ai/ (use the actual URL printed by push)')
p=root/'source/bot.js'; s=p.read_text(); s,n=re.subn(r"const MINI_APP_URL = '[^']*';", "const MINI_APP_URL = '"+sys.argv[1].rstrip('/')+"/';",s,count=1)
if n!=1: sys.exit('MINI_APP_URL not found')
p.write_text(s); print('Mini App URL configured. Run npm run deploy.')
