import{V as le,g as O,aM as rn,a9 as Ja,aS as Nn,d as Zn,e as be,aT as ho,S as ke,ao as Yn,aU as Qs,aV as so,aW as es,at as $s,aX as Ks,G as ie,P as je,_ as K,H as de,aw as wt,aY as Js,q as Be,aE as ts,f as Ue,Q as Fe,aZ as qe,y as Ye,ap as Qn,a_ as $n,as as $e,j as Qe,aI as Ot,a$ as to,F as Ne,a as Se,aG as vt,a0 as To,b0 as dn,am as ei,b1 as Kn,M as ft,c as io,W as oo,b2 as no,b3 as ro,ae as ot,b4 as Rt,b5 as _o,b6 as ht,aJ as ln,a2 as os,b7 as ti,a5 as ns,B as lo,b8 as po,b9 as oi,X as ni,a4 as ai,ba as si,aP as as,bb as ii,bc as ri,bd as li,be as ci,bf as fi,bg as hi,bh as pi,bi as ui,bj as di,bk as mi,bl as gi,bm as vi,bn as xi,bo as bi,aB as wi,a6 as ct,bp as Mi,bq as za,br as yi,bs as Si,aL as ki,bt as ss,bu as is,af as Pi,ag as Ci,aq as rs,Y as cn,Z as ls,p as cs,bv as zi,bw as Ti,ak as _i,a7 as Di,bx as Ai,by as jo,aj as Ii,l as ko,$ as Li,bz as vo,bA as No,a1 as Ri,bB as Ei,bC as Bi}from"./index-g0qR5puv.js";import{n as Fi}from"./sky-DYyVJCst.js";const xo=Array.from({length:16},(t,e)=>[Math.cos(e*Math.PI/8),Math.sin(e*Math.PI/8)]);function Ui(t){t.updateMatrix();const e=t.geometry.attributes.position,n=new le,s=xo.map(()=>-1/0);for(let a=0;a<e.count;a++){n.fromBufferAttribute(e,a).applyMatrix4(t.matrix);for(let o=0;o<xo.length;o++){const[i,l]=xo[o];s[o]=Math.max(s[o],i*n.x+l*n.z)}}return(a,o)=>{for(let i=0;i<xo.length;i++){const[l,r]=xo[i];if(a*l+o*r>s[i]+.14)return!1}return!0}}function Wi(t,e,n){const s=Math.cos(n),a=Math.sin(n),o=(c,f)=>s*(c-t)-a*(f-e),i=(c,f)=>a*(c-t)+s*(f-e),l=1.14,r=1.1,p=.16;return{contains(c,f){const m=Math.max(0,Math.abs(o(c,f))-l),h=Math.max(0,Math.abs(i(c,f))-r);return m*m+h*h<p*p},slide(c,f){const m=o(c,f),h=i(c,f),g=m-O.clamp(m,-l,l),d=h-O.clamp(h,-r,r),u=Math.hypot(g,d);if(u>=p||!u)return null;const v=(p+.001)/u-1;return{x:c+(s*g+a*d)*v,z:f+(s*d-a*g)*v}}}}const tt={x:-1.28,z:5.38,y:.18,yaw:0,halfWidth:.83,steps:12},dt={x:-9.38,z:-.8,y:.29,yaw:.55-Math.PI,halfWidth:.6,steps:12},fn=.19;function Kt(t,e,n){const s=Math.cos(t.yaw),a=Math.sin(t.yaw);return{x:t.x+s*e-a*n,z:t.z-a*e-s*n}}function Po(t,e,n,s=0){const a=Math.cos(t.yaw),o=Math.sin(t.yaw),i=(e-t.x)*a-(n-t.z)*o,l=-(e-t.x)*o-(n-t.z)*a;return Math.abs(i)<=t.halfWidth+s&&l>=-.09-s&&l<=t.steps*fn+.09+s}function En(t){return{x:O.lerp(-3.04,-6.75,t),z:O.lerp(2.66,1.04,t)-.24*Math.sin(2*Math.PI*t),yaw:O.lerp(.35,.55,t)+.84*Math.sin(Math.PI*t)**2}}const{lerp:ji,smootherstep:bo}=O,Bn=3.2,Fn=.88,Ni=t=>Math.atan2(Math.sin(t),Math.cos(t));function Gi(t){if(!t)return;const e=t.createGain();e.connect(t.destination),e.gain.value=.09;const n=rn(t,new URL("/gs-not-so-tiny-game/assets/soft-wooden-creak-BcP5dd5V.flac",import.meta.url),e),s=rn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e);return{board(){n.play(.2,1.08)},dip(a){s.play(.14,a,{offset:.08,duration:.86})}}}function Vi({boat:t,paddle:e,line:n,posts:s,camera:a,waterY:o,getAudio:i,reduced:l,look:r}){const p=e.position.clone(),c=e.quaternion.clone(),f=new le,m=new le,h=new Ja,g=new le,d=new le;let u=!1,v=!1,x=0,P,M,w,b,y,C;function _(){return v||!Po(u?dt:tt,a.position.x,a.position.z,.12)?"":u?"Canoe back to the dock":"Canoe to the campsite"}function T(){if(!_())return!1;v=!0,x=0,g.copy(a.position),P=a.rotation.y,M=a.rotation.x;const k=En(u?1:0).yaw+(u?Math.PI:0);w=Ni(k-P),b=.93+.6*bo(Math.abs(w),.9,Math.PI),y=b+Bn+Fn;const I=u?tt:dt,D=Kt(I,0,1.62);return d.set(D.x,I.y+.06+1.68,D.z),C??=Gi(i()),C?.board(),!0}function A(k,I){const D=x;v&&(x=l?y:Math.min(y,x+k));const B=v?O.clamp((x-b)/Bn,0,1):0,F=.5-.5*Math.cos(Math.PI*B),N=En(u?1-F:F),H=4*Math.PI*B,ee=v&&!l?bo(x,.25,b)*(1-bo(x,y-Fn,y-.2)):0,te=l?0:.022*Math.sin(I*1.6);if(t.position.set(N.x,o-.16+te,N.z),t.rotation.set(0,N.yaw,l?0:.012*Math.cos(I*1.18)+.025*ee*Math.sin(H),"YXZ"),v){const oe=u?-1:1,ce=(1-Math.sin(H))*.5;m.set(oe*.84,1.03+.39*ce,oe*(-.3-.54*Math.cos(H))),h.setFromEuler(new Nn(1.05,u?Math.PI+.55:.55,.21,"YXZ")),e.position.lerpVectors(p,m,ee),e.position.y+=.23*Math.sin(Math.PI*ee),e.quaternion.copy(c).slerp(h,ee);for(const Ge of[b,b+Bn/2])!l&&D<Ge&&x>=Ge&&C?.dip(Ge===b?1.12:1.03);const ve=bo(x,0,b),Le=bo(x,y-Fn,y);f.set(t.position.x+oe*.74*Math.sin(N.yaw),o+1.22+te,t.position.z+oe*.74*Math.cos(N.yaw)),a.position.lerpVectors(g,f,ve).lerp(d,Le);const re=P+w*ve+N.yaw-En(u?1:0).yaw;r(re+.13*Le,ji(M,-.24,ve)+.08*Le),x===y&&(u=!u,v=!1,x=0)}t.updateMatrixWorld(!0),n.rope.visible=!v,v||n.update(u?s.camp:s.home,u)}return{prompt:_,board:T,update:A,get active(){return v}}}function qi(t){const e=new Zn,n=new be(new ho(16,48,24),new ke({side:Yn,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(n);const s=new Qs(t),a=s.fromScene(e,.02,.1,35);return s.dispose(),n.geometry.dispose(),n.material.dispose(),a.texture}function Oi(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(126,130,14,128,128,123);n.addColorStop(0,"#fffbeb"),n.addColorStop(.56,"#f3edde"),n.addColorStop(.86,"#747061"),n.addColorStop(1,"#000"),e.fillStyle=n,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[s,a,o]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(s,a),e.rotate(o),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const l=i/17;for(const r of[-1,1]){const p=r*(.28+.72*Math.sin(l*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*l+6,22*l*l+p*.55,Math.abs(p)*.76,3.4,r*.87,0,2*Math.PI),e.fill()}}e.restore()}return new so(t)}function Xi(t){const e=Oi();function n(o,i,l,r,p){const c=new es(o,i,22,p,.75,1.4);return c.position.set(...l),c.target.position.set(...r),c.map=e,t.add(c,c.target),c}const s=n("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),a=n("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return o=>{s.target.position.x=2.3+.2*Math.sin(.42*o),s.target.position.z=1+.09*Math.sin(.67*o+.5),a.target.position.x=-4.55+.09*Math.sin(.33*o+.8)}}const mn=new Ks,Lo=new $s(mn);let Jn=!1,fs=!1,Gn;mn.onStart=()=>{Jn=!0};mn.onError=()=>{fs=!0};mn.onLoad=()=>{Jn=!1,Gn?.(),Gn=void 0};function Hi(){return new Promise((t,e)=>{const n=()=>fs?e(new Error("A finale texture could not load")):t();Jn?Gn=n:n()})}const Zi="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",Yi="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",hs={value:0};function ps(t,e,n){const s=Lo.load(t);s.colorSpace=wt,s.anisotropy=4;const a=new Js({map:s,color:e,alphaTest:.31,side:Be,vertexColors:n});return a.onBeforeCompile=o=>{o.uniforms.windTime=hs,o.vertexShader=`uniform float windTime;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},a}const Qi=ps(Zi,"#eff4df",!0),$i=ps(Yi,"#859fb4",!1);function us(){const t=new ie;for(let e=0;e<2;e++){const n=new je(6,9.6,1,3);n.translate(0,4.8,0),n.rotateY(e*Math.PI/2);const s=new be(n,$i);t.add(s)}return t}function ao(t,e,n,s,a,o,i,l){const r=new je(1,1,6,9),p=r.attributes.position,c=r.attributes.uv,f=[],m=new K("#305f62"),h=new K(l);for(let d=0;d<p.count;d++){const u=c.getX(d)*2-1,v=c.getY(d),x=u*a+Math.sin(v*Math.PI*.91)*i,P=s*(.25*Math.sin(Math.PI*v)-o*v+.24*v*v*v*v);p.setXYZ(d,x,P+(1-u*u)*s*.18*Math.sin(v*Math.PI)-u*u*a*.45,v*s);const M=m.clone().lerp(h,.24+.76*v);f.push(M.r,M.g,M.b)}r.setAttribute("color",new de(f,3)),r.computeVertexNormals();const g=new be(r,Qi);return g.position.set(.08*Math.sin(n*.62),n,.055*Math.cos(n*.91)),g.rotation.y=e,t.add(g),g}const Ki="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",ds="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",ea=Lo.load(ds);ea.colorSpace=wt;ea.anisotropy=8;const ta=Lo.load(Ki);ta.colorSpace=wt;ta.anisotropy=4;const Ji=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),er=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),tr=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),or=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),nr=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),ar=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function oa(t,e,n=!1,s=!1){const a=n?"ground":e==="#b67441"?"planks":or.has(e)?"deck":nr.has(e)?"streamStone":er.has(e)?"masonry":Ji.has(e)?"stone":tr.has(e)?"wood":ar.has(e)?"moss":null;return a&&(a==="streamStone"&&(t.flatShading=!1),t.customProgramCacheKey=()=>s?a+"-local":a,t.onBeforeCompile=o=>{o.uniforms.tileAtlas={value:ta},o.uniforms.paintedSurface={value:ea},o.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
    vec4 artP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      artP=instanceMatrix*artP;
    #endif
    pigmentPosition=(modelMatrix*artP).xyz; pigmentNormal=normalize(mat3(modelMatrix)*objectNormal);`),o.fragmentShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal; uniform sampler2D tileAtlas;uniform sampler2D paintedSurface;
`+o.fragmentShader,n&&(o.vertexShader=`attribute float campWear,gravel; varying float wornSoil,bankGravel;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wornSoil=campWear;bankGravel=gravel;`),o.fragmentShader=`varying float wornSoil,bankGravel;
`+o.fragmentShader);const i=a==="deck"?`
      vec3 p=pigmentPosition;
      float row=floor(p.z/.19+.5);
      vec2 q=vec2(p.x*.70+sin(row*4.1)*.31,p.z*.89+cos(row*.98)*.28);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 wood=texture2D(paintedSurface,vec2(.506+.487*f.x,.008+.984*f.y)).rgb;
      vec3 woodTint=mix(vec3(.69,.66,.61),diffuseColor.rgb*2.3, .40);
      diffuseColor.rgb=woodTint*wood*1.56;
    `:a==="streamStone"?`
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
    `:a==="masonry"?`
      vec3 p=pigmentPosition,n=abs(normalize(pigmentNormal));
      vec2 face=n.z>max(n.x,n.y)?p.xy:(n.y>n.x?p.xz:p.zy);
      vec2 q=face*.67;vec2 repeat=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 cut=texture2D(paintedSurface,vec2(.008+.478*repeat.x,.008+.984*repeat.y)).rgb;
      float grit=dot(cut,vec3(.28,.57,.15));
      diffuseColor.rgb*=.66+1.68*grit;
      float oxidized=smoothstep(.19,.48,grit+.08*sin(11.*p.y+2.*p.x))*(1.-smoothstep(.10,.83,p.y))*.50;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.13,.067),oxidized);
    `:a==="planks"?`
      // Longitudinal strips of varnished cedar follow the interior from stem to stem.
      vec3 p=pigmentPosition;
      float across=p.x+.70*p.y*sign(p.x);
      float plank=across*9.;
      float boundary=smoothstep(.007,.061,min(fract(plank),1.-fract(plank)));
      float drift=.80*sin(p.z*2.1+across*7.)+.18*sin(p.z*5.4);
      float grain=sin(across*240.+drift*3.3)+.46*sin(across*390.+p.z*2.2);
      diffuseColor.rgb*=(.81+.08*sin(floor(plank)*12.3)+.055*grain)*mix(.66,1.,boundary);
    `:a==="ground"?`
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
      q*=${a==="wood"?".65":".79"};vec2 uv=mix(fract(q),1.-fract(q),mod(floor(q),2.))*.484+.008;
      vec3 sampleColor=texture2D(tileAtlas,uv+vec2(${a==="wood"?".5,.5":a==="stone"?"0.,.5":"0.,0."})).rgb;
      float grain=dot(sampleColor,vec3(.28,.58,.14));diffuseColor.rgb*=clamp(.43+grain*${a==="wood"?"4.2":"3.4"},.43,1.75);
    `;a==="streamStone"&&(o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(.85,.40,wetRock),.96,mossCover);`)),(s||a==="planks"||e==="#e6ae69")&&(o.vertexShader=o.vertexShader.replace("pigmentPosition=(modelMatrix*artP).xyz","pigmentPosition=artP.xyz")),o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)}),t}function Ce(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const Un=new Map;function q(t,e=!1){const n=t+String(e);Un.has(n)||Un.set(n,e?new Ue({color:t,side:Be}):new Fe({color:t,roughness:.87,flatShading:!0,side:Be}));const s=Un.get(n);return!e&&!s.userData.painted&&(oa(s,t),s.userData.painted=!0),s}function G(t,e,n,s=0,a=0,o=0){const i=new be(e,n);return i.position.set(s,a,o),i.castShadow=!0,i.receiveShadow=!0,t.add(i),i}function xt(t,e){const n=new Ne;return n.setAttribute("position",new de(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function Pe(t,e,n,s,a,o,i=8){const l=new le().subVectors(n,e),r=G(t,new Ye(a,s,l.length(),i),o);return r.position.copy(e).addScaledVector(l,.5),r.quaternion.setFromUnitVectors(new le(0,1,0),l.normalize()),r}const L=(t,e,n)=>new le(t,e,n);function xe(t,e,n,s,a,o,i,l,r){const p=G(t,new ts(1,a>.36?1:0),l,e,n,s);return p.scale.set(a,o,i),p.rotation.set(.25*r(),r()*6,.25*r()),p}function bt(t,e,n,s,a){const o=[],i=[];for(const[h,g]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let d=0;d<8;d++){const u=(d+.5)*Math.PI/4,v=Math.cos(u),x=Math.sin(u),P=g*(1+.13*Math.sin(3*u+e*5)+.07*Math.cos(5*u+n*4));o.push(Math.sign(v)*Math.abs(v)**.69*P+a*h*.14,h+s*.33*v+.11*x+.068*Math.sin(u*3+e*8),Math.sign(x)*Math.abs(x)**.69*P)}for(let h=0;h<3;h++)for(let g=0;g<8;g++){const d=h*8+g,u=h*8+(g+1)%8;i.push(d,d+8,u,u,d+8,u+8)}for(let h=1;h<7;h++)i.push(24,24+h+1,24+h,0,h,h+1);const r=xt(o,i).toNonIndexed(),p=r.attributes.normal.clone();r.computeVertexNormals();const c=r.attributes.normal,f=new le,m=new le;for(let h=0;h<c.count;h++)m.fromBufferAttribute(c,h).lerp(f.fromBufferAttribute(p,h),.32).normalize(),c.setXYZ(h,m.x,m.y,m.z);t.geometry.dispose(),t.geometry=r}function ms(t=1,e=1.68){const n=new ie,s=Ce(t),a=q("#88472f"),o=8.5+s()+(e-1.68),i=(s()-.5)*.62,l=f=>L(i*f+.09*Math.sin(f*5),o*f,.13*Math.sin(f*3.8));for(let f=0;f<5;f++){const m=f/5,h=(f+1)/5;Pe(n,l(m),l(h),.035+.4*(1-m)**1.25,.035+.4*(1-h)**1.25,a,12)}for(let f=0;f<7;f++){const m=f*.9+s()*.32,h=L(.43*Math.sin(m),.28,.43*Math.cos(m));Pe(n,L(0,1.05,0),h,.23,.15,a),Pe(n,h,L(.99*Math.sin(m),-.04,.99*Math.cos(m)),.15,.025,a)}const r=2.65+s()*.49,p=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let c=s()*6;for(let f=0;f<9;f++){const m=f/9,h=e+m*(o-e+.64),g=r*(1-m)**.78,d=f<6?8:6;c+=2.39;for(let u=0;u<d;u++){const v=c+u*2*Math.PI/d+s()*.3,x=g*(.78+s()*.37),P=h+s()*.37,M=.31+s()*.21;f<5&&Pe(n,l(P/o),L(Math.sin(v)*x*.68,P-x*M*.48,Math.cos(v)*x*.68),.062,.018,a,7),ao(n,v,P,x,x*.37,M,(s()-.5)*.34,p[(u+f)%4]);for(const w of[-1,1]){const b=.27+.08*s(),y=ao(n,v+w*(.58+s()*.19),P+.08,x*.68,x*.22,M+.18,w*.1,p[(u+1)%4]);y.position.x+=Math.sin(v)*x*b,y.position.z+=Math.cos(v)*x*b,y.rotation.z=w*(.14+.1*s())}}}for(let f=0;f<8;f++){const m=ao(n,f*Math.PI/4,o-.2,.71,.16,-.62,0,"#e5edae");m.position.x=i+.09*Math.sin(5),m.position.z=.13*Math.sin(3.8)}return n.name="Wind-shaped western cedar",n}function Ta(t,e,n,s,a){const o=new Ot;o.absarc(0,0,t,n,s,!1),o.lineTo(Math.cos(s)*e,Math.sin(s)*e),o.absarc(0,0,e,s,n,!0),o.closePath();const i=a>.1?.039:.002,l=new to(o,{depth:a-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return l.translate(0,0,-a/2+i),l}function sr(){const t=new ie,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],n=1.65,s=1.72,a=2.41;for(const d of[-1,1])for(let u=0;u<4;u++){const v=G(t,new qe(.77+(u===0?.23:0),.398,1.48+(u===0?.25:0),2,.036),q(e[(u+(d+1))%5]),d*2.06,.21+u*.413,0);v.rotation.y=.012*Math.sin(u+d)}for(let d=0;d<15;d++){const u=d*Math.PI/15,v=(d+1)*Math.PI/15,x=d===7;G(t,Ta(s-(x?.1:0),a+(x?.18:0),u+.004,v-.004,1.5+(x?.21:0)),q(e[d*3%5]),0,n,0),G(t,Ta(s-.02,s+.028,u+.007,v-.007,.05),q("#ffbd49",!0),0,n,.755)}const o=q("#766047"),i=q("#b49263"),l=q("#574f4a"),r=q("#bca286");function p(d,u,v){const x=d.clone().lerp(u,.5),P=L(-(u.y-d.y),u.x-d.x,0).normalize().multiplyScalar(v),M=x.clone().add(P),w=x.clone().sub(P);G(t,xt([...d,...M,...u],[0,1,2]),l),G(t,xt([...d,...w,...u],[0,2,1]),r)}for(const d of[2,4,6,8,10,12]){const u=(d+.5)*Math.PI/15,v=(x,P)=>L(x*Math.cos(u)-P*Math.sin(u),n+x*Math.sin(u)+P*Math.cos(u),.753);p(v(1.86,0),v(2.25,0),.012);for(let x=0;x<3;x++)for(const P of[-1,1]){const M=1.91+x*.094;p(v(M,0),v(M+.11,P*(.1-x*.018)),.017)}}const c=new Ye(.125,.102,.33,6,4,!0),f=c.attributes.position,m=[];for(let d=0;d<f.count;d++){const u=f.getY(d)/.33+.5,v=Math.max(0,1-Math.abs(u-.38)*1.85);m.push(1.05+v*1.6,.41+v*.95,.09+v*.37)}c.setAttribute("color",new de(m,3));const h=new Ue({vertexColors:!0,side:Be});for(const d of[-1,1]){const u=d*2.06;G(t,new qe(.32,.11,.31,2,.019),o,u,1.36,.9),G(t,new Ye(.108,.075,.115,6),i,u,1.418,.93),G(t,c,h,u,1.62,.93);for(const[v,x,P,M]of[[1.46,.128,.036,o],[1.785,.153,.038,i],[1.815,.177,.025,o]])G(t,new Ye(x,x*.95,P,6),M,u,v,.93);G(t,new Qn(.188,.15,6),o,u,1.896,.93),G(t,new ho(.027,8,5),i,u,1.987,.93);for(let v=0;v<6;v++){const x=v*Math.PI/3;Pe(t,L(u+.103*Math.sin(x),1.46,.93+.103*Math.cos(x)),L(u+.128*Math.sin(x),1.78,.93+.128*Math.cos(x)),.009,.008,o,5)}}const g=Ce(43);for(let d=0;d<37;d++){const u=.16+g()*2.82,v=a+.045;xe(t,v*Math.cos(u),n+v*Math.sin(u),g()*1.3-.65,.26+g()*.19,.11,.3,q(d%2?"#6f9748":"#90ad51"),g)}return t.name="Lantern arch",t}function ir(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],n=e.length,s=41*n,a=[],o=[],i=(c,f,m=!1)=>c*n+f+(m?s:0),l=(c,f,m,h)=>o.push(c,f,m,c,m,h);for(const c of[!1,!0])for(let f=0;f<=40;f++){const m=f/40,h=Math.sin(Math.PI*m)**.72,g=.032+.54*h,d=.42*(1-h);for(const[u,v]of e)a.push(u*g*(c?.93:1),d+v*(c?.54:.58)+(c?.048:0),(m-.5)*(c?4.09:4.15))}const r=new Ne;for(const c of[!1,!0]){const f=o.length;for(let m=0;m<40;m++)for(let h=0;h<n-1;h++){const g=i(m,h,c),d=g+1,u=d+n,v=g+n;c?l(g,v,u,d):l(g,d,u,v)}for(const m of[0,40]){const h=i(m,0,c);for(let g=1;g<n-1;g++)m===0!==c?o.push(h,h+g+1,h+g):o.push(h,h+g,h+g+1)}r.addGroup(f,o.length-f,c?1:0)}const p=o.length;for(let c=0;c<40;c++)for(const f of[0,n-1]){const m=i(c,f),h=m+n;f===0?l(m,h,h+s,m+s):l(h,m,m+s,h+s)}for(const c of[0,40]){const f=i(c,0),m=f+n-1;c===0?l(f,f+s,m+s,m):l(f,m,m+s,f+s)}return r.addGroup(p,o.length-p,2),r.setAttribute("position",new de(a,3)),r.setIndex(o),r.computeVertexNormals(),r}function rr(){const t=new ie,e=40,n=new $n({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),s=ir();G(t,s,[n,q("#b67441"),q("#d69855")]).name="Canoe hull";const a=(c,f)=>{const m=Math.sin(Math.PI*f/e)**.72;return L(c*(.032+.54*m),.594+.42*(1-m),(f/e-.5)*4.15)},o=[];for(let c=0;c<=e;c++)o.push(a(1,c));for(let c=e;c>=0;c--)o.push(a(-1,c));G(t,new $e(new Qe(o,!0),150,.033,8,!0),q("#d69855"));const i=o.map(c=>L(c.x*.983,c.y-.102,c.z));G(t,new $e(new Qe(i,!0),150,.012,6,!0),q("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)G(t,new qe(.88,.048,.066,2,.011),q("#e6ae69"),0,.5,c+f*.078-.08);const l=new ie;l.name="Stowed paddle",l.position.set(-.025,.532,0),l.rotation.set(-.012,.12,0,"YXZ"),t.add(l),Pe(l,L(0,.03,-1.17),L(0,0,.65),.023,.032,q("#d29b57"));const r=new Ot;r.moveTo(-.029,.55),r.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),r.quadraticCurveTo(-.15,1.27,0,1.31),r.quadraticCurveTo(.15,1.27,.134,1.06),r.bezierCurveTo(.14,.8,.06,.69,.029,.55),r.closePath();const p=new to(r,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});p.rotateX(Math.PI/2),G(l,p,q("#b77642")),Pe(l,L(-.062,.03,-1.17),L(.062,.03,-1.17),.026,.026,q("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const m of[-1,1])Pe(t,L(0,.078,c),L(m*f,.47,c),.032,.032,q("#945432"),6)}return t.name="Red lake canoe",t}const{clamp:gn,lerp:et,smoothstep:zt}=O,vn=Lo.load(ds);vn.colorSpace=wt;vn.anisotropy=8;function lr(t,e){const o=p=>gn((-5.85-p)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:p=>{const c=o(p);return t+3.12*Math.sin(Math.PI*c)*zt(c,0,.14)*zt(1-c,0,.14)+.48*zt(c,0,1)},floor:p=>et(e,.76,zt(o(p),0,1)),width:p=>1.7+.2*Math.sin(o(p)*Math.PI)+.13*Math.cos(o(p)*Math.PI*2)}}function _a(t,e,n,s=!1,a=!1){return new ke({side:Be,vertexColors:!0,transparent:s,uniforms:{slate:{value:vn},lamps:{value:t},clock:{value:0},exitPoint:{value:L(e,2.17,n)}},vertexShader:`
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
          float gloss=pow(max(0.,dot(n,normalize(l+look))),${s?"34.":"21."});
          highlight+=amber*gloss*(.09+grain*.31);
        }
        float endLight=1.-smoothstep(.1,7.7,length(exitPoint-p));
        illumination+=vec3(.22,.57,1.13)*endLight;
        float entrance=smoothstep(-10.1,-5.85,p.z);
        illumination+=vec3(.48,.62,.91)*entrance*.33;
        vec3 finalColor=albedo*illumination+highlight;
        ${a?`
          float built=smoothstep(10.7,16.1,-p.z+.33*sin(section.x*7.+section.y*4.));
          float bay=mod(-p.z-15.5+1.075,2.15)-1.075;
          float spill=exp(-bay*bay*2.5);
          float aggregate=mineral(p.xz*6.+p.yy*2.7).r;
          vec3 daylight=vec3(.11,.16,.22)+endLight*vec3(.14,.26,.38);
          vec3 amber=vec3(1.,.50,.16);
          ${s?`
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
        ${s?`
          // Let the actual terrain show between deposits of shale at the lantern entrance.
          float deposit=-p.z-6.0+.42*sin(p.x*3.7+p.z*1.8)+.22*sin(p.x*8.3-p.z*2.6)+.68*(grain-.26);
          coverage=smoothstep(0.,3.35,deposit);
          ${a?`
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
      }`})}const Tt=3.2/(3.2+8.4);function xn(t,e){return zt(-t,9.9,16.1)*zt(t,e,e+1.85)}function na(t,e,n){const s=t.width(n),a=s*(1-Tt),o=gn((Math.abs(e-t.center(n))-s*Tt)/a,0,1);return xn(n,t.exit)*a*(1-Math.sqrt(1-o*o))}function cr(t,e,n){const s=t.width(n),a=(e-t.center(n))/s,o=.016+s*(1-Tt)*xn(n,t.exit);return o+(3.12-o)*Math.sqrt(Math.max(0,1-a*a))-na(t,e,n)}function gs(t){const e=Math.PI*gn((t-.2)/.6,0,1);return new Se(1.72*Math.cos(e),t<.2||t>.8?et(-.1,1.65,Math.min(t,1-t)/.2):1.65+1.72*Math.sin(e))}function Da(t,e,n=!1,s=!1){const{entrance:a,exit:o,center:i,width:l,floor:r}=t,p=n?s?56:18:30,c=74,f=[],m=[],h=[],g=[],d=c+(n&&s?6:0);for(let x=0;x<=d;x++){const P=Math.min(1,x/c),M=et(a,o,P)-Math.max(0,x-c)*.22;for(let w=0;w<=p;w++){const b=w/p,y=b*Math.PI,C=s?zt(-M,10.7,16.1):0,_=(1-C)*(.095*Math.sin(w*8.3+x*3.1+Math.sin(x*4.6-w*.21))+.067*Math.cos(w*2.2-x*.73+Math.sin(w*1.6+x*.47))),T=l(M);if(n){const k=Math.abs(2*b-1),I=k<.25?Tt*k/.25:Tt+(1-Tt)*Math.sin((k-.25)/.75*Math.PI/2),D=et((b*2-1)*(T+.22),Math.sign(2*b-1)*T*I,C),B=i(M)+D,N=.016+(.012*Math.sin(B*6.1+M*4.1)*Math.sin(M*8.4)-.018*Math.cos((b-.5)*6.3))*(1-C)+(s?na(t,B,M):0);f.push(B,r(M)+N,M),g.push(D/T,N)}else{const k=et(Math.sign(Math.cos(y))*Math.abs(Math.cos(y))**.72,Math.cos(y),C),I=_*(.68+.32*Math.sin(y)),D=-.08+(3.17+_*.65+.08*Math.sin(P*12))*Math.sin(y)**.71,B=.016+T*(1-Tt)*xn(M,o),N=et(D,(3.12-.016)*Math.sin(y)+.016,C)+(s?(B-.016)*(1-Math.sin(y)):0),H=zt(a-M,.12,2.6),ee=gs(b);f.push(i(M)+et(ee.x,k*(T+I),H),r(M)+et(ee.y,N,H),M+.078*Math.sin(w*4.4+x*.31)*Math.sin(P*Math.PI)*(1-C)*H),g.push(k,N)}const A=.76+.19*Math.sin(x*.93+w*.78)+.043*Math.cos(w*13+x*18);if(h.push(A*(n?.27:.37),A*(n?.25:.35),A*(n?.32:.42)),x<d&&w<p){const k=x*(p+1)+w,I=k+p+1;m.push(k,k+1,I,k+1,I+1,I)}}}const u=new Ne;u.setIndex(m),u.setAttribute("position",new de(f,3)),u.setAttribute("color",new de(h,3)),u.setAttribute("sectionCoords",new de(g,2)),u.computeVertexNormals();const v=u.toNonIndexed();if(u.dispose(),!n){const x=v.attributes.normal.clone(),P=L(0,0,0),M=L(0,0,0);v.computeVertexNormals();const w=v.attributes.normal;for(let b=0;b<w.count;b++)P.fromBufferAttribute(w,b),M.fromBufferAttribute(x,b),P.lerp(M,.33).normalize(),w.setXYZ(b,P.x,P.y,P.z)}return new be(v,e)}function fr(){const t=new Fe({color:"#7d8191",flatShading:!0,roughness:.86});return t.onBeforeCompile=e=>{e.uniforms.slateMap={value:vn},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},t}function Aa(t,e,n,s){const a=e?t.entrance:t.exit,o=e?1:-1,i=[],l=[],r=40;for(let f=0;f<5;f++)for(let m=0;m<=r;m++){const h=m/r,g=h*Math.PI,d=e?gs(h):new Se(t.width(a)*Math.cos(g),.016+3.104*Math.sin(g));!e&&!n&&(d.x=t.width(a)*Math.sign(Math.cos(g))*Math.abs(Math.cos(g))**.72,d.y=-.08+3.17*Math.sin(g)**.71);const u=new Se(d.x,Math.max(0,d.y-(e?1.65:0))).normalize(),v=.48*Math.sin(7*g+.35)+.25*Math.sin(13*g+.8),x=[e?.22:n?.115:0,.69,1.78,3.45,3.9][f],P=[0,.055,.26,.48,.5][f]*v,M=d.x+u.x*(x+P)*(f>1?1.34:1),w=d.y+u.y*(x+P)-(1-Math.sin(g))**8*(f?.75:.2),b=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?P:0);if(i.push(t.center(a)+M,t.floor(a)+w,a+o*b),f&&m){const y=f*(r+1)+m,C=y-r-1;e?l.push(C-1,y-1,C,C,y-1,y):l.push(C-1,C,y-1,C,y,y-1)}}const p=new Ne;p.setAttribute("position",new de(i,3)),p.setIndex(l),p.computeVertexNormals();const c=new be(p,s);return c.receiveShadow=!0,c.castShadow=!0,c}function Ia(t){t.updateMatrixWorld(!0);const e=new Map;t.traverse(s=>{if(!s.isMesh)return;const a=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();a.applyMatrix4(s.matrixWorld),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(a)});const n=new ie;for(const[s,a]of e){const o=dn(a);o&&G(n,o,s),a.forEach(i=>i.dispose())}return n}function hr(t){const e=Ce(407),n=[],s=[];for(let l=0;l<93;l++){const r=et(t.entrance-.85,t.exit+1.5,e());n.push(t.center(r)+(e()-.5)*2.4,t.floor(r)+.18+e()*2.2,r),s.push(e()*15)}const a=new Ne;a.setAttribute("position",new de(n,3)),a.setAttribute("phase",new de(s,1));const o={value:0},i=new ke({transparent:!0,depthWrite:!1,blending:vt,uniforms:{clock:o},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new To(a,i),clock:o}}function pr(t,e,n=!1,s){const{entrance:a,exit:o,center:i,floor:l,width:r}=e,p=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((b,y)=>L(i(b)+(y%2?1:-1)*(r(b)-.31),l(b)+1.68,b)),c=_a(p,i(o),o,!1,n),f=_a(p,i(o),o,!0,n),m=Da(e,f,!0,n);m.renderOrder=-1,t.add(Da(e,c,!1,n),m);const h=new ie,g=Ce(813),d=fr();t.add(Aa(e,!0,n,d),Aa(e,!1,n,d));function u(b,y,C,_,T,A){const k=xe(h,b,y,C,_,T,A,d,g);return bt(k,g(),g(),g(),g()),C>a-1&&y-T<l(a)+1.7&&s?.(k),k}for(const b of[a,o]){const y=b===a,C=b+(y?-.22:.15),_=l(b),T=i(b);for(const A of[-1,1])for(let k=0;k<4;k++){const I=T+A*(4.31+k*1.46),D=et(4.8,2.7,k/3);u(I,_+D*.47,C+(y?-.58:.63),1.16+k*.28,D*.59,1.45+k*.28),u(I+.26*A,_+.43,C+(y?.42:-.48),1.17,.69,1.4)}for(let A=0;A<5;A++){const k=A-2,I=T+k*1.53;u(I,_+5.15+(.8-.17*Math.abs(k)),C+(y?-1:1),1.05,1.2+.18*(2-Math.abs(k)),1.63),y&&u(I+.23,_+5.53+(.35-.3*Math.abs(k)),C-1.1,1.18,1.22,1.66)}}for(let b=0;b<21;b++){const y=et(a-1.7,o+1.4,b/20),C=i(y);u(C,l(y)+5,y,2.6,1.01,1.27);for(const _ of[-1,1])u(C+_*4.55,l(y)+1.88,y,1.25,2.33,1.41)}const v=new ie,x=q("#43383b"),P=new Ue({color:new K(5.8,2.35,.51)}),M=new Ue({color:"#674136"});if(p.forEach(b=>{if(n&&b.z<-13.5)return;const y=Math.sign(b.x-i(b.z));G(v,new qe(.09,.54,.3,1,.028),M,b.x+y*.2,b.y,b.z),G(v,new Ye(.081,.074,.23,9),P,b.x,b.y,b.z);for(const C of[-1,1])G(v,new Ye(.1,.1,.047,9),x,b.x,b.y+C*.13,b.z);for(const C of[0,2.094,4.188]){const _=b.x+.077*Math.cos(C),T=b.z+.077*Math.sin(C);Pe(v,L(_,b.y-.13,T),L(_,b.y+.13,T),.009,.009,x,5)}}),n){const b=(_,T)=>new Se((r(o)+T)*Math.cos(_),-.06+(3.1+T)*Math.sin(_)),y=["#888577","#aaa390","#99978c","#b6aa95"].map(_=>q(_));for(let _=0;_<21;_++){const T=_*Math.PI/21+.005,A=(_+1)*Math.PI/21-.005,k=_===10?.34:.24,I=new Ot([b(T,0),b(A,0),b(A,k),b(T,k)]),D=new to(I,{depth:_===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});G(v,D,y[_%4],i(o),l(o),o-.11)}const C=new Ue({color:new K(4.8,2.37,.65)});for(let _=-15.5;_>o+.3;_-=2.15)for(const T of[-1,1]){const A=.016+r(_)*(1-Tt)*xn(_,o),k=Math.asin(gn((1.55-A)/(3.12-A),0,1)),I=i(_)+T*(r(_)*Math.cos(k)-.07),D=l(_)+1.55,B=Math.atan2(i(_+.05)-i(_-.05),.1),F=G(v,new qe(.13,.19,.79,2,.035),x,I,D,_),N=G(v,new qe(.06,.105,.64,2,.021),C,I-T*.073*Math.cos(B),D,_+T*.073*Math.sin(B));F.rotation.y=N.rotation.y=B}}const w=hr(e);return t.add(Ia(h),Ia(v),w.cloud),b=>{c.uniforms.clock.value=b,f.uniforms.clock.value=b,w.clock.value=b}}const ur=["111111","011010","101101","110011","011010","101101","111111"],dr=["1010101","1101011","1010101","1010101","1101011","1010101"];function mr(t,e){const n=document.createElement("canvas"),s=document.createElement("canvas"),a=1600;n.width=s.width=a,n.height=s.height=a;const o=n.getContext("2d"),i=s.getContext("2d");o.scale(2,2),i.scale(2,2),o.lineJoin=o.lineCap=i.lineJoin=i.lineCap="round",o.fillStyle="#0a1029",o.fillRect(0,0,800,800);const l=o.createRadialGradient(401,415,45,401,415,375);l.addColorStop(0,"#26344d"),l.addColorStop(.6,"#17243d"),l.addColorStop(1,"#0a1029"),o.fillStyle=l,o.fillRect(0,0,800,800),o.fillStyle="#364454";for(let T=18;T<800;T+=18)for(let A=18;A<800;A+=18)o.fillRect(A,T,1.7,1.7);const r=T=>T.map(([A,k])=>[800-A,k]);function p(T,A,k){o.beginPath(),T.forEach(([I,D],B)=>o[B?"lineTo":"moveTo"](I,D)),o.strokeStyle=A,o.lineWidth=k,o.stroke()}function c(T,A){o.beginPath(),T.forEach(([k,I],D)=>o[D?"lineTo":"moveTo"](k,I)),o.closePath(),o.fillStyle=A,o.fill()}function f(T,A,k=5){p(T,"#100f25",k+8),p(T,"#38506a",k+3),p(T,A,k)}function m(T){const A=T.slice(1).map(([D,B],F)=>Math.hypot(D-T[F][0],B-T[F][1])),k=A.reduce((D,B)=>D+B,0);let I=0;for(let D=0;D<A.length;D++){const B=T[D],F=T[D+1],N=i.createLinearGradient(...B,...F),H=ee=>"rgb("+Math.round(ee/k*255)+",255,0)";N.addColorStop(0,H(I)),I+=A[D],N.addColorStop(1,H(I)),i.strokeStyle=N,i.lineWidth=4,i.beginPath(),i.moveTo(...B),i.lineTo(...F),i.stroke()}}const h=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],g="#69dfed",d="#af98fc",u="#e6a368",v=[...h,...r(h).reverse().slice(1)];c(v,"#10182e"),f(h,g,7),f(r(h),d,7);const x=[[183,165],[193,288],[212,308],[239,308],[251,294]],P=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[T,A]of[k=>k,r].entries()){const k=T?d:g;f(A(x),k,4.5),p(A(P),T?"#af6f9e":u,4);const I=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],D=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];f(A(I),k),f(A(D),k,5),p(A([[242,556],[273,556],[300,583],[319,583]]),T?"#a681d6":"#be805b",4)}const M=[60,87,116,141,159,176,188],w=[245,261,278,294,310,326,341],b=(T,A)=>{const k=(T-3)/3;return[400+k*M[A],w[A]+Math.abs(k)*(28-A*1.4)+Math.max(0,A-3)*4*(1-Math.abs(k))]};ur.forEach((T,A)=>[...T].forEach((k,I)=>{k==="1"&&p([b(I,A),b(I+1,A)],A===3?"#ab9bd4":"#497c9d",A===3?4:3.4)})),dr.forEach((T,A)=>[...T].forEach((k,I)=>{if(k==="1"){const D=b(I,A),B=b(I,A+1),F=(D[1]+B[1])*.5;p([D,[D[0],F],[B[0],F],B],I===3?"#dbad79":"#7096ba",4)}}));for(const[T,A]of[k=>k,r].entries()){const k=T?d:g,I=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];f(A(I),T?"#bc94d5":u,6);const D=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];c(A(D),"#090e20"),p(A(D),T?"#9d85d5":"#71b8c9",5);const B=A([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),F=o.createLinearGradient(0,377,0,426);F.addColorStop(0,"#bc7b36"),F.addColorStop(.48,"#ffd16a"),F.addColorStop(1,"#cca147"),c(B,F),c(A([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),c(A([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),p(A([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),k,4),p(A([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),T?"#ae8ace":"#aadcdf",4.7),p(A([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const te=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[oe,ce]of te.entries()){const ve=A(ce);f(ve,oe===0?k:oe===1?"#8cabc8":"#6971a3",oe===0?5.2:3.5);const[Le,re]=ve.at(-1);o.fillStyle=oe===0?k:"#8497bd",o.fillRect(Le-3,re-3,6,6)}m(A(te[0]).reverse()),m(A(I)),p(A([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),p(A([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}c([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),p([[375,455],[425,455]],"#f3ba9b",4),p([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),f([[172,154],[278,249],[278,267],[293,280],b(0,2)],"#e0aa73",4);const y=new so(n),C=new so(s);y.colorSpace=wt,y.anisotropy=C.anisotropy=8;const _=new Ue({map:y});return _.customProgramCacheKey=()=>"smush-circuit-portrait",_.onBeforeCompile=T=>{T.uniforms.routeMask={value:C},T.uniforms.muralTime=t,T.uniforms.expression=e,T.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;uniform vec4 expression;
`+T.fragmentShader,T.fragmentShader=T.fragmentShader.replace("#include <map_fragment>",`
      vec2 uv=vMapUv;
      // Keep the light paths registered with the moving portrait.
      if(expression.x>0.){
        float lift=expression.x;
        vec2 d=uv-.5;
        float tilt=.077*lift;
        uv+=vec2(-d.y,d.x)*tilt-.048*lift*vec2(0.,1.);
        uv.y-=.054*lift*smoothstep(.63,.84,uv.y);
        vec2 eye=vec2(abs(uv.x-.5)-.164,uv.y-.501);
        float eyelid=1.-smoothstep(.72,1.,length(eye*vec2(10.,17.)));
        uv.y+=eye.y*expression.z*eyelid*5.;
        uv.x-=expression.y*eyelid*.019;
        uv.y+=.024*expression.w*(1.-smoothstep(.02,.095,length(uv-vec2(.5,.353))));
      }
      diffuseColor*=texture2D(map,uv);
      diffuseColor.rgb*=1.+.67*expression.x;
      vec2 engraving=texture2D(routeMask,uv).rg;
      float phase=fract(muralTime*.24-engraving.r);
      float pulse=exp(-pow((phase-.22)/.085,2.));
      diffuseColor.rgb+=vec3(.28,.64,.72)*engraving.g*pulse;
    `)},_}class Xt extends be{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ei;const s=this,a=n.color!==void 0?new K(n.color):new K(8355711),o=n.textureWidth||512,i=n.textureHeight||512,l=n.clipBias||0,r=n.shader||Xt.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,c=new Kn,f=new le,m=new le,h=new le,g=new ft,d=new le(0,0,-1),u=new io,v=new le,x=new le,P=new io,M=new ft,w=this.camera,b=new oo(o,i,{samples:p,type:no}),y=new ke({name:r.name!==void 0?r.name:"unspecified",uniforms:ro.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});y.uniforms.tDiffuse.value=b.texture,y.uniforms.color.value=a,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(C,_,T){if(m.setFromMatrixPosition(s.matrixWorld),h.setFromMatrixPosition(T.matrixWorld),g.extractRotation(s.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),v.subVectors(m,h),v.dot(f)>0===!0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(m),g.extractRotation(T.matrixWorld),d.set(0,0,-1),d.applyMatrix4(g),d.add(h),x.subVectors(m,d),x.reflect(f).negate(),x.add(m),w.position.copy(v),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(f),w.lookAt(x),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(s.matrixWorld),c.setFromNormalAndCoplanarPoint(f,m),c.applyMatrix4(w.matrixWorldInverse),u.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const k=w.projectionMatrix;P.x=(Math.sign(u.x)+k.elements[8])/k.elements[0],P.y=(Math.sign(u.y)+k.elements[9])/k.elements[5],P.z=-1,P.w=(1+k.elements[10])/k.elements[14],u.multiplyScalar(2/u.dot(P)),k.elements[2]=u.x,k.elements[6]=u.y,k.elements[10]=u.z+1-l,k.elements[14]=u.w,s.visible=!1;const I=C.getRenderTarget(),D=C.xr.enabled,B=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(_,w),C.xr.enabled=D,C.shadowMap.autoUpdate=B,C.setRenderTarget(I);const F=T.viewport;F!==void 0&&C.state.viewport(F),s.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),s.material.dispose()}}}Xt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const hn=3,La=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Go(t,e){return new Ue({color:new K(t).multiplyScalar(e)})}function vs(t,e,n,s,a,o){const i=new be(e,n);return i.position.set(s,a,o),i.layers.enable(hn),t.add(i),i}function rt(t,e,n,s,a,o,i,l,r=.08){return vs(t,new qe(o,i,l,1,Math.min(r,o*.25,i*.25,l*.25)),e,n,s,a)}function Ra(t,e,n,s,a,o){const i=new ke({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new K(n)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),l=new be(new je(t,e),i);return l.position.set(s,a,o),l.renderOrder=3,l}function gr(t,e){const n=new Fe({color:t,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),s=new K(e%2===1?"#79547b":"#506c9e"),a=new K(e%2===1?"#361a58":"#263d6b");return n.customProgramCacheKey=()=>"maze-tower",n.onBeforeCompile=o=>{o.uniforms.towerRim={value:s},o.uniforms.towerDusk={value:a},o.vertexShader=`varying vec3 cityWorld;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},n}function vr(t,e,n){const s=new ie,a=Ce(40404),o=La.map(M=>Go(M,2.48)),i=La.map(M=>Go(M,.74)),l=["#171e38","#231d36","#15223b","#201e39"].map(gr),r=["#2d3065","#353072","#323874","#293664"].map(M=>Go(M,.77)),p=["#345488","#6b49a6","#235777","#a75f58"].map(M=>Go(M,.79)),c=new Map;function f(M,w,b,y,C,_,T){c.has(M)||c.set(M,[]),c.get(M).push({x:w,y:b,z:y,sx:C,sy:_,sz:T})}function m(M,w,b,y,C,_,T=0){const A=_>=30,k=(A?r:l)[_%4],I=_*7%5,D=b*(.39+.29*a()),B=y*(.14+.2*a()),F=T+y*.38;rt(s,k,M,F,w,b,y*.76,C,.16),rt(s,k,M+b*.09,T+y*.77,w-.39,b*.79,y*.35,C*.9,.15),rt(s,k,M-b*.07,T+y*.92+B*.1,w-.43,D,B,C*.7,.19),f(i[I],M-b*.07,T+y*.92+B*.61,w-.43,D*.98,.075,C*.7);const N=2+_%3;for(let te=0;te<N;te++){const oe=T+y*(.22+.21*te);f(i[(I+1)%5],M,oe,w+C*.502,b*1.02,.045,.036),te%2===0&&f(i[I],M+b*.498,oe,w,.038,.047,C*.98)}for(const te of[-1,1]){const oe=M+te*b*.394;f(o[I],oe,T+y*.36,w+C*.514,.045,y*.63,.033),_%3!==1&&f(i[(I+1)%5],oe+te*.12,T+y*.39,w+C*.518,.023,y*.56,.023)}const H=Math.max(5,Math.round(y*.86)),ee=3+Math.floor(b*.65);for(let te=0;te<H;te++)for(let oe=0;oe<ee;oe++){if(a()>.77)continue;const ce=(oe+.5)/ee-.5,ve=T+(te+.95)/H*y*.69,Le=a()>.895?(A?i:o)[(_+oe)%5]:p[(_+te)%4];f(Le,M+ce*b*.76,ve,w+C*.503,b/ee*.44,.093+a()*.096,.019),_%4===2&&oe===ee-1&&te%3===0&&f(i[I],M+b*.506,ve,w+.08,.02,.12,C*.57)}if(_%3===1){const te=y*.14;f(i[I],M+b*.12,T+y+te*.53,w-.43,.037,te,.037),f(o[I],M+b*.12,T+y+te*1.04,w-.43,.085,.09,.085)}}for(let M=0;M<22;M++){const w=-51+M*4.79+(a()-.5)*2.7,b=-78-a()*10,y=2.65+a()*3.5,C=11+a()*15;m(w,b,y,C,2.4+a()*3.1,M+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([M,w,b,y],C)=>m(M,w,b,y,3.6+C%3*.75,C+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([M,w,b,y],C)=>m(M,w,b,y,2.1+C%2*1,C,e-1.3));for(const[M,w,b,y]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){rt(s,l[0],M,w,b,y,.5,1.46,.14),f(i[0],M,w+.13,b+.737,y,.042,.034),f(i[3],M,w-.175,b+.737,y,.027,.027);for(let C=0;C<Math.round(y*1.5);C++){const _=M-y*.48+C*.64;f(p[C%4],_,w+.012,b+.747,.39,.15,.022)}}for(const[M,w,b,y,C,_]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){rt(s,l[0],M,w,b,y,C,.16,.12);for(const k of[-1,1])f(i[_],M+k*y*.47,w,b+.103,.029,C*.86,.026),f(i[_],M,w+k*C*.435,b+.103,y*.86,.029,.026);const T=new ot(Math.min(y,C)*.22,.022,7,30);vs(s,T,o[_],M,w+C*.12,b+.115).scale.set(1,.74,1);for(let k=0;k<4;k++)f(k%2?o[_]:i[_],M-.12+k*.1,w-C*.205,b+.115,.063,.105+k*.027,.021)}const d=n(s);for(const M of d.children)M.castShadow=M.receiveShadow=!1,M.layers.enable(hn);t.add(d);const u=new ft,v=new Rt,x=new _o(1,1,1);for(const[M,w]of c){const b=new ht(x,M,w.length);b.layers.enable(hn),w.forEach(({x:y,y:C,z:_,sx:T,sy:A,sz:k},I)=>{v.position.set(y,C,_),v.scale.set(T,A,k),v.updateMatrix(),u.copy(v.matrix),b.setMatrixAt(I,u)}),t.add(b)}t.add(Ra(94,18,"#3830a6",-3,1.5,-76.5),Ra(58,12,"#5634a8",0,1.6,-61.5));const P=[];for(let M=0;M<13;M++){const w=new ie,b=M%5;rt(w,l[0],0,0,0,.82,.15,.31,.055),rt(w,o[b],.13,.008,.162,.3,.05,.032,.01),rt(w,i[b],-.79,-.012,0,1.36,.019,.048,.006),rt(w,o[b],-.42,-.013,0,.64,.032,.051,.008),rt(w,o[(b+1)%5],.33,.014,0,.15,.06,.17,.018),t.add(w),P.push({hull:w,band:M%3,bias:M<3?[.46,.56,.38][M]:a(),speed:.026+a()*.022,near:M<3,direction:M%3===0?-1:1})}return M=>{for(const{hull:w,band:b,bias:y,speed:C,direction:_,near:T}of P){const A=(y+M*C)%1,k=(T?-48.5-b*1.28:-57-b*7.1)+Math.sin(A*Math.PI)*2.3,I=e+(T?4.9+b*1.08:5.8+b*5.4)+y*1.4;w.position.set((A-.5)*(T?60:95)*_,I,k),w.rotation.y=_>0?0:Math.PI}}}function xr(t,e,n,s){const a=new ln(s),o=Xt.ReflectorShader,i=new Xt(a,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:o.uniforms,vertexShader:`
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
      `}}),l=i.onBeforeRender;return i.onBeforeRender=function(r,p,c){c===e&&c.position.z<-20.5&&l.call(this,r,p,c)},i.camera.layers.set(hn),i.position.set(0,n+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=vt,i.material.depthWrite=!1,i.renderOrder=1,t.add(i),i.camera}const Co=4,bn=2.54,wn=1.64;function br(t,e){const n=Math.floor(e/wn);return[Math.floor(t/bn+Math.abs(n%2)*.5),n]}const wr=5.35,Vo=-36.05,xs=1.55,bs=6.95,ws=(xs+bs)/2,Ea=ws-2.175,Mr=ws+2.175,Qo=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],$o=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],Vn=[[8.7,-47],[-9,-47],[-9,-26]],yr=[[0,1.28,Qo],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,$o],[2,1.46,Vn],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Vo],[Ea,Vo]]],[2,wr,[[Ea,Vo],[Mr,Vo]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],Ko=yr.flatMap(([t,e,n,s=!1])=>n.slice(1).map(([a,o],i)=>{const[l,r]=n[i],p=Math.hypot(a-l,o-r);return{ax:l,az:r,bx:a,bz:o,dx:(a-l)/p,dz:(o-r)/p,length:p,zone:t,h:e,mural:s,bays:s?1:Math.max(1,Math.round(p/2.95))}}));function Sr(t,e){return Ko.some(({ax:n,az:s,dx:a,dz:o,length:i})=>{const l=Math.max(0,Math.min(i,(t-n)*a+(e-s)*o));return Math.hypot(t-n-a*l,e-s-o*l)<.63})}function kr(t,e){const a=new Uint8Array(491520),o=e.map(c=>new K(c)),i=16,l=384/i,r=Array.from({length:l*320/i},()=>[]);for(const c of t){const{ax:f,az:m,bx:h,bz:g}=c,d=Math.max(0,Math.floor((Math.min(f,h)-6+12)/32*l)),u=Math.min(l-1,Math.floor((Math.max(f,h)+6+12)/32*l)),v=Math.max(0,Math.floor((Math.min(m,g)-6+51)/30*320/i)),x=Math.min(320/i-1,Math.floor((Math.max(m,g)+6+51)/30*320/i));for(let P=v;P<=x;P++)for(let M=d;M<=u;M++)r[P*l+M].push(c)}for(let c=0;c<320;c++)for(let f=0;f<384;f++){const m=-12+32*(f+.5)/384,h=-51+30*(c+.5)/320;let g=.008,d=.007,u=.024,v=6;for(const P of r[Math.floor(c/i)*l+Math.floor(f/i)]){const{ax:M,az:w,dx:b,dz:y,length:C,zone:_}=P,T=O.clamp((m-M)*b+(h-w)*y,0,C),A=m-M-b*T,k=h-w-y*T,I=Math.sqrt(A*A+k*k);if(v=Math.min(v,I),I>5.6)continue;const D=Math.max(0,I-.44),B=(.62+.38*Math.cos(T/C*P.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-D*D*.64)+.16*Math.exp(-D*.78)),F=o[_];g+=F.r*B,d+=F.g*B,u+=F.b*B}const x=(c*384+f)*4;a[x]=Math.min(255,g*195),a[x+1]=Math.min(255,d*195),a[x+2]=Math.min(255,u*195),a[x+3]=Math.round(Math.min(1,v/6)*255)}const p=new os(a,384,320,ti);return p.minFilter=p.magFilter=ns,p.needsUpdate=!0,p}function Pr(t,e,n){const s=new Fe({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return s.customProgramCacheKey=()=>"maze-machined-deck",s.onBeforeCompile=a=>{a.uniforms.irradiance={value:t},a.uniforms.deckClock=e,a.uniforms.trailTile=n,a.vertexShader=`varying vec3 deckWorld;
`+a.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`uniform sampler2D irradiance; uniform float deckClock; uniform vec4 trailTile; varying vec3 deckWorld;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=deckWorld.xz, panelSpan=vec2(${bn},${wn});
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
    `),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(.81,.43+.17*variation,topPlate);
    `),a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      float wire=1.-smoothstep(.014,.030+aa,abs(wallDistance-.87));
      float shoulder=exp(-abs(wallDistance-.87)*13.);
      float current=pow(.5+.5*cos((p.x*.51-p.y*.69)-deckClock*1.55),10.);
      vec3 tint=lighting.rgb/max(.095,max(lighting.r,max(lighting.g,lighting.b)));
      float engraving=(1.-smoothstep(.008,.018+aa,abs(edge-.105)))*step(.62,variation)*smoothstep(.30,.70,q.x);
      totalEmissiveRadiance+=vec3(.057,.035,.107)*topPlate
        +lighting.rgb*(.070+.34*contact)*(.58+.42*topPlate)
        +tint*((.12+current*.75)*wire+.042*shoulder)
        +(.2+tint)*engraving*.095;
      if(all(equal(id,trailTile.xy))){
        vec3 ink=trailTile.w<0.?vec3(1.,.028,.09):trailTile.w>0.?vec3(1.,.47,.035):vec3(.018,1.,.66);
        float lit=clamp(trailTile.z*topPlate,0.,1.);
        diffuseColor.rgb*=1.-lit*.82;
        totalEmissiveRadiance*=1.-lit*.61;
        totalEmissiveRadiance+=ink*lit*(.74+lip*2.7+1.45*exp(-edge*7.));
      }
    `)},s}function Cr(t,e,n,s){return new ke({uniforms:{clock:s,ink:{value:new K(t)},fringe:{value:new K(e)}},vertexShader:`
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
        ${n===0?`
          // Layered bus bars fold into narrow channels at the ends.
          float bend=smoothstep(.24,.42,mid.x)-smoothstep(.75,.91,mid.x);
          float rail=abs(abs(mid.y-.50)-(.15+.11*bend));
          float courier=pow(.5+.5*cos(phase+deep.x*5.),12.);
          c=vec3(.004,.027,.052)+ink*(.18+.17*cell+arc(rail,7.)*.37);
          c+=ink*arc(rail,62.)*(.72+courier*2.3)+fringe*arc(rail-.073,67.)*.72;
        `:n===1?`
          // Refractive lamellae run diagonally behind the cover.
          float folds=deep.x*6.0+deep.y*.68+.14*sin(phase*.7);
          float fin=fract(folds);
          float intensity=.5+.5*cos(mid.x*4.+phase-deep.y*1.4);
          c=vec3(.025,.009,.085)+mix(ink,fringe,fin*.64)*
            (.17+.53*pow(fin,2.)+arc(fin-.91,19.)*(.32+intensity*.89));
          c+=ink*arc(mid.y-.27-.19*mid.x,22.)*(.25+intensity);
        `:n===3?`
          float ranks=fract(deep.x*15.+.28*deep.y);
          float mask=smoothstep(.2,.3,ranks)*(1.-smoothstep(.75,.85,ranks));
          c=mix(c,ink*(.11+mask*(.31+.75*arc(deep.y-.5,6.))),.70);
        `:""}
        float lip=arc(panel.y-.045,47.)+arc(panel.y-.957,61.);
        c+=ink*(lip*.87+.095*pow(1.-abs(dot(view,basis[2])),2.));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function zr(t,e){return new ke({uniforms:{clock:t,well:e},vertexShader:`
    varying vec3 wp; void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}
  `,fragmentShader:`
    uniform float clock,well;varying vec3 wp;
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
      c+=vec3(1.,.56,.08)*well*(.65+dial(p,1.28));
      float rim=dial(p,1.47);c+=vec3(.89,.29,.08)*rim*1.5;
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}function Tr(t,e,n){t.customProgramCacheKey=()=>"maze-anodized-metal",t.onBeforeCompile=s=>{s.uniforms.mazeLight={value:e},s.uniforms.deckY={value:n},s.vertexShader=`varying vec3 casingWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
casingWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform sampler2D mazeLight;uniform float deckY;varying vec3 casingWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec2 coords=(casingWorld.xz-vec2(-12.,-51.))/vec2(32.,30.);
      vec3 bounce=texture2D(mazeLight,clamp(coords,0.,1.)).rgb;
      float up=casingWorld.y-deckY;
      float grazing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.4);
      float facing=.65+.35*abs(inverseTransformDirection(normal,viewMatrix).x);
      float lobe=exp(-abs(up-1.18)*1.9)+.52*exp(-abs(up-.17)*3.);
      totalEmissiveRadiance+=bounce*facing*((.033+.098*lobe)+.16*grazing);
    `)}}const wo=["#29dcf2","#846cff","#cf50af","#a78ada"],_r=["#8984ff","#ee8cdb","#ff93c4","#ffca82"];function Yt(t,e=1){return new Ue({color:new K(t).multiplyScalar(e)})}function Qt(t,e,n){return new Fe({color:t,roughness:e,metalness:n,envMapIntensity:.67})}function Dr(t,e,n){const s=t*.5,a=e*.5,o=Math.min(n,e*.4,t*.21),i=new Ot;return i.moveTo(-s+o,-a),i.lineTo(s-o*.42,-a),i.lineTo(s,-a+o*.42),i.lineTo(s,a-o),i.lineTo(s-o,a),i.lineTo(-s+o*.42,a),i.lineTo(-s,a-o*.42),i.lineTo(-s,-a+o),i.closePath(),i}function Ar(t,e,n,s){const a=e.terrace,o=new ie,i=new Map,l={value:0},r=Qt("#263351",.37,.56),p=Qt("#465473",.36,.63),c=Qt("#121b32",.46,.41),f=Qt("#848aa2",.27,.72),m=["#22586c","#494580","#664060","#665460"].map(R=>Qt(R,.32,.55)),h=wo.map(R=>Yt(R,2.2)),g=wo.map(R=>Yt(R,.63)),d={tile:{value:new io},well:{value:0},cat:{value:new io(0,0,0,0)}},u=Qt("#101044",.59,.18),v=Yt("#79a0ff",1.64),x=mr(l,d.cat),P=wo.map((R,j)=>Cr(R,_r[j],j,l)),M=kr(Ko,wo),w=Pr(M,l,d.tile);for(const R of[r,p,c,f,...m])Tr(R,M,a);const b=new Map,y=new Map,C=new ie,_=new ie;let T=i;function A(R,j,U,V,Y,Q=0){Q&&R.rotateY(Q),R.translate(U,V,Y),T.has(j)||T.set(j,[]);const J=R.index?R.toNonIndexed():R;T.get(j).push(J),R.index&&R.dispose()}function k(R,j,U,V,Y,Q,J,pe=.025,ne=0){const ze=pe?new qe(V,Y,Q,1,Math.min(pe,V*.24,Y*.24,Q*.24)):new _o(V,Y,Q);A(ze,J,R,j,U,ne)}const I=e.center(e.exit),D=-26.26,B=[[I-2.63,D],[I+2.63,D]],F=[...Qo,...B,...$o,...Vn.slice(1,-1)],N=new Ot(F.map(([R,j])=>new Se(R,-j))),H=new to(N,{depth:.56,bevelEnabled:!1});H.rotateX(-Math.PI/2),A(H,r,0,a-.56,0);const ee=new ln(N);ee.rotateX(-Math.PI/2),A(ee,w,0,a+.003,0);function te(R,j){let U=!1;for(let V=0,Y=F.length-1;V<F.length;Y=V++){const[Q,J]=F[V],[pe,ne]=F[Y];J>j!=ne>j&&R<Q+(j-J)*(pe-Q)/(ne-J)&&(U=!U)}return U}const oe=[[Qo.at(-1),B[0]],[B[1],$o[0]]];for(const[[R,j],[U,V]]of oe){const Y=Math.hypot(U-R,V-j),Q=-Math.atan2(V-j,U-R);k((R+U)/2,a+.16,(j+V)/2,Y,.32,.18,p,.03,Q),k((R+U)/2,a+.325,(j+V)/2,Y,.022,.11,v,.008,Q)}k(I,a-.17,-24.65,5.55,.34,4.76,r),k(I,a-.047,-24.65,5.5,.098,4.73,w),k(2.5,a-.94,-40,47,.18,39,Yt("#10122f"),.07);for(const R of[-1,1]){const j=I+R*2.63;k(j,a+.19,-24.59,.19,.38,4,p),k(j,a+.39,-24.59,.08,.035,3.98,h[0],.012)}function ce(R,j,U,V,Y,Q,J,pe,ne,ze){const ye=Dr(Q,J,pe),Re=ne?new to(ye,{depth:ne,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new ln(ye);if(!ne){const Te=Re.attributes.uv,fe=Re.attributes.position;for(let we=0;we<fe.count;we++)Te.setXY(we,fe.getX(we)/Q+.5,fe.getY(we)/J+.5)}A(Re,ze,R.ax+R.dx*j-R.dz*V*Y,a+U,R.az+R.dz*j+R.dx*V*Y,-Math.atan2(R.dz,R.dx)+(Y<0?Math.PI:0))}for(const R of Ko){T=R.mural?y:i;const{ax:j,az:U,bx:V,bz:Y,length:Q,dx:J,dz:pe,h:ne,zone:ze,bays:ye}=R,Re=-Math.atan2(pe,J),Te=(fe,we,_e,We,De,Ke,yt,nt)=>k(j+J*fe-pe*_e,a+we,U+pe*fe+J*_e,We,De,Ke,yt,nt,Re);Te(Q*.5,ne*.5,0,Q+.18,ne,.61,c,.08),Te(Q*.5,.12,0,Q+.26,.23,.87,r,.055),Te(Q*.5,ne-.04,0,Q+.23,.15,.79,u,.045);for(const fe of[-1,1]){Te(Q*.5,.185,.418*fe,Q+.17,.043,.035,g[ze],.009),Te(Q*.5,ne+.043,.377*fe,Q+.25,.051,.075,v,.012);const we=Q/ye;for(let _e=0;_e<ye;_e++){const We=(_e+.5)*we,De=we-.11;if(ce(R,We,ne*.52,.309,fe,De,ne*.8,.22,.059,m[ze]),De<.84)continue;if(R.mural){ce(R,We,ne*.54,.392,fe,De*.963,ne*.83,.23,.031,p),ce(R,We,ne*.54,.445,fe,De*.93,ne*.79,.19,0,x);continue}const Ke=De*.87,yt=ne*.33,nt=ne*.62;ce(R,We,nt,.388,fe,Ke,yt,.18,.027,f),ce(R,We,nt,.435,fe,Ke-.065,yt-.047,.15,0,c),ce(R,We,nt,.437,fe,Ke-.18,yt-.129,.12,0,P[ze]),ce(R,We-.025,ne*.304,.392,fe,De*.86,ne*.165,.1,.048,r),ce(R,We,ne*.848,.386,fe,De*.9,ne*.092,.064,.042,p);const Ro=We+fe*De*.24;Te(Ro,ne*.298,.452*fe,De*.21,.031,.018,h[ze],.006);for(let Et=0;Et<3;Et++)Te(We-fe*(De*.3-Et*.073),ne*.305,.451*fe,.027,ne*.08,.014,c,.004)}}for(const[fe,we]of[[j,U],[V,Y]])k(fe,a+ne*.5,we,.6,ne+.01,.6,r,.095,Re),k(fe,a+ne+.047,we,.8,.048,.8,v,.022,Re),k(fe,a+ne+.075,we,.64,.026,.64,u,.014,Re)}T=i;for(const R of Ko.filter(({length:j,h:U,zone:V})=>j>3.8&&U>=1.8&&V<2)){const{ax:j,az:U,dx:V,dz:Y,length:Q,h:J,zone:pe}=R,ne=-Math.atan2(Y,V),ze=Math.min(2.44,Q*.52),ye=Q*.19,Re=7;for(let Te=0;Te<Re;Te++){const fe=Te/(Re-1),we=ye+fe*ze,_e=.17+.53*Math.sin(fe*Math.PI*.78),We=new qe(.095,_e,.49,1,.031);We.rotateZ(-.38);const De=j+we*V,Ke=U+we*Y;A(We,p,De,a+J+_e*.41,Ke,ne),k(De+.16*_e*V,a+J+_e*.85,Ke+.16*_e*Y,.107,.034,.43,Te===Re-1?h[pe]:g[pe],.007,ne)}}const ve=new le(.2126,.7152,.0722),Le=Yt(wo[1],2.2),re=R=>new le(R.color.r,R.color.g,R.color.b).dot(ve);Le.color.multiplyScalar(re(h[0])/re(Le));function Ge(R,j,U,V,Y,Q){const J=[[0,0],[.35,0],[.35,U-.99],[.98,U-.38],[V,U-.38],[V+.2,U-.17],[V+.2,U],[.8,U],[0,U-.83]],pe=new Ot;J.forEach(([ye,Re],Te)=>pe[Te?"lineTo":"moveTo"](ye*Y,Re)),pe.closePath();const ne=new to(pe,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});A(ne,r,R,a,j-.16);const ze=[[.22,.36],[.22,U-.93],[.9,U-.25],[V+.03,U-.25]];for(let ye=1;ye<ze.length;ye++){const[Re,Te]=ze[ye-1],[fe,we]=ze[ye],_e=new qe(Math.hypot(fe-Re,we-Te)+.016,.048,.042,1,.012);_e.rotateZ(Math.atan2(we-Te,(fe-Re)*Y)),A(_e,Q,R+(Re+fe)*.5*Y,a+(Te+we)*.5,j+.244)}return{x:R+.15*Y,z:j}}T=b;const Oe=[];for(const[R,j,U]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])Oe.push(Ge(xs,R,j,U,1,h[0]),Ge(bs,R,j,U,-1,Le));T=i;const Mt=new Ye(1.62,1.62,.018,72);A(Mt,p,2.9,a+.013,-39.7);const He=new lo(1.48,88);He.rotateX(-Math.PI*.5),A(He,zr(l,d.well),2.9,a+.026,-39.7);for(let R=0;R<32;R++){const j=Math.PI*2*R/32;k(2.9+1.55*Math.cos(j),a+.025,-39.7+1.55*Math.sin(j),R%4===0?.085:.045,.012,.025,R%4===0?h[3]:f,.002,-j)}const Me={x:3.55,y:a+6.08,z:-50.65},Xe=(R,j,U)=>A(new ot(R,j,12,108),U,Me.x,Me.y,Me.z);Xe(2.73,.185,r),Xe(2.75,.066,Yt("#87f1ff",2.15)),Xe(2.48,.034,h[1]);for(let R=0;R<3;R++){const j=new ot(3.03,.037,7,48,Math.PI*.41);j.rotateZ(R*Math.PI*(2/3)+.45),A(j,R===1?h[3]:h[2],Me.x,Me.y,Me.z+.19)}for(let R=0;R<8;R++){const j=R*Math.PI*.25-.13,U=Me.x+Math.cos(j)*2.72,V=Me.y+Math.sin(j)*2.72,Y=new qe(.18,.37,.37,2,.042);Y.rotateZ(j),A(Y,p,U,V,Me.z+.045)}const Ve=new ie;for(const[R,j]of[[.79,g[2]],[1.06,h[0]]]){const U=new be(new ot(R,.022,7,52),j);U.rotation.x=R,Ve.add(U)}const Z=new be(new po(.41,1),h[2]);Z.scale.y=1.57,Ve.add(Z),Ve.traverse(R=>R.layers.enable(3)),Ve.position.set(Me.x,Me.y,Me.z),o.add(Ve),o.add(C,_);for(const[R,j]of[[i,o],[b,C],[y,_]])for(const[U,V]of R){const Y=dn(V);if(!Y)throw new Error("Could not merge maze geometry.");const Q=new be(Y,U);Q.receiveShadow=U===w||U===r,U!==w&&Q.layers.enable(3),j.add(Q),V.forEach(J=>J.dispose())}o.traverse(R=>R.layers.enable(Co)),t.traverse(R=>{R.isLight&&R.layers.enable(Co)});const he=vr(o,a,s),me=xr(o,n,a,N);return t.add(o),{reflections:o.children.filter(R=>R.isInstancedMesh&&me.layers.test(R.layers)).map(R=>({object:R,view:me})),overhead(R){C.visible=R<.95,_.scale.y=1-.61*R,_.position.y=a*(1-_.scale.y)},signal:d,outerRim:[B[1],...$o,...Vn.slice(1,-1),...Qo,B[0]],onFloor(R,j){return j>=D?Math.abs(R-I)<2.43:te(R,j)},blocked(R,j){for(const[[U,V],[Y,Q]]of oe){const J=Y-U,pe=Q-V,ne=O.clamp(((R-U)*J+(j-V)*pe)/(J*J+pe*pe),0,1);if(Math.hypot(R-U-J*ne,j-V-pe*ne)<.29)return!0}return j>-26.75&&j<-22.43&&Math.abs(Math.abs(R-I)-2.63)<.26||Oe.some(U=>Math.abs(U.x-R)<.36&&Math.abs(U.z-j)<.39)?!0:Sr(R,j)},update(R){l.value=R,he(R),Ve.rotation.set(.19*Math.sin(R*.4),R*.36,R*.17)}}}const{lerp:_t}=O,ue=t=>Math.sin(Math.PI*t),St=t=>new K(t);function Ir(){const e=new Uint8Array(16384);for(let s=0;s<64;s++)for(let a=0;a<64;a++){const o=Math.cos(a*Math.PI*.5),i=Math.cos(s*Math.PI*.5),l=(Math.floor(a/4)+Math.floor(s/4))%2,r=Math.round(244+(l?o+.34*i:i+.34*o)*6+Math.sin((a*3+s)*Math.PI/16)*1.8);e.set([r,r,r,255],(s*64+a)*4)}const n=new os(e,64,64);return n.wrapS=n.wrapT=ni,n.repeat.set(6,5),n.magFilter=ns,n.minFilter=ai,n.generateMipmaps=!0,n.anisotropy=4,n.colorSpace=wt,n.needsUpdate=!0,n}function kt(t,e,n,s,a,o){const i=new je(1,1,n,s),l=i.attributes.position,r=i.attributes.uv,p=[];for(let c=0;c<l.count;c++){const f=r.getX(c),m=r.getY(c),h=a(f,m),g=o(f,m);l.setXYZ(c,h.x,h.y,h.z),p.push(g.r,g.g,g.b)}return i.setAttribute("color",new de(p,3)),i.computeVertexNormals(),G(t,i,e)}function Ze(t,e,n,s,a=22){const o=Array.from({length:a+1},(i,l)=>e(l/a));return G(t,new $e(new Qe(o),a*2,n,6,!1),s)}function lt(t,e,n){const s=_t(1.6,1.75,n)-.125*ue(n),a=.18+.065*(1-ue(n))+.029*Math.cos(4*Math.PI*n),o=n+.26*(1-e),i=(.082*Math.sin(4*Math.PI*o)+.031*Math.sin(8*Math.PI*o+.5))*ue(e)*(.38+.62*ue(n)),l=n-(.1+.48*(1-e)),r=.08*(Math.exp(-(l*l)/.006)-.58*Math.exp(-((l+.1)**2)/.012))*ue(e),p=.05*ue(e)+i+r;return L(t*(e*(1.19-.074*ue(n))+.77*p),_t(s,a,e)-.05*ue(e)+.61*p,_t(-1.09,1.12,n)+.043*ue(e)*(2*n-1))}function Mo(t,e,n){const s=lt(t,n,1),a=Math.exp(-((n-.66)**2)/.022),o=s.x*(.52+.34*a),i=.087*Math.sin(e*3*Math.PI+n*1.35)*ue(e)*ue(n)*(1-.68*a);return L(_t(s.x,o,e),s.y-.072*e*n+.035*i,s.z+.026+.107*e*n+i)}function Lr(t){const e=new ie,n=Ir(),s=new Fe({map:n,vertexColors:!0,side:Be,roughness:.89,bumpMap:n,bumpScale:.0014}),a=s.clone();a.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},a.customProgramCacheKey=()=>"backlit-tent-door";const o=St("#af462a"),i=St("#e97b41"),l=St("#ff9a52"),r=St("#653b36"),p=St("#a3543e"),c=q("#bc673c"),f=q("#753f32"),m=q("#c9a478"),h=q("#76462f"),g=q("#586162"),d=G(e,new qe(2.22,.14,2.1,2,.046),q("#513c39"),0,.095,-.015);d.name="Groundsheet and raised floor";for(const y of[-1,1]){kt(e,s,32,40,(D,B)=>lt(y,D,B),(D,B)=>{const F=.16+.32*D+.14*ue(B)+.07*Math.sin(4*Math.PI*(B+.26*(1-D)))*ue(D),N=Math.exp(-((B-(.63-.45*D))**2)/.018)*ue(D),H=Math.exp(-((B-(.49-.42*D))**2)/.014)*ue(D);return i.clone().lerp(o,F+.44*N).lerp(l,.21*(1-D)+.12*B+.37*H)}),kt(e,s,6,28,(D,B)=>{const F=lt(y,1,B);return F.x-=y*.085*(1-D),F.y=_t(t(F.x,F.z)-.013,F.y,D),F},(D,B)=>r.clone().lerp(p,.12+.51*D+.09*ue(B))),Ze(e,D=>lt(y,1,D),.016,f);for(const D of[.33,.69])Ze(e,B=>{const F=lt(y,B,D);return F.x+=y*.004,F.y+=.004,F},.006,c);kt(e,s,20,25,(D,B)=>Mo(y,D,B),(D,B)=>i.clone().lerp(o,.25+.37*ue(D)*ue(B)).lerp(l,.09+.19*D)),Ze(e,D=>Mo(y,1,D),.012,c),Ze(e,D=>Mo(y,0,D),.014,f);const C=Mo(y,.6,.66);Pe(e,C.clone().add(L(-.062,-.016,.016)),C.clone().add(L(.062,.016,.016)),.011,.011,m);const _=(D,B)=>Math.sin(2*Math.PI*(D*(1.72+.34*B)+.23*Math.sin(B*3.3)+.36*B+.046*y)),T=(D,B)=>{const F=.99*(1-B)+.008,N=Math.max(0,1-B/.67),H=.35*N**.86*(1+.11*Math.sin(8*B+y)),ee=_(D,B)*ue(D)*(.24+.76*ue(.93*B))*(1-.65*B);return L(y*_t(H,F,D),.147+1.4*B+.02*ee,.838+.037*ue(B)+.092*ee-.068*N*(1-D))},A=St("#9e4227"),k=St("#ed8b2f"),I=St("#ffd46b");kt(e,a,36,32,T,(D,B)=>{const F=T(D,B),N=Math.exp(-((F.x+.08)**2/.37+(F.y-.58)**2/.34)),H=.26+.46*N+.26*_(D,B)*ue(D)+.08*B;return A.clone().lerp(k,H).lerp(I,N*(.29+.23*_(D,B)))}),Ze(e,D=>T(1,D),.011,c),Ze(e,D=>T(0,D*.67),.008,h),y===1&&Ze(e,D=>T(0,.67+D*.33),.006,c),Ze(e,D=>T(D,0),.013,f),kt(e,s,6,16,(D,B)=>{const F=T(1,B);return F.x-=y*.1*ue(D)*ue(B),F.z-=D*1.8,F.y-=.058*D*B,F},(D,B)=>o.clone().lerp(r,.2+.37*D+.26*(1-B)));for(const D of[0,1]){kt(e,s,6,8,(N,H)=>{const ee=D===1?1-N*(.124*(1-H)+.002):N*(.124*(1-H)+.002),te=lt(y,.84+.15*(1-H),ee);return te.x+=y*.006,te.y+=.004,te},(N,H)=>p.clone().lerp(o,.34+.2*H));const B=lt(y,.97,D),F=L(y*1.44,0,D===1?1.36:-1.27);F.y=t(F.x,F.z)+.027,Ze(e,N=>B.clone().lerp(F,N).add(L(0,-.025*ue(N),0)),.007,m,6),Pe(e,F.clone().add(L(0,-.054,0)),F.clone().add(L(y*.022,.043,.01)),.011,.01,g)}}kt(e,s,64,6,(y,C)=>{const _=2*y-1,T=lt(Math.sign(_),Math.abs(_),0);return T.x-=_*.085*(1-C),T.z+=.026*ue(y)*ue(C),T.y=_t(t(T.x,T.z)-.013,T.y,C),T},(y,C)=>p.clone().lerp(i,.14+.32*C));for(const y of[-1,1])Ze(e,C=>lt(y,C,0),.012,f,32),kt(e,s,10,8,(C,_)=>{const T=Mo(y,C,1),A=T.x*(.93+.07*_),k=T.z-.14*(1-_)-.02;return L(A,_t(t(A,k)-.012,T.y,_),k)},(C,_)=>r.clone().lerp(p,.42*_));const u=q("#526868"),v=q("#415658");G(e,new qe(.52,.075,1.38,3,.035),u,-.42,.198,-.12);for(const y of[-.64,-.39,-.14,.11,.36])Ze(e,C=>L(-.666+.493*C,.235+.004*ue(C),y+.016*ue(C)),.0035,v,8);const x=G(e,new Ye(.094,.094,.5,22),u,-.42,.28,-.69);x.rotation.z=Math.PI*.5;const P=-.055,M=.49,w=q("#574536");G(e,new Ye(.074,.081,.035,12),w,P,.18,M);const b=new Fe({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return G(e,new oi(.049,.059,3,12),b,P,.267,M),G(e,new Qn(.077,.047,12),w,P,.351,M),Ze(e,y=>L(P+.057*Math.cos(y*Math.PI),.346+.071*Math.sin(y*Math.PI),M),.005,w,14),Ze(e,y=>lt(1,0,y),.017,c),e}function Rr(){const t=new ie,e={value:0},n=Ce(97),s=new ke({uniforms:{time:e},side:Be,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let a=0;a<8;a++){const o=a*2.4,i=a===0?0:.2*n(),l=a===0?.88:.28+.48*n(),r=new Ye(.003,.11+.035*n(),l,9,8,!0),p=r.attributes.position;for(let f=0;f<p.count;f++){const m=r.attributes.uv.getY(f),h=1+.74*Math.sin(Math.PI*m);p.setXYZ(f,p.getX(f)*h+.1*Math.sin(o)*m*m,p.getY(f)+l/2,p.getZ(f)*h+.14*Math.cos(o)*m*m)}const c=new be(r,s);c.position.set(i*Math.sin(o),0,i*Math.cos(o)),t.add(c)}return{group:t,time:e}}const Jo={west:-19.5,east:17.5,south:21.5,north:-16},Jt={x:-6.45,z:-10.5};function Er(t,e){const{west:n,east:s,south:a,north:o}=Jo;if(!e)return[[n,a],[s,a],[s,o],[n,o]];const i=[],l=[];for(let r=0;r<=16;r++){const p=O.lerp(t.entrance,t.exit,r/16),c=t.center(p),f=t.width(p)+.55;i.push([c-f,p]),l.push([c+f,p])}return[[n,a],[s,a],[s,t.entrance],...l,...e.outerRim,...i.reverse(),[Jt.x,t.entrance],[Jt.x,Jt.z],[n,Jt.z]]}function Br(t){const e=t.map(([d,u])=>new Se(d,u)),n=.78,s=t.map(([d,u],v)=>{const x=e[v].clone().sub(e[(v+e.length-1)%e.length]).normalize(),P=e[(v+1)%e.length].clone().sub(e[v]).normalize(),M=n/Math.max(.42,1+x.dot(P));return new Se(d-M*(x.y+P.y),u+M*(x.x+P.x))}),a=new si().setFromPoints(s).getCenter(new Se),o=Math.max(...s.map(d=>d.distanceTo(a))),i=s.length,l=[0],r=[],p=[],c=[];for(let d=0;d<i;d++)l.push(l[d]+s[d].distanceTo(s[(d+1)%i]));const f=Math.round(l[i]/1.55);function m(d,u,v){for(let x=0;x<=i;x++){const P=s[x%i];r.push(a.x+(P.x-a.x)*d,u,a.y+(P.y-a.y)*d),p.push(l[x]/l[i]*f,v)}}const h=9;m(1,-10,(-10-h)/1.6);for(let d=0;d<=24;d++){const u=d*Math.PI/48;m(Math.cos(u),h+o*.64*Math.sin(u),u*o/1.6)}for(let d=0;d<25;d++)for(let u=0;u<i;u++){const v=d*(i+1)+u,x=v+i+1;c.push(v,x,v+1,v+1,x,x+1)}const g=new Ne;return g.setAttribute("position",new de(r,3)),g.setAttribute("uv",new de(p,2)),g.setIndex(c),g}function Fr(t,e,n){const s=Er(e,n),a=matchMedia("(prefers-reduced-motion: reduce)"),o={contact:{value:new le},age:{value:1},still:{value:0}},i=new ke({uniforms:o,transparent:!0,depthWrite:!1,side:Be,blending:vt,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),l=new be(Br(s),i);l.name="Finale boundary dome",l.renderOrder=3,l.visible=!1,t.add(l);let r=-1/0;return{blocked(p,c,f,m){let h=!1;for(let g=0,d=s.length-1;g<s.length;d=g++){const[u,v]=s[g],[x,P]=s[d];v>c!=P>c&&p<(x-u)*(c-v)/(P-v)+u&&(h=!h)}return h?!1:(m-r<1.12||(r=m,o.contact.value.copy(f),l.visible=!0),!0)},update(p){const c=p-r;l.visible=c<1,o.age.value=Math.min(1,c),o.still.value=a.matches?1:0}}}const en={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ur=new as(-1,1,1,-1,0,1);class Wr extends Ne{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const jr=new Wr;class Mn{constructor(e){this._mesh=new be(jr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ur)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class aa extends uo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof ke?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ro.clone(e.uniforms),this.material=new ke({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Mn(this.material)}render(e,n,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ba extends uo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,s){const a=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let i,l;this.inverse?(i=0,l=1):(i=1,l=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),o.buffers.stencil.setFunc(a.ALWAYS,i,4294967295),o.buffers.stencil.setClear(l),o.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(a.EQUAL,1,4294967295),o.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),o.buffers.stencil.setLocked(!0)}}class Nr extends uo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Gr{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const s=e.getSize(new Se);this._width=s.width,this._height=s.height,n=new oo(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:no}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new aa(en),this.copyPass.material.blending=ii,this.clock=new ri}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let s=!1;for(let a=0,o=this.passes.length;a<o;a++){const i=this.passes[a];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),i.needsSwap){if(s){const l=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Ba!==void 0&&(i instanceof Ba?s=!0:i instanceof Nr&&(s=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const s=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(s,a),this.renderTarget2.setSize(s,a);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(s,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Vr extends uo{constructor(e,n,s=null,a=null,o=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=s,this.clearColor=a,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new K}render(e,n,s){const a=e.autoClear;e.autoClear=!1;let o,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=a}}const qr={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Se(1/1024,1/512)}},vertexShader:`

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

		}`};class Or extends aa{constructor(){super(qr)}setSize(e,n){this.material.uniforms.resolution.value.set(1/e,1/n)}}const qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Xr extends uo{constructor(){super(),this.uniforms=ro.clone(qo.uniforms),this.material=new li({name:qo.name,uniforms:this.uniforms,vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader}),this._fsQuad=new Mn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ci.getTransfer(this._outputColorSpace)===fi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===di?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Hr={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Dt extends uo{constructor(e,n=1,s,a){super(),this.strength=n,this.radius=s,this.threshold=a,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new oo(o,i,{type:no}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new oo(o,i,{type:no});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new oo(o,i,{type:no});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),o=Math.round(o/2),i=Math.round(i/2)}const l=Hr;this.highPassUniforms=ro.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[6,10,14,18,22];o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Se(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ro.clone(en.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:en.vertexShader,fragmentShader:en.fragmentShader,blending:vt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new Ue,this._fsQuad=new Mn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let s=Math.round(e/2),a=Math.round(n/2);this.renderTargetBright.setSize(s,a);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(s,a),this.renderTargetsVertical[o].setSize(s,a),this.separableBlurMaterials[o].uniforms.invSize.value=new Se(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2)}render(e,n,s,a,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=Dt.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=Dt.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const n=[],s=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(s*s))/s);return new ke({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new ke({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Dt.BlurDirectionX=new Se(1,0);Dt.BlurDirectionY=new Se(0,1);function Zr(t){for(const a of[t.renderTargetBright,...t.renderTargetsHorizontal,...t.renderTargetsVertical])a.depthBuffer=!1;const e=t.separableBlurMaterials[0],n=e.uniforms.gaussianCoefficients.value,s=[];for(let a=0;a<n.length;a+=2){const o=a===0?n[a]/2:n[a],i=n[a+1]??0;s.push(new Se(a+i/(o+i),o+i))}e.defines.PAIR_COUNT=s.length,e.uniforms.pairs={value:s},e.fragmentShader=`
    varying vec2 vUv;
    uniform sampler2D colorTexture;
    uniform vec2 invSize;
    uniform vec2 direction;
    uniform vec2 pairs[PAIR_COUNT];

    void main() {
      vec3 sum = vec3(0.0);
      for (int i = 0; i < PAIR_COUNT; ++i) {
        vec2 offset = direction * invSize * pairs[i].x;
        sum += (texture2D(colorTexture, vUv + offset).rgb +
                texture2D(colorTexture, vUv - offset).rgb) * pairs[i].y;
      }
      gl_FragColor = vec4(sum, 1.0);
    }`}class Yr extends Dt{constructor(e){super(new Se(1,1),.28,.38,1.24),Zr(this),this.quad=new Mn(null),e.uniforms.glow={value:this.renderTargetsHorizontal[0].texture},e.material.fragmentShader=e.material.fragmentShader.replace("uniform sampler2D tDiffuse;","uniform sampler2D tDiffuse, glow;").replace("gl_FragColor = texture2D( tDiffuse, vUv );",`
        vec4 light = texture2D(glow, vUv);
        gl_FragColor = texture2D(tDiffuse, vUv) + vec4(light.rgb * light.a, light.a);
      `)}draw(e,n,s){this.quad.material=n,e.setRenderTarget(s),this.quad.render(e)}render(e,n,s){this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.draw(e,this.materialHighPassFilter,this.renderTargetBright);let a=this.renderTargetBright;for(let i=0;i<this.nMips;i++){const l=this.separableBlurMaterials[i];l.uniforms.colorTexture.value=a.texture,l.uniforms.direction.value=Dt.BlurDirectionX,this.draw(e,l,this.renderTargetsHorizontal[i]),l.uniforms.colorTexture.value=this.renderTargetsHorizontal[i].texture,l.uniforms.direction.value=Dt.BlurDirectionY,a=this.renderTargetsVertical[i],this.draw(e,l,a)}const o=this.compositeMaterial.uniforms;o.bloomStrength.value=this.strength,o.bloomRadius.value=this.radius,o.bloomTintColors.value=this.bloomTintColors,this.draw(e,this.compositeMaterial,this.renderTargetsHorizontal[0])}dispose(){this.quad.dispose(),super.dispose()}}function Qr(t){const e=t.onBeforeRender,n=new ft,s=new ft,a=1/30;let o=-1/0;t.onBeforeRender=function(i,l,r){const p=t.material.uniforms.clock.value,c=n.equals(r.matrixWorld)&&s.equals(r.projectionMatrix);if(!t.forceUpdate&&c&&p+5e-4<o)return;const f=l.matrixWorldAutoUpdate;l.matrixWorldAutoUpdate=!1;try{e.call(t,i,l,r)}finally{l.matrixWorldAutoUpdate=f}n.copy(r.matrixWorld),s.copy(r.projectionMatrix),o=c&&Math.abs(p-o)<a?o+a:p+a}}const Ee={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},Nt=2.8,$r=44.95,{smoothstep:Gt,lerp:qn}=O;function gt(t){const e=Math.max(0,t-Nt),n=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),s=1.49+.47*Gt(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:n,half:s}}function Kr(t,e){const n=(t-Ee.x)/Ee.rx,s=(e-Ee.z)/Ee.rz,a=Math.atan2(s,n);return Math.hypot(n,s)/(1+.047*Math.sin(5*a+.5)+.033*Math.cos(3*a-.9)+.021*Math.sin(8*a))}function ut(t,e){const n=Kr(t,e);if(e<Nt)return n;const{center:s,half:a}=gt(e),o=Math.abs(t-s)/a,i=Gt(e,Nt,Nt+1),l=Math.max(0,.38-Math.abs(n-o));return qn(n,Math.min(n,o)-l*l/(4*.38),i)}function Jr(t){const s=[],a=[],o=[],i=[],l=Ee.z-Ee.rz*1.33;for(let p=0;p<=246;p++){const c=qn(l,$r,p/246),{center:f,half:m}=gt(c),h=(c-Ee.z)/(Ee.rz*1.33),g=Ee.rx*1.34*Math.sqrt(Math.max(0,1-h*h)),d=c>=Nt-1,u=Math.min(g>0?Ee.x-g:1/0,d?f-m*1.44:1/0),v=Math.max(g>0?Ee.x+g:-1/0,d?f+m*1.44:-1/0);for(let x=0;x<=74;x++){const P=Number.isFinite(u)?qn(u,v,x/74):Ee.x;if(s.push(P,-c,0),o.push(Ee.level-t(P,c)),i.push((P-f)/m,c-Nt),x<74&&p<246){const M=p*75+x,w=M+74+1;a.push(M,w,M+1,M+1,w,w+1)}}}const r=new Ne;return r.setIndex(a),r.setAttribute("position",new de(s,3)),r.setAttribute("bankDepth",new de(o,1)),r.setAttribute("riverCoord",new de(i,2)),r}function el(t){const{center:e,half:n}=gt(t);return e+n*1.35+1.18}function Oo(t,e){return Gt(e,4.5,7)*(1-Gt(e,20.5,24))*(1-Gt(Math.abs(t-el(e)),.65,1.18))}function tl(t,e,n){const s=Ce(12428),a=["#737982","#8c8891","#9a9085","#78777d"].map(f=>q(f));for(const[f,m,h]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let g=0;g<h;g++){const d=f+(s()-.5)*3.15,{center:u,half:v}=gt(d),x=u+m*v*(.77+s()*.47),P=.063+s()**3*.37,M=xe(t,x,e(x,d)+P*.15,d,P,P*(.36+s()*.24),P*.73,a[g%4],s);P>.3&&bt(M,s(),s(),s(),s())}const o=[],i=[],l=new K("#486951"),r=new K("#bfc679"),p=new K;for(const[f,m]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let h=0;h<12;h++){const g=f+(s()-.5)*2.6,{center:d,half:u}=gt(g),v=d+m*u*(1.03+s()*.17),x=e(v,g);for(let P=0;P<11;P++){const M=s()*Math.PI*2,w=.12+s()*.37,b=w*(.21+.55*s()),y=.01+s()*.017,C=v+(s()-.5)*.16,_=g+(s()-.5)*.16,T=Math.cos(M),A=Math.sin(M),k=(I,D)=>[C+T*b*I*I+A*y*(1-I)*D,x+w*(I-.15*I*I),_+A*b*I*I-T*y*(1-I)*D];for(const[I,D]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])o.push(...k(I,D)),p.copy(l).lerp(r,I*.86),i.push(p.r,p.g,p.b)}}const c=new Ne;c.setAttribute("position",new de(o,3)),c.setAttribute("color",new de(i,3)),c.computeVertexNormals(),t.add(new be(c,new Fe({vertexColors:!0,side:Be,roughness:.88})));for(const[f,m,h]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:g,half:d}=gt(f),u=g+m*d,v=xe(t,u,n-.11,f,h,h*.57,h*.86,a[1],s);bt(v,s(),s(),s(),s())}}function ol(){const t=Ce(9307),e=19,n=[],s=new Ne;s.setAttribute("position",new de([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),s.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),s.computeVertexNormals();const a=new ht(s,new Fe({side:Be,roughness:.67}),e),o=new Rt;for(let l=0;l<e;l++)n.push({distance:(l+t()*.74)*32/e,speed:.51+t()*.16,lane:(t()-.5)*1.24,twist:t()*6.28,size:.64+t()*.36}),a.setColorAt(l,new K(["#c9a05b","#9eaa58","#b07b50"][l%3]));a.frustumCulled=!1;function i(l){n.forEach(({distance:r,speed:p,lane:c,twist:f,size:m},h)=>{const g=(r+l*p)%32,d=Nt+g,{center:u,half:v}=gt(d);o.position.set(u+(c+.065*Math.sin(g*.71+f))*v,Ee.level+.027,d),o.rotation.set(.046*Math.sin(l*.93+f),f+.19*g+.18*Math.sin(g*.8),.045*Math.cos(l+f)),o.scale.setScalar(m*Gt(g,0,.65)*(1-Gt(g,31.3,32))),o.updateMatrix(),a.setMatrixAt(h,o.matrix)}),a.instanceMatrix.needsUpdate=!0}return i(0),{mesh:a,update:i}}function nl(){const t=Lo.load(Fi);t.colorSpace=wt,t.wrapS=xi;const e=new be(new ho(112,64,32),new ke({uniforms:{panorama:{value:t},night:{value:0},clock:{value:0}},side:Yn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function al(t,e,n){const s=t.getPixelRatio()>=1.5,a=new oo(1,1,{type:no,samples:s?0:2}),o=new Gr(t,a);o.addPass(new Vr(e,n));const i=new Xr;return o.addPass(new Yr(i)),o.addPass(i),s&&o.addPass(new Or),o}function sl(t,e){const n=i=>{const l=Kt(i,0,i.steps*fn/2);return{value:new io(l.x,l.z,Math.cos(i.yaw),Math.sin(i.yaw))}},s={uniforms:{...ro.clone(Xt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new io(Ee.x,Ee.z,Ee.rx,Ee.rz)},homePier:n(tt),campPier:n(dt),worldToHull:{value:new ft}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
    void main(){depth=bankDepth;channel=riverCoord;wp=(modelMatrix*vec4(position,1.)).xyz;proj=textureMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 firePosition;uniform float clock;uniform mat4 worldToHull;uniform vec4 pondShape;uniform vec4 homePier,campPier;varying vec2 channel;
    // Distances to the four posts and the edge of the deck, in the pier's local axes.
    vec2 pierDistances(vec2 p,vec4 pier,float halfWidth){
      vec2 d=abs(mat2(pier.z,pier.w,-pier.w,pier.z)*(p-pier.xy))-vec2(halfWidth,1.14);
      return vec2(length(d+vec2(.02,0.)),length(max(d-vec2(0.,.09),0.)));
    }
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
      vec2 docks=min(pierDistances(p,homePier,${tt.halfWidth}),pierDistances(p,campPier,${dt.halfWidth}));
      float postDist=docks.x;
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
      float underDock=1.-smoothstep(.0,.32,docks.y);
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
    }`},a=Jr(t),o=new Xt(a,{shader:s,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return Qr(o),o.position.y=Ee.level,o.rotation.x=-Math.PI/2,o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=2,o}function yn(t,e,n,s,a,o,i){const l=new je(1,1,2,5),r=l.attributes.position,p=l.attributes.uv;for(let f=0;f<r.count;f++){const m=p.getY(f),h=p.getX(f)*2-1,g=Math.sin(Math.PI*(.015+.97*m))**.68*a;r.setXYZ(f,h*g,o*m+Math.sin(m*Math.PI)*s*.23+(1-Math.abs(h))*g*.38,m*s)}l.computeVertexNormals();const c=G(t,l,i,e.x,e.y,e.z);c.rotation.y=n}function Fa(t=!1){const e=[],n=[],s=[],a=t?9:36,o=t?[[0,.006],[.24,.036],[.48,.045],[.7,.038],[.91,.016]]:[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],i=new K("#706292"),l=new K("#9266bb"),r=new K("#c094dd"),p=new K("#eed0f2"),c=new K;for(const[v,x]of o){const P=Math.sin(Math.PI*v);for(let M=0;M<a;M++){const w=M/a,b=w*2*Math.PI+.99*v+.19*v*v,y=w*3%1,C=Math.exp(-Math.pow((y-.32)/.09,2)),_=Math.exp(-Math.pow((y-.48)/.13,2)),T=x*(1+P*(.07*_-.13*C))*(1+.038*Math.cos(b-.7));e.push(.012*v*v+T*Math.cos(b),.115*v+.004*P*_,T*Math.sin(b)),c.copy(l).lerp(r,.22+.78*v).lerp(p,v*v*.64+P*_*.32).lerp(i,Math.max(0,1-4*v)).multiplyScalar(1-.24*P*C),s.push(c.r,c.g,c.b)}}for(let v=0;v<o.length-1;v++)for(let x=0;x<a;x++){const P=v*a+x,M=v*a+(x+1)%a;n.push(P,P+a,M,M,P+a,M+a)}const f=e.length/3;e.push(.014,.116,0),s.push(p.r,p.g,p.b);const m=e.length/3;e.push(0,-.002,0),s.push(i.r,i.g,i.b);const h=(o.length-1)*a;for(let v=0;v<a;v++){const x=(v+1)%a;n.push(h+v,f,h+x,v,x,m)}const g=new K("#756387"),d=new K("#cc9cce");if(!t)for(let v=0;v<3;v++)for(const[x,P,M]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let w=0;w<5;w++){const b=(w-2)/2,y=v*2*Math.PI/3+.62*x+b*M,C=P+.002*(1-Math.abs(b));if(e.push(C*Math.cos(y)+.002*x,.007+.054*x-.008*b*b*Math.sin(x*Math.PI),C*Math.sin(y)),c.copy(g).lerp(d,.85*x+.1*(1-Math.abs(b))),s.push(c.r,c.g,c.b),x<1&&w<4){const _=e.length/3-1;n.push(_,_+5,_+1,_+1,_+5,_+6)}}const u=new Ne;return u.setIndex(n),u.setAttribute("position",new de(e,3)),u.setAttribute("color",new de(s,3)),u.computeVertexNormals(),u}function il(){const t=new je(1,1,4,8),e=t.attributes.position,n=t.attributes.uv,s=[],a=new K("#527b71"),o=new K("#81a58b"),i=new K("#b2c194"),l=new K;for(let r=0;r<e.count;r++){const p=n.getY(r),c=n.getX(r)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*p))**.84;e.setXYZ(r,c*f+.034*p*p,.23*p+.29*Math.sin(Math.PI*p*.93)-Math.abs(c)*f*.6,p),l.copy(a).lerp(o,.24+.55*p+.17*(c+1)).lerp(i,(1-Math.abs(c))**5*.56),s.push(l.r,l.g,l.b)}return t.setAttribute("color",new de(s,3)),t.computeVertexNormals(),t}function rl(t,e){const n=Ce(8101),s=["#297553","#478d50","#86ae51","#b2ba56"].map(P=>q(P)),a=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],o=11,i=17,l=new $n({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});l.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const r=il(),p=new Fe({vertexColors:!0,roughness:.78,side:Be}),c=new ie,f=Fa(),m=Fa(!0),h=new Rt,g=L(0,1,0),d=L(0,1,0),u=new K("#efebff"),v=new K("#fff2ff"),x=new K;for(const[P,M]of a){const w=new ht(f,l,o*i),b=new bi;b.position.set(P,e(P,M)+.4,M);const y=new ht(m,l,w.count);w.castShadow=w.receiveShadow=y.castShadow=y.receiveShadow=!0,b.addLevel(w,0),b.addLevel(y,5,.1),c.add(b);let C=0;for(let _=0;_<o;_++){const T=n()*6.28,A=Math.sqrt(n())*.95,k=P+Math.cos(T)*A,I=M+Math.sin(T)*A,D=e(k,I),B=.27+n()*.67,F=L(.1*Math.sin(T),B,.1*Math.cos(T));Pe(t,L(k,D,I),L(k+F.x,D+B,I+F.z),.012,.006,s[0],5);for(let N=0;N<7;N++){const H=N/7,ee=(.21+.21*B)*(1-.44*H),te=G(t,r,p,k+F.x*H*.6,D+B*H*.64,I+F.z*H*.6);te.rotation.y=N*2.4+T,te.scale.setScalar(ee)}for(let N=0;N<i;N++){const H=N/(i-1),ee=N*2.399+T,te=B*(.45+.54*H),oe=.038*(1-H)+.006,ce=(1.03+.19*B)*(1-.57*H);d.set((1-H)*.84*Math.cos(ee),.82+.18*H,(1-H)*.84*Math.sin(ee)).normalize(),h.position.set(k+F.x*te/B+oe*Math.cos(ee),D+te,I+F.z*te/B+oe*Math.sin(ee)).sub(b.position),h.quaternion.setFromUnitVectors(g,d),h.rotateY(ee),h.scale.set(ce,ce*(.93+.19*H),ce),h.updateMatrix(),w.setMatrixAt(C,h.matrix),x.copy(u).lerp(v,.48+.43*Math.sin(T)).multiplyScalar(.84+.16*H),w.setColorAt(C++,x)}}y.instanceMatrix=w.instanceMatrix,y.instanceColor=w.instanceColor}for(const[P,M]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let w=0;w<4;w++){const b=P+n()*.65,y=M+n()*.65,C=e(b,y);for(let _=0;_<7;_++){const T=_*2.4+n()*.3,A=.42+n()*.48;for(let k=1;k<9;k++){const I=k/9,D=A*(.73*Math.sin(I*2.15)),B=A*I,F=L(b+Math.sin(T)*B,C+D,y+Math.cos(T)*B);for(const N of[-1,1])yn(t,F,T+N*.89,A*(.25*(1-I)+.07),A*(.043*(1-I)+.012),.035,s[(_+k)%3+1])}}}return c}function ll(t,e,n,s){const a=Ce(182);for(const l of[-1,1])for(let r=0;r<4;r++){const p=[],c=l<0?2.3+r*.15:.9-r*.15;for(let f=0;f<=18;f++){const m=f/18,h=c+l*-.17*Math.sin(m*3),g=L(e+2.48*Math.cos(h)+.1*Math.sin(12*m+r),n+1.65+2.47*Math.sin(c)-m*(.93+r*.14),s+.79+.04*Math.cos(m*8));if(p.push(g),f%2===0){const d=q(f%4===0?"#96aa45":"#67934b");yn(t,g,l*.69+f*.42,.15+a()*.11,.065,-.12,d)}}G(t,new $e(new Qe(p),18,.015,5,!1),q("#726d38"))}G(t,new ts(.27,0),q("#506275"),e,n+4.01,s+.86).scale.set(.9,1.2,.25),G(t,new po(.129),q("#ffd773",!0),e,n+4.01,s+.95).scale.set(.63,1.55,.4)}function Ua(t,e,n,s){const a=Ce(850);for(let o=0;o<23;o++){const i=a()*6.28,l=Math.sqrt(a()),r=e+l*.83*Math.cos(i),p=s+l*.58*Math.sin(i),c=.08+a()*.13,f=new lo(c,18,.2,5.98);f.rotateX(-Math.PI/2);const m=G(t,f,q(o%2?"#8ca846":"#609e58"),r,n+.016+o*65e-5,p);if(m.rotation.y=i,o%8===0){for(let h=0;h<9;h++)yn(t,L(r,n+.025,p),h*.698+a()*.1,c*.59,.031,c*.39,q(h%2?"#ffd6bc":"#e997a8"));xe(t,r,n+.054,p,.037,.035,.037,q("#ffcf78"),a)}}}function cl(t,e,n){const s=Ce(4219),a=["#897868","#ad9a7f","#807875"].map(i=>q(i)),o=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>q(i));for(let i=0;i<95;i++){const l=s()*27-16,r=s()<.5?-1:1,p=n(l)+r*(1.23+.32*s()),c=s()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const m=p+(s()-.5)*.37,h=l+(s()-.5)*.66,g=e(m,h);if(f%3===0){const d=.033+.071*s();xe(t,m,g+.008,h,d,d*.31,d*.64,a[i%3],s)}else yn(t,L(m,g+.021,h),c+(s()-.5)*2.4,.055+.076*s(),.012+.013*s(),.002,o[f%4])}}}function fl(t,e,n,s){const a=Ce(711),o=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>q(i));for(let i=0;i<11;i++){const l=i*.571+.09;for(let r=0;r<39;r++){const p=l+(a()-.5)*.45,c=.94+a()*.19,f=s.x+Math.cos(p)*s.rx*.97*c,m=s.z+Math.sin(p)*s.rz*c;if(Math.abs(f+1.42)<1&&m>2.1)continue;const h=e(f,m),g=.032+a()**2*.11;if(xe(t,f,h+.01,m,g,g*.34,g*.68,o[r%4],a),!(r%4||h-n>.21||h-n<-.19))for(let d=0;d<6;d++){const u=.19+a()*.32,v=(a()-.5)*.17,x=(a()-.5)*.17,P=new je(1,1,1,5),M=P.attributes.position,w=P.attributes.uv;for(let b=0;b<M.count;b++){const y=w.getY(b),C=(1-y*.97)*.011;M.setXYZ(b,v*y*y+(w.getX(b)*2-1)*C,u*y,x*y*y)}P.computeVertexNormals(),G(t,P,q(d%2?"#779349":"#adac65"),f,h,m)}}}}function Wa(t,e,n){const s=e.halfWidth*2,a=e.halfWidth-.02;for(let i=0;i<=e.steps;i++){const l=i*fn,{x:r,z:p}=Kt(e,0,l),c=G(t,new qe(s+n()*.038,.11,.177,2,.013),q(["#ab5039","#bc6142","#bf6947","#a6533b"][i%4]),r,e.y,p);c.rotation.y=e.yaw+(n()-.5)*.011;for(const f of[-1,1]){const m=Kt(e,f*(e.halfWidth-.15),l);G(t,new Ye(.019,.019,.009,6),q("#67534c"),m.x,e.y+.06,m.z)}}for(const i of[-1,1])for(const l of[0,e.steps*fn]){const{x:r,z:p}=Kt(e,i*a,l);Pe(t,L(r,-1.25,p),L(r,e.y+.28,p),.095,.097,q("#8c5237"));for(let c=0;c<3;c++){const f=G(t,new ot(.1,.014,5,11),q("#d9b988"),r,e.y+.1+.028*c,p);f.rotation.x=Math.PI/2}}const o=Kt(e,-a,.072);return L(o.x,e.y+.17,o.z)}function hl(t,e){const n=L(0,.9,2.093),s=L(0,0,0);for(const h of[-1,1]){const g=G(t,new ot(.045,.01,7,16),q("#ab8350"),n.x,n.y,h*n.z);g.rotation.y=Math.PI/2}const a=new Qe([e.clone(),e.clone(),e.clone(),e.clone()]),o=24,i=7,l=.012,r=new $e(new wi(e,e.clone().add(L(1,0,0))),o,l,i,!1),p=new be(r,q("#dfbd88"));p.frustumCulled=!1;const c=new le,f=new le;function m(h,g){a.points[0].copy(h),n.z=g?-2.093:2.093,t.localToWorld(s.copy(n)),a.points[3].copy(s),a.points[1].lerpVectors(h,s,.28).y-=.14,a.points[2].lerpVectors(h,s,.65).y-=.16,a.updateArcLengths();const d=a.computeFrenetFrames(o,!1),u=r.attributes.position,v=r.attributes.normal;for(let x=0;x<=o;x++){a.getPointAt(x/o,c);for(let P=0;P<=i;P++){const M=P/i*Math.PI*2,w=x*(i+1)+P;f.copy(d.normals[x]).multiplyScalar(-Math.cos(M)).addScaledVector(d.binormals[x],Math.sin(M)),u.setXYZ(w,c.x+f.x*l,c.y+f.y*l,c.z+f.z*l),v.setXYZ(w,f.x,f.y,f.z)}}u.needsUpdate=!0,v.needsUpdate=!0}return m(e,!1),{rope:p,update:m}}function pl(t,e,n){const s=new ie,a={value:0},o=Ce(191),i=new ke({transparent:!0,depthWrite:!1,side:Be,uniforms:{time:a},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),l=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,n-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,n-.04,1.13]]];for(let g=0;g<l.length;g++){const d=new Qe(l[g].map(M=>new le(...M))),u=new je(1,1,22,32),v=u.attributes.uv,x=u.attributes.position;for(let M=0;M<x.count;M++){const w=v.getX(M)-.5,b=v.getY(M),y=d.getPoint(b),C=[.76,.86,.46][g]*(.84+.24*b+.13*Math.sin(5.7*b+g));x.setXYZ(M,t+y.x+w*C,y.y+.052*Math.sin(w*7+b*3+g),e+y.z+.072*Math.sin(w*5.4+b*2))}const P=new be(u,i);P.renderOrder=3,s.add(P)}const r=124,p=new Float32Array(r),c=new Float32Array(r),f=new Float32Array(r*3);for(let g=0;g<r;g++){const d=g%3!==0;f.set([t+(d?-.53:.34)+(o()-.5)*.37,n+.025,e+(d?1.26:1.13)+(o()-.5)*.12],g*3),p[g]=o(),c[g]=o()}const m=new Ne;m.setAttribute("position",new ct(f,3)),m.setAttribute("phase",new ct(p,1)),m.setAttribute("seed",new ct(c,1));const h=new To(m,new ke({uniforms:{time:a},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return h.renderOrder=4,s.add(h),{group:s,time:a}}function Ms(t){if(t.some(n=>n.index))for(const n of t)n.index||n.setIndex(Array.from({length:n.attributes.position.count},(s,a)=>a));const e=dn(t);for(const n of t)n.dispose();return e}function ys(t){const e=[];t.traverseVisible(n=>{n.isGroup&&e.push(n)});for(const n of e){const s=new Map;for(const a of n.children){const{material:o,geometry:i}=a;!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||a.name||!a.visible||a.renderOrder||!o.isMaterial||o.transparent||o.map||o.vertexColors||!i.attributes.normal||i.drawRange.count!==1/0||Object.keys(i.morphAttributes).length||Object.keys(i.attributes).some(l=>!["position","normal","uv"].includes(l))||(a.updateMatrix(),!(a.matrix.determinant()<0)&&(s.has(o)||s.set(o,[]),s.get(o).push(a)))}for(const[a,o]of s){if(o.length<2)continue;const i=o.map(({geometry:r,matrix:p})=>{const c=r.clone();return c.deleteAttribute("uv"),c.applyMatrix4(p)}),l=new be(Ms(i),a);l.castShadow=o[0].castShadow,l.receiveShadow=o[0].receiveShadow,n.remove(...o),n.add(l)}}}const{smoothstep:Xo}=O,mt=-1,At=34,co=15,Ss=t=>Math.max(0,10.8-t),Do=t=>11.6-.83*(t-co)+1.65*(Math.hypot(t-co,3.7)-3.7)-.13*Ss(t)**2,ks=t=>1.76+.024*(t-5)+.22*Math.cos((t-6)*.24),Sn=t=>-.83+1.65*(t-co)/Math.hypot(t-co,3.7)+.26*Ss(t),Pt=(t,e,n)=>new le(Do(t)-n*Math.hypot(1,Sn(t)),ks(t)+e,t),Ps=10.8,On=Math.atan2(Sn(Ps),1),Xn=Pt(Ps,0,0).add(new le(Math.cos(On),0,-Math.sin(On)).multiplyScalar(3.5));function ul(t,e,n){const s=Math.abs(t-Do(e))/Math.hypot(1,Sn(e)),a=(1-Xo(s,1.9,4.5))*Xo(e,mt-2,mt+1)*(1-Xo(e,At,At+2))*Xo(ut(t,e),1.18,1.52);return O.lerp(n,Math.max(n,ks(e)-.06),a)}function dl(t,e,n){return e>mt-n&&e<At+n&&Math.abs(t-Do(e))/Math.hypot(1,Sn(e))<1.84+n}function ja(t,e,n=.36,s=mt,a=At){const o=[],i=[],l=Math.ceil((a-s)/n);for(let p=0;p<=l;p++){const c=O.lerp(s,a,p/l);for(const f of[t,e])o.push(...f(c).toArray());if(p<l){const f=p*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const r=new Ne;return r.setAttribute("position",new de(o,3)),r.setIndex(i),r.computeVertexNormals(),r}function ml(t){const e=new Map,n=new Fe({color:"#b6bcc1",roughness:.38,metalness:.67,side:Be}),s=new Fe({color:"#e3d9b7",roughness:.78,side:Be}),a=new Fe({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Be}),o=new Fe({color:"#454451",roughness:.79,side:Be});o.onBeforeCompile=r=>{r.vertexShader=`varying vec3 roadLocal;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),r.fragmentShader=`varying vec3 roadLocal;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(r,p){e.has(p)||e.set(p,[]);const c=r.index?r.toNonIndexed():r;c.deleteAttribute("uv"),e.get(p).push(c),c!==r&&r.dispose()}const l=(r,p,c,f,m=mt,h=At)=>i(ja(g=>Pt(g,c,r),g=>Pt(g,c,p),.32,m,h),f);l(-1.84,1.84,.055,o);for(const r of[-1,1]){const p=r*1.56;l(p-.023,p+.023,.064,s);const c=r*1.73,f=r*.047,m=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let h=1;h<m.length;h++){const[g,d]=m[h-1],[u,v]=m[h];i(ja(x=>Pt(x,d,g),x=>Pt(x,v,u)),n)}for(let h=mt+.4;h<At;h+=1.1){const g=Pt(h,.17,c+r*.043),d=new _o(.066,.44,.06);if(d.translate(g.x,g.y,g.z),i(d,n),r>0&&Math.round((h-mt-.4)/1.1)%2===0){const u=new _o(.09,.05,.035),v=Pt(h,.36,c+r*.065);u.translate(v.x,v.y,v.z),i(u,a)}}}for(let r=mt+.2;r<At-.9;r+=1.9)l(-.033,.033,.067,s,r,r+.87);for(const[r,p]of e){const c=dn(p);p.forEach(m=>m.dispose());const f=new be(c,r);f.receiveShadow=!0,t.add(f)}}function gl(t,e){const n=new ie;n.name="Greenwood exit",n.position.copy(Xn),n.rotation.y=On,t.add(n);const s=Mi(za),a=new Fe({color:8885393,roughness:.62,metalness:.48}),o=new Ue({map:s,alphaTest:.45,toneMapped:!1}),i=3.65,l=i*221/410,r=1.1,p=new be(new je(i,l),o);p.name=`Exit ${za.number} sign face`,p.position.y=r+l/2,n.add(p);const c=a.clone();c.map=s,c.alphaTest=.45,c.side=Yn,c.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new be(p.geometry,c);f.position.copy(p.position),f.position.z=-.038,n.add(f);for(const m of[-1.04,1.04]){const h=n.localToWorld(new le(m,0,-.1)),g=e(h.x,h.z)-n.position.y-.1,d=r+l*.51,u=new be(new _o(.082,d-g,.1),a);u.position.set(m,(g+d)/2,-.1),n.add(u)}}function vl(t){const e=[yi(t,new le),Si(t)],n=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),s=e.map((l,r)=>{l.body.scale.setScalar(.62),ys(l.body);const p=new Set;l.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,p.add(f.material))});for(const f of p){const m=n.get(f.emissive?.getHex());m&&f.emissive.multiplyScalar(m)}const c=new ki;return c.arcLengthDivisions=768,c.getPoint=f=>Pt(O.lerp(At-1.8,mt+1.8,f),.062,r?-.68:.7),c}),a=9.8,o=Math.max(...s.map(l=>l.getLength()))/a+1.25;let i;return(l,r=!0)=>{const p=i===void 0?0:O.clamp(l-i,0,.08);i=l,e.forEach((c,f)=>{const m=s[f],{body:h}=c,d=O.euclideanModulo(l+1.12-f*1.55,o)*a/m.getLength();if(h.visible=r&&d<1,!h.visible)return;h.position.copy(m.getPointAt(d));const u=m.getTangentAt(d);h.rotation.set(-Math.asin(u.y),Math.atan2(u.x,u.z),0,"YXZ"),c.drive(p,a/.62,0,!1)})}}const Ut={bankHeight:ul,clearRoad:dl,obscuresBend(t,e,n){if(Math.hypot(t-Xn.x,e-Xn.z)<2+1.6*n)return!0;const s=tt.z-1.43,a=(t-tt.x)/(Do(co)-tt.x),o=O.lerp(s,co,a);return a>0&&t<Do(e)-1.55&&Math.abs(e-o)<5.7*a+1.6*n},build(t,e){return ml(t),gl(t,e),vl(t)}};function xl(t,e){const n=document.createElement("canvas");n.width=n.height=192;const s=n.getContext("2d");s.translate(96,80),s.shadowColor=t,s.shadowBlur=20,s.fillStyle="#16132eee",s.strokeStyle=t,s.lineWidth=5,s.lineJoin=s.lineCap="round",s.beginPath(),s.arc(0,0,56,0,Math.PI*2),s.fill(),s.stroke(),s.shadowBlur=10,s.lineWidth=8,s.stroke(new Path2D("M-17 76L0 89L17 76")),s.scale(3.5,3.5),s.translate(-12,-12),s.lineWidth=1.85,s.stroke(new Path2D(e));const a=new so(n);return a.colorSpace=wt,a}function Na(t,{x:e,z:n}){return t.find(({spot:s})=>Math.hypot(e-s.x,n-s.z)<=s.radius)}function bl(t,e,n,s){e.layers.enable(5);const o=new ie;o.visible=!1,t.add(o);const i=n.map(({spot:l,color:r,icon:p})=>{const c=new ss(new is({map:xl(r,p),depthWrite:!1,fog:!1}));return c.layers.set(5),c.renderOrder=5,c.position.set(l.x,l.y,l.z),o.add(c),c});return{hide(){o.visible=!1},update(l,r){const p=e.position;o.visible=!0,i.forEach((c,f)=>{const m=n[f],{spot:h}=m,g=Math.hypot(p.x-h.x,p.z-h.z),d=O.smoothstep(g,.4,1.1)*(1-O.smoothstep(g,11,17));if(c.visible=d>0,!c.visible)return;c.position.y=h.y+(s?0:.04*Math.sin(2.5*l+f)),c.material.opacity=d;const u=p.distanceTo(c.position);c.scale.setScalar(Math.min(1.18,u*(r===m?.15:.13)))})}}}const kn="Play again",Cs="Show again",Pn='<button type="button" data-action="leave" aria-keyshortcuts="Escape"><kbd>Esc</kbd> Leave</button>';function zs(t){return`<button type="button" data-action="replay" aria-keyshortcuts="R"><kbd>R</kbd> ${t}</button>`}const sa=zs(kn)+Pn,wl=zs(Cs)+Pn,yo=[1,-16],Wt=[[[[1,-17],[2,-17],[1,-18]],[[2,-17],[1,-17],[1,-18]],[[2,-16],[2,-17],[1,-18]]],[[[2,-19],[1,-19],[1,-21]],[[1,-20],[2,-21],[1,-21]],[[2,-19],[2,-21],[1,-21]]],[[[0,-22],[0,-21],[-1,-21],[-2,-21]],[[0,-21],[-1,-22],[-2,-22],[-2,-21]],[[0,-21],[-1,-21],[-2,-20],[-2,-21]]],[[[-3,-22],[-3,-21],[-3,-23],[-3,-24]],[[-3,-20],[-3,-22],[-3,-23],[-3,-24]],[[-3,-20],[-3,-21],[-3,-23],[-3,-24]]],[[[-2,-24],[-1,-25],[-1,-26],[-1,-28],[0,-28]],[[-2,-24],[-1,-26],[-1,-27],[-1,-28],[0,-28]],[[-2,-24],[-1,-25],[-1,-27],[-1,-28],[0,-28]]],[[[1,-28],[2,-28],[3,-28],[3,-27],[3,-26]],[[1,-28],[2,-28],[3,-27],[4,-27],[3,-26]],[[1,-28],[2,-28],[3,-28],[4,-27],[3,-26]]],[[[4,-27],[4,-25],[4,-24],[5,-23],[5,-21]],[[4,-27],[4,-26],[4,-25],[5,-23],[5,-21]],[[3,-24],[4,-25],[4,-24],[5,-23],[5,-21]]],[[[4,-20],[4,-19],[3,-18],[3,-20],[4,-21],[3,-22]],[[4,-20],[3,-20],[3,-19],[4,-19],[4,-21],[3,-22]],[[5,-19],[4,-19],[3,-19],[3,-20],[4,-21],[3,-22]]],[[[4,-21],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[3,-23],[2,-23],[2,-24],[2,-25],[2,-26],[1,-26],null],[[3,-23],[2,-24],[2,-25],[2,-24],[2,-23],[1,-23],null]]];function ia(t){if(!t)return{x:2.9,z:-39.7};const[e,n]=t;return{x:(e+.5-Math.abs(n%2)*.5)*bn,z:(n+.5)*wn}}function Ho(t){return t?.[0]===3&&t[1]===-23?{x:7.12,z:-36.75}:ia(t)}function Ga(t,e){return!e||Math.abs(e[1]-t[1])>1}function Ml(t,e,n=Math.random){const s=Wt[t].filter(a=>a!==e);return s[Math.floor(n()*s.length)]}const ra=[{radius:.104,points:50},{radius:.287,points:25},{radius:.49,points:10}];function yl(t,e){return ra.find(n=>Math.hypot(t,e)<=n.radius)?.points??0}const Ts=[[.72,1.67,0],[.28,2.81,.61]],tn=t=>Ts.reduce((e,[n,s,a])=>e+n*Math.sin(s*t+a),0),Va=t=>Ts.reduce((e,[n,s,a])=>e-n*Math.cos(s*t+a)/s,0),Sl=1.12;function kl(t){const e=Math.max(0,t)/Sl%2;return 1-Math.abs(e-1)}const Ao=.65,Hn=.07,_s=t=>t<Ao-Hn?"low":t>Ao+Hn?"high":"level";function Pl(t,e){const n=.66-.29*t,s=.21*e*(1-.53*t),a=1.84*(t-Ao),o=4*(.51-.21*t);return{duration:n,sample(i,l,r,p){return i.copy(l).lerp(r,p),i.x+=s*p*p,i.y+=p*(a+o*(1-p)),i}}}const Zo=2.5,pn=8,qa=2,Cl=t=>Math.max(0,Math.ceil(t*pn-1e-8)),la=[{at:2.9,type:"rock"},{at:5.15,type:"root"},{at:7.08,type:"log"},{at:8.95,type:"spire"},{at:10.6,type:"root",span:1.04},{at:13.36,type:"rock"},{at:14.75,type:"log"},{at:16.37,type:"root",span:1.54},{at:19.72,type:"spire"},{at:21.46,type:"log"},{at:23.04,type:"root",span:1.8},{at:26.38,type:"rock"},{at:28.24,type:"spire"}],Cn=29.78,zl={log:76,rock:99,spire:215},on=t=>Math.max(0,560*t*(1.12-t)),Ds=t=>500+Math.max(0,.45-t)*470,As=(t,e,n)=>Math.max(0,t+n*(e-560*n)),Is=la.flatMap(({at:t,type:e,span:n=0})=>{if(e==="spire")return[-.65,-.37,0,.32,.55].map(a=>{const o=a+.46,i=o<0?on(.48+o):As(on(.48),Ds(.48),o);return{at:t+a,y:i+38}});const s=2+Math.round(n/.34);return Array.from({length:s+1},(a,o)=>{const i=-.34+(n+.68)*o/s;return{at:t+i,y:e==="root"?-99:on(.56+i)+38}})});function Oa(){let t=0,e=0,n=-1,s=0,a=!1,o=0,i=0,l=0,r=null,p=0;const c=Is.map(f=>({...f,taken:!1}));return{pearls:c,get time(){return t},get height(){return e},get score(){return i},get boostAge(){return r===null?-1:n},get bubbles(){return Cl(this.breath)},get breath(){return 1-s/Zo},get pitch(){return n>=0?-.26*Math.cos(Math.PI*n/1.12):0},leap(){return n<0?(l=.2,!1):r!==null?!1:(r=e,p=Ds(n),n=0,!0)},tick(f,m){!m&&e>=0&&(a=!1),l>0&&n<0&&e>=-30&&!m&&(n=0,r=null,l=0),l-=f,n>=0?(n+=f,e=r===null?on(n):As(r,p,n),n>0&&e===0&&(n=-1)):m&&!a?e=Math.max(-147,e-430*f):e=Math.min(0,e+440*f),s=e<0?Math.min(Zo,s+f):0,s>=Zo-1e-9&&(s=Zo,a=!0),t+=f;for(const d of c)!d.taken&&Math.hypot((t-d.at)*360,e+42-d.y)<53&&(d.taken=!0,i++);const h=la[o];if(!h)return t>=Cn?"finish":null;const g=h.at+(h.span??0)+.185;if(t>g)o++;else if(t>h.at-.185){if(h.type==="root"){if(e>-112)return a?"air":"root"}else if(e<zl[h.type])return h.type}return null}}}const $t=O.smoothstep,Xa='<svg aria-hidden="true" viewBox="0 0 18 24"><rect x="2" y="1" width="14" height="22" rx="7"/><path d="M9 6v4"/></svg> Click tiles <em></em>'+wl,Ct=.12,nn=36,Ha="<kbd>777</kbd> Auto play on · Press again to take over <em></em>"+Pn;function Tl(t,e,n,s,{top:a,bottom:o,side:i}){let l=1/0,r=-1/0,p=1/0,c=-1/0;for(const P of e){const{x:M,z:w}=ia(P),b=P?bn/2:1.62,y=P?wn/2:1.62;l=Math.min(l,M-b),r=Math.max(r,M+b),p=Math.min(p,w-y),c=Math.max(c,w+y)}const f=Math.tan(nn*Math.PI/360),m=Math.tan(Ct+Math.atan(f*(1-2*a))),h=Math.tan(Ct+Math.atan(f*(2*o-1))),g=i?.365:.5,d=r-l+.74;p-=.47,c+=.33;const u=Math.max((c-p)/(m-h),d/(2*f*s*(i?.55:.92)*(Math.cos(Ct)-Math.sin(Ct)*h))),v=(c+p+u*(m+h))/2,x=u*Math.cos(Ct)+(v-(c+p)/2)*Math.sin(Ct);t.set((l+r)/2+(1-2*g)*x*f*s,n+u,v)}function _l({camera:t,scene:e,maze:n,route:s,ui:a,sound:o,record:i,place:l,reduced:r}){const{actor:p,pose:c}=Pi(Ci());ys(p);const f=s.terrace+.04,{tile:m,cat:h,well:g}=n.signal,d=new be(new lo(.48,32),new Ue({color:1052205,opacity:.53,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2;const u=new ie;u.add(p,d),u.traverse(U=>U.layers.enable(Co)),u.visible=!1,e.add(u);const v=new rs,x=new Kn(new le(0,1,0),-f),P=new le,M=new le;let w,b,y,C,_,T,A,k;const I=[];let D,B,F,N;const H=(U,V,Y=0)=>{m.value.z=0,g.value=0,U?m.value.set(...U,V,Y):g.value=V};let ee,te,oe,ce=!1,ve=0,Le=0,re=0;function Ge(){const{clientWidth:U,clientHeight:V}=a.host||{};oe={w:U,h:V,aspect:t.aspect};const Y=a.trailLayout?.()??{top:.07,bottom:.24,side:!1};Tl(P,te,f,t.aspect,Y)}function Oe(U){t.position.copy(M).lerp(P,U),t.rotation.set(-Math.PI*.5+Ct,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld()}function Mt(U){const{x:V,z:Y}=Ho(U);u.position.set(V,f,Y),p.position.y=0,c(0)}function He(U=!1){A=w?Wt[w-1][0].at(-1):yo,U||(b=Ml(w,b)),Mt(A),y=0,T=-1,_=0,C="watch",I.length=0,te=[A,...b],H(A,.15),a.hint(ce?Ha:Xa),a.badge("Smush Says",w+1+" / "+Wt.length,w/Wt.length),Me("Watch the floor"),Ge(),M.copy(!w||U?P:t.position),Oe(r?1:0)}function Me(U,V=-1){const Y=b.map((Q,J)=>'<i class="'+(J<y?"lit":V===J?"pulse":"")+'"></i>');a.caption("<small>"+U+'</small><div class="beats">'+Y.join("")+"</div>")}function Xe(){ee=t.layers.mask,t.layers.set(Co),t.fov=nn,n.overhead(1),ce=!1,ve=0,Le=0,p.rotation.y=Math.PI,u.visible=!0,w=0,k=0,o.loadVoice(),h.value.set(0,0,0,0),He()}function Ve(){C==="found"?Xe():!ce&&["watch","repeat","step"].includes(C)&&He(!0)}function Z(U){const V=y?b[y-1]:A;if(!U){k++,_=0,C="miss",H(V,1,-1),o.miss(),a.caption('<span class="miss">Lost the sequence</span> · Watch again');return}D=Ho(V),B=Ho(b[y]),F=Ga(V,b[y]),_=0,N=F?.47:.29,C="step",p.rotation.y=Math.atan2(B.x-D.x,B.z-D.z),H(b[y],.82,F?1:0),o.note(y)}function he(U){if(U==="Digit7"||U==="Numpad7"){if(C==="found"||C==="reveal")return;ve=Le>0?ve+1:1,Le=.85,ve===3&&(ve=0,ce=!ce,re=.3,I.length=0,a.hint(ce?Ha:Xa));return}ve=0,U==="KeyR"&&Ve()}function me(U,V,Y){if(ce||!Y||C!=="repeat"&&C!=="step")return;const Q=C==="step"?y+1+I.length:y;if(Q>=b.length)return;v.setFromCamera({x:U,y:V},t);const J=v.ray.intersectPlane(x,new le);if(!J||!n.onFloor(J.x,J.z))return;const[pe,ne]=br(J.x,J.z),ze=b[Q],ye=ze?pe===ze[0]&&ne===ze[1]:Math.hypot(J.x-2.9,J.z+39.7)<1.65;C==="step"?I.push(ye):Z(ye)}function R(){const U=r?1:$t(_,.38,1.87);if(g.value=1.6*(1-U),u.visible=U<.09,t.fov=nn+(64-nn)*U,t.updateProjectionMatrix(),n.overhead(1-U),t.position.copy(P).lerp(new le(2.9,f+1.68,-39.7),U),t.quaternion.setFromEuler(new Nn(-Math.PI/2+Ct,0,0,"YXZ")).slerp(new Ja().setFromEuler(new Nn(.31,-2.745,0,"YXZ")),U),_<1.77)return;C==="reveal"&&(C="found",i(1),o.meow(),a.badge("Smush Says",Wt.length+" / "+Wt.length,1),a.caption("<small>Smush</small>"+(k?"I knew you’d find me. Eventually.":"First try? Fine. You can pet me.")),a.hint(sa));const V=_-1.77,Y=Math.pow(Math.max(0,Math.cos((V-.39)*2.5)),75);h.value.set($t(V,0,.41)+.075*Math.sin(V*3),1.15-2*$t(V,.13,.62),Y,V<1.48?Math.abs(Math.sin(V*10)):0)}function j(U){if(_+=U,Le-=U,C==="found"||C==="reveal")return R();if((oe.aspect!==t.aspect||oe.w!==a.host?.clientWidth||oe.h!==a.host?.clientHeight)&&(Ge(),Oe(1),M.copy(P)),C==="repeat"&&ce){re-=U,re<=0&&Z(!0);return}if(C==="watch"){_-U<.63&&Oe(r?1:$t(_,0,.63));const V=Math.max(.65,.69-w*.033),Y=(_-.84)/V,Q=Math.floor(Y);if(Q<0)return;if(Q>=b.length){C="repeat",re=.35,H(A,.22),Me("Your turn · Click in order");return}Q!==T&&(T=Q,o.note(Q),Me("Watch the floor",Q));const J=Y-Q;H(b[Q],.86*(1-$t(J,.52,.95)),Ga(Q?b[Q-1]:A,b[Q])?1:0)}else if(C==="step"){const V=Math.min(1,_/N),Y=$t(V,0,1);if(u.position.set(O.lerp(D.x,B.x,Y),f,O.lerp(D.z,B.z,Y)),p.position.y=Math.sin(V*Math.PI)*(F?.92:.1),c(Math.sin(V*Math.PI*(F?1:2)),F?.46*Math.sin(V*Math.PI):0),V<1)return;y++,y<b.length?(C="repeat",re=.08,Me("Keep going"),H(b[y-1],.23),I.length&&Z(I.shift())):(_=0,w++,C=w===Wt.length?"reveal":"saved",C==="reveal"?(ce=!1,t.layers.mask=ee,a.clearTrailLayout?.(),o.win(),a.caption(),a.hint(Pn)):(o.note(6),a.caption("<b>✓</b> Saved")))}else(C==="saved"&&_>.54||C==="miss"&&_>.88)&&He()}return{start:Xe,key:he,point:me,update:j,replay:Ve,replayLabel:()=>C==="found"?kn:C==="reveal"||ce?null:Cs,prepare(U){const V=t.clone(),{x:Y,z:Q}=Ho(yo);V.layers.set(Co),V.position.set(Y,f+6,Q),V.rotation.set(-Math.PI/2,0,0);const J=U.passes[0],pe=J.camera;J.camera=V,u.position.set(Y,f,Q),u.visible=!0;try{U.render()}finally{u.visible=!1,J.camera=pe}},spot:{...ia(yo),y:f+1.16,radius:1.95},idle:U=>H(yo,.18+.1*Math.sin(U*2)),stop(){t.layers.mask=ee,a.clearTrailLayout?.(),n.overhead(0),u.visible=!1,H(yo,0),h.value.set(0,0,0,0),C==="found"&&l(2.9,-39.7,-2.745,.31)}}}function Dl(t){if(!t)return;const e=t.createGain(),n=t.createGain();e.connect(t.destination),n.connect(t.destination),n.gain.value=.55;const s=rn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e),a=rn(t,new URL("/gs-not-so-tiny-game/assets/leaf-air-pop-D7W4M3qU.ogg",import.meta.url),n);return{dive(){s.stop(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(.08,t.currentTime),s.play(.12,1,{offset:.07})},pop(o){const i=2**((pn-1-o)/12);a.stop(),a.play(.08,i,{offset:.03,duration:.23})},surface(){e.gain.setTargetAtTime(0,t.currentTime,.035)},stop(){s.stop(),a.stop()}}}const Za=`
  varying vec2 screen;
  void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function Al(t,e,n){const s=Ce(472),a={value:0},o={value:0},i={value:0},l={value:new Se},r=G(t,new je(2,2),new ke({uniforms:{panorama:{value:e},span:l,time:o,scroll:i,twilight:a},depthWrite:!1,vertexShader:Za,fragmentShader:`
    uniform sampler2D panorama;
    uniform vec2 span;
    uniform float time,scroll,twilight;
    varying vec2 screen;
    float hash(vec2 p){return fract(sin(dot(p,vec2(41.23,97.5)))*4375.22);}
    void main(){
      vec2 p=(screen-vec2(.64,.45))*span;
      vec2 skyUV=vec2(.48+.034*(p.x+scroll*.018),.16+p.y*.129);
      vec3 sky=texture2D(panorama,skyUV).rgb;
      vec3 dusk=mix(vec3(.68,.19,.22),vec3(.028,.018,.139),smoothstep(.15,4.8,p.y));
      vec3 color=mix(dusk,sky*vec3(.8,.65,.87),.52);
      float ribbon=2.9+.29*sin(p.x*.81+time*.21)+.16*sin(1.72*p.x);
      vec3 night=vec3(.013,.01,.072)+vec3(.15,.035,.33)*exp(-abs(p.y-1.4));
      night+=vec3(.031,.24,.24)*exp(-abs(p.y-ribbon)*1.6)*(.63+.37*sin(8.*p.x+time*.52));
      color=mix(color,night+sky*.22,twilight);
      float star=length(fract(p*5.)-.5);
      float seed=hash(floor(p*5.));
      color+=smoothstep(.94,1.,seed)*smoothstep(2.,3.6,p.y)*exp(-star*23.)*(1.3+.8*sin(94.*seed+time));
      float r=length(p-vec2(.56-.011*scroll,3.16));
      color+=mix(vec3(1.,.47,.16),vec3(.55,.84,1.),twilight)*(.83*exp(-1.35*r)+2.1*(1.-smoothstep(.48,.488,r)));
      // Rose light in the valley behind the trees.
      color+=mix(vec3(.35,.105,.044),vec3(.084,.051,.24),twilight)*exp(-abs(p.y-1.21));
      if(p.y<0.)color=mix(vec3(.009,.168,.184),vec3(.002,.012,.055),smoothstep(.22,2.7,-p.y));
      gl_FragColor=vec4(color,1.);
    }`}));r.frustumCulled=!1,r.renderOrder=-100;const p=us().children[0],c=G(t,new je(2,2),new ke({uniforms:{span:l},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 screen;
      void main(){
        screen=uv;
        vec4 clip=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position=vec4(position.xy,clip.z,1.);
      }`,fragmentShader:`
      varying vec2 screen;
      uniform vec2 span;
      void main(){
        float y=(screen.y-.45)*span.y;
        float bank=(1.-smoothstep(.26,1.28,y))*smoothstep(-.06,.008,y);
        gl_FragColor=vec4(.014,.021,.081,bank*.68);
      }`}),0,0,-3.65);c.frustumCulled=!1,c.renderOrder=-2;const f=[];for(const[h,g,d,u]of[[-18,2.47,9986715,.058],[-13,2.04,5455738,.11],[-8,1.53,1975885,.19]]){const v=new je(1,1);v.translate(0,.5,0);const x=new Ue({map:p.material.map,alphaTest:.24,color:8558014});x.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb=diffuseColor.rgb*.38+vec3(${new K(d).toArray().join(",")})*(1.-.38*vMapUv.y);`)},x.customProgramCacheKey=()=>String(d);const P=new ht(v,x,120),M=new Rt;for(let w=0;w<120;w++){const b=w*.28,C=g*(.75+.23*Math.sin(b*.9+h)+.13*Math.cos(b*1.7+h))*(.81+.32*s());M.scale.set(C*(.52+.23*s()),C,1),M.position.set(b+s()*.21,-.14,h+s()*.49),M.rotation.z=(s()-.5)*.15,M.updateMatrix(),P.setMatrixAt(w,M.matrix)}for(let w=-1;w<=1;w++){const b=w?P.clone():P;t.add(b),f.push({trees:b,offset:w*33.6,speed:u})}}const m=new aa({uniforms:{tDiffuse:{value:null},span:l,time:o,scroll:i},vertexShader:Za,fragmentShader:`
    varying vec2 screen;
    uniform sampler2D tDiffuse;
    uniform vec2 span;
    uniform float time,scroll;
    void main(){
      vec2 p=(screen-vec2(0.,.45))*span;
      float x=p.x+scroll*.53;
      float wave=.019*sin(x*3.8+time*2.7)+.008*sin(11.*x-time*3.)+.004*sin(x*25.+time*2.3);
      float y=p.y-wave;
      vec3 color=texture2D(tDiffuse,screen).rgb;
      if(y<0.){
        float wobble=sin(9.*p.y+time*2.+x*.73)+.5*sin(15.*p.y-time*2.-x*1.42);
        vec2 bend=vec2(.016*wobble,.008*sin(6.*x+time*3.))/span;
        vec3 through=texture2D(tDiffuse,screen+bend).rgb;
        float d=-y;
        float streak=sin(121.*d+wobble*2.3+time*3.)+.5*cos(219.*d+x*3.6);
        vec2 reflected=vec2(screen.x,.45+(d*1.57+wave)/span.y)+vec2(.051*wobble,.12*streak)/span;
        vec3 mirror=texture2D(tDiffuse,reflected).rgb;
        vec3 light=vec3(.10,.98,1.);
        float beam=x*3.2-d*1.33+wobble*.04;
        float rays=pow(.5+.5*sin(beam+sin(beam*1.6+time*.24)),4.)+.41*pow(.5+.5*sin(beam*3.41),6.);
        float shafts=(.09+.042*sin(beam*.21+time*.62))*rays*exp(-.73*d);
        float ripple=sin(x*7.+wobble*1.2+time)+cos(p.y*12.+x*2.-time*1.7);
        color=through*vec3(.62,.96,1.1)*mix(1.,.45,smoothstep(1.6,3.25,d));
        color+=light*(shafts+.035*exp(-abs(ripple)*10.)+.143*exp(-3.1*d));
        color=mix(color,mirror*vec3(.69,.91,.93),.65*exp(-3.08*d));
        color+=vec3(.018,.055,.11)*smoothstep(.8,3.,d);
        color*=1.-.79*smoothstep(2.32,3.66,d);
      }else{
        float fog=exp(-3.4*abs(p.y-.34));
        color+=vec3(.093,.043,.119)*fog*(.34+.18*sin(x*1.95+time*.5));
      }
      float crest=smoothstep(.3,1.35,sin(x*8.4+time*3.)+sin(x*16.-time*.7));
      color+=vec3(.58,1.,.91)*((.5+crest*2.)*exp(-120.*abs(y))+.23*exp(-14.*abs(y)));
      color*=1.-.47*pow(length(screen-.5)*1.38,2.8);
      gl_FragColor=vec4(color,1.);
    }`});return Object.assign(m.uniforms,{span:l,time:o,scroll:i}),{water:m,update(h,g,d,u,v){a.value=O.smoothstep(v,3,Cn),l.value.set(d,u),o.value=h*(n?.4:1),i.value=g;for(const{trees:x,offset:P,speed:M}of f)x.position.x=P-g*M%33.6}}}const pt=(t,e=.78)=>oa(new Fe({color:t,roughness:e,side:Be}),t,!1,!0),Io=pt("#737982"),fo=pt("#88472f",.56),mo=pt("#6d9047"),an=pt("#4b292a"),Il=pt("#D58B4F"),It=pt("#74ac37"),un=pt("#35723b"),Ls=pt("#ce80bb"),Ll=pt("#1a7474"),Ya=pt("#092938"),Wn=new Ue({color:new K(2.6,1.42,.32),side:Be});function Vt(t,e,n,s=fo){const a=new Qe(e),o=e.length*4,i=24,l=new $e(a,o,1,i,!1),r=l.attributes.position;for(let p=0;p<=o;p++){const c=p/o*(n.length-1),f=Math.min(n.length-2,Math.floor(c)),m=a.getPointAt(p/o),h=O.lerp(n[f],n[f+1],c-f);for(let g=0;g<=i;g++){const d=g*2*Math.PI/i,u=p*(i+1)+g,v=h*(1+.075*Math.sin(d*9+c*.93)+.046*Math.sin(d*3-c)),x=L().fromBufferAttribute(r,u).sub(m).multiplyScalar(v).add(m);r.setXYZ(u,x.x,x.y,x.z)}}l.computeVertexNormals(),G(t,l,s)}function Lt(t,e,n,s,a,o,i){const l=[],r=[];for(let p=0;p<12;p++){const c=p*2.4,f=a*(.52+.57*i()),m=f*.105,h=Math.cos(c)*a*.86;for(let g=0;g<=5;g++){const d=g/5,u=l.length/3,v=e+h*d**1.5,x=n+f*d-.58*Math.abs(h)*d*d,P=s+Math.sin(c)*a*d*.58,M=m*Math.sin(.07+d*3.07);if(l.push(v-M,x,P,v,x+.45*M,P+.57*M,v+M,x,P),g)for(let w=u;w<u+2;w++)r.push(w-3,w-2,w,w,w-2,w+1)}}G(t,xt(l,r),o)}function ca(t,e,n,s,a){Lt(t,e,n,s,.28,un,a);for(let o=-1;o<=1;o++){const i=.3+.26*a(),l=o*.15;Pe(t,L(e,n,s),L(e+l,n+i,s),.011,.005,It);for(let r=0;r<9;r++){const p=.047-.003*r,c=.53+r*.06;xe(t,e+l*c+.026*Math.cos(r*2.7),n+c*i,s+.03*Math.sin(r*2.7),p,p*1.2,p,Ls,a)}}}function Rs(t,e){const n=.82+e()*.09;for(const a of[-1,1]){const o=a*.31,i=a<0?.22+e()*.11:.39+e()*.14,l=xe(t,o,-1.48,-.18,.58,1.97,.62,Io,e);l.rotation.set(-.06,e()*.65,.27*a),bt(l,e(),e(),i*.8,e())}const s=xe(t,.04,n-.78,.17,.63,.87,.61,Io,e);bt(s,e(),e(),.65,e()),s.rotation.set(-.08,.3,.23);for(let a=0;a<9;a++){const o=e()*.61-.41;xe(t,o,n-.1+o*.41,.07+e()*.3,.17,.082,.24,mo,e)}Lt(t,-.17,n-.15,.16,.31,It,e)}const Rl=new Ue({color:new K(.46,2.7,2.25),side:Be});function El(t,e){Rs(t,e);const n=xe(t,0,.7,-.16,.66,1.47,.67,Io,e);bt(n,e(),e(),.31,e()),n.rotation.set(-.04,.18,.07);const s=xe(t,.45,.45,-.07,.47,.92,.6,Io,e);bt(s,e(),e(),.48,e()),s.rotation.set(.1,.32,-.19),Lt(t,.57,1.12,.14,.41,It,e);for(let a=0;a<8;a++){const o=e()*.6-.4;xe(t,o,1.97+.13*o,.03+e()*.17,.21,.1,.26,mo,e)}Lt(t,-.19,1.96,.11,.25,It,e);for(const a of[.84,1.12]){const o=xt([-.25,0,0,0,.17,0,.25,0,0,.25,-.11,0,0,.05,0,-.25,-.11,0],[0,1,4,0,4,5,1,2,3,1,3,4]);G(t,o,Rl,0,a,.89)}}function Es(t,e){const n=.22+e()*.38;Vt(t,[L(1,10,0),L(1,5,0),L(n,3,0),L(-.12,1.54,0),L(.04,.7,0),L(.14,-.31,0)],[1.34,1,.55,.51,.45,.06]);for(const s of[-1,1]){Vt(t,[L(.04,1.48,.1),L(s*.36,.89,.21),L(s*.64,.48,.22),L(s*.58,-.02,.25),L(s*.3,-.4,.26)],[.32,.24,.136,.086,.012]),Vt(t,[L(.29,2.76,0),L(s*.72,3.25,0),L(s*1.24,3.94,.1),L(s*2.5,4.36,.08)],[.39,.3,.14,.018]);for(let a=0;a<4;a++){const o=s*(.4+e()*.48),i=1.01+.44*e(),l=new Qe([L(s*.22,i+.66,.33),L(o,i,.48),L(o+.08,i-.35,.46),L(o,i-.78,.44)]);G(t,new $e(l,18,.01,5,!1),un);for(let r=1;r<=9;r++){const p=l.getPointAt(r/9);xe(t,p.x+(r%2?.042:-.042),p.y-.044,p.z,.043,.099,.025,r%3?un:It,e).rotation.set(.12,0,r%2?.65:-.65)}}for(let a=0;a<15;a++){const o=ao(t,s*(1.14+e()*.7),3.83+.085*a,1.22+1.17*e(),.52+e()*.47,.4+e()*.43,.16,"#b1df72");o.rotation.x=.21+e()*.49,o.position.x=s*(.3+e()*.56)}}for(let s=0;s<8;s++){const a=s*.72;xe(t,.57*Math.cos(a),1.04+.32*e(),.47*Math.sin(a),.28,.17,.16,mo,e)}ca(t,.23,1.21,.55,e)}function Bl(t,e,n){for(const a of[0,n]){const o=new ie;Es(o,e),o.scale.set(a===0?1:-1,.92+.14*e(),1),o.position.x=a,t.add(o)}const s=a=>Math.sin(a/n*Math.PI);for(const a of[-1,1]){const o=[],i=[];for(let l=0;l<=12;l++){const r=n*l/12,p=Math.sin(r*2.9)*a;o.push(L(r,.14+.62*(1-s(r))**3+.105*p,.06+a*.21*Math.cos(r*2.9))),i.push(.27+.11*Math.cos(r*1.9+a)**2)}Vt(t,o,i,a===1?fo:an)}for(let a=.43;a<n-.25;a+=.31+e()*.13){const o=.46+.53*(1-s(a))**3+.09*e();xe(t,a,o,.12,.38,.15,.34,mo,e),e()<.22?ca(t,a,o+.07,.23,e):Lt(t,a,o+.07,.2,.18+e()*.33,It,e);const i=e()-.5;Vt(t,[L(a,o,.22),L(a+i*.48,.18,.41),L(a+i*.76,-.04,.37),L(a+i,-.19-e()*.22,.29)],[.105,.091,.047,.006],fo)}}function Fl(t,e){const n=new ie;t.add(n),n.rotation.set(-.035,-.61,.18),Vt(n,[L(0,0,-1.63),L(-.04,.012,-.65),L(.024,.01,.3),L(0,0,.62)],[.59,.56,.555,.51]);for(let s=0;s<23;s++){const a=s*2.399,o=Math.cos(a),i=Math.sin(a);Vt(n,[L(o*.55,i*.55,-1.61),L(o*.53-.05,i*.52,-.43),L(o*.51+.06,i*.51,.37),L(o*.48,i*.48,.61)],[.045,.07,.049,.026],s%4?fo:an)}G(n,new lo(.53,48),an,0,0,.623),G(n,new lo(.47,48),Il,0,0,.635);for(let s=0;s<7;s++){const a=G(n,new ot(.051+s*.059,.009,5,42),an,.028,0,.642);a.scale.y=.87+e()*.19}Pe(n,L(0,.39,0),L(-.24,.78,.02),.13,.069,fo);for(let s=0;s<9;s++)xe(t,.11+e()*.64,.47,-.17,.23,.13,.29,mo,e);Lt(t,.26,.52,-.07,.21,It,e)}function Ul(t,e,n){const s=new ie;for(let o=0;o<54;o++){const i=o*.48,l=n===0?.02+.158*Math.sin(i*1.78)+.09*Math.cos(i*2.6):n===1?-2.87:-3.38,r=.27+.4*e();xe(s,i,l-.36,e()*.45,.45+r,.4+r*.64,.49,n===2?Ya:Io,e),n===0?(xe(s,i,l+.085,.42,r+.18,.18,.29,mo,e),o%4===0?ca(s,i,l+.17,.48,e):Lt(s,i,l+.22,.39,.13+e()*.36,o%2?It:un,e)):Lt(s,i,l+.08,.38,.34+e()*.55,n===1?Ll:Ya,e)}const a=t(s);if(!n)for(const o of a.children){const i=o.geometry.attributes.position;for(let l=0;l<i.count;l++)i.setY(l,Math.max(-.041,i.getY(l)))}return a}function Wl(){const t=new ie;for(const n of[0,2.7])Pe(t,L(n,-3.7,0),L(n,3.1,0),.047,.039,fo),G(t,new po(.11),Wn,n,3.1,0).scale.y=1.55;const e=new Qe([L(0,3,0),L(1.35,2.74,0),L(2.7,3,0)]);G(t,new $e(e,24,.012,6,!1),Wn);for(let n=0;n<9;n++){const s=e.getPointAt(n/9),a=e.getPointAt((n+1)/9);G(t,xt([...s.toArray(),...a.toArray(),s.x+.13,s.y-.37,.05],[0,1,2]),n%2?Ls:Wn)}return t}function jl(t,e){const n=[],s=[],a=[];for(const[c,f]of[[-.24,.008],[-.17,.065],[-.07,.079],[.08,.052],[.185,.018],[.28,.085]]){const m=n.length/3;for(let h=0;h<10;h++){const g=h*.2*Math.PI,d=Math.sin(g);if(n.push(c,d*f,Math.cos(g)*f*(c>.2?.12:.6)),a.push(...new K(1524327).lerp(new K(7256490),.53-d*.46).toArray()),m){const u=m+h,v=m+(h+1)%10;s.push(u-10,v-10,u,v-10,v,u)}}}const o=xt(n,s);o.setAttribute("color",new de(a,3));const i=new Fe({vertexColors:!0,roughness:.33,metalness:.38,side:Be}),l=new ht(o,i,7),r=new Rt,p=Array.from({length:l.count},(c,f)=>[f*.38,e()*.43,e()*.37+.63]);return t.add(l),l.frustumCulled=!1,(c,f,m)=>{const h=m+5,g=m*.5+1-(c*.47+f*.57)%h;p.forEach(([d,u,v],x)=>{const P=f*2.2-x*.85;r.rotation.set(0,.41*Math.sin(5*P),.125*Math.cos(P)),r.scale.setScalar(v),r.position.set(g+d,-1.96+u+.105*Math.sin(P),-2.1-.11*x),r.updateMatrix(),l.setMatrixAt(x,r.matrix)}),l.instanceMatrix.needsUpdate=!0}}function Nl(t,e){const n=Ce(817),s=[];for(const[l,r,p]of[[0,.32,-4.5],[1,.65,-3],[2,1.18,2.8]]){const c=Ul(e,n,l);for(let f=-1;f<=1;f++){const m=f?c.clone():c;t.add(m),m.position.z=p,s.push({group:m,offset:f*25.92,rate:r})}}const a=la.map(({type:l,at:r,span:p=0})=>{const c=new ie;return p?Bl(c,n,p*3.6):{root:Es,log:Fl,rock:Rs,spire:El}[l](c,n),{at:r,span:p,group:e(c)}}),o=e(Wl());a.push({at:Cn,group:o});for(const{group:l}of a)t.add(l),l.position.z=-1.3;const i=jl(t,n);return(l,r,p,c,f)=>{i(l,f,c);for(const{group:m,offset:h,rate:g}of s)m.position.x=h-l*g%25.92;for(const{at:m,group:h,span:g=0}of a)h.position.x=r+m*p-l-(h===o?1.35:0),g&&(h.scale.x=p/3.6),h.visible=h.position.x<c/2+3&&h.position.x+g*p>-c/2-3,h.visible&&h!==o&&(h.position.y=.023*Math.sin(3.4*f+m))}}function Gl(t){const e=Is.length,n=new je(1.14,1.14),s=new zi(new Float32Array(e),1);n.setAttribute("fade",s);const a=new ke({transparent:!0,depthWrite:!1,blending:vt,uniforms:{time:{value:0}},vertexShader:`
      varying vec2 p;varying float age,flutter;
      attribute float fade;
      uniform float time;
      void main(){
        p=uv-.5;age=fade;flutter=.5+.5*sin(time*25.+float(gl_InstanceID)*2.);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 p;varying float age,flutter;
      void main(){
        float r=length(p);
        float a=atan(p.y,p.x);
        vec2 q=vec2(abs(p.x),p.y);
        vec2 wing=vec2(q.x-.10,q.y-.061-.029*flutter);
        float wings=length(vec2(wing.x+wing.y,2.4*(wing.x-wing.y+(.4-flutter)*wing.x)));
        float body=length(p*vec2(1.16,.92));
        vec3 tint=vec3(1.,.32,.018);
        vec3 color=tint*(1.68*exp(-12.*r)+3.1*(1.-smoothstep(.044,.072,body)));
        color+=vec3(3.,2.6,1.1)*(1.-smoothstep(.089,.114,wings));
        color+=vec3(3.,2.,.5)*exp(-r*30.);
        if(age>0.){
          float ring=abs(r-.43*age);
          float sparks=pow(.5+.5*cos(7.*a+age*2.),9.);
          color=tint*(3.*sparks*exp(-ring*42.)+.4*exp(-12.*r))*(1.-age);
        }
        gl_FragColor=vec4(color,1.);
      }`}),o=new ht(n,a,e),i=new ft;o.frustumCulled=!1,t.add(o);const l=new Map;return(r,p,c,f,m)=>{r.time||l.clear(),a.uniforms.time.value=p;let h=0;for(const g of r.pearls){const d=c+(g.at-r.time)*f;if(Math.abs(d)>m/2+.8)continue;g.taken&&!l.has(g)&&l.set(g,p);const u=g.taken?.001+(p-l.get(g))*3.2:0;u>=1||(s.setX(h,u),o.setMatrixAt(h++,i.makeTranslation(d,g.y/100+.038*Math.sin(4*p+g.at),1)))}s.needsUpdate=o.instanceMatrix.needsUpdate=!0,o.count=h}}function Vl(t,e){const n=Ce(209),s=224,a=new Ne,o=new ct(new Float32Array(s*3),3),i=new ct(new Float32Array(s),1);a.setAttribute("position",o),a.setAttribute("size",i);const l=new ke({transparent:!0,depthWrite:!1,blending:vt,vertexShader:`
      attribute float size;varying float kind;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=size;
        kind=position.z>.5?2.:position.y>0.?1.:0.;
      }`,fragmentShader:`
      varying float kind;
      void main(){
        float r=length(gl_PointCoord-.5);
        vec3 c=kind>1.5?vec3(.75,1.4,1.6):kind>.5?vec3(1.55,.83,.21):vec3(.18,.62,.63);
        float light=kind<.5?.54*exp(-abs(r-.32)*22.):exp(-8.*r)+1.55*exp(-r*32.);
        gl_FragColor=vec4(c*light,1.);
      }`}),r=new To(a,l);r.frustumCulled=!1,t.add(r);const p=Array.from({length:158},()=>[n(),n(),n()]);let c=[];return{reset(){c=[]},splash(f=0){if(!e)for(let m=0;m<24;m++)c.push({height:f,x:n()*1.54-.77,vx:4.6*(n()-.68),vy:f?n()*1.5-.6:.75+n()*2.9,age:0})},update(f,m,h,g,d,u,v,x){let P=0;function M(w,b,y,C){P!==s&&(o.setXYZ(P,w,b,y),i.setX(P++,C*x))}for(const[w,b,y]of p){const C=O.euclideanModulo(w-m*(.1+.45*y)/h,1),_=u?(b+.29*f)%1*6-1:b*6.5-2.92+.18*Math.sin(w*49+f*1.1);M((C-.5)*h,_,u?1:-2,(_>0?10:6)*(.38+y)*(.82+.24*Math.sin(5*f+50*y)))}if(d<.01)for(let w=0;w<18;w++){const b=(w/18+f*1.67)%1,y=d<-.2?d+.24+b*.85+.12*Math.sin(w*31):.025+.137*Math.sin(Math.PI*b)*Math.cos(w*2.43);M(g-.62-1.87*b,y,1,(1-b)*10)}for(const w of c)w.age+=v,M(g+w.x+w.age*w.vx,w.height+w.age*(w.vy-4.5*w.age),1,14*(1-w.age));c=c.filter(w=>w.age<.81),o.needsUpdate=i.needsUpdate=!0,a.setDrawRange(0,P)}}}function ql({environment:t,panorama:e,bake:n,rider:s,reduced:a}){const o=new Zn,i=new as(-7,7,4.4,-3.6,.1,42);i.position.z=8,o.environment=t,o.environmentIntensity=.78;const l=Al(o,e,a),r=new cn(16765081,3.1),p=new cn(11987199,3.8);r.position.set(4,5,1),p.position.set(-2,3,-4),o.add(r,p,new ls(16768508,4506863,1.03));const c=Nl(o,n),f=Gl(o),m=Vl(o,a);let h=0;function g(d,u,v,x,P,M,w){if(!(M>0&&Number.isFinite(M)))return;const b=Math.max(9,8*M),y=b/M;(b!==h||i.top!==y*.55)&&(h=b,i.left=-b/2,i.right=b/2,i.top=y*.55,i.bottom=-y*.45,i.updateProjectionMatrix());const C=-.265*b,_=O.clamp(b*.26,3.1,4.2),T=d.time*_;l.update(u,T,b,y,d.time),c(T,C,_,b,u),f(d,u,C,_,b);const A=d.height/100,k=v==="lost",I=v==="finish",D=a?0:.036*Math.sin(4.9*u);s.root.position.set(C,A+.087+D,.05),s.root.rotation.z=a?0:k?-.36*Math.min(1,x*3):A>0?-d.pitch:D*1.5;const B=k?1:A>0?Math.abs(d.pitch)*3.65:A<-.1?.68:0;s.pose(u,B,a||k||I?-1:d.boostAge),m.update(u,T,b,C,A,I,P,w/y/85)}return{draw:g,mount(){o.add(s.root)},reset:m.reset,splash:m.splash,compile(d,u){return cs(d,i,o,{outputTarget:u})},render(d){const[u,v]=d.passes,x=u.scene,P=u.camera,{strength:M,threshold:w}=v;u.scene=o,u.camera=i,v.strength=.48,v.threshold=.83,d.insertPass(l.water,1);try{d.render()}finally{d.removePass(l.water),u.scene=x,u.camera=P,v.strength=M,v.threshold=w}}}}const Ol=new $n({color:13107189,roughness:.08,metalness:.55,clearcoat:1}),Bs=new ho(1,12,9);function Xl(t,e,n,s,a,o,i,l,r=Bs){const p=G(t,r,e,n,s,a);return p.scale.set(o,i,l),p}function Hl(t){const s=L(0,1,0),a=new ie,o=new ie,i=[];a.name="Smush · river spider",a.rotation.y=-2.2,a.scale.setScalar(3.56);const{leg:l,stripe:r}=Ti(o,({hip:_,knee:T,ankle:A,tip:k})=>{const I=k.clone().applyAxisAngle(s,-2.2).multiplyScalar(3.0616),D=I.x/1.15,B=jt(D,1).z-.07*D*D,F=.91*Math.tanh(1.25*(I.z-.07*D*D)/B),N=jt(D,F).divideScalar(3.56).applyAxisAngle(s,2.2);A.copy(N).multiplyScalar(.88),A.y=N.y+.018,T.lerp(A,.11);const H=s.clone().cross(T).normalize();i.push({hip:_,knee:T,ankle:A,toe:N,hinge:H})}),p=t(o);a.add(p);function c(_,T){const A=new ht(_,T,8);return A.instanceMatrix.setUsage(Di),a.add(A),A}const f=L(),m=new Rt;function h([_,T]){const A=new Ye(T,_,1,12).translate(0,.5,0),k=c(A,l);return(I,D,B)=>{f.subVectors(B,D),m.scale.y=f.length(),m.position.copy(D),m.quaternion.setFromUnitVectors(s,f.normalize()),m.updateMatrix(),k.setMatrixAt(I,m.matrix),I===7&&(k.instanceMatrix.needsUpdate=!0)}}const g=h(jo.upper),d=h(jo.lower),u=h(jo.foot),v=c(Bs,r),x=new ft,P=jo.knee,M=L(),w=L(),b=L(),y=L();function C(_,T,A){p.position.y=.017+.003*Math.sin(4*_)-.021*T,p.rotation.x=.035*Math.sin(_*3)-.14*T;for(const[k,{hip:I,knee:D,ankle:B,toe:F,hinge:N}]of i.entries())M.copy(I).applyQuaternion(p.quaternion).add(p.position),w.copy(D),w.y+=.004+.003*Math.sin(4*_+k*1.5)-.019*T,w.x*=1+.08*T,b.copy(B),y.copy(F),A&&Ai(M,w,b,y,N,A),g(k,M,w),d(k,w,b),u(k,b,y),v.setMatrixAt(k,x.makeScale(P,P,P).setPosition(w));v.instanceMatrix.needsUpdate=!0}return{spider:a,pose:C}}function jt(t,e){const n=.79*Math.pow(Math.max(0,1-t*t),.8)*(1-.22*t),s=.15*t*t+.05*t**5+.1*e*e*(1-t*t);return L(1.15*t,s+.009*e*Math.sin(18*t),e*n+.07*t*t)}function Zl(t){const e=new ie,n=[],s=[],a=[],o=new Fe({color:12773233,roughness:.48}),i=new Fe({vertexColors:!0,side:Be,roughness:.61}),l=new K(1464103),r=new K(9030441);for(let f=0;f<=64;f++)for(let m=0;m<=24;m++){const h=f/32-1,g=m/12-1,d=f*25+m,u=jt(h,g);n.push(...u.toArray());const v=.25+.25*Math.abs(g)+.23*h*h+.18*Math.sin(19*h-4*Math.abs(g)),x=1-.79*Math.exp(-4*u.x**2-6*u.z**2);a.push(...l.clone().lerp(r,v).multiplyScalar(x).toArray()),f&&m&&s.push(d-26,d-25,d,d-26,d,d-1)}const p=xt(n,s);p.setAttribute("color",new de(a,3)),G(e,p,i);function c(f,m){const h=new Qe(f);G(e,new $e(h,f.length*2,m,5,!1),o)}c([L(-1.38,.26,-.015),L(-1.24,.153,.02),...Array.from({length:17},(f,m)=>jt(m/8-1,0))],.018);for(const f of[-1,1]){c(Array.from({length:33},(m,h)=>jt(h/16-1,f)),.009);for(let m=0;m<9;m++){const h=-.9+.194*m;c(Array.from({length:7},(g,d)=>jt(h+.27*(1-h*.35)*(d/6)**1.4,f*d/6)),.005)}}for(const[f,m,h]of[[-.74,.34,.053],[-.66,.53,.026],[.56,.73,.04],[.63,.74,.019],[.76,-.64,.029]]){const g=jt(f,m);Xl(e,Ol,g.x,g.y+h*.52,g.z,h,h*.76,h)}return t(e)}function Yl(t){const e=new ie,n=new ie,{spider:s,pose:a}=Hl(t),o=.29;s.position.y=-o,n.add(s),e.add(Zl(t),n),e.rotation.x=.335;function i(l,r,p=-1){const{u:c,tuck:f,angle:m}=_i(p);n.position.y=o+.44*4*c*(1-c),n.rotation.z=m;const h=Math.max(0,1-Math.abs(p-.7)/.12);a(l,Math.max(r,.91*h),f)}return i(0,0),{root:e,pose:i}}function Ql({scene:t,camera:e,canvas:n,panorama:s,bake:a,ui:o,sound:i,getAudio:l,record:r,reduced:p}){const c=Yl(a),f=new ie;t.add(f),f.add(c.root),f.rotation.y=.65,f.scale.setScalar(.41);const m={x:-5.49,y:.67,z:5.38,radius:2.45};function h(I){f.position.set(m.x,-.18+Math.sin(I*2)*.024,m.z+.048*Math.cos(I*1.2)),f.rotation.z=Math.sin(I*1.9)*.06,c.pose(I,0)}h(0);const g="<span><kbd>Space</kbd> or <kbd>Click</kbd> Jump<span> · Tap again in midair</span></span> <em></em> <span>Hold <kbd>S</kbd> to dive</span> <em></em> <span><kbd>R</kbd> Restart</span> <span><kbd>Esc</kbd> Leave</span>";let d,u,v,x,P,M,w,b;function y(){d??=ql({environment:t.environment,panorama:s,bake:a,rider:c,reduced:p}),d.mount()}function C(){c.root.position.set(0,0,0),c.root.rotation.z=0,f.add(c.root),h(0)}function _(I){y();try{d.draw(Oa(),0,"ready",0,0,e.aspect,n.height),d.render(I)}finally{C()}}function T(){y(),u??=Dl(l()),u?.stop(),v=Oa(),x="ready",P=M=b=0,w=!1,o.hint(g),o.caption("<small>Collect the fireflies</small>Double jump over tall rocks. Dive under roots."),d.reset(),k(0,new Set)}function A(I){if(I==="KeyR")return T();x==="run"&&["KeyW","Space","ArrowUp"].includes(I)&&v.leap()&&(d.splash(v.height/100),i.tone(415,1040,.042,.28,0,"triangle"))}function k(I,D){if(P+=I,M+=I,x==="ready"&&P>1.26&&(x="run",o.caption(),i.note(2)),x==="run"){w=D.has("KeyS")||D.has("ArrowDown");const B=v.height,F=v.bubbles,N=v.tick(I,w);for(v.bubbles<F&&u?.pop(v.bubbles);b<v.score;)i.note(2+b%3),b++;B===0&&v.height>0&&i.tone(260,650,.043,.29,0,"triangle"),B<0!=v.height<0?(d.splash(),v.height<0?u?.dive():u?.surface()):B>0&&v.height===0&&(d.splash(),i.tone(170,440,.055,.21),i.tone(550,830,.024,.13,.065)),N&&(P=0,x=N==="finish"?"finish":"lost",d.splash(),x==="finish"?(i.win(),r(b,v.pearls.length),o.caption("<small>"+b+" / "+v.pearls.length+" fireflies</small>"+(b===v.pearls.length?"A perfect run!":"Made it downstream!"))):(u?.surface(),i.miss(),N==="air"?o.caption("Out of air! Dive a little later."):N==="root"?o.caption(w?"Dive a little earlier.":"Hold <kbd>S</kbd> until the last root passes."):N==="spire"?o.caption("Tap <kbd>Space</kbd> again in midair to clear the tall rock."):o.caption("Jump just before the "+(N==="rock"?"rocks.":"log."))),o.hint(sa))}o.air(x==="run"?v.bubbles:null),o.badge("Leaf of Faith","✦ "+b+" / "+v.pearls.length,v.time/Cn),d.draw(v,M,x,P,I,e.aspect,n.height)}return{idle:h,prepare:_,start:T,key:A,update:k,spot:m,replay:T,replayLabel:()=>x==="lost"||x==="finish"?kn:"Restart",compile(I,D){y();try{return d.compile(I,D)}finally{C()}},point(I,D,B){B&&((x==="finish"||x==="lost")&&P>.34?T():A("Space"))},render(I){d.render(I)},stop(){u?.stop(),C()}}}const Qa="#100e21",$l={low:"#ffca70",level:"#79ffe1",high:"#ff8875"};function Kl(t,e,n,s){const a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("class","ag-dart-guide"),a.setAttribute("aria-hidden","true"),a.style.display="none",a.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="arc">
        <path stroke="${Qa}" stroke-width="7" stroke-opacity=".83"/>
        <path stroke="#fffbed" stroke-width="4"/>
      </g>
      <g class="timing" stroke-dashoffset="-4">
        <circle pathLength="100" stroke="${Qa}" stroke-width="6.5"/>
        <circle pathLength="100" stroke="currentColor" stroke-width="3"/>
      </g>
    </g>`,t.prepend(a);const o=a.querySelector(".timing"),i=a.querySelector(".arc"),l=new ft,r=new le;function p(c,f,m,h,g){const d=t.clientWidth,u=t.clientHeight,v=Math.max(.84,Math.min(1.36,Math.min(u,d*1.45)/680));l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(e.matrixWorld);const x=()=>((1+r.x)*d*.5).toFixed(2),P=()=>((1-r.y)*u*.5).toFixed(2);a.style.display="block",r.copy(m).applyMatrix4(l),o.setAttribute("transform","translate("+x()+" "+P()+") scale("+v+")"),o.style.display=g?"":"none",i.style.opacity=g?"1":".72";const M=_s(h);a.style.color=$l[M],o.setAttribute("stroke-dasharray",M==="level"?"none":"17 8");const w=23+(s?0:38*Math.abs(h-Ao));for(const y of o.children)y.setAttribute("r",w);let b="";for(let y=0;y<=24;y++)f.sample(r,m,c,y/36).applyMatrix4(l),b+=(y?"L":"M")+x()+" "+P();i.setAttribute("stroke-dasharray",".1 "+15*v);for(const y of i.children)y.setAttribute("d",b)}return{show:p,hide(){a.style.display="none"}}}const zo=2.46,Fs=.118,$a=Fs+.002,eo=-17.4,qt=-1.62,So=2.65,Ka=(t,e)=>t<-13.25&&t>-19.15&&Math.abs(e-qt)<2.18,Jl=(t,e)=>Math.hypot(t-eo+.56,e-qt+1.4)<.63||Math.abs(t-eo-.05)<.37&&e>qt-1.97&&e<qt+1.47,sn=["#88ffe4","#ffae75","#ff90c4"],jn="<span><kbd>Mouse</kbd> or <kbd>WASD</kbd> Aim</span> <em></em> <span>Hold <kbd>Click</kbd> or <kbd>Space</kbd> · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>",ec='<span><i class="ag-level"></i> Level power</span> <em></em> <span>Power cycles · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>';function Us(t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=new so(n);return s.colorSpace=wt,s.anisotropy=8,{ctx:n.getContext("2d"),material:new Ue({map:s})}}function tc(){const{ctx:t,material:e}=Us(1024,1024);t.translate(512,512),t.scale(1e3,1e3),t.fillStyle="#182839",t.fillRect(-.512,-.512,1.024,1.024);const n=[["#ff5642","#e23e35"],["#1f827c","#295c5e"],["#f7b369","#933e38"]],s=(i,l,r)=>{t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.strokeStyle=l,t.lineWidth=r,t.stroke()},a=Math.PI/10;for(let i=2;i>=0;i--){const l=ra[i].radius;for(let r=0;r<20;r++)t.rotate(a),t.beginPath(),t.moveTo(0,0),t.arc(0,0,l,-a/2,a/2),t.fillStyle=n[i][r%2],t.fill();s(l,"#1b1b28",.015),s(l,"#ffdb89",.004)}const o=Ce(765);for(let i=0;i<18e3;i++){const l=Math.sqrt(o())*.486,r=o()*Math.PI*2;t.fillStyle=i%2?"#fff7be2d":"#32181740",t.fillRect(l*Math.cos(r),l*Math.sin(r),.0015,.0035)}for(let i=0;i<10;i++)t.rotate(2*a),t.fillStyle="#ffe4aa",t.fillRect(-.004,-.46,.008,.034),t.fillStyle="#202339",t.fillRect(-.004,-.245,.008,.029);return t.fillStyle="#172030",t.beginPath(),t.arc(0,0,.039,0,2*Math.PI),t.fill(),s(.039,"#ffe5a4",.005),e}function oc(t,e,n,s,a,o){const i=ms(174,4.2);i.position.set(1.4,-.17,-.56),t.add(i);const l=(h,g,d)=>{const u=new Qe(h),v=h.length*5,x=new $e(u,v,1,10,!1),P=x.attributes.position;for(let M=0;M<=v;M++){const w=M/v,b=u.getPointAt(w),y=O.lerp(g,d,w)*(1+.05*Math.sin(w*22));for(let C=M*11;C<(M+1)*11;C++){const _=L().fromBufferAttribute(P,C).lerp(b,1-y);P.setXYZ(C,_.x,_.y,_.z)}}return x.computeVertexNormals(),G(t,x,e),u},r=l([L(1.43,2.1,-.47),L(.79,2.47,-.24),L(.33,2.63,.03),L(-.05,2.65,.08),L(-.61,2.62,.09),L(-1.22,2.68,.06),L(-1.85,2.87,-.29)],.203,.032),p=l([L(-.69,2.63,.09),L(-1.12,2.8,.18),L(-1.95,2.76,.56)],.082,.021),c=Ce(108);for(let h=0;h<24;h++){const g=(h%3?r:p).getPointAt(.69+.31*c()),d=ao(t,-.58-c()*2.7,0,.58+.75*c(),.25+.12*c(),.33+.48*c(),.11,"#b4eea6");d.position.copy(g),d.rotation.z=c()-.5}for(let h=0;h<10;h++)ao(t,h*.65,0,1.28,.37,.42,.09,"#abd694").position.set(1.4,2.93+c()*.12,-.5);for(let h=-2;h<=2;h++){const g=G(t,new ot(.138,.014,6,28),n,h*.026,2.65,.08);g.rotation.y=Math.PI/2,g.rotation.z=h*.028}Pe(t,L(0,2.56,.08),L(0,zo,.08),.021,.021,n),G(t,new ot(.044,.012,8,24),a,0,zo,.08);const f=new Qe([L(-1.4,2.72,.07),L(-.71,2.43,.13),L(0,2.53,.22),L(.8,2.28,.09),L(1.47,2.44,-.2)]);G(t,new $e(f,42,.007,5,!1),q("#4e2527"));for(let h=1;h<17;h++){const g=f.getPointAt(h/17);o(g.x,g.y-.028,g.z,.023,.046,.024,e),G(t,new ho(.026,10,8),s,g.x,g.y-.058,g.z).scale.y=1.38}const m=-1.24;Pe(t,L(m,2.67,.06),L(m,1.86,.06),.008,.008,a);for(const h of[-.17,.17])o(m,1.62+h,.06,.238,.05,.238,e);o(m,1.62,.06,.157,.315,.157,s);for(const h of[-.082,.082])o(m+h,1.62,.146,.017,.32,.018,e);G(t,new Qn(.19,.128,4),a,m,1.88,.06).rotation.y=Math.PI/4}function nc(t,e){const n=["#ff8851","#ffe6a4"].map((i,l)=>{const r=G(t,new je(1,1,2,16),q(i),-1.24,2.29-l*.065,.08);return r.frustumCulled=!1,r.geometry}),s=Ce(477),a=new po(1),o=Array.from({length:e?7:23},(i,l)=>{const r=G(t,a,q(["#ffb259","#97d7a2","#ffd384"][l%3],!0));return r.scale.set(.014+s()*.018,.007+s()*.006,.003),r.castShadow=!1,r.receiveShadow=!1,{m:r,x:s()*6-3,phase:s()*7,speed:.32+s()*.48,z:-.27-s()*2.8}});return(i,l)=>{for(const[r,p]of n.entries()){const c=p.attributes.position;let f=0,m=0;for(let h=0;h<=16;h++){const g=h/16,d=1.61*tn(i-g*.32)+.24*g*Math.sin(8*g-8*i+r)+.1-r*.24,u=Math.sin(d),v=Math.cos(d);h&&(f+=u*(.034-r*.008),m-=v*(.034-r*.008));for(let x=0;x<3;x++){const P=(x-1)*(.034-r*.01),M=h===16&&x===1?.053:0;c.setXYZ(h*3+x,f+P*v-M*u,m+P*u+M*v,.016*Math.sin(g*9-i*5))}}c.needsUpdate=!0,p.computeVertexNormals()}for(const{m:r,x:p,phase:c,speed:f,z:m}of o){const h=(i*f+c)%3.6;r.position.set(p+1.65*(Va(i)-Va(i-h/f)),3.23-h+.11*Math.sin(c+i*4),m),r.rotation.set(c+2.2*i,Math.sin(i*2+c),c+2*i+.5*l)}}}function ac(t,e){const n=new ie,s=q("#88472f"),a=q("#b67441"),o=q("#ecad54"),i=q("#ffd28a",!0).clone();i.color.setRGB(4.1,2.1,.67);const l=(d,u,v,x,P,M,w)=>G(n,new qe(x,P,M,2,.014),w,d,u,v),r=q("#d7a969");oc(n,s,r,i,o,l);const p=new ie;for(const d of[-1,1]){const u=L(d*.26,2.098,-.04);Pe(p,L(0,zo,-.04),u,.014,.014,r),G(p,new ot(.032,.01,8,20),o,...u.toArray())}G(p,new Ye(.595,.61,.17,80),q("#252335"),0,1.56,-.092).rotation.x=Math.PI/2;for(const d of[.513,.578])G(p,new ot(d,.012,6,90),o,0,1.56,-.001);for(let d=0;d<20;d++){const u=Math.PI*d/10;G(p,new po(.014),d%5?o:i,.548*Math.sin(u),1.56+.548*Math.cos(u),.004)}l(1.37,1.56,-.084,.89,1.15,.125,a);for(let d=0;d<4;d++)l(0,.085,2.35+d*.16,1.36,.15,.155,d%2?a:s);l(0,.162,2.39,1.32,.009,.029,i),t.add(e(n));const c=new ie,f=e(p);c.position.set(0,zo,Fs),f.position.y=-zo,t.add(c),c.add(f),G(f,new lo(.512,96),tc(),0,1.56,.002);const m=Us(512,660);G(t,new je(.82,1.08),m.material,1.37,1.56,-.018);const h=new ko("#ffaf51",3.8,4.8,1.7);return h.position.set(.28,2.09,.85),t.add(h),{draw:d=>{const u=m.ctx;u.fillStyle="#152738",u.fillRect(0,0,512,660),u.textAlign="center",u.font='bold 41px "Space Grotesk",sans-serif',u.fillStyle="#ffdf99",u.fillText("BLAME THE WIND",256,83,426),u.fillRect(43,112,426,4);for(const[v,{points:x}]of ra.entries()){const P=119+v*137;u.fillStyle=["#ff6850","#4eb6a5","#f4b669"][v],u.beginPath(),u.arc(P,189,46,0,7),u.fill(),u.fillStyle="#15192b",u.fillText(x,P,203)}u.font='bold 34px "IBM Plex Mono",monospace';for(let v=0;v<3;v++){const x=310+61*v;u.fillStyle=sn[v],u.fillText("0"+(v+1),92,x),u.fillStyle="#9d9daf",u.fillText("··········",246,x),u.fillStyle="#fff3d6",u.fillText(d[v]??"–",416,x)}u.fillStyle="#ffdf99",u.fillRect(43,476,426,4),u.font='bold 67px "Space Grotesk",sans-serif',u.fillText(d.reduce((v,x)=>v+x,0)+" pts",256,578),u.font='bold 27px "IBM Plex Mono",monospace',u.fillText("TARGET  60",256,625),m.material.map.needsUpdate=!0},pivot:c,disk:f}}function sc(t){const e=new ie,n=new Fe({color:"#ffc681",metalness:.49,roughness:.31});Pe(e,L(0,0,0),L(0,0,.26),.005,.011,n),Pe(e,L(0,0,.044),L(0,0,.109),.016,.014,q("#1e213a")),Pe(e,L(0,0,.06),L(0,0,.088),.017,.016,q(t,!0));const s=new Ot;s.moveTo(0,.15),s.lineTo(.033,.214),s.lineTo(.031,.247),s.lineTo(0,.264),s.closePath();const a=new ln(s);a.rotateX(Math.PI/2);for(let o=0;o<4;o++){const i=G(e,a,q(t,o%2===1));i.rotation.z=o*Math.PI/2}return e.visible=!1,e}function ic({scene:t,camera:e,ui:n,height:s,sound:a,record:o,reduced:i,bake:l}){const r=new ie;t.add(r),r.position.set(eo,s(eo+So,qt),qt),r.rotation.y=Math.PI/2;const{draw:p,pivot:c,disk:f}=ac(r,l);p([]);const m=sn.map(sc);r.add(...m);const h=L(),g=Kl(n.host,r,e,i),d=G(r,new Ii(.94,1,52),new Ue({transparent:!0,depthWrite:!1}));d.visible=!1;const u=new ht(new ho(1,6,4),new Ue({transparent:!0,opacity:.8,depthWrite:!1,blending:vt}),12),v=new Rt;u.visible=!1,u.frustumCulled=!1,r.add(u);const x=new Se,P=L(),M=new rs,w=new Kn(L(1,0,0),-eo-$a),b=L(),y=L(0,0,1),C=L(),_=nc(r,i);let T,A=0,k,I,D,B,F,N;const H=Z=>i?.72*Z:Z;function ee(Z){c.rotation.z=(i?.115:.25)*tn(H(Z)-.25)}function te(Z){ee(Z);const he=H(Z),me=tn(he);return _(he,me),me}function oe(){N=.17+.11*O.smoothstep(e.aspect,1.34,1.58),e.position.copy(r.localToWorld(L(N,1.62,So))),e.rotation.set(0,Math.PI/2,0,"YXZ"),e.fov=Math.max(52,2*Math.atan(1.72/(So*e.aspect))*180/Math.PI),e.updateProjectionMatrix(),e.updateMatrixWorld()}function ce(){oe(),T=[],D=0,I=0,k="aim",B=null,p(T),x.set(-.24,.19),d.visible=!1,m.forEach(Z=>{r.add(Z),Z.visible=!1}),ve(),n.hint(jn),n.caption("Time the swing · Score <b>60</b> in three throws"),n.badge("Blame the Wind","0 pts")}function ve(Z=tn(H(A))){x.x=O.clamp(x.x,-.82,.82),x.y=O.clamp(x.y,-.65,.67),h.set(x.x,1.56+x.y,$a);const he=k==="charge"?kl(I):0;re(he),b.copy(m[T.length].position),F=Pl(he,Z),g.show(h,F,b,he,k==="charge"),n.throwMeter(he,Z)}function Le(Z,he,me,R){if(k!=="aim"&&k!=="charge")return;M.setFromCamera({x:Z,y:he},e);const j=M.ray.intersectPlane(w,L());j&&(r.worldToLocal(j),x.set(j.x,j.y-1.56),me&&k==="aim"?Ge(R):ve())}function re(Z){const he=m[T.length];he.visible=!0;const me=1.8+.22*Z,R=So-me;he.position.set(N+R*(.37+.045*Z+.025*x.x),1.62-R*(.31-.018*x.y),me),he.rotation.set(.18+.04*Z,.18-.15*x.x,.28+.52*Z)}function Ge(Z){k==="aim"&&(k="charge",B=Z,I=0,n.caption(),n.hint(ec),ve())}function Oe(Z){if(k==="end"&&Z==="KeyR")return ce();Z==="Space"&&Ge(Z)}function Mt(Z){k!=="charge"||Z!==void 0&&Z!==B||(B=null,k="aim",I=0,n.hint(jn),ve())}function He(Z){k!=="charge"||Z!==B||(P.copy(h),k="flight",B=null,I=0,g.hide(),n.hint(jn),u.material.color.set(sn[T.length]).multiplyScalar(2.4),a.tone(570,140,.024,.18,0,"triangle"))}function Me(Z){const he=Math.min(.31,Z);if(u.visible=!i&&Z>.13,!!u.visible){for(let me=0;me<u.count;me++){const R=me/u.count;F.sample(v.position,b,P,Z-.13-R*(he-.13)),v.scale.setScalar(.011*(1-R)*Math.min(1,(Z-.13)*6)),v.updateMatrix(),u.setMatrixAt(me,v.matrix)}u.instanceMatrix.needsUpdate=!0}}function Xe(Z){u.visible=!1,ee(A-(I-F.duration));const he=f.worldToLocal(r.localToWorld(Z.position.clone())),me=he.y-1.56,R=yl(he.x,me);Math.hypot(he.x,me)<=.602?(f.attach(Z),f.add(d),d.position.copy(he),d.position.z=.02):(Z.visible=!1,r.add(d),d.position.copy(Z.position)),ee(A),T.push(R),D+=R,p(T),a.tone(218,54,.12,.18,0,"triangle"),R&&(a.tone(1180,262,.037,.071),a.note(R===50?6:R===25?4:2)),d.material.color.set(sn[T.length-1]),d.scale.setScalar(.035),d.material.opacity=1,d.visible=!0;const j=me<-.46?"Short · Hold longer":me>.46?"High · Release sooner":"Just outside!";n.caption(R===50?"Bullseye! <b>+50</b>":R?"<b>+"+R+"</b>":j),n.badge("Blame the Wind",D+" pts",Math.min(1,D/60)),k="hit",I=0}function Ve(Z,he){A+=Z,I+=Z,oe();const me=te(A);if(a.wind(me),k==="aim"||k==="charge"){const R=(j,U,V,Y)=>Number(he.has(j)||he.has(U))-Number(he.has(V)||he.has(Y));x.x+=R("KeyD","ArrowRight","KeyA","ArrowLeft")*Z*.76,x.y+=R("KeyW","ArrowUp","KeyS","ArrowDown")*Z*.76,ve(me),I>2.2&&n.caption()}else if(k==="flight"){const R=m[T.length],j=Math.min(1,I/F.duration);F.sample(R.position,b,P,j),F.sample(C,b,P,j-.01).sub(R.position).normalize(),R.quaternion.setFromUnitVectors(y,C),R.rotateZ(.8+j*2.4),j===1?Xe(R):Me(j)}else if(k==="hit"){if(d.scale.setScalar(.035+.27*I),d.material.opacity=Math.max(0,1-2.25*I),I<.78)return;if(d.visible=!1,I=0,T.length<3){k="aim",n.caption(),ve(me);return}k="end",o(D),D>=60?a.win():a.miss(),n.caption("<small>"+D+" points</small>"+(D===150?"Three bullseyes!":D>=60?"Target reached!":"Give it another throw?")),n.hint(sa)}}return{start:ce,point:Le,key:Oe,update:Ve,release:He,cancel:Mt,replay:ce,replayLabel:()=>k==="end"?kn:null,idle(Z){A=Z,te(Z)},spot:{x:eo+So,y:r.position.y+1.13,z:qt,radius:1.65},stop(){g.hide(),u.visible=d.visible=!1,(k==="aim"||k==="charge"||k==="flight")&&(m[T.length].visible=!1),B=null}}}const rc="/gs-not-so-tiny-game/assets/smush-meow-quick-D1wE7Ebz.mp3",Yo=[293.66,369.99,440,554.37,659.25,739.99,880];function lc(t){let e,n,s;function a(l){const r=t();if(r?.state!=="running")return;if(!s){let x=function(P){const M=r.createBiquadFilter(),w=r.createGain();return M.type="bandpass",M.Q.value=P,w.gain.value=0,u.connect(M).connect(w).connect(v),{filter:M,gain:w}};const g=r.createBuffer(1,r.sampleRate*4,r.sampleRate),d=g.getChannelData(0);for(let P=0;P<d.length;P++)d[P]=Math.random()*2-1;const u=r.createBufferSource(),v=r.createStereoPanner();u.buffer=g,u.loop=!0,v.connect(r.destination),s={source:u,pan:v,rush:x(.82),leaves:x(1.16)},u.start()}const{rush:p,leaves:c,pan:f}=s,m=r.currentTime,h=Math.abs(l);f.pan.setTargetAtTime(.54*l,m,.12),p.filter.frequency.setTargetAtTime(195+365*h,m,.13),p.gain.gain.setTargetAtTime(.023+.125*h,m,.105),c.filter.frequency.setTargetAtTime(1500+1360*h,m,.09),c.gain.gain.setTargetAtTime(.002+.025*h*h,m,.075)}function o(l,r=l,p=.036,c=.3,f=0,m="sine"){const h=t();if(h?.state!=="running")return;const g=h.currentTime+f,d=h.createOscillator(),u=h.createGain();d.type=m,d.frequency.setValueAtTime(l,g),d.frequency.exponentialRampToValueAtTime(r,g+c*.68),u.gain.setValueAtTime(1e-4,g),u.gain.exponentialRampToValueAtTime(p,g+.009),u.gain.exponentialRampToValueAtTime(1e-4,g+c),d.connect(u).connect(h.destination),d.start(g),d.stop(g+c+.01)}function i(l=0){const r=Yo[l%Yo.length];o(r,r,.052,.57),o(2.003*r,r*2,.014,.31)}return{note:i,tone:o,wind:a,win(){[0,2,3,6].forEach((l,r)=>o(Yo[l],Yo[l],.04,.7,r*.085))},miss(){o(246,130,.044,.34,0,"triangle"),o(196,98,.04,.38,.1)},loadVoice(){const l=t();l&&!n&&fetch(rc).then(r=>r.arrayBuffer()).then(r=>l.decodeAudioData(r)).then(r=>n=r).catch(()=>{})},meow(){const l=t();if(!l||!n)return i(5);e=l.createBufferSource(),e.buffer=n,e.connect(l.destination),e.start()},stop(){if(e?.stop(),e=null,!s)return;const{rush:l,leaves:r,source:p}=s,c=p.context.currentTime;for(const f of[l,r])f.gain.gain.setTargetAtTime(0,c,.035);p.stop(c+.18),s=null}}}function cc(t){const e=document.createElement("section");e.className="after-games",e.hidden=!0,e.innerHTML=`
    <div class="ag-badge" hidden><strong></strong><span></span><div><i></i></div></div>
    <div class="ag-air" role="meter" aria-label="Air" aria-valuemin="0" aria-valuemax="${pn}" hidden>
      Air ${'<i aria-hidden="true"></i>'.repeat(pn)}
    </div>
    <div class="ag-caption" aria-live="polite"></div>
    <div class="ag-throw" hidden>
      <label>Power <span><i></i><b></b></span></label>
      <label>Wind <span><i></i></span></label>
    </div>
    <div class="ag-hint" aria-live="polite"></div>`,t.after(e);const n=h=>e.querySelector(h);function s(h,g){h.lastContent!==g&&(h.innerHTML=g,h.lastContent=g)}const a=n(".ag-badge"),o=n("strong"),i=n("span"),l=n("i"),r=n(".ag-air"),p=r.querySelectorAll("i");p.forEach((h,g)=>h.style.setProperty("--delay",g*24+"ms"));const c=n(".ag-throw");c.style.setProperty("--level",Ao*100+"%"),c.style.setProperty("--band",Hn*200+"%");const f=n(".ag-throw i"),m=n(".ag-throw label:last-child i");return{activity(h){const g=document.getElementById("pause-game");g.querySelector("kbd").hidden=!!h,g.title=h?"Pause":"Pause (Esc)",h?(e.dataset.game=h.id,g.removeAttribute("aria-keyshortcuts")):(delete e.dataset.game,g.setAttribute("aria-keyshortcuts","Escape"))},host:e,air(h){r.hidden=h==null,!(r.hidden||r.getAttribute("aria-valuenow")===String(h))&&(r.setAttribute("aria-valuenow",h),r.dataset.state=h<qa?"low":h===qa?"reserve":"full",p.forEach((g,d)=>g.classList.toggle("spent",d>=h)))},throwMeter(h,g){c.hidden=!1;const d=_s(h);c.dataset.band!==d&&(c.dataset.band=d),f.style.transform="scaleX("+h+")",m.style.width=Math.abs(g)*45+"%",m.style.transform=g<0?"scaleX(-1)":""},trailLayout(){const h=e.clientWidth,g=e.clientHeight,d=h>=1080&&h>1.55*g;if(e.classList.toggle("trail-side",d),d)return{side:d,top:.022,bottom:.022};const u=Math.max(g-n(".ag-caption").offsetTop+8,150);return{side:d,top:Math.min(.19,(a.offsetTop+a.offsetHeight+5)/g),bottom:Math.min(.44,u/g)}},clearTrailLayout(){e.classList.remove("trail-side")},badge(h,g="",d=0){a.hidden=!h,s(o,h),s(i,g),l.parentElement.hidden=!d,l.style.transform="scaleX("+d+")"},hint(h=""){s(n(".ag-hint"),h)},caption(h=""){s(n(".ag-caption"),h)},reset(){r.hidden=c.hidden=!0,this.badge(""),this.caption(),this.hint()}}}function fc({scene:t,camera:e,crossing:n,canvas:s,panorama:a,maze:o,route:i,height:l,getAudio:r,reduced:p,place:c,bake:f,orient:m}){const h=cc(s),g=lc(r),d={scene:t,camera:e,canvas:s,panorama:a,ui:h,sound:g,getAudio:r,maze:o,route:i,height:l,reduced:p,record:b,place:c,bake:f},u=[{...Ql(d),id:"leaf",title:"Leaf of Faith",color:"#8fffe0",icon:"M3 21Q15 14 19 5M6 18C0 6 14 7 21 2C23 17 14 23 6 18Z M12 14L11 10M12 14L17 14"},{...ic(d),id:"darts",title:"Blame the Wind",color:"#ffd184",icon:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L21 3M17 7V4l3-2v3h3l-3 3Z"},{..._l(d),id:"maze",title:"Smush Says",color:"#c4b0ff",icon:"M3 6L8 8L12 6L16 8L21 6L20 18L12 22L4 18Z M6 12L10 14M14 14L18 12M11 17H13"}],v=bl(t,e,u,p);let x=null,P,M,w=0;function b(_,T){x.best=Math.max(x.best??0,_),x.result=x.id==="maze"?"Smush found":"Best ✦ "+x.best+(T?" / "+T:" pts")}function y(_){!_||x||(x=_,P=void 0,v.hide(),document.pointerLockElement===s&&document.exitPointerLock(),s.focus({preventScroll:!0}),M=e.position.clone(),h.reset(),h.host.hidden=!1,h.activity(_),x.start())}function C(){return x?(e.position.copy(M),e.near=.055,e.fov=64,e.updateProjectionMatrix(),x.stop(),g.stop(),x=null,m(),h.reset(),h.activity(null),s.focus({preventScroll:!0}),!0):!1}return h.host.querySelector(".ag-hint").onclick=_=>{const T=_.target.closest("button")?.dataset.action;T==="replay"&&x?.replay?.(),T==="leave"&&C()},{compile(_,T){return Promise.all(u.map(A=>A.compile?.(_,T)))},prepare(_){const T=_.renderToScreen;_.renderToScreen=!1;try{for(const A of u)A.prepare?.(_)}finally{_.renderToScreen=T}},preview(_){y(u.find(T=>T.id===_))},get active(){return!!x},get activity(){return x&&{id:x.id,title:x.title,replayLabel:x.replayLabel()}},renderRiver(_){return x?.id!=="leaf"?!1:(x.render(_),!0)},leave:C,key(_){x?x.key(_):_==="KeyF"&&!n.active&&(n.board()?(P=void 0,h.hint(),v.hide()):y(Na(u,e.position)))},point(_,T){const A=s.getBoundingClientRect();x?.point?.((_.clientX-A.left)*2/A.width-1,1-(_.clientY-A.top)*2/A.height,T,_.pointerId)},release(_){x?.release?.(_)},cancel(_){x?.cancel?.(_)},update(_,T){x.update(_,T)},explore(_){w+=_,h.host.hidden=!1;for(const I of u)I.idle(w);const T=Na(u,e.position);v.update(w,T);const A=T||n.prompt();if(P===A)return;if(P=A,!P){h.hint();return}if(typeof P=="string"){h.hint("<kbd>F</kbd> "+P);return}const k=P.result?"<em></em><small>"+P.result+"</small>":"";h.hint("<kbd>F</kbd> Play "+P.title+k)}}}async function uc(t,e,n,s,a){const o=Ce(7027),i=new Zn;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const l=al(t,i,e);t.toneMappingExposure=1.05,i.environment=qi(t),i.environmentIntensity=.57,i.fog=new Li("#625884",.032),i.add(new ls("#b4caee","#665477",.85));const r=new cn("#ffdb9b",3.05);r.position.set(-16,12,-8),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.045,r.shadow.bias=-3e-4,i.add(r);const p=new cn("#86a8ef",.86);p.position.set(6,8,-13),i.add(p);const c=Xi(i);function f(S){S.updateMatrixWorld(!0);const z=new Map;S.traverse(W=>{if(!W.isMesh)return;const X=W.geometry.clone();W.material.map||X.deleteAttribute("uv"),X.applyMatrix4(W.matrixWorld),z.has(W.material)||z.set(W.material,[]),z.get(W.material).push(X)});const E=new ie;for(const[W,X]of z)G(E,Ms(X),W);return E}const m=nl();i.add(m);const{x:h,z:g,rx:d,rz:u,level:v}=Ee,x=-11.55,P=-2.98,M=-8.1,w=-3.14;function b(S,z){const E=Math.hypot((S-(x+M)*.5)/4.65,(z-(P+w)*.5)/2.55);return 1-O.smoothstep(E,.7,1.18)}const y=S=>2.45+1.5*Math.cos((S+3)*.25),C=-5.3,_=y(C);function T(S,z){const E=ut(S,z),X=.1+(.095*Math.sin(S*.49+z*.15)+.075*Math.cos(z*.57))+.62*Math.exp(-((S-7)**2+(z+10)**2)/48),ae=O.smoothstep(E,.64,1.19),se=O.smoothstep(z,5,14)*(1-O.smoothstep(E,1.12,4.5)),$=gt(z),ge=O.smoothstep((S-$.center)/$.half*Math.sin(z*.52-.3),.12,.88),Ie=-1.12+se*(.28+ge*.35);return O.lerp(Ie,O.lerp(X+se*(.17+.1*Math.cos(z*.64+S*.72)),.38,b(S,z)),ae)}const A=T(_,C),k=lr(_,A),I=S=>S<C?k.center(S):y(S);function D(S,z){const E=T(S,z),W=Ut.bankHeight(S,z,E);if(z>=C+.5)return W;const X=1-O.smoothstep(Math.abs(S-k.center(z)),k.width(z)+.32,k.width(z)+1.1),ae=O.smoothstep(C+.5-z,0,1.08);if(z>k.exit){const se=O.lerp(.01,.085,O.smoothstep(k.entrance-z,0,3.5));return O.lerp(W,k.floor(z)-se,ae*X)}return Math.min(W,k.terrace-.21)}function B(S,z){return z>=k.exit&&z<C-.2?Math.abs(S-k.center(z))<k.width(z)+.59:z<k.exit&&S>-13.8&&S<20.8}for(let S=0;S<453;S++)o();const F=new je(90,90,210,210);F.rotateX(-Math.PI/2);const N=F.attributes.position,H=[],ee=new Float32Array(N.count),te=new Float32Array(N.count),oe=new K,ce=new K("#a99c88"),ve=new K("#70a99b"),Le=new K;for(let S=0;S<N.count;S++){let z=N.getX(S),E=N.getZ(S);z+=(o()-.5)*.14,E+=(o()-.5)*.14;const W=ut(z,E);N.setXYZ(S,z,D(z,E),E);const X=.5+.5*Math.sin(z*.43+Math.sin(E*.62))*Math.cos(E*.53);Le.set("#799448").lerp(new K("#abc45c"),X*.83),oe.copy(Le);const ae=Math.abs(z-I(E));if(oe.lerp(ce,1-O.smoothstep(ae,1.05,1.75)),ee[S]=Math.max(b(z,E),Oo(z,E)*.76)*O.smoothstep(W,1.05,1.28),oe.lerp(ce,ee[S]*.86),E<C+.65&&ae<2.3&&E>k.exit){const se=(1-O.smoothstep(ae,1.55,2.3))*O.smoothstep(C+.65-E,0,1.4);ee[S]=Math.max(ee[S],se),oe.multiplyScalar(1-.55*se*O.smoothstep(k.entrance+.45-E,0,3.2))}te[S]=O.smoothstep(E,2.8,6.5)*(1-O.smoothstep(W,1,1.3+.12*Math.sin(E*1.18+z*.75))),oe.lerp(ve,1-O.smoothstep(W,.91,1.23)),oe.multiplyScalar(.94+o()*.095),H.push(oe.r,oe.g,oe.b)}F.setAttribute("gravel",new ct(te,1)),F.setAttribute("campWear",new ct(ee,1)),F.setAttribute("color",new de(H,3)),F.computeVertexNormals(),G(i,F,oa(new Fe({vertexColors:!0,roughness:.97}),null,!0)).castShadow=!1,await vo();const re=new ie,Ge=[],Oe=[],Mt=[],He=S=>Mt.push(Ui(S));function Me(S,z,E,W=o()*6,X=!0){const ae=z<k.entrance-1&&z>k.exit-1.5&&Math.abs(S-k.center(z))<k.width(z)+Math.max(3.65,3.5*E),se=ut(S,z)>1.2&&Oo(S,z)<.08,ge=!(Math.abs(S+16.15)<1.72+3.1*E&&Math.abs(z+2)<1.8+3.1*E)&&!ae&&!B(S,z)&&se&&!(Ut.clearRoad(S,z,1.3*E)||Ut.obscuresBend(S,z,E));Ge.push({x:S,z,s:E,rot:W,visible:ge,detailed:X}),ge&&Oe.push({x:S,z,r:.4*E})}[[-15.85,3.48,.94],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.95,-6.75,.97],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(S=>Me(...S));for(let S=0;S<370;S++){const z=o()*Math.PI*2,E=15+o()*28,W=Math.cos(z)*E,X=Math.sin(z)*E;Math.abs(W-y(X))>2.8&&!(X<-14&&W>1&&W<5.5)&&Me(W,X,.43+o()*.9,o()*6,!1)}for(const[S,z,E,W,X]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:ae,half:se}=gt(S);Me(ae+z*(se*1.3+E),S,W,X)}const Xe=new Rt;for(let S=0;S<4;S++){const z=f(S===3?us():ms(42+S)),E=Ge.filter(({visible:W,detailed:X},ae)=>W&&(X?ae%3===S:S===3));for(const W of z.children){const X=S!==3&&W.material.map?E.map(ae=>[ae]):[E];for(const ae of X){const se=new ht(W.geometry,W.material,ae.length);ae.forEach(({x:$,z:ge,s:Ie,rot:it},Je)=>{Xe.position.set($,D($,ge)-.04,ge),Xe.rotation.set(0,it,0),Xe.scale.setScalar(Ie),Xe.updateMatrix(),se.setMatrixAt(Je,Xe.matrix)}),se.castShadow=S!==3,se.receiveShadow=!0,i.add(se)}}}const Ve=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function Z(S,z,E,W=!0){E*=1-.91*b(S,z);const X=D(S,z),ae=E*(.48+o()*.35),se=xe(re,S,X+.03,z,E,ae,E*(.74+.26*o()),q(Ve[Math.floor(o()*5)]),o);if(W&&bt(se,o(),o(),o(),o()),Math.hypot(S-x,z-P)<3.05||Po(dt,S,z,E+.3)||Ka(S,z)||B(S,z)||Oo(S,z)>.08||z>4.25&&ut(S,z)<1.2||Ut.clearRoad(S,z,E)){re.remove(se);return}E>.6&&Oe.push({x:S,z,r:E*.66})}for(let S=0;S<54;S++){const z=S/54*Math.PI*2+o()*.055,E=.98+o()*.13,W=h+Math.cos(z)*d*E,X=g+Math.sin(z)*u*E;(X<2.9||W<-6)&&Z(W,X,.25+o()*.48)}for(let S=0;S<170;S++){const z=o()*55-27,E=o()*55-27;ut(z,E)>1.23&&Math.abs(z-y(E))>2.2&&!(z>-8&&z<5&&E>-4&&E<12)&&Z(z,E,.4+o()*2)}for(let S=0;S<200;S++){const z=h+(o()-.5)*d*2,E=g+(o()-.5)*u*2;if(ut(z,E)<.97){const W=.07+o()*.2;xe(re,z,D(z,E)+.025,E,W,W*.55,W*.82,q(S%3?"#6fa99a":"#a5a887"),o)}}const he=F.getAttribute("color");for(let S=0;S<N.count;S++){const z=N.getX(S),E=N.getZ(S);if(Math.abs(z)>20||Math.abs(E)>20)continue;let W=1;for(const X of Oe){const ae=z-X.x,se=E-X.z,$=X.r+.75;Math.abs(ae)>$||Math.abs(se)>$||(W=Math.min(W,.53+.47*O.smoothstep(Math.hypot(ae,se),X.r*.47,$)))}he.setXYZ(S,he.getX(S)*W,he.getY(S)*W,he.getZ(S)*(.16+.84*W))}he.needsUpdate=!0,await vo();const me=pr(i,k,!0,He),R=Ut.build(i,D),j=Ar(i,k,e,f),U=Fr(i,k,j);await vo();const V=sr();V.position.set(_,A,C),re.add(V);for(const S of[-1,1])Oe.push({x:_+S*2.06,z:C,r:.72});for(const S of[-1,1])for(let z=0;z<4;z++){const E=_+S*(2.55+z*.58),W=C-.26*z;Z(E,W,.66+.26*Math.sin(z))}const{x:Y,z:Q}=tt,J={home:Wa(re,tt,o),camp:Wa(re,dt,Ce(551))},pe=rr(),ne=pe.getObjectByName("Canoe hull"),ze=pe.getObjectByName("Stowed paddle");pe.remove(ne,ze);const ye=f(pe);ye.add(ne,ze),i.add(ye);const Re=hl(ye,J.home);i.add(Re.rope);function Te(S,z,E,W=!1){E*=1-.91*b(S,z);const X=D(S,z);for(let ae=0;ae<7;ae++){const se=ae*2.4+o()*.28,$=E*(.5+o()*.48),ge=$*.16;if(Po(dt,S,z,.18)||Ka(S,z)||B(S,z)||Ut.clearRoad(S,z,.18))continue;const Ie=xt([0,0,0,-ge,$*.36,$*.29,0,$*.5,$*.34,ge,$*.36,$*.29,0,$*.62,$*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),it=G(re,Ie,q(W?["#b54872","#db6281","#f895a3"][ae%3]:["#487848","#77a444","#91b85a","#427b58"][ae%4]),S,X,z);it.rotation.y=se}}for(let S=0;S<1650;S++){const z=o()*41-20,E=o()*39-19;if(Oo(z,E)>.16||ut(z,E)<1.13||Math.abs(z-y(E))<1.35||Math.hypot(z-Y,E-Q)<1.4)continue;const W=Math.sin(z*1.23)*Math.cos(E*.69)>.62&&o()>.5;Te(z,E,.15+o()*(W?.72:.68),W)}for(let S=0;S<280;S++){const z=o()*32-16,E=I(z)+(o()-.5)*3.3;if(ut(E,z)>1.18){const W=O.smoothstep(k.entrance-z,0,3.2),X=(.03+o()*.09)*(1-.55*W);xe(re,E,D(E,z)+.01,z,X,X*.34,X*.75,q(W>.6?"#7b716d":"#a3896a"),o)}}const fe=-4.4,we=-2.85;for(let S=0;S<3;S++)for(let z=-2;z<=2;z++){const E=fe+z*.64,W=we-S*.82,X=xe(re,E,.07+S*.28,W,.64,.58+.16*S,.84,q(Ve[(z+2+S)%5]),o);bt(X,o(),o(),o(),o()),He(X)}const _e=D(M,w);for(let S=0;S<12;S++){const z=S*Math.PI/6;xe(re,M+.49*Math.cos(z),_e+.1,w+.49*Math.sin(z),.18,.16,.15,q(Ve[S%5]),o)}for(let S=0;S<3;S++){const z=S*Math.PI/3;Pe(re,L(M-.36*Math.cos(z),_e+.14,w-.36*Math.sin(z)),L(M+.36*Math.cos(z),_e+.17,w+.36*Math.sin(z)),.09,.095,q("#88472f"),8)}const We=D(x,P),De=.54,Ke=We-.05,yt=Wi(x,P,De),nt=Lr((S,z)=>D(x+S*Math.cos(De)+z*Math.sin(De),P-S*Math.sin(De)+z*Math.cos(De))-Ke);nt.position.set(x,Ke,P),nt.rotation.y=De,re.add(nt),He(xe(re,fe+.04,.19,we+.83,.27,.48,.5,q("#737982"),Ce(49)));const Ro=rl(re,D);i.add(Ro),cl(re,D,I),ll(re,_,A,C),Ua(re,-6.95,v,3.1),Ua(re,-1.45,v,-.43);for(const S of[-1,1]){const z=new Qe([L(S*2.13,.09,.76),L(S*2.05,.35,.765),L(S*2.16,.55,.76),L(S*2.02,.73,.76),L(S*2.1,1.04,.76)]),E=G(re,new $e(z,14,.013,5,!1),q(S<0?"#66f5d9":"#ffd764",!0),_,A,C);E.castShadow=!1}fl(re,D,v,Ee),tl(re,D,v),await vo(),i.add(f(re));const Et=Rr();Et.group.position.set(M,_e+.13,w),i.add(Et.group);function Eo(S,z,E,W,X,ae){const se=document.createElement("canvas");se.width=se.height=64;const $=se.getContext("2d"),ge=$.createRadialGradient(32,32,0,32,32,32);ge.addColorStop(0,"rgba(255,255,255,.92)"),ge.addColorStop(.19,"rgba(255,255,255,.52)"),ge.addColorStop(.49,"rgba(255,255,255,.17)"),ge.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ge,$.fillRect(0,0,64,64);const Ie=new ss(new is({map:new so(se),color:W,transparent:!0,opacity:ae,depthWrite:!1,blending:vt}));return Ie.position.set(S,z,E),Ie.scale.setScalar(X),i.add(Ie),Ie}const fa=Eo(M,_e+.51,w,"#ff962a",2.3,.49),Bo=new ko("#ff8d28",22,6);Bo.position.copy(fa.position),i.add(Bo);const ha=Eo(_,A+4.01,C+1.03,"#ffc557",1.2,.22);for(const S of[-1,1])Eo(_+2.06*S,A+1.62,C+.96,"#ffb736",1.22,.82);const Ws=[No(i,L(-3.5,7.4,-.2),L(2.3,.03,1),.92,.073,"#ffda98"),No(i,L(-3.9,7.2,-.8),L(1.55,.05,.45),.32,.043,"#fff0bf"),No(i,L(-6.6,3.05,-3.92),L(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),No(i,L(-6.2,2.82,-3.83),L(-4.63,.02,-2.49),.26,.035,"#c6f4df")],pa=new ko("#ffac48",2.1,3.4);pa.position.copy(nt.localToWorld(L(-.055,.34,.49))),i.add(pa);const Fo=new es("#ffcc7a",55,21,.99,.82,1.7);Fo.position.set(-7.4,6.4,2.1),Fo.target.position.set(-5.2,2,-2.5),i.add(Fo,Fo.target);const js=Eo(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),ua=pl(fe,we,v);i.add(ua.group);const da=[];for(let S=0;S<1100;S++){const z=o()*Math.PI*2,E=.09+o()*.89,W=89;da.push(Math.sin(z)*Math.sqrt(1-E*E)*W,E*W,Math.cos(z)*Math.sqrt(1-E*E)*W)}const ma=new Ne;ma.setAttribute("position",new de(da,3)),i.add(new To(ma,new Ri({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const Ht=sl(D,Bo.position),zn=ol();i.add(Ht,zn.mesh);const Ns=new Ei().setFromObject(Ht),ga=new Bi,Gs=new ft,Uo=86,va=new Float32Array(Uo*3),xa=new Float32Array(Uo),ba=new Float32Array(Uo*3),Vs=[[-4.4,-2.1,1.07,.91,"#9af9db"],[M+.3,w+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let S=0;S<Uo;S++){const[z,E,W,X,ae]=Vs[S%4],se=o()*6.283,$=Math.sqrt(o())*W,ge=z+$*Math.cos(se),Ie=E+$*Math.sin(se);va.set([ge,Math.max(.05,D(ge,Ie))+.23+o()*X,Ie],S*3),new K(ae).toArray(ba,S*3),xa[S]=o()*19}const Wo=new Ne;Wo.setAttribute("position",new ct(va,3)),Wo.setAttribute("phase",new ct(xa,1)),Wo.setAttribute("tint",new ct(ba,3));const Tn=new ke({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:vt,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),wa=new To(Wo,Tn);wa.renderOrder=4,i.add(wa);for(const S of[-1,1]){const z=new ko("#ffb955",23,7);z.position.set(_+S*1.75,A+1.7,C+.6),i.add(z)}const _n=new ko("#ffc171",0,6);_n.position.set(_,A+3.1,C+.35),i.add(_n);const Dn=new ie;i.add(Dn);const qs=new Ue({color:new K(2.9,1.7,.43)});for(let S=0;S<22;S++){const z=new be(new po(.013+S%3*.004),qs);z.userData.phase=S*2.399,Dn.add(z)}function Os(S){const z=Math.hypot(e.position.x-_,e.position.z-C),E=1-O.smoothstep(z,1.5,8);_n.intensity=2+E*29,ha.material.opacity=.18+E*.62,ha.scale.setScalar(.7+E*1.3),Dn.children.forEach((W,X)=>{const ae=W.userData.phase,se=(S*.13+X/22)%1,$=se*Math.PI;W.position.set(_+Math.cos($)*1.67,A+1.64+Math.sin($)*1.66+.04*Math.sin(ae+S*2),C+.84+.13*Math.sin(S+ae)),W.scale.setScalar((.09+E)*Math.sin(se*Math.PI))})}let at=0,Bt=0,Ae=2.5;function Zt(){e.rotation.set(Bt,at,0,"YXZ"),e.updateMatrixWorld()}const Ma=(S,z)=>Po(tt,S,z)?tt:Po(dt,S,z)?dt:null,ya=(S,z)=>z<k.entrance&&(S>=Jt.x||z<=k.exit);function An(S,z){if(ya(S,z))return z>k.exit?k.floor(z)+na(k,S,z):k.terrace;const E=Ma(S,z);return E?E.y+.06:D(S,z)}function In(S,z){if(ya(S,z)){const E=Math.abs(S-k.center(z));return z>=k.exit?E<k.width(z)-.26&&(z>-14||cr(k,S,z)>1.73):j.onFloor(S,z)&&!j.blocked(S,z)}return S<Jo.west||S>Jo.east||z>Jo.south||z<Jt.z||D(S,z)<v+.1&&!Ma(S,z)||Jl(S,z)||Ut.clearRoad(S,z,.18)||yt.contains(S,z)||Mt.some(E=>E(S,z))||Math.hypot(S-M,z-w)<.62?!1:!Oe.some(E=>Math.hypot(S-E.x,z-E.z)<E.r+.19)}function Sa(S,z){const E=O.smootherstep(S,.3,2.28),W=O.smootherstep(S,.75,3.15),X=Y-.09+.058*Math.sin(2*Math.PI*E)*Math.sin(Math.PI*E)-.11*E,ae=5.23-1.47*E,se=.055*Math.sin(2*Math.PI*E)**2-.035*Math.sin(Math.PI*E);e.position.set(X,An(X,ae)+1.68+se,ae);const $=L(-4.38-1.3*W,.42+.68*W,1.08-1.75*W).sub(e.position).normalize(),ge=Math.atan2(-$.x,-$.z),Ie=Math.asin($.y),it=O.smootherstep(S,.6,3.2);if(it>=1)at=ge,Bt=Ie;else{const Je=L(M,_e+.52,w).sub(e.position).normalize(),ka=Math.tan(O.degToRad(e.fov)/2),Ft=L((2*z.x-1)*ka*e.aspect,(1-2*z.y)*ka,-1).normalize(),Rn=Math.asin(O.clamp(Je.y/Math.hypot(Ft.y,Ft.z),-1,1))-Math.atan2(Ft.y,-Ft.z),Pa=Math.atan2(Je.x,Je.z)-Math.atan2(Ft.x,Ft.y*Math.sin(Rn)+Ft.z*Math.cos(Rn)),Ca=ge-Pa;at=Pa+it*Math.atan2(Math.sin(Ca),Math.cos(Ca)),Bt=O.lerp(Rn,Ie,it)}Zt()}const go=Vi({boat:ye,paddle:ze,line:Re,posts:J,camera:e,waterY:v,getAudio:s,reduced:a,look(S,z){at=S,Bt=z,Zt()}}),st=fc({scene:i,camera:e,crossing:go,canvas:t.domElement,panorama:m.material.uniforms.panorama.value,maze:j,route:k,height:D,getAudio:s,reduced:a,bake:f,orient:Zt,place(S,z,E,W){e.position.set(S,An(S,z)+1.68,z),at=E,Bt=W}});function Xs(S,z){st.active||go.active||(at-=S,Bt=O.clamp(Bt-z,-1.32,1.32),Zt())}function Hs(S,z){if(go.active){n(!1,S);return}if(st.active){st.update(S,z),n(!1,S);return}const E=Number(z.has("KeyW"))-Number(z.has("KeyS")),W=Number(z.has("KeyD"))-Number(z.has("KeyA"));let X=!1;if(E||W){const ae=Math.max(1,Math.ceil(S*3.25/.14)),se=S*3.25/(ae*Math.hypot(E,W)),$=e.position,ge=(-Math.sin(at)*E+Math.cos(at)*W)*se,Ie=(-Math.cos(at)*E-Math.sin(at)*W)*se;for(let it=0;it<ae;it++){const Je=yt.slide($.x+ge,$.z+Ie);Je&&In(Je.x,Je.z)?($.x=Je.x,$.z=Je.z):(In($.x+ge,$.z)?$.x+=ge:ge&&(X=U.blocked($.x+ge,$.z,$,Ae)||X),In($.x,$.z+Ie)?$.z+=Ie:Ie&&(X=U.blocked($.x,$.z+Ie,$,Ae)||X))}$.y=An($.x,$.z)+1.68,Zt()}st.explore(S),n(X,S)}function Zs(S,z,E=!1){const W=t.getPixelRatio(),X=E&&W>1?1/W:1;Tn.uniforms.pixelScale.value=W*z*X/800,l.setSize(S*X,z*X),W>1&&!E&&l.passes[1].setSize(S,z)}await vo(),await Promise.all([Hi(),cs(t,e,i,{outputTarget:l.readBuffer,extras:j.reflections}),st.compile(t,l.readBuffer)]),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0;function Ln(S){if(st.renderRiver(l))return;Ae+=S,U.update(Ae);const z=e.position.z>k.exit+3;(z||r.shadow.needsUpdate)&&go.update(S,Ae),ga.setFromProjectionMatrix(Gs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Ht.visible=zn.mesh.visible=z&&ga.intersectsBox(Ns),Ro.visible=z||r.shadow.needsUpdate,Ht.visible&&(Ht.material.uniforms.worldToHull.value.copy(ye.matrixWorld).invert(),zn.update(Ae)),ua.time.value=Ae,Et.time.value=Ae,Bo.intensity=18+1.8*Math.sin(Ae*5.5)+.7*Math.sin(Ae*9.7),js.material.opacity=.23+.04*Math.sin(Ae*1.4),fa.material.opacity=.39+.03*Math.sin(Ae*5),Tn.uniforms.clock.value=Ae,Ht.material.uniforms.clock.value=Ae,hs.value=Ae,c(Ae);for(const X of Ws)X.uniforms.time.value=Ae;Os(Ae),me(Ae),j.update(Ae),R(Ae,z);const E=O.smoothstep(-e.position.z,16.8,21.6);m.material.uniforms.night.value=E,m.material.uniforms.clock.value=Ae;const W=l.passes[1];W.strength=O.lerp(.28,.52,E),W.threshold=O.lerp(1.24,.77,E),l.render()}function Ys(){e.position.set(k.center(k.exit),k.terrace+1.68,k.exit),Zt(),Ln(0),Sa(4.2),Ln(0)}return{resize:Zs,frameArrival:Sa,turnView:Xs,move:Hs,render:Ln,prepare:Ys,games:st,get inMotion(){return go.active||st.active},prepareGames:()=>st.prepare(l),leaveGame:st.leave}}export{uc as finaleWorld};
