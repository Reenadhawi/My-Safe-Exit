s=open('src/main4.js').read().replace('/*CONVERTER*/',open('/home/claude/figjs/convert2.js').read())
open('MSE-Builder-Batch4-v4.1/code.js','w').write("const DATA = "+open('b4data.json').read()+";\n"+s)
