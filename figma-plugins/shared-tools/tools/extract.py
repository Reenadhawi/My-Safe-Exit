import json, os, re, subprocess, sys, tempfile, traceback
from playwright.sync_api import sync_playwright, TimeoutError as WaitTimeout
COMMAND="/usr/local/bin/frame-emulator"; SHELL_DIR="/opt/frame-emulator/sets/192c161a6444163ca9335e3705416975e2153e2d004ef5af43c9f053b93d5bb9/shell"
RUNTIME_DIR="/opt/frame-emulator/sets/192c161a6444163ca9335e3705416975e2153e2d004ef5af43c9f053b93d5bb9/runtime"; WORK_DIR="/opt/frame-emulator/run"
TYPE_FILES="/opt/frame-emulator/run/type-ezceferp"; PROJECT=sys.argv[1]; STEPS=json.loads(sys.argv[2])
os.environ.setdefault("NO_PROXY","127.0.0.1,localhost"); os.environ.pop("NODE_OPTIONS",None)
out=tempfile.mkdtemp(prefix="look-",dir=WORK_DIR)
serve=subprocess.Popen([COMMAND,"serve",TYPE_FILES,"--shell-dir",SHELL_DIR,"--runtime-dir",RUNTIME_DIR,"--contract","0.2.47","--caps-from-meta","--project",PROJECT],stdout=subprocess.PIPE,text=True)
log=[]
try:
    ready=json.loads(serve.stdout.readline())
    with sync_playwright() as pw:
        b=pw.chromium.connect_over_cdp(ready["cdp"]); page=b.contexts[0].new_page(); page.set_viewport_size({"width":1200,"height":1000})
        errs=[]
        page.on("pageerror",lambda e: errs.append("uncaught: "+str(e)[:300]))
        page.on("console",lambda m: m.type=="error" and "Content-Security" not in m.text and errs.append(m.text[:300]))
        page.goto(ready["shellUrl"]); page.wait_for_timeout(9000)
        def frames(): return [f for f in page.frames]
        def stage():
            for f in page.frames:
                try:
                    if f.locator('button[aria-label="Simulation X: close app"], section').count()>0 and f.locator('button:visible').count()>0: return [f]+f.child_frames
                except Exception: pass
            return page.frames
        def find(sel):
            for f in stage():
                try:
                    loc=f.locator(sel)
                    if loc.count()>0 and loc.first.is_visible(): return loc.first
                except Exception: pass
            return None
        n=0
        for st in STEPS:
            kind,arg=st[0],st[1]
            if kind=="shot":
                n+=1; page.screenshot(path=f"{out}/{n:02d}-{arg}.png"); log.append(f"shot {n:02d}-{arg}")
            elif kind=="wait": page.wait_for_timeout(arg)
            elif kind=="click":
                loc=find(arg)
                if loc is None: log.append("NOT FOUND: "+arg)
                else:
                    try:
                        if loc.evaluate("e=>e.tagName")=="INPUT": loc.evaluate("e=>e.focus()")
                        else: loc.evaluate("e=>e.click()")
                        log.append("clicked "+arg)
                    except Exception as e: log.append(f"click failed {arg}: {type(e).__name__}")
                page.wait_for_timeout(700)
            elif kind=="rawclick":
                loc=find(arg); loc.click(timeout=4000); log.append("rawclick")
            elif kind=="key":
                fl=find("section button, section"); 
                if fl: fl.evaluate("e=>{(e.closest('[tabindex]')||e).focus()}")
                page.keyboard.press(arg); log.append("key "+arg); page.wait_for_timeout(700)
            elif kind=="txt":
                for f in stage():
                    try:
                        r=f.evaluate("()=>{const e=document.querySelector('.mse-root'); return e? e.innerText.replace(/\\s+/g,' ').slice(0,260):null}")
                        if r: log.append('TXT['+arg+'] '+r); break
                    except Exception: pass
            elif kind=="arkey":
                if len(st)>3: loc=find(st[3]); loc.evaluate("e=>e.focus()")
                else:
                    fl=find("section button, section")
                    if fl: fl.evaluate("e=>{(e.closest('[tabindex]')||e).focus()}")
                cdp=page.context.new_cdp_session(page)
                for typ in ("keyDown","keyUp"):
                    cdp.send("Input.dispatchKeyEvent",{"type":typ,"key":arg,"code":st[2],"text":arg if typ=="keyDown" else "","windowsVirtualKeyCode":ord(st[2][-1])})
                log.append("ak"); page.wait_for_timeout(900)
            elif kind=="stagekey":
                loc=find(arg); loc.evaluate("e=>e.focus()"); page.keyboard.press(st[2]); log.append("sk"); page.wait_for_timeout(700)
            elif kind=="active":
                for f in stage():
                    try: log.append("ACTIVE "+f.evaluate("()=>document.activeElement? document.activeElement.outerHTML.slice(0,90):'none'"))
                    except Exception as e: log.append("err")
            elif kind=="eval":
                for f in stage():
                    try:
                        r=f.evaluate(arg)
                        if r is not None: log.append("EVAL "+str(r)[:300]); break
                    except Exception as e: pass
                page.wait_for_timeout(500)
            elif kind=="expect":
                txt=None
                for f in stage():
                    try:
                        txt=f.evaluate("()=>{const e=document.querySelector('.mse-root'); return e? e.innerText.replace(/\\s+/g,' '):null}")
                        if txt: break
                    except Exception: pass
                want=st[2]; neg=len(st)>3 and st[3]=='absent'
                ok=(txt is not None) and ((want in txt) != neg)
                log.append(("PASS " if ok else "FAIL ")+arg+(" | "+(txt or '')[:220] if not ok else ''))
            elif kind=="probe":
                for i,f in enumerate(page.frames):
                    try:
                        loc=f.locator(arg); c=loc.count()
                        if c: log.append(f"frame{i} {f.url[:40]} count={c} box={loc.first.bounding_box()} vis={loc.first.is_visible()} inStage={f in stage()}")
                    except Exception as e: log.append(f"frame{i} err {type(e).__name__}")
            elif kind=="fill":
                loc=find(arg)
                if loc is None: log.append("NOT FOUND: "+arg)
                else: loc.fill(st[2]); log.append("filled "+arg); page.wait_for_timeout(150)
            elif kind=="labels":
                for f in stage():
                    try: log.append(str(f.evaluate("()=>[...document.querySelectorAll('button')].map(b=>(b.getAttribute('aria-label')||b.innerText||'').slice(0,30))")))
                    except Exception: pass
            elif kind=="hit":
                loc=find(arg)
                if loc: log.append("hit: "+loc.evaluate("e=>{const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return (h?h.outerHTML.slice(0,260):'none')+' | same='+(h===e||e.contains(h))}"))
            elif kind=="jsclick":
                loc=find(arg); loc.evaluate("e=>e.click()") if loc else log.append("NOT FOUND "+arg); log.append("jsclick "+arg); page.wait_for_timeout(700)
            elif kind=="dump":
                for f in stage():
                    try:
                        r=f.evaluate("()=>{const s=[...document.querySelectorAll('svg')].find(x=>x.getAttribute('viewBox')=='-52 42 1090 784'); return s? s.outerHTML:null}")
                        if r: open(st[2],'w').write(r); log.append("DUMP "+arg+" "+str(len(r))); break
                    except Exception as e: pass
            elif kind=="dumpjs":
                for f in stage():
                    try:
                        r=f.evaluate(arg)
                        if r: open(st[2],'w').write(r); log.append("DUMPJS "+str(len(r))); break
                    except Exception as e: pass
            elif kind=="frames":
                log.append(str([ (f.name, f.url[:90]) for f in page.frames]))
            elif kind=="text":
                loc=find(arg); log.append(("FOUND " if loc else "MISSING ")+arg)
        print(json.dumps({"out":out,"log":log,"errors":errs[:20]},ensure_ascii=False,indent=1))
except Exception:
    print(traceback.format_exc()[-2000:])
finally:
    serve.terminate(); serve.wait(timeout=10)
