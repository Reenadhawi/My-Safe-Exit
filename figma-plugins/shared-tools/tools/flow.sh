#!/bin/bash
# usage: flow.sh <artboard file> '<steps json>'
python3 -I -c "
import json,sys
p='/home/claude/testproj/project/canvas.json'; c=json.load(open(p)); c['launch']={'view':'focused','file':sys.argv[1]}; json.dump(c,open(p,'w'),ensure_ascii=False)" "$1"
cd /tmp && /usr/bin/python3 -I /home/claude/tools/look.py /home/claude/testproj/project "$2" 2>/dev/null | python3 -c "import json,sys; d=json.load(sys.stdin); print(d['out']); print('\n'.join(x for x in d['log'] if not x.startswith(('clicked','shot','key'))) or 'all steps ok'); print([e for e in d['errors'] if 'TUNNEL' not in e and '404' not in e])"
/usr/bin/python3 -I /home/claude/tools/sheet.py $(ls -td /opt/frame-emulator/run/look-* | head -1) 6
