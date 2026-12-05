s=open('src/main3.js').read().replace('/*CONVERTER*/',open('/home/claude/figjs/convert2.js').read())
open('MSE-Builder-Batch3-v3.1/code.js','w').write("const DATA = "+open('b3data.json').read()+";\n"+s)
