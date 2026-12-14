import{S as ga,M as le,a as Ao,b as xe,B as Do,P as Ya,C as to,c as va,T as Qa,L as Ka,G as ye,d as Ve,e as Q,F as re,f as nt,g as $a,D as Pe,I as xa,h as Ue,i as _e,R as Re,j as Be,k as Ma,V as se,l as ba,m as St,n as dt,o as Ct,E as xt,p as Ie,q as ve,A as ut,r as oo,s as so,t as H,u as Ja,v as en,w as ao,x as ko,W as Mt,H as bt,U as kt,y as wt,O as ro,z as Et,J as io,K as Po,N as wa,Q as tn,X as ya,Y as Sa,Z as Fo,_ as on,$ as an,a0 as nn,a1 as sn,a2 as rn,a3 as cn,a4 as ln,a5 as fn,a6 as hn,a7 as dn,a8 as un,a9 as pn,aa as mn,ab as gn,ac as vn,ad as xn,ae as Mn,af as bn,ag as wn,ah as yn,ai as Je,aj as Sn,ak as Cn,al as kn,am as Pn,an as _n,ao as na,ap as Ot,aq as zn,ar as Tn,as as In}from"./index-3p1kP9tI.js";function Rn(n){const e=new ga,a=new le(new Ao(16,48,24),new xe({side:Do,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(a);const t=new Ya(n),o=t.fromScene(e,.02,.1,35);return t.dispose(),a.geometry.dispose(),a.material.dispose(),o.texture}function An(){const n=document.createElement("canvas");n.width=n.height=256;const e=n.getContext("2d"),a=e.createRadialGradient(126,130,14,128,128,123);a.addColorStop(0,"#fffbeb"),a.addColorStop(.56,"#f3edde"),a.addColorStop(.86,"#747061"),a.addColorStop(1,"#000"),e.fillStyle=a,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[t,o,s]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(t,o),e.rotate(s),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let r=1;r<17;r++){const l=r/17;for(const i of[-1,1]){const h=i*(.28+.72*Math.sin(l*Math.PI))*(22+8*Math.sin(r*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*l+6,22*l*l+h*.55,Math.abs(h)*.76,3.4,i*.87,0,2*Math.PI),e.fill()}}e.restore()}return new to(n)}function Dn(n){const e=An();function a(s,r,l,i,h){const c=new va(s,r,22,h,.75,1.4);return c.position.set(...l),c.target.position.set(...i),c.map=e,n.add(c,c.target),c}const t=a("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),o=a("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return s=>{t.target.position.x=2.3+.2*Math.sin(.42*s),t.target.position.z=1+.09*Math.sin(.67*s+.5),o.target.position.x=-4.55+.09*Math.sin(.33*s+.8)}}const co=new Ka,zt=new Qa(co);let Eo=!1,Ca=!1,_o;co.onStart=()=>{Eo=!0};co.onError=()=>{Ca=!0};co.onLoad=()=>{Eo=!1,_o?.(),_o=void 0};function Fn(){return new Promise((n,e)=>{const a=()=>Ca?e(new Error("A finale texture could not load")):n();Eo?_o=a:a()})}const En="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",Bn="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",ka={value:0};function Pa(n,e,a){const t=zt.load(n);t.colorSpace=nt,t.anisotropy=4;const o=new $a({map:t,color:e,alphaTest:.31,side:Pe,vertexColors:a});return o.onBeforeCompile=s=>{s.uniforms.windTime=ka,s.vertexShader=`uniform float windTime;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},o}const Nn=Pa(En,"#eff4df",!0),Ln=Pa(Bn,"#859fb4",!1);function Un(){const n=new ye;for(let e=0;e<2;e++){const a=new Ve(6,9.6,1,3);a.translate(0,4.8,0),a.rotateY(e*Math.PI/2);const t=new le(a,Ln);n.add(t)}return n}function So(n,e,a,t,o,s,r,l){const i=new Ve(1,1,6,9),h=i.attributes.position,c=i.attributes.uv,f=[],g=new Q("#305f62"),S=new Q(l);for(let M=0;M<h.count;M++){const m=c.getX(M)*2-1,d=c.getY(M),v=m*o+Math.sin(d*Math.PI*.91)*r,w=t*(.25*Math.sin(Math.PI*d)-s*d+.24*d*d*d*d);h.setXYZ(M,v,w+(1-m*m)*t*.18*Math.sin(d*Math.PI)-m*m*o*.45,d*t);const C=g.clone().lerp(S,.24+.76*d);f.push(C.r,C.g,C.b)}i.setAttribute("color",new re(f,3)),i.computeVertexNormals();const b=new le(i,Nn);return b.position.set(.08*Math.sin(a*.62),a,.055*Math.cos(a*.91)),b.rotation.y=e,n.add(b),b}const Wn="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",_a="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",Bo=zt.load(_a);Bo.colorSpace=nt;Bo.anisotropy=8;const No=zt.load(Wn);No.colorSpace=nt;No.anisotropy=4;const jn=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),Vn=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),Gn=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),On=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),Xn=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),qn=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function za(n,e,a=!1){const t=a?"ground":e==="#b67441"?"planks":On.has(e)?"deck":Xn.has(e)?"streamStone":Vn.has(e)?"masonry":jn.has(e)?"stone":Gn.has(e)?"wood":qn.has(e)?"moss":null;return t&&(t==="streamStone"&&(n.flatShading=!1),n.customProgramCacheKey=()=>t,n.onBeforeCompile=o=>{o.uniforms.tileAtlas={value:No},o.uniforms.paintedSurface={value:Bo},o.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
    vec4 artP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      artP=instanceMatrix*artP;
    #endif
    pigmentPosition=(modelMatrix*artP).xyz; pigmentNormal=normalize(mat3(modelMatrix)*objectNormal);`),o.fragmentShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal; uniform sampler2D tileAtlas;uniform sampler2D paintedSurface;
`+o.fragmentShader,a&&(o.vertexShader=`attribute float campWear,gravel; varying float wornSoil,bankGravel;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wornSoil=campWear;bankGravel=gravel;`),o.fragmentShader=`varying float wornSoil,bankGravel;
`+o.fragmentShader);const s=t==="deck"?`
      vec3 p=pigmentPosition;
      float row=floor(p.z/.19+.5);
      vec2 q=vec2(p.x*.70+sin(row*4.1)*.31,p.z*.89+cos(row*.98)*.28);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 wood=texture2D(paintedSurface,vec2(.506+.487*f.x,.008+.984*f.y)).rgb;
      vec3 woodTint=mix(vec3(.69,.66,.61),diffuseColor.rgb*2.3, .40);
      diffuseColor.rgb=woodTint*wood*1.56;
    `:t==="streamStone"?`
      vec3 p=pigmentPosition,n=normalize(pigmentNormal);
      vec3 weights=pow(abs(n),vec3(3.));weights/=max(.001,dot(weights,vec3(1.)));
      vec3 q=p*.81;vec3 f=mix(fract(q),1.-fract(q),mod(floor(q),2.))*.982+.009;
      vec3 st=texture2D(paintedSurface,f.yz*vec2(.49,1.)).rgb*weights.x
             +texture2D(paintedSurface,f.xz*vec2(.49,1.)).rgb*weights.y
             +texture2D(paintedSurface,f.xy*vec2(.49,1.)).rgb*weights.z;
      float grain=dot(st,vec3(.29,.58,.13));
      float damp=1.-smoothstep(-.10,.27,p.y+.09*sin(p.x*4.7+p.z*2.));
      float spray=1.-smoothstep(.30,1.48,length(p.xz-vec2(-4.42,-2.95)));
      float wetRock=max(damp,spray*.93);
      vec3 plants=texture2D(tileAtlas,f.xz*.48+.009).rgb;
      float mossCover=smoothstep(.31,.64,n.y+plants.g*.67+sin(p.x*4.1+p.z*2.8)*.19)*(.86-wetRock*.57);
      vec3 mineral=mix(st*1.22,st*diffuseColor.rgb*3.1,.34);
      diffuseColor.rgb=mix(mineral*mix(vec3(1.),vec3(.54,.69,.83),wetRock),plants*vec3(.78,1.16,.69),mossCover);
    `:t==="masonry"?`
      vec3 p=pigmentPosition,n=abs(normalize(pigmentNormal));
      vec2 face=n.z>max(n.x,n.y)?p.xy:(n.y>n.x?p.xz:p.zy);
      vec2 q=face*.67;vec2 repeat=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 cut=texture2D(paintedSurface,vec2(.008+.478*repeat.x,.008+.984*repeat.y)).rgb;
      float grit=dot(cut,vec3(.28,.57,.15));
      diffuseColor.rgb*=.66+1.68*grit;
      float oxidized=smoothstep(.19,.48,grit+.08*sin(11.*p.y+2.*p.x))*(1.-smoothstep(.10,.83,p.y))*.50;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.13,.067),oxidized);
    `:t==="planks"?`
      // Longitudinal strips of varnished cedar follow the interior from stem to stem.
      vec3 p=pigmentPosition;
      float across=p.x+.70*p.y*sign(p.x);
      float plank=across*9.;
      float boundary=smoothstep(.007,.061,min(fract(plank),1.-fract(plank)));
      float drift=.80*sin(p.z*2.1+across*7.)+.18*sin(p.z*5.4);
      float grain=sin(across*240.+drift*3.3)+.46*sin(across*390.+p.z*2.2);
      diffuseColor.rgb*=(.81+.08*sin(floor(plank)*12.3)+.055*grain)*mix(.66,1.,boundary);
    `:t==="ground"?`
      vec2 q=pigmentPosition.xz*.46;vec2 uv=mix(fract(q),1.-fract(q),mod(floor(q),2.))*.484+.008;
      vec3 green=texture2D(tileAtlas,uv+vec2(0.,0.)).rgb;
      vec3 dirt=texture2D(tileAtlas,uv+vec2(.5,0.)).rgb;
      float lane=abs(pigmentPosition.x-(2.45+1.5*cos((pigmentPosition.z+3.)*.25)));
      vec2 detail=pigmentPosition.xz;
      float margin=lane+.14*sin(detail.y*3.6+sin(detail.x*4.))+.08*sin(detail.x*9.+detail.y*6.);
      float fine=texture2D(tileAtlas,fract(detail*.92)*.48+vec2(.51,.01)).g;
      float moss=smoothstep(.94,1.74,margin+clamp(2.4*fine-.36,-.23,.28));
      dirt=mix(vec3(dot(dirt,vec3(.3,.55,.15))),dirt,.60);
      vec3 grain=mix(dirt*(.89+.33*fine),green,moss*(1.-.92*wornSoil));diffuseColor.rgb*=mix(vec3(.40),grain*2.12,.78);
      vec3 sediment=texture2D(tileAtlas,fract(detail*.75)*.48+vec2(.01,.51)).rgb;
      float gravelGrain=dot(sediment,vec3(.28,.54,.18));
      vec3 silt=mix(vec3(.105,.116,.091),vec3(.32,.267,.171),smoothstep(.05,.42,gravelGrain))*(.64+fine*.77);
      diffuseColor.rgb=mix(diffuseColor.rgb,silt,bankGravel*.89);
    `:`
      vec3 p=pigmentPosition;vec3 n=abs(pigmentNormal);vec2 q=n.y>max(n.z,n.x)?p.xz:(n.z>n.x?p.xy:p.zy);
      q*=${t==="wood"?".65":".79"};vec2 uv=mix(fract(q),1.-fract(q),mod(floor(q),2.))*.484+.008;
      vec3 sampleColor=texture2D(tileAtlas,uv+vec2(${t==="wood"?".5,.5":t==="stone"?"0.,.5":"0.,0."})).rgb;
      float grain=dot(sampleColor,vec3(.28,.58,.14));diffuseColor.rgb*=clamp(.43+grain*${t==="wood"?"4.2":"3.4"},.43,1.75);
    `;t==="streamStone"&&(o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(.85,.40,wetRock),.96,mossCover);`)),(t==="planks"||e==="#e6ae69")&&(o.vertexShader=o.vertexShader.replace("pigmentPosition=(modelMatrix*artP).xyz","pigmentPosition=artP.xyz")),o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+s)}),n}function ze(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}const Co=new Map;function V(n,e=!1){const a=n+String(e);Co.has(a)||Co.set(a,e?new Ue({color:n,side:Pe}):new _e({color:n,roughness:.87,flatShading:!0,side:Pe}));const t=Co.get(a);return!e&&!t.userData.painted&&(za(t,n),t.userData.painted=!0),t}function q(n,e,a,t=0,o=0,s=0){const r=new le(e,a);return r.position.set(t,o,s),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function no(n,e){const a=new Ie;return a.setAttribute("position",new re(n,3)),a.setIndex(e),a.computeVertexNormals(),a}function Ae(n,e,a,t,o,s,r=8){const l=new se().subVectors(a,e),i=q(n,new Be(o,t,l.length(),r),s);return i.position.copy(e).addScaledVector(l,.5),i.quaternion.setFromUnitVectors(new se(0,1,0),l.normalize()),i}const L=(n,e,a)=>new se(n,e,a);function De(n,e,a,t,o,s,r,l,i){const h=q(n,new xa(1,o>.36?1:0),l,e,a,t);return h.scale.set(o,s,r),h.rotation.set(.25*i(),i()*6,.25*i()),h}function Bt(n,e,a,t,o){const s=[],r=[];for(const[S,b]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let M=0;M<8;M++){const m=(M+.5)*Math.PI/4,d=Math.cos(m),v=Math.sin(m),w=b*(1+.13*Math.sin(3*m+e*5)+.07*Math.cos(5*m+a*4));s.push(Math.sign(d)*Math.abs(d)**.69*w+o*S*.14,S+t*.33*d+.11*v+.068*Math.sin(m*3+e*8),Math.sign(v)*Math.abs(v)**.69*w)}for(let S=0;S<3;S++)for(let b=0;b<8;b++){const M=S*8+b,m=S*8+(b+1)%8;r.push(M,M+8,m,m,M+8,m+8)}for(let S=1;S<7;S++)r.push(24,24+S+1,24+S,0,S,S+1);const i=no(s,r).toNonIndexed(),h=i.attributes.normal.clone();i.computeVertexNormals();const c=i.attributes.normal,f=new se,g=new se;for(let S=0;S<c.count;S++)g.fromBufferAttribute(c,S).lerp(f.fromBufferAttribute(h,S),.32).normalize(),c.setXYZ(S,g.x,g.y,g.z);n.geometry.dispose(),n.geometry=i}function Hn(n=1){const e=new ye,a=ze(n),t=V("#88472f"),o=8.5+a(),s=(a()-.5)*.62,r=c=>L(s*c+.09*Math.sin(c*5),o*c,.13*Math.sin(c*3.8));for(let c=0;c<5;c++){const f=c/5,g=(c+1)/5;Ae(e,r(f),r(g),.035+.4*(1-f)**1.25,.035+.4*(1-g)**1.25,t,12)}for(let c=0;c<7;c++){const f=c*.9+a()*.32,g=L(.43*Math.sin(f),.28,.43*Math.cos(f));Ae(e,L(0,1.05,0),g,.23,.15,t),Ae(e,g,L(.99*Math.sin(f),-.04,.99*Math.cos(f)),.15,.025,t)}const l=2.65+a()*.49,i=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let h=a()*6;for(let c=0;c<9;c++){const f=c/9,g=1.68+f*(o-1.04),S=l*(1-f)**.78,b=c<6?8:6;h+=2.39;for(let M=0;M<b;M++){const m=h+M*2*Math.PI/b+a()*.3,d=S*(.78+a()*.37),v=g+a()*.37,w=.31+a()*.21;c<5&&Ae(e,r(v/o),L(Math.sin(m)*d*.68,v-d*w*.48,Math.cos(m)*d*.68),.062,.018,t,7),So(e,m,v,d,d*.37,w,(a()-.5)*.34,i[(M+c)%4]);for(const C of[-1,1]){const x=.27+.08*a(),_=So(e,m+C*(.58+a()*.19),v+.08,d*.68,d*.22,w+.18,C*.1,i[(M+1)%4]);_.position.x+=Math.sin(m)*d*x,_.position.z+=Math.cos(m)*d*x,_.rotation.z=C*(.14+.1*a())}}}for(let c=0;c<8;c++){const f=So(e,c*Math.PI/4,o-.2,.71,.16,-.62,0,"#e5edae");f.position.x=s+.09*Math.sin(5),f.position.z=.13*Math.sin(3.8)}return e.name="Wind-shaped western cedar",e}function sa(n,e,a,t,o){const s=new Ct;s.absarc(0,0,n,a,t,!1),s.lineTo(Math.cos(t)*e,Math.sin(t)*e),s.absarc(0,0,e,t,a,!0),s.closePath();const r=o>.1?.039:.002,l=new xt(s,{depth:o-2*r,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:4});return l.translate(0,0,-o/2+r),l}function Zn(){const n=new ye,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],a=1.65,t=1.72,o=2.41;for(const M of[-1,1])for(let m=0;m<4;m++){const d=q(n,new Re(.77+(m===0?.23:0),.398,1.48+(m===0?.25:0),2,.036),V(e[(m+(M+1))%5]),M*2.06,.21+m*.413,0);d.rotation.y=.012*Math.sin(m+M)}for(let M=0;M<15;M++){const m=M*Math.PI/15,d=(M+1)*Math.PI/15,v=M===7;q(n,sa(t-(v?.1:0),o+(v?.18:0),m+.004,d-.004,1.5+(v?.21:0)),V(e[M*3%5]),0,a,0),q(n,sa(t-.02,t+.028,m+.007,d-.007,.05),V("#ffbd49",!0),0,a,.755)}const s=V("#766047"),r=V("#b49263"),l=V("#574f4a"),i=V("#bca286");function h(M,m,d){const v=M.clone().lerp(m,.5),w=L(-(m.y-M.y),m.x-M.x,0).normalize().multiplyScalar(d),C=v.clone().add(w),x=v.clone().sub(w);q(n,no([...M,...C,...m],[0,1,2]),l),q(n,no([...M,...x,...m],[0,2,1]),i)}for(const M of[2,4,6,8,10,12]){const m=(M+.5)*Math.PI/15,d=(v,w)=>L(v*Math.cos(m)-w*Math.sin(m),a+v*Math.sin(m)+w*Math.cos(m),.753);h(d(1.86,0),d(2.25,0),.012);for(let v=0;v<3;v++)for(const w of[-1,1]){const C=1.91+v*.094;h(d(C,0),d(C+.11,w*(.1-v*.018)),.017)}}const c=new Be(.125,.102,.33,6,4,!0),f=c.attributes.position,g=[];for(let M=0;M<f.count;M++){const m=f.getY(M)/.33+.5,d=Math.max(0,1-Math.abs(m-.38)*1.85);g.push(1.05+d*1.6,.41+d*.95,.09+d*.37)}c.setAttribute("color",new re(g,3));const S=new Ue({vertexColors:!0,side:Pe});for(const M of[-1,1]){const m=M*2.06;q(n,new Re(.32,.11,.31,2,.019),s,m,1.36,.9),q(n,new Be(.108,.075,.115,6),r,m,1.418,.93),q(n,c,S,m,1.62,.93);for(const[d,v,w,C]of[[1.46,.128,.036,s],[1.785,.153,.038,r],[1.815,.177,.025,s]])q(n,new Be(v,v*.95,w,6),C,m,d,.93);q(n,new Ma(.188,.15,6),s,m,1.896,.93),q(n,new Ao(.027,8,5),r,m,1.987,.93);for(let d=0;d<6;d++){const v=d*Math.PI/3;Ae(n,L(m+.103*Math.sin(v),1.46,.93+.103*Math.cos(v)),L(m+.128*Math.sin(v),1.78,.93+.128*Math.cos(v)),.009,.008,s,5)}}const b=ze(43);for(let M=0;M<37;M++){const m=.16+b()*2.82,d=o+.045;De(n,d*Math.cos(m),a+d*Math.sin(m),b()*1.3-.65,.26+b()*.19,.11,.3,V(M%2?"#6f9748":"#90ad51"),b)}return n.name="Lantern arch",n}function Yn(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],a=e.length,t=41*a,o=[],s=[],r=(c,f,g=!1)=>c*a+f+(g?t:0),l=(c,f,g,S)=>s.push(c,f,g,c,g,S);for(const c of[!1,!0])for(let f=0;f<=40;f++){const g=f/40,S=Math.sin(Math.PI*g)**.72,b=.032+.54*S,M=.42*(1-S);for(const[m,d]of e)o.push(m*b*(c?.93:1),M+d*(c?.54:.58)+(c?.048:0),(g-.5)*(c?4.09:4.15))}const i=new Ie;for(const c of[!1,!0]){const f=s.length;for(let g=0;g<40;g++)for(let S=0;S<a-1;S++){const b=r(g,S,c),M=b+1,m=M+a,d=b+a;c?l(b,d,m,M):l(b,M,m,d)}for(const g of[0,40]){const S=r(g,0,c);for(let b=1;b<a-1;b++)g===0!==c?s.push(S,S+b+1,S+b):s.push(S,S+b,S+b+1)}i.addGroup(f,s.length-f,c?1:0)}const h=s.length;for(let c=0;c<40;c++)for(const f of[0,a-1]){const g=r(c,f),S=g+a;f===0?l(g,S,S+t,g+t):l(S,g,g+t,S+t)}for(const c of[0,40]){const f=r(c,0),g=f+a-1;c===0?l(f,f+t,g+t,g):l(f,g,g+t,f+t)}return i.addGroup(h,s.length-h,2),i.setAttribute("position",new re(o,3)),i.setIndex(s),i.computeVertexNormals(),i}function Qn(){const n=new ye,e=40,a=new ba({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),t=Yn();q(n,t,[a,V("#b67441"),V("#d69855")]).name="Canoe hull";const o=(c,f)=>{const g=Math.sin(Math.PI*f/e)**.72;return L(c*(.032+.54*g),.594+.42*(1-g),(f/e-.5)*4.15)},s=[];for(let c=0;c<=e;c++)s.push(o(1,c));for(let c=e;c>=0;c--)s.push(o(-1,c));q(n,new St(new dt(s,!0),150,.033,8,!0),V("#d69855"));const r=s.map(c=>L(c.x*.983,c.y-.102,c.z));q(n,new St(new dt(r,!0),150,.012,6,!0),V("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)q(n,new Re(.88,.048,.066,2,.011),V("#e6ae69"),0,.5,c+f*.078-.08);const l=new ye;l.name="Stowed paddle",l.position.set(-.025,.532,0),l.rotation.set(-.012,.12,0,"YXZ"),n.add(l),Ae(l,L(0,.03,-1.17),L(0,0,.65),.023,.032,V("#d29b57"));const i=new Ct;i.moveTo(-.029,.55),i.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),i.quadraticCurveTo(-.15,1.27,0,1.31),i.quadraticCurveTo(.15,1.27,.134,1.06),i.bezierCurveTo(.14,.8,.06,.69,.029,.55),i.closePath();const h=new xt(i,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});h.rotateX(Math.PI/2),q(l,h,V("#b77642")),Ae(l,L(-.062,.03,-1.17),L(.062,.03,-1.17),.026,.026,V("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const g of[-1,1])Ae(n,L(0,.078,c),L(g*f,.47,c),.032,.032,V("#945432"),6)}return n.name="Red lake canoe",n}const{clamp:lo,lerp:Le,smoothstep:et}=H,fo=zt.load(_a);fo.colorSpace=nt;fo.anisotropy=8;function Kn(n,e){const s=h=>lo((-5.85-h)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:h=>{const c=s(h);return n+3.12*Math.sin(Math.PI*c)*et(c,0,.14)*et(1-c,0,.14)+.48*et(c,0,1)},floor:h=>Le(e,.76,et(s(h),0,1)),width:h=>1.7+.2*Math.sin(s(h)*Math.PI)+.13*Math.cos(s(h)*Math.PI*2)}}function ra(n,e,a,t=!1,o=!1){return new xe({side:Pe,vertexColors:!0,transparent:t,uniforms:{slate:{value:fo},lamps:{value:n},clock:{value:0},exitPoint:{value:L(e,2.17,a)}},vertexShader:`
      attribute vec2 sectionCoords; varying vec2 section;
      varying vec3 pos,normalW,stoneColor;
      void main(){
        pos=(modelMatrix*vec4(position,1.)).xyz;
        normalW=mat3(modelMatrix)*normal;stoneColor=color;section=sectionCoords;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      uniform sampler2D slate;uniform vec3 lamps[6],exitPoint;uniform float clock;
      varying vec3 pos,normalW,stoneColor;varying vec2 section;
      vec3 mineral(vec2 p){
        vec2 f=mix(fract(p),1.-fract(p),mod(floor(p),2.));
        return texture2D(slate,vec2(.008+.475*f.x,.009+.981*f.y)).rgb;
      }
      void main(){
        vec3 p=pos;vec3 n=normalize(normalW)*(gl_FrontFacing?1.:-1.);
        vec3 blend=pow(abs(n),vec3(3.));blend/=dot(blend,vec3(1.));
        vec3 shale=mineral(p.yz*vec2(.53,.41))*blend.x+mineral(p.xz*.59)*blend.y+mineral(p.xy*vec2(.61,.49))*blend.z;
        float grain=dot(shale,vec3(.31,.55,.14));
        float strata=.91+.09*sin(p.y*23.+p.x*2.4+sin(p.z*3.2)*1.35);
        vec3 albedo=stoneColor*(.51+shale*1.63)*strata;
        vec3 illumination=vec3(.081,.092,.16);
        vec3 highlight=vec3(0.);
        vec3 look=normalize(cameraPosition-p);
        for(int i=0;i<6;i++){
          vec3 delta=lamps[i]-p;float d=length(delta);vec3 l=delta/max(.02,d);
          float light=(1.-smoothstep(.55,3.65,d))/(.46+d*d*.53);
          float flicker=.95+.04*sin(clock*2.8+float(i)*3.)+.025*sin(clock*7.+float(i));
          vec3 amber=vec3(2.65,.92,.19)*light*flicker;
          illumination+=amber*(.22+.78*max(.0,dot(n,l)));
          float gloss=pow(max(0.,dot(n,normalize(l+look))),${t?"34.":"21."});
          highlight+=amber*gloss*(.09+grain*.31);
        }
        float endLight=1.-smoothstep(.1,7.7,length(exitPoint-p));
        illumination+=vec3(.22,.57,1.13)*endLight;
        float entrance=smoothstep(-10.1,-5.85,p.z);
        illumination+=vec3(.48,.62,.91)*entrance*.33;
        vec3 finalColor=albedo*illumination+highlight;
        ${o?`
          float built=smoothstep(10.7,16.1,-p.z+.33*sin(section.x*7.+section.y*4.));
          float bay=mod(-p.z-15.5+1.075,2.15)-1.075;
          float spill=exp(-bay*bay*2.5);
          float aggregate=mineral(p.xz*6.+p.yy*2.7).r;
          vec3 daylight=vec3(.11,.16,.22)+endLight*vec3(.14,.26,.38);
          vec3 amber=vec3(1.,.50,.16);
          ${t?`
            float bank=smoothstep(.26,.80,abs(section.x));
            vec3 road=mix(vec3(.088,.094,.106),vec3(.36,.39,.40),bank);
            road*=.82+grain*.32+aggregate*.24;
            float dash=(1.-smoothstep(.009,.026,abs(abs(section.x)-.31)))*(1.-smoothstep(.62,.68,abs(bay)));
            dash*=smoothstep(exitPoint.z-.75,exitPoint.z+.18,p.z);
            road=mix(road,vec3(.80,.80,.68),dash*.91);
            float joint=1.-smoothstep(.011,.040,abs(bay+1.02));
            vec3 lighting=daylight+amber*(.20+1.63*spill*exp(-pow((section.y-1.46)*1.18,2.)));
            float stud=(1.-smoothstep(.035,.075,abs(section.y-.46)))*(1.-smoothstep(.055,.11,abs(bay+.46)));
            finalColor=mix(finalColor,road*lighting*(1.-.55*joint*bank)+vec3(.31,.73,.69)*stud,built);
          `:`
            float wallSpill=spill*exp(-pow((section.y-1.46)*1.18,2.));
            float joint=1.-smoothstep(.011,.040,abs(bay+1.02));
            float course=1.-smoothstep(.012,.032,abs(section.y-.46));
            vec3 concrete=vec3(.36,.39,.40)*(.82+.32*grain+.24*aggregate);
            concrete*=1.-.55*joint-.13*course;
            float sill=(1.-smoothstep(.025,.063,abs(section.y-.53)))*(1.-smoothstep(.075,.13,abs(bay+.48)));
            vec3 lining=concrete*(daylight+amber*(.20+1.63*wallSpill))+vec3(.26,.69,.63)*sill;
            finalColor=mix(finalColor,lining,built);
          `}
        `:""}
        float coverage=1.;
        ${t?`
          // Let the actual terrain show between deposits of shale at the lantern entrance.
          float deposit=-p.z-6.0+.42*sin(p.x*3.7+p.z*1.8)+.22*sin(p.x*8.3-p.z*2.6)+.68*(grain-.26);
          coverage=smoothstep(0.,3.35,deposit);
          ${o?`
            // A steel expansion joint ties the asphalt apron into the tiled bridge.
            float apron=exitPoint.z-p.z;
            float shoulder=smoothstep(.64,.98,abs(section.x));
            float intoDeck=smoothstep(-.48,.85,apron);
            finalColor=mix(finalColor,vec3(.125,.114,.19)*(.86+.25*grain),intoDeck*.86);
            float seam=apron-(.92-.33*shoulder);
            float steel=1.-smoothstep(.028,.049,abs(seam+.058));
            float slot=1.-smoothstep(.025,.048,abs(fract(p.x*8.)-.5));
            finalColor=mix(finalColor,vec3(.25,.24,.31)*(.64+.36*slot),steel*.83);
            coverage*=1.-smoothstep(-.012,.012,seam);
          `:""}
          if(coverage<.002)discard;
        `:""}
        gl_FragColor=vec4(finalColor,coverage);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}const tt=3.2/(3.2+8.4);function ho(n,e){return et(-n,9.9,16.1)*et(n,e,e+1.85)}function Lo(n,e,a){const t=n.width(a),o=t*(1-tt),s=lo((Math.abs(e-n.center(a))-t*tt)/o,0,1);return ho(a,n.exit)*o*(1-Math.sqrt(1-s*s))}function $n(n,e,a){const t=n.width(a),o=(e-n.center(a))/t,s=.016+t*(1-tt)*ho(a,n.exit);return s+(3.12-s)*Math.sqrt(Math.max(0,1-o*o))-Lo(n,e,a)}function Ta(n){const e=Math.PI*lo((n-.2)/.6,0,1);return new ve(1.72*Math.cos(e),n<.2||n>.8?Le(-.1,1.65,Math.min(n,1-n)/.2):1.65+1.72*Math.sin(e))}function ia(n,e,a=!1,t=!1){const{entrance:o,exit:s,center:r,width:l,floor:i}=n,h=a?t?56:18:30,c=74,f=[],g=[],S=[],b=[],M=c+(a&&t?6:0);for(let v=0;v<=M;v++){const w=Math.min(1,v/c),C=Le(o,s,w)-Math.max(0,v-c)*.22;for(let x=0;x<=h;x++){const _=x/h,k=_*Math.PI,P=t?et(-C,10.7,16.1):0,z=(1-P)*(.095*Math.sin(x*8.3+v*3.1+Math.sin(v*4.6-x*.21))+.067*Math.cos(x*2.2-v*.73+Math.sin(x*1.6+v*.47))),y=l(C);if(a){const A=Math.abs(2*_-1),B=A<.25?tt*A/.25:tt+(1-tt)*Math.sin((A-.25)/.75*Math.PI/2),I=Le((_*2-1)*(y+.22),Math.sign(2*_-1)*y*B,P),D=r(C)+I,G=.016+(.012*Math.sin(D*6.1+C*4.1)*Math.sin(C*8.4)-.018*Math.cos((_-.5)*6.3))*(1-P)+(t?Lo(n,D,C):0);f.push(D,i(C)+G,C),b.push(I/y,G)}else{const A=Le(Math.sign(Math.cos(k))*Math.abs(Math.cos(k))**.72,Math.cos(k),P),B=z*(.68+.32*Math.sin(k)),I=-.08+(3.17+z*.65+.08*Math.sin(w*12))*Math.sin(k)**.71,D=.016+y*(1-tt)*ho(C,s),G=Le(I,(3.12-.016)*Math.sin(k)+.016,P)+(t?(D-.016)*(1-Math.sin(k)):0),oe=et(o-C,.12,2.6),ie=Ta(_);f.push(r(C)+Le(ie.x,A*(y+B),oe),i(C)+Le(ie.y,G,oe),C+.078*Math.sin(x*4.4+v*.31)*Math.sin(w*Math.PI)*(1-P)*oe),b.push(A,G)}const E=.76+.19*Math.sin(v*.93+x*.78)+.043*Math.cos(x*13+v*18);if(S.push(E*(a?.27:.37),E*(a?.25:.35),E*(a?.32:.42)),v<M&&x<h){const A=v*(h+1)+x,B=A+h+1;g.push(A,A+1,B,A+1,B+1,B)}}}const m=new Ie;m.setIndex(g),m.setAttribute("position",new re(f,3)),m.setAttribute("color",new re(S,3)),m.setAttribute("sectionCoords",new re(b,2)),m.computeVertexNormals();const d=m.toNonIndexed();if(m.dispose(),!a){const v=d.attributes.normal.clone(),w=L(0,0,0),C=L(0,0,0);d.computeVertexNormals();const x=d.attributes.normal;for(let _=0;_<x.count;_++)w.fromBufferAttribute(x,_),C.fromBufferAttribute(v,_),w.lerp(C,.33).normalize(),x.setXYZ(_,w.x,w.y,w.z)}return new le(d,e)}function Jn(){const n=new _e({color:"#7d8191",flatShading:!0,roughness:.86});return n.onBeforeCompile=e=>{e.uniforms.slateMap={value:fo},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},n}function ca(n,e,a,t){const o=e?n.entrance:n.exit,s=e?1:-1,r=[],l=[],i=40;for(let f=0;f<5;f++)for(let g=0;g<=i;g++){const S=g/i,b=S*Math.PI,M=e?Ta(S):new ve(n.width(o)*Math.cos(b),.016+3.104*Math.sin(b));!e&&!a&&(M.x=n.width(o)*Math.sign(Math.cos(b))*Math.abs(Math.cos(b))**.72,M.y=-.08+3.17*Math.sin(b)**.71);const m=new ve(M.x,Math.max(0,M.y-(e?1.65:0))).normalize(),d=.48*Math.sin(7*b+.35)+.25*Math.sin(13*b+.8),v=[e?.22:a?.115:0,.69,1.78,3.45,3.9][f],w=[0,.055,.26,.48,.5][f]*d,C=M.x+m.x*(v+w)*(f>1?1.34:1),x=M.y+m.y*(v+w)-(1-Math.sin(b))**8*(f?.75:.2),_=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?w:0);if(r.push(n.center(o)+C,n.floor(o)+x,o+s*_),f&&g){const k=f*(i+1)+g,P=k-i-1;e?l.push(P-1,k-1,P,P,k-1,k):l.push(P-1,P,k-1,P,k,k-1)}}const h=new Ie;h.setAttribute("position",new re(r,3)),h.setIndex(l),h.computeVertexNormals();const c=new le(h,t);return c.receiveShadow=!0,c.castShadow=!0,c}function la(n){n.updateMatrixWorld(!0);const e=new Map;n.traverse(t=>{if(!t.isMesh)return;const o=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();o.applyMatrix4(t.matrixWorld),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(o)});const a=new ye;for(const[t,o]of e){const s=so(o);s&&q(a,s,t),o.forEach(r=>r.dispose())}return a}function es(n){const e=ze(407),a=[],t=[];for(let l=0;l<93;l++){const i=Le(n.entrance-.85,n.exit+1.5,e());a.push(n.center(i)+(e()-.5)*2.4,n.floor(i)+.18+e()*2.2,i),t.push(e()*15)}const o=new Ie;o.setAttribute("position",new re(a,3)),o.setAttribute("phase",new re(t,1));const s={value:0},r=new xe({transparent:!0,depthWrite:!1,blending:ut,uniforms:{clock:s},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new oo(o,r),clock:s}}function ts(n,e,a=!1){const{entrance:t,exit:o,center:s,floor:r,width:l}=e,i=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((x,_)=>L(s(x)+(_%2?1:-1)*(l(x)-.31),r(x)+1.68,x)),h=ra(i,s(o),o,!1,a),c=ra(i,s(o),o,!0,a),f=ia(e,c,!0,a);f.renderOrder=-1,n.add(ia(e,h,!1,a),f);const g=new ye,S=ze(813),b=Jn();n.add(ca(e,!0,a,b),ca(e,!1,a,b));function M(x,_,k,P,z,y){const E=De(g,x,_,k,P,z,y,b,S);return Bt(E,S(),S(),S(),S()),E}for(const x of[t,o]){const _=x===t,k=x+(_?-.22:.15),P=r(x),z=s(x);for(const y of[-1,1])for(let E=0;E<4;E++){const A=z+y*(4.31+E*1.46),B=Le(4.8,2.7,E/3);M(A,P+B*.47,k+(_?-.58:.63),1.16+E*.28,B*.59,1.45+E*.28),M(A+.26*y,P+.43,k+(_?.42:-.48),1.17,.69,1.4)}for(let y=0;y<5;y++){const E=y-2,A=z+E*1.53;M(A,P+5.15+(.8-.17*Math.abs(E)),k+(_?-1:1),1.05,1.2+.18*(2-Math.abs(E)),1.63),_&&M(A+.23,P+5.53+(.35-.3*Math.abs(E)),k-1.1,1.18,1.22,1.66)}}for(let x=0;x<21;x++){const _=Le(t-1.7,o+1.4,x/20),k=s(_);M(k,r(_)+5,_,2.6,1.01,1.27);for(const P of[-1,1])M(k+P*4.55,r(_)+1.88,_,1.25,2.33,1.41)}const m=new ye,d=V("#43383b"),v=new Ue({color:new Q(5.8,2.35,.51)}),w=new Ue({color:"#674136"});if(i.forEach(x=>{if(a&&x.z<-13.5)return;const _=Math.sign(x.x-s(x.z));q(m,new Re(.09,.54,.3,1,.028),w,x.x+_*.2,x.y,x.z),q(m,new Be(.081,.074,.23,9),v,x.x,x.y,x.z);for(const k of[-1,1])q(m,new Be(.1,.1,.047,9),d,x.x,x.y+k*.13,x.z);for(const k of[0,2.094,4.188]){const P=x.x+.077*Math.cos(k),z=x.z+.077*Math.sin(k);Ae(m,L(P,x.y-.13,z),L(P,x.y+.13,z),.009,.009,d,5)}}),a){const x=(P,z)=>new ve((l(o)+z)*Math.cos(P),-.06+(3.1+z)*Math.sin(P)),_=["#888577","#aaa390","#99978c","#b6aa95"].map(P=>V(P));for(let P=0;P<21;P++){const z=P*Math.PI/21+.005,y=(P+1)*Math.PI/21-.005,E=P===10?.34:.24,A=new Ct([x(z,0),x(y,0),x(y,E),x(z,E)]),B=new xt(A,{depth:P===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});q(m,B,_[P%4],s(o),r(o),o-.11)}const k=new Ue({color:new Q(4.8,2.37,.65)});for(let P=-15.5;P>o+.3;P-=2.15)for(const z of[-1,1]){const y=.016+l(P)*(1-tt)*ho(P,o),E=Math.asin(lo((1.55-y)/(3.12-y),0,1)),A=s(P)+z*(l(P)*Math.cos(E)-.07),B=r(P)+1.55,I=Math.atan2(s(P+.05)-s(P-.05),.1),D=q(m,new Re(.13,.19,.79,2,.035),d,A,B,P),O=q(m,new Re(.06,.105,.64,2,.021),k,A-z*.073*Math.cos(I),B,P+z*.073*Math.sin(I));D.rotation.y=O.rotation.y=I}}const C=es(e);return n.add(la(g),la(m),C.cloud),x=>{h.uniforms.clock.value=x,c.uniforms.clock.value=x,C.clock.value=x}}const os=["111111","011010","101101","110011","011010","101101","111111"],as=["1010101","1101011","1010101","1010101","1101011","1010101"];function ns(n){const e=document.createElement("canvas"),a=document.createElement("canvas"),t=1600;e.width=a.width=t,e.height=a.height=t;const o=e.getContext("2d"),s=a.getContext("2d");o.scale(2,2),s.scale(2,2),o.lineJoin=o.lineCap=s.lineJoin=s.lineCap="round",o.fillStyle="#0a1029",o.fillRect(0,0,800,800);const r=o.createRadialGradient(401,415,45,401,415,375);r.addColorStop(0,"#26344d"),r.addColorStop(.6,"#17243d"),r.addColorStop(1,"#0a1029"),o.fillStyle=r,o.fillRect(0,0,800,800),o.fillStyle="#364454";for(let z=18;z<800;z+=18)for(let y=18;y<800;y+=18)o.fillRect(y,z,1.7,1.7);const l=z=>z.map(([y,E])=>[800-y,E]);function i(z,y,E){o.beginPath(),z.forEach(([A,B],I)=>o[I?"lineTo":"moveTo"](A,B)),o.strokeStyle=y,o.lineWidth=E,o.stroke()}function h(z,y){o.beginPath(),z.forEach(([E,A],B)=>o[B?"lineTo":"moveTo"](E,A)),o.closePath(),o.fillStyle=y,o.fill()}function c(z,y,E=5){i(z,"#100f25",E+8),i(z,"#38506a",E+3),i(z,y,E)}function f(z){const y=z.slice(1).map(([B,I],D)=>Math.hypot(B-z[D][0],I-z[D][1])),E=y.reduce((B,I)=>B+I,0);let A=0;for(let B=0;B<y.length;B++){const I=z[B],D=z[B+1],O=s.createLinearGradient(...I,...D),G=oe=>"rgb("+Math.round(oe/E*255)+",255,0)";O.addColorStop(0,G(A)),A+=y[B],O.addColorStop(1,G(A)),s.strokeStyle=O,s.lineWidth=4,s.beginPath(),s.moveTo(...I),s.lineTo(...D),s.stroke()}}const g=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],S="#69dfed",b="#af98fc",M="#e6a368",m=[...g,...l(g).reverse().slice(1)];h(m,"#10182e"),c(g,S,7),c(l(g),b,7);const d=[[183,165],[193,288],[212,308],[239,308],[251,294]],v=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[z,y]of[E=>E,l].entries()){const E=z?b:S;c(y(d),E,4.5),i(y(v),z?"#af6f9e":M,4);const A=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],B=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];c(y(A),E),c(y(B),E,5),i(y([[242,556],[273,556],[300,583],[319,583]]),z?"#a681d6":"#be805b",4)}const w=[60,87,116,141,159,176,188],C=[245,261,278,294,310,326,341],x=(z,y)=>{const E=(z-3)/3;return[400+E*w[y],C[y]+Math.abs(E)*(28-y*1.4)+Math.max(0,y-3)*4*(1-Math.abs(E))]};os.forEach((z,y)=>[...z].forEach((E,A)=>{E==="1"&&i([x(A,y),x(A+1,y)],y===3?"#ab9bd4":"#497c9d",y===3?4:3.4)})),as.forEach((z,y)=>[...z].forEach((E,A)=>{if(E==="1"){const B=x(A,y),I=x(A,y+1),D=(B[1]+I[1])*.5;i([B,[B[0],D],[I[0],D],I],A===3?"#dbad79":"#7096ba",4)}}));for(const[z,y]of[E=>E,l].entries()){const E=z?b:S,A=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];c(y(A),z?"#bc94d5":M,6);const B=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];h(y(B),"#090e20"),i(y(B),z?"#9d85d5":"#71b8c9",5);const I=y([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),D=o.createLinearGradient(0,377,0,426);D.addColorStop(0,"#bc7b36"),D.addColorStop(.48,"#ffd16a"),D.addColorStop(1,"#cca147"),h(I,D),h(y([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),h(y([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),i(y([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),E,4),i(y([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),z?"#ae8ace":"#aadcdf",4.7),i(y([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const ie=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[Se,st]of ie.entries()){const qe=y(st);c(qe,Se===0?E:Se===1?"#8cabc8":"#6971a3",Se===0?5.2:3.5);const[ee,He]=qe.at(-1);o.fillStyle=Se===0?E:"#8497bd",o.fillRect(ee-3,He-3,6,6)}f(y(ie[0]).reverse()),f(y(A)),i(y([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),i(y([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}h([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),i([[375,455],[425,455]],"#f3ba9b",4),i([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),c([[172,154],[278,249],[278,267],[293,280],x(0,2)],"#e0aa73",4);const _=new to(e),k=new to(a);_.colorSpace=nt,_.anisotropy=k.anisotropy=8;const P=new Ue({map:_});return P.customProgramCacheKey=()=>"smush-circuit-portrait",P.onBeforeCompile=z=>{z.uniforms.routeMask={value:k},z.uniforms.muralTime=n,z.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;
`+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 engraving=texture2D(routeMask,vMapUv).rg;
      float phase=fract(muralTime*.24-engraving.r);
      float pulse=exp(-pow((phase-.22)/.085,2.));
      diffuseColor.rgb+=vec3(.28,.64,.72)*engraving.g*pulse;
    `)},P}class pt extends le{constructor(e,a={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ja;const t=this,o=a.color!==void 0?new Q(a.color):new Q(8355711),s=a.textureWidth||512,r=a.textureHeight||512,l=a.clipBias||0,i=a.shader||pt.ReflectorShader,h=a.multisample!==void 0?a.multisample:4,c=new en,f=new se,g=new se,S=new se,b=new ao,M=new se(0,0,-1),m=new ko,d=new se,v=new se,w=new ko,C=new ao,x=this.camera,_=new Mt(s,r,{samples:h,type:bt}),k=new xe({name:i.name!==void 0?i.name:"unspecified",uniforms:kt.clone(i.uniforms),fragmentShader:i.fragmentShader,vertexShader:i.vertexShader});k.uniforms.tDiffuse.value=_.texture,k.uniforms.color.value=o,k.uniforms.textureMatrix.value=C,this.material=k,this.onBeforeRender=function(P,z,y){if(g.setFromMatrixPosition(t.matrixWorld),S.setFromMatrixPosition(y.matrixWorld),b.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(b),d.subVectors(g,S),d.dot(f)>0===!0&&this.forceUpdate===!1)return;d.reflect(f).negate(),d.add(g),b.extractRotation(y.matrixWorld),M.set(0,0,-1),M.applyMatrix4(b),M.add(S),v.subVectors(g,M),v.reflect(f).negate(),v.add(g),x.position.copy(d),x.up.set(0,1,0),x.up.applyMatrix4(b),x.up.reflect(f),x.lookAt(v),x.far=y.far,x.updateMatrixWorld(),x.projectionMatrix.copy(y.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(x.projectionMatrix),C.multiply(x.matrixWorldInverse),C.multiply(t.matrixWorld),c.setFromNormalAndCoplanarPoint(f,g),c.applyMatrix4(x.matrixWorldInverse),m.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const A=x.projectionMatrix;w.x=(Math.sign(m.x)+A.elements[8])/A.elements[0],w.y=(Math.sign(m.y)+A.elements[9])/A.elements[5],w.z=-1,w.w=(1+A.elements[10])/A.elements[14],m.multiplyScalar(2/m.dot(w)),A.elements[2]=m.x,A.elements[6]=m.y,A.elements[10]=m.z+1-l,A.elements[14]=m.w,t.visible=!1;const B=P.getRenderTarget(),I=P.xr.enabled,D=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(_),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(z,x),P.xr.enabled=I,P.shadowMap.autoUpdate=D,P.setRenderTarget(B);const O=y.viewport;O!==void 0&&P.state.viewport(O),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),t.material.dispose()}}}pt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Uo=3,fa=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Xt(n,e){return new Ue({color:new Q(n).multiplyScalar(e)})}function Ia(n,e,a,t,o,s){const r=new le(e,a);return r.position.set(t,o,s),r.layers.enable(Uo),n.add(r),r}function je(n,e,a,t,o,s,r,l,i=.08){return Ia(n,new Re(s,r,l,1,Math.min(i,s*.25,r*.25,l*.25)),e,a,t,o)}function ha(n,e,a,t,o,s){const r=new xe({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new Q(a)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),l=new le(new Ve(n,e),r);return l.position.set(t,o,s),l.renderOrder=3,l}function ss(n,e){const a=new _e({color:n,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),t=new Q(e%2===1?"#79547b":"#506c9e"),o=new Q(e%2===1?"#361a58":"#263d6b");return a.customProgramCacheKey=()=>"maze-tower",a.onBeforeCompile=s=>{s.uniforms.towerRim={value:t},s.uniforms.towerDusk={value:o},s.vertexShader=`varying vec3 cityWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},a}function rs(n,e){const a=ze(40404),t=fa.map(d=>Xt(d,2.48)),o=fa.map(d=>Xt(d,.74)),s=["#171e38","#231d36","#15223b","#201e39"].map(ss),r=["#2d3065","#353072","#323874","#293664"].map(d=>Xt(d,.77)),l=["#345488","#6b49a6","#235777","#a75f58"].map(d=>Xt(d,.79)),i=new Map;function h(d,v,w,C,x,_,k){i.has(d)||i.set(d,[]),i.get(d).push({x:v,y:w,z:C,sx:x,sy:_,sz:k})}function c(d,v,w,C,x,_,k=0){const P=_>=30,z=(P?r:s)[_%4],y=_*7%5,E=w*(.39+.29*a()),A=C*(.14+.2*a()),B=k+C*.38;je(n,z,d,B,v,w,C*.76,x,.16),je(n,z,d+w*.09,k+C*.77,v-.39,w*.79,C*.35,x*.9,.15),je(n,z,d-w*.07,k+C*.92+A*.1,v-.43,E,A,x*.7,.19),h(o[y],d-w*.07,k+C*.92+A*.61,v-.43,E*.98,.075,x*.7);const I=2+_%3;for(let G=0;G<I;G++){const oe=k+C*(.22+.21*G);h(o[(y+1)%5],d,oe,v+x*.502,w*1.02,.045,.036),G%2===0&&h(o[y],d+w*.498,oe,v,.038,.047,x*.98)}for(const G of[-1,1]){const oe=d+G*w*.394;h(t[y],oe,k+C*.36,v+x*.514,.045,C*.63,.033),_%3!==1&&h(o[(y+1)%5],oe+G*.12,k+C*.39,v+x*.518,.023,C*.56,.023)}const D=Math.max(5,Math.round(C*.86)),O=3+Math.floor(w*.65);for(let G=0;G<D;G++)for(let oe=0;oe<O;oe++){if(a()>.77)continue;const ie=(oe+.5)/O-.5,Se=k+(G+.95)/D*C*.69,st=a()>.895?(P?o:t)[(_+oe)%5]:l[(_+G)%4];h(st,d+ie*w*.76,Se,v+x*.503,w/O*.44,.093+a()*.096,.019),_%4===2&&oe===O-1&&G%3===0&&h(o[y],d+w*.506,Se,v+.08,.02,.12,x*.57)}if(_%3===1){const G=C*.14;h(o[y],d+w*.12,k+C+G*.53,v-.43,.037,G,.037),h(t[y],d+w*.12,k+C+G*1.04,v-.43,.085,.09,.085)}}for(let d=0;d<22;d++){const v=-51+d*4.79+(a()-.5)*2.7,w=-78-a()*10,C=2.65+a()*3.5,x=11+a()*15;c(v,w,C,x,2.4+a()*3.1,d+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([d,v,w,C],x)=>c(d,v,w,C,3.6+x%3*.75,x+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([d,v,w,C],x)=>c(d,v,w,C,2.1+x%2*1,x,e-1.3));for(const[d,v,w,C]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){je(n,s[0],d,v,w,C,.5,1.46,.14),h(o[0],d,v+.13,w+.737,C,.042,.034),h(o[3],d,v-.175,w+.737,C,.027,.027);for(let x=0;x<Math.round(C*1.5);x++){const _=d-C*.48+x*.64;h(l[x%4],_,v+.012,w+.747,.39,.15,.022)}}for(const[d,v,w,C,x,_]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){je(n,s[0],d,v,w,C,x,.16,.12);for(const z of[-1,1])h(o[_],d+z*C*.47,v,w+.103,.029,x*.86,.026),h(o[_],d,v+z*x*.435,w+.103,C*.86,.029,.026);const k=new wt(Math.min(C,x)*.22,.022,7,30);Ia(n,k,t[_],d,v+x*.12,w+.115).scale.set(1,.74,1);for(let z=0;z<4;z++)h(z%2?t[_]:o[_],d-.12+z*.1,v-x*.205,w+.115,.063,.105+z*.027,.021)}const S=new ao,b=new ro,M=new Et(1,1,1);for(const[d,v]of i){const w=new io(M,d,v.length);w.layers.enable(Uo),v.forEach(({x:C,y:x,z:_,sx:k,sy:P,sz:z},y)=>{b.position.set(C,x,_),b.scale.set(k,P,z),b.updateMatrix(),S.copy(b.matrix),w.setMatrixAt(y,S)}),n.add(w)}n.add(ha(94,18,"#3830a6",-3,1.5,-76.5),ha(58,12,"#5634a8",0,1.6,-61.5));const m=[];for(let d=0;d<13;d++){const v=new ye,w=d%5;je(v,s[0],0,0,0,.82,.15,.31,.055),je(v,t[w],.13,.008,.162,.3,.05,.032,.01),je(v,o[w],-.79,-.012,0,1.36,.019,.048,.006),je(v,t[w],-.42,-.013,0,.64,.032,.051,.008),je(v,t[(w+1)%5],.33,.014,0,.15,.06,.17,.018),n.add(v),m.push({hull:v,band:d%3,bias:d<3?[.46,.56,.38][d]:a(),speed:.026+a()*.022,near:d<3,direction:d%3===0?-1:1})}return d=>{for(const{hull:v,band:w,bias:C,speed:x,direction:_,near:k}of m){const P=(C+d*x)%1,z=(k?-48.5-w*1.28:-57-w*7.1)+Math.sin(P*Math.PI)*2.3,y=e+(k?4.9+w*1.08:5.8+w*5.4)+C*1.4;v.position.set((P-.5)*(k?60:95)*_,y,z),v.rotation.y=_>0?0:Math.PI}}}function is(n,e,a,t){const o=new Po(t),s=pt.ReflectorShader,r=new pt(o,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:s.uniforms,vertexShader:`
        uniform mat4 textureMatrix;varying vec4 reflectedUV;varying vec3 surfaceWorld;
        void main(){reflectedUV=textureMatrix*vec4(position,1.);
          surfaceWorld=(modelMatrix*vec4(position,1.)).xyz;
          gl_Position=projectionMatrix*viewMatrix*vec4(surfaceWorld,1.);}
      `,fragmentShader:`
        uniform sampler2D tDiffuse;varying vec4 reflectedUV;varying vec3 surfaceWorld;
        void main(){
          vec2 uv=reflectedUV.xy/reflectedUV.w;
          vec2 p=surfaceWorld.xz;
          float wet=.48+.26*sin(p.x*.68+sin(p.y*1.9))+.18*cos(p.y*.97+p.x*1.4);
          vec2 blur=vec2(.0019,.0031)*(1.18-wet);
          vec3 image=texture2D(tDiffuse,uv).rgb*.46;
          image+=(texture2D(tDiffuse,uv+blur).rgb+texture2D(tDiffuse,uv-blur).rgb)*.19;
          image+=(texture2D(tDiffuse,uv+vec2(-blur.x,blur.y)).rgb+texture2D(tDiffuse,uv+vec2(blur.x,-blur.y)).rgb)*.08;
          float grazing=pow(1.-clamp(normalize(cameraPosition-surfaceWorld).y,0.,1.),2.4);
          float nearDistance=length(cameraPosition-surfaceWorld);
          float range=1.-smoothstep(5.,26.,nearDistance);
          float weight=(.11+.28*grazing)*(.25+wet*.73)*range;
          gl_FragColor=vec4(image*vec3(.85,.93,1.),weight);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}}),l=r.onBeforeRender;r.onBeforeRender=function(i,h,c){c===e&&c.position.z<-20.5&&l.call(this,i,h,c)},r.camera.layers.set(Uo),r.position.set(0,a+.009,0),r.rotation.x=-Math.PI*.5,r.material.transparent=!0,r.material.blending=ut,r.material.depthWrite=!1,r.renderOrder=1,n.add(r)}function cs(n,e){const o=new Uint8Array(491520),s=e.map(l=>new Q(l));for(let l=0;l<320;l++)for(let i=0;i<384;i++){const h=-12+32*(i+.5)/384,c=-51+30*(l+.5)/320;let f=.008,g=.007,S=.024,b=6;for(const m of n){const{ax:d,az:v,dx:w,dz:C,length:x,zone:_}=m,k=H.clamp((h-d)*w+(c-v)*C,0,x),P=Math.hypot(h-d-w*k,c-v-C*k);if(b=Math.min(b,P),P>5.6)continue;const z=Math.max(0,P-.44),y=(.62+.38*Math.cos(k/x*m.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-z*z*.64)+.16*Math.exp(-z*.78)),E=s[_];f+=E.r*y,g+=E.g*y,S+=E.b*y}const M=(l*384+i)*4;o[M]=Math.min(255,f*195),o[M+1]=Math.min(255,g*195),o[M+2]=Math.min(255,S*195),o[M+3]=Math.round(Math.min(1,b/6)*255)}const r=new wa(o,384,320,tn);return r.minFilter=r.magFilter=ya,r.needsUpdate=!0,r}function ls(n,e){const a=new _e({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return a.customProgramCacheKey=()=>"maze-machined-deck",a.onBeforeCompile=t=>{t.uniforms.irradiance={value:n},t.uniforms.deckClock=e,t.vertexShader=`varying vec3 deckWorld;
`+t.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`uniform sampler2D irradiance; uniform float deckClock; varying vec3 deckWorld;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=deckWorld.xz, panelSpan=vec2(2.54,1.64);
      vec2 sheet=p+vec2(mod(floor(p.y/panelSpan.y),2.)*.5*panelSpan.x,0.);
      vec2 q=abs((fract(sheet/panelSpan)-.5)*panelSpan);
      vec2 margin=panelSpan*.5-q;
      float edge=min(min(margin.x,margin.y),(margin.x+margin.y-.23)*.7071);
      float aa=clamp(fwidth(edge),.002,.06);
      float topPlate=smoothstep(.021-aa,.021+aa,edge);
      float lip=1.-smoothstep(.006,.014+aa,abs(edge-.050));
      vec2 id=floor(sheet/panelSpan);
      float variation=fract(sin(dot(id,vec2(19.119,73.37)))*3719.215);
      vec4 lighting=texture2D(irradiance,(p-vec2(-12.,-51.))/vec2(32.,30.));
      float wallDistance=lighting.a*6.;
      float contact=smoothstep(.39,.81,wallDistance);
      diffuseColor.rgb*=mix(.20,.70+variation*.38,topPlate);
      diffuseColor.rgb+=vec3(.043,.061,.097)*lip;
    `),t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(.81,.43+.17*variation,topPlate);
    `),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float wire=1.-smoothstep(.014,.030+aa,abs(wallDistance-.87));
      float shoulder=exp(-abs(wallDistance-.87)*13.);
      float current=pow(.5+.5*cos((p.x*.51-p.y*.69)-deckClock*1.55),10.);
      vec3 tint=lighting.rgb/max(.095,max(lighting.r,max(lighting.g,lighting.b)));
      float engraving=(1.-smoothstep(.008,.018+aa,abs(edge-.105)))*step(.62,variation)*smoothstep(.30,.70,q.x);
      totalEmissiveRadiance+=vec3(.057,.035,.107)*topPlate
        +lighting.rgb*(.070+.34*contact)*(.58+.42*topPlate)
        +tint*((.12+current*.75)*wire+.042*shoulder)
        +(.2+tint)*engraving*.095;
    `)},a}function fs(n,e,a,t){return new xe({uniforms:{clock:t,ink:{value:new Q(n)},fringe:{value:new Q(e)}},vertexShader:`
      varying vec2 panel;varying vec3 point;varying mat3 basis;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        vec3 n=normalize(mat3(modelMatrix)*normal);
        basis=mat3(normalize(cross(vec3(0.,1.,0.),n)),vec3(0.,1.,0.),n);
        panel=uv;gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      uniform vec3 ink,fringe;uniform float clock;varying vec2 panel;varying vec3 point;varying mat3 basis;
      float arc(float v,float width){return exp(-abs(v)*width);}
      void main(){
        vec3 view=normalize(cameraPosition-point);
        vec2 offset=vec2(dot(view,basis[0]),view.y)/max(.42,dot(view,basis[2]));
        vec2 deep=panel-offset*vec2(.044,.18),mid=panel-offset*vec2(.021,.082);
        float phase=point.x*.67-point.z*.43+clock*.65;
        float tube=.46+.20*sin(deep.x*5.7+phase*.55)+.09*sin(deep.x*12.-phase*.45);
        float filament=mid.y-(.47+.17*sin(mid.x*5.7+phase*.55));
        float cell=pow(.5+.5*cos(deep.x*57.),12.)*.34;
        vec3 c=vec3(.007,.014,.048)+ink*(.095+cell*.19+arc(deep.y-tube,5.)*.64);
        c+=mix(ink,fringe,smoothstep(.25,.90,mid.x))*(arc(filament,33.)*1.48+arc(filament+.13,62.)*.48);
        c+=fringe*arc(deep.y-tube-.12,19.)*.49;
        ${a===0?`
          // Layered bus bars fold into narrow channels at the ends.
          float bend=smoothstep(.24,.42,mid.x)-smoothstep(.75,.91,mid.x);
          float rail=abs(abs(mid.y-.50)-(.15+.11*bend));
          float courier=pow(.5+.5*cos(phase+deep.x*5.),12.);
          c=vec3(.004,.027,.052)+ink*(.18+.17*cell+arc(rail,7.)*.37);
          c+=ink*arc(rail,62.)*(.72+courier*2.3)+fringe*arc(rail-.073,67.)*.72;
        `:a===1?`
          // Refractive lamellae run diagonally behind the cover.
          float folds=deep.x*6.0+deep.y*.68+.14*sin(phase*.7);
          float fin=fract(folds);
          float intensity=.5+.5*cos(mid.x*4.+phase-deep.y*1.4);
          c=vec3(.025,.009,.085)+mix(ink,fringe,fin*.64)*
            (.17+.53*pow(fin,2.)+arc(fin-.91,19.)*(.32+intensity*.89));
          c+=ink*arc(mid.y-.27-.19*mid.x,22.)*(.25+intensity);
        `:a===3?`
          float ranks=fract(deep.x*15.+.28*deep.y);
          float mask=smoothstep(.2,.3,ranks)*(1.-smoothstep(.75,.85,ranks));
          c=mix(c,ink*(.11+mask*(.31+.75*arc(deep.y-.5,6.))),.70);
        `:""}
        float lip=arc(panel.y-.045,47.)+arc(panel.y-.957,61.);
        c+=ink*(lip*.87+.095*pow(1.-abs(dot(view,basis[2])),2.));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function hs(n){return new xe({uniforms:{clock:n},vertexShader:`
    varying vec3 wp; void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}
  `,fragmentShader:`
    uniform float clock;varying vec3 wp;
    float dial(vec2 q,float radius){return exp(-abs(length(q)-radius)*49.);}
    void main(){
      vec2 p=wp.xz-vec2(2.9,-39.7);vec3 eye=normalize(cameraPosition-wp);
      vec3 c=vec3(.009,.016,.049);
      for(int i=4;i>=0;i--){
        float depth=float(i)*.21;vec2 q=p-eye.xz/max(.26,eye.y)*depth;
        float a=atan(q.y,q.x);float spin=(mod(float(i),2.)-.5)*clock*.24;
        float notch=smoothstep(-.58,-.40,cos((a+spin)*float(5+i)));
        vec3 color=mix(vec3(.21,.046,.8),vec3(.01,.68,.88),float(i)*.20);
        c+=color*(dial(q,1.32-float(i)*.21)*(.24+1.32*notch)+exp(-length(q)*4.)*.27)/(1.+depth);
      }
      float rim=dial(p,1.47);c+=vec3(.89,.29,.08)*rim*1.5;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}function ds(n,e,a){n.customProgramCacheKey=()=>"maze-anodized-metal",n.onBeforeCompile=t=>{t.uniforms.mazeLight={value:e},t.uniforms.deckY={value:a},t.vertexShader=`varying vec3 casingWorld;
`+t.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
casingWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`uniform sampler2D mazeLight;uniform float deckY;varying vec3 casingWorld;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec2 coords=(casingWorld.xz-vec2(-12.,-51.))/vec2(32.,30.);
      vec3 bounce=texture2D(mazeLight,clamp(coords,0.,1.)).rgb;
      float up=casingWorld.y-deckY;
      float grazing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.4);
      float facing=.65+.35*abs(inverseTransformDirection(normal,viewMatrix).x);
      float lobe=exp(-abs(up-1.18)*1.9)+.52*exp(-abs(up-.17)*3.);
      totalEmissiveRadiance+=bounce*facing*((.033+.098*lobe)+.16*grazing);
    `)}}const us=5.35,qt=-36.05,Ra=1.55,Aa=6.95,Da=(Ra+Aa)/2,da=Da-2.175,ps=Da+2.175,$t=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],Jt=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],zo=[[8.7,-47],[-9,-47],[-9,-26]],ms=[[0,1.28,$t],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,Jt],[2,1.46,zo],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,qt],[da,qt]]],[2,us,[[da,qt],[ps,qt]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],At=["#29dcf2","#846cff","#cf50af","#a78ada"],gs=["#8984ff","#ee8cdb","#ff93c4","#ffca82"],Ht=ms.flatMap(([n,e,a,t=!1])=>a.slice(1).map(([o,s],r)=>{const[l,i]=a[r],h=Math.hypot(o-l,s-i);return{ax:l,az:i,bx:o,bz:s,dx:(o-l)/h,dz:(s-i)/h,length:h,zone:n,h:e,mural:t,bays:t?1:Math.max(1,Math.round(h/2.95))}}));function gt(n,e=1){return new Ue({color:new Q(n).multiplyScalar(e)})}function vt(n,e,a){return new _e({color:n,roughness:e,metalness:a,envMapIntensity:.67})}function vs(n,e,a){const t=n*.5,o=e*.5,s=Math.min(a,e*.4,n*.21),r=new Ct;return r.moveTo(-t+s,-o),r.lineTo(t-s*.42,-o),r.lineTo(t,-o+s*.42),r.lineTo(t,o-s),r.lineTo(t-s,o),r.lineTo(-t+s*.42,o),r.lineTo(-t,o-s*.42),r.lineTo(-t,-o+s),r.closePath(),r}function xs(n,e,a){const t=e.terrace,o=new ye,s=new Map,r={value:0},l=vt("#263351",.37,.56),i=vt("#465473",.36,.63),h=vt("#121b32",.46,.41),c=vt("#848aa2",.27,.72),f=["#22586c","#494580","#664060","#665460"].map(R=>vt(R,.32,.55)),g=At.map(R=>gt(R,2.2)),S=At.map(R=>gt(R,.63)),b=vt("#101044",.59,.18),M=gt("#79a0ff",1.64),m=ns(r),d=At.map((R,N)=>fs(R,gs[N],N,r)),v=cs(Ht,At),w=ls(v,r);for(const R of[l,i,h,c,...f])ds(R,v,t);function C(R,N,W,Z,te,K=0){K&&R.rotateY(K),R.translate(W,Z,te),s.has(N)||s.set(N,[]);const ae=R.index?R.toNonIndexed():R;s.get(N).push(ae),R.index&&R.dispose()}function x(R,N,W,Z,te,K,ae,ne=.025,X=0){const ue=ne?new Re(Z,te,K,1,Math.min(ne,Z*.24,te*.24,K*.24)):new Et(Z,te,K);C(ue,ae,R,N,W,X)}const _=e.center(e.exit),k=-26.26,P=[[_-2.63,k],[_+2.63,k]],z=[...$t,...P,...Jt,...zo.slice(1,-1)],y=new Ct(z.map(([R,N])=>new ve(R,-N))),E=new xt(y,{depth:.56,bevelEnabled:!1});E.rotateX(-Math.PI/2),C(E,l,0,t-.56,0);const A=new Po(y);A.rotateX(-Math.PI/2),C(A,w,0,t+.003,0);function B(R,N){let W=!1;for(let Z=0,te=z.length-1;Z<z.length;te=Z++){const[K,ae]=z[Z],[ne,X]=z[te];ae>N!=X>N&&R<K+(N-ae)*(ne-K)/(X-ae)&&(W=!W)}return W}const I=[[$t.at(-1),P[0]],[P[1],Jt[0]]];for(const[[R,N],[W,Z]]of I){const te=Math.hypot(W-R,Z-N),K=-Math.atan2(Z-N,W-R);x((R+W)/2,t+.16,(N+Z)/2,te,.32,.18,i,.03,K),x((R+W)/2,t+.325,(N+Z)/2,te,.022,.11,M,.008,K)}x(_,t-.17,-24.65,5.55,.34,4.76,l),x(_,t-.047,-24.65,5.5,.098,4.73,w),x(2.5,t-.94,-40,47,.18,39,gt("#10122f"),.07);for(const R of[-1,1]){const N=_+R*2.63;x(N,t+.19,-24.59,.19,.38,4,i),x(N,t+.39,-24.59,.08,.035,3.98,g[0],.012)}function D(R,N,W,Z,te,K,ae,ne,X,ue){const we=vs(K,ae,ne),pe=X?new xt(we,{depth:X,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new Po(we);if(!X){const he=pe.attributes.uv,$=pe.attributes.position;for(let fe=0;fe<$.count;fe++)he.setXY(fe,$.getX(fe)/K+.5,$.getY(fe)/ae+.5)}C(pe,ue,R.ax+R.dx*N-R.dz*Z*te,t+W,R.az+R.dz*N+R.dx*Z*te,-Math.atan2(R.dz,R.dx)+(te<0?Math.PI:0))}for(const R of Ht){const{ax:N,az:W,bx:Z,bz:te,length:K,dx:ae,dz:ne,h:X,zone:ue,bays:we}=R,pe=-Math.atan2(ne,ae),he=($,fe,Ce,Me,be,Te,it,Ne)=>x(N+ae*$-ne*Ce,t+fe,W+ne*$+ae*Ce,Me,be,Te,it,Ne,pe);he(K*.5,X*.5,0,K+.18,X,.61,h,.08),he(K*.5,.12,0,K+.26,.23,.87,l,.055),he(K*.5,X-.04,0,K+.23,.15,.79,b,.045);for(const $ of[-1,1]){he(K*.5,.185,.418*$,K+.17,.043,.035,S[ue],.009),he(K*.5,X+.043,.377*$,K+.25,.051,.075,M,.012);const fe=K/we;for(let Ce=0;Ce<we;Ce++){const Me=(Ce+.5)*fe,be=fe-.11;if(D(R,Me,X*.52,.309,$,be,X*.8,.22,.059,f[ue]),be<.84)continue;if(R.mural){D(R,Me,X*.54,.392,$,be*.963,X*.83,.23,.031,i),D(R,Me,X*.54,.445,$,be*.93,X*.79,.19,0,m);continue}const Te=be*.87,it=X*.33,Ne=X*.62;D(R,Me,Ne,.388,$,Te,it,.18,.027,c),D(R,Me,Ne,.435,$,Te-.065,it-.047,.15,0,h),D(R,Me,Ne,.437,$,Te-.18,it-.129,.12,0,d[ue]),D(R,Me-.025,X*.304,.392,$,be*.86,X*.165,.1,.048,l),D(R,Me,X*.848,.386,$,be*.9,X*.092,.064,.042,i);const Lt=Me+$*be*.24;he(Lt,X*.298,.452*$,be*.21,.031,.018,g[ue],.006);for(let We=0;We<3;We++)he(Me-$*(be*.3-We*.073),X*.305,.451*$,.027,X*.08,.014,h,.004)}}for(const[$,fe]of[[N,W],[Z,te]])x($,t+X*.5,fe,.6,X+.01,.6,l,.095,pe),x($,t+X+.047,fe,.8,.048,.8,M,.022,pe),x($,t+X+.075,fe,.64,.026,.64,b,.014,pe)}for(const R of Ht.filter(({length:N,h:W,zone:Z})=>N>3.8&&W>=1.8&&Z<2)){const{ax:N,az:W,dx:Z,dz:te,length:K,h:ae,zone:ne}=R,X=-Math.atan2(te,Z),ue=Math.min(2.44,K*.52),we=K*.19,pe=7;for(let he=0;he<pe;he++){const $=he/(pe-1),fe=we+$*ue,Ce=.17+.53*Math.sin($*Math.PI*.78),Me=new Re(.095,Ce,.49,1,.031);Me.rotateZ(-.38);const be=N+fe*Z,Te=W+fe*te;C(Me,i,be,t+ae+Ce*.41,Te,X),x(be+.16*Ce*Z,t+ae+Ce*.85,Te+.16*Ce*te,.107,.034,.43,he===pe-1?g[ne]:S[ne],.007,X)}}const O=new se(.2126,.7152,.0722),G=gt(At[1],2.2),oe=R=>new se(R.color.r,R.color.g,R.color.b).dot(O);G.color.multiplyScalar(oe(g[0])/oe(G));function ie(R,N,W,Z,te,K){const ae=[[0,0],[.35,0],[.35,W-.99],[.98,W-.38],[Z,W-.38],[Z+.2,W-.17],[Z+.2,W],[.8,W],[0,W-.83]],ne=new Ct;ae.forEach(([we,pe],he)=>ne[he?"lineTo":"moveTo"](we*te,pe)),ne.closePath();const X=new xt(ne,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});C(X,l,R,t,N-.16);const ue=[[.22,.36],[.22,W-.93],[.9,W-.25],[Z+.03,W-.25]];for(let we=1;we<ue.length;we++){const[pe,he]=ue[we-1],[$,fe]=ue[we],Ce=new Re(Math.hypot($-pe,fe-he)+.016,.048,.042,1,.012);Ce.rotateZ(Math.atan2(fe-he,($-pe)*te)),C(Ce,K,R+(pe+$)*.5*te,t+(he+fe)*.5,N+.244)}return{x:R+.15*te,z:N}}const Se=[];for(const[R,N,W]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])Se.push(ie(Ra,R,N,W,1,g[0]),ie(Aa,R,N,W,-1,G));const st=new Be(1.62,1.62,.018,72);C(st,i,2.9,t+.013,-39.7);const qe=new Sa(1.48,88);qe.rotateX(-Math.PI*.5),C(qe,hs(r),2.9,t+.026,-39.7);for(let R=0;R<32;R++){const N=Math.PI*2*R/32;x(2.9+1.55*Math.cos(N),t+.025,-39.7+1.55*Math.sin(N),R%4===0?.085:.045,.012,.025,R%4===0?g[3]:c,.002,-N)}const ee={x:3.55,y:t+6.08,z:-50.65},He=(R,N,W)=>C(new wt(R,N,12,108),W,ee.x,ee.y,ee.z);He(2.73,.185,l),He(2.75,.066,gt("#87f1ff",2.15)),He(2.48,.034,g[1]);for(let R=0;R<3;R++){const N=new wt(3.03,.037,7,48,Math.PI*.41);N.rotateZ(R*Math.PI*(2/3)+.45),C(N,R===1?g[3]:g[2],ee.x,ee.y,ee.z+.19)}for(let R=0;R<8;R++){const N=R*Math.PI*.25-.13,W=ee.x+Math.cos(N)*2.72,Z=ee.y+Math.sin(N)*2.72,te=new Re(.18,.37,.37,2,.042);te.rotateZ(N),C(te,i,W,Z,ee.z+.045)}const Fe=new ye;for(const[R,N]of[[.79,S[2]],[1.06,g[0]]]){const W=new le(new wt(R,.022,7,52),N);W.rotation.x=R,Fe.add(W)}const mt=new le(new Fo(.41,1),g[2]);mt.scale.y=1.57,Fe.add(mt),Fe.traverse(R=>R.layers.enable(3)),Fe.position.set(ee.x,ee.y,ee.z),o.add(Fe);for(const[R,N]of s){const W=so(N);if(!W)throw new Error("Could not merge maze geometry.");const Z=new le(W,R);Z.receiveShadow=R===w||R===l,R!==w&&Z.layers.enable(3),o.add(Z),N.forEach(te=>te.dispose())}const rt=rs(o,t);return is(o,a,t,y),n.add(o),{outerRim:[P[1],...Jt,...zo.slice(1,-1),...$t,P[0]],onFloor(R,N){return N>=k?Math.abs(R-_)<2.43:B(R,N)},blocked(R,N){for(const[[W,Z],[te,K]]of I){const ae=te-W,ne=K-Z,X=H.clamp(((R-W)*ae+(N-Z)*ne)/(ae*ae+ne*ne),0,1);if(Math.hypot(R-W-ae*X,N-Z-ne*X)<.29)return!0}return N>-26.75&&N<-22.43&&Math.abs(Math.abs(R-_)-2.63)<.26||Se.some(W=>Math.abs(W.x-R)<.36&&Math.abs(W.z-N)<.39)?!0:Ht.some(({ax:W,az:Z,dx:te,dz:K,length:ae})=>{const ne=H.clamp((R-W)*te+(N-Z)*K,0,ae);return Math.hypot(R-W-te*ne,N-Z-K*ne)<.63})},update(R){r.value=R,rt(R),Fe.rotation.set(.19*Math.sin(R*.4),R*.36,R*.17)}}}const{lerp:ot}=H,ce=n=>Math.sin(Math.PI*n),Ye=n=>new Q(n);function Ms(){const e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let o=0;o<64;o++){const s=Math.cos(o*Math.PI*.5),r=Math.cos(t*Math.PI*.5),l=(Math.floor(o/4)+Math.floor(t/4))%2,i=Math.round(244+(l?s+.34*r:r+.34*s)*6+Math.sin((o*3+t)*Math.PI/16)*1.8);e.set([i,i,i,255],(t*64+o)*4)}const a=new wa(e,64,64);return a.wrapS=a.wrapT=an,a.repeat.set(6,5),a.magFilter=ya,a.minFilter=nn,a.generateMipmaps=!0,a.anisotropy=4,a.colorSpace=nt,a.needsUpdate=!0,a}function Qe(n,e,a,t,o,s){const r=new Ve(1,1,a,t),l=r.attributes.position,i=r.attributes.uv,h=[];for(let c=0;c<l.count;c++){const f=i.getX(c),g=i.getY(c),S=o(f,g),b=s(f,g);l.setXYZ(c,S.x,S.y,S.z),h.push(b.r,b.g,b.b)}return r.setAttribute("color",new re(h,3)),r.computeVertexNormals(),q(n,r,e)}function Ee(n,e,a,t,o=22){const s=Array.from({length:o+1},(r,l)=>e(l/o));return q(n,new St(new dt(s),o*2,a,6,!1),t)}function Ke(n,e,a){const t=ot(1.6,1.75,a)-.125*ce(a),o=.18+.065*(1-ce(a))+.029*Math.cos(4*Math.PI*a),s=a+.26*(1-e),r=(.082*Math.sin(4*Math.PI*s)+.031*Math.sin(8*Math.PI*s+.5))*ce(e)*(.38+.62*ce(a)),l=a-(.1+.48*(1-e)),i=.08*(Math.exp(-(l*l)/.006)-.58*Math.exp(-((l+.1)**2)/.012))*ce(e),h=.05*ce(e)+r+i;return L(n*(e*(1.19-.074*ce(a))+.77*h),ot(t,o,e)-.05*ce(e)+.61*h,ot(-1.09,1.12,a)+.043*ce(e)*(2*a-1))}function Dt(n,e,a){const t=Ke(n,a,1),o=Math.exp(-((a-.66)**2)/.022),s=t.x*(.52+.34*o),r=.087*Math.sin(e*3*Math.PI+a*1.35)*ce(e)*ce(a)*(1-.68*o);return L(ot(t.x,s,e),t.y-.072*e*a+.035*r,t.z+.026+.107*e*a+r)}function bs(n){const e=new ye,a=Ms(),t=new _e({map:a,vertexColors:!0,side:Pe,roughness:.89,bumpMap:a,bumpScale:.0014}),o=t.clone();o.onBeforeCompile=k=>{k.fragmentShader=k.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},o.customProgramCacheKey=()=>"backlit-tent-door";const s=Ye("#af462a"),r=Ye("#e97b41"),l=Ye("#ff9a52"),i=Ye("#653b36"),h=Ye("#a3543e"),c=V("#bc673c"),f=V("#753f32"),g=V("#c9a478"),S=V("#76462f"),b=V("#586162"),M=q(e,new Re(2.22,.14,2.1,2,.046),V("#513c39"),0,.095,-.015);M.name="Groundsheet and raised floor";for(const k of[-1,1]){Qe(e,t,32,40,(I,D)=>Ke(k,I,D),(I,D)=>{const O=.16+.32*I+.14*ce(D)+.07*Math.sin(4*Math.PI*(D+.26*(1-I)))*ce(I),G=Math.exp(-((D-(.63-.45*I))**2)/.018)*ce(I),oe=Math.exp(-((D-(.49-.42*I))**2)/.014)*ce(I);return r.clone().lerp(s,O+.44*G).lerp(l,.21*(1-I)+.12*D+.37*oe)}),Qe(e,t,6,28,(I,D)=>{const O=Ke(k,1,D);return O.x-=k*ot(.085,.015,I),O.y=ot(n(O.x,O.z)-.013,O.y-.012,I),O},(I,D)=>i.clone().lerp(h,.12+.51*I+.09*ce(D))),Ee(e,I=>Ke(k,1,I),.016,f);for(const I of[.33,.69])Ee(e,D=>{const O=Ke(k,D,I);return O.x+=k*.004,O.y+=.004,O},.006,c);Qe(e,t,20,25,(I,D)=>Dt(k,I,D),(I,D)=>r.clone().lerp(s,.25+.37*ce(I)*ce(D)).lerp(l,.09+.19*I)),Ee(e,I=>Dt(k,1,I),.012,c),Ee(e,I=>Dt(k,0,I),.014,f);const P=Dt(k,.6,.66);Ae(e,P.clone().add(L(-.062,-.016,.016)),P.clone().add(L(.062,.016,.016)),.011,.011,g);const z=(I,D)=>Math.sin(2*Math.PI*(I*(1.72+.34*D)+.23*Math.sin(D*3.3)+.36*D+.046*k)),y=(I,D)=>{const O=.99*(1-D)+.008,G=Math.max(0,1-D/.67),oe=.35*G**.86*(1+.11*Math.sin(8*D+k)),ie=z(I,D)*ce(I)*(.24+.76*ce(.93*D))*(1-.65*D);return L(k*ot(oe,O,I),.147+1.4*D+.02*ie,.838+.037*ce(D)+.092*ie-.068*G*(1-I))},E=Ye("#9e4227"),A=Ye("#ed8b2f"),B=Ye("#ffd46b");Qe(e,o,36,32,y,(I,D)=>{const O=y(I,D),G=Math.exp(-((O.x+.08)**2/.37+(O.y-.58)**2/.34)),oe=.26+.46*G+.26*z(I,D)*ce(I)+.08*D;return E.clone().lerp(A,oe).lerp(B,G*(.29+.23*z(I,D)))}),Ee(e,I=>y(1,I),.011,c),Ee(e,I=>y(0,I*.67),.008,S),k===1&&Ee(e,I=>y(0,.67+I*.33),.006,c),Ee(e,I=>y(I,0),.013,f),Qe(e,t,6,16,(I,D)=>{const O=y(1,D);return O.z-=I*1.8,O.y-=.058*I*D,O},(I,D)=>s.clone().lerp(i,.2+.37*I+.26*(1-D)));for(const I of[0,1]){Qe(e,t,6,8,(G,oe)=>{const ie=I===1?1-G*(.124*(1-oe)+.002):G*(.124*(1-oe)+.002),Se=Ke(k,.84+.15*(1-oe),ie);return Se.x+=k*.006,Se.y+=.004,Se},(G,oe)=>h.clone().lerp(s,.34+.2*oe));const D=Ke(k,.97,I),O=L(k*1.44,0,I===1?1.36:-1.27);O.y=n(O.x,O.z)+.027,Ee(e,G=>D.clone().lerp(O,G).add(L(0,-.025*ce(G),0)),.007,g,6),Ae(e,O.clone().add(L(0,-.054,0)),O.clone().add(L(k*.022,.043,.01)),.011,.01,b)}}Qe(e,t,12,12,(k,P)=>L((2*k-1)*(1.12*(1-P)+.008),.073+1.51*P,-1.05),(k,P)=>h.clone().lerp(r,.14+.32*P));for(const k of[-1,1])Qe(e,t,10,8,(P,z)=>{const y=Dt(k,P,1),E=y.x*(.93+.07*z),A=y.z-.14*(1-z)-.02;return L(E,ot(n(E,A)-.012,y.y,z),A)},(P,z)=>i.clone().lerp(h,.42*z));const m=V("#526868"),d=V("#415658");q(e,new Re(.52,.075,1.38,3,.035),m,-.42,.198,-.12);for(const k of[-.64,-.39,-.14,.11,.36])Ee(e,P=>L(-.666+.493*P,.235+.004*ce(P),k+.016*ce(P)),.0035,d,8);const v=q(e,new Be(.094,.094,.5,22),m,-.42,.28,-.69);v.rotation.z=Math.PI*.5;const w=-.055,C=.49,x=V("#574536");q(e,new Be(.074,.081,.035,12),x,w,.18,C);const _=new _e({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return q(e,new on(.049,.059,3,12),_,w,.267,C),q(e,new Ma(.077,.047,12),x,w,.351,C),Ee(e,k=>L(w+.057*Math.cos(k*Math.PI),.346+.071*Math.sin(k*Math.PI),C),.005,x,14),Ee(e,k=>Ke(1,0,k),.017,c),e}function ws(){const n=new ye,e={value:0},a=ze(97),t=new xe({uniforms:{time:e},side:Pe,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let o=0;o<8;o++){const s=o*2.4,r=o===0?0:.2*a(),l=o===0?.88:.28+.48*a(),i=new Be(.003,.11+.035*a(),l,9,8,!0),h=i.attributes.position;for(let f=0;f<h.count;f++){const g=i.attributes.uv.getY(f),S=1+.74*Math.sin(Math.PI*g);h.setXYZ(f,h.getX(f)*S+.1*Math.sin(s)*g*g,h.getY(f)+l/2,h.getZ(f)*S+.14*Math.cos(s)*g*g)}const c=new le(i,t);c.position.set(r*Math.sin(s),0,r*Math.cos(s)),n.add(c)}return{group:n,time:e}}const Ft={west:-19.5,east:17.5,south:21.5,north:-16};function ys(n,e){const{west:a,east:t,south:o,north:s}=Ft;if(!e)return[[a,o],[t,o],[t,s],[a,s]];const r=[],l=[];for(let i=0;i<=16;i++){const h=H.lerp(n.entrance,n.exit,i/16),c=n.center(h),f=n.width(h)+.55;r.push([c-f,h]),l.push([c+f,h])}return[[a,o],[t,o],[t,n.entrance],...l,...e.outerRim,...r.reverse(),[a,n.entrance]]}function Ss(n){const e=n.map(([M,m])=>new ve(M,m)),a=.78,t=n.map(([M,m],d)=>{const v=e[d].clone().sub(e[(d+e.length-1)%e.length]).normalize(),w=e[(d+1)%e.length].clone().sub(e[d]).normalize(),C=a/Math.max(.42,1+v.dot(w));return new ve(M-C*(v.y+w.y),m+C*(v.x+w.x))}),o=new sn().setFromPoints(t).getCenter(new ve),s=Math.max(...t.map(M=>M.distanceTo(o))),r=t.length,l=[0],i=[],h=[],c=[];for(let M=0;M<r;M++)l.push(l[M]+t[M].distanceTo(t[(M+1)%r]));const f=Math.round(l[r]/1.55);function g(M,m,d){for(let v=0;v<=r;v++){const w=t[v%r];i.push(o.x+(w.x-o.x)*M,m,o.y+(w.y-o.y)*M),h.push(l[v]/l[r]*f,d)}}const S=9;g(1,-10,(-10-S)/1.6);for(let M=0;M<=24;M++){const m=M*Math.PI/48;g(Math.cos(m),S+s*.64*Math.sin(m),m*s/1.6)}for(let M=0;M<25;M++)for(let m=0;m<r;m++){const d=M*(r+1)+m,v=d+r+1;c.push(d,v,d+1,d+1,v,v+1)}const b=new Ie;return b.setAttribute("position",new re(i,3)),b.setAttribute("uv",new re(h,2)),b.setIndex(c),b}function Cs(n,e,a){const t=ys(e,a),o=matchMedia("(prefers-reduced-motion: reduce)"),s={contact:{value:new se},age:{value:1},still:{value:0}},r=new xe({uniforms:s,transparent:!0,depthWrite:!1,side:Pe,blending:ut,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),l=new le(Ss(t),r);l.name="Finale boundary dome",l.renderOrder=3,l.visible=!1,n.add(l);let i=-1/0;return{blocked(h,c,f,g){let S=!1;for(let b=0,M=t.length-1;b<t.length;M=b++){const[m,d]=t[b],[v,w]=t[M];d>c!=w>c&&h<(v-m)*(c-d)/(w-d)+m&&(S=!S)}return S?!1:(g-i<1.12||(i=g,s.contact.value.copy(f),l.visible=!0),!0)},update(h){const c=h-i;l.visible=c<1,s.age.value=Math.min(1,c),s.still.value=o.matches?1:0}}}const eo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Tt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ks=new rn(-1,1,1,-1,0,1);class Ps extends Ie{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const _s=new Ps;class Wo{constructor(e){this._mesh=new le(_s,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ks)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class zs extends Tt{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof xe?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=kt.clone(e.uniforms),this.material=new xe({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wo(this.material)}render(e,a,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ua extends Tt{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,t){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class Ts extends Tt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Is{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const t=e.getSize(new ve);this._width=t.width,this._height=t.height,a=new Mt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bt}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zs(eo),this.copyPass.material.blending=cn,this.clock=new ln}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let t=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),r.needsSwap){if(t){const l=this.renderer.getContext(),i=this.renderer.state.buffers.stencil;i.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),i.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}ua!==void 0&&(r instanceof ua?t=!0:r instanceof Ts&&(t=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const t=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(t,o),this.renderTarget2.setSize(t,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(t,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Rs extends Tt{constructor(e,a,t=null,o=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=t,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(e,a,t){const o=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const As={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Pt extends Tt{constructor(e,a=1,t,o){super(),this.strength=a,this.radius=t,this.threshold=o,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Mt(s,r,{type:bt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Mt(s,r,{type:bt});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const g=new Mt(s,r,{type:bt});g.texture.name="UnrealBloomPass.v"+c,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),s=Math.round(s/2),r=Math.round(r/2)}const l=As;this.highPassUniforms=kt.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xe({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const i=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(i[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ve(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new se(1,1,1),new se(1,1,1),new se(1,1,1),new se(1,1,1),new se(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=kt.clone(eo.uniforms),this.blendMaterial=new xe({uniforms:this.copyUniforms,vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader,blending:ut,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Q,this._oldClearAlpha=1,this._basic=new Ue,this._fsQuad=new Wo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let t=Math.round(e/2),o=Math.round(a/2);this.renderTargetBright.setSize(t,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(t,o),this.renderTargetsVertical[s].setSize(t,o),this.separableBlurMaterials[s].uniforms.invSize.value=new ve(1/t,1/o),t=Math.round(t/2),o=Math.round(o/2)}render(e,a,t,o,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=t.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let i=0;i<this.nMips;i++)this._fsQuad.material=this.separableBlurMaterials[i],this.separableBlurMaterials[i].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[i].uniforms.direction.value=Pt.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[i]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[i].uniforms.colorTexture.value=this.renderTargetsHorizontal[i].texture,this.separableBlurMaterials[i].uniforms.direction.value=Pt.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[i]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[i];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const a=[],t=e/3;for(let o=0;o<e;o++)a.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new xe({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new xe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Pt.BlurDirectionX=new ve(1,0);Pt.BlurDirectionY=new ve(0,1);const Zt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ds extends Tt{constructor(){super(),this.uniforms=kt.clone(Zt.uniforms),this.material=new fn({name:Zt.name,uniforms:this.uniforms,vertexShader:Zt.vertexShader,fragmentShader:Zt.fragmentShader}),this._fsQuad=new Wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},hn.getTransfer(this._outputColorSpace)===dn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===un?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pn?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mn?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vn?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xn?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mn&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ge={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},yt={x:-1.28,z:5.38},ft=2.8,Fs=44.95,{smoothstep:ht,lerp:To}=H;function Xe(n){const e=Math.max(0,n-ft),a=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),t=1.49+.47*ht(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:a,half:t}}function Es(n,e){const a=(n-ge.x)/ge.rx,t=(e-ge.z)/ge.rz,o=Math.atan2(t,a);return Math.hypot(a,t)/(1+.047*Math.sin(5*o+.5)+.033*Math.cos(3*o-.9)+.021*Math.sin(8*o))}function Ge(n,e){const a=Es(n,e);if(e<ft)return a;const{center:t,half:o}=Xe(e),s=Math.abs(n-t)/o,r=ht(e,ft,ft+1),l=Math.max(0,.38-Math.abs(a-s));return To(a,Math.min(a,s)-l*l/(4*.38),r)}function Bs(n){const t=[],o=[],s=[],r=[],l=ge.z-ge.rz*1.33;for(let h=0;h<=246;h++){const c=To(l,Fs,h/246),{center:f,half:g}=Xe(c),S=(c-ge.z)/(ge.rz*1.33),b=ge.rx*1.34*Math.sqrt(Math.max(0,1-S*S)),M=c>=ft-1,m=Math.min(b>0?ge.x-b:1/0,M?f-g*1.44:1/0),d=Math.max(b>0?ge.x+b:-1/0,M?f+g*1.44:-1/0);for(let v=0;v<=74;v++){const w=Number.isFinite(m)?To(m,d,v/74):ge.x;if(t.push(w,-c,0),s.push(ge.level-n(w,c)),r.push((w-f)/g,c-ft),v<74&&h<246){const C=h*75+v,x=C+74+1;o.push(C,x,C+1,C+1,x,x+1)}}}const i=new Ie;return i.setIndex(o),i.setAttribute("position",new re(t,3)),i.setAttribute("bankDepth",new re(s,1)),i.setAttribute("riverCoord",new re(r,2)),i}function Ns(n){const{center:e,half:a}=Xe(n);return e+a*1.35+1.18}function Yt(n,e){return ht(e,4.5,7)*(1-ht(e,20.5,24))*(1-ht(Math.abs(n-Ns(e)),.65,1.18))}function Ls(n,e,a){const t=ze(12428),o=["#737982","#8c8891","#9a9085","#78777d"].map(f=>V(f));for(const[f,g,S]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let b=0;b<S;b++){const M=f+(t()-.5)*3.15,{center:m,half:d}=Xe(M),v=m+g*d*(.77+t()*.47),w=.063+t()**3*.37,C=De(n,v,e(v,M)+w*.15,M,w,w*(.36+t()*.24),w*.73,o[b%4],t);w>.3&&Bt(C,t(),t(),t(),t())}const s=[],r=[],l=new Q("#486951"),i=new Q("#bfc679"),h=new Q;for(const[f,g]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let S=0;S<12;S++){const b=f+(t()-.5)*2.6,{center:M,half:m}=Xe(b),d=M+g*m*(1.03+t()*.17),v=e(d,b);for(let w=0;w<11;w++){const C=t()*Math.PI*2,x=.12+t()*.37,_=x*(.21+.55*t()),k=.01+t()*.017,P=d+(t()-.5)*.16,z=b+(t()-.5)*.16,y=Math.cos(C),E=Math.sin(C),A=(B,I)=>[P+y*_*B*B+E*k*(1-B)*I,v+x*(B-.15*B*B),z+E*_*B*B-y*k*(1-B)*I];for(const[B,I]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])s.push(...A(B,I)),h.copy(l).lerp(i,B*.86),r.push(h.r,h.g,h.b)}}const c=new Ie;c.setAttribute("position",new re(s,3)),c.setAttribute("color",new re(r,3)),c.computeVertexNormals(),n.add(new le(c,new _e({vertexColors:!0,side:Pe,roughness:.88})));for(const[f,g,S]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:b,half:M}=Xe(f),m=b+g*M,d=De(n,m,a-.11,f,S,S*.57,S*.86,o[1],t);Bt(d,t(),t(),t(),t())}}function Us(){const n=ze(9307),e=19,a=[],t=new Ie;t.setAttribute("position",new re([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),t.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),t.computeVertexNormals();const o=new io(t,new _e({side:Pe,roughness:.67}),e),s=new ro;for(let l=0;l<e;l++)a.push({distance:(l+n()*.74)*32/e,speed:.51+n()*.16,lane:(n()-.5)*1.24,twist:n()*6.28,size:.64+n()*.36}),o.setColorAt(l,new Q(["#c9a05b","#9eaa58","#b07b50"][l%3]));o.frustumCulled=!1;function r(l){a.forEach(({distance:i,speed:h,lane:c,twist:f,size:g},S)=>{const b=(i+l*h)%32,M=ft+b,{center:m,half:d}=Xe(M);s.position.set(m+(c+.065*Math.sin(b*.71+f))*d,ge.level+.027,M),s.rotation.set(.046*Math.sin(l*.93+f),f+.19*b+.18*Math.sin(b*.8),.045*Math.cos(l+f)),s.scale.setScalar(g*ht(b,0,.65)*(1-ht(b,31.3,32))),s.updateMatrix(),o.setMatrixAt(S,s.matrix)}),o.instanceMatrix.needsUpdate=!0}return r(0),{mesh:o,update:r}}const Ws="/gs-not-so-tiny-game/assets/sky-BXRmyu8O.webp";function js(){const n=zt.load(Ws);n.colorSpace=nt,n.wrapS=bn;const e=new le(new Ao(112,64,32),new xe({uniforms:{panorama:{value:n},night:{value:0}},side:Do,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night;
    void main(){vec3 d=normalize(dir);float angle=atan(d.x,-d.z);float u=angle/6.28318530718;float h=asin(d.y);
    vec2 uv=vec2((u+.19)*2.,clamp(.17+h*.87,0.,1.));
    // The panorama repeats after one turn. Use the short angular difference at the join.
    vec2 dx=dFdx(uv),dy=dFdy(uv);
    dx.x-=2.*round(dx.x*.5);dy.x-=2.*round(dy.x*.5);
    vec3 sky=textureGrad(panorama,uv,dx,dy).rgb;
    sky=mix(sky,vec3(.024,.012,.076),smoothstep(.83,1.35,h));
    float horizon=exp(-abs(h-.02)*5.2);
    vec3 twilight=mix(vec3(.009,.008,.045),vec3(.094,.027,.241),horizon);
    float silk=.5+.5*sin(25.*h+8.*sin(angle*3.)+3.5*sin(angle*7.+h*6.));
    twilight+=vec3(.032,.021,.15)*silk*horizon;
    twilight+=sky*vec3(.041,.057,.11)*smoothstep(.045,.96,h);
    sky=mix(sky,twilight,night);
    gl_FragColor=vec4(sky*1.10,1.);
    #include <colorspace_fragment>
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function Vs(n,e,a){const t=new Mt(1,1,{type:bt,samples:2}),o=new Is(n,t);return o.addPass(new Rs(e,a)),o.addPass(new Pt(new ve(1,1),.28,.38,1.24)),o.addPass(new Ds),o}function Gs(n,e){const a={uniforms:{...kt.clone(pt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new ko(ge.x,ge.z,ge.rx,ge.rz)},dockCenter:{value:new ve(yt.x,yt.z-1.14)},worldToHull:{value:new ao}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
    void main(){depth=bankDepth;channel=riverCoord;wp=(modelMatrix*vec4(position,1.)).xyz;proj=textureMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 firePosition;uniform float clock;uniform mat4 worldToHull;uniform vec4 pondShape;uniform vec2 dockCenter;varying vec2 channel;
    varying vec4 proj;varying vec3 wp;varying float depth;
    void main(){
      vec3 local=(worldToHull*vec4(wp,1.)).xyz;
      float section=clamp(local.z/4.15+.5,0.,1.);
      float fullness=pow(max(0.,sin(section*3.14159265)),.72);
      float level=(local.y-.42*(1.-fullness))/.58;
      float span=.63*clamp(level/.18,0.,1.)+.32*clamp((level-.18)/.38,0.,1.)+.05*clamp((level-.56)/.44,0.,1.);
      if(abs(local.z)<2.075 && level>=0. && abs(local.x)<span*(.032+.54*fullness))discard;
      vec2 p=wp.xz;float d=length((p-pondShape.xy)/pondShape.zw);
      float current=smoothstep(.35,3.0,channel.y)*(1.-smoothstep(1.,1.45,abs(channel.x)));
      float travel=channel.y-clock*.73;
      float lane=channel.x+.08*sin(channel.y*.95)+.032*sin(travel*1.6);
      float ripples=sin(travel*5.8+sin(lane*9.+travel*.62)*1.6+lane*4.2);
      float filament=sin(lane*46.+1.5*sin(travel*1.4+lane*5.));
      float crest=sin(p.y*18.+p.x*3.+1.6*sin(p.x*2.1+clock*.48)+clock*1.55);
      float crossed=sin(p.x*8.-p.y*3.+clock*.82+sin(p.y*4.));
      vec2 leftImpact=p-vec2(-4.93,-1.59),rightImpact=p-vec2(-4.06,-1.72);
      float leftD=length(leftImpact*vec2(1.,.92)),rightD=length(rightImpact*vec2(.96,1.));
      float rings=.7*sin(leftD*21.-clock*3.5+.32*crossed)*exp(-1.9*leftD)
                 +.5*sin(rightD*26.-clock*3.9+.25*crest)*exp(-2.2*rightD);
      vec2 slope=vec2(crossed*.0019,crest*.0052+sin(p.y*6.8+clock*.65)*.003);
      slope+=rings*.007*normalize(p-vec2(-4.36,-1.57)+.0001);
      slope=mix(slope,vec2(filament*.0017,ripples*.0046),current);
      vec3 reflected=texture2D(tDiffuse,clamp(proj.xy/proj.w+slope,.002,.998)).rgb;
      float downriver=smoothstep(1.,7.,channel.y);
      float fresnel=pow(1.-max(0.,normalize(cameraPosition-wp).y),1.7);
      vec3 turquoise=mix(vec3(.005,.07,.105),vec3(.018,.35,.28),smoothstep(.38,1.05,d));
      turquoise=mix(turquoise,mix(vec3(.007,.155,.177),vec3(.035,.31,.25),1.-smoothstep(.06,.68,depth)),current);
      float lace=abs(sin(p.x*7.5+sin(p.y*5.+clock*.6))+sin(p.y*8.1+sin(p.x*4.-clock*.45)));
      float caustic=(1.-smoothstep(.025,.28,lace))*smoothstep(.28,.78,d);
      caustic*=.28+.72*pow(.5+.5*sin(2.5*p.y+1.6*p.x+.32*clock),2.);
      // Contact darkens the water tight against the hull and under the boards.
      float hullEdge=abs(local.x)-(.032+.54*fullness)*span;
      float nearHull=(1.-smoothstep(.0,.23,max(0.,hullEdge)))*(1.-smoothstep(1.95,2.11,abs(local.z)));
      vec2 nearDock=max(abs(p-dockCenter)-vec2(.82,1.20),0.);
      float underDock=1.-smoothstep(.0,.32,length(nearDock));
      turquoise*=1.-.31*max(nearHull,underDock);
      vec3 c=mix(turquoise,reflected,clamp(.14+.69*fresnel,0.,.86))
        +caustic*vec3(.035,.088,.068)*(1.-downriver*.88);
      c=mix(c,c*vec3(.71,.88,.95),downriver*.54);
      c+=smoothstep(.96,1.,crest)*smoothstep(.68,1.,crossed)*vec3(.14,.27,.24)*(1.-downriver*.95);
      // Specular firelight breaks into narrow highlights as the view and ripples change.
      float rake=sin(dot(p,vec2(4.8,5.9))-clock*1.31+1.2*sin(p.x*3.7-p.y*2.5+clock*.52));
      vec3 normal=normalize(vec3(-.10*crossed+.082*rake,1.,.105*crest+.092*rake+.09*rings));
      vec3 lightDir=normalize(firePosition-wp);
      float spec=pow(max(dot(normal,normalize(lightDir+normalize(cameraPosition-wp))),0.),61.);
      float fireReach=1.-smoothstep(3.,11.,length(firePosition.xz-p));
      c+=spec*vec3(1.80,.64,.14)*fireReach*(.78+.16*rake+.06*sin(clock*6.));
      float plume=exp(-dot(leftImpact*vec2(1.8,1.1),leftImpact*vec2(1.8,1.1)))+
                  .75*exp(-dot(rightImpact*vec2(2.2,1.3),rightImpact*vec2(2.2,1.3)));
      float foam=smoothstep(.34,.78,rings+.20*sin(p.x*29.+clock*1.4)*sin(p.y*36.-clock*.8));
      c+=plume*vec3(.012,.15,.126)+foam*vec3(.38,.58,.49);
      // Stretched highlights and intermittent foam drift downstream along each bend.
      float broken=smoothstep(.36,.83,.5+.5*sin(channel.y*1.42-clock*1.1+sin(lane*17.)));
      float threads=smoothstep(.80,.995,filament)*broken;
      float skims=smoothstep(.89,.995,ripples)*(.35+.65*broken);
      c+=current*(threads*vec3(.011,.041,.051)+skims*vec3(.018,.057,.067));
      float wet=smoothstep(-.012,.17,depth);
      gl_FragColor=vec4(c,mix(.34,.88,smoothstep(.0,.49,depth))*wet);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`},t=Bs(n),o=new pt(t,{shader:a,clipBias:.002,textureWidth:640,textureHeight:400,multisample:0});return o.position.y=ge.level,o.rotation.x=-Math.PI/2,o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=2,o}function Qt(n,e,a,t,o,s){const r=a.clone().sub(e),l=new Be(t*.39,t,r.length(),32,1,!0),i=new xe({transparent:!0,depthWrite:!1,side:wn,blending:ut,uniforms:{gain:{value:o},tint:{value:new Q(s)},time:{value:0}},vertexShader:`varying vec3 n,viewDir,world;varying float along;
    void main(){along=uv.y;n=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);
      world=w.xyz;viewDir=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 n,viewDir,world;varying float along;uniform vec3 tint;uniform float gain,time;
    void main(){
      float silhouette=pow(abs(dot(normalize(n),normalize(viewDir))),2.4);
      float ends=smoothstep(0.,.29,along)*(1.-smoothstep(.53,1.,along));
      float drift=.58+.42*smoothstep(-1.2,1.,sin(world.x*3.8+world.z*2.2+time*.27)+.4*sin(world.y*2.1-time*.39));
      gl_FragColor=vec4(tint*1.55,gain*ends*silhouette*drift);}`}),h=new le(l,i);return h.position.copy(e).lerp(a,.5),h.quaternion.setFromUnitVectors(new se(0,1,0),r.normalize().negate()),h.renderOrder=3,n.add(h),i}function uo(n,e,a,t,o,s,r){const l=new Ve(1,1,2,5),i=l.attributes.position,h=l.attributes.uv;for(let f=0;f<i.count;f++){const g=h.getY(f),S=h.getX(f)*2-1,b=Math.sin(Math.PI*(.015+.97*g))**.68*o;i.setXYZ(f,S*b,s*g+Math.sin(g*Math.PI)*t*.23+(1-Math.abs(S))*b*.38,g*t)}l.computeVertexNormals();const c=q(n,l,r,e.x,e.y,e.z);c.rotation.y=a}function Os(){const n=[],e=[],a=[],o=[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],s=new Q("#706292"),r=new Q("#9266bb"),l=new Q("#c094dd"),i=new Q("#eed0f2"),h=new Q;for(const[m,d]of o){const v=Math.sin(Math.PI*m);for(let w=0;w<36;w++){const C=w/36,x=C*2*Math.PI+.99*m+.19*m*m,_=C*3%1,k=Math.exp(-Math.pow((_-.32)/.09,2)),P=Math.exp(-Math.pow((_-.48)/.13,2)),z=d*(1+v*(.07*P-.13*k))*(1+.038*Math.cos(x-.7));n.push(.012*m*m+z*Math.cos(x),.115*m+.004*v*P,z*Math.sin(x)),h.copy(r).lerp(l,.22+.78*m).lerp(i,m*m*.64+v*P*.32).lerp(s,Math.max(0,1-4*m)).multiplyScalar(1-.24*v*k),a.push(h.r,h.g,h.b)}}for(let m=0;m<o.length-1;m++)for(let d=0;d<36;d++){const v=m*36+d,w=m*36+(d+1)%36;e.push(v,v+36,w,w,v+36,w+36)}const c=n.length/3;n.push(.014,.116,0),a.push(i.r,i.g,i.b);const f=n.length/3;n.push(0,-.002,0),a.push(s.r,s.g,s.b);const g=(o.length-1)*36;for(let m=0;m<36;m++){const d=(m+1)%36;e.push(g+m,c,g+d,m,d,f)}const S=new Q("#756387"),b=new Q("#cc9cce");for(let m=0;m<3;m++)for(const[d,v,w]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let C=0;C<5;C++){const x=(C-2)/2,_=m*2*Math.PI/3+.62*d+x*w,k=v+.002*(1-Math.abs(x));if(n.push(k*Math.cos(_)+.002*d,.007+.054*d-.008*x*x*Math.sin(d*Math.PI),k*Math.sin(_)),h.copy(S).lerp(b,.85*d+.1*(1-Math.abs(x))),a.push(h.r,h.g,h.b),d<1&&C<4){const P=n.length/3-1;e.push(P,P+5,P+1,P+1,P+5,P+6)}}const M=new Ie;return M.setIndex(e),M.setAttribute("position",new re(n,3)),M.setAttribute("color",new re(a,3)),M.computeVertexNormals(),M}function Xs(){const n=new Ve(1,1,4,8),e=n.attributes.position,a=n.attributes.uv,t=[],o=new Q("#527b71"),s=new Q("#81a58b"),r=new Q("#b2c194"),l=new Q;for(let i=0;i<e.count;i++){const h=a.getY(i),c=a.getX(i)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*h))**.84;e.setXYZ(i,c*f+.034*h*h,.23*h+.29*Math.sin(Math.PI*h*.93)-Math.abs(c)*f*.6,h),l.copy(o).lerp(s,.24+.55*h+.17*(c+1)).lerp(r,(1-Math.abs(c))**5*.56),t.push(l.r,l.g,l.b)}return n.setAttribute("color",new re(t,3)),n.computeVertexNormals(),n}function qs(n,e){const a=ze(8101),t=["#297553","#478d50","#86ae51","#b2ba56"].map(v=>V(v)),o=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],s=11,r=17,l=new ba({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});l.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const i=Xs(),h=new _e({vertexColors:!0,roughness:.78,side:Pe}),c=new io(Os(),l,o.length*s*r);c.castShadow=!0,c.receiveShadow=!0;const f=new ro,g=L(0,1,0),S=L(0,1,0),b=new Q("#efebff"),M=new Q("#fff2ff"),m=new Q;let d=0;for(const[v,w]of o)for(let C=0;C<s;C++){const x=a()*6.28,_=Math.sqrt(a())*.95,k=v+Math.cos(x)*_,P=w+Math.sin(x)*_,z=e(k,P),y=.27+a()*.67,E=L(.1*Math.sin(x),y,.1*Math.cos(x));Ae(n,L(k,z,P),L(k+E.x,z+y,P+E.z),.012,.006,t[0],5);for(let A=0;A<7;A++){const B=A/7,I=(.21+.21*y)*(1-.44*B),D=q(n,i,h,k+E.x*B*.6,z+y*B*.64,P+E.z*B*.6);D.rotation.y=A*2.4+x,D.scale.setScalar(I)}for(let A=0;A<r;A++){const B=A/(r-1),I=A*2.399+x,D=y*(.45+.54*B),O=.038*(1-B)+.006,G=(1.03+.19*y)*(1-.57*B);S.set((1-B)*.84*Math.cos(I),.82+.18*B,(1-B)*.84*Math.sin(I)).normalize(),f.position.set(k+E.x*D/y+O*Math.cos(I),z+D,P+E.z*D/y+O*Math.sin(I)),f.quaternion.setFromUnitVectors(g,S),f.rotateY(I),f.scale.set(G,G*(.93+.19*B),G),f.updateMatrix(),c.setMatrixAt(d,f.matrix),m.copy(b).lerp(M,.48+.43*Math.sin(x)).multiplyScalar(.84+.16*B),c.setColorAt(d++,m)}}for(const[v,w]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let C=0;C<4;C++){const x=v+a()*.65,_=w+a()*.65,k=e(x,_);for(let P=0;P<7;P++){const z=P*2.4+a()*.3,y=.42+a()*.48;for(let E=1;E<9;E++){const A=E/9,B=y*(.73*Math.sin(A*2.15)),I=y*A,D=L(x+Math.sin(z)*I,k+B,_+Math.cos(z)*I);for(const O of[-1,1])uo(n,D,z+O*.89,y*(.25*(1-A)+.07),y*(.043*(1-A)+.012),.035,t[(P+E)%3+1])}}}return c}function Hs(n,e,a,t){const o=ze(182);for(const l of[-1,1])for(let i=0;i<4;i++){const h=[],c=l<0?2.3+i*.15:.9-i*.15;for(let f=0;f<=18;f++){const g=f/18,S=c+l*-.17*Math.sin(g*3),b=L(e+2.48*Math.cos(S)+.1*Math.sin(12*g+i),a+1.65+2.47*Math.sin(c)-g*(.93+i*.14),t+.79+.04*Math.cos(g*8));if(h.push(b),f%2===0){const M=V(f%4===0?"#96aa45":"#67934b");uo(n,b,l*.69+f*.42,.15+o()*.11,.065,-.12,M)}}q(n,new St(new dt(h),18,.015,5,!1),V("#726d38"))}q(n,new xa(.27,0),V("#506275"),e,a+4.01,t+.86).scale.set(.9,1.2,.25),q(n,new Fo(.129),V("#ffd773",!0),e,a+4.01,t+.95).scale.set(.63,1.55,.4)}function pa(n,e,a,t){const o=ze(850);for(let s=0;s<23;s++){const r=o()*6.28,l=Math.sqrt(o()),i=e+l*.83*Math.cos(r),h=t+l*.58*Math.sin(r),c=.08+o()*.13,f=new Sa(c,18,.2,5.98);f.rotateX(-Math.PI/2);const g=q(n,f,V(s%2?"#8ca846":"#609e58"),i,a+.016+s*65e-5,h);if(g.rotation.y=r,s%8===0){for(let S=0;S<9;S++)uo(n,L(i,a+.025,h),S*.698+o()*.1,c*.59,.031,c*.39,V(S%2?"#ffd6bc":"#e997a8"));De(n,i,a+.054,h,.037,.035,.037,V("#ffcf78"),o)}}}function Zs(n,e,a){const t=ze(4219),o=["#897868","#ad9a7f","#807875"].map(r=>V(r)),s=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(r=>V(r));for(let r=0;r<95;r++){const l=t()*27-16,i=t()<.5?-1:1,h=a(l)+i*(1.23+.32*t()),c=t()*Math.PI*2;for(let f=0;f<4+Math.floor(r%5);f++){const g=h+(t()-.5)*.37,S=l+(t()-.5)*.66,b=e(g,S);if(f%3===0){const M=.033+.071*t();De(n,g,b+.008,S,M,M*.31,M*.64,o[r%3],t)}else uo(n,L(g,b+.021,S),c+(t()-.5)*2.4,.055+.076*t(),.012+.013*t(),.002,s[f%4])}}}function Ys(n,e,a,t){const o=ze(711),s=["#6b7477","#968879","#b3a080","#8a9690"].map(r=>V(r));for(let r=0;r<11;r++){const l=r*.571+.09;for(let i=0;i<39;i++){const h=l+(o()-.5)*.45,c=.94+o()*.19,f=t.x+Math.cos(h)*t.rx*.97*c,g=t.z+Math.sin(h)*t.rz*c;if(Math.abs(f+1.42)<1&&g>2.1)continue;const S=e(f,g),b=.032+o()**2*.11;if(De(n,f,S+.01,g,b,b*.34,b*.68,s[i%4],o),!(i%4||S-a>.21||S-a<-.19))for(let M=0;M<6;M++){const m=.19+o()*.32,d=(o()-.5)*.17,v=(o()-.5)*.17,w=new Ve(1,1,1,5),C=w.attributes.position,x=w.attributes.uv;for(let _=0;_<C.count;_++){const k=x.getY(_),P=(1-k*.97)*.011;C.setXYZ(_,d*k*k+(x.getX(_)*2-1)*P,m*k,v*k*k)}w.computeVertexNormals(),q(n,w,V(M%2?"#779349":"#adac65"),f,S,g)}}}}function Qs(n,e){const a=L(0,.9,2.093),t=L(0,0,0),o=q(n,new wt(.045,.01,7,16),V("#ab8350"),a.x,a.y,a.z);o.rotation.y=Math.PI/2;const s=new dt([e.clone(),e.clone(),e.clone(),e.clone()]),r=24,l=7,i=.012,h=new St(new yn(e,e.clone().add(L(1,0,0))),r,i,l,!1),c=new le(h,V("#dfbd88"));c.frustumCulled=!1;const f=new se,g=new se;function S(){n.localToWorld(t.copy(a)),s.points[3].copy(t),s.points[1].lerpVectors(e,t,.28).y-=.14,s.points[2].lerpVectors(e,t,.65).y-=.16,s.updateArcLengths();const b=s.computeFrenetFrames(r,!1),M=h.attributes.position,m=h.attributes.normal;for(let d=0;d<=r;d++){s.getPointAt(d/r,f);for(let v=0;v<=l;v++){const w=v/l*Math.PI*2,C=d*(l+1)+v;g.copy(b.normals[d]).multiplyScalar(-Math.cos(w)).addScaledVector(b.binormals[d],Math.sin(w)),M.setXYZ(C,f.x+g.x*i,f.y+g.y*i,f.z+g.z*i),m.setXYZ(C,g.x,g.y,g.z)}}M.needsUpdate=!0,m.needsUpdate=!0}return S(),{rope:c,update:S}}function Ks(n,e,a){const t=new ye,o={value:0},s=ze(191),r=new xe({transparent:!0,depthWrite:!1,side:Pe,uniforms:{time:o},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.545);}
    float noise(vec2 p){vec2 cell=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(cell),hash(cell+vec2(1,0)),f.x),mix(hash(cell+vec2(0,1)),hash(cell+1.),f.x),f.y);}
    void main(){
      vec2 p=vec2(st.x*8.,sqrt(st.y+.04)*4.-time*1.6);
      float swirl=noise(p)+.43*noise(p*2.2);float filament=noise(vec2(st.x*50.+swirl*2.,p.y*1.7));
      float edge=smoothstep(.0,.13,min(st.x,1.-st.x)+(swirl-.60)*.10);
      float foam=smoothstep(.57,.95,swirl*.36+filament*.50+.24*pow(st.y,1.8));
      vec3 col=mix(vec3(.016,.31,.32),vec3(.80,1.06,1.10),foam);
      gl_FragColor=vec4(col,edge*(.42+.50*foam));
      #include <colorspace_fragment>
    }`}),l=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,a-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,a-.04,1.13]]];for(let b=0;b<l.length;b++){const M=new dt(l[b].map(C=>new se(...C))),m=new Ve(1,1,22,32),d=m.attributes.uv,v=m.attributes.position;for(let C=0;C<v.count;C++){const x=d.getX(C)-.5,_=d.getY(C),k=M.getPoint(_),P=[.76,.86,.46][b]*(.84+.24*_+.13*Math.sin(5.7*_+b));v.setXYZ(C,n+k.x+x*P,k.y+.052*Math.sin(x*7+_*3+b),e+k.z+.072*Math.sin(x*5.4+_*2))}const w=new le(m,r);w.renderOrder=3,t.add(w)}const i=124,h=new Float32Array(i),c=new Float32Array(i),f=new Float32Array(i*3);for(let b=0;b<i;b++){const M=b%3!==0;f.set([n+(M?-.53:.34)+(s()-.5)*.37,a+.025,e+(M?1.26:1.13)+(s()-.5)*.12],b*3),h[b]=s(),c[b]=s()}const g=new Ie;g.setAttribute("position",new Je(f,3)),g.setAttribute("phase",new Je(h,1)),g.setAttribute("seed",new Je(c,1));const S=new oo(g,new xe({uniforms:{time:o},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return S.renderOrder=4,t.add(S),{group:t,time:o}}const $s="/gs-not-so-tiny-game/assets/exit-7-BjLjhCIt.png",{smoothstep:Kt}=H,Oe=-1,at=34,_t=15,Fa=n=>Math.max(0,10.8-n),Nt=n=>11.6-.83*(n-_t)+1.65*(Math.hypot(n-_t,3.7)-3.7)-.13*Fa(n)**2,Ea=n=>1.76+.024*(n-5)+.22*Math.cos((n-6)*.24),po=n=>-.83+1.65*(n-_t)/Math.hypot(n-_t,3.7)+.26*Fa(n),$e=(n,e,a)=>new se(Nt(n)-a*Math.hypot(1,po(n)),Ea(n)+e,n),Ba=10.8,Io=Math.atan2(po(Ba),1),Ro=$e(Ba,0,0).add(new se(Math.cos(Io),0,-Math.sin(Io)).multiplyScalar(3.5));function Js(n,e,a){const t=Math.abs(n-Nt(e))/Math.hypot(1,po(e)),o=(1-Kt(t,1.9,4.5))*Kt(e,Oe-2,Oe+1)*(1-Kt(e,at,at+2))*Kt(Ge(n,e),1.18,1.52);return H.lerp(a,Math.max(a,Ea(e)-.06),o)}function er(n,e,a){return e>Oe-a&&e<at+a&&Math.abs(n-Nt(e))/Math.hypot(1,po(e))<1.84+a}function ma(n,e,a=.36,t=Oe,o=at){const s=[],r=[],l=Math.ceil((o-t)/a);for(let h=0;h<=l;h++){const c=H.lerp(t,o,h/l);for(const f of[n,e])s.push(...f(c).toArray());if(h<l){const f=h*2;r.push(f,f+1,f+2,f+1,f+3,f+2)}}const i=new Ie;return i.setAttribute("position",new re(s,3)),i.setIndex(r),i.computeVertexNormals(),i}function tr(n){const e=new Map,a=new _e({color:"#b6bcc1",roughness:.38,metalness:.67,side:Pe}),t=new _e({color:"#e3d9b7",roughness:.78,side:Pe}),o=new _e({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Pe}),s=new _e({color:"#454451",roughness:.79,side:Pe});s.onBeforeCompile=i=>{i.vertexShader=`varying vec3 roadLocal;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),i.fragmentShader=`varying vec3 roadLocal;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function r(i,h){e.has(h)||e.set(h,[]);const c=i.index?i.toNonIndexed():i;c.deleteAttribute("uv"),e.get(h).push(c),c!==i&&i.dispose()}const l=(i,h,c,f,g=Oe,S=at)=>r(ma(b=>$e(b,c,i),b=>$e(b,c,h),.32,g,S),f);l(-1.84,1.84,.055,s);for(const i of[-1,1]){const h=i*1.56;l(h-.023,h+.023,.064,t);const c=i*1.73,f=i*.047,g=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let S=1;S<g.length;S++){const[b,M]=g[S-1],[m,d]=g[S];r(ma(v=>$e(v,M,b),v=>$e(v,d,m)),a)}for(let S=Oe+.4;S<at;S+=1.1){const b=$e(S,.17,c+i*.043),M=new Et(.066,.44,.06);if(M.translate(b.x,b.y,b.z),r(M,a),i>0&&Math.round((S-Oe-.4)/1.1)%2===0){const m=new Et(.09,.05,.035),d=$e(S,.36,c+i*.065);m.translate(d.x,d.y,d.z),r(m,o)}}}for(let i=Oe+.2;i<at-.9;i+=1.9)l(-.033,.033,.067,t,i,i+.87);for(const[i,h]of e){const c=so(h);h.forEach(g=>g.dispose());const f=new le(c,i);f.receiveShadow=!0,n.add(f)}}function or(n,e){const a=new ye;a.name="Greenwood exit",a.position.copy(Ro),a.rotation.y=Io,n.add(a);const t=zt.load($s);t.colorSpace=nt,t.anisotropy=4;const o=new _e({color:8885393,roughness:.62,metalness:.48}),s=new Ue({map:t,alphaTest:.45,toneMapped:!1}),r=3.65,l=r*221/410,i=1.1,h=new le(new Ve(r,l),s);h.name="Exit 7 sign face",h.position.y=i+l/2,a.add(h);const c=o.clone();c.map=t,c.alphaTest=.45,c.side=Do,c.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new le(h.geometry,c);f.position.copy(h.position),f.position.z=-.038,a.add(f);for(const g of[-1.04,1.04]){const S=a.localToWorld(new se(g,0,-.1)),b=e(S.x,S.z)-a.position.y-.1,M=i+l*.51,m=new le(new Et(.082,M-b,.1),o);m.position.set(g,(b+M)/2,-.1),a.add(m)}}function ar(n){const e=[Sn(n,new se),Cn(n)],a=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),t=e.map((l,i)=>{l.body.scale.setScalar(.62);const h=new Set;l.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,h.add(f.material))});for(const f of h){const g=a.get(f.emissive?.getHex());g&&f.emissive.multiplyScalar(g)}const c=new kn;return c.arcLengthDivisions=768,c.getPoint=f=>$e(H.lerp(at-1.8,Oe+1.8,f),.062,i?-.68:.7),c}),o=9.8,s=Math.max(...t.map(l=>l.getLength()))/o+1.25;let r;return l=>{const i=r===void 0?0:H.clamp(l-r,0,.08);r=l,e.forEach((h,c)=>{const f=t[c],{body:g}=h,b=H.euclideanModulo(l+1.12-c*1.55,s)*o/f.getLength();if(g.visible=b<1,!g.visible)return;g.position.copy(f.getPointAt(b));const M=f.getTangentAt(b);g.rotation.set(-Math.asin(M.y),Math.atan2(M.x,M.z),0,"YXZ"),h.drive(i,o/.62,0,!1)})}}const lt={bankHeight:Js,clearRoad:er,obscuresBend(n,e,a){if(Math.hypot(n-Ro.x,e-Ro.z)<2+1.6*a)return!0;const t=yt.z-1.43,o=(n-yt.x)/(Nt(_t)-yt.x),s=H.lerp(t,_t,o);return o>0&&n<Nt(e)-1.55&&Math.abs(e-s)<5.7*o+1.6*a},build(n,e){return tr(n),or(n,e),ar(n)}};function sr(n,e,a){const t=ze(7027),o=new ga;e.near=.055,e.far=140,e.fov=64;const s=Vs(n,o,e);n.toneMappingExposure=1.05,o.environment=Rn(n),o.environmentIntensity=.57,o.fog=new Pn("#625884",.032),o.add(new _n("#b4caee","#665477",.85));const r=new na("#ffdb9b",3.05);r.position.set(-16,12,-8),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.045,r.shadow.bias=-3e-4,o.add(r);const l=new na("#86a8ef",.86);l.position.set(6,8,-13),o.add(l);const i=Dn(o);function h(u){u.updateMatrixWorld(!0);const p=new Map;u.traverse(F=>{if(!F.isMesh)return;const U=F.geometry.index?F.geometry.toNonIndexed():F.geometry.clone();F.material.map||U.deleteAttribute("uv"),U.applyMatrix4(F.matrixWorld),p.has(F.material)||p.set(F.material,[]),p.get(F.material).push(U)});const T=new ye;for(const[F,U]of p)q(T,so(U),F),U.forEach(Y=>Y.dispose());return T}const c=js();o.add(c);const{x:f,z:g,rx:S,rz:b,level:M}=ge,m=-11.55,d=-2.98,v=-8.1,w=-3.14;function C(u,p){const T=Math.hypot((u-(m+v)*.5)/4.65,(p-(d+w)*.5)/2.55);return 1-H.smoothstep(T,.7,1.18)}const x=u=>2.45+1.5*Math.cos((u+3)*.25),_=-5.3,k=x(_);function P(u,p){const T=Ge(u,p),U=.1+(.095*Math.sin(u*.49+p*.15)+.075*Math.cos(p*.57))+.62*Math.exp(-((u-7)**2+(p+10)**2)/48),Y=H.smoothstep(T,.64,1.19),j=H.smoothstep(p,5,14)*(1-H.smoothstep(T,1.12,4.5)),J=Xe(p),de=H.smoothstep((u-J.center)/J.half*Math.sin(p*.52-.3),.12,.88),ke=-1.12+j*(.28+de*.35);return H.lerp(ke,H.lerp(U+j*(.17+.1*Math.cos(p*.64+u*.72)),.38,C(u,p)),Y)}const z=P(k,_),y=Kn(k,z),E=u=>u<_?y.center(u):x(u);function A(u,p){const T=P(u,p),F=lt.bankHeight(u,p,T);if(p>=_+.5)return F;const U=1-H.smoothstep(Math.abs(u-y.center(p)),y.width(p)+.32,y.width(p)+1.1),Y=H.smoothstep(_+.5-p,0,1.08);if(p>y.exit){const j=H.lerp(.01,.085,H.smoothstep(y.entrance-p,0,3.5));return H.lerp(F,y.floor(p)-j,Y*U)}return Math.min(F,y.terrace-.21)}function B(u,p){return p>=y.exit&&p<_-.2?Math.abs(u-y.center(p))<y.width(p)+.59:p<y.exit&&u>-13.8&&u<20.8}for(let u=0;u<453;u++)t();const I=new Ve(90,90,210,210);I.rotateX(-Math.PI/2);const D=I.attributes.position,O=[],G=new Float32Array(D.count),oe=new Float32Array(D.count),ie=new Q,Se=new Q("#a99c88"),st=new Q("#70a99b"),qe=new Q;for(let u=0;u<D.count;u++){let p=D.getX(u),T=D.getZ(u);p+=(t()-.5)*.14,T+=(t()-.5)*.14;const F=Ge(p,T);D.setXYZ(u,p,A(p,T),T);const U=.5+.5*Math.sin(p*.43+Math.sin(T*.62))*Math.cos(T*.53);qe.set("#799448").lerp(new Q("#abc45c"),U*.83),ie.copy(qe);const Y=Math.abs(p-E(T));if(ie.lerp(Se,1-H.smoothstep(Y,1.05,1.75)),G[u]=Math.max(C(p,T),Yt(p,T)*.76)*H.smoothstep(F,1.05,1.28),ie.lerp(Se,G[u]*.86),T<_+.65&&Y<2.3&&T>y.exit){const j=(1-H.smoothstep(Y,1.55,2.3))*H.smoothstep(_+.65-T,0,1.4);G[u]=Math.max(G[u],j),ie.multiplyScalar(1-.55*j*H.smoothstep(y.entrance+.45-T,0,3.2))}oe[u]=H.smoothstep(T,2.8,6.5)*(1-H.smoothstep(F,1,1.3+.12*Math.sin(T*1.18+p*.75))),ie.lerp(st,1-H.smoothstep(F,.91,1.23)),ie.multiplyScalar(.94+t()*.095),O.push(ie.r,ie.g,ie.b)}I.setAttribute("gravel",new Je(oe,1)),I.setAttribute("campWear",new Je(G,1)),I.setAttribute("color",new re(O,3)),I.computeVertexNormals(),q(o,I,za(new _e({vertexColors:!0,roughness:.97}),null,!0)).castShadow=!1;const ee=new ye,He=[],Fe=[];function mt(u,p,T,F=t()*6,U=!0){const Y=p<y.entrance-1&&p>y.exit-1.5&&Math.abs(u-y.center(p))<y.width(p)+Math.max(3.65,3.5*T),j=Ge(u,p)>1.2&&Yt(u,p)<.08,J=!Y&&!B(u,p)&&j&&!(lt.clearRoad(u,p,1.3*T)||lt.obscuresBend(u,p,T));He.push({x:u,z:p,s:T,rot:F,visible:J,detailed:U}),J&&Fe.push({x:u,z:p,r:.4*T})}[[-14.85,2.25,1.02],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.6,-4.75,1.23],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(u=>mt(...u));for(let u=0;u<370;u++){const p=t()*Math.PI*2,T=15+t()*28,F=Math.cos(p)*T,U=Math.sin(p)*T;Math.abs(F-x(U))>2.8&&!(U<-14&&F>1&&F<5.5)&&mt(F,U,.43+t()*.9,t()*6,!1)}for(const[u,p,T,F,U]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:Y,half:j}=Xe(u);mt(Y+p*(j*1.3+T),u,F,U)}const rt=new ro;for(let u=0;u<4;u++){const p=h(u===3?Un():Hn(42+u)),T=He.filter(({visible:F,detailed:U},Y)=>F&&(U?Y%3===u:u===3));for(const F of p.children){const U=new io(F.geometry,F.material,T.length);T.forEach(({x:Y,z:j,s:J,rot:de},ke)=>{rt.position.set(Y,A(Y,j)-.04,j),rt.rotation.set(0,de,0),rt.scale.setScalar(J),rt.updateMatrix(),U.setMatrixAt(ke,rt.matrix)}),U.castShadow=u!==3,U.receiveShadow=!0,o.add(U)}}const R=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function N(u,p,T,F=!0){T*=1-.91*C(u,p);const U=A(u,p),Y=T*(.48+t()*.35),j=De(ee,u,U+.03,p,T,Y,T*(.74+.26*t()),V(R[Math.floor(t()*5)]),t);if(F&&Bt(j,t(),t(),t(),t()),B(u,p)||Yt(u,p)>.08||p>4.25&&Ge(u,p)<1.2||lt.clearRoad(u,p,T)){ee.remove(j);return}T>.6&&Fe.push({x:u,z:p,r:T*.66})}for(let u=0;u<54;u++){const p=u/54*Math.PI*2+t()*.055,T=.98+t()*.13,F=f+Math.cos(p)*S*T,U=g+Math.sin(p)*b*T;(U<2.9||F<-6)&&N(F,U,.25+t()*.48)}for(let u=0;u<170;u++){const p=t()*55-27,T=t()*55-27;Ge(p,T)>1.23&&Math.abs(p-x(T))>2.2&&!(p>-8&&p<5&&T>-4&&T<12)&&N(p,T,.4+t()*2)}for(let u=0;u<200;u++){const p=f+(t()-.5)*S*2,T=g+(t()-.5)*b*2;if(Ge(p,T)<.97){const F=.07+t()*.2;De(ee,p,A(p,T)+.025,T,F,F*.55,F*.82,V(u%3?"#6fa99a":"#a5a887"),t)}}const W=I.getAttribute("color");for(let u=0;u<D.count;u++){const p=D.getX(u),T=D.getZ(u);if(Math.abs(p)>20||Math.abs(T)>20)continue;let F=1;for(const U of Fe){const Y=p-U.x,j=T-U.z,J=U.r+.75;Math.abs(Y)>J||Math.abs(j)>J||(F=Math.min(F,.53+.47*H.smoothstep(Math.hypot(Y,j),U.r*.47,J)))}W.setXYZ(u,W.getX(u)*F,W.getY(u)*F,W.getZ(u)*(.16+.84*F))}W.needsUpdate=!0;const Z=ts(o,y,!0),te=lt.build(o,A),K=xs(o,y,e),ae=Cs(o,y,K),ne=Zn();ne.position.set(k,z,_),ee.add(ne);for(const u of[-1,1])Fe.push({x:k+u*2.06,z:_,r:.72});for(const u of[-1,1])for(let p=0;p<4;p++){const T=k+u*(2.55+p*.58),F=_-.26*p;N(T,F,.66+.26*Math.sin(p))}const{x:X,z:ue}=yt,we=.18;for(let u=0;u<13;u++){const p=ue-u*.19,T=q(ee,new Re(1.66+t()*.038,.11,.177,2,.013),V(["#ab5039","#bc6142","#bf6947","#a6533b"][u%4]),X,we,p);T.rotation.y=(t()-.5)*.011;for(const F of[-1,1])q(ee,new Be(.019,.019,.009,6),V("#67534c"),X+F*.68,we+.06,p)}for(const u of[-1,1])for(const p of[ue,ue-2.28]){const T=X+u*.81;Ae(ee,L(T,-1.25,p),L(T,.46,p),.095,.097,V("#8c5237"));for(let F=0;F<3;F++){const U=q(ee,new wt(.1,.014,5,11),V("#d9b988"),T,.28+.028*F,p);U.rotation.x=Math.PI/2}}const pe=Qn(),he=pe.getObjectByName("Canoe hull");pe.remove(he);const $=h(pe);$.add(he),$.position.set(-3.04,M-.16,2.66),$.rotation.y=.35,o.add($);const fe=Qs($,L(X-.81,.35,ue-.072));o.add(fe.rope);function Ce(u,p,T,F=!1){T*=1-.91*C(u,p);const U=A(u,p);for(let Y=0;Y<7;Y++){const j=Y*2.4+t()*.28,J=T*(.5+t()*.48),de=J*.16;if(B(u,p)||lt.clearRoad(u,p,.18))continue;const ke=no([0,0,0,-de,J*.36,J*.29,0,J*.5,J*.34,de,J*.36,J*.29,0,J*.62,J*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),Rt=q(ee,ke,V(F?["#b54872","#db6281","#f895a3"][Y%3]:["#487848","#77a444","#91b85a","#427b58"][Y%4]),u,U,p);Rt.rotation.y=j}}for(let u=0;u<1650;u++){const p=t()*41-20,T=t()*39-19;if(Yt(p,T)>.16||Ge(p,T)<1.13||Math.abs(p-x(T))<1.35||Math.hypot(p-X,T-ue)<1.4)continue;const F=Math.sin(p*1.23)*Math.cos(T*.69)>.62&&t()>.5;Ce(p,T,.15+t()*(F?.72:.68),F)}for(let u=0;u<280;u++){const p=t()*32-16,T=E(p)+(t()-.5)*3.3;if(Ge(T,p)>1.18){const F=H.smoothstep(y.entrance-p,0,3.2),U=(.03+t()*.09)*(1-.55*F);De(ee,T,A(T,p)+.01,p,U,U*.34,U*.75,V(F>.6?"#7b716d":"#a3896a"),t)}}const Me=-4.4,be=-2.85;for(let u=0;u<3;u++)for(let p=-2;p<=2;p++){const T=Me+p*.64,F=be-u*.82,U=De(ee,T,.07+u*.28,F,.64,.58+.16*u,.84,V(R[(p+2+u)%5]),t);Bt(U,t(),t(),t(),t())}const Te=A(v,w);for(let u=0;u<12;u++){const p=u*Math.PI/6;De(ee,v+.49*Math.cos(p),Te+.1,w+.49*Math.sin(p),.18,.16,.15,V(R[u%5]),t)}for(let u=0;u<3;u++){const p=u*Math.PI/3;Ae(ee,L(v-.36*Math.cos(p),Te+.14,w-.36*Math.sin(p)),L(v+.36*Math.cos(p),Te+.17,w+.36*Math.sin(p)),.09,.095,V("#88472f"),8)}const it=A(m,d),Ne=.54,Lt=it-.05,We=bs((u,p)=>A(m+u*Math.cos(Ne)+p*Math.sin(Ne),d-u*Math.sin(Ne)+p*Math.cos(Ne))-Lt);We.position.set(m,Lt,d),We.rotation.y=Ne,ee.add(We),De(ee,Me+.04,.19,be+.83,.27,.48,.5,V("#737982"),ze(49));const Na=qs(ee,A);o.add(Na),Zs(ee,A,E),Hs(ee,k,z,_),pa(ee,-5.78,M,2.22),pa(ee,-1.45,M,-.43);for(const u of[-1,1]){const p=new dt([L(u*2.13,.09,.76),L(u*2.05,.35,.765),L(u*2.16,.55,.76),L(u*2.02,.73,.76),L(u*2.1,1.04,.76)]),T=q(ee,new St(p,14,.013,5,!1),V(u<0?"#66f5d9":"#ffd764",!0),k,z,_);T.castShadow=!1}Ys(ee,A,M,ge),Ls(ee,A,M),o.add(h(ee));const mo=ws();mo.group.position.set(v,Te+.13,w),o.add(mo.group);function Ut(u,p,T,F,U,Y){const j=document.createElement("canvas");j.width=j.height=64;const J=j.getContext("2d"),de=J.createRadialGradient(32,32,0,32,32,32);de.addColorStop(0,"rgba(255,255,255,.92)"),de.addColorStop(.19,"rgba(255,255,255,.52)"),de.addColorStop(.49,"rgba(255,255,255,.17)"),de.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=de,J.fillRect(0,0,64,64);const ke=new Tn(new In({map:new to(j),color:F,transparent:!0,opacity:Y,depthWrite:!1,blending:ut}));return ke.position.set(u,p,T),ke.scale.setScalar(U),o.add(ke),ke}const jo=Ut(v,Te+.51,w,"#ff962a",2.3,.49),Wt=new Ot("#ff8d28",22,6);Wt.position.copy(jo.position),o.add(Wt);const Vo=Ut(k,z+4.01,_+1.03,"#ffc557",1.2,.22);for(const u of[-1,1])Ut(k+2.06*u,z+1.62,_+.96,"#ffb736",1.22,.82);const La=[Qt(o,L(-3.5,7.4,-.2),L(2.3,.03,1),.92,.073,"#ffda98"),Qt(o,L(-3.9,7.2,-.8),L(1.55,.05,.45),.32,.043,"#fff0bf"),Qt(o,L(-6.6,3.05,-3.92),L(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),Qt(o,L(-6.2,2.82,-3.83),L(-4.63,.02,-2.49),.26,.035,"#c6f4df")],Go=new Ot("#ffac48",2.1,3.4);Go.position.copy(We.localToWorld(L(-.055,.34,.49))),o.add(Go);const jt=new va("#ffcc7a",55,21,.99,.82,1.7);jt.position.set(-7.4,6.4,2.1),jt.target.position.set(-5.2,2,-2.5),o.add(jt,jt.target);const Ua=Ut(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),Oo=Ks(Me,be,M);o.add(Oo.group);const Xo=[];for(let u=0;u<1100;u++){const p=t()*Math.PI*2,T=.09+t()*.89,F=89;Xo.push(Math.sin(p)*Math.sqrt(1-T*T)*F,T*F,Math.cos(p)*Math.sqrt(1-T*T)*F)}const qo=new Ie;qo.setAttribute("position",new re(Xo,3)),o.add(new oo(qo,new zn({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const go=Gs(A,Wt.position),Ho=Us();o.add(go,Ho.mesh);const Vt=86,Zo=new Float32Array(Vt*3),Yo=new Float32Array(Vt),Qo=new Float32Array(Vt*3),Wa=[[-4.4,-2.1,1.07,.91,"#9af9db"],[v+.3,w+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let u=0;u<Vt;u++){const[p,T,F,U,Y]=Wa[u%4],j=t()*6.283,J=Math.sqrt(t())*F,de=p+J*Math.cos(j),ke=T+J*Math.sin(j);Zo.set([de,Math.max(.05,A(de,ke))+.23+t()*U,ke],u*3),new Q(Y).toArray(Qo,u*3),Yo[u]=t()*19}const Gt=new Ie;Gt.setAttribute("position",new Je(Zo,3)),Gt.setAttribute("phase",new Je(Yo,1)),Gt.setAttribute("tint",new Je(Qo,3));const vo=new xe({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:ut,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),Ko=new oo(Gt,vo);Ko.renderOrder=4,o.add(Ko);for(const u of[-1,1]){const p=new Ot("#ffb955",23,7);p.position.set(k+u*1.75,z+1.7,_+.6),o.add(p)}const xo=new Ot("#ffc171",0,6);xo.position.set(k,z+3.1,_+.35),o.add(xo);const Mo=new ye;o.add(Mo);const ja=new Ue({color:new Q(2.9,1.7,.43)});for(let u=0;u<22;u++){const p=new le(new Fo(.013+u%3*.004),ja);p.userData.phase=u*2.399,Mo.add(p)}function Va(u){const p=Math.hypot(e.position.x-k,e.position.z-_),T=1-H.smoothstep(p,1.5,8);xo.intensity=2+T*29,Vo.material.opacity=.18+T*.62,Vo.scale.setScalar(.7+T*1.3),Mo.children.forEach((F,U)=>{const Y=F.userData.phase,j=(u*.13+U/22)%1,J=j*Math.PI;F.position.set(k+Math.cos(J)*1.67,z+1.64+Math.sin(J)*1.66+.04*Math.sin(Y+u*2),_+.84+.13*Math.sin(u+Y)),F.scale.setScalar((.09+T)*Math.sin(j*Math.PI))})}let Ze=0,It=0,me=2.5;function bo(){e.rotation.set(It,Ze,0,"YXZ"),e.updateMatrixWorld()}function $o(u,p){return Math.abs(u-X)<=.83&&p>=ue-2.369&&p<=ue+.089}function Jo(u,p){return p<y.entrance?p>y.exit?y.floor(p)+Lo(y,u,p):y.terrace:$o(u,p)?we+.06:A(u,p)}function ea(u,p){if(p<y.entrance){const j=Math.abs(u-y.center(p));return p>=y.exit?j<y.width(p)-.26&&(p>-14||$n(y,u,p)>1.73):K.onFloor(u,p)&&!K.blocked(u,p)}if(u<Ft.west||u>Ft.east||p>Ft.south||p<Ft.north||A(u,p)<M+.1&&!$o(u,p)||lt.clearRoad(u,p,.18))return!1;const T=u-m,F=p-d,U=Math.cos(We.rotation.y),Y=Math.sin(We.rotation.y);return Math.abs(U*T-Y*F)<1.26&&Math.abs(Y*T+U*F)<1.24||Math.hypot(u-v,p-w)<.62?!1:!Fe.some(j=>Math.hypot(u-j.x,p-j.z)<j.r+.19)}function Ga(u,p){const T=H.smootherstep(u,.3,2.28),F=H.smootherstep(u,.75,3.15),U=X-.09+.058*Math.sin(2*Math.PI*T)*Math.sin(Math.PI*T)-.11*T,Y=5.23-1.47*T,j=.055*Math.sin(2*Math.PI*T)**2-.035*Math.sin(Math.PI*T);e.position.set(U,Jo(U,Y)+1.68+j,Y);const J=L(-4.38-1.3*F,.42+.68*F,1.08-1.75*F).sub(e.position).normalize(),de=Math.atan2(-J.x,-J.z),ke=Math.asin(J.y),Rt=H.smootherstep(u,.6,3.2);if(Rt>=1)Ze=de,It=ke;else{const wo=L(v,Te+.52,w).sub(e.position).normalize(),ta=Math.tan(H.degToRad(e.fov)/2),ct=L((2*p.x-1)*ta*e.aspect,(1-2*p.y)*ta,-1).normalize(),yo=Math.asin(H.clamp(wo.y/Math.hypot(ct.y,ct.z),-1,1))-Math.atan2(ct.y,-ct.z),oa=Math.atan2(wo.x,wo.z)-Math.atan2(ct.x,ct.y*Math.sin(yo)+ct.z*Math.cos(yo)),aa=de-oa;Ze=oa+Rt*Math.atan2(Math.sin(aa),Math.cos(aa)),It=H.lerp(yo,ke,Rt)}bo()}function Oa(u,p){Ze-=u,It=H.clamp(It-p,-1.32,1.32),bo()}function Xa(u,p){const T=Number(p.has("KeyW"))-Number(p.has("KeyS")),F=Number(p.has("KeyD"))-Number(p.has("KeyA"));let U=!1;if(T||F){const Y=u*3.25/Math.hypot(T,F),j=e.position,J=(-Math.sin(Ze)*T+Math.cos(Ze)*F)*Y,de=(-Math.cos(Ze)*T-Math.sin(Ze)*F)*Y;ea(j.x+J,j.z)?j.x+=J:J&&(U=ae.blocked(j.x+J,j.z,j,me)),ea(j.x,j.z+de)?j.z+=de:de&&(U=ae.blocked(j.x,j.z+de,j,me)||U),j.y=Jo(j.x,j.z)+1.68,bo()}a(U,u)}function qa(u,p){vo.uniforms.pixelScale.value=n.getPixelRatio()*p/800,s.setSize(u,p)}const Ha=Fn().then(()=>{r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0});function Za(u){me+=u,ae.update(me),$.position.y=M-.16+.022*Math.sin(me*1.6),$.rotation.z=.012*Math.cos(me*1.18),$.updateMatrixWorld(!0),fe.update(),go.material.uniforms.worldToHull.value.copy($.matrixWorld).invert(),Ho.update(me),Oo.time.value=me,mo.time.value=me,Wt.intensity=18+1.8*Math.sin(me*5.5)+.7*Math.sin(me*9.7),Ua.material.opacity=.23+.04*Math.sin(me*1.4),jo.material.opacity=.39+.03*Math.sin(me*5),vo.uniforms.clock.value=me,go.material.uniforms.clock.value=me,ka.value=me,i(me);for(const F of La)F.uniforms.time.value=me;Va(me),Z(me),K.update(me),te(me);const p=H.smoothstep(-e.position.z,16.8,21.6);c.material.uniforms.night.value=p;const T=s.passes[1];T.strength=H.lerp(.28,.52,p),T.threshold=H.lerp(1.24,.77,p),s.render()}return{ready:Ha,resize:qa,frameArrival:Ga,turnView:Oa,move:Xa,render:Za}}export{sr as finaleWorld};
