import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const EC='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '),E=n=>({e:n}),e=a=>a?.e+1,fi=a=>isFinite(a)?a:E(5);
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[^\w\s"$]))/g;
const Y=s=>({c:s.charCodeAt()-64,r:+s.slice(1)});
function P(s){const t=[...s.matchAll(T)];let i=0;
const o=v=>t[i]?.[5]===v,B=(n,p)=>()=>{let a=n();while(p.includes(t[i]?.[5])){const q=t[i++][5];a=['b',q,a,n()];}return a;};
const r=()=>{const a=t[i++];
if(a[1]||a[2])return['l',a[1]?+a[1]:a[2].slice(1,-1).replaceAll('""','"')];
if(a[3]){const q=a[3].replace(/\$/g,'').split(':'),u=Y(q[0]);if(q.length<2)return['r',u.c,u.r];const v=Y(q[1]);return['r',u.c<v.c?u.c:v.c,u.r<v.r?u.r:v.r,u.c>v.c?u.c:v.c,u.r>v.r?u.r:v.r];}
if(a[4]){const w=a[4].toUpperCase();if(o('(')){i++;const b=[];if(!o(')'))do{b.push(C());}while(o(',')&&i++);i++;return['f',w,b];}return w in{TRUE:1,FALSE:1}?['l',w==='TRUE']:['l',E(3)];}
const x=C();i++;return x;};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:r();
const p=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
const C=B(B(B(B(B(p,'^'),'*|/'),'+|-'),'&'),'=|<>|<|>|<=|>=');return C();}
function W(s){
const M={},Q=[];
for(const l of s.split('\n')){if(!l)continue;const[f,c]=l.split('\t'),x={...Y(f),t:f};if(c[0]==='='){x.a=P(c.slice(1));Q.push(x);}else x.v=c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;M[x.r*32+x.c]=x;}
const Wk=(n,d)=>{if(Array.isArray(n))if(n[0]==='r')d.push(n);else for(const a of n)Wk(a,d);};
for(const f of Q){const d=[];Wk(f.a,d);const o=new Set();for(const a of d)for(const x of Q)if(x.c>=a[1]&&x.c<=(a[3]??a[1])&&x.r>=a[2]&&x.r<=(a[4]??a[2]))o.add(x);f.d=[...o];}
for(const f of Q){const v=new Set(),t=[...f.d];while(t.length){const w=t.pop();if(w===f){f.i=1;break;}if(!v.has(w)){v.add(w);t.push(...w.d);}}}
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.i)return E(6);x.v??=ev(x.a)??0;return x.v;};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!=='string')return v===null?0:e(v)?v:+v;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:E(1);};
const U=v=>{if(typeof v==='string')return v;return v===null?'':e(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';};
const L=v=>{if(typeof v!=='string')return typeof v==='boolean'?v:e(v)?v:v===null?false:v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??E(1);};
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;
const C=(a,b)=>{a??=z(b);b??=z(a);const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0;}return+a<+b?-1:+a>+b?1:0;};
const V=n=>n[0]==='r'?(n.length>3?n:(n[3]=n[1],n[4]=n[2],n)):null;
const A=(q,c)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let e=q[1];e<=(c?q[1]:q[3]);e++)o.push(g(e,r));return o;};
const Z=a=>{const o=[];for(const x of a){const q=V(x);for(const v of q?A(q):[N(ev(x))]){if(e(v))return v;if(typeof v==='number')o.push(v);}}return o;};
const k=(v,l,t)=>{let f=-1;const q=R(v);for(let j=0;j<l.length;j++){const x=l[j];if(x===null||e(x)||R(x)!==q)continue;const o=C(x,v);if(!t){if(!o)return j;}else if(t>0?o<=0:o>=0)f=j;else break;}return f;};
const cc=(a,x,y)=>a.length<x||a.length>y;
const n=a=>{const v=N(ev(a));return e(v)?v:Math.trunc(v);};
const h=(a,l)=>{if(cc(a,1,2))return E(1);const t=U(ev(a[0]));if(e(t))return t;const q=a.length===2?n(a[1]):1;if(e(q))return q;if(q<0)return E(1);return l?t.slice(0,q):q?t.slice(-q):'';};
const j=(a,y)=>{if(cc(a,1,1))return E(1);let v=N(ev(a[0]));if(e(v))return v;v=Math.floor(v);if(v<61||v>2958465)return E(5);const d=new Date((v-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][y];};
const G=(a,f)=>{const x=Z(a);return e(x)?x:f(x);};
const F={
SUM:a=>G(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>G(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):E(0)),
MIN:a=>G(a,x=>x.length?Math.min(...x):0),
MAX:a=>G(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let y=0;for(const x of a){const q=V(x);if(q){for(const v of A(q))if(typeof v==='number')y++;continue;}const v=ev(x);if(v!==null&&!e(N(v)))y++;}return y;},
IF:a=>{if(cc(a,2,3))return E(1);const c=L(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(cc(a,3,4))return E(1);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(4);const q=V(a[1]);if(!q)return E(1);const c=n(a[2]);if(e(c))return c;const p=a.length<4||L(ev(a[3]));if(e(p))return p;if(c<1)return E(1);if(c>q[3]-q[1]+1)return E(2);const t=k(v,A(q,1),p?1:0);return t<0?E(4):g(q[1]+c-1,q[2]+t);},
INDEX:a=>{if(cc(a,2,3))return E(1);const q=V(a[0]);if(!q)return E(1);let r=n(a[1]);if(e(r))return r;let c=1;if(a.length===3){c=n(a[2]);if(e(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}const y=q[4]-q[2]+1,w=q[3]-q[1]+1;if(r<1||c<1)return E(1);if(r>y||c>w)return E(2);return g(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(cc(a,2,3))return E(1);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(4);const q=V(a[1]);if(!q)return E(1);let t=a.length===3?n(a[2]):1;if(e(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return E(4);const y=k(v,A(q),t);return y<0?E(4):y+1;},
CONCAT:a=>{let s='';for(const x of a){const q=V(x);for(const v of q?A(q):[ev(x)]){const t=U(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>h(a,true),
RIGHT:a=>h(a,false),
LEN:a=>{if(cc(a,1,1))return E(1);const t=U(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{if(cc(a,3,3))return E(1);const p=a.map(n),w=p.find(e);if(w)return w;const y=p[0];if(y<1900||y>9999)return E(5);const s=Date.UTC(y,p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:E(5);},
YEAR:a=>j(a,0),
MONTH:a=>j(a,1),
DAY:a=>j(a,2)};
function b(o,a,v){if(o==='&'||o>'/'&&o!=='^'){if(e(a))return a;if(e(v))return v;if(o==='&')return U(a)+U(v);const q=C(a,v);return q?o[0]===(q<0?'<':'>')||o==='<>' : o.includes('=');}const x=N(a);if(e(x))return x;const y=N(v);if(e(y))return y;if(o==='^'){if(x===0)return y===0?E(5):y<0?E(0):0;const p=x**y;return p!==p?E(5):fi(p);}return{'+':fi(x+y),'-':fi(x-y),'*':fi(x*y),'/':y?fi(x/y):E(0)}[o];}
function ev(x){switch(x[0]){
case 'l':return x[1];
case 'r':return x.length<4?g(x[1],x[2]):E(1);
case 'n':{const v=ev(x[2]);if(x[1]==='+')return v;const y=N(v);return e(y)?y:-y||0;}
case 'p':{const y=N(ev(x[1]));return e(y)?y:y/100;}
case 'f':return(F[x[1]]||(()=>E(3)))(x[2]);
case 'b':return b(x[1],ev(x[2]),ev(x[3]));}}
const f=v=>e(v)?EC[v.e]:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v??0;
return Q.map(x=>x.t+'\t'+f(g(x.c,x.r))+'\n').join('');}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
