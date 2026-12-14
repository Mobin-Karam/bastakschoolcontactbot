from pathlib import Path
root=Path(__file__).resolve().parent
s=(root/'source/bot.js').read_text()
for name,fn in [('message','message'),('callback_query','callback')]:
    (root/'tgcloud/handlers'/f'{name}.js').write_text(s+f'\nexport default async function(input,ctx){{await {fn}(input);}}\n')
(root/'tgcloud/tasks').mkdir(exist_ok=True)
(root/'tgcloud/tasks/broadcast.js').write_text(s+'\nexport default async function(input,ctx){await broadcastWorker(input);}\n')
