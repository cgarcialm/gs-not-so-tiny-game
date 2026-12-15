import{V as le,M as q,r as on,Q as Za,E as Bn,S as Xn,a as ve,b as qt,c as Me,B as qn,P as Ns,C as no,d as Ya,T as js,L as Gs,G as ae,e as Ue,f as J,F as pe,g as gt,h as Vs,D as Ie,I as Qa,i as Fe,j as Te,R as Ge,k as Oe,l as On,m as zo,n as Ye,o as He,p as Gt,q as Jt,s as Ne,t as ze,A as ut,u as yo,v as fn,w as Xs,x as Hn,y as Vt,z as ao,W as eo,H as to,U as so,J as Je,O as Dt,K as So,N as vt,X as nn,Y as Ka,Z as qs,_ as $a,$ as io,a0 as fo,a1 as Os,a2 as Hs,a3 as Zs,a4 as Ys,a5 as Ja,a6 as Qs,a7 as Ks,a8 as $s,a9 as Js,aa as ei,ab as ti,ac as oi,ad as ni,ae as ai,af as si,ag as ii,ah as ri,ai as li,aj as ci,ak as it,al as fi,am as ka,an as hi,ao as pi,ap as ui,aq as es,ar as ts,as as di,at as mi,au as os,av as an,aw as ns,ax as gi,ay as vi,az as xi,aA as bi,aB as bo,aC as wi,aD as Fo,aE as Mi,aF as yi}from"./index-C-nxkAwS.js";const uo=Array.from({length:16},(t,e)=>[Math.cos(e*Math.PI/8),Math.sin(e*Math.PI/8)]);function Si(t){t.updateMatrix();const e=t.geometry.attributes.position,n=new le,o=uo.map(()=>-1/0);for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s).applyMatrix4(t.matrix);for(let a=0;a<uo.length;a++){const[i,l]=uo[a];o[a]=Math.max(o[a],i*n.x+l*n.z)}}return(s,a)=>{for(let i=0;i<uo.length;i++){const[l,r]=uo[i];if(s*l+a*r>o[i]+.14)return!1}return!0}}function ki(t,e,n){const o=Math.cos(n),s=Math.sin(n),a=(c,f)=>o*(c-t)-s*(f-e),i=(c,f)=>s*(c-t)+o*(f-e),l=1.14,r=1.1,p=.16;return{contains(c,f){const g=Math.max(0,Math.abs(a(c,f))-l),h=Math.max(0,Math.abs(i(c,f))-r);return g*g+h*h<p*p},slide(c,f){const g=a(c,f),h=i(c,f),x=g-q.clamp(g,-l,l),d=h-q.clamp(h,-r,r),u=Math.hypot(x,d);if(u>=p||!u)return null;const m=(p+.001)/u-1;return{x:c+(o*x+s*d)*m,z:f+(o*d-s*x)*m}}}}const $e={x:-1.28,z:5.38,y:.18,yaw:0,halfWidth:.83,steps:12},ft={x:-9.38,z:-.8,y:.29,yaw:.55-Math.PI,halfWidth:.6,steps:12},sn=.19;function Qt(t,e,n){const o=Math.cos(t.yaw),s=Math.sin(t.yaw);return{x:t.x+o*e-s*n,z:t.z-s*e-o*n}}function wo(t,e,n,o=0){const s=Math.cos(t.yaw),a=Math.sin(t.yaw),i=(e-t.x)*s-(n-t.z)*a,l=-(e-t.x)*a-(n-t.z)*s;return Math.abs(i)<=t.halfWidth+o&&l>=-.09-o&&l<=t.steps*sn+.09+o}function _n(t){return{x:q.lerp(-3.04,-6.75,t),z:q.lerp(2.66,1.04,t)-.24*Math.sin(2*Math.PI*t),yaw:q.lerp(.35,.55,t)+.84*Math.sin(Math.PI*t)**2}}const{lerp:Pi,smootherstep:mo}=q,Dn=3.2,An=.88,Ci=t=>Math.atan2(Math.sin(t),Math.cos(t));function zi(t){if(!t)return;const e=t.createGain();e.connect(t.destination),e.gain.value=.09;const n=on(t,new URL("/gs-not-so-tiny-game/assets/soft-wooden-creak-BcP5dd5V.flac",import.meta.url),e),o=on(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e);return{board(){n.play(.2,1.08)},dip(s){o.play(.14,s,{offset:.08,duration:.86})}}}function Ti({boat:t,paddle:e,line:n,posts:o,camera:s,waterY:a,getAudio:i,reduced:l,look:r}){const p=e.position.clone(),c=e.quaternion.clone(),f=new le,g=new le,h=new Za,x=new le,d=new le;let u=!1,m=!1,v=0,b,y,M,k,w,z;function _(){return m||!wo(u?ft:$e,s.position.x,s.position.z,.12)?"":u?"Canoe back to the dock":"Canoe to the campsite"}function P(){if(!_())return!1;m=!0,v=0,x.copy(s.position),b=s.rotation.y,y=s.rotation.x;const T=_n(u?1:0).yaw+(u?Math.PI:0);M=Ci(T-b),k=.93+.6*mo(Math.abs(M),.9,Math.PI),w=k+Dn+An;const F=u?$e:ft,D=Qt(F,0,1.62);return d.set(D.x,F.y+.06+1.68,D.z),z??=zi(i()),z?.board(),!0}function A(T,F){const D=v;m&&(v=l?w:Math.min(w,v+T));const R=m?q.clamp((v-k)/Dn,0,1):0,B=.5-.5*Math.cos(Math.PI*R),G=_n(u?1-B:B),Q=4*Math.PI*R,ie=m&&!l?mo(v,.25,k)*(1-mo(v,w-An,w-.2)):0,xe=l?0:.022*Math.sin(F*1.6);if(t.position.set(G.x,a-.16+xe,G.z),t.rotation.set(0,G.yaw,l?0:.012*Math.cos(F*1.18)+.025*ie*Math.sin(Q),"YXZ"),m){const se=u?-1:1,_e=(1-Math.sin(Q))*.5;g.set(se*.84,1.03+.39*_e,se*(-.3-.54*Math.cos(Q))),h.setFromEuler(new Bn(1.05,u?Math.PI+.55:.55,.21,"YXZ")),e.position.lerpVectors(p,g,ie),e.position.y+=.23*Math.sin(Math.PI*ie),e.quaternion.copy(c).slerp(h,ie);for(const je of[k,k+Dn/2])!l&&D<je&&v>=je&&z?.dip(je===k?1.12:1.03);const de=mo(v,0,k),Be=mo(v,w-An,w);f.set(t.position.x+se*.74*Math.sin(G.yaw),a+1.22+xe,t.position.z+se*.74*Math.cos(G.yaw)),s.position.lerpVectors(x,f,de).lerp(d,Be);const re=b+M*de+G.yaw-_n(u?1:0).yaw;r(re+.13*Be,Pi(y,-.24,de)+.08*Be),v===w&&(u=!u,m=!1,v=0)}t.updateMatrixWorld(!0),n.rope.visible=!m,m||n.update(u?o.camp:o.home,u)}return{prompt:_,board:P,update:A,get active(){return m}}}function _i(t){const e=new Xn,n=new ve(new qt(16,48,24),new Me({side:qn,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(n);const o=new Ns(t),s=o.fromScene(e,.02,.1,35);return o.dispose(),n.geometry.dispose(),n.material.dispose(),s.texture}function Di(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(126,130,14,128,128,123);n.addColorStop(0,"#fffbeb"),n.addColorStop(.56,"#f3edde"),n.addColorStop(.86,"#747061"),n.addColorStop(1,"#000"),e.fillStyle=n,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[o,s,a]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(o,s),e.rotate(a),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const l=i/17;for(const r of[-1,1]){const p=r*(.28+.72*Math.sin(l*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*l+6,22*l*l+p*.55,Math.abs(p)*.76,3.4,r*.87,0,2*Math.PI),e.fill()}}e.restore()}return new no(t)}function Ai(t){const e=Di();function n(a,i,l,r,p){const c=new Ya(a,i,22,p,.75,1.4);return c.position.set(...l),c.target.position.set(...r),c.map=e,t.add(c,c.target),c}const o=n("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),s=n("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return a=>{o.target.position.x=2.3+.2*Math.sin(.42*a),o.target.position.z=1+.09*Math.sin(.67*a+.5),s.target.position.x=-4.55+.09*Math.sin(.33*a+.8)}}const hn=new Gs,To=new js(hn);let Zn=!1,as=!1,Wn;hn.onStart=()=>{Zn=!0};hn.onError=()=>{as=!0};hn.onLoad=()=>{Zn=!1,Wn?.(),Wn=void 0};function Ii(){return new Promise((t,e)=>{const n=()=>as?e(new Error("A finale texture could not load")):t();Zn?Wn=n:n()})}const Li="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",Ri="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",ss={value:0};function is(t,e,n){const o=To.load(t);o.colorSpace=gt,o.anisotropy=4;const s=new Vs({map:o,color:e,alphaTest:.31,side:Ie,vertexColors:n});return s.onBeforeCompile=a=>{a.uniforms.windTime=ss,a.vertexShader=`uniform float windTime;
`+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},s}const Ei=is(Li,"#eff4df",!0),Fi=is(Ri,"#859fb4",!1);function rs(){const t=new ae;for(let e=0;e<2;e++){const n=new Ue(6,9.6,1,3);n.translate(0,4.8,0),n.rotateY(e*Math.PI/2);const o=new ve(n,Fi);t.add(o)}return t}function oo(t,e,n,o,s,a,i,l){const r=new Ue(1,1,6,9),p=r.attributes.position,c=r.attributes.uv,f=[],g=new J("#305f62"),h=new J(l);for(let d=0;d<p.count;d++){const u=c.getX(d)*2-1,m=c.getY(d),v=u*s+Math.sin(m*Math.PI*.91)*i,b=o*(.25*Math.sin(Math.PI*m)-a*m+.24*m*m*m*m);p.setXYZ(d,v,b+(1-u*u)*o*.18*Math.sin(m*Math.PI)-u*u*s*.45,m*o);const y=g.clone().lerp(h,.24+.76*m);f.push(y.r,y.g,y.b)}r.setAttribute("color",new pe(f,3)),r.computeVertexNormals();const x=new ve(r,Ei);return x.position.set(.08*Math.sin(n*.62),n,.055*Math.cos(n*.91)),x.rotation.y=e,t.add(x),x}const Bi="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",ls="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",Yn=To.load(ls);Yn.colorSpace=gt;Yn.anisotropy=8;const Qn=To.load(Bi);Qn.colorSpace=gt;Qn.anisotropy=4;const Wi=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),Ui=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),Ni=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),ji=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),Gi=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),Vi=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function Kn(t,e,n=!1,o=!1){const s=n?"ground":e==="#b67441"?"planks":ji.has(e)?"deck":Gi.has(e)?"streamStone":Ui.has(e)?"masonry":Wi.has(e)?"stone":Ni.has(e)?"wood":Vi.has(e)?"moss":null;return s&&(s==="streamStone"&&(t.flatShading=!1),t.customProgramCacheKey=()=>o?s+"-local":s,t.onBeforeCompile=a=>{a.uniforms.tileAtlas={value:Qn},a.uniforms.paintedSurface={value:Yn},a.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
`+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
    vec4 artP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      artP=instanceMatrix*artP;
    #endif
    pigmentPosition=(modelMatrix*artP).xyz; pigmentNormal=normalize(mat3(modelMatrix)*objectNormal);`),a.fragmentShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal; uniform sampler2D tileAtlas;uniform sampler2D paintedSurface;
`+a.fragmentShader,n&&(a.vertexShader=`attribute float campWear,gravel; varying float wornSoil,bankGravel;
`+a.vertexShader,a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wornSoil=campWear;bankGravel=gravel;`),a.fragmentShader=`varying float wornSoil,bankGravel;
`+a.fragmentShader);const i=s==="deck"?`
      vec3 p=pigmentPosition;
      float row=floor(p.z/.19+.5);
      vec2 q=vec2(p.x*.70+sin(row*4.1)*.31,p.z*.89+cos(row*.98)*.28);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 wood=texture2D(paintedSurface,vec2(.506+.487*f.x,.008+.984*f.y)).rgb;
      vec3 woodTint=mix(vec3(.69,.66,.61),diffuseColor.rgb*2.3, .40);
      diffuseColor.rgb=woodTint*wood*1.56;
    `:s==="streamStone"?`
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
    `:s==="masonry"?`
      vec3 p=pigmentPosition,n=abs(normalize(pigmentNormal));
      vec2 face=n.z>max(n.x,n.y)?p.xy:(n.y>n.x?p.xz:p.zy);
      vec2 q=face*.67;vec2 repeat=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 cut=texture2D(paintedSurface,vec2(.008+.478*repeat.x,.008+.984*repeat.y)).rgb;
      float grit=dot(cut,vec3(.28,.57,.15));
      diffuseColor.rgb*=.66+1.68*grit;
      float oxidized=smoothstep(.19,.48,grit+.08*sin(11.*p.y+2.*p.x))*(1.-smoothstep(.10,.83,p.y))*.50;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.13,.067),oxidized);
    `:s==="planks"?`
      // Longitudinal strips of varnished cedar follow the interior from stem to stem.
      vec3 p=pigmentPosition;
      float across=p.x+.70*p.y*sign(p.x);
      float plank=across*9.;
      float boundary=smoothstep(.007,.061,min(fract(plank),1.-fract(plank)));
      float drift=.80*sin(p.z*2.1+across*7.)+.18*sin(p.z*5.4);
      float grain=sin(across*240.+drift*3.3)+.46*sin(across*390.+p.z*2.2);
      diffuseColor.rgb*=(.81+.08*sin(floor(plank)*12.3)+.055*grain)*mix(.66,1.,boundary);
    `:s==="ground"?`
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
      q*=${s==="wood"?".65":".79"};vec2 uv=mix(fract(q),1.-fract(q),mod(floor(q),2.))*.484+.008;
      vec3 sampleColor=texture2D(tileAtlas,uv+vec2(${s==="wood"?".5,.5":s==="stone"?"0.,.5":"0.,0."})).rgb;
      float grain=dot(sampleColor,vec3(.28,.58,.14));diffuseColor.rgb*=clamp(.43+grain*${s==="wood"?"4.2":"3.4"},.43,1.75);
    `;s==="streamStone"&&(a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(.85,.40,wetRock),.96,mossCover);`)),(o||s==="planks"||e==="#e6ae69")&&(a.vertexShader=a.vertexShader.replace("pigmentPosition=(modelMatrix*artP).xyz","pigmentPosition=artP.xyz")),a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)}),t}function Se(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const In=new Map;function O(t,e=!1){const n=t+String(e);In.has(n)||In.set(n,e?new Fe({color:t,side:Ie}):new Te({color:t,roughness:.87,flatShading:!0,side:Ie}));const o=In.get(n);return!e&&!o.userData.painted&&(Kn(o,t),o.userData.painted=!0),o}function j(t,e,n,o=0,s=0,a=0){const i=new ve(e,n);return i.position.set(o,s,a),i.castShadow=!0,i.receiveShadow=!0,t.add(i),i}function dt(t,e){const n=new Ne;return n.setAttribute("position",new pe(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function ye(t,e,n,o,s,a,i=8){const l=new le().subVectors(n,e),r=j(t,new Oe(s,o,l.length(),i),a);return r.position.copy(e).addScaledVector(l,.5),r.quaternion.setFromUnitVectors(new le(0,1,0),l.normalize()),r}const I=(t,e,n)=>new le(t,e,n);function ge(t,e,n,o,s,a,i,l,r){const p=j(t,new Qa(1,s>.36?1:0),l,e,n,o);return p.scale.set(s,a,i),p.rotation.set(.25*r(),r()*6,.25*r()),p}function mt(t,e,n,o,s){const a=[],i=[];for(const[h,x]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let d=0;d<8;d++){const u=(d+.5)*Math.PI/4,m=Math.cos(u),v=Math.sin(u),b=x*(1+.13*Math.sin(3*u+e*5)+.07*Math.cos(5*u+n*4));a.push(Math.sign(m)*Math.abs(m)**.69*b+s*h*.14,h+o*.33*m+.11*v+.068*Math.sin(u*3+e*8),Math.sign(v)*Math.abs(v)**.69*b)}for(let h=0;h<3;h++)for(let x=0;x<8;x++){const d=h*8+x,u=h*8+(x+1)%8;i.push(d,d+8,u,u,d+8,u+8)}for(let h=1;h<7;h++)i.push(24,24+h+1,24+h,0,h,h+1);const r=dt(a,i).toNonIndexed(),p=r.attributes.normal.clone();r.computeVertexNormals();const c=r.attributes.normal,f=new le,g=new le;for(let h=0;h<c.count;h++)g.fromBufferAttribute(c,h).lerp(f.fromBufferAttribute(p,h),.32).normalize(),c.setXYZ(h,g.x,g.y,g.z);t.geometry.dispose(),t.geometry=r}function cs(t=1,e=1.68){const n=new ae,o=Se(t),s=O("#88472f"),a=8.5+o()+(e-1.68),i=(o()-.5)*.62,l=f=>I(i*f+.09*Math.sin(f*5),a*f,.13*Math.sin(f*3.8));for(let f=0;f<5;f++){const g=f/5,h=(f+1)/5;ye(n,l(g),l(h),.035+.4*(1-g)**1.25,.035+.4*(1-h)**1.25,s,12)}for(let f=0;f<7;f++){const g=f*.9+o()*.32,h=I(.43*Math.sin(g),.28,.43*Math.cos(g));ye(n,I(0,1.05,0),h,.23,.15,s),ye(n,h,I(.99*Math.sin(g),-.04,.99*Math.cos(g)),.15,.025,s)}const r=2.65+o()*.49,p=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let c=o()*6;for(let f=0;f<9;f++){const g=f/9,h=e+g*(a-e+.64),x=r*(1-g)**.78,d=f<6?8:6;c+=2.39;for(let u=0;u<d;u++){const m=c+u*2*Math.PI/d+o()*.3,v=x*(.78+o()*.37),b=h+o()*.37,y=.31+o()*.21;f<5&&ye(n,l(b/a),I(Math.sin(m)*v*.68,b-v*y*.48,Math.cos(m)*v*.68),.062,.018,s,7),oo(n,m,b,v,v*.37,y,(o()-.5)*.34,p[(u+f)%4]);for(const M of[-1,1]){const k=.27+.08*o(),w=oo(n,m+M*(.58+o()*.19),b+.08,v*.68,v*.22,y+.18,M*.1,p[(u+1)%4]);w.position.x+=Math.sin(m)*v*k,w.position.z+=Math.cos(m)*v*k,w.rotation.z=M*(.14+.1*o())}}}for(let f=0;f<8;f++){const g=oo(n,f*Math.PI/4,a-.2,.71,.16,-.62,0,"#e5edae");g.position.x=i+.09*Math.sin(5),g.position.z=.13*Math.sin(3.8)}return n.name="Wind-shaped western cedar",n}function Pa(t,e,n,o,s){const a=new Gt;a.absarc(0,0,t,n,o,!1),a.lineTo(Math.cos(o)*e,Math.sin(o)*e),a.absarc(0,0,e,o,n,!0),a.closePath();const i=s>.1?.039:.002,l=new Jt(a,{depth:s-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return l.translate(0,0,-s/2+i),l}function Xi(){const t=new ae,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],n=1.65,o=1.72,s=2.41;for(const d of[-1,1])for(let u=0;u<4;u++){const m=j(t,new Ge(.77+(u===0?.23:0),.398,1.48+(u===0?.25:0),2,.036),O(e[(u+(d+1))%5]),d*2.06,.21+u*.413,0);m.rotation.y=.012*Math.sin(u+d)}for(let d=0;d<15;d++){const u=d*Math.PI/15,m=(d+1)*Math.PI/15,v=d===7;j(t,Pa(o-(v?.1:0),s+(v?.18:0),u+.004,m-.004,1.5+(v?.21:0)),O(e[d*3%5]),0,n,0),j(t,Pa(o-.02,o+.028,u+.007,m-.007,.05),O("#ffbd49",!0),0,n,.755)}const a=O("#766047"),i=O("#b49263"),l=O("#574f4a"),r=O("#bca286");function p(d,u,m){const v=d.clone().lerp(u,.5),b=I(-(u.y-d.y),u.x-d.x,0).normalize().multiplyScalar(m),y=v.clone().add(b),M=v.clone().sub(b);j(t,dt([...d,...y,...u],[0,1,2]),l),j(t,dt([...d,...M,...u],[0,2,1]),r)}for(const d of[2,4,6,8,10,12]){const u=(d+.5)*Math.PI/15,m=(v,b)=>I(v*Math.cos(u)-b*Math.sin(u),n+v*Math.sin(u)+b*Math.cos(u),.753);p(m(1.86,0),m(2.25,0),.012);for(let v=0;v<3;v++)for(const b of[-1,1]){const y=1.91+v*.094;p(m(y,0),m(y+.11,b*(.1-v*.018)),.017)}}const c=new Oe(.125,.102,.33,6,4,!0),f=c.attributes.position,g=[];for(let d=0;d<f.count;d++){const u=f.getY(d)/.33+.5,m=Math.max(0,1-Math.abs(u-.38)*1.85);g.push(1.05+m*1.6,.41+m*.95,.09+m*.37)}c.setAttribute("color",new pe(g,3));const h=new Fe({vertexColors:!0,side:Ie});for(const d of[-1,1]){const u=d*2.06;j(t,new Ge(.32,.11,.31,2,.019),a,u,1.36,.9),j(t,new Oe(.108,.075,.115,6),i,u,1.418,.93),j(t,c,h,u,1.62,.93);for(const[m,v,b,y]of[[1.46,.128,.036,a],[1.785,.153,.038,i],[1.815,.177,.025,a]])j(t,new Oe(v,v*.95,b,6),y,u,m,.93);j(t,new On(.188,.15,6),a,u,1.896,.93),j(t,new qt(.027,8,5),i,u,1.987,.93);for(let m=0;m<6;m++){const v=m*Math.PI/3;ye(t,I(u+.103*Math.sin(v),1.46,.93+.103*Math.cos(v)),I(u+.128*Math.sin(v),1.78,.93+.128*Math.cos(v)),.009,.008,a,5)}}const x=Se(43);for(let d=0;d<37;d++){const u=.16+x()*2.82,m=s+.045;ge(t,m*Math.cos(u),n+m*Math.sin(u),x()*1.3-.65,.26+x()*.19,.11,.3,O(d%2?"#6f9748":"#90ad51"),x)}return t.name="Lantern arch",t}function qi(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],n=e.length,o=41*n,s=[],a=[],i=(c,f,g=!1)=>c*n+f+(g?o:0),l=(c,f,g,h)=>a.push(c,f,g,c,g,h);for(const c of[!1,!0])for(let f=0;f<=40;f++){const g=f/40,h=Math.sin(Math.PI*g)**.72,x=.032+.54*h,d=.42*(1-h);for(const[u,m]of e)s.push(u*x*(c?.93:1),d+m*(c?.54:.58)+(c?.048:0),(g-.5)*(c?4.09:4.15))}const r=new Ne;for(const c of[!1,!0]){const f=a.length;for(let g=0;g<40;g++)for(let h=0;h<n-1;h++){const x=i(g,h,c),d=x+1,u=d+n,m=x+n;c?l(x,m,u,d):l(x,d,u,m)}for(const g of[0,40]){const h=i(g,0,c);for(let x=1;x<n-1;x++)g===0!==c?a.push(h,h+x+1,h+x):a.push(h,h+x,h+x+1)}r.addGroup(f,a.length-f,c?1:0)}const p=a.length;for(let c=0;c<40;c++)for(const f of[0,n-1]){const g=i(c,f),h=g+n;f===0?l(g,h,h+o,g+o):l(h,g,g+o,h+o)}for(const c of[0,40]){const f=i(c,0),g=f+n-1;c===0?l(f,f+o,g+o,g):l(f,g,g+o,f+o)}return r.addGroup(p,a.length-p,2),r.setAttribute("position",new pe(s,3)),r.setIndex(a),r.computeVertexNormals(),r}function Oi(){const t=new ae,e=40,n=new zo({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),o=qi();j(t,o,[n,O("#b67441"),O("#d69855")]).name="Canoe hull";const s=(c,f)=>{const g=Math.sin(Math.PI*f/e)**.72;return I(c*(.032+.54*g),.594+.42*(1-g),(f/e-.5)*4.15)},a=[];for(let c=0;c<=e;c++)a.push(s(1,c));for(let c=e;c>=0;c--)a.push(s(-1,c));j(t,new Ye(new He(a,!0),150,.033,8,!0),O("#d69855"));const i=a.map(c=>I(c.x*.983,c.y-.102,c.z));j(t,new Ye(new He(i,!0),150,.012,6,!0),O("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)j(t,new Ge(.88,.048,.066,2,.011),O("#e6ae69"),0,.5,c+f*.078-.08);const l=new ae;l.name="Stowed paddle",l.position.set(-.025,.532,0),l.rotation.set(-.012,.12,0,"YXZ"),t.add(l),ye(l,I(0,.03,-1.17),I(0,0,.65),.023,.032,O("#d29b57"));const r=new Gt;r.moveTo(-.029,.55),r.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),r.quadraticCurveTo(-.15,1.27,0,1.31),r.quadraticCurveTo(.15,1.27,.134,1.06),r.bezierCurveTo(.14,.8,.06,.69,.029,.55),r.closePath();const p=new Jt(r,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});p.rotateX(Math.PI/2),j(l,p,O("#b77642")),ye(l,I(-.062,.03,-1.17),I(.062,.03,-1.17),.026,.026,O("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const g of[-1,1])ye(t,I(0,.078,c),I(g*f,.47,c),.032,.032,O("#945432"),6)}return t.name="Red lake canoe",t}const{clamp:pn,lerp:Ke,smoothstep:kt}=q,un=To.load(ls);un.colorSpace=gt;un.anisotropy=8;function Hi(t,e){const a=p=>pn((-5.85-p)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:p=>{const c=a(p);return t+3.12*Math.sin(Math.PI*c)*kt(c,0,.14)*kt(1-c,0,.14)+.48*kt(c,0,1)},floor:p=>Ke(e,.76,kt(a(p),0,1)),width:p=>1.7+.2*Math.sin(a(p)*Math.PI)+.13*Math.cos(a(p)*Math.PI*2)}}function Ca(t,e,n,o=!1,s=!1){return new Me({side:Ie,vertexColors:!0,transparent:o,uniforms:{slate:{value:un},lamps:{value:t},clock:{value:0},exitPoint:{value:I(e,2.17,n)}},vertexShader:`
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
          float gloss=pow(max(0.,dot(n,normalize(l+look))),${o?"34.":"21."});
          highlight+=amber*gloss*(.09+grain*.31);
        }
        float endLight=1.-smoothstep(.1,7.7,length(exitPoint-p));
        illumination+=vec3(.22,.57,1.13)*endLight;
        float entrance=smoothstep(-10.1,-5.85,p.z);
        illumination+=vec3(.48,.62,.91)*entrance*.33;
        vec3 finalColor=albedo*illumination+highlight;
        ${s?`
          float built=smoothstep(10.7,16.1,-p.z+.33*sin(section.x*7.+section.y*4.));
          float bay=mod(-p.z-15.5+1.075,2.15)-1.075;
          float spill=exp(-bay*bay*2.5);
          float aggregate=mineral(p.xz*6.+p.yy*2.7).r;
          vec3 daylight=vec3(.11,.16,.22)+endLight*vec3(.14,.26,.38);
          vec3 amber=vec3(1.,.50,.16);
          ${o?`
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
        ${o?`
          // Let the actual terrain show between deposits of shale at the lantern entrance.
          float deposit=-p.z-6.0+.42*sin(p.x*3.7+p.z*1.8)+.22*sin(p.x*8.3-p.z*2.6)+.68*(grain-.26);
          coverage=smoothstep(0.,3.35,deposit);
          ${s?`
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
      }`})}const Pt=3.2/(3.2+8.4);function dn(t,e){return kt(-t,9.9,16.1)*kt(t,e,e+1.85)}function $n(t,e,n){const o=t.width(n),s=o*(1-Pt),a=pn((Math.abs(e-t.center(n))-o*Pt)/s,0,1);return dn(n,t.exit)*s*(1-Math.sqrt(1-a*a))}function Zi(t,e,n){const o=t.width(n),s=(e-t.center(n))/o,a=.016+o*(1-Pt)*dn(n,t.exit);return a+(3.12-a)*Math.sqrt(Math.max(0,1-s*s))-$n(t,e,n)}function fs(t){const e=Math.PI*pn((t-.2)/.6,0,1);return new ze(1.72*Math.cos(e),t<.2||t>.8?Ke(-.1,1.65,Math.min(t,1-t)/.2):1.65+1.72*Math.sin(e))}function za(t,e,n=!1,o=!1){const{entrance:s,exit:a,center:i,width:l,floor:r}=t,p=n?o?56:18:30,c=74,f=[],g=[],h=[],x=[],d=c+(n&&o?6:0);for(let v=0;v<=d;v++){const b=Math.min(1,v/c),y=Ke(s,a,b)-Math.max(0,v-c)*.22;for(let M=0;M<=p;M++){const k=M/p,w=k*Math.PI,z=o?kt(-y,10.7,16.1):0,_=(1-z)*(.095*Math.sin(M*8.3+v*3.1+Math.sin(v*4.6-M*.21))+.067*Math.cos(M*2.2-v*.73+Math.sin(M*1.6+v*.47))),P=l(y);if(n){const T=Math.abs(2*k-1),F=T<.25?Pt*T/.25:Pt+(1-Pt)*Math.sin((T-.25)/.75*Math.PI/2),D=Ke((k*2-1)*(P+.22),Math.sign(2*k-1)*P*F,z),R=i(y)+D,G=.016+(.012*Math.sin(R*6.1+y*4.1)*Math.sin(y*8.4)-.018*Math.cos((k-.5)*6.3))*(1-z)+(o?$n(t,R,y):0);f.push(R,r(y)+G,y),x.push(D/P,G)}else{const T=Ke(Math.sign(Math.cos(w))*Math.abs(Math.cos(w))**.72,Math.cos(w),z),F=_*(.68+.32*Math.sin(w)),D=-.08+(3.17+_*.65+.08*Math.sin(b*12))*Math.sin(w)**.71,R=.016+P*(1-Pt)*dn(y,a),G=Ke(D,(3.12-.016)*Math.sin(w)+.016,z)+(o?(R-.016)*(1-Math.sin(w)):0),Q=kt(s-y,.12,2.6),ie=fs(k);f.push(i(y)+Ke(ie.x,T*(P+F),Q),r(y)+Ke(ie.y,G,Q),y+.078*Math.sin(M*4.4+v*.31)*Math.sin(b*Math.PI)*(1-z)*Q),x.push(T,G)}const A=.76+.19*Math.sin(v*.93+M*.78)+.043*Math.cos(M*13+v*18);if(h.push(A*(n?.27:.37),A*(n?.25:.35),A*(n?.32:.42)),v<d&&M<p){const T=v*(p+1)+M,F=T+p+1;g.push(T,T+1,F,T+1,F+1,F)}}}const u=new Ne;u.setIndex(g),u.setAttribute("position",new pe(f,3)),u.setAttribute("color",new pe(h,3)),u.setAttribute("sectionCoords",new pe(x,2)),u.computeVertexNormals();const m=u.toNonIndexed();if(u.dispose(),!n){const v=m.attributes.normal.clone(),b=I(0,0,0),y=I(0,0,0);m.computeVertexNormals();const M=m.attributes.normal;for(let k=0;k<M.count;k++)b.fromBufferAttribute(M,k),y.fromBufferAttribute(v,k),b.lerp(y,.33).normalize(),M.setXYZ(k,b.x,b.y,b.z)}return new ve(m,e)}function Yi(){const t=new Te({color:"#7d8191",flatShading:!0,roughness:.86});return t.onBeforeCompile=e=>{e.uniforms.slateMap={value:un},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},t}function Ta(t,e,n,o){const s=e?t.entrance:t.exit,a=e?1:-1,i=[],l=[],r=40;for(let f=0;f<5;f++)for(let g=0;g<=r;g++){const h=g/r,x=h*Math.PI,d=e?fs(h):new ze(t.width(s)*Math.cos(x),.016+3.104*Math.sin(x));!e&&!n&&(d.x=t.width(s)*Math.sign(Math.cos(x))*Math.abs(Math.cos(x))**.72,d.y=-.08+3.17*Math.sin(x)**.71);const u=new ze(d.x,Math.max(0,d.y-(e?1.65:0))).normalize(),m=.48*Math.sin(7*x+.35)+.25*Math.sin(13*x+.8),v=[e?.22:n?.115:0,.69,1.78,3.45,3.9][f],b=[0,.055,.26,.48,.5][f]*m,y=d.x+u.x*(v+b)*(f>1?1.34:1),M=d.y+u.y*(v+b)-(1-Math.sin(x))**8*(f?.75:.2),k=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?b:0);if(i.push(t.center(s)+y,t.floor(s)+M,s+a*k),f&&g){const w=f*(r+1)+g,z=w-r-1;e?l.push(z-1,w-1,z,z,w-1,w):l.push(z-1,z,w-1,z,w,w-1)}}const p=new Ne;p.setAttribute("position",new pe(i,3)),p.setIndex(l),p.computeVertexNormals();const c=new ve(p,o);return c.receiveShadow=!0,c.castShadow=!0,c}function _a(t){t.updateMatrixWorld(!0);const e=new Map;t.traverse(o=>{if(!o.isMesh)return;const s=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();s.applyMatrix4(o.matrixWorld),e.has(o.material)||e.set(o.material,[]),e.get(o.material).push(s)});const n=new ae;for(const[o,s]of e){const a=fn(s);a&&j(n,a,o),s.forEach(i=>i.dispose())}return n}function Qi(t){const e=Se(407),n=[],o=[];for(let l=0;l<93;l++){const r=Ke(t.entrance-.85,t.exit+1.5,e());n.push(t.center(r)+(e()-.5)*2.4,t.floor(r)+.18+e()*2.2,r),o.push(e()*15)}const s=new Ne;s.setAttribute("position",new pe(n,3)),s.setAttribute("phase",new pe(o,1));const a={value:0},i=new Me({transparent:!0,depthWrite:!1,blending:ut,uniforms:{clock:a},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new yo(s,i),clock:a}}function Ki(t,e,n=!1,o){const{entrance:s,exit:a,center:i,floor:l,width:r}=e,p=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((k,w)=>I(i(k)+(w%2?1:-1)*(r(k)-.31),l(k)+1.68,k)),c=Ca(p,i(a),a,!1,n),f=Ca(p,i(a),a,!0,n),g=za(e,f,!0,n);g.renderOrder=-1,t.add(za(e,c,!1,n),g);const h=new ae,x=Se(813),d=Yi();t.add(Ta(e,!0,n,d),Ta(e,!1,n,d));function u(k,w,z,_,P,A){const T=ge(h,k,w,z,_,P,A,d,x);return mt(T,x(),x(),x(),x()),z>s-1&&w-P<l(s)+1.7&&o?.(T),T}for(const k of[s,a]){const w=k===s,z=k+(w?-.22:.15),_=l(k),P=i(k);for(const A of[-1,1])for(let T=0;T<4;T++){const F=P+A*(4.31+T*1.46),D=Ke(4.8,2.7,T/3);u(F,_+D*.47,z+(w?-.58:.63),1.16+T*.28,D*.59,1.45+T*.28),u(F+.26*A,_+.43,z+(w?.42:-.48),1.17,.69,1.4)}for(let A=0;A<5;A++){const T=A-2,F=P+T*1.53;u(F,_+5.15+(.8-.17*Math.abs(T)),z+(w?-1:1),1.05,1.2+.18*(2-Math.abs(T)),1.63),w&&u(F+.23,_+5.53+(.35-.3*Math.abs(T)),z-1.1,1.18,1.22,1.66)}}for(let k=0;k<21;k++){const w=Ke(s-1.7,a+1.4,k/20),z=i(w);u(z,l(w)+5,w,2.6,1.01,1.27);for(const _ of[-1,1])u(z+_*4.55,l(w)+1.88,w,1.25,2.33,1.41)}const m=new ae,v=O("#43383b"),b=new Fe({color:new J(5.8,2.35,.51)}),y=new Fe({color:"#674136"});if(p.forEach(k=>{if(n&&k.z<-13.5)return;const w=Math.sign(k.x-i(k.z));j(m,new Ge(.09,.54,.3,1,.028),y,k.x+w*.2,k.y,k.z),j(m,new Oe(.081,.074,.23,9),b,k.x,k.y,k.z);for(const z of[-1,1])j(m,new Oe(.1,.1,.047,9),v,k.x,k.y+z*.13,k.z);for(const z of[0,2.094,4.188]){const _=k.x+.077*Math.cos(z),P=k.z+.077*Math.sin(z);ye(m,I(_,k.y-.13,P),I(_,k.y+.13,P),.009,.009,v,5)}}),n){const k=(_,P)=>new ze((r(a)+P)*Math.cos(_),-.06+(3.1+P)*Math.sin(_)),w=["#888577","#aaa390","#99978c","#b6aa95"].map(_=>O(_));for(let _=0;_<21;_++){const P=_*Math.PI/21+.005,A=(_+1)*Math.PI/21-.005,T=_===10?.34:.24,F=new Gt([k(P,0),k(A,0),k(A,T),k(P,T)]),D=new Jt(F,{depth:_===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});j(m,D,w[_%4],i(a),l(a),a-.11)}const z=new Fe({color:new J(4.8,2.37,.65)});for(let _=-15.5;_>a+.3;_-=2.15)for(const P of[-1,1]){const A=.016+r(_)*(1-Pt)*dn(_,a),T=Math.asin(pn((1.55-A)/(3.12-A),0,1)),F=i(_)+P*(r(_)*Math.cos(T)-.07),D=l(_)+1.55,R=Math.atan2(i(_+.05)-i(_-.05),.1),B=j(m,new Ge(.13,.19,.79,2,.035),v,F,D,_),G=j(m,new Ge(.06,.105,.64,2,.021),z,F-P*.073*Math.cos(R),D,_+P*.073*Math.sin(R));B.rotation.y=G.rotation.y=R}}const M=Qi(e);return t.add(_a(h),_a(m),M.cloud),k=>{c.uniforms.clock.value=k,f.uniforms.clock.value=k,M.clock.value=k}}const $i=["111111","011010","101101","110011","011010","101101","111111"],Ji=["1010101","1101011","1010101","1010101","1101011","1010101"];function er(t,e){const n=document.createElement("canvas"),o=document.createElement("canvas"),s=1600;n.width=o.width=s,n.height=o.height=s;const a=n.getContext("2d"),i=o.getContext("2d");a.scale(2,2),i.scale(2,2),a.lineJoin=a.lineCap=i.lineJoin=i.lineCap="round",a.fillStyle="#0a1029",a.fillRect(0,0,800,800);const l=a.createRadialGradient(401,415,45,401,415,375);l.addColorStop(0,"#26344d"),l.addColorStop(.6,"#17243d"),l.addColorStop(1,"#0a1029"),a.fillStyle=l,a.fillRect(0,0,800,800),a.fillStyle="#364454";for(let P=18;P<800;P+=18)for(let A=18;A<800;A+=18)a.fillRect(A,P,1.7,1.7);const r=P=>P.map(([A,T])=>[800-A,T]);function p(P,A,T){a.beginPath(),P.forEach(([F,D],R)=>a[R?"lineTo":"moveTo"](F,D)),a.strokeStyle=A,a.lineWidth=T,a.stroke()}function c(P,A){a.beginPath(),P.forEach(([T,F],D)=>a[D?"lineTo":"moveTo"](T,F)),a.closePath(),a.fillStyle=A,a.fill()}function f(P,A,T=5){p(P,"#100f25",T+8),p(P,"#38506a",T+3),p(P,A,T)}function g(P){const A=P.slice(1).map(([D,R],B)=>Math.hypot(D-P[B][0],R-P[B][1])),T=A.reduce((D,R)=>D+R,0);let F=0;for(let D=0;D<A.length;D++){const R=P[D],B=P[D+1],G=i.createLinearGradient(...R,...B),Q=ie=>"rgb("+Math.round(ie/T*255)+",255,0)";G.addColorStop(0,Q(F)),F+=A[D],G.addColorStop(1,Q(F)),i.strokeStyle=G,i.lineWidth=4,i.beginPath(),i.moveTo(...R),i.lineTo(...B),i.stroke()}}const h=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],x="#69dfed",d="#af98fc",u="#e6a368",m=[...h,...r(h).reverse().slice(1)];c(m,"#10182e"),f(h,x,7),f(r(h),d,7);const v=[[183,165],[193,288],[212,308],[239,308],[251,294]],b=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[P,A]of[T=>T,r].entries()){const T=P?d:x;f(A(v),T,4.5),p(A(b),P?"#af6f9e":u,4);const F=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],D=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];f(A(F),T),f(A(D),T,5),p(A([[242,556],[273,556],[300,583],[319,583]]),P?"#a681d6":"#be805b",4)}const y=[60,87,116,141,159,176,188],M=[245,261,278,294,310,326,341],k=(P,A)=>{const T=(P-3)/3;return[400+T*y[A],M[A]+Math.abs(T)*(28-A*1.4)+Math.max(0,A-3)*4*(1-Math.abs(T))]};$i.forEach((P,A)=>[...P].forEach((T,F)=>{T==="1"&&p([k(F,A),k(F+1,A)],A===3?"#ab9bd4":"#497c9d",A===3?4:3.4)})),Ji.forEach((P,A)=>[...P].forEach((T,F)=>{if(T==="1"){const D=k(F,A),R=k(F,A+1),B=(D[1]+R[1])*.5;p([D,[D[0],B],[R[0],B],R],F===3?"#dbad79":"#7096ba",4)}}));for(const[P,A]of[T=>T,r].entries()){const T=P?d:x,F=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];f(A(F),P?"#bc94d5":u,6);const D=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];c(A(D),"#090e20"),p(A(D),P?"#9d85d5":"#71b8c9",5);const R=A([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),B=a.createLinearGradient(0,377,0,426);B.addColorStop(0,"#bc7b36"),B.addColorStop(.48,"#ffd16a"),B.addColorStop(1,"#cca147"),c(R,B),c(A([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),c(A([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),p(A([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),T,4),p(A([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),P?"#ae8ace":"#aadcdf",4.7),p(A([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const xe=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[se,_e]of xe.entries()){const de=A(_e);f(de,se===0?T:se===1?"#8cabc8":"#6971a3",se===0?5.2:3.5);const[Be,re]=de.at(-1);a.fillStyle=se===0?T:"#8497bd",a.fillRect(Be-3,re-3,6,6)}g(A(xe[0]).reverse()),g(A(F)),p(A([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),p(A([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}c([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),p([[375,455],[425,455]],"#f3ba9b",4),p([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),f([[172,154],[278,249],[278,267],[293,280],k(0,2)],"#e0aa73",4);const w=new no(n),z=new no(o);w.colorSpace=gt,w.anisotropy=z.anisotropy=8;const _=new Fe({map:w});return _.customProgramCacheKey=()=>"smush-circuit-portrait",_.onBeforeCompile=P=>{P.uniforms.routeMask={value:z},P.uniforms.muralTime=t,P.uniforms.expression=e,P.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;uniform vec4 expression;
`+P.fragmentShader,P.fragmentShader=P.fragmentShader.replace("#include <map_fragment>",`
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
    `)},_}class Xt extends ve{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Xs;const o=this,s=n.color!==void 0?new J(n.color):new J(8355711),a=n.textureWidth||512,i=n.textureHeight||512,l=n.clipBias||0,r=n.shader||Xt.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,c=new Hn,f=new le,g=new le,h=new le,x=new Vt,d=new le(0,0,-1),u=new ao,m=new le,v=new le,b=new ao,y=new Vt,M=this.camera,k=new eo(a,i,{samples:p,type:to}),w=new Me({name:r.name!==void 0?r.name:"unspecified",uniforms:so.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});w.uniforms.tDiffuse.value=k.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(z,_,P){if(g.setFromMatrixPosition(o.matrixWorld),h.setFromMatrixPosition(P.matrixWorld),x.extractRotation(o.matrixWorld),f.set(0,0,1),f.applyMatrix4(x),m.subVectors(g,h),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(g),x.extractRotation(P.matrixWorld),d.set(0,0,-1),d.applyMatrix4(x),d.add(h),v.subVectors(g,d),v.reflect(f).negate(),v.add(g),M.position.copy(m),M.up.set(0,1,0),M.up.applyMatrix4(x),M.up.reflect(f),M.lookAt(v),M.far=P.far,M.updateMatrixWorld(),M.projectionMatrix.copy(P.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(o.matrixWorld),c.setFromNormalAndCoplanarPoint(f,g),c.applyMatrix4(M.matrixWorldInverse),u.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const T=M.projectionMatrix;b.x=(Math.sign(u.x)+T.elements[8])/T.elements[0],b.y=(Math.sign(u.y)+T.elements[9])/T.elements[5],b.z=-1,b.w=(1+T.elements[10])/T.elements[14],u.multiplyScalar(2/u.dot(b)),T.elements[2]=u.x,T.elements[6]=u.y,T.elements[10]=u.z+1-l,T.elements[14]=u.w,o.visible=!1;const F=z.getRenderTarget(),D=z.xr.enabled,R=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(k),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(_,M),z.xr.enabled=D,z.shadowMap.autoUpdate=R,z.setRenderTarget(F);const B=P.viewport;B!==void 0&&z.state.viewport(B),o.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return k},this.dispose=function(){k.dispose(),o.material.dispose()}}}Xt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Jn=3,Da=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Bo(t,e){return new Fe({color:new J(t).multiplyScalar(e)})}function hs(t,e,n,o,s,a){const i=new ve(e,n);return i.position.set(o,s,a),i.layers.enable(Jn),t.add(i),i}function at(t,e,n,o,s,a,i,l,r=.08){return hs(t,new Ge(a,i,l,1,Math.min(r,a*.25,i*.25,l*.25)),e,n,o,s)}function Aa(t,e,n,o,s,a){const i=new Me({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new J(n)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),l=new ve(new Ue(t,e),i);return l.position.set(o,s,a),l.renderOrder=3,l}function tr(t,e){const n=new Te({color:t,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),o=new J(e%2===1?"#79547b":"#506c9e"),s=new J(e%2===1?"#361a58":"#263d6b");return n.customProgramCacheKey=()=>"maze-tower",n.onBeforeCompile=a=>{a.uniforms.towerRim={value:o},a.uniforms.towerDusk={value:s},a.vertexShader=`varying vec3 cityWorld;
`+a.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},n}function or(t,e){const n=Se(40404),o=Da.map(m=>Bo(m,2.48)),s=Da.map(m=>Bo(m,.74)),a=["#171e38","#231d36","#15223b","#201e39"].map(tr),i=["#2d3065","#353072","#323874","#293664"].map(m=>Bo(m,.77)),l=["#345488","#6b49a6","#235777","#a75f58"].map(m=>Bo(m,.79)),r=new Map;function p(m,v,b,y,M,k,w){r.has(m)||r.set(m,[]),r.get(m).push({x:v,y:b,z:y,sx:M,sy:k,sz:w})}function c(m,v,b,y,M,k,w=0){const z=k>=30,_=(z?i:a)[k%4],P=k*7%5,A=b*(.39+.29*n()),T=y*(.14+.2*n()),F=w+y*.38;at(t,_,m,F,v,b,y*.76,M,.16),at(t,_,m+b*.09,w+y*.77,v-.39,b*.79,y*.35,M*.9,.15),at(t,_,m-b*.07,w+y*.92+T*.1,v-.43,A,T,M*.7,.19),p(s[P],m-b*.07,w+y*.92+T*.61,v-.43,A*.98,.075,M*.7);const D=2+k%3;for(let G=0;G<D;G++){const Q=w+y*(.22+.21*G);p(s[(P+1)%5],m,Q,v+M*.502,b*1.02,.045,.036),G%2===0&&p(s[P],m+b*.498,Q,v,.038,.047,M*.98)}for(const G of[-1,1]){const Q=m+G*b*.394;p(o[P],Q,w+y*.36,v+M*.514,.045,y*.63,.033),k%3!==1&&p(s[(P+1)%5],Q+G*.12,w+y*.39,v+M*.518,.023,y*.56,.023)}const R=Math.max(5,Math.round(y*.86)),B=3+Math.floor(b*.65);for(let G=0;G<R;G++)for(let Q=0;Q<B;Q++){if(n()>.77)continue;const ie=(Q+.5)/B-.5,xe=w+(G+.95)/R*y*.69,se=n()>.895?(z?s:o)[(k+Q)%5]:l[(k+G)%4];p(se,m+ie*b*.76,xe,v+M*.503,b/B*.44,.093+n()*.096,.019),k%4===2&&Q===B-1&&G%3===0&&p(s[P],m+b*.506,xe,v+.08,.02,.12,M*.57)}if(k%3===1){const G=y*.14;p(s[P],m+b*.12,w+y+G*.53,v-.43,.037,G,.037),p(o[P],m+b*.12,w+y+G*1.04,v-.43,.085,.09,.085)}}for(let m=0;m<22;m++){const v=-51+m*4.79+(n()-.5)*2.7,b=-78-n()*10,y=2.65+n()*3.5,M=11+n()*15;c(v,b,y,M,2.4+n()*3.1,m+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([m,v,b,y],M)=>c(m,v,b,y,3.6+M%3*.75,M+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([m,v,b,y],M)=>c(m,v,b,y,2.1+M%2*1,M,e-1.3));for(const[m,v,b,y]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){at(t,a[0],m,v,b,y,.5,1.46,.14),p(s[0],m,v+.13,b+.737,y,.042,.034),p(s[3],m,v-.175,b+.737,y,.027,.027);for(let M=0;M<Math.round(y*1.5);M++){const k=m-y*.48+M*.64;p(l[M%4],k,v+.012,b+.747,.39,.15,.022)}}for(const[m,v,b,y,M,k]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){at(t,a[0],m,v,b,y,M,.16,.12);for(const _ of[-1,1])p(s[k],m+_*y*.47,v,b+.103,.029,M*.86,.026),p(s[k],m,v+_*M*.435,b+.103,y*.86,.029,.026);const w=new Je(Math.min(y,M)*.22,.022,7,30);hs(t,w,o[k],m,v+M*.12,b+.115).scale.set(1,.74,1);for(let _=0;_<4;_++)p(_%2?o[k]:s[k],m-.12+_*.1,v-M*.205,b+.115,.063,.105+_*.027,.021)}const h=new Vt,x=new Dt,d=new So(1,1,1);for(const[m,v]of r){const b=new vt(d,m,v.length);b.layers.enable(Jn),v.forEach(({x:y,y:M,z:k,sx:w,sy:z,sz:_},P)=>{x.position.set(y,M,k),x.scale.set(w,z,_),x.updateMatrix(),h.copy(x.matrix),b.setMatrixAt(P,h)}),t.add(b)}t.add(Aa(94,18,"#3830a6",-3,1.5,-76.5),Aa(58,12,"#5634a8",0,1.6,-61.5));const u=[];for(let m=0;m<13;m++){const v=new ae,b=m%5;at(v,a[0],0,0,0,.82,.15,.31,.055),at(v,o[b],.13,.008,.162,.3,.05,.032,.01),at(v,s[b],-.79,-.012,0,1.36,.019,.048,.006),at(v,o[b],-.42,-.013,0,.64,.032,.051,.008),at(v,o[(b+1)%5],.33,.014,0,.15,.06,.17,.018),t.add(v),u.push({hull:v,band:m%3,bias:m<3?[.46,.56,.38][m]:n(),speed:.026+n()*.022,near:m<3,direction:m%3===0?-1:1})}return m=>{for(const{hull:v,band:b,bias:y,speed:M,direction:k,near:w}of u){const z=(y+m*M)%1,_=(w?-48.5-b*1.28:-57-b*7.1)+Math.sin(z*Math.PI)*2.3,P=e+(w?4.9+b*1.08:5.8+b*5.4)+y*1.4;v.position.set((z-.5)*(w?60:95)*k,P,_),v.rotation.y=k>0?0:Math.PI}}}function nr(t,e,n,o){const s=new nn(o),a=Xt.ReflectorShader,i=new Xt(s,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:a.uniforms,vertexShader:`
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
      `}}),l=i.onBeforeRender;i.onBeforeRender=function(r,p,c){c===e&&c.position.z<-20.5&&l.call(this,r,p,c)},i.camera.layers.set(Jn),i.position.set(0,n+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=ut,i.material.depthWrite=!1,i.renderOrder=1,t.add(i)}const rn=4,mn=2.54,gn=1.64;function ar(t,e){const n=Math.floor(e/gn);return[Math.floor(t/mn+Math.abs(n%2)*.5),n]}const sr=5.35,Wo=-36.05,ps=1.55,us=6.95,ds=(ps+us)/2,Ia=ds-2.175,ir=ds+2.175,Oo=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],Ho=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],Un=[[8.7,-47],[-9,-47],[-9,-26]],rr=[[0,1.28,Oo],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,Ho],[2,1.46,Un],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Wo],[Ia,Wo]]],[2,sr,[[Ia,Wo],[ir,Wo]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],Zo=rr.flatMap(([t,e,n,o=!1])=>n.slice(1).map(([s,a],i)=>{const[l,r]=n[i],p=Math.hypot(s-l,a-r);return{ax:l,az:r,bx:s,bz:a,dx:(s-l)/p,dz:(a-r)/p,length:p,zone:t,h:e,mural:o,bays:o?1:Math.max(1,Math.round(p/2.95))}}));function lr(t,e){return Zo.some(({ax:n,az:o,dx:s,dz:a,length:i})=>{const l=Math.max(0,Math.min(i,(t-n)*s+(e-o)*a));return Math.hypot(t-n-s*l,e-o-a*l)<.63})}function cr(t,e){const s=new Uint8Array(491520),a=e.map(l=>new J(l));for(let l=0;l<320;l++)for(let r=0;r<384;r++){const p=-12+32*(r+.5)/384,c=-51+30*(l+.5)/320;let f=.008,g=.007,h=.024,x=6;for(const u of t){const{ax:m,az:v,dx:b,dz:y,length:M,zone:k}=u,w=q.clamp((p-m)*b+(c-v)*y,0,M),z=Math.hypot(p-m-b*w,c-v-y*w);if(x=Math.min(x,z),z>5.6)continue;const _=Math.max(0,z-.44),P=(.62+.38*Math.cos(w/M*u.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-_*_*.64)+.16*Math.exp(-_*.78)),A=a[k];f+=A.r*P,g+=A.g*P,h+=A.b*P}const d=(l*384+r)*4;s[d]=Math.min(255,f*195),s[d+1]=Math.min(255,g*195),s[d+2]=Math.min(255,h*195),s[d+3]=Math.round(Math.min(1,x/6)*255)}const i=new Ka(s,384,320,qs);return i.minFilter=i.magFilter=$a,i.needsUpdate=!0,i}function fr(t,e,n){const o=new Te({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return o.customProgramCacheKey=()=>"maze-machined-deck",o.onBeforeCompile=s=>{s.uniforms.irradiance={value:t},s.uniforms.deckClock=e,s.uniforms.trailTile=n,s.vertexShader=`varying vec3 deckWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform sampler2D irradiance; uniform float deckClock; uniform vec4 trailTile; varying vec3 deckWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=deckWorld.xz, panelSpan=vec2(${mn},${gn});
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
    `),s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=mix(.81,.43+.17*variation,topPlate);
    `),s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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
    `)},o}function hr(t,e,n,o){return new Me({uniforms:{clock:o,ink:{value:new J(t)},fringe:{value:new J(e)}},vertexShader:`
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
      }`})}function pr(t,e){return new Me({uniforms:{clock:t,well:e},vertexShader:`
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
    }`})}function ur(t,e,n){t.customProgramCacheKey=()=>"maze-anodized-metal",t.onBeforeCompile=o=>{o.uniforms.mazeLight={value:e},o.uniforms.deckY={value:n},o.vertexShader=`varying vec3 casingWorld;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
casingWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`uniform sampler2D mazeLight;uniform float deckY;varying vec3 casingWorld;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec2 coords=(casingWorld.xz-vec2(-12.,-51.))/vec2(32.,30.);
      vec3 bounce=texture2D(mazeLight,clamp(coords,0.,1.)).rgb;
      float up=casingWorld.y-deckY;
      float grazing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.4);
      float facing=.65+.35*abs(inverseTransformDirection(normal,viewMatrix).x);
      float lobe=exp(-abs(up-1.18)*1.9)+.52*exp(-abs(up-.17)*3.);
      totalEmissiveRadiance+=bounce*facing*((.033+.098*lobe)+.16*grazing);
    `)}}const go=["#29dcf2","#846cff","#cf50af","#a78ada"],dr=["#8984ff","#ee8cdb","#ff93c4","#ffca82"];function Ht(t,e=1){return new Fe({color:new J(t).multiplyScalar(e)})}function Zt(t,e,n){return new Te({color:t,roughness:e,metalness:n,envMapIntensity:.67})}function mr(t,e,n){const o=t*.5,s=e*.5,a=Math.min(n,e*.4,t*.21),i=new Gt;return i.moveTo(-o+a,-s),i.lineTo(o-a*.42,-s),i.lineTo(o,-s+a*.42),i.lineTo(o,s-a),i.lineTo(o-a,s),i.lineTo(-o+a*.42,s),i.lineTo(-o,s-a*.42),i.lineTo(-o,-s+a),i.closePath(),i}function gr(t,e,n){const o=e.terrace,s=new ae,a=new Map,i={value:0},l=Zt("#263351",.37,.56),r=Zt("#465473",.36,.63),p=Zt("#121b32",.46,.41),c=Zt("#848aa2",.27,.72),f=["#22586c","#494580","#664060","#665460"].map(L=>Zt(L,.32,.55)),g=go.map(L=>Ht(L,2.2)),h=go.map(L=>Ht(L,.63)),x={tile:{value:new ao},well:{value:0},cat:{value:new ao(0,0,0,0)}},d=Zt("#101044",.59,.18),u=Ht("#79a0ff",1.64),m=er(i,x.cat),v=go.map((L,W)=>hr(L,dr[W],W,i)),b=cr(Zo,go),y=fr(b,i,x.tile);for(const L of[l,r,p,c,...f])ur(L,b,o);const M=new Map,k=new Map,w=new ae,z=new ae;let _=a;function P(L,W,N,H,V,X=0){X&&L.rotateY(X),L.translate(N,H,V),_.has(W)||_.set(W,[]);const te=L.index?L.toNonIndexed():L;_.get(W).push(te),L.index&&L.dispose()}function A(L,W,N,H,V,X,te,ne=.025,K=0){const De=ne?new Ge(H,V,X,1,Math.min(ne,H*.24,V*.24,X*.24)):new So(H,V,X);P(De,te,L,W,N,K)}const T=e.center(e.exit),F=-26.26,D=[[T-2.63,F],[T+2.63,F]],R=[...Oo,...D,...Ho,...Un.slice(1,-1)],B=new Gt(R.map(([L,W])=>new ze(L,-W))),G=new Jt(B,{depth:.56,bevelEnabled:!1});G.rotateX(-Math.PI/2),P(G,l,0,o-.56,0);const Q=new nn(B);Q.rotateX(-Math.PI/2),P(Q,y,0,o+.003,0);function ie(L,W){let N=!1;for(let H=0,V=R.length-1;H<R.length;V=H++){const[X,te]=R[H],[ne,K]=R[V];te>W!=K>W&&L<X+(W-te)*(ne-X)/(K-te)&&(N=!N)}return N}const xe=[[Oo.at(-1),D[0]],[D[1],Ho[0]]];for(const[[L,W],[N,H]]of xe){const V=Math.hypot(N-L,H-W),X=-Math.atan2(H-W,N-L);A((L+N)/2,o+.16,(W+H)/2,V,.32,.18,r,.03,X),A((L+N)/2,o+.325,(W+H)/2,V,.022,.11,u,.008,X)}A(T,o-.17,-24.65,5.55,.34,4.76,l),A(T,o-.047,-24.65,5.5,.098,4.73,y),A(2.5,o-.94,-40,47,.18,39,Ht("#10122f"),.07);for(const L of[-1,1]){const W=T+L*2.63;A(W,o+.19,-24.59,.19,.38,4,r),A(W,o+.39,-24.59,.08,.035,3.98,g[0],.012)}function se(L,W,N,H,V,X,te,ne,K,De){const Le=mr(X,te,ne),me=K?new Jt(Le,{depth:K,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new nn(Le);if(!K){const fe=me.attributes.uv,ce=me.attributes.position;for(let we=0;we<ce.count;we++)fe.setXY(we,ce.getX(we)/X+.5,ce.getY(we)/te+.5)}P(me,De,L.ax+L.dx*W-L.dz*H*V,o+N,L.az+L.dz*W+L.dx*H*V,-Math.atan2(L.dz,L.dx)+(V<0?Math.PI:0))}for(const L of Zo){_=L.mural?k:a;const{ax:W,az:N,bx:H,bz:V,length:X,dx:te,dz:ne,h:K,zone:De,bays:Le}=L,me=-Math.atan2(ne,te),fe=(ce,we,Re,Ee,ke,tt,Ze,xt)=>A(W+te*ce-ne*Re,o+we,N+ne*ce+te*Re,Ee,ke,tt,Ze,xt,me);fe(X*.5,K*.5,0,X+.18,K,.61,p,.08),fe(X*.5,.12,0,X+.26,.23,.87,l,.055),fe(X*.5,K-.04,0,X+.23,.15,.79,d,.045);for(const ce of[-1,1]){fe(X*.5,.185,.418*ce,X+.17,.043,.035,h[De],.009),fe(X*.5,K+.043,.377*ce,X+.25,.051,.075,u,.012);const we=X/Le;for(let Re=0;Re<Le;Re++){const Ee=(Re+.5)*we,ke=we-.11;if(se(L,Ee,K*.52,.309,ce,ke,K*.8,.22,.059,f[De]),ke<.84)continue;if(L.mural){se(L,Ee,K*.54,.392,ce,ke*.963,K*.83,.23,.031,r),se(L,Ee,K*.54,.445,ce,ke*.93,K*.79,.19,0,m);continue}const tt=ke*.87,Ze=K*.33,xt=K*.62;se(L,Ee,xt,.388,ce,tt,Ze,.18,.027,c),se(L,Ee,xt,.435,ce,tt-.065,Ze-.047,.15,0,p),se(L,Ee,xt,.437,ce,tt-.18,Ze-.129,.12,0,v[De]),se(L,Ee-.025,K*.304,.392,ce,ke*.86,K*.165,.1,.048,l),se(L,Ee,K*.848,.386,ce,ke*.9,K*.092,.064,.042,r);const _o=Ee+ce*ke*.24;fe(_o,K*.298,.452*ce,ke*.21,.031,.018,g[De],.006);for(let bt=0;bt<3;bt++)fe(Ee-ce*(ke*.3-bt*.073),K*.305,.451*ce,.027,K*.08,.014,p,.004)}}for(const[ce,we]of[[W,N],[H,V]])A(ce,o+K*.5,we,.6,K+.01,.6,l,.095,me),A(ce,o+K+.047,we,.8,.048,.8,u,.022,me),A(ce,o+K+.075,we,.64,.026,.64,d,.014,me)}_=a;for(const L of Zo.filter(({length:W,h:N,zone:H})=>W>3.8&&N>=1.8&&H<2)){const{ax:W,az:N,dx:H,dz:V,length:X,h:te,zone:ne}=L,K=-Math.atan2(V,H),De=Math.min(2.44,X*.52),Le=X*.19,me=7;for(let fe=0;fe<me;fe++){const ce=fe/(me-1),we=Le+ce*De,Re=.17+.53*Math.sin(ce*Math.PI*.78),Ee=new Ge(.095,Re,.49,1,.031);Ee.rotateZ(-.38);const ke=W+we*H,tt=N+we*V;P(Ee,r,ke,o+te+Re*.41,tt,K),A(ke+.16*Re*H,o+te+Re*.85,tt+.16*Re*V,.107,.034,.43,fe===me-1?g[ne]:h[ne],.007,K)}}const _e=new le(.2126,.7152,.0722),de=Ht(go[1],2.2),Be=L=>new le(L.color.r,L.color.g,L.color.b).dot(_e);de.color.multiplyScalar(Be(g[0])/Be(de));function re(L,W,N,H,V,X){const te=[[0,0],[.35,0],[.35,N-.99],[.98,N-.38],[H,N-.38],[H+.2,N-.17],[H+.2,N],[.8,N],[0,N-.83]],ne=new Gt;te.forEach(([Le,me],fe)=>ne[fe?"lineTo":"moveTo"](Le*V,me)),ne.closePath();const K=new Jt(ne,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});P(K,l,L,o,W-.16);const De=[[.22,.36],[.22,N-.93],[.9,N-.25],[H+.03,N-.25]];for(let Le=1;Le<De.length;Le++){const[me,fe]=De[Le-1],[ce,we]=De[Le],Re=new Ge(Math.hypot(ce-me,we-fe)+.016,.048,.042,1,.012);Re.rotateZ(Math.atan2(we-fe,(ce-me)*V)),P(Re,X,L+(me+ce)*.5*V,o+(fe+we)*.5,W+.244)}return{x:L+.15*V,z:W}}_=M;const je=[];for(const[L,W,N]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])je.push(re(ps,L,W,N,1,g[0]),re(us,L,W,N,-1,de));_=a;const Xe=new Oe(1.62,1.62,.018,72);P(Xe,r,2.9,o+.013,-39.7);const lt=new io(1.48,88);lt.rotateX(-Math.PI*.5),P(lt,pr(i,x.well),2.9,o+.026,-39.7);for(let L=0;L<32;L++){const W=Math.PI*2*L/32;A(2.9+1.55*Math.cos(W),o+.025,-39.7+1.55*Math.sin(W),L%4===0?.085:.045,.012,.025,L%4===0?g[3]:c,.002,-W)}const be={x:3.55,y:o+6.08,z:-50.65},Ve=(L,W,N)=>P(new Je(L,W,12,108),N,be.x,be.y,be.z);Ve(2.73,.185,l),Ve(2.75,.066,Ht("#87f1ff",2.15)),Ve(2.48,.034,g[1]);for(let L=0;L<3;L++){const W=new Je(3.03,.037,7,48,Math.PI*.41);W.rotateZ(L*Math.PI*(2/3)+.45),P(W,L===1?g[3]:g[2],be.x,be.y,be.z+.19)}for(let L=0;L<8;L++){const W=L*Math.PI*.25-.13,N=be.x+Math.cos(W)*2.72,H=be.y+Math.sin(W)*2.72,V=new Ge(.18,.37,.37,2,.042);V.rotateZ(W),P(V,r,N,H,be.z+.045)}const We=new ae;for(const[L,W]of[[.79,h[2]],[1.06,g[0]]]){const N=new ve(new Je(L,.022,7,52),W);N.rotation.x=L,We.add(N)}const et=new ve(new fo(.41,1),g[2]);et.scale.y=1.57,We.add(et),We.traverse(L=>L.layers.enable(3)),We.position.set(be.x,be.y,be.z),s.add(We),s.add(w,z);for(const[L,W]of[[a,s],[M,w],[k,z]])for(const[N,H]of L){const V=fn(H);if(!V)throw new Error("Could not merge maze geometry.");const X=new ve(V,N);X.receiveShadow=N===y||N===l,N!==y&&X.layers.enable(3),W.add(X),H.forEach(te=>te.dispose())}s.traverse(L=>L.layers.enable(rn)),t.traverse(L=>{L.isLight&&L.layers.enable(rn)});const Y=or(s,o);return nr(s,n,o,B),t.add(s),{overhead(L){w.visible=L<.95,z.scale.y=1-.61*L,z.position.y=o*(1-z.scale.y)},signal:x,outerRim:[D[1],...Ho,...Un.slice(1,-1),...Oo,D[0]],onFloor(L,W){return W>=F?Math.abs(L-T)<2.43:ie(L,W)},blocked(L,W){for(const[[N,H],[V,X]]of xe){const te=V-N,ne=X-H,K=q.clamp(((L-N)*te+(W-H)*ne)/(te*te+ne*ne),0,1);if(Math.hypot(L-N-te*K,W-H-ne*K)<.29)return!0}return W>-26.75&&W<-22.43&&Math.abs(Math.abs(L-T)-2.63)<.26||je.some(N=>Math.abs(N.x-L)<.36&&Math.abs(N.z-W)<.39)?!0:lr(L,W)},update(L){i.value=L,Y(L),We.rotation.set(.19*Math.sin(L*.4),L*.36,L*.17)}}}const{lerp:Ct}=q,he=t=>Math.sin(Math.PI*t),wt=t=>new J(t);function vr(){const e=new Uint8Array(16384);for(let o=0;o<64;o++)for(let s=0;s<64;s++){const a=Math.cos(s*Math.PI*.5),i=Math.cos(o*Math.PI*.5),l=(Math.floor(s/4)+Math.floor(o/4))%2,r=Math.round(244+(l?a+.34*i:i+.34*a)*6+Math.sin((s*3+o)*Math.PI/16)*1.8);e.set([r,r,r,255],(o*64+s)*4)}const n=new Ka(e,64,64);return n.wrapS=n.wrapT=Hs,n.repeat.set(6,5),n.magFilter=$a,n.minFilter=Zs,n.generateMipmaps=!0,n.anisotropy=4,n.colorSpace=gt,n.needsUpdate=!0,n}function Mt(t,e,n,o,s,a){const i=new Ue(1,1,n,o),l=i.attributes.position,r=i.attributes.uv,p=[];for(let c=0;c<l.count;c++){const f=r.getX(c),g=r.getY(c),h=s(f,g),x=a(f,g);l.setXYZ(c,h.x,h.y,h.z),p.push(x.r,x.g,x.b)}return i.setAttribute("color",new pe(p,3)),i.computeVertexNormals(),j(t,i,e)}function qe(t,e,n,o,s=22){const a=Array.from({length:s+1},(i,l)=>e(l/s));return j(t,new Ye(new He(a),s*2,n,6,!1),o)}function st(t,e,n){const o=Ct(1.6,1.75,n)-.125*he(n),s=.18+.065*(1-he(n))+.029*Math.cos(4*Math.PI*n),a=n+.26*(1-e),i=(.082*Math.sin(4*Math.PI*a)+.031*Math.sin(8*Math.PI*a+.5))*he(e)*(.38+.62*he(n)),l=n-(.1+.48*(1-e)),r=.08*(Math.exp(-(l*l)/.006)-.58*Math.exp(-((l+.1)**2)/.012))*he(e),p=.05*he(e)+i+r;return I(t*(e*(1.19-.074*he(n))+.77*p),Ct(o,s,e)-.05*he(e)+.61*p,Ct(-1.09,1.12,n)+.043*he(e)*(2*n-1))}function vo(t,e,n){const o=st(t,n,1),s=Math.exp(-((n-.66)**2)/.022),a=o.x*(.52+.34*s),i=.087*Math.sin(e*3*Math.PI+n*1.35)*he(e)*he(n)*(1-.68*s);return I(Ct(o.x,a,e),o.y-.072*e*n+.035*i,o.z+.026+.107*e*n+i)}function xr(t){const e=new ae,n=vr(),o=new Te({map:n,vertexColors:!0,side:Ie,roughness:.89,bumpMap:n,bumpScale:.0014}),s=o.clone();s.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},s.customProgramCacheKey=()=>"backlit-tent-door";const a=wt("#af462a"),i=wt("#e97b41"),l=wt("#ff9a52"),r=wt("#653b36"),p=wt("#a3543e"),c=O("#bc673c"),f=O("#753f32"),g=O("#c9a478"),h=O("#76462f"),x=O("#586162"),d=j(e,new Ge(2.22,.14,2.1,2,.046),O("#513c39"),0,.095,-.015);d.name="Groundsheet and raised floor";for(const w of[-1,1]){Mt(e,o,32,40,(D,R)=>st(w,D,R),(D,R)=>{const B=.16+.32*D+.14*he(R)+.07*Math.sin(4*Math.PI*(R+.26*(1-D)))*he(D),G=Math.exp(-((R-(.63-.45*D))**2)/.018)*he(D),Q=Math.exp(-((R-(.49-.42*D))**2)/.014)*he(D);return i.clone().lerp(a,B+.44*G).lerp(l,.21*(1-D)+.12*R+.37*Q)}),Mt(e,o,6,28,(D,R)=>{const B=st(w,1,R);return B.x-=w*.085*(1-D),B.y=Ct(t(B.x,B.z)-.013,B.y,D),B},(D,R)=>r.clone().lerp(p,.12+.51*D+.09*he(R))),qe(e,D=>st(w,1,D),.016,f);for(const D of[.33,.69])qe(e,R=>{const B=st(w,R,D);return B.x+=w*.004,B.y+=.004,B},.006,c);Mt(e,o,20,25,(D,R)=>vo(w,D,R),(D,R)=>i.clone().lerp(a,.25+.37*he(D)*he(R)).lerp(l,.09+.19*D)),qe(e,D=>vo(w,1,D),.012,c),qe(e,D=>vo(w,0,D),.014,f);const z=vo(w,.6,.66);ye(e,z.clone().add(I(-.062,-.016,.016)),z.clone().add(I(.062,.016,.016)),.011,.011,g);const _=(D,R)=>Math.sin(2*Math.PI*(D*(1.72+.34*R)+.23*Math.sin(R*3.3)+.36*R+.046*w)),P=(D,R)=>{const B=.99*(1-R)+.008,G=Math.max(0,1-R/.67),Q=.35*G**.86*(1+.11*Math.sin(8*R+w)),ie=_(D,R)*he(D)*(.24+.76*he(.93*R))*(1-.65*R);return I(w*Ct(Q,B,D),.147+1.4*R+.02*ie,.838+.037*he(R)+.092*ie-.068*G*(1-D))},A=wt("#9e4227"),T=wt("#ed8b2f"),F=wt("#ffd46b");Mt(e,s,36,32,P,(D,R)=>{const B=P(D,R),G=Math.exp(-((B.x+.08)**2/.37+(B.y-.58)**2/.34)),Q=.26+.46*G+.26*_(D,R)*he(D)+.08*R;return A.clone().lerp(T,Q).lerp(F,G*(.29+.23*_(D,R)))}),qe(e,D=>P(1,D),.011,c),qe(e,D=>P(0,D*.67),.008,h),w===1&&qe(e,D=>P(0,.67+D*.33),.006,c),qe(e,D=>P(D,0),.013,f),Mt(e,o,6,16,(D,R)=>{const B=P(1,R);return B.x-=w*.1*he(D)*he(R),B.z-=D*1.8,B.y-=.058*D*R,B},(D,R)=>a.clone().lerp(r,.2+.37*D+.26*(1-R)));for(const D of[0,1]){Mt(e,o,6,8,(G,Q)=>{const ie=D===1?1-G*(.124*(1-Q)+.002):G*(.124*(1-Q)+.002),xe=st(w,.84+.15*(1-Q),ie);return xe.x+=w*.006,xe.y+=.004,xe},(G,Q)=>p.clone().lerp(a,.34+.2*Q));const R=st(w,.97,D),B=I(w*1.44,0,D===1?1.36:-1.27);B.y=t(B.x,B.z)+.027,qe(e,G=>R.clone().lerp(B,G).add(I(0,-.025*he(G),0)),.007,g,6),ye(e,B.clone().add(I(0,-.054,0)),B.clone().add(I(w*.022,.043,.01)),.011,.01,x)}}Mt(e,o,64,6,(w,z)=>{const _=2*w-1,P=st(Math.sign(_),Math.abs(_),0);return P.x-=_*.085*(1-z),P.z+=.026*he(w)*he(z),P.y=Ct(t(P.x,P.z)-.013,P.y,z),P},(w,z)=>p.clone().lerp(i,.14+.32*z));for(const w of[-1,1])qe(e,z=>st(w,z,0),.012,f,32),Mt(e,o,10,8,(z,_)=>{const P=vo(w,z,1),A=P.x*(.93+.07*_),T=P.z-.14*(1-_)-.02;return I(A,Ct(t(A,T)-.012,P.y,_),T)},(z,_)=>r.clone().lerp(p,.42*_));const u=O("#526868"),m=O("#415658");j(e,new Ge(.52,.075,1.38,3,.035),u,-.42,.198,-.12);for(const w of[-.64,-.39,-.14,.11,.36])qe(e,z=>I(-.666+.493*z,.235+.004*he(z),w+.016*he(z)),.0035,m,8);const v=j(e,new Oe(.094,.094,.5,22),u,-.42,.28,-.69);v.rotation.z=Math.PI*.5;const b=-.055,y=.49,M=O("#574536");j(e,new Oe(.074,.081,.035,12),M,b,.18,y);const k=new Te({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return j(e,new Os(.049,.059,3,12),k,b,.267,y),j(e,new On(.077,.047,12),M,b,.351,y),qe(e,w=>I(b+.057*Math.cos(w*Math.PI),.346+.071*Math.sin(w*Math.PI),y),.005,M,14),qe(e,w=>st(1,0,w),.017,c),e}function br(){const t=new ae,e={value:0},n=Se(97),o=new Me({uniforms:{time:e},side:Ie,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let s=0;s<8;s++){const a=s*2.4,i=s===0?0:.2*n(),l=s===0?.88:.28+.48*n(),r=new Oe(.003,.11+.035*n(),l,9,8,!0),p=r.attributes.position;for(let f=0;f<p.count;f++){const g=r.attributes.uv.getY(f),h=1+.74*Math.sin(Math.PI*g);p.setXYZ(f,p.getX(f)*h+.1*Math.sin(a)*g*g,p.getY(f)+l/2,p.getZ(f)*h+.14*Math.cos(a)*g*g)}const c=new ve(r,o);c.position.set(i*Math.sin(a),0,i*Math.cos(a)),t.add(c)}return{group:t,time:e}}const Yo={west:-19.5,east:17.5,south:21.5,north:-16},Kt={x:-6.45,z:-10.5};function wr(t,e){const{west:n,east:o,south:s,north:a}=Yo;if(!e)return[[n,s],[o,s],[o,a],[n,a]];const i=[],l=[];for(let r=0;r<=16;r++){const p=q.lerp(t.entrance,t.exit,r/16),c=t.center(p),f=t.width(p)+.55;i.push([c-f,p]),l.push([c+f,p])}return[[n,s],[o,s],[o,t.entrance],...l,...e.outerRim,...i.reverse(),[Kt.x,t.entrance],[Kt.x,Kt.z],[n,Kt.z]]}function Mr(t){const e=t.map(([d,u])=>new ze(d,u)),n=.78,o=t.map(([d,u],m)=>{const v=e[m].clone().sub(e[(m+e.length-1)%e.length]).normalize(),b=e[(m+1)%e.length].clone().sub(e[m]).normalize(),y=n/Math.max(.42,1+v.dot(b));return new ze(d-y*(v.y+b.y),u+y*(v.x+b.x))}),s=new Ys().setFromPoints(o).getCenter(new ze),a=Math.max(...o.map(d=>d.distanceTo(s))),i=o.length,l=[0],r=[],p=[],c=[];for(let d=0;d<i;d++)l.push(l[d]+o[d].distanceTo(o[(d+1)%i]));const f=Math.round(l[i]/1.55);function g(d,u,m){for(let v=0;v<=i;v++){const b=o[v%i];r.push(s.x+(b.x-s.x)*d,u,s.y+(b.y-s.y)*d),p.push(l[v]/l[i]*f,m)}}const h=9;g(1,-10,(-10-h)/1.6);for(let d=0;d<=24;d++){const u=d*Math.PI/48;g(Math.cos(u),h+a*.64*Math.sin(u),u*a/1.6)}for(let d=0;d<25;d++)for(let u=0;u<i;u++){const m=d*(i+1)+u,v=m+i+1;c.push(m,v,m+1,m+1,v,v+1)}const x=new Ne;return x.setAttribute("position",new pe(r,3)),x.setAttribute("uv",new pe(p,2)),x.setIndex(c),x}function yr(t,e,n){const o=wr(e,n),s=matchMedia("(prefers-reduced-motion: reduce)"),a={contact:{value:new le},age:{value:1},still:{value:0}},i=new Me({uniforms:a,transparent:!0,depthWrite:!1,side:Ie,blending:ut,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),l=new ve(Mr(o),i);l.name="Finale boundary dome",l.renderOrder=3,l.visible=!1,t.add(l);let r=-1/0;return{blocked(p,c,f,g){let h=!1;for(let x=0,d=o.length-1;x<o.length;d=x++){const[u,m]=o[x],[v,b]=o[d];m>c!=b>c&&p<(v-u)*(c-m)/(b-m)+u&&(h=!h)}return h?!1:(g-r<1.12||(r=g,a.contact.value.copy(f),l.visible=!0),!0)},update(p){const c=p-r;l.visible=c<1,a.age.value=Math.min(1,c),a.still.value=s.matches?1:0}}}const Qo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Sr=new Ja(-1,1,1,-1,0,1);class kr extends Ne{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}}const Pr=new kr;class ea{constructor(e){this._mesh=new ve(Pr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Sr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ta extends ho{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Me?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=so.clone(e.uniforms),this.material=new Me({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ea(this.material)}render(e,n,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class La extends ho{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,o){const s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let i,l;this.inverse?(i=0,l=1):(i=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}}class Cr extends ho{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class zr{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const o=e.getSize(new ze);this._width=o.width,this._height=o.height,n=new eo(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:to}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ta(Qo),this.copyPass.material.blending=Qs,this.clock=new Ks}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let o=!1;for(let s=0,a=this.passes.length;s<a;s++){const i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),i.needsSwap){if(o){const l=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}La!==void 0&&(i instanceof La?o=!0:i instanceof Cr&&(o=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const o=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(o,s),this.renderTarget2.setSize(o,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Tr extends ho{constructor(e,n,o=null,s=null,a=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=o,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new J}render(e,n,o){const s=e.autoClear;e.autoClear=!1;let a,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=s}}const _r={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ro extends ho{constructor(e,n=1,o,s){super(),this.strength=n,this.radius=o,this.threshold=s,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new eo(a,i,{type:to}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new eo(a,i,{type:to});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const g=new eo(a,i,{type:to});g.texture.name="UnrealBloomPass.v"+c,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),a=Math.round(a/2),i=Math.round(i/2)}const l=_r;this.highPassUniforms=so.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[6,10,14,18,22];a=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ze(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=so.clone(Qo.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:Qo.vertexShader,fragmentShader:Qo.fragmentShader,blending:ut,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new Fe,this._fsQuad=new ea(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let o=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(o,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,s),this.renderTargetsVertical[a].setSize(o,s),this.separableBlurMaterials[a].uniforms.invSize.value=new ze(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2)}render(e,n,o,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=ro.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=ro.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const n=[],o=e/3;for(let s=0;s<e;s++)n.push(.39894*Math.exp(-.5*s*s/(o*o))/o);return new Me({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}}ro.BlurDirectionX=new ze(1,0);ro.BlurDirectionY=new ze(0,1);const Dr={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ze(1/1024,1/512)}},vertexShader:`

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

		}`};class Ar extends ta{constructor(){super(Dr)}setSize(e,n){this.material.uniforms.resolution.value.set(1/e,1/n)}}const Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ir extends ho{constructor(){super(),this.uniforms=so.clone(Uo.uniforms),this.material=new $s({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new ea(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Js.getTransfer(this._outputColorSpace)===ei&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ti?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ni?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ai?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===si?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ii?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ri&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ae={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},Wt=2.8,Lr=44.95,{smoothstep:Ut,lerp:Nn}=q;function pt(t){const e=Math.max(0,t-Wt),n=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),o=1.49+.47*Ut(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:n,half:o}}function Rr(t,e){const n=(t-Ae.x)/Ae.rx,o=(e-Ae.z)/Ae.rz,s=Math.atan2(o,n);return Math.hypot(n,o)/(1+.047*Math.sin(5*s+.5)+.033*Math.cos(3*s-.9)+.021*Math.sin(8*s))}function ct(t,e){const n=Rr(t,e);if(e<Wt)return n;const{center:o,half:s}=pt(e),a=Math.abs(t-o)/s,i=Ut(e,Wt,Wt+1),l=Math.max(0,.38-Math.abs(n-a));return Nn(n,Math.min(n,a)-l*l/(4*.38),i)}function Er(t){const o=[],s=[],a=[],i=[],l=Ae.z-Ae.rz*1.33;for(let p=0;p<=246;p++){const c=Nn(l,Lr,p/246),{center:f,half:g}=pt(c),h=(c-Ae.z)/(Ae.rz*1.33),x=Ae.rx*1.34*Math.sqrt(Math.max(0,1-h*h)),d=c>=Wt-1,u=Math.min(x>0?Ae.x-x:1/0,d?f-g*1.44:1/0),m=Math.max(x>0?Ae.x+x:-1/0,d?f+g*1.44:-1/0);for(let v=0;v<=74;v++){const b=Number.isFinite(u)?Nn(u,m,v/74):Ae.x;if(o.push(b,-c,0),a.push(Ae.level-t(b,c)),i.push((b-f)/g,c-Wt),v<74&&p<246){const y=p*75+v,M=y+74+1;s.push(y,M,y+1,y+1,M,M+1)}}}const r=new Ne;return r.setIndex(s),r.setAttribute("position",new pe(o,3)),r.setAttribute("bankDepth",new pe(a,1)),r.setAttribute("riverCoord",new pe(i,2)),r}function Fr(t){const{center:e,half:n}=pt(t);return e+n*1.35+1.18}function No(t,e){return Ut(e,4.5,7)*(1-Ut(e,20.5,24))*(1-Ut(Math.abs(t-Fr(e)),.65,1.18))}function Br(t,e,n){const o=Se(12428),s=["#737982","#8c8891","#9a9085","#78777d"].map(f=>O(f));for(const[f,g,h]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let x=0;x<h;x++){const d=f+(o()-.5)*3.15,{center:u,half:m}=pt(d),v=u+g*m*(.77+o()*.47),b=.063+o()**3*.37,y=ge(t,v,e(v,d)+b*.15,d,b,b*(.36+o()*.24),b*.73,s[x%4],o);b>.3&&mt(y,o(),o(),o(),o())}const a=[],i=[],l=new J("#486951"),r=new J("#bfc679"),p=new J;for(const[f,g]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let h=0;h<12;h++){const x=f+(o()-.5)*2.6,{center:d,half:u}=pt(x),m=d+g*u*(1.03+o()*.17),v=e(m,x);for(let b=0;b<11;b++){const y=o()*Math.PI*2,M=.12+o()*.37,k=M*(.21+.55*o()),w=.01+o()*.017,z=m+(o()-.5)*.16,_=x+(o()-.5)*.16,P=Math.cos(y),A=Math.sin(y),T=(F,D)=>[z+P*k*F*F+A*w*(1-F)*D,v+M*(F-.15*F*F),_+A*k*F*F-P*w*(1-F)*D];for(const[F,D]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])a.push(...T(F,D)),p.copy(l).lerp(r,F*.86),i.push(p.r,p.g,p.b)}}const c=new Ne;c.setAttribute("position",new pe(a,3)),c.setAttribute("color",new pe(i,3)),c.computeVertexNormals(),t.add(new ve(c,new Te({vertexColors:!0,side:Ie,roughness:.88})));for(const[f,g,h]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:x,half:d}=pt(f),u=x+g*d,m=ge(t,u,n-.11,f,h,h*.57,h*.86,s[1],o);mt(m,o(),o(),o(),o())}}function Wr(){const t=Se(9307),e=19,n=[],o=new Ne;o.setAttribute("position",new pe([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),o.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),o.computeVertexNormals();const s=new vt(o,new Te({side:Ie,roughness:.67}),e),a=new Dt;for(let l=0;l<e;l++)n.push({distance:(l+t()*.74)*32/e,speed:.51+t()*.16,lane:(t()-.5)*1.24,twist:t()*6.28,size:.64+t()*.36}),s.setColorAt(l,new J(["#c9a05b","#9eaa58","#b07b50"][l%3]));s.frustumCulled=!1;function i(l){n.forEach(({distance:r,speed:p,lane:c,twist:f,size:g},h)=>{const x=(r+l*p)%32,d=Wt+x,{center:u,half:m}=pt(d);a.position.set(u+(c+.065*Math.sin(x*.71+f))*m,Ae.level+.027,d),a.rotation.set(.046*Math.sin(l*.93+f),f+.19*x+.18*Math.sin(x*.8),.045*Math.cos(l+f)),a.scale.setScalar(g*Ut(x,0,.65)*(1-Ut(x,31.3,32))),a.updateMatrix(),s.setMatrixAt(h,a.matrix)}),s.instanceMatrix.needsUpdate=!0}return i(0),{mesh:s,update:i}}const Ur="/gs-not-so-tiny-game/assets/sky-BXRmyu8O.webp";function Nr(){const t=To.load(Ur);t.colorSpace=gt,t.wrapS=li;const e=new ve(new qt(112,64,32),new Me({uniforms:{panorama:{value:t},night:{value:0},clock:{value:0}},side:qn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function jr(t,e,n){const o=t.getPixelRatio()>=1.5,s=new eo(1,1,{type:to,samples:o?0:2}),a=new zr(t,s);return a.addPass(new Tr(e,n)),a.addPass(new ro(new ze(1,1),.28,.38,1.24)),a.addPass(new Ir),o&&a.addPass(new Ar),a}function Gr(t,e){const n=i=>{const l=Qt(i,0,i.steps*sn/2);return{value:new ao(l.x,l.z,Math.cos(i.yaw),Math.sin(i.yaw))}},o={uniforms:{...so.clone(Xt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new ao(Ae.x,Ae.z,Ae.rx,Ae.rz)},homePier:n($e),campPier:n(ft),worldToHull:{value:new Vt}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
      vec2 docks=min(pierDistances(p,homePier,${$e.halfWidth}),pierDistances(p,campPier,${ft.halfWidth}));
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
    }`},s=Er(t),a=new Xt(s,{shader:o,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return a.position.y=Ae.level,a.rotation.x=-Math.PI/2,a.material.transparent=!0,a.material.depthWrite=!1,a.renderOrder=2,a}function vn(t,e,n,o,s,a,i){const l=new Ue(1,1,2,5),r=l.attributes.position,p=l.attributes.uv;for(let f=0;f<r.count;f++){const g=p.getY(f),h=p.getX(f)*2-1,x=Math.sin(Math.PI*(.015+.97*g))**.68*s;r.setXYZ(f,h*x,a*g+Math.sin(g*Math.PI)*o*.23+(1-Math.abs(h))*x*.38,g*o)}l.computeVertexNormals();const c=j(t,l,i,e.x,e.y,e.z);c.rotation.y=n}function Vr(){const t=[],e=[],n=[],s=[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],a=new J("#706292"),i=new J("#9266bb"),l=new J("#c094dd"),r=new J("#eed0f2"),p=new J;for(const[u,m]of s){const v=Math.sin(Math.PI*u);for(let b=0;b<36;b++){const y=b/36,M=y*2*Math.PI+.99*u+.19*u*u,k=y*3%1,w=Math.exp(-Math.pow((k-.32)/.09,2)),z=Math.exp(-Math.pow((k-.48)/.13,2)),_=m*(1+v*(.07*z-.13*w))*(1+.038*Math.cos(M-.7));t.push(.012*u*u+_*Math.cos(M),.115*u+.004*v*z,_*Math.sin(M)),p.copy(i).lerp(l,.22+.78*u).lerp(r,u*u*.64+v*z*.32).lerp(a,Math.max(0,1-4*u)).multiplyScalar(1-.24*v*w),n.push(p.r,p.g,p.b)}}for(let u=0;u<s.length-1;u++)for(let m=0;m<36;m++){const v=u*36+m,b=u*36+(m+1)%36;e.push(v,v+36,b,b,v+36,b+36)}const c=t.length/3;t.push(.014,.116,0),n.push(r.r,r.g,r.b);const f=t.length/3;t.push(0,-.002,0),n.push(a.r,a.g,a.b);const g=(s.length-1)*36;for(let u=0;u<36;u++){const m=(u+1)%36;e.push(g+u,c,g+m,u,m,f)}const h=new J("#756387"),x=new J("#cc9cce");for(let u=0;u<3;u++)for(const[m,v,b]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let y=0;y<5;y++){const M=(y-2)/2,k=u*2*Math.PI/3+.62*m+M*b,w=v+.002*(1-Math.abs(M));if(t.push(w*Math.cos(k)+.002*m,.007+.054*m-.008*M*M*Math.sin(m*Math.PI),w*Math.sin(k)),p.copy(h).lerp(x,.85*m+.1*(1-Math.abs(M))),n.push(p.r,p.g,p.b),m<1&&y<4){const z=t.length/3-1;e.push(z,z+5,z+1,z+1,z+5,z+6)}}const d=new Ne;return d.setIndex(e),d.setAttribute("position",new pe(t,3)),d.setAttribute("color",new pe(n,3)),d.computeVertexNormals(),d}function Xr(){const t=new Ue(1,1,4,8),e=t.attributes.position,n=t.attributes.uv,o=[],s=new J("#527b71"),a=new J("#81a58b"),i=new J("#b2c194"),l=new J;for(let r=0;r<e.count;r++){const p=n.getY(r),c=n.getX(r)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*p))**.84;e.setXYZ(r,c*f+.034*p*p,.23*p+.29*Math.sin(Math.PI*p*.93)-Math.abs(c)*f*.6,p),l.copy(s).lerp(a,.24+.55*p+.17*(c+1)).lerp(i,(1-Math.abs(c))**5*.56),o.push(l.r,l.g,l.b)}return t.setAttribute("color",new pe(o,3)),t.computeVertexNormals(),t}function qr(t,e){const n=Se(8101),o=["#297553","#478d50","#86ae51","#b2ba56"].map(v=>O(v)),s=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],a=11,i=17,l=new zo({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});l.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const r=Xr(),p=new Te({vertexColors:!0,roughness:.78,side:Ie}),c=new ae,f=Vr(),g=new Dt,h=I(0,1,0),x=I(0,1,0),d=new J("#efebff"),u=new J("#fff2ff"),m=new J;for(const[v,b]of s){const y=new vt(f,l,a*i);y.castShadow=!0,y.receiveShadow=!0,c.add(y);let M=0;for(let k=0;k<a;k++){const w=n()*6.28,z=Math.sqrt(n())*.95,_=v+Math.cos(w)*z,P=b+Math.sin(w)*z,A=e(_,P),T=.27+n()*.67,F=I(.1*Math.sin(w),T,.1*Math.cos(w));ye(t,I(_,A,P),I(_+F.x,A+T,P+F.z),.012,.006,o[0],5);for(let D=0;D<7;D++){const R=D/7,B=(.21+.21*T)*(1-.44*R),G=j(t,r,p,_+F.x*R*.6,A+T*R*.64,P+F.z*R*.6);G.rotation.y=D*2.4+w,G.scale.setScalar(B)}for(let D=0;D<i;D++){const R=D/(i-1),B=D*2.399+w,G=T*(.45+.54*R),Q=.038*(1-R)+.006,ie=(1.03+.19*T)*(1-.57*R);x.set((1-R)*.84*Math.cos(B),.82+.18*R,(1-R)*.84*Math.sin(B)).normalize(),g.position.set(_+F.x*G/T+Q*Math.cos(B),A+G,P+F.z*G/T+Q*Math.sin(B)),g.quaternion.setFromUnitVectors(h,x),g.rotateY(B),g.scale.set(ie,ie*(.93+.19*R),ie),g.updateMatrix(),y.setMatrixAt(M,g.matrix),m.copy(d).lerp(u,.48+.43*Math.sin(w)).multiplyScalar(.84+.16*R),y.setColorAt(M++,m)}}}for(const[v,b]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let y=0;y<4;y++){const M=v+n()*.65,k=b+n()*.65,w=e(M,k);for(let z=0;z<7;z++){const _=z*2.4+n()*.3,P=.42+n()*.48;for(let A=1;A<9;A++){const T=A/9,F=P*(.73*Math.sin(T*2.15)),D=P*T,R=I(M+Math.sin(_)*D,w+F,k+Math.cos(_)*D);for(const B of[-1,1])vn(t,R,_+B*.89,P*(.25*(1-T)+.07),P*(.043*(1-T)+.012),.035,o[(z+A)%3+1])}}}return c}function Or(t,e,n,o){const s=Se(182);for(const l of[-1,1])for(let r=0;r<4;r++){const p=[],c=l<0?2.3+r*.15:.9-r*.15;for(let f=0;f<=18;f++){const g=f/18,h=c+l*-.17*Math.sin(g*3),x=I(e+2.48*Math.cos(h)+.1*Math.sin(12*g+r),n+1.65+2.47*Math.sin(c)-g*(.93+r*.14),o+.79+.04*Math.cos(g*8));if(p.push(x),f%2===0){const d=O(f%4===0?"#96aa45":"#67934b");vn(t,x,l*.69+f*.42,.15+s()*.11,.065,-.12,d)}}j(t,new Ye(new He(p),18,.015,5,!1),O("#726d38"))}j(t,new Qa(.27,0),O("#506275"),e,n+4.01,o+.86).scale.set(.9,1.2,.25),j(t,new fo(.129),O("#ffd773",!0),e,n+4.01,o+.95).scale.set(.63,1.55,.4)}function Ra(t,e,n,o){const s=Se(850);for(let a=0;a<23;a++){const i=s()*6.28,l=Math.sqrt(s()),r=e+l*.83*Math.cos(i),p=o+l*.58*Math.sin(i),c=.08+s()*.13,f=new io(c,18,.2,5.98);f.rotateX(-Math.PI/2);const g=j(t,f,O(a%2?"#8ca846":"#609e58"),r,n+.016+a*65e-5,p);if(g.rotation.y=i,a%8===0){for(let h=0;h<9;h++)vn(t,I(r,n+.025,p),h*.698+s()*.1,c*.59,.031,c*.39,O(h%2?"#ffd6bc":"#e997a8"));ge(t,r,n+.054,p,.037,.035,.037,O("#ffcf78"),s)}}}function Hr(t,e,n){const o=Se(4219),s=["#897868","#ad9a7f","#807875"].map(i=>O(i)),a=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>O(i));for(let i=0;i<95;i++){const l=o()*27-16,r=o()<.5?-1:1,p=n(l)+r*(1.23+.32*o()),c=o()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const g=p+(o()-.5)*.37,h=l+(o()-.5)*.66,x=e(g,h);if(f%3===0){const d=.033+.071*o();ge(t,g,x+.008,h,d,d*.31,d*.64,s[i%3],o)}else vn(t,I(g,x+.021,h),c+(o()-.5)*2.4,.055+.076*o(),.012+.013*o(),.002,a[f%4])}}}function Zr(t,e,n,o){const s=Se(711),a=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>O(i));for(let i=0;i<11;i++){const l=i*.571+.09;for(let r=0;r<39;r++){const p=l+(s()-.5)*.45,c=.94+s()*.19,f=o.x+Math.cos(p)*o.rx*.97*c,g=o.z+Math.sin(p)*o.rz*c;if(Math.abs(f+1.42)<1&&g>2.1)continue;const h=e(f,g),x=.032+s()**2*.11;if(ge(t,f,h+.01,g,x,x*.34,x*.68,a[r%4],s),!(r%4||h-n>.21||h-n<-.19))for(let d=0;d<6;d++){const u=.19+s()*.32,m=(s()-.5)*.17,v=(s()-.5)*.17,b=new Ue(1,1,1,5),y=b.attributes.position,M=b.attributes.uv;for(let k=0;k<y.count;k++){const w=M.getY(k),z=(1-w*.97)*.011;y.setXYZ(k,m*w*w+(M.getX(k)*2-1)*z,u*w,v*w*w)}b.computeVertexNormals(),j(t,b,O(d%2?"#779349":"#adac65"),f,h,g)}}}}function Ea(t,e,n){const o=e.halfWidth*2,s=e.halfWidth-.02;for(let i=0;i<=e.steps;i++){const l=i*sn,{x:r,z:p}=Qt(e,0,l),c=j(t,new Ge(o+n()*.038,.11,.177,2,.013),O(["#ab5039","#bc6142","#bf6947","#a6533b"][i%4]),r,e.y,p);c.rotation.y=e.yaw+(n()-.5)*.011;for(const f of[-1,1]){const g=Qt(e,f*(e.halfWidth-.15),l);j(t,new Oe(.019,.019,.009,6),O("#67534c"),g.x,e.y+.06,g.z)}}for(const i of[-1,1])for(const l of[0,e.steps*sn]){const{x:r,z:p}=Qt(e,i*s,l);ye(t,I(r,-1.25,p),I(r,e.y+.28,p),.095,.097,O("#8c5237"));for(let c=0;c<3;c++){const f=j(t,new Je(.1,.014,5,11),O("#d9b988"),r,e.y+.1+.028*c,p);f.rotation.x=Math.PI/2}}const a=Qt(e,-s,.072);return I(a.x,e.y+.17,a.z)}function Yr(t,e){const n=I(0,.9,2.093),o=I(0,0,0);for(const h of[-1,1]){const x=j(t,new Je(.045,.01,7,16),O("#ab8350"),n.x,n.y,h*n.z);x.rotation.y=Math.PI/2}const s=new He([e.clone(),e.clone(),e.clone(),e.clone()]),a=24,i=7,l=.012,r=new Ye(new ci(e,e.clone().add(I(1,0,0))),a,l,i,!1),p=new ve(r,O("#dfbd88"));p.frustumCulled=!1;const c=new le,f=new le;function g(h,x){s.points[0].copy(h),n.z=x?-2.093:2.093,t.localToWorld(o.copy(n)),s.points[3].copy(o),s.points[1].lerpVectors(h,o,.28).y-=.14,s.points[2].lerpVectors(h,o,.65).y-=.16,s.updateArcLengths();const d=s.computeFrenetFrames(a,!1),u=r.attributes.position,m=r.attributes.normal;for(let v=0;v<=a;v++){s.getPointAt(v/a,c);for(let b=0;b<=i;b++){const y=b/i*Math.PI*2,M=v*(i+1)+b;f.copy(d.normals[v]).multiplyScalar(-Math.cos(y)).addScaledVector(d.binormals[v],Math.sin(y)),u.setXYZ(M,c.x+f.x*l,c.y+f.y*l,c.z+f.z*l),m.setXYZ(M,f.x,f.y,f.z)}}u.needsUpdate=!0,m.needsUpdate=!0}return g(e,!1),{rope:p,update:g}}function Qr(t,e,n){const o=new ae,s={value:0},a=Se(191),i=new Me({transparent:!0,depthWrite:!1,side:Ie,uniforms:{time:s},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),l=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,n-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,n-.04,1.13]]];for(let x=0;x<l.length;x++){const d=new He(l[x].map(y=>new le(...y))),u=new Ue(1,1,22,32),m=u.attributes.uv,v=u.attributes.position;for(let y=0;y<v.count;y++){const M=m.getX(y)-.5,k=m.getY(y),w=d.getPoint(k),z=[.76,.86,.46][x]*(.84+.24*k+.13*Math.sin(5.7*k+x));v.setXYZ(y,t+w.x+M*z,w.y+.052*Math.sin(M*7+k*3+x),e+w.z+.072*Math.sin(M*5.4+k*2))}const b=new ve(u,i);b.renderOrder=3,o.add(b)}const r=124,p=new Float32Array(r),c=new Float32Array(r),f=new Float32Array(r*3);for(let x=0;x<r;x++){const d=x%3!==0;f.set([t+(d?-.53:.34)+(a()-.5)*.37,n+.025,e+(d?1.26:1.13)+(a()-.5)*.12],x*3),p[x]=a(),c[x]=a()}const g=new Ne;g.setAttribute("position",new it(f,3)),g.setAttribute("phase",new it(p,1)),g.setAttribute("seed",new it(c,1));const h=new yo(g,new Me({uniforms:{time:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return h.renderOrder=4,o.add(h),{group:o,time:s}}const{smoothstep:jo}=q,ht=-1,zt=34,lo=15,ms=t=>Math.max(0,10.8-t),ko=t=>11.6-.83*(t-lo)+1.65*(Math.hypot(t-lo,3.7)-3.7)-.13*ms(t)**2,gs=t=>1.76+.024*(t-5)+.22*Math.cos((t-6)*.24),xn=t=>-.83+1.65*(t-lo)/Math.hypot(t-lo,3.7)+.26*ms(t),yt=(t,e,n)=>new le(ko(t)-n*Math.hypot(1,xn(t)),gs(t)+e,t),vs=10.8,jn=Math.atan2(xn(vs),1),Gn=yt(vs,0,0).add(new le(Math.cos(jn),0,-Math.sin(jn)).multiplyScalar(3.5));function Kr(t,e,n){const o=Math.abs(t-ko(e))/Math.hypot(1,xn(e)),s=(1-jo(o,1.9,4.5))*jo(e,ht-2,ht+1)*(1-jo(e,zt,zt+2))*jo(ct(t,e),1.18,1.52);return q.lerp(n,Math.max(n,gs(e)-.06),s)}function $r(t,e,n){return e>ht-n&&e<zt+n&&Math.abs(t-ko(e))/Math.hypot(1,xn(e))<1.84+n}function Fa(t,e,n=.36,o=ht,s=zt){const a=[],i=[],l=Math.ceil((s-o)/n);for(let p=0;p<=l;p++){const c=q.lerp(o,s,p/l);for(const f of[t,e])a.push(...f(c).toArray());if(p<l){const f=p*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const r=new Ne;return r.setAttribute("position",new pe(a,3)),r.setIndex(i),r.computeVertexNormals(),r}function Jr(t){const e=new Map,n=new Te({color:"#b6bcc1",roughness:.38,metalness:.67,side:Ie}),o=new Te({color:"#e3d9b7",roughness:.78,side:Ie}),s=new Te({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Ie}),a=new Te({color:"#454451",roughness:.79,side:Ie});a.onBeforeCompile=r=>{r.vertexShader=`varying vec3 roadLocal;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),r.fragmentShader=`varying vec3 roadLocal;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(r,p){e.has(p)||e.set(p,[]);const c=r.index?r.toNonIndexed():r;c.deleteAttribute("uv"),e.get(p).push(c),c!==r&&r.dispose()}const l=(r,p,c,f,g=ht,h=zt)=>i(Fa(x=>yt(x,c,r),x=>yt(x,c,p),.32,g,h),f);l(-1.84,1.84,.055,a);for(const r of[-1,1]){const p=r*1.56;l(p-.023,p+.023,.064,o);const c=r*1.73,f=r*.047,g=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let h=1;h<g.length;h++){const[x,d]=g[h-1],[u,m]=g[h];i(Fa(v=>yt(v,d,x),v=>yt(v,m,u)),n)}for(let h=ht+.4;h<zt;h+=1.1){const x=yt(h,.17,c+r*.043),d=new So(.066,.44,.06);if(d.translate(x.x,x.y,x.z),i(d,n),r>0&&Math.round((h-ht-.4)/1.1)%2===0){const u=new So(.09,.05,.035),m=yt(h,.36,c+r*.065);u.translate(m.x,m.y,m.z),i(u,s)}}}for(let r=ht+.2;r<zt-.9;r+=1.9)l(-.033,.033,.067,o,r,r+.87);for(const[r,p]of e){const c=fn(p);p.forEach(g=>g.dispose());const f=new ve(c,r);f.receiveShadow=!0,t.add(f)}}function el(t,e){const n=new ae;n.name="Greenwood exit",n.position.copy(Gn),n.rotation.y=jn,t.add(n);const o=fi(ka),s=new Te({color:8885393,roughness:.62,metalness:.48}),a=new Fe({map:o,alphaTest:.45,toneMapped:!1}),i=3.65,l=i*221/410,r=1.1,p=new ve(new Ue(i,l),a);p.name=`Exit ${ka.number} sign face`,p.position.y=r+l/2,n.add(p);const c=s.clone();c.map=o,c.alphaTest=.45,c.side=qn,c.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new ve(p.geometry,c);f.position.copy(p.position),f.position.z=-.038,n.add(f);for(const g of[-1.04,1.04]){const h=n.localToWorld(new le(g,0,-.1)),x=e(h.x,h.z)-n.position.y-.1,d=r+l*.51,u=new ve(new So(.082,d-x,.1),s);u.position.set(g,(x+d)/2,-.1),n.add(u)}}function tl(t){const e=[hi(t,new le),pi(t)],n=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),o=e.map((l,r)=>{l.body.scale.setScalar(.62);const p=new Set;l.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,p.add(f.material))});for(const f of p){const g=n.get(f.emissive?.getHex());g&&f.emissive.multiplyScalar(g)}const c=new ui;return c.arcLengthDivisions=768,c.getPoint=f=>yt(q.lerp(zt-1.8,ht+1.8,f),.062,r?-.68:.7),c}),s=9.8,a=Math.max(...o.map(l=>l.getLength()))/s+1.25;let i;return l=>{const r=i===void 0?0:q.clamp(l-i,0,.08);i=l,e.forEach((p,c)=>{const f=o[c],{body:g}=p,x=q.euclideanModulo(l+1.12-c*1.55,a)*s/f.getLength();if(g.visible=x<1,!g.visible)return;g.position.copy(f.getPointAt(x));const d=f.getTangentAt(x);g.rotation.set(-Math.asin(d.y),Math.atan2(d.x,d.z),0,"YXZ"),p.drive(r,s/.62,0,!1)})}}const Rt={bankHeight:Kr,clearRoad:$r,obscuresBend(t,e,n){if(Math.hypot(t-Gn.x,e-Gn.z)<2+1.6*n)return!0;const o=$e.z-1.43,s=(t-$e.x)/(ko(lo)-$e.x),a=q.lerp(o,lo,s);return s>0&&t<ko(e)-1.55&&Math.abs(e-a)<5.7*s+1.6*n},build(t,e){return Jr(t),el(t,e),tl(t)}};function ol(t,e){const n=document.createElement("canvas");n.width=n.height=192;const o=n.getContext("2d");o.translate(96,80),o.shadowColor=t,o.shadowBlur=20,o.fillStyle="#16132eee",o.strokeStyle=t,o.lineWidth=5,o.lineJoin=o.lineCap="round",o.beginPath(),o.arc(0,0,56,0,Math.PI*2),o.fill(),o.stroke(),o.shadowBlur=10,o.lineWidth=8,o.stroke(new Path2D("M-17 76L0 89L17 76")),o.scale(3.5,3.5),o.translate(-12,-12),o.lineWidth=1.85,o.stroke(new Path2D(e));const s=new no(n);return s.colorSpace=gt,s}function Ba(t,{x:e,z:n}){return t.find(({spot:o})=>Math.hypot(e-o.x,n-o.z)<=o.radius)}function nl(t,e,n,o){e.layers.enable(5);const a=new ae;a.visible=!1,t.add(a);const i=n.map(({spot:l,color:r,icon:p})=>{const c=new es(new ts({map:ol(r,p),depthWrite:!1,fog:!1}));return c.layers.set(5),c.renderOrder=5,c.position.set(l.x,l.y,l.z),a.add(c),c});return{hide(){a.visible=!1},update(l,r){const p=e.position;a.visible=!0,i.forEach((c,f)=>{const g=n[f],{spot:h}=g,x=Math.hypot(p.x-h.x,p.z-h.z),d=q.smoothstep(x,.4,1.1)*(1-q.smoothstep(x,11,17));if(c.visible=d>0,!c.visible)return;c.position.y=h.y+(o?0:.04*Math.sin(2.5*l+f)),c.material.opacity=d;const u=p.distanceTo(c.position);c.scale.setScalar(Math.min(1.18,u*(r===g?.15:.13)))})}}}const Go=[1,-16],Et=[[[[1,-17],[2,-17],[1,-17],[1,-18]],[[2,-17],[1,-17],[2,-17],[1,-18]],[[1,-17],[1,-16],[2,-17],[1,-18]]],[[[2,-19],[1,-20],[2,-21],[1,-22],[1,-21]],[[1,-19],[2,-19],[1,-20],[2,-21],[1,-21]],[[2,-19],[1,-19],[1,-20],[2,-21],[1,-21]]],[[[0,-22],[-1,-22],[-2,-22],[-2,-20],[-2,-21]],[[0,-21],[-1,-22],[-2,-22],[-2,-20],[-2,-21]],[[0,-21],[-1,-21],[-2,-20],[-2,-22],[-2,-21]]],[[[-2,-22],[-3,-22],[-3,-21],[-3,-23],[-3,-24],[-2,-24]],[[-3,-21],[-3,-20],[-3,-22],[-3,-23],[-3,-24],[-2,-24]],[[-2,-20],[-2,-22],[-3,-22],[-3,-23],[-3,-24],[-2,-24]]],[[[-1,-25],[-1,-26],[-1,-25],[-1,-27],[-1,-28],[0,-28]],[[-1,-25],[-1,-27],[-1,-26],[-1,-27],[-1,-28],[0,-28]],[[-1,-25],[-1,-26],[-1,-28],[-2,-28],[-1,-28],[0,-28]]],[[[1,-28],[2,-28],[3,-27],[3,-28],[4,-28],[4,-26],[3,-26]],[[1,-28],[2,-28],[3,-28],[3,-27],[4,-27],[4,-25],[3,-26]],[[1,-28],[2,-28],[3,-28],[4,-27],[4,-25],[4,-26],[3,-26]]],[[[3,-27],[3,-28],[4,-27],[4,-25],[4,-24],[5,-23],[5,-21]],[[3,-27],[4,-27],[4,-25],[3,-24],[4,-24],[5,-23],[5,-21]],[[4,-27],[4,-28],[4,-26],[4,-25],[4,-24],[5,-23],[5,-21]]],[[[4,-20],[3,-20],[3,-18],[3,-19],[4,-19],[4,-21],[3,-22]],[[4,-20],[5,-19],[4,-19],[3,-19],[3,-18],[3,-20],[3,-22]],[[5,-19],[4,-20],[3,-20],[3,-19],[4,-19],[4,-21],[3,-22]]],[[[4,-21],[3,-20],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[3,-20],[4,-21],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[4,-21],[4,-19],[3,-20],[4,-21],[3,-22],[3,-23],[2,-24],null]]];function oa(t){if(!t)return{x:2.9,z:-39.7};const[e,n]=t;return{x:(e+.5-Math.abs(n%2)*.5)*mn,z:(n+.5)*gn}}function Ln(t){return t?.[0]===3&&t[1]===-23?{x:7.12,z:-36.75}:oa(t)}function Wa(t,e){return!e||Math.abs(e[1]-t[1])>1}function al(t,e,n=Math.random){const o=Et[t].filter(s=>s!==e);return o[Math.floor(n()*o.length)]}const na=[{radius:.104,points:50},{radius:.287,points:25},{radius:.49,points:10}];function sl(t,e){return na.find(n=>Math.hypot(t,e)<=n.radius)?.points??0}const xs=[[.72,1.67,0],[.28,2.81,.61]],Ko=t=>xs.reduce((e,[n,o,s])=>e+n*Math.sin(o*t+s),0),Ua=t=>xs.reduce((e,[n,o,s])=>e-n*Math.cos(o*t+s)/o,0),il=1.12;function rl(t){const e=Math.max(0,t)/il%2;return 1-Math.abs(e-1)}const Po=.65,Vn=.07,bs=t=>t<Po-Vn?"low":t>Po+Vn?"high":"level";function ll(t,e){const n=.66-.29*t,o=.21*e*(1-.53*t),s=1.84*(t-Po),a=4*(.51-.21*t);return{duration:n,sample(i,l,r,p){return i.copy(l).lerp(r,p),i.x+=o*p*p,i.y+=p*(s+a*(1-p)),i}}}const Vo=2.6,ln=8,cl=t=>Math.max(0,Math.ceil(t*ln-1e-8)),aa=[{at:2.9,type:"rock"},{at:5.15,type:"root"},{at:7.08,type:"log"},{at:8.95,type:"spire"},{at:10.6,type:"root",span:1.04},{at:13.36,type:"rock"},{at:14.75,type:"log"},{at:16.37,type:"root",span:1.54},{at:19.72,type:"spire"},{at:21.46,type:"log"},{at:23.04,type:"root",span:1.8},{at:26.38,type:"rock"},{at:28.24,type:"spire"}],bn=29.78,fl={log:76,rock:99,spire:215},$o=t=>Math.max(0,560*t*(1.12-t)),ws=t=>500+Math.max(0,.45-t)*470,Ms=(t,e,n)=>Math.max(0,t+n*(e-560*n)),ys=aa.flatMap(({at:t,type:e,span:n=0})=>{if(e==="spire")return[-.65,-.37,0,.32,.55].map(s=>{const a=s+.46,i=a<0?$o(.48+a):Ms($o(.48),ws(.48),a);return{at:t+s,y:i+38}});const o=2+Math.round(n/.34);return Array.from({length:o+1},(s,a)=>{const i=-.34+(n+.68)*a/o;return{at:t+i,y:e==="root"?-99:$o(.56+i)+38}})});function hl(){let t=0,e=0,n=-1,o=0,s=!1,a=0,i=0,l=0,r=null,p=0;const c=ys.map(f=>({...f,taken:!1}));return{pearls:c,get time(){return t},get height(){return e},get score(){return i},get boostAge(){return r===null?-1:n},get bubbles(){return cl(this.breath)},get breath(){return 1-o/Vo},get pitch(){return n>=0?-.26*Math.cos(Math.PI*n/1.12):0},leap(){return n<0?(l=.2,!1):r!==null?!1:(r=e,p=ws(n),n=0,!0)},tick(f,g){!g&&e>=0&&(s=!1),l>0&&n<0&&e>=-30&&!g&&(n=0,r=null,l=0),l-=f,n>=0?(n+=f,e=r===null?$o(n):Ms(r,p,n),n>0&&e===0&&(n=-1)):g&&!s?e=Math.max(-147,e-430*f):e=Math.min(0,e+440*f),o=e<0?Math.min(Vo,o+f):0,o>=Vo-1e-9&&(o=Vo,s=!0),t+=f;for(const d of c)!d.taken&&Math.hypot((t-d.at)*360,e+42-d.y)<53&&(d.taken=!0,i++);const h=aa[a];if(!h)return t>=bn?"finish":null;const x=h.at+(h.span??0)+.185;if(t>x)a++;else if(t>h.at-.185){if(h.type==="root"){if(e>-112)return s?"air":"root"}else if(e<fl[h.type])return h.type}return null}}}const Yt=q.smoothstep,sa='<button type="button" data-action="leave">Leave</button>',Na='<svg aria-hidden="true" viewBox="0 0 18 24"><rect x="2" y="1" width="14" height="22" rx="7"/><path d="M9 6v4"/></svg> Click tiles <em></em><button type="button" data-action="replay">Show again</button>'+sa,St=.12,Jo=36,ja="<kbd>777</kbd> Auto play on · Press again to take over <em></em>"+sa;function pl(t,e,n,o,{top:s,bottom:a,side:i}){let l=1/0,r=-1/0,p=1/0,c=-1/0;for(const b of e){const{x:y,z:M}=oa(b),k=b?mn/2:1.62,w=b?gn/2:1.62;l=Math.min(l,y-k),r=Math.max(r,y+k),p=Math.min(p,M-w),c=Math.max(c,M+w)}const f=Math.tan(Jo*Math.PI/360),g=Math.tan(St+Math.atan(f*(1-2*s))),h=Math.tan(St+Math.atan(f*(2*a-1))),x=i?.365:.5,d=r-l+.74;p-=.47,c+=.33;const u=Math.max((c-p)/(g-h),d/(2*f*o*(i?.55:.92)*(Math.cos(St)-Math.sin(St)*h))),m=(c+p+u*(g+h))/2,v=u*Math.cos(St)+(m-(c+p)/2)*Math.sin(St);t.set((l+r)/2+(1-2*x)*v*f*o,n+u,m)}function ul({camera:t,scene:e,maze:n,route:o,ui:s,sound:a,record:i,place:l,reduced:r}){const{actor:p,pose:c}=di(mi()),f=o.terrace+.04,{tile:g,cat:h,well:x}=n.signal,d=new ve(new io(.48,32),new Fe({color:1052205,opacity:.53,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2;const u=new ae;u.add(p,d),u.traverse(V=>V.layers.enable(rn)),u.visible=!1,e.add(u);const m=new os,v=new Hn(new le(0,1,0),-f),b=new le,y=new le;let M,k,w,z,_,P,A,T;const F=[];let D,R,B,G;const Q=(V,X,te=0)=>{g.value.z=0,x.value=0,V?g.value.set(...V,X,te):x.value=X};let ie,xe,se,_e=!1,de=0,Be=0,re=0;function je(){const{clientWidth:V,clientHeight:X}=s.host||{};se={w:V,h:X,aspect:t.aspect};const te=s.trailLayout?.()??{top:.07,bottom:.24,side:!1};pl(b,xe,f,t.aspect,te)}function Xe(V){t.position.copy(y).lerp(b,V),t.rotation.set(-Math.PI*.5+St,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld()}function lt(V){const{x:X,z:te}=Ln(V);u.position.set(X,f,te),p.position.y=0,c(0)}function be(V=!1){A=M?Et[M-1][0].at(-1):Go,V||(k=al(M,k)),lt(A),w=0,P=-1,_=0,z="watch",F.length=0,xe=[A,...k],Q(A,.15),s.hint(_e?ja:Na),s.badge("Smush Says",M+1+" / "+Et.length,M/Et.length),Ve("Watch the floor"),je(),y.copy(!M||V?b:t.position),Xe(r?1:0)}function Ve(V,X=-1){const te=k.map((ne,K)=>'<i class="'+(K<w?"lit":X===K?"pulse":"")+'"></i>');s.caption("<small>"+V+'</small><div class="beats">'+te.join("")+"</div>")}function We(){ie=t.layers.mask,t.layers.set(rn),t.fov=Jo,n.overhead(1),_e=!1,de=0,Be=0,p.rotation.y=Math.PI,u.visible=!0,M=0,T=0,a.loadVoice(),h.value.set(0,0,0,0),be()}function et(){z==="found"?We():!_e&&["watch","repeat","step"].includes(z)&&be(!0)}function Y(V){const X=w?k[w-1]:A;if(!V){T++,_=0,z="miss",Q(X,1,-1),a.miss(),s.caption('<span class="miss">Lost the sequence</span> · Watch again');return}D=Ln(X),R=Ln(k[w]),B=Wa(X,k[w]),_=0,G=B?.47:.29,z="step",p.rotation.y=Math.atan2(R.x-D.x,R.z-D.z),Q(k[w],.82,B?1:0),a.note(w)}function L(V){if(V==="Digit7"||V==="Numpad7"){if(z==="found"||z==="reveal")return;de=Be>0?de+1:1,Be=.85,de===3&&(de=0,_e=!_e,re=.3,F.length=0,s.hint(_e?ja:Na));return}de=0}function W(V,X,te){if(_e||!te||z!=="repeat"&&z!=="step")return;const ne=z==="step"?w+1+F.length:w;if(ne>=k.length)return;m.setFromCamera({x:V,y:X},t);const K=m.ray.intersectPlane(v,new le);if(!K||!n.onFloor(K.x,K.z))return;const[De,Le]=ar(K.x,K.z),me=k[ne],fe=me?De===me[0]&&Le===me[1]:Math.hypot(K.x-2.9,K.z+39.7)<1.65;z==="step"?F.push(fe):Y(fe)}function N(){const V=r?1:Yt(_,.38,1.87);if(x.value=1.6*(1-V),u.visible=V<.09,t.fov=Jo+(64-Jo)*V,t.updateProjectionMatrix(),n.overhead(1-V),t.position.copy(b).lerp(new le(2.9,f+1.68,-39.7),V),t.quaternion.setFromEuler(new Bn(-Math.PI/2+St,0,0,"YXZ")).slerp(new Za().setFromEuler(new Bn(.31,-2.745,0,"YXZ")),V),_<1.77)return;z==="reveal"&&(z="found",i(1),a.meow(),s.badge("Smush Says",Et.length+" / "+Et.length,1),s.caption("<small>Smush</small>"+(T?"You took the scenic route. Did you bring fish?":"First try? Fine. You can pet me.")),s.hint('<button type="button" data-action="replay">Play again</button><button type="button" data-action="leave">Explore the rotunda</button>'));const X=_-1.77,te=Math.pow(Math.max(0,Math.cos((X-.39)*2.5)),75);h.value.set(Yt(X,0,.41)+.075*Math.sin(X*3),1.15-2*Yt(X,.13,.62),te,X<1.48?Math.abs(Math.sin(X*10)):0)}function H(V){if(_+=V,Be-=V,z==="found"||z==="reveal")return N();if((se.aspect!==t.aspect||se.w!==s.host?.clientWidth||se.h!==s.host?.clientHeight)&&(je(),Xe(1),y.copy(b)),z==="repeat"&&_e){re-=V,re<=0&&Y(!0);return}if(z==="watch"){_-V<.63&&Xe(r?1:Yt(_,0,.63));const X=.69-M*.033,te=(_-.84)/X,ne=Math.floor(te);if(ne<0)return;if(ne>=k.length){z="repeat",re=.35,Q(A,.22),Ve("Your turn · Click in order");return}ne!==P&&(P=ne,a.note(ne),Ve("Watch the floor",ne));const K=te-ne;Q(k[ne],.86*(1-Yt(K,.52,.95)),Wa(ne?k[ne-1]:A,k[ne])?1:0)}else if(z==="step"){const X=Math.min(1,_/G),te=Yt(X,0,1);if(u.position.set(q.lerp(D.x,R.x,te),f,q.lerp(D.z,R.z,te)),p.position.y=Math.sin(X*Math.PI)*(B?.92:.1),c(Math.sin(X*Math.PI*(B?1:2)),B?.46*Math.sin(X*Math.PI):0),X<1)return;w++,w<k.length?(z="repeat",re=.08,Ve("Keep going"),Q(k[w-1],.23),F.length&&Y(F.shift())):(_=0,M++,z=M===Et.length?"reveal":"saved",z==="reveal"?(_e=!1,t.layers.mask=ie,s.clearTrailLayout?.(),a.win(),s.caption(),s.hint(sa)):(a.note(6),s.caption("<b>✓</b> Saved")))}else(z==="saved"&&_>.54||z==="miss"&&_>.88)&&be()}return{start:We,key:L,point:W,update:H,replay:et,spot:{...oa(Go),y:f+1.16,radius:1.95},idle:V=>Q(Go,.18+.1*Math.sin(V*2)),stop(){t.layers.mask=ie,s.clearTrailLayout?.(),n.overhead(0),u.visible=!1,Q(Go,0),h.value.set(0,0,0,0),z==="found"&&l(2.9,-39.7,-2.745,.31)}}}function dl(t){if(!t)return;const e=t.createGain(),n=t.createGain();e.connect(t.destination),n.connect(t.destination),n.gain.value=1.6;const o=on(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e),s=on(t,new URL("/gs-not-so-tiny-game/assets/leaf-air-pop-D7W4M3qU.ogg",import.meta.url),n);return{dive(){o.stop(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(.24,t.currentTime),o.play(.12,1,{offset:.07})},pop(a){const i=2**((ln-1-a)/12);s.stop(),s.play(.08,i,{offset:.03,duration:.23})},surface(){e.gain.setTargetAtTime(0,t.currentTime,.035)},stop(){o.stop(),s.stop()}}}const Ga=`
  varying vec2 screen;
  void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function ml(t,e,n){const o=Se(472),s={value:0},a={value:0},i={value:0},l={value:new ze},r=j(t,new Ue(2,2),new Me({uniforms:{panorama:{value:e},span:l,time:a,scroll:i,twilight:s},depthWrite:!1,vertexShader:Ga,fragmentShader:`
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
    }`}));r.frustumCulled=!1,r.renderOrder=-100;const p=rs().children[0],c=j(t,new Ue(2,2),new Me({uniforms:{span:l},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),0,0,-3.65);c.frustumCulled=!1,c.renderOrder=-2;const f=[];for(const[h,x,d,u]of[[-18,2.47,9986715,.058],[-13,2.04,5455738,.11],[-8,1.53,1975885,.19]]){const m=new Ue(1,1);m.translate(0,.5,0);const v=new Fe({map:p.material.map,alphaTest:.24,color:8558014});v.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb=diffuseColor.rgb*.38+vec3(${new J(d).toArray().join(",")})*(1.-.38*vMapUv.y);`)},v.customProgramCacheKey=()=>String(d);const b=new vt(m,v,120),y=new Dt;for(let M=0;M<120;M++){const k=M*.28,z=x*(.75+.23*Math.sin(k*.9+h)+.13*Math.cos(k*1.7+h))*(.81+.32*o());y.scale.set(z*(.52+.23*o()),z,1),y.position.set(k+o()*.21,-.14,h+o()*.49),y.rotation.z=(o()-.5)*.15,y.updateMatrix(),b.setMatrixAt(M,y.matrix)}for(let M=-1;M<=1;M++){const k=M?b.clone():b;t.add(k),f.push({trees:k,offset:M*33.6,speed:u})}}const g=new ta({uniforms:{tDiffuse:{value:null},span:l,time:a,scroll:i},vertexShader:Ga,fragmentShader:`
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
    }`});return Object.assign(g.uniforms,{span:l,time:a,scroll:i}),{water:g,update(h,x,d,u,m){s.value=q.smoothstep(m,3,bn),l.value.set(d,u),a.value=h*(n?.4:1),i.value=x;for(const{trees:v,offset:b,speed:y}of f)v.position.x=b-x*y%33.6}}}const rt=(t,e=.78)=>Kn(new Te({color:t,roughness:e,side:Ie}),t,!1,!0),Co=rt("#737982"),co=rt("#88472f",.56),po=rt("#6d9047"),en=rt("#4b292a"),gl=rt("#D58B4F"),Tt=rt("#74ac37"),cn=rt("#35723b"),Ss=rt("#ce80bb"),vl=rt("#1a7474"),Va=rt("#092938"),Rn=new Fe({color:new J(2.6,1.42,.32),side:Ie});function Nt(t,e,n,o=co){const s=new He(e),a=e.length*4,i=24,l=new Ye(s,a,1,i,!1),r=l.attributes.position;for(let p=0;p<=a;p++){const c=p/a*(n.length-1),f=Math.min(n.length-2,Math.floor(c)),g=s.getPointAt(p/a),h=q.lerp(n[f],n[f+1],c-f);for(let x=0;x<=i;x++){const d=x*2*Math.PI/i,u=p*(i+1)+x,m=h*(1+.075*Math.sin(d*9+c*.93)+.046*Math.sin(d*3-c)),v=I().fromBufferAttribute(r,u).sub(g).multiplyScalar(m).add(g);r.setXYZ(u,v.x,v.y,v.z)}}l.computeVertexNormals(),j(t,l,o)}function _t(t,e,n,o,s,a,i){const l=[],r=[];for(let p=0;p<12;p++){const c=p*2.4,f=s*(.52+.57*i()),g=f*.105,h=Math.cos(c)*s*.86;for(let x=0;x<=5;x++){const d=x/5,u=l.length/3,m=e+h*d**1.5,v=n+f*d-.58*Math.abs(h)*d*d,b=o+Math.sin(c)*s*d*.58,y=g*Math.sin(.07+d*3.07);if(l.push(m-y,v,b,m,v+.45*y,b+.57*y,m+y,v,b),x)for(let M=u;M<u+2;M++)r.push(M-3,M-2,M,M,M-2,M+1)}}j(t,dt(l,r),a)}function ia(t,e,n,o,s){_t(t,e,n,o,.28,cn,s);for(let a=-1;a<=1;a++){const i=.3+.26*s(),l=a*.15;ye(t,I(e,n,o),I(e+l,n+i,o),.011,.005,Tt);for(let r=0;r<9;r++){const p=.047-.003*r,c=.53+r*.06;ge(t,e+l*c+.026*Math.cos(r*2.7),n+c*i,o+.03*Math.sin(r*2.7),p,p*1.2,p,Ss,s)}}}function ks(t,e){const n=.82+e()*.09;for(const s of[-1,1]){const a=s*.31,i=s<0?.22+e()*.11:.39+e()*.14,l=ge(t,a,-1.48,-.18,.58,1.97,.62,Co,e);l.rotation.set(-.06,e()*.65,.27*s),mt(l,e(),e(),i*.8,e())}const o=ge(t,.04,n-.78,.17,.63,.87,.61,Co,e);mt(o,e(),e(),.65,e()),o.rotation.set(-.08,.3,.23);for(let s=0;s<9;s++){const a=e()*.61-.41;ge(t,a,n-.1+a*.41,.07+e()*.3,.17,.082,.24,po,e)}_t(t,-.17,n-.15,.16,.31,Tt,e)}const xl=new Fe({color:new J(.46,2.7,2.25),side:Ie});function bl(t,e){ks(t,e);const n=ge(t,0,.7,-.16,.66,1.47,.67,Co,e);mt(n,e(),e(),.31,e()),n.rotation.set(-.04,.18,.07);const o=ge(t,.45,.45,-.07,.47,.92,.6,Co,e);mt(o,e(),e(),.48,e()),o.rotation.set(.1,.32,-.19),_t(t,.57,1.12,.14,.41,Tt,e);for(let s=0;s<8;s++){const a=e()*.6-.4;ge(t,a,1.97+.13*a,.03+e()*.17,.21,.1,.26,po,e)}_t(t,-.19,1.96,.11,.25,Tt,e);for(const s of[.84,1.12]){const a=dt([-.25,0,0,0,.17,0,.25,0,0,.25,-.11,0,0,.05,0,-.25,-.11,0],[0,1,4,0,4,5,1,2,3,1,3,4]);j(t,a,xl,0,s,.89)}}function Ps(t,e){const n=.22+e()*.38;Nt(t,[I(1,10,0),I(1,5,0),I(n,3,0),I(-.12,1.54,0),I(.04,.7,0),I(.14,-.31,0)],[1.34,1,.55,.51,.45,.06]);for(const o of[-1,1]){Nt(t,[I(.04,1.48,.1),I(o*.36,.89,.21),I(o*.64,.48,.22),I(o*.58,-.02,.25),I(o*.3,-.4,.26)],[.32,.24,.136,.086,.012]),Nt(t,[I(.29,2.76,0),I(o*.72,3.25,0),I(o*1.24,3.94,.1),I(o*2.5,4.36,.08)],[.39,.3,.14,.018]);for(let s=0;s<4;s++){const a=o*(.4+e()*.48),i=1.01+.44*e(),l=new He([I(o*.22,i+.66,.33),I(a,i,.48),I(a+.08,i-.35,.46),I(a,i-.78,.44)]);j(t,new Ye(l,18,.01,5,!1),cn);for(let r=1;r<=9;r++){const p=l.getPointAt(r/9);ge(t,p.x+(r%2?.042:-.042),p.y-.044,p.z,.043,.099,.025,r%3?cn:Tt,e).rotation.set(.12,0,r%2?.65:-.65)}}for(let s=0;s<15;s++){const a=oo(t,o*(1.14+e()*.7),3.83+.085*s,1.22+1.17*e(),.52+e()*.47,.4+e()*.43,.16,"#b1df72");a.rotation.x=.21+e()*.49,a.position.x=o*(.3+e()*.56)}}for(let o=0;o<8;o++){const s=o*.72;ge(t,.57*Math.cos(s),1.04+.32*e(),.47*Math.sin(s),.28,.17,.16,po,e)}ia(t,.23,1.21,.55,e)}function wl(t,e,n){for(const s of[0,n]){const a=new ae;Ps(a,e),a.scale.set(s===0?1:-1,.92+.14*e(),1),a.position.x=s,t.add(a)}const o=s=>Math.sin(s/n*Math.PI);for(const s of[-1,1]){const a=[],i=[];for(let l=0;l<=12;l++){const r=n*l/12,p=Math.sin(r*2.9)*s;a.push(I(r,.14+.62*(1-o(r))**3+.105*p,.06+s*.21*Math.cos(r*2.9))),i.push(.27+.11*Math.cos(r*1.9+s)**2)}Nt(t,a,i,s===1?co:en)}for(let s=.43;s<n-.25;s+=.31+e()*.13){const a=.46+.53*(1-o(s))**3+.09*e();ge(t,s,a,.12,.38,.15,.34,po,e),e()<.22?ia(t,s,a+.07,.23,e):_t(t,s,a+.07,.2,.18+e()*.33,Tt,e);const i=e()-.5;Nt(t,[I(s,a,.22),I(s+i*.48,.18,.41),I(s+i*.76,-.04,.37),I(s+i,-.19-e()*.22,.29)],[.105,.091,.047,.006],co)}}function Ml(t,e){const n=new ae;t.add(n),n.rotation.set(-.035,-.61,.18),Nt(n,[I(0,0,-1.63),I(-.04,.012,-.65),I(.024,.01,.3),I(0,0,.62)],[.59,.56,.555,.51]);for(let o=0;o<23;o++){const s=o*2.399,a=Math.cos(s),i=Math.sin(s);Nt(n,[I(a*.55,i*.55,-1.61),I(a*.53-.05,i*.52,-.43),I(a*.51+.06,i*.51,.37),I(a*.48,i*.48,.61)],[.045,.07,.049,.026],o%4?co:en)}j(n,new io(.53,48),en,0,0,.623),j(n,new io(.47,48),gl,0,0,.635);for(let o=0;o<7;o++){const s=j(n,new Je(.051+o*.059,.009,5,42),en,.028,0,.642);s.scale.y=.87+e()*.19}ye(n,I(0,.39,0),I(-.24,.78,.02),.13,.069,co);for(let o=0;o<9;o++)ge(t,.11+e()*.64,.47,-.17,.23,.13,.29,po,e);_t(t,.26,.52,-.07,.21,Tt,e)}function yl(t,e,n){const o=new ae;for(let a=0;a<54;a++){const i=a*.48,l=n===0?.02+.158*Math.sin(i*1.78)+.09*Math.cos(i*2.6):n===1?-2.87:-3.38,r=.27+.4*e();ge(o,i,l-.36,e()*.45,.45+r,.4+r*.64,.49,n===2?Va:Co,e),n===0?(ge(o,i,l+.085,.42,r+.18,.18,.29,po,e),a%4===0?ia(o,i,l+.17,.48,e):_t(o,i,l+.22,.39,.13+e()*.36,a%2?Tt:cn,e)):_t(o,i,l+.08,.38,.34+e()*.55,n===1?vl:Va,e)}const s=t(o);if(!n)for(const a of s.children){const i=a.geometry.attributes.position;for(let l=0;l<i.count;l++)i.setY(l,Math.max(-.041,i.getY(l)))}return s}function Sl(){const t=new ae;for(const n of[0,2.7])ye(t,I(n,-3.7,0),I(n,3.1,0),.047,.039,co),j(t,new fo(.11),Rn,n,3.1,0).scale.y=1.55;const e=new He([I(0,3,0),I(1.35,2.74,0),I(2.7,3,0)]);j(t,new Ye(e,24,.012,6,!1),Rn);for(let n=0;n<9;n++){const o=e.getPointAt(n/9),s=e.getPointAt((n+1)/9);j(t,dt([...o.toArray(),...s.toArray(),o.x+.13,o.y-.37,.05],[0,1,2]),n%2?Ss:Rn)}return t}function kl(t,e){const n=[],o=[],s=[];for(const[c,f]of[[-.24,.008],[-.17,.065],[-.07,.079],[.08,.052],[.185,.018],[.28,.085]]){const g=n.length/3;for(let h=0;h<10;h++){const x=h*.2*Math.PI,d=Math.sin(x);if(n.push(c,d*f,Math.cos(x)*f*(c>.2?.12:.6)),s.push(...new J(1524327).lerp(new J(7256490),.53-d*.46).toArray()),g){const u=g+h,m=g+(h+1)%10;o.push(u-10,m-10,u,m-10,m,u)}}}const a=dt(n,o);a.setAttribute("color",new pe(s,3));const i=new Te({vertexColors:!0,roughness:.33,metalness:.38,side:Ie}),l=new vt(a,i,7),r=new Dt,p=Array.from({length:l.count},(c,f)=>[f*.38,e()*.43,e()*.37+.63]);return t.add(l),l.frustumCulled=!1,(c,f,g)=>{const h=g+5,x=g*.5+1-(c*.47+f*.57)%h;p.forEach(([d,u,m],v)=>{const b=f*2.2-v*.85;r.rotation.set(0,.41*Math.sin(5*b),.125*Math.cos(b)),r.scale.setScalar(m),r.position.set(x+d,-1.96+u+.105*Math.sin(b),-2.1-.11*v),r.updateMatrix(),l.setMatrixAt(v,r.matrix)}),l.instanceMatrix.needsUpdate=!0}}function Pl(t,e){const n=Se(817),o=[];for(const[l,r,p]of[[0,.32,-4.5],[1,.65,-3],[2,1.18,2.8]]){const c=yl(e,n,l);for(let f=-1;f<=1;f++){const g=f?c.clone():c;t.add(g),g.position.z=p,o.push({group:g,offset:f*25.92,rate:r})}}const s=aa.map(({type:l,at:r,span:p=0})=>{const c=new ae;return p?wl(c,n,p*3.6):{root:Ps,log:Ml,rock:ks,spire:bl}[l](c,n),{at:r,span:p,group:e(c)}}),a=e(Sl());s.push({at:bn,group:a});for(const{group:l}of s)t.add(l),l.position.z=-1.3;const i=kl(t,n);return(l,r,p,c,f)=>{i(l,f,c);for(const{group:g,offset:h,rate:x}of o)g.position.x=h-l*x%25.92;for(const{at:g,group:h,span:x=0}of s)h.position.x=r+g*p-l-(h===a?1.35:0),x&&(h.scale.x=p/3.6),h.visible=h.position.x<c/2+3&&h.position.x+x*p>-c/2-3,h.visible&&h!==a&&(h.position.y=.023*Math.sin(3.4*f+g))}}function Cl(t){const e=ys.length,n=new Ue(1.14,1.14),o=new gi(new Float32Array(e),1);n.setAttribute("fade",o);const s=new Me({transparent:!0,depthWrite:!1,blending:ut,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),a=new vt(n,s,e),i=new Vt;a.frustumCulled=!1,t.add(a);const l=new Map;return(r,p,c,f,g)=>{r.time||l.clear(),s.uniforms.time.value=p;let h=0;for(const x of r.pearls){const d=c+(x.at-r.time)*f;if(Math.abs(d)>g/2+.8)continue;x.taken&&!l.has(x)&&l.set(x,p);const u=x.taken?.001+(p-l.get(x))*3.2:0;u>=1||(o.setX(h,u),a.setMatrixAt(h++,i.makeTranslation(d,x.y/100+.038*Math.sin(4*p+x.at),1)))}o.needsUpdate=a.instanceMatrix.needsUpdate=!0,a.count=h}}function zl(t,e){const n=Se(209),o=224,s=new Ne,a=new it(new Float32Array(o*3),3),i=new it(new Float32Array(o),1);s.setAttribute("position",a),s.setAttribute("size",i);const l=new Me({transparent:!0,depthWrite:!1,blending:ut,vertexShader:`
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
      }`}),r=new yo(s,l);r.frustumCulled=!1,t.add(r);const p=Array.from({length:158},()=>[n(),n(),n()]);let c=[];return{reset(){c=[]},splash(f=0){if(!e)for(let g=0;g<24;g++)c.push({height:f,x:n()*1.54-.77,vx:4.6*(n()-.68),vy:f?n()*1.5-.6:.75+n()*2.9,age:0})},update(f,g,h,x,d,u,m,v){let b=0;function y(M,k,w,z){b!==o&&(a.setXYZ(b,M,k,w),i.setX(b++,z*v))}for(const[M,k,w]of p){const z=q.euclideanModulo(M-g*(.1+.45*w)/h,1),_=u?(k+.29*f)%1*6-1:k*6.5-2.92+.18*Math.sin(M*49+f*1.1);y((z-.5)*h,_,u?1:-2,(_>0?10:6)*(.38+w)*(.82+.24*Math.sin(5*f+50*w)))}if(d<.01)for(let M=0;M<18;M++){const k=(M/18+f*1.67)%1,w=d<-.2?d+.24+k*.85+.12*Math.sin(M*31):.025+.137*Math.sin(Math.PI*k)*Math.cos(M*2.43);y(x-.62-1.87*k,w,1,(1-k)*10)}for(const M of c)M.age+=m,y(x+M.x+M.age*M.vx,M.height+M.age*(M.vy-4.5*M.age),1,14*(1-M.age));c=c.filter(M=>M.age<.81),a.needsUpdate=i.needsUpdate=!0,s.setDrawRange(0,b)}}}function Tl({environment:t,panorama:e,bake:n,rider:o,reduced:s}){const a=new Xn,i=new Ja(-7,7,4.4,-3.6,.1,42);i.position.z=8,a.environment=t,a.environmentIntensity=.78;const l=ml(a,e,s),r=new an(16765081,3.1),p=new an(11987199,3.8);r.position.set(4,5,1),p.position.set(-2,3,-4),a.add(r,p,new ns(16768508,4506863,1.03));const c=Pl(a,n),f=Cl(a),g=zl(a,s);let h=0;function x(d,u,m,v,b,y,M){if(!(y>0&&Number.isFinite(y)))return;const k=Math.max(9,8*y),w=k/y;(k!==h||i.top!==w*.55)&&(h=k,i.left=-k/2,i.right=k/2,i.top=w*.55,i.bottom=-w*.45,i.updateProjectionMatrix());const z=-.265*k,_=q.clamp(k*.26,3.1,4.2),P=d.time*_;l.update(u,P,k,w,d.time),c(P,z,_,k,u),f(d,u,z,_,k);const A=d.height/100,T=m==="lost",F=m==="finish",D=s?0:.036*Math.sin(4.9*u);o.root.position.set(z,A+.087+D,.05),o.root.rotation.z=s?0:T?-.36*Math.min(1,v*3):A>0?-d.pitch:D*1.5;const R=T?1:A>0?Math.abs(d.pitch)*3.65:A<-.1?.68:0;o.pose(u,R,s||T||F?-1:d.boostAge),g.update(u,P,k,z,A,F,b,M/w/85)}return{draw:x,mount(){a.add(o.root)},reset:g.reset,splash:g.splash,render(d){const[u,m]=d.passes,v=u.scene,b=u.camera,{strength:y,threshold:M}=m;u.scene=a,u.camera=i,m.strength=.48,m.threshold=.83,d.insertPass(l.water,1);try{d.render()}finally{d.removePass(l.water),u.scene=v,u.camera=b,m.strength=y,m.threshold=M}}}}const Xo=new zo({color:3560038,roughness:.61,metalness:.08,clearcoat:.17,clearcoatRoughness:.42,sheen:.7,sheenColor:7386542,sheenRoughness:.69}),En=new Te({color:15116645,metalness:.25,roughness:.46}),_l=new Fe({color:16775642}),Dl=new zo({color:1052438,roughness:.13,clearcoat:1}),Al=new zo({color:13107189,roughness:.08,metalness:.55,clearcoat:1}),Xa=new qt(1,32,22),Cs=new qt(1,12,9);function Ft(t,e,n,o,s,a,i,l,r=Cs){const p=j(t,r,e,n,o,s);return p.scale.set(a,i,l),p}function Il(t){const o=I(0,1,0),s=new ae,a=new ae,i=[];s.name="Smush · river spider",s.rotation.y=-2.2,s.scale.setScalar(3.56),vi((w,z,_,P,A)=>{w<0?Ft(a,Xo,0,z+.011,w-.008,_*1.31,P*1.3,A*1.12,Xa):Ft(a,Xo,0,z,w,_*1.07,P,A*.93,Xa)},(w,z,_,P)=>{const A=P.clone().applyAxisAngle(o,-2.2).multiplyScalar(3.0616),T=A.x/1.15,F=Bt(T,1).z-.07*T*T,D=.91*Math.tanh(1.25*(A.z-.07*T*T)/F),R=Bt(T,D).divideScalar(3.56).applyAxisAngle(o,2.2);_.copy(R).multiplyScalar(.88),_.y=R.y+.018,z.lerp(_,.11);const B=o.clone().cross(z).normalize();i.push({hip:w,knee:z,ankle:_,toe:R,hinge:B})});for(const w of[-1,1]){Ft(a,Dl,w*.017,.079,-.091,.013,.014,.011),Ft(a,_l,w*.017+.003,.085,-.101,.0034,.0034,.002),Ft(a,En,w*.031,.06,-.08,.008,.004,.006);for(let z=0;z<3;z++)Ft(a,En,w*.028,.106,.025+.016*z,.005,.003,.011).rotation.set(-.14,w*.52,-w*.57)}const l=t(a);s.add(l);function r(w,z){const _=new vt(w,z,8);return _.instanceMatrix.setUsage(xi),s.add(_),_}const p=I(),c=new Dt;function f(w,z,_=Xo,P=0,A=1){const T=new Oe(z,w,A-P,12).translate(0,(P+A)/2,0),F=r(T,_);return(D,R,B)=>{p.subVectors(B,R),c.scale.y=p.length(),c.position.copy(R),c.quaternion.setFromUnitVectors(o,p.normalize()),c.updateMatrix(),F.setMatrixAt(D,c.matrix),D===7&&(F.instanceMatrix.needsUpdate=!0)}}const g=f(.009,.007),h=f(.007,.0045),x=f(.0045,.0026),d=f(.0071,.00687,En,.08,.145),u=r(Cs,Xo),m=new Vt,v=I(),b=I(),y=I(),M=I();function k(w,z,_){l.position.y=.017+.003*Math.sin(4*w)-.021*z,l.rotation.x=.035*Math.sin(w*3)-.14*z;for(const[P,{hip:A,knee:T,ankle:F,toe:D,hinge:R}]of i.entries())v.copy(A).applyQuaternion(l.quaternion).add(l.position),b.copy(T),b.y+=.004+.003*Math.sin(4*w+P*1.5)-.019*z,b.x*=1+.08*z,y.copy(F),M.copy(D),_&&(M.sub(F).applyAxisAngle(R,1.84*_),y.sub(b).applyAxisAngle(R,1.07*_),b.sub(v).applyAxisAngle(R,-.28*_).add(v),y.add(b),M.add(y)),g(P,v,b),h(P,b,y),d(P,b,y),x(P,y,M),u.setMatrixAt(P,m.makeScale(.0075,.0075,.0075).setPosition(b));u.instanceMatrix.needsUpdate=!0}return{spider:s,pose:k}}function Bt(t,e){const n=.79*Math.pow(Math.max(0,1-t*t),.8)*(1-.22*t),o=.15*t*t+.05*t**5+.1*e*e*(1-t*t);return I(1.15*t,o+.009*e*Math.sin(18*t),e*n+.07*t*t)}function Ll(t){const e=new ae,n=[],o=[],s=[],a=new Te({color:12773233,roughness:.48}),i=new Te({vertexColors:!0,side:Ie,roughness:.61}),l=new J(1464103),r=new J(9030441);for(let f=0;f<=64;f++)for(let g=0;g<=24;g++){const h=f/32-1,x=g/12-1,d=f*25+g,u=Bt(h,x);n.push(...u.toArray());const m=.25+.25*Math.abs(x)+.23*h*h+.18*Math.sin(19*h-4*Math.abs(x)),v=1-.79*Math.exp(-4*u.x**2-6*u.z**2);s.push(...l.clone().lerp(r,m).multiplyScalar(v).toArray()),f&&g&&o.push(d-26,d-25,d,d-26,d,d-1)}const p=dt(n,o);p.setAttribute("color",new pe(s,3)),j(e,p,i);function c(f,g){const h=new He(f);j(e,new Ye(h,f.length*2,g,5,!1),a)}c([I(-1.38,.26,-.015),I(-1.24,.153,.02),...Array.from({length:17},(f,g)=>Bt(g/8-1,0))],.018);for(const f of[-1,1]){c(Array.from({length:33},(g,h)=>Bt(h/16-1,f)),.009);for(let g=0;g<9;g++){const h=-.9+.194*g;c(Array.from({length:7},(x,d)=>Bt(h+.27*(1-h*.35)*(d/6)**1.4,f*d/6)),.005)}}for(const[f,g,h]of[[-.74,.34,.053],[-.66,.53,.026],[.56,.73,.04],[.63,.74,.019],[.76,-.64,.029]]){const x=Bt(f,g);Ft(e,Al,x.x,x.y+h*.52,x.z,h,h*.76,h)}return t(e)}function Rl(t){const e=new ae,n=new ae,{spider:o,pose:s}=Il(t),a=.29;o.position.y=-a,n.add(o),e.add(Ll(t),n),e.rotation.x=.335;function i(l,r,p=-1){const c=q.clamp(p/.68,0,1),f=q.smoothstep(c,0,.3)*q.smoothstep(1-c,0,.3);n.position.y=a+.44*4*c*(1-c),n.rotation.z=-2*Math.PI*q.smoothstep(c,.05,.95);const g=Math.max(0,1-Math.abs(p-.7)/.12);s(l,Math.max(r,.91*g),f)}return i(0,0),{root:e,pose:i}}function El({scene:t,camera:e,canvas:n,panorama:o,bake:s,ui:a,sound:i,getAudio:l,record:r,reduced:p}){const c=Rl(s),f=new ae;t.add(f),f.add(c.root),f.rotation.y=.65,f.scale.setScalar(.41);const g={x:-5.49,y:.67,z:5.38,radius:2.45};function h(P){f.position.set(g.x,-.18+Math.sin(P*2)*.024,g.z+.048*Math.cos(P*1.2)),f.rotation.z=Math.sin(P*1.9)*.06,c.pose(P,0)}h(0);const x="<span><kbd>Space</kbd> Jump · Tap again in midair</span> <em></em> <span>Hold <kbd>S</kbd> or <kbd>↓</kbd> Dive<span> · Release for air</span></span> <em></em> <span><kbd>R</kbd> Restart</span> <span><kbd>Esc</kbd> Leave</span>";let d,u,m,v,b,y,M,k;function w(){d??=Tl({environment:t.environment,panorama:o,bake:s,rider:c,reduced:p}),d.mount(),u??=dl(l()),u?.stop(),m=hl(),v="ready",b=y=k=0,M=!1,a.hint(x),a.caption("<small>Collect the fireflies</small>Double jump over tall rocks. Dive under roots."),d.reset(),_(0,new Set)}function z(P){if(P==="KeyR")return w();v==="run"&&["KeyW","Space","ArrowUp"].includes(P)&&m.leap()&&(d.splash(m.height/100),i.tone(415,1040,.042,.28,0,"triangle"))}function _(P,A){if(b+=P,y+=P,v==="ready"&&b>1.26&&(v="run",a.caption(),i.note(2)),v==="run"){M=A.has("KeyS")||A.has("ArrowDown");const T=m.height,F=m.bubbles,D=m.tick(P,M);m.bubbles<F&&u?.pop(m.bubbles),m.score!==k&&(k=m.score,m.height>=0&&i.note(2+(k-1)%3)),T===0&&m.height>0&&i.tone(260,650,.043,.29,0,"triangle"),T<0!=m.height<0?(d.splash(),m.height<0?u?.dive():u?.surface()):T>0&&m.height===0&&(d.splash(),i.tone(170,440,.055,.21),i.tone(550,830,.024,.13,.065)),D&&(b=0,v=D==="finish"?"finish":"lost",d.splash(),v==="finish"?(i.win(),r(k,m.pearls.length),a.caption("<small>"+k+" / "+m.pearls.length+" fireflies</small>"+(k===m.pearls.length?"A perfect run!":"Made it downstream!"))):(u?.surface(),i.miss(),D==="air"?a.caption("Out of air! Dive a little later."):D==="root"?a.caption(M?"Dive a little earlier.":"Hold <b>S</b> until the last root passes."):D==="spire"?a.caption("Tap <b>Space</b> again in midair to clear the tall rock."):a.caption("Jump just before the "+(D==="rock"?"rocks":"log"))),a.hint("<kbd>R</kbd> Restart <em></em> <kbd>Esc</kbd> Back to shore"))}a.air(v==="run"?m.bubbles:null),a.badge("Leaf of Faith","✦ "+k+" / "+m.pearls.length,m.time/bn),d.draw(m,y,v,b,P,e.aspect,n.height)}return{idle:h,start:w,key:z,update:_,spot:g,point(P,A,T){T&&((v==="finish"||v==="lost")&&b>.34?w():z("Space"))},render(P){d.render(P)},stop(){u?.stop(),c.root.position.set(0,0,0),c.root.rotation.z=0,f.add(c.root)}}}const qa="#100e21",Fl={low:"#ffca70",level:"#79ffe1",high:"#ff8875"};function Bl(t,e,n,o){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","ag-dart-guide"),s.setAttribute("aria-hidden","true"),s.style.display="none",s.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="arc">
        <path stroke="${qa}" stroke-width="7" stroke-opacity=".83"/>
        <path stroke="#fffbed" stroke-width="4"/>
      </g>
      <g class="timing" stroke-dashoffset="-4">
        <circle pathLength="100" stroke="${qa}" stroke-width="6.5"/>
        <circle pathLength="100" stroke="currentColor" stroke-width="3"/>
      </g>
    </g>`,t.prepend(s);const a=s.querySelector(".timing"),i=s.querySelector(".arc"),l=new Vt,r=new le;function p(c,f,g,h,x){const d=t.clientWidth,u=t.clientHeight,m=Math.max(.84,Math.min(1.36,Math.min(u,d*1.45)/680));l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(e.matrixWorld);const v=()=>((1+r.x)*d*.5).toFixed(2),b=()=>((1-r.y)*u*.5).toFixed(2);s.style.display="block",r.copy(g).applyMatrix4(l),a.setAttribute("transform","translate("+v()+" "+b()+") scale("+m+")"),a.style.display=x?"":"none",i.style.opacity=x?"1":".72";const y=bs(h);s.style.color=Fl[y],a.setAttribute("stroke-dasharray",y==="level"?"none":"17 8");const M=23+(o?0:38*Math.abs(h-Po));for(const w of a.children)w.setAttribute("r",M);let k="";for(let w=0;w<=24;w++)f.sample(r,g,c,w/36).applyMatrix4(l),k+=(w?"L":"M")+v()+" "+b();i.setAttribute("stroke-dasharray",".1 "+15*m);for(const w of i.children)w.setAttribute("d",k)}return{show:p,hide(){s.style.display="none"}}}const Mo=2.46,zs=.118,Oa=zs+.002,$t=-17.4,jt=-1.62,xo=2.65,Ha=(t,e)=>t<-13.25&&t>-19.15&&Math.abs(e-jt)<2.18,Wl=(t,e)=>Math.hypot(t-$t+.56,e-jt+1.4)<.63||Math.abs(t-$t-.05)<.37&&e>jt-1.97&&e<jt+1.47,tn=["#88ffe4","#ffae75","#ff90c4"],Fn="<kbd>Mouse</kbd> or <kbd>Arrows</kbd> Aim <em></em> Hold <kbd>Click</kbd> or <kbd>Space</kbd> <em></em> Release to throw <em></em> <kbd>Esc</kbd> Leave",Ul='<span class="ag-level"></span> Level power <em></em> Power cycles <em></em> Release to throw <em></em> <kbd>Esc</kbd> Leave';function Ts(t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const o=new no(n);return o.colorSpace=gt,o.anisotropy=8,{ctx:n.getContext("2d"),material:new Fe({map:o})}}function Nl(){const{ctx:t,material:e}=Ts(1024,1024);t.translate(512,512),t.scale(1e3,1e3),t.fillStyle="#182839",t.fillRect(-.512,-.512,1.024,1.024);const n=[["#ff5642","#e23e35"],["#1f827c","#295c5e"],["#f7b369","#933e38"]],o=(i,l,r)=>{t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.strokeStyle=l,t.lineWidth=r,t.stroke()},s=Math.PI/10;for(let i=2;i>=0;i--){const l=na[i].radius;for(let r=0;r<20;r++)t.rotate(s),t.beginPath(),t.moveTo(0,0),t.arc(0,0,l,-s/2,s/2),t.fillStyle=n[i][r%2],t.fill();o(l,"#1b1b28",.015),o(l,"#ffdb89",.004)}const a=Se(765);for(let i=0;i<18e3;i++){const l=Math.sqrt(a())*.486,r=a()*Math.PI*2;t.fillStyle=i%2?"#fff7be2d":"#32181740",t.fillRect(l*Math.cos(r),l*Math.sin(r),.0015,.0035)}for(let i=0;i<10;i++)t.rotate(2*s),t.fillStyle="#ffe4aa",t.fillRect(-.004,-.46,.008,.034),t.fillStyle="#202339",t.fillRect(-.004,-.245,.008,.029);return t.fillStyle="#172030",t.beginPath(),t.arc(0,0,.039,0,2*Math.PI),t.fill(),o(.039,"#ffe5a4",.005),e}function jl(t,e,n,o,s,a){const i=cs(174,4.2);i.position.set(1.4,-.17,-.56),t.add(i);const l=(h,x,d)=>{const u=new He(h),m=h.length*5,v=new Ye(u,m,1,10,!1),b=v.attributes.position;for(let y=0;y<=m;y++){const M=y/m,k=u.getPointAt(M),w=q.lerp(x,d,M)*(1+.05*Math.sin(M*22));for(let z=y*11;z<(y+1)*11;z++){const _=I().fromBufferAttribute(b,z).lerp(k,1-w);b.setXYZ(z,_.x,_.y,_.z)}}return v.computeVertexNormals(),j(t,v,e),u},r=l([I(1.43,2.1,-.47),I(.79,2.47,-.24),I(.33,2.63,.03),I(-.05,2.65,.08),I(-.61,2.62,.09),I(-1.22,2.68,.06),I(-1.85,2.87,-.29)],.203,.032),p=l([I(-.69,2.63,.09),I(-1.12,2.8,.18),I(-1.95,2.76,.56)],.082,.021),c=Se(108);for(let h=0;h<24;h++){const x=(h%3?r:p).getPointAt(.69+.31*c()),d=oo(t,-.58-c()*2.7,0,.58+.75*c(),.25+.12*c(),.33+.48*c(),.11,"#b4eea6");d.position.copy(x),d.rotation.z=c()-.5}for(let h=0;h<10;h++)oo(t,h*.65,0,1.28,.37,.42,.09,"#abd694").position.set(1.4,2.93+c()*.12,-.5);for(let h=-2;h<=2;h++){const x=j(t,new Je(.138,.014,6,28),n,h*.026,2.65,.08);x.rotation.y=Math.PI/2,x.rotation.z=h*.028}ye(t,I(0,2.56,.08),I(0,Mo,.08),.021,.021,n),j(t,new Je(.044,.012,8,24),s,0,Mo,.08);const f=new He([I(-1.4,2.72,.07),I(-.71,2.43,.13),I(0,2.53,.22),I(.8,2.28,.09),I(1.47,2.44,-.2)]);j(t,new Ye(f,42,.007,5,!1),O("#4e2527"));for(let h=1;h<17;h++){const x=f.getPointAt(h/17);a(x.x,x.y-.028,x.z,.023,.046,.024,e),j(t,new qt(.026,10,8),o,x.x,x.y-.058,x.z).scale.y=1.38}const g=-1.24;ye(t,I(g,2.67,.06),I(g,1.86,.06),.008,.008,s);for(const h of[-.17,.17])a(g,1.62+h,.06,.238,.05,.238,e);a(g,1.62,.06,.157,.315,.157,o);for(const h of[-.082,.082])a(g+h,1.62,.146,.017,.32,.018,e);j(t,new On(.19,.128,4),s,g,1.88,.06).rotation.y=Math.PI/4}function Gl(t,e){const n=["#ff8851","#ffe6a4"].map((i,l)=>{const r=j(t,new Ue(1,1,2,16),O(i),-1.24,2.29-l*.065,.08);return r.frustumCulled=!1,r.geometry}),o=Se(477),s=new fo(1),a=Array.from({length:e?7:23},(i,l)=>{const r=j(t,s,O(["#ffb259","#97d7a2","#ffd384"][l%3],!0));return r.scale.set(.014+o()*.018,.007+o()*.006,.003),r.castShadow=!1,r.receiveShadow=!1,{m:r,x:o()*6-3,phase:o()*7,speed:.32+o()*.48,z:-.27-o()*2.8}});return(i,l)=>{for(const[r,p]of n.entries()){const c=p.attributes.position;let f=0,g=0;for(let h=0;h<=16;h++){const x=h/16,d=1.61*Ko(i-x*.32)+.24*x*Math.sin(8*x-8*i+r)+.1-r*.24,u=Math.sin(d),m=Math.cos(d);h&&(f+=u*(.034-r*.008),g-=m*(.034-r*.008));for(let v=0;v<3;v++){const b=(v-1)*(.034-r*.01),y=h===16&&v===1?.053:0;c.setXYZ(h*3+v,f+b*m-y*u,g+b*u+y*m,.016*Math.sin(x*9-i*5))}}c.needsUpdate=!0,p.computeVertexNormals()}for(const{m:r,x:p,phase:c,speed:f,z:g}of a){const h=(i*f+c)%3.6;r.position.set(p+1.65*(Ua(i)-Ua(i-h/f)),3.23-h+.11*Math.sin(c+i*4),g),r.rotation.set(c+2.2*i,Math.sin(i*2+c),c+2*i+.5*l)}}}function Vl(t,e){const n=new ae,o=O("#88472f"),s=O("#b67441"),a=O("#ecad54"),i=O("#ffd28a",!0).clone();i.color.setRGB(4.1,2.1,.67);const l=(d,u,m,v,b,y,M)=>j(n,new Ge(v,b,y,2,.014),M,d,u,m),r=O("#d7a969");jl(n,o,r,i,a,l);const p=new ae;for(const d of[-1,1]){const u=I(d*.26,2.098,-.04);ye(p,I(0,Mo,-.04),u,.014,.014,r),j(p,new Je(.032,.01,8,20),a,...u.toArray())}j(p,new Oe(.595,.61,.17,80),O("#252335"),0,1.56,-.092).rotation.x=Math.PI/2;for(const d of[.513,.578])j(p,new Je(d,.012,6,90),a,0,1.56,-.001);for(let d=0;d<20;d++){const u=Math.PI*d/10;j(p,new fo(.014),d%5?a:i,.548*Math.sin(u),1.56+.548*Math.cos(u),.004)}l(1.37,1.56,-.084,.89,1.15,.125,s);for(let d=0;d<4;d++)l(0,.085,2.35+d*.16,1.36,.15,.155,d%2?s:o);l(0,.162,2.39,1.32,.009,.029,i),t.add(e(n));const c=new ae,f=e(p);c.position.set(0,Mo,zs),f.position.y=-Mo,t.add(c),c.add(f),j(f,new io(.512,96),Nl(),0,1.56,.002);const g=Ts(512,660);j(t,new Ue(.82,1.08),g.material,1.37,1.56,-.018);const h=new bo("#ffaf51",3.8,4.8,1.7);return h.position.set(.28,2.09,.85),t.add(h),{draw:d=>{const u=g.ctx;u.fillStyle="#152738",u.fillRect(0,0,512,660),u.textAlign="center",u.font='bold 41px "Space Grotesk",sans-serif',u.fillStyle="#ffdf99",u.fillText("BLAME THE WIND",256,83,426),u.fillRect(43,112,426,4);for(const[m,{points:v}]of na.entries()){const b=119+m*137;u.fillStyle=["#ff6850","#4eb6a5","#f4b669"][m],u.beginPath(),u.arc(b,189,46,0,7),u.fill(),u.fillStyle="#15192b",u.fillText(v,b,203)}u.font='bold 34px "IBM Plex Mono",monospace';for(let m=0;m<3;m++){const v=310+61*m;u.fillStyle=tn[m],u.fillText("0"+(m+1),92,v),u.fillStyle="#9d9daf",u.fillText("··········",246,v),u.fillStyle="#fff3d6",u.fillText(d[m]??"–",416,v)}u.fillStyle="#ffdf99",u.fillRect(43,476,426,4),u.font='bold 67px "Space Grotesk",sans-serif',u.fillText(d.reduce((m,v)=>m+v,0)+" pts",256,578),u.font='bold 27px "IBM Plex Mono",monospace',u.fillText("TARGET  60",256,625),g.material.map.needsUpdate=!0},pivot:c,disk:f}}function Xl(t){const e=new ae,n=new Te({color:"#ffc681",metalness:.49,roughness:.31});ye(e,I(0,0,0),I(0,0,.26),.005,.011,n),ye(e,I(0,0,.044),I(0,0,.109),.016,.014,O("#1e213a")),ye(e,I(0,0,.06),I(0,0,.088),.017,.016,O(t,!0));const o=new Gt;o.moveTo(0,.15),o.lineTo(.033,.214),o.lineTo(.031,.247),o.lineTo(0,.264),o.closePath();const s=new nn(o);s.rotateX(Math.PI/2);for(let a=0;a<4;a++){const i=j(e,s,O(t,a%2===1));i.rotation.z=a*Math.PI/2}return e.visible=!1,e}function ql({scene:t,camera:e,ui:n,height:o,sound:s,record:a,reduced:i,bake:l}){const r=new ae;t.add(r),r.position.set($t,o($t+xo,jt),jt),r.rotation.y=Math.PI/2;const{draw:p,pivot:c,disk:f}=Vl(r,l);p([]);const g=tn.map(Xl);r.add(...g);const h=I(),x=Bl(n.host,r,e,i),d=j(r,new bi(.94,1,52),new Fe({transparent:!0,depthWrite:!1}));d.visible=!1;const u=new vt(new qt(1,6,4),new Fe({transparent:!0,opacity:.8,depthWrite:!1,blending:ut}),12),m=new Dt;u.visible=!1,u.frustumCulled=!1,r.add(u);const v=new ze,b=I(),y=new os,M=new Hn(I(1,0,0),-$t-Oa),k=I(),w=I(0,0,1),z=I(),_=Gl(r,i);let P,A=0,T,F,D,R,B,G;const Q=Y=>i?.72*Y:Y;function ie(Y){c.rotation.z=(i?.115:.25)*Ko(Q(Y)-.25)}function xe(Y){ie(Y);const L=Q(Y),W=Ko(L);return _(L,W),W}function se(){G=.17+.11*q.smoothstep(e.aspect,1.34,1.58),e.position.copy(r.localToWorld(I(G,1.62,xo))),e.rotation.set(0,Math.PI/2,0,"YXZ"),e.fov=Math.max(52,2*Math.atan(1.72/(xo*e.aspect))*180/Math.PI),e.updateProjectionMatrix(),e.updateMatrixWorld()}function _e(){se(),P=[],D=0,F=0,T="aim",R=null,p(P),v.set(-.24,.19),d.visible=!1,g.forEach(Y=>{r.add(Y),Y.visible=!1}),de(),n.hint(Fn),n.caption("Time the swing · Score <b>60</b> in three throws"),n.badge("Blame the Wind","0 pts")}function de(Y=Ko(Q(A))){v.x=q.clamp(v.x,-.82,.82),v.y=q.clamp(v.y,-.65,.67),h.set(v.x,1.56+v.y,Oa);const L=T==="charge"?rl(F):0;re(L),k.copy(g[P.length].position),B=ll(L,Y),x.show(h,B,k,L,T==="charge"),n.throwMeter(L,Y)}function Be(Y,L,W,N){if(T!=="aim"&&T!=="charge")return;y.setFromCamera({x:Y,y:L},e);const H=y.ray.intersectPlane(M,I());H&&(r.worldToLocal(H),v.set(H.x,H.y-1.56),W&&T==="aim"?je(N):de())}function re(Y){const L=g[P.length];L.visible=!0;const W=1.8+.22*Y,N=xo-W;L.position.set(G+N*(.37+.045*Y+.025*v.x),1.62-N*(.31-.018*v.y),W),L.rotation.set(.18+.04*Y,.18-.15*v.x,.28+.52*Y)}function je(Y){T==="aim"&&(T="charge",R=Y,F=0,n.caption(),n.hint(Ul),de())}function Xe(Y){if(T==="end"&&Y==="KeyF")return _e();Y==="Space"&&je(Y)}function lt(Y){T!=="charge"||Y!==void 0&&Y!==R||(R=null,T="aim",F=0,n.hint(Fn),de())}function be(Y){T!=="charge"||Y!==R||(b.copy(h),T="flight",R=null,F=0,x.hide(),n.hint(Fn),u.material.color.set(tn[P.length]).multiplyScalar(2.4),s.tone(570,140,.024,.18,0,"triangle"))}function Ve(Y){const L=Math.min(.31,Y);if(u.visible=!i&&Y>.13,!!u.visible){for(let W=0;W<u.count;W++){const N=W/u.count;B.sample(m.position,k,b,Y-.13-N*(L-.13)),m.scale.setScalar(.011*(1-N)*Math.min(1,(Y-.13)*6)),m.updateMatrix(),u.setMatrixAt(W,m.matrix)}u.instanceMatrix.needsUpdate=!0}}function We(Y){u.visible=!1,ie(A-(F-B.duration));const L=f.worldToLocal(r.localToWorld(Y.position.clone())),W=L.y-1.56,N=sl(L.x,W);Math.hypot(L.x,W)<=.602?(f.attach(Y),f.add(d),d.position.copy(L),d.position.z=.02):(Y.visible=!1,r.add(d),d.position.copy(Y.position)),ie(A),P.push(N),D+=N,p(P),s.tone(218,54,.12,.18,0,"triangle"),N&&(s.tone(1180,262,.037,.071),s.note(N===50?6:N===25?4:2)),d.material.color.set(tn[P.length-1]),d.scale.setScalar(.035),d.material.opacity=1,d.visible=!0;const H=W<-.46?"Short · Hold longer":W>.46?"High · Release sooner":"Just outside!";n.caption(N===50?"Bullseye! <b>+50</b>":N?"<b>+"+N+"</b>":H),n.badge("Blame the Wind",D+" pts",Math.min(1,D/60)),T="hit",F=0}function et(Y,L){A+=Y,F+=Y,se();const W=xe(A);if(s.wind(W),T==="aim"||T==="charge"){const N=(H,V,X,te)=>Number(L.has(H)||L.has(V))-Number(L.has(X)||L.has(te));v.x+=N("KeyD","ArrowRight","KeyA","ArrowLeft")*Y*.76,v.y+=N("KeyW","ArrowUp","KeyS","ArrowDown")*Y*.76,de(W),F>2.2&&n.caption()}else if(T==="flight"){const N=g[P.length],H=Math.min(1,F/B.duration);B.sample(N.position,k,b,H),B.sample(z,k,b,H-.01).sub(N.position).normalize(),N.quaternion.setFromUnitVectors(w,z),N.rotateZ(.8+H*2.4),H===1?We(N):Ve(H)}else if(T==="hit"){if(d.scale.setScalar(.035+.27*F),d.material.opacity=Math.max(0,1-2.25*F),F<.78)return;if(d.visible=!1,F=0,P.length<3){T="aim",n.caption(),de(W);return}T="end",a(D),D>=60?s.win():s.miss(),n.caption("<small>"+D+" points</small>"+(D===150?"Three bullseyes!":D>=60?"Target reached!":"Give it another throw?")),n.hint("<kbd>F</kbd> Play again <em></em> <kbd>Esc</kbd> Back to camp")}}return{start:_e,point:Be,key:Xe,update:et,release:be,cancel:lt,idle(Y){A=Y,xe(Y)},spot:{x:$t+xo,y:r.position.y+1.13,z:jt,radius:1.65},stop(){x.hide(),u.visible=d.visible=!1,(T==="aim"||T==="charge"||T==="flight")&&(g[P.length].visible=!1),R=null}}}const Ol="/gs-not-so-tiny-game/assets/smush-meow-quick-D1wE7Ebz.mp3",qo=[293.66,369.99,440,554.37,659.25,739.99,880];function Hl(t){let e,n,o;function s(l){const r=t();if(r?.state!=="running")return;if(!o){let v=function(b){const y=r.createBiquadFilter(),M=r.createGain();return y.type="bandpass",y.Q.value=b,M.gain.value=0,u.connect(y).connect(M).connect(m),{filter:y,gain:M}};const x=r.createBuffer(1,r.sampleRate*4,r.sampleRate),d=x.getChannelData(0);for(let b=0;b<d.length;b++)d[b]=Math.random()*2-1;const u=r.createBufferSource(),m=r.createStereoPanner();u.buffer=x,u.loop=!0,m.connect(r.destination),o={source:u,pan:m,rush:v(.82),leaves:v(1.16)},u.start()}const{rush:p,leaves:c,pan:f}=o,g=r.currentTime,h=Math.abs(l);f.pan.setTargetAtTime(.54*l,g,.12),p.filter.frequency.setTargetAtTime(195+365*h,g,.13),p.gain.gain.setTargetAtTime(.023+.125*h,g,.105),c.filter.frequency.setTargetAtTime(1500+1360*h,g,.09),c.gain.gain.setTargetAtTime(.002+.025*h*h,g,.075)}function a(l,r=l,p=.036,c=.3,f=0,g="sine"){const h=t();if(h?.state!=="running")return;const x=h.currentTime+f,d=h.createOscillator(),u=h.createGain();d.type=g,d.frequency.setValueAtTime(l,x),d.frequency.exponentialRampToValueAtTime(r,x+c*.68),u.gain.setValueAtTime(1e-4,x),u.gain.exponentialRampToValueAtTime(p,x+.009),u.gain.exponentialRampToValueAtTime(1e-4,x+c),d.connect(u).connect(h.destination),d.start(x),d.stop(x+c+.01)}function i(l=0){const r=qo[l%qo.length];a(r,r,.052,.57),a(2.003*r,r*2,.014,.31)}return{note:i,tone:a,wind:s,win(){[0,2,3,6].forEach((l,r)=>a(qo[l],qo[l],.04,.7,r*.085))},miss(){a(246,130,.044,.34,0,"triangle"),a(196,98,.04,.38,.1)},loadVoice(){const l=t();l&&!n&&fetch(Ol).then(r=>r.arrayBuffer()).then(r=>l.decodeAudioData(r)).then(r=>n=r).catch(()=>{})},meow(){const l=t();if(!l||!n)return i(5);e=l.createBufferSource(),e.buffer=n,e.connect(l.destination),e.start()},stop(){if(e?.stop(),e=null,!o)return;const{rush:l,leaves:r,source:p}=o,c=p.context.currentTime;for(const f of[l,r])f.gain.gain.setTargetAtTime(0,c,.035);p.stop(c+.18),o=null}}}function Zl(t){const e=document.createElement("section");e.className="after-games",e.hidden=!0,e.innerHTML=`
    <div class="ag-badge" hidden><strong></strong><span></span><div><i></i></div></div>
    <div class="ag-air" role="meter" aria-label="Air" aria-valuemin="0" aria-valuemax="${ln}" hidden>
      Air ${'<i aria-hidden="true"></i>'.repeat(ln)}
    </div>
    <div class="ag-caption" aria-live="polite"></div>
    <div class="ag-throw" hidden>
      <label>Power <span><i></i><b></b></span></label>
      <label>Wind <span><i></i></span></label>
    </div>
    <div class="ag-hint" aria-live="polite"></div>`,t.after(e);const n=h=>e.querySelector(h);function o(h,x){h.lastContent!==x&&(h.innerHTML=x,h.lastContent=x)}const s=n(".ag-badge"),a=n("strong"),i=n("span"),l=n("i"),r=n(".ag-air"),p=r.querySelectorAll("i");p.forEach((h,x)=>h.style.setProperty("--delay",x*24+"ms"));const c=n(".ag-throw");c.style.setProperty("--level",Po*100+"%"),c.style.setProperty("--band",Vn*200+"%");const f=n(".ag-throw i"),g=n(".ag-throw label:last-child i");return{host:e,air(h){r.hidden=h==null,!(r.hidden||r.getAttribute("aria-valuenow")===String(h))&&(r.setAttribute("aria-valuenow",h),r.dataset.state=h<=1?"low":h===2?"reserve":"full",p.forEach((x,d)=>x.classList.toggle("spent",d>=h)))},throwMeter(h,x){c.hidden=!1;const d=bs(h);c.dataset.band!==d&&(c.dataset.band=d),f.style.transform="scaleX("+h+")",g.style.width=Math.abs(x)*45+"%",g.style.transform=x<0?"scaleX(-1)":""},trailLayout(){const h=e.clientWidth,x=e.clientHeight,d=h>=1080&&h>1.55*x;if(e.classList.toggle("trail-side",d),d)return{side:d,top:.022,bottom:.022};const u=Math.max(x-n(".ag-caption").offsetTop+8,150);return{side:d,top:Math.min(.19,(s.offsetTop+s.offsetHeight+5)/x),bottom:Math.min(.44,u/x)}},clearTrailLayout(){e.classList.remove("trail-side")},badge(h,x="",d=0){s.hidden=!h,o(a,h),o(i,x),l.parentElement.hidden=!d,l.style.transform="scaleX("+d+")"},hint(h=""){o(n(".ag-hint"),h)},caption(h=""){o(n(".ag-caption"),h)},reset(){r.hidden=c.hidden=!0,this.badge(""),this.caption(),this.hint()}}}function Yl({scene:t,camera:e,crossing:n,canvas:o,panorama:s,maze:a,route:i,height:l,getAudio:r,reduced:p,place:c,bake:f,orient:g}){const h=Zl(o),x=Hl(r),d={scene:t,camera:e,canvas:o,panorama:s,ui:h,sound:x,getAudio:r,maze:a,route:i,height:l,reduced:p,record:k,place:c,bake:f},u=[{...El(d),id:"leaf",title:"Leaf of Faith",color:"#8fffe0",icon:"M3 21Q15 14 19 5M6 18C0 6 14 7 21 2C23 17 14 23 6 18Z M12 14L11 10M12 14L17 14"},{...ql(d),id:"darts",title:"Blame the Wind",color:"#ffd184",icon:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L21 3M17 7V4l3-2v3h3l-3 3Z"},{...ul(d),id:"maze",title:"Smush Says",color:"#c4b0ff",icon:"M3 6L8 8L12 6L16 8L21 6L20 18L12 22L4 18Z M6 12L10 14M14 14L18 12M11 17H13"}],m=nl(t,e,u,p);let v=null,b,y,M=0;function k(_,P){v.best=Math.max(v.best??0,_),v.result=v.id==="maze"?"Smush found":"Best ✦ "+v.best+(P?" / "+P:" pts")}function w(_){!_||v||(v=_,b=void 0,m.hide(),document.pointerLockElement===o&&document.exitPointerLock(),o.focus({preventScroll:!0}),y=e.position.clone(),h.reset(),h.host.hidden=!1,h.host.dataset.game=_.id,h.host.style.setProperty("--glint",_.color),v.start())}function z(){return v?(e.position.copy(y),e.near=.055,e.fov=64,e.updateProjectionMatrix(),v.stop(),x.stop(),v=null,g(),h.reset(),delete h.host.dataset.game,o.focus({preventScroll:!0}),!0):!1}return h.host.querySelector(".ag-hint").onclick=_=>{const P=_.target.closest("button")?.dataset.action;P==="replay"&&v?.replay?.(),P==="leave"&&z()},{preview(_){w(u.find(P=>P.id===_))},get active(){return!!v},renderRiver(_){return v?.id!=="leaf"?!1:(v.render(_),!0)},leave:z,key(_){v?v.key(_):_==="KeyF"&&!n.active&&(n.board()?(b=void 0,h.hint(),m.hide()):w(Ba(u,e.position)))},point(_,P){const A=o.getBoundingClientRect();v?.point?.((_.clientX-A.left)*2/A.width-1,1-(_.clientY-A.top)*2/A.height,P,_.pointerId)},release(_){v?.release?.(_)},cancel(_){v?.cancel?.(_)},update(_,P){v.update(_,P)},explore(_){M+=_,h.host.hidden=!1;for(const F of u)F.idle(M);const P=Ba(u,e.position);m.update(M,P);const A=P||n.prompt();if(b===A)return;if(b=A,!b){h.hint();return}if(typeof b=="string"){h.host.style.setProperty("--glint","#8fffe0"),h.hint("<kbd>F</kbd> "+b);return}h.host.style.setProperty("--glint",b.color);const T=b.result?"<em></em><small>"+b.result+"</small>":"";h.hint("<kbd>F</kbd> Play "+b.title+T)}}}function Kl(t,e,n,o,s){const a=Se(7027),i=new Xn;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const l=jr(t,i,e);t.toneMappingExposure=1.05,i.environment=_i(t),i.environmentIntensity=.57,i.fog=new wi("#625884",.032),i.add(new ns("#b4caee","#665477",.85));const r=new an("#ffdb9b",3.05);r.position.set(-16,12,-8),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.045,r.shadow.bias=-3e-4,i.add(r);const p=new an("#86a8ef",.86);p.position.set(6,8,-13),i.add(p);const c=Ai(i);function f(S){S.updateMatrixWorld(!0);const C=new Map;S.traverse(U=>{if(!U.isMesh)return;const Z=U.geometry.clone();U.material.map||Z.deleteAttribute("uv"),Z.applyMatrix4(U.matrixWorld),C.has(U.material)||C.set(U.material,[]),C.get(U.material).push(Z)});const E=new ae;for(const[U,Z]of C){if(Z.some(ee=>ee.index))for(const ee of Z)ee.index||ee.setIndex(Array.from({length:ee.attributes.position.count},(oe,$)=>$));j(E,fn(Z),U),Z.forEach(ee=>ee.dispose())}return E}const g=Nr();i.add(g);const{x:h,z:x,rx:d,rz:u,level:m}=Ae,v=-11.55,b=-2.98,y=-8.1,M=-3.14;function k(S,C){const E=Math.hypot((S-(v+y)*.5)/4.65,(C-(b+M)*.5)/2.55);return 1-q.smoothstep(E,.7,1.18)}const w=S=>2.45+1.5*Math.cos((S+3)*.25),z=-5.3,_=w(z);function P(S,C){const E=ct(S,C),Z=.1+(.095*Math.sin(S*.49+C*.15)+.075*Math.cos(C*.57))+.62*Math.exp(-((S-7)**2+(C+10)**2)/48),ee=q.smoothstep(E,.64,1.19),oe=q.smoothstep(C,5,14)*(1-q.smoothstep(E,1.12,4.5)),$=pt(C),ue=q.smoothstep((S-$.center)/$.half*Math.sin(C*.52-.3),.12,.88),Ce=-1.12+oe*(.28+ue*.35);return q.lerp(Ce,q.lerp(Z+oe*(.17+.1*Math.cos(C*.64+S*.72)),.38,k(S,C)),ee)}const A=P(_,z),T=Hi(_,A),F=S=>S<z?T.center(S):w(S);function D(S,C){const E=P(S,C),U=Rt.bankHeight(S,C,E);if(C>=z+.5)return U;const Z=1-q.smoothstep(Math.abs(S-T.center(C)),T.width(C)+.32,T.width(C)+1.1),ee=q.smoothstep(z+.5-C,0,1.08);if(C>T.exit){const oe=q.lerp(.01,.085,q.smoothstep(T.entrance-C,0,3.5));return q.lerp(U,T.floor(C)-oe,ee*Z)}return Math.min(U,T.terrace-.21)}function R(S,C){return C>=T.exit&&C<z-.2?Math.abs(S-T.center(C))<T.width(C)+.59:C<T.exit&&S>-13.8&&S<20.8}for(let S=0;S<453;S++)a();const B=new Ue(90,90,210,210);B.rotateX(-Math.PI/2);const G=B.attributes.position,Q=[],ie=new Float32Array(G.count),xe=new Float32Array(G.count),se=new J,_e=new J("#a99c88"),de=new J("#70a99b"),Be=new J;for(let S=0;S<G.count;S++){let C=G.getX(S),E=G.getZ(S);C+=(a()-.5)*.14,E+=(a()-.5)*.14;const U=ct(C,E);G.setXYZ(S,C,D(C,E),E);const Z=.5+.5*Math.sin(C*.43+Math.sin(E*.62))*Math.cos(E*.53);Be.set("#799448").lerp(new J("#abc45c"),Z*.83),se.copy(Be);const ee=Math.abs(C-F(E));if(se.lerp(_e,1-q.smoothstep(ee,1.05,1.75)),ie[S]=Math.max(k(C,E),No(C,E)*.76)*q.smoothstep(U,1.05,1.28),se.lerp(_e,ie[S]*.86),E<z+.65&&ee<2.3&&E>T.exit){const oe=(1-q.smoothstep(ee,1.55,2.3))*q.smoothstep(z+.65-E,0,1.4);ie[S]=Math.max(ie[S],oe),se.multiplyScalar(1-.55*oe*q.smoothstep(T.entrance+.45-E,0,3.2))}xe[S]=q.smoothstep(E,2.8,6.5)*(1-q.smoothstep(U,1,1.3+.12*Math.sin(E*1.18+C*.75))),se.lerp(de,1-q.smoothstep(U,.91,1.23)),se.multiplyScalar(.94+a()*.095),Q.push(se.r,se.g,se.b)}B.setAttribute("gravel",new it(xe,1)),B.setAttribute("campWear",new it(ie,1)),B.setAttribute("color",new pe(Q,3)),B.computeVertexNormals(),j(i,B,Kn(new Te({vertexColors:!0,roughness:.97}),null,!0)).castShadow=!1;const re=new ae,je=[],Xe=[],lt=[],be=S=>lt.push(Si(S));function Ve(S,C,E,U=a()*6,Z=!0){const ee=C<T.entrance-1&&C>T.exit-1.5&&Math.abs(S-T.center(C))<T.width(C)+Math.max(3.65,3.5*E),oe=ct(S,C)>1.2&&No(S,C)<.08,ue=!(Math.abs(S+16.15)<1.72+3.1*E&&Math.abs(C+2)<1.8+3.1*E)&&!ee&&!R(S,C)&&oe&&!(Rt.clearRoad(S,C,1.3*E)||Rt.obscuresBend(S,C,E));je.push({x:S,z:C,s:E,rot:U,visible:ue,detailed:Z}),ue&&Xe.push({x:S,z:C,r:.4*E})}[[-15.85,3.48,.94],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.95,-6.75,.97],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(S=>Ve(...S));for(let S=0;S<370;S++){const C=a()*Math.PI*2,E=15+a()*28,U=Math.cos(C)*E,Z=Math.sin(C)*E;Math.abs(U-w(Z))>2.8&&!(Z<-14&&U>1&&U<5.5)&&Ve(U,Z,.43+a()*.9,a()*6,!1)}for(const[S,C,E,U,Z]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:ee,half:oe}=pt(S);Ve(ee+C*(oe*1.3+E),S,U,Z)}const We=new Dt;for(let S=0;S<4;S++){const C=f(S===3?rs():cs(42+S)),E=je.filter(({visible:U,detailed:Z},ee)=>U&&(Z?ee%3===S:S===3));for(const U of C.children){const Z=S!==3&&U.material.map?E.map(ee=>[ee]):[E];for(const ee of Z){const oe=new vt(U.geometry,U.material,ee.length);ee.forEach(({x:$,z:ue,s:Ce,rot:nt},Qe)=>{We.position.set($,D($,ue)-.04,ue),We.rotation.set(0,nt,0),We.scale.setScalar(Ce),We.updateMatrix(),oe.setMatrixAt(Qe,We.matrix)}),oe.castShadow=S!==3,oe.receiveShadow=!0,i.add(oe)}}}const et=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function Y(S,C,E,U=!0){E*=1-.91*k(S,C);const Z=D(S,C),ee=E*(.48+a()*.35),oe=ge(re,S,Z+.03,C,E,ee,E*(.74+.26*a()),O(et[Math.floor(a()*5)]),a);if(U&&mt(oe,a(),a(),a(),a()),Math.hypot(S-v,C-b)<3.05||wo(ft,S,C,E+.3)||Ha(S,C)||R(S,C)||No(S,C)>.08||C>4.25&&ct(S,C)<1.2||Rt.clearRoad(S,C,E)){re.remove(oe);return}E>.6&&Xe.push({x:S,z:C,r:E*.66})}for(let S=0;S<54;S++){const C=S/54*Math.PI*2+a()*.055,E=.98+a()*.13,U=h+Math.cos(C)*d*E,Z=x+Math.sin(C)*u*E;(Z<2.9||U<-6)&&Y(U,Z,.25+a()*.48)}for(let S=0;S<170;S++){const C=a()*55-27,E=a()*55-27;ct(C,E)>1.23&&Math.abs(C-w(E))>2.2&&!(C>-8&&C<5&&E>-4&&E<12)&&Y(C,E,.4+a()*2)}for(let S=0;S<200;S++){const C=h+(a()-.5)*d*2,E=x+(a()-.5)*u*2;if(ct(C,E)<.97){const U=.07+a()*.2;ge(re,C,D(C,E)+.025,E,U,U*.55,U*.82,O(S%3?"#6fa99a":"#a5a887"),a)}}const L=B.getAttribute("color");for(let S=0;S<G.count;S++){const C=G.getX(S),E=G.getZ(S);if(Math.abs(C)>20||Math.abs(E)>20)continue;let U=1;for(const Z of Xe){const ee=C-Z.x,oe=E-Z.z,$=Z.r+.75;Math.abs(ee)>$||Math.abs(oe)>$||(U=Math.min(U,.53+.47*q.smoothstep(Math.hypot(ee,oe),Z.r*.47,$)))}L.setXYZ(S,L.getX(S)*U,L.getY(S)*U,L.getZ(S)*(.16+.84*U))}L.needsUpdate=!0;const W=Ki(i,T,!0,be),N=Rt.build(i,D),H=gr(i,T,e),V=yr(i,T,H),X=Xi();X.position.set(_,A,z),re.add(X);for(const S of[-1,1])Xe.push({x:_+S*2.06,z,r:.72});for(const S of[-1,1])for(let C=0;C<4;C++){const E=_+S*(2.55+C*.58),U=z-.26*C;Y(E,U,.66+.26*Math.sin(C))}const{x:te,z:ne}=$e,K={home:Ea(re,$e,a),camp:Ea(re,ft,Se(551))},De=Oi(),Le=De.getObjectByName("Canoe hull"),me=De.getObjectByName("Stowed paddle");De.remove(Le,me);const fe=f(De);fe.add(Le,me),i.add(fe);const ce=Yr(fe,K.home);i.add(ce.rope);function we(S,C,E,U=!1){E*=1-.91*k(S,C);const Z=D(S,C);for(let ee=0;ee<7;ee++){const oe=ee*2.4+a()*.28,$=E*(.5+a()*.48),ue=$*.16;if(wo(ft,S,C,.18)||Ha(S,C)||R(S,C)||Rt.clearRoad(S,C,.18))continue;const Ce=dt([0,0,0,-ue,$*.36,$*.29,0,$*.5,$*.34,ue,$*.36,$*.29,0,$*.62,$*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),nt=j(re,Ce,O(U?["#b54872","#db6281","#f895a3"][ee%3]:["#487848","#77a444","#91b85a","#427b58"][ee%4]),S,Z,C);nt.rotation.y=oe}}for(let S=0;S<1650;S++){const C=a()*41-20,E=a()*39-19;if(No(C,E)>.16||ct(C,E)<1.13||Math.abs(C-w(E))<1.35||Math.hypot(C-te,E-ne)<1.4)continue;const U=Math.sin(C*1.23)*Math.cos(E*.69)>.62&&a()>.5;we(C,E,.15+a()*(U?.72:.68),U)}for(let S=0;S<280;S++){const C=a()*32-16,E=F(C)+(a()-.5)*3.3;if(ct(E,C)>1.18){const U=q.smoothstep(T.entrance-C,0,3.2),Z=(.03+a()*.09)*(1-.55*U);ge(re,E,D(E,C)+.01,C,Z,Z*.34,Z*.75,O(U>.6?"#7b716d":"#a3896a"),a)}}const Re=-4.4,Ee=-2.85;for(let S=0;S<3;S++)for(let C=-2;C<=2;C++){const E=Re+C*.64,U=Ee-S*.82,Z=ge(re,E,.07+S*.28,U,.64,.58+.16*S,.84,O(et[(C+2+S)%5]),a);mt(Z,a(),a(),a(),a()),be(Z)}const ke=D(y,M);for(let S=0;S<12;S++){const C=S*Math.PI/6;ge(re,y+.49*Math.cos(C),ke+.1,M+.49*Math.sin(C),.18,.16,.15,O(et[S%5]),a)}for(let S=0;S<3;S++){const C=S*Math.PI/3;ye(re,I(y-.36*Math.cos(C),ke+.14,M-.36*Math.sin(C)),I(y+.36*Math.cos(C),ke+.17,M+.36*Math.sin(C)),.09,.095,O("#88472f"),8)}const tt=D(v,b),Ze=.54,xt=tt-.05,_o=ki(v,b,Ze),bt=xr((S,C)=>D(v+S*Math.cos(Ze)+C*Math.sin(Ze),b-S*Math.sin(Ze)+C*Math.cos(Ze))-xt);bt.position.set(v,xt,b),bt.rotation.y=Ze,re.add(bt),be(ge(re,Re+.04,.19,Ee+.83,.27,.48,.5,O("#737982"),Se(49)));const _s=qr(re,D);i.add(_s),Hr(re,D,F),Or(re,_,A,z),Ra(re,-6.95,m,3.1),Ra(re,-1.45,m,-.43);for(const S of[-1,1]){const C=new He([I(S*2.13,.09,.76),I(S*2.05,.35,.765),I(S*2.16,.55,.76),I(S*2.02,.73,.76),I(S*2.1,1.04,.76)]),E=j(re,new Ye(C,14,.013,5,!1),O(S<0?"#66f5d9":"#ffd764",!0),_,A,z);E.castShadow=!1}Zr(re,D,m,Ae),Br(re,D,m),i.add(f(re));const wn=br();wn.group.position.set(y,ke+.13,M),i.add(wn.group);function Do(S,C,E,U,Z,ee){const oe=document.createElement("canvas");oe.width=oe.height=64;const $=oe.getContext("2d"),ue=$.createRadialGradient(32,32,0,32,32,32);ue.addColorStop(0,"rgba(255,255,255,.92)"),ue.addColorStop(.19,"rgba(255,255,255,.52)"),ue.addColorStop(.49,"rgba(255,255,255,.17)"),ue.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ue,$.fillRect(0,0,64,64);const Ce=new es(new ts({map:new no(oe),color:U,transparent:!0,opacity:ee,depthWrite:!1,blending:ut}));return Ce.position.set(S,C,E),Ce.scale.setScalar(Z),i.add(Ce),Ce}const ra=Do(y,ke+.51,M,"#ff962a",2.3,.49),Ao=new bo("#ff8d28",22,6);Ao.position.copy(ra.position),i.add(Ao);const la=Do(_,A+4.01,z+1.03,"#ffc557",1.2,.22);for(const S of[-1,1])Do(_+2.06*S,A+1.62,z+.96,"#ffb736",1.22,.82);const Ds=[Fo(i,I(-3.5,7.4,-.2),I(2.3,.03,1),.92,.073,"#ffda98"),Fo(i,I(-3.9,7.2,-.8),I(1.55,.05,.45),.32,.043,"#fff0bf"),Fo(i,I(-6.6,3.05,-3.92),I(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),Fo(i,I(-6.2,2.82,-3.83),I(-4.63,.02,-2.49),.26,.035,"#c6f4df")],ca=new bo("#ffac48",2.1,3.4);ca.position.copy(bt.localToWorld(I(-.055,.34,.49))),i.add(ca);const Io=new Ya("#ffcc7a",55,21,.99,.82,1.7);Io.position.set(-7.4,6.4,2.1),Io.target.position.set(-5.2,2,-2.5),i.add(Io,Io.target);const As=Do(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),fa=Qr(Re,Ee,m);i.add(fa.group);const ha=[];for(let S=0;S<1100;S++){const C=a()*Math.PI*2,E=.09+a()*.89,U=89;ha.push(Math.sin(C)*Math.sqrt(1-E*E)*U,E*U,Math.cos(C)*Math.sqrt(1-E*E)*U)}const pa=new Ne;pa.setAttribute("position",new pe(ha,3)),i.add(new yo(pa,new Mi({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const Mn=Gr(D,Ao.position),ua=Wr();i.add(Mn,ua.mesh);const Lo=86,da=new Float32Array(Lo*3),ma=new Float32Array(Lo),ga=new Float32Array(Lo*3),Is=[[-4.4,-2.1,1.07,.91,"#9af9db"],[y+.3,M+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let S=0;S<Lo;S++){const[C,E,U,Z,ee]=Is[S%4],oe=a()*6.283,$=Math.sqrt(a())*U,ue=C+$*Math.cos(oe),Ce=E+$*Math.sin(oe);da.set([ue,Math.max(.05,D(ue,Ce))+.23+a()*Z,Ce],S*3),new J(ee).toArray(ga,S*3),ma[S]=a()*19}const Ro=new Ne;Ro.setAttribute("position",new it(da,3)),Ro.setAttribute("phase",new it(ma,1)),Ro.setAttribute("tint",new it(ga,3));const yn=new Me({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:ut,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),va=new yo(Ro,yn);va.renderOrder=4,i.add(va);for(const S of[-1,1]){const C=new bo("#ffb955",23,7);C.position.set(_+S*1.75,A+1.7,z+.6),i.add(C)}const Sn=new bo("#ffc171",0,6);Sn.position.set(_,A+3.1,z+.35),i.add(Sn);const kn=new ae;i.add(kn);const Ls=new Fe({color:new J(2.9,1.7,.43)});for(let S=0;S<22;S++){const C=new ve(new fo(.013+S%3*.004),Ls);C.userData.phase=S*2.399,kn.add(C)}function Rs(S){const C=Math.hypot(e.position.x-_,e.position.z-z),E=1-q.smoothstep(C,1.5,8);Sn.intensity=2+E*29,la.material.opacity=.18+E*.62,la.scale.setScalar(.7+E*1.3),kn.children.forEach((U,Z)=>{const ee=U.userData.phase,oe=(S*.13+Z/22)%1,$=oe*Math.PI;U.position.set(_+Math.cos($)*1.67,A+1.64+Math.sin($)*1.66+.04*Math.sin(ee+S*2),z+.84+.13*Math.sin(S+ee)),U.scale.setScalar((.09+E)*Math.sin(oe*Math.PI))})}let ot=0,At=0,Pe=2.5;function Ot(){e.rotation.set(At,ot,0,"YXZ"),e.updateMatrixWorld()}const xa=(S,C)=>wo($e,S,C)?$e:wo(ft,S,C)?ft:null,ba=(S,C)=>C<T.entrance&&(S>=Kt.x||C<=T.exit);function Pn(S,C){if(ba(S,C))return C>T.exit?T.floor(C)+$n(T,S,C):T.terrace;const E=xa(S,C);return E?E.y+.06:D(S,C)}function Cn(S,C){if(ba(S,C)){const E=Math.abs(S-T.center(C));return C>=T.exit?E<T.width(C)-.26&&(C>-14||Zi(T,S,C)>1.73):H.onFloor(S,C)&&!H.blocked(S,C)}return S<Yo.west||S>Yo.east||C>Yo.south||C<Kt.z||D(S,C)<m+.1&&!xa(S,C)||Wl(S,C)||Rt.clearRoad(S,C,.18)||_o.contains(S,C)||lt.some(E=>E(S,C))||Math.hypot(S-y,C-M)<.62?!1:!Xe.some(E=>Math.hypot(S-E.x,C-E.z)<E.r+.19)}function wa(S,C){const E=q.smootherstep(S,.3,2.28),U=q.smootherstep(S,.75,3.15),Z=te-.09+.058*Math.sin(2*Math.PI*E)*Math.sin(Math.PI*E)-.11*E,ee=5.23-1.47*E,oe=.055*Math.sin(2*Math.PI*E)**2-.035*Math.sin(Math.PI*E);e.position.set(Z,Pn(Z,ee)+1.68+oe,ee);const $=I(-4.38-1.3*U,.42+.68*U,1.08-1.75*U).sub(e.position).normalize(),ue=Math.atan2(-$.x,-$.z),Ce=Math.asin($.y),nt=q.smootherstep(S,.6,3.2);if(nt>=1)ot=ue,At=Ce;else{const Qe=I(y,ke+.52,M).sub(e.position).normalize(),Ma=Math.tan(q.degToRad(e.fov)/2),Lt=I((2*C.x-1)*Ma*e.aspect,(1-2*C.y)*Ma,-1).normalize(),Tn=Math.asin(q.clamp(Qe.y/Math.hypot(Lt.y,Lt.z),-1,1))-Math.atan2(Lt.y,-Lt.z),ya=Math.atan2(Qe.x,Qe.z)-Math.atan2(Lt.x,Lt.y*Math.sin(Tn)+Lt.z*Math.cos(Tn)),Sa=ue-ya;ot=ya+nt*Math.atan2(Math.sin(Sa),Math.cos(Sa)),At=q.lerp(Tn,Ce,nt)}Ot()}const Eo=Ti({boat:fe,paddle:me,line:ce,posts:K,camera:e,waterY:m,getAudio:o,reduced:s,look(S,C){ot=S,At=C,Ot()}}),It=Yl({scene:i,camera:e,crossing:Eo,canvas:t.domElement,panorama:g.material.uniforms.panorama.value,maze:H,route:T,height:D,getAudio:o,reduced:s,bake:f,orient:Ot,place(S,C,E,U){e.position.set(S,Pn(S,C)+1.68,C),ot=E,At=U}});function Es(S,C){It.active||Eo.active||(ot-=S,At=q.clamp(At-C,-1.32,1.32),Ot())}function Fs(S,C){if(Eo.active){n(!1,S);return}if(It.active){It.update(S,C),n(!1,S);return}const E=Number(C.has("KeyW"))-Number(C.has("KeyS")),U=Number(C.has("KeyD"))-Number(C.has("KeyA"));let Z=!1;if(E||U){const ee=Math.max(1,Math.ceil(S*3.25/.14)),oe=S*3.25/(ee*Math.hypot(E,U)),$=e.position,ue=(-Math.sin(ot)*E+Math.cos(ot)*U)*oe,Ce=(-Math.cos(ot)*E-Math.sin(ot)*U)*oe;for(let nt=0;nt<ee;nt++){const Qe=_o.slide($.x+ue,$.z+Ce);Qe&&Cn(Qe.x,Qe.z)?($.x=Qe.x,$.z=Qe.z):(Cn($.x+ue,$.z)?$.x+=ue:ue&&(Z=V.blocked($.x+ue,$.z,$,Pe)||Z),Cn($.x,$.z+Ce)?$.z+=Ce:Ce&&(Z=V.blocked($.x,$.z+Ce,$,Pe)||Z))}$.y=Pn($.x,$.z)+1.68,Ot()}It.explore(S),n(Z,S)}function Bs(S,C){yn.uniforms.pixelScale.value=t.getPixelRatio()*C/800,l.setSize(S,C),t.getPixelRatio()>1&&l.passes[1].setSize(S,C)}const Ws=Ii().then(()=>{r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0});function zn(S){if(It.renderRiver(l))return;Pe+=S,V.update(Pe),Eo.update(S,Pe),Mn.material.uniforms.worldToHull.value.copy(fe.matrixWorld).invert(),ua.update(Pe),fa.time.value=Pe,wn.time.value=Pe,Ao.intensity=18+1.8*Math.sin(Pe*5.5)+.7*Math.sin(Pe*9.7),As.material.opacity=.23+.04*Math.sin(Pe*1.4),ra.material.opacity=.39+.03*Math.sin(Pe*5),yn.uniforms.clock.value=Pe,Mn.material.uniforms.clock.value=Pe,ss.value=Pe,c(Pe);for(const U of Ds)U.uniforms.time.value=Pe;Rs(Pe),W(Pe),H.update(Pe),N(Pe);const C=q.smoothstep(-e.position.z,16.8,21.6);g.material.uniforms.night.value=C,g.material.uniforms.clock.value=Pe;const E=l.passes[1];E.strength=q.lerp(.28,.52,C),E.threshold=q.lerp(1.24,.77,C),l.render()}function Us(){yi(t,e,i,{outputTarget:l.readBuffer}),e.position.set(T.center(T.exit),T.terrace+1.68,T.exit),Ot(),zn(0),wa(4.2),zn(0)}return{ready:Ws,resize:Bs,frameArrival:wa,turnView:Es,move:Fs,render:zn,prepare:Us,games:It,leaveGame:It.leave}}export{Kl as finaleWorld};
