s=open('src/main5.js').read().replace('/*CONVERTER*/',open('/home/claude/figjs/convert2.js').read())
open('MSE-Builder-Batch5-v5.0/code.js','w').write("const DATA = "+open('b5data.json').read()+";\n"+s)
