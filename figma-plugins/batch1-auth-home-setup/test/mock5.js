const fs=require('fs');
let idc=100;
function mk(type,props={}){const pd={},spd={},insts=[];const n={id:'9:'+(idc++),type,name:type,children:[],width:100,height:100,x:0,y:0,parent:null,fills:[],
 appendChild(c){if(c.parent)c.parent.children.splice(c.parent.children.indexOf(c),1);c.parent=n;n.children.push(c)},
 insertChild(i,c){if(c.parent)c.parent.children.splice(c.parent.children.indexOf(c),1);c.parent=n;n.children.splice(i,0,c)},
 remove(){if(n.parent)n.parent.children.splice(n.parent.children.indexOf(n),1);n.parent=null;n.removed=true;n.children.slice().forEach(c=>c.removed=true)},
 findAll(f){const o=[];const w=x=>{for(const k of x.children){if(f(k))o.push(k);w(k)}};w(n);return o},
 findOne(f){return n.findAll(f)[0]||null},
 getPluginData(k){return pd[global.__pid+k]||''},setPluginData(k,v){pd[global.__pid+k]=v},getSharedPluginData(ns,k){return spd[k]||''},setSharedPluginData(ns,k,v){spd[k]=v},
 resize(w,h){n.width=w;n.height=h},resizeWithoutConstraints(w,h){n.width=w;n.height=h},
 setBoundVariable(){},setProperties(p){n.props=p},setTextStyleIdAsync:async()=>{},setRangeTextStyleIdAsync:async()=>{},setRangeFills(){},
 createInstance(){const i=mk('INSTANCE');insts.push(i);return i},getInstancesAsync:async()=>insts.filter(i=>!i.removed&&attached(i)),characters:'',...props};
 if(type==='TEXT'){Object.defineProperty(n,'textAutoResize',{get(){return n._tar||'NONE'},set(v){n._tar=v}})}
 return n}
function attached(x){while(x){if(x.removed)return false;if(x.type==='PAGE')return true;x=x.parent}return false}
const page=mk('PAGE',{id:'30:2',name:'Final Graduation Prototype'});
const scr=mk('SECTION',{name:'Batch 1 · Auth & Home Setup'}),cmp=mk('SECTION',{name:'Components · Screen States · Batch 1'});
page.appendChild(scr);page.appendChild(cmp);
const fpSec=mk('SECTION',{name:'Components · Floor Plan'});page.appendChild(fpSec);const fpSet=mk('COMPONENT_SET',{name:'MSE / Floor Plan'});fpSec.appendChild(fpSet);for(const v of ['lang=en, view=route','lang=en, view=select','lang=en, view=view']){const c=mk('COMPONENT',{name:v});fpSet.appendChild(c)}Object.defineProperty(fpSet,'defaultVariant',{get(){return fpSet.children[0]}});
for(const nm of ['EN / 00 Device Home','EN / 01 Splash','EN / 02 Welcome','EN / 08 Home Ready','EN / 11 Guest Joined','AR / 00 Device Home','AR / 01 Splash']){const f=mk('FRAME',{name:nm});scr.appendChild(f);if(/Device/.test(nm)){const b=mk('FRAME',{layoutPositioning:'ABSOLUTE',width:370});f.appendChild(b)}}
const logos={'34:619':mk('COMPONENT',{id:'34:619'}),'34:620':mk('COMPONENT',{id:'34:620'})};
const vars={};['isFire','scenario','role','room','pendingRoom','offline','online','account','home','primaryHome','visiting','guestExpired','loggedIn'].forEach(n=>vars[n]={id:'V:'+n,name:n,setValueForMode(){} ,valuesByMode:{m:{}}});
const col={name:'MSE / Prototype State',modes:[{modeId:'m'}],get variableIds(){return Object.values(vars).map(v=>v.id)}};
const sd={};
const colorColl={id:'colC',name:'MSE / Color',__alpha:true,modes:[{modeId:'m'}]};
const colorVarsList=[['white',1,1,1],['ink',16/255,32/255,24/255],['green',11/255,90/255,30/255]].map(([n,r,g,b])=>({id:'VC:'+n,name:'MSE / Color / '+n,variableCollectionId:'colC',valuesByMode:{m:{r,g,b,a:1}}}));
global.__html__='';page.children;
global.figma={fileKey:process.env.FK==='UNDEF'?undefined:(process.env.FK||'3mBBe4ypBor3526W3hEiIU'),
 root:{getSharedPluginDataKeys:()=>Object.keys(sd).filter(k=>sd[k]),setSharedPluginData:(ns,k,v)=>{sd[k]=v},getPluginData:()=>'',setPluginData(){}},
 getNodeByIdAsync:async id=>id==='30:2'?page:logos[id]||null,setCurrentPageAsync:async()=>{},
 currentPage:page,createFrame:()=>{const n=mk('FRAME');page.appendChild(n);return n},createText:()=>{const n=mk('TEXT');page.appendChild(n);if(global.__tf&&++global.__tc===(+process.env.TAT||500)){global.__tf=false;throw new Error('text crash')}return n},createNodeFromSvg:()=>{const n=mk('FRAME');page.appendChild(n);return n},
 createComponentFromNode:n=>{if(global.__fail&&++global.__cc===(+process.env.CC||20)){global.__fail=false;throw new Error('simulated crash')}const c=mk('COMPONENT');n.parent.appendChild(c);for(const k of n.children.slice())c.appendChild(k);for(const p of ['layoutMode','primaryAxisSizingMode','name'])if(n[p]!==undefined)c[p]=n[p];c.width=n.width;c.height=n.height;n.remove();return c},
 combineAsVariants:(cs,p)=>{const s=mk('COMPONENT_SET');p.appendChild(s);cs.forEach(c=>s.appendChild(c));Object.defineProperty(s,'defaultVariant',{get(){return s.children[0]}});return s},
 createImage:b=>({hash:'h',getSizeAsync:async()=>({width:1103})}),base64Decode:s=>Buffer.from(s,'base64'),
 getLocalTextStylesAsync:async()=>[{id:'s1',name:'MSE / EN / 13 Bold',fontSize:13,fontName:{}},{id:'s2',name:'MSE / AR / 13 Bold',fontSize:13,fontName:{}}].concat(['Light','Regular','Medium','SemiBold','Bold','ExtraBold'].flatMap(w=>['EN','AR'].map(L=>({id:L+w,name:`MSE / ${L} / 14 ${w}`,fontSize:14,fontName:{}})))),
 loadFontAsync:async()=>{},
 variables:{getLocalVariableCollectionsAsync:async()=>[col],getVariableByIdAsync:async id=>Object.values(vars).find(v=>v.id===id),getLocalVariablesAsync:async(t)=>t==='COLOR'?colorVarsList.slice():[],getVariableCollectionByIdAsync:async id=>id==='colC'?colorColl:(id==='colS'?col:null),
  createVariable:(n,c,t)=>{if(typeof c==='string'&&global.__strict)throw new Error('in createVariable: Cannot call createVariable with a collection id in incremental mode. Please pass the collection node instead.');if(c&&(c.__alpha||c==='colC')){if(global.__strict&&colorVarsList.some(x=>x.name===n))throw new Error('in createVariable: duplicate variable name');const v={id:'VA:'+n,name:n,variableCollectionId:'colC',setValueForMode(){},valuesByMode:{m:{r:1,g:1,b:1,a:1}}};colorVarsList.push(v);return v}vars[n]={id:'V:'+n,name:n,setValueForMode(){},valuesByMode:{m:{}}};return vars[n]},setBoundVariableForPaint:p=>p,createVariableAlias:v=>({type:'VARIABLE_ALIAS',id:v.id})},
 showUI(){},createSection:()=>{const n=mk('SECTION');page.appendChild(n);return n},closePlugin(){},ui:{postMessage:m=>{if(m.type==='log')console.log(m.text);if(m.type==='done')console.log('DONE',m.ok)},onmessage:null}};
global.__fail=!!process.env.FAIL&&!process.env.FAILRUN;global.__tf=!!process.env.TFAIL&&!process.env.FAILRUN;global.__tc=0;global.__cc=0;
const runs=process.argv[2].split(',');
(async()=>{let k=0;for(let r of runs){global.__strict=r.startsWith('!');r=r.replace(/^!/,'');global.__pid='plugin'+(k++)+':';if(process.env.FAILRUN==k){global.__fail=true;global.__cc=0;global.__tf=!!process.env.TFAIL&&!process.env.FAILRUN;global.__tc=0;}console.log('=== run',r);eval(fs.readFileSync(r,'utf8'));await figma.ui.onmessage({type:process.argv[3]||'build'});
 const b2=page.children.filter(c=>/Batch 2/.test(c.name));const sel=[];for(const sec of b2)for(const set of sec.children.filter(c=>c.type==='COMPONENT_SET'&&/(Select My Location|Confirm Label|Last Selected)$/.test(c.name)))for(const v of set.children)sel.push(v.id+'='+v.getSharedPluginData('mse','b2content'));
 const allv=[];for(const sec of b2)for(const set of sec.children.filter(c=>c.type==='COMPONENT_SET'))for(const v of set.children)allv.push(set.name+'|'+v.name+'|'+v.id);
 console.log('SEL',sel.length,require('crypto').createHash('md5').update(sel.map(x=>x.split('=')[0]).join()).digest('hex'),[...new Set(sel.map(x=>x.split('=')[1]))].join('/'),'ALLV',allv.length,require('crypto').createHash('md5').update(allv.sort().join()).digest('hex'));
 const st=b2.flatMap(s=>s.children).find(c=>c.name==='MSE / Screen / EN / Select My Location');if(st){const v=st.children[0];const ins=v.findAll(k=>k.type==='INSTANCE').map(k=>k.name);console.log('EN select instances',ins.join(','))}
 const b3=page.children.filter(c=>/Batch 3/.test(c.name));const b3v=[];for(const sec of b3)for(const set of sec.children.filter(c=>c.type==='COMPONENT_SET'))for(const v of set.children)b3v.push(set.name+'|'+v.name+'|'+v.id);
 const b3f=b3.flatMap(s=>s.children).filter(c=>c.type==='FRAME');
 console.log('B3',b3v.length,require('crypto').createHash('md5').update(b3v.sort().join()+b3f.map(f=>f.id).join()).digest('hex'),'frames',b3f.length,b3f.filter(f=>f.overflowDirection==='VERTICAL'&&f.numberOfFixedChildren===1).length,'scroll');
 const b4=page.children.filter(c=>/Batch 4/.test(c.name));const b4v=[];for(const sec of b4)for(const set of sec.children.filter(c=>c.type==='COMPONENT_SET'))for(const v of set.children)b4v.push(set.name+'|'+v.name+'|'+v.id);
 const tabs=page.children.filter(c=>/Parts · Batch 2/.test(c.name)).flatMap(s=>s.children).filter(c=>/Tab Bar$/.test(c.name)).map(s=>s.name.split(' / ')[2]+':'+s.children.length);
 const b2o=[];for(const sec of page.children.filter(c=>/Batch 2/.test(c.name)))for(const set of sec.children.filter(c=>c.type==='COMPONENT_SET'))for(const v of set.children)if(!/tab=members/.test(v.name))b2o.push(set.name+'|'+v.name+'|'+v.id);
 console.log('B2orig',b2o.length,require('crypto').createHash('md5').update(b2o.sort().join()).digest('hex'));
 const b5=page.children.filter(c=>/Batch 5/.test(c.name));const b5v=[];for(const sec of b5)for(const set of sec.children.filter(c=>c.type==='COMPONENT_SET'))for(const v of set.children)b5v.push(set.name+'|'+v.name+'|'+v.id);
 const b4o=[];for(const sec of page.children.filter(c=>/Batch 4/.test(c.name)))for(const set of sec.children.filter(c=>c.type==='COMPONENT_SET'))for(const v of set.children)b4o.push(set.name+'|'+v.name+'|'+v.id);
 console.log('B5',b5v.length,require('crypto').createHash('md5').update(b5v.sort().join()).digest('hex'),'frames',b5.flatMap(s=>s.children).filter(c=>c.type==='FRAME').length,'B4ids',require('crypto').createHash('md5').update(b4o.sort().join()).digest('hex'));
 console.log('B4',b4v.length,require('crypto').createHash('md5').update(b4v.sort().join()).digest('hex'),'frames',b4.flatMap(s=>s.children).filter(c=>c.type==='FRAME').length,'tabbars',tabs.join(','));
 const ids=JSON.stringify(scr.children.map(c=>c.id))+JSON.stringify(cmp.children.flatMap(c=>[c.id,...c.children.map(x=>x.id)]));console.log('IDS',require('crypto').createHash('md5').update(ids).digest('hex'))}
 console.log('page top',page.children.map(c=>c.name+':'+c.children.length).join(' | '))})();
