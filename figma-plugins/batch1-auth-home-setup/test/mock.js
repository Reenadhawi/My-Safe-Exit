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
for(const nm of ['EN / 00 Device Home','EN / 01 Splash','EN / 02 Welcome','EN / 08 Home Ready','EN / 11 Guest Joined','AR / 00 Device Home','AR / 01 Splash']){const f=mk('FRAME',{name:nm});scr.appendChild(f);if(/Device/.test(nm)){const b=mk('FRAME',{layoutPositioning:'ABSOLUTE',width:370});f.appendChild(b)}}
const logos={'34:619':mk('COMPONENT',{id:'34:619'}),'34:620':mk('COMPONENT',{id:'34:620'})};
const vars={};['isFire','scenario'].forEach(n=>vars[n]={id:'V:'+n,name:n,setValueForMode(){} ,valuesByMode:{m:{}}});
const col={name:'MSE / Prototype State',modes:[{modeId:'m'}],get variableIds(){return Object.values(vars).map(v=>v.id)}};
const sd={};
global.__html__='';page.children;
global.figma={fileKey:process.env.FK==='UNDEF'?undefined:(process.env.FK||'3mBBe4ypBor3526W3hEiIU'),
 root:{getSharedPluginDataKeys:()=>Object.keys(sd).filter(k=>sd[k]),setSharedPluginData:(ns,k,v)=>{sd[k]=v},getPluginData:()=>'',setPluginData(){}},
 getNodeByIdAsync:async id=>id==='30:2'?page:logos[id]||null,setCurrentPageAsync:async()=>{},
 currentPage:page,createFrame:()=>{const n=mk('FRAME');page.appendChild(n);return n},createText:()=>{const n=mk('TEXT');page.appendChild(n);if(global.__tf&&++global.__tc===(+process.env.TAT||500)){global.__tf=false;throw new Error('text crash')}return n},createNodeFromSvg:()=>{const n=mk('FRAME');page.appendChild(n);return n},
 createComponentFromNode:n=>{if(global.__fail&&++global.__cc===20){global.__fail=false;throw new Error('simulated crash')}const c=mk('COMPONENT');n.parent.appendChild(c);n.remove();return c},
 combineAsVariants:(cs,p)=>{const s=mk('COMPONENT_SET');p.appendChild(s);cs.forEach(c=>s.appendChild(c));Object.defineProperty(s,'defaultVariant',{get(){return s.children[0]}});return s},
 createImage:b=>({hash:'h',getSizeAsync:async()=>({width:1103})}),base64Decode:s=>Buffer.from(s,'base64'),
 getLocalTextStylesAsync:async()=>[{id:'s1',name:'MSE / EN / 13 Bold',fontSize:13,fontName:{}},{id:'s2',name:'MSE / AR / 13 Bold',fontSize:13,fontName:{}}].concat(['Light','Regular','Medium','SemiBold','Bold','ExtraBold'].flatMap(w=>['EN','AR'].map(L=>({id:L+w,name:`MSE / ${L} / 14 ${w}`,fontSize:14,fontName:{}})))),
 loadFontAsync:async()=>{},
 variables:{getLocalVariableCollectionsAsync:async()=>[col],getVariableByIdAsync:async id=>Object.values(vars).find(v=>v.id===id),getLocalVariablesAsync:async()=>[],
  createVariable:(n)=>{vars[n]={id:'V:'+n,name:n,setValueForMode(){},valuesByMode:{m:{}}};return vars[n]},setBoundVariableForPaint:p=>p,createVariableAlias:v=>({type:'VARIABLE_ALIAS',id:v.id})},
 showUI(){},closePlugin(){},ui:{postMessage:m=>{if(m.type==='log')console.log(m.text);if(m.type==='done')console.log('DONE',m.ok)},onmessage:null}};
global.__fail=!!process.env.FAIL;global.__tf=!!process.env.TFAIL;global.__tc=0;global.__cc=0;
const runs=process.argv[2].split(',');
(async()=>{let k=0;for(const r of runs){global.__pid='plugin'+(k++)+':';console.log('=== run',r);eval(fs.readFileSync(r,'utf8'));await figma.ui.onmessage({type:process.argv[3]||'build'});
 const ids=JSON.stringify(scr.children.map(c=>c.id))+JSON.stringify(cmp.children.flatMap(c=>[c.id,...c.children.map(x=>x.id)]));console.log('IDS',require('crypto').createHash('md5').update(ids).digest('hex'))}
 console.log('texts',global.__tc);console.log('page top',page.children.length,'scr frames',scr.children.length,'cmp',cmp.children.length,cmp.children.map(c=>c.type+':'+c.children.length).join(' '))})();
