import{S as xa,M as fe,a as Io,b as Me,B as Ro,P as Ka,C as oo,c as ba,T as $a,L as Ja,G as ye,d as je,e as Q,F as se,f as nt,g as en,D as Pe,I as Ma,h as Ne,i as _e,R as Ae,j as Ue,k as wa,V as ie,l as ya,m as yt,n as dt,o as St,E as vt,p as De,q as ve,A as Ct,r as ao,s as io,t as q,u as tn,v as on,w as no,x as Po,W as xt,H as bt,U as kt,y as Mt,O as ro,z as Lt,J as lo,K as _o,N as Sa,Q as an,X as Ca,Y as ka,Z as Lo,_ as nn,$ as sn,a0 as rn,a1 as ln,a2 as cn,a3 as fn,a4 as hn,a5 as dn,a6 as un,a7 as pn,a8 as mn,a9 as gn,aa as vn,ab as xn,ac as bn,ad as Mn,ae as wn,af as yn,ag as Sn,ah as Je,ai as Cn,aj as kn,ak as Pn,al as _n,am as zn,an as ia,ao as Xt,ap as Ht,aq as Tn,ar as Dn,as as An,at as En}from"./index-Bse5AXoQ.js";function In(n){const e=new xa,a=new fe(new Io(16,48,24),new Me({side:Ro,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(a);const t=new Ka(n),o=t.fromScene(e,.02,.1,35);return t.dispose(),a.geometry.dispose(),a.material.dispose(),o.texture}function Rn(){const n=document.createElement("canvas");n.width=n.height=256;const e=n.getContext("2d"),a=e.createRadialGradient(126,130,14,128,128,123);a.addColorStop(0,"#fffbeb"),a.addColorStop(.56,"#f3edde"),a.addColorStop(.86,"#747061"),a.addColorStop(1,"#000"),e.fillStyle=a,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[t,o,s]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(t,o),e.rotate(s),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let r=1;r<17;r++){const c=r/17;for(const l of[-1,1]){const d=l*(.28+.72*Math.sin(c*Math.PI))*(22+8*Math.sin(r*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*c+6,22*c*c+d*.55,Math.abs(d)*.76,3.4,l*.87,0,2*Math.PI),e.fill()}}e.restore()}return new oo(n)}function Ln(n){const e=Rn();function a(s,r,c,l,d){const i=new ba(s,r,22,d,.75,1.4);return i.position.set(...c),i.target.position.set(...l),i.map=e,n.add(i,i.target),i}const t=a("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),o=a("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return s=>{t.target.position.x=2.3+.2*Math.sin(.42*s),t.target.position.z=1+.09*Math.sin(.67*s+.5),o.target.position.x=-4.55+.09*Math.sin(.33*s+.8)}}const co=new Ja,zt=new $a(co);let Fo=!1,Pa=!1,zo;co.onStart=()=>{Fo=!0};co.onError=()=>{Pa=!0};co.onLoad=()=>{Fo=!1,zo?.(),zo=void 0};function Fn(){return new Promise((n,e)=>{const a=()=>Pa?e(new Error("A finale texture could not load")):n();Fo?zo=a:a()})}const Bn="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",Nn="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",_a={value:0};function za(n,e,a){const t=zt.load(n);t.colorSpace=nt,t.anisotropy=4;const o=new en({map:t,color:e,alphaTest:.31,side:Pe,vertexColors:a});return o.onBeforeCompile=s=>{s.uniforms.windTime=_a,s.vertexShader=`uniform float windTime;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},o}const Un=za(Bn,"#eff4df",!0),Wn=za(Nn,"#859fb4",!1);function Gn(){const n=new ye;for(let e=0;e<2;e++){const a=new je(6,9.6,1,3);a.translate(0,4.8,0),a.rotateY(e*Math.PI/2);const t=new fe(a,Wn);n.add(t)}return n}function Co(n,e,a,t,o,s,r,c){const l=new je(1,1,6,9),d=l.attributes.position,i=l.attributes.uv,f=[],g=new Q("#305f62"),S=new Q(c);for(let b=0;b<d.count;b++){const m=i.getX(b)*2-1,h=i.getY(b),v=m*o+Math.sin(h*Math.PI*.91)*r,w=t*(.25*Math.sin(Math.PI*h)-s*h+.24*h*h*h*h);d.setXYZ(b,v,w+(1-m*m)*t*.18*Math.sin(h*Math.PI)-m*m*o*.45,h*t);const C=g.clone().lerp(S,.24+.76*h);f.push(C.r,C.g,C.b)}l.setAttribute("color",new se(f,3)),l.computeVertexNormals();const M=new fe(l,Un);return M.position.set(.08*Math.sin(a*.62),a,.055*Math.cos(a*.91)),M.rotation.y=e,n.add(M),M}const jn="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",Ta="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",Bo=zt.load(Ta);Bo.colorSpace=nt;Bo.anisotropy=8;const No=zt.load(jn);No.colorSpace=nt;No.anisotropy=4;const On=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),Vn=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),Xn=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),Hn=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),qn=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),Zn=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function Da(n,e,a=!1){const t=a?"ground":e==="#b67441"?"planks":Hn.has(e)?"deck":qn.has(e)?"streamStone":Vn.has(e)?"masonry":On.has(e)?"stone":Xn.has(e)?"wood":Zn.has(e)?"moss":null;return t&&(t==="streamStone"&&(n.flatShading=!1),n.customProgramCacheKey=()=>t,n.onBeforeCompile=o=>{o.uniforms.tileAtlas={value:No},o.uniforms.paintedSurface={value:Bo},o.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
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
`+s)}),n}function ze(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}const ko=new Map;function j(n,e=!1){const a=n+String(e);ko.has(a)||ko.set(a,e?new Ne({color:n,side:Pe}):new _e({color:n,roughness:.87,flatShading:!0,side:Pe}));const t=ko.get(a);return!e&&!t.userData.painted&&(Da(t,n),t.userData.painted=!0),t}function H(n,e,a,t=0,o=0,s=0){const r=new fe(e,a);return r.position.set(t,o,s),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function so(n,e){const a=new De;return a.setAttribute("position",new se(n,3)),a.setIndex(e),a.computeVertexNormals(),a}function Ee(n,e,a,t,o,s,r=8){const c=new ie().subVectors(a,e),l=H(n,new Ue(o,t,c.length(),r),s);return l.position.copy(e).addScaledVector(c,.5),l.quaternion.setFromUnitVectors(new ie(0,1,0),c.normalize()),l}const N=(n,e,a)=>new ie(n,e,a);function Ie(n,e,a,t,o,s,r,c,l){const d=H(n,new Ma(1,o>.36?1:0),c,e,a,t);return d.scale.set(o,s,r),d.rotation.set(.25*l(),l()*6,.25*l()),d}function Ft(n,e,a,t,o){const s=[],r=[];for(const[S,M]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let b=0;b<8;b++){const m=(b+.5)*Math.PI/4,h=Math.cos(m),v=Math.sin(m),w=M*(1+.13*Math.sin(3*m+e*5)+.07*Math.cos(5*m+a*4));s.push(Math.sign(h)*Math.abs(h)**.69*w+o*S*.14,S+t*.33*h+.11*v+.068*Math.sin(m*3+e*8),Math.sign(v)*Math.abs(v)**.69*w)}for(let S=0;S<3;S++)for(let M=0;M<8;M++){const b=S*8+M,m=S*8+(M+1)%8;r.push(b,b+8,m,m,b+8,m+8)}for(let S=1;S<7;S++)r.push(24,24+S+1,24+S,0,S,S+1);const l=so(s,r).toNonIndexed(),d=l.attributes.normal.clone();l.computeVertexNormals();const i=l.attributes.normal,f=new ie,g=new ie;for(let S=0;S<i.count;S++)g.fromBufferAttribute(i,S).lerp(f.fromBufferAttribute(d,S),.32).normalize(),i.setXYZ(S,g.x,g.y,g.z);n.geometry.dispose(),n.geometry=l}function Yn(n=1){const e=new ye,a=ze(n),t=j("#88472f"),o=8.5+a(),s=(a()-.5)*.62,r=i=>N(s*i+.09*Math.sin(i*5),o*i,.13*Math.sin(i*3.8));for(let i=0;i<5;i++){const f=i/5,g=(i+1)/5;Ee(e,r(f),r(g),.035+.4*(1-f)**1.25,.035+.4*(1-g)**1.25,t,12)}for(let i=0;i<7;i++){const f=i*.9+a()*.32,g=N(.43*Math.sin(f),.28,.43*Math.cos(f));Ee(e,N(0,1.05,0),g,.23,.15,t),Ee(e,g,N(.99*Math.sin(f),-.04,.99*Math.cos(f)),.15,.025,t)}const c=2.65+a()*.49,l=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let d=a()*6;for(let i=0;i<9;i++){const f=i/9,g=1.68+f*(o-1.04),S=c*(1-f)**.78,M=i<6?8:6;d+=2.39;for(let b=0;b<M;b++){const m=d+b*2*Math.PI/M+a()*.3,h=S*(.78+a()*.37),v=g+a()*.37,w=.31+a()*.21;i<5&&Ee(e,r(v/o),N(Math.sin(m)*h*.68,v-h*w*.48,Math.cos(m)*h*.68),.062,.018,t,7),Co(e,m,v,h,h*.37,w,(a()-.5)*.34,l[(b+i)%4]);for(const C of[-1,1]){const x=.27+.08*a(),_=Co(e,m+C*(.58+a()*.19),v+.08,h*.68,h*.22,w+.18,C*.1,l[(b+1)%4]);_.position.x+=Math.sin(m)*h*x,_.position.z+=Math.cos(m)*h*x,_.rotation.z=C*(.14+.1*a())}}}for(let i=0;i<8;i++){const f=Co(e,i*Math.PI/4,o-.2,.71,.16,-.62,0,"#e5edae");f.position.x=s+.09*Math.sin(5),f.position.z=.13*Math.sin(3.8)}return e.name="Wind-shaped western cedar",e}function ra(n,e,a,t,o){const s=new St;s.absarc(0,0,n,a,t,!1),s.lineTo(Math.cos(t)*e,Math.sin(t)*e),s.absarc(0,0,e,t,a,!0),s.closePath();const r=o>.1?.039:.002,c=new vt(s,{depth:o-2*r,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:4});return c.translate(0,0,-o/2+r),c}function Qn(){const n=new ye,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],a=1.65,t=1.72,o=2.41;for(const b of[-1,1])for(let m=0;m<4;m++){const h=H(n,new Ae(.77+(m===0?.23:0),.398,1.48+(m===0?.25:0),2,.036),j(e[(m+(b+1))%5]),b*2.06,.21+m*.413,0);h.rotation.y=.012*Math.sin(m+b)}for(let b=0;b<15;b++){const m=b*Math.PI/15,h=(b+1)*Math.PI/15,v=b===7;H(n,ra(t-(v?.1:0),o+(v?.18:0),m+.004,h-.004,1.5+(v?.21:0)),j(e[b*3%5]),0,a,0),H(n,ra(t-.02,t+.028,m+.007,h-.007,.05),j("#ffbd49",!0),0,a,.755)}const s=j("#766047"),r=j("#b49263"),c=j("#574f4a"),l=j("#bca286");function d(b,m,h){const v=b.clone().lerp(m,.5),w=N(-(m.y-b.y),m.x-b.x,0).normalize().multiplyScalar(h),C=v.clone().add(w),x=v.clone().sub(w);H(n,so([...b,...C,...m],[0,1,2]),c),H(n,so([...b,...x,...m],[0,2,1]),l)}for(const b of[2,4,6,8,10,12]){const m=(b+.5)*Math.PI/15,h=(v,w)=>N(v*Math.cos(m)-w*Math.sin(m),a+v*Math.sin(m)+w*Math.cos(m),.753);d(h(1.86,0),h(2.25,0),.012);for(let v=0;v<3;v++)for(const w of[-1,1]){const C=1.91+v*.094;d(h(C,0),h(C+.11,w*(.1-v*.018)),.017)}}const i=new Ue(.125,.102,.33,6,4,!0),f=i.attributes.position,g=[];for(let b=0;b<f.count;b++){const m=f.getY(b)/.33+.5,h=Math.max(0,1-Math.abs(m-.38)*1.85);g.push(1.05+h*1.6,.41+h*.95,.09+h*.37)}i.setAttribute("color",new se(g,3));const S=new Ne({vertexColors:!0,side:Pe});for(const b of[-1,1]){const m=b*2.06;H(n,new Ae(.32,.11,.31,2,.019),s,m,1.36,.9),H(n,new Ue(.108,.075,.115,6),r,m,1.418,.93),H(n,i,S,m,1.62,.93);for(const[h,v,w,C]of[[1.46,.128,.036,s],[1.785,.153,.038,r],[1.815,.177,.025,s]])H(n,new Ue(v,v*.95,w,6),C,m,h,.93);H(n,new wa(.188,.15,6),s,m,1.896,.93),H(n,new Io(.027,8,5),r,m,1.987,.93);for(let h=0;h<6;h++){const v=h*Math.PI/3;Ee(n,N(m+.103*Math.sin(v),1.46,.93+.103*Math.cos(v)),N(m+.128*Math.sin(v),1.78,.93+.128*Math.cos(v)),.009,.008,s,5)}}const M=ze(43);for(let b=0;b<37;b++){const m=.16+M()*2.82,h=o+.045;Ie(n,h*Math.cos(m),a+h*Math.sin(m),M()*1.3-.65,.26+M()*.19,.11,.3,j(b%2?"#6f9748":"#90ad51"),M)}return n.name="Lantern arch",n}function Kn(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],a=e.length,t=41*a,o=[],s=[],r=(i,f,g=!1)=>i*a+f+(g?t:0),c=(i,f,g,S)=>s.push(i,f,g,i,g,S);for(const i of[!1,!0])for(let f=0;f<=40;f++){const g=f/40,S=Math.sin(Math.PI*g)**.72,M=.032+.54*S,b=.42*(1-S);for(const[m,h]of e)o.push(m*M*(i?.93:1),b+h*(i?.54:.58)+(i?.048:0),(g-.5)*(i?4.09:4.15))}const l=new De;for(const i of[!1,!0]){const f=s.length;for(let g=0;g<40;g++)for(let S=0;S<a-1;S++){const M=r(g,S,i),b=M+1,m=b+a,h=M+a;i?c(M,h,m,b):c(M,b,m,h)}for(const g of[0,40]){const S=r(g,0,i);for(let M=1;M<a-1;M++)g===0!==i?s.push(S,S+M+1,S+M):s.push(S,S+M,S+M+1)}l.addGroup(f,s.length-f,i?1:0)}const d=s.length;for(let i=0;i<40;i++)for(const f of[0,a-1]){const g=r(i,f),S=g+a;f===0?c(g,S,S+t,g+t):c(S,g,g+t,S+t)}for(const i of[0,40]){const f=r(i,0),g=f+a-1;i===0?c(f,f+t,g+t,g):c(f,g,g+t,f+t)}return l.addGroup(d,s.length-d,2),l.setAttribute("position",new se(o,3)),l.setIndex(s),l.computeVertexNormals(),l}function $n(){const n=new ye,e=40,a=new ya({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),t=Kn();H(n,t,[a,j("#b67441"),j("#d69855")]).name="Canoe hull";const o=(i,f)=>{const g=Math.sin(Math.PI*f/e)**.72;return N(i*(.032+.54*g),.594+.42*(1-g),(f/e-.5)*4.15)},s=[];for(let i=0;i<=e;i++)s.push(o(1,i));for(let i=e;i>=0;i--)s.push(o(-1,i));H(n,new yt(new dt(s,!0),150,.033,8,!0),j("#d69855"));const r=s.map(i=>N(i.x*.983,i.y-.102,i.z));H(n,new yt(new dt(r,!0),150,.012,6,!0),j("#edbd78"));for(const i of[-.89,.86])for(let f=0;f<3;f++)H(n,new Ae(.88,.048,.066,2,.011),j("#e6ae69"),0,.5,i+f*.078-.08);const c=new ye;c.name="Stowed paddle",c.position.set(-.025,.532,0),c.rotation.set(-.012,.12,0,"YXZ"),n.add(c),Ee(c,N(0,.03,-1.17),N(0,0,.65),.023,.032,j("#d29b57"));const l=new St;l.moveTo(-.029,.55),l.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),l.quadraticCurveTo(-.15,1.27,0,1.31),l.quadraticCurveTo(.15,1.27,.134,1.06),l.bezierCurveTo(.14,.8,.06,.69,.029,.55),l.closePath();const d=new vt(l,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});d.rotateX(Math.PI/2),H(c,d,j("#b77642")),Ee(c,N(-.062,.03,-1.17),N(.062,.03,-1.17),.026,.026,j("#d29b57"));for(const i of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(i)/2.1,2));for(const g of[-1,1])Ee(n,N(0,.078,i),N(g*f,.47,i),.032,.032,j("#945432"),6)}return n.name="Red lake canoe",n}const{clamp:fo,lerp:Be,smoothstep:et}=q,ho=zt.load(Ta);ho.colorSpace=nt;ho.anisotropy=8;function Jn(n,e){const s=d=>fo((-5.85-d)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:d=>{const i=s(d);return n+3.12*Math.sin(Math.PI*i)*et(i,0,.14)*et(1-i,0,.14)+.48*et(i,0,1)},floor:d=>Be(e,.76,et(s(d),0,1)),width:d=>1.7+.2*Math.sin(s(d)*Math.PI)+.13*Math.cos(s(d)*Math.PI*2)}}function la(n,e,a,t=!1,o=!1){return new Me({side:Pe,vertexColors:!0,transparent:t,uniforms:{slate:{value:ho},lamps:{value:n},clock:{value:0},exitPoint:{value:N(e,2.17,a)}},vertexShader:`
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
      }`})}const tt=3.2/(3.2+8.4);function uo(n,e){return et(-n,9.9,16.1)*et(n,e,e+1.85)}function Uo(n,e,a){const t=n.width(a),o=t*(1-tt),s=fo((Math.abs(e-n.center(a))-t*tt)/o,0,1);return uo(a,n.exit)*o*(1-Math.sqrt(1-s*s))}function es(n,e,a){const t=n.width(a),o=(e-n.center(a))/t,s=.016+t*(1-tt)*uo(a,n.exit);return s+(3.12-s)*Math.sqrt(Math.max(0,1-o*o))-Uo(n,e,a)}function Aa(n){const e=Math.PI*fo((n-.2)/.6,0,1);return new ve(1.72*Math.cos(e),n<.2||n>.8?Be(-.1,1.65,Math.min(n,1-n)/.2):1.65+1.72*Math.sin(e))}function ca(n,e,a=!1,t=!1){const{entrance:o,exit:s,center:r,width:c,floor:l}=n,d=a?t?56:18:30,i=74,f=[],g=[],S=[],M=[],b=i+(a&&t?6:0);for(let v=0;v<=b;v++){const w=Math.min(1,v/i),C=Be(o,s,w)-Math.max(0,v-i)*.22;for(let x=0;x<=d;x++){const _=x/d,k=_*Math.PI,P=t?et(-C,10.7,16.1):0,z=(1-P)*(.095*Math.sin(x*8.3+v*3.1+Math.sin(v*4.6-x*.21))+.067*Math.cos(x*2.2-v*.73+Math.sin(x*1.6+v*.47))),y=c(C);if(a){const E=Math.abs(2*_-1),F=E<.25?tt*E/.25:tt+(1-tt)*Math.sin((E-.25)/.75*Math.PI/2),D=Be((_*2-1)*(y+.22),Math.sign(2*_-1)*y*F,P),I=r(C)+D,O=.016+(.012*Math.sin(I*6.1+C*4.1)*Math.sin(C*8.4)-.018*Math.cos((_-.5)*6.3))*(1-P)+(t?Uo(n,I,C):0);f.push(I,l(C)+O,C),M.push(D/y,O)}else{const E=Be(Math.sign(Math.cos(k))*Math.abs(Math.cos(k))**.72,Math.cos(k),P),F=z*(.68+.32*Math.sin(k)),D=-.08+(3.17+z*.65+.08*Math.sin(w*12))*Math.sin(k)**.71,I=.016+y*(1-tt)*uo(C,s),O=Be(D,(3.12-.016)*Math.sin(k)+.016,P)+(t?(I-.016)*(1-Math.sin(k)):0),oe=et(o-C,.12,2.6),re=Aa(_);f.push(r(C)+Be(re.x,E*(y+F),oe),l(C)+Be(re.y,O,oe),C+.078*Math.sin(x*4.4+v*.31)*Math.sin(w*Math.PI)*(1-P)*oe),M.push(E,O)}const L=.76+.19*Math.sin(v*.93+x*.78)+.043*Math.cos(x*13+v*18);if(S.push(L*(a?.27:.37),L*(a?.25:.35),L*(a?.32:.42)),v<b&&x<d){const E=v*(d+1)+x,F=E+d+1;g.push(E,E+1,F,E+1,F+1,F)}}}const m=new De;m.setIndex(g),m.setAttribute("position",new se(f,3)),m.setAttribute("color",new se(S,3)),m.setAttribute("sectionCoords",new se(M,2)),m.computeVertexNormals();const h=m.toNonIndexed();if(m.dispose(),!a){const v=h.attributes.normal.clone(),w=N(0,0,0),C=N(0,0,0);h.computeVertexNormals();const x=h.attributes.normal;for(let _=0;_<x.count;_++)w.fromBufferAttribute(x,_),C.fromBufferAttribute(v,_),w.lerp(C,.33).normalize(),x.setXYZ(_,w.x,w.y,w.z)}return new fe(h,e)}function ts(){const n=new _e({color:"#7d8191",flatShading:!0,roughness:.86});return n.onBeforeCompile=e=>{e.uniforms.slateMap={value:ho},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},n}function fa(n,e,a,t){const o=e?n.entrance:n.exit,s=e?1:-1,r=[],c=[],l=40;for(let f=0;f<5;f++)for(let g=0;g<=l;g++){const S=g/l,M=S*Math.PI,b=e?Aa(S):new ve(n.width(o)*Math.cos(M),.016+3.104*Math.sin(M));!e&&!a&&(b.x=n.width(o)*Math.sign(Math.cos(M))*Math.abs(Math.cos(M))**.72,b.y=-.08+3.17*Math.sin(M)**.71);const m=new ve(b.x,Math.max(0,b.y-(e?1.65:0))).normalize(),h=.48*Math.sin(7*M+.35)+.25*Math.sin(13*M+.8),v=[e?.22:a?.115:0,.69,1.78,3.45,3.9][f],w=[0,.055,.26,.48,.5][f]*h,C=b.x+m.x*(v+w)*(f>1?1.34:1),x=b.y+m.y*(v+w)-(1-Math.sin(M))**8*(f?.75:.2),_=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?w:0);if(r.push(n.center(o)+C,n.floor(o)+x,o+s*_),f&&g){const k=f*(l+1)+g,P=k-l-1;e?c.push(P-1,k-1,P,P,k-1,k):c.push(P-1,P,k-1,P,k,k-1)}}const d=new De;d.setAttribute("position",new se(r,3)),d.setIndex(c),d.computeVertexNormals();const i=new fe(d,t);return i.receiveShadow=!0,i.castShadow=!0,i}function ha(n){n.updateMatrixWorld(!0);const e=new Map;n.traverse(t=>{if(!t.isMesh)return;const o=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();o.applyMatrix4(t.matrixWorld),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(o)});const a=new ye;for(const[t,o]of e){const s=io(o);s&&H(a,s,t),o.forEach(r=>r.dispose())}return a}function os(n){const e=ze(407),a=[],t=[];for(let c=0;c<93;c++){const l=Be(n.entrance-.85,n.exit+1.5,e());a.push(n.center(l)+(e()-.5)*2.4,n.floor(l)+.18+e()*2.2,l),t.push(e()*15)}const o=new De;o.setAttribute("position",new se(a,3)),o.setAttribute("phase",new se(t,1));const s={value:0},r=new Me({transparent:!0,depthWrite:!1,blending:Ct,uniforms:{clock:s},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new ao(o,r),clock:s}}function as(n,e,a=!1){const{entrance:t,exit:o,center:s,floor:r,width:c}=e,l=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((x,_)=>N(s(x)+(_%2?1:-1)*(c(x)-.31),r(x)+1.68,x)),d=la(l,s(o),o,!1,a),i=la(l,s(o),o,!0,a),f=ca(e,i,!0,a);f.renderOrder=-1,n.add(ca(e,d,!1,a),f);const g=new ye,S=ze(813),M=ts();n.add(fa(e,!0,a,M),fa(e,!1,a,M));function b(x,_,k,P,z,y){const L=Ie(g,x,_,k,P,z,y,M,S);return Ft(L,S(),S(),S(),S()),L}for(const x of[t,o]){const _=x===t,k=x+(_?-.22:.15),P=r(x),z=s(x);for(const y of[-1,1])for(let L=0;L<4;L++){const E=z+y*(4.31+L*1.46),F=Be(4.8,2.7,L/3);b(E,P+F*.47,k+(_?-.58:.63),1.16+L*.28,F*.59,1.45+L*.28),b(E+.26*y,P+.43,k+(_?.42:-.48),1.17,.69,1.4)}for(let y=0;y<5;y++){const L=y-2,E=z+L*1.53;b(E,P+5.15+(.8-.17*Math.abs(L)),k+(_?-1:1),1.05,1.2+.18*(2-Math.abs(L)),1.63),_&&b(E+.23,P+5.53+(.35-.3*Math.abs(L)),k-1.1,1.18,1.22,1.66)}}for(let x=0;x<21;x++){const _=Be(t-1.7,o+1.4,x/20),k=s(_);b(k,r(_)+5,_,2.6,1.01,1.27);for(const P of[-1,1])b(k+P*4.55,r(_)+1.88,_,1.25,2.33,1.41)}const m=new ye,h=j("#43383b"),v=new Ne({color:new Q(5.8,2.35,.51)}),w=new Ne({color:"#674136"});if(l.forEach(x=>{if(a&&x.z<-13.5)return;const _=Math.sign(x.x-s(x.z));H(m,new Ae(.09,.54,.3,1,.028),w,x.x+_*.2,x.y,x.z),H(m,new Ue(.081,.074,.23,9),v,x.x,x.y,x.z);for(const k of[-1,1])H(m,new Ue(.1,.1,.047,9),h,x.x,x.y+k*.13,x.z);for(const k of[0,2.094,4.188]){const P=x.x+.077*Math.cos(k),z=x.z+.077*Math.sin(k);Ee(m,N(P,x.y-.13,z),N(P,x.y+.13,z),.009,.009,h,5)}}),a){const x=(P,z)=>new ve((c(o)+z)*Math.cos(P),-.06+(3.1+z)*Math.sin(P)),_=["#888577","#aaa390","#99978c","#b6aa95"].map(P=>j(P));for(let P=0;P<21;P++){const z=P*Math.PI/21+.005,y=(P+1)*Math.PI/21-.005,L=P===10?.34:.24,E=new St([x(z,0),x(y,0),x(y,L),x(z,L)]),F=new vt(E,{depth:P===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});H(m,F,_[P%4],s(o),r(o),o-.11)}const k=new Ne({color:new Q(4.8,2.37,.65)});for(let P=-15.5;P>o+.3;P-=2.15)for(const z of[-1,1]){const y=.016+c(P)*(1-tt)*uo(P,o),L=Math.asin(fo((1.55-y)/(3.12-y),0,1)),E=s(P)+z*(c(P)*Math.cos(L)-.07),F=r(P)+1.55,D=Math.atan2(s(P+.05)-s(P-.05),.1),I=H(m,new Ae(.13,.19,.79,2,.035),h,E,F,P),V=H(m,new Ae(.06,.105,.64,2,.021),k,E-z*.073*Math.cos(D),F,P+z*.073*Math.sin(D));I.rotation.y=V.rotation.y=D}}const C=os(e);return n.add(ha(g),ha(m),C.cloud),x=>{d.uniforms.clock.value=x,i.uniforms.clock.value=x,C.clock.value=x}}const ns=["111111","011010","101101","110011","011010","101101","111111"],ss=["1010101","1101011","1010101","1010101","1101011","1010101"];function is(n){const e=document.createElement("canvas"),a=document.createElement("canvas"),t=1600;e.width=a.width=t,e.height=a.height=t;const o=e.getContext("2d"),s=a.getContext("2d");o.scale(2,2),s.scale(2,2),o.lineJoin=o.lineCap=s.lineJoin=s.lineCap="round",o.fillStyle="#0a1029",o.fillRect(0,0,800,800);const r=o.createRadialGradient(401,415,45,401,415,375);r.addColorStop(0,"#26344d"),r.addColorStop(.6,"#17243d"),r.addColorStop(1,"#0a1029"),o.fillStyle=r,o.fillRect(0,0,800,800),o.fillStyle="#364454";for(let z=18;z<800;z+=18)for(let y=18;y<800;y+=18)o.fillRect(y,z,1.7,1.7);const c=z=>z.map(([y,L])=>[800-y,L]);function l(z,y,L){o.beginPath(),z.forEach(([E,F],D)=>o[D?"lineTo":"moveTo"](E,F)),o.strokeStyle=y,o.lineWidth=L,o.stroke()}function d(z,y){o.beginPath(),z.forEach(([L,E],F)=>o[F?"lineTo":"moveTo"](L,E)),o.closePath(),o.fillStyle=y,o.fill()}function i(z,y,L=5){l(z,"#100f25",L+8),l(z,"#38506a",L+3),l(z,y,L)}function f(z){const y=z.slice(1).map(([F,D],I)=>Math.hypot(F-z[I][0],D-z[I][1])),L=y.reduce((F,D)=>F+D,0);let E=0;for(let F=0;F<y.length;F++){const D=z[F],I=z[F+1],V=s.createLinearGradient(...D,...I),O=oe=>"rgb("+Math.round(oe/L*255)+",255,0)";V.addColorStop(0,O(E)),E+=y[F],V.addColorStop(1,O(E)),s.strokeStyle=V,s.lineWidth=4,s.beginPath(),s.moveTo(...D),s.lineTo(...I),s.stroke()}}const g=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],S="#69dfed",M="#af98fc",b="#e6a368",m=[...g,...c(g).reverse().slice(1)];d(m,"#10182e"),i(g,S,7),i(c(g),M,7);const h=[[183,165],[193,288],[212,308],[239,308],[251,294]],v=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[z,y]of[L=>L,c].entries()){const L=z?M:S;i(y(h),L,4.5),l(y(v),z?"#af6f9e":b,4);const E=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],F=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];i(y(E),L),i(y(F),L,5),l(y([[242,556],[273,556],[300,583],[319,583]]),z?"#a681d6":"#be805b",4)}const w=[60,87,116,141,159,176,188],C=[245,261,278,294,310,326,341],x=(z,y)=>{const L=(z-3)/3;return[400+L*w[y],C[y]+Math.abs(L)*(28-y*1.4)+Math.max(0,y-3)*4*(1-Math.abs(L))]};ns.forEach((z,y)=>[...z].forEach((L,E)=>{L==="1"&&l([x(E,y),x(E+1,y)],y===3?"#ab9bd4":"#497c9d",y===3?4:3.4)})),ss.forEach((z,y)=>[...z].forEach((L,E)=>{if(L==="1"){const F=x(E,y),D=x(E,y+1),I=(F[1]+D[1])*.5;l([F,[F[0],I],[D[0],I],D],E===3?"#dbad79":"#7096ba",4)}}));for(const[z,y]of[L=>L,c].entries()){const L=z?M:S,E=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];i(y(E),z?"#bc94d5":b,6);const F=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];d(y(F),"#090e20"),l(y(F),z?"#9d85d5":"#71b8c9",5);const D=y([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),I=o.createLinearGradient(0,377,0,426);I.addColorStop(0,"#bc7b36"),I.addColorStop(.48,"#ffd16a"),I.addColorStop(1,"#cca147"),d(D,I),d(y([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),d(y([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),l(y([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),L,4),l(y([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),z?"#ae8ace":"#aadcdf",4.7),l(y([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const re=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[Se,st]of re.entries()){const He=y(st);i(He,Se===0?L:Se===1?"#8cabc8":"#6971a3",Se===0?5.2:3.5);const[ee,qe]=He.at(-1);o.fillStyle=Se===0?L:"#8497bd",o.fillRect(ee-3,qe-3,6,6)}f(y(re[0]).reverse()),f(y(E)),l(y([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),l(y([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}d([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),l([[375,455],[425,455]],"#f3ba9b",4),l([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),i([[172,154],[278,249],[278,267],[293,280],x(0,2)],"#e0aa73",4);const _=new oo(e),k=new oo(a);_.colorSpace=nt,_.anisotropy=k.anisotropy=8;const P=new Ne({map:_});return P.customProgramCacheKey=()=>"smush-circuit-portrait",P.onBeforeCompile=z=>{z.uniforms.routeMask={value:k},z.uniforms.muralTime=n,z.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;
`+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 engraving=texture2D(routeMask,vMapUv).rg;
      float phase=fract(muralTime*.24-engraving.r);
      float pulse=exp(-pow((phase-.22)/.085,2.));
      diffuseColor.rgb+=vec3(.28,.64,.72)*engraving.g*pulse;
    `)},P}class ut extends fe{constructor(e,a={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new tn;const t=this,o=a.color!==void 0?new Q(a.color):new Q(8355711),s=a.textureWidth||512,r=a.textureHeight||512,c=a.clipBias||0,l=a.shader||ut.ReflectorShader,d=a.multisample!==void 0?a.multisample:4,i=new on,f=new ie,g=new ie,S=new ie,M=new no,b=new ie(0,0,-1),m=new Po,h=new ie,v=new ie,w=new Po,C=new no,x=this.camera,_=new xt(s,r,{samples:d,type:bt}),k=new Me({name:l.name!==void 0?l.name:"unspecified",uniforms:kt.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});k.uniforms.tDiffuse.value=_.texture,k.uniforms.color.value=o,k.uniforms.textureMatrix.value=C,this.material=k,this.onBeforeRender=function(P,z,y){if(g.setFromMatrixPosition(t.matrixWorld),S.setFromMatrixPosition(y.matrixWorld),M.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(M),h.subVectors(g,S),h.dot(f)>0===!0&&this.forceUpdate===!1)return;h.reflect(f).negate(),h.add(g),M.extractRotation(y.matrixWorld),b.set(0,0,-1),b.applyMatrix4(M),b.add(S),v.subVectors(g,b),v.reflect(f).negate(),v.add(g),x.position.copy(h),x.up.set(0,1,0),x.up.applyMatrix4(M),x.up.reflect(f),x.lookAt(v),x.far=y.far,x.updateMatrixWorld(),x.projectionMatrix.copy(y.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(x.projectionMatrix),C.multiply(x.matrixWorldInverse),C.multiply(t.matrixWorld),i.setFromNormalAndCoplanarPoint(f,g),i.applyMatrix4(x.matrixWorldInverse),m.set(i.normal.x,i.normal.y,i.normal.z,i.constant);const E=x.projectionMatrix;w.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],w.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],w.z=-1,w.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(w)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-c,E.elements[14]=m.w,t.visible=!1;const F=P.getRenderTarget(),D=P.xr.enabled,I=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(_),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(z,x),P.xr.enabled=D,P.shadowMap.autoUpdate=I,P.setRenderTarget(F);const V=y.viewport;V!==void 0&&P.state.viewport(V),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return _},this.dispose=function(){_.dispose(),t.material.dispose()}}}ut.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Wo=3,da=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function qt(n,e){return new Ne({color:new Q(n).multiplyScalar(e)})}function Ea(n,e,a,t,o,s){const r=new fe(e,a);return r.position.set(t,o,s),r.layers.enable(Wo),n.add(r),r}function Ge(n,e,a,t,o,s,r,c,l=.08){return Ea(n,new Ae(s,r,c,1,Math.min(l,s*.25,r*.25,c*.25)),e,a,t,o)}function ua(n,e,a,t,o,s){const r=new Me({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new Q(a)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),c=new fe(new je(n,e),r);return c.position.set(t,o,s),c.renderOrder=3,c}function rs(n,e){const a=new _e({color:n,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),t=new Q(e%2===1?"#79547b":"#506c9e"),o=new Q(e%2===1?"#361a58":"#263d6b");return a.customProgramCacheKey=()=>"maze-tower",a.onBeforeCompile=s=>{s.uniforms.towerRim={value:t},s.uniforms.towerDusk={value:o},s.vertexShader=`varying vec3 cityWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},a}function ls(n,e){const a=ze(40404),t=da.map(h=>qt(h,2.48)),o=da.map(h=>qt(h,.74)),s=["#171e38","#231d36","#15223b","#201e39"].map(rs),r=["#2d3065","#353072","#323874","#293664"].map(h=>qt(h,.77)),c=["#345488","#6b49a6","#235777","#a75f58"].map(h=>qt(h,.79)),l=new Map;function d(h,v,w,C,x,_,k){l.has(h)||l.set(h,[]),l.get(h).push({x:v,y:w,z:C,sx:x,sy:_,sz:k})}function i(h,v,w,C,x,_,k=0){const P=_>=30,z=(P?r:s)[_%4],y=_*7%5,L=w*(.39+.29*a()),E=C*(.14+.2*a()),F=k+C*.38;Ge(n,z,h,F,v,w,C*.76,x,.16),Ge(n,z,h+w*.09,k+C*.77,v-.39,w*.79,C*.35,x*.9,.15),Ge(n,z,h-w*.07,k+C*.92+E*.1,v-.43,L,E,x*.7,.19),d(o[y],h-w*.07,k+C*.92+E*.61,v-.43,L*.98,.075,x*.7);const D=2+_%3;for(let O=0;O<D;O++){const oe=k+C*(.22+.21*O);d(o[(y+1)%5],h,oe,v+x*.502,w*1.02,.045,.036),O%2===0&&d(o[y],h+w*.498,oe,v,.038,.047,x*.98)}for(const O of[-1,1]){const oe=h+O*w*.394;d(t[y],oe,k+C*.36,v+x*.514,.045,C*.63,.033),_%3!==1&&d(o[(y+1)%5],oe+O*.12,k+C*.39,v+x*.518,.023,C*.56,.023)}const I=Math.max(5,Math.round(C*.86)),V=3+Math.floor(w*.65);for(let O=0;O<I;O++)for(let oe=0;oe<V;oe++){if(a()>.77)continue;const re=(oe+.5)/V-.5,Se=k+(O+.95)/I*C*.69,st=a()>.895?(P?o:t)[(_+oe)%5]:c[(_+O)%4];d(st,h+re*w*.76,Se,v+x*.503,w/V*.44,.093+a()*.096,.019),_%4===2&&oe===V-1&&O%3===0&&d(o[y],h+w*.506,Se,v+.08,.02,.12,x*.57)}if(_%3===1){const O=C*.14;d(o[y],h+w*.12,k+C+O*.53,v-.43,.037,O,.037),d(t[y],h+w*.12,k+C+O*1.04,v-.43,.085,.09,.085)}}for(let h=0;h<22;h++){const v=-51+h*4.79+(a()-.5)*2.7,w=-78-a()*10,C=2.65+a()*3.5,x=11+a()*15;i(v,w,C,x,2.4+a()*3.1,h+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([h,v,w,C],x)=>i(h,v,w,C,3.6+x%3*.75,x+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([h,v,w,C],x)=>i(h,v,w,C,2.1+x%2*1,x,e-1.3));for(const[h,v,w,C]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){Ge(n,s[0],h,v,w,C,.5,1.46,.14),d(o[0],h,v+.13,w+.737,C,.042,.034),d(o[3],h,v-.175,w+.737,C,.027,.027);for(let x=0;x<Math.round(C*1.5);x++){const _=h-C*.48+x*.64;d(c[x%4],_,v+.012,w+.747,.39,.15,.022)}}for(const[h,v,w,C,x,_]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){Ge(n,s[0],h,v,w,C,x,.16,.12);for(const z of[-1,1])d(o[_],h+z*C*.47,v,w+.103,.029,x*.86,.026),d(o[_],h,v+z*x*.435,w+.103,C*.86,.029,.026);const k=new Mt(Math.min(C,x)*.22,.022,7,30);Ea(n,k,t[_],h,v+x*.12,w+.115).scale.set(1,.74,1);for(let z=0;z<4;z++)d(z%2?t[_]:o[_],h-.12+z*.1,v-x*.205,w+.115,.063,.105+z*.027,.021)}const S=new no,M=new ro,b=new Lt(1,1,1);for(const[h,v]of l){const w=new lo(b,h,v.length);w.layers.enable(Wo),v.forEach(({x:C,y:x,z:_,sx:k,sy:P,sz:z},y)=>{M.position.set(C,x,_),M.scale.set(k,P,z),M.updateMatrix(),S.copy(M.matrix),w.setMatrixAt(y,S)}),n.add(w)}n.add(ua(94,18,"#3830a6",-3,1.5,-76.5),ua(58,12,"#5634a8",0,1.6,-61.5));const m=[];for(let h=0;h<13;h++){const v=new ye,w=h%5;Ge(v,s[0],0,0,0,.82,.15,.31,.055),Ge(v,t[w],.13,.008,.162,.3,.05,.032,.01),Ge(v,o[w],-.79,-.012,0,1.36,.019,.048,.006),Ge(v,t[w],-.42,-.013,0,.64,.032,.051,.008),Ge(v,t[(w+1)%5],.33,.014,0,.15,.06,.17,.018),n.add(v),m.push({hull:v,band:h%3,bias:h<3?[.46,.56,.38][h]:a(),speed:.026+a()*.022,near:h<3,direction:h%3===0?-1:1})}return h=>{for(const{hull:v,band:w,bias:C,speed:x,direction:_,near:k}of m){const P=(C+h*x)%1,z=(k?-48.5-w*1.28:-57-w*7.1)+Math.sin(P*Math.PI)*2.3,y=e+(k?4.9+w*1.08:5.8+w*5.4)+C*1.4;v.position.set((P-.5)*(k?60:95)*_,y,z),v.rotation.y=_>0?0:Math.PI}}}function cs(n,e,a,t){const o=new _o(t),s=ut.ReflectorShader,r=new ut(o,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:s.uniforms,vertexShader:`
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
      `}}),c=r.onBeforeRender;r.onBeforeRender=function(l,d,i){i===e&&i.position.z<-20.5&&c.call(this,l,d,i)},r.camera.layers.set(Wo),r.position.set(0,a+.009,0),r.rotation.x=-Math.PI*.5,r.material.transparent=!0,r.material.blending=Ct,r.material.depthWrite=!1,r.renderOrder=1,n.add(r)}function fs(n,e){const o=new Uint8Array(491520),s=e.map(c=>new Q(c));for(let c=0;c<320;c++)for(let l=0;l<384;l++){const d=-12+32*(l+.5)/384,i=-51+30*(c+.5)/320;let f=.008,g=.007,S=.024,M=6;for(const m of n){const{ax:h,az:v,dx:w,dz:C,length:x,zone:_}=m,k=q.clamp((d-h)*w+(i-v)*C,0,x),P=Math.hypot(d-h-w*k,i-v-C*k);if(M=Math.min(M,P),P>5.6)continue;const z=Math.max(0,P-.44),y=(.62+.38*Math.cos(k/x*m.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-z*z*.64)+.16*Math.exp(-z*.78)),L=s[_];f+=L.r*y,g+=L.g*y,S+=L.b*y}const b=(c*384+l)*4;o[b]=Math.min(255,f*195),o[b+1]=Math.min(255,g*195),o[b+2]=Math.min(255,S*195),o[b+3]=Math.round(Math.min(1,M/6)*255)}const r=new Sa(o,384,320,an);return r.minFilter=r.magFilter=Ca,r.needsUpdate=!0,r}function hs(n,e){const a=new _e({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return a.customProgramCacheKey=()=>"maze-machined-deck",a.onBeforeCompile=t=>{t.uniforms.irradiance={value:n},t.uniforms.deckClock=e,t.vertexShader=`varying vec3 deckWorld;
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
    `)},a}function ds(n,e,a,t){return new Me({uniforms:{clock:t,ink:{value:new Q(n)},fringe:{value:new Q(e)}},vertexShader:`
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
      }`})}function us(n){return new Me({uniforms:{clock:n},vertexShader:`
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
    }`})}function ps(n,e,a){n.customProgramCacheKey=()=>"maze-anodized-metal",n.onBeforeCompile=t=>{t.uniforms.mazeLight={value:e},t.uniforms.deckY={value:a},t.vertexShader=`varying vec3 casingWorld;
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
    `)}}const ms=5.35,Zt=-36.05,Ia=1.55,Ra=6.95,La=(Ia+Ra)/2,pa=La-2.175,gs=La+2.175,Jt=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],eo=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],To=[[8.7,-47],[-9,-47],[-9,-26]],vs=[[0,1.28,Jt],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,eo],[2,1.46,To],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Zt],[pa,Zt]]],[2,ms,[[pa,Zt],[gs,Zt]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],Et=["#29dcf2","#846cff","#cf50af","#a78ada"],xs=["#8984ff","#ee8cdb","#ff93c4","#ffca82"],Yt=vs.flatMap(([n,e,a,t=!1])=>a.slice(1).map(([o,s],r)=>{const[c,l]=a[r],d=Math.hypot(o-c,s-l);return{ax:c,az:l,bx:o,bz:s,dx:(o-c)/d,dz:(s-l)/d,length:d,zone:n,h:e,mural:t,bays:t?1:Math.max(1,Math.round(d/2.95))}}));function mt(n,e=1){return new Ne({color:new Q(n).multiplyScalar(e)})}function gt(n,e,a){return new _e({color:n,roughness:e,metalness:a,envMapIntensity:.67})}function bs(n,e,a){const t=n*.5,o=e*.5,s=Math.min(a,e*.4,n*.21),r=new St;return r.moveTo(-t+s,-o),r.lineTo(t-s*.42,-o),r.lineTo(t,-o+s*.42),r.lineTo(t,o-s),r.lineTo(t-s,o),r.lineTo(-t+s*.42,o),r.lineTo(-t,o-s*.42),r.lineTo(-t,-o+s),r.closePath(),r}function Ms(n,e,a){const t=e.terrace,o=new ye,s=new Map,r={value:0},c=gt("#263351",.37,.56),l=gt("#465473",.36,.63),d=gt("#121b32",.46,.41),i=gt("#848aa2",.27,.72),f=["#22586c","#494580","#664060","#665460"].map(A=>gt(A,.32,.55)),g=Et.map(A=>mt(A,2.2)),S=Et.map(A=>mt(A,.63)),M=gt("#101044",.59,.18),b=mt("#79a0ff",1.64),m=is(r),h=Et.map((A,B)=>ds(A,xs[B],B,r)),v=fs(Yt,Et),w=hs(v,r);for(const A of[c,l,d,i,...f])ps(A,v,t);function C(A,B,W,Z,te,K=0){K&&A.rotateY(K),A.translate(W,Z,te),s.has(B)||s.set(B,[]);const ae=A.index?A.toNonIndexed():A;s.get(B).push(ae),A.index&&A.dispose()}function x(A,B,W,Z,te,K,ae,ne=.025,X=0){const pe=ne?new Ae(Z,te,K,1,Math.min(ne,Z*.24,te*.24,K*.24)):new Lt(Z,te,K);C(pe,ae,A,B,W,X)}const _=e.center(e.exit),k=-26.26,P=[[_-2.63,k],[_+2.63,k]],z=[...Jt,...P,...eo,...To.slice(1,-1)],y=new St(z.map(([A,B])=>new ve(A,-B))),L=new vt(y,{depth:.56,bevelEnabled:!1});L.rotateX(-Math.PI/2),C(L,c,0,t-.56,0);const E=new _o(y);E.rotateX(-Math.PI/2),C(E,w,0,t+.003,0);function F(A,B){let W=!1;for(let Z=0,te=z.length-1;Z<z.length;te=Z++){const[K,ae]=z[Z],[ne,X]=z[te];ae>B!=X>B&&A<K+(B-ae)*(ne-K)/(X-ae)&&(W=!W)}return W}const D=[[Jt.at(-1),P[0]],[P[1],eo[0]]];for(const[[A,B],[W,Z]]of D){const te=Math.hypot(W-A,Z-B),K=-Math.atan2(Z-B,W-A);x((A+W)/2,t+.16,(B+Z)/2,te,.32,.18,l,.03,K),x((A+W)/2,t+.325,(B+Z)/2,te,.022,.11,b,.008,K)}x(_,t-.17,-24.65,5.55,.34,4.76,c),x(_,t-.047,-24.65,5.5,.098,4.73,w),x(2.5,t-.94,-40,47,.18,39,mt("#10122f"),.07);for(const A of[-1,1]){const B=_+A*2.63;x(B,t+.19,-24.59,.19,.38,4,l),x(B,t+.39,-24.59,.08,.035,3.98,g[0],.012)}function I(A,B,W,Z,te,K,ae,ne,X,pe){const we=bs(K,ae,ne),me=X?new vt(we,{depth:X,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new _o(we);if(!X){const he=me.attributes.uv,$=me.attributes.position;for(let ce=0;ce<$.count;ce++)he.setXY(ce,$.getX(ce)/K+.5,$.getY(ce)/ae+.5)}C(me,pe,A.ax+A.dx*B-A.dz*Z*te,t+W,A.az+A.dz*B+A.dx*Z*te,-Math.atan2(A.dz,A.dx)+(te<0?Math.PI:0))}for(const A of Yt){const{ax:B,az:W,bx:Z,bz:te,length:K,dx:ae,dz:ne,h:X,zone:pe,bays:we}=A,me=-Math.atan2(ne,ae),he=($,ce,Ce,xe,be,Te,rt,Fe)=>x(B+ae*$-ne*Ce,t+ce,W+ne*$+ae*Ce,xe,be,Te,rt,Fe,me);he(K*.5,X*.5,0,K+.18,X,.61,d,.08),he(K*.5,.12,0,K+.26,.23,.87,c,.055),he(K*.5,X-.04,0,K+.23,.15,.79,M,.045);for(const $ of[-1,1]){he(K*.5,.185,.418*$,K+.17,.043,.035,S[pe],.009),he(K*.5,X+.043,.377*$,K+.25,.051,.075,b,.012);const ce=K/we;for(let Ce=0;Ce<we;Ce++){const xe=(Ce+.5)*ce,be=ce-.11;if(I(A,xe,X*.52,.309,$,be,X*.8,.22,.059,f[pe]),be<.84)continue;if(A.mural){I(A,xe,X*.54,.392,$,be*.963,X*.83,.23,.031,l),I(A,xe,X*.54,.445,$,be*.93,X*.79,.19,0,m);continue}const Te=be*.87,rt=X*.33,Fe=X*.62;I(A,xe,Fe,.388,$,Te,rt,.18,.027,i),I(A,xe,Fe,.435,$,Te-.065,rt-.047,.15,0,d),I(A,xe,Fe,.437,$,Te-.18,rt-.129,.12,0,h[pe]),I(A,xe-.025,X*.304,.392,$,be*.86,X*.165,.1,.048,c),I(A,xe,X*.848,.386,$,be*.9,X*.092,.064,.042,l);const Nt=xe+$*be*.24;he(Nt,X*.298,.452*$,be*.21,.031,.018,g[pe],.006);for(let We=0;We<3;We++)he(xe-$*(be*.3-We*.073),X*.305,.451*$,.027,X*.08,.014,d,.004)}}for(const[$,ce]of[[B,W],[Z,te]])x($,t+X*.5,ce,.6,X+.01,.6,c,.095,me),x($,t+X+.047,ce,.8,.048,.8,b,.022,me),x($,t+X+.075,ce,.64,.026,.64,M,.014,me)}for(const A of Yt.filter(({length:B,h:W,zone:Z})=>B>3.8&&W>=1.8&&Z<2)){const{ax:B,az:W,dx:Z,dz:te,length:K,h:ae,zone:ne}=A,X=-Math.atan2(te,Z),pe=Math.min(2.44,K*.52),we=K*.19,me=7;for(let he=0;he<me;he++){const $=he/(me-1),ce=we+$*pe,Ce=.17+.53*Math.sin($*Math.PI*.78),xe=new Ae(.095,Ce,.49,1,.031);xe.rotateZ(-.38);const be=B+ce*Z,Te=W+ce*te;C(xe,l,be,t+ae+Ce*.41,Te,X),x(be+.16*Ce*Z,t+ae+Ce*.85,Te+.16*Ce*te,.107,.034,.43,he===me-1?g[ne]:S[ne],.007,X)}}const V=new ie(.2126,.7152,.0722),O=mt(Et[1],2.2),oe=A=>new ie(A.color.r,A.color.g,A.color.b).dot(V);O.color.multiplyScalar(oe(g[0])/oe(O));function re(A,B,W,Z,te,K){const ae=[[0,0],[.35,0],[.35,W-.99],[.98,W-.38],[Z,W-.38],[Z+.2,W-.17],[Z+.2,W],[.8,W],[0,W-.83]],ne=new St;ae.forEach(([we,me],he)=>ne[he?"lineTo":"moveTo"](we*te,me)),ne.closePath();const X=new vt(ne,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});C(X,c,A,t,B-.16);const pe=[[.22,.36],[.22,W-.93],[.9,W-.25],[Z+.03,W-.25]];for(let we=1;we<pe.length;we++){const[me,he]=pe[we-1],[$,ce]=pe[we],Ce=new Ae(Math.hypot($-me,ce-he)+.016,.048,.042,1,.012);Ce.rotateZ(Math.atan2(ce-he,($-me)*te)),C(Ce,K,A+(me+$)*.5*te,t+(he+ce)*.5,B+.244)}return{x:A+.15*te,z:B}}const Se=[];for(const[A,B,W]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])Se.push(re(Ia,A,B,W,1,g[0]),re(Ra,A,B,W,-1,O));const st=new Ue(1.62,1.62,.018,72);C(st,l,2.9,t+.013,-39.7);const He=new ka(1.48,88);He.rotateX(-Math.PI*.5),C(He,us(r),2.9,t+.026,-39.7);for(let A=0;A<32;A++){const B=Math.PI*2*A/32;x(2.9+1.55*Math.cos(B),t+.025,-39.7+1.55*Math.sin(B),A%4===0?.085:.045,.012,.025,A%4===0?g[3]:i,.002,-B)}const ee={x:3.55,y:t+6.08,z:-50.65},qe=(A,B,W)=>C(new Mt(A,B,12,108),W,ee.x,ee.y,ee.z);qe(2.73,.185,c),qe(2.75,.066,mt("#87f1ff",2.15)),qe(2.48,.034,g[1]);for(let A=0;A<3;A++){const B=new Mt(3.03,.037,7,48,Math.PI*.41);B.rotateZ(A*Math.PI*(2/3)+.45),C(B,A===1?g[3]:g[2],ee.x,ee.y,ee.z+.19)}for(let A=0;A<8;A++){const B=A*Math.PI*.25-.13,W=ee.x+Math.cos(B)*2.72,Z=ee.y+Math.sin(B)*2.72,te=new Ae(.18,.37,.37,2,.042);te.rotateZ(B),C(te,l,W,Z,ee.z+.045)}const Re=new ye;for(const[A,B]of[[.79,S[2]],[1.06,g[0]]]){const W=new fe(new Mt(A,.022,7,52),B);W.rotation.x=A,Re.add(W)}const pt=new fe(new Lo(.41,1),g[2]);pt.scale.y=1.57,Re.add(pt),Re.traverse(A=>A.layers.enable(3)),Re.position.set(ee.x,ee.y,ee.z),o.add(Re);for(const[A,B]of s){const W=io(B);if(!W)throw new Error("Could not merge maze geometry.");const Z=new fe(W,A);Z.receiveShadow=A===w||A===c,A!==w&&Z.layers.enable(3),o.add(Z),B.forEach(te=>te.dispose())}const it=ls(o,t);return cs(o,a,t,y),n.add(o),{outerRim:[P[1],...eo,...To.slice(1,-1),...Jt,P[0]],onFloor(A,B){return B>=k?Math.abs(A-_)<2.43:F(A,B)},blocked(A,B){for(const[[W,Z],[te,K]]of D){const ae=te-W,ne=K-Z,X=q.clamp(((A-W)*ae+(B-Z)*ne)/(ae*ae+ne*ne),0,1);if(Math.hypot(A-W-ae*X,B-Z-ne*X)<.29)return!0}return B>-26.75&&B<-22.43&&Math.abs(Math.abs(A-_)-2.63)<.26||Se.some(W=>Math.abs(W.x-A)<.36&&Math.abs(W.z-B)<.39)?!0:Yt.some(({ax:W,az:Z,dx:te,dz:K,length:ae})=>{const ne=q.clamp((A-W)*te+(B-Z)*K,0,ae);return Math.hypot(A-W-te*ne,B-Z-K*ne)<.63})},update(A){r.value=A,it(A),Re.rotation.set(.19*Math.sin(A*.4),A*.36,A*.17)}}}const{lerp:ot}=q,le=n=>Math.sin(Math.PI*n),Ye=n=>new Q(n);function ws(){const e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let o=0;o<64;o++){const s=Math.cos(o*Math.PI*.5),r=Math.cos(t*Math.PI*.5),c=(Math.floor(o/4)+Math.floor(t/4))%2,l=Math.round(244+(c?s+.34*r:r+.34*s)*6+Math.sin((o*3+t)*Math.PI/16)*1.8);e.set([l,l,l,255],(t*64+o)*4)}const a=new Sa(e,64,64);return a.wrapS=a.wrapT=sn,a.repeat.set(6,5),a.magFilter=Ca,a.minFilter=rn,a.generateMipmaps=!0,a.anisotropy=4,a.colorSpace=nt,a.needsUpdate=!0,a}function Qe(n,e,a,t,o,s){const r=new je(1,1,a,t),c=r.attributes.position,l=r.attributes.uv,d=[];for(let i=0;i<c.count;i++){const f=l.getX(i),g=l.getY(i),S=o(f,g),M=s(f,g);c.setXYZ(i,S.x,S.y,S.z),d.push(M.r,M.g,M.b)}return r.setAttribute("color",new se(d,3)),r.computeVertexNormals(),H(n,r,e)}function Le(n,e,a,t,o=22){const s=Array.from({length:o+1},(r,c)=>e(c/o));return H(n,new yt(new dt(s),o*2,a,6,!1),t)}function Ke(n,e,a){const t=ot(1.6,1.75,a)-.125*le(a),o=.18+.065*(1-le(a))+.029*Math.cos(4*Math.PI*a),s=a+.26*(1-e),r=(.082*Math.sin(4*Math.PI*s)+.031*Math.sin(8*Math.PI*s+.5))*le(e)*(.38+.62*le(a)),c=a-(.1+.48*(1-e)),l=.08*(Math.exp(-(c*c)/.006)-.58*Math.exp(-((c+.1)**2)/.012))*le(e),d=.05*le(e)+r+l;return N(n*(e*(1.19-.074*le(a))+.77*d),ot(t,o,e)-.05*le(e)+.61*d,ot(-1.09,1.12,a)+.043*le(e)*(2*a-1))}function It(n,e,a){const t=Ke(n,a,1),o=Math.exp(-((a-.66)**2)/.022),s=t.x*(.52+.34*o),r=.087*Math.sin(e*3*Math.PI+a*1.35)*le(e)*le(a)*(1-.68*o);return N(ot(t.x,s,e),t.y-.072*e*a+.035*r,t.z+.026+.107*e*a+r)}function ys(n){const e=new ye,a=ws(),t=new _e({map:a,vertexColors:!0,side:Pe,roughness:.89,bumpMap:a,bumpScale:.0014}),o=t.clone();o.onBeforeCompile=k=>{k.fragmentShader=k.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},o.customProgramCacheKey=()=>"backlit-tent-door";const s=Ye("#af462a"),r=Ye("#e97b41"),c=Ye("#ff9a52"),l=Ye("#653b36"),d=Ye("#a3543e"),i=j("#bc673c"),f=j("#753f32"),g=j("#c9a478"),S=j("#76462f"),M=j("#586162"),b=H(e,new Ae(2.22,.14,2.1,2,.046),j("#513c39"),0,.095,-.015);b.name="Groundsheet and raised floor";for(const k of[-1,1]){Qe(e,t,32,40,(D,I)=>Ke(k,D,I),(D,I)=>{const V=.16+.32*D+.14*le(I)+.07*Math.sin(4*Math.PI*(I+.26*(1-D)))*le(D),O=Math.exp(-((I-(.63-.45*D))**2)/.018)*le(D),oe=Math.exp(-((I-(.49-.42*D))**2)/.014)*le(D);return r.clone().lerp(s,V+.44*O).lerp(c,.21*(1-D)+.12*I+.37*oe)}),Qe(e,t,6,28,(D,I)=>{const V=Ke(k,1,I);return V.x-=k*ot(.085,.015,D),V.y=ot(n(V.x,V.z)-.013,V.y-.012,D),V},(D,I)=>l.clone().lerp(d,.12+.51*D+.09*le(I))),Le(e,D=>Ke(k,1,D),.016,f);for(const D of[.33,.69])Le(e,I=>{const V=Ke(k,I,D);return V.x+=k*.004,V.y+=.004,V},.006,i);Qe(e,t,20,25,(D,I)=>It(k,D,I),(D,I)=>r.clone().lerp(s,.25+.37*le(D)*le(I)).lerp(c,.09+.19*D)),Le(e,D=>It(k,1,D),.012,i),Le(e,D=>It(k,0,D),.014,f);const P=It(k,.6,.66);Ee(e,P.clone().add(N(-.062,-.016,.016)),P.clone().add(N(.062,.016,.016)),.011,.011,g);const z=(D,I)=>Math.sin(2*Math.PI*(D*(1.72+.34*I)+.23*Math.sin(I*3.3)+.36*I+.046*k)),y=(D,I)=>{const V=.99*(1-I)+.008,O=Math.max(0,1-I/.67),oe=.35*O**.86*(1+.11*Math.sin(8*I+k)),re=z(D,I)*le(D)*(.24+.76*le(.93*I))*(1-.65*I);return N(k*ot(oe,V,D),.147+1.4*I+.02*re,.838+.037*le(I)+.092*re-.068*O*(1-D))},L=Ye("#9e4227"),E=Ye("#ed8b2f"),F=Ye("#ffd46b");Qe(e,o,36,32,y,(D,I)=>{const V=y(D,I),O=Math.exp(-((V.x+.08)**2/.37+(V.y-.58)**2/.34)),oe=.26+.46*O+.26*z(D,I)*le(D)+.08*I;return L.clone().lerp(E,oe).lerp(F,O*(.29+.23*z(D,I)))}),Le(e,D=>y(1,D),.011,i),Le(e,D=>y(0,D*.67),.008,S),k===1&&Le(e,D=>y(0,.67+D*.33),.006,i),Le(e,D=>y(D,0),.013,f),Qe(e,t,6,16,(D,I)=>{const V=y(1,I);return V.z-=D*1.8,V.y-=.058*D*I,V},(D,I)=>s.clone().lerp(l,.2+.37*D+.26*(1-I)));for(const D of[0,1]){Qe(e,t,6,8,(O,oe)=>{const re=D===1?1-O*(.124*(1-oe)+.002):O*(.124*(1-oe)+.002),Se=Ke(k,.84+.15*(1-oe),re);return Se.x+=k*.006,Se.y+=.004,Se},(O,oe)=>d.clone().lerp(s,.34+.2*oe));const I=Ke(k,.97,D),V=N(k*1.44,0,D===1?1.36:-1.27);V.y=n(V.x,V.z)+.027,Le(e,O=>I.clone().lerp(V,O).add(N(0,-.025*le(O),0)),.007,g,6),Ee(e,V.clone().add(N(0,-.054,0)),V.clone().add(N(k*.022,.043,.01)),.011,.01,M)}}Qe(e,t,12,12,(k,P)=>N((2*k-1)*(1.12*(1-P)+.008),.073+1.51*P,-1.05),(k,P)=>d.clone().lerp(r,.14+.32*P));for(const k of[-1,1])Qe(e,t,10,8,(P,z)=>{const y=It(k,P,1),L=y.x*(.93+.07*z),E=y.z-.14*(1-z)-.02;return N(L,ot(n(L,E)-.012,y.y,z),E)},(P,z)=>l.clone().lerp(d,.42*z));const m=j("#526868"),h=j("#415658");H(e,new Ae(.52,.075,1.38,3,.035),m,-.42,.198,-.12);for(const k of[-.64,-.39,-.14,.11,.36])Le(e,P=>N(-.666+.493*P,.235+.004*le(P),k+.016*le(P)),.0035,h,8);const v=H(e,new Ue(.094,.094,.5,22),m,-.42,.28,-.69);v.rotation.z=Math.PI*.5;const w=-.055,C=.49,x=j("#574536");H(e,new Ue(.074,.081,.035,12),x,w,.18,C);const _=new _e({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return H(e,new nn(.049,.059,3,12),_,w,.267,C),H(e,new wa(.077,.047,12),x,w,.351,C),Le(e,k=>N(w+.057*Math.cos(k*Math.PI),.346+.071*Math.sin(k*Math.PI),C),.005,x,14),Le(e,k=>Ke(1,0,k),.017,i),e}function Ss(){const n=new ye,e={value:0},a=ze(97),t=new Me({uniforms:{time:e},side:Pe,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let o=0;o<8;o++){const s=o*2.4,r=o===0?0:.2*a(),c=o===0?.88:.28+.48*a(),l=new Ue(.003,.11+.035*a(),c,9,8,!0),d=l.attributes.position;for(let f=0;f<d.count;f++){const g=l.attributes.uv.getY(f),S=1+.74*Math.sin(Math.PI*g);d.setXYZ(f,d.getX(f)*S+.1*Math.sin(s)*g*g,d.getY(f)+c/2,d.getZ(f)*S+.14*Math.cos(s)*g*g)}const i=new fe(l,t);i.position.set(r*Math.sin(s),0,r*Math.cos(s)),n.add(i)}return{group:n,time:e}}const Rt={west:-19.5,east:17.5,south:21.5,north:-16};function Cs(n,e){const{west:a,east:t,south:o,north:s}=Rt;if(!e)return[[a,o],[t,o],[t,s],[a,s]];const r=[],c=[];for(let l=0;l<=16;l++){const d=q.lerp(n.entrance,n.exit,l/16),i=n.center(d),f=n.width(d)+.55;r.push([i-f,d]),c.push([i+f,d])}return[[a,o],[t,o],[t,n.entrance],...c,...e.outerRim,...r.reverse(),[a,n.entrance]]}function ks(n){const e=n.map(([b,m])=>new ve(b,m)),a=.78,t=n.map(([b,m],h)=>{const v=e[h].clone().sub(e[(h+e.length-1)%e.length]).normalize(),w=e[(h+1)%e.length].clone().sub(e[h]).normalize(),C=a/Math.max(.42,1+v.dot(w));return new ve(b-C*(v.y+w.y),m+C*(v.x+w.x))}),o=new ln().setFromPoints(t).getCenter(new ve),s=Math.max(...t.map(b=>b.distanceTo(o))),r=t.length,c=[0],l=[],d=[],i=[];for(let b=0;b<r;b++)c.push(c[b]+t[b].distanceTo(t[(b+1)%r]));const f=Math.round(c[r]/1.55);function g(b,m,h){for(let v=0;v<=r;v++){const w=t[v%r];l.push(o.x+(w.x-o.x)*b,m,o.y+(w.y-o.y)*b),d.push(c[v]/c[r]*f,h)}}const S=9;g(1,-10,(-10-S)/1.6);for(let b=0;b<=24;b++){const m=b*Math.PI/48;g(Math.cos(m),S+s*.64*Math.sin(m),m*s/1.6)}for(let b=0;b<25;b++)for(let m=0;m<r;m++){const h=b*(r+1)+m,v=h+r+1;i.push(h,v,h+1,h+1,v,v+1)}const M=new De;return M.setAttribute("position",new se(l,3)),M.setAttribute("uv",new se(d,2)),M.setIndex(i),M}function Ps(n,e,a){const t=Cs(e,a),o=matchMedia("(prefers-reduced-motion: reduce)"),s={contact:{value:new ie},age:{value:1},still:{value:0}},r=new Me({uniforms:s,transparent:!0,depthWrite:!1,side:Pe,blending:Ct,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),c=new fe(ks(t),r);c.name="Finale boundary dome",c.renderOrder=3,c.visible=!1,n.add(c);let l=-1/0;return{blocked(d,i,f,g){let S=!1;for(let M=0,b=t.length-1;M<t.length;b=M++){const[m,h]=t[M],[v,w]=t[b];h>i!=w>i&&d<(v-m)*(i-h)/(w-h)+m&&(S=!S)}return S?!1:(g-l<1.12||(l=g,s.contact.value.copy(f),c.visible=!0),!0)},update(d){const i=d-l;c.visible=i<1,s.age.value=Math.min(1,i),s.still.value=o.matches?1:0}}}const to={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Tt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _s=new cn(-1,1,1,-1,0,1);class zs extends De{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const Ts=new zs;class Go{constructor(e){this._mesh=new fe(Ts,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_s)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Fa extends Tt{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof Me?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=kt.clone(e.uniforms),this.material=new Me({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Go(this.material)}render(e,a,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ma extends Tt{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,t){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,c;this.inverse?(r=0,c=1):(r=1,c=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(c),s.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class Ds extends Tt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class As{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const t=e.getSize(new ve);this._width=t.width,this._height=t.height,a=new xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bt}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fa(to),this.copyPass.material.blending=fn,this.clock=new hn}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let t=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),r.needsSwap){if(t){const c=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}ma!==void 0&&(r instanceof ma?t=!0:r instanceof Ds&&(t=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const t=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(t,o),this.renderTarget2.setSize(t,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(t,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Es extends Tt{constructor(e,a,t=null,o=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=t,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(e,a,t){const o=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}}const Is={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Pt extends Tt{constructor(e,a=1,t,o){super(),this.strength=a,this.radius=t,this.threshold=o,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new xt(s,r,{type:bt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let i=0;i<this.nMips;i++){const f=new xt(s,r,{type:bt});f.texture.name="UnrealBloomPass.h"+i,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const g=new xt(s,r,{type:bt});g.texture.name="UnrealBloomPass.v"+i,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),s=Math.round(s/2),r=Math.round(r/2)}const c=Is;this.highPassUniforms=kt.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let i=0;i<this.nMips;i++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[i])),this.separableBlurMaterials[i].uniforms.invSize.value=new ve(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new ie(1,1,1),new ie(1,1,1),new ie(1,1,1),new ie(1,1,1),new ie(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=kt.clone(to.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:to.vertexShader,fragmentShader:to.fragmentShader,blending:Ct,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Q,this._oldClearAlpha=1,this._basic=new Ne,this._fsQuad=new Go(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let t=Math.round(e/2),o=Math.round(a/2);this.renderTargetBright.setSize(t,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(t,o),this.renderTargetsVertical[s].setSize(t,o),this.separableBlurMaterials[s].uniforms.invSize.value=new ve(1/t,1/o),t=Math.round(t/2),o=Math.round(o/2)}render(e,a,t,o,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=t.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let c=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[l].uniforms.direction.value=Pt.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Pt.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),c=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const a=[],t=e/3;for(let o=0;o<e;o++)a.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new Me({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Me({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Pt.BlurDirectionX=new ve(1,0);Pt.BlurDirectionY=new ve(0,1);const Rs={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ve(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};class Ls extends Fa{constructor(){super(Rs)}setSize(e,a){this.material.uniforms.resolution.value.set(1/e,1/a)}}const Qt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Fs extends Tt{constructor(){super(),this.uniforms=kt.clone(Qt.uniforms),this.material=new dn({name:Qt.name,uniforms:this.uniforms,vertexShader:Qt.vertexShader,fragmentShader:Qt.fragmentShader}),this._fsQuad=new Go(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},un.getTransfer(this._outputColorSpace)===pn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mn?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gn?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vn?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bn?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mn?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wn&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ge={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},wt={x:-1.28,z:5.38},ft=2.8,Bs=44.95,{smoothstep:ht,lerp:Do}=q;function Xe(n){const e=Math.max(0,n-ft),a=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),t=1.49+.47*ht(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:a,half:t}}function Ns(n,e){const a=(n-ge.x)/ge.rx,t=(e-ge.z)/ge.rz,o=Math.atan2(t,a);return Math.hypot(a,t)/(1+.047*Math.sin(5*o+.5)+.033*Math.cos(3*o-.9)+.021*Math.sin(8*o))}function Oe(n,e){const a=Ns(n,e);if(e<ft)return a;const{center:t,half:o}=Xe(e),s=Math.abs(n-t)/o,r=ht(e,ft,ft+1),c=Math.max(0,.38-Math.abs(a-s));return Do(a,Math.min(a,s)-c*c/(4*.38),r)}function Us(n){const t=[],o=[],s=[],r=[],c=ge.z-ge.rz*1.33;for(let d=0;d<=246;d++){const i=Do(c,Bs,d/246),{center:f,half:g}=Xe(i),S=(i-ge.z)/(ge.rz*1.33),M=ge.rx*1.34*Math.sqrt(Math.max(0,1-S*S)),b=i>=ft-1,m=Math.min(M>0?ge.x-M:1/0,b?f-g*1.44:1/0),h=Math.max(M>0?ge.x+M:-1/0,b?f+g*1.44:-1/0);for(let v=0;v<=74;v++){const w=Number.isFinite(m)?Do(m,h,v/74):ge.x;if(t.push(w,-i,0),s.push(ge.level-n(w,i)),r.push((w-f)/g,i-ft),v<74&&d<246){const C=d*75+v,x=C+74+1;o.push(C,x,C+1,C+1,x,x+1)}}}const l=new De;return l.setIndex(o),l.setAttribute("position",new se(t,3)),l.setAttribute("bankDepth",new se(s,1)),l.setAttribute("riverCoord",new se(r,2)),l}function Ws(n){const{center:e,half:a}=Xe(n);return e+a*1.35+1.18}function Kt(n,e){return ht(e,4.5,7)*(1-ht(e,20.5,24))*(1-ht(Math.abs(n-Ws(e)),.65,1.18))}function Gs(n,e,a){const t=ze(12428),o=["#737982","#8c8891","#9a9085","#78777d"].map(f=>j(f));for(const[f,g,S]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let M=0;M<S;M++){const b=f+(t()-.5)*3.15,{center:m,half:h}=Xe(b),v=m+g*h*(.77+t()*.47),w=.063+t()**3*.37,C=Ie(n,v,e(v,b)+w*.15,b,w,w*(.36+t()*.24),w*.73,o[M%4],t);w>.3&&Ft(C,t(),t(),t(),t())}const s=[],r=[],c=new Q("#486951"),l=new Q("#bfc679"),d=new Q;for(const[f,g]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let S=0;S<12;S++){const M=f+(t()-.5)*2.6,{center:b,half:m}=Xe(M),h=b+g*m*(1.03+t()*.17),v=e(h,M);for(let w=0;w<11;w++){const C=t()*Math.PI*2,x=.12+t()*.37,_=x*(.21+.55*t()),k=.01+t()*.017,P=h+(t()-.5)*.16,z=M+(t()-.5)*.16,y=Math.cos(C),L=Math.sin(C),E=(F,D)=>[P+y*_*F*F+L*k*(1-F)*D,v+x*(F-.15*F*F),z+L*_*F*F-y*k*(1-F)*D];for(const[F,D]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])s.push(...E(F,D)),d.copy(c).lerp(l,F*.86),r.push(d.r,d.g,d.b)}}const i=new De;i.setAttribute("position",new se(s,3)),i.setAttribute("color",new se(r,3)),i.computeVertexNormals(),n.add(new fe(i,new _e({vertexColors:!0,side:Pe,roughness:.88})));for(const[f,g,S]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:M,half:b}=Xe(f),m=M+g*b,h=Ie(n,m,a-.11,f,S,S*.57,S*.86,o[1],t);Ft(h,t(),t(),t(),t())}}function js(){const n=ze(9307),e=19,a=[],t=new De;t.setAttribute("position",new se([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),t.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),t.computeVertexNormals();const o=new lo(t,new _e({side:Pe,roughness:.67}),e),s=new ro;for(let c=0;c<e;c++)a.push({distance:(c+n()*.74)*32/e,speed:.51+n()*.16,lane:(n()-.5)*1.24,twist:n()*6.28,size:.64+n()*.36}),o.setColorAt(c,new Q(["#c9a05b","#9eaa58","#b07b50"][c%3]));o.frustumCulled=!1;function r(c){a.forEach(({distance:l,speed:d,lane:i,twist:f,size:g},S)=>{const M=(l+c*d)%32,b=ft+M,{center:m,half:h}=Xe(b);s.position.set(m+(i+.065*Math.sin(M*.71+f))*h,ge.level+.027,b),s.rotation.set(.046*Math.sin(c*.93+f),f+.19*M+.18*Math.sin(M*.8),.045*Math.cos(c+f)),s.scale.setScalar(g*ht(M,0,.65)*(1-ht(M,31.3,32))),s.updateMatrix(),o.setMatrixAt(S,s.matrix)}),o.instanceMatrix.needsUpdate=!0}return r(0),{mesh:o,update:r}}const Os="/gs-not-so-tiny-game/assets/sky-BXRmyu8O.webp";function Vs(){const n=zt.load(Os);n.colorSpace=nt,n.wrapS=yn;const e=new fe(new Io(112,64,32),new Me({uniforms:{panorama:{value:n},night:{value:0},clock:{value:0}},side:Ro,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    // Directional projection keeps the stars fixed as the player turns.
    vec2 stars=d.xz/(1.+max(0.,d.y))*116.;
    vec2 cell=floor(stars);
    vec3 seed=fract(vec3(cell.xyx)*vec3(.1031,.11369,.13787));
    seed+=dot(seed,seed.yzx+19.19);
    vec3 jitter=fract((seed.xxy+seed.yzz)*seed.zyx);
    vec2 offset=fract(stars)-.15-.7*jitter.xy;
    float radius=length(offset);
    float twinkle=.81+.19*sin(clock*(.63+jitter.y)+jitter.x*32.);
    float star=exp(-radius*radius*345.)+.097*exp(-radius*radius*31.);
    sky+=mix(vec3(.55,.72,1.),vec3(1.,.83,.64),jitter.x)*star*twinkle
      *smoothstep(.948,1.,jitter.z)*smoothstep(.07,.47,h)*(.65+night*1.8);
    gl_FragColor=vec4(sky*1.10,1.);
    #include <colorspace_fragment>
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function Xs(n,e,a){const t=n.getPixelRatio()>=1.5,o=new xt(1,1,{type:bt,samples:t?0:2}),s=new As(n,o);return s.addPass(new Es(e,a)),s.addPass(new Pt(new ve(1,1),.28,.38,1.24)),s.addPass(new Fs),t&&s.addPass(new Ls),s}function Hs(n,e){const a={uniforms:{...kt.clone(ut.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new Po(ge.x,ge.z,ge.rx,ge.rz)},dockCenter:{value:new ve(wt.x,wt.z-1.14)},worldToHull:{value:new no}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
      // The hull and dock posts interrupt the small wave train. The boat
      // transform already contains the bob and roll from this frame.
      float hullDist=length(vec2(max(abs(local.z)-1.55,0.),local.x))-.48;
      vec2 post=abs(p-dockCenter)-vec2(.81,1.14);
      float postDist=length(post);
      float wake=sin(32.*hullDist-clock*3.2+.33*crossed)*exp(-3.2*abs(hullDist));
      float curl=sin(28.*postDist-clock*3.2+crest*.35)*exp(-2.85*postDist);
      slope+=.0045*vec2(wake,curl);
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
    }`},t=Us(n),o=new ut(t,{shader:a,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return o.position.y=ge.level,o.rotation.x=-Math.PI/2,o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=2,o}function po(n,e,a,t,o,s,r){const c=new je(1,1,2,5),l=c.attributes.position,d=c.attributes.uv;for(let f=0;f<l.count;f++){const g=d.getY(f),S=d.getX(f)*2-1,M=Math.sin(Math.PI*(.015+.97*g))**.68*o;l.setXYZ(f,S*M,s*g+Math.sin(g*Math.PI)*t*.23+(1-Math.abs(S))*M*.38,g*t)}c.computeVertexNormals();const i=H(n,c,r,e.x,e.y,e.z);i.rotation.y=a}function qs(){const n=[],e=[],a=[],o=[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],s=new Q("#706292"),r=new Q("#9266bb"),c=new Q("#c094dd"),l=new Q("#eed0f2"),d=new Q;for(const[m,h]of o){const v=Math.sin(Math.PI*m);for(let w=0;w<36;w++){const C=w/36,x=C*2*Math.PI+.99*m+.19*m*m,_=C*3%1,k=Math.exp(-Math.pow((_-.32)/.09,2)),P=Math.exp(-Math.pow((_-.48)/.13,2)),z=h*(1+v*(.07*P-.13*k))*(1+.038*Math.cos(x-.7));n.push(.012*m*m+z*Math.cos(x),.115*m+.004*v*P,z*Math.sin(x)),d.copy(r).lerp(c,.22+.78*m).lerp(l,m*m*.64+v*P*.32).lerp(s,Math.max(0,1-4*m)).multiplyScalar(1-.24*v*k),a.push(d.r,d.g,d.b)}}for(let m=0;m<o.length-1;m++)for(let h=0;h<36;h++){const v=m*36+h,w=m*36+(h+1)%36;e.push(v,v+36,w,w,v+36,w+36)}const i=n.length/3;n.push(.014,.116,0),a.push(l.r,l.g,l.b);const f=n.length/3;n.push(0,-.002,0),a.push(s.r,s.g,s.b);const g=(o.length-1)*36;for(let m=0;m<36;m++){const h=(m+1)%36;e.push(g+m,i,g+h,m,h,f)}const S=new Q("#756387"),M=new Q("#cc9cce");for(let m=0;m<3;m++)for(const[h,v,w]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let C=0;C<5;C++){const x=(C-2)/2,_=m*2*Math.PI/3+.62*h+x*w,k=v+.002*(1-Math.abs(x));if(n.push(k*Math.cos(_)+.002*h,.007+.054*h-.008*x*x*Math.sin(h*Math.PI),k*Math.sin(_)),d.copy(S).lerp(M,.85*h+.1*(1-Math.abs(x))),a.push(d.r,d.g,d.b),h<1&&C<4){const P=n.length/3-1;e.push(P,P+5,P+1,P+1,P+5,P+6)}}const b=new De;return b.setIndex(e),b.setAttribute("position",new se(n,3)),b.setAttribute("color",new se(a,3)),b.computeVertexNormals(),b}function Zs(){const n=new je(1,1,4,8),e=n.attributes.position,a=n.attributes.uv,t=[],o=new Q("#527b71"),s=new Q("#81a58b"),r=new Q("#b2c194"),c=new Q;for(let l=0;l<e.count;l++){const d=a.getY(l),i=a.getX(l)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*d))**.84;e.setXYZ(l,i*f+.034*d*d,.23*d+.29*Math.sin(Math.PI*d*.93)-Math.abs(i)*f*.6,d),c.copy(o).lerp(s,.24+.55*d+.17*(i+1)).lerp(r,(1-Math.abs(i))**5*.56),t.push(c.r,c.g,c.b)}return n.setAttribute("color",new se(t,3)),n.computeVertexNormals(),n}function Ys(n,e){const a=ze(8101),t=["#297553","#478d50","#86ae51","#b2ba56"].map(v=>j(v)),o=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],s=11,r=17,c=new ya({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});c.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const l=Zs(),d=new _e({vertexColors:!0,roughness:.78,side:Pe}),i=new lo(qs(),c,o.length*s*r);i.castShadow=!0,i.receiveShadow=!0;const f=new ro,g=N(0,1,0),S=N(0,1,0),M=new Q("#efebff"),b=new Q("#fff2ff"),m=new Q;let h=0;for(const[v,w]of o)for(let C=0;C<s;C++){const x=a()*6.28,_=Math.sqrt(a())*.95,k=v+Math.cos(x)*_,P=w+Math.sin(x)*_,z=e(k,P),y=.27+a()*.67,L=N(.1*Math.sin(x),y,.1*Math.cos(x));Ee(n,N(k,z,P),N(k+L.x,z+y,P+L.z),.012,.006,t[0],5);for(let E=0;E<7;E++){const F=E/7,D=(.21+.21*y)*(1-.44*F),I=H(n,l,d,k+L.x*F*.6,z+y*F*.64,P+L.z*F*.6);I.rotation.y=E*2.4+x,I.scale.setScalar(D)}for(let E=0;E<r;E++){const F=E/(r-1),D=E*2.399+x,I=y*(.45+.54*F),V=.038*(1-F)+.006,O=(1.03+.19*y)*(1-.57*F);S.set((1-F)*.84*Math.cos(D),.82+.18*F,(1-F)*.84*Math.sin(D)).normalize(),f.position.set(k+L.x*I/y+V*Math.cos(D),z+I,P+L.z*I/y+V*Math.sin(D)),f.quaternion.setFromUnitVectors(g,S),f.rotateY(D),f.scale.set(O,O*(.93+.19*F),O),f.updateMatrix(),i.setMatrixAt(h,f.matrix),m.copy(M).lerp(b,.48+.43*Math.sin(x)).multiplyScalar(.84+.16*F),i.setColorAt(h++,m)}}for(const[v,w]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let C=0;C<4;C++){const x=v+a()*.65,_=w+a()*.65,k=e(x,_);for(let P=0;P<7;P++){const z=P*2.4+a()*.3,y=.42+a()*.48;for(let L=1;L<9;L++){const E=L/9,F=y*(.73*Math.sin(E*2.15)),D=y*E,I=N(x+Math.sin(z)*D,k+F,_+Math.cos(z)*D);for(const V of[-1,1])po(n,I,z+V*.89,y*(.25*(1-E)+.07),y*(.043*(1-E)+.012),.035,t[(P+L)%3+1])}}}return i}function Qs(n,e,a,t){const o=ze(182);for(const c of[-1,1])for(let l=0;l<4;l++){const d=[],i=c<0?2.3+l*.15:.9-l*.15;for(let f=0;f<=18;f++){const g=f/18,S=i+c*-.17*Math.sin(g*3),M=N(e+2.48*Math.cos(S)+.1*Math.sin(12*g+l),a+1.65+2.47*Math.sin(i)-g*(.93+l*.14),t+.79+.04*Math.cos(g*8));if(d.push(M),f%2===0){const b=j(f%4===0?"#96aa45":"#67934b");po(n,M,c*.69+f*.42,.15+o()*.11,.065,-.12,b)}}H(n,new yt(new dt(d),18,.015,5,!1),j("#726d38"))}H(n,new Ma(.27,0),j("#506275"),e,a+4.01,t+.86).scale.set(.9,1.2,.25),H(n,new Lo(.129),j("#ffd773",!0),e,a+4.01,t+.95).scale.set(.63,1.55,.4)}function ga(n,e,a,t){const o=ze(850);for(let s=0;s<23;s++){const r=o()*6.28,c=Math.sqrt(o()),l=e+c*.83*Math.cos(r),d=t+c*.58*Math.sin(r),i=.08+o()*.13,f=new ka(i,18,.2,5.98);f.rotateX(-Math.PI/2);const g=H(n,f,j(s%2?"#8ca846":"#609e58"),l,a+.016+s*65e-5,d);if(g.rotation.y=r,s%8===0){for(let S=0;S<9;S++)po(n,N(l,a+.025,d),S*.698+o()*.1,i*.59,.031,i*.39,j(S%2?"#ffd6bc":"#e997a8"));Ie(n,l,a+.054,d,.037,.035,.037,j("#ffcf78"),o)}}}function Ks(n,e,a){const t=ze(4219),o=["#897868","#ad9a7f","#807875"].map(r=>j(r)),s=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(r=>j(r));for(let r=0;r<95;r++){const c=t()*27-16,l=t()<.5?-1:1,d=a(c)+l*(1.23+.32*t()),i=t()*Math.PI*2;for(let f=0;f<4+Math.floor(r%5);f++){const g=d+(t()-.5)*.37,S=c+(t()-.5)*.66,M=e(g,S);if(f%3===0){const b=.033+.071*t();Ie(n,g,M+.008,S,b,b*.31,b*.64,o[r%3],t)}else po(n,N(g,M+.021,S),i+(t()-.5)*2.4,.055+.076*t(),.012+.013*t(),.002,s[f%4])}}}function $s(n,e,a,t){const o=ze(711),s=["#6b7477","#968879","#b3a080","#8a9690"].map(r=>j(r));for(let r=0;r<11;r++){const c=r*.571+.09;for(let l=0;l<39;l++){const d=c+(o()-.5)*.45,i=.94+o()*.19,f=t.x+Math.cos(d)*t.rx*.97*i,g=t.z+Math.sin(d)*t.rz*i;if(Math.abs(f+1.42)<1&&g>2.1)continue;const S=e(f,g),M=.032+o()**2*.11;if(Ie(n,f,S+.01,g,M,M*.34,M*.68,s[l%4],o),!(l%4||S-a>.21||S-a<-.19))for(let b=0;b<6;b++){const m=.19+o()*.32,h=(o()-.5)*.17,v=(o()-.5)*.17,w=new je(1,1,1,5),C=w.attributes.position,x=w.attributes.uv;for(let _=0;_<C.count;_++){const k=x.getY(_),P=(1-k*.97)*.011;C.setXYZ(_,h*k*k+(x.getX(_)*2-1)*P,m*k,v*k*k)}w.computeVertexNormals(),H(n,w,j(b%2?"#779349":"#adac65"),f,S,g)}}}}function Js(n,e){const a=N(0,.9,2.093),t=N(0,0,0),o=H(n,new Mt(.045,.01,7,16),j("#ab8350"),a.x,a.y,a.z);o.rotation.y=Math.PI/2;const s=new dt([e.clone(),e.clone(),e.clone(),e.clone()]),r=24,c=7,l=.012,d=new yt(new Sn(e,e.clone().add(N(1,0,0))),r,l,c,!1),i=new fe(d,j("#dfbd88"));i.frustumCulled=!1;const f=new ie,g=new ie;function S(){n.localToWorld(t.copy(a)),s.points[3].copy(t),s.points[1].lerpVectors(e,t,.28).y-=.14,s.points[2].lerpVectors(e,t,.65).y-=.16,s.updateArcLengths();const M=s.computeFrenetFrames(r,!1),b=d.attributes.position,m=d.attributes.normal;for(let h=0;h<=r;h++){s.getPointAt(h/r,f);for(let v=0;v<=c;v++){const w=v/c*Math.PI*2,C=h*(c+1)+v;g.copy(M.normals[h]).multiplyScalar(-Math.cos(w)).addScaledVector(M.binormals[h],Math.sin(w)),b.setXYZ(C,f.x+g.x*l,f.y+g.y*l,f.z+g.z*l),m.setXYZ(C,g.x,g.y,g.z)}}b.needsUpdate=!0,m.needsUpdate=!0}return S(),{rope:i,update:S}}function ei(n,e,a){const t=new ye,o={value:0},s=ze(191),r=new Me({transparent:!0,depthWrite:!1,side:Pe,uniforms:{time:o},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),c=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,a-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,a-.04,1.13]]];for(let M=0;M<c.length;M++){const b=new dt(c[M].map(C=>new ie(...C))),m=new je(1,1,22,32),h=m.attributes.uv,v=m.attributes.position;for(let C=0;C<v.count;C++){const x=h.getX(C)-.5,_=h.getY(C),k=b.getPoint(_),P=[.76,.86,.46][M]*(.84+.24*_+.13*Math.sin(5.7*_+M));v.setXYZ(C,n+k.x+x*P,k.y+.052*Math.sin(x*7+_*3+M),e+k.z+.072*Math.sin(x*5.4+_*2))}const w=new fe(m,r);w.renderOrder=3,t.add(w)}const l=124,d=new Float32Array(l),i=new Float32Array(l),f=new Float32Array(l*3);for(let M=0;M<l;M++){const b=M%3!==0;f.set([n+(b?-.53:.34)+(s()-.5)*.37,a+.025,e+(b?1.26:1.13)+(s()-.5)*.12],M*3),d[M]=s(),i[M]=s()}const g=new De;g.setAttribute("position",new Je(f,3)),g.setAttribute("phase",new Je(d,1)),g.setAttribute("seed",new Je(i,1));const S=new ao(g,new Me({uniforms:{time:o},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return S.renderOrder=4,t.add(S),{group:t,time:o}}const ti="/gs-not-so-tiny-game/assets/exit-7-BjLjhCIt.png",{smoothstep:$t}=q,Ve=-1,at=34,_t=15,Ba=n=>Math.max(0,10.8-n),Bt=n=>11.6-.83*(n-_t)+1.65*(Math.hypot(n-_t,3.7)-3.7)-.13*Ba(n)**2,Na=n=>1.76+.024*(n-5)+.22*Math.cos((n-6)*.24),mo=n=>-.83+1.65*(n-_t)/Math.hypot(n-_t,3.7)+.26*Ba(n),$e=(n,e,a)=>new ie(Bt(n)-a*Math.hypot(1,mo(n)),Na(n)+e,n),Ua=10.8,Ao=Math.atan2(mo(Ua),1),Eo=$e(Ua,0,0).add(new ie(Math.cos(Ao),0,-Math.sin(Ao)).multiplyScalar(3.5));function oi(n,e,a){const t=Math.abs(n-Bt(e))/Math.hypot(1,mo(e)),o=(1-$t(t,1.9,4.5))*$t(e,Ve-2,Ve+1)*(1-$t(e,at,at+2))*$t(Oe(n,e),1.18,1.52);return q.lerp(a,Math.max(a,Na(e)-.06),o)}function ai(n,e,a){return e>Ve-a&&e<at+a&&Math.abs(n-Bt(e))/Math.hypot(1,mo(e))<1.84+a}function va(n,e,a=.36,t=Ve,o=at){const s=[],r=[],c=Math.ceil((o-t)/a);for(let d=0;d<=c;d++){const i=q.lerp(t,o,d/c);for(const f of[n,e])s.push(...f(i).toArray());if(d<c){const f=d*2;r.push(f,f+1,f+2,f+1,f+3,f+2)}}const l=new De;return l.setAttribute("position",new se(s,3)),l.setIndex(r),l.computeVertexNormals(),l}function ni(n){const e=new Map,a=new _e({color:"#b6bcc1",roughness:.38,metalness:.67,side:Pe}),t=new _e({color:"#e3d9b7",roughness:.78,side:Pe}),o=new _e({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Pe}),s=new _e({color:"#454451",roughness:.79,side:Pe});s.onBeforeCompile=l=>{l.vertexShader=`varying vec3 roadLocal;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),l.fragmentShader=`varying vec3 roadLocal;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function r(l,d){e.has(d)||e.set(d,[]);const i=l.index?l.toNonIndexed():l;i.deleteAttribute("uv"),e.get(d).push(i),i!==l&&l.dispose()}const c=(l,d,i,f,g=Ve,S=at)=>r(va(M=>$e(M,i,l),M=>$e(M,i,d),.32,g,S),f);c(-1.84,1.84,.055,s);for(const l of[-1,1]){const d=l*1.56;c(d-.023,d+.023,.064,t);const i=l*1.73,f=l*.047,g=[[i,.19],[i-f,.245],[i,.29],[i-f,.34],[i,.385]];for(let S=1;S<g.length;S++){const[M,b]=g[S-1],[m,h]=g[S];r(va(v=>$e(v,b,M),v=>$e(v,h,m)),a)}for(let S=Ve+.4;S<at;S+=1.1){const M=$e(S,.17,i+l*.043),b=new Lt(.066,.44,.06);if(b.translate(M.x,M.y,M.z),r(b,a),l>0&&Math.round((S-Ve-.4)/1.1)%2===0){const m=new Lt(.09,.05,.035),h=$e(S,.36,i+l*.065);m.translate(h.x,h.y,h.z),r(m,o)}}}for(let l=Ve+.2;l<at-.9;l+=1.9)c(-.033,.033,.067,t,l,l+.87);for(const[l,d]of e){const i=io(d);d.forEach(g=>g.dispose());const f=new fe(i,l);f.receiveShadow=!0,n.add(f)}}function si(n,e){const a=new ye;a.name="Greenwood exit",a.position.copy(Eo),a.rotation.y=Ao,n.add(a);const t=zt.load(ti);t.colorSpace=nt,t.anisotropy=4;const o=new _e({color:8885393,roughness:.62,metalness:.48}),s=new Ne({map:t,alphaTest:.45,toneMapped:!1}),r=3.65,c=r*221/410,l=1.1,d=new fe(new je(r,c),s);d.name="Exit 7 sign face",d.position.y=l+c/2,a.add(d);const i=o.clone();i.map=t,i.alphaTest=.45,i.side=Ro,i.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new fe(d.geometry,i);f.position.copy(d.position),f.position.z=-.038,a.add(f);for(const g of[-1.04,1.04]){const S=a.localToWorld(new ie(g,0,-.1)),M=e(S.x,S.z)-a.position.y-.1,b=l+c*.51,m=new fe(new Lt(.082,b-M,.1),o);m.position.set(g,(M+b)/2,-.1),a.add(m)}}function ii(n){const e=[Cn(n,new ie),kn(n)],a=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),t=e.map((c,l)=>{c.body.scale.setScalar(.62);const d=new Set;c.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,d.add(f.material))});for(const f of d){const g=a.get(f.emissive?.getHex());g&&f.emissive.multiplyScalar(g)}const i=new Pn;return i.arcLengthDivisions=768,i.getPoint=f=>$e(q.lerp(at-1.8,Ve+1.8,f),.062,l?-.68:.7),i}),o=9.8,s=Math.max(...t.map(c=>c.getLength()))/o+1.25;let r;return c=>{const l=r===void 0?0:q.clamp(c-r,0,.08);r=c,e.forEach((d,i)=>{const f=t[i],{body:g}=d,M=q.euclideanModulo(c+1.12-i*1.55,s)*o/f.getLength();if(g.visible=M<1,!g.visible)return;g.position.copy(f.getPointAt(M));const b=f.getTangentAt(M);g.rotation.set(-Math.asin(b.y),Math.atan2(b.x,b.z),0,"YXZ"),d.drive(l,o/.62,0,!1)})}}const ct={bankHeight:oi,clearRoad:ai,obscuresBend(n,e,a){if(Math.hypot(n-Eo.x,e-Eo.z)<2+1.6*a)return!0;const t=wt.z-1.43,o=(n-wt.x)/(Bt(_t)-wt.x),s=q.lerp(t,_t,o);return o>0&&n<Bt(e)-1.55&&Math.abs(e-s)<5.7*o+1.6*a},build(n,e){return ni(n),si(n,e),ii(n)}};function li(n,e,a){const t=ze(7027),o=new xa;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const s=Xs(n,o,e);n.toneMappingExposure=1.05,o.environment=In(n),o.environmentIntensity=.57,o.fog=new _n("#625884",.032),o.add(new zn("#b4caee","#665477",.85));const r=new ia("#ffdb9b",3.05);r.position.set(-16,12,-8),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.045,r.shadow.bias=-3e-4,o.add(r);const c=new ia("#86a8ef",.86);c.position.set(6,8,-13),o.add(c);const l=Ln(o);function d(u){u.updateMatrixWorld(!0);const p=new Map;u.traverse(R=>{if(!R.isMesh)return;const U=R.geometry.index?R.geometry.toNonIndexed():R.geometry.clone();R.material.map||U.deleteAttribute("uv"),U.applyMatrix4(R.matrixWorld),p.has(R.material)||p.set(R.material,[]),p.get(R.material).push(U)});const T=new ye;for(const[R,U]of p)H(T,io(U),R),U.forEach(Y=>Y.dispose());return T}const i=Vs();o.add(i);const{x:f,z:g,rx:S,rz:M,level:b}=ge,m=-11.55,h=-2.98,v=-8.1,w=-3.14;function C(u,p){const T=Math.hypot((u-(m+v)*.5)/4.65,(p-(h+w)*.5)/2.55);return 1-q.smoothstep(T,.7,1.18)}const x=u=>2.45+1.5*Math.cos((u+3)*.25),_=-5.3,k=x(_);function P(u,p){const T=Oe(u,p),U=.1+(.095*Math.sin(u*.49+p*.15)+.075*Math.cos(p*.57))+.62*Math.exp(-((u-7)**2+(p+10)**2)/48),Y=q.smoothstep(T,.64,1.19),G=q.smoothstep(p,5,14)*(1-q.smoothstep(T,1.12,4.5)),J=Xe(p),ue=q.smoothstep((u-J.center)/J.half*Math.sin(p*.52-.3),.12,.88),ke=-1.12+G*(.28+ue*.35);return q.lerp(ke,q.lerp(U+G*(.17+.1*Math.cos(p*.64+u*.72)),.38,C(u,p)),Y)}const z=P(k,_),y=Jn(k,z),L=u=>u<_?y.center(u):x(u);function E(u,p){const T=P(u,p),R=ct.bankHeight(u,p,T);if(p>=_+.5)return R;const U=1-q.smoothstep(Math.abs(u-y.center(p)),y.width(p)+.32,y.width(p)+1.1),Y=q.smoothstep(_+.5-p,0,1.08);if(p>y.exit){const G=q.lerp(.01,.085,q.smoothstep(y.entrance-p,0,3.5));return q.lerp(R,y.floor(p)-G,Y*U)}return Math.min(R,y.terrace-.21)}function F(u,p){return p>=y.exit&&p<_-.2?Math.abs(u-y.center(p))<y.width(p)+.59:p<y.exit&&u>-13.8&&u<20.8}for(let u=0;u<453;u++)t();const D=new je(90,90,210,210);D.rotateX(-Math.PI/2);const I=D.attributes.position,V=[],O=new Float32Array(I.count),oe=new Float32Array(I.count),re=new Q,Se=new Q("#a99c88"),st=new Q("#70a99b"),He=new Q;for(let u=0;u<I.count;u++){let p=I.getX(u),T=I.getZ(u);p+=(t()-.5)*.14,T+=(t()-.5)*.14;const R=Oe(p,T);I.setXYZ(u,p,E(p,T),T);const U=.5+.5*Math.sin(p*.43+Math.sin(T*.62))*Math.cos(T*.53);He.set("#799448").lerp(new Q("#abc45c"),U*.83),re.copy(He);const Y=Math.abs(p-L(T));if(re.lerp(Se,1-q.smoothstep(Y,1.05,1.75)),O[u]=Math.max(C(p,T),Kt(p,T)*.76)*q.smoothstep(R,1.05,1.28),re.lerp(Se,O[u]*.86),T<_+.65&&Y<2.3&&T>y.exit){const G=(1-q.smoothstep(Y,1.55,2.3))*q.smoothstep(_+.65-T,0,1.4);O[u]=Math.max(O[u],G),re.multiplyScalar(1-.55*G*q.smoothstep(y.entrance+.45-T,0,3.2))}oe[u]=q.smoothstep(T,2.8,6.5)*(1-q.smoothstep(R,1,1.3+.12*Math.sin(T*1.18+p*.75))),re.lerp(st,1-q.smoothstep(R,.91,1.23)),re.multiplyScalar(.94+t()*.095),V.push(re.r,re.g,re.b)}D.setAttribute("gravel",new Je(oe,1)),D.setAttribute("campWear",new Je(O,1)),D.setAttribute("color",new se(V,3)),D.computeVertexNormals(),H(o,D,Da(new _e({vertexColors:!0,roughness:.97}),null,!0)).castShadow=!1;const ee=new ye,qe=[],Re=[];function pt(u,p,T,R=t()*6,U=!0){const Y=p<y.entrance-1&&p>y.exit-1.5&&Math.abs(u-y.center(p))<y.width(p)+Math.max(3.65,3.5*T),G=Oe(u,p)>1.2&&Kt(u,p)<.08,J=!Y&&!F(u,p)&&G&&!(ct.clearRoad(u,p,1.3*T)||ct.obscuresBend(u,p,T));qe.push({x:u,z:p,s:T,rot:R,visible:J,detailed:U}),J&&Re.push({x:u,z:p,r:.4*T})}[[-14.85,2.25,1.02],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.6,-4.75,1.23],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(u=>pt(...u));for(let u=0;u<370;u++){const p=t()*Math.PI*2,T=15+t()*28,R=Math.cos(p)*T,U=Math.sin(p)*T;Math.abs(R-x(U))>2.8&&!(U<-14&&R>1&&R<5.5)&&pt(R,U,.43+t()*.9,t()*6,!1)}for(const[u,p,T,R,U]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:Y,half:G}=Xe(u);pt(Y+p*(G*1.3+T),u,R,U)}const it=new ro;for(let u=0;u<4;u++){const p=d(u===3?Gn():Yn(42+u)),T=qe.filter(({visible:R,detailed:U},Y)=>R&&(U?Y%3===u:u===3));for(const R of p.children){const U=new lo(R.geometry,R.material,T.length);T.forEach(({x:Y,z:G,s:J,rot:ue},ke)=>{it.position.set(Y,E(Y,G)-.04,G),it.rotation.set(0,ue,0),it.scale.setScalar(J),it.updateMatrix(),U.setMatrixAt(ke,it.matrix)}),U.castShadow=u!==3,U.receiveShadow=!0,o.add(U)}}const A=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function B(u,p,T,R=!0){T*=1-.91*C(u,p);const U=E(u,p),Y=T*(.48+t()*.35),G=Ie(ee,u,U+.03,p,T,Y,T*(.74+.26*t()),j(A[Math.floor(t()*5)]),t);if(R&&Ft(G,t(),t(),t(),t()),F(u,p)||Kt(u,p)>.08||p>4.25&&Oe(u,p)<1.2||ct.clearRoad(u,p,T)){ee.remove(G);return}T>.6&&Re.push({x:u,z:p,r:T*.66})}for(let u=0;u<54;u++){const p=u/54*Math.PI*2+t()*.055,T=.98+t()*.13,R=f+Math.cos(p)*S*T,U=g+Math.sin(p)*M*T;(U<2.9||R<-6)&&B(R,U,.25+t()*.48)}for(let u=0;u<170;u++){const p=t()*55-27,T=t()*55-27;Oe(p,T)>1.23&&Math.abs(p-x(T))>2.2&&!(p>-8&&p<5&&T>-4&&T<12)&&B(p,T,.4+t()*2)}for(let u=0;u<200;u++){const p=f+(t()-.5)*S*2,T=g+(t()-.5)*M*2;if(Oe(p,T)<.97){const R=.07+t()*.2;Ie(ee,p,E(p,T)+.025,T,R,R*.55,R*.82,j(u%3?"#6fa99a":"#a5a887"),t)}}const W=D.getAttribute("color");for(let u=0;u<I.count;u++){const p=I.getX(u),T=I.getZ(u);if(Math.abs(p)>20||Math.abs(T)>20)continue;let R=1;for(const U of Re){const Y=p-U.x,G=T-U.z,J=U.r+.75;Math.abs(Y)>J||Math.abs(G)>J||(R=Math.min(R,.53+.47*q.smoothstep(Math.hypot(Y,G),U.r*.47,J)))}W.setXYZ(u,W.getX(u)*R,W.getY(u)*R,W.getZ(u)*(.16+.84*R))}W.needsUpdate=!0;const Z=as(o,y,!0),te=ct.build(o,E),K=Ms(o,y,e),ae=Ps(o,y,K),ne=Qn();ne.position.set(k,z,_),ee.add(ne);for(const u of[-1,1])Re.push({x:k+u*2.06,z:_,r:.72});for(const u of[-1,1])for(let p=0;p<4;p++){const T=k+u*(2.55+p*.58),R=_-.26*p;B(T,R,.66+.26*Math.sin(p))}const{x:X,z:pe}=wt,we=.18;for(let u=0;u<13;u++){const p=pe-u*.19,T=H(ee,new Ae(1.66+t()*.038,.11,.177,2,.013),j(["#ab5039","#bc6142","#bf6947","#a6533b"][u%4]),X,we,p);T.rotation.y=(t()-.5)*.011;for(const R of[-1,1])H(ee,new Ue(.019,.019,.009,6),j("#67534c"),X+R*.68,we+.06,p)}for(const u of[-1,1])for(const p of[pe,pe-2.28]){const T=X+u*.81;Ee(ee,N(T,-1.25,p),N(T,.46,p),.095,.097,j("#8c5237"));for(let R=0;R<3;R++){const U=H(ee,new Mt(.1,.014,5,11),j("#d9b988"),T,.28+.028*R,p);U.rotation.x=Math.PI/2}}const me=$n(),he=me.getObjectByName("Canoe hull");me.remove(he);const $=d(me);$.add(he),$.position.set(-3.04,b-.16,2.66),$.rotation.y=.35,o.add($);const ce=Js($,N(X-.81,.35,pe-.072));o.add(ce.rope);function Ce(u,p,T,R=!1){T*=1-.91*C(u,p);const U=E(u,p);for(let Y=0;Y<7;Y++){const G=Y*2.4+t()*.28,J=T*(.5+t()*.48),ue=J*.16;if(F(u,p)||ct.clearRoad(u,p,.18))continue;const ke=so([0,0,0,-ue,J*.36,J*.29,0,J*.5,J*.34,ue,J*.36,J*.29,0,J*.62,J*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),At=H(ee,ke,j(R?["#b54872","#db6281","#f895a3"][Y%3]:["#487848","#77a444","#91b85a","#427b58"][Y%4]),u,U,p);At.rotation.y=G}}for(let u=0;u<1650;u++){const p=t()*41-20,T=t()*39-19;if(Kt(p,T)>.16||Oe(p,T)<1.13||Math.abs(p-x(T))<1.35||Math.hypot(p-X,T-pe)<1.4)continue;const R=Math.sin(p*1.23)*Math.cos(T*.69)>.62&&t()>.5;Ce(p,T,.15+t()*(R?.72:.68),R)}for(let u=0;u<280;u++){const p=t()*32-16,T=L(p)+(t()-.5)*3.3;if(Oe(T,p)>1.18){const R=q.smoothstep(y.entrance-p,0,3.2),U=(.03+t()*.09)*(1-.55*R);Ie(ee,T,E(T,p)+.01,p,U,U*.34,U*.75,j(R>.6?"#7b716d":"#a3896a"),t)}}const xe=-4.4,be=-2.85;for(let u=0;u<3;u++)for(let p=-2;p<=2;p++){const T=xe+p*.64,R=be-u*.82,U=Ie(ee,T,.07+u*.28,R,.64,.58+.16*u,.84,j(A[(p+2+u)%5]),t);Ft(U,t(),t(),t(),t())}const Te=E(v,w);for(let u=0;u<12;u++){const p=u*Math.PI/6;Ie(ee,v+.49*Math.cos(p),Te+.1,w+.49*Math.sin(p),.18,.16,.15,j(A[u%5]),t)}for(let u=0;u<3;u++){const p=u*Math.PI/3;Ee(ee,N(v-.36*Math.cos(p),Te+.14,w-.36*Math.sin(p)),N(v+.36*Math.cos(p),Te+.17,w+.36*Math.sin(p)),.09,.095,j("#88472f"),8)}const rt=E(m,h),Fe=.54,Nt=rt-.05,We=ys((u,p)=>E(m+u*Math.cos(Fe)+p*Math.sin(Fe),h-u*Math.sin(Fe)+p*Math.cos(Fe))-Nt);We.position.set(m,Nt,h),We.rotation.y=Fe,ee.add(We),Ie(ee,xe+.04,.19,be+.83,.27,.48,.5,j("#737982"),ze(49));const Wa=Ys(ee,E);o.add(Wa),Ks(ee,E,L),Qs(ee,k,z,_),ga(ee,-5.78,b,2.22),ga(ee,-1.45,b,-.43);for(const u of[-1,1]){const p=new dt([N(u*2.13,.09,.76),N(u*2.05,.35,.765),N(u*2.16,.55,.76),N(u*2.02,.73,.76),N(u*2.1,1.04,.76)]),T=H(ee,new yt(p,14,.013,5,!1),j(u<0?"#66f5d9":"#ffd764",!0),k,z,_);T.castShadow=!1}$s(ee,E,b,ge),Gs(ee,E,b),o.add(d(ee));const go=Ss();go.group.position.set(v,Te+.13,w),o.add(go.group);function Ut(u,p,T,R,U,Y){const G=document.createElement("canvas");G.width=G.height=64;const J=G.getContext("2d"),ue=J.createRadialGradient(32,32,0,32,32,32);ue.addColorStop(0,"rgba(255,255,255,.92)"),ue.addColorStop(.19,"rgba(255,255,255,.52)"),ue.addColorStop(.49,"rgba(255,255,255,.17)"),ue.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=ue,J.fillRect(0,0,64,64);const ke=new Dn(new An({map:new oo(G),color:R,transparent:!0,opacity:Y,depthWrite:!1,blending:Ct}));return ke.position.set(u,p,T),ke.scale.setScalar(U),o.add(ke),ke}const jo=Ut(v,Te+.51,w,"#ff962a",2.3,.49),Wt=new Xt("#ff8d28",22,6);Wt.position.copy(jo.position),o.add(Wt);const Oo=Ut(k,z+4.01,_+1.03,"#ffc557",1.2,.22);for(const u of[-1,1])Ut(k+2.06*u,z+1.62,_+.96,"#ffb736",1.22,.82);const Ga=[Ht(o,N(-3.5,7.4,-.2),N(2.3,.03,1),.92,.073,"#ffda98"),Ht(o,N(-3.9,7.2,-.8),N(1.55,.05,.45),.32,.043,"#fff0bf"),Ht(o,N(-6.6,3.05,-3.92),N(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),Ht(o,N(-6.2,2.82,-3.83),N(-4.63,.02,-2.49),.26,.035,"#c6f4df")],Vo=new Xt("#ffac48",2.1,3.4);Vo.position.copy(We.localToWorld(N(-.055,.34,.49))),o.add(Vo);const Gt=new ba("#ffcc7a",55,21,.99,.82,1.7);Gt.position.set(-7.4,6.4,2.1),Gt.target.position.set(-5.2,2,-2.5),o.add(Gt,Gt.target);const ja=Ut(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),Xo=ei(xe,be,b);o.add(Xo.group);const Ho=[];for(let u=0;u<1100;u++){const p=t()*Math.PI*2,T=.09+t()*.89,R=89;Ho.push(Math.sin(p)*Math.sqrt(1-T*T)*R,T*R,Math.cos(p)*Math.sqrt(1-T*T)*R)}const qo=new De;qo.setAttribute("position",new se(Ho,3)),o.add(new ao(qo,new Tn({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const vo=Hs(E,Wt.position),Zo=js();o.add(vo,Zo.mesh);const jt=86,Yo=new Float32Array(jt*3),Qo=new Float32Array(jt),Ko=new Float32Array(jt*3),Oa=[[-4.4,-2.1,1.07,.91,"#9af9db"],[v+.3,w+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let u=0;u<jt;u++){const[p,T,R,U,Y]=Oa[u%4],G=t()*6.283,J=Math.sqrt(t())*R,ue=p+J*Math.cos(G),ke=T+J*Math.sin(G);Yo.set([ue,Math.max(.05,E(ue,ke))+.23+t()*U,ke],u*3),new Q(Y).toArray(Ko,u*3),Qo[u]=t()*19}const Ot=new De;Ot.setAttribute("position",new Je(Yo,3)),Ot.setAttribute("phase",new Je(Qo,1)),Ot.setAttribute("tint",new Je(Ko,3));const xo=new Me({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:Ct,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),$o=new ao(Ot,xo);$o.renderOrder=4,o.add($o);for(const u of[-1,1]){const p=new Xt("#ffb955",23,7);p.position.set(k+u*1.75,z+1.7,_+.6),o.add(p)}const bo=new Xt("#ffc171",0,6);bo.position.set(k,z+3.1,_+.35),o.add(bo);const Mo=new ye;o.add(Mo);const Va=new Ne({color:new Q(2.9,1.7,.43)});for(let u=0;u<22;u++){const p=new fe(new Lo(.013+u%3*.004),Va);p.userData.phase=u*2.399,Mo.add(p)}function Xa(u){const p=Math.hypot(e.position.x-k,e.position.z-_),T=1-q.smoothstep(p,1.5,8);bo.intensity=2+T*29,Oo.material.opacity=.18+T*.62,Oo.scale.setScalar(.7+T*1.3),Mo.children.forEach((R,U)=>{const Y=R.userData.phase,G=(u*.13+U/22)%1,J=G*Math.PI;R.position.set(k+Math.cos(J)*1.67,z+1.64+Math.sin(J)*1.66+.04*Math.sin(Y+u*2),_+.84+.13*Math.sin(u+Y)),R.scale.setScalar((.09+T)*Math.sin(G*Math.PI))})}let Ze=0,Dt=0,de=2.5;function Vt(){e.rotation.set(Dt,Ze,0,"YXZ"),e.updateMatrixWorld()}function Jo(u,p){return Math.abs(u-X)<=.83&&p>=pe-2.369&&p<=pe+.089}function ea(u,p){return p<y.entrance?p>y.exit?y.floor(p)+Uo(y,u,p):y.terrace:Jo(u,p)?we+.06:E(u,p)}function ta(u,p){if(p<y.entrance){const G=Math.abs(u-y.center(p));return p>=y.exit?G<y.width(p)-.26&&(p>-14||es(y,u,p)>1.73):K.onFloor(u,p)&&!K.blocked(u,p)}if(u<Rt.west||u>Rt.east||p>Rt.south||p<Rt.north||E(u,p)<b+.1&&!Jo(u,p)||ct.clearRoad(u,p,.18))return!1;const T=u-m,R=p-h,U=Math.cos(We.rotation.y),Y=Math.sin(We.rotation.y);return Math.abs(U*T-Y*R)<1.26&&Math.abs(Y*T+U*R)<1.24||Math.hypot(u-v,p-w)<.62?!1:!Re.some(G=>Math.hypot(u-G.x,p-G.z)<G.r+.19)}function oa(u,p){const T=q.smootherstep(u,.3,2.28),R=q.smootherstep(u,.75,3.15),U=X-.09+.058*Math.sin(2*Math.PI*T)*Math.sin(Math.PI*T)-.11*T,Y=5.23-1.47*T,G=.055*Math.sin(2*Math.PI*T)**2-.035*Math.sin(Math.PI*T);e.position.set(U,ea(U,Y)+1.68+G,Y);const J=N(-4.38-1.3*R,.42+.68*R,1.08-1.75*R).sub(e.position).normalize(),ue=Math.atan2(-J.x,-J.z),ke=Math.asin(J.y),At=q.smootherstep(u,.6,3.2);if(At>=1)Ze=ue,Dt=ke;else{const yo=N(v,Te+.52,w).sub(e.position).normalize(),aa=Math.tan(q.degToRad(e.fov)/2),lt=N((2*p.x-1)*aa*e.aspect,(1-2*p.y)*aa,-1).normalize(),So=Math.asin(q.clamp(yo.y/Math.hypot(lt.y,lt.z),-1,1))-Math.atan2(lt.y,-lt.z),na=Math.atan2(yo.x,yo.z)-Math.atan2(lt.x,lt.y*Math.sin(So)+lt.z*Math.cos(So)),sa=ue-na;Ze=na+At*Math.atan2(Math.sin(sa),Math.cos(sa)),Dt=q.lerp(So,ke,At)}Vt()}function Ha(u,p){Ze-=u,Dt=q.clamp(Dt-p,-1.32,1.32),Vt()}function qa(u,p){const T=Number(p.has("KeyW"))-Number(p.has("KeyS")),R=Number(p.has("KeyD"))-Number(p.has("KeyA"));let U=!1;if(T||R){const Y=u*3.25/Math.hypot(T,R),G=e.position,J=(-Math.sin(Ze)*T+Math.cos(Ze)*R)*Y,ue=(-Math.cos(Ze)*T-Math.sin(Ze)*R)*Y;ta(G.x+J,G.z)?G.x+=J:J&&(U=ae.blocked(G.x+J,G.z,G,de)),ta(G.x,G.z+ue)?G.z+=ue:ue&&(U=ae.blocked(G.x,G.z+ue,G,de)||U),G.y=ea(G.x,G.z)+1.68,Vt()}a(U,u)}function Za(u,p){xo.uniforms.pixelScale.value=n.getPixelRatio()*p/800,s.setSize(u,p)}const Ya=Fn().then(()=>{r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0});function wo(u){de+=u,ae.update(de),$.position.y=b-.16+.022*Math.sin(de*1.6),$.rotation.z=.012*Math.cos(de*1.18),$.updateMatrixWorld(!0),ce.update(),vo.material.uniforms.worldToHull.value.copy($.matrixWorld).invert(),Zo.update(de),Xo.time.value=de,go.time.value=de,Wt.intensity=18+1.8*Math.sin(de*5.5)+.7*Math.sin(de*9.7),ja.material.opacity=.23+.04*Math.sin(de*1.4),jo.material.opacity=.39+.03*Math.sin(de*5),xo.uniforms.clock.value=de,vo.material.uniforms.clock.value=de,_a.value=de,l(de);for(const R of Ga)R.uniforms.time.value=de;Xa(de),Z(de),K.update(de),te(de);const p=q.smoothstep(-e.position.z,16.8,21.6);i.material.uniforms.night.value=p,i.material.uniforms.clock.value=de;const T=s.passes[1];T.strength=q.lerp(.28,.52,p),T.threshold=q.lerp(1.24,.77,p),s.render()}function Qa(){En(n,e,o,{outputTarget:s.readBuffer}),e.position.set(y.center(y.exit),y.terrace+1.68,y.exit),Vt(),wo(0),oa(4.2),wo(0)}return{ready:Ya,resize:Za,frameArrival:oa,turnView:Ha,move:qa,render:wo,prepare:Qa}}export{li as finaleWorld};
