((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,E,B={
NH(d,e){var w,v,u,t,s,r,q,p,o=A.Dm(d,A.a1("\\{(\\w+)\\}",!0),x.G.a(x.I.a(new B.D3(e))),null),n=A.a([],x.p)
for(w=A.a1("\\*\\*(.+?)\\*\\*|\\*(.+?)\\*|(\xab[^\xbb]*\xbb)|\\u0000",!0).cT(0,o),w=new A.hO(w.a,w.b,w.c),v=x.d,u=0;w.n();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
if(r>u)E.b.p(n,new A.d8("",E.a.v(o,u,r)))
q=s.length
if(1>=q)return A.d(s,1)
p=s[1]
if(p!=null){q=p
q.toString
E.b.p(n,new A.d8("b",q))}else{if(2>=q)return A.d(s,2)
p=s[2]
if(p!=null){q=p
q.toString
E.b.p(n,new A.d8("i",q))}else{if(3>=q)return A.d(s,3)
q=s[3]
if(q!=null){q=q
q.toString
E.b.p(n,new A.d8("b",q))}else E.b.p(n,new A.d8("compartir",""))}}u=r+s[0].length}if(u<o.length)E.b.p(n,new A.d8("",E.a.a2(o,u)))
return n},
D3:function D3(d){this.a=d},
J1(){return new B.dd(null)},
KU(d,e){return new B.bK(d.a,d.b,d.c,d.d,d.e,d.f,e)},
nu(d){return C.bp(A.r(A.c(b.G.document).baseURI),0,null).ec(d).k(0)},
KV(d){var w,v,u=E.a.bI(E.a.ac(d),A.a1("\\s+",!0)),t=A.a2(u),s=t.h("aw<1>"),r=A.ad(new A.aw(u,t.h("A(1)").a(new B.wm()),s),s.h("l.E"))
if(r.length===0)return"?"
u=E.b.ga7(r)
t=x.N
s=x.L
s.h("b(l.E)").a(B.EB())
s=s.h("l.E")
u=A.cF(new A.hD(u),B.EB(),s,t)
w=u.b.$1(J.iv(u.a))
if(r.length>1){u=A.cF(new A.hD(E.b.gaw(r)),B.EB(),s,t)
v=u.b.$1(J.iv(u.a))}else v=""
return(w+v).toUpperCase()},
Eb(d){return""+C.E_(d)+" h "+E.a.cq(E.c.k(C.E0(d)),2,"0")},
Gs(d){var w
if(d==null)return"Aucune connexion enregistr\xe9e"
w=C.jq(d)-1
if(!(w>=0&&w<12))return A.d(D.aa,w)
return""+C.jp(d)+" "+D.aa[w]+" "+C.d1(d)+" \xe0 "+B.Eb(d)},
Ec(d){var w,v,u,t,s,r
if(d==null)return"Jamais"
w=new C.a5(Date.now(),0,!1)
v=w.ap(d).a
if(E.c.L(v,1e6)<60)return"\xc0 l\u2019instant"
u=E.c.L(v,6e7)
if(u<60)return"Il y a "+u+" min"
t=G.DF(C.d1(d),C.jq(d),C.jp(d))
s=E.c.L(G.DF(C.d1(w),C.jq(w),C.jp(w)).ap(t).a,864e8)
if(s===0)return"Il y a "+E.c.L(v,36e8)+" h"
if(s===1)return"Hier \xe0 "+B.Eb(d)
r=C.d1(d)===C.d1(w)?"":" "+C.d1(d)
v=C.jq(d)-1
if(!(v>=0&&v<12))return A.d(D.aa,v)
return""+C.jp(d)+" "+D.aa[v]+r+" \xe0 "+B.Eb(d)},
Gu(){var w,v,u=null,t=x.i,s=A.a([new C.k(u,"carte-marco",u,u,A.a([],t),u)],t)
for(w=x.N,v=0;v<4;++v)s.push(new C.dR("0 0 20 20","carte-coin carte-coin--"+D.bI[v],A.f(["aria-hidden","true"],w,w),A.a([new C.bv("M1 19V6a5 5 0 0 1 5-5h13","carte-coin-trait",u,A.a([],t),u),new C.bv(y.h,"carte-coin-point",u,A.a([],t),u)],t),u))
return s},
Gz(){var w,v,u=null,t=x.i,s=A.a([new C.k(u,"carte-marco guia-marco",u,u,A.a([],t),u)],t)
for(w=x.N,v=0;v<4;++v)s.push(new C.dR("0 0 20 20","carte-coin guia-coin carte-coin--"+D.bI[v],A.f(["aria-hidden","true"],w,w),A.a([new C.bv("M1 19V6a5 5 0 0 1 5-5h13","carte-coin-trait",u,A.a([],t),u),new C.bv(y.h,"carte-coin-point",u,A.a([],t),u)],t),u))
return s},
GA(d,e){var w,v,u=x.N
u=A.f(["aria-hidden","true"],u,u)
w=D.io.i(0,d)
w.toString
v=x.i
return C.aN(A.a([C.at(A.a([],v),null,null,w)],v),u,e,"0 0 24 24")},
k6:function k6(d,e){this.a=d
this.b=e},
fk:function fk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Bp:function Bp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dd:function dd(d){this.a=d},
jR:function jR(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=$
_.f=e
_.x=_.w=_.r=null
_.y=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=""
_.ch=!1
_.db=_.cy=_.cx=_.CW=null
_.dx=!1
_.fr=_.dy=""
_.fy=_.fx=!1
_.go=null
_.id=f
_.k1=g
_.k2=h
_.k3=i
_.k4=j
_.c=_.a=_.p1=_.ok=null},
wH:function wH(d){this.a=d},
wI:function wI(d){this.a=d},
wG:function wG(){},
vY:function vY(d){this.a=d},
vZ:function vZ(d){this.a=d},
w_:function w_(d){this.a=d},
wy:function wy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
w8:function w8(d){this.a=d},
vX:function vX(d,e,f){this.a=d
this.b=e
this.c=f},
vT:function vT(d){this.a=d},
vU:function vU(d){this.a=d},
vV:function vV(d,e){this.a=d
this.b=e},
vW:function vW(d){this.a=d},
vx:function vx(d){this.a=d},
vy:function vy(d,e,f){this.a=d
this.b=e
this.c=f},
vz:function vz(d,e){this.a=d
this.b=e},
vA:function vA(d){this.a=d},
w3:function w3(d,e){this.a=d
this.b=e},
w4:function w4(d){this.a=d},
w7:function w7(d,e){this.a=d
this.b=e},
w5:function w5(d,e){this.a=d
this.b=e},
w6:function w6(){},
wu:function wu(d,e,f){this.a=d
this.b=e
this.c=f},
wv:function wv(d,e,f){this.a=d
this.b=e
this.c=f},
ww:function ww(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
wx:function wx(d,e){this.a=d
this.b=e},
w0:function w0(d,e){this.a=d
this.b=e},
w1:function w1(d,e,f){this.a=d
this.b=e
this.c=f},
w2:function w2(d,e){this.a=d
this.b=e},
we:function we(d){this.a=d},
wf:function wf(d){this.a=d},
wg:function wg(d){this.a=d},
wh:function wh(d,e,f){this.a=d
this.b=e
this.c=f},
wi:function wi(d){this.a=d},
wj:function wj(d){this.a=d},
wk:function wk(d,e){this.a=d
this.b=e},
wl:function wl(d){this.a=d},
wn:function wn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
wB:function wB(d){this.a=d},
wE:function wE(d,e){this.a=d
this.b=e},
wF:function wF(d){this.a=d},
wD:function wD(d){this.a=d},
wC:function wC(d,e){this.a=d
this.b=e},
wa:function wa(d){this.a=d},
wb:function wb(d){this.a=d},
wc:function wc(d){this.a=d},
wd:function wd(d){this.a=d},
w9:function w9(d){this.a=d},
vB:function vB(){},
vC:function vC(){},
vE:function vE(d,e){this.a=d
this.b=e},
vF:function vF(d,e){this.a=d
this.b=e},
vG:function vG(d){this.a=d},
vD:function vD(d){this.a=d},
wq:function wq(d){this.a=d},
wr:function wr(d){this.a=d},
ws:function ws(){},
wt:function wt(d,e){this.a=d
this.b=e},
wp:function wp(d,e){this.a=d
this.b=e},
vM:function vM(d,e){this.a=d
this.b=e},
vN:function vN(d,e,f){this.a=d
this.b=e
this.c=f},
vL:function vL(d,e,f){this.a=d
this.b=e
this.c=f},
vK:function vK(d,e){this.a=d
this.b=e},
vH:function vH(d,e){this.a=d
this.b=e},
vI:function vI(d,e){this.a=d
this.b=e},
vJ:function vJ(d,e){this.a=d
this.b=e},
vO:function vO(d,e){this.a=d
this.b=e},
vP:function vP(d,e){this.a=d
this.b=e},
wA:function wA(d,e){this.a=d
this.b=e},
wz:function wz(d,e){this.a=d
this.b=e},
vR:function vR(d){this.a=d},
vS:function vS(d){this.a=d},
vQ:function vQ(d){this.a=d},
wo:function wo(d,e){this.a=d
this.b=e},
wm:function wm(){},
aV:function aV(d,e){this.c=d
this.a=e},
hQ:function hQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
nK:function nK(d){var _=this
_.d=d
_.f=_.e=!1
_.c=_.a=null},
xj:function xj(d){this.a=d},
xi:function xi(d){this.a=d},
xf:function xf(d){this.a=d},
xg:function xg(d){this.a=d},
xh:function xh(d){this.a=d},
nF:function nF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
nX:function nX(d,e){this.c=d
this.a=e},
Js(d){var w,v=J.P(d.i(0,"activo"),!0),u=d.i(0,"ultima_conexion")
A:{if(typeof u=="string"){w=C.DI(u)
w=w==null?null:w.lC()
break A}w=null
break A}return new B.eK(v,w,A.D(d.i(0,"codigo")),A.C2(d.i(0,"sesiones_revocadas")))},
K3(d){var w,v=A.r(d.i(0,"id")),u=A.D(d.i(0,"creado"))
u=C.DI(u==null?"":u)
u=u==null?null:u.lC()
if(u==null)u=new C.a5(Date.now(),0,!1)
w=A.D(d.i(0,"autor"))
if(w==null)w=""
return new B.bK(v,u,w,A.D(d.i(0,"parentesco")),A.D(d.i(0,"texto")),d.i(0,"audio_ruta")!=null,E.b.io(D.bK,new B.rY(d),new B.rZ()))},
FH(d,e){return new B.cz(d,e)},
eK:function eK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
lM:function lM(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cJ:function cJ(d,e,f){this.c=d
this.a=e
this.b=f},
bK:function bK(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
rY:function rY(d){this.a=d},
rZ:function rZ(){},
ld:function ld(d){this.a=d},
cz:function cz(d,e){this.a=d
this.b=e},
EO(d){return new B.l5(d,null)},
oM:function oM(d,e,f){this.d=d
this.w=e
this.a=f},
oB:function oB(d,e){this.w=d
this.a=e},
oT:function oT(d,e){this.w=d
this.a=e},
l5:function l5(d,e){this.w=d
this.a=e},
KJ(d){return A.cm(A.X(d))}},D,C,F,G,I,H,K,L
J=c[1]
A=c[0]
E=c[2]
B=a.updateHolder(c[3],B)
D=c[15]
C=c[14]
F=c[16]
G=c[7]
I=c[17]
H=c[11]
K=c[12]
L=c[18]
B.k6.prototype={
P(){return"_Etape."+this.b}}
B.fk.prototype={}
B.Bp.prototype={}
B.dd.prototype={
a0(){var w=x.N
return new B.jR($.Id(),D.kr,D.bH,D.B,A.t(w,w),A.dq(w),A.t(w,w))}}
B.jR.prototype={
gc5(){var w=this.e
return w===$?this.e=new B.ld(this.d):w},
a1(){var w,v=this
v.a3()
w=A.cs(new B.wH(v))
v.ok=w
A.c(b.G.document).addEventListener("visibilitychange",w)
v.p1=C.fh(F.bl,new B.wI(v))
v.dr()},
am(){var w,v=this,u=v.ok
if(u!=null)A.c(b.G.document).removeEventListener("visibilitychange",u)
w=v.ax
if(w!=null)w.E()
w=v.p1
if(w!=null)w.E()
v.ar()},
n3(){if(A.r(A.c(b.G.document).visibilityState)!=="visible"||this.f!==D.Z)return
var w=this.x
if(w==null||new C.a5(Date.now(),0,!1).ap(w).a>3e7)this.c4(!0)},
dr(){var w=0,v=A.z(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$dr=A.v(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=r.d
o.sfw(new B.vY(r))
t=4
w=7
return A.n(o.bE(),$async$dr)
case 7:q=e
if(q.a){o=o.gfL()
o=J.P(o==null?null:o.b.i(0,"rol"),"admin")}else o=!1
w=o?8:9
break
case 8:w=10
return A.n(r.h2(),$async$dr)
case 10:w=1
break
case 9:r.m(new B.vZ(r))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(A.F(n) instanceof C.aH)r.m(new B.w_(r))
else throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$dr,v)},
hK(d,e,f,g){var w,v=this
x.Z.a(g)
if(v.c==null)return
w=v.ax
if(w!=null)w.E()
v.m(new B.wy(v,d,f,e,g))
v.ax=A.aO(C.eG(0,0,f||e!=null?8:5),v.gjN())},
eT(d){return this.hK(d,null,!1,null)},
hJ(d,e){return this.hK(d,null,e,null)},
p8(d,e,f){return this.hK(d,e,!1,f)},
hs(){var w=this,v=w.ax
if(v!=null)v.E()
if(w.c!=null&&w.at!=null)w.m(new B.w8(w))},
du(d){if(d.b)return this.hm(d.a)
this.hJ(d.a,!0)},
jB(d,e){var w=this
if(w.c==null)return
w.hs()
w.m(new B.vX(w,e,d))
if(!e)w.eT(d)},
hm(d){return this.jB(d,!0)},
dm(){var w=0,v=A.z(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$dm=A.v(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.fy){w=1
break}if(E.a.ac(q.dy).length===0||q.fr.length===0){q.m(new B.vT(q))
w=1
break}q.m(new B.vU(q))
t=4
o=q.dy
n=q.fr
w=7
return A.n(q.d.cB(E.a.ac(o).toLowerCase(),n,"admin"),$async$dm)
case 7:q.fr=""
q.fx=!1
w=8
return A.n(q.h2(),$async$dm)
case 8:r.push(6)
w=5
break
case 4:t=3
l=s.pop()
p=A.F(l)
q.m(new B.vV(q,p))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.vW(q))
w=r.pop()
break
case 6:case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$dm,v)},
eB(){var w=0,v=A.z(x.H),u=this
var $async$eB=A.v(function(d,e){if(d===1)return A.w(e,v)
for(;;)switch(w){case 0:w=2
return A.n(u.d.dO(),$async$eB)
case 2:u.jB("Vous \xeates d\xe9connect\xe9.",!1)
return A.x(null,v)}})
return A.y($async$eB,v)},
c4(d){return this.mJ(A.a7(d))},
h2(){return this.c4(!1)},
mJ(d){var w=0,v=A.z(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$c4=A.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}q.m(new B.vx(q))
t=4
k=q.gc5()
p=k.bJ("estado")
o=k.fu()
w=7
return A.n(p,$async$c4)
case 7:n=f
w=8
return A.n(o,$async$c4)
case 8:m=f
q.m(new B.vy(q,n,m))
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
k=A.F(i)
if(k instanceof B.cz){l=k
if(l.b){k=q.hm(l.a)
u=k
r=[1]
w=5
break}q.m(new B.vz(q,l))
if(!d||q.r!=null)q.hJ(l.a,!0)}else throw i
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.vA(q))
w=r.pop()
break
case 6:case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$c4,v)},
eG(d){return this.o1(d)},
o1(d){var w=0,v=A.z(x.H),u=1,t=[],s=[],r=this,q,p,o,n,m
var $async$eG=A.v(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:r.m(new B.w3(r,d))
u=3
w=6
return A.n(d.f.$0(),$async$eG)
case 6:q=f
if(q!=null)r.eT(q)
s.push(5)
w=4
break
case 3:u=2
m=t.pop()
n=A.F(m)
if(n instanceof B.cz){p=n
r.du(p)}else throw m
s.push(5)
w=4
break
case 2:s=[1]
case 4:u=1
if(r.c!=null)r.m(new B.w4(r))
w=s.pop()
break
case 5:return A.x(null,v)
case 1:return A.w(t.at(-1),v)}})
return A.y($async$eG,v)},
eH(d){return new B.w7(this,x.q.a(d))},
dE(d,e,f,g){return this.p_(d,e,f,g)},
k9(d,e,f){return this.dE(d,e,!1,f)},
p_(d,e,f,g){var w=0,v=A.z(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$dE=A.v(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:k=d.a
if(q.k4.I(k)){w=1
break}p=d.r
q.m(new B.wu(q,d,g))
t=4
w=7
return A.n(q.gc5().bo(A.f(["accion","mensajes_moderar","id",k,"estado",e.b],x.N,x.K)),$async$dE)
case 7:q.m(new B.wv(q,d,e))
k=d.c
o=k.length===0?"Message":"Message de "+k
if(f)q.eT("Modification annul\xe9e.")
else{n=null
switch(e.a){case 1:n=A.m(o)+" remis dans le livre."
break
case 2:n=A.m(o)+" refus\xe9."
break
case 0:n=A.m(o)+" retir\xe9 du livre."
break}q.p8(n,"Annuler",new B.ww(q,d,e,p))}r.push(6)
w=5
break
case 4:t=3
j=s.pop()
n=A.F(j)
if(n instanceof B.cz){m=n
q.du(m)}else throw j
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.wx(q,d))
w=r.pop()
break
case 6:case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$dE,v)},
eF(d){return this.nL(d)},
nL(d){var w=0,v=A.z(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$eF=A.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=d.a
if(q.k3.D(0,m)){w=1
break}q.m(new B.w0(q,d))
t=4
w=7
return A.n(q.gc5().fK(m),$async$eF)
case 7:p=f
q.m(new B.w1(q,d,p))
r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=A.F(l)
if(m instanceof B.cz){o=m
q.du(o)}else throw l
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.w2(q,d))
w=r.pop()
break
case 6:case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$eF,v)},
dq(d,e){return this.nC(d,e)},
nC(d,e){var w=0,v=A.z(x.H),u=1,t=[],s=this,r,q
var $async$dq=A.v(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.n(C.bS(A.c(A.c(A.c(A.c(b.G.window).navigator).clipboard).writeText(d)),x.X),$async$dq)
case 6:s.eT(e)
u=1
w=5
break
case 3:u=2
q=t.pop()
s.hJ("Copie impossible : s\xe9lectionnez le texte et copiez-le \xe0 la main.",!0)
w=5
break
case 2:w=1
break
case 5:return A.x(null,v)
case 1:return A.w(t.at(-1),v)}})
return A.y($async$dq,v)},
cH(d){var w=0,v=A.z(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$cH=A.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.ch){w=1
break}m=d==null
l=m?q.ay:d
k=A.a1("\\s",!0)
p=A.bf(l,k,"")
if(!m)q.ay=d
if(J.b9(p)!==0){m=A.a1("^\\d{6}$",!0)
l=A.r(p)
m=!m.b.test(l)}else m=!1
if(m){q.m(new B.we(q))
w=1
break}q.m(new B.wf(q))
t=4
m=q.gc5()
w=7
return A.n(m.dN(J.b9(p)===0?null:p),$async$cH)
case 7:o=f
if(J.b9(p)!==0&&o.x!==!0){q.m(new B.wg(q))
r=[1]
w=5
break}q.m(new B.wh(q,o,p))
w=8
return A.n(q.cJ("impression-carte","148mm 105mm"),$async$cH)
case 8:r.push(6)
w=5
break
case 4:t=3
i=s.pop()
m=A.F(i)
if(m instanceof B.cz){n=m
q.du(n)}else throw i
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.wi(q))
w=r.pop()
break
case 6:case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$cH,v)},
ou(){return this.cH(null)},
dB(){var w=0,v=A.z(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$dB=A.v(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.dx){w=1
break}q.m(new B.wj(q))
t=4
w=7
return A.n(q.gc5().qL(),$async$dB)
case 7:p=e
q.m(new B.wk(q,p))
w=8
return A.n(q.cJ("impression-guia","105mm 148mm"),$async$dB)
case 8:r.push(6)
w=5
break
case 4:t=3
l=s.pop()
m=A.F(l)
if(m instanceof B.cz){o=m
q.du(o)}else throw l
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.m(new B.wl(q))
w=r.pop()
break
case 6:case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$dB,v)},
cJ(d,e){var w=0,v=A.z(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$cJ=A.v(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:w=2
return A.n(C.e1(I.aC,null,x.H),$async$cJ)
case 2:u=4
s=A.a([],x.R)
for(q=b.G,p=x.c,o=0;o<5;++o){r=D.fQ[o]
J.cS(s,C.bS(A.c(A.c(A.c(q.document).fonts).load(r)),p))}w=7
return A.n(A.he(s,!1,p).lz(D.d5),$async$cJ)
case 7:u=1
w=6
break
case 4:u=3
k=t.pop()
w=6
break
case 3:w=1
break
case 6:s=b.G
q=A.Y(A.c(s.document).documentElement)
q.toString
m=A.c(A.c(s.document).createElement("style"))
m.textContent="@page { size: "+e+"; margin: 0; }"
A.Y(A.c(s.document).head).append(m)
A.c(q.classList).add(d)
l=C.Gv()
q=A.cs(new B.wn(m,q,d,l))
if(l.b!==l)A.L(new A.e5("Local '' has already been initialized."))
l.b=q
A.c(s.window).addEventListener("afterprint",l.hP())
A.c(s.window).print()
return A.x(null,v)
case 1:return A.w(t.at(-1),v)}})
return A.y($async$cJ,v)},
qf(){this.m(new B.wB(this))
var w=A.Y(A.c(b.G.document).getElementById("admin-livre-dor"))
if(w!=null)w.scrollIntoView({block:"start"})},
t(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=x.i,l=A.a([],m)
if(o.f===D.Z){w=o.d.gfL()
v=w==null?n:w.z
w=A.a([C.dO(A.a([new A.i("Administration",n)],m),n,n,n),C.G(A.a([new A.i("El amor que sembraron",n)],m),n,n,n,n)],m)
u=A.a([],m)
if(v!=null){t=x.N
t=A.f(["title",v],t,t)
u.push(C.Q(A.a([new A.i(v,n)],m),t,"admin-barre-email",n))}t=x.N
t=A.f(["title","Se d\xe9connecter de l\u2019administration"],t,t)
u.push(C.S(A.a([D.kB,C.Q(A.a([new A.i("Se d\xe9connecter",n)],m),n,"admin-masquable",n)],m),t,"admin-bouton-texte",!1,n,o.gnH(),F.d))
l.push(C.dc(A.a([new C.k(n,"admin-barre-titre",n,n,w,n),new C.k(n,"admin-barre-compte",n,n,u,n)],m),"admin-barre",n,n))}w=o.f
u=w===D.an?"admin admin--connexion":"admin"
switch(w.a){case 0:w=o.q8()
break
case 1:w=o.o7()
break
case 2:w=o.qa()
break
default:w=n}l.push(C.Dh(A.a([w],m),u))
u=x.N
w=A.f(["aria-live","polite","aria-atomic","true"],u,u)
m=A.a([],m)
s=o.at
if(s!=null)m.push(o.qm(s))
l.push(new C.k(n,"admin-toasts",w,n,m,n))
r=o.cx
if(r!=null)l.push(new B.nF(r,o.cy,B.nu(""),n))
q=o.db
if(q!=null){m=A.aJ(q.w,u,u)
m.j(0,"direccion",E.a.bD(E.a.bD(B.nu(""),A.a1("^https?://",!0),""),A.a1("/$",!0),""))
l.push(new B.nX(m,n))}p=o.as
m={}
m.a=null
if(p!=null){m.a=p
l.push(new B.hQ(p,new B.wE(m,o),new B.wF(o),n))}return new C.k(n,"admin-app",n,n,l,n)},
qm(d){var w,v,u=null,t=d.b,s=t?"admin-toast admin-toast--erreur":"admin-toast",r=t?"alert":"status",q=x.N
r=A.f(["role",r],q,q)
t=t?y.j:y.v
w=x.i
t=A.a([new B.aV(t,u),C.G(A.a([new A.i(d.a,u)],w),u,u,u,u)],w)
v=d.c
if(v!=null)t.push(C.S(A.a([new A.i(v,u)],w),u,"admin-toast-action",!1,u,new B.wC(this,d),F.d))
q=A.f(["aria-label","Fermer la notification","title","Fermer"],q,q)
t.push(C.S(A.a([D.kw],w),q,"admin-toast-fermer",!1,u,this.gjN(),F.d))
return new C.k(u,s,r,u,t,u)},
q8(){var w,v,u,t,s=null,r=x.N
r=A.f(["role","status","aria-label","Chargement\u2026"],r,r)
w=x.i
v=A.a([],w)
u=A.a([],w)
for(t=0;t<4;++t)u.push(new C.k(s,"admin-squelette-tuile",s,s,A.a([],w),s))
return new C.k(s,"admin-squelette",r,s,A.a([new C.k(s,"admin-squelette-barre",s,s,v,s),new C.k(s,"admin-apercu",s,s,u,s),new C.k(s,"admin-colonnes",s,s,A.a([new C.k(s,"admin-squelette-carte admin-squelette-carte--haute",s,s,A.a([],w),s),new C.k(s,"admin-squelette-carte",s,s,A.a([],w),s)],w),s)],w),s)},
o7(){var w,v,u,t,s=this,r=null,q="admin-email",p="autocomplete",o="required",n="spellcheck",m="aria-describedby",l="admin-erreur-connexion",k="admin-mdp",j="Masquer le mot de passe",i="Afficher le mot de passe",h=x.i,g=A.a([D.iH,C.G(A.a([new A.i("El amor que sembraron",r)],h),r,"admin-surtitre",r,r),C.dO(A.a([new A.i("Administration",r)],h),r,r,r),C.G(A.a([new A.i("Espace r\xe9serv\xe9 \xe0 l\u2019organisateur du livre.",r)],h),r,r,r,r)],h),f=x.N,e=A.f(["novalidate",""],f,f),d=A.f(["submit",new B.wa(s)],f,x.v),a0=C.eo(A.a([new A.i("E-mail",r)],h),q),a1=s.dy,a2=A.t(f,f)
a2.j(0,p,"username")
a2.j(0,o,"")
a2.j(0,"inputmode","email")
a2.j(0,n,"false")
if(s.go!=null)a2.j(0,m,l)
a0=A.a([a0,C.dP(a2,r,!1,q,"email",new B.wb(s),F.bv,a1,f)],h)
a1=C.eo(A.a([new A.i("Mot de passe",r)],h),k)
a2=s.fx?F.z:F.aG
w=s.fr
v=A.t(f,f)
v.j(0,p,"current-password")
v.j(0,o,"")
v.j(0,n,"false")
if(s.go!=null)v.j(0,m,l)
a2=C.dP(v,r,!1,k,"password",new B.wc(s),a2,w,f)
w=s.fx
v=w?j:i
u=w?j:i
u=A.f(["aria-pressed",""+w,"aria-label",v,"title",u],f,f)
a0=A.a([new C.k(r,"campo",r,r,a0,r),new C.k(r,"campo",r,r,A.a([a1,new C.k(r,"admin-champ-mdp",r,r,A.a([a2,C.S(A.a([new B.aV(s.fx?"M12 7a5 5 0 0 1 4.64 6.83l2.92 2.92A11.8 11.8 0 0 0 23 12c-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16A4.9 4.9 0 0 1 12 7zM2 4.27l2.74 2.74A11.8 11.8 0 0 0 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84L19.73 22 21 20.73 3.27 3 2 4.27zm5.53 5.53 1.55 1.55A3 3 0 0 0 12.65 14.92l1.55 1.55A5 5 0 0 1 7.53 9.8z":"M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",r)],h),u,"admin-oeil",!1,r,new B.wd(s),F.d)],h),r)],h),r)],h)
t=s.go
if(t!=null){a1=A.f(["role","alert"],f,f)
a0.push(C.G(A.a([D.ct,C.Q(A.a([new A.i(t,r)],h),r,r,r)],h),a1,"admin-erreur-champ",l,r))}a1=s.fy
a2=A.a([],h)
if(s.fy)E.b.A(a2,A.a([new C.k(r,"indicador-carga indicador-carga--boton",A.f(["aria-hidden","true"],f,f),r,A.a([],h),r),new A.i("Connexion\u2026",r)],h))
else a2.push(new A.i("Se connecter",r))
a0.push(C.S(a2,r,"boton boton--pleno admin-bouton-large",a1,r,r,F.R))
return new C.k(r,"admin-connexion",r,r,A.a([new C.k(r,"admin-connexion-entete",r,r,g,r),C.oO(a0,e,"admin-carte admin-formulaire",d)],h),r)},
qa(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="admin-carte",h="admin-carte-entete",g=y.q,f="admin-sous-titre",e="Fermer le livre",d="admin-guide-titre"
if(k.r==null&&k.z!=null){w=k.z
w.toString
v=k.y
return k.jI(y.j,"Impossible de charger le tableau de bord",w,C.S(A.a([new A.i(v?"Chargement\u2026":"R\xe9essayer",j)],x.i),j,"boton boton--pleno boton--compacto",v,j,k.gjh(),F.d))}w=x.i
v=A.a([k.mY()],w)
u=k.w
if(u!=null)v.push(k.nf(u))
t=k.oT()
s=k.r
s=s==null?j:s.a
r=x.N
q=A.f(["aria-labelledby","admin-acces"],r,r)
p=A.a([k.cS(g),new C.k(j,j,j,j,A.a([G.ca(A.a([new A.i("Acc\xe8s familial",j)],w),j,j,"admin-acces",j),C.G(A.a([new A.i("Le compte qui ouvre le livre, les messages et la t\xe9l\xe9commande.",j)],w),j,f,j,j)],w),j)],w)
o=k.gc5()
n=A.a([k.pC(y.z,"Code d\u2019acc\xe8s","Cr\xe9er un nouveau code \xe0 6 chiffres.",new B.fk("code","Changer le code d\u2019acc\xe8s ?",D.f6,"Changer le code",!1,k.eH(o.gqP())),"Changer")],w)
if(s!==!1)n.push(k.ks(g,e,"Bloquer l\u2019acc\xe8s de la famille, sans rien effacer.",new B.fk("acces","Fermer le livre \xe0 la famille ?",D.hU,e,!0,k.eH(o.gr7())),"Fermer",!0))
else n.push(k.pD("M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6-9h-1V6A5 5 0 0 0 7 6h1.9a3.1 3.1 0 0 1 6.2 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm0 12H6V10h12v10z","Rouvrir le livre","Le livre est actuellement ferm\xe9 \xe0 la famille.",new B.fk("acces","Rouvrir le livre \xe0 la famille ?",D.fv,"Rouvrir",!1,k.eH(o.gtk())),"Rouvrir",!0))
n.push(k.ks("M4 6h18V4H4a2 2 0 0 0-2 2v11H0v3h14v-3H4V6zm19 2h-6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1zm-1 9h-4v-7h4v7z","Appareils connect\xe9s","D\xe9connecter tous les t\xe9l\xe9phones, tablettes et t\xe9l\xe9visions.",new B.fk("sessions","D\xe9connecter tous les appareils ?",D.h9,"Tout d\xe9connecter",!0,k.eH(o.gtx())),"D\xe9connecter",!0))
s=A.a([new C.k(j,h,j,j,p,j),G.l7(n,"admin-reglages")],w)
p=k.nh()
o=A.f(["aria-labelledby",d],r,r)
n=A.a([k.cS(y.u),new C.k(j,j,j,j,A.a([G.ca(A.a([new A.i("Guide d\u2019utilisation",j)],w),j,j,d,j),C.G(A.a([new A.i("Fiche en espagnol \xe0 glisser avec la carte : ouvrir le livre, Libro de mensajes, Noche en familia, ajouter \xab Un regalito \xbb \xe0 l\u2019\xe9cran d\u2019accueil.",j)],w),j,f,j,j)],w),j)],w)
m=k.dx
l=A.a([],w)
if(k.dx)E.b.A(l,A.a([new C.k(j,"indicador-carga indicador-carga--boton",A.f(["aria-hidden","true"],r,r),j,A.a([],w),j),new A.i("Pr\xe9paration\u2026",j)],w))
else E.b.A(l,A.a([D.b1,new A.i("Imprimer ou enregistrer en PDF",j)],w))
v.push(new C.k(j,"admin-colonnes",j,j,A.a([t,new C.k(j,"admin-pile",j,j,A.a([new C.aQ(j,i,q,j,s,j),p,new C.aQ("admin-guide",i,o,j,A.a([new C.k(j,h,j,j,n,j),C.S(l,j,"boton boton--pleno admin-bouton-large",m,j,k.gov(),F.d),C.G(A.a([new A.i("Format A6 portrait (105 \xd7 148 mm), recto-verso, retournement sur le bord long, \xe9chelle 100 %. Pour un fichier, choisissez \xab Enregistrer au format PDF \xbb.",j)],w),j,"admin-carte-qr-format",j,j)],w),j),k.oR()],w),j)],w),j))
t=k.x
t=C.G(A.a([new A.i(t==null?"":"Mis \xe0 jour "+B.Ec(t).toLowerCase()+".",j)],w),j,j,j,j)
s=k.y
r=s?"admin-tourne":""
r=C.Q(A.a([D.kz],w),j,r,j)
v.push(new B.oM("admin-pied",A.a([t,C.S(A.a([r,new A.i(k.y?"Actualisation\u2026":"Actualiser",j)],w),j,"admin-bouton-texte",s,j,k.gjh(),F.d)],w),j))
return new C.k(j,"admin-tableau",j,j,v,j)},
mY(){var w,v,u,t,s=this,r="admin-tuile",q="admin-tuile-libelle",p=null,o="admin-tuile-valeur",n="admin-tuile-note",m=s.r,l=J.fL(s.id,new B.vB()).gl(0),k=J.fL(s.id,new B.vC()).gl(0),j=x.N,i=A.f(["aria-label","En un coup d\u2019\u0153il"],j,j),h=x.i,g=A.a([C.Q(A.a([D.kA,new A.i("Acc\xe8s familial",p)],h),p,q,p)],h),f=m==null
if(f)g.push(C.Q(A.a([new A.i("\u2014",p)],h),p,o,p))
else{w=m.a
v=w?"admin-pastille admin-pastille--ok":"admin-pastille admin-pastille--off"
g.push(C.Q(A.a([new A.i(w?"Ouvert":"Ferm\xe9",p)],h),p,v,p))}if(f)w="\xc9tat inconnu"
else w=m.a?"La famille peut lire le livre":"Livre inaccessible"
g.push(C.Q(A.a([new A.i(w,p)],h),p,n,p))
w=C.Q(A.a([D.ku,new A.i("Derni\xe8re visite",p)],h),p,q,p)
v=C.Q(A.a([new A.i(B.Ec(f?p:m.b),p)],h),p,"admin-tuile-valeur admin-tuile-valeur--texte",p)
w=A.a([w,v,C.Q(A.a([new A.i(B.Gs(f?p:m.b),p)],h),p,n,p)],h)
f=l>0?"admin-tuile admin-tuile--action admin-tuile--alerte":"admin-tuile admin-tuile--action"
v=""+l
j=A.f(["aria-label","Messages re\xe7us ces 7 derniers jours : "+v+". Aller au livre d\u2019or."],j,j)
u=C.Q(A.a([D.ky,new A.i("Nouveaux",p)],h),p,q,p)
v=C.Q(A.a([new A.i(v,p)],h),p,o,p)
if(l===0)t="Rien cette semaine"
else t="re\xe7u"+(l>1?"s":"")+" en 7 jours \u2192"
f=C.S(A.a([u,v,C.Q(A.a([new A.i(t,p)],h),p,n,p)],h),j,f,!1,p,s.gqe(),F.d)
j=C.Q(A.a([D.kv,new A.i("Dans le livre",p)],h),p,q,p)
t=C.Q(A.a([new A.i(""+k,p)],h),p,o,p)
v=k>1
u=v?"s":""
v=v?"s":""
return new C.aQ(p,"admin-apercu",i,p,A.a([new C.k(p,r,p,p,g,p),new C.k(p,r,p,p,w,p),f,new C.k(p,r,p,p,A.a([j,t,C.Q(A.a([new A.i("message"+u+" publi\xe9"+v,p)],h),p,n,p)],h),p)],h),p)},
nf(d){var w,v,u,t,s=this,r="admin-code-titre",q=null,p="boton boton--contorno boton--compacto",o=x.N,n=A.f(["aria-labelledby",r,"tabindex","-1"],o,o),m=x.i,l=A.a([s.cS(y.z),new C.k(q,q,q,q,A.a([G.ca(A.a([new A.i("Nouveau code d\u2019acc\xe8s",q)],m),q,q,r,q),C.G(A.a([new A.i("Affich\xe9 une seule fois : notez-le avant de fermer.",q)],m),q,"admin-sous-titre",q,q)],m),q)],m),k=A.f(["aria-label","Code : "+E.b.T(A.a(d.split(""),x.s)," ")],o,o),j=A.a([],m)
for(w=d.split(""),v=w.length,u=0;u<v;++u){t=w[u]
j.push(new C.bw(q,q,A.f(["aria-hidden","true"],o,o),A.a([new A.i(t,q)],m),q))}o=C.G(j,k,"admin-code-valeur",q,q)
k=C.G(A.a([D.cu,C.Q(A.a([new A.i("Transmettez-le \xe0 la famille avec l\u2019identifiant habituel. Les appareils d\xe9j\xe0 connect\xe9s le restent.",q)],m),q,q,q)],m),q,"admin-note",q,q)
j=C.S(A.a([D.cs,new A.i("Copier le code",q)],m),q,p,!1,q,new B.vE(s,d),F.d)
w=s.ch
return new C.aQ("admin-code","admin-carte admin-code",n,q,A.a([new C.k(q,"admin-carte-entete",q,q,l,q),o,k,new C.k(q,"admin-actions",q,q,A.a([j,C.S(A.a([D.b1,new A.i("Imprimer la carte avec ce code",q)],m),q,p,w,q,new B.vF(s,d),F.d),C.S(A.a([D.kD,new A.i("J\u2019ai not\xe9 le code",q)],m),q,"boton boton--pleno boton--compacto",!1,q,new B.vG(s),F.d)],m),q)],m),q)},
oT(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=y.l,f=A.t(x.g,x.r)
for(w=0;w<3;++w){v=D.bK[w]
f.j(0,v,J.fL(i.id,new B.wq(v)).gl(0))}u=J.fL(i.id,new B.wr(i))
t=A.ad(u,u.$ti.h("l.E"))
E.b.bd(t,new B.ws())
u=x.N
s=A.f(["aria-labelledby","admin-messages"],u,u)
r=x.i
q=A.a([i.cS(g),new C.k(h,h,h,h,A.a([G.ca(A.a([new A.i("Livre d\u2019or",h)],r),h,h,"admin-messages",h),C.G(A.a([new A.i("Les messages de la famille paraissent dans le livre d\xe8s leur envoi, apr\xe8s le chapitre 12. Vous pouvez les retirer du livre ou les supprimer.",h)],r),h,"admin-sous-titre",h,h)],r),h)],r)
p=A.f(["role","group","aria-label","Afficher les messages"],u,u)
o=A.a([],r)
n=A.a([D.B,D.ag],x.a)
m=f.i(0,D.aS)
m.toString
if(m>0)n.push(D.aS)
m=n.length
w=0
for(;w<n.length;n.length===m||(0,A.ao)(n),++w){v=n[w]
l=v===i.k1
k=l?"admin-filtre admin-filtre--actif":"admin-filtre"
o.push(new C.db(!1,F.d,new B.wt(i,v),k,A.f(["aria-pressed",""+l],u,u),A.a([new A.i(v.c,h),new C.bw(h,"admin-compteur",h,A.a([new A.i(A.m(f.i(0,v)),h)],r),h)],r),h))}f=A.a([new C.k(h,"admin-carte-entete",h,h,q,h),new C.k(h,"admin-filtres",p,h,o,h)],r)
if(t.length===0){switch(i.k1.a){case 0:u=i.hr(y.v,"Aucun message retir\xe9","Les messages que vous retirez du livre sont gard\xe9s ici ; vous pourrez les y remettre.")
break
case 1:u=i.hr(y.u,"Aucun message publi\xe9","Le livre affiche pour l\u2019instant \xab Pronto llegar\xe1n aqu\xed los mensajes de la familia. \xbb")
break
case 2:u=i.hr(g,"Aucun message refus\xe9","Rien \xe0 signaler.")
break
default:u=h}f.push(u)}else{u=A.a([],r)
for(q=t.length,p=x.O,w=0;w<t.length;t.length===q||(0,A.ao)(t),++w){j=t[w]
u.push(new H.cv(h,h,A.a([i.ng(j)],r),new C.aj(j.a,p)))}f.push(G.l7(u,"admin-liste-messages"))}return new C.aQ("admin-livre-dor","admin-carte admin-livre-dor",s,h,f,h)},
ng(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=d.a,i=l.k2.i(0,j),h=l.k4.i(0,j),g=d.e,f=g==null?k:E.a.ac(g)
if(f==null)f=""
g=h!=null
w=g?"admin-msg admin-msg--occupe":"admin-msg"
v=x.N
g=A.f(["aria-busy",""+g],v,v)
u=A.f(["aria-hidden","true"],v,v)
t=d.c
s=x.i
u=C.Q(A.a([new A.i(B.KV(t),k)],s),u,"admin-avatar",k)
t=B.EO(A.a([new A.i(t.length===0?"Anonyme":t,k)],s))
r=A.a([],s)
q=d.d
if(q!=null){p=E.a.ac(q).length!==0
o=q}else{o=k
p=!1}if(p)r.push(new A.i(J.DA(o)+" \xb7 ",k))
p=d.b
n=A.f(["title",B.Gs(p)],v,v)
r.push(C.Q(A.a([new A.i(B.Ec(p),k)],s),n,k,k))
r=A.a([u,new C.k(k,"admin-msg-qui",k,k,A.a([t,C.Q(r,k,"admin-msg-meta",k)],s),k)],s)
u=d.f
if(u)r.push(C.Q(A.a([D.kC,new A.i("Vocal",k)],s),k,"admin-etiquette",k))
t=A.a([C.dc(r,"admin-msg-entete",k,k)],s)
if(f.length!==0){r=A.a([],s)
for(p=E.a.bI(f,A.a1("\\n\\s*\\n",!0)),n=p.length,m=0;m<p.length;p.length===n||(0,A.ao)(p),++m)r.push(new C.bR(k,k,k,A.a([new A.i(p[m],k)],s),k))
t.push(G.HE(r,"admin-msg-texte"))}if(u)if(i!=null)t.push(K.Ex(A.a([],s),!0,"admin-msg-audio",!0,k,k,L.ac,i))
else{u=l.k3
r=u.D(0,j)
p=A.a([],s)
if(u.D(0,j))p.push(new C.k(k,"indicador-carga indicador-carga--pequeno",A.f(["aria-hidden","true"],v,v),k,A.a([],s),k))
else p.push(D.kx)
p.push(new A.i(u.D(0,j)?"Chargement\u2026":"\xc9couter le message vocal",k))
t.push(C.S(p,k,"boton boton--contorno boton--compacto admin-ecouter",r,k,new B.vM(l,d),F.d))}j=A.a([l.h5(d,"supprimer","Supprimer","M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",new B.vN(l,d,f),"admin-bouton-texte admin-bouton-texte--danger"),C.Q(A.a([],s),k,"admin-espace",k)],s)
v=d.r===D.B
if(v)j.push(l.n9(d,"retirer","Retirer du livre","M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62A7.95 7.95 0 0 1 20.1 15.5l2.37-.78A10.45 10.45 0 0 0 12.5 8z",new B.vO(l,d)))
if(!v)j.push(l.h5(d,"approuver","Remettre dans le livre",y.v,new B.vP(l,d),"boton boton--pleno boton--compacto"))
t.push(new C.k(k,"admin-msg-actions",k,k,j,k))
return G.CI(t,g,w)},
h5(d,e,f,g,h,i){var w,v,u,t,s=null
x.M.a(h)
w=this.k4.i(0,d.a)
v=x.i
u=A.a([],v)
if(w===e){t=x.N
u.push(new C.k(s,"indicador-carga indicador-carga--pequeno",A.f(["aria-hidden","true"],t,t),s,A.a([],v),s))}else u.push(new B.aV(g,s))
u.push(new A.i(f,s))
return C.S(u,s,i,w!=null,s,h,F.d)},
n9(d,e,f,g,h){return this.h5(d,e,f,g,h,"boton boton--contorno boton--compacto")},
hQ(d,e,f,g,h,i,j){var w,v,u=this,t=null,s=u.Q,r=u.hX(d,i,!0),q=x.i,p=A.a([B.EO(A.a([new A.i(e,t)],q)),C.Q(A.a([new A.i(f,t)],q),t,t,t)],q),o=A.a(["boton","boton--compacto",j?"boton--pleno":"boton--contorno"],x.s)
if(i)o.push("admin-danger")
o=E.b.T(o," ")
w=u.Q
v=A.a([],q)
if(s===g.a){s=x.N
v.push(new C.k(t,"indicador-carga indicador-carga--pequeno",A.f(["aria-hidden","true"],s,s),t,A.a([],q),t))}v.push(new A.i(h,t))
return H.dQ(A.a([r,new C.k(t,"admin-reglage-texte",t,t,p,t),C.S(v,t,o,w!=null,t,new B.wA(u,g),F.d)],q),t,"admin-reglage",t)},
pC(d,e,f,g,h){return this.hQ(d,e,f,g,h,!1,!1)},
ks(d,e,f,g,h,i){return this.hQ(d,e,f,g,h,i,!1)},
pD(d,e,f,g,h,i){return this.hQ(d,e,f,g,h,!1,i)},
nh(){var w,v,u=this,t="admin-carte-qr",s="admin-carte-qr-titre",r=null,q="admin-code-carte",p="admin-carte-aide",o=x.N,n=A.f(["aria-labelledby",s],o,o),m=x.i,l=A.a([u.cS(y.g),new C.k(r,r,r,r,A.a([G.ca(A.a([new A.i("Carte QR \xe0 offrir",r)],m),r,r,s,r),C.G(A.a([new A.i("Recto : la couverture. Verso : le QR code vers le livre, l\u2019identifiant et le code.",r)],m),r,"admin-sous-titre",r,r)],m),r)],m),k=A.f(["novalidate",""],o,o),j=A.f(["submit",new B.vR(u)],o,x.v),i=C.eo(A.a([new A.i("Code d\u2019acc\xe8s \xe0 imprimer",r)],m),q),h=u.ay
i=A.a([new C.k(r,"campo",r,r,A.a([i,C.dP(A.f(["inputmode","numeric","autocomplete","off","maxlength","6","placeholder","6 chiffres","spellcheck","false","aria-describedby",u.CW!=null?"admin-carte-erreur admin-carte-aide":p],o,o),r,!1,q,"code-carte",new B.vS(u),F.z,h,o)],m),r),C.G(A.a([D.cu,C.Q(A.a([new A.i("Le serveur ne conserve pas le code : saisissez le code actuel, il est v\xe9rifi\xe9 avant l\u2019impression. Laissez vide pour l\u2019\xe9crire \xe0 la main sur la carte.",r)],m),r,r,r)],m),r,"admin-note",p,r)],m)
w=u.CW
if(w!=null){h=A.f(["role","alert"],o,o)
i.push(C.G(A.a([D.ct,C.Q(A.a([new A.i(w,r)],m),r,r,r)],m),h,"admin-erreur-champ","admin-carte-erreur",r))}h=u.ch
v=A.a([],m)
if(u.ch)E.b.A(v,A.a([new C.k(r,"indicador-carga indicador-carga--boton",A.f(["aria-hidden","true"],o,o),r,A.a([],m),r),new A.i("Pr\xe9paration\u2026",r)],m))
else E.b.A(v,A.a([D.b1,new A.i("Imprimer ou enregistrer en PDF",r)],m))
i.push(C.S(v,r,"boton boton--pleno admin-bouton-large",h,r,r,F.R))
i.push(C.G(A.a([new A.i("Format A6 paysage (148 \xd7 105 mm), recto-verso, retournement sur le bord court, \xe9chelle 100 %. Pour un fichier, choisissez \xab Enregistrer au format PDF \xbb.",r)],m),r,"admin-carte-qr-format",r,r))
return new C.aQ(t,"admin-carte",n,r,A.a([new C.k(r,"admin-carte-entete",r,r,l,r),C.oO(i,k,t,j)],m),r)},
oR(){var w,v,u,t,s,r=null,q=[new A.dM(y.u,"Le livre",B.nu("")),new A.dM(y.l,"D\xe9poser un message",B.nu("mensajes")),new A.dM("M21 3H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5v2h8v-2h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 14H3V5h18v12z","T\xe9l\xe9commande (soir\xe9e en famille)",B.nu("control"))],p=x.N,o=A.f(["aria-labelledby","admin-liens"],p,p),n=x.i,m=A.a([this.cS("M3.9 12A3.1 3.1 0 0 1 7 8.9h4V7H7a5 5 0 0 0 0 10h4v-1.9H7A3.1 3.1 0 0 1 3.9 12zM8 13h8v-2H8v2zm9-6h-4v1.9h4a3.1 3.1 0 0 1 0 6.2h-4V17h4a5 5 0 0 0 0-10z"),new C.k(r,r,r,r,A.a([G.ca(A.a([new A.i("Liens \xe0 partager",r)],n),r,r,"admin-liens",r),C.G(A.a([new A.i("Tous s\u2019ouvrent avec l\u2019identifiant et le code familial.",r)],n),r,"admin-sous-titre",r,r)],n),r)],n),l=A.a([],n)
for(w=0;w<3;++w){v={}
u=q[w]
v.a=null
t=u.b
s=u.c
v.a=s
l.push(new H.cv("admin-reglage",r,A.a([this.qb(u.a,!0),new C.k(r,"admin-reglage-texte",r,r,A.a([new B.l5(A.a([new A.i(t,r)],n),r),new C.bw(r,"admin-url",r,A.a([new A.i(s,r)],n),r)],n),r),new C.db(!1,F.d,new B.wo(v,this),"boton boton--contorno boton--icono admin-copier",A.f(["aria-label","Copier le lien : "+t,"title","Copier le lien"],p,p),A.a([D.cs],n),r)],n),r))}return new C.aQ(r,"admin-carte",o,r,A.a([new C.k(r,"admin-carte-entete",r,r,m,r),G.l7(l,"admin-reglages")],n),r)},
hX(d,e,f){var w,v=A.a(["admin-tuile-icone"],x.s)
if(f)v.push("admin-tuile-icone--petite")
if(e)v.push("admin-tuile-icone--danger")
v=E.b.T(v," ")
w=x.N
w=A.f(["aria-hidden","true"],w,w)
return C.Q(A.a([new B.aV(d,null)],x.i),w,v,null)},
cS(d){return this.hX(d,!1,!1)},
qb(d,e){return this.hX(d,!1,e)},
jI(d,e,f,g){var w,v=null,u=x.N
u=A.f(["aria-hidden","true"],u,u)
w=x.i
w=A.a([C.Q(A.a([new B.aV(d,v)],w),u,"admin-vide-icone",v),B.EO(A.a([new A.i(e,v)],w)),C.G(A.a([new A.i(f,v)],w),v,v,v,v)],w)
if(g!=null)w.push(g)
return new C.k(v,"admin-vide",v,v,w,v)},
hr(d,e,f){return this.jI(d,e,f,null)}}
B.aV.prototype={
t(d){var w,v=x.N
v=A.f(["aria-hidden","true","focusable","false"],v,v)
w=x.i
return C.aN(A.a([C.at(A.a([],w),null,null,this.c)],w),v,"admin-ic","0 0 24 24")}}
B.hQ.prototype={
a0(){return new B.nK(new G.b1(null,x.U))},
rS(){return this.d.$0()},
rP(){return this.e.$0()}}
B.nK.prototype={
a1(){this.a3()
G.j_(new B.xj(this),x.H)},
jM(d){var w
this.e=d
w=this.d.gU()
if(w!=null)w.close()},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n="confirmation-titre",m=p.a.c,l=m.e,k=l?"admin-dialogue admin-dialogue--danger":"admin-dialogue",j=x.N,i=A.t(j,j)
i.j(0,"aria-labelledby",n)
if(p.f)i.j(0,"open","")
w=A.f(["close",new B.xf(p)],j,x.v)
v=l?"admin-tuile-icone admin-tuile-icone--danger":"admin-tuile-icone"
u=A.f(["aria-hidden","true"],j,j)
t=l?y.j:y.B
s=x.i
v=A.a([C.Q(A.a([new B.aV(t,o)],s),u,v,o),G.ca(A.a([new A.i(m.b,o)],s),o,o,n,o)],s)
u=A.a([],s)
for(t=m.c,r=t.length,q=0;q<t.length;t.length===r||(0,A.ao)(t),++q)u.push(new H.cv(o,o,A.a([new A.i(t[q],o)],s),o))
u=G.l7(u,"admin-consequences")
j=A.f(["autofocus",""],j,j)
j=C.S(A.a([new A.i("Annuler",o)],s),j,"boton boton--contorno boton--compacto",!1,o,new B.xg(p),F.d)
l=l?"boton boton--pleno boton--compacto admin-danger-plein":"boton boton--pleno boton--compacto"
return G.oH(A.a([new C.k(o,"admin-dialogue-entete",o,o,v,o),u,new C.k(o,"admin-dialogue-actions",o,o,A.a([j,C.S(A.a([new A.i(m.d,o)],s),o,l,!1,o,new B.xh(p),F.d)],s),o)],s),i,k,w,p.d)}}
B.nF.prototype={
t(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Un regalito para ustedes",j="carte-libelle",i="carte-valeur",h=this.e,g=E.a.bD(h,A.a1("^https?://",!0),""),f=x.N
f=A.f(["aria-hidden","true"],f,f)
w=x.F
v=A.ad(B.Gu(),w)
v.push(D.iF)
u=x.i
v.push(C.G(A.a([new A.i(k,l)],u),l,"carte-titre",l,l))
t=this.c
s=t.b
v.push(C.G(A.a([new A.i(s,l)],u),l,"carte-noms",l,l))
v.push(new C.k(l,"carte-filet",l,l,A.a([],u),l))
v.push(C.G(A.a([new A.i(t.c,l)],u),l,"carte-annees",l,l))
v.push(C.G(A.a([new A.i(t.d,l)],u),l,"carte-date",l,l))
v.push(C.G(A.a([new A.i(t.e,l)],u),l,"carte-devise",l,l))
w=A.ad(B.Gu(),w)
w.push(new C.k(l,"carte-qr",l,l,A.a([new G.iO(h,h,l,I.iA,l)],u),l))
h=C.G(A.a([new A.i(k,l)],u),l,"carte-donnees-titre",l,l)
s=C.G(A.a([new A.i(s,l)],u),l,"carte-donnees-noms",l,l)
r=C.G(A.a([new A.i(g,l)],u),l,"carte-adresse",l,l)
q=C.G(A.a([new A.i(t.f,l)],u),l,j,l,l)
p=C.G(A.a([new A.i(t.a,l)],u),l,i,l,l)
t=C.G(A.a([new A.i(t.r,l)],u),l,j,l,l)
o=this.d
n=o==null
m=n?i:"carte-valeur carte-valeur--code"
w.push(new C.k(l,"carte-donnees",l,l,A.a([D.iL,h,s,r,q,p,t,C.G(A.a([new A.i(n?"":o,l)],u),l,m,l,l)],u),l))
return new C.k(l,"carte-impression",f,l,A.a([new C.aQ(l,"carte-face carte-recto",l,l,v,l),new C.aQ(l,"carte-face carte-verso",l,l,w,l)],u),l)}}
B.nX.prototype={
hV(d){var w,v,u,t,s,r,q=null,p=x.i,o=A.a([],p)
for(w=B.NH(d,this.c),v=w.length,u=0;u<w.length;w.length===v||(0,A.ao)(w),++u){t=w[u]
s=t.a
A:{if("b"===s){r=new B.oB(A.a([new A.i(t.b,q)],p),q)
break A}if("i"===s){r=new B.oT(A.a([new A.i(t.b,q)],p),q)
break A}if("compartir"===s){r=B.GA("compartir","guia-compartir")
break A}r=new A.i(t.b,q)
break A}o.push(r)}return o},
f1(d){var w,v,u,t,s,r,q=null,p=d-1
if(!(p>=0&&p<4))return A.d(D.bG,p)
p=D.bG[p].a
w=B.GA(p[0],"guia-icone")
v=x.i
u=A.a([C.Q(A.a([new A.i(""+d+".",q)],v),q,q,q),new A.i(" ",q)],v)
E.b.A(u,this.hV(p[3]))
u=C.dc(A.a([w,G.ca(u,q,q,q,q)],v),q,q,q)
w=A.a([],v)
for(t=p[2],s=0;s<3;++s)w.push(new H.cv(q,q,this.hV(t[s]),q))
w=A.a([u,H.p0(w,q)],v)
r=p[1]
if(r!=null)w.push(C.G(this.hV(r),q,"guia-nota",q,q))
return new C.aQ(q,"guia-seccion",q,q,w,q)},
t(d){var w,v,u,t=this,s="guia-face",r=null,q="guia-cabecera",p="guia-secciones",o=x.N
o=A.f(["aria-hidden","true"],o,o)
w=x.F
v=A.ad(B.Gz(),w)
u=x.i
v.push(C.dc(A.a([D.cc,C.G(A.a([new A.i("Un regalito para ustedes",r)],u),r,"guia-sobre",r,r),C.G(A.a([new A.i("Gu\xeda r\xe1pida",r)],u),r,"guia-titre",r,r),new C.k(r,"carte-filet guia-filet",r,r,A.a([],u),r)],u),q,r,r))
v.push(new C.k(r,p,r,r,A.a([t.f1(1),t.f1(2)],u),r))
w=A.ad(B.Gz(),w)
w.push(C.dc(A.a([D.cc],u),q,r,r))
w.push(new C.k(r,p,r,r,A.a([t.f1(3),t.f1(4)],u),r))
w.push(C.G(A.a([new A.i("Disfruten de su regalo.",r)],u),r,"guia-pie",r,r))
return new C.k(r,"guia-impression",o,r,A.a([new C.aQ(r,s,r,r,v,r),new C.aQ(r,s,r,r,w,r)],u),r)}}
B.eK.prototype={}
B.lM.prototype={}
B.cJ.prototype={
P(){return"StatutMessage."+this.b}}
B.bK.prototype={}
B.ld.prototype={
qQ(){return this.bJ("cambiar_codigo")},
r8(){return this.bJ("desactivar")},
tl(){return this.bJ("reactivar")},
ty(){return this.bJ("revocar_sesiones")},
dN(d){var w=0,v=A.z(x.S),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dN=A.v(function(e,a0){if(e===1)return A.w(a0,v)
for(;;)switch(w){case 0:g=x.N
f=A.t(g,x.K)
f.j(0,"accion","tarjeta")
if(d!=null)f.j(0,"codigo",d)
w=3
return A.n(t.bo(f),$async$dN)
case 3:f=a0
s=A.D(f.i(0,"identificador"))
if(s==null)s=""
r=A.D(f.i(0,"nombres"))
if(r==null)r=""
q=A.D(f.i(0,"anios"))
if(q==null)q=""
p=A.D(f.i(0,"fecha"))
if(p==null)p=""
o=A.D(f.i(0,"lema"))
if(o==null)o=""
n=A.D(f.i(0,"etiqueta_identificador"))
if(n==null)n=""
m=A.D(f.i(0,"etiqueta_codigo"))
if(m==null)m=""
l=A.D(f.i(0,"etiqueta_identificador"))
if(l==null)l=""
k=A.D(f.i(0,"etiqueta_codigo"))
if(k==null)k=""
j=A.D(f.i(0,"boton_acceso"))
if(j==null)j=""
i=A.D(f.i(0,"boton_portada"))
if(i==null)i=""
h=A.D(f.i(0,"indice"))
u=new B.lM(s,r,q,p,o,n,m,A.f(["campo_identificador",l,"campo_codigo",k,"boton_acceso",j,"boton_portada",i,"indice",h==null?"":h],g,g),A.Er(f.i(0,"codigo_valido")))
w=1
break
case 1:return A.x(u,v)}})
return A.y($async$dN,v)},
qL(){return this.dN(null)},
fu(){var w=0,v=A.z(x.x),u,t=this,s,r,q,p,o,n
var $async$fu=A.v(function(d,e){if(d===1)return A.w(e,v)
for(;;)switch(w){case 0:q=x.N
w=3
return A.n(t.bo(A.f(["accion","mensajes_listar"],q,x.K)),$async$fu)
case 3:p=e
o=A.a([],x.J)
n=x.Q.a(p.i(0,"mensajes"))
n=J.a0(n==null?E.aI:n)
s=x.f
r=x.z
while(n.n())o.push(B.K3(C.cZ(s.a(n.gq()),q,r)))
u=o
w=1
break
case 1:return A.x(u,v)}})
return A.y($async$fu,v)},
fK(d){var w=0,v=A.z(x.N),u,t=this,s,r
var $async$fK=A.v(function(e,f){if(e===1)return A.w(f,v)
for(;;)switch(w){case 0:s=A
r=J
w=3
return A.n(t.bo(A.f(["accion","mensajes_audio","id",d],x.N,x.K)),$async$fK)
case 3:u=s.r(r.aK(f,"url"))
w=1
break
case 1:return A.x(u,v)}})
return A.y($async$fK,v)},
bJ(d){var w=0,v=A.z(x.V),u,t=this,s
var $async$bJ=A.v(function(e,f){if(e===1)return A.w(f,v)
for(;;)switch(w){case 0:s=B
w=3
return A.n(t.bo(A.f(["accion",d],x.N,x.K)),$async$bJ)
case 3:u=s.Js(f)
w=1
break
case 1:return A.x(u,v)}})
return A.y($async$bJ,v)},
bo(d){return this.oD(x.T.a(d))},
oD(d){var w=0,v=A.z(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$bo=A.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
k=r.a.gaB().ax
k===$&&A.H()
w=7
return A.n(k.bz("admin",d),$async$bo)
case 7:q=f
k=C.cZ(x.f.a(q.a),x.N,x.z)
u=k
w=1
break
t=2
w=6
break
case 4:t=3
i=s.pop()
k=A.F(i)
if(k instanceof C.iZ){p=k
o=null
n=p.a
A:{if(401===n){o=y.A
break A}if(403===n){o="Ce compte n\u2019a pas les droits d\u2019administration."
break A}if(404===n){o="Ce message n\u2019existe plus (d\xe9j\xe0 supprim\xe9 ?). Actualisez la liste."
break A}o="L\u2019action a \xe9chou\xe9 c\xf4t\xe9 serveur (code "+p.a+"). R\xe9essayez dans un instant."
break A}throw A.e(B.FH(o,p.a===401))}else if(k instanceof C.cc){m=k
l=C.iC(m)
o=l===F.p?"Pas de connexion Internet.":y.A
throw A.e(B.FH(o,l!==F.p))}else throw A.e(D.db)
w=6
break
case 3:w=2
break
case 6:case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$bo,v)}}
B.cz.prototype={
k(d){return this.a},
$ia8:1}
B.oM.prototype={
t(d){var w=null
return new A.M("footer",w,this.d,w,w,w,this.w,w)}}
B.oB.prototype={
t(d){var w=null
return new A.M("b",w,w,w,w,w,this.w,w)}}
B.oT.prototype={
t(d){var w=null
return new A.M("i",w,w,w,w,w,this.w,w)}}
B.l5.prototype={
t(d){var w=null
return new A.M("strong",w,w,w,w,w,this.w,w)}}
var z=a.updateTypes(["A(bK)","I<eK>()","~()","I<~>()","I<~>({silencieux:A})","~(aH)","h(bK,bK)","A(cJ)","cJ()","b(h)"])
B.D3.prototype={
$1(d){var w
if(d.i(0,1)==="compartir")w="\x00"
else{w=this.a.i(0,d.i(0,1))
if(w==null)w=""}return w},
$S:17}
B.wH.prototype={
$1(d){A.c(d)
return this.a.n3()},
$S:1}
B.wI.prototype={
$1(d){var w
x.D.a(d)
w=this.a
if(w.c!=null&&w.f===D.Z)w.m(new B.wG())},
$S:9}
B.wG.prototype={
$0(){},
$S:0}
B.vY.prototype={
$1(d){return this.a.hm("Votre session a pris fin. Reconnectez-vous.")},
$S:z+5}
B.vZ.prototype={
$0(){return this.a.f=D.an},
$S:0}
B.w_.prototype={
$0(){var w=this.a
w.f=D.an
w.go="Pas de connexion Internet."},
$S:0}
B.wy.prototype={
$0(){var w=this
return w.a.at=new B.Bp(w.b,w.c,w.d,w.e)},
$S:0}
B.w8.prototype={
$0(){return this.a.at=null},
$S:0}
B.vX.prototype={
$0(){var w,v=this.a
v.f=D.an
v.w=v.r=null
v.ay=""
v.CW=v.cy=v.db=v.cx=null
v.id=D.bH
v.k2.ad(0)
v.k4.ad(0)
w=v.Q=v.as=null
v.go=this.b?this.c:w},
$S:0}
B.vT.prototype={
$0(){return this.a.go="Saisissez l\u2019e-mail et le mot de passe."},
$S:0}
B.vU.prototype={
$0(){var w=this.a
w.fy=!0
w.go=null},
$S:0}
B.vV.prototype={
$0(){var w=null,v=C.iC(this.b)
A:{if(F.L===v){w="E-mail ou mot de passe incorrect."
break A}if(F.bn===v){w="Trop de tentatives. Patientez quelques minutes avant de r\xe9essayer."
break A}if(F.p===v){w="Pas de connexion Internet."
break A}w="Connexion impossible pour le moment."
break A}return this.a.go=w},
$S:0}
B.vW.prototype={
$0(){return this.a.fy=!1},
$S:0}
B.vx.prototype={
$0(){return this.a.y=!0},
$S:0}
B.vy.prototype={
$0(){var w=this.a
w.r=this.b
w.id=this.c
w.x=new C.a5(Date.now(),0,!1)
w.z=null
w.f=D.Z},
$S:0}
B.vz.prototype={
$0(){var w=this.a
w.f=D.Z
if(w.r==null)w.z=this.b.a},
$S:0}
B.vA.prototype={
$0(){return this.a.y=!1},
$S:0}
B.w3.prototype={
$0(){var w=this.a
w.as=null
w.Q=this.b.a},
$S:0}
B.w4.prototype={
$0(){return this.a.Q=null},
$S:0}
B.w7.prototype={
$0(){var w=0,v=A.z(x.N),u,t=this,s,r,q,p,o
var $async$$0=A.v(function(d,e){if(d===1)return A.w(e,v)
for(;;)switch(w){case 0:w=3
return A.n(t.b.$0(),$async$$0)
case 3:p=e
o=t.a
o.m(new B.w5(o,p))
o=p.c!=null
if(o)C.e1(I.aC,new B.w6(),x.H)
A:{if(o){o="Nouveau code cr\xe9\xe9. Notez-le : il ne sera plus affich\xe9."
break A}s=p.d
if(s!=null){r=s==null?A.X(s):s
if(r===0)o="Aucun appareil n\u2019\xe9tait connect\xe9."
else{o=r>1
q=o?"s":""
o=o?"s":""
o=""+r+" session"+q+" r\xe9voqu\xe9e"+o+" : les appareils devront se reconnecter."}break A}if(p.a){o="Acc\xe8s familial r\xe9activ\xe9."
break A}o="Acc\xe8s familial d\xe9sactiv\xe9 : le livre est ferm\xe9."
break A}u=o
w=1
break
case 1:return A.x(u,v)}})
return A.y($async$$0,v)},
$S:44}
B.w5.prototype={
$0(){var w,v=this.a,u=this.b
v.r=u
u=u.c
w=u==null
v.w=w?v.w:u
if(!w){v.ay=u
v.CW=null}},
$S:0}
B.w6.prototype={
$0(){var w=A.Y(A.c(b.G.document).getElementById("admin-code"))
if(w!=null)w.scrollIntoView({block:"center"})},
$S:2}
B.wu.prototype={
$0(){var w=this.c
this.a.k4.j(0,this.b.a,w)
return w},
$S:0}
B.wv.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n=this.a,m=A.a([],x.J)
for(v=J.a0(n.id),u=this.b.a,t=this.c;v.n();){w=v.gq()
if(w.a===u){s=w
r=s.a
q=s.b
p=s.c
o=s.f
o=new B.bK(r,q,p,s.d,s.e,o,t)
s=o}else s=w
J.cS(m,s)}n.id=m},
$S:0}
B.ww.prototype={
$0(){var w=this
return w.a.dE(B.KU(w.b,w.c),w.d,!0,"annuler")},
$S:0}
B.wx.prototype={
$0(){return this.a.k4.G(0,this.b.a)},
$S:0}
B.w0.prototype={
$0(){return this.a.k3.p(0,this.b.a)},
$S:0}
B.w1.prototype={
$0(){var w=this.c
this.a.k2.j(0,this.b.a,w)
return w},
$S:0}
B.w2.prototype={
$0(){return this.a.k3.G(0,this.b.a)},
$S:0}
B.we.prototype={
$0(){return this.a.CW="Le code d\u2019acc\xe8s compte exactement 6 chiffres."},
$S:0}
B.wf.prototype={
$0(){var w=this.a
w.ch=!0
w.CW=null},
$S:0}
B.wg.prototype={
$0(){return this.a.CW="Ce n\u2019est pas le code d\u2019acc\xe8s actuel. V\xe9rifiez-le, ou cr\xe9ez un nouveau code : il s\u2019inscrira ici automatiquement."},
$S:0}
B.wh.prototype={
$0(){var w,v=this.a
v.cx=this.b
w=this.c
v.cy=w.length===0?null:w},
$S:0}
B.wi.prototype={
$0(){return this.a.ch=!1},
$S:0}
B.wj.prototype={
$0(){return this.a.dx=!0},
$S:0}
B.wk.prototype={
$0(){return this.a.db=this.b},
$S:0}
B.wl.prototype={
$0(){return this.a.dx=!1},
$S:0}
B.wn.prototype={
$1(d){var w=this
A.c(d)
w.a.remove()
A.c(w.b.classList).remove(w.c)
A.c(b.G.window).removeEventListener("afterprint",w.d.hP())},
$S:6}
B.wB.prototype={
$0(){return this.a.k1=D.B},
$S:0}
B.wE.prototype={
$0(){return this.b.eG(this.a.a)},
$S:0}
B.wF.prototype={
$0(){var w=this.a
return w.m(new B.wD(w))},
$S:0}
B.wD.prototype={
$0(){return this.a.as=null},
$S:0}
B.wC.prototype={
$0(){this.a.hs()
var w=this.b.d
if(w!=null)w.$0()},
$S:0}
B.wa.prototype={
$1(d){A.c(d).preventDefault()
this.a.dm()},
$S:1}
B.wb.prototype={
$1(d){return this.a.dy=A.r(d)},
$S:5}
B.wc.prototype={
$1(d){return this.a.fr=A.r(d)},
$S:5}
B.wd.prototype={
$0(){var w=this.a
return w.m(new B.w9(w))},
$S:0}
B.w9.prototype={
$0(){var w=this.a
return w.fx=!w.fx},
$S:0}
B.vB.prototype={
$1(d){x.A.a(d)
return new C.a5(Date.now(),0,!1).ap(d.b).a<6048e8},
$S:z+0}
B.vC.prototype={
$1(d){return x.A.a(d).r===D.B},
$S:z+0}
B.vE.prototype={
$0(){return this.a.dq(this.b,"Code copi\xe9.")},
$S:0}
B.vF.prototype={
$0(){return this.a.cH(this.b)},
$S:0}
B.vG.prototype={
$0(){var w=this.a
return w.m(new B.vD(w))},
$S:0}
B.vD.prototype={
$0(){return this.a.w=null},
$S:0}
B.wq.prototype={
$1(d){return x.A.a(d).r===this.a},
$S:z+0}
B.wr.prototype={
$1(d){return x.A.a(d).r===this.a.k1},
$S:z+0}
B.ws.prototype={
$2(d,e){var w=x.A
w.a(d)
return w.a(e).b.ab(0,d.b)},
$S:z+6}
B.wt.prototype={
$0(){var w=this.a
return w.m(new B.wp(w,this.b))},
$S:0}
B.wp.prototype={
$0(){return this.a.k1=this.b},
$S:0}
B.vM.prototype={
$0(){return this.a.eF(this.b)},
$S:0}
B.vN.prototype={
$0(){var w=this.a
return w.m(new B.vL(w,this.b,this.c))},
$S:0}
B.vL.prototype={
$0(){var w,v=this.a,u=this.b,t=u.f
if(t&&this.c.length!==0)t="Le texte et l\u2019enregistrement vocal de "+u.c+" seront effac\xe9s."
else{w=u.c
t=t?"L\u2019enregistrement vocal de "+w+" sera effac\xe9.":"Le message de "+w+" sera effac\xe9."}t=A.a([t],x.s)
if(u.r===D.B)t.push("Il dispara\xeetra aussit\xf4t du livre.")
t.push("Cette action est d\xe9finitive.")
return v.as=new B.fk("supprimer-"+u.a,"Supprimer ce message ?",t,"Supprimer",!0,new B.vK(v,u))},
$S:0}
B.vK.prototype={
$0(){var w=0,v=A.z(x.N),u,t=2,s=[],r=[],q=this,p,o
var $async$$0=A.v(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:p=q.a
o=q.b
p.m(new B.vH(p,o))
t=3
w=6
return A.n(p.gc5().bo(A.f(["accion","mensajes_eliminar","id",o.a],x.N,x.K)),$async$$0)
case 6:p.m(new B.vI(p,o))
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p.c!=null)p.m(new B.vJ(p,o))
w=r.pop()
break
case 5:u="Message supprim\xe9."
w=1
break
case 1:return A.x(u,v)
case 2:return A.w(s.at(-1),v)}})
return A.y($async$$0,v)},
$S:44}
B.vH.prototype={
$0(){var w="supprimer"
this.a.k4.j(0,this.b.a,w)
return w},
$S:0}
B.vI.prototype={
$0(){var w,v,u,t=this.a,s=this.b.a
t.k2.G(0,s)
w=A.a([],x.J)
for(u=J.a0(t.id);u.n();){v=u.gq()
if(v.a!==s)J.cS(w,v)}t.id=w},
$S:0}
B.vJ.prototype={
$0(){return this.a.k4.G(0,this.b.a)},
$S:0}
B.vO.prototype={
$0(){return this.a.k9(this.b,D.ag,"retirer")},
$S:0}
B.vP.prototype={
$0(){return this.a.k9(this.b,D.B,"approuver")},
$S:0}
B.wA.prototype={
$0(){var w=this.a
return w.m(new B.wz(w,this.b))},
$S:0}
B.wz.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.vR.prototype={
$1(d){A.c(d).preventDefault()
this.a.ou()},
$S:1}
B.vS.prototype={
$1(d){var w=this.a
w.ay=A.r(d)
if(w.CW!=null)w.m(new B.vQ(w))},
$S:5}
B.vQ.prototype={
$0(){return this.a.CW=null},
$S:0}
B.wo.prototype={
$0(){return this.b.dq(this.a.a,"Lien copi\xe9.")},
$S:0}
B.wm.prototype={
$1(d){return A.r(d).length!==0},
$S:11}
B.xj.prototype={
$0(){var w=this.a,v=w.d.gU()
if(v!=null)v.showModal()
if(w.c!=null)w.m(new B.xi(w))},
$S:2}
B.xi.prototype={
$0(){return this.a.f=!0},
$S:0}
B.xf.prototype={
$1(d){var w,v
A.c(d)
w=this.a
v=w.e
w=w.a
return v?w.rS():w.rP()},
$S:1}
B.xg.prototype={
$0(){return this.a.jM(!1)},
$S:0}
B.xh.prototype={
$0(){return this.a.jM(!0)},
$S:0}
B.rY.prototype={
$1(d){return x.g.a(d).b===this.a.i(0,"estado")},
$S:z+7}
B.rZ.prototype={
$0(){return D.ag},
$S:z+8};(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff,u=a._static_1
var t
w(t=B.jR.prototype,"gjN","hs",2)
w(t,"gnH","eB",3)
v(t,"gjh",0,0,null,["$1$silencieux","$0"],["c4","h2"],4,0,0)
w(t,"gov","dB",3)
w(t,"gqe","qf",2)
w(t=B.ld.prototype,"gqP","qQ",1)
w(t,"gr7","r8",1)
w(t,"gtk","tl",1)
w(t,"gtx","ty",1)
u(B,"EB","KJ",9)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.aT,[B.D3,B.wH,B.wI,B.vY,B.wn,B.wa,B.wb,B.wc,B.vB,B.vC,B.wq,B.wr,B.vR,B.vS,B.wm,B.xf,B.rY])
w(A.cO,[B.k6,B.cJ])
w(A.o,[B.fk,B.Bp,B.eK,B.lM,B.bK,B.ld,B.cz])
w(C.ah,[B.dd,B.hQ])
w(C.O,[B.jR,B.nK])
w(A.ce,[B.wG,B.vZ,B.w_,B.wy,B.w8,B.vX,B.vT,B.vU,B.vV,B.vW,B.vx,B.vy,B.vz,B.vA,B.w3,B.w4,B.w7,B.w5,B.w6,B.wu,B.wv,B.ww,B.wx,B.w0,B.w1,B.w2,B.we,B.wf,B.wg,B.wh,B.wi,B.wj,B.wk,B.wl,B.wB,B.wE,B.wF,B.wD,B.wC,B.wd,B.w9,B.vE,B.vF,B.vG,B.vD,B.wt,B.wp,B.vM,B.vN,B.vL,B.vK,B.vH,B.vI,B.vJ,B.vO,B.vP,B.wA,B.wz,B.vQ,B.wo,B.xj,B.xi,B.xg,B.xh,B.rZ])
v(B.ws,A.df)
w(C.E,[B.aV,B.nF,B.nX,B.oM,B.oB,B.oT,B.l5])})()
A.cR(b.typeUniverse,JSON.parse('{"hQ":{"ah":[],"q":[]},"dd":{"ah":[],"q":[]},"jR":{"O":["dd"],"O.T":"dd"},"aV":{"E":[],"q":[]},"nK":{"O":["hQ"],"O.T":"hQ"},"nF":{"E":[],"q":[]},"nX":{"E":[],"q":[]},"cz":{"a8":[]},"oM":{"E":[],"q":[]},"oB":{"E":[],"q":[]},"oT":{"E":[],"q":[]},"l5":{"E":[],"q":[]}}'))
var y={j:"M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z",B:"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",z:"M12.65 10A6 6 0 1 0 12.65 14H17v4h4v-4h2v-4H12.65zM7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4z",q:"M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.1-9H8.9V6a3.1 3.1 0 0 1 6.2 0v2z",g:"M19 8H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3zm-3 11H8v-5h8v5zm3-7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm-1-9H6v4h12V3z",l:"M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z",u:"M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z",h:"M5.4 7a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0z",v:"M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",A:"Votre session a expir\xe9. Reconnectez-vous."}
var x=(function rtii(){var w=A.a_
return{F:w("q"),S:w("lM"),V:w("eK"),q:w("I<eK>()"),i:w("B<q>"),R:w("B<I<B<o?>>>"),J:w("B<bK>"),p:w("B<+estilo,texto(b,b)>"),a:w("B<cJ>"),s:w("B<b>"),c:w("B<o?>"),U:w("b1<J>"),x:w("p<bK>"),T:w("u<b,o>"),P:w("u<b,@>"),f:w("u<@,@>"),A:w("bK"),K:w("o"),d:w("hz"),L:w("hD"),g:w("cJ"),N:w("b"),I:w("b(bJ)"),D:w("eb"),O:w("aj<b>"),z:w("@"),r:w("h"),Q:w("p<@>?"),X:w("o?"),G:w("b(bJ)?"),Z:w("~()?"),H:w("~"),M:w("~()"),v:w("~(J)")}})();(function constants(){var w=a.makeConstList
D.d5=new A.af(4e6)
D.db=new B.cz("Pas de connexion Internet, ou serveur injoignable.",!1)
D.aa=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
D.f6=w(["L\u2019ancien code ne permettra plus de se connecter.","Les appareils d\xe9j\xe0 connect\xe9s le restent.","Le nouveau code ne sera affich\xe9 qu\u2019une seule fois."],x.s)
D.fv=w(["La famille pourra de nouveau se connecter avec le code actuel."],x.s)
D.fQ=w(['600 1em "Cormorant Garamond"','italic 500 1em "Cormorant Garamond"','400 1em "Lora"','italic 400 1em "Lora"','600 1em "Lora"'],x.s)
D.h9=w(["Chaque appareil devra saisir de nouveau l\u2019identifiant et le code.","Le code reste le m\xeame."],x.s)
D.fX=w(["Con la c\xe1mara del tel\xe9fono, apunten al c\xf3digo QR de la tarjeta y toquen el enlace que aparece.","Escriban el \xab{campo_identificador}\xbb y el \xab{campo_codigo}\xbb de la tarjeta. Toquen \xab{boton_acceso}\xbb.","Toquen \xab{boton_portada}\xbb. Al final de cada cap\xedtulo, un bot\xf3n los lleva al siguiente."],x.s)
D.jq=new A.eh(["libro","El tel\xe9fono recuerda la entrada: la pr\xf3xima vez, el libro se abre sin c\xf3digo.",D.fX,"Abrir el libro"])
D.dV=w(["Al terminar el libro, toquen \xabLibro de mensajes\xbb. Tambi\xe9n est\xe1 en el \xab{indice}\xbb.","*Para leer:* cada mensaje es una peque\xf1a carta. Toquen \xabEscuchar el mensaje\xbb para o\xedr los mensajes de voz.","*Para dejar uno:* toquen \xabDejar un mensaje\xbb, escriban su nombre y unas palabras, o toquen \xabGrabar un mensaje de voz\xbb (hasta 3 minutos). Terminen con \xabEnviar mi mensaje\xbb."],x.s)
D.js=new A.eh(["corazon","El mensaje aparece en el libro en cuanto se env\xeda.",D.dV,"Libro de mensajes"])
D.ff=w(["Para ver el libro en el televisor o el computador, abran **{direccion}** y elijan \xabNoche en familia\xbb, abajo a la derecha.","Con el tel\xe9fono, escaneen el c\xf3digo QR que aparece en la pantalla grande.","El tel\xe9fono es ahora el control: \xabBajar\xbb, \xabSubir\xbb y el bot\xf3n para seguir. Para terminar, \xabDesconectar\xbb."],x.s)
D.jl=new A.eh(["pantalla",null,D.ff,"Noche en familia"])
D.hh=w(["*Android (Chrome):* toquen el men\xfa **\u22ee**, arriba a la derecha, y elijan \xabAgregar a la pantalla principal\xbb o \xabInstalar aplicaci\xf3n\xbb. Confirmen con \xabInstalar\xbb.","*iPhone (Safari):* toquen el bot\xf3n Compartir {compartir} (en los iPhone m\xe1s nuevos, primero **\u22ef**), elijan \xabAgregar a inicio\xbb o \xabAgregar a la pantalla de inicio\xbb y luego \xabAgregar\xbb.","Desde entonces, el libro se abre tocando el \xedcono \xabUn regalito\xbb."],x.s)
D.jo=new A.eh(["telefono","En la portada del libro, el bot\xf3n \xabAgregar\xbb tambi\xe9n los gu\xeda paso a paso.",D.hh,"\xabUn regalito\xbb en la pantalla de inicio"])
D.bG=w([D.jq,D.js,D.jl,D.jo],A.a_("B<+icono,nota,pasos,titulo(b,b?,p<b>,b)>"))
D.bH=w([],x.J)
D.bI=w(["hg","hd","bg","bd"],x.s)
D.hU=w(["Le livre, les messages et la t\xe9l\xe9commande ne pourront plus \xeatre ouverts.","Tous les appareils seront d\xe9connect\xe9s.","Rien n\u2019est effac\xe9 : vous pourrez rouvrir l\u2019acc\xe8s \xe0 tout moment."],x.s)
D.ag=new B.cJ("Retir\xe9s",0,"pendiente")
D.B=new B.cJ("Dans le livre",1,"aprobado")
D.aS=new B.cJ("Refus\xe9s",2,"rechazado")
D.bK=w([D.ag,D.B,D.aS],x.a)
D.iu={libro:0,corazon:1,pantalla:2,telefono:3,compartir:4}
D.io=new A.ba(D.iu,["M12 6.5C10 5 7 4.6 3.5 5v13c3.5-.4 6.5 0 8.5 1.5 2-1.5 5-1.9 8.5-1.5V5C17 4.6 14 5 12 6.5zm0 0v13","M12 20.3s-7.4-4.5-7.4-10.1A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.4 2.6c0 5.6-7.4 10.1-7.4 10.1z","M3.5 5.5h17v11h-17zM9 20h6M12 16.5V20","M8 2.8h8a1.6 1.6 0 0 1 1.6 1.6v15.2a1.6 1.6 0 0 1-1.6 1.6H8a1.6 1.6 0 0 1-1.6-1.6V4.4A1.6 1.6 0 0 1 8 2.8zM11 18.2h2","M12 3v11M8 7l4-4 4 4M6 11H5v10h14V11h-1"],A.a_("ba<b,b>"))
D.iF=new C.bL("carte-rama",null)
D.cc=new C.bL("guia-rama",null)
D.iH=new C.bL("admin-rama",null)
D.iL=new C.bL("carte-rama carte-rama--petite",null)
D.kr=new B.k6(0,"chargement")
D.an=new B.k6(1,"connexion")
D.Z=new B.k6(2,"tableau")
D.ku=new B.aV("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",null)
D.kv=new B.aV(y.u,null)
D.kw=new B.aV("M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",null)
D.kx=new B.aV("M8 5v14l11-7z",null)
D.ky=new B.aV(y.l,null)
D.cs=new B.aV("M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z",null)
D.kz=new B.aV("M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z",null)
D.kA=new B.aV(y.q,null)
D.ct=new B.aV(y.j,null)
D.b1=new B.aV(y.g,null)
D.cu=new B.aV(y.B,null)
D.kB=new B.aV("M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8v-2H4V5z",null)
D.kC=new B.aV("M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z",null)
D.kD=new B.aV(y.v,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"Os","Id",()=>C.Fr("admin"))})()};
(a=>{a["/HQnGm9rogRl9bnkyrWLS7HUMmo="]=a.current})($__dart_deferred_initializers__);
//# sourceMappingURL=main.client.dart.js_1.part.js.map
