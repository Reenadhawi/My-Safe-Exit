import os, shutil
os.makedirs('MSE-Final-Patch-v6.4', exist_ok=True)
s = open('src/main6.js').read()
open('MSE-Final-Patch-v6.4/code.js', 'w').write("const DATA = " + open('b6data.json').read() + ";\n" + s)
