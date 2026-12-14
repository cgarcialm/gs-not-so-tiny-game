import{S as xa,M as he,a as Io,b as Me,B as Ro,P as Ka,C as ao,c as ba,T as $a,L as Ja,G as we,d as je,e as Q,F as ie,f as nt,g as en,D as Pe,I as Ma,h as Ue,i as _e,R as Ae,j as Ne,k as wa,V as re,l as ya,m as St,n as ut,o as Ct,E as xt,p as De,q as ve,A as kt,r as no,s as ro,t as Z,u as tn,v as on,w as so,x as Po,W as bt,H as Mt,U as Pt,y as wt,O as lo,z as Ft,J as co,K as _o,N as Sa,Q as an,X as Ca,Y as ka,Z as Lo,_ as nn,$ as sn,a0 as rn,a1 as ln,a2 as cn,a3 as fn,a4 as hn,a5 as dn,a6 as un,a7 as pn,a8 as mn,a9 as gn,aa as vn,ab as xn,ac as bn,ad as Mn,ae as wn,af as yn,ag as Sn,ah as Je,ai as Cn,aj as kn,ak as Pn,al as _n,am as zn,an as ia,ao as Ht,ap as qt,aq as Tn,ar as Dn,as as An,at as En}from"./index-Dn10Mz3u.js";function In(n){const e=new xa,a=new he(new Io(16,48,24),new Me({side:Ro,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(a);const t=new Ka(n),o=t.fromScene(e,.02,.1,35);return t.dispose(),a.geometry.dispose(),a.material.dispose(),o.texture}function Rn(){const n=document.createElement("canvas");n.width=n.height=256;const e=n.getContext("2d"),a=e.createRadialGradient(126,130,14,128,128,123);a.addColorStop(0,"#fffbeb"),a.addColorStop(.56,"#f3edde"),a.addColorStop(.86,"#747061"),a.addColorStop(1,"#000"),e.fillStyle=a,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[t,o,s]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(t,o),e.rotate(s),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const c=i/17;for(const l of[-1,1]){const d=l*(.28+.72*Math.sin(c*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*c+6,22*c*c+d*.55,Math.abs(d)*.76,3.4,l*.87,0,2*Math.PI),e.fill()}}e.restore()}return new ao(n)}function Ln(n){const e=Rn();function a(s,i,c,l,d){const r=new ba(s,i,22,d,.75,1.4);return r.position.set(...c),r.target.position.set(...l),r.map=e,n.add(r,r.target),r}const t=a("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),o=a("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return s=>{t.target.position.x=2.3+.2*Math.sin(.42*s),t.target.position.z=1+.09*Math.sin(.67*s+.5),o.target.position.x=-4.55+.09*Math.sin(.33*s+.8)}}const fo=new Ja,Tt=new $a(fo);let Fo=!1,Pa=!1,zo;fo.onStart=()=>{Fo=!0};fo.onError=()=>{Pa=!0};fo.onLoad=()=>{Fo=!1,zo?.(),zo=void 0};function Fn(){return new Promise((n,e)=>{const a=()=>Pa?e(new Error("A finale texture could not load")):n();Fo?zo=a:a()})}const Bn="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",Un="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",_a={value:0};function za(n,e,a){const t=Tt.load(n);t.colorSpace=nt,t.anisotropy=4;const o=new en({map:t,color:e,alphaTest:.31,side:Pe,vertexColors:a});return o.onBeforeCompile=s=>{s.uniforms.windTime=_a,s.vertexShader=`uniform float windTime;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},o}const Nn=za(Bn,"#eff4df",!0),Wn=za(Un,"#859fb4",!1);function Gn(){const n=new we;for(let e=0;e<2;e++){const a=new je(6,9.6,1,3);a.translate(0,4.8,0),a.rotateY(e*Math.PI/2);const t=new he(a,Wn);n.add(t)}return n}function Co(n,e,a,t,o,s,i,c){const l=new je(1,1,6,9),d=l.attributes.position,r=l.attributes.uv,f=[],m=new Q("#305f62"),S=new Q(c);for(let x=0;x<d.count;x++){const g=r.getX(x)*2-1,h=r.getY(x),v=g*o+Math.sin(h*Math.PI*.91)*i,w=t*(.25*Math.sin(Math.PI*h)-s*h+.24*h*h*h*h);d.setXYZ(x,v,w+(1-g*g)*t*.18*Math.sin(h*Math.PI)-g*g*o*.45,h*t);const C=m.clone().lerp(S,.24+.76*h);f.push(C.r,C.g,C.b)}l.setAttribute("color",new ie(f,3)),l.computeVertexNormals();const M=new he(l,Nn);return M.position.set(.08*Math.sin(a*.62),a,.055*Math.cos(a*.91)),M.rotation.y=e,n.add(M),M}const jn="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",Ta="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",Bo=Tt.load(Ta);Bo.colorSpace=nt;Bo.anisotropy=8;const Uo=Tt.load(jn);Uo.colorSpace=nt;Uo.anisotropy=4;const On=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),Vn=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),Xn=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),Hn=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),qn=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),Zn=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function Da(n,e,a=!1){const t=a?"ground":e==="#b67441"?"planks":Hn.has(e)?"deck":qn.has(e)?"streamStone":Vn.has(e)?"masonry":On.has(e)?"stone":Xn.has(e)?"wood":Zn.has(e)?"moss":null;return t&&(t==="streamStone"&&(n.flatShading=!1),n.customProgramCacheKey=()=>t,n.onBeforeCompile=o=>{o.uniforms.tileAtlas={value:Uo},o.uniforms.paintedSurface={value:Bo},o.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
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
`+s)}),n}function ze(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}const ko=new Map;function V(n,e=!1){const a=n+String(e);ko.has(a)||ko.set(a,e?new Ue({color:n,side:Pe}):new _e({color:n,roughness:.87,flatShading:!0,side:Pe}));const t=ko.get(a);return!e&&!t.userData.painted&&(Da(t,n),t.userData.painted=!0),t}function q(n,e,a,t=0,o=0,s=0){const i=new he(e,a);return i.position.set(t,o,s),i.castShadow=!0,i.receiveShadow=!0,n.add(i),i}function io(n,e){const a=new De;return a.setAttribute("position",new ie(n,3)),a.setIndex(e),a.computeVertexNormals(),a}function Ee(n,e,a,t,o,s,i=8){const c=new re().subVectors(a,e),l=q(n,new Ne(o,t,c.length(),i),s);return l.position.copy(e).addScaledVector(c,.5),l.quaternion.setFromUnitVectors(new re(0,1,0),c.normalize()),l}const U=(n,e,a)=>new re(n,e,a);function Ie(n,e,a,t,o,s,i,c,l){const d=q(n,new Ma(1,o>.36?1:0),c,e,a,t);return d.scale.set(o,s,i),d.rotation.set(.25*l(),l()*6,.25*l()),d}function Bt(n,e,a,t,o){const s=[],i=[];for(const[S,M]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let x=0;x<8;x++){const g=(x+.5)*Math.PI/4,h=Math.cos(g),v=Math.sin(g),w=M*(1+.13*Math.sin(3*g+e*5)+.07*Math.cos(5*g+a*4));s.push(Math.sign(h)*Math.abs(h)**.69*w+o*S*.14,S+t*.33*h+.11*v+.068*Math.sin(g*3+e*8),Math.sign(v)*Math.abs(v)**.69*w)}for(let S=0;S<3;S++)for(let M=0;M<8;M++){const x=S*8+M,g=S*8+(M+1)%8;i.push(x,x+8,g,g,x+8,g+8)}for(let S=1;S<7;S++)i.push(24,24+S+1,24+S,0,S,S+1);const l=io(s,i).toNonIndexed(),d=l.attributes.normal.clone();l.computeVertexNormals();const r=l.attributes.normal,f=new re,m=new re;for(let S=0;S<r.count;S++)m.fromBufferAttribute(r,S).lerp(f.fromBufferAttribute(d,S),.32).normalize(),r.setXYZ(S,m.x,m.y,m.z);n.geometry.dispose(),n.geometry=l}function Yn(n=1){const e=new we,a=ze(n),t=V("#88472f"),o=8.5+a(),s=(a()-.5)*.62,i=r=>U(s*r+.09*Math.sin(r*5),o*r,.13*Math.sin(r*3.8));for(let r=0;r<5;r++){const f=r/5,m=(r+1)/5;Ee(e,i(f),i(m),.035+.4*(1-f)**1.25,.035+.4*(1-m)**1.25,t,12)}for(let r=0;r<7;r++){const f=r*.9+a()*.32,m=U(.43*Math.sin(f),.28,.43*Math.cos(f));Ee(e,U(0,1.05,0),m,.23,.15,t),Ee(e,m,U(.99*Math.sin(f),-.04,.99*Math.cos(f)),.15,.025,t)}const c=2.65+a()*.49,l=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let d=a()*6;for(let r=0;r<9;r++){const f=r/9,m=1.68+f*(o-1.04),S=c*(1-f)**.78,M=r<6?8:6;d+=2.39;for(let x=0;x<M;x++){const g=d+x*2*Math.PI/M+a()*.3,h=S*(.78+a()*.37),v=m+a()*.37,w=.31+a()*.21;r<5&&Ee(e,i(v/o),U(Math.sin(g)*h*.68,v-h*w*.48,Math.cos(g)*h*.68),.062,.018,t,7),Co(e,g,v,h,h*.37,w,(a()-.5)*.34,l[(x+r)%4]);for(const C of[-1,1]){const b=.27+.08*a(),P=Co(e,g+C*(.58+a()*.19),v+.08,h*.68,h*.22,w+.18,C*.1,l[(x+1)%4]);P.position.x+=Math.sin(g)*h*b,P.position.z+=Math.cos(g)*h*b,P.rotation.z=C*(.14+.1*a())}}}for(let r=0;r<8;r++){const f=Co(e,r*Math.PI/4,o-.2,.71,.16,-.62,0,"#e5edae");f.position.x=s+.09*Math.sin(5),f.position.z=.13*Math.sin(3.8)}return e.name="Wind-shaped western cedar",e}function ra(n,e,a,t,o){const s=new Ct;s.absarc(0,0,n,a,t,!1),s.lineTo(Math.cos(t)*e,Math.sin(t)*e),s.absarc(0,0,e,t,a,!0),s.closePath();const i=o>.1?.039:.002,c=new xt(s,{depth:o-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return c.translate(0,0,-o/2+i),c}function Qn(){const n=new we,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],a=1.65,t=1.72,o=2.41;for(const x of[-1,1])for(let g=0;g<4;g++){const h=q(n,new Ae(.77+(g===0?.23:0),.398,1.48+(g===0?.25:0),2,.036),V(e[(g+(x+1))%5]),x*2.06,.21+g*.413,0);h.rotation.y=.012*Math.sin(g+x)}for(let x=0;x<15;x++){const g=x*Math.PI/15,h=(x+1)*Math.PI/15,v=x===7;q(n,ra(t-(v?.1:0),o+(v?.18:0),g+.004,h-.004,1.5+(v?.21:0)),V(e[x*3%5]),0,a,0),q(n,ra(t-.02,t+.028,g+.007,h-.007,.05),V("#ffbd49",!0),0,a,.755)}const s=V("#766047"),i=V("#b49263"),c=V("#574f4a"),l=V("#bca286");function d(x,g,h){const v=x.clone().lerp(g,.5),w=U(-(g.y-x.y),g.x-x.x,0).normalize().multiplyScalar(h),C=v.clone().add(w),b=v.clone().sub(w);q(n,io([...x,...C,...g],[0,1,2]),c),q(n,io([...x,...b,...g],[0,2,1]),l)}for(const x of[2,4,6,8,10,12]){const g=(x+.5)*Math.PI/15,h=(v,w)=>U(v*Math.cos(g)-w*Math.sin(g),a+v*Math.sin(g)+w*Math.cos(g),.753);d(h(1.86,0),h(2.25,0),.012);for(let v=0;v<3;v++)for(const w of[-1,1]){const C=1.91+v*.094;d(h(C,0),h(C+.11,w*(.1-v*.018)),.017)}}const r=new Ne(.125,.102,.33,6,4,!0),f=r.attributes.position,m=[];for(let x=0;x<f.count;x++){const g=f.getY(x)/.33+.5,h=Math.max(0,1-Math.abs(g-.38)*1.85);m.push(1.05+h*1.6,.41+h*.95,.09+h*.37)}r.setAttribute("color",new ie(m,3));const S=new Ue({vertexColors:!0,side:Pe});for(const x of[-1,1]){const g=x*2.06;q(n,new Ae(.32,.11,.31,2,.019),s,g,1.36,.9),q(n,new Ne(.108,.075,.115,6),i,g,1.418,.93),q(n,r,S,g,1.62,.93);for(const[h,v,w,C]of[[1.46,.128,.036,s],[1.785,.153,.038,i],[1.815,.177,.025,s]])q(n,new Ne(v,v*.95,w,6),C,g,h,.93);q(n,new wa(.188,.15,6),s,g,1.896,.93),q(n,new Io(.027,8,5),i,g,1.987,.93);for(let h=0;h<6;h++){const v=h*Math.PI/3;Ee(n,U(g+.103*Math.sin(v),1.46,.93+.103*Math.cos(v)),U(g+.128*Math.sin(v),1.78,.93+.128*Math.cos(v)),.009,.008,s,5)}}const M=ze(43);for(let x=0;x<37;x++){const g=.16+M()*2.82,h=o+.045;Ie(n,h*Math.cos(g),a+h*Math.sin(g),M()*1.3-.65,.26+M()*.19,.11,.3,V(x%2?"#6f9748":"#90ad51"),M)}return n.name="Lantern arch",n}function Kn(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],a=e.length,t=41*a,o=[],s=[],i=(r,f,m=!1)=>r*a+f+(m?t:0),c=(r,f,m,S)=>s.push(r,f,m,r,m,S);for(const r of[!1,!0])for(let f=0;f<=40;f++){const m=f/40,S=Math.sin(Math.PI*m)**.72,M=.032+.54*S,x=.42*(1-S);for(const[g,h]of e)o.push(g*M*(r?.93:1),x+h*(r?.54:.58)+(r?.048:0),(m-.5)*(r?4.09:4.15))}const l=new De;for(const r of[!1,!0]){const f=s.length;for(let m=0;m<40;m++)for(let S=0;S<a-1;S++){const M=i(m,S,r),x=M+1,g=x+a,h=M+a;r?c(M,h,g,x):c(M,x,g,h)}for(const m of[0,40]){const S=i(m,0,r);for(let M=1;M<a-1;M++)m===0!==r?s.push(S,S+M+1,S+M):s.push(S,S+M,S+M+1)}l.addGroup(f,s.length-f,r?1:0)}const d=s.length;for(let r=0;r<40;r++)for(const f of[0,a-1]){const m=i(r,f),S=m+a;f===0?c(m,S,S+t,m+t):c(S,m,m+t,S+t)}for(const r of[0,40]){const f=i(r,0),m=f+a-1;r===0?c(f,f+t,m+t,m):c(f,m,m+t,f+t)}return l.addGroup(d,s.length-d,2),l.setAttribute("position",new ie(o,3)),l.setIndex(s),l.computeVertexNormals(),l}function $n(){const n=new we,e=40,a=new ya({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),t=Kn();q(n,t,[a,V("#b67441"),V("#d69855")]).name="Canoe hull";const o=(r,f)=>{const m=Math.sin(Math.PI*f/e)**.72;return U(r*(.032+.54*m),.594+.42*(1-m),(f/e-.5)*4.15)},s=[];for(let r=0;r<=e;r++)s.push(o(1,r));for(let r=e;r>=0;r--)s.push(o(-1,r));q(n,new St(new ut(s,!0),150,.033,8,!0),V("#d69855"));const i=s.map(r=>U(r.x*.983,r.y-.102,r.z));q(n,new St(new ut(i,!0),150,.012,6,!0),V("#edbd78"));for(const r of[-.89,.86])for(let f=0;f<3;f++)q(n,new Ae(.88,.048,.066,2,.011),V("#e6ae69"),0,.5,r+f*.078-.08);const c=new we;c.name="Stowed paddle",c.position.set(-.025,.532,0),c.rotation.set(-.012,.12,0,"YXZ"),n.add(c),Ee(c,U(0,.03,-1.17),U(0,0,.65),.023,.032,V("#d29b57"));const l=new Ct;l.moveTo(-.029,.55),l.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),l.quadraticCurveTo(-.15,1.27,0,1.31),l.quadraticCurveTo(.15,1.27,.134,1.06),l.bezierCurveTo(.14,.8,.06,.69,.029,.55),l.closePath();const d=new xt(l,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});d.rotateX(Math.PI/2),q(c,d,V("#b77642")),Ee(c,U(-.062,.03,-1.17),U(.062,.03,-1.17),.026,.026,V("#d29b57"));for(const r of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(r)/2.1,2));for(const m of[-1,1])Ee(n,U(0,.078,r),U(m*f,.47,r),.032,.032,V("#945432"),6)}return n.name="Red lake canoe",n}const{clamp:ho,lerp:Be,smoothstep:et}=Z,uo=Tt.load(Ta);uo.colorSpace=nt;uo.anisotropy=8;function Jn(n,e){const s=d=>ho((-5.85-d)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:d=>{const r=s(d);return n+3.12*Math.sin(Math.PI*r)*et(r,0,.14)*et(1-r,0,.14)+.48*et(r,0,1)},floor:d=>Be(e,.76,et(s(d),0,1)),width:d=>1.7+.2*Math.sin(s(d)*Math.PI)+.13*Math.cos(s(d)*Math.PI*2)}}function la(n,e,a,t=!1,o=!1){return new Me({side:Pe,vertexColors:!0,transparent:t,uniforms:{slate:{value:uo},lamps:{value:n},clock:{value:0},exitPoint:{value:U(e,2.17,a)}},vertexShader:`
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
      }`})}const tt=3.2/(3.2+8.4);function po(n,e){return et(-n,9.9,16.1)*et(n,e,e+1.85)}function No(n,e,a){const t=n.width(a),o=t*(1-tt),s=ho((Math.abs(e-n.center(a))-t*tt)/o,0,1);return po(a,n.exit)*o*(1-Math.sqrt(1-s*s))}function es(n,e,a){const t=n.width(a),o=(e-n.center(a))/t,s=.016+t*(1-tt)*po(a,n.exit);return s+(3.12-s)*Math.sqrt(Math.max(0,1-o*o))-No(n,e,a)}function Aa(n){const e=Math.PI*ho((n-.2)/.6,0,1);return new ve(1.72*Math.cos(e),n<.2||n>.8?Be(-.1,1.65,Math.min(n,1-n)/.2):1.65+1.72*Math.sin(e))}function ca(n,e,a=!1,t=!1){const{entrance:o,exit:s,center:i,width:c,floor:l}=n,d=a?t?56:18:30,r=74,f=[],m=[],S=[],M=[],x=r+(a&&t?6:0);for(let v=0;v<=x;v++){const w=Math.min(1,v/r),C=Be(o,s,w)-Math.max(0,v-r)*.22;for(let b=0;b<=d;b++){const P=b/d,k=P*Math.PI,_=t?et(-C,10.7,16.1):0,z=(1-_)*(.095*Math.sin(b*8.3+v*3.1+Math.sin(v*4.6-b*.21))+.067*Math.cos(b*2.2-v*.73+Math.sin(b*1.6+v*.47))),y=c(C);if(a){const I=Math.abs(2*P-1),F=I<.25?tt*I/.25:tt+(1-tt)*Math.sin((I-.25)/.75*Math.PI/2),D=Be((P*2-1)*(y+.22),Math.sign(2*P-1)*y*F,_),E=i(C)+D,O=.016+(.012*Math.sin(E*6.1+C*4.1)*Math.sin(C*8.4)-.018*Math.cos((P-.5)*6.3))*(1-_)+(t?No(n,E,C):0);f.push(E,l(C)+O,C),M.push(D/y,O)}else{const I=Be(Math.sign(Math.cos(k))*Math.abs(Math.cos(k))**.72,Math.cos(k),_),F=z*(.68+.32*Math.sin(k)),D=-.08+(3.17+z*.65+.08*Math.sin(w*12))*Math.sin(k)**.71,E=.016+y*(1-tt)*po(C,s),O=Be(D,(3.12-.016)*Math.sin(k)+.016,_)+(t?(E-.016)*(1-Math.sin(k)):0),ee=et(o-C,.12,2.6),ne=Aa(P);f.push(i(C)+Be(ne.x,I*(y+F),ee),l(C)+Be(ne.y,O,ee),C+.078*Math.sin(b*4.4+v*.31)*Math.sin(w*Math.PI)*(1-_)*ee),M.push(I,O)}const L=.76+.19*Math.sin(v*.93+b*.78)+.043*Math.cos(b*13+v*18);if(S.push(L*(a?.27:.37),L*(a?.25:.35),L*(a?.32:.42)),v<x&&b<d){const I=v*(d+1)+b,F=I+d+1;m.push(I,I+1,F,I+1,F+1,F)}}}const g=new De;g.setIndex(m),g.setAttribute("position",new ie(f,3)),g.setAttribute("color",new ie(S,3)),g.setAttribute("sectionCoords",new ie(M,2)),g.computeVertexNormals();const h=g.toNonIndexed();if(g.dispose(),!a){const v=h.attributes.normal.clone(),w=U(0,0,0),C=U(0,0,0);h.computeVertexNormals();const b=h.attributes.normal;for(let P=0;P<b.count;P++)w.fromBufferAttribute(b,P),C.fromBufferAttribute(v,P),w.lerp(C,.33).normalize(),b.setXYZ(P,w.x,w.y,w.z)}return new he(h,e)}function ts(){const n=new _e({color:"#7d8191",flatShading:!0,roughness:.86});return n.onBeforeCompile=e=>{e.uniforms.slateMap={value:uo},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},n}function fa(n,e,a,t){const o=e?n.entrance:n.exit,s=e?1:-1,i=[],c=[],l=40;for(let f=0;f<5;f++)for(let m=0;m<=l;m++){const S=m/l,M=S*Math.PI,x=e?Aa(S):new ve(n.width(o)*Math.cos(M),.016+3.104*Math.sin(M));!e&&!a&&(x.x=n.width(o)*Math.sign(Math.cos(M))*Math.abs(Math.cos(M))**.72,x.y=-.08+3.17*Math.sin(M)**.71);const g=new ve(x.x,Math.max(0,x.y-(e?1.65:0))).normalize(),h=.48*Math.sin(7*M+.35)+.25*Math.sin(13*M+.8),v=[e?.22:a?.115:0,.69,1.78,3.45,3.9][f],w=[0,.055,.26,.48,.5][f]*h,C=x.x+g.x*(v+w)*(f>1?1.34:1),b=x.y+g.y*(v+w)-(1-Math.sin(M))**8*(f?.75:.2),P=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?w:0);if(i.push(n.center(o)+C,n.floor(o)+b,o+s*P),f&&m){const k=f*(l+1)+m,_=k-l-1;e?c.push(_-1,k-1,_,_,k-1,k):c.push(_-1,_,k-1,_,k,k-1)}}const d=new De;d.setAttribute("position",new ie(i,3)),d.setIndex(c),d.computeVertexNormals();const r=new he(d,t);return r.receiveShadow=!0,r.castShadow=!0,r}function ha(n){n.updateMatrixWorld(!0);const e=new Map;n.traverse(t=>{if(!t.isMesh)return;const o=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();o.applyMatrix4(t.matrixWorld),e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(o)});const a=new we;for(const[t,o]of e){const s=ro(o);s&&q(a,s,t),o.forEach(i=>i.dispose())}return a}function os(n){const e=ze(407),a=[],t=[];for(let c=0;c<93;c++){const l=Be(n.entrance-.85,n.exit+1.5,e());a.push(n.center(l)+(e()-.5)*2.4,n.floor(l)+.18+e()*2.2,l),t.push(e()*15)}const o=new De;o.setAttribute("position",new ie(a,3)),o.setAttribute("phase",new ie(t,1));const s={value:0},i=new Me({transparent:!0,depthWrite:!1,blending:kt,uniforms:{clock:s},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new no(o,i),clock:s}}function as(n,e,a=!1){const{entrance:t,exit:o,center:s,floor:i,width:c}=e,l=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((b,P)=>U(s(b)+(P%2?1:-1)*(c(b)-.31),i(b)+1.68,b)),d=la(l,s(o),o,!1,a),r=la(l,s(o),o,!0,a),f=ca(e,r,!0,a);f.renderOrder=-1,n.add(ca(e,d,!1,a),f);const m=new we,S=ze(813),M=ts();n.add(fa(e,!0,a,M),fa(e,!1,a,M));function x(b,P,k,_,z,y){const L=Ie(m,b,P,k,_,z,y,M,S);return Bt(L,S(),S(),S(),S()),L}for(const b of[t,o]){const P=b===t,k=b+(P?-.22:.15),_=i(b),z=s(b);for(const y of[-1,1])for(let L=0;L<4;L++){const I=z+y*(4.31+L*1.46),F=Be(4.8,2.7,L/3);x(I,_+F*.47,k+(P?-.58:.63),1.16+L*.28,F*.59,1.45+L*.28),x(I+.26*y,_+.43,k+(P?.42:-.48),1.17,.69,1.4)}for(let y=0;y<5;y++){const L=y-2,I=z+L*1.53;x(I,_+5.15+(.8-.17*Math.abs(L)),k+(P?-1:1),1.05,1.2+.18*(2-Math.abs(L)),1.63),P&&x(I+.23,_+5.53+(.35-.3*Math.abs(L)),k-1.1,1.18,1.22,1.66)}}for(let b=0;b<21;b++){const P=Be(t-1.7,o+1.4,b/20),k=s(P);x(k,i(P)+5,P,2.6,1.01,1.27);for(const _ of[-1,1])x(k+_*4.55,i(P)+1.88,P,1.25,2.33,1.41)}const g=new we,h=V("#43383b"),v=new Ue({color:new Q(5.8,2.35,.51)}),w=new Ue({color:"#674136"});if(l.forEach(b=>{if(a&&b.z<-13.5)return;const P=Math.sign(b.x-s(b.z));q(g,new Ae(.09,.54,.3,1,.028),w,b.x+P*.2,b.y,b.z),q(g,new Ne(.081,.074,.23,9),v,b.x,b.y,b.z);for(const k of[-1,1])q(g,new Ne(.1,.1,.047,9),h,b.x,b.y+k*.13,b.z);for(const k of[0,2.094,4.188]){const _=b.x+.077*Math.cos(k),z=b.z+.077*Math.sin(k);Ee(g,U(_,b.y-.13,z),U(_,b.y+.13,z),.009,.009,h,5)}}),a){const b=(_,z)=>new ve((c(o)+z)*Math.cos(_),-.06+(3.1+z)*Math.sin(_)),P=["#888577","#aaa390","#99978c","#b6aa95"].map(_=>V(_));for(let _=0;_<21;_++){const z=_*Math.PI/21+.005,y=(_+1)*Math.PI/21-.005,L=_===10?.34:.24,I=new Ct([b(z,0),b(y,0),b(y,L),b(z,L)]),F=new xt(I,{depth:_===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});q(g,F,P[_%4],s(o),i(o),o-.11)}const k=new Ue({color:new Q(4.8,2.37,.65)});for(let _=-15.5;_>o+.3;_-=2.15)for(const z of[-1,1]){const y=.016+c(_)*(1-tt)*po(_,o),L=Math.asin(ho((1.55-y)/(3.12-y),0,1)),I=s(_)+z*(c(_)*Math.cos(L)-.07),F=i(_)+1.55,D=Math.atan2(s(_+.05)-s(_-.05),.1),E=q(g,new Ae(.13,.19,.79,2,.035),h,I,F,_),G=q(g,new Ae(.06,.105,.64,2,.021),k,I-z*.073*Math.cos(D),F,_+z*.073*Math.sin(D));E.rotation.y=G.rotation.y=D}}const C=os(e);return n.add(ha(m),ha(g),C.cloud),b=>{d.uniforms.clock.value=b,r.uniforms.clock.value=b,C.clock.value=b}}const ns=["111111","011010","101101","110011","011010","101101","111111"],ss=["1010101","1101011","1010101","1010101","1101011","1010101"];function is(n){const e=document.createElement("canvas"),a=document.createElement("canvas"),t=1600;e.width=a.width=t,e.height=a.height=t;const o=e.getContext("2d"),s=a.getContext("2d");o.scale(2,2),s.scale(2,2),o.lineJoin=o.lineCap=s.lineJoin=s.lineCap="round",o.fillStyle="#0a1029",o.fillRect(0,0,800,800);const i=o.createRadialGradient(401,415,45,401,415,375);i.addColorStop(0,"#26344d"),i.addColorStop(.6,"#17243d"),i.addColorStop(1,"#0a1029"),o.fillStyle=i,o.fillRect(0,0,800,800),o.fillStyle="#364454";for(let z=18;z<800;z+=18)for(let y=18;y<800;y+=18)o.fillRect(y,z,1.7,1.7);const c=z=>z.map(([y,L])=>[800-y,L]);function l(z,y,L){o.beginPath(),z.forEach(([I,F],D)=>o[D?"lineTo":"moveTo"](I,F)),o.strokeStyle=y,o.lineWidth=L,o.stroke()}function d(z,y){o.beginPath(),z.forEach(([L,I],F)=>o[F?"lineTo":"moveTo"](L,I)),o.closePath(),o.fillStyle=y,o.fill()}function r(z,y,L=5){l(z,"#100f25",L+8),l(z,"#38506a",L+3),l(z,y,L)}function f(z){const y=z.slice(1).map(([F,D],E)=>Math.hypot(F-z[E][0],D-z[E][1])),L=y.reduce((F,D)=>F+D,0);let I=0;for(let F=0;F<y.length;F++){const D=z[F],E=z[F+1],G=s.createLinearGradient(...D,...E),O=ee=>"rgb("+Math.round(ee/L*255)+",255,0)";G.addColorStop(0,O(I)),I+=y[F],G.addColorStop(1,O(I)),s.strokeStyle=G,s.lineWidth=4,s.beginPath(),s.moveTo(...D),s.lineTo(...E),s.stroke()}}const m=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],S="#69dfed",M="#af98fc",x="#e6a368",g=[...m,...c(m).reverse().slice(1)];d(g,"#10182e"),r(m,S,7),r(c(m),M,7);const h=[[183,165],[193,288],[212,308],[239,308],[251,294]],v=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[z,y]of[L=>L,c].entries()){const L=z?M:S;r(y(h),L,4.5),l(y(v),z?"#af6f9e":x,4);const I=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],F=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];r(y(I),L),r(y(F),L,5),l(y([[242,556],[273,556],[300,583],[319,583]]),z?"#a681d6":"#be805b",4)}const w=[60,87,116,141,159,176,188],C=[245,261,278,294,310,326,341],b=(z,y)=>{const L=(z-3)/3;return[400+L*w[y],C[y]+Math.abs(L)*(28-y*1.4)+Math.max(0,y-3)*4*(1-Math.abs(L))]};ns.forEach((z,y)=>[...z].forEach((L,I)=>{L==="1"&&l([b(I,y),b(I+1,y)],y===3?"#ab9bd4":"#497c9d",y===3?4:3.4)})),ss.forEach((z,y)=>[...z].forEach((L,I)=>{if(L==="1"){const F=b(I,y),D=b(I,y+1),E=(F[1]+D[1])*.5;l([F,[F[0],E],[D[0],E],D],I===3?"#dbad79":"#7096ba",4)}}));for(const[z,y]of[L=>L,c].entries()){const L=z?M:S,I=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];r(y(I),z?"#bc94d5":x,6);const F=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];d(y(F),"#090e20"),l(y(F),z?"#9d85d5":"#71b8c9",5);const D=y([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),E=o.createLinearGradient(0,377,0,426);E.addColorStop(0,"#bc7b36"),E.addColorStop(.48,"#ffd16a"),E.addColorStop(1,"#cca147"),d(D,E),d(y([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),d(y([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),l(y([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),L,4),l(y([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),z?"#ae8ace":"#aadcdf",4.7),l(y([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const ne=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[Se,st]of ne.entries()){const He=y(st);r(He,Se===0?L:Se===1?"#8cabc8":"#6971a3",Se===0?5.2:3.5);const[te,qe]=He.at(-1);o.fillStyle=Se===0?L:"#8497bd",o.fillRect(te-3,qe-3,6,6)}f(y(ne[0]).reverse()),f(y(I)),l(y([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),l(y([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}d([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),l([[375,455],[425,455]],"#f3ba9b",4),l([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),r([[172,154],[278,249],[278,267],[293,280],b(0,2)],"#e0aa73",4);const P=new ao(e),k=new ao(a);P.colorSpace=nt,P.anisotropy=k.anisotropy=8;const _=new Ue({map:P});return _.customProgramCacheKey=()=>"smush-circuit-portrait",_.onBeforeCompile=z=>{z.uniforms.routeMask={value:k},z.uniforms.muralTime=n,z.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;
`+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 engraving=texture2D(routeMask,vMapUv).rg;
      float phase=fract(muralTime*.24-engraving.r);
      float pulse=exp(-pow((phase-.22)/.085,2.));
      diffuseColor.rgb+=vec3(.28,.64,.72)*engraving.g*pulse;
    `)},_}class pt extends he{constructor(e,a={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new tn;const t=this,o=a.color!==void 0?new Q(a.color):new Q(8355711),s=a.textureWidth||512,i=a.textureHeight||512,c=a.clipBias||0,l=a.shader||pt.ReflectorShader,d=a.multisample!==void 0?a.multisample:4,r=new on,f=new re,m=new re,S=new re,M=new so,x=new re(0,0,-1),g=new Po,h=new re,v=new re,w=new Po,C=new so,b=this.camera,P=new bt(s,i,{samples:d,type:Mt}),k=new Me({name:l.name!==void 0?l.name:"unspecified",uniforms:Pt.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});k.uniforms.tDiffuse.value=P.texture,k.uniforms.color.value=o,k.uniforms.textureMatrix.value=C,this.material=k,this.onBeforeRender=function(_,z,y){if(m.setFromMatrixPosition(t.matrixWorld),S.setFromMatrixPosition(y.matrixWorld),M.extractRotation(t.matrixWorld),f.set(0,0,1),f.applyMatrix4(M),h.subVectors(m,S),h.dot(f)>0===!0&&this.forceUpdate===!1)return;h.reflect(f).negate(),h.add(m),M.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(M),x.add(S),v.subVectors(m,x),v.reflect(f).negate(),v.add(m),b.position.copy(h),b.up.set(0,1,0),b.up.applyMatrix4(M),b.up.reflect(f),b.lookAt(v),b.far=y.far,b.updateMatrixWorld(),b.projectionMatrix.copy(y.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(b.projectionMatrix),C.multiply(b.matrixWorldInverse),C.multiply(t.matrixWorld),r.setFromNormalAndCoplanarPoint(f,m),r.applyMatrix4(b.matrixWorldInverse),g.set(r.normal.x,r.normal.y,r.normal.z,r.constant);const I=b.projectionMatrix;w.x=(Math.sign(g.x)+I.elements[8])/I.elements[0],w.y=(Math.sign(g.y)+I.elements[9])/I.elements[5],w.z=-1,w.w=(1+I.elements[10])/I.elements[14],g.multiplyScalar(2/g.dot(w)),I.elements[2]=g.x,I.elements[6]=g.y,I.elements[10]=g.z+1-c,I.elements[14]=g.w,t.visible=!1;const F=_.getRenderTarget(),D=_.xr.enabled,E=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(P),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(z,b),_.xr.enabled=D,_.shadowMap.autoUpdate=E,_.setRenderTarget(F);const G=y.viewport;G!==void 0&&_.state.viewport(G),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),t.material.dispose()}}}pt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Wo=3,da=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Zt(n,e){return new Ue({color:new Q(n).multiplyScalar(e)})}function Ea(n,e,a,t,o,s){const i=new he(e,a);return i.position.set(t,o,s),i.layers.enable(Wo),n.add(i),i}function Ge(n,e,a,t,o,s,i,c,l=.08){return Ea(n,new Ae(s,i,c,1,Math.min(l,s*.25,i*.25,c*.25)),e,a,t,o)}function ua(n,e,a,t,o,s){const i=new Me({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new Q(a)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),c=new he(new je(n,e),i);return c.position.set(t,o,s),c.renderOrder=3,c}function rs(n,e){const a=new _e({color:n,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),t=new Q(e%2===1?"#79547b":"#506c9e"),o=new Q(e%2===1?"#361a58":"#263d6b");return a.customProgramCacheKey=()=>"maze-tower",a.onBeforeCompile=s=>{s.uniforms.towerRim={value:t},s.uniforms.towerDusk={value:o},s.vertexShader=`varying vec3 cityWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},a}function ls(n,e){const a=ze(40404),t=da.map(h=>Zt(h,2.48)),o=da.map(h=>Zt(h,.74)),s=["#171e38","#231d36","#15223b","#201e39"].map(rs),i=["#2d3065","#353072","#323874","#293664"].map(h=>Zt(h,.77)),c=["#345488","#6b49a6","#235777","#a75f58"].map(h=>Zt(h,.79)),l=new Map;function d(h,v,w,C,b,P,k){l.has(h)||l.set(h,[]),l.get(h).push({x:v,y:w,z:C,sx:b,sy:P,sz:k})}function r(h,v,w,C,b,P,k=0){const _=P>=30,z=(_?i:s)[P%4],y=P*7%5,L=w*(.39+.29*a()),I=C*(.14+.2*a()),F=k+C*.38;Ge(n,z,h,F,v,w,C*.76,b,.16),Ge(n,z,h+w*.09,k+C*.77,v-.39,w*.79,C*.35,b*.9,.15),Ge(n,z,h-w*.07,k+C*.92+I*.1,v-.43,L,I,b*.7,.19),d(o[y],h-w*.07,k+C*.92+I*.61,v-.43,L*.98,.075,b*.7);const D=2+P%3;for(let O=0;O<D;O++){const ee=k+C*(.22+.21*O);d(o[(y+1)%5],h,ee,v+b*.502,w*1.02,.045,.036),O%2===0&&d(o[y],h+w*.498,ee,v,.038,.047,b*.98)}for(const O of[-1,1]){const ee=h+O*w*.394;d(t[y],ee,k+C*.36,v+b*.514,.045,C*.63,.033),P%3!==1&&d(o[(y+1)%5],ee+O*.12,k+C*.39,v+b*.518,.023,C*.56,.023)}const E=Math.max(5,Math.round(C*.86)),G=3+Math.floor(w*.65);for(let O=0;O<E;O++)for(let ee=0;ee<G;ee++){if(a()>.77)continue;const ne=(ee+.5)/G-.5,Se=k+(O+.95)/E*C*.69,st=a()>.895?(_?o:t)[(P+ee)%5]:c[(P+O)%4];d(st,h+ne*w*.76,Se,v+b*.503,w/G*.44,.093+a()*.096,.019),P%4===2&&ee===G-1&&O%3===0&&d(o[y],h+w*.506,Se,v+.08,.02,.12,b*.57)}if(P%3===1){const O=C*.14;d(o[y],h+w*.12,k+C+O*.53,v-.43,.037,O,.037),d(t[y],h+w*.12,k+C+O*1.04,v-.43,.085,.09,.085)}}for(let h=0;h<22;h++){const v=-51+h*4.79+(a()-.5)*2.7,w=-78-a()*10,C=2.65+a()*3.5,b=11+a()*15;r(v,w,C,b,2.4+a()*3.1,h+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([h,v,w,C],b)=>r(h,v,w,C,3.6+b%3*.75,b+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([h,v,w,C],b)=>r(h,v,w,C,2.1+b%2*1,b,e-1.3));for(const[h,v,w,C]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){Ge(n,s[0],h,v,w,C,.5,1.46,.14),d(o[0],h,v+.13,w+.737,C,.042,.034),d(o[3],h,v-.175,w+.737,C,.027,.027);for(let b=0;b<Math.round(C*1.5);b++){const P=h-C*.48+b*.64;d(c[b%4],P,v+.012,w+.747,.39,.15,.022)}}for(const[h,v,w,C,b,P]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){Ge(n,s[0],h,v,w,C,b,.16,.12);for(const z of[-1,1])d(o[P],h+z*C*.47,v,w+.103,.029,b*.86,.026),d(o[P],h,v+z*b*.435,w+.103,C*.86,.029,.026);const k=new wt(Math.min(C,b)*.22,.022,7,30);Ea(n,k,t[P],h,v+b*.12,w+.115).scale.set(1,.74,1);for(let z=0;z<4;z++)d(z%2?t[P]:o[P],h-.12+z*.1,v-b*.205,w+.115,.063,.105+z*.027,.021)}const S=new so,M=new lo,x=new Ft(1,1,1);for(const[h,v]of l){const w=new co(x,h,v.length);w.layers.enable(Wo),v.forEach(({x:C,y:b,z:P,sx:k,sy:_,sz:z},y)=>{M.position.set(C,b,P),M.scale.set(k,_,z),M.updateMatrix(),S.copy(M.matrix),w.setMatrixAt(y,S)}),n.add(w)}n.add(ua(94,18,"#3830a6",-3,1.5,-76.5),ua(58,12,"#5634a8",0,1.6,-61.5));const g=[];for(let h=0;h<13;h++){const v=new we,w=h%5;Ge(v,s[0],0,0,0,.82,.15,.31,.055),Ge(v,t[w],.13,.008,.162,.3,.05,.032,.01),Ge(v,o[w],-.79,-.012,0,1.36,.019,.048,.006),Ge(v,t[w],-.42,-.013,0,.64,.032,.051,.008),Ge(v,t[(w+1)%5],.33,.014,0,.15,.06,.17,.018),n.add(v),g.push({hull:v,band:h%3,bias:h<3?[.46,.56,.38][h]:a(),speed:.026+a()*.022,near:h<3,direction:h%3===0?-1:1})}return h=>{for(const{hull:v,band:w,bias:C,speed:b,direction:P,near:k}of g){const _=(C+h*b)%1,z=(k?-48.5-w*1.28:-57-w*7.1)+Math.sin(_*Math.PI)*2.3,y=e+(k?4.9+w*1.08:5.8+w*5.4)+C*1.4;v.position.set((_-.5)*(k?60:95)*P,y,z),v.rotation.y=P>0?0:Math.PI}}}function cs(n,e,a,t){const o=new _o(t),s=pt.ReflectorShader,i=new pt(o,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:s.uniforms,vertexShader:`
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
      `}}),c=i.onBeforeRender;i.onBeforeRender=function(l,d,r){r===e&&r.position.z<-20.5&&c.call(this,l,d,r)},i.camera.layers.set(Wo),i.position.set(0,a+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=kt,i.material.depthWrite=!1,i.renderOrder=1,n.add(i)}function fs(n,e){const o=new Uint8Array(491520),s=e.map(c=>new Q(c));for(let c=0;c<320;c++)for(let l=0;l<384;l++){const d=-12+32*(l+.5)/384,r=-51+30*(c+.5)/320;let f=.008,m=.007,S=.024,M=6;for(const g of n){const{ax:h,az:v,dx:w,dz:C,length:b,zone:P}=g,k=Z.clamp((d-h)*w+(r-v)*C,0,b),_=Math.hypot(d-h-w*k,r-v-C*k);if(M=Math.min(M,_),_>5.6)continue;const z=Math.max(0,_-.44),y=(.62+.38*Math.cos(k/b*g.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-z*z*.64)+.16*Math.exp(-z*.78)),L=s[P];f+=L.r*y,m+=L.g*y,S+=L.b*y}const x=(c*384+l)*4;o[x]=Math.min(255,f*195),o[x+1]=Math.min(255,m*195),o[x+2]=Math.min(255,S*195),o[x+3]=Math.round(Math.min(1,M/6)*255)}const i=new Sa(o,384,320,an);return i.minFilter=i.magFilter=Ca,i.needsUpdate=!0,i}function hs(n,e){const a=new _e({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return a.customProgramCacheKey=()=>"maze-machined-deck",a.onBeforeCompile=t=>{t.uniforms.irradiance={value:n},t.uniforms.deckClock=e,t.vertexShader=`varying vec3 deckWorld;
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
    `)}}const ms=5.35,Yt=-36.05,Ia=1.55,Ra=6.95,La=(Ia+Ra)/2,pa=La-2.175,gs=La+2.175,eo=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],to=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],To=[[8.7,-47],[-9,-47],[-9,-26]],vs=[[0,1.28,eo],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,to],[2,1.46,To],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Yt],[pa,Yt]]],[2,ms,[[pa,Yt],[gs,Yt]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],It=["#29dcf2","#846cff","#cf50af","#a78ada"],xs=["#8984ff","#ee8cdb","#ff93c4","#ffca82"],Qt=vs.flatMap(([n,e,a,t=!1])=>a.slice(1).map(([o,s],i)=>{const[c,l]=a[i],d=Math.hypot(o-c,s-l);return{ax:c,az:l,bx:o,bz:s,dx:(o-c)/d,dz:(s-l)/d,length:d,zone:n,h:e,mural:t,bays:t?1:Math.max(1,Math.round(d/2.95))}}));function gt(n,e=1){return new Ue({color:new Q(n).multiplyScalar(e)})}function vt(n,e,a){return new _e({color:n,roughness:e,metalness:a,envMapIntensity:.67})}function bs(n,e,a){const t=n*.5,o=e*.5,s=Math.min(a,e*.4,n*.21),i=new Ct;return i.moveTo(-t+s,-o),i.lineTo(t-s*.42,-o),i.lineTo(t,-o+s*.42),i.lineTo(t,o-s),i.lineTo(t-s,o),i.lineTo(-t+s*.42,o),i.lineTo(-t,o-s*.42),i.lineTo(-t,-o+s),i.closePath(),i}function Ms(n,e,a){const t=e.terrace,o=new we,s=new Map,i={value:0},c=vt("#263351",.37,.56),l=vt("#465473",.36,.63),d=vt("#121b32",.46,.41),r=vt("#848aa2",.27,.72),f=["#22586c","#494580","#664060","#665460"].map(A=>vt(A,.32,.55)),m=It.map(A=>gt(A,2.2)),S=It.map(A=>gt(A,.63)),M=vt("#101044",.59,.18),x=gt("#79a0ff",1.64),g=is(i),h=It.map((A,B)=>ds(A,xs[B],B,i)),v=fs(Qt,It),w=hs(v,i);for(const A of[c,l,d,r,...f])ps(A,v,t);function C(A,B,W,Y,oe,$=0){$&&A.rotateY($),A.translate(W,Y,oe),s.has(B)||s.set(B,[]);const ae=A.index?A.toNonIndexed():A;s.get(B).push(ae),A.index&&A.dispose()}function b(A,B,W,Y,oe,$,ae,se=.025,H=0){const pe=se?new Ae(Y,oe,$,1,Math.min(se,Y*.24,oe*.24,$*.24)):new Ft(Y,oe,$);C(pe,ae,A,B,W,H)}const P=e.center(e.exit),k=-26.26,_=[[P-2.63,k],[P+2.63,k]],z=[...eo,..._,...to,...To.slice(1,-1)],y=new Ct(z.map(([A,B])=>new ve(A,-B))),L=new xt(y,{depth:.56,bevelEnabled:!1});L.rotateX(-Math.PI/2),C(L,c,0,t-.56,0);const I=new _o(y);I.rotateX(-Math.PI/2),C(I,w,0,t+.003,0);function F(A,B){let W=!1;for(let Y=0,oe=z.length-1;Y<z.length;oe=Y++){const[$,ae]=z[Y],[se,H]=z[oe];ae>B!=H>B&&A<$+(B-ae)*(se-$)/(H-ae)&&(W=!W)}return W}const D=[[eo.at(-1),_[0]],[_[1],to[0]]];for(const[[A,B],[W,Y]]of D){const oe=Math.hypot(W-A,Y-B),$=-Math.atan2(Y-B,W-A);b((A+W)/2,t+.16,(B+Y)/2,oe,.32,.18,l,.03,$),b((A+W)/2,t+.325,(B+Y)/2,oe,.022,.11,x,.008,$)}b(P,t-.17,-24.65,5.55,.34,4.76,c),b(P,t-.047,-24.65,5.5,.098,4.73,w),b(2.5,t-.94,-40,47,.18,39,gt("#10122f"),.07);for(const A of[-1,1]){const B=P+A*2.63;b(B,t+.19,-24.59,.19,.38,4,l),b(B,t+.39,-24.59,.08,.035,3.98,m[0],.012)}function E(A,B,W,Y,oe,$,ae,se,H,pe){const ye=bs($,ae,se),me=H?new xt(ye,{depth:H,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new _o(ye);if(!H){const de=me.attributes.uv,J=me.attributes.position;for(let ce=0;ce<J.count;ce++)de.setXY(ce,J.getX(ce)/$+.5,J.getY(ce)/ae+.5)}C(me,pe,A.ax+A.dx*B-A.dz*Y*oe,t+W,A.az+A.dz*B+A.dx*Y*oe,-Math.atan2(A.dz,A.dx)+(oe<0?Math.PI:0))}for(const A of Qt){const{ax:B,az:W,bx:Y,bz:oe,length:$,dx:ae,dz:se,h:H,zone:pe,bays:ye}=A,me=-Math.atan2(se,ae),de=(J,ce,Ce,xe,be,Te,rt,Fe)=>b(B+ae*J-se*Ce,t+ce,W+se*J+ae*Ce,xe,be,Te,rt,Fe,me);de($*.5,H*.5,0,$+.18,H,.61,d,.08),de($*.5,.12,0,$+.26,.23,.87,c,.055),de($*.5,H-.04,0,$+.23,.15,.79,M,.045);for(const J of[-1,1]){de($*.5,.185,.418*J,$+.17,.043,.035,S[pe],.009),de($*.5,H+.043,.377*J,$+.25,.051,.075,x,.012);const ce=$/ye;for(let Ce=0;Ce<ye;Ce++){const xe=(Ce+.5)*ce,be=ce-.11;if(E(A,xe,H*.52,.309,J,be,H*.8,.22,.059,f[pe]),be<.84)continue;if(A.mural){E(A,xe,H*.54,.392,J,be*.963,H*.83,.23,.031,l),E(A,xe,H*.54,.445,J,be*.93,H*.79,.19,0,g);continue}const Te=be*.87,rt=H*.33,Fe=H*.62;E(A,xe,Fe,.388,J,Te,rt,.18,.027,r),E(A,xe,Fe,.435,J,Te-.065,rt-.047,.15,0,d),E(A,xe,Fe,.437,J,Te-.18,rt-.129,.12,0,h[pe]),E(A,xe-.025,H*.304,.392,J,be*.86,H*.165,.1,.048,c),E(A,xe,H*.848,.386,J,be*.9,H*.092,.064,.042,l);const Nt=xe+J*be*.24;de(Nt,H*.298,.452*J,be*.21,.031,.018,m[pe],.006);for(let We=0;We<3;We++)de(xe-J*(be*.3-We*.073),H*.305,.451*J,.027,H*.08,.014,d,.004)}}for(const[J,ce]of[[B,W],[Y,oe]])b(J,t+H*.5,ce,.6,H+.01,.6,c,.095,me),b(J,t+H+.047,ce,.8,.048,.8,x,.022,me),b(J,t+H+.075,ce,.64,.026,.64,M,.014,me)}for(const A of Qt.filter(({length:B,h:W,zone:Y})=>B>3.8&&W>=1.8&&Y<2)){const{ax:B,az:W,dx:Y,dz:oe,length:$,h:ae,zone:se}=A,H=-Math.atan2(oe,Y),pe=Math.min(2.44,$*.52),ye=$*.19,me=7;for(let de=0;de<me;de++){const J=de/(me-1),ce=ye+J*pe,Ce=.17+.53*Math.sin(J*Math.PI*.78),xe=new Ae(.095,Ce,.49,1,.031);xe.rotateZ(-.38);const be=B+ce*Y,Te=W+ce*oe;C(xe,l,be,t+ae+Ce*.41,Te,H),b(be+.16*Ce*Y,t+ae+Ce*.85,Te+.16*Ce*oe,.107,.034,.43,de===me-1?m[se]:S[se],.007,H)}}const G=new re(.2126,.7152,.0722),O=gt(It[1],2.2),ee=A=>new re(A.color.r,A.color.g,A.color.b).dot(G);O.color.multiplyScalar(ee(m[0])/ee(O));function ne(A,B,W,Y,oe,$){const ae=[[0,0],[.35,0],[.35,W-.99],[.98,W-.38],[Y,W-.38],[Y+.2,W-.17],[Y+.2,W],[.8,W],[0,W-.83]],se=new Ct;ae.forEach(([ye,me],de)=>se[de?"lineTo":"moveTo"](ye*oe,me)),se.closePath();const H=new xt(se,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});C(H,c,A,t,B-.16);const pe=[[.22,.36],[.22,W-.93],[.9,W-.25],[Y+.03,W-.25]];for(let ye=1;ye<pe.length;ye++){const[me,de]=pe[ye-1],[J,ce]=pe[ye],Ce=new Ae(Math.hypot(J-me,ce-de)+.016,.048,.042,1,.012);Ce.rotateZ(Math.atan2(ce-de,(J-me)*oe)),C(Ce,$,A+(me+J)*.5*oe,t+(de+ce)*.5,B+.244)}return{x:A+.15*oe,z:B}}const Se=[];for(const[A,B,W]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])Se.push(ne(Ia,A,B,W,1,m[0]),ne(Ra,A,B,W,-1,O));const st=new Ne(1.62,1.62,.018,72);C(st,l,2.9,t+.013,-39.7);const He=new ka(1.48,88);He.rotateX(-Math.PI*.5),C(He,us(i),2.9,t+.026,-39.7);for(let A=0;A<32;A++){const B=Math.PI*2*A/32;b(2.9+1.55*Math.cos(B),t+.025,-39.7+1.55*Math.sin(B),A%4===0?.085:.045,.012,.025,A%4===0?m[3]:r,.002,-B)}const te={x:3.55,y:t+6.08,z:-50.65},qe=(A,B,W)=>C(new wt(A,B,12,108),W,te.x,te.y,te.z);qe(2.73,.185,c),qe(2.75,.066,gt("#87f1ff",2.15)),qe(2.48,.034,m[1]);for(let A=0;A<3;A++){const B=new wt(3.03,.037,7,48,Math.PI*.41);B.rotateZ(A*Math.PI*(2/3)+.45),C(B,A===1?m[3]:m[2],te.x,te.y,te.z+.19)}for(let A=0;A<8;A++){const B=A*Math.PI*.25-.13,W=te.x+Math.cos(B)*2.72,Y=te.y+Math.sin(B)*2.72,oe=new Ae(.18,.37,.37,2,.042);oe.rotateZ(B),C(oe,l,W,Y,te.z+.045)}const Re=new we;for(const[A,B]of[[.79,S[2]],[1.06,m[0]]]){const W=new he(new wt(A,.022,7,52),B);W.rotation.x=A,Re.add(W)}const mt=new he(new Lo(.41,1),m[2]);mt.scale.y=1.57,Re.add(mt),Re.traverse(A=>A.layers.enable(3)),Re.position.set(te.x,te.y,te.z),o.add(Re);for(const[A,B]of s){const W=ro(B);if(!W)throw new Error("Could not merge maze geometry.");const Y=new he(W,A);Y.receiveShadow=A===w||A===c,A!==w&&Y.layers.enable(3),o.add(Y),B.forEach(oe=>oe.dispose())}const it=ls(o,t);return cs(o,a,t,y),n.add(o),{outerRim:[_[1],...to,...To.slice(1,-1),...eo,_[0]],onFloor(A,B){return B>=k?Math.abs(A-P)<2.43:F(A,B)},blocked(A,B){for(const[[W,Y],[oe,$]]of D){const ae=oe-W,se=$-Y,H=Z.clamp(((A-W)*ae+(B-Y)*se)/(ae*ae+se*se),0,1);if(Math.hypot(A-W-ae*H,B-Y-se*H)<.29)return!0}return B>-26.75&&B<-22.43&&Math.abs(Math.abs(A-P)-2.63)<.26||Se.some(W=>Math.abs(W.x-A)<.36&&Math.abs(W.z-B)<.39)?!0:Qt.some(({ax:W,az:Y,dx:oe,dz:$,length:ae})=>{const se=Z.clamp((A-W)*oe+(B-Y)*$,0,ae);return Math.hypot(A-W-oe*se,B-Y-$*se)<.63})},update(A){i.value=A,it(A),Re.rotation.set(.19*Math.sin(A*.4),A*.36,A*.17)}}}const{lerp:ot}=Z,le=n=>Math.sin(Math.PI*n),Ye=n=>new Q(n);function ws(){const e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let o=0;o<64;o++){const s=Math.cos(o*Math.PI*.5),i=Math.cos(t*Math.PI*.5),c=(Math.floor(o/4)+Math.floor(t/4))%2,l=Math.round(244+(c?s+.34*i:i+.34*s)*6+Math.sin((o*3+t)*Math.PI/16)*1.8);e.set([l,l,l,255],(t*64+o)*4)}const a=new Sa(e,64,64);return a.wrapS=a.wrapT=sn,a.repeat.set(6,5),a.magFilter=Ca,a.minFilter=rn,a.generateMipmaps=!0,a.anisotropy=4,a.colorSpace=nt,a.needsUpdate=!0,a}function Qe(n,e,a,t,o,s){const i=new je(1,1,a,t),c=i.attributes.position,l=i.attributes.uv,d=[];for(let r=0;r<c.count;r++){const f=l.getX(r),m=l.getY(r),S=o(f,m),M=s(f,m);c.setXYZ(r,S.x,S.y,S.z),d.push(M.r,M.g,M.b)}return i.setAttribute("color",new ie(d,3)),i.computeVertexNormals(),q(n,i,e)}function Le(n,e,a,t,o=22){const s=Array.from({length:o+1},(i,c)=>e(c/o));return q(n,new St(new ut(s),o*2,a,6,!1),t)}function Ke(n,e,a){const t=ot(1.6,1.75,a)-.125*le(a),o=.18+.065*(1-le(a))+.029*Math.cos(4*Math.PI*a),s=a+.26*(1-e),i=(.082*Math.sin(4*Math.PI*s)+.031*Math.sin(8*Math.PI*s+.5))*le(e)*(.38+.62*le(a)),c=a-(.1+.48*(1-e)),l=.08*(Math.exp(-(c*c)/.006)-.58*Math.exp(-((c+.1)**2)/.012))*le(e),d=.05*le(e)+i+l;return U(n*(e*(1.19-.074*le(a))+.77*d),ot(t,o,e)-.05*le(e)+.61*d,ot(-1.09,1.12,a)+.043*le(e)*(2*a-1))}function Rt(n,e,a){const t=Ke(n,a,1),o=Math.exp(-((a-.66)**2)/.022),s=t.x*(.52+.34*o),i=.087*Math.sin(e*3*Math.PI+a*1.35)*le(e)*le(a)*(1-.68*o);return U(ot(t.x,s,e),t.y-.072*e*a+.035*i,t.z+.026+.107*e*a+i)}function ys(n){const e=new we,a=ws(),t=new _e({map:a,vertexColors:!0,side:Pe,roughness:.89,bumpMap:a,bumpScale:.0014}),o=t.clone();o.onBeforeCompile=k=>{k.fragmentShader=k.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},o.customProgramCacheKey=()=>"backlit-tent-door";const s=Ye("#af462a"),i=Ye("#e97b41"),c=Ye("#ff9a52"),l=Ye("#653b36"),d=Ye("#a3543e"),r=V("#bc673c"),f=V("#753f32"),m=V("#c9a478"),S=V("#76462f"),M=V("#586162"),x=q(e,new Ae(2.22,.14,2.1,2,.046),V("#513c39"),0,.095,-.015);x.name="Groundsheet and raised floor";for(const k of[-1,1]){Qe(e,t,32,40,(D,E)=>Ke(k,D,E),(D,E)=>{const G=.16+.32*D+.14*le(E)+.07*Math.sin(4*Math.PI*(E+.26*(1-D)))*le(D),O=Math.exp(-((E-(.63-.45*D))**2)/.018)*le(D),ee=Math.exp(-((E-(.49-.42*D))**2)/.014)*le(D);return i.clone().lerp(s,G+.44*O).lerp(c,.21*(1-D)+.12*E+.37*ee)}),Qe(e,t,6,28,(D,E)=>{const G=Ke(k,1,E);return G.x-=k*ot(.085,.015,D),G.y=ot(n(G.x,G.z)-.013,G.y-.012,D),G},(D,E)=>l.clone().lerp(d,.12+.51*D+.09*le(E))),Le(e,D=>Ke(k,1,D),.016,f);for(const D of[.33,.69])Le(e,E=>{const G=Ke(k,E,D);return G.x+=k*.004,G.y+=.004,G},.006,r);Qe(e,t,20,25,(D,E)=>Rt(k,D,E),(D,E)=>i.clone().lerp(s,.25+.37*le(D)*le(E)).lerp(c,.09+.19*D)),Le(e,D=>Rt(k,1,D),.012,r),Le(e,D=>Rt(k,0,D),.014,f);const _=Rt(k,.6,.66);Ee(e,_.clone().add(U(-.062,-.016,.016)),_.clone().add(U(.062,.016,.016)),.011,.011,m);const z=(D,E)=>Math.sin(2*Math.PI*(D*(1.72+.34*E)+.23*Math.sin(E*3.3)+.36*E+.046*k)),y=(D,E)=>{const G=.99*(1-E)+.008,O=Math.max(0,1-E/.67),ee=.35*O**.86*(1+.11*Math.sin(8*E+k)),ne=z(D,E)*le(D)*(.24+.76*le(.93*E))*(1-.65*E);return U(k*ot(ee,G,D),.147+1.4*E+.02*ne,.838+.037*le(E)+.092*ne-.068*O*(1-D))},L=Ye("#9e4227"),I=Ye("#ed8b2f"),F=Ye("#ffd46b");Qe(e,o,36,32,y,(D,E)=>{const G=y(D,E),O=Math.exp(-((G.x+.08)**2/.37+(G.y-.58)**2/.34)),ee=.26+.46*O+.26*z(D,E)*le(D)+.08*E;return L.clone().lerp(I,ee).lerp(F,O*(.29+.23*z(D,E)))}),Le(e,D=>y(1,D),.011,r),Le(e,D=>y(0,D*.67),.008,S),k===1&&Le(e,D=>y(0,.67+D*.33),.006,r),Le(e,D=>y(D,0),.013,f),Qe(e,t,6,16,(D,E)=>{const G=y(1,E);return G.z-=D*1.8,G.y-=.058*D*E,G},(D,E)=>s.clone().lerp(l,.2+.37*D+.26*(1-E)));for(const D of[0,1]){Qe(e,t,6,8,(O,ee)=>{const ne=D===1?1-O*(.124*(1-ee)+.002):O*(.124*(1-ee)+.002),Se=Ke(k,.84+.15*(1-ee),ne);return Se.x+=k*.006,Se.y+=.004,Se},(O,ee)=>d.clone().lerp(s,.34+.2*ee));const E=Ke(k,.97,D),G=U(k*1.44,0,D===1?1.36:-1.27);G.y=n(G.x,G.z)+.027,Le(e,O=>E.clone().lerp(G,O).add(U(0,-.025*le(O),0)),.007,m,6),Ee(e,G.clone().add(U(0,-.054,0)),G.clone().add(U(k*.022,.043,.01)),.011,.01,M)}}Qe(e,t,12,12,(k,_)=>U((2*k-1)*(1.12*(1-_)+.008),.073+1.51*_,-1.05),(k,_)=>d.clone().lerp(i,.14+.32*_));for(const k of[-1,1])Qe(e,t,10,8,(_,z)=>{const y=Rt(k,_,1),L=y.x*(.93+.07*z),I=y.z-.14*(1-z)-.02;return U(L,ot(n(L,I)-.012,y.y,z),I)},(_,z)=>l.clone().lerp(d,.42*z));const g=V("#526868"),h=V("#415658");q(e,new Ae(.52,.075,1.38,3,.035),g,-.42,.198,-.12);for(const k of[-.64,-.39,-.14,.11,.36])Le(e,_=>U(-.666+.493*_,.235+.004*le(_),k+.016*le(_)),.0035,h,8);const v=q(e,new Ne(.094,.094,.5,22),g,-.42,.28,-.69);v.rotation.z=Math.PI*.5;const w=-.055,C=.49,b=V("#574536");q(e,new Ne(.074,.081,.035,12),b,w,.18,C);const P=new _e({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return q(e,new nn(.049,.059,3,12),P,w,.267,C),q(e,new wa(.077,.047,12),b,w,.351,C),Le(e,k=>U(w+.057*Math.cos(k*Math.PI),.346+.071*Math.sin(k*Math.PI),C),.005,b,14),Le(e,k=>Ke(1,0,k),.017,r),e}function Ss(){const n=new we,e={value:0},a=ze(97),t=new Me({uniforms:{time:e},side:Pe,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let o=0;o<8;o++){const s=o*2.4,i=o===0?0:.2*a(),c=o===0?.88:.28+.48*a(),l=new Ne(.003,.11+.035*a(),c,9,8,!0),d=l.attributes.position;for(let f=0;f<d.count;f++){const m=l.attributes.uv.getY(f),S=1+.74*Math.sin(Math.PI*m);d.setXYZ(f,d.getX(f)*S+.1*Math.sin(s)*m*m,d.getY(f)+c/2,d.getZ(f)*S+.14*Math.cos(s)*m*m)}const r=new he(l,t);r.position.set(i*Math.sin(s),0,i*Math.cos(s)),n.add(r)}return{group:n,time:e}}const Lt={west:-19.5,east:17.5,south:21.5,north:-16};function Cs(n,e){const{west:a,east:t,south:o,north:s}=Lt;if(!e)return[[a,o],[t,o],[t,s],[a,s]];const i=[],c=[];for(let l=0;l<=16;l++){const d=Z.lerp(n.entrance,n.exit,l/16),r=n.center(d),f=n.width(d)+.55;i.push([r-f,d]),c.push([r+f,d])}return[[a,o],[t,o],[t,n.entrance],...c,...e.outerRim,...i.reverse(),[a,n.entrance]]}function ks(n){const e=n.map(([x,g])=>new ve(x,g)),a=.78,t=n.map(([x,g],h)=>{const v=e[h].clone().sub(e[(h+e.length-1)%e.length]).normalize(),w=e[(h+1)%e.length].clone().sub(e[h]).normalize(),C=a/Math.max(.42,1+v.dot(w));return new ve(x-C*(v.y+w.y),g+C*(v.x+w.x))}),o=new ln().setFromPoints(t).getCenter(new ve),s=Math.max(...t.map(x=>x.distanceTo(o))),i=t.length,c=[0],l=[],d=[],r=[];for(let x=0;x<i;x++)c.push(c[x]+t[x].distanceTo(t[(x+1)%i]));const f=Math.round(c[i]/1.55);function m(x,g,h){for(let v=0;v<=i;v++){const w=t[v%i];l.push(o.x+(w.x-o.x)*x,g,o.y+(w.y-o.y)*x),d.push(c[v]/c[i]*f,h)}}const S=9;m(1,-10,(-10-S)/1.6);for(let x=0;x<=24;x++){const g=x*Math.PI/48;m(Math.cos(g),S+s*.64*Math.sin(g),g*s/1.6)}for(let x=0;x<25;x++)for(let g=0;g<i;g++){const h=x*(i+1)+g,v=h+i+1;r.push(h,v,h+1,h+1,v,v+1)}const M=new De;return M.setAttribute("position",new ie(l,3)),M.setAttribute("uv",new ie(d,2)),M.setIndex(r),M}function Ps(n,e,a){const t=Cs(e,a),o=matchMedia("(prefers-reduced-motion: reduce)"),s={contact:{value:new re},age:{value:1},still:{value:0}},i=new Me({uniforms:s,transparent:!0,depthWrite:!1,side:Pe,blending:kt,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),c=new he(ks(t),i);c.name="Finale boundary dome",c.renderOrder=3,c.visible=!1,n.add(c);let l=-1/0;return{blocked(d,r,f,m){let S=!1;for(let M=0,x=t.length-1;M<t.length;x=M++){const[g,h]=t[M],[v,w]=t[x];h>r!=w>r&&d<(v-g)*(r-h)/(w-h)+g&&(S=!S)}return S?!1:(m-l<1.12||(l=m,s.contact.value.copy(f),c.visible=!0),!0)},update(d){const r=d-l;c.visible=r<1,s.age.value=Math.min(1,r),s.still.value=o.matches?1:0}}}const oo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Dt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _s=new cn(-1,1,1,-1,0,1);class zs extends De{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const Ts=new zs;class Go{constructor(e){this._mesh=new he(Ts,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_s)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Fa extends Dt{constructor(e,a="tDiffuse"){super(),this.textureID=a,this.uniforms=null,this.material=null,e instanceof Me?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pt.clone(e.uniforms),this.material=new Me({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Go(this.material)}render(e,a,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ma extends Dt{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,t){const o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let i,c;this.inverse?(i=0,c=1):(i=1,c=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,i,4294967295),s.buffers.stencil.setClear(c),s.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class Ds extends Dt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class As{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const t=e.getSize(new ve);this._width=t.width,this._height=t.height,a=new bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mt}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fa(oo),this.copyPass.material.blending=fn,this.clock=new hn}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let t=!1;for(let o=0,s=this.passes.length;o<s;o++){const i=this.passes[o];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),i.needsSwap){if(t){const c=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}ma!==void 0&&(i instanceof ma?t=!0:i instanceof Ds&&(t=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const t=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(t,o),this.renderTarget2.setSize(t,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(t,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Es extends Dt{constructor(e,a,t=null,o=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=t,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(e,a,t){const o=e.autoClear;e.autoClear=!1;let s,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=o}}const Is={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class _t extends Dt{constructor(e,a=1,t,o){super(),this.strength=a,this.radius=t,this.threshold=o,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new bt(s,i,{type:Mt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let r=0;r<this.nMips;r++){const f=new bt(s,i,{type:Mt});f.texture.name="UnrealBloomPass.h"+r,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new bt(s,i,{type:Mt});m.texture.name="UnrealBloomPass.v"+r,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),i=Math.round(i/2)}const c=Is;this.highPassUniforms=Pt.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let r=0;r<this.nMips;r++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[r])),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pt.clone(oo.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,blending:kt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Q,this._oldClearAlpha=1,this._basic=new Ue,this._fsQuad=new Go(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,a){let t=Math.round(e/2),o=Math.round(a/2);this.renderTargetBright.setSize(t,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(t,o),this.renderTargetsVertical[s].setSize(t,o),this.separableBlurMaterials[s].uniforms.invSize.value=new ve(1/t,1/o),t=Math.round(t/2),o=Math.round(o/2)}render(e,a,t,o,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=t.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let c=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[l].uniforms.direction.value=_t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),c=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const a=[],t=e/3;for(let o=0;o<e;o++)a.push(.39894*Math.exp(-.5*o*o/(t*t))/t);return new Me({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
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
				}`})}}_t.BlurDirectionX=new ve(1,0);_t.BlurDirectionY=new ve(0,1);const Rs={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ve(1/1024,1/512)}},vertexShader:`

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

		}`};class Ls extends Fa{constructor(){super(Rs)}setSize(e,a){this.material.uniforms.resolution.value.set(1/e,1/a)}}const Kt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Fs extends Dt{constructor(){super(),this.uniforms=Pt.clone(Kt.uniforms),this.material=new dn({name:Kt.name,uniforms:this.uniforms,vertexShader:Kt.vertexShader,fragmentShader:Kt.fragmentShader}),this._fsQuad=new Go(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},un.getTransfer(this._outputColorSpace)===pn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mn?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gn?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vn?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bn?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mn?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wn&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ge={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},yt={x:-1.28,z:5.38},ht=2.8,Bs=44.95,{smoothstep:dt,lerp:Do}=Z;function Xe(n){const e=Math.max(0,n-ht),a=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),t=1.49+.47*dt(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:a,half:t}}function Us(n,e){const a=(n-ge.x)/ge.rx,t=(e-ge.z)/ge.rz,o=Math.atan2(t,a);return Math.hypot(a,t)/(1+.047*Math.sin(5*o+.5)+.033*Math.cos(3*o-.9)+.021*Math.sin(8*o))}function Oe(n,e){const a=Us(n,e);if(e<ht)return a;const{center:t,half:o}=Xe(e),s=Math.abs(n-t)/o,i=dt(e,ht,ht+1),c=Math.max(0,.38-Math.abs(a-s));return Do(a,Math.min(a,s)-c*c/(4*.38),i)}function Ns(n){const t=[],o=[],s=[],i=[],c=ge.z-ge.rz*1.33;for(let d=0;d<=246;d++){const r=Do(c,Bs,d/246),{center:f,half:m}=Xe(r),S=(r-ge.z)/(ge.rz*1.33),M=ge.rx*1.34*Math.sqrt(Math.max(0,1-S*S)),x=r>=ht-1,g=Math.min(M>0?ge.x-M:1/0,x?f-m*1.44:1/0),h=Math.max(M>0?ge.x+M:-1/0,x?f+m*1.44:-1/0);for(let v=0;v<=74;v++){const w=Number.isFinite(g)?Do(g,h,v/74):ge.x;if(t.push(w,-r,0),s.push(ge.level-n(w,r)),i.push((w-f)/m,r-ht),v<74&&d<246){const C=d*75+v,b=C+74+1;o.push(C,b,C+1,C+1,b,b+1)}}}const l=new De;return l.setIndex(o),l.setAttribute("position",new ie(t,3)),l.setAttribute("bankDepth",new ie(s,1)),l.setAttribute("riverCoord",new ie(i,2)),l}function Ws(n){const{center:e,half:a}=Xe(n);return e+a*1.35+1.18}function $t(n,e){return dt(e,4.5,7)*(1-dt(e,20.5,24))*(1-dt(Math.abs(n-Ws(e)),.65,1.18))}function Gs(n,e,a){const t=ze(12428),o=["#737982","#8c8891","#9a9085","#78777d"].map(f=>V(f));for(const[f,m,S]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let M=0;M<S;M++){const x=f+(t()-.5)*3.15,{center:g,half:h}=Xe(x),v=g+m*h*(.77+t()*.47),w=.063+t()**3*.37,C=Ie(n,v,e(v,x)+w*.15,x,w,w*(.36+t()*.24),w*.73,o[M%4],t);w>.3&&Bt(C,t(),t(),t(),t())}const s=[],i=[],c=new Q("#486951"),l=new Q("#bfc679"),d=new Q;for(const[f,m]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let S=0;S<12;S++){const M=f+(t()-.5)*2.6,{center:x,half:g}=Xe(M),h=x+m*g*(1.03+t()*.17),v=e(h,M);for(let w=0;w<11;w++){const C=t()*Math.PI*2,b=.12+t()*.37,P=b*(.21+.55*t()),k=.01+t()*.017,_=h+(t()-.5)*.16,z=M+(t()-.5)*.16,y=Math.cos(C),L=Math.sin(C),I=(F,D)=>[_+y*P*F*F+L*k*(1-F)*D,v+b*(F-.15*F*F),z+L*P*F*F-y*k*(1-F)*D];for(const[F,D]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])s.push(...I(F,D)),d.copy(c).lerp(l,F*.86),i.push(d.r,d.g,d.b)}}const r=new De;r.setAttribute("position",new ie(s,3)),r.setAttribute("color",new ie(i,3)),r.computeVertexNormals(),n.add(new he(r,new _e({vertexColors:!0,side:Pe,roughness:.88})));for(const[f,m,S]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:M,half:x}=Xe(f),g=M+m*x,h=Ie(n,g,a-.11,f,S,S*.57,S*.86,o[1],t);Bt(h,t(),t(),t(),t())}}function js(){const n=ze(9307),e=19,a=[],t=new De;t.setAttribute("position",new ie([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),t.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),t.computeVertexNormals();const o=new co(t,new _e({side:Pe,roughness:.67}),e),s=new lo;for(let c=0;c<e;c++)a.push({distance:(c+n()*.74)*32/e,speed:.51+n()*.16,lane:(n()-.5)*1.24,twist:n()*6.28,size:.64+n()*.36}),o.setColorAt(c,new Q(["#c9a05b","#9eaa58","#b07b50"][c%3]));o.frustumCulled=!1;function i(c){a.forEach(({distance:l,speed:d,lane:r,twist:f,size:m},S)=>{const M=(l+c*d)%32,x=ht+M,{center:g,half:h}=Xe(x);s.position.set(g+(r+.065*Math.sin(M*.71+f))*h,ge.level+.027,x),s.rotation.set(.046*Math.sin(c*.93+f),f+.19*M+.18*Math.sin(M*.8),.045*Math.cos(c+f)),s.scale.setScalar(m*dt(M,0,.65)*(1-dt(M,31.3,32))),s.updateMatrix(),o.setMatrixAt(S,s.matrix)}),o.instanceMatrix.needsUpdate=!0}return i(0),{mesh:o,update:i}}const Os="/gs-not-so-tiny-game/assets/sky-BXRmyu8O.webp";function Vs(){const n=Tt.load(Os);n.colorSpace=nt,n.wrapS=yn;const e=new he(new Io(112,64,32),new Me({uniforms:{panorama:{value:n},night:{value:0},clock:{value:0}},side:Ro,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function Xs(n,e,a){const t=n.getPixelRatio()>=1.5,o=new bt(1,1,{type:Mt,samples:t?0:2}),s=new As(n,o);return s.addPass(new Es(e,a)),s.addPass(new _t(new ve(1,1),.28,.38,1.24)),s.addPass(new Fs),t&&s.addPass(new Ls),s}function Hs(n,e){const a={uniforms:{...Pt.clone(pt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new Po(ge.x,ge.z,ge.rx,ge.rz)},dockCenter:{value:new ve(yt.x,yt.z-1.14)},worldToHull:{value:new so}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
    }`},t=Ns(n),o=new pt(t,{shader:a,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return o.position.y=ge.level,o.rotation.x=-Math.PI/2,o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=2,o}function mo(n,e,a,t,o,s,i){const c=new je(1,1,2,5),l=c.attributes.position,d=c.attributes.uv;for(let f=0;f<l.count;f++){const m=d.getY(f),S=d.getX(f)*2-1,M=Math.sin(Math.PI*(.015+.97*m))**.68*o;l.setXYZ(f,S*M,s*m+Math.sin(m*Math.PI)*t*.23+(1-Math.abs(S))*M*.38,m*t)}c.computeVertexNormals();const r=q(n,c,i,e.x,e.y,e.z);r.rotation.y=a}function qs(){const n=[],e=[],a=[],o=[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],s=new Q("#706292"),i=new Q("#9266bb"),c=new Q("#c094dd"),l=new Q("#eed0f2"),d=new Q;for(const[g,h]of o){const v=Math.sin(Math.PI*g);for(let w=0;w<36;w++){const C=w/36,b=C*2*Math.PI+.99*g+.19*g*g,P=C*3%1,k=Math.exp(-Math.pow((P-.32)/.09,2)),_=Math.exp(-Math.pow((P-.48)/.13,2)),z=h*(1+v*(.07*_-.13*k))*(1+.038*Math.cos(b-.7));n.push(.012*g*g+z*Math.cos(b),.115*g+.004*v*_,z*Math.sin(b)),d.copy(i).lerp(c,.22+.78*g).lerp(l,g*g*.64+v*_*.32).lerp(s,Math.max(0,1-4*g)).multiplyScalar(1-.24*v*k),a.push(d.r,d.g,d.b)}}for(let g=0;g<o.length-1;g++)for(let h=0;h<36;h++){const v=g*36+h,w=g*36+(h+1)%36;e.push(v,v+36,w,w,v+36,w+36)}const r=n.length/3;n.push(.014,.116,0),a.push(l.r,l.g,l.b);const f=n.length/3;n.push(0,-.002,0),a.push(s.r,s.g,s.b);const m=(o.length-1)*36;for(let g=0;g<36;g++){const h=(g+1)%36;e.push(m+g,r,m+h,g,h,f)}const S=new Q("#756387"),M=new Q("#cc9cce");for(let g=0;g<3;g++)for(const[h,v,w]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let C=0;C<5;C++){const b=(C-2)/2,P=g*2*Math.PI/3+.62*h+b*w,k=v+.002*(1-Math.abs(b));if(n.push(k*Math.cos(P)+.002*h,.007+.054*h-.008*b*b*Math.sin(h*Math.PI),k*Math.sin(P)),d.copy(S).lerp(M,.85*h+.1*(1-Math.abs(b))),a.push(d.r,d.g,d.b),h<1&&C<4){const _=n.length/3-1;e.push(_,_+5,_+1,_+1,_+5,_+6)}}const x=new De;return x.setIndex(e),x.setAttribute("position",new ie(n,3)),x.setAttribute("color",new ie(a,3)),x.computeVertexNormals(),x}function Zs(){const n=new je(1,1,4,8),e=n.attributes.position,a=n.attributes.uv,t=[],o=new Q("#527b71"),s=new Q("#81a58b"),i=new Q("#b2c194"),c=new Q;for(let l=0;l<e.count;l++){const d=a.getY(l),r=a.getX(l)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*d))**.84;e.setXYZ(l,r*f+.034*d*d,.23*d+.29*Math.sin(Math.PI*d*.93)-Math.abs(r)*f*.6,d),c.copy(o).lerp(s,.24+.55*d+.17*(r+1)).lerp(i,(1-Math.abs(r))**5*.56),t.push(c.r,c.g,c.b)}return n.setAttribute("color",new ie(t,3)),n.computeVertexNormals(),n}function Ys(n,e){const a=ze(8101),t=["#297553","#478d50","#86ae51","#b2ba56"].map(v=>V(v)),o=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],s=11,i=17,c=new ya({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});c.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const l=Zs(),d=new _e({vertexColors:!0,roughness:.78,side:Pe}),r=new we,f=qs(),m=new lo,S=U(0,1,0),M=U(0,1,0),x=new Q("#efebff"),g=new Q("#fff2ff"),h=new Q;for(const[v,w]of o){const C=new co(f,c,s*i);C.castShadow=!0,C.receiveShadow=!0,r.add(C);let b=0;for(let P=0;P<s;P++){const k=a()*6.28,_=Math.sqrt(a())*.95,z=v+Math.cos(k)*_,y=w+Math.sin(k)*_,L=e(z,y),I=.27+a()*.67,F=U(.1*Math.sin(k),I,.1*Math.cos(k));Ee(n,U(z,L,y),U(z+F.x,L+I,y+F.z),.012,.006,t[0],5);for(let D=0;D<7;D++){const E=D/7,G=(.21+.21*I)*(1-.44*E),O=q(n,l,d,z+F.x*E*.6,L+I*E*.64,y+F.z*E*.6);O.rotation.y=D*2.4+k,O.scale.setScalar(G)}for(let D=0;D<i;D++){const E=D/(i-1),G=D*2.399+k,O=I*(.45+.54*E),ee=.038*(1-E)+.006,ne=(1.03+.19*I)*(1-.57*E);M.set((1-E)*.84*Math.cos(G),.82+.18*E,(1-E)*.84*Math.sin(G)).normalize(),m.position.set(z+F.x*O/I+ee*Math.cos(G),L+O,y+F.z*O/I+ee*Math.sin(G)),m.quaternion.setFromUnitVectors(S,M),m.rotateY(G),m.scale.set(ne,ne*(.93+.19*E),ne),m.updateMatrix(),C.setMatrixAt(b,m.matrix),h.copy(x).lerp(g,.48+.43*Math.sin(k)).multiplyScalar(.84+.16*E),C.setColorAt(b++,h)}}}for(const[v,w]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let C=0;C<4;C++){const b=v+a()*.65,P=w+a()*.65,k=e(b,P);for(let _=0;_<7;_++){const z=_*2.4+a()*.3,y=.42+a()*.48;for(let L=1;L<9;L++){const I=L/9,F=y*(.73*Math.sin(I*2.15)),D=y*I,E=U(b+Math.sin(z)*D,k+F,P+Math.cos(z)*D);for(const G of[-1,1])mo(n,E,z+G*.89,y*(.25*(1-I)+.07),y*(.043*(1-I)+.012),.035,t[(_+L)%3+1])}}}return r}function Qs(n,e,a,t){const o=ze(182);for(const c of[-1,1])for(let l=0;l<4;l++){const d=[],r=c<0?2.3+l*.15:.9-l*.15;for(let f=0;f<=18;f++){const m=f/18,S=r+c*-.17*Math.sin(m*3),M=U(e+2.48*Math.cos(S)+.1*Math.sin(12*m+l),a+1.65+2.47*Math.sin(r)-m*(.93+l*.14),t+.79+.04*Math.cos(m*8));if(d.push(M),f%2===0){const x=V(f%4===0?"#96aa45":"#67934b");mo(n,M,c*.69+f*.42,.15+o()*.11,.065,-.12,x)}}q(n,new St(new ut(d),18,.015,5,!1),V("#726d38"))}q(n,new Ma(.27,0),V("#506275"),e,a+4.01,t+.86).scale.set(.9,1.2,.25),q(n,new Lo(.129),V("#ffd773",!0),e,a+4.01,t+.95).scale.set(.63,1.55,.4)}function ga(n,e,a,t){const o=ze(850);for(let s=0;s<23;s++){const i=o()*6.28,c=Math.sqrt(o()),l=e+c*.83*Math.cos(i),d=t+c*.58*Math.sin(i),r=.08+o()*.13,f=new ka(r,18,.2,5.98);f.rotateX(-Math.PI/2);const m=q(n,f,V(s%2?"#8ca846":"#609e58"),l,a+.016+s*65e-5,d);if(m.rotation.y=i,s%8===0){for(let S=0;S<9;S++)mo(n,U(l,a+.025,d),S*.698+o()*.1,r*.59,.031,r*.39,V(S%2?"#ffd6bc":"#e997a8"));Ie(n,l,a+.054,d,.037,.035,.037,V("#ffcf78"),o)}}}function Ks(n,e,a){const t=ze(4219),o=["#897868","#ad9a7f","#807875"].map(i=>V(i)),s=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>V(i));for(let i=0;i<95;i++){const c=t()*27-16,l=t()<.5?-1:1,d=a(c)+l*(1.23+.32*t()),r=t()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const m=d+(t()-.5)*.37,S=c+(t()-.5)*.66,M=e(m,S);if(f%3===0){const x=.033+.071*t();Ie(n,m,M+.008,S,x,x*.31,x*.64,o[i%3],t)}else mo(n,U(m,M+.021,S),r+(t()-.5)*2.4,.055+.076*t(),.012+.013*t(),.002,s[f%4])}}}function $s(n,e,a,t){const o=ze(711),s=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>V(i));for(let i=0;i<11;i++){const c=i*.571+.09;for(let l=0;l<39;l++){const d=c+(o()-.5)*.45,r=.94+o()*.19,f=t.x+Math.cos(d)*t.rx*.97*r,m=t.z+Math.sin(d)*t.rz*r;if(Math.abs(f+1.42)<1&&m>2.1)continue;const S=e(f,m),M=.032+o()**2*.11;if(Ie(n,f,S+.01,m,M,M*.34,M*.68,s[l%4],o),!(l%4||S-a>.21||S-a<-.19))for(let x=0;x<6;x++){const g=.19+o()*.32,h=(o()-.5)*.17,v=(o()-.5)*.17,w=new je(1,1,1,5),C=w.attributes.position,b=w.attributes.uv;for(let P=0;P<C.count;P++){const k=b.getY(P),_=(1-k*.97)*.011;C.setXYZ(P,h*k*k+(b.getX(P)*2-1)*_,g*k,v*k*k)}w.computeVertexNormals(),q(n,w,V(x%2?"#779349":"#adac65"),f,S,m)}}}}function Js(n,e){const a=U(0,.9,2.093),t=U(0,0,0),o=q(n,new wt(.045,.01,7,16),V("#ab8350"),a.x,a.y,a.z);o.rotation.y=Math.PI/2;const s=new ut([e.clone(),e.clone(),e.clone(),e.clone()]),i=24,c=7,l=.012,d=new St(new Sn(e,e.clone().add(U(1,0,0))),i,l,c,!1),r=new he(d,V("#dfbd88"));r.frustumCulled=!1;const f=new re,m=new re;function S(){n.localToWorld(t.copy(a)),s.points[3].copy(t),s.points[1].lerpVectors(e,t,.28).y-=.14,s.points[2].lerpVectors(e,t,.65).y-=.16,s.updateArcLengths();const M=s.computeFrenetFrames(i,!1),x=d.attributes.position,g=d.attributes.normal;for(let h=0;h<=i;h++){s.getPointAt(h/i,f);for(let v=0;v<=c;v++){const w=v/c*Math.PI*2,C=h*(c+1)+v;m.copy(M.normals[h]).multiplyScalar(-Math.cos(w)).addScaledVector(M.binormals[h],Math.sin(w)),x.setXYZ(C,f.x+m.x*l,f.y+m.y*l,f.z+m.z*l),g.setXYZ(C,m.x,m.y,m.z)}}x.needsUpdate=!0,g.needsUpdate=!0}return S(),{rope:r,update:S}}function ei(n,e,a){const t=new we,o={value:0},s=ze(191),i=new Me({transparent:!0,depthWrite:!1,side:Pe,uniforms:{time:o},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),c=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,a-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,a-.04,1.13]]];for(let M=0;M<c.length;M++){const x=new ut(c[M].map(C=>new re(...C))),g=new je(1,1,22,32),h=g.attributes.uv,v=g.attributes.position;for(let C=0;C<v.count;C++){const b=h.getX(C)-.5,P=h.getY(C),k=x.getPoint(P),_=[.76,.86,.46][M]*(.84+.24*P+.13*Math.sin(5.7*P+M));v.setXYZ(C,n+k.x+b*_,k.y+.052*Math.sin(b*7+P*3+M),e+k.z+.072*Math.sin(b*5.4+P*2))}const w=new he(g,i);w.renderOrder=3,t.add(w)}const l=124,d=new Float32Array(l),r=new Float32Array(l),f=new Float32Array(l*3);for(let M=0;M<l;M++){const x=M%3!==0;f.set([n+(x?-.53:.34)+(s()-.5)*.37,a+.025,e+(x?1.26:1.13)+(s()-.5)*.12],M*3),d[M]=s(),r[M]=s()}const m=new De;m.setAttribute("position",new Je(f,3)),m.setAttribute("phase",new Je(d,1)),m.setAttribute("seed",new Je(r,1));const S=new no(m,new Me({uniforms:{time:o},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return S.renderOrder=4,t.add(S),{group:t,time:o}}const ti="/gs-not-so-tiny-game/assets/exit-7-BjLjhCIt.png",{smoothstep:Jt}=Z,Ve=-1,at=34,zt=15,Ba=n=>Math.max(0,10.8-n),Ut=n=>11.6-.83*(n-zt)+1.65*(Math.hypot(n-zt,3.7)-3.7)-.13*Ba(n)**2,Ua=n=>1.76+.024*(n-5)+.22*Math.cos((n-6)*.24),go=n=>-.83+1.65*(n-zt)/Math.hypot(n-zt,3.7)+.26*Ba(n),$e=(n,e,a)=>new re(Ut(n)-a*Math.hypot(1,go(n)),Ua(n)+e,n),Na=10.8,Ao=Math.atan2(go(Na),1),Eo=$e(Na,0,0).add(new re(Math.cos(Ao),0,-Math.sin(Ao)).multiplyScalar(3.5));function oi(n,e,a){const t=Math.abs(n-Ut(e))/Math.hypot(1,go(e)),o=(1-Jt(t,1.9,4.5))*Jt(e,Ve-2,Ve+1)*(1-Jt(e,at,at+2))*Jt(Oe(n,e),1.18,1.52);return Z.lerp(a,Math.max(a,Ua(e)-.06),o)}function ai(n,e,a){return e>Ve-a&&e<at+a&&Math.abs(n-Ut(e))/Math.hypot(1,go(e))<1.84+a}function va(n,e,a=.36,t=Ve,o=at){const s=[],i=[],c=Math.ceil((o-t)/a);for(let d=0;d<=c;d++){const r=Z.lerp(t,o,d/c);for(const f of[n,e])s.push(...f(r).toArray());if(d<c){const f=d*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const l=new De;return l.setAttribute("position",new ie(s,3)),l.setIndex(i),l.computeVertexNormals(),l}function ni(n){const e=new Map,a=new _e({color:"#b6bcc1",roughness:.38,metalness:.67,side:Pe}),t=new _e({color:"#e3d9b7",roughness:.78,side:Pe}),o=new _e({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Pe}),s=new _e({color:"#454451",roughness:.79,side:Pe});s.onBeforeCompile=l=>{l.vertexShader=`varying vec3 roadLocal;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),l.fragmentShader=`varying vec3 roadLocal;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(l,d){e.has(d)||e.set(d,[]);const r=l.index?l.toNonIndexed():l;r.deleteAttribute("uv"),e.get(d).push(r),r!==l&&l.dispose()}const c=(l,d,r,f,m=Ve,S=at)=>i(va(M=>$e(M,r,l),M=>$e(M,r,d),.32,m,S),f);c(-1.84,1.84,.055,s);for(const l of[-1,1]){const d=l*1.56;c(d-.023,d+.023,.064,t);const r=l*1.73,f=l*.047,m=[[r,.19],[r-f,.245],[r,.29],[r-f,.34],[r,.385]];for(let S=1;S<m.length;S++){const[M,x]=m[S-1],[g,h]=m[S];i(va(v=>$e(v,x,M),v=>$e(v,h,g)),a)}for(let S=Ve+.4;S<at;S+=1.1){const M=$e(S,.17,r+l*.043),x=new Ft(.066,.44,.06);if(x.translate(M.x,M.y,M.z),i(x,a),l>0&&Math.round((S-Ve-.4)/1.1)%2===0){const g=new Ft(.09,.05,.035),h=$e(S,.36,r+l*.065);g.translate(h.x,h.y,h.z),i(g,o)}}}for(let l=Ve+.2;l<at-.9;l+=1.9)c(-.033,.033,.067,t,l,l+.87);for(const[l,d]of e){const r=ro(d);d.forEach(m=>m.dispose());const f=new he(r,l);f.receiveShadow=!0,n.add(f)}}function si(n,e){const a=new we;a.name="Greenwood exit",a.position.copy(Eo),a.rotation.y=Ao,n.add(a);const t=Tt.load(ti);t.colorSpace=nt,t.anisotropy=4;const o=new _e({color:8885393,roughness:.62,metalness:.48}),s=new Ue({map:t,alphaTest:.45,toneMapped:!1}),i=3.65,c=i*221/410,l=1.1,d=new he(new je(i,c),s);d.name="Exit 7 sign face",d.position.y=l+c/2,a.add(d);const r=o.clone();r.map=t,r.alphaTest=.45,r.side=Ro,r.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new he(d.geometry,r);f.position.copy(d.position),f.position.z=-.038,a.add(f);for(const m of[-1.04,1.04]){const S=a.localToWorld(new re(m,0,-.1)),M=e(S.x,S.z)-a.position.y-.1,x=l+c*.51,g=new he(new Ft(.082,x-M,.1),o);g.position.set(m,(M+x)/2,-.1),a.add(g)}}function ii(n){const e=[Cn(n,new re),kn(n)],a=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),t=e.map((c,l)=>{c.body.scale.setScalar(.62);const d=new Set;c.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,d.add(f.material))});for(const f of d){const m=a.get(f.emissive?.getHex());m&&f.emissive.multiplyScalar(m)}const r=new Pn;return r.arcLengthDivisions=768,r.getPoint=f=>$e(Z.lerp(at-1.8,Ve+1.8,f),.062,l?-.68:.7),r}),o=9.8,s=Math.max(...t.map(c=>c.getLength()))/o+1.25;let i;return c=>{const l=i===void 0?0:Z.clamp(c-i,0,.08);i=c,e.forEach((d,r)=>{const f=t[r],{body:m}=d,M=Z.euclideanModulo(c+1.12-r*1.55,s)*o/f.getLength();if(m.visible=M<1,!m.visible)return;m.position.copy(f.getPointAt(M));const x=f.getTangentAt(M);m.rotation.set(-Math.asin(x.y),Math.atan2(x.x,x.z),0,"YXZ"),d.drive(l,o/.62,0,!1)})}}const ft={bankHeight:oi,clearRoad:ai,obscuresBend(n,e,a){if(Math.hypot(n-Eo.x,e-Eo.z)<2+1.6*a)return!0;const t=yt.z-1.43,o=(n-yt.x)/(Ut(zt)-yt.x),s=Z.lerp(t,zt,o);return o>0&&n<Ut(e)-1.55&&Math.abs(e-s)<5.7*o+1.6*a},build(n,e){return ni(n),si(n,e),ii(n)}};function li(n,e,a){const t=ze(7027),o=new xa;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const s=Xs(n,o,e);n.toneMappingExposure=1.05,o.environment=In(n),o.environmentIntensity=.57,o.fog=new _n("#625884",.032),o.add(new zn("#b4caee","#665477",.85));const i=new ia("#ffdb9b",3.05);i.position.set(-16,12,-8),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),i.shadow.mapSize.set(2048,2048),i.shadow.normalBias=.045,i.shadow.bias=-3e-4,o.add(i);const c=new ia("#86a8ef",.86);c.position.set(6,8,-13),o.add(c);const l=Ln(o);function d(u){u.updateMatrixWorld(!0);const p=new Map;u.traverse(R=>{if(!R.isMesh)return;const N=R.geometry.clone();R.material.map||N.deleteAttribute("uv"),N.applyMatrix4(R.matrixWorld),p.has(R.material)||p.set(R.material,[]),p.get(R.material).push(N)});const T=new we;for(const[R,N]of p){if(N.some(X=>X.index))for(const X of N)X.index||X.setIndex(Array.from({length:X.attributes.position.count},(j,K)=>K));q(T,ro(N),R),N.forEach(X=>X.dispose())}return T}const r=Vs();o.add(r);const{x:f,z:m,rx:S,rz:M,level:x}=ge,g=-11.55,h=-2.98,v=-8.1,w=-3.14;function C(u,p){const T=Math.hypot((u-(g+v)*.5)/4.65,(p-(h+w)*.5)/2.55);return 1-Z.smoothstep(T,.7,1.18)}const b=u=>2.45+1.5*Math.cos((u+3)*.25),P=-5.3,k=b(P);function _(u,p){const T=Oe(u,p),N=.1+(.095*Math.sin(u*.49+p*.15)+.075*Math.cos(p*.57))+.62*Math.exp(-((u-7)**2+(p+10)**2)/48),X=Z.smoothstep(T,.64,1.19),j=Z.smoothstep(p,5,14)*(1-Z.smoothstep(T,1.12,4.5)),K=Xe(p),fe=Z.smoothstep((u-K.center)/K.half*Math.sin(p*.52-.3),.12,.88),ke=-1.12+j*(.28+fe*.35);return Z.lerp(ke,Z.lerp(N+j*(.17+.1*Math.cos(p*.64+u*.72)),.38,C(u,p)),X)}const z=_(k,P),y=Jn(k,z),L=u=>u<P?y.center(u):b(u);function I(u,p){const T=_(u,p),R=ft.bankHeight(u,p,T);if(p>=P+.5)return R;const N=1-Z.smoothstep(Math.abs(u-y.center(p)),y.width(p)+.32,y.width(p)+1.1),X=Z.smoothstep(P+.5-p,0,1.08);if(p>y.exit){const j=Z.lerp(.01,.085,Z.smoothstep(y.entrance-p,0,3.5));return Z.lerp(R,y.floor(p)-j,X*N)}return Math.min(R,y.terrace-.21)}function F(u,p){return p>=y.exit&&p<P-.2?Math.abs(u-y.center(p))<y.width(p)+.59:p<y.exit&&u>-13.8&&u<20.8}for(let u=0;u<453;u++)t();const D=new je(90,90,210,210);D.rotateX(-Math.PI/2);const E=D.attributes.position,G=[],O=new Float32Array(E.count),ee=new Float32Array(E.count),ne=new Q,Se=new Q("#a99c88"),st=new Q("#70a99b"),He=new Q;for(let u=0;u<E.count;u++){let p=E.getX(u),T=E.getZ(u);p+=(t()-.5)*.14,T+=(t()-.5)*.14;const R=Oe(p,T);E.setXYZ(u,p,I(p,T),T);const N=.5+.5*Math.sin(p*.43+Math.sin(T*.62))*Math.cos(T*.53);He.set("#799448").lerp(new Q("#abc45c"),N*.83),ne.copy(He);const X=Math.abs(p-L(T));if(ne.lerp(Se,1-Z.smoothstep(X,1.05,1.75)),O[u]=Math.max(C(p,T),$t(p,T)*.76)*Z.smoothstep(R,1.05,1.28),ne.lerp(Se,O[u]*.86),T<P+.65&&X<2.3&&T>y.exit){const j=(1-Z.smoothstep(X,1.55,2.3))*Z.smoothstep(P+.65-T,0,1.4);O[u]=Math.max(O[u],j),ne.multiplyScalar(1-.55*j*Z.smoothstep(y.entrance+.45-T,0,3.2))}ee[u]=Z.smoothstep(T,2.8,6.5)*(1-Z.smoothstep(R,1,1.3+.12*Math.sin(T*1.18+p*.75))),ne.lerp(st,1-Z.smoothstep(R,.91,1.23)),ne.multiplyScalar(.94+t()*.095),G.push(ne.r,ne.g,ne.b)}D.setAttribute("gravel",new Je(ee,1)),D.setAttribute("campWear",new Je(O,1)),D.setAttribute("color",new ie(G,3)),D.computeVertexNormals(),q(o,D,Da(new _e({vertexColors:!0,roughness:.97}),null,!0)).castShadow=!1;const te=new we,qe=[],Re=[];function mt(u,p,T,R=t()*6,N=!0){const X=p<y.entrance-1&&p>y.exit-1.5&&Math.abs(u-y.center(p))<y.width(p)+Math.max(3.65,3.5*T),j=Oe(u,p)>1.2&&$t(u,p)<.08,K=!X&&!F(u,p)&&j&&!(ft.clearRoad(u,p,1.3*T)||ft.obscuresBend(u,p,T));qe.push({x:u,z:p,s:T,rot:R,visible:K,detailed:N}),K&&Re.push({x:u,z:p,r:.4*T})}[[-14.85,2.25,1.02],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.6,-4.75,1.23],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(u=>mt(...u));for(let u=0;u<370;u++){const p=t()*Math.PI*2,T=15+t()*28,R=Math.cos(p)*T,N=Math.sin(p)*T;Math.abs(R-b(N))>2.8&&!(N<-14&&R>1&&R<5.5)&&mt(R,N,.43+t()*.9,t()*6,!1)}for(const[u,p,T,R,N]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:X,half:j}=Xe(u);mt(X+p*(j*1.3+T),u,R,N)}const it=new lo;for(let u=0;u<4;u++){const p=d(u===3?Gn():Yn(42+u)),T=qe.filter(({visible:R,detailed:N},X)=>R&&(N?X%3===u:u===3));for(const R of p.children){const N=u!==3&&R.material.map?T.map(X=>[X]):[T];for(const X of N){const j=new co(R.geometry,R.material,X.length);X.forEach(({x:K,z:fe,s:ke,rot:lt},Et)=>{it.position.set(K,I(K,fe)-.04,fe),it.rotation.set(0,lt,0),it.scale.setScalar(ke),it.updateMatrix(),j.setMatrixAt(Et,it.matrix)}),j.castShadow=u!==3,j.receiveShadow=!0,o.add(j)}}}const A=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function B(u,p,T,R=!0){T*=1-.91*C(u,p);const N=I(u,p),X=T*(.48+t()*.35),j=Ie(te,u,N+.03,p,T,X,T*(.74+.26*t()),V(A[Math.floor(t()*5)]),t);if(R&&Bt(j,t(),t(),t(),t()),F(u,p)||$t(u,p)>.08||p>4.25&&Oe(u,p)<1.2||ft.clearRoad(u,p,T)){te.remove(j);return}T>.6&&Re.push({x:u,z:p,r:T*.66})}for(let u=0;u<54;u++){const p=u/54*Math.PI*2+t()*.055,T=.98+t()*.13,R=f+Math.cos(p)*S*T,N=m+Math.sin(p)*M*T;(N<2.9||R<-6)&&B(R,N,.25+t()*.48)}for(let u=0;u<170;u++){const p=t()*55-27,T=t()*55-27;Oe(p,T)>1.23&&Math.abs(p-b(T))>2.2&&!(p>-8&&p<5&&T>-4&&T<12)&&B(p,T,.4+t()*2)}for(let u=0;u<200;u++){const p=f+(t()-.5)*S*2,T=m+(t()-.5)*M*2;if(Oe(p,T)<.97){const R=.07+t()*.2;Ie(te,p,I(p,T)+.025,T,R,R*.55,R*.82,V(u%3?"#6fa99a":"#a5a887"),t)}}const W=D.getAttribute("color");for(let u=0;u<E.count;u++){const p=E.getX(u),T=E.getZ(u);if(Math.abs(p)>20||Math.abs(T)>20)continue;let R=1;for(const N of Re){const X=p-N.x,j=T-N.z,K=N.r+.75;Math.abs(X)>K||Math.abs(j)>K||(R=Math.min(R,.53+.47*Z.smoothstep(Math.hypot(X,j),N.r*.47,K)))}W.setXYZ(u,W.getX(u)*R,W.getY(u)*R,W.getZ(u)*(.16+.84*R))}W.needsUpdate=!0;const Y=as(o,y,!0),oe=ft.build(o,I),$=Ms(o,y,e),ae=Ps(o,y,$),se=Qn();se.position.set(k,z,P),te.add(se);for(const u of[-1,1])Re.push({x:k+u*2.06,z:P,r:.72});for(const u of[-1,1])for(let p=0;p<4;p++){const T=k+u*(2.55+p*.58),R=P-.26*p;B(T,R,.66+.26*Math.sin(p))}const{x:H,z:pe}=yt,ye=.18;for(let u=0;u<13;u++){const p=pe-u*.19,T=q(te,new Ae(1.66+t()*.038,.11,.177,2,.013),V(["#ab5039","#bc6142","#bf6947","#a6533b"][u%4]),H,ye,p);T.rotation.y=(t()-.5)*.011;for(const R of[-1,1])q(te,new Ne(.019,.019,.009,6),V("#67534c"),H+R*.68,ye+.06,p)}for(const u of[-1,1])for(const p of[pe,pe-2.28]){const T=H+u*.81;Ee(te,U(T,-1.25,p),U(T,.46,p),.095,.097,V("#8c5237"));for(let R=0;R<3;R++){const N=q(te,new wt(.1,.014,5,11),V("#d9b988"),T,.28+.028*R,p);N.rotation.x=Math.PI/2}}const me=$n(),de=me.getObjectByName("Canoe hull");me.remove(de);const J=d(me);J.add(de),J.position.set(-3.04,x-.16,2.66),J.rotation.y=.35,o.add(J);const ce=Js(J,U(H-.81,.35,pe-.072));o.add(ce.rope);function Ce(u,p,T,R=!1){T*=1-.91*C(u,p);const N=I(u,p);for(let X=0;X<7;X++){const j=X*2.4+t()*.28,K=T*(.5+t()*.48),fe=K*.16;if(F(u,p)||ft.clearRoad(u,p,.18))continue;const ke=io([0,0,0,-fe,K*.36,K*.29,0,K*.5,K*.34,fe,K*.36,K*.29,0,K*.62,K*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),lt=q(te,ke,V(R?["#b54872","#db6281","#f895a3"][X%3]:["#487848","#77a444","#91b85a","#427b58"][X%4]),u,N,p);lt.rotation.y=j}}for(let u=0;u<1650;u++){const p=t()*41-20,T=t()*39-19;if($t(p,T)>.16||Oe(p,T)<1.13||Math.abs(p-b(T))<1.35||Math.hypot(p-H,T-pe)<1.4)continue;const R=Math.sin(p*1.23)*Math.cos(T*.69)>.62&&t()>.5;Ce(p,T,.15+t()*(R?.72:.68),R)}for(let u=0;u<280;u++){const p=t()*32-16,T=L(p)+(t()-.5)*3.3;if(Oe(T,p)>1.18){const R=Z.smoothstep(y.entrance-p,0,3.2),N=(.03+t()*.09)*(1-.55*R);Ie(te,T,I(T,p)+.01,p,N,N*.34,N*.75,V(R>.6?"#7b716d":"#a3896a"),t)}}const xe=-4.4,be=-2.85;for(let u=0;u<3;u++)for(let p=-2;p<=2;p++){const T=xe+p*.64,R=be-u*.82,N=Ie(te,T,.07+u*.28,R,.64,.58+.16*u,.84,V(A[(p+2+u)%5]),t);Bt(N,t(),t(),t(),t())}const Te=I(v,w);for(let u=0;u<12;u++){const p=u*Math.PI/6;Ie(te,v+.49*Math.cos(p),Te+.1,w+.49*Math.sin(p),.18,.16,.15,V(A[u%5]),t)}for(let u=0;u<3;u++){const p=u*Math.PI/3;Ee(te,U(v-.36*Math.cos(p),Te+.14,w-.36*Math.sin(p)),U(v+.36*Math.cos(p),Te+.17,w+.36*Math.sin(p)),.09,.095,V("#88472f"),8)}const rt=I(g,h),Fe=.54,Nt=rt-.05,We=ys((u,p)=>I(g+u*Math.cos(Fe)+p*Math.sin(Fe),h-u*Math.sin(Fe)+p*Math.cos(Fe))-Nt);We.position.set(g,Nt,h),We.rotation.y=Fe,te.add(We),Ie(te,xe+.04,.19,be+.83,.27,.48,.5,V("#737982"),ze(49));const Wa=Ys(te,I);o.add(Wa),Ks(te,I,L),Qs(te,k,z,P),ga(te,-5.78,x,2.22),ga(te,-1.45,x,-.43);for(const u of[-1,1]){const p=new ut([U(u*2.13,.09,.76),U(u*2.05,.35,.765),U(u*2.16,.55,.76),U(u*2.02,.73,.76),U(u*2.1,1.04,.76)]),T=q(te,new St(p,14,.013,5,!1),V(u<0?"#66f5d9":"#ffd764",!0),k,z,P);T.castShadow=!1}$s(te,I,x,ge),Gs(te,I,x),o.add(d(te));const vo=Ss();vo.group.position.set(v,Te+.13,w),o.add(vo.group);function Wt(u,p,T,R,N,X){const j=document.createElement("canvas");j.width=j.height=64;const K=j.getContext("2d"),fe=K.createRadialGradient(32,32,0,32,32,32);fe.addColorStop(0,"rgba(255,255,255,.92)"),fe.addColorStop(.19,"rgba(255,255,255,.52)"),fe.addColorStop(.49,"rgba(255,255,255,.17)"),fe.addColorStop(1,"rgba(255,255,255,0)"),K.fillStyle=fe,K.fillRect(0,0,64,64);const ke=new Dn(new An({map:new ao(j),color:R,transparent:!0,opacity:X,depthWrite:!1,blending:kt}));return ke.position.set(u,p,T),ke.scale.setScalar(N),o.add(ke),ke}const jo=Wt(v,Te+.51,w,"#ff962a",2.3,.49),Gt=new Ht("#ff8d28",22,6);Gt.position.copy(jo.position),o.add(Gt);const Oo=Wt(k,z+4.01,P+1.03,"#ffc557",1.2,.22);for(const u of[-1,1])Wt(k+2.06*u,z+1.62,P+.96,"#ffb736",1.22,.82);const Ga=[qt(o,U(-3.5,7.4,-.2),U(2.3,.03,1),.92,.073,"#ffda98"),qt(o,U(-3.9,7.2,-.8),U(1.55,.05,.45),.32,.043,"#fff0bf"),qt(o,U(-6.6,3.05,-3.92),U(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),qt(o,U(-6.2,2.82,-3.83),U(-4.63,.02,-2.49),.26,.035,"#c6f4df")],Vo=new Ht("#ffac48",2.1,3.4);Vo.position.copy(We.localToWorld(U(-.055,.34,.49))),o.add(Vo);const jt=new ba("#ffcc7a",55,21,.99,.82,1.7);jt.position.set(-7.4,6.4,2.1),jt.target.position.set(-5.2,2,-2.5),o.add(jt,jt.target);const ja=Wt(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),Xo=ei(xe,be,x);o.add(Xo.group);const Ho=[];for(let u=0;u<1100;u++){const p=t()*Math.PI*2,T=.09+t()*.89,R=89;Ho.push(Math.sin(p)*Math.sqrt(1-T*T)*R,T*R,Math.cos(p)*Math.sqrt(1-T*T)*R)}const qo=new De;qo.setAttribute("position",new ie(Ho,3)),o.add(new no(qo,new Tn({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const xo=Hs(I,Gt.position),Zo=js();o.add(xo,Zo.mesh);const Ot=86,Yo=new Float32Array(Ot*3),Qo=new Float32Array(Ot),Ko=new Float32Array(Ot*3),Oa=[[-4.4,-2.1,1.07,.91,"#9af9db"],[v+.3,w+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let u=0;u<Ot;u++){const[p,T,R,N,X]=Oa[u%4],j=t()*6.283,K=Math.sqrt(t())*R,fe=p+K*Math.cos(j),ke=T+K*Math.sin(j);Yo.set([fe,Math.max(.05,I(fe,ke))+.23+t()*N,ke],u*3),new Q(X).toArray(Ko,u*3),Qo[u]=t()*19}const Vt=new De;Vt.setAttribute("position",new Je(Yo,3)),Vt.setAttribute("phase",new Je(Qo,1)),Vt.setAttribute("tint",new Je(Ko,3));const bo=new Me({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:kt,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),$o=new no(Vt,bo);$o.renderOrder=4,o.add($o);for(const u of[-1,1]){const p=new Ht("#ffb955",23,7);p.position.set(k+u*1.75,z+1.7,P+.6),o.add(p)}const Mo=new Ht("#ffc171",0,6);Mo.position.set(k,z+3.1,P+.35),o.add(Mo);const wo=new we;o.add(wo);const Va=new Ue({color:new Q(2.9,1.7,.43)});for(let u=0;u<22;u++){const p=new he(new Lo(.013+u%3*.004),Va);p.userData.phase=u*2.399,wo.add(p)}function Xa(u){const p=Math.hypot(e.position.x-k,e.position.z-P),T=1-Z.smoothstep(p,1.5,8);Mo.intensity=2+T*29,Oo.material.opacity=.18+T*.62,Oo.scale.setScalar(.7+T*1.3),wo.children.forEach((R,N)=>{const X=R.userData.phase,j=(u*.13+N/22)%1,K=j*Math.PI;R.position.set(k+Math.cos(K)*1.67,z+1.64+Math.sin(K)*1.66+.04*Math.sin(X+u*2),P+.84+.13*Math.sin(u+X)),R.scale.setScalar((.09+T)*Math.sin(j*Math.PI))})}let Ze=0,At=0,ue=2.5;function Xt(){e.rotation.set(At,Ze,0,"YXZ"),e.updateMatrixWorld()}function Jo(u,p){return Math.abs(u-H)<=.83&&p>=pe-2.369&&p<=pe+.089}function ea(u,p){return p<y.entrance?p>y.exit?y.floor(p)+No(y,u,p):y.terrace:Jo(u,p)?ye+.06:I(u,p)}function ta(u,p){if(p<y.entrance){const j=Math.abs(u-y.center(p));return p>=y.exit?j<y.width(p)-.26&&(p>-14||es(y,u,p)>1.73):$.onFloor(u,p)&&!$.blocked(u,p)}if(u<Lt.west||u>Lt.east||p>Lt.south||p<Lt.north||I(u,p)<x+.1&&!Jo(u,p)||ft.clearRoad(u,p,.18))return!1;const T=u-g,R=p-h,N=Math.cos(We.rotation.y),X=Math.sin(We.rotation.y);return Math.abs(N*T-X*R)<1.26&&Math.abs(X*T+N*R)<1.24||Math.hypot(u-v,p-w)<.62?!1:!Re.some(j=>Math.hypot(u-j.x,p-j.z)<j.r+.19)}function oa(u,p){const T=Z.smootherstep(u,.3,2.28),R=Z.smootherstep(u,.75,3.15),N=H-.09+.058*Math.sin(2*Math.PI*T)*Math.sin(Math.PI*T)-.11*T,X=5.23-1.47*T,j=.055*Math.sin(2*Math.PI*T)**2-.035*Math.sin(Math.PI*T);e.position.set(N,ea(N,X)+1.68+j,X);const K=U(-4.38-1.3*R,.42+.68*R,1.08-1.75*R).sub(e.position).normalize(),fe=Math.atan2(-K.x,-K.z),ke=Math.asin(K.y),lt=Z.smootherstep(u,.6,3.2);if(lt>=1)Ze=fe,At=ke;else{const Et=U(v,Te+.52,w).sub(e.position).normalize(),aa=Math.tan(Z.degToRad(e.fov)/2),ct=U((2*p.x-1)*aa*e.aspect,(1-2*p.y)*aa,-1).normalize(),So=Math.asin(Z.clamp(Et.y/Math.hypot(ct.y,ct.z),-1,1))-Math.atan2(ct.y,-ct.z),na=Math.atan2(Et.x,Et.z)-Math.atan2(ct.x,ct.y*Math.sin(So)+ct.z*Math.cos(So)),sa=fe-na;Ze=na+lt*Math.atan2(Math.sin(sa),Math.cos(sa)),At=Z.lerp(So,ke,lt)}Xt()}function Ha(u,p){Ze-=u,At=Z.clamp(At-p,-1.32,1.32),Xt()}function qa(u,p){const T=Number(p.has("KeyW"))-Number(p.has("KeyS")),R=Number(p.has("KeyD"))-Number(p.has("KeyA"));let N=!1;if(T||R){const X=u*3.25/Math.hypot(T,R),j=e.position,K=(-Math.sin(Ze)*T+Math.cos(Ze)*R)*X,fe=(-Math.cos(Ze)*T-Math.sin(Ze)*R)*X;ta(j.x+K,j.z)?j.x+=K:K&&(N=ae.blocked(j.x+K,j.z,j,ue)),ta(j.x,j.z+fe)?j.z+=fe:fe&&(N=ae.blocked(j.x,j.z+fe,j,ue)||N),j.y=ea(j.x,j.z)+1.68,Xt()}a(N,u)}function Za(u,p){bo.uniforms.pixelScale.value=n.getPixelRatio()*p/800,s.setSize(u,p),n.getPixelRatio()>1&&s.passes[1].setSize(u,p)}const Ya=Fn().then(()=>{i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0});function yo(u){ue+=u,ae.update(ue),J.position.y=x-.16+.022*Math.sin(ue*1.6),J.rotation.z=.012*Math.cos(ue*1.18),J.updateMatrixWorld(!0),ce.update(),xo.material.uniforms.worldToHull.value.copy(J.matrixWorld).invert(),Zo.update(ue),Xo.time.value=ue,vo.time.value=ue,Gt.intensity=18+1.8*Math.sin(ue*5.5)+.7*Math.sin(ue*9.7),ja.material.opacity=.23+.04*Math.sin(ue*1.4),jo.material.opacity=.39+.03*Math.sin(ue*5),bo.uniforms.clock.value=ue,xo.material.uniforms.clock.value=ue,_a.value=ue,l(ue);for(const R of Ga)R.uniforms.time.value=ue;Xa(ue),Y(ue),$.update(ue),oe(ue);const p=Z.smoothstep(-e.position.z,16.8,21.6);r.material.uniforms.night.value=p,r.material.uniforms.clock.value=ue;const T=s.passes[1];T.strength=Z.lerp(.28,.52,p),T.threshold=Z.lerp(1.24,.77,p),s.render()}function Qa(){En(n,e,o,{outputTarget:s.readBuffer}),e.position.set(y.center(y.exit),y.terrace+1.68,y.exit),Xt(),yo(0),oa(4.2),yo(0)}return{ready:Ya,resize:Za,frameArrival:oa,turnView:Ha,move:qa,render:yo,prepare:Qa}}export{li as finaleWorld};
