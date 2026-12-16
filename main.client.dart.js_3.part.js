((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,E,F,B={
j_(d,e){var x=new C.K($.U,e.h("K<0>"))
C.eq(new B.qA(d,x))
return x},
qA:function qA(d,e){this.a=d
this.b=e},
iO:function iO(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
CI(d,e,f){return new B.oy(f,e,d,null)},
ca(d,e,f,g,h){return new B.oQ(g,f,e,d,h)},
HE(d,e){return new B.oC(e,d,null)},
l7(d,e){return new B.p5(e,d,null)},
oH(d,e,f,g,h){return new B.oG(f,e,g,d,h)},
oy:function oy(d,e,f,g){var _=this
_.d=d
_.f=e
_.w=f
_.a=g},
oQ:function oQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.f=f
_.w=g
_.a=h},
oC:function oC(d,e,f){this.e=d
this.x=e
this.a=f},
p5:function p5(d,e,f){this.d=d
this.w=e
this.a=f},
oG:function oG(d,e,f,g,h){var _=this
_.e=d
_.r=e
_.w=f
_.x=g
_.a=h},
e3:function e3(){},
eO:function eO(d){this.$ti=d},
b1:function b1(d,e){this.a=d
this.$ti=e},
tp:function tp(d){this.a=d
this.b=0},
Kk(d){var x=$.ET()
if(x.b.test(d))return C.a([B.Km(d)],y.v)
x=$.Im()
if(x.b.test(d)){if(!D.a.D(d,x))C.L(C.bq(d.length>10?D.a.v(d,0,10)+"...":d,"alphaNumeric","String does not contain valid ALPHA-NUM character set"))
return C.a([new B.mE(d)],y.v)}x=new C.bT(d)
if(x.ce(x,new B.tr()))return C.a([new B.mF(26),new B.jr(D.n.a4(d))],y.v)
return C.a([new B.jr(D.n.a4(d))],y.v)},
Km(d){var x,w,v,u,t,s,r=$.ET()
if(!r.b.test(d))throw C.e(C.bq(d.length>10?D.a.v(d,0,10)+"...":d,"numberString","string can only contain digits 0-9"))
r=d.length
x=new Uint8Array(r)
for(w=new C.bT(d),v=y.V,w=new C.aC(w,w.gl(0),v.h("aC<R.E>")),v=v.h("R.E"),u=0;w.n();u=s){t=w.d
if(t==null)t=v.a(t)
s=u+1
if(!(u<r))return C.d(x,u)
x[u]=t-48}return new B.mH(x)},
tr:function tr(){},
jr:function jr(d){this.b=d},
mH:function mH(d){this.a=d},
mE:function mE(d){this.a=d},
to:function to(){},
mF:function mF(d){this.a=d},
mG:function mG(d,e){this.a=d
this.b=e},
m0:function m0(d,e){this.a=d
this.b=e},
hx:function hx(d,e,f){this.c=d
this.a=e
this.b=f},
E2(d,e){var x,w,v,u,t
for(x=d.a,w=x.length,v=0,u=0;u<x.length;x.length===w||(0,C.ao)(x),++u){t=x[u]
v+=4+t.gd3().iY(e)+t.gbr(t)}return v},
ts:function ts(d){this.a=d},
tt(d,e){var x,w,v,u,t,s=d.length,r=0
for(;;){if(!(r<s&&d[r]===0))break;++r}x=s-r
w=x+e
v=new Uint8Array(w)
for(u=0;u<x;++u){t=u+r
if(!(t<s))return C.d(d,t)
t=d[t]
if(!(u<w))return C.d(v,u)
v[u]=t}return new B.mI(v)},
mI:function mI(d){this.a=d},
Kj(d,e,f){var x,w,v,u,t,s
C.mL(f,1,40,"minTypeNumber")
x=B.E2(e,1)
w=B.E2(e,10)
v=B.E2(e,27)
for(u=f;u<=40;++u){t=B.G6(u,d)
A:{if(u<10){s=x
break A}if(u<27){s=w
break A}s=v
break A}if(s<=t)return u}throw C.e(new B.m0(v,B.G6(40,d)))},
Md(d,e,f){var x,w,v,u,t,s,r,q,p,o=B.Kn(d,e)
for(x=o.length,w=0,v=0;v<x;++v)w+=o[v].b*8
u=new B.tp(new Uint8Array(32))
for(t=0;t<f.length;++t){s=f[t]
u.aJ(s.gd3().c,4)
u.aJ(s.gl(s),s.gd3().iY(d))
s.c2(u)}if(u.b+4<=w)u.aJ(0,4)
r=8-D.c.Y(u.b,8)
if(r<8)u.aJ(0,r)
for(q=0;;q=p){if(u.b>=w)break
p=q+1
u.aJ((q&1)===0?236:17,8)}return B.Mc(u,o)},
Mc(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=a0.length,h=y.T,g=C.bc(i,null,!1,h),f=a0.length,e=C.bc(f,null,!1,h)
for(x=0,w=0,v=0,u=0;h=a0.length,u<h;++u,x=r){h=a0[u]
t=h.b
s=h.a-t
w=Math.max(w,t)
v=Math.max(v,s)
h=d.a
r=x+t
q=new Uint8Array(h.subarray(x,C.Es(x,r,h.length)))
D.b.j(g,u,q)
D.b.j(e,u,B.M8(q,s))}for(p=0,o=0;o<h;++o)p+=a0[o].a
n=new Uint8Array(p)
for(m=0,o=0;o<w;++o)for(u=0;u<h;++u){if(!(u<i))return C.d(g,u)
q=g[u]
if(o<q.length){l=m+1
k=q[o]
if(!(m>=0&&m<p))return C.d(n,m)
n[m]=k
m=l}}for(o=0;o<v;++o)for(u=0;u<h;++u){if(!(u<f))return C.d(e,u)
j=e[u]
if(o<j.length){l=m+1
i=j[o]
if(!(m>=0&&m<p))return C.d(n,m)
n[m]=i
m=l}}return n},
M8(d,e){var x,w,v,u,t,s=B.Mk(e),r=s.a.length-1,q=B.tt(d,r).rI(s),p=new Uint8Array(r)
for(x=q.a,w=x.length,v=0;v<r;++v){u=v+w-r
if(u>=0){if(!(u<w))return C.d(x,u)
t=x[u]}else t=0
if(!(v<r))return C.d(p,v)
p[v]=t}return p},
Mk(d){var x,w=y.t,v=B.tt(C.a([1],w),0)
for(x=0;x<d;++x)v=v.rK(B.tt(C.a([1,$.pa()[D.c.Y(x,255)]],w),0))
return v},
tq:function tq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=null},
Kl(d){var x,w,v,u,t,s,r,q,p,o,n,m=d.c,l=d.a,k=d.b,j=m*m,i=new Uint8Array(j),h=new B.js(m,l,k,i)
D.j.l5(i,0,j,0)
h.hS(0,0)
x=m-7
h.hS(x,0)
h.hS(0,x)
h.pW()
h.pX()
h.kz(0,!0)
if(l>=7)h.kA(!0)
w=new Uint8Array(j)
D.j.aM(w,0,j,i)
x=B.G5(d,0,w)
v=d.e
if(v==null){v=B.Md(l,k,d.d.a)
d.snG(v)}x.oW(v)
u=new Uint8Array(j)
for(t=17976931348623157e292,s=0,r=null,q=0;q<8;++q){D.j.aM(u,0,j,w)
p=new B.js(m,l,k,u)
p.n0(q,i)
o=B.MJ(p)
if(o<t){if(r==null)r=new Uint8Array(j)
D.j.aM(r,0,j,u)
s=q
t=o}}r.toString
n=B.G5(d,s,r)
n.kz(s,!1)
if(n.b>=7)n.kA(!1)
return n},
G5(d,e,f){return new B.js(d.c,d.a,d.b,f)},
MJ(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=a6.a,a5=a6.e
for(x=a4-1,w=a5.length,v=a4-6,u=2*a4,t=3*a4,s=4*a4,r=5*a4,q=6*a4,p=0,o=0,n=0;n<a4;++n){m=n*a4
for(l=n<x,k=n>0,j=n<v,i=0;i<a4;++i){h=m+i
if(!(h<w))return C.d(a5,h)
g=a5[h]
f=g===2
if(f)++o
if(k){e=h-a4
if(i>0){d=e-1
if(!(d>=0))return C.d(a5,d)
d=a5[d]===g}else d=!1
a0=d?1:0
if(!(e>=0))return C.d(a5,e)
if(a5[e]===g)++a0
if(i<x&&a5[e+1]===g)++a0}else a0=0
d=i>0
if(d){a1=h-1
if(!(a1>=0))return C.d(a5,a1)
a1=a5[a1]===g}else a1=!1
if(a1)++a0
a1=i<x
if(a1){a2=h+1
if(!(a2<w))return C.d(a5,a2)
a2=a5[a2]===g}else a2=!1
if(a2)++a0
if(l){a3=h+a4
if(d){d=a3-1
if(!(d<w))return C.d(a5,d)
d=a5[d]===g}else d=!1
if(d)++a0
if(!(a3<w))return C.d(a5,a3)
if(a5[a3]===g)++a0
if(a1){d=a3+1
if(!(d<w))return C.d(a5,d)
d=a5[d]===g}else d=!1
if(d)++a0}if(a0>5)p+=3+a0-5
if(l&&a1){d=h+1
if(!(d<w))return C.d(a5,d)
a1=!1
if(g===a5[d]){d=h+a4
if(!(d<w))return C.d(a5,d)
if(g===a5[d]){++d
if(!(d<w))return C.d(a5,d)
d=g===a5[d]}else d=a1}else d=a1
if(d)p+=3}if(f){f=!1
if(i<v){d=h+1
if(!(d<w))return C.d(a5,d)
if(a5[d]===1){d=h+2
if(!(d<w))return C.d(a5,d)
if(a5[d]===2){d=h+3
if(!(d<w))return C.d(a5,d)
if(a5[d]===2){d=h+4
if(!(d<w))return C.d(a5,d)
if(a5[d]===2){d=h+5
if(!(d<w))return C.d(a5,d)
if(a5[d]===1){f=h+6
if(!(f<w))return C.d(a5,f)
f=a5[f]===2}}}}}}if(f)p+=40
f=!1
if(j){d=h+a4
if(!(d<w))return C.d(a5,d)
if(a5[d]===1){d=h+u
if(!(d<w))return C.d(a5,d)
if(a5[d]===2){d=h+t
if(!(d<w))return C.d(a5,d)
if(a5[d]===2){d=h+s
if(!(d<w))return C.d(a5,d)
if(a5[d]===2){d=h+r
if(!(d<w))return C.d(a5,d)
if(a5[d]===1){f=h+q
if(!(f<w))return C.d(a5,f)
f=a5[f]===2}}}}}}if(f)p+=40}}}return p+Math.abs(100*o/a4/a4-50)/5*10},
Ms(d){var x
A:{if(0===d){x=new B.Ci()
break A}if(1===d){x=new B.Cj()
break A}if(2===d){x=new B.Ck()
break A}if(3===d){x=new B.Cl()
break A}if(4===d){x=new B.Cm()
break A}if(5===d){x=new B.Cn()
break A}if(6===d){x=new B.Co()
break A}if(7===d){x=new B.Cp()
break A}x=C.L(C.bq(d,"maskPattern","Invalid mask pattern"))}return x},
js:function js(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=g},
Ci:function Ci(){},
Cj:function Cj(){},
Ck:function Ck(){},
Cl:function Cl(){},
Cm:function Cm(){},
Cn:function Cn(){},
Co:function Co(){},
Cp:function Cp(){},
Kn(d,e){var x,w,v,u,t,s,r,q=B.Hd(d,e),p=q.length,o=p/3|0,n=C.a([],y.J)
for(x=0;x<o;++x){w=x*3
if(!(w<p))return C.d(q,w)
v=q[w]
u=w+1
if(!(u<p))return C.d(q,u)
t=q[u]
w+=2
if(!(w<p))return C.d(q,w)
s=q[w]
for(r=0;r<v;++r)D.b.p(n,new B.mJ(t,s))}return n},
G6(d,e){var x,w,v,u,t=B.Hd(d,e),s=t.length,r=s/3|0
for(x=0,w=0;w<r;++w){v=w*3
if(!(v<s))return C.d(t,v)
u=t[v]
v+=2
if(!(v<s))return C.d(t,v)
x+=u*t[v]*8}return x},
Hd(d,e){var x
switch(e.a){case 1:x=(d-1)*4
if(!(x>=0&&x<160))return C.d(A.A,x)
x=A.A[x]
break
case 0:x=(d-1)*4+1
if(!(x>=0&&x<160))return C.d(A.A,x)
x=A.A[x]
break
case 3:x=(d-1)*4+2
if(!(x>=0&&x<160))return C.d(A.A,x)
x=A.A[x]
break
case 2:x=(d-1)*4+3
if(!(x>=0&&x<160))return C.d(A.A,x)
x=A.A[x]
break
default:x=null}return x},
mJ:function mJ(d,e){this.a=d
this.b=e},
DF(d,e,f){var x=E.E1(d,e,f,0,0,0,0,0,!1)
return new E.a5(x==null?new E.lH(d,e,f,0,0,0,0,0).$0():x,0,!1)},
I7(d){return D.a.cq(D.c.tE(C.d2(d)&1048575,16),5,"0")},
NF(d){var x
if(d>=1){x=$.l9()
if(!(d<256))return C.d(x,d)
x=x[d]}else x=C.L(C.bq(d,"n","must be >= 1"))
return x},
Me(){var x,w,v,u,t,s=new Uint8Array(256)
for(x=0;x<8;++x){w=D.c.pY(1,x)
if(!(x<256))return C.d(s,x)
s[x]=w}for(x=8;x<256;++x){w=s[x-4]
v=s[x-5]
u=s[x-6]
t=s[x-8]
if(!(x<256))return C.d(s,x)
s[x]=w^v^u^t}return s},
Mf(){var x,w,v=new Uint8Array(256)
for(x=0;x<255;++x){w=$.pa()[x]
if(!(w<256))return C.d(v,w)
v[w]=x}return v},
N7(d){var x,w=d<<10>>>0
for(x=w;D.c.gbr(x)>=11;)x=(x^D.c.dd(1335,D.c.gbr(x)-11))>>>0
return((w|x)^21522)>>>0},
N8(d){var x,w=d<<12>>>0
for(x=w;D.c.gbr(x)>=13;)x=(x^D.c.dd(7973,D.c.gbr(x)-13))>>>0
return(w|x)>>>0}},A
J=c[1]
C=c[0]
D=c[2]
E=c[14]
F=c[16]
B=a.updateHolder(c[7],B)
A=c[17]
B.iO.prototype={
t(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=new B.ts(C.a([],y.v))
j.qC(l.c)
x=l.f
w=B.Kj(x,j,1)
v=B.Kl(new B.tq(w,x,w*4+17,j))
u=v.a
t=new C.aE("")
for(j=v.e,x=j.length,s=u-1,r=0;r<u;++r)for(q=r*u,p=u<=r,o=r+4,n=0;n<u;++n){if(p)C.L(C.aA(r,0,s,"row",k))
if(u<=n)C.L(C.aA(n,0,s,"col",k))
m=q+n
if(!(m<x))return C.d(j,m)
if(j[m]===2)t.a+="M"+(n+4)+" "+o+"h1v1h-1z"}j=""+(u+8)
x=C.a(["codigo-qr"],y.s)
s=l.e
if(s!=null)x.push(s)
x=D.b.T(x," ")
s=y.N
s=C.f(["role","img","aria-label",l.d,"shape-rendering","crispEdges"],s,s)
q=y.i
p=E.I5(C.a([],q),k,"codigo-qr-fondo",j,j,k,k)
o=t.a
return E.aN(C.a([p,E.at(C.a([],q),k,"codigo-qr-modulos",o.charCodeAt(0)==0?o:o)],q),s,x,"0 0 "+j+" "+j)}}
B.oy.prototype={
t(d){var x=null
return new C.M("article",x,this.d,x,this.f,x,this.w,x)}}
B.oQ.prototype={
t(d){var x=this
return new C.M("h2",x.c,x.d,null,x.f,null,x.w,null)}}
B.oC.prototype={
t(d){var x=null,w=y.N
return new C.M("blockquote",x,this.e,x,C.t(w,w),x,this.x,x)}}
B.p5.prototype={
t(d){var x=null
return new C.M("ul",x,this.d,x,x,x,this.w,x)}}
B.oG.prototype={
t(d){var x=this,w=y.N
w=C.t(w,w)
w.A(0,x.r)
return new C.M("dialog",null,x.e,null,w,x.w,x.x,null)}}
B.e3.prototype={
gnF(){return $.lB.i(0,this)}}
B.eO.prototype={
gU(){var x,w,v,u,t,s,r,q,p=this,o=null,n=$.lB.i(0,p)
A:{x=y.X
w=x.b(n)
v=o
if(w){v=n.d$.gan()
u=v
u=C.j(p).c.b(u)}else u=!1
if(u){x=w?v:n.d$.gan()
C.j(p).c.a(x)
break A}t=n instanceof C.T
s=o
u=!1
if(t){r=n.c.a
q=x.b(r)
if(q){s=(r==null?x.a(r):r).d$.gan()
u=s
u=C.j(p).c.b(u)}}else{r=o
q=!1}if(u){if(q)x=s
else{u=t?r:n.c.a
s=(u==null?x.a(u):u).d$.gan()
x=s}C.j(p).c.a(x)
break A}x=o
break A}return x}}
B.b1.prototype={
k(d){if(C.bP(this)===A.jO)return"[GlobalKey#"+B.I7(this)+"]"
return"["+("<optimized out>#"+B.I7(this))+"]"}}
B.tp.prototype={
gl(d){return this.b},
aJ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(e===0)return
x=k.b
w=x+e
k.nR(D.c.b6(w+7,3))
if(e===8&&(x&7)===0&&d>=0&&d<=255){v=k.a
u=D.c.b6(x,3)
v.$flags&2&&C.a9(v)
if(!(u<v.length))return C.d(v,u)
v[u]=d
k.b=w
return}for(v=k.a,u=v.length,t=v.$flags|0,s=e;s>0;s=o){r=D.c.b6(x,3)
q=8-(x&7)
p=s<q?s:q
o=s-p
n=D.c.lX(d,o)
m=D.c.dd(1,p)
if(!(r<u))return C.d(v,r)
l=v[r]
m=D.c.dd((n&m-1)>>>0,q-p)
t&2&&C.a9(v)
v[r]=(l|m)>>>0
x+=p}k.b=w},
k(d){var x,w,v,u,t,s,r,q,p,o=this.b,n=new Uint8Array(o),m=D.c.b6(o,3)
for(x=this.a,w=x.length,v=0,u=0;u<m;++u){if(!(u<w))return C.d(x,u)
t=x[u]
for(s=7;s>=0;--s,v=r){r=v+1
q=D.c.f2(t,s)
if(!(v>=0&&v<o))return C.d(n,v)
n[v]=(q&1)+48}}p=o&7
if(p>0){if(!(m<w))return C.d(x,m)
t=x[m]
for(u=0;u<p;++u,v=r){r=v+1
x=D.c.f2(t,7-u)
if(!(v>=0&&v<o))return C.d(n,v)
n[v]=(x&1)+48}}return C.fe(n,0,null)},
nR(d){var x,w,v=this.a,u=v.length
if(u<d){x=u===0?4:u*2
while(x<d)x*=2
w=new Uint8Array(x)
D.j.aM(w,0,u,v)
this.a=w}}}
B.jr.prototype={
gl(d){return this.b.length},
gbr(d){return this.b.length*8},
c2(d){var x,w,v
for(x=this.b,w=x.length,v=0;v<w;++v)d.aJ(x[v],8)},
$if4:1,
gd3(){return A.iD}}
B.mH.prototype={
c2(d){var x,w,v,u,t=this.a,s=t.length,r=D.c.Y(s,3),q=s-r
for(x=0;x<q;x+=3){w=t[x]
v=x+1
if(!(v<s))return C.d(t,v)
v=t[v]
u=x+2
if(!(u<s))return C.d(t,u)
d.aJ(w*100+v*10+t[u],10)}switch(r){case 2:w=s-2
if(!(w>=0))return C.d(t,w)
w=t[w]
v=s-1
if(!(v>=0))return C.d(t,v)
d.aJ(w*10+t[v],7)
break
case 1:d.aJ(D.j.gaw(t),4)
break}},
gl(d){return this.a.length},
gbr(d){var x=this.a.length,w=D.c.Y(x,3),v=(x/3|0)*10
if(w===1)v+=4
else if(w===2)v+=7
return v},
$if4:1,
gd3(){return A.iB}}
B.mE.prototype={
c2(d){var x,w,v,u,t,s=this.a,r=s.length,q=D.c.Y(r,2),p=r-q
for(x=0;x<p;x+=2){w=$.ES()
v=J.ak(w)
u=v.i(w,s.charCodeAt(x))
u.toString
t=x+1
if(!(t<r))return C.d(s,t)
t=v.i(w,s.charCodeAt(t))
t.toString
d.aJ(u*45+t,11)}if(q>0){w=$.ES()
v=r-1
if(!(v>=0))return C.d(s,v)
v=J.aK(w,s.charCodeAt(v))
v.toString
d.aJ(v,6)}},
gl(d){return this.a.length},
gbr(d){var x=this.a.length,w=D.c.Y(x,2),v=D.c.L(x,2)*11
return w===1?v+6:v},
$if4:1,
gd3(){return A.iC}}
B.mF.prototype={
gd3(){return A.iE},
gl(d){return 0},
gbr(d){var x,w=this.a
A:{if(w<128){x=8
break A}if(w<16384){x=16
break A}x=24
break A}return x},
c2(d){var x=this.a
if(x<128)d.aJ(x,8)
else if(x<16384)d.aJ(x|32768,16)
else d.aJ(x|12582912,24)},
$if4:1}
B.mG.prototype={
P(){return"QrErrorCorrectLevel."+this.b}}
B.m0.prototype={
k(d){return"Input too long. "+this.a+" > "+this.b},
$ia8:1}
B.hx.prototype={
P(){return"QrMode."+this.b},
iY(d){var x,w=null
if(d<1||d>40)throw C.e(C.aA(d,1,40,"type",w))
if(d<10){x=8
switch(this.a){case 0:x=10
break
case 1:x=9
break
case 2:break
case 3:break
case 4:x=0
break
default:x=w}return x}else if(d<27){switch(this.a){case 0:x=12
break
case 1:x=11
break
case 2:x=16
break
case 3:x=10
break
case 4:x=0
break
default:x=w}return x}else{switch(this.a){case 0:x=14
break
case 1:x=13
break
case 2:x=16
break
case 3:x=12
break
case 4:x=0
break
default:x=w}return x}}}
B.ts.prototype={
qC(d){var x,w,v,u
for(x=B.Kk(d),w=x.length,v=this.a,u=0;u<x.length;x.length===w||(0,C.ao)(x),++u)D.b.p(v,x[u])}}
B.mI.prototype={
i(d,e){var x
C.X(e)
x=this.a
if(!(e>=0&&e<x.length))return C.d(x,e)
return x[e]},
gl(d){return this.a.length},
rK(d){var x,w,v,u,t,s,r,q,p="must be >= 1",o=d.a,n=o.length,m=this.a,l=m.length,k=l+n-1,j=new Uint8Array(k)
for(x=0;x<l;++x){w=m[x]
if(w===0)continue
if(w>=1){v=$.l9()
if(!(w<256))return C.d(v,w)
u=v[w]}else u=C.L(C.bq(w,"n",p))
for(t=0;t<n;++t){s=o[t]
if(s===0)continue
v=x+t
if(!(v<k))return C.d(j,v)
r=j[v]
if(s>=1){q=$.l9()
if(!(s<256))return C.d(q,s)
q=q[s]}else q=C.L(C.bq(s,"n",p))
q=$.pa()[D.c.Y(u+q,255)]
if(!(v<k))return C.d(j,v)
j[v]=(r^q)>>>0}}return new B.mI(j)},
rI(d){var x,w,v,u,t,s,r,q,p,o,n="must be >= 1",m=d.a,l=m.length,k=this.a,j=k.length-l
if(j<0)return this
x=new Uint8Array(E.Cg(k))
w=j+1
if(0>=l)return C.d(m,0)
v=B.NF(m[0])
for(k=x.length,u=0;u<w;++u){if(!(u<k))return C.d(x,u)
t=x[u]
if(t===0)continue
if(t>=1){j=$.l9()
if(!(t<256))return C.d(j,t)
j=j[t]}else j=C.L(C.bq(t,"n",n))
s=j-v
for(r=0;r<l;++r){q=m[r]
if(q===0)continue
j=u+r
if(!(j<k))return C.d(x,j)
p=x[j]
if(q>=1){o=$.l9()
if(!(q<256))return C.d(o,q)
o=o[q]}else o=C.L(C.bq(q,"n",n))
o=$.pa()[D.c.Y(o+s,255)]
x.$flags&2&&C.a9(x)
x[j]=(p^o)>>>0}}return B.tt(D.j.m_(x,w),0)}}
B.tq.prototype={
snG(d){this.e=y.T.a(d)}}
B.js.prototype={
pw(d,e,f){var x=this.e,w=d*this.a+e,v=f?2:1
x.$flags&2&&C.a9(x)
if(!(w>=0&&w<x.length))return C.d(x,w)
x[w]=v},
hS(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
for(x=this.e,w=this.a,v=-1;v<=7;++v){u=d+v
if(u<=-1||w<=u)continue
for(u*=w,t=0<=v,s=v<=6,r=v!==0,q=v===6,p=2<=v,o=v<=4,n=-1;n<=7;++n){m=e+n
if(m<=-1||w<=m)continue
l=!1
if(t)if(s)l=n===0||n===6
k=!0
if(!l){l=!1
if(0<=n)if(n<=6)l=!r||q
if(!l){l=p&&o&&2<=n&&n<=4
k=l}}m=u+m
l=k?2:1
x.$flags&2&&C.a9(x)
if(!(m>=0&&m<x.length))return C.d(x,m)
x[m]=l}}},
pW(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.b-1
if(!(g>=0&&g<40))return C.d(A.bF,g)
x=A.bF[g]
for(g=x.length,w=this.e,v=this.a,u=w.length,t=0;t<g;++t)for(s=0;s<g;++s){r=x[t]
q=x[s]
p=r*v+q
if(!(p<u))return C.d(w,p)
if(w[p]!==0)continue
for(o=-2;o<=2;++o)for(p=(r+o)*v,n=o!==-2,m=o!==2,l=o===0,k=-2;k<=2;++k){j=!0
if(n)if(m){if(k!==-2)if(k!==2)i=l&&k===0
else i=j
else i=j
j=i}i=p+(q+k)
h=j?2:1
w.$flags&2&&C.a9(w)
if(!(i>=0&&i<u))return C.d(w,i)
w[i]=h}}},
pX(){var x,w,v,u,t,s,r,q
for(x=this.a,w=x-8,v=this.e,u=v.length,t=8;t<w;++t){s=t*x+6
if(!(s<u))return C.d(v,s)
if(v[s]!==0)continue
r=(t&1)===0?2:1
v.$flags&2&&C.a9(v)
v[s]=r}for(x=6*x,q=8;q<w;++q){s=x+q
if(!(s<u))return C.d(v,s)
if(v[s]!==0)continue
r=(q&1)===0?2:1
v.$flags&2&&C.a9(v)
v[s]=r}},
kz(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=B.N7((o.c.a<<3|d)>>>0)
for(x=o.a,w=x-15,v=o.e,u=!e,t=v.$flags|0,s=0;s<15;++s){r=u&&(D.c.cc(n,s)&1)===1
if(s<6){q=s*x+8
p=r?2:1
t&2&&C.a9(v)
if(!(q<v.length))return C.d(v,q)
v[q]=p}else if(s<8){q=(s+1)*x+8
p=r?2:1
t&2&&C.a9(v)
if(!(q<v.length))return C.d(v,q)
v[q]=p}else{q=(w+s)*x+8
p=r?2:1
t&2&&C.a9(v)
if(!(q>=0&&q<v.length))return C.d(v,q)
v[q]=p}}for(w=8*x,s=0;s<15;++s){r=u&&(D.c.cc(n,s)&1)===1
if(s<8){q=w+(x-s-1)
p=r?2:1
t&2&&C.a9(v)
if(!(q>=0&&q<v.length))return C.d(v,q)
v[q]=p}else{q=15-s-1
if(s<9){q=w+(q+1)
p=r?2:1
t&2&&C.a9(v)
if(!(q<v.length))return C.d(v,q)
v[q]=p}else{q=w+q
p=r?2:1
t&2&&C.a9(v)
if(!(q<v.length))return C.d(v,q)
v[q]=p}}}o.pw(x-8,8,u)},
kA(d){var x,w,v,u,t,s,r,q=B.N8(this.b)
for(x=this.a,w=this.e,v=!d,u=0;u<18;++u){t=v&&(D.c.cc(q,u)&1)===1
s=D.c.L(u,3)*x+(D.c.Y(u,3)+x-8-3)
r=t?2:1
w.$flags&2&&C.a9(w)
if(!(s>=0&&s<w.length))return C.d(w,s)
w[s]=r}for(u=0;u<18;++u){t=v&&(D.c.cc(q,u)&1)===1
s=(D.c.Y(u,3)+x-8-3)*x+D.c.L(u,3)
r=t?2:1
w.$flags&2&&C.a9(w)
if(!(s>=0&&s<w.length))return C.d(w,s)
w[s]=r}},
oW(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
y.L.a(d)
x=this.a
w=x-1
for(v=this.e,u=d.length,t=v.length,s=v.$flags|0,r=w,q=-1,p=0;r>0;r-=2){if(r===6)--r
for(;;){if(!(0<=w&&w<x))break
for(o=w*x,n=0;n<2;++n){m=o+(r-n)
if(!(m>=0&&m<t))return C.d(v,m)
if(v[m]!==0)continue
l=p>>>3
k=p+1
j=l<u&&(D.c.f2(d[l],7-(p&7))&1)===1
i=D.bC.mp(j,!1)?2:1
s&2&&C.a9(v)
v[m]=i
p=k}w+=q}w-=q
q=-q}},
n0(d,e){var x,w,v,u,t,s,r,q,p,o=B.Ms(d)
for(x=this.a,w=e.length,v=this.e,u=v.length,t=v.$flags|0,s=0,r=0;r<x;++r)for(q=0;q<x;++q,++s){if(!(s>=0&&s<w))return C.d(e,s)
if(e[s]===0&&o.$2(r,q)){if(!(s<u))return C.d(v,s)
p=v[s]
t&2&&C.a9(v)
v[s]=p^3}}}}
B.mJ.prototype={}
var z=a.updateTypes([])
B.qA.prototype={
$0(){var x,w,v,u,t,s,r=null
try{r=this.a.$0()}catch(v){x=C.F(v)
w=C.as(v)
u=x
t=w
s=C.kX(u,t)
u=new C.aD(u,t)
this.b.aj(u)
return}this.b.c8(r)},
$S:0}
B.tr.prototype={
$1(d){return C.X(d)>255},
$S:99}
B.to.prototype={
$0(){var x,w=C.bc(91,null,!1,y.I)
for(x=0;x<45;++x)D.b.j(w,"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:".charCodeAt(x),x)
return w},
$S:100}
B.Ci.prototype={
$2(d,e){return(d+e&1)===0},
$S:7}
B.Cj.prototype={
$2(d,e){return(d&1)===0},
$S:7}
B.Ck.prototype={
$2(d,e){return D.c.Y(e,3)===0},
$S:7}
B.Cl.prototype={
$2(d,e){return D.c.Y(d+e,3)===0},
$S:7}
B.Cm.prototype={
$2(d,e){return(D.c.L(d,2)+D.c.L(e,3)&1)===0},
$S:7}
B.Cn.prototype={
$2(d,e){var x=d*e
return D.c.Y(x,2)+D.c.Y(x,3)===0},
$S:7}
B.Co.prototype={
$2(d,e){var x=d*e
return(D.c.Y(x,2)+D.c.Y(x,3)&1)===0},
$S:7}
B.Cp.prototype={
$2(d,e){return(D.c.Y(d*e,3)+D.c.Y(d+e,2)&1)===0},
$S:7};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(C.ce,[B.qA,B.to])
x(E.E,[B.iO,B.oy,B.oQ,B.oC,B.p5,B.oG])
w(B.e3,E.cD)
w(B.eO,B.e3)
w(B.b1,B.eO)
x(C.o,[B.tp,B.jr,B.mH,B.mE,B.mF,B.m0,B.ts,B.mI,B.tq,B.js,B.mJ])
w(B.tr,C.aT)
x(C.cO,[B.mG,B.hx])
x(C.df,[B.Ci,B.Cj,B.Ck,B.Cl,B.Cm,B.Cn,B.Co,B.Cp])})()
C.cR(b.typeUniverse,JSON.parse('{"iO":{"E":[],"q":[]},"oy":{"E":[],"q":[]},"oQ":{"E":[],"q":[]},"oC":{"E":[],"q":[]},"p5":{"E":[],"q":[]},"oG":{"E":[],"q":[]},"eO":{"e3":[],"cD":[]},"b1":{"eO":["1"],"e3":[],"cD":[]},"e3":{"cD":[]},"jr":{"f4":[]},"mH":{"f4":[]},"mE":{"f4":[]},"mF":{"f4":[]},"m0":{"a8":[]}}'))
var y=(function rtii(){var x=C.a_
return{V:x("bT"),i:x("B<q>"),S:x("B<p<h>>"),v:x("B<f4>"),J:x("B<mJ>"),s:x("B<b>"),t:x("B<h>"),L:x("p<h>"),X:x("bM"),N:x("b"),T:x("p<h>?"),I:x("h?")}})();(function constants(){var x=a.makeConstList
A.aC=new C.af(6e4)
A.ej=x([6,18],y.t)
A.ek=x([6,22],y.t)
A.en=x([6,26],y.t)
A.et=x([6,30],y.t)
A.ez=x([6,34],y.t)
A.el=x([6,22,38],y.t)
A.em=x([6,24,42],y.t)
A.eo=x([6,26,46],y.t)
A.es=x([6,28,50],y.t)
A.eu=x([6,30,54],y.t)
A.ey=x([6,32,58],y.t)
A.eA=x([6,34,62],y.t)
A.ep=x([6,26,46,66],y.t)
A.eq=x([6,26,48,70],y.t)
A.er=x([6,26,50,74],y.t)
A.ev=x([6,30,54,78],y.t)
A.ew=x([6,30,56,82],y.t)
A.ex=x([6,30,58,86],y.t)
A.eB=x([6,34,62,90],y.t)
A.ei=x([6,28,50,72,94],y.t)
A.fP=x([6,26,50,74,98],y.t)
A.hF=x([6,30,54,78,102],y.t)
A.fp=x([6,28,54,80,106],y.t)
A.h4=x([6,32,58,84,110],y.t)
A.f4=x([6,30,58,86,114],y.t)
A.eS=x([6,34,62,90,118],y.t)
A.ih=x([6,26,50,74,98,122],y.t)
A.hn=x([6,30,54,78,102,126],y.t)
A.hV=x([6,26,52,78,104,130],y.t)
A.fV=x([6,30,56,82,108,134],y.t)
A.i8=x([6,34,60,86,112,138],y.t)
A.eG=x([6,30,58,86,114,142],y.t)
A.hQ=x([6,34,62,90,118,146],y.t)
A.fT=x([6,30,54,78,102,126,150],y.t)
A.hd=x([6,24,50,76,102,128,154],y.t)
A.fy=x([6,28,54,80,106,132,158],y.t)
A.h_=x([6,32,58,84,110,136,162],y.t)
A.dB=x([6,26,54,82,110,138,166],y.t)
A.f5=x([6,30,58,86,114,142,170],y.t)
A.bF=x([F.hs,A.ej,A.ek,A.en,A.et,A.ez,A.el,A.em,A.eo,A.es,A.eu,A.ey,A.eA,A.ep,A.eq,A.er,A.ev,A.ew,A.ex,A.eB,A.ei,A.fP,A.hF,A.fp,A.h4,A.f4,A.eS,A.ih,A.hn,A.hV,A.fV,A.i8,A.eG,A.hQ,A.fT,A.hd,A.fy,A.h_,A.dB,A.f5],y.S)
A.dN=x([1,26,19],y.t)
A.dM=x([1,26,16],y.t)
A.dL=x([1,26,13],y.t)
A.dO=x([1,26,9],y.t)
A.dS=x([1,44,34],y.t)
A.dR=x([1,44,28],y.t)
A.dQ=x([1,44,22],y.t)
A.dP=x([1,44,16],y.t)
A.dU=x([1,70,55],y.t)
A.dT=x([1,70,44],y.t)
A.e1=x([2,35,17],y.t)
A.e0=x([2,35,13],y.t)
A.dJ=x([1,100,80],y.t)
A.e3=x([2,50,32],y.t)
A.e2=x([2,50,24],y.t)
A.ed=x([4,25,9],y.t)
A.dK=x([1,134,108],y.t)
A.e4=x([2,67,43],y.t)
A.f8=x([2,33,15,2,34,16],y.t)
A.eZ=x([2,33,11,2,34,12],y.t)
A.e5=x([2,86,68],y.t)
A.eg=x([4,43,27],y.t)
A.ef=x([4,43,19],y.t)
A.ee=x([4,43,15],y.t)
A.e6=x([2,98,78],y.t)
A.eh=x([4,49,31],y.t)
A.fR=x([2,32,14,4,33,15],y.t)
A.fz=x([4,39,13,1,40,14],y.t)
A.dZ=x([2,121,97],y.t)
A.h0=x([2,60,38,2,61,39],y.t)
A.hG=x([4,40,18,2,41,19],y.t)
A.hP=x([4,40,14,2,41,15],y.t)
A.e_=x([2,146,116],y.t)
A.dY=x([3,58,36,2,59,37],y.t)
A.fG=x([4,36,16,4,37,17],y.t)
A.hL=x([4,36,12,4,37,13],y.t)
A.h6=x([2,86,68,2,87,69],y.t)
A.eV=x([4,69,43,1,70,44],y.t)
A.ia=x([6,43,19,2,44,20],y.t)
A.h5=x([6,43,15,2,44,16],y.t)
A.eb=x([4,101,81],y.t)
A.hb=x([1,80,50,4,81,51],y.t)
A.fg=x([4,50,22,4,51,23],y.t)
A.hj=x([3,36,12,8,37,13],y.t)
A.hH=x([2,116,92,2,117,93],y.t)
A.eL=x([6,58,36,2,59,37],y.t)
A.fs=x([4,46,20,6,47,21],y.t)
A.eN=x([7,42,14,4,43,15],y.t)
A.ec=x([4,133,107],y.t)
A.hX=x([8,59,37,1,60,38],y.t)
A.i2=x([8,44,20,4,45,21],y.t)
A.id=x([12,33,11,4,34,12],y.t)
A.fC=x([3,145,115,1,146,116],y.t)
A.eE=x([4,64,40,5,65,41],y.t)
A.hw=x([11,36,16,5,37,17],y.t)
A.fA=x([11,36,12,5,37,13],y.t)
A.fN=x([5,109,87,1,110,88],y.t)
A.h1=x([5,65,41,5,66,42],y.t)
A.fe=x([5,54,24,7,55,25],y.t)
A.fi=x([11,36,12,7,37,13],y.t)
A.f1=x([5,122,98,1,123,99],y.t)
A.hz=x([7,73,45,3,74,46],y.t)
A.fB=x([15,43,19,2,44,20],y.t)
A.fk=x([3,45,15,13,46,16],y.t)
A.fL=x([1,135,107,5,136,108],y.t)
A.dC=x([10,74,46,1,75,47],y.t)
A.hf=x([1,50,22,15,51,23],y.t)
A.eU=x([2,42,14,17,43,15],y.t)
A.fY=x([5,150,120,1,151,121],y.t)
A.fr=x([9,69,43,4,70,44],y.t)
A.fI=x([17,50,22,1,51,23],y.t)
A.hD=x([2,42,14,19,43,15],y.t)
A.fh=x([3,141,113,4,142,114],y.t)
A.i9=x([3,70,44,11,71,45],y.t)
A.eK=x([17,47,21,4,48,22],y.t)
A.e8=x([9,39,13,16,40,14],y.t)
A.eT=x([3,135,107,5,136,108],y.t)
A.f2=x([3,67,41,13,68,42],y.t)
A.hR=x([15,54,24,5,55,25],y.t)
A.i5=x([15,43,15,10,44,16],y.t)
A.dW=x([4,144,116,4,145,117],y.t)
A.dG=x([17,68,42],y.t)
A.eH=x([17,50,22,6,51,23],y.t)
A.fE=x([19,46,16,6,47,17],y.t)
A.fx=x([2,139,111,7,140,112],y.t)
A.dH=x([17,74,46],y.t)
A.eI=x([7,54,24,16,55,25],y.t)
A.e7=x([34,37,13],y.t)
A.h7=x([4,151,121,5,152,122],y.t)
A.hi=x([4,75,47,14,76,48],y.t)
A.fq=x([11,54,24,14,55,25],y.t)
A.dD=x([16,45,15,14,46,16],y.t)
A.i_=x([6,147,117,4,148,118],y.t)
A.fd=x([6,73,45,14,74,46],y.t)
A.dX=x([11,54,24,16,55,25],y.t)
A.fM=x([30,46,16,2,47,17],y.t)
A.f0=x([8,132,106,4,133,107],y.t)
A.e9=x([8,75,47,13,76,48],y.t)
A.hM=x([7,54,24,22,55,25],y.t)
A.eJ=x([22,45,15,13,46,16],y.t)
A.i0=x([10,142,114,2,143,115],y.t)
A.fJ=x([19,74,46,4,75,47],y.t)
A.eR=x([28,50,22,6,51,23],y.t)
A.fW=x([33,46,16,4,47,17],y.t)
A.eO=x([8,152,122,4,153,123],y.t)
A.h3=x([22,73,45,3,74,46],y.t)
A.hJ=x([8,53,23,26,54,24],y.t)
A.fb=x([12,45,15,28,46,16],y.t)
A.eM=x([3,147,117,10,148,118],y.t)
A.hO=x([3,73,45,23,74,46],y.t)
A.fF=x([4,54,24,31,55,25],y.t)
A.hC=x([11,45,15,31,46,16],y.t)
A.fU=x([7,146,116,7,147,117],y.t)
A.ie=x([21,73,45,7,74,46],y.t)
A.fK=x([1,53,23,37,54,24],y.t)
A.fD=x([19,45,15,26,46,16],y.t)
A.ib=x([5,145,115,10,146,116],y.t)
A.fm=x([19,75,47,10,76,48],y.t)
A.hN=x([15,54,24,25,55,25],y.t)
A.hK=x([23,45,15,25,46,16],y.t)
A.ic=x([13,145,115,3,146,116],y.t)
A.hx=x([2,74,46,29,75,47],y.t)
A.eD=x([42,54,24,1,55,25],y.t)
A.eX=x([23,45,15,28,46,16],y.t)
A.dF=x([17,145,115],y.t)
A.hE=x([10,74,46,23,75,47],y.t)
A.ea=x([10,54,24,35,55,25],y.t)
A.hg=x([19,45,15,35,46,16],y.t)
A.fO=x([17,145,115,1,146,116],y.t)
A.ii=x([14,74,46,21,75,47],y.t)
A.f3=x([29,54,24,19,55,25],y.t)
A.hy=x([11,45,15,46,46,16],y.t)
A.eW=x([13,145,115,6,146,116],y.t)
A.hA=x([14,74,46,23,75,47],y.t)
A.hl=x([44,54,24,7,55,25],y.t)
A.hv=x([59,46,16,1,47,17],y.t)
A.hk=x([12,151,121,7,152,122],y.t)
A.f7=x([12,75,47,26,76,48],y.t)
A.eF=x([39,54,24,14,55,25],y.t)
A.hm=x([22,45,15,41,46,16],y.t)
A.fl=x([6,151,121,14,152,122],y.t)
A.dI=x([6,75,47,34,76,48],y.t)
A.hu=x([46,54,24,10,55,25],y.t)
A.fc=x([2,45,15,64,46,16],y.t)
A.i1=x([17,152,122,4,153,123],y.t)
A.eC=x([29,74,46,14,75,47],y.t)
A.he=x([49,54,24,10,55,25],y.t)
A.hS=x([24,45,15,46,46,16],y.t)
A.fS=x([4,152,122,18,153,123],y.t)
A.h2=x([13,74,46,32,75,47],y.t)
A.f9=x([48,54,24,14,55,25],y.t)
A.ig=x([42,45,15,32,46,16],y.t)
A.i6=x([20,147,117,4,148,118],y.t)
A.hW=x([40,75,47,7,76,48],y.t)
A.hZ=x([43,54,24,22,55,25],y.t)
A.ha=x([10,45,15,67,46,16],y.t)
A.eP=x([19,148,118,6,149,119],y.t)
A.fu=x([18,75,47,31,76,48],y.t)
A.eY=x([34,54,24,34,55,25],y.t)
A.fn=x([20,45,15,61,46,16],y.t)
A.A=x([A.dN,A.dM,A.dL,A.dO,A.dS,A.dR,A.dQ,A.dP,A.dU,A.dT,A.e1,A.e0,A.dJ,A.e3,A.e2,A.ed,A.dK,A.e4,A.f8,A.eZ,A.e5,A.eg,A.ef,A.ee,A.e6,A.eh,A.fR,A.fz,A.dZ,A.h0,A.hG,A.hP,A.e_,A.dY,A.fG,A.hL,A.h6,A.eV,A.ia,A.h5,A.eb,A.hb,A.fg,A.hj,A.hH,A.eL,A.fs,A.eN,A.ec,A.hX,A.i2,A.id,A.fC,A.eE,A.hw,A.fA,A.fN,A.h1,A.fe,A.fi,A.f1,A.hz,A.fB,A.fk,A.fL,A.dC,A.hf,A.eU,A.fY,A.fr,A.fI,A.hD,A.fh,A.i9,A.eK,A.e8,A.eT,A.f2,A.hR,A.i5,A.dW,A.dG,A.eH,A.fE,A.fx,A.dH,A.eI,A.e7,A.h7,A.hi,A.fq,A.dD,A.i_,A.fd,A.dX,A.fM,A.f0,A.e9,A.hM,A.eJ,A.i0,A.fJ,A.eR,A.fW,A.eO,A.h3,A.hJ,A.fb,A.eM,A.hO,A.fF,A.hC,A.fU,A.ie,A.fK,A.fD,A.ib,A.fm,A.hN,A.hK,A.ic,A.hx,A.eD,A.eX,A.dF,A.hE,A.ea,A.hg,A.fO,A.ii,A.f3,A.hy,A.eW,A.hA,A.hl,A.hv,A.hk,A.f7,A.eF,A.hm,A.fl,A.dI,A.hu,A.fc,A.i1,A.eC,A.he,A.hS,A.fS,A.h2,A.f9,A.ig,A.i6,A.hW,A.hZ,A.ha,A.eP,A.fu,A.eY,A.fn],y.S)
A.iz=new B.mG(0,"medium")
A.iA=new B.mG(2,"high")
A.iB=new B.hx(1,0,"numeric")
A.iC=new B.hx(2,1,"alphaNumeric")
A.iD=new B.hx(4,2,"byte")
A.iE=new B.hx(7,4,"eci")
A.jO=C.bg("b1<J>")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"OM","ET",()=>C.a1("^[0-9]+$",!0))
x($,"OL","Im",()=>C.a1("^[-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+./:]+$",!0))
x($,"OK","ES",()=>new B.to().$0())
x($,"Py","l9",()=>B.Mf())
x($,"Pt","pa",()=>B.Me())})()};
(a=>{a["HHNfYYgdqPPFKycQsouwWQK8Z6I="]=a.current})($__dart_deferred_initializers__);
//# sourceMappingURL=main.client.dart.js_3.part.js.map
