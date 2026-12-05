// Builds a structural model of the current Figma content (from the approved builders' DATA) for the Batch 6 mock.
const fs=require('fs');
function loadData(f){const src=fs.readFileSync(f,'utf8');let i=src.indexOf('const DATA = ')+13;return eval('('+src.slice(i,src.indexOf(';\n',i))+')');}
const txtOf=n=>(n.text?n.text.map(r=>r.t).join(''):(n.c||[]).map(txtOf).join(' ')).replace(/\s+/g,' ').trim();
function nm(n){if(n.nm)return n.nm;if(n.field)return 'Field · '+n.field;if(n.inputId)return 'Input · '+n.inputId.replace(/^in-/,'');if(n.role==='status')return 'Banner';if(n.role==='alert')return 'Field Error';if(n.tag==='button')return '↪ '+(n.label||txtOf(n).slice(0,32)||'Button');return n.label||n.tag||'div';}
function walk(n,acc){ if(typeof n==='string') n=JSON.parse(n);
  if(n.inst){acc.push({t:'I',x:n.x,y:n.y,w:n.w,h:n.h,set:n.inst,props:n.props||{},bind:n.bind||{},vis:n.vis||null,nm:n.nm||null});return acc;}
  const name=nm(n); const hot=/^(↪ |Input · )/.test(name);
  const node={t:hot?'B':'N',n:name,vis:n.vis||null,x:n.x,y:n.y,w:n.w,h:n.h,c:[]}; acc.push(node);
  for(const k of (n.c||[])) walk(k,node.c);
  if (n.text) node.c.push({t:'T',ch:n.text.map(r=>r.t).join(''),x:n.x,y:n.y,w:n.w,h:n.h});
  return acc;}
const M={frames:{},sets:{}};
const addV=(set,name,spec)=>{(M.sets[set]=M.sets[set]||{})[name]=walk(spec,[]);};
const B1=loadData('../mb1/MSE-Builder-Batch1-v1.2/code.js');
for(const it of B1){ if(it.kind==='frame') M.frames[it.name]={plain:walk(it.spec,[])}; else addV('MSE / Screen / '+it.set,it.name,it.spec); }
const B1F={'Create Account':['03','signupState'],'Log In':['04','loginState'],'Reset Password':['05','resetState'],'Set Up Your Home':['06','setupState'],'Create Home':['07','createHomeState'],'Join Existing Home':['09','joinHomeState'],'Join as Guest':['10','guestScanState']};
for(const L of ['EN','AR'])for(const [t,[num,v]] of Object.entries(B1F))M.frames[L+' / '+num+' '+t]={set:'MSE / Screen / '+L+' / '+t,bind:{state:v}};
for(const f of ['../b2/MSE-Builder-Batch2-v2.3','../b3/MSE-Builder-Batch3-v3.1','../b4/MSE-Builder-Batch4-v4.1','../b5/MSE-Builder-Batch5-v5.0']){
  const D=loadData(f+'/code.js');
  for(const it of [...D.parts,...D.states]) addV(it.set,it.name,it.spec);
  for(const s of D.screens) M.frames[s.L+' / '+s.num+' '+s.title]={set:s.set,bind:typeof s.bind==='string'?JSON.parse(s.bind.replace(/'/g,'"')):s.bind,mode:s.mode,header:s.header||null,props:s.props||null};
}
fs.writeFileSync('model.json',JSON.stringify(M));
console.log('frames',Object.keys(M.frames).length,'sets',Object.keys(M.sets).length,'variants',Object.values(M.sets).reduce((a,s)=>a+Object.keys(s).length,0));
