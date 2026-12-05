import base64,os
s=open('src/main.js').read().replace('/*CONVERTER*/',open('/home/claude/figjs/convert2.js').read())
A="/home/claude/src/My Safe Exit — Complete Application Source (v1795771064-56b2)/assets/"
b=lambda f: base64.b64encode(open(A+f,'rb').read()).decode()
open('MSE-Builder-Batch1-v1.2/code.js','w').write("const DATA = "+open('/home/claude/b1/all.json').read()+";\nconst LOGO_FULL_B64 = '"+b('logo-full.png')+"';\nconst LOGO_SYMBOL_B64 = '"+b('logo-symbol-app-icon.png')+"';\n"+s)
