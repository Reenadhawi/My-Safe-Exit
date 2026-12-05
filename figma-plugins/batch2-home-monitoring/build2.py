s=open('src/main2.js').read().replace('/*CONVERTER*/',open('/home/claude/figjs/convert2.js').read())
open('MSE-Builder-Batch2-v2.3/code.js','w').write("const DATA = "+open('b2data.json').read()+";\n"+s)
