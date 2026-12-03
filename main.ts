import{mkdirSync as MS,readdirSync as RD,readFileSync as RF,writeFileSync as WF}from'fs';
let I='/input',O='/output',MF=Math.floor,EP=-25569,M,F;
let E=c=>({e:c}),iE=v=>v&&v.e!==undefined;
let[V,U,A,D,R,N,C]='#VALUE!|#NUM!|#N/A|#DIV/0!|#REF!|#NAME?|#CIRC!'.split('|').map(E);
let NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(iE(v))return v;if(typeof v=='boolean')return+v;let m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
let tt=v=>{if(typeof v=='string')return v;if(v===null)return'';if(iE(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+Number(v.toPrecision(15))};
let tb=v=>{if(typeof v=='boolean')return v;if(iE(v))return v;if(v===null)return false;if(typeof v=='number')return!!v;return v=='TRUE'?true:v=='FALSE'?false:V};
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
let ord=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;a=x==1?a.toLowerCase():+a,b=x==1?b.toLowerCase():+b;return a<b?-1:a>b?1:0};
function parse(s){
let TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,ts=[];
for(let m;m=TK.exec(s);)ts.push(m);
let i=0,op=v=>ts[i]&&ts[i][5]==v,co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function prim(){let t=ts[i++];
if(t[1]!=null||t[2]!=null)return{k:1,v:t[1]!=null?+t[1]:t[2].slice(1,-1).replaceAll('""','"')};
if(t[3]!=null){let p=t[3].replaceAll('$','').split(':'),a=co(p[0]),b=p[1]?co(p[1]):a;return{k:3,x:Math.min(a[0],b[0]),y:Math.min(a[1],b[1]),z:Math.max(a[0],b[0]),w:Math.max(a[1],b[1]),g:!p[1]}}
if(t[4]!=null){let n=t[4];if(op('(')){i++;let g=[];if(!op(')'))for(;;){g.push(ex(1));if(!op(','))break;i++}i++;return{k:7,n,g}}return n=='TRUE'||n=='FALSE'?{k:1,v:n=='TRUE'}:{k:4,v:n}}
let e=ex(1);return i++,e}
function un(){let a=op('-')||op('+')?{k:5,o:ts[i++][5],a:un()}:prim();while(op('%'))i++,a={k:6,a};return a}
let PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(m){let a=un();while(ts[i]&&PR[ts[i][5]]>=m){let o=ts[i++][5];a={k:0,o,a,b:ex(PR[o]+1)}}return a}
return ex(1)}
function cv(c,r){let x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.x)return C;return x.v??(x.v=ev(x.a)??0)}
let fi=x=>isFinite(x)?x:U,wh=v=>iE(v)?v:Math.trunc(v),ro=n=>n.k==3?n:null,wi=(g,i)=>wh(tn(ev(g[i])));
function cs(q){let o=[];for(let r=q.y;r<=q.w;r++)for(let c=q.x;c<=q.z;c++)o.push(cv(c,r));return o}
function nums(g){let o=[];for(let a of g){let q=ro(a);if(q)for(let v of cs(q)){if(iE(v))return v;if(typeof v=='number')o.push(v)}else{let v=tn(ev(a));if(iE(v))return v;o.push(v)}}return o}
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||iE(x)||rk(x)!=rk(v))continue;let o=ord(x,v);if(t==0){if(o==0)return k;continue}if(t==1?o>0:o<0)break;f=k}return f}
function ev(n){switch(n.k){
case 1:return n.v;
case 3:return n.g?cv(n.x,n.y):V;
case 4:return N;
case 5:case 6:{let v=ev(n.a);if(n.k==5&&n.o=='+')return v;let x=tn(v);if(iE(x))return x;return n.k==5?-x||0:x/100}
case 7:return FN[n.n]?FN[n.n](n.g):N;
default:{let o=n.o,a=ev(n.a),b=ev(n.b);
if(o=='&'){let u=tt(a),t=tt(b);return iE(u)?u:iE(t)?t:u+t}
if('+-*/^'.includes(o)){
let x=tn(a),y=tn(b);if(iE(x))return x;if(iE(y))return y;
if(o=='/')return y===0?D:fi(x/y);
if(o=='^'){if(x===0)return y===0?U:y<0?D:0;return fi(Math.pow(x,y))}
return fi(o=='+'?x+y:o=='-'?x-y:x*y)}
if(iE(a))return a;if(iE(b))return b;let q=ord(a,b);return o=='='?q==0:o=='<>'?q!=0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0}}}
function dfc(y,m,d){y-=m<=2?1:0;let e=MF(y/400),o=y-e*400,q=MF((153*(m>2?m-3:m+9)+2)/5)+d-1;return e*146097+o*365+MF(o/4)-MF(o/100)+q-719468}
function cfd(z){z+=719468;let e=MF(z/146097),w=z%146097,Y=MF((w-MF(w/1460)+MF(w/36524)-MF(w/146096))/365),q=w-365*Y-MF(Y/4)+MF(Y/100),p=MF((5*q+2)/153),d=q-MF((153*p+2)/5)+1,m=p+(p<10?3:-9);return[Y+e*400+(m<=2?1:0),m,d]}
function sd(g,l){let t=tt(ev(g[0]));if(iE(t))return t;let n=g.length==2?wi(g,1):1;if(iE(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(g,k){if(g.length!=1)return V;let n=tn(ev(g[0]));if(iE(n))return n;n=MF(n);return n<61||n>2958465?U:cfd(n+EP)[k]}
let ag=(g,m)=>{let l=nums(g);if(iE(l))return l;let t=0;for(let x of l)t+=x;if(m==0)return fi(t);if(m==1)return l.length?fi(t/l.length):D;let v=l.length?l[0]:0;for(let x of l)if(m==2?x<v:x>v)v=x;return v};
let W=(f,a,b)=>g=>g.length<a||g.length>b?V:f(g);
let FN={
COUNT:g=>{let n=0;for(let a of g){let q=ro(a);if(q)for(let v of cs(q))n+=typeof v=='number';else{let v=ev(a);n+=v!==null&&!iE(tn(v))}}return n},
IF:W(g=>{let c=tb(ev(g[0]));if(iE(c))return c;return c?ev(g[1]):g.length==3?ev(g[2]):false},2,3),
VLOOKUP:W(g=>{let v=ev(g[0]);if(iE(v))return v;if(v===null)return A;let q=ro(g[1]);if(!q)return V;let c=wi(g,2);if(iE(c))return c;let a=g.length==4?tb(ev(g[3])):true;if(iE(a))return a;if(c<1)return V;if(c>q.z-q.x+1)return R;let k=lk(v,cs({...q,z:q.x}),a?1:0);return k<0?A:cv(q.x+c-1,q.y+k)},3,4),
INDEX:W(g=>{let q=ro(g[0]);if(!q)return V;let r=wi(g,1);if(iE(r))return r;let c=1;if(g.length==3){c=wi(g,2);if(iE(c))return c}else if(q.y==q.w&&q.z>q.x){c=r;r=1}if(r<1||c<1)return V;if(r>q.w-q.y+1||c>q.z-q.x+1)return R;return cv(q.x+c-1,q.y+r-1)},2,3),
MATCH:W(g=>{let v=ev(g[0]);if(iE(v))return v;if(v===null)return A;let q=ro(g[1]);if(!q)return V;let t=1;if(g.length==3){t=wi(g,2);if(iE(t))return t;t=Math.sign(t)}if(q.y!=q.w&&q.x!=q.z)return A;let k=lk(v,cs(q),t);return k<0?A:k+1},2,3),
CONCAT:g=>{let o='';for(let a of g){let q=ro(a);for(let v of q?cs(q):[ev(a)]){let t=tt(v);if(iE(t))return t;o+=t}}return o},
LEFT:W(g=>sd(g,1),1,2),RIGHT:W(g=>sd(g,0),1,2),
LEN:W(g=>{let t=tt(ev(g[0]));return iE(t)?t:t.length},1,1),
DATE:W(g=>{let p=g.map(a=>wh(tn(ev(a)))),z=p.find(iE);if(z)return z;if(p[0]<1900||p[0]>9999)return U;let mm=p[0]*12+p[1]-1,yy=MF(mm/12),s=dfc(yy,mm%12+1,1)+p[2]-1-EP;return s<61||s>2958465?U:s},3,3),
YEAR:g=>pt(g,0),MONTH:g=>pt(g,1),DAY:g=>pt(g,2)};
for(let i=4;i--;)FN[['SUM','AVERAGE','MIN','MAX'][i]]=g=>ag(g,i);
let konst=s=>s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
let fmt=v=>iE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
for(let id of RD(I)){
M={};F=[];
for(let ln of RF(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!ln)continue;
let[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,s:rf};
if(ct[0]=='='){x.a=parse(ct.slice(1));F.push(x)}else x.v=konst(ct);
M[r*32+c]=x}
for(let f of F){let o=[],st=[f.a];while(st.length){let t=st.pop();if(t.k==3){for(let g of F)if(g.c>=t.x&&g.c<=t.z&&g.r>=t.y&&g.r<=t.w)o.push(g)}else if(t.k==7)st.push(...t.g);else if(t.a){st.push(t.a);if(t.b)st.push(t.b)}}f.d=o}
for(let f of F){let st=[...f.d];while(st.length){let w=st.pop();if(w==f){f.x=1;break}if(w.z!=f){w.z=f;st.push(...w.d)}}}
let s='';for(let x of F)s+=x.s+'\t'+fmt(cv(x.c,x.r))+'\n';
let p=O+'/'+id;MS(p,{recursive:true});WF(p+'/values.txt',s)}
