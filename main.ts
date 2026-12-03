import fs from'node:fs';
const J=c=>{throw[c]},Q=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/;
const N=v=>typeof v=='number'?v:typeof v=='boolean'?+v:v===null?0:(m=>m?+m[1]/(m[2]?100:1):J('#VALUE!'))(Q.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===null?false:(s=>s=='true'?true:s=='false'?false:J('#VALUE!'))(v.toLowerCase());
const D=(y,m,d)=>(Date.UTC(y,m-1,d)-Date.UTC(1970,0,1))/864e5;
const C=z=>{let d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const P=s=>{let i=0;const W=()=>{while(s[i]==' ')i++},
Y=()=>{W();let c=s[i];if(c=='"'){let j=++i,o='';while(j<s.length){if(s[j]=='"'){if(s[j+1]=='"'){o+='"';j+=2}else break}else o+=s[j++]}i=j+1;return['s',o]}if(c>='0'&&c<='9'){let j=i;while(s[j]>='0'&&s[j]<='9'||s[j]=='.')j++;let v=+s.slice(i,j);i=j;return['n',v]}if(c>='A'&&c<='Z'||c>='a'&&c<='z'||c=='$'){let j=i;while(s[j]&&/[A-Za-z0-9_$]/.test(s[j]))j++;let w=s.slice(i,j).toUpperCase(),m=/^\$?([A-Z])\$?(\d+)$/.exec(w);i=j;if(m){if(s[i]==':'){i++;let k=i;while(s[k]&&/[A-Za-z0-9_$]/.test(s[k]))k++;let u=s.slice(i,k).toUpperCase(),n=/^\$?([A-Z])\$?(\d+)$/.exec(u);i=k;return['R',m[1].charCodeAt(0)-65,+m[2],n[1].charCodeAt(0)-65,+n[2]]}return['r',m[1].charCodeAt(0)-65,+m[2]]}if(w=='TRUE')return['b',true];if(w=='FALSE')return['b',false];if(s[i]=='('){i++;let a=[];if(s[i]!=')')for(;;){a.push(E(0));if(s[i]==','){i++;continue}break}i++;return['f',w,a]}return['w',w]}if(c=='('){i++;let v=E(0);i++;return v}return['w','']},
U=()=>{W();let c=s[i];if(c=='-'||c=='+'){i++;let v=U();return c=='-'?['~',v]:v}let v=Y();while(s[i]=='%'){i++;v=['%',v]}return v},
E=p=>{let l=U();for(;;){W();let o=s[i],n=1;if(o=='<'||o=='>'){let q=s[i+1];if(q=='='||o=='<'&&q=='>'){o+=q;n=2}}let r=o=='^'?5:o=='*'||o=='/'?4:o=='+'||o=='-'?3:o=='&'?2:o=='='||o=='<'||o=='>'||o=='<='||o=='>='||o=='<>'?1:0;if(!r||r<p)break;i+=n;let v=E(r+1);l=r==1?['c',o,l,v]:o=='&'?['&',l,v]:[o,l,v]}return l};
return E(0)};
let V,A,M,Kc;
const W2=k=>{let v=val(k);if(Array.isArray(v))throw v;return v};
const cells=n=>{if(n[0]=='r')return[(n[2]-1)*26+n[1]];let a=Math.min(n[1],n[3]),b=Math.max(n[1],n[3]),c=Math.min(n[2],n[4]),d=Math.max(n[2],n[4]),o=[];for(let r=c;r<=d;r++)for(let x=a;x<=b;x++)o.push((r-1)*26+x);return o};
const refs=(n,o)=>{if(n[0]=='r'){let k=(n[2]-1)*26+n[1];if(A[k])o.add(k)}else if(n[0]=='R'){for(let k of cells(n))if(A[k])o.add(k)}else for(let x of n)if(Array.isArray(x))refs(x,o)};
const val=i=>{if(M[i]!==undefined)return M[i];let v;if(Kc[i])v=['#CIRC!'];else if(A[i]){try{v=ev(A[i])}catch(e){v=e}}else v=V[i]===undefined?null:V[i];return M[i]=v};
const C3=(a,b)=>{let x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;if(x!=y)return x-y;if(x==1){let p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const cmp=(a,b,o)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;let r=C3(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0};
const arith=(o,x,y)=>{let z;if(o=='+')z=x+y;else if(o=='-')z=x-y;else if(o=='*')z=x*y;else if(o=='/'){if(y===0)J('#DIV/0!');z=x/y}else{if(x===0){if(y===0)J('#NUM!');if(y<0)J('#DIV/0!');z=0}else z=x**y}if(!isFinite(z))J('#NUM!');return z};
const ev=n=>{let t=n[0];if(t=='n'||t=='s'||t=='b')return n[1];if(t=='w')J('#NAME?');if(t=='r')return W2((n[2]-1)*26+n[1]);if(t=='R')J('#VALUE!');if(t=='%')return N(ev(n[1]))/100;if(t=='~')return-N(ev(n[1]));if(t=='&')return S(ev(n[1]))+S(ev(n[2]));if(t=='c')return cmp(ev(n[2]),ev(n[3]),n[1]);if(t=='f')return call(n[1],n[2]);return arith(t,N(ev(n[1])),N(ev(n[2])))};
const lk=(v,L,t)=>{let p=-1;for(let i=0;i<L.length;i++){let x=val(L[i]);if(x===null||Array.isArray(x)||typeof x!=typeof v)continue;let r=C3(x,v);if(t==0){if(!r)return i}else if(t==1){if(r>0)break;p=i}else{if(r<0)break;p=i}}return p};
const gi=n=>Math.trunc(N(ev(n)));
const col=a=>{let s=0,c=0,mn=1/0,mx=-1/0;for(let g of a){if(g[0]=='r'||g[0]=='R'){for(let k of cells(g)){let v=W2(k);if(typeof v=='number'){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v}}}else{let x=N(ev(g));s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x}}return[s,c,mn,mx]};
const call=(f,a)=>{
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){let[s,c,mn,mx]=col(a);if(f=='SUM'){if(!isFinite(s))J('#NUM!');return s}if(f=='AVERAGE'){if(!c)J('#DIV/0!');if(!isFinite(s))J('#NUM!');return s/c}return f=='MIN'?(c?mn:0):(c?mx:0)}
if(f=='COUNT'){let c=0;for(let g of a){if(g[0]=='r'||g[0]=='R'){for(let k of cells(g))if(typeof val(k)=='number')c++}else{let v;try{v=ev(g)}catch(e){continue}if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'){try{N(v);c++}catch(e){}}}}return c}
if(f=='IF'){if(a.length<2||a.length>3)J('#VALUE!');return B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false}
if(f=='CONCAT'){let s='';for(let g of a){if(g[0]=='r'||g[0]=='R'){for(let k of cells(g)){let v=val(k);if(Array.isArray(v))throw v;s+=S(v)}}else s+=S(ev(g))}return s}
if(f=='LEFT'||f=='RIGHT'){if(a.length<1||a.length>2)J('#VALUE!');let t=S(ev(a[0])),n=a.length==2?gi(a[1]):1;if(n<0)J('#VALUE!');return f=='LEFT'?t.slice(0,n):n==0?'':t.slice(-n)}
if(f=='LEN'){if(a.length!=1)J('#VALUE!');return S(ev(a[0])).length}
if(f=='DATE'){if(a.length!=3)J('#VALUE!');let y=gi(a[0]),m=gi(a[1]),d=gi(a[2]);if(y<1900||y>9999)J('#NUM!');let o=y*12+m-1,u=Math.floor(o/12),s=D(u,o-u*12+1,1)+d-1+25569;if(s<61||s>2958465||!isFinite(s))J('#NUM!');return s}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){if(a.length!=1)J('#VALUE!');let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)J('#NUM!');return C(n-25569)[f=='YEAR'?0:f=='MONTH'?1:2]}
if(f=='VLOOKUP'){if(a.length<3||a.length>4)J('#VALUE!');let v=ev(a[0]);if(v===null)J('#N/A');let q=rc(a[1]);if(!q)J('#VALUE!');let col=gi(a[2]),ap=a.length==4?B(ev(a[3])):true;if(col<1)J('#VALUE!');if(col>q[2]-q[0]+1)J('#REF!');let k=lk(v,cells(['R',q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)J('#N/A');return W2((q[1]+k-1)*26+q[0]+col-1)}
if(f=='INDEX'){if(a.length<2||a.length>3)J('#VALUE!');let q=rc(a[0]);if(!q)J('#VALUE!');let row=gi(a[1]),col=1;if(a.length==3)col=gi(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)J('#VALUE!');if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)J('#REF!');return W2((q[1]+row-2)*26+q[0]+col-1)}
if(f=='MATCH'){if(a.length<2||a.length>3)J('#VALUE!');let v=ev(a[0]);if(v===null)J('#N/A');let q=rc(a[1]);if(!q)J('#VALUE!');let t=1;if(a.length==3)t=Math.sign(gi(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])J('#N/A');let k=lk(v,cells(a[1]),t);if(k<0)J('#N/A');return k+1}
J('#NAME?')}
const rc=n=>n[0]=='r'?[n[1],n[2],n[1],n[2]]:n[0]=='R'?[Math.min(n[1],n[3]),Math.min(n[2],n[4]),Math.max(n[1],n[3]),Math.max(n[2],n[4])]:null;
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const F=v=>Array.isArray(v)?v[0]:v===null?'0':typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
for(let d of fs.readdirSync(I).sort()){V={},A={},M={},Kc={};let out=[];
for(let ln of fs.readFileSync(I+'/'+d+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let t=ln.indexOf('\t'),rf=ln.slice(0,t),ct=ln.slice(t+1),k=(+rf.slice(1)-1)*26+rf.charCodeAt(0)-65;
if(ct[0]=='='){A[k]=P(ct.slice(1));out.push([rf,k])}else V[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}
for(let k in A){let s=new Set(),st=[+k],c=0;while(st.length){let x=st.pop();if(x==k&&s.size){c=1;break}if(s.has(x))continue;s.add(x);let o=new Set();refs(A[x],o);for(let j of o)st.push(j)}if(c)Kc[k]=1}
fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',out.map(([rf,k])=>rf+'\t'+F(val(k))+'\n').join(''))}
