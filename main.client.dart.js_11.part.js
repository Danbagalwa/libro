((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,E,A={jk:function jk(d,e){this.a=d
this.$ti=e},jl:function jl(d,e){this.a=d
this.b=null
this.$ti=e},z6:function z6(d){this.a=d},li:function li(d,e){this.c=d
this.a=e},ph:function ph(){},h6:function h6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},nG:function nG(){this.d=!1
this.c=this.a=null},x9:function x9(d){this.a=d},x8:function x8(d,e){this.a=d
this.b=e},nA:function nA(d){this.a=d},h9:function h9(d,e){this.c=d
this.a=e},k_:function k_(){var _=this
_.d=null
_.e=0
_.c=_.a=_.f=null},xl:function xl(d){this.a=d},xm:function xm(d,e){this.a=d
this.b=e},xk:function xk(d,e){this.a=d
this.b=e},xn:function xn(){},
Jk(d){var w,v,u,t=B.a([],x.s)
for(w=d*2*3.141592653589793/3,v=0;v<=360;v+=3){u=Math.sin(6.283185307179586*v/90+w)
E.b.p(t,E.c.N(v,1)+","+E.e.N(45+22*u,1))}return"M"+E.b.T(t,"L")},
lG:function lG(d,e){this.c=d
this.a=e},
e0:function e0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
k5:function k5(d){var _=this
_.d=d
_.r=_.f=_.e=!1
_.w=0
_.c=_.a=_.x=null},
xZ:function xZ(d){this.a=d},
xU:function xU(d,e){this.a=d
this.b=e},
xV:function xV(d,e){this.a=d
this.b=e},
xW:function xW(d){this.a=d},
xY:function xY(d){this.a=d},
xX:function xX(d){this.a=d},
ke:function ke(d,e){this.c=d
this.a=e},
cC:function cC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
kb:function kb(d){var _=this
_.e=_.d=null
_.w=_.r=_.f=!1
_.x=d
_.c=_.a=null},
yf:function yf(d,e){this.a=d
this.b=e},
yg:function yg(d){this.a=d},
ye:function ye(d){this.a=d},
yd:function yd(d){this.a=d},
yi:function yi(d){this.a=d},
yj:function yj(d){this.a=d},
yh:function yh(d){this.a=d},
yk:function yk(d){this.a=d},
hh:function hh(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
o2:function o2(d){this.d=d
this.c=this.a=null},
yX:function yX(d){this.a=d},
yT:function yT(d){this.a=d},
yU:function yU(d){this.a=d},
yV:function yV(d,e){this.a=d
this.b=e},
yW:function yW(d,e){this.a=d
this.b=e},
JE(){var w=$.FJ
if(w)return
$.FJ=!0
w=b.G
B.c(w.window).addEventListener("beforeinstallprompt",B.cs(new A.rs()))
B.c(w.window).addEventListener("appinstalled",B.cs(new A.rt()))},
rp(){var w=B.ad($.DQ,x.M),v=w.length,u=0
for(;u<w.length;w.length===v||(0,B.ao)(w),++u)w[u].$0()},
JD(){var w,v=b.G
if(B.a7(B.c(B.c(v.window).matchMedia("(display-mode: standalone)")).matches)||B.a7(B.c(B.c(v.window).matchMedia("(display-mode: fullscreen)")).matches))return!0
w=B.c(B.c(v.window).navigator).standalone
return w!=null&&typeof w==="boolean"&&B.a7(w)},
JG(){var w,v
if($.DP||A.JD()||!B.a7(B.c(B.c(b.G.window).matchMedia("(pointer: coarse)")).matches))return!1
w=B.D(B.c(B.c(b.G.window).localStorage).getItem("familia_cruz.instalar.pospuesta"))
v=C.f3(w==null?"":w,null)
if(v==null)return!0
return new C.a5(Date.now(),0,!1).ap(new C.a5(C.eF(v,0,!1),0,!1)).a>2592e8},
JF(){B.c(B.c(b.G.window).localStorage).setItem("familia_cruz.instalar.pospuesta",""+Date.now())
A.rp()},
rr(){var w=0,v=B.z(x.cB),u,t=2,s=[],r,q,p,o,n
var $async$rr=B.v(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=$.rq
if(o==null){u=!1
w=1
break}$.rq=null
t=4
A.DU(o,"prompt",x.X)
w=7
return B.n(C.bS(B.c(o.userChoice),x.m),$async$rr)
case 7:r=e
q=B.D(r.outcome)
if((q==null?null:q)==="accepted")$.DP=!0
t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:A.rp()
u=!0
w=1
break
case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$rr,v)},
rs:function rs(){},
rt:function rt(){},
hk:function hk(d){this.a=d},
kg:function kg(){this.d=!1
this.c=this.a=null},
z1:function z1(){},
z2:function z2(d){this.a=d},
z4:function z4(d){this.a=d},
z3:function z3(d){this.a=d},
hX:function hX(d,e){this.c=d
this.a=e},
o3:function o3(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
z0:function z0(d){this.a=d},
z_:function z_(d){this.a=d},
yY:function yY(d){this.a=d},
yZ:function yZ(d){this.a=d},
o_:function o_(d){this.a=d},
nZ:function nZ(d){this.a=d},
nL:function nL(d){this.a=d},
me:function me(d){this.a=d},
ha:function ha(d,e){this.c=d
this.a=e},
k0:function k0(){this.c=this.a=null},
xo:function xo(){},
xp:function xp(d){this.a=d},
o0:function o0(d,e){this.c=d
this.a=e},
hv:function hv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ko:function ko(){var _=this
_.d=$
_.e=0
_.r=_.f=!1
_.c=_.a=_.w=null},
A6:function A6(d){this.a=d},
A4:function A4(){},
A2:function A2(d){this.a=d},
A3:function A3(d,e){this.a=d
this.b=e},
A1:function A1(d){this.a=d},
A5:function A5(d,e){this.a=d
this.b=e},
eZ:function eZ(d,e,f){this.c=d
this.d=e
this.a=f},
kt:function kt(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
Ao:function Ao(d){this.a=d},
An:function An(d){this.a=d},
Am:function Am(){},
le:function le(d,e,f){this.c=d
this.d=e
this.a=f},
mt:function mt(d,e,f){this.c=d
this.d=e
this.a=f},
hA:function hA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
kx:function kx(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
Av:function Av(d){this.a=d},
Aw:function Aw(d){this.a=d},
Au:function Au(d){this.a=d},
AA(d){var w
if(!isFinite(d)||d<0)return"0:00"
w=E.e.ip(d)
return""+E.c.L(w,60)+":"+E.a.cq(E.c.k(E.c.Y(w,60)),2,"0")},
cG:function cG(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.a=n},
ky:function ky(d,e){var _=this
_.d=d
_.e=e
_.w=_.r=_.f=null
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=!1
_.ch=_.ay=0
_.c=_.a=_.cx=_.CW=null},
B_:function B_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
B0:function B0(d){this.a=d},
AY:function AY(d){this.a=d},
AZ:function AZ(d,e){this.a=d
this.b=e},
AX:function AX(d){this.a=d},
Ay:function Ay(d,e){this.a=d
this.b=e},
AW:function AW(d){this.a=d},
Az:function Az(d,e){this.a=d
this.b=e},
AL:function AL(d){this.a=d},
AK:function AK(d){this.a=d},
AM:function AM(d){this.a=d},
AJ:function AJ(d){this.a=d},
AN:function AN(d){this.a=d},
AI:function AI(d){this.a=d},
AO:function AO(d){this.a=d},
AH:function AH(d){this.a=d},
AP:function AP(d){this.a=d},
AG:function AG(d){this.a=d},
AQ:function AQ(d){this.a=d},
AF:function AF(){},
AR:function AR(d){this.a=d},
AE:function AE(d,e){this.a=d
this.b=e},
AS:function AS(d){this.a=d},
AT:function AT(d){this.a=d},
AD:function AD(d,e){this.a=d
this.b=e},
AU:function AU(d){this.a=d},
AC:function AC(d){this.a=d},
AV:function AV(d){this.a=d},
AB:function AB(d){this.a=d},
B1:function B1(d){this.a=d},
ft:function ft(d,e){this.c=d
this.a=e},
aY:function aY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
kz:function kz(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.c=_.a=null},
B6:function B6(d){this.a=d},
B5:function B5(){},
B3:function B3(d){this.a=d},
B4:function B4(d){this.a=d},
hG:function hG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ef:function ef(d,e){this.a=d
this.b=e},
kD:function kD(d,e){var _=this
_.d=d
_.e=e
_.f=null
_.r=!1
_.c=_.a=null},
Bg:function Bg(d,e,f){this.a=d
this.b=e
this.c=f},
Bf:function Bf(d,e){this.a=d
this.b=e},
Ba:function Ba(d,e){this.a=d
this.b=e},
Bd:function Bd(d){this.a=d},
Bb:function Bb(d){this.a=d},
Bc:function Bc(d){this.a=d},
Be:function Be(d){this.a=d},
Bh:function Bh(d){this.a=d},
jV:function jV(d,e){this.c=d
this.a=e},
Eq(){var w,v,u
try{w=B.D(B.c(B.c(b.G.window).sessionStorage).getItem("familia_cruz.velada"))
if(w!=null){v=B.a1("^\\d{4}$",!0)
v=v.b.test(w)}else v=!1
v=v?w:null
return v}catch(u){return null}},
H3(){var w,v,u,t,s=x.Y,r=B.a([],s),q=B.a([],s),p=B.c(B.c(b.G.document).querySelectorAll("main.libro-app button"))
for(w=0;w<B.X(p.length);++w){v=B.Y(p.item(w))
if(v==null||B.a7(v.disabled)||B.Y(v.offsetParent)==null)continue
if(B.Y(v.closest(".encabezado, dialog, .velada, .velada-ignorar, .boton-pantalla, .control-musica"))!=null)continue
u=A.H5(v)
if(u.length===0)continue
t=B.Y(v.closest(".capitulo-siguiente, .portada-accion"))!=null&&!B.a7(B.c(v.classList).contains("boton--contorno"))||B.a7(B.c(v.classList).contains("contraportada-boton"))
s=t?r:q
E.b.p(s,new B.kv(v,t,u))}s=B.ad(r,x.W)
E.b.A(s,q)
return s},
LQ(d){var w,v,u,t,s
for(w=[".capitulo-titulo",".mensajes-titulo",".portada-titulo",".contraportada h1",".contraportada h2"],v=0;v<5;++v){u=B.Y(d.querySelector(w[v]))
t=null
if(!(u==null)){u=B.D(u.textContent)
if(!(u==null)){s=B.a1("\\s+",!0)
u=E.a.ac(B.bf(u,s," "))
t=u}}if(t!=null&&t.length!==0)return t}return""},
H5(d){var w,v,u=B.D(d.textContent)
if(u==null)u=""
w=B.a1("\\s+",!0)
v=E.a.ac(B.bf(u,w," "))
if(v.length!==0)u=v
else{u=B.D(d.getAttribute("aria-label"))
if(u==null)u=B.D(d.getAttribute("title"))
if(u==null)u=""}return u},
H4(){return B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches)?"auto":"smooth"},
fj:function fj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
kT:function kT(){var _=this
_.d=null
_.w=_.r=_.f=_.e=!1
_.x=null
_.y=!1
_.z=""
_.c=_.a=_.Q=null},
BG:function BG(d){this.a=d},
BH:function BH(d){this.a=d},
BK:function BK(d){this.a=d},
BL:function BL(d){this.a=d},
BM:function BM(d){this.a=d},
BN:function BN(d,e,f){this.a=d
this.b=e
this.c=f},
BI:function BI(d){this.a=d},
BJ:function BJ(d,e){this.a=d
this.b=e},
BO:function BO(d){this.a=d},
BP:function BP(d,e){this.a=d
this.b=e},
BQ:function BQ(d,e){this.a=d
this.b=e},
BR:function BR(){},
BS:function BS(d){this.a=d},
BT:function BT(d){this.a=d},
BW:function BW(d){this.a=d},
BX:function BX(d){this.a=d},
BV:function BV(d){this.a=d},
BY:function BY(d){this.a=d},
BZ:function BZ(d){this.a=d},
BU:function BU(d){this.a=d},
i0:function i0(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
o9:function o9(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
Aa:function Aa(d){this.a=d},
A9:function A9(d){this.a=d},
A7:function A7(d){this.a=d},
A8:function A8(d){this.a=d},
i1:function i1(d,e,f){this.c=d
this.d=e
this.a=f},
oa:function oa(d){var _=this
_.d=d
_.e=!1
_.c=_.a=null},
Ae:function Ae(d){this.a=d},
Ad:function Ad(d){this.a=d},
Ab:function Ab(d){this.a=d},
Ac:function Ac(d){this.a=d},
op:function op(d){this.a=d},
jn:function jn(d,e){this.a=d
this.b=e},
h5:function h5(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
nC:function nC(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
x5:function x5(d){this.a=d},
x2:function x2(){},
wY:function wY(d){this.a=d},
wZ:function wZ(d){this.a=d},
x_:function x_(d){this.a=d},
x0:function x0(d){this.a=d},
x1:function x1(d){this.a=d},
x3:function x3(){},
x4:function x4(d){this.a=d},
lE:function lE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
hM:function hM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
kU:function kU(d){var _=this
_.d=d
_.e=!1
_.c=_.a=_.f=null},
C0:function C0(d){this.a=d},
C_:function C_(d){this.a=d},
kf:function kf(d,e){this.c=d
this.a=e},
hN:function hN(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ou:function ou(d){this.d=d
this.c=this.a=null},
C1:function C1(d){this.a=d},
nE:function nE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
x6:function x6(){},
x7:function x7(){},
Ne(d){var w,v,u,t=B.ad(d.r,x.K)
if(d.a!==2)return t
w=E.b.dW(t,new A.CJ())
v=E.b.dW(t,new A.CK())
if(w<0||v<0||w>v)return t
u=E.b.ea(t,w)
E.b.iu(t,E.b.dW(t,new A.CL())+1,u)
return t},
CJ:function CJ(){},
CK:function CK(){},
CL:function CL(){},
Ka(d){var w,v,u,t
B.c(d)
if(B.r(d.pointerType)!=="mouse")return
w=B.Y(d.currentTarget)
if(w==null)w=B.c(w)
v=b.G
u=E.e.bu(B.b4(d.x)/B.X(B.c(v.window).innerWidth)-0.5,-0.5,0.5)
t=E.e.bu(B.b4(d.y)/B.X(B.c(v.window).innerHeight)-0.5,-0.5,0.5)
v=B.c(w.style)
v.setProperty("--ry",E.e.N(u*22,2)+"deg")
v.setProperty("--rx",E.e.N(-t*12,2)+"deg")
v.setProperty("--gx",E.e.N((u+0.5)*100,1)+"%")
v.setProperty("--gy",E.e.N((t+0.5)*100,1)+"%")
v.setProperty("--oro",E.e.N(1-(u+t)*0.3,3))},
K9(d){var w,v,u,t=B.Y(B.c(d).currentTarget)
if(t==null)t=B.c(t)
for(w=["--rx","--ry","--gx","--gy","--oro"],v=0;v<5;++v){u=w[v]
B.r(B.c(t.style).removeProperty(u))}},
mA:function mA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
t5:function t5(d){this.a=d},
mf:function mf(d,e){this.a=d
this.b=e},
Kx(d){var w,v,u,t,s,r,q,p,o=null,n=d==null?o:B.a(d.split(":"),x.s)
A:{w=x.j.b(n)
v=o
u=o
t=o
s=!1
r=!1
if(w){u=n.length
v=u===1
q=v
if(q){if(0>=n.length)return B.d(n,0)
t=n[0]
r="contraportada"===t
s=!0}}if(r){r=D.ba
break A}r=!1
if(w)if(v){if(s)r=t
else{if(0>=n.length)return B.d(n,0)
t=n[0]
r=t
s=!0}r="mensajes"===r}if(r){r=D.bb
break A}p=o
r=!1
if(w)if(u===2){if(s)q=t
else{if(0>=n.length)return B.d(n,0)
t=n[0]
q=t}if("capitulo"===q){if(1>=n.length)return B.d(n,1)
p=n[1]
q=C.f3(p,o)
r=(q==null?0:q)>0}}if(r){r=new A.hC(C.bQ(p,o,o))
break A}r=o
break A}return r},
Ky(){var w,v,u
try{v=b.G
w=B.D(B.c(B.c(v.window).sessionStorage).getItem("familia_cruz.retorno"))
B.c(B.c(v.window).sessionStorage).removeItem("familia_cruz.retorno")
v=A.Kx(w)
return v}catch(u){return null}},
hB:function hB(){},
jv:function jv(){},
jw:function jw(){},
hC:function hC(d){this.a=d},
Fn(d,e){var w,v=d.u(e)
A:{if("normal"===v){w=D.ao
break A}if("reducida"===v){w=D.b2
break A}if("suspendida"===v){w=D.a_
break A}w=d.a6("ambiance inconnue \xab "+v+" \xbb",e)}return w},
FC(d,e){var w,v=d.u(e)
A:{if("narracion_completa"===v){w=D.bg
break A}if("presentacion_completa"===v){w=D.bh
break A}if("video_completo"===v){w=D.a5
break A}if("media_completo"===v){w=D.bi
break A}w=d.a6("condition inconnue \xab "+v+" \xbb",e)}return w},
Jw(d){return new A.bU(d.u("media"),d.u("alt"))},
mh(d){return new A.rO(d.u("media"),d.u("boton"),d.u("boton_repetir"),A.Fn(d,"ambiente"))},
J6(d){return A.J5(d)},
J5(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="media",h="alt",g="parrafos",f="texto",e="condicion",d="video",a0="boton_abrir",a1=a2.u("tipo")
A:{if("foto"===a1){w=new A.ew(new A.bU(a2.u(i),a2.u(h)))
break A}if("narracion"===a1){w=new A.fU(a2.u(i),a2.cu(g))
break A}if("fecha"===a1){w=new A.fS(a2.u(f))
break A}if("album"===a1){a2.u("estilo")
w=new A.ev(a2.e2("fotos",A.Nh(),x._))
break A}if("texto"===a1){w=new A.fY(a2.u(f))
break A}if("contador"===a1){v=B.a1("^(\\d{4})-(\\d{2})-(\\d{2})$",!0).fj(a2.u("desde"))
if(v==null)a2.a6("date AAAA-MM-JJ attendue","desde")
u=a2.az("etiquetas")
t=a2.fv("control_18_12_2026")
w=v.b
if(1>=w.length)return B.d(w,1)
s=w[1]
s.toString
s=C.bQ(s,j,j)
if(2>=w.length)return B.d(w,2)
r=w[2]
r.toString
r=C.bQ(r,j,j)
if(3>=w.length)return B.d(w,3)
w=w[3]
w.toString
w=C.bQ(w,j,j)
q=a2.u("zona_horaria")
p=u.u("anios")
o=u.u("meses")
n=u.u("dias")
if(t!=null){t.dS("anios")
t.dS("meses")
t.dS("dias")}w=new A.dT(s,r,w,q,p,o,n)
break A}if("transicion"===a1){w=a2.a
s=w.i(0,e)!=null?A.FC(a2,e):j
s=new A.h0(s,w.i(0,g)!=null?a2.cu(g):B.a([a2.u(f)],x.s))
w=s
break A}if("cuerda_triple"===a1){w=new A.fR(a2.u(h))
break A}if("titulo_seccion"===a1){w=new A.h_(a2.u(f))
break A}if("texto_progresivo"===a1){w=new A.fZ(a2.cu(g))
break A}if("versiculo"===a1){w=new A.h1(a2.u("referencia"),a2.u(f))
break A}if("video"===a1){w=new A.h2(a2.u("titulo"),A.mh(a2))
break A}if("album_polaroid"===a1){w=A.J4(a2)
break A}if("palabras_hijos"===a1){a2.u("estilo")
w=new A.fW(a2.cu(g))
break A}if("carta"===a1){m=a2.fv("audio")
l=a2.fv(d)
w=m==null
if(w===(l==null))a2.re("une lettre contient soit un audio, soit une vid\xe9o")
k=a2.fv("retrato")
s=a2.u("titulo_cerrada")
r=a2.u(a0)
q=a2.u("nombre")
p=k==null?j:new A.bU(k.u(i),k.u(h))
if(!w)w=new A.jd(A.mh(m))
else{l.toString
w=new A.ml(A.mh(l))}w=new A.fP(s,r,q,p,w)
break A}if("arbol"===a1){w=new A.fO(a2.u(h))
break A}if("nietos"===a1){a2.u("cuadricula")
w=new A.fV(a2.e2("celdas",A.Ng(),x.B))
break A}if("casete"===a1){w=new A.fQ(a2.u("etiqueta_superior"),a2.u("etiqueta"),A.mh(a2.az(d)))
break A}if("regalo"===a1){w=a2.u(a0)
s=a2.az("revelado")
r=s.u("titulo")
q=s.az("foto")
s=new A.fX(w,new A.uz(r,new A.bU(q.u(i),q.u(h)),s.u(f),A.mh(s.az(d)),s.u("firma")))
w=s
break A}if("firma"===a1){w=new A.fT(a2.cu("lineas"))
break A}w=a2.a6("type de bloc inconnu \xab "+a1+" \xbb","tipo")}return w},
J4(d){var w,v,u=d.a.i(0,"grupos")
A:{if(x.j.b(u)){w=J.pf(u,new A.pt())
v=u}else{v=null
w=!1}if(w){w=B.eS(J.cw(v,new A.pu(),x.z),x.h)
break A}w=d.a6("liste de groupes de m\xe9dias attendue","grupos")}return new A.fN(d.u("foto_principal"),w,d.u("alt_generico"))},
Jb(d){return new A.dV(d.u("posicion"),d.ct("nombre"),d.ct("media"),d.kW("corazon"),d.ct("titulo"),d.ct("texto"))},
ix:function ix(d,e){this.a=d
this.b=e},
eE:function eE(d,e){this.a=d
this.b=e},
bU:function bU(d,e){this.a=d
this.b=e},
rO:function rO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ax:function ax(){},
ew:function ew(d){this.a=d},
fU:function fU(d,e){this.a=d
this.b=e},
fS:function fS(d){this.a=d},
ev:function ev(d){this.b=d},
pw:function pw(){},
fY:function fY(d){this.a=d},
dT:function dT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
h0:function h0(d,e){this.a=d
this.b=e},
fR:function fR(d){this.a=d},
h_:function h_(d){this.a=d},
fZ:function fZ(d){this.a=d},
h1:function h1(d,e){this.a=d
this.b=e},
h2:function h2(d,e){this.a=d
this.b=e},
fN:function fN(d,e,f){this.a=d
this.b=e
this.c=f},
pt:function pt(){},
ps:function ps(){},
pu:function pu(){},
pv:function pv(){},
fW:function fW(d){this.b=d},
fP:function fP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
je:function je(){},
jd:function jd(d){this.a=d},
ml:function ml(d){this.a=d},
fO:function fO(d){this.a=d},
fV:function fV(d){this.b=d},
px:function px(){},
dV:function dV(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
fQ:function fQ(d,e,f){this.a=d
this.b=e
this.c=f},
fX:function fX(d,e){this.a=d
this.b=e},
uz:function uz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
fT:function fT(d){this.a=d},
Ol(a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4=B.a([],x.s),a5=new A.Do(a7,a4)
a5.$3(a6.a.a,D.G,"musica_ambiente")
for(w=a6.c,v=w.length,u=0;u<v;++u){t=w[u]
s="chapitre "+t.a
for(r=t.r,q=r.length,p=0;p<q;++p){o=r[p]
n=o instanceof A.ew
m=n?o.a:a3
if(n){a5.$3(m.a,D.C,s)
continue}n=o instanceof A.fU
l=n?o.a:a3
if(n){a5.$3(l,D.G,s)
continue}n=o instanceof A.ev
k=n?o.b:a3
if(n){for(n=k.length,j=0;j<n;++j)a5.$3(k[j].a,D.C,s)
continue}i=o instanceof A.h2
h=a3
g=a3
if(i){h=o.b
g=h}if(i){a5.$3(g.a,D.v,s)
continue}if(o instanceof A.fN){for(n=E.b.gB(o.gb4());n.n();)a5.$3(n.gq(),D.C,s)
continue}n=o instanceof A.fP
if(n){f=o.d
e=o.e}else{e=a3
f=e}if(n){if(f!=null)a5.$3(f.a,D.C,s)
n=e.a
d=e instanceof A.jd?D.G:D.v
a5.$3(n.a,d,s)
continue}n=o instanceof A.fV
a0=n?o.b:a3
if(n){for(n=a0.length,j=0;j<n;++j){a1=a0[j].c
if(a1!=null)a5.$3(a1,D.C,s)}continue}i=o instanceof A.fQ
if(i)g=o.c
else g=a3
if(i){a5.$3(g.a,D.v,s)
continue}n=o instanceof A.fX
a2=n?o.b:a3
if(n){a5.$3(a2.b.a,D.C,s)
a5.$3(a2.d.a,D.v,s)
continue}if(o instanceof A.fS||o instanceof A.fY||o instanceof A.dT||o instanceof A.h0||o instanceof A.fR||o instanceof A.h_||o instanceof A.fZ||o instanceof A.h1||o instanceof A.fW||o instanceof A.fO||o instanceof A.fT)continue}}return a4},
lD:function lD(d,e){this.a=d
this.b=e},
Do:function Do(d,e){this.a=d
this.b=e},
rx:function rx(d,e,f){this.b=d
this.c=e
this.d=f},
E9:function E9(){},
vd:function vd(d,e){this.f=d
this.r=e},
vf:function vf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ve:function ve(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
DJ(d,e){return new A.lN(d,e)},
lN:function lN(d,e){this.a=d
this.b=e},
bi:function bi(d,e){this.a=d
this.b=e},
rE:function rE(){},
JR(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="capitulos",a2="boton",a3=new A.bi(a5,"$"),a4=a3.e2(a1,A.NR(),x.t)
for(w=a4.length,v=0;v<w;){u=a4[v].a;++v
if(u!==v)a3.a6("chapitres attendus dans l\u2019ordre 1, 2, 3\u2026 (trouv\xe9 "+u+" en position "+v+")",a1)}w=a3.az("musica_ambiente")
u=w.u("media")
w.kW("bucle")
w.u("inicio")
w=a3.az("portada")
t=w.u("titulo")
s=w.u("nombres")
r=w.u("anios")
q=w.u("fecha")
p=w.u("lema")
w=w.u(a2)
o=a3.az("contraportada")
n=o.cu("parrafos")
m=o.cu("firma")
l=o.u("fecha")
o=o.u(a2)
k=a3.az("interfaz")
j=k.az("acceso")
j.u("titulo")
j.u("texto")
j.u("campo_identificador")
j.u("campo_codigo")
j.u("mostrar_codigo")
j.u("ocultar_codigo")
j.u(a2)
j=k.az("errores")
j.u("credenciales")
j.u("acceso_desactivado")
j.u("sesion_finalizada")
j.u("demasiados_intentos")
j.u("conexion")
i=j.u("carga_contenido")
j=j.u("boton_reintentar")
h=k.az("reproductor")
g=h.u("pausar")
f=h.u("continuar")
e=h.u("volver_a_escuchar")
d=h.u("progreso")
a0=h.u("cargando")
h=h.u("pantalla_completa")
k=k.az("navegacion")
return new A.rF(new A.t1(u),new A.q1(t,s,r,q,p,w),a4,new A.pU(n,m,l,o),new A.rx(new A.vd(i,j),new A.vf(g,f,e,d,a0,h),new A.ve(k.u("volver"),k.u("indice"),k.u("cerrar_indice"),k.u("musica"),k.u("musica_activar"),k.u("musica_desactivar"),k.u("volumen"))))},
J9(d){var w=d.dS("numero"),v=d.u("slug"),u=d.u("titulo"),t=d.ct("subtitulo"),s=d.u("indice"),r=A.Fn(d,"ambiente"),q=d.e2("bloques",A.Nf(),x.K),p=d.az("boton_siguiente")
return new A.ex(w,v,u,t,s,r,q,new A.py(p.u("texto"),A.FC(p,"condicion")))},
rF:function rF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
t1:function t1(d){this.a=d},
ex:function ex(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
py:function py(d,e){this.a=d
this.b=e},
JW(d){var w,v,u,t,s=new A.bi(d,"$"),r=x.G,q=s.e2("medias",A.O_(),r),p=x.N,o=B.t(p,r)
for(w=q.length,v=0;v<w;++v){u=q[v]
t=u.a
if(o.I(t))s.a6("identifiant en double \xab "+t+" \xbb","medias")
o.j(0,t,u)}return new A.dr(C.cV(o,p,r))},
K0(d){return A.K_(d)},
K_(d){var w,v,u,t,s,r,q,p,o="archivos",n=d.az(o),m=x.N,l=x.c,k=B.t(m,l)
for(w=n.a.gZ(),w=w.gB(w);w.n();){v=w.gq()
u=n.az(v)
t=u.u("ruta")
u.dS("bytes")
u.u("sha256")
s=u.ik("ancho")
r=u.ik("alto")
q=u.qZ("duracion_s")
u.ct("codec_audio")
u.ct("codec_video")
k.j(0,v,new A.iy(t,null,s,r,q))}if(!k.I("original"))d.a6("variante \xab original \xbb manquante",o)
w=d.u("id")
d.ik("capitulo")
p=d.u("tipo")
A:{if("foto"===p){v=D.C
break A}if("audio"===p){v=D.G
break A}if("video"===p){v=D.v
break A}v=d.a6("type de m\xe9dia inconnu \xab "+p+" \xbb","tipo")}d.u("rol")
return new A.eU(w,v,C.cV(k,m,l))},
dr:function dr(d){this.a=d},
fi:function fi(d,e){this.a=d
this.b=e},
eU:function eU(d,e,f){this.a=d
this.c=e
this.e=f},
iy:function iy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h},
q1:function q1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
pU:function pU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
JQ(){return new A.dn(null)},
Le(){var w,v,u
try{w=B.c(B.c(b.G.window).navigator).connection
if(x.m.b(w)){v=B.Er(B.c(w).saveData)
v=(v==null?null:v)===!0}else v=!1
return v}catch(u){return!1}},
cp:function cp(d,e){this.a=d
this.b=e},
dn:function dn(d){this.a=d},
ki:function ki(d,e,f){var _=this
_.d=d
_.e=$
_.f=e
_.r=null
_.w=!1
_.x=0
_.Q=_.z=_.y=!1
_.as=0
_.at=null
_.ax=1
_.ay=f
_.c=_.a=_.CW=_.ch=null},
zk:function zk(){},
zu:function zu(d){this.a=d},
zv:function zv(d){this.a=d},
zq:function zq(d){this.a=d},
zA:function zA(d,e){this.a=d
this.b=e},
zl:function zl(d){this.a=d},
zm:function zm(d){this.a=d},
zn:function zn(d,e){this.a=d
this.b=e},
zo:function zo(d){this.a=d},
zB:function zB(d,e){this.a=d
this.b=e},
zh:function zh(){},
zi:function zi(d){this.a=d},
zj:function zj(d){this.a=d},
zy:function zy(d){this.a=d},
zx:function zx(){},
zz:function zz(d,e,f){this.a=d
this.b=e
this.c=f},
zD:function zD(d,e,f){this.a=d
this.b=e
this.c=f},
zC:function zC(){},
zE:function zE(d){this.a=d},
zd:function zd(d){this.a=d},
ze:function ze(d){this.a=d},
zc:function zc(){},
zf:function zf(d){this.a=d},
zr:function zr(d){this.a=d},
zG:function zG(d){this.a=d},
zF:function zF(){},
zH:function zH(d){this.a=d},
zg:function zg(d){this.a=d},
zt:function zt(d){this.a=d},
zs:function zs(d){this.a=d},
zw:function zw(d){this.a=d},
zp:function zp(d){this.a=d},
zI:function zI(d){this.a=d},
zM:function zM(d,e){this.a=d
this.b=e},
zO:function zO(d){this.a=d},
zN:function zN(d){this.a=d},
zP:function zP(d){this.a=d},
zQ:function zQ(d){this.a=d},
zL:function zL(d){this.a=d},
zR:function zR(d,e){this.a=d
this.b=e},
zS:function zS(d){this.a=d},
zK:function zK(d){this.a=d},
zT:function zT(d){this.a=d},
zJ:function zJ(d){this.a=d},
nD:function nD(d){this.a=d},
nU:function nU(d,e,f){this.c=d
this.d=e
this.a=f},
pP:function pP(d){this.a=d},
pQ:function pQ(d){this.a=d},
JY(d,e,f){var w=x.N,v=x.aE
v=new A.mj(d,e,B.t(w,x.aT),B.t(w,x.b),B.a([],v),B.a([],v))
v.mt(d,e,f)
return v},
mk(d,e){return A.JZ(d,e)},
JZ(d,e){var w=0,v=B.z(x.a1),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$mk=B.v(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=x.N
g=B.dq(h)
for(m=e.a.gaW(),m=m.gB(m);m.n();)for(l=m.gq().e.gaW(),l=l.gB(l);l.n();){k=l.gq()
if(k.b==null)g.p(0,k.a)}j=B.ad(g,g.$ti.c)
r=j
t=4
g=d.gaB().ay
g===$&&B.H()
w=7
return B.n(g.cn("libro").fd(r,3600),$async$mk)
case 7:q=a1
p=B.t(h,h)
for(h=J.a0(q);h.n();){o=h.gq()
if(o instanceof C.jC)J.er(p,o.a,o.b)}u=p
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
n=B.F(f)
B.c(b.G.console).warn("Firma de los medios: "+B.m(n))
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$mk,v)},
mj:function mj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=null
_.w=h
_.x=i
_.y=null},
rP:function rP(d){this.a=d},
rR:function rR(d,e){this.a=d
this.b=e},
rQ:function rQ(d){this.a=d},
K1(d){x.P.a(d)
return new A.eV(B.r(d.i(0,"id")),E.a.ac(B.r(d.i(0,"autor"))),A.FU(d.i(0,"parentesco")),A.FU(d.i(0,"texto")),B.D(d.i(0,"audio_ruta")))},
FU(d){var w,v
A:{if(typeof d=="string"){w=E.a.ac(d).length!==0
v=d}else{v=null
w=!1}if(w){w=J.DA(v)
break A}w=null
break A}return w},
eV:function eV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
rX:function rX(d,e){this.a=d
this.b=e},
tj:function tj(d){this.a=d
this.b=!1},
qf:function qf(d,e){this.a=d
this.b=e},
lF:function lF(d,e){var _=this
_.a=!0
_.b=0.6
_.e=_.d=_.c=null
_.r=_.f=!1
_.w=null
_.x=d
_.z=_.y=null
_.Q=e},
pV:function pV(){},
pW:function pW(d,e){this.a=d
this.b=e},
pX:function pX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
EI(d,e){return new A.oR(e,d,null)},
HZ(d,e,f){return new A.oZ(f,e,d,null)},
HO(d,e,f){return new A.oL(f,e,d,null)},
oz:function oz(d,e,f,g){var _=this
_.d=d
_.f=e
_.w=f
_.a=g},
oR:function oR(d,e,f){this.d=d
this.w=e
this.a=f},
oZ:function oZ(d,e,f,g){var _=this
_.d=d
_.f=e
_.w=f
_.a=g},
mi:function mi(d,e,f){this.c=d
this.a=e
this.b=f},
p6:function p6(d,e,f,g,h,i,j,k,l,m){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.Q=h
_.at=i
_.ay=j
_.ch=k
_.CW=l
_.a=m},
oL:function oL(d,e,f,g){var _=this
_.d=d
_.f=e
_.w=f
_.a=g},
oK:function oK(d,e){this.w=d
this.a=e},
l_:function l_(d){this.a=d},
cW:function cW(d,e){this.b=d
this.a=e},
nV:function nV(d,e,f,g,h,i,j){var _=this
_.d$=d
_.e$=e
_.f$=f
_.cy=null
_.db=g
_.c=_.b=_.a=null
_.d=h
_.e=null
_.f=i
_.w=_.r=null
_.x=j
_.Q=_.z=_.y=null
_.as=!1
_.at=!0
_.ax=!1
_.CW=null
_.cx=!1},
JL(d,e,f,g,h,i){var w=d[e]()
return w},
DU(d,e,f){var w=null
return f.a(A.JL(d,e,w,w,w,w))},
M_(d,e,f,g){x.Z.a(d)
B.X(g)
if(g>=2)return d.$2(e,f)
if(g===1)return d.$1(e)
return d.$0()},
Ni(d,e,f){var w,v
if(e==null)return f.a(new d())
if(e instanceof Array)switch(e.length){case 0:return f.a(new d())
case 1:return f.a(new d(e[0]))
case 2:return f.a(new d(e[0],e[1]))
case 3:return f.a(new d(e[0],e[1],e[2]))
case 4:return f.a(new d(e[0],e[1],e[2],e[3]))}w=[null]
E.b.A(w,e)
v=d.bind.apply(d,w)
String(v)
return f.a(new v())},
Nc(d){var w,v,u,t=null,s=x.i,r=B.a([],s)
for(w=d.a,v=w.length,u=0;u<v;++u)r.push(new A.aY(new C.bR(t,"capitulo-texto",t,B.a([new B.i(w[u],t)],s),t),t,t,0.6,t))
return new C.k(t,"texto-progresivo",t,t,r,t)},
Nb(d){var w,v,u,t=null,s=x.i,r=B.a([],s)
for(w=d.b,v=w.length,u=0;u<v;++u)r.push(new C.bR(t,t,t,B.a([new B.i(w[u],t)],s),t))
return new A.aY(new C.k(t,"palabras-hijos",t,t,r,t),t,t,0.25,t)},
Nd(d){var w,v,u,t=null,s=x.i,r=B.a([D.iJ],s)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.ao)(w),++u)r.push(new C.bR(t,t,t,B.a([new B.i(w[u],t)],s),t))
return new A.aY(new C.k(t,"transicion",t,t,r,t),t,t,0.5,t)},
Na(d){var w,v,u,t,s,r=null,q=x.i,p=B.a([],q)
for(w=C.bs(d.a,0,x.N),v=J.a0(w.a),u=w.b,w=new C.al(v,u,B.j(w).h("al<1>"));w.n();){t=w.c
t=t>=0?new B.ac(u+t,v.gq()):B.L(B.av())
s=B.a([],q)
if(t.a>0)s.push(new A.l_(r))
s.push(new B.i(t.b,r))
E.b.A(p,s)}return new A.aY(C.G(p,r,"firma",r,r),r,r,0.25,r)},
N9(d,e){var w,v,u,t=null,s=B.a([],x.i)
for(w=e.b,v=w.length,u=0;u<v;++u)s.push(new A.aY(new A.cC(d,w[u],"foto",!1,t),t,t,0.2,t))
return new C.k(t,"album",t,t,s,t)},
Od(d,e){var w,v=e.a,u=d.a,t=e.c,s=d.c,r=(v-u)*12+(t-s),q=e.b,p=d.b
if(q<p)--r
if(r<0)return new B.i8(0,0,0)
w=E.c.L(C.DG(v,t,q).ap(C.DG(u,s,p)).a,864e8)
return new B.i8(E.c.L(r,12),w,r)},
HQ(d){var w,v,u,t=E.c.k(Math.abs(d)),s=B.a([],x.s)
for(w=t.length;w>0;w=v){v=w-3
E.b.iu(s,0,E.a.v(t,v<0?0:v,w))}u=d<0?"-":""
return u+E.b.T(s,".")},
DN(){return B.c(B.c(b.G.document).createElement("audio"))}},D,O,C,F,G,L,H,M,N,K,I,P,Q
J=c[1]
B=c[0]
E=c[2]
A=a.updateHolder(c[5],A)
D=c[22]
O=c[10]
C=c[14]
F=c[16]
G=c[7]
L=c[17]
H=c[11]
M=c[12]
N=c[18]
K=c[13]
I=c[20]
P=c[8]
Q=c[21]
A.jk.prototype={
ghu(){var w,v,u
for(w=this.a,v=w.$ti,w=new B.aC(w,w.gl(0),v.h("aC<a6.E>")),v=v.h("a6.E");w.n();){u=w.d
if(u==null)u=v.a(u)
if(u!=null)return u}return null},
gS(d){return this.ghu()==null},
gX(d){return this.ghu()!=null},
ga7(d){var w=this.ghu()
return w==null?B.L(B.av()):w},
gB(d){var w=this.a
return new A.jl(new B.aC(w,w.gl(0),w.$ti.h("aC<a6.E>")),this.$ti.h("jl<1>"))}}
A.jl.prototype={
n(){var w,v,u
this.b=null
for(w=this.a,v=w.$ti.c;w.n();){u=w.d
if(u==null)u=v.a(u)
if(u!=null){this.b=u
return!0}}return!1},
gq(){var w=this.b
return w==null?B.L(B.av()):w},
$iab:1}
A.z6.prototype={
mC(){var w=self.crypto
if(w!=null)if(w.getRandomValues!=null)return
throw B.e(B.ae("No source of cryptographically secure random numbers available."))},
e0(d){var w,v,u,t,s,r,q,p
if(d<=0||d>4294967296)throw B.e(C.b5("max must be in range 0 < max \u2264 2^32, was "+d))
if(d>255)if(d>65535)w=d>16777215?4:3
else w=2
else w=1
v=this.a
v.$flags&2&&B.a9(v,11)
v.setUint32(0,0,!1)
u=4-w
t=B.X(Math.pow(256,w))
for(s=d-1,r=(d&s)===0;;){crypto.getRandomValues(J.pd(E.it.gdL(v),u,w))
q=v.getUint32(0,!1)
if(r)return(q&s)>>>0
p=q%d
if(q-p+d<t)return p}}}
A.li.prototype={
t(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=x.N,k=B.f(["role","img","aria-label",this.c],l,l),j=x.i,i=B.a([C.at(B.a([],j),m,"arbol-tronco","M112 218c4-28 4-52 0-78-14-8-30-20-42-36m42 36c10-14 12-28 8-44m-4 44c14-6 34-18 48-38m-44 78c-2-22 2-42 10-60")],j)
for(w=C.bs($.Ic(),0,x.c7),v=J.a0(w.a),u=w.b,w=new C.al(v,u,B.j(w).h("al<1>"));w.n();){t=w.c
t=t>=0?new B.ac(u+t,v.gq()):B.L(B.av())
s=t.a
r=t.b
q=r.a
p=r.b
t=E.e.N(q,1)
o=E.e.N(p,1)
n=E.c.Y(s,5)===0?"arbol-hoja arbol-hoja--oro":"arbol-hoja"
i.push(new K.l2(t,o,"7","4",n,B.f(["transform","rotate("+E.e.N(r.c,0)+" "+E.e.N(q,1)+" "+E.e.N(p,1)+")","style","--i: "+s],l,l),B.a([],j),m))}return new A.aY(C.aN(i,k,m,"0 0 240 220"),"arbol",m,0.25,m)}}
A.h6.prototype={
a0(){return new A.nG()}}
A.nG.prototype={
t(d){var w,v,u,t,s,r,q=this,p=null,o=q.a,n=o.d,m=o.c
o=x.i
w=C.G(B.a([new B.i(n.a,p)],o),p,"casete-etiqueta-superior",p,p)
v=q.d?"casete casete--girando":"casete"
u=n.b
t=x.N
t=B.a([new C.k(p,"casete-etiqueta",p,p,B.a([C.Q(B.a([new B.i(u,p)],o),p,p,p)],o),p),new C.k(p,"casete-ventana",B.f(["aria-hidden","true"],t,t),p,B.a([D.cn,new C.k(p,"casete-cinta",p,p,B.a([],o),p),D.cn],o),p),new C.k(p,"casete-base",B.f(["aria-hidden","true"],t,t),p,B.a([],o),p)],o)
s=n.c
r=m.b.a.b.a.i(0,s.a)
r.toString
return new C.k(p,"casete-bloque",p,p,B.a([w,new C.k(p,v,p,p,t,p),new A.cG(m,r,s.d,s.b,s.c,u,q.a.e,p,new A.x9(q),!1,p)],o),p)}}
A.nA.prototype={
t(d){var w,v,u="20",t=x.i,s=B.a([C.fG(B.a([],t),"bobina-borde",u,u,"17")],t)
for(w=x.N,v=0;v<6;++v)s.push(new C.bv("M20 20L20 6","bobina-radio",B.f(["transform","rotate("+v*60+" 20 20)"],w,w),B.a([],t),null))
s.push(C.fG(B.a([],t),"bobina-centro",u,u,"5"))
return C.aN(s,null,"casete-bobina","0 0 40 40")}}
A.h9.prototype={
a0(){return new A.k_()}}
A.k_.prototype={
a1(){var w,v,u,t,s,r
this.a3()
w=this.a.c
v=b.G.Intl
v.toString
v=B.c(v).DateTimeFormat
v.toString
x.g.a(v)
u=x.N
t=C.oV(B.f(["timeZone",w.d,"year","numeric","month","2-digit","day","2-digit"],u,u))
s=["en-CA"]
if(t!=null)s.push(t)
t=x.aZ
r=B.ad(new B.am(B.a(A.DU(A.Ni(v,s,x.m),"format",u).split("-"),x.s),x.bv.a(C.Ns()),t),t.h("a6.E"))
v=r.length
if(0>=v)return B.d(r,0)
u=r[0]
if(1>=v)return B.d(r,1)
t=r[1]
if(2>=v)return B.d(r,2)
this.d=A.Od(new B.i7(w.a,w.c,w.b),new B.i7(u,r[2],t))},
am(){var w=this.f
if(w!=null)w.E()
this.ar()},
mX(){var w=this
if(B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches)){w.m(new A.xl(w))
return}w.f=C.fh(D.d3,new A.xm(w,new C.a5(Date.now(),0,!1)))},
t(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="contador",l=o.a.c,k=o.d
if(k==null)return new C.k(n,m,n,n,B.a([],x.i),n)
w=B.a([new B.ac(k.a,l.e),new B.ac(k.c,l.f),new B.ac(k.b,l.r)],x.d1)
v=x.i
u=C.G(B.a([new B.i(new B.am(w,x.bJ.a(new A.xn()),x.cp).T(0,", "),n)],v),n,"solo-lectores",n,n)
t=x.N
t=B.f(["aria-hidden","true"],t,t)
s=B.a([],v)
for(r=0;r<3;++r){q=w[r]
p=1-o.e
s.push(new C.k(n,"contador-celda",n,n,B.a([new C.bw(n,"contador-numero",n,B.a([new B.i(A.HQ(E.e.ef(q.a*(1-p*p*p))),n)],v),n),new C.bw(n,"contador-etiqueta",n,B.a([new B.i(q.b,n)],v),n)],v),n))}return new A.aY(new C.k(n,m,n,n,B.a([u,new C.k(n,"contador-celdas",t,n,s,n)],v),n),n,o.gmW(),0.85,n)}}
A.lG.prototype={
t(d){var w,v,u,t=null,s=x.N
s=B.f(["role","img","aria-label",this.c],s,s)
w=x.i
v=B.a([],w)
for(u=0;u<3;++u)v.push(new C.bv(A.Jk(u),"hebra hebra-"+u,t,B.a([],w),t))
return new A.aY(C.aN(v,s,t,"-10 0 380 90"),"cuerda-triple",t,0.25,t)}}
A.e0.prototype={
a0(){return new A.k5(new G.b1(null,x.U))}}
A.k5.prototype={
a1(){var w,v,u=this
u.a3()
w=b.G
u.w=B.b4(B.c(w.window).scrollY)
v=B.cs(new A.xZ(u))
B.c(w.window).addEventListener("scroll",v)
B.c(w.window).addEventListener("resize",v)
u.x=v
B.aO(E.m,u.gnO())},
am(){var w,v=this.x
if(v!=null){w=b.G
B.c(w.window).removeEventListener("scroll",v)
B.c(w.window).removeEventListener("resize",v)}this.ar()},
jF(){var w,v,u,t,s=this
if(s.c==null)return
s.pq()
w=B.b4(B.c(b.G.window).scrollY)
v=w>260
if(v!==s.f)s.m(new A.xU(s,v))
u=w-s.w
if(Math.abs(u)<6)return
t=u>0&&w>80
s.w=w
if(t!==s.e)s.m(new A.xV(s,t))},
pq(){if(this.r)return
this.r=!0
B.X(B.c(b.G.window).requestAnimationFrame(B.cs(new A.xW(this))))},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n="boton boton--contorno boton--compacto",m=p.a.c.a.a.e.d,l=B.a(["encabezado"],x.s)
if(p.e)l.push("encabezado--oculto")
if(p.f)l.push("encabezado--desplazado")
l=E.b.T(l," ")
w=x.N
v=B.f(["focusin",new A.xY(p)],w,x.v)
u=x.i
t=B.a([],u)
s=p.a.e
if(s!=null)t.push(C.S(B.a([D.kI,C.Q(B.a([new B.i(m.a,o)],u),o,o,o)],u),o,n,!1,o,s,F.d))
r=p.a.f
q=B.f(["aria-haspopup","dialog"],w,w)
t.push(C.S(B.a([D.kM,C.Q(B.a([new B.i(m.b,o)],u),o,o,o)],u),q,n,!1,o,r,F.d))
t=A.HZ(t,o,"encabezado-navegacion")
r=B.f(["aria-hidden","true"],w,w)
r=C.Q(B.a([new B.i(p.a.d,o)],u),r,"encabezado-titulo",o)
q=p.a.c
return C.dc(B.a([t,r,new C.k(o,"encabezado-acciones",o,o,B.a([new A.eZ(q.a.a.e.c.f,"",o),new A.ha(q,o)],u),o),new C.k(o,"encabezado-progreso",B.f(["aria-hidden","true"],w,w),o,B.a([],u),o)],u),l,v,p.d)}}
A.ke.prototype={
t(d){var w,v=x.N
v=B.f(["aria-hidden","true","focusable","false"],v,v)
w=x.i
return C.aN(B.a([C.at(B.a([],w),null,null,this.c)],w),v,"icono","0 0 24 24")}}
A.cC.prototype={
a0(){return new A.kb(new G.b1(null,x.U))}}
A.kb.prototype={
ghD(){var w=this.a
w=w.c.b.a.b.a.i(0,w.d.a)
w.toString
return w},
a1(){this.a3()
this.oa()},
cG(d){return this.pK(d)},
oa(){return this.cG(!1)},
pK(d){var w=0,v=B.z(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$cG=B.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.n(r.a.c.b.dV(r.ghD(),d),$async$cG)
case 7:q=f
if(r.c==null){w=1
break}r.m(new A.yf(r,q))
B.aO(L.aC,r.gnp())
t=2
w=6
break
case 4:t=3
n=s.pop()
p=B.F(n)
B.c(b.G.console).error("Foto "+r.ghD().a+": "+B.m(p))
if(r.c!=null)r.m(new A.yg(r))
w=6
break
case 3:w=2
break
case 6:case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$cG,v)},
nq(){var w=this,v=w.x.gU()
if(w.c!=null&&!w.w&&v!=null&&B.a7(v.complete)&&B.X(v.naturalWidth)>0)w.m(new A.ye(w))},
mR(){var w=this
if(!w.r){w.r=!0
w.cG(!0)}else w.m(new A.yd(w))},
t(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.ghD().e.i(0,"original"),l=m.e,k=l!=null&&m.f!=null?B.m(l)+" / "+B.m(m.f):n,j=o.a,i=j.c.a.a.e.b,h=o.w&&!o.f
j=j.e
if(h)j+=" foto--cargada"
h=x.N
w=B.t(h,h)
if(k!=null)w.j(0,"style","--proporcion: "+k)
v=x.i
u=B.a([],v)
if(o.f)u.push(new C.k(n,"foto-error",B.f(["role","alert"],h,h),n,B.a([C.G(B.a([new B.i(i.f,n)],v),n,n,n,n),C.S(B.a([new B.i(i.r,n)],v),n,"boton boton--pleno",!1,n,new A.yi(o),F.d)],v),n))
else{t=o.d
if(t==null)u.push(new C.k(n,"foto-reserva",B.f(["aria-hidden","true"],h,h),n,B.a([],v),n))
else{v=o.a
s=v.d
r=m.f
v=v.f?D.ir:D.is
q=B.t(h,h)
p=o.e
if(p.length!==0)q.j(0,"srcset",p)
q.j(0,"sizes","(max-width: 44rem) 92vw, 40rem")
q.j(0,"decoding","async")
if(o.a.f)q.j(0,"fetchpriority","high")
u.push(K.HU(s.b,q,n,B.f(["load",new A.yj(o),"error",new A.yk(o)],h,x.v),r,o.x,v,t,l))}}return A.HO(u,w,j)}}
A.hh.prototype={
a0(){return new A.o2(new G.b1(null,x.U))},
iD(d){return this.e.$1(d)},
e3(){return this.f.$0()}}
A.o2.prototype={
a1(){this.a3()
G.j_(new A.yX(this),x.H)},
t(a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="indice-titulo",a2="aria-current",a3=d.a.c,a4=a3.a.a,a5=a4.e.d,a6=a3.d,a7=B.a([],x.I)
for(a4=a4.c,w=a4.length,v=a6.a,u=x.S,t=0;t<w;++t){s=a4[t]
if(!a6.b){r=B.rI(u)
r.A(0,v)
q=s.a
r=r.D(0,q)||q===d.a.d}else r=!0
if(r)a7.push(s)}a4=B.a([],x.bA)
w=a6.b
if(w)d.a.toString
if(w){w=d.a
a4.push(new B.i6(w.r,w.x,"Libro de mensajes"))}w=a6.b
if(w)d.a.toString
if(w)a4.push(new B.i6(d.a.w,!1,"Noche en familia"))
w=x.N
v=B.f(["aria-labelledby","indice-titulo"],w,w)
u=B.f(["close",new A.yT(d)],w,x.v)
r=x.i
q=B.a([G.ca(B.a([new B.i(a5.b,a0)],r),a0,a1,a1,a0),C.S(B.a([new B.i(a5.c,a0)],r),a0,"boton boton--contorno",!1,a0,new A.yU(d),F.d)],r)
p=B.f(["aria-labelledby","indice-titulo"],w,w)
o=B.a([],r)
for(n=C.bs(a7,0,x.t),m=J.a0(n.a),l=n.b,n=new C.al(m,l,B.j(n).h("al<1>"));n.n();){k={}
j=n.c
j=j>=0?new B.ac(l+j,m.gq()):B.L(B.av())
k.a=null
s=k.a=j.b
j=B.f(["style","--i: "+j.a],w,w)
i=d.a
h=s.a===i.d
g=h&&!i.x?"indice-enlace indice-enlace--actual":"indice-enlace"
f=B.t(w,w)
if(h&&!i.x)f.j(0,a2,"page")
o.push(new H.cv(a0,j,B.a([new C.db(!1,F.d,new A.yV(k,d),g,f,B.a([new B.i(s.e,a0)],r),a0)],r),a0))}o=B.a([H.p0(o,"indice-lista")],r)
if(a4.length!==0){n=B.a([],r)
for(a4=C.bs(a4,0,x.b0),m=J.a0(a4.a),l=a4.b,a4=new C.al(m,l,B.j(a4).h("al<1>"));a4.n();){k={}
j=a4.c
j=j>=0?new B.ac(l+j,m.gq()):B.L(B.av())
k.a=null
e=k.a=j.b
j=B.f(["style","--i: "+(a7.length+j.a)],w,w)
i=e.b
h=i?"indice-enlace indice-enlace--extra indice-enlace--actual":"indice-enlace indice-enlace--extra"
g=B.t(w,w)
if(i)g.j(0,a2,"page")
n.push(new H.cv(a0,j,B.a([new C.db(!1,F.d,new A.yW(k,d),h,g,B.a([new B.i(e.c,a0)],r),a0)],r),a0))}o.push(G.l7(n,"indice-lista indice-lista--extra"))}return G.oH(B.a([new C.k(a0,"indice-marco",a0,a0,B.a([I.y,new C.k(a0,"indice-cabecera",a0,a0,q,a0),A.HZ(o,p,a0)],r),a0)],r),v,"indice",u,d.d)}}
A.hk.prototype={
a0(){return new A.kg()}}
A.kg.prototype={
a1(){this.a3()
$.DQ.p(0,this.gji())},
am(){$.DQ.G(0,this.gji())
this.ar()},
mK(){if(this.c!=null)this.m(new A.z1())},
ev(){var w=0,v=B.z(x.H),u,t=this
var $async$ev=B.v(function(d,e){if(d===1)return B.w(e,v)
for(;;)switch(w){case 0:w=3
return B.n(A.rr(),$async$ev)
case 3:if(e){w=1
break}if(t.c!=null)t.m(new A.z2(t))
case 1:return B.x(u,v)}})
return B.y($async$ev,v)},
t(d){var w,v,u,t,s=null,r=A.JG()
if(!r)return D.a6
r=x.N
w=B.f(["aria-label","Agregar a la pantalla de inicio"],r,r)
v=x.i
u=C.G(B.a([new B.i("Ten el libro a mano, en la pantalla de inicio.",s)],v),s,"instalar-texto",s,s)
t=C.S(B.a([new B.i("Agregar",s)],v),s,"boton boton--pleno boton--compacto instalar-agregar",!1,s,this.gmN(),F.d)
r=B.f(["aria-label","Ahora no","title","Ahora no"],r,r)
v=B.a([new A.oz("instalar",w,B.a([D.kF,u,t,C.S(B.a([D.kj],v),r,"instalar-cerrar",!1,s,A.NN(),F.d)],v),s)],v)
if(this.d)v.push(new A.hX(new A.z4(this),s))
return new A.cW(v,s)}}
A.hX.prototype={
a0(){return new A.o3(new G.b1(null,x.U))},
e3(){return this.c.$0()}}
A.o3.prototype={
a1(){this.a3()
G.j_(new A.z0(this),x.H)},
t(d){var w,v,u,t,s,r=this,q=null,p="instalar-titulo",o=b.G,n=B.r(B.c(B.c(o.window).navigator).userAgent),m=B.a1("iPhone|iPad|iPod",!0)
if(!m.b.test(n))w=E.a.D(n,"Macintosh")&&B.X(B.c(B.c(o.window).navigator).maxTouchPoints)>1
else w=!0
o=x.N
m=B.t(o,o)
m.j(0,"aria-labelledby",p)
if(r.e)m.j(0,"open","")
v=B.f(["close",new A.yY(r)],o,x.v)
u=x.i
t=G.ca(B.a([new B.i("Agregar a la pantalla de inicio",q)],u),q,p,p,q)
s=B.a([],u)
if(w)E.b.A(s,B.a([H.dQ(B.a([new B.i("Toca el bot\xf3n Compartir ",q),D.kE,new B.i(" en la barra del navegador.",q)],u),q,q,q),H.dQ(B.a([new B.i("Elige \xabAgregar a inicio\xbb o \xabAgregar a la pantalla de inicio\xbb.",q)],u),q,q,q),H.dQ(B.a([new B.i("Toca \xabAgregar\xbb: el libro aparecer\xe1 con su \xedcono.",q)],u),q,q,q)],u))
else E.b.A(s,B.a([H.dQ(B.a([new B.i("Toca el men\xfa \u22ee del navegador, arriba a la derecha.",q)],u),q,q,q),H.dQ(B.a([new B.i("Elige \xabInstalar aplicaci\xf3n\xbb o \xabAgregar a la pantalla principal\xbb.",q)],u),q,q,q),H.dQ(B.a([new B.i("Confirma: el libro aparecer\xe1 con su \xedcono.",q)],u),q,q,q)],u))
s=H.p0(s,"instalar-pasos")
o=B.f(["autofocus",""],o,o)
return G.oH(B.a([t,s,C.S(B.a([new B.i("Entendido",q)],u),o,"boton boton--pleno",!1,q,new A.yZ(r),F.d)],u),m,"indice instalar-panel",v,r.d)}}
A.o_.prototype={
t(d){var w,v=null,u=x.N
u=B.f(["aria-hidden","true","focusable","false"],u,u)
w=x.i
return C.aN(B.a([C.at(B.a([],w),v,v,"M8 2.5h8A1.5 1.5 0 0 1 17.5 4v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5z"),C.at(B.a([],w),v,v,"M12 8.5v6M9 11.5h6"),C.at(B.a([],w),v,v,"M10.5 18.5h3")],w),u,"instalar-icono","0 0 24 24")}}
A.nZ.prototype={
t(d){var w,v=null,u=x.N
u=B.f(["role","img","aria-label","Compartir","focusable","false"],u,u)
w=x.i
return C.aN(B.a([C.at(B.a([],w),v,v,"M8.5 9.5H7A1.5 1.5 0 0 0 5.5 11v8A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 17 9.5h-1.5"),C.at(B.a([],w),v,v,"M12 14.5V3.5M8.5 7 12 3.5 15.5 7")],w),u,"instalar-compartir","0 0 24 24")}}
A.nL.prototype={
t(d){var w,v=x.N
v=B.f(["aria-hidden","true","focusable","false"],v,v)
w=x.i
return C.aN(B.a([C.at(B.a([],w),null,null,"M6.5 6.5l11 11M17.5 6.5l-11 11")],w),v,"instalar-cruz","0 0 24 24")}}
A.me.prototype={
t(d){var w,v=x.N
v=B.f(["aria-hidden","true","focusable","false"],v,v)
w=x.i
return C.aN(B.a([C.at(B.a([],w),null,null,"M18 24V8a4 4 0 0 1 8 0v14a4 4 0 0 1 8 0v2a4 4 0 0 1 8 0v8c0 8-5 14-13 14h-3c-6 0-9-3-12-8l-5-8a3.5 3.5 0 0 1 5.5-4L18 30z"),C.at(B.a([],w),null,"mano-pliegue","M26 22v6M34 24v5")],w),v,"mano-animada","0 0 48 48")}}
A.ha.prototype={
a0(){return new A.k0()}}
A.k0.prototype={
mO(){if(this.c!=null)this.m(new A.xo())},
a1(){this.a3()
E.b.p(this.a.c.c.Q,x.M.a(this.gjk()))},
am(){E.b.G(this.a.c.c.Q,x.M.a(this.gjk()))
this.ar()},
t(d){var w,v,u,t,s,r,q=null,p=this.a.c,o=p.c,n=p.a.a.e.d,m=o.a?n.f:n.e
p=n.d
w=x.N
v=B.f(["role","group","aria-label",p],w,w)
p=B.f(["aria-label",p,"aria-pressed",""+o.a,"title",m],w,w)
u=x.i
p=C.S(B.a([new A.o0(o.a,q)],u),p,"boton boton--contorno boton--icono",!1,q,o.gqE(),F.d)
t=E.e.ef(o.b*100)
s=o.a
r=n.r
return new C.k(q,"control-musica",v,q,B.a([p,C.dP(B.f(["min","0","max","100","step","5","aria-label",r,"title",r],w,w),"control-musica-volumen",!s,q,q,new A.xp(o),F.a8,""+t,x.V)],u),q)}}
A.o0.prototype={
t(d){var w,v,u=x.N
u=B.f(["aria-hidden","true","focusable","false"],u,u)
w=x.i
v=B.a([C.at(B.a([],w),null,null,"M9 17.5a2.5 2.5 0 1 1-2-2.45V5l10-2v11.5a2.5 2.5 0 1 1-2-2.45V6.4L9 7.6z")],w)
if(!this.c)v.push(C.at(B.a([],w),null,"icono-tachado","M3 3l18 18"))
return C.aN(v,u,"icono","0 0 24 24")}}
A.hv.prototype={
a0(){return new A.ko()},
rR(){return this.f.$0()}}
A.ko.prototype={
a1(){var w,v,u,t,s,r,q=this
q.a3()
w=B.a([],x.R)
for(v=q.a.d.b.length,u=x.U,t=0;t<v;++t)w.push(new G.b1(null,u))
x.y.a(w)
q.d!==$&&B.b0()
q.d=w
w=q.a
if(w.c.e.a.D(0,w.d.a)){q.f=!0
q.e=q.a.d.b.length}s=B.cs(new A.A6(q))
for(w=b.G,t=0;t<3;++t){r=D.bL[t]
B.c(w.window).addEventListener(r,s)}q.w=s},
am(){var w,v,u,t=this.w
if(t!=null)for(w=b.G,v=0;v<3;++v){u=D.bL[v]
B.c(w.window).removeEventListener(u,t)}this.ar()},
oy(d){var w,v,u,t,s,r=E.b.l6(this.a.d.b,0,new A.A4(),x.S),q=B.a([],x.cw)
for(w=this.a.d.b,v=w.length,u=0,t=0;t<v;++t){s=w[t]
E.b.p(q,d*u/r)
u+=s.length}return q},
mT(d,e){var w,v,u,t=this
if(t.f||e<=0||d<=0)return
w=t.oy(e)
v=B.a2(w)
u=new B.aw(w,v.h("A(1)").a(new A.A2(d)),v.h("aw<1>")).gl(0)
if(u>t.e){t.m(new A.A3(t,u))
t.pQ(u-1)}},
p5(){var w=this,v=w.f
w.m(new A.A1(w))
if(!v)w.a.rR()},
pQ(d){if(this.r)return
B.aO(E.m,new A.A5(this,d))},
t(d){var w,v,u,t,s,r,q=this,p=null,o=q.a,n=o.c
o=n.b.a.b.a.i(0,o.d.a)
o.toString
w=q.a.e
v=x.i
u=B.a([],v)
for(t=0;t<q.e;++t){s=q.d
s===$&&B.H()
if(!(t<s.length))return B.d(s,t)
s=s[t]
r=q.a.d.b
if(!(t<r.length))return B.d(r,t)
u.push(new C.bR(p,"narracion-parrafo",p,B.a([new B.i(r[t],p)],v),s))}return new C.k(p,"narracion",p,p,B.a([new A.cG(n,o,w,p,n.a.a.e.c.c,p,q.gp0(),q.gmS(),p,!1,p),new C.k(p,"narracion-texto",p,p,u,p)],v),p)}}
A.eZ.prototype={
a0(){return new A.kt()}}
A.kt.prototype={
a1(){var w,v,u,t=this
t.a3()
w=b.G
v=B.a7(B.c(B.c(w.window).matchMedia("(display-mode: standalone), (display-mode: fullscreen)")).matches)
t.d=B.a7(B.c(w.document).fullscreenEnabled)&&!v
t.e=B.Y(B.c(w.document).fullscreenElement)!=null
u=B.cs(new A.Ao(t))
B.c(w.document).addEventListener("fullscreenchange",u)
t.f=u},
am(){var w=this.f
if(w!=null)B.c(b.G.document).removeEventListener("fullscreenchange",w)
this.ar()},
pl(){var w=b.G,v=B.Y(B.c(w.document).fullscreenElement)==null?B.c(B.Y(B.c(w.document).documentElement).requestFullscreen()):B.c(B.c(w.document).exitFullscreen())
C.bS(v,x.X).ci(new A.Am())},
t(d){var w,v,u,t,s,r=this
if(!r.d)return D.a6
w=r.a
v=E.a.ac("boton boton--contorno boton--compacto boton-pantalla "+w.d)
w=w.c
u=x.N
w=B.f(["aria-label",w,"aria-pressed",""+r.e,"title",w],u,u)
u=B.f(["aria-hidden","true","focusable","false"],u,u)
t=r.e?"M5 16h3v3h2v-5H5zm3-8H5v2h5V5H8zm6 11h2v-3h3v-2h-5zm2-11V5h-2v5h5V8z":"M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z"
s=x.i
return C.S(B.a([C.aN(B.a([C.at(B.a([],s),null,null,t)],s),u,"icono","0 0 24 24")],s),w,v,!1,null,r.gpk(),F.d)}}
A.le.prototype={
t(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=x.i,f=B.a([],g)
for(w=this.d,v=w.b,u=v.length,t=w.a,s=this.c,w=w.c,r=x.s,q=0,p=0;p<u;++p){o=v[p]
n=J.ak(o)
m=n.gl(o)
l=B.a([],g)
for(n=n.gB(o);n.n();q=j){k=n.gq()
j=q+1
i=B.a(["polaroid","polaroid--"+E.c.Y(q,4)],r)
if(k===t)i.push("polaroid--principal")
l.push(new A.cC(s,new A.bU(k,w),E.b.T(i," "),!1,h))}f.push(new A.aY(new A.cW(l,h),"polaroid-grupo polaroid-grupo--"+m,h,0.15,h))}return new C.k(h,"album-polaroid",h,h,f,h)}}
A.mt.prototype={
t(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="nieto-nombre",h=x.i,g=B.a([],h)
for(w=C.bs(this.d.b,0,x.B),v=J.a0(w.a),u=w.b,w=new C.al(v,u,B.j(w).h("al<1>")),t=x.N,s=this.c;w.n();){r=w.c
r=r>=0?new B.ac(u+r,v.gq()):B.L(B.av())
q=r.b
r=B.f(["style","--i: "+r.a],t,t)
p=B.a([],h)
if(q.d){o=B.f(["aria-hidden","true","focusable","false"],t,t)
n=B.a([new C.bv("M24 42S3 29 3 14.5A10.5 10.5 0 0 1 24 9a10.5 10.5 0 0 1 21 5.5C45 29 24 42 24 42z",j,j,B.a([],h),j)],h)
m=q.e
o=B.a([new C.dR("0 0 48 44","nieto-corazon",o,n,j),new C.bR(j,i,j,B.a([new B.i(m==null?"":m,j)],h),j)],h)
l=q.f
if(l!=null)o.push(new C.bR(j,"nieto-texto",j,B.a([new B.i(l,j)],h),j))
E.b.A(p,o)}else{o=B.a([],h)
k=q.c
if(k!=null){n=q.b
o.push(new A.cC(s,new A.bU(k,n==null?"":n),"polaroid",!1,j))}n=q.b
o.push(new C.bR(j,i,j,B.a([new B.i(n==null?"":n,j)],h),j))
E.b.A(p,o)}g.push(new H.cv("nieto nieto--"+q.a,r,p,j))}return new A.aY(G.l7(g,"nietos-cuadricula"),"nietos",j,0.15,j)}}
A.hA.prototype={
a0(){return new A.kx()}}
A.kx.prototype={
a1(){this.a3()
var w=this.a
this.e=w.c.e.a.D(0,w.d.b.d.a)},
am(){var w=this.f
if(w!=null)w.E()
this.ar()},
pB(){var w,v=this
if(v.d||v.e)return
v.m(new A.Av(v))
w=B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches)?E.m:D.cU
v.f=B.aO(w,new A.Aw(v))},
t(d){var w,v,u,t,s,r,q=this,p=null,o=q.a,n=o.d,m=o.c
if(!q.e){o=q.d?"regalo regalo--abriendo":"regalo"
w=x.N
w=B.f(["aria-hidden","true"],w,w)
v=x.i
u=B.a([new C.k(p,"regalo-caja",p,p,B.a([],v),p),new C.k(p,"regalo-tapa",p,p,B.a([new C.k(p,"regalo-lazo",p,p,B.a([],v),p)],v),p)],v)
t=q.d
return new C.k(p,o,p,p,B.a([new C.k(p,"regalo-dibujo",w,p,u,p),new C.k(p,"accion-con-mano",p,p,B.a([C.S(B.a([new B.i(n.a,p)],v),p,"boton boton--pleno",t,p,q.gpA(),F.d),D.aJ],v),p)],v),p)}s=n.b
o=s.a
w=x.i
v=A.EI(B.a([new B.i(o,p)],w),"regalo-titulo")
u=C.G(B.a([new B.i(s.c,p)],w),p,"capitulo-texto",p,p)
t=s.d
r=m.b.a.b.a.i(0,t.a)
r.toString
return new C.k(p,"regalo-revelado",p,p,B.a([v,new A.cC(m,s.b,"foto",!0,p),u,new A.cG(m,r,t.d,t.b,t.c,o,q.a.e,p,p,!1,p),C.G(B.a([new B.i(s.e,p)],w),p,"firma",p,p)],w),p)}}
A.cG.prototype={
a0(){var w=x.U
return new A.ky(new G.b1(null,w),new G.b1(null,w))}}
A.ky.prototype={
a1(){var w,v=this
v.a3()
v.CW=v.a.d.e.i(0,"original").r
w=v.a
if(w.c.e.a.D(0,w.d.a)){v.as=!0
w=v.CW
v.ch=w==null?0:w}v.pJ()},
am(){var w=this,v=w.d.gU()
if(v!=null)v.pause()
v=w.a
v.toString
v.c.c.lr(w)
w.ar()},
cQ(d){return this.pL(d)},
pJ(){return this.cQ(!1)},
pL(d){var w=0,v=B.z(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$cQ=B.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:i=r.a
i.toString
q=i.d
p=i.c.b.kS(q)
t=4
i=r.a
i.toString
w=7
return B.n(i.c.b.ei(p,d),$async$cQ)
case 7:o=f
w=q.e.i(0,"poster")==null?8:10
break
case 8:l=null
w=9
break
case 10:i=r.a
i.toString
k=q.e.i(0,"poster")
k.toString
w=11
return B.n(i.c.b.ei(k,d),$async$cQ)
case 11:l=f
case 9:n=l
if(r.c==null){w=1
break}r.m(new A.B_(r,p,o,n))
if(!r.x){i=r.a
i.toString
i=i.f==null&&!r.as||i.Q}else i=!1
if(i)B.aO(E.m,r.gkv())
t=2
w=6
break
case 4:t=3
h=s.pop()
m=B.F(h)
B.c(b.G.console).error("Medio "+q.a+": "+B.m(m))
if(r.c!=null)r.m(new A.B0(r))
w=6
break
case 3:w=2
break
case 6:case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$cQ,v)},
eZ(){var w=this,v=w.d.gU()
if(v==null||w.f==null)return
w.m(new A.AY(w))
C.bS(B.c(v.play()),x.X).ci(new A.AZ(w,v))},
mV(){var w=this.d.gU()
if(w==null)return
if(B.a7(w.paused))this.eZ()
else w.pause()},
pH(){var w=this.d.gU()
if(w==null)return
w.currentTime=0
this.eZ()},
k6(d){var w,v
if(this.as){w=this.CW
v=w==null?d:w}else v=this.ch
return E.e.bu(d,0,Math.max(0,v))},
nb(d){var w,v,u=this
B.b4(d)
w=u.d.gU()
if(w==null)return
v=u.k6(d)
w.currentTime=v
u.m(new A.Ay(u,v))},
dH(d){var w=0,v=B.z(x.H),u,t=this,s,r
var $async$dH=B.v(function(e,f){if(e===1)return B.w(f,v)
for(;;)switch(w){case 0:t.cx=t.ay
t.m(new A.AW(t))
w=3
return B.n(t.cQ(!0),$async$dH)
case 3:s=t.d.gU()
if(s==null||t.Q){w=1
break}s.load()
if(t.x)r=!d||t.y
else r=!1
if(r)t.eZ()
case 1:return B.x(u,v)}})
return B.y($async$dH,v)},
pE(){return this.dH(!1)},
pj(){var w,v=this.e.gU(),u=this.d.gU()
if(v==null||u==null)return
w=b.G
if(B.Y(B.c(w.document).fullscreenElement)!=null)B.c(B.c(w.document).exitFullscreen())
else if(B.a7(B.c(w.document).fullscreenEnabled))B.c(v.requestFullscreen())
else if("webkitEnterFullscreen" in u)A.DU(u,"webkitEnterFullscreen",x.X)},
gjJ(){var w,v,u,t=B.t(x.N,x.v)
for(w=this.goV(),w=new B.aU(w,B.j(w).h("aU<1,2>")).gB(0);w.n();){v={}
u=w.d
u.toString
v.a=null
v.a=u.b
t.j(0,u.a,new A.Az(v,this))}return t},
goV(){var w=this
return B.f(["play",new A.AL(w),"playing",new A.AM(w),"pause",new A.AN(w),"waiting",new A.AO(w),"canplay",new A.AP(w),"loadedmetadata",new A.AQ(w),"durationchange",new A.AR(w),"seeking",new A.AS(w),"timeupdate",new A.AT(w),"ended",new A.AU(w),"error",new A.AV(w)],x.N,x.v)},
t(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="aria-label",a2="boton boton--pleno",a3=d.a
a3.toString
w=a3.c.a.a.e
v=w.c
u=w.b
t=d.w
s=d.CW
if(s==null)s=0
w=d.f
if(w==null)r=a0
else{q=d.d
if(a3.d.c===D.v){a3=d.r
p=t==null
o=p?a0:t.e
p=p?a0:t.f
n=x.N
n=B.t(n,n)
n.j(0,"playsinline","")
n.j(0,"webkit-playsinline","")
m=d.a
m.toString
m=m.w
if(m!=null)n.j(0,a1,m)
a3=new A.p6(a3,N.ac,w,o,p,"reproductor-video",n,d.gjJ(),B.a([],x.i),q)
r=a3}else{a3=a3.f==null?D.iy:N.ac
p=d.gjJ()
w=M.Ex(B.a([],x.i),!1,a0,!1,p,q,a3,w)
r=w}}l=!d.x||d.at
k=d.as&&!d.y&&s>0&&d.ay>=s-0.3
if(!d.at){a3=d.a
a3.toString
a3=a3.f==null}else a3=!0
if(a3)j=v.b
else{a3=d.a
a3.toString
a3=a3.f
a3.toString
j=a3}a3=d.a
a3.toString
w=B.a(["reproductor",a3.d.c===D.v?"reproductor--video":"reproductor--audio"],x.s)
if(d.y)w.push("reproductor--activo")
a3=E.b.T(w," ")
w=x.N
q=B.t(w,w)
q.j(0,"role","group")
p=d.a
p.toString
p=p.w
if(p!=null)q.j(0,a1,p)
p=x.i
o=B.a([],p)
n=d.a
n.toString
if(n.d.c===D.v){n=B.a([],p)
if(r!=null)n.push(r)
if(d.f==null&&!d.Q)n.push(new C.k(a0,"reproductor-reserva",a0,a0,B.a([],p),a0))
o.push(new C.k(a0,"reproductor-pantalla",a0,a0,n,a0))}else if(r!=null)o.push(r)
n=!1
if(l)if(!d.as)if(!d.Q)if(d.f!=null){n=d.a
n.toString
n=n.f!=null||d.at}if(n)o.push(new C.k(a0,"reproductor-inicio",a0,a0,B.a([C.S(B.a([D.cv,C.Q(B.a([new B.i(j,a0)],p),a0,a0,a0)],p),a0,a2,!1,a0,d.gkv(),F.d)],p),a0))
if(d.x&&!d.at&&!d.Q){n=B.a([],p)
if(!k){m=d.y
i=m?D.kL:D.cv
n.push(C.S(B.a([i,C.Q(B.a([new B.i(m?v.a:v.b,a0)],p),a0,a0,a0)],p),a0,"boton boton--contorno reproductor-alternar",!1,a0,d.gmU(),F.d))}m=E.e.N(d.ay,2)
i=E.e.N(s,2)
h=A.AA(d.ay)
g=A.AA(s)
f=s>0
if(f)e=E.e.N(d.as?100:d.ch/s*100,2)
else e=0
e=B.m(e)
n.push(C.dP(B.f(["min","0","max",i,"step","any","aria-label",v.d,"aria-valuetext",h+" / "+g,"style","--alcanzado: "+e+"%; --actual: "+B.m(f?E.e.N(d.ay/s*100,2):0)+"%"],w,w),"reproductor-progreso",s<=0,a0,a0,d.gna(),F.a8,m,x.V))
m=B.f(["aria-hidden","true"],w,w)
n.push(C.Q(B.a([new B.i(A.AA(d.ay)+" / "+A.AA(s),a0)],p),m,"reproductor-tiempo",a0))
m=d.a
m.toString
if(m.d.c===D.v){m=v.f
m=B.f(["aria-label",m,"title",m],w,w)
n.push(C.S(B.a([D.kK],p),m,"boton boton--contorno boton--icono",!1,a0,d.gpi(),F.d))}o.push(new C.k(a0,"reproductor-controles",a0,a0,n,a0))}if(d.z&&d.x&&!d.Q)o.push(new C.k(a0,"reproductor-cargando",B.f(["role","status"],w,w),a0,B.a([new C.k(a0,"indicador-carga indicador-carga--pequeno",B.f(["aria-hidden","true"],w,w),a0,B.a([],p),a0),C.Q(B.a([new B.i(v.e,a0)],p),a0,a0,a0)],p),a0))
if(d.Q)o.push(new C.k(a0,"reproductor-error",B.f(["role","alert"],w,w),a0,B.a([C.G(B.a([new B.i(u.f,a0)],p),a0,a0,a0,a0),C.S(B.a([new B.i(u.r,a0)],p),a0,a2,!1,a0,new A.B1(d),F.d)],p),a0))
if(d.as&&!d.y&&!d.Q){w=d.a
w.toString
o.push(new C.k(a0,"reproductor-repetir",a0,a0,B.a([C.S(B.a([D.kH,C.Q(B.a([new B.i(w.r,a0)],p),a0,a0,a0)],p),a0,"boton boton--contorno",!1,a0,d.gpG(),F.d)],p),a0))}return new C.k(a0,a3,q,a0,o,d.e)},
$iJX:1}
A.ft.prototype={
t(d){var w,v=x.N
v=B.f(["aria-hidden","true","focusable","false"],v,v)
w=x.i
return C.aN(B.a([C.at(B.a([],w),null,null,this.c)],w),v,"icono","0 0 24 24")}}
A.aY.prototype={
a0(){return new A.kz(new G.b1(null,x.U))}}
A.kz.prototype={
a1(){this.a3()
G.j_(this.gp9(),x.H)},
pa(){var w,v,u,t,s,r=this,q=r.d.gU()
if(r.c==null||q==null)return
try{v=b.G.IntersectionObserver
u=new A.B6(r)
if(typeof u=="function")B.L(B.ai("Attempting to rewrap a JS function.",null))
t=function(d,e){return function(f,g){return d(e,f,g,arguments.length)}}(A.M_,u)
t[$.p7()]=u
w=B.c(new v(t,{threshold:r.a.f}))
w.observe(q)
r.e=w}catch(s){r.hF()}},
hF(){var w,v,u=this
if(u.c==null||u.r)return
w=$.In().ap(new C.a5(Date.now(),0,!1))
if(w.a>0){if(u.f==null)u.f=B.aO(w,new A.B3(u))
return}u.m(new A.B4(u))
v=u.a.e
if(v!=null)v.$0()},
am(){var w=this.f
if(w!=null)w.E()
w=this.e
if(w!=null)w.disconnect()
this.ar()},
t(d){var w,v,u=this,t=null
u.a.toString
w=B.a(["revelar"],x.s)
if(u.r)w.push("revelar--visible")
v=u.a.d
if(v!=null)w.push(v)
return new B.M("div",t,E.b.T(w," "),t,t,t,B.a([u.a.c],x.i),u.d)}}
A.hG.prototype={
a0(){return new A.kD(new G.b1(null,x.U),D.aU)},
rW(){return this.e.$0()}}
A.ef.prototype={
P(){return"_EstadoSobre."+this.b}}
A.kD.prototype={
a1(){this.a3()
var w=this.a
if(w.c.e.a.D(0,w.d.e.a.a))this.e=D.Y},
am(){var w=this.f
if(w!=null)w.E()
this.ar()},
hN(d,e,f){var w
x.bp.a(f)
w=this.f
if(w!=null)w.E()
w=B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches)?E.m:e
this.f=B.aO(w,new A.Bg(this,d,f))},
pn(d,e){return this.hN(d,e,null)},
hT(d){var w,v=this
B.a7(d)
w=v.e
if(w!==D.aU&&w!==D.Y)return
v.m(new A.Ba(v,d))
v.pn(D.ai,D.cV)},
q4(){return this.hT(!1)},
q6(){var w,v=this
v.a.rW()
w=v.f
if(w!=null)w.E()
v.f=B.aO(D.cX,new A.Bd(v))},
q7(){this.m(new A.Be(this))
this.jG()},
mQ(d){var w
if(d&&this.e===D.ai){w=this.f
if(w!=null)w.E()}},
jG(){var w=b.G,v=B.Y(B.c(w.document).activeElement)
if(v!=null&&v!==B.Y(B.c(w.document).body))return
w=this.d.gU()
if(w!=null)w.focus({preventScroll:!0})},
t(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
A:{if(D.ai===n||D.aV===n){w=p.a
v=w.d
u=w.c
w=n===D.aV?"carta carta--plegando":"carta"
t=v.c
s=x.i
s=B.a([A.EI(B.a([new B.i(t,o)],s),"carta-nombre")],s)
n=v.d
if(n!=null)s.push(new A.cC(u,n,"foto",!0,o))
r=v.e.a
q=u.b.a.b.a.i(0,r.a)
q.toString
s.push(new A.cG(u,q,r.d,r.b,r.c,t,p.gq5(),o,p.gmP(),p.r,o))
s=new C.k(o,w,o,o,s,o)
w=s
break A}w=p.q2()
break A}return w},
q2(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.d,i=l.e,h=i===D.co,g=i===D.Y,f=i===D.cp,e=B.a(["sobre"],x.s)
if(h)e.push("sobre--abriendo")
if(f)e.push("sobre--cerrando")
if(g)e.push("sobre--leido")
e=E.b.T(e," ")
w=x.i
v=C.G(B.a([new B.i(j.a,k)],w),k,"sobre-titulo",k,k)
u=x.N
t=B.f(["aria-hidden","true"],u,u)
s=B.a([],w)
r=B.f(["aria-hidden","true"],u,u)
q=B.a([],w)
p=B.f(["aria-hidden","true"],u,u)
o=B.a([],w)
n=B.f(["aria-hidden","true","focusable","false","preserveAspectRatio","none"],u,u)
m=B.f(["vector-effect","non-scaling-stroke"],u,u)
n=C.aN(B.a([C.at(B.a([],w),m,k,"M0 0L150 116L300 0")],w),n,"sobre-filo","0 0 300 200")
m=h?"sobre-sello sello--roto":"sobre-sello"
m=B.a([v,new C.k(k,"sobre-escena",k,k,B.a([D.kh,new C.k(k,"sobre-dibujo",k,k,B.a([new C.k(k,"sobre-carta",t,k,s,k),new C.k(k,"sobre-cuerpo",r,k,q,k),new C.k(k,"sobre-solapa",p,k,o,k),n,new K.hE(m,k),C.G(B.a([new B.i("Para Ren\xe9 y Nelly",k)],w),k,"sobre-destinatarios",k,k)],w),k),D.kg],w),k)],w)
if(g||f){v=B.f(["aria-hidden","true","focusable","false"],u,u)
m.push(C.S(B.a([C.aN(B.a([C.at(B.a([],w),k,k,"M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z")],w),v,"icono","0 0 24 24"),C.Q(B.a([new B.i(j.e.a.c,k)],w),k,k,k)],w),k,"boton boton--contorno sobre-repetir",f,l.d,new A.Bh(l),F.d))}else m.push(new C.k(k,"accion-con-mano",k,k,B.a([C.S(B.a([new B.i(j.b,k)],w),k,"boton boton--pleno",i!==D.aU,k,l.gq3(),F.d),D.aJ],w),k))
return new C.k(k,e,k,k,m,k)}}
A.jV.prototype={
t(d){var w,v,u,t,s,r,q="sobre-brin-hoja",p=x.N,o=B.f(["aria-hidden","true","focusable","false"],p,p),n=x.i,m=B.a([C.at(B.a([],n),null,"sobre-brin-tallo","M108 34Q60 34 6 22")],n)
for(w=C.bs(D.fj,0,x.o),v=J.a0(w.a),u=w.b,w=new C.al(v,u,B.j(w).h("al<1>"));w.n();){t=w.c
t=t>=0?new B.ac(u+t,v.gq()):B.L(B.av())
s=t.b
r="M"+B.m(s.a)+" "+B.m(s.b)
t="--i: "+t.a
E.b.A(m,B.a([new C.bv(r+"c-4-9-11-12-17-11 2 7 8 11 17 11z",q,B.f(["style",t],p,p),B.a([],n),null),new C.bv(r+"c-4 8-11 11-17 10 2-7 8-10 17-10z",q,B.f(["style",t],p,p),B.a([],n),null)],n))}p=B.f(["style","--i: 4"],p,p)
m.push(C.at(B.a([],n),p,q,"M6 22c-3-5-1-10 4-12 1 6-1 10-4 12z"))
m.push(C.fG(B.a([],n),"sobre-brin-flor","106","34","2.6"))
return C.aN(m,o,this.c,"0 0 112 60")}}
A.fj.prototype={
a0(){return new A.kT()},
l9(){return this.d.$0()},
iD(d){return this.e.$1(d)}}
A.kT.prototype={
a1(){this.a3()
var w=A.Eq()
if(w!=null)this.ca(w)},
am(){var w=this.Q
if(w!=null)w.E()
w=this.d
if(w!=null)w.bt()
this.ar()},
ig(d){x.bT.a(d)
this.mh(d)
if(this.a.f!==d.f)this.jf()},
jf(){var w=this,v=B.a7(B.c(B.c(b.G.window).matchMedia("(min-width: 48rem)")).matches)
if(!v){w.m(new A.BG(w))
return}w.m(new A.BH(w))
if(w.d==null&&!w.e){v=A.Eq()
w.ca(v==null?E.a.cq(E.c.k($.EU().e0(1e4)),4,"0"):v)}},
ca(d){return this.nu(d)},
nu(d){var w=0,v=B.z(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$ca=B.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.m(new A.BK(r))
o=new P.mW(r.a.c,d,B.t(x.N,x.a5))
o.im("hola",new A.BL(r))
o.im("orden",r.gpe())
q=o
t=4
w=7
return B.n(q.cd(),$async$ca)
case 7:t=2
w=6
break
case 4:t=3
l=s.pop()
p=B.F(l)
B.c(b.G.console).warn("Velada: "+B.m(p))
if(r.c!=null)r.m(new A.BM(r))
w=1
break
w=6
break
case 3:w=2
break
case 6:if(r.c==null){q.bt()
w=1
break}try{B.c(B.c(b.G.window).sessionStorage).setItem("familia_cruz.velada",d)}catch(k){}q.sll(new A.BN(r,q,d))
m=r.Q
if(m!=null)m.E()
r.Q=C.fh(D.aD,new A.BO(r))
r.m(new A.BP(r,q))
case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$ca,v)},
hn(){var w,v,u,t,s,r,q=this
if(q.x!=null){w=Date.now()
v=q.x
v.toString
u=new C.a5(w,0,!1).ap(v).a<16e6}else u=!1
if(u!==q.y&&q.c!=null)q.m(new A.BQ(q,u))
t=q.d
if(!u||t==null)return
s=q.oL()
r=E.f.bg(s,null)
if(r===q.z)return
q.z=r
t.cl("estado",s).ci(new A.BR())},
oL(){var w,v,u,t,s,r,q,p,o,n,m,l=B.c(b.G.document),k=x.J,j=B.a([],k)
for(w=C.bs(A.H3(),0,x.W),v=J.a0(w.a),u=w.b,w=new C.al(v,u,B.j(w).h("al<1>")),t=x.N,s=x.C;w.n();){r=w.c
r=r>=0?new B.ac(u+r,v.gq()):B.L(B.av())
q=r.b
j.push(B.f(["id",""+r.a,"texto",q.c,"principal",q.b],t,s))}p=B.Y(l.querySelector(y.p))
o=B.Y(l.querySelector(".control-musica button"))
n=this.a.l9()
w=A.LQ(l)
v=p==null?null:A.H5(p)
if(o==null)u=null
else{u=B.D(o.getAttribute("title"))
if(u==null)u=B.D(o.getAttribute("aria-label"))
if(u==null)u=""
u=B.f(["texto",u,"activa",B.D(o.getAttribute("aria-pressed"))==="true"],t,s)}k=B.a([],k)
for(r=J.a0(n.b);r.n();){m=r.gq()
k.push(B.f(["numero",m.a,"titulo",m.b],t,s))}return B.f(["titulo",w,"acciones",j,"volver",v,"musica",u,"indice",k,"actual",n.a],t,x.z)},
pf(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="tipo",d="capitulo"
x.P.a(a0)
g.x=new C.a5(Date.now(),0,!1)
A:{w=a0.i(0,e)
v=w==null
u=f
if(v){u=a0.I(e)
t=u}else t=!0
s=f
r=f
q=!1
if(t)if("pulsar"===w){p=a0.i(0,"id")
if(p==null)t=a0.I("id")
else t=!0
if(t)if(typeof p=="string"){o=a0.i(0,"texto")
if(o==null)t=a0.I("texto")
else t=!0
if(t){t=typeof o=="string"
if(t)r=o}else t=q
s=p}else t=q
else t=q}else t=q
else t=q
if(t){n=A.H3()
m=C.f3(s,f)
if(m==null)m=-1
t=!0
if(m>=0){q=n.length
if(m<q){if(!(m>=0&&m<q))return B.d(n,m)
t=n[m].c!==r}}if(t)break A
if(!(m>=0&&m<n.length))return B.d(n,m)
l=n[m].a
l.scrollIntoView({behavior:A.H4(),block:"center"})
l.click()
break A}if(w==null)if(v)t=u
else{u=a0.I(e)
t=u
v=!0}else t=!0
k=f
q=!1
if(t)if("desplazar"===w){j=a0.i(0,"sentido")
if(j==null)t=a0.I("sentido")
else t=!0
if(t){t=typeof j=="number"
if(t)k=j}else t=q}else t=q
else t=q
if(t){t=b.G
B.a7(B.c(t.window).dispatchEvent(B.c(new t.WheelEvent("wheel"))))
q=B.c(t.window)
i=J.Fc(k)
t=B.X(B.c(t.window).innerHeight)
q.scrollBy({behavior:A.H4(),top:i*t*0.7})
break A}if(w==null)if(v)t=u
else{u=a0.I(e)
t=u
v=!0}else t=!0
if(t)t="volver"===w
else t=!1
if(t){t=B.Y(B.c(b.G.document).querySelector(y.p))
if(t!=null)t.click()
break A}if(w==null)if(v)t=u
else{u=a0.I(e)
t=u
v=!0}else t=!0
if(t)t="musica"===w
else t=!1
if(t){t=B.Y(B.c(b.G.document).querySelector(".control-musica button"))
if(t!=null)t.click()
break A}t={}
t.a=null
if(w==null)q=v?u:a0.I(e)
else q=!0
i=!1
if(q)if("ir"===w){h=a0.i(0,d)
if(h==null)q=a0.I(d)
else q=!0
if(q){q=typeof h=="number"
if(q)t.a=h}else q=i}else q=i
else q=i
if(q)if(J.Ds(g.a.l9().b,new A.BS(t))){q=g.a
q.toString
q.iD(E.e.ba(t.a))}}B.aO(D.d4,new A.BT(g))},
t(d){var w,v,u,t=this,s=null,r=B.a(["boton boton--contorno boton--compacto velada-boton"],x.s)
if(t.y)r.push("velada-boton--conectado")
r=E.b.T(r," ")
w=x.N
w=B.f(["aria-haspopup","dialog"],w,w)
v=t.y?"Tel\xe9fono conectado":"Noche en familia"
u=x.i
u=B.a([C.S(B.a([D.cw,C.Q(B.a([new B.i(v,s)],u),s,s,s)],u),w,r,!1,s,t.gmH(),F.d)],u)
if(t.r){r=t.d
r=r==null?s:r.b
u.push(new A.i0(r,C.bp(B.r(B.c(b.G.document).baseURI),0,s).ec("control").k(0),t.e,t.f,t.y,new A.BW(t),new A.BX(t),s))}if(t.w)u.push(new A.i1(new A.BY(t),new A.BZ(t),s))
return new C.k(s,"velada",s,s,u,s)}}
A.i0.prototype={
a0(){return new A.o9(new G.b1(null,x.U))}}
A.o9.prototype={
a1(){this.a3()
G.j_(new A.Aa(this),x.H)},
t(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="velada-titulo",h="velada-estado",g=k.a
g.toString
w=x.N
v=B.t(w,w)
v.j(0,"aria-labelledby",i)
if(k.e)v.j(0,"open","")
u=B.f(["close",new A.A7(g)],w,x.v)
t=x.i
s=B.a([G.ca(B.a([new B.i("Noche en familia",j)],t),j,i,i,j),C.G(B.a([new B.i(y.b,j)],t),j,"velada-intro",j,j)],t)
r=g.c
q=r!=null
if(q){p=g.d
o=B.a([C.G(B.a([new B.i("Escanea este c\xf3digo con la c\xe1mara del tel\xe9fono:",j)],t),j,j,j,j),new G.iO(p+"?sala="+r,"C\xf3digo QR para conectar el tel\xe9fono","velada-qr",L.iz,j)],t)
n=C.G(B.a([new B.i("O, en el tel\xe9fono, abre esta direcci\xf3n:",j)],t),j,j,j,j)
p=C.G(B.a([new B.i(E.a.bD(p,B.a1("^https?://",!0),""),j)],t),j,"velada-direccion",j,j)
m=C.G(B.a([new B.i("Entra con el mismo c\xf3digo de acceso y escribe este n\xfamero:",j)],t),j,j,j,j)
l=B.f(["aria-label",E.b.T(B.a(r.split(""),x.s)," ")],w,w)
s.push(new C.k(j,"velada-pasos",j,j,B.a([new C.k(j,"velada-paso velada-paso--qr",j,j,o,j),new C.k(j,"velada-paso",j,j,B.a([n,p,m,C.G(B.a([new B.i(r,j)],t),l,"velada-numero",j,j)],t),j)],t),j))}else if(g.e)s.push(new C.k(j,"indicador-carga",B.f(["aria-hidden","true"],w,w),j,B.a([],t),j))
if(g.f){w=B.f(["role","alert"],w,w)
E.b.A(s,B.a([C.G(B.a([new B.i("No se pudo preparar la conexi\xf3n. Por favor, int\xe9ntalo de nuevo.",j)],t),w,h,j,j),C.S(B.a([new B.i("Volver a conectar",j)],t),j,"boton boton--pleno",!1,j,g.w,F.d)],t))}else if(q){g=g.r
q=g?"velada-estado velada-estado--conectado":h
w=B.f(["role","status"],w,w)
s.push(C.G(B.a([new B.i(g?"Tel\xe9fono conectado. Ya puedes pasar las p\xe1ginas desde el tel\xe9fono.":"Esperando el tel\xe9fono\u2026",j)],t),w,q,j,j))}s.push(C.S(B.a([new B.i("Cerrar",j)],t),j,"boton boton--contorno velada-cerrar",!1,j,new A.A8(k),F.d))
return G.oH(s,v,"indice velada-panel",u,k.d)}}
A.i1.prototype={
a0(){return new A.oa(new G.b1(null,x.U))},
e3(){return this.d.$0()}}
A.oa.prototype={
a1(){this.a3()
G.j_(new A.Ae(this),x.H)},
t(d){var w,v,u,t,s,r=this,q="velada-telefono-titulo",p=null,o=x.N,n=B.t(o,o)
n.j(0,"aria-labelledby",q)
if(r.e)n.j(0,"open","")
o=B.f(["close",new A.Ab(r)],o,x.v)
w=x.i
v=G.ca(B.a([new B.i("Noche en familia",p)],w),p,"velada-titulo",q,p)
u=C.G(B.a([new B.i(y.b,p)],w),p,"velada-intro",p,p)
t=H.p0(B.a([H.dQ(B.a([new B.i("Abre el libro en el televisor o el computador y toca \xabNoche en familia\xbb.",p)],w),p,p,p),H.dQ(B.a([new B.i("Escanea con este tel\xe9fono el c\xf3digo que aparece en la pantalla grande.",p)],w),p,p,p),H.dQ(B.a([new B.i("O toca el bot\xf3n de abajo y escribe el n\xfamero que aparece en la pantalla.",p)],w),p,p,p)],w),"velada-lista")
s=r.a.c
return G.oH(B.a([v,u,t,C.S(B.a([D.cw,C.Q(B.a([new B.i("Usar este tel\xe9fono como control",p)],w),p,p,p)],w),p,"boton boton--pleno boton--grande velada-usar",!1,p,s,F.d),C.S(B.a([new B.i("Cerrar",p)],w),p,"boton boton--contorno velada-cerrar",!1,p,new A.Ac(r),F.d)],w),n,"indice velada-panel velada-panel--telefono",o,r.d)}}
A.op.prototype={
t(d){var w,v=x.N
v=B.f(["aria-hidden","true","focusable","false"],v,v)
w=x.i
return C.aN(B.a([C.at(B.a([],w),null,null,"M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm0 3v13h8V5H8zm3 14.2a1 1 0 1 0 2 0 1 1 0 0 0-2 0z")],w),v,"icono","0 0 24 24")}}
A.jn.prototype={
P(){return"PasoPagina."+this.b}}
A.h5.prototype={
a0(){return new A.nC(new G.b1(null,x.U),B.dq(x.w))}}
A.nC.prototype={
a1(){this.a3()
var w=b.G
B.c(w.window).scrollTo(0,0)
B.aO(E.m,new A.x5(this))
if(this.a.e!==D.F&&!B.a7(B.c(B.c(w.window).matchMedia("(prefers-reduced-motion: reduce)")).matches))$.Gb=new C.a5(Date.now(),0,!1).di(9e5)},
cD(d){var w,v,u=this
if(!u.e.p(0,d))return
w=u.a
v=w.d
if(d===v.w.b)w.c.e.b.p(0,v.a)
if(u.c!=null)u.m(new A.x2())},
n7(d,e,f){var w,v,u=this,t=null,s=u.a,r=s.c
A:{if(e instanceof A.ew){s=new A.cC(r,e.a,"foto",d===f,new C.aj("b"+d,x.O))
break A}if(e instanceof A.fU){s=new A.hv(r,e,s.d.f,new A.wY(u),new C.aj("b"+d,x.O))
break A}if(e instanceof A.fS){s=new A.aY(C.G(B.a([new B.i(e.a,t)],x.i),t,"fecha",t,t),"bloque-fecha",t,0.25,t)
break A}if(e instanceof A.ev){s=A.N9(r,e)
break A}if(e instanceof A.fY){s=new A.aY(C.G(B.a([new B.i(e.a,t)],x.i),t,"capitulo-texto",t,t),t,t,0.25,t)
break A}if(e instanceof A.dT){s=new A.h9(e,new C.aj("b"+d,x.O))
break A}if(e instanceof A.h0){w=e.a
s=w==null||r.e.b.D(0,s.d.a)||u.e.D(0,w)?A.Nd(e):D.a6
break A}if(e instanceof A.fR){s=new A.lG(e.a,t)
break A}if(e instanceof A.h_){s=new A.aY(A.EI(B.a([new B.i(e.a,t)],x.i),"titulo-seccion"),t,t,0.25,t)
break A}if(e instanceof A.fZ){s=A.Nc(e)
break A}if(e instanceof A.h1){s=x.i
s=new A.aY(A.HO(B.a([G.HE(B.a([C.G(B.a([new B.i(e.b,t)],s),t,t,t,t)],s),t),new A.oK(B.a([new B.M("cite",t,t,t,t,t,B.a([new B.i(e.a,t)],s),t)],s),t)],s),t,"versiculo"),t,t,0.25,t)
break A}if(e instanceof A.h2){v=e.b
s=r.b.a.b.a.i(0,v.a)
s.toString
s=new C.k(t,"bloque-video",t,t,B.a([new A.cG(r,s,v.d,v.b,v.c,e.a,new A.wZ(u),t,t,!1,new C.aj("b"+d,x.O))],x.i),t)
break A}if(e instanceof A.fN){s=new A.le(r,e,t)
break A}if(e instanceof A.fW){s=A.Nb(e)
break A}if(e instanceof A.fP){s=new A.hG(r,e,new A.x_(u),new C.aj("b"+d,x.O))
break A}if(e instanceof A.fO){s=new A.li(e.a,t)
break A}if(e instanceof A.fV){s=new A.mt(r,e,t)
break A}if(e instanceof A.fQ){s=new A.h6(r,e,new A.x0(u),new C.aj("b"+d,x.O))
break A}if(e instanceof A.fX){s=new A.hA(r,e,new A.x1(u),new C.aj("b"+d,x.O))
break A}if(e instanceof A.fT){s=A.Na(e)
break A}s=t}return s},
t(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.Ne(k.a.d),h=E.b.dW(i,new A.x3()),g=k.a,f=g.d,e=f.w,d=g.e,a0=B.a(f.c.split(" "),x.s)
g=k.a
w=g.d.a===g.c.a.a.c.length&&g.r==null
g=x.i
f=B.a([],g)
if(d!==D.F){v=x.N
f.push(new C.k(j,"volteo volteo--"+d.b,B.f(["aria-hidden","true"],v,v),j,B.a([],g),j))}v=k.a.d
u=x.N
t=B.f(["aria-labelledby","titulo-capitulo"],u,u)
s=B.f(["tabindex","-1"],u,u)
r=B.a([],g)
for(q=C.bs(a0,0,u),p=J.a0(q.a),o=q.b,q=new C.al(p,o,B.j(q).h("al<1>"));q.n();){n=q.c
n=n>=0?new B.ac(o+n,p.gq()):B.L(B.av())
m=n.a
n=B.a([new C.bw(j,"capitulo-palabra",B.f(["style","--i: "+m],u,u),B.a([new B.i(n.b,j)],g),j)],g)
if(m<a0.length-1)n.push(I.ah)
E.b.A(r,n)}s=B.a([D.cd,G.ca(r,s,"capitulo-titulo","titulo-capitulo",k.d)],g)
l=k.a.d.d
if(l!=null)s.push(C.G(B.a([new B.i(l,j)],g),j,"capitulo-subtitulo",j,j))
s.push(new C.k(j,"filete-oro capitulo-filete",B.f(["aria-hidden","true"],u,u),j,B.a([],g),j))
s=B.a([C.dc(s,"capitulo-encabezado",j,j)],g)
for(r=C.bs(i,0,x.K),q=J.a0(r.a),p=r.b,r=new C.al(q,p,B.j(r).h("al<1>"));r.n();){o=r.c
o=o>=0?new B.ac(p+o,q.gq()):B.L(B.av())
s.push(k.n7(o.a,o.b,h))}s.push(new A.aY(D.a6,"capitulo-fin",new A.x4(k),1,D.k5))
r=k.a
if(r.w||r.c.e.b.D(0,r.d.a)||k.e.D(0,e.b)){r=k.a
q=r.f
r=r.r
r=B.a([C.Q(B.a([new B.i(r==null?e.a:r,j)],g),j,j,j)],g)
if(!w){u=B.f(["aria-hidden","true","focusable","false"],u,u)
r.push(C.aN(B.a([C.at(B.a([],g),j,j,"M13.2 5.6 11.8 7l4 4H4v2h11.8l-4 4 1.4 1.4L19.6 12z")],g),u,"icono capitulo-flecha","0 0 24 24"))}s.push(new C.k(j,"capitulo-siguiente",j,j,B.a([D.cb,C.S(r,j,y.l,!1,j,q,F.d)],g),j))}f.push(G.CI(s,t,"capitulo capitulo--"+v.b+" capitulo--"+d.b))
return new C.k(j,"capitulo-hoja",j,j,f,j)}}
A.lE.prototype={}
A.hM.prototype={
a0(){return new A.kU(new G.b1(null,x.U))}}
A.kU.prototype={
a1(){this.a3()
B.aO(E.m,new A.C0(this))},
qh(){var w,v=this
if(v.e)return
v.m(new A.C_(v))
w=B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches)?E.m:D.da
v.f=B.aO(w,v.a.d)},
am(){var w=this.f
if(w!=null)w.E()
this.ar()},
t(a0){var w,v,u,t,s,r,q=this,p=null,o=q.a.c,n=q.e?"contraportada contraportada--volviendo":"contraportada",m=x.N,l=B.f(["aria-hidden","true"],m,m),k=x.i,j=B.a([],k),i=B.f(["aria-hidden","true"],m,m),h=B.a([new C.k(p,"filete-oro contraportada-pagina-filete",p,p,B.a([],k),p)],k),g=B.f(["aria-hidden","true"],m,m),f=B.a([],k),e=B.f(["tabindex","-1"],m,m),d=B.a([I.y,D.iG],k)
for(w=C.bs(o.a,0,m),v=J.a0(w.a),u=w.b,w=new C.al(v,u,B.j(w).h("al<1>"));w.n();){t=w.c
t=t>=0?new B.ac(u+t,v.gq()):B.L(B.av())
d.push(new C.bR(p,"contraportada-texto",B.f(["style","--i: "+t.a],m,m),B.a([new B.i(t.b,p)],k),p))}d.push(new C.k(p,"filete-oro contraportada-filete",B.f(["aria-hidden","true"],m,m),p,B.a([],k),p))
w=B.a([],k)
for(v=C.bs(o.b,0,m),u=J.a0(v.a),t=v.b,v=new C.al(u,t,B.j(v).h("al<1>"));v.n();){s=v.c
s=s>=0?new B.ac(t+s,u.gq()):B.L(B.av())
r=B.a([],k)
if(s.a>0)r.push(new A.l_(p))
r.push(new B.i(s.b,p))
E.b.A(w,r)}d.push(C.G(w,p,"contraportada-firma",p,p))
d.push(C.G(B.a([new B.i(o.c,p)],k),p,"contraportada-fecha",p,p))
l=B.a([new C.k(p,"contraportada-sombra",l,p,j,p),new C.k(p,"contraportada-libro",p,p,B.a([new C.k(p,"contraportada-pagina",i,p,h,p),new C.k(p,"contraportada-tapa",p,p,B.a([new C.k(p,"contraportada-dorso",g,p,f,p),new C.aQ(p,"contraportada-frente",e,p,B.a([new C.k(p,"contraportada-marco",p,p,d,p),new C.k(p,"contraportada-lomo",B.f(["aria-hidden","true"],m,m),p,B.a([],k),p),new C.k(p,"contraportada-brillo",B.f(["aria-hidden","true"],m,m),p,B.a([],k),p),new C.k(p,"contraportada-sombreado",B.f(["aria-hidden","true"],m,m),p,B.a([],k),p)],k),q.d)],k),p)],k),p)],k)
j=q.e
j=C.S(B.a([C.Q(B.a([new B.i(o.d,p)],k),p,p,p)],k),p,"boton boton--pleno portada-boton contraportada-boton",j,p,q.gqg(),F.d)
i=q.e
h=q.a.e
h=C.S(B.a([D.kG,C.Q(B.a([new B.i("Libro de mensajes",p)],k),p,p,p)],k),p,"boton boton--contorno contraportada-extra",i,p,h,F.d)
i=q.e
m=B.f(["aria-haspopup","dialog"],m,m)
g=q.a.f
return new C.k(p,n,p,p,B.a([new C.k(p,"contraportada-escenario",p,p,l,p),new C.k(p,"contraportada-accion",p,p,B.a([j,h,C.S(B.a([D.kJ,C.Q(B.a([new B.i("Noche en familia",p)],k),p,p,p)],k),m,"boton boton--contorno contraportada-extra velada-ignorar",i,p,g,F.d)],k),p)],k),p)}}
A.kf.prototype={
t(d){var w,v=x.N
v=B.f(["aria-hidden","true","focusable","false"],v,v)
w=x.i
return C.aN(B.a([C.at(B.a([],w),null,null,this.c)],w),v,"icono contraportada-icono","0 0 24 24")}}
A.hN.prototype={
a0(){return new A.ou(new G.b1(null,x.U))}}
A.ou.prototype={
a1(){this.a3()
var w=b.G
B.c(w.window).scrollTo(0,0)
B.aO(E.m,new A.C1(this))
if(this.a.w!==D.F&&!B.a7(B.c(B.c(w.window).matchMedia("(prefers-reduced-motion: reduce)")).matches))$.Gb=new C.a5(Date.now(),0,!1).di(9e5)},
t(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="mensaje-revelar",j=B.a("Mensajes de la familia".split(" "),x.s),i=m.a.w,h=x.i,g=B.a([],h)
if(i!==D.F){w=x.N
g.push(new C.k(l,"volteo volteo--"+i.b,B.f(["aria-hidden","true"],w,w),l,B.a([],h),l))}w=x.N
v=B.f(["aria-labelledby","titulo-capitulo"],w,w)
u=B.f(["tabindex","-1"],w,w)
t=B.a([],h)
for(s=C.bs(j,0,w),r=J.a0(s.a),q=s.b,s=new C.al(r,q,B.j(s).h("al<1>"));s.n();){p=s.c
p=p>=0?new B.ac(q+p,r.gq()):B.L(B.av())
o=p.a
p=B.a([new C.bw(l,"capitulo-palabra",B.f(["style","--i: "+o],w,w),B.a([new B.i(p.b,l)],h),l)],h)
if(o<j.length-1)p.push(I.ah)
E.b.A(t,p)}w=B.a([C.dc(B.a([D.cd,G.ca(t,u,"capitulo-titulo","titulo-capitulo",m.d),C.G(B.a([new B.i("Con todo nuestro cari\xf1o",l)],h),l,"capitulo-subtitulo",l,l),new C.k(l,"filete-oro capitulo-filete",B.f(["aria-hidden","true"],w,w),l,B.a([],h),l)],h),"capitulo-encabezado",l,l)],h)
if(m.a.d.length===0)w.push(new A.aY(new C.k(l,"mensaje-carta mensaje-carta--vacia",l,l,B.a([C.G(B.a([new B.i("Pronto llegar\xe1n aqu\xed los mensajes de la familia.",l)],h),l,"mensaje-vacio",l,l)],h),l),k,l,0.25,D.k_))
for(u=C.bs(m.a.d,0,x.q),t=J.a0(u.a),s=u.b,u=new C.al(t,s,B.j(u).h("al<1>")),r=x.O;u.n();){q=u.c
q=q>=0?new B.ac(s+q,t.gq()):B.L(B.av())
n=q.b
w.push(new A.aY(new A.nE(m.a.c,n,q.a,l),k,l,0.25,new C.aj("m-"+n.a,r)))}u=m.a.r
u=C.S(B.a([C.Q(B.a([new B.i("Dejar un mensaje",l)],h),l,l,l)],h),l,"boton boton--contorno mensajes-dejar",!1,l,u,F.d)
t=m.a
s=t.f
w.push(new C.k(l,"capitulo-siguiente",l,l,B.a([D.cb,u,C.S(B.a([C.Q(B.a([new B.i(t.e,l)],h),l,l,l)],h),l,y.l,!1,l,s,F.d)],h),l))
g.push(G.CI(w,v,"capitulo capitulo--mensajes capitulo--"+i.b))
return new C.k(l,"capitulo-hoja",l,l,g,l)}}
A.nE.prototype={
t(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.d,k=l.d
if(k==null)k=""
k=E.a.bI(k,B.a1("\\n\\s*\\n|\\n",!0))
w=B.a2(k)
v=w.h("am<1,b>")
v=new B.am(k,w.h("b(1)").a(new A.x6()),v).m6(0,v.h("A(a6.E)").a(new A.x7()))
u=B.ad(v,v.$ti.h("l.E"))
t=l.gqI()
k=(this.e&1)===0?"izquierda":"derecha"
w=l.b
v=x.N
v=B.f(["aria-label",w],v,v)
s=x.i
r=B.a([],s)
if(u.length!==0){q=B.a([],s)
for(p=u.length,o=0;o<u.length;u.length===p||(0,B.ao)(u),++o)q.push(new C.bR(m,m,m,B.a([new B.i(u[o],m)],s),m))
r.push(new C.k(m,"mensaje-texto",m,m,q,m))}if(t!=null){q=this.c
r.push(new A.cG(q,t,D.a_,"Escuchar el mensaje",q.a.a.e.c.c,w,m,m,m,!1,m))}w=B.a([C.Q(B.a([new B.i(w,m)],s),m,"mensaje-autor",m)],s)
n=l.c
if(n!=null)w.push(C.Q(B.a([new B.i(n,m)],s),m,"mensaje-parentesco",m))
r.push(C.G(w,m,"mensaje-firma",m,m))
return G.CI(r,v,"mensaje-carta mensaje-carta--"+k)}}
A.mA.prototype={
t(a4){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.c,j=k.a,i=B.a(j.split(" "),x.s),h=m.d,g=h?"portada portada--abriendo":"portada",f=x.N,e=x.v,d=B.f(["pointermove",A.O2(),"pointerleave",A.O1()],f,e),a0=B.f(["aria-hidden","true"],f,f),a1=x.i,a2=B.a([],a1),a3=B.a([],a1)
for(w=0;w<5;++w)a3.push(new C.k(l,"portada-cara portada-cara--"+D.hT[w],B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l))
a3.push(new C.k(l,"portada-interior",B.f(["aria-hidden","true"],f,f),l,B.a([D.iK,C.G(B.a([new B.i(j,l)],a1),l,"portada-interior-titulo",l,l),new C.k(l,"portada-interior-filete",l,l,B.a([],a1),l)],a1),l))
a3.push(new C.k(l,"portada-hoja portada-hoja--seda",B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l))
a3.push(new C.k(l,"portada-hoja portada-hoja--guarda",B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l))
a3.push(new C.k(l,"portada-cinta",B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l))
v=m.f
if(v!=null)if(v.b)a3.push(new C.k(l,"portada-cinta portada-cinta--sauge",B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l))
else a3.push(new C.k(l,"portada-marcapaginas",B.f(["aria-hidden","true","style","--avance: "+E.e.N(v.a,3)],f,f),l,B.a([],a1),l))
j=B.f(["aria-label",j],f,f)
e=B.f(["click",new A.t5(m)],f,e)
u=B.f(["aria-hidden","true"],f,f)
t=B.a([],a1)
s=B.a([],a1)
for(r=C.bs(i,0,f),q=J.a0(r.a),p=r.b,r=new C.al(q,p,B.j(r).h("al<1>"));r.n();){o=r.c
o=o>=0?new B.ac(p+o,q.gq()):B.L(B.av())
n=o.a
o=B.a([new C.bw(l,"portada-palabra",B.f(["style","--i: "+n],f,f),B.a([new B.i(o.b,l)],a1),l)],a1)
if(n<i.length-1)o.push(I.ah)
E.b.A(s,o)}a3.push(new C.k(l,"portada-tapa",l,l,B.a([new C.aQ(l,"portada-frente",j,e,B.a([new C.k(l,"portada-lomo",u,l,t,l),new C.k(l,"portada-marco",l,l,B.a([I.y,D.iI,C.dO(s,l,"portada-titulo",l),C.G(B.a([new B.i(k.b,l)],a1),l,"portada-nombres",l,l),new C.k(l,"portada-filete",B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l),C.G(B.a([new B.i(k.c,l)],a1),l,"portada-anios",l,l),C.G(B.a([new B.i(k.d,l)],a1),l,"portada-fecha",l,l),C.G(B.a([new B.i(k.e,l)],a1),l,"portada-lema",l,l),new C.k(l,"portada-accion",l,l,B.a([C.S(B.a([C.Q(B.a([new B.i(k.f,l)],a1),l,l,l)],a1),l,"boton boton--pleno portada-boton",h,l,m.e,F.d),D.aJ],a1),l)],a1),l),new C.k(l,"portada-brillo",B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l),new C.k(l,"portada-sombreado",B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l)],a1),l),new C.k(l,"portada-dorso",B.f(["aria-hidden","true"],f,f),l,B.a([],a1),l)],a1),l))
return new C.k(l,g,l,d,B.a([new C.k(l,"portada-escenario",l,l,B.a([new C.k(l,"portada-sombra",a0,l,a2,l),new C.k(l,"portada-pivote",l,l,B.a([new C.k(l,"portada-libro",l,l,a3,l)],a1),l)],a1),l)],a1),l)}}
A.mf.prototype={}
A.hB.prototype={
lR(){var w
try{B.c(B.c(b.G.window).sessionStorage).setItem("familia_cruz.retorno",this.giW())}catch(w){}}}
A.jv.prototype={
giW(){return"contraportada"}}
A.jw.prototype={
giW(){return"mensajes"}}
A.hC.prototype={
giW(){return"capitulo:"+this.a}}
A.ix.prototype={
P(){return"Ambiente."+this.b}}
A.eE.prototype={
P(){return"Condicion."+this.b}}
A.bU.prototype={}
A.rO.prototype={}
A.ax.prototype={
gb4(){return F.aH}}
A.ew.prototype={
gb4(){return B.a([this.a.a],x.s)}}
A.fU.prototype={
gb4(){return B.a([this.a],x.s)}}
A.fS.prototype={}
A.ev.prototype={
gb4(){var w=this.b,v=B.a2(w)
return new B.am(w,v.h("b(1)").a(new A.pw()),v.h("am<1,b>"))}}
A.fY.prototype={}
A.dT.prototype={}
A.h0.prototype={}
A.fR.prototype={}
A.h_.prototype={}
A.fZ.prototype={}
A.h1.prototype={}
A.h2.prototype={
gb4(){return B.a([this.b.a],x.s)}}
A.fN.prototype={
gb4(){var w=B.a([this.a],x.s),v=this.b,u=B.a2(v)
E.b.A(w,new B.cA(v,u.h("l<b>(1)").a(new A.pv()),u.h("cA<1,b>")))
return w}}
A.fW.prototype={}
A.fP.prototype={
gb4(){var w=B.a([],x.s),v=this.d
v=v==null?null:v.a
if(v!=null)w.push(v)
w.push(this.e.a.a)
return w}}
A.je.prototype={}
A.jd.prototype={}
A.ml.prototype={}
A.fO.prototype={}
A.fV.prototype={
gb4(){var w=this.b,v=B.a2(w)
return new A.jk(new B.am(w,v.h("b?(1)").a(new A.px()),v.h("am<1,b?>")),x.bR)}}
A.dV.prototype={}
A.fQ.prototype={
gb4(){return B.a([this.c.a],x.s)}}
A.fX.prototype={
gb4(){var w=this.b
return B.a([w.b.a,w.d.a],x.s)}}
A.uz.prototype={}
A.fT.prototype={}
A.lD.prototype={}
A.rx.prototype={}
A.E9.prototype={}
A.vd.prototype={}
A.vf.prototype={}
A.ve.prototype={}
A.lN.prototype={
k(d){return"ErrorContenido("+this.a+") : "+this.b},
$ia8:1}
A.bi.prototype={
a6(d,e){var w=this.b
return B.L(A.DJ(e==null?w:w+"."+e,d))},
re(d){return this.a6(d,null)},
u(d){var w,v=this.a.i(0,d)
A:{if(typeof v=="string"){w=v
break A}if(v==null)this.a6("champ obligatoire manquant",d)
w=this.a6("texte attendu",d)}return w},
ct(d){var w,v=this.a.i(0,d)
A:{if(typeof v=="string"){w=v
break A}if(v==null){w=null
break A}w=this.a6("texte attendu",d)}return w},
dS(d){var w,v=this.a.i(0,d)
A:{if(B.ig(v)){w=v
break A}if(v==null)this.a6("champ obligatoire manquant",d)
w=this.a6("entier attendu",d)}return w},
ik(d){var w,v=this.a.i(0,d)
A:{if(B.ig(v)){w=v
break A}if(v==null){w=null
break A}w=this.a6("entier attendu",d)}return w},
qZ(d){var w,v=this.a.i(0,d)
A:{if(typeof v=="number"){w=v
break A}if(v==null){w=null
break A}w=this.a6("nombre attendu",d)}return w},
kW(d){var w,v=this.a.i(0,d)
A:{if(B.fF(v)){w=v
break A}if(v==null){w=!1
break A}w=this.a6("bool\xe9en attendu",d)}return w},
cu(d){var w,v,u=this.a.i(0,d)
A:{if(x.j.b(u)){w=J.pf(u,new A.rE())
v=u}else{v=null
w=!1}if(w){w=x.N
w=B.eS(J.pe(v,w),w)
break A}if(u==null)this.a6("liste obligatoire manquante",d)
w=this.a6("liste de textes attendue",d)}return w},
az(d){var w,v=this,u=v.a.i(0,d)
A:{if(x.P.b(u)){w=new A.bi(u,v.b+"."+d)
break A}if(u==null)v.a6("objet obligatoire manquant",d)
w=v.a6("objet attendu",d)}return w},
fv(d){var w,v=this.a.i(0,d)
A:{if(x.P.b(v)){w=new A.bi(v,this.b+"."+d)
break A}if(v==null){w=null
break A}w=this.a6("objet attendu",d)}return w},
e2(d,e,f){var w,v,u,t,s,r,q,p,o,n=this
f.h("0(bi)").a(e)
w=n.a.i(0,d)
A:{if(x.j.b(w)){v=[]
for(u=J.ak(w),t=d+"[",s=x.P,r=n.b+"."+d+"[",q=0;q<u.gl(w);++q){p=u.i(w,q)
B:{if(s.b(p)){o=e.$1(new A.bi(p,r+q+"]"))
break B}o=n.a6("objet attendu",t+q+"]")}v.push(o)}v=B.eS(v,f)
break A}if(w==null)n.a6("liste obligatoire manquante",d)
v=n.a6("liste attendue",d)}return v}}
A.rF.prototype={
kZ(d){var w,v
if(d>=1&&d<=this.c.length){w=this.c
v=d-1
if(!(v>=0&&v<w.length))return B.d(w,v)
v=w[v]
w=v}else w=null
return w}}
A.t1.prototype={}
A.ex.prototype={}
A.py.prototype={}
A.dr.prototype={
i(d,e){return this.a.i(0,B.r(e))}}
A.fi.prototype={
P(){return"TipoMedia."+this.b}}
A.eU.prototype={}
A.iy.prototype={
gtD(){var w=this.a,v=E.a.a2(w,E.a.d2(w,".")+1).toLowerCase()
A:{if("jpg"===v||"jpeg"===v){w="image/jpeg"
break A}if("png"===v){w="image/png"
break A}if("mp3"===v){w="audio/mpeg"
break A}if("m4a"===v){w="audio/mp4"
break A}if("ogg"===v){w="audio/ogg"
break A}if("webm"===v){w="audio/webm"
break A}if("mp4"===v){w="video/mp4"
break A}w="application/octet-stream"
break A}return w}}
A.q1.prototype={}
A.pU.prototype={}
A.cp.prototype={
P(){return"_Etapa."+this.b}}
A.dn.prototype={
a0(){return new A.ki($.Dp(),D.ak,D.F)}}
A.ki.prototype={
a1(){this.a3()
A.JE()
this.cL()
this.ne()},
ne(){B.aO(D.cY,new A.zk())},
cL(){var w=0,v=B.z(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$cL=B.v(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=r.d
o.sfw(r.gkw())
r.m(new A.zu(r))
t=4
w=7
return B.n(o.bE(),$async$cL)
case 7:q=e
w=q.a?8:9
break
case 8:w=10
return B.n(r.jn(),$async$cL)
case 10:w=1
break
case 9:r.hC(q.b)
t=2
w=6
break
case 4:t=3
n=s.pop()
if(B.F(n) instanceof C.aH)r.m(new A.zv(r))
else throw n
w=6
break
case 3:w=2
break
case 6:case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$cL,v)},
dC(d,e){return this.nV(B.r(d),B.r(e))},
nV(d,e){var w=0,v=B.z(x.H),u,t=this
var $async$dC=B.v(function(f,g){if(f===1)return B.w(g,v)
for(;;)switch(w){case 0:w=3
return B.n(t.d.cE(d,e,"familia"),$async$dC)
case 3:if(t.c==null){w=1
break}t.m(new A.zq(t))
w=4
return B.n(t.c6(B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches)?E.m:I.aE),$async$dC)
case 4:case 1:return B.x(u,v)}})
return B.y($async$dC,v)},
pT(d){var w,v=this
x.F.a(d)
if(v.c==null||v.f===D.aZ)return
w=v.at
if(w!=null){w=w.c
w.r=!0
w.jl(D.bk)}v.hC(d)},
hC(d){var w=this.ch
if(w!=null)w.E()
B.c(b.G.window).scrollTo(0,0)
this.m(new A.zA(this,d))},
am(){var w=this.ch
if(w!=null)w.E()
w=this.CW
if(w!=null)w.E()
this.ar()},
c6(d){return this.nd(x.d.a(d))},
jn(){return this.c6(E.m)},
nd(d){var w=0,v=B.z(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$c6=B.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m={}
l=r.dF()
m.a=!1
C.lX(l.aY(new A.zl(m)),x.n)
w=3
return B.n(C.e1(d,null,x.H),$async$c6)
case 3:if(r.c==null){w=1
break}if(!m.a)r.m(new A.zm(r))
t=5
w=8
return B.n(l,$async$c6)
case 8:q=f
if(r.c==null){w=1
break}r.m(new A.zn(r,q))
r.pO(A.Ky())
t=2
w=7
break
case 5:t=4
k=s.pop()
m=B.F(k)
if(m instanceof C.aH){p=m
r.hC(p)}else{o=m
B.c(b.G.console).error("Carga del libro: "+B.m(o))
r.m(new A.zo(r))}w=7
break
case 4:w=2
break
case 7:case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$c6,v)},
dF(){return this.pt()},
pt(){var w=0,v=B.z(x.n),u,t=this,s,r,q,p,o,n,m,l,k
var $async$dF=B.v(function(d,e){if(d===1)return B.w(e,v)
for(;;)switch(w){case 0:l={}
l.a=null
s=t.e
if(s===$)s=t.e=new A.pP(t.d)
w=3
return B.n(s.cV(new A.zB(l,t)),$async$dF)
case 3:r=e
q=t.d
p=A.JY(r,q,l.a)
o=new A.lF(D.ao,B.a([],x.u))
o.oM()
n=new A.rX(q,D.hp)
n.cg()
q=p.a.b.a.i(0,r.a.a.a).e.i(0,"original")
q.toString
k=B
w=4
return B.n(p.iU(q),$async$dF)
case 4:q=k.r(e)
m=A.DN()
m.crossOrigin="anonymous"
m.loop=!0
m.preload="auto"
m.src=q
o.c=m
q=x.S
l=new A.tj(B.dq(q))
l.oJ()
u=new A.lE(r,p,o,l,new A.qf(B.dq(x.N),B.dq(q)),n)
w=1
break
case 1:return B.x(u,v)}})
return B.y($async$dF,v)},
mG(){var w,v,u,t,s=this
if(s.z)return
w=s.at
w.c.lb()
v=w.b
u=E.b.ga7(w.a.a.c).r
t=B.a2(u)
C.lX(v.e6(new B.cA(u,t.h("l<b>(1)").a(new A.zh()),t.h("cA<1,b>"))),x.H)
s.m(new A.zi(s))
v=B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches)?E.m:D.d1
s.ch=B.aO(v,new A.zj(s))},
hA(d,e){var w=this,v=w.at,u=v.d
if(u.a.p(0,d))u.kn()
if(d===v.a.a.c.length)v.f.cg().aA(new A.zy(w),x.a)
w.m(new A.zz(w,d,e))
w.pu(d)},
cI(d){return this.hA(d,D.t)},
pu(d){var w,v=this,u=v.CW
if(u!=null)u.E()
w=v.at.a.a.c
if(d>=w.length||A.Le())return
v.CW=B.aO(Q.bm,new A.zD(v,d,w))},
q0(){var w=this,v=w.at,u=w.ax
if(u<v.a.a.c.length)w.cI(u+1)
else w.oF()},
ox(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
if(m!==D.t&&m!==D.x&&m!==D.O)return new B.i2(null,D.hq)
w=d.d
m=B.a([],x.A)
for(v=d.a.a.c,u=v.length,t=w.a,s=x.S,r=0;r<u;++r){q=v[r]
if(!w.b){p=B.rI(s)
p.A(0,t)
o=q.a
p=p.D(0,o)||o===n.ax}else p=!0
if(p)m.push(new B.i4(q.a,q.c))}return new B.i2(n.f===D.t?n.ax:null,m)},
pO(d){var w,v=this,u=v.at.a
A:{if(d instanceof A.hC){w=d.a
u=w<=u.a.c.length}else{w=null
u=!1}if(u){v.cI(w)
break A}if(d instanceof A.jw){v.je()
break A}if(d instanceof A.jv){v.m(new A.zE(v))
break A}break A}},
goU(){var w,v=this.f
A:{if(D.t===v){w=new A.hC(this.ax)
break A}if(D.x===v||D.O===v){w=D.bb
break A}if(D.P===v){w=D.ba
break A}w=null
break A}return w},
je(){var w,v=this,u=v.at
u.toString
w=v.f
if(w===D.x)return v.m(new A.zd(v))
if(w===D.P)u.c.lb()
u.f.cg().aA(new A.ze(v),x.a)
B.c(b.G.window).scrollTo(0,0)
v.m(new A.zf(v))},
nY(){B.c(b.G.window).scrollTo(0,0)
this.m(new A.zr(this))},
qj(){var w=this
w.at.f.cg().aA(new A.zG(w),x.a)
B.c(b.G.window).scrollTo(0,0)
w.m(new A.zH(w))},
mI(){return this.m(new A.zg(this))},
hz(d,e,f){var w=this
return new A.hh(x.n.a(d),e,w.goE(),new A.zt(w),w.gjd(),w.gjg(),f,null)},
ow(d,e){return this.hz(d,e,!1)},
oF(){this.m(new A.zw(this))},
nj(){var w=this.at,v=w.c
v.r=!0
v.jl(D.bk)
w.d.tC()
B.c(b.G.window).scrollTo(0,0)
this.m(new A.zp(this))},
ql(){var w=this.at.e
w.a.ad(0)
w.b.ad(0)
B.c(b.G.window).scrollTo(0,0)
this.m(new A.zI(this))},
oX(d){var w,v,u
x.n.a(d)
w=d.d
if(w.b)return D.iq
v=w.a
u=x.S
if(C.uR(v,u).gl(0)===0)return null
v=C.uR(v,u).iK(0,F.b5)/d.a.a.c.length
if(v<0)v=0
else if(v>1)v=1
return new A.mf(v,!1)},
t(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.at,j=m.f
A:{if(D.ak===j||D.aZ===j||D.b_===j||D.N===j||D.P===j){w=!0
break A}if(D.t===j||D.x===j||D.O===j){w=!1
break A}w=l}v=k!=null
u=v&&m.ax===k.a.a.c.length
t=B.a(["libro-app"],x.s)
if(w)t.push("libro-app--ambiente")
if(m.z&&m.f===D.N)t.push("libro-app--abriendo")
s=m.f
if(s===D.t||s===D.x||s===D.O)t.push("libro-app--paginas")
t=E.b.T(t," ")
s=x.i
r=B.a([I.az],s)
if(w)r.push(I.ap)
if(v){w=m.f
w=w===D.N||w===D.P}else w=!1
if(w)r.push(new A.eZ(k.a.a.e.c.f,"boton-pantalla--flotante",D.kc))
if(v&&m.f===D.N&&!m.z)r.push(D.du)
if(v)r.push(new A.fj(m.d,new A.zM(m,k),new A.zN(m),m.as,new A.zO(m),D.ke))
switch(m.f.a){case 0:w=D.ki
break
case 1:w=m.x
w=new K.ea("Un regalito para ustedes","Este libro ha sido creado especialmente para nuestra familia.","Acceder al libro","Ren\xe9 y Nelly",m.goP(),m.r,m.w,new C.aj("acceso-"+w,x.O))
break
case 2:w=m.y
v=w?"No se pudo establecer la conexi\xf3n. Por favor, int\xe9ntalo de nuevo.":"No se pudo cargar el contenido. Por favor, int\xe9ntalo de nuevo."
v=new A.nU(v,w?m.goQ():m.gnc(),l)
w=v
break
case 3:w=new A.mA(k.a.a.b,m.z,m.gmF(),m.oX(k),l)
break
case 4:w=k.a.a
v=w.kZ(m.ax).c
q=m.ax
p=q>1?new A.zP(m):l
w=w.kZ(q)
w.toString
o=m.ay
n=u?"Leer los mensajes de la familia":l
s=B.a([new A.e0(k,v,p,new A.zQ(m),l),new A.h5(k,w,o,m.gq_(),n,u,new C.aj("capitulo-"+q,x.O))],s)
if(m.Q)s.push(m.ow(k,m.ax))
w=new A.cW(s,l)
break
case 5:w=k.f.b
v=k.a.a.c
s=B.a([new A.e0(k,"Mensajes de la familia",new A.zR(m,k),new A.zS(m),l),new A.hN(k,w,E.b.gaw(v).w.a,m.gni(),m.gnX(),m.ay,D.k9)],s)
if(m.Q)s.push(m.hz(k,v.length,!0))
w=new A.cW(s,l)
break
case 6:k.toString
w=m.gqi()
s=B.a([new A.e0(k,"Dejar un mensaje",w,new A.zT(m),l),new C.k(l,"libro-escribir",l,l,B.a([new O.eN(m.d,m.gkw(),C.S(B.a([new B.i("Volver a los mensajes",l)],s),l,"boton boton--contorno boton--compacto mensajes-salir",!1,l,w,F.d),D.k4)],s),l)],s)
if(m.Q)s.push(m.hz(k,k.a.a.c.length,!0))
w=new A.cW(s,l)
break
case 7:w=new A.hM(k.a.a.d,m.gqk(),m.gjd(),m.gjg(),D.k2)
break
default:w=l}r.push(w)
return C.Dh(r,t)}}
A.nD.prototype={
t(d){var w=null,v=x.N,u=x.i
return new C.k(w,"estado",B.f(["role","status"],v,v),w,B.a([new C.k(w,"indicador-carga",B.f(["aria-hidden","true"],v,v),w,B.a([],u),w),C.G(B.a([new B.i("Cargando\u2026",w)],u),w,w,w,w)],u),w)}}
A.nU.prototype={
t(d){var w=null,v=x.N,u=x.i
return new C.k(w,"estado",B.f(["role","alert"],v,v),w,B.a([C.G(B.a([new B.i(this.c,w)],u),w,w,w,w),C.S(B.a([new B.i("Volver a intentar",w)],u),w,"boton boton--pleno",!1,w,this.d,F.d)],u),w)}}
A.pP.prototype={
cV(d){return this.qK(x.cr.a(d))},
qK(d){var w=0,v=B.z(x.e),u,t=this,s,r,q,p,o,n
var $async$cV=B.v(function(e,f){if(e===1)return B.w(f,v)
for(;;)switch(w){case 0:p=t.cK("contenido/libro.es.json")
o=t.cK("manifest/medias.json").aA(new A.pQ(d),x.co)
w=3
return B.n(B.he(B.a([p,o],x.D),!0,x.C),$async$cV)
case 3:n=A
w=4
return B.n(p,$async$cV)
case 4:s=n.JR(f)
w=5
return B.n(o,$async$cV)
case 5:r=f
q=A.Ol(s,r)
if(q.length!==0)B.L(A.DJ("$","r\xe9f\xe9rences de m\xe9dias incoh\xe9rentes :\n- "+E.b.T(q,"\n- ")))
u=new A.lD(s,r)
w=1
break
case 1:return B.x(u,v)}})
return B.y($async$cV,v)},
cK(d){return this.oK(d)},
oK(d){var w=0,v=B.z(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$cK=B.v(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=null
t=4
n=r.a.gaB().ay
n===$&&B.H()
w=7
return B.n(n.cn("libro").fh(d),$async$cK)
case 7:q=f
k=E.h.J(q)
t=2
w=6
break
case 4:t=3
j=s.pop()
p=B.F(j)
if(p instanceof C.aH)throw j
w=8
return B.n(r.a.ck(),$async$cK)
case 8:o=f
if(o!=null&&o!==F.p)throw B.e(o)
throw j
w=6
break
case 3:w=2
break
case 6:l=E.f.aQ(k,null)
A:{if(x.P.b(l)){n=l
break A}n=B.L(A.DJ(d,"objet JSON attendu"))}u=n
w=1
break
case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$cK,v)}}
A.mj.prototype={
mt(d,e,f){if(f!=null)this.e=this.dw(f).aY(new A.rP(this))},
ei(d,e){var w,v,u,t,s,r=this,q=d.b,p=q==null,o=(p?"libro":q)+"/"+d.a,n=r.c.i(0,o)
q=!e
if(q&&n!=null&&new C.a5(Date.now(),0,!1).lg(n.a))return B.e2(n.b,x.N)
w=r.d
v=w.i(0,o)
if(v!=null){u=q
t=v}else{t=null
u=!1}if(u)return t
if(!q)p=!1
s=p?r.eD(d,o):r.cN(d,o)
w.j(0,o,s)
C.lX(s.aY(new A.rR(r,o)),x.N)
return s},
iU(d){return this.ei(d,!1)},
eD(d,e){var w=0,v=B.z(x.N),u,t=this,s
var $async$eD=B.v(function(f,g){if(f===1)return B.w(g,v)
for(;;)switch(w){case 0:w=3
return B.n(t.ri(),$async$eD)
case 3:s=t.c.i(0,e)
if(s!=null&&new C.a5(Date.now(),0,!1).lg(s.a)){u=s.b
w=1
break}u=t.cN(d,e)
w=1
break
case 1:return B.x(u,v)}})
return B.y($async$eD,v)},
ri(){var w,v,u=this,t=new C.a5(Date.now(),0,!1),s=u.f
if(s!=null)w=t.ap(s).a<3e9
else w=!1
if(w)return B.e2(null,x.H)
v=u.r
if(v!=null)w=t.ap(v).a<6e7
else w=!1
if(w)return B.e2(null,x.H)
w=u.e
return w==null?u.e=u.dw(A.mk(u.b,u.a.b)).aY(new A.rQ(u)):w},
dw(d){return this.oe(x.L.a(d))},
oe(d){var w=0,v=B.z(x.H),u,t=this,s,r,q,p,o
var $async$dw=B.v(function(e,f){if(e===1)return B.w(f,v)
for(;;)switch(w){case 0:w=3
return B.n(d,$async$dw)
case 3:o=f
if(o==null){t.r=new C.a5(Date.now(),0,!1)
w=1
break}s=new C.a5(Date.now(),0,!1).di(33e8)
for(r=o.gbw(),r=r.gB(r),q=t.c;r.n();){p=r.gq()
q.j(0,"libro/"+p.a,new B.i3(s,p.b))}t.f=new C.a5(Date.now(),0,!1)
case 1:return B.x(u,v)}})
return B.y($async$dw,v)},
cN(d,e){return this.po(d,e)},
po(d,e){var w=0,v=B.z(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$cN=B.v(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=null
t=4
q=r.b.gaB().ay
q===$&&B.H()
p=d.b
w=7
return B.n(q.cn(p==null?"libro":p).fc(d.a,3600),$async$cN)
case 7:n=g
t=2
w=6
break
case 4:t=3
m=s.pop()
w=8
return B.n(r.b.ck(),$async$cN)
case 8:throw m
w=6
break
case 3:w=2
break
case 6:r.c.j(0,e,new B.i3(new C.a5(Date.now(),0,!1).di(33e8),n))
u=n
w=1
break
case 1:return B.x(u,v)
case 2:return B.w(s.at(-1),v)}})
return B.y($async$cN,v)},
dV(d,e){var w=0,v=B.z(x.ca),u,t=this,s,r,q,p,o,n,m,l
var $async$dV=B.v(function(f,g){if(f===1)return B.w(g,v)
for(;;)switch(w){case 0:m=d.e
l=m.i(0,"original")
l.toString
s=m.i(0,"movil_800")
m=B.a([t.ei(l,e)],x.b2)
if(s!=null)m.push(t.ei(s,e))
else m.push(B.e2(null,x.T))
w=3
return B.n(B.he(m,!1,x.T),$async$dV)
case 3:r=g
m=J.ak(r)
q=m.gl(r)===2
if(q){p=m.i(r,0)
o=m.i(r,1)}else{p=null
o=null}if(!q)throw B.e(B.bt("Pattern matching error"))
m=o==null
q=m?p:o
q.toString
n=B.a([],x.s)
if(!m&&s.e!=null)n.push(o+" "+B.m(s.e)+"w")
m=l.e
if(m!=null)n.push(B.m(p)+" "+B.m(m)+"w")
u=new B.i5(q,E.b.T(n,", "))
w=1
break
case 1:return B.x(u,v)}})
return B.y($async$dV,v)},
rk(d){return this.dV(d,!1)},
kS(d){var w=d.e,v=w.i(0,"compatible_ios")
if(v!=null&&B.r(A.DN().canPlayType(v.gtD())).length!==0)w=v
else{w=w.i(0,"original")
w.toString}return w},
e6(d){return this.td(x.k.a(d))},
td(d){var w=0,v=B.z(x.H),u=this,t,s
var $async$e6=B.v(function(e,f){if(e===1)return B.w(f,v)
for(;;)switch(w){case 0:s=u.y
if(s!=null)s.E()
s=B.E8(d,3,d.$ti.h("l.E"))
t=B.j(s)
w=2
return B.n(B.he(B.cF(s,t.h("I<~>(l.E)").a(u.gpr()),t.h("l.E"),x.x),!1,x.H),$async$e6)
case 2:u.y=B.aO(D.d6,u.goN())
return B.x(null,v)}})
return B.y($async$e6,v)},
cO(d){return this.ps(B.r(d))},
ps(d){var w=0,v=B.z(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$cO=B.v(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
l=s.a.b.a.i(0,d)
l.toString
r=l
q=r.c
w=D.C===q?7:8
break
case 7:w=9
return B.n(s.rk(r),$async$cO)
case 9:s.kl(f)
w=6
break
case 8:w=D.G===q||D.v===q?10:11
break
case 10:w=12
return B.n(s.iU(s.kS(r)),$async$cO)
case 12:p=f
o=r.e.i(0,"poster")
n=null
w=o!=null?13:14
break
case 13:n=o
i=B
w=15
return B.n(s.iU(n),$async$cO)
case 15:s.kl(new i.i5(f,""))
case 14:m=r.c===D.G?A.DN():B.c(B.c(b.G.document).createElement("video"))
l=m
l.preload="metadata"
l.muted=!0
l.src=p
E.b.p(s.x,m)
case 11:case 6:u=1
w=5
break
case 3:u=2
j=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.x(null,v)
case 1:return B.w(t.at(-1),v)}})
return B.y($async$cO,v)},
kl(d){var w,v=B.c(B.c(b.G.document).createElement("img"))
v.decoding="async"
w=d.b
if(w.length!==0){v.sizes="(max-width: 44rem) 92vw, 40rem"
v.srcset=w}v.src=d.a
E.b.p(this.w,v)},
oO(){var w,v,u,t
for(w=this.x,v=w.length,u=0;u<w.length;w.length===v||(0,B.ao)(w),++u){t=w[u]
t.removeAttribute("src")
t.load()}E.b.ad(w)
E.b.ad(this.w)}}
A.eV.prototype={
gqI(){var w,v=null,u=this.e
A:{w=v
if(u!=null){w=new A.eU("mensaje/"+this.a,D.G,B.f(["original",new A.iy(u,"mensajes",v,v,v)],x.N,x.c))
break A}break A}return w}}
A.rX.prototype={
cg(){var w=0,v=B.z(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cg=B.v(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
p=s.a.gaB().cn("mensajes").lU("id, autor, parentesco, texto, audio_ruta")
o=p.qG("estado","eq.aprobado")
p=C.tg(p.jz(o),p.$ti.c)
n=p.a.a.ge8().i(0,"order")
m=n==null?"":n+","
w=6
return B.n(C.Kd(p.qV(p.lo("order",m+"creado.desc.nullslast")),p.$ti.c),$async$cg)
case 6:r=e
s.b=B.eS(J.cw(r,A.O0(),x.z),x.q)
u=1
w=5
break
case 3:u=2
k=t.pop()
q=B.F(k)
B.c(b.G.console).warn("Mensajes de la familia: "+B.m(q))
w=5
break
case 2:w=1
break
case 5:return B.x(null,v)
case 1:return B.w(t.at(-1),v)}})
return B.y($async$cg,v)}}
A.tj.prototype={
tC(){if(this.b)return
this.b=!0
this.kn()},
oJ(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="descubiertos",h="terminado"
try{w=B.D(B.c(B.c(b.G.window).localStorage).getItem("familia_cruz.progreso"))
if(w==null)return
v=E.f.aQ(w,null)
u=null
t=!1
s=null
r=!1
q=null
p=null
o=!1
if(x.f.b(v)){if(t)n=u
else{t=!0
m=v.i(0,i)
u=m
n=m}if(n==null)n=v.I(i)
else n=!0
if(n){if(t)n=u
else{t=!0
m=v.i(0,i)
u=m
n=m}l=x.j
if(l.b(n)){if(t)n=u
else{t=!0
m=v.i(0,i)
u=m
n=m}q=l.a(n)
if(r)n=s
else{r=!0
k=v.i(0,h)
s=k
n=k}if(n==null)n=v.I(h)
else n=!0
if(n){if(r)o=s
else{r=!0
k=v.i(0,h)
s=k
o=k}o=B.fF(o)}}}}if(o){if(r)o=s
else{r=!0
k=v.i(0,h)
s=k
o=k}p=B.a7(o)
this.a.A(0,J.Fl(q,x.S))
this.b=p}}catch(j){}},
kn(){var w,v,u
try{w=B.c(B.c(b.G.window).localStorage)
v=this.a
v=B.ad(v,B.j(v).c)
E.b.lY(v)
w.setItem("familia_cruz.progreso",E.f.bg(B.f(["descubiertos",v,"terminado",this.b],x.N,x.C),null))}catch(u){}}}
A.qf.prototype={}
A.lF.prototype={
kd(){var w=B.ad(this.Q,x.M),v=w.length,u=0
for(;u<w.length;w.length===v||(0,B.ao)(w),++u)w[u].$0()},
lb(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
if(o.f){o.r=!1
t=o.d
if(t!=null)B.c(t.resume())
o.dj()
return null}o.f=!0
o.r=!1
t=b.G
s=B.c(B.c(t.window).navigator)
if("audioSession" in s)B.c(s.audioSession).type="playback"
try{w=B.c(new t.AudioContext())
r=B.c(w.createGain())
B.c(r.gain).value=0
v=r
q=o.c
q.toString
B.Y(B.c(w.createMediaElementSource(q)).connect(v))
B.Y(v.connect(B.c(w.destination)))
B.c(w.resume())
o.d=w
o.e=v}catch(p){u=B.F(p)
B.c(t.console).warn("Web Audio no disponible: "+B.m(u))
t=o.c
t.toString
t.volume=0}o.dj()},
qF(){var w,v=this
v.a=!v.a
v.jX()
w=v.d
if(w!=null)B.c(w.resume())
v.dj()
v.kd()},
lr(d){var w=this
if(w.w!==d)return
w.w=null
w.x=D.ao
w.dj()},
h4(d,e){var w,v,u,t=this,s=t.c
if(s==null||!t.f)return
w=t.a&&!t.r&&t.x!==D.a_
if(w){v=t.b
u=v*(t.x===D.b2?0.25:1)}else u=0
v=t.y
if(v!=null)v.E()
if(w&&B.a7(s.paused))C.bS(B.c(s.play()),x.X).ci(new A.pV())
t.ob(u,e?D.cW:d)
if(!w)t.y=B.aO(new B.af(d.a+1e5),new A.pW(t,s))},
dj(){return this.h4(D.aD,!1)},
mZ(d){return this.h4(D.aD,d)},
jl(d){return this.h4(d,!1)},
ob(d,e){var w,v,u,t,s,r=this,q={},p=r.e,o=r.d
if(p!=null&&o!=null){w=B.b4(o.currentTime)
q=B.c(p.gain)
B.c(q.cancelScheduledValues(w))
B.c(q.setValueAtTime(B.b4(B.c(p.gain).value),w))
B.c(q.linearRampToValueAtTime(d,w+E.c.L(e.a,1000)/1000))
return}v=r.c
v.toString
u=r.z
if(u!=null)u.E()
t=B.b4(v.volume)
s=E.c.bu(E.e.qN(E.c.L(e.a,1000)/50),1,1000)
q.a=0
r.z=C.fh(D.d7,new A.pX(q,v,t,d,s))},
oM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="activa",h="volumen"
try{w=B.D(B.c(B.c(b.G.window).localStorage).getItem("familia_cruz.musica"))
if(w==null)return
v=E.f.aQ(w,null)
u=v
t=null
s=!1
r=null
q=!1
p=null
o=null
n=!1
if(x.f.b(u)){if(s)m=t
else{s=!0
l=u.i(0,i)
t=l
m=l}if(m==null)m=u.I(i)
else m=!0
if(m){if(s)m=t
else{s=!0
l=u.i(0,i)
t=l
m=l}if(B.fF(m)){if(s)m=t
else{s=!0
l=u.i(0,i)
t=l
m=l}p=B.a7(m)
if(q)m=r
else{q=!0
k=u.i(0,h)
r=k
m=k}if(m==null)m=u.I(h)
else m=!0
if(m){if(q)n=r
else{q=!0
k=u.i(0,h)
r=k
n=k}n=typeof n=="number"}}}}if(n){if(q)n=r
else{q=!0
k=u.i(0,h)
r=k
n=k}o=B.C3(n)
this.a=p
this.b=E.e.bu(o,0,1)}}catch(j){}},
jX(){var w
try{B.c(B.c(b.G.window).localStorage).setItem("familia_cruz.musica",E.f.bg(B.f(["activa",this.a,"volumen",this.b],x.N,x.C),null))}catch(w){}}}
A.oz.prototype={
t(d){var w=null
return new B.M("aside",w,this.d,w,this.f,w,this.w,w)}}
A.oR.prototype={
t(d){var w=null
return new B.M("h3",w,this.d,w,w,w,this.w,w)}}
A.oZ.prototype={
t(d){var w=null
return new B.M("nav",w,this.d,w,this.f,w,this.w,w)}}
A.mi.prototype={
P(){return"MediaLoading."+this.b}}
A.p6.prototype={
t(d){var w,v=this,u=null,t=x.N
t=B.t(t,t)
t.A(0,v.ay)
w=v.w
if(w!=null)t.j(0,"poster",w)
t.j(0,"preload",v.x.c)
w=v.y
if(w!=null)t.j(0,"src",w)
w=v.z
w=w==null?u:E.c.k(w)
if(w!=null)t.j(0,"width",w)
w=v.Q
w=w==null?u:E.c.k(w)
if(w!=null)t.j(0,"height",w)
return new B.M("video",u,v.at,u,t,v.ch,v.CW,u)}}
A.oL.prototype={
t(d){var w=null
return new B.M("figure",w,this.d,w,this.f,w,this.w,w)}}
A.oK.prototype={
t(d){var w=null
return new B.M("figcaption",w,w,w,w,w,this.w,w)}}
A.l_.prototype={
t(d){var w=null
return new B.M("br",w,w,w,w,w,w,w)}}
A.cW.prototype={
bv(){var w=B.hg(x.Q),v=($.bb+1)%16777215
$.bb=v
return new A.nV(null,!1,!1,w,v,this,E.w)}}
A.nV.prototype={
dM(){var w=this.f
w.toString
return x.E.a(w).b},
cj(){var w=this.CW.d$
w.toString
return B.Jo(w,null)},
cv(d){x.cm.a(d)}}
var z=a.updateTypes(["~()","A(ax)","I<~>()","l<b>(ax)","~(J)","~(C,C)","~(C)","~({relectura:A})","~(A)","~(u<b,@>)","b(bU)","b?(dV)","~(b,fi,b)","I<~>(b,b)","~(aH)","I<~>({salida:af})","~(h{etapa:cp})","~(dr)","dr(u<b,@>)","I<~>(b)","bU(bi)","ax(bi)","dV(bi)","ex(bi)","eU(bi)","eV(u<b,@>)"])
A.ph.prototype={
$0(){var w,v,u,t,s=new C.oe()
s.jc(1978)
w=B.a([],x.db)
for(v=0;v<46;++v){u=s.e_()*3.141592653589793
t=40+s.e_()*62
E.b.p(w,new B.dM(120-Math.cos(u)*t*1.15,108-Math.sin(u)*t*0.95,s.e_()*360))}return w},
$S:110}
A.x9.prototype={
$1(d){var w=this.a
if(d!==w.d)w.m(new A.x8(w,d))},
$S:111}
A.x8.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.xl.prototype={
$0(){return this.a.e=1},
$S:0}
A.xm.prototype={
$1(d){var w,v
x.p.a(d)
w=E.c.L(new C.a5(Date.now(),0,!1).ap(this.b).a,1000)/1800
v=this.a
v.m(new A.xk(v,w))
if(w>=1)d.E()},
$S:9}
A.xk.prototype={
$0(){var w=this.b
if(w>=1)w=1
return this.a.e=w},
$S:0}
A.xn.prototype={
$1(d){x.bg.a(d)
return A.HQ(d.a)+" "+d.b},
$S:47}
A.xZ.prototype={
$1(d){B.c(d)
return this.a.jF()},
$S:1}
A.xU.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.xV.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.xW.prototype={
$1(d){var w,v,u,t
B.C3(d)
w=this.a
w.r=!1
v=b.G
u=B.X(B.Y(B.c(v.document).documentElement).scrollHeight)-B.X(B.c(v.window).innerHeight)
t=u<=0?1:E.e.bu(B.b4(B.c(v.window).scrollY)/u,0,1)
w=w.d.gU()
if(w!=null)B.c(w.style).setProperty("--progreso",E.e.N(t,4))},
$S:48}
A.xY.prototype={
$1(d){var w
B.c(d)
w=this.a
return w.m(new A.xX(w))},
$S:1}
A.xX.prototype={
$0(){return this.a.e=!1},
$S:0}
A.yf.prototype={
$0(){var w,v=this.a
v.f=!1
w=this.b
v.d=w.a
v.e=w.b},
$S:0}
A.yg.prototype={
$0(){return this.a.f=!0},
$S:0}
A.ye.prototype={
$0(){return this.a.w=!0},
$S:0}
A.yd.prototype={
$0(){return this.a.f=!0},
$S:0}
A.yi.prototype={
$0(){var w=this.a
w.r=!1
w.cG(!0)},
$S:0}
A.yj.prototype={
$1(d){var w
B.c(d)
w=this.a
if(w.c!=null&&!w.w)w.m(new A.yh(w))},
$S:1}
A.yh.prototype={
$0(){return this.a.w=!0},
$S:0}
A.yk.prototype={
$1(d){var w
B.c(d)
w=this.a
if(w.c!=null)w.mR()},
$S:1}
A.yX.prototype={
$0(){var w=this.a.d.gU()
return w==null?null:w.showModal()},
$S:0}
A.yT.prototype={
$1(d){B.c(d)
return this.a.a.e3()},
$S:1}
A.yU.prototype={
$0(){var w=this.a.d.gU()
return w==null?null:w.close()},
$S:0}
A.yV.prototype={
$0(){var w=this.b,v=w.d.gU()
if(v!=null)v.close()
w.a.iD(this.a.a.a)},
$S:0}
A.yW.prototype={
$0(){var w=this.b.d.gU()
if(w!=null)w.close()
this.a.a.a.$0()},
$S:0}
A.rs.prototype={
$1(d){B.c(d)
d.preventDefault()
$.rq=d
A.rp()},
$S:6}
A.rt.prototype={
$1(d){B.c(d)
$.DP=!0
$.rq=null
A.rp()},
$S:6}
A.z1.prototype={
$0(){},
$S:0}
A.z2.prototype={
$0(){return this.a.d=!0},
$S:0}
A.z4.prototype={
$0(){var w=this.a
return w.m(new A.z3(w))},
$S:0}
A.z3.prototype={
$0(){return this.a.d=!1},
$S:0}
A.z0.prototype={
$0(){var w=this.a,v=w.d.gU()
if(v!=null)v.showModal()
if(w.c!=null)w.m(new A.z_(w))},
$S:2}
A.z_.prototype={
$0(){return this.a.e=!0},
$S:0}
A.yY.prototype={
$1(d){B.c(d)
return this.a.a.e3()},
$S:1}
A.yZ.prototype={
$0(){var w=this.a.d.gU()
return w==null?null:w.close()},
$S:0}
A.xo.prototype={
$0(){},
$S:0}
A.xp.prototype={
$1(d){var w=this.a
w.b=E.e.bu(B.b4(d)/100,0,1)
w.jX()
w.mZ(!0)
w.kd()
return null},
$S:50}
A.A6.prototype={
$1(d){B.c(d)
if(B.r(d.type)==="keydown"&&!D.jC.D(0,B.r(d.key)))return
this.a.r=!0},
$S:6}
A.A4.prototype={
$2(d,e){return B.X(d)+B.r(e).length},
$S:51}
A.A2.prototype={
$1(d){return this.a>=B.b4(d)},
$S:46}
A.A3.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.A1.prototype={
$0(){var w=this.a
w.f=!0
w.e=w.a.d.b.length},
$S:0}
A.A5.prototype={
$0(){var w,v,u=this.a,t=u.d
t===$&&B.H()
w=this.b
if(!(w>=0&&w<t.length))return B.d(t,w)
v=t[w].gU()
if(v==null||u.r)return
u=B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches)?"auto":"smooth"
t=x.N
t=C.oV(B.f(["behavior",u,"block","nearest"],t,t))
t.toString
v.scrollIntoView(t)},
$S:0}
A.Ao.prototype={
$1(d){var w
B.c(d)
w=this.a
if(w.c!=null)w.m(new A.An(w))},
$S:6}
A.An.prototype={
$0(){return this.a.e=B.Y(B.c(b.G.document).fullscreenElement)!=null},
$S:0}
A.Am.prototype={
$1(d){B.ap(d)
return null},
$S:18}
A.Av.prototype={
$0(){return this.a.d=!0},
$S:0}
A.Aw.prototype={
$0(){var w=this.a
return w.m(new A.Au(w))},
$S:0}
A.Au.prototype={
$0(){return this.a.e=!0},
$S:0}
A.B_.prototype={
$0(){var w=this,v=w.a
v.w=w.b
v.f=w.c
v.r=w.d},
$S:0}
A.B0.prototype={
$0(){return this.a.Q=!0},
$S:0}
A.AY.prototype={
$0(){var w=this.a
w.x=!0
w.at=!1},
$S:0}
A.AZ.prototype={
$1(d){var w,v,u
B.ap(d)
w=B.c(b.G.console)
v=this.a
u=v.a
u.toString
w.warn("Reproducci\xf3n "+u.d.a+": "+B.m(d))
if(v.c!=null&&B.a7(this.b.paused))v.m(new A.AX(v))
return null},
$S:18}
A.AX.prototype={
$0(){return this.a.at=!0},
$S:0}
A.Ay.prototype={
$0(){return this.a.ay=this.b},
$S:0}
A.AW.prototype={
$0(){var w=this.a
w.Q=!1
w.z=!0},
$S:0}
A.Az.prototype={
$1(d){B.c(d)
if(this.b.c!=null)this.a.a.$1(d)},
$S:1}
A.AL.prototype={
$1(d){var w,v,u,t
B.c(d)
w=this.a
v=w.a
v.toString
u=v.c.c
t=u.w
if(t!=null&&t!==w){t=t.d.gU()
if(t!=null)t.pause()}u.w=w
u.x=v.e
u.dj()
w.m(new A.AK(w))},
$S:1}
A.AK.prototype={
$0(){var w=this.a
w.y=w.x=!0
w.at=!1},
$S:0}
A.AM.prototype={
$1(d){var w
B.c(d)
w=this.a
w.m(new A.AJ(w))
w=w.a
w.toString
w=w.z
if(w!=null)w.$1(!0)},
$S:1}
A.AJ.prototype={
$0(){return this.a.z=!1},
$S:0}
A.AN.prototype={
$1(d){var w
B.c(d)
w=this.a
w.m(new A.AI(w))
w=w.a
w.toString
w=w.z
if(w!=null)w.$1(!1)},
$S:1}
A.AI.prototype={
$0(){return this.a.y=!1},
$S:0}
A.AO.prototype={
$1(d){var w
B.c(d)
w=this.a
w.m(new A.AH(w))
w=w.a
w.toString
w=w.z
if(w!=null)w.$1(!1)},
$S:1}
A.AH.prototype={
$0(){return this.a.z=!0},
$S:0}
A.AP.prototype={
$1(d){var w
B.c(d)
w=this.a
return w.m(new A.AG(w))},
$S:1}
A.AG.prototype={
$0(){return this.a.z=!1},
$S:0}
A.AQ.prototype={
$1(d){var w,v,u
B.c(d)
w=this.a
v=w.d.gU()
if(isFinite(B.b4(v.duration))&&B.b4(v.duration)>0)w.CW=B.b4(v.duration)
u=w.cx
if(u!=null){v.currentTime=w.k6(u)
w.cx=null}w.m(new A.AF())},
$S:1}
A.AF.prototype={
$0(){},
$S:0}
A.AR.prototype={
$1(d){var w,v
B.c(d)
w=this.a
v=B.b4(w.d.gU().duration)
if(isFinite(v)&&v>0)w.m(new A.AE(w,v))},
$S:1}
A.AE.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.AS.prototype={
$1(d){var w,v
B.c(d)
w=this.a
v=w.d.gU()
v.toString
if(!w.as&&B.b4(v.currentTime)>w.ch+0.3)v.currentTime=w.ch},
$S:1}
A.AT.prototype={
$1(d){var w,v,u,t
B.c(d)
w=this.a
v=w.d.gU()
u=B.b4(v.currentTime)
t=!1
if(!B.a7(v.seeking))if(!B.a7(v.paused)){t=w.ch
t=u>t&&u<=t+2}if(t)w.ch=u
w.m(new A.AD(w,u))
t=w.a
t.toString
t=t.y
if(t!=null){w=w.CW
t.$2(u,w==null?0:w)}},
$S:1}
A.AD.prototype={
$0(){return this.a.ay=this.b},
$S:0}
A.AU.prototype={
$1(d){var w,v,u,t,s
B.c(d)
w=this.a
w.m(new A.AC(w))
v=w.a
v.toString
v.c.e.a.p(0,v.d.a)
v=w.a
v.toString
v.c.c.lr(w)
v=w.a
v.toString
v=v.z
if(v!=null)v.$1(!1)
v=w.a
v.toString
v=v.y
if(v!=null){u=w.CW
t=u==null
s=t?w.ay:u
v.$2(s,t?w.ay:u)}w=w.a
w.toString
w=w.x
if(w!=null)w.$0()},
$S:1}
A.AC.prototype={
$0(){var w,v,u=this.a
u.as=!0
u.z=u.y=!1
w=u.CW
v=w==null
u.ch=v?u.ch:w
u.ay=v?u.ay:w},
$S:0}
A.AV.prototype={
$1(d){var w,v,u,t
B.c(d)
w=this.a
v=w.d
u=v.gU()
if((u==null?null:B.Y(u.error))==null)return
u=B.c(b.G.console)
t=w.a
t.toString
u.error("Error de carga "+t.d.a+" (c\xf3digo "+B.X(B.Y(v.gU().error).code)+")")
if(!w.ax){w.ax=!0
w.dH(!0)
return}w.m(new A.AB(w))
w=w.a
w.toString
w=w.z
if(w!=null)w.$1(!1)},
$S:1}
A.AB.prototype={
$0(){var w=this.a
w.Q=!0
w.y=w.z=!1},
$S:0}
A.B1.prototype={
$0(){var w=this.a
w.ax=!0
w.pE()},
$S:0}
A.B6.prototype={
$2(d,e){var w
x.r.a(d)
B.c(e)
w=x.l.b(d)?d:new B.bx(d,B.a2(d).h("bx<1,J>"))
if(J.Ds(w,new A.B5())){e.disconnect()
this.a.hF()}},
$S:54}
A.B5.prototype={
$1(d){return B.a7(B.c(d).isIntersecting)},
$S:21}
A.B3.prototype={
$0(){var w=this.a
w.f=null
w.hF()},
$S:0}
A.B4.prototype={
$0(){return this.a.r=!0},
$S:0}
A.Bg.prototype={
$0(){var w=this.a
if(w.c==null)return
w.m(new A.Bf(w,this.b))
w=this.c
if(w!=null)w.$0()},
$S:0}
A.Bf.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.Ba.prototype={
$0(){var w=this.a
w.r=this.b
w.e=D.co},
$S:0}
A.Bd.prototype={
$0(){var w=this.a
if(w.c==null||w.e!==D.ai)return
if(B.a7(B.c(B.c(b.G.window).matchMedia("(prefers-reduced-motion: reduce)")).matches))return w.q7()
w.m(new A.Bb(w))
w.hN(D.cp,D.d8,new A.Bc(w))},
$S:0}
A.Bb.prototype={
$0(){return this.a.e=D.aV},
$S:0}
A.Bc.prototype={
$0(){var w=this.a
return w.hN(D.Y,D.cZ,w.gnQ())},
$S:0}
A.Be.prototype={
$0(){return this.a.e=D.Y},
$S:0}
A.Bh.prototype={
$0(){return this.a.hT(!0)},
$S:0}
A.BG.prototype={
$0(){return this.a.w=!0},
$S:0}
A.BH.prototype={
$0(){return this.a.r=!0},
$S:0}
A.BK.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
A.BL.prototype={
$1(d){var w
x.P.a(d)
w=this.a
w.x=new C.a5(Date.now(),0,!1)
w.z=""
w.hn()
return null},
$S:24}
A.BM.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
A.BN.prototype={
$0(){this.b.bt()
var w=this.a
if(w.c==null)return
w.m(new A.BI(w))
B.aO(D.d2,new A.BJ(w,this.c))},
$S:0}
A.BI.prototype={
$0(){return this.a.d=null},
$S:0}
A.BJ.prototype={
$0(){var w=this.a
if(w.c!=null&&w.d==null&&!w.e)w.ca(this.b)},
$S:0}
A.BO.prototype={
$1(d){x.p.a(d)
return this.a.hn()},
$S:9}
A.BP.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
A.BQ.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.BR.prototype={
$1(d){},
$S:4}
A.BS.prototype={
$1(d){return x.c6.a(d).a===this.a.a},
$S:56}
A.BT.prototype={
$0(){var w=this.a
w.z=""
w.hn()},
$S:0}
A.BW.prototype={
$0(){var w=A.Eq()
if(w==null)w=E.a.cq(E.c.k($.EU().e0(1e4)),4,"0")
this.a.ca(w)
return null},
$S:0}
A.BX.prototype={
$0(){var w=this.a
return w.m(new A.BV(w))},
$S:0}
A.BV.prototype={
$0(){return this.a.r=!1},
$S:0}
A.BY.prototype={
$0(){this.a.a.r.$0()
var w=b.G
B.c(B.c(w.window).location).assign(C.bp(B.r(B.c(w.document).baseURI),0,null).ec("control").k(0))},
$S:0}
A.BZ.prototype={
$0(){var w=this.a
return w.m(new A.BU(w))},
$S:0}
A.BU.prototype={
$0(){return this.a.w=!1},
$S:0}
A.Aa.prototype={
$0(){var w=this.a,v=w.d.gU()
if(v!=null)v.showModal()
if(w.c!=null)w.m(new A.A9(w))},
$S:2}
A.A9.prototype={
$0(){return this.a.e=!0},
$S:0}
A.A7.prototype={
$1(d){B.c(d)
return this.a.x.$0()},
$S:1}
A.A8.prototype={
$0(){var w=this.a.d.gU()
return w==null?null:w.close()},
$S:0}
A.Ae.prototype={
$0(){var w=this.a,v=w.d.gU()
if(v!=null)v.showModal()
if(w.c!=null)w.m(new A.Ad(w))},
$S:2}
A.Ad.prototype={
$0(){return this.a.e=!0},
$S:0}
A.Ab.prototype={
$1(d){B.c(d)
return this.a.a.e3()},
$S:1}
A.Ac.prototype={
$0(){var w=this.a.d.gU()
return w==null?null:w.close()},
$S:0}
A.x5.prototype={
$0(){var w=this.a.d.gU()
return w==null?null:w.focus({preventScroll:!0})},
$S:0}
A.x2.prototype={
$0(){},
$S:0}
A.wY.prototype={
$0(){return this.a.cD(D.bg)},
$S:0}
A.wZ.prototype={
$0(){return this.a.cD(D.a5)},
$S:0}
A.x_.prototype={
$0(){return this.a.cD(D.bi)},
$S:0}
A.x0.prototype={
$0(){return this.a.cD(D.a5)},
$S:0}
A.x1.prototype={
$0(){return this.a.cD(D.a5)},
$S:0}
A.x3.prototype={
$1(d){return x.K.a(d) instanceof A.ew},
$S:z+1}
A.x4.prototype={
$0(){return this.a.cD(D.bh)},
$S:0}
A.C0.prototype={
$0(){var w=this.a.d.gU()
return w==null?null:w.focus({preventScroll:!0})},
$S:0}
A.C_.prototype={
$0(){return this.a.e=!0},
$S:0}
A.C1.prototype={
$0(){var w=this.a.d.gU()
return w==null?null:w.focus({preventScroll:!0})},
$S:0}
A.x6.prototype={
$1(d){return E.a.ac(B.r(d))},
$S:20}
A.x7.prototype={
$1(d){return B.r(d).length!==0},
$S:11}
A.CJ.prototype={
$1(d){return x.K.a(d) instanceof A.ev},
$S:z+1}
A.CK.prototype={
$1(d){return x.K.a(d) instanceof A.dT},
$S:z+1}
A.CL.prototype={
$1(d){return x.K.a(d) instanceof A.dT},
$S:z+1}
A.t5.prototype={
$1(d){B.c(d)
return this.a.e.$0()},
$S:1}
A.pw.prototype={
$1(d){return x._.a(d).a},
$S:z+10}
A.pt.prototype={
$1(d){return x.j.b(d)&&J.pf(d,new A.ps())},
$S:14}
A.ps.prototype={
$1(d){return typeof d=="string"},
$S:14}
A.pu.prototype={
$1(d){var w=x.N
return B.eS(J.pe(x.j.a(d),w),w)},
$S:60}
A.pv.prototype={
$1(d){return x.h.a(d)},
$S:61}
A.px.prototype={
$1(d){return x.B.a(d).c},
$S:z+11}
A.Do.prototype={
$3(d,e,f){var w,v=this.a.a.i(0,d)
if(v==null)E.b.p(this.b,f+" : \xab "+d+" \xbb absent du manifeste")
else{w=v.c
if(w!==e)E.b.p(this.b,f+" : \xab "+d+" \xbb est de type "+w.b+", "+e.b+" attendu")}},
$S:z+12}
A.rE.prototype={
$1(d){return typeof d=="string"},
$S:14}
A.zk.prototype={
$0(){var w,v,u,t
for(w=b.G,v=x.r,u=0;u<3;++u){t=D.fZ[u]
C.bS(B.c(B.c(B.c(w.document).fonts).load(t)),v).k_()}},
$S:0}
A.zu.prototype={
$0(){var w=this.a
w.f=D.ak
w.y=!1},
$S:0}
A.zv.prototype={
$0(){var w=this.a
w.f=D.b_
w.y=!0},
$S:0}
A.zq.prototype={
$0(){return this.a.w=!0},
$S:0}
A.zA.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1;++w.x
w.f=D.aZ
w.at=null
w.Q=w.z=!1
w.ax=1},
$S:0}
A.zl.prototype={
$0(){return this.a.a=!0},
$S:62}
A.zm.prototype={
$0(){return this.a.f=D.ak},
$S:0}
A.zn.prototype={
$0(){var w=this.a
w.at=this.b
w.w=!1
w.f=D.N},
$S:0}
A.zo.prototype={
$0(){var w=this.a
w.f=D.b_
w.w=w.y=!1},
$S:0}
A.zB.prototype={
$1(d){return this.a.a=A.mk(this.b.d,d)},
$S:z+17}
A.zh.prototype={
$1(d){return x.K.a(d).gb4()},
$S:z+3}
A.zi.prototype={
$0(){return this.a.z=!0},
$S:0}
A.zj.prototype={
$0(){return this.a.hA(1,D.t)},
$S:0}
A.zy.prototype={
$1(d){var w=this.a
if(w.c!=null)w.m(new A.zx())},
$S:16}
A.zx.prototype={
$0(){},
$S:0}
A.zz.prototype={
$0(){var w=this,v=w.a,u=v.f
if(u===D.x)u=D.aM
else if(u!==D.t)u=D.F
else u=w.b>=v.ax?D.aL:D.aM
v.ay=u
v.f=w.c
v.ax=w.b
v.Q=!1},
$S:0}
A.zD.prototype={
$0(){var w,v,u=this,t=u.a
if(t.c==null||t.ax!==u.b||t.f!==D.t)return
t=t.at.b
w=u.c
v=u.b
if(!(v>=0&&v<w.length))return B.d(w,v)
v=w[v].r
w=B.a2(v)
C.lX(t.e6(new B.cA(v,w.h("l<b>(1)").a(new A.zC()),w.h("cA<1,b>"))),x.H)},
$S:0}
A.zC.prototype={
$1(d){return x.K.a(d).gb4()},
$S:z+3}
A.zE.prototype={
$0(){return this.a.f=D.P},
$S:0}
A.zd.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.ze.prototype={
$1(d){var w=this.a
if(w.c!=null)w.m(new A.zc())},
$S:16}
A.zc.prototype={
$0(){},
$S:0}
A.zf.prototype={
$0(){var w=this.a
w.ay=w.f===D.t?D.aL:D.F
w.f=D.x
w.Q=!1},
$S:0}
A.zr.prototype={
$0(){var w=this.a
w.f=D.O
w.Q=!1},
$S:0}
A.zG.prototype={
$1(d){var w=this.a
if(w.c!=null)w.m(new A.zF())},
$S:16}
A.zF.prototype={
$0(){},
$S:0}
A.zH.prototype={
$0(){var w=this.a
w.ay=D.aM
w.f=D.x
w.Q=!1},
$S:0}
A.zg.prototype={
$0(){var w=this.a
w.Q=!1;++w.as},
$S:0}
A.zt.prototype={
$0(){var w=this.a
return w.m(new A.zs(w))},
$S:0}
A.zs.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.zw.prototype={
$0(){var w=this.a
w.ay=D.aL
w.f=D.x
w.Q=!1},
$S:0}
A.zp.prototype={
$0(){return this.a.f=D.P},
$S:0}
A.zI.prototype={
$0(){var w=this.a
w.z=!1
w.ax=1
w.f=D.N},
$S:0}
A.zM.prototype={
$0(){return this.a.ox(this.b)},
$S:63}
A.zO.prototype={
$0(){var w=this.a.goU()
return w==null?null:w.lR()},
$S:0}
A.zN.prototype={
$1(d){var w=this.a,v=w.f
if(v===D.t||v===D.x||v===D.O)w.cI(d)},
$S:64}
A.zP.prototype={
$0(){var w=this.a
return w.cI(w.ax-1)},
$S:0}
A.zQ.prototype={
$0(){var w=this.a
return w.m(new A.zL(w))},
$S:0}
A.zL.prototype={
$0(){return this.a.Q=!0},
$S:0}
A.zR.prototype={
$0(){return this.a.cI(this.b.a.a.c.length)},
$S:0}
A.zS.prototype={
$0(){var w=this.a
return w.m(new A.zK(w))},
$S:0}
A.zK.prototype={
$0(){return this.a.Q=!0},
$S:0}
A.zT.prototype={
$0(){var w=this.a
return w.m(new A.zJ(w))},
$S:0}
A.zJ.prototype={
$0(){return this.a.Q=!0},
$S:0}
A.pQ.prototype={
$1(d){var w=A.JW(x.P.a(d))
this.a.$1(w)
return w},
$S:z+18}
A.rP.prototype={
$0(){return this.a.e=null},
$S:2}
A.rR.prototype={
$0(){return this.a.d.G(0,this.b)},
$S:65}
A.rQ.prototype={
$0(){return this.a.e=null},
$S:2}
A.pV.prototype={
$1(d){B.ap(d)
B.c(b.G.console).warn("M\xfasica de fondo: "+B.m(d))
return null},
$S:18}
A.pW.prototype={
$0(){var w=this.a
if(!(w.a&&!w.r&&w.x!==D.a_))this.b.pause()},
$S:0}
A.pX.prototype={
$1(d){var w,v,u,t=this
x.p.a(d)
w=t.a
v=t.c
u=t.e
t.b.volume=E.e.bu(v+(t.d-v)*(++w.a/u),0,1)
if(w.a>=u)d.E()},
$S:9};(function installTearOffs(){var w=a._instance_0u,v=a._static_0,u=a._instance_2u,t=a._instance_1u,s=a.installInstanceTearOff,r=a._static_1
w(A.k_.prototype,"gmW","mX",0)
w(A.k5.prototype,"gnO","jF",0)
w(A.kb.prototype,"gnp","nq",0)
v(A,"NN","JF",0)
var q
w(q=A.kg.prototype,"gji","mK",0)
w(q,"gmN","ev",2)
w(A.k0.prototype,"gjk","mO",0)
u(q=A.ko.prototype,"gmS","mT",5)
w(q,"gp0","p5",0)
w(A.kt.prototype,"gpk","pl",0)
w(A.kx.prototype,"gpA","pB",0)
w(q=A.ky.prototype,"gkv","eZ",0)
w(q,"gmU","mV",0)
w(q,"gpG","pH",0)
t(q,"gna","nb",6)
w(q,"gpi","pj",0)
w(A.kz.prototype,"gp9","pa",0)
s(q=A.kD.prototype,"gq3",0,0,null,["$1$relectura","$0"],["hT","q4"],7,0,0)
w(q,"gq5","q6",0)
t(q,"gmP","mQ",8)
w(q,"gnQ","jG",0)
w(q=A.kT.prototype,"gmH","jf",0)
t(q,"gpe","pf",9)
w(A.kU.prototype,"gqg","qh",0)
r(A,"O2","Ka",4)
r(A,"O1","K9",4)
r(A,"Nh","Jw",20)
r(A,"Nf","J6",21)
r(A,"Ng","Jb",22)
r(A,"NR","J9",23)
r(A,"O_","K0",24)
w(q=A.ki.prototype,"goQ","cL",2)
u(q,"goP","dC",13)
t(q,"gkw","pT",14)
s(q,"gnc",0,0,null,["$1$salida","$0"],["c6","jn"],15,0,0)
w(q,"gmF","mG",0)
s(q,"goE",0,1,null,["$2$etapa","$1"],["hA","cI"],16,0,0)
w(q,"gq_","q0",0)
w(q,"gjd","je",0)
w(q,"gnX","nY",0)
w(q,"gqi","qj",0)
w(q,"gjg","mI",0)
w(q,"gni","nj",0)
w(q,"gqk","ql",0)
t(q=A.mj.prototype,"gpr","cO",19)
w(q,"goN","oO",0)
r(A,"O0","K1",25)
w(A.lF.prototype,"gqE","qF",0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(A.jk,B.l)
v(B.o,[A.jl,A.z6,A.lE,A.mf,A.hB,A.bU,A.rO,A.ax,A.je,A.dV,A.uz,A.lD,A.rx,A.E9,A.vd,A.vf,A.ve,A.lN,A.bi,A.rF,A.t1,A.ex,A.py,A.dr,A.eU,A.iy,A.q1,A.pU,A.pP,A.mj,A.eV,A.rX,A.tj,A.qf,A.lF])
v(C.E,[A.li,A.nA,A.lG,A.ke,A.o_,A.nZ,A.nL,A.me,A.o0,A.le,A.mt,A.ft,A.jV,A.op,A.kf,A.nE,A.mA,A.nD,A.nU,A.oz,A.oR,A.oZ,A.p6,A.oL,A.oK,A.l_])
v(B.ce,[A.ph,A.x8,A.xl,A.xk,A.xU,A.xV,A.xX,A.yf,A.yg,A.ye,A.yd,A.yi,A.yh,A.yX,A.yU,A.yV,A.yW,A.z1,A.z2,A.z4,A.z3,A.z0,A.z_,A.yZ,A.xo,A.A3,A.A1,A.A5,A.An,A.Av,A.Aw,A.Au,A.B_,A.B0,A.AY,A.AX,A.Ay,A.AW,A.AK,A.AJ,A.AI,A.AH,A.AG,A.AF,A.AE,A.AD,A.AC,A.AB,A.B1,A.B3,A.B4,A.Bg,A.Bf,A.Ba,A.Bd,A.Bb,A.Bc,A.Be,A.Bh,A.BG,A.BH,A.BK,A.BM,A.BN,A.BI,A.BJ,A.BP,A.BQ,A.BT,A.BW,A.BX,A.BV,A.BY,A.BZ,A.BU,A.Aa,A.A9,A.A8,A.Ae,A.Ad,A.Ac,A.x5,A.x2,A.wY,A.wZ,A.x_,A.x0,A.x1,A.x4,A.C0,A.C_,A.C1,A.zk,A.zu,A.zv,A.zq,A.zA,A.zl,A.zm,A.zn,A.zo,A.zi,A.zj,A.zx,A.zz,A.zD,A.zE,A.zd,A.zc,A.zf,A.zr,A.zF,A.zH,A.zg,A.zt,A.zs,A.zw,A.zp,A.zI,A.zM,A.zO,A.zP,A.zQ,A.zL,A.zR,A.zS,A.zK,A.zT,A.zJ,A.rP,A.rR,A.rQ,A.pW])
v(C.ah,[A.h6,A.h9,A.e0,A.cC,A.hh,A.hk,A.hX,A.ha,A.hv,A.eZ,A.hA,A.cG,A.aY,A.hG,A.fj,A.i0,A.i1,A.h5,A.hM,A.hN,A.dn])
v(C.O,[A.nG,A.k_,A.k5,A.kb,A.o2,A.kg,A.o3,A.k0,A.ko,A.kt,A.kx,A.ky,A.kz,A.kD,A.kT,A.o9,A.oa,A.nC,A.kU,A.ou,A.ki])
v(B.aT,[A.x9,A.xm,A.xn,A.xZ,A.xW,A.xY,A.yj,A.yk,A.yT,A.rs,A.rt,A.yY,A.xp,A.A6,A.A2,A.Ao,A.Am,A.AZ,A.Az,A.AL,A.AM,A.AN,A.AO,A.AP,A.AQ,A.AR,A.AS,A.AT,A.AU,A.AV,A.B5,A.BL,A.BO,A.BR,A.BS,A.A7,A.Ab,A.x3,A.x6,A.x7,A.CJ,A.CK,A.CL,A.t5,A.pw,A.pt,A.ps,A.pu,A.pv,A.px,A.Do,A.rE,A.zB,A.zh,A.zy,A.zC,A.ze,A.zG,A.zN,A.pQ,A.pV,A.pX])
v(B.df,[A.A4,A.B6])
v(B.cO,[A.ef,A.jn,A.ix,A.eE,A.fi,A.cp,A.mi])
v(A.hB,[A.jv,A.jw,A.hC])
v(A.ax,[A.ew,A.fU,A.fS,A.ev,A.fY,A.dT,A.h0,A.fR,A.h_,A.fZ,A.h1,A.h2,A.fN,A.fW,A.fP,A.fO,A.fV,A.fQ,A.fX,A.fT])
v(A.je,[A.jd,A.ml])
w(A.cW,B.q)
w(A.nV,B.eW)})()
B.cR(b.typeUniverse,JSON.parse('{"jk":{"l":["1"],"l.E":"1"},"jl":{"ab":["1"]},"li":{"E":[],"q":[]},"h6":{"ah":[],"q":[]},"nG":{"O":["h6"],"O.T":"h6"},"nA":{"E":[],"q":[]},"h9":{"ah":[],"q":[]},"k_":{"O":["h9"],"O.T":"h9"},"lG":{"E":[],"q":[]},"e0":{"ah":[],"q":[]},"k5":{"O":["e0"],"O.T":"e0"},"ke":{"E":[],"q":[]},"cC":{"ah":[],"q":[]},"kb":{"O":["cC"],"O.T":"cC"},"hh":{"ah":[],"q":[]},"o2":{"O":["hh"],"O.T":"hh"},"hk":{"ah":[],"q":[]},"hX":{"ah":[],"q":[]},"kg":{"O":["hk"],"O.T":"hk"},"o3":{"O":["hX"],"O.T":"hX"},"o_":{"E":[],"q":[]},"nZ":{"E":[],"q":[]},"nL":{"E":[],"q":[]},"me":{"E":[],"q":[]},"ha":{"ah":[],"q":[]},"k0":{"O":["ha"],"O.T":"ha"},"o0":{"E":[],"q":[]},"hv":{"ah":[],"q":[]},"ko":{"O":["hv"],"O.T":"hv"},"eZ":{"ah":[],"q":[]},"kt":{"O":["eZ"],"O.T":"eZ"},"le":{"E":[],"q":[]},"mt":{"E":[],"q":[]},"hA":{"ah":[],"q":[]},"kx":{"O":["hA"],"O.T":"hA"},"cG":{"ah":[],"q":[]},"ky":{"O":["cG"],"JX":[],"O.T":"cG"},"ft":{"E":[],"q":[]},"aY":{"ah":[],"q":[]},"kz":{"O":["aY"],"O.T":"aY"},"hG":{"ah":[],"q":[]},"kD":{"O":["hG"],"O.T":"hG"},"jV":{"E":[],"q":[]},"fj":{"ah":[],"q":[]},"i0":{"ah":[],"q":[]},"i1":{"ah":[],"q":[]},"kT":{"O":["fj"],"O.T":"fj"},"o9":{"O":["i0"],"O.T":"i0"},"oa":{"O":["i1"],"O.T":"i1"},"op":{"E":[],"q":[]},"h5":{"ah":[],"q":[]},"nC":{"O":["h5"],"O.T":"h5"},"hM":{"ah":[],"q":[]},"kU":{"O":["hM"],"O.T":"hM"},"kf":{"E":[],"q":[]},"hN":{"ah":[],"q":[]},"ou":{"O":["hN"],"O.T":"hN"},"nE":{"E":[],"q":[]},"mA":{"E":[],"q":[]},"jv":{"hB":[]},"jw":{"hB":[]},"hC":{"hB":[]},"ew":{"ax":[]},"fU":{"ax":[]},"fS":{"ax":[]},"ev":{"ax":[]},"fY":{"ax":[]},"dT":{"ax":[]},"h0":{"ax":[]},"fR":{"ax":[]},"h_":{"ax":[]},"fZ":{"ax":[]},"h1":{"ax":[]},"h2":{"ax":[]},"fN":{"ax":[]},"fW":{"ax":[]},"fP":{"ax":[]},"jd":{"je":[]},"ml":{"je":[]},"fO":{"ax":[]},"fV":{"ax":[]},"fQ":{"ax":[]},"fX":{"ax":[]},"fT":{"ax":[]},"lN":{"a8":[]},"dn":{"ah":[],"q":[]},"ki":{"O":["dn"],"O.T":"dn"},"nD":{"E":[],"q":[]},"nU":{"E":[],"q":[]},"oz":{"E":[],"q":[]},"oR":{"E":[],"q":[]},"oZ":{"E":[],"q":[]},"p6":{"E":[],"q":[]},"oL":{"E":[],"q":[]},"oK":{"E":[],"q":[]},"l_":{"E":[],"q":[]},"cW":{"q":[]},"nV":{"bM":[],"T":[],"br":[]}}'))
var y={p:".encabezado-navegacion button:not([aria-haspopup])",b:"Usa un tel\xe9fono como control remoto para pasar las p\xe1ginas.",l:"boton boton--pleno boton--grande capitulo-boton"}
var x=(function rtii(){var w=B.a_
return{c:w("iy"),K:w("ax"),t:w("ex"),B:w("dV"),w:w("eE"),e:w("lD"),n:w("lE"),d:w("af"),Q:w("T"),F:w("aH"),_:w("bU"),E:w("cW"),Z:w("bV"),b:w("I<b>"),L:w("I<u<b,b>?>"),x:w("I<~>"),k:w("l<b>"),I:w("B<ex>"),i:w("B<q>"),D:w("B<I<o>>"),b2:w("B<I<b?>>"),R:w("B<eO<J>>"),aE:w("B<J>"),J:w("B<u<b,o>>"),d1:w("B<+(h,b)>"),A:w("B<+numero,titulo(h,b)>"),Y:w("B<+elemento,principal,texto(J,A,b)>"),db:w("B<+(C,C,C)>"),bA:w("B<+accion,actual,texto(~(),A,b)>"),s:w("B<b>"),cw:w("B<C>"),r:w("B<o?>"),u:w("B<~()>"),m:w("J"),g:w("by"),U:w("b1<J>"),y:w("p<eO<J>>"),l:w("p<J>"),h:w("p<b>"),j:w("p<@>"),co:w("dr"),P:w("u<b,@>"),f:w("u<@,@>"),aZ:w("am<b,h>"),cp:w("am<+(h,b),b>"),G:w("eU"),q:w("eV"),bR:w("jk<b>"),a:w("a4"),C:w("o"),aT:w("+caduca,url(a5,b)"),ca:w("+src,srcset(b,b)"),o:w("+(C,C)"),bg:w("+(h,b)"),c6:w("+numero,titulo(h,b)"),W:w("+elemento,principal,texto(J,A,b)"),c7:w("+(C,C,C)"),b0:w("+accion,actual,texto(~(),A,b)"),cm:w("E5"),N:w("b"),bJ:w("b(+(h,b))"),p:w("eb"),O:w("aj<b>"),bT:w("fj"),cB:w("A"),V:w("C"),z:w("@"),S:w("h"),bv:w("h(b)"),a1:w("u<b,b>?"),X:w("o?"),T:w("b?"),bp:w("~()?"),cr:w("~(dr)?"),H:w("~"),M:w("~()"),v:w("~(J)"),a5:w("~(u<b,@>)")}})();(function constants(){var w=a.makeConstList
D.ao=new A.ix(0,"normal")
D.b2=new A.ix(1,"reducida")
D.a_=new A.ix(2,"suspendida")
D.ba=new A.jv()
D.bb=new A.jw()
D.bg=new A.eE(0,"narracionCompleta")
D.bh=new A.eE(1,"presentacionCompleta")
D.a5=new A.eE(2,"videoCompleto")
D.bi=new A.eE(3,"mediaCompleto")
D.cU=new B.af(1e6)
D.cV=new B.af(11e5)
D.cW=new B.af(12e4)
D.cX=new B.af(14e5)
D.cY=new B.af(15e5)
D.cZ=new B.af(165e4)
D.bk=new B.af(25e5)
D.d1=new B.af(26e5)
D.d2=new B.af(3e6)
D.d3=new B.af(33e3)
D.d4=new B.af(35e4)
D.d6=new B.af(45e6)
D.d7=new B.af(5e4)
D.d8=new B.af(55e4)
D.aD=new B.af(7e5)
D.da=new B.af(75e4)
D.hr=w([],x.i)
D.a6=new A.cW(D.hr,null)
D.k8=new C.aj("instalar",x.O)
D.du=new A.hk(D.k8)
D.j4=new B.ac(88,33.5)
D.j3=new B.ac(68,32)
D.j8=new B.ac(48,29.7)
D.j5=new B.ac(28,26.5)
D.fj=w([D.j4,D.j3,D.j8,D.j5],B.a_("B<+(C,C)>"))
D.fZ=w(['500 1em "Cormorant Garamond"','italic 500 1em "Cormorant Garamond"','italic 400 1em "Lora"'],x.s)
D.hp=w([],B.a_("B<eV>"))
D.hq=w([],x.A)
D.hT=w(["contratapa","corte","cabeza","pie","lomo"],x.s)
D.bL=w(["wheel","touchmove","keydown"],x.s)
D.aJ=new A.me(null)
D.iq=new A.mf(1,!0)
D.ir=new A.mi("eager",0,"eager")
D.is=new A.mi("lazy",1,"lazy")
D.F=new A.jn(0,"inicio")
D.aL=new A.jn(1,"adelante")
D.aM=new A.jn(2,"atras")
D.iy=new M.mC("auto",2,"auto")
D.cb=new C.bL("rama--rapida capitulo-fin-rama",null)
D.iG=new C.bL("rama--rapida contraportada-rama",null)
D.cd=new C.bL("rama--rapida capitulo-rama",null)
D.iI=new C.bL("portada-rama",null)
D.iJ=new C.bL("rama--rapida transicion-rama",null)
D.iK=new C.bL("portada-interior-rama",null)
D.iv={ArrowDown:0,ArrowUp:1,PageDown:2,PageUp:3,Home:4,End:5," ":6}
D.jC=new C.iR(D.iv,7,B.a_("iR<b>"))
D.C=new A.fi(0,"foto")
D.G=new A.fi(1,"audio")
D.v=new A.fi(2,"video")
D.k_=new C.aj("sin-mensajes",x.O)
D.k2=new C.aj("contraportada",x.O)
D.k4=new C.aj("escribir",x.O)
D.k5=new C.aj("fin",x.O)
D.k9=new C.aj("mensajes",x.O)
D.kc=new C.aj("pantalla",x.O)
D.ke=new C.aj("velada",x.O)
D.cn=new A.nA(null)
D.kg=new A.jV("sobre-brin sobre-brin--derecha",null)
D.kh=new A.jV("sobre-brin sobre-brin--izquierda",null)
D.ki=new A.nD(null)
D.kj=new A.nL(null)
D.aU=new A.ef(0,"cerrado")
D.co=new A.ef(1,"abriendo")
D.ai=new A.ef(2,"abierto")
D.aV=new A.ef(3,"plegando")
D.cp=new A.ef(4,"cerrando")
D.Y=new A.ef(5,"leido")
D.ak=new A.cp(0,"cargando")
D.aZ=new A.cp(1,"acceso")
D.b_=new A.cp(2,"error")
D.N=new A.cp(3,"portada")
D.t=new A.cp(4,"abierto")
D.x=new A.cp(5,"mensajes")
D.O=new A.cp(6,"escribir")
D.P=new A.cp(7,"contraportada")
D.kE=new A.nZ(null)
D.kF=new A.o_(null)
D.cv=new A.ft("M8 5v14l11-7z",null)
D.kG=new A.kf("M12 20.3s-7.4-4.5-7.4-10.1A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.4 2.6c0 5.6-7.4 10.1-7.4 10.1z",null)
D.kH=new A.ft("M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z",null)
D.kI=new A.ke("M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z",null)
D.kJ=new A.kf("M3.5 5.5h17v11h-17zM9 20h6M12 16.5V20",null)
D.kK=new A.ft("M4 9V4h5v2H6v3zm10-5h6v5h-2V6h-4zM4 15h2v3h3v2H4zm14 3v-3h2v5h-5v-2z",null)
D.kL=new A.ft("M7 5h4v14H7zM13 5h4v14h-4z",null)
D.kM=new A.ke("M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z",null)
D.cw=new A.op(null)})();(function staticFields(){$.rq=null
$.DP=!1
$.FJ=!1
$.DQ=B.dq(x.M)})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"ON","EU",()=>{var u=new A.z6(new DataView(new ArrayBuffer(B.M4(8))))
u.mC()
return u})
w($,"Or","Ic",()=>new A.ph().$0())
v($,"Gb","In",()=>G.DF(0,1,1))})()};
(a=>{a["1719ZUeLEE9AGjrtwVNSR5GcK80="]=a.current})($__dart_deferred_initializers__);
//# sourceMappingURL=main.client.dart.js_11.part.js.map
