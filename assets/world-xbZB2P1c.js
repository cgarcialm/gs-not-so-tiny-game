import{V as le,f as O,aj as rn,Q as Ja,ap as Nn,c as Zn,d as be,aq as ho,S as Se,Z as Yn,ar as Qs,as as ao,at as es,a2 as $s,au as Ks,G as ie,P as Ne,r as K,s as de,a5 as bt,av as Js,i as Fe,ac as ts,e as We,n as Be,aw as Oe,o as Ye,_ as Qn,ax as $n,a1 as $e,C as Qe,ag as Ot,ay as eo,B as je,a as Ie,ae as gt,t as zo,az as dn,X as ei,aA as Kn,M as Dt,b as so,W as to,aB as oo,aC as io,T as ot,aD as Lt,aE as To,aF as ct,ah as ln,v as os,aG as ti,y as ns,l as ro,aH as po,aI as oi,R as ni,x as ai,aJ as si,am as as,aK as ii,aL as ri,aM as li,aN as ci,aO as fi,aP as hi,aQ as pi,aR as ui,aS as di,aT as mi,aU as gi,aV as vi,aW as xi,aX as bi,aa as wi,aY as lt,aZ as Mi,a_ as Ta,a$ as yi,b0 as Si,ai as ki,b1 as ss,b2 as is,I as Pi,J as Ci,$ as rs,q as cn,H as ls,p as cs,b3 as zi,b4 as Ti,O as _i,h as So,F as Di,b5 as go,b6 as No,u as Ai,b7 as Ii,b8 as Li}from"./index-CJXKrkRj.js";import{n as Ri}from"./sky-DYyVJCst.js";import{k as Ei,l as jo}from"./model-Dm6L2YyY.js";const vo=Array.from({length:16},(t,e)=>[Math.cos(e*Math.PI/8),Math.sin(e*Math.PI/8)]);function Fi(t){t.updateMatrix();const e=t.geometry.attributes.position,n=new le,a=vo.map(()=>-1/0);for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s).applyMatrix4(t.matrix);for(let o=0;o<vo.length;o++){const[i,l]=vo[o];a[o]=Math.max(a[o],i*n.x+l*n.z)}}return(s,o)=>{for(let i=0;i<vo.length;i++){const[l,r]=vo[i];if(s*l+o*r>a[i]+.14)return!1}return!0}}function Bi(t,e,n){const a=Math.cos(n),s=Math.sin(n),o=(c,f)=>a*(c-t)-s*(f-e),i=(c,f)=>s*(c-t)+a*(f-e),l=1.14,r=1.1,p=.16;return{contains(c,f){const m=Math.max(0,Math.abs(o(c,f))-l),h=Math.max(0,Math.abs(i(c,f))-r);return m*m+h*h<p*p},slide(c,f){const m=o(c,f),h=i(c,f),g=m-O.clamp(m,-l,l),d=h-O.clamp(h,-r,r),u=Math.hypot(g,d);if(u>=p||!u)return null;const v=(p+.001)/u-1;return{x:c+(a*g+s*d)*v,z:f+(a*d-s*g)*v}}}}const tt={x:-1.28,z:5.38,y:.18,yaw:0,halfWidth:.83,steps:12},ut={x:-9.38,z:-.8,y:.29,yaw:.55-Math.PI,halfWidth:.6,steps:12},fn=.19;function $t(t,e,n){const a=Math.cos(t.yaw),s=Math.sin(t.yaw);return{x:t.x+a*e-s*n,z:t.z-s*e-a*n}}function ko(t,e,n,a=0){const s=Math.cos(t.yaw),o=Math.sin(t.yaw),i=(e-t.x)*s-(n-t.z)*o,l=-(e-t.x)*o-(n-t.z)*s;return Math.abs(i)<=t.halfWidth+a&&l>=-.09-a&&l<=t.steps*fn+.09+a}function Rn(t){return{x:O.lerp(-3.04,-6.75,t),z:O.lerp(2.66,1.04,t)-.24*Math.sin(2*Math.PI*t),yaw:O.lerp(.35,.55,t)+.84*Math.sin(Math.PI*t)**2}}const{lerp:Wi,smootherstep:xo}=O,En=3.2,Fn=.88,Ui=t=>Math.atan2(Math.sin(t),Math.cos(t));function Ni(t){if(!t)return;const e=t.createGain();e.connect(t.destination),e.gain.value=.09;const n=rn(t,new URL("/gs-not-so-tiny-game/assets/soft-wooden-creak-BcP5dd5V.flac",import.meta.url),e),a=rn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e);return{board(){n.play(.2,1.08)},dip(s){a.play(.14,s,{offset:.08,duration:.86})}}}function ji({boat:t,paddle:e,line:n,posts:a,camera:s,waterY:o,getAudio:i,reduced:l,look:r}){const p=e.position.clone(),c=e.quaternion.clone(),f=new le,m=new le,h=new Ja,g=new le,d=new le;let u=!1,v=!1,x=0,P,M,w,b,y,C;function _(){return v||!ko(u?ut:tt,s.position.x,s.position.z,.12)?"":u?"Canoe back to the dock":"Canoe to the campsite"}function T(){if(!_())return!1;v=!0,x=0,g.copy(s.position),P=s.rotation.y,M=s.rotation.x;const k=Rn(u?1:0).yaw+(u?Math.PI:0);w=Ui(k-P),b=.93+.6*xo(Math.abs(w),.9,Math.PI),y=b+En+Fn;const I=u?tt:ut,D=$t(I,0,1.62);return d.set(D.x,I.y+.06+1.68,D.z),C??=Ni(i()),C?.board(),!0}function A(k,I){const D=x;v&&(x=l?y:Math.min(y,x+k));const F=v?O.clamp((x-b)/En,0,1):0,B=.5-.5*Math.cos(Math.PI*F),j=Rn(u?1-B:B),H=4*Math.PI*F,ee=v&&!l?xo(x,.25,b)*(1-xo(x,y-Fn,y-.2)):0,te=l?0:.022*Math.sin(I*1.6);if(t.position.set(j.x,o-.16+te,j.z),t.rotation.set(0,j.yaw,l?0:.012*Math.cos(I*1.18)+.025*ee*Math.sin(H),"YXZ"),v){const oe=u?-1:1,ce=(1-Math.sin(H))*.5;m.set(oe*.84,1.03+.39*ce,oe*(-.3-.54*Math.cos(H))),h.setFromEuler(new Nn(1.05,u?Math.PI+.55:.55,.21,"YXZ")),e.position.lerpVectors(p,m,ee),e.position.y+=.23*Math.sin(Math.PI*ee),e.quaternion.copy(c).slerp(h,ee);for(const Ge of[b,b+En/2])!l&&D<Ge&&x>=Ge&&C?.dip(Ge===b?1.12:1.03);const ve=xo(x,0,b),Le=xo(x,y-Fn,y);f.set(t.position.x+oe*.74*Math.sin(j.yaw),o+1.22+te,t.position.z+oe*.74*Math.cos(j.yaw)),s.position.lerpVectors(g,f,ve).lerp(d,Le);const re=P+w*ve+j.yaw-Rn(u?1:0).yaw;r(re+.13*Le,Wi(M,-.24,ve)+.08*Le),x===y&&(u=!u,v=!1,x=0)}t.updateMatrixWorld(!0),n.rope.visible=!v,v||n.update(u?a.camp:a.home,u)}return{prompt:_,board:T,update:A,get active(){return v}}}function Gi(t){const e=new Zn,n=new be(new ho(16,48,24),new Se({side:Yn,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(n);const a=new Qs(t),s=a.fromScene(e,.02,.1,35);return a.dispose(),n.geometry.dispose(),n.material.dispose(),s.texture}function Vi(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(126,130,14,128,128,123);n.addColorStop(0,"#fffbeb"),n.addColorStop(.56,"#f3edde"),n.addColorStop(.86,"#747061"),n.addColorStop(1,"#000"),e.fillStyle=n,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[a,s,o]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(a,s),e.rotate(o),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const l=i/17;for(const r of[-1,1]){const p=r*(.28+.72*Math.sin(l*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*l+6,22*l*l+p*.55,Math.abs(p)*.76,3.4,r*.87,0,2*Math.PI),e.fill()}}e.restore()}return new ao(t)}function Oi(t){const e=Vi();function n(o,i,l,r,p){const c=new es(o,i,22,p,.75,1.4);return c.position.set(...l),c.target.position.set(...r),c.map=e,t.add(c,c.target),c}const a=n("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),s=n("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return o=>{a.target.position.x=2.3+.2*Math.sin(.42*o),a.target.position.z=1+.09*Math.sin(.67*o+.5),s.target.position.x=-4.55+.09*Math.sin(.33*o+.8)}}const mn=new Ks,Io=new $s(mn);let Jn=!1,fs=!1,jn;mn.onStart=()=>{Jn=!0};mn.onError=()=>{fs=!0};mn.onLoad=()=>{Jn=!1,jn?.(),jn=void 0};function qi(){return new Promise((t,e)=>{const n=()=>fs?e(new Error("A finale texture could not load")):t();Jn?jn=n:n()})}const Xi="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",Hi="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",hs={value:0};function ps(t,e,n){const a=Io.load(t);a.colorSpace=bt,a.anisotropy=4;const s=new Js({map:a,color:e,alphaTest:.31,side:Fe,vertexColors:n});return s.onBeforeCompile=o=>{o.uniforms.windTime=hs,o.vertexShader=`uniform float windTime;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},s}const Zi=ps(Xi,"#eff4df",!0),Yi=ps(Hi,"#859fb4",!1);function us(){const t=new ie;for(let e=0;e<2;e++){const n=new Ne(6,9.6,1,3);n.translate(0,4.8,0),n.rotateY(e*Math.PI/2);const a=new be(n,Yi);t.add(a)}return t}function no(t,e,n,a,s,o,i,l){const r=new Ne(1,1,6,9),p=r.attributes.position,c=r.attributes.uv,f=[],m=new K("#305f62"),h=new K(l);for(let d=0;d<p.count;d++){const u=c.getX(d)*2-1,v=c.getY(d),x=u*s+Math.sin(v*Math.PI*.91)*i,P=a*(.25*Math.sin(Math.PI*v)-o*v+.24*v*v*v*v);p.setXYZ(d,x,P+(1-u*u)*a*.18*Math.sin(v*Math.PI)-u*u*s*.45,v*a);const M=m.clone().lerp(h,.24+.76*v);f.push(M.r,M.g,M.b)}r.setAttribute("color",new de(f,3)),r.computeVertexNormals();const g=new be(r,Zi);return g.position.set(.08*Math.sin(n*.62),n,.055*Math.cos(n*.91)),g.rotation.y=e,t.add(g),g}const Qi="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",ds="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",ea=Io.load(ds);ea.colorSpace=bt;ea.anisotropy=8;const ta=Io.load(Qi);ta.colorSpace=bt;ta.anisotropy=4;const $i=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),Ki=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),Ji=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),er=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),tr=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),or=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function oa(t,e,n=!1,a=!1){const s=n?"ground":e==="#b67441"?"planks":er.has(e)?"deck":tr.has(e)?"streamStone":Ki.has(e)?"masonry":$i.has(e)?"stone":Ji.has(e)?"wood":or.has(e)?"moss":null;return s&&(s==="streamStone"&&(t.flatShading=!1),t.customProgramCacheKey=()=>a?s+"-local":s,t.onBeforeCompile=o=>{o.uniforms.tileAtlas={value:ta},o.uniforms.paintedSurface={value:ea},o.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
    vec4 artP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      artP=instanceMatrix*artP;
    #endif
    pigmentPosition=(modelMatrix*artP).xyz; pigmentNormal=normalize(mat3(modelMatrix)*objectNormal);`),o.fragmentShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal; uniform sampler2D tileAtlas;uniform sampler2D paintedSurface;
`+o.fragmentShader,n&&(o.vertexShader=`attribute float campWear,gravel; varying float wornSoil,bankGravel;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wornSoil=campWear;bankGravel=gravel;`),o.fragmentShader=`varying float wornSoil,bankGravel;
`+o.fragmentShader);const i=s==="deck"?`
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
    `;s==="streamStone"&&(o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(.85,.40,wetRock),.96,mossCover);`)),(a||s==="planks"||e==="#e6ae69")&&(o.vertexShader=o.vertexShader.replace("pigmentPosition=(modelMatrix*artP).xyz","pigmentPosition=artP.xyz")),o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)}),t}function Pe(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const Bn=new Map;function q(t,e=!1){const n=t+String(e);Bn.has(n)||Bn.set(n,e?new We({color:t,side:Fe}):new Be({color:t,roughness:.87,flatShading:!0,side:Fe}));const a=Bn.get(n);return!e&&!a.userData.painted&&(oa(a,t),a.userData.painted=!0),a}function G(t,e,n,a=0,s=0,o=0){const i=new be(e,n);return i.position.set(a,s,o),i.castShadow=!0,i.receiveShadow=!0,t.add(i),i}function vt(t,e){const n=new je;return n.setAttribute("position",new de(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function ke(t,e,n,a,s,o,i=8){const l=new le().subVectors(n,e),r=G(t,new Ye(s,a,l.length(),i),o);return r.position.copy(e).addScaledVector(l,.5),r.quaternion.setFromUnitVectors(new le(0,1,0),l.normalize()),r}const L=(t,e,n)=>new le(t,e,n);function xe(t,e,n,a,s,o,i,l,r){const p=G(t,new ts(1,s>.36?1:0),l,e,n,a);return p.scale.set(s,o,i),p.rotation.set(.25*r(),r()*6,.25*r()),p}function xt(t,e,n,a,s){const o=[],i=[];for(const[h,g]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let d=0;d<8;d++){const u=(d+.5)*Math.PI/4,v=Math.cos(u),x=Math.sin(u),P=g*(1+.13*Math.sin(3*u+e*5)+.07*Math.cos(5*u+n*4));o.push(Math.sign(v)*Math.abs(v)**.69*P+s*h*.14,h+a*.33*v+.11*x+.068*Math.sin(u*3+e*8),Math.sign(x)*Math.abs(x)**.69*P)}for(let h=0;h<3;h++)for(let g=0;g<8;g++){const d=h*8+g,u=h*8+(g+1)%8;i.push(d,d+8,u,u,d+8,u+8)}for(let h=1;h<7;h++)i.push(24,24+h+1,24+h,0,h,h+1);const r=vt(o,i).toNonIndexed(),p=r.attributes.normal.clone();r.computeVertexNormals();const c=r.attributes.normal,f=new le,m=new le;for(let h=0;h<c.count;h++)m.fromBufferAttribute(c,h).lerp(f.fromBufferAttribute(p,h),.32).normalize(),c.setXYZ(h,m.x,m.y,m.z);t.geometry.dispose(),t.geometry=r}function ms(t=1,e=1.68){const n=new ie,a=Pe(t),s=q("#88472f"),o=8.5+a()+(e-1.68),i=(a()-.5)*.62,l=f=>L(i*f+.09*Math.sin(f*5),o*f,.13*Math.sin(f*3.8));for(let f=0;f<5;f++){const m=f/5,h=(f+1)/5;ke(n,l(m),l(h),.035+.4*(1-m)**1.25,.035+.4*(1-h)**1.25,s,12)}for(let f=0;f<7;f++){const m=f*.9+a()*.32,h=L(.43*Math.sin(m),.28,.43*Math.cos(m));ke(n,L(0,1.05,0),h,.23,.15,s),ke(n,h,L(.99*Math.sin(m),-.04,.99*Math.cos(m)),.15,.025,s)}const r=2.65+a()*.49,p=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let c=a()*6;for(let f=0;f<9;f++){const m=f/9,h=e+m*(o-e+.64),g=r*(1-m)**.78,d=f<6?8:6;c+=2.39;for(let u=0;u<d;u++){const v=c+u*2*Math.PI/d+a()*.3,x=g*(.78+a()*.37),P=h+a()*.37,M=.31+a()*.21;f<5&&ke(n,l(P/o),L(Math.sin(v)*x*.68,P-x*M*.48,Math.cos(v)*x*.68),.062,.018,s,7),no(n,v,P,x,x*.37,M,(a()-.5)*.34,p[(u+f)%4]);for(const w of[-1,1]){const b=.27+.08*a(),y=no(n,v+w*(.58+a()*.19),P+.08,x*.68,x*.22,M+.18,w*.1,p[(u+1)%4]);y.position.x+=Math.sin(v)*x*b,y.position.z+=Math.cos(v)*x*b,y.rotation.z=w*(.14+.1*a())}}}for(let f=0;f<8;f++){const m=no(n,f*Math.PI/4,o-.2,.71,.16,-.62,0,"#e5edae");m.position.x=i+.09*Math.sin(5),m.position.z=.13*Math.sin(3.8)}return n.name="Wind-shaped western cedar",n}function _a(t,e,n,a,s){const o=new Ot;o.absarc(0,0,t,n,a,!1),o.lineTo(Math.cos(a)*e,Math.sin(a)*e),o.absarc(0,0,e,a,n,!0),o.closePath();const i=s>.1?.039:.002,l=new eo(o,{depth:s-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return l.translate(0,0,-s/2+i),l}function nr(){const t=new ie,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],n=1.65,a=1.72,s=2.41;for(const d of[-1,1])for(let u=0;u<4;u++){const v=G(t,new Oe(.77+(u===0?.23:0),.398,1.48+(u===0?.25:0),2,.036),q(e[(u+(d+1))%5]),d*2.06,.21+u*.413,0);v.rotation.y=.012*Math.sin(u+d)}for(let d=0;d<15;d++){const u=d*Math.PI/15,v=(d+1)*Math.PI/15,x=d===7;G(t,_a(a-(x?.1:0),s+(x?.18:0),u+.004,v-.004,1.5+(x?.21:0)),q(e[d*3%5]),0,n,0),G(t,_a(a-.02,a+.028,u+.007,v-.007,.05),q("#ffbd49",!0),0,n,.755)}const o=q("#766047"),i=q("#b49263"),l=q("#574f4a"),r=q("#bca286");function p(d,u,v){const x=d.clone().lerp(u,.5),P=L(-(u.y-d.y),u.x-d.x,0).normalize().multiplyScalar(v),M=x.clone().add(P),w=x.clone().sub(P);G(t,vt([...d,...M,...u],[0,1,2]),l),G(t,vt([...d,...w,...u],[0,2,1]),r)}for(const d of[2,4,6,8,10,12]){const u=(d+.5)*Math.PI/15,v=(x,P)=>L(x*Math.cos(u)-P*Math.sin(u),n+x*Math.sin(u)+P*Math.cos(u),.753);p(v(1.86,0),v(2.25,0),.012);for(let x=0;x<3;x++)for(const P of[-1,1]){const M=1.91+x*.094;p(v(M,0),v(M+.11,P*(.1-x*.018)),.017)}}const c=new Ye(.125,.102,.33,6,4,!0),f=c.attributes.position,m=[];for(let d=0;d<f.count;d++){const u=f.getY(d)/.33+.5,v=Math.max(0,1-Math.abs(u-.38)*1.85);m.push(1.05+v*1.6,.41+v*.95,.09+v*.37)}c.setAttribute("color",new de(m,3));const h=new We({vertexColors:!0,side:Fe});for(const d of[-1,1]){const u=d*2.06;G(t,new Oe(.32,.11,.31,2,.019),o,u,1.36,.9),G(t,new Ye(.108,.075,.115,6),i,u,1.418,.93),G(t,c,h,u,1.62,.93);for(const[v,x,P,M]of[[1.46,.128,.036,o],[1.785,.153,.038,i],[1.815,.177,.025,o]])G(t,new Ye(x,x*.95,P,6),M,u,v,.93);G(t,new Qn(.188,.15,6),o,u,1.896,.93),G(t,new ho(.027,8,5),i,u,1.987,.93);for(let v=0;v<6;v++){const x=v*Math.PI/3;ke(t,L(u+.103*Math.sin(x),1.46,.93+.103*Math.cos(x)),L(u+.128*Math.sin(x),1.78,.93+.128*Math.cos(x)),.009,.008,o,5)}}const g=Pe(43);for(let d=0;d<37;d++){const u=.16+g()*2.82,v=s+.045;xe(t,v*Math.cos(u),n+v*Math.sin(u),g()*1.3-.65,.26+g()*.19,.11,.3,q(d%2?"#6f9748":"#90ad51"),g)}return t.name="Lantern arch",t}function ar(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],n=e.length,a=41*n,s=[],o=[],i=(c,f,m=!1)=>c*n+f+(m?a:0),l=(c,f,m,h)=>o.push(c,f,m,c,m,h);for(const c of[!1,!0])for(let f=0;f<=40;f++){const m=f/40,h=Math.sin(Math.PI*m)**.72,g=.032+.54*h,d=.42*(1-h);for(const[u,v]of e)s.push(u*g*(c?.93:1),d+v*(c?.54:.58)+(c?.048:0),(m-.5)*(c?4.09:4.15))}const r=new je;for(const c of[!1,!0]){const f=o.length;for(let m=0;m<40;m++)for(let h=0;h<n-1;h++){const g=i(m,h,c),d=g+1,u=d+n,v=g+n;c?l(g,v,u,d):l(g,d,u,v)}for(const m of[0,40]){const h=i(m,0,c);for(let g=1;g<n-1;g++)m===0!==c?o.push(h,h+g+1,h+g):o.push(h,h+g,h+g+1)}r.addGroup(f,o.length-f,c?1:0)}const p=o.length;for(let c=0;c<40;c++)for(const f of[0,n-1]){const m=i(c,f),h=m+n;f===0?l(m,h,h+a,m+a):l(h,m,m+a,h+a)}for(const c of[0,40]){const f=i(c,0),m=f+n-1;c===0?l(f,f+a,m+a,m):l(f,m,m+a,f+a)}return r.addGroup(p,o.length-p,2),r.setAttribute("position",new de(s,3)),r.setIndex(o),r.computeVertexNormals(),r}function sr(){const t=new ie,e=40,n=new $n({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),a=ar();G(t,a,[n,q("#b67441"),q("#d69855")]).name="Canoe hull";const s=(c,f)=>{const m=Math.sin(Math.PI*f/e)**.72;return L(c*(.032+.54*m),.594+.42*(1-m),(f/e-.5)*4.15)},o=[];for(let c=0;c<=e;c++)o.push(s(1,c));for(let c=e;c>=0;c--)o.push(s(-1,c));G(t,new $e(new Qe(o,!0),150,.033,8,!0),q("#d69855"));const i=o.map(c=>L(c.x*.983,c.y-.102,c.z));G(t,new $e(new Qe(i,!0),150,.012,6,!0),q("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)G(t,new Oe(.88,.048,.066,2,.011),q("#e6ae69"),0,.5,c+f*.078-.08);const l=new ie;l.name="Stowed paddle",l.position.set(-.025,.532,0),l.rotation.set(-.012,.12,0,"YXZ"),t.add(l),ke(l,L(0,.03,-1.17),L(0,0,.65),.023,.032,q("#d29b57"));const r=new Ot;r.moveTo(-.029,.55),r.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),r.quadraticCurveTo(-.15,1.27,0,1.31),r.quadraticCurveTo(.15,1.27,.134,1.06),r.bezierCurveTo(.14,.8,.06,.69,.029,.55),r.closePath();const p=new eo(r,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});p.rotateX(Math.PI/2),G(l,p,q("#b77642")),ke(l,L(-.062,.03,-1.17),L(.062,.03,-1.17),.026,.026,q("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const m of[-1,1])ke(t,L(0,.078,c),L(m*f,.47,c),.032,.032,q("#945432"),6)}return t.name="Red lake canoe",t}const{clamp:gn,lerp:et,smoothstep:Ct}=O,vn=Io.load(ds);vn.colorSpace=bt;vn.anisotropy=8;function ir(t,e){const o=p=>gn((-5.85-p)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:p=>{const c=o(p);return t+3.12*Math.sin(Math.PI*c)*Ct(c,0,.14)*Ct(1-c,0,.14)+.48*Ct(c,0,1)},floor:p=>et(e,.76,Ct(o(p),0,1)),width:p=>1.7+.2*Math.sin(o(p)*Math.PI)+.13*Math.cos(o(p)*Math.PI*2)}}function Da(t,e,n,a=!1,s=!1){return new Se({side:Fe,vertexColors:!0,transparent:a,uniforms:{slate:{value:vn},lamps:{value:t},clock:{value:0},exitPoint:{value:L(e,2.17,n)}},vertexShader:`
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
          float gloss=pow(max(0.,dot(n,normalize(l+look))),${a?"34.":"21."});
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
          ${a?`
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
        ${a?`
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
      }`})}const zt=3.2/(3.2+8.4);function xn(t,e){return Ct(-t,9.9,16.1)*Ct(t,e,e+1.85)}function na(t,e,n){const a=t.width(n),s=a*(1-zt),o=gn((Math.abs(e-t.center(n))-a*zt)/s,0,1);return xn(n,t.exit)*s*(1-Math.sqrt(1-o*o))}function rr(t,e,n){const a=t.width(n),s=(e-t.center(n))/a,o=.016+a*(1-zt)*xn(n,t.exit);return o+(3.12-o)*Math.sqrt(Math.max(0,1-s*s))-na(t,e,n)}function gs(t){const e=Math.PI*gn((t-.2)/.6,0,1);return new Ie(1.72*Math.cos(e),t<.2||t>.8?et(-.1,1.65,Math.min(t,1-t)/.2):1.65+1.72*Math.sin(e))}function Aa(t,e,n=!1,a=!1){const{entrance:s,exit:o,center:i,width:l,floor:r}=t,p=n?a?56:18:30,c=74,f=[],m=[],h=[],g=[],d=c+(n&&a?6:0);for(let x=0;x<=d;x++){const P=Math.min(1,x/c),M=et(s,o,P)-Math.max(0,x-c)*.22;for(let w=0;w<=p;w++){const b=w/p,y=b*Math.PI,C=a?Ct(-M,10.7,16.1):0,_=(1-C)*(.095*Math.sin(w*8.3+x*3.1+Math.sin(x*4.6-w*.21))+.067*Math.cos(w*2.2-x*.73+Math.sin(w*1.6+x*.47))),T=l(M);if(n){const k=Math.abs(2*b-1),I=k<.25?zt*k/.25:zt+(1-zt)*Math.sin((k-.25)/.75*Math.PI/2),D=et((b*2-1)*(T+.22),Math.sign(2*b-1)*T*I,C),F=i(M)+D,j=.016+(.012*Math.sin(F*6.1+M*4.1)*Math.sin(M*8.4)-.018*Math.cos((b-.5)*6.3))*(1-C)+(a?na(t,F,M):0);f.push(F,r(M)+j,M),g.push(D/T,j)}else{const k=et(Math.sign(Math.cos(y))*Math.abs(Math.cos(y))**.72,Math.cos(y),C),I=_*(.68+.32*Math.sin(y)),D=-.08+(3.17+_*.65+.08*Math.sin(P*12))*Math.sin(y)**.71,F=.016+T*(1-zt)*xn(M,o),j=et(D,(3.12-.016)*Math.sin(y)+.016,C)+(a?(F-.016)*(1-Math.sin(y)):0),H=Ct(s-M,.12,2.6),ee=gs(b);f.push(i(M)+et(ee.x,k*(T+I),H),r(M)+et(ee.y,j,H),M+.078*Math.sin(w*4.4+x*.31)*Math.sin(P*Math.PI)*(1-C)*H),g.push(k,j)}const A=.76+.19*Math.sin(x*.93+w*.78)+.043*Math.cos(w*13+x*18);if(h.push(A*(n?.27:.37),A*(n?.25:.35),A*(n?.32:.42)),x<d&&w<p){const k=x*(p+1)+w,I=k+p+1;m.push(k,k+1,I,k+1,I+1,I)}}}const u=new je;u.setIndex(m),u.setAttribute("position",new de(f,3)),u.setAttribute("color",new de(h,3)),u.setAttribute("sectionCoords",new de(g,2)),u.computeVertexNormals();const v=u.toNonIndexed();if(u.dispose(),!n){const x=v.attributes.normal.clone(),P=L(0,0,0),M=L(0,0,0);v.computeVertexNormals();const w=v.attributes.normal;for(let b=0;b<w.count;b++)P.fromBufferAttribute(w,b),M.fromBufferAttribute(x,b),P.lerp(M,.33).normalize(),w.setXYZ(b,P.x,P.y,P.z)}return new be(v,e)}function lr(){const t=new Be({color:"#7d8191",flatShading:!0,roughness:.86});return t.onBeforeCompile=e=>{e.uniforms.slateMap={value:vn},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},t}function Ia(t,e,n,a){const s=e?t.entrance:t.exit,o=e?1:-1,i=[],l=[],r=40;for(let f=0;f<5;f++)for(let m=0;m<=r;m++){const h=m/r,g=h*Math.PI,d=e?gs(h):new Ie(t.width(s)*Math.cos(g),.016+3.104*Math.sin(g));!e&&!n&&(d.x=t.width(s)*Math.sign(Math.cos(g))*Math.abs(Math.cos(g))**.72,d.y=-.08+3.17*Math.sin(g)**.71);const u=new Ie(d.x,Math.max(0,d.y-(e?1.65:0))).normalize(),v=.48*Math.sin(7*g+.35)+.25*Math.sin(13*g+.8),x=[e?.22:n?.115:0,.69,1.78,3.45,3.9][f],P=[0,.055,.26,.48,.5][f]*v,M=d.x+u.x*(x+P)*(f>1?1.34:1),w=d.y+u.y*(x+P)-(1-Math.sin(g))**8*(f?.75:.2),b=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?P:0);if(i.push(t.center(s)+M,t.floor(s)+w,s+o*b),f&&m){const y=f*(r+1)+m,C=y-r-1;e?l.push(C-1,y-1,C,C,y-1,y):l.push(C-1,C,y-1,C,y,y-1)}}const p=new je;p.setAttribute("position",new de(i,3)),p.setIndex(l),p.computeVertexNormals();const c=new be(p,a);return c.receiveShadow=!0,c.castShadow=!0,c}function La(t){t.updateMatrixWorld(!0);const e=new Map;t.traverse(a=>{if(!a.isMesh)return;const s=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();s.applyMatrix4(a.matrixWorld),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(s)});const n=new ie;for(const[a,s]of e){const o=dn(s);o&&G(n,o,a),s.forEach(i=>i.dispose())}return n}function cr(t){const e=Pe(407),n=[],a=[];for(let l=0;l<93;l++){const r=et(t.entrance-.85,t.exit+1.5,e());n.push(t.center(r)+(e()-.5)*2.4,t.floor(r)+.18+e()*2.2,r),a.push(e()*15)}const s=new je;s.setAttribute("position",new de(n,3)),s.setAttribute("phase",new de(a,1));const o={value:0},i=new Se({transparent:!0,depthWrite:!1,blending:gt,uniforms:{clock:o},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new zo(s,i),clock:o}}function fr(t,e,n=!1,a){const{entrance:s,exit:o,center:i,floor:l,width:r}=e,p=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((b,y)=>L(i(b)+(y%2?1:-1)*(r(b)-.31),l(b)+1.68,b)),c=Da(p,i(o),o,!1,n),f=Da(p,i(o),o,!0,n),m=Aa(e,f,!0,n);m.renderOrder=-1,t.add(Aa(e,c,!1,n),m);const h=new ie,g=Pe(813),d=lr();t.add(Ia(e,!0,n,d),Ia(e,!1,n,d));function u(b,y,C,_,T,A){const k=xe(h,b,y,C,_,T,A,d,g);return xt(k,g(),g(),g(),g()),C>s-1&&y-T<l(s)+1.7&&a?.(k),k}for(const b of[s,o]){const y=b===s,C=b+(y?-.22:.15),_=l(b),T=i(b);for(const A of[-1,1])for(let k=0;k<4;k++){const I=T+A*(4.31+k*1.46),D=et(4.8,2.7,k/3);u(I,_+D*.47,C+(y?-.58:.63),1.16+k*.28,D*.59,1.45+k*.28),u(I+.26*A,_+.43,C+(y?.42:-.48),1.17,.69,1.4)}for(let A=0;A<5;A++){const k=A-2,I=T+k*1.53;u(I,_+5.15+(.8-.17*Math.abs(k)),C+(y?-1:1),1.05,1.2+.18*(2-Math.abs(k)),1.63),y&&u(I+.23,_+5.53+(.35-.3*Math.abs(k)),C-1.1,1.18,1.22,1.66)}}for(let b=0;b<21;b++){const y=et(s-1.7,o+1.4,b/20),C=i(y);u(C,l(y)+5,y,2.6,1.01,1.27);for(const _ of[-1,1])u(C+_*4.55,l(y)+1.88,y,1.25,2.33,1.41)}const v=new ie,x=q("#43383b"),P=new We({color:new K(5.8,2.35,.51)}),M=new We({color:"#674136"});if(p.forEach(b=>{if(n&&b.z<-13.5)return;const y=Math.sign(b.x-i(b.z));G(v,new Oe(.09,.54,.3,1,.028),M,b.x+y*.2,b.y,b.z),G(v,new Ye(.081,.074,.23,9),P,b.x,b.y,b.z);for(const C of[-1,1])G(v,new Ye(.1,.1,.047,9),x,b.x,b.y+C*.13,b.z);for(const C of[0,2.094,4.188]){const _=b.x+.077*Math.cos(C),T=b.z+.077*Math.sin(C);ke(v,L(_,b.y-.13,T),L(_,b.y+.13,T),.009,.009,x,5)}}),n){const b=(_,T)=>new Ie((r(o)+T)*Math.cos(_),-.06+(3.1+T)*Math.sin(_)),y=["#888577","#aaa390","#99978c","#b6aa95"].map(_=>q(_));for(let _=0;_<21;_++){const T=_*Math.PI/21+.005,A=(_+1)*Math.PI/21-.005,k=_===10?.34:.24,I=new Ot([b(T,0),b(A,0),b(A,k),b(T,k)]),D=new eo(I,{depth:_===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});G(v,D,y[_%4],i(o),l(o),o-.11)}const C=new We({color:new K(4.8,2.37,.65)});for(let _=-15.5;_>o+.3;_-=2.15)for(const T of[-1,1]){const A=.016+r(_)*(1-zt)*xn(_,o),k=Math.asin(gn((1.55-A)/(3.12-A),0,1)),I=i(_)+T*(r(_)*Math.cos(k)-.07),D=l(_)+1.55,F=Math.atan2(i(_+.05)-i(_-.05),.1),B=G(v,new Oe(.13,.19,.79,2,.035),x,I,D,_),j=G(v,new Oe(.06,.105,.64,2,.021),C,I-T*.073*Math.cos(F),D,_+T*.073*Math.sin(F));B.rotation.y=j.rotation.y=F}}const w=cr(e);return t.add(La(h),La(v),w.cloud),b=>{c.uniforms.clock.value=b,f.uniforms.clock.value=b,w.clock.value=b}}const hr=["111111","011010","101101","110011","011010","101101","111111"],pr=["1010101","1101011","1010101","1010101","1101011","1010101"];function ur(t,e){const n=document.createElement("canvas"),a=document.createElement("canvas"),s=1600;n.width=a.width=s,n.height=a.height=s;const o=n.getContext("2d"),i=a.getContext("2d");o.scale(2,2),i.scale(2,2),o.lineJoin=o.lineCap=i.lineJoin=i.lineCap="round",o.fillStyle="#0a1029",o.fillRect(0,0,800,800);const l=o.createRadialGradient(401,415,45,401,415,375);l.addColorStop(0,"#26344d"),l.addColorStop(.6,"#17243d"),l.addColorStop(1,"#0a1029"),o.fillStyle=l,o.fillRect(0,0,800,800),o.fillStyle="#364454";for(let T=18;T<800;T+=18)for(let A=18;A<800;A+=18)o.fillRect(A,T,1.7,1.7);const r=T=>T.map(([A,k])=>[800-A,k]);function p(T,A,k){o.beginPath(),T.forEach(([I,D],F)=>o[F?"lineTo":"moveTo"](I,D)),o.strokeStyle=A,o.lineWidth=k,o.stroke()}function c(T,A){o.beginPath(),T.forEach(([k,I],D)=>o[D?"lineTo":"moveTo"](k,I)),o.closePath(),o.fillStyle=A,o.fill()}function f(T,A,k=5){p(T,"#100f25",k+8),p(T,"#38506a",k+3),p(T,A,k)}function m(T){const A=T.slice(1).map(([D,F],B)=>Math.hypot(D-T[B][0],F-T[B][1])),k=A.reduce((D,F)=>D+F,0);let I=0;for(let D=0;D<A.length;D++){const F=T[D],B=T[D+1],j=i.createLinearGradient(...F,...B),H=ee=>"rgb("+Math.round(ee/k*255)+",255,0)";j.addColorStop(0,H(I)),I+=A[D],j.addColorStop(1,H(I)),i.strokeStyle=j,i.lineWidth=4,i.beginPath(),i.moveTo(...F),i.lineTo(...B),i.stroke()}}const h=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],g="#69dfed",d="#af98fc",u="#e6a368",v=[...h,...r(h).reverse().slice(1)];c(v,"#10182e"),f(h,g,7),f(r(h),d,7);const x=[[183,165],[193,288],[212,308],[239,308],[251,294]],P=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[T,A]of[k=>k,r].entries()){const k=T?d:g;f(A(x),k,4.5),p(A(P),T?"#af6f9e":u,4);const I=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],D=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];f(A(I),k),f(A(D),k,5),p(A([[242,556],[273,556],[300,583],[319,583]]),T?"#a681d6":"#be805b",4)}const M=[60,87,116,141,159,176,188],w=[245,261,278,294,310,326,341],b=(T,A)=>{const k=(T-3)/3;return[400+k*M[A],w[A]+Math.abs(k)*(28-A*1.4)+Math.max(0,A-3)*4*(1-Math.abs(k))]};hr.forEach((T,A)=>[...T].forEach((k,I)=>{k==="1"&&p([b(I,A),b(I+1,A)],A===3?"#ab9bd4":"#497c9d",A===3?4:3.4)})),pr.forEach((T,A)=>[...T].forEach((k,I)=>{if(k==="1"){const D=b(I,A),F=b(I,A+1),B=(D[1]+F[1])*.5;p([D,[D[0],B],[F[0],B],F],I===3?"#dbad79":"#7096ba",4)}}));for(const[T,A]of[k=>k,r].entries()){const k=T?d:g,I=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];f(A(I),T?"#bc94d5":u,6);const D=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];c(A(D),"#090e20"),p(A(D),T?"#9d85d5":"#71b8c9",5);const F=A([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),B=o.createLinearGradient(0,377,0,426);B.addColorStop(0,"#bc7b36"),B.addColorStop(.48,"#ffd16a"),B.addColorStop(1,"#cca147"),c(F,B),c(A([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),c(A([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),p(A([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),k,4),p(A([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),T?"#ae8ace":"#aadcdf",4.7),p(A([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const te=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[oe,ce]of te.entries()){const ve=A(ce);f(ve,oe===0?k:oe===1?"#8cabc8":"#6971a3",oe===0?5.2:3.5);const[Le,re]=ve.at(-1);o.fillStyle=oe===0?k:"#8497bd",o.fillRect(Le-3,re-3,6,6)}m(A(te[0]).reverse()),m(A(I)),p(A([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),p(A([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}c([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),p([[375,455],[425,455]],"#f3ba9b",4),p([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),f([[172,154],[278,249],[278,267],[293,280],b(0,2)],"#e0aa73",4);const y=new ao(n),C=new ao(a);y.colorSpace=bt,y.anisotropy=C.anisotropy=8;const _=new We({map:y});return _.customProgramCacheKey=()=>"smush-circuit-portrait",_.onBeforeCompile=T=>{T.uniforms.routeMask={value:C},T.uniforms.muralTime=t,T.uniforms.expression=e,T.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;uniform vec4 expression;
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
    `)},_}class qt extends be{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ei;const a=this,s=n.color!==void 0?new K(n.color):new K(8355711),o=n.textureWidth||512,i=n.textureHeight||512,l=n.clipBias||0,r=n.shader||qt.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,c=new Kn,f=new le,m=new le,h=new le,g=new Dt,d=new le(0,0,-1),u=new so,v=new le,x=new le,P=new so,M=new Dt,w=this.camera,b=new to(o,i,{samples:p,type:oo}),y=new Se({name:r.name!==void 0?r.name:"unspecified",uniforms:io.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});y.uniforms.tDiffuse.value=b.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(C,_,T){if(m.setFromMatrixPosition(a.matrixWorld),h.setFromMatrixPosition(T.matrixWorld),g.extractRotation(a.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),v.subVectors(m,h),v.dot(f)>0===!0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(m),g.extractRotation(T.matrixWorld),d.set(0,0,-1),d.applyMatrix4(g),d.add(h),x.subVectors(m,d),x.reflect(f).negate(),x.add(m),w.position.copy(v),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(f),w.lookAt(x),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(a.matrixWorld),c.setFromNormalAndCoplanarPoint(f,m),c.applyMatrix4(w.matrixWorldInverse),u.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const k=w.projectionMatrix;P.x=(Math.sign(u.x)+k.elements[8])/k.elements[0],P.y=(Math.sign(u.y)+k.elements[9])/k.elements[5],P.z=-1,P.w=(1+k.elements[10])/k.elements[14],u.multiplyScalar(2/u.dot(P)),k.elements[2]=u.x,k.elements[6]=u.y,k.elements[10]=u.z+1-l,k.elements[14]=u.w,a.visible=!1;const I=C.getRenderTarget(),D=C.xr.enabled,F=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(_,w),C.xr.enabled=D,C.shadowMap.autoUpdate=F,C.setRenderTarget(I);const B=T.viewport;B!==void 0&&C.state.viewport(B),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),a.material.dispose()}}}qt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const hn=3,Ra=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Go(t,e){return new We({color:new K(t).multiplyScalar(e)})}function vs(t,e,n,a,s,o){const i=new be(e,n);return i.position.set(a,s,o),i.layers.enable(hn),t.add(i),i}function it(t,e,n,a,s,o,i,l,r=.08){return vs(t,new Oe(o,i,l,1,Math.min(r,o*.25,i*.25,l*.25)),e,n,a,s)}function Ea(t,e,n,a,s,o){const i=new Se({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new K(n)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),l=new be(new Ne(t,e),i);return l.position.set(a,s,o),l.renderOrder=3,l}function dr(t,e){const n=new Be({color:t,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),a=new K(e%2===1?"#79547b":"#506c9e"),s=new K(e%2===1?"#361a58":"#263d6b");return n.customProgramCacheKey=()=>"maze-tower",n.onBeforeCompile=o=>{o.uniforms.towerRim={value:a},o.uniforms.towerDusk={value:s},o.vertexShader=`varying vec3 cityWorld;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},n}function mr(t,e,n){const a=new ie,s=Pe(40404),o=Ra.map(M=>Go(M,2.48)),i=Ra.map(M=>Go(M,.74)),l=["#171e38","#231d36","#15223b","#201e39"].map(dr),r=["#2d3065","#353072","#323874","#293664"].map(M=>Go(M,.77)),p=["#345488","#6b49a6","#235777","#a75f58"].map(M=>Go(M,.79)),c=new Map;function f(M,w,b,y,C,_,T){c.has(M)||c.set(M,[]),c.get(M).push({x:w,y:b,z:y,sx:C,sy:_,sz:T})}function m(M,w,b,y,C,_,T=0){const A=_>=30,k=(A?r:l)[_%4],I=_*7%5,D=b*(.39+.29*s()),F=y*(.14+.2*s()),B=T+y*.38;it(a,k,M,B,w,b,y*.76,C,.16),it(a,k,M+b*.09,T+y*.77,w-.39,b*.79,y*.35,C*.9,.15),it(a,k,M-b*.07,T+y*.92+F*.1,w-.43,D,F,C*.7,.19),f(i[I],M-b*.07,T+y*.92+F*.61,w-.43,D*.98,.075,C*.7);const j=2+_%3;for(let te=0;te<j;te++){const oe=T+y*(.22+.21*te);f(i[(I+1)%5],M,oe,w+C*.502,b*1.02,.045,.036),te%2===0&&f(i[I],M+b*.498,oe,w,.038,.047,C*.98)}for(const te of[-1,1]){const oe=M+te*b*.394;f(o[I],oe,T+y*.36,w+C*.514,.045,y*.63,.033),_%3!==1&&f(i[(I+1)%5],oe+te*.12,T+y*.39,w+C*.518,.023,y*.56,.023)}const H=Math.max(5,Math.round(y*.86)),ee=3+Math.floor(b*.65);for(let te=0;te<H;te++)for(let oe=0;oe<ee;oe++){if(s()>.77)continue;const ce=(oe+.5)/ee-.5,ve=T+(te+.95)/H*y*.69,Le=s()>.895?(A?i:o)[(_+oe)%5]:p[(_+te)%4];f(Le,M+ce*b*.76,ve,w+C*.503,b/ee*.44,.093+s()*.096,.019),_%4===2&&oe===ee-1&&te%3===0&&f(i[I],M+b*.506,ve,w+.08,.02,.12,C*.57)}if(_%3===1){const te=y*.14;f(i[I],M+b*.12,T+y+te*.53,w-.43,.037,te,.037),f(o[I],M+b*.12,T+y+te*1.04,w-.43,.085,.09,.085)}}for(let M=0;M<22;M++){const w=-51+M*4.79+(s()-.5)*2.7,b=-78-s()*10,y=2.65+s()*3.5,C=11+s()*15;m(w,b,y,C,2.4+s()*3.1,M+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([M,w,b,y],C)=>m(M,w,b,y,3.6+C%3*.75,C+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([M,w,b,y],C)=>m(M,w,b,y,2.1+C%2*1,C,e-1.3));for(const[M,w,b,y]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){it(a,l[0],M,w,b,y,.5,1.46,.14),f(i[0],M,w+.13,b+.737,y,.042,.034),f(i[3],M,w-.175,b+.737,y,.027,.027);for(let C=0;C<Math.round(y*1.5);C++){const _=M-y*.48+C*.64;f(p[C%4],_,w+.012,b+.747,.39,.15,.022)}}for(const[M,w,b,y,C,_]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){it(a,l[0],M,w,b,y,C,.16,.12);for(const k of[-1,1])f(i[_],M+k*y*.47,w,b+.103,.029,C*.86,.026),f(i[_],M,w+k*C*.435,b+.103,y*.86,.029,.026);const T=new ot(Math.min(y,C)*.22,.022,7,30);vs(a,T,o[_],M,w+C*.12,b+.115).scale.set(1,.74,1);for(let k=0;k<4;k++)f(k%2?o[_]:i[_],M-.12+k*.1,w-C*.205,b+.115,.063,.105+k*.027,.021)}const d=n(a);for(const M of d.children)M.castShadow=M.receiveShadow=!1,M.layers.enable(hn);t.add(d);const u=new Dt,v=new Lt,x=new To(1,1,1);for(const[M,w]of c){const b=new ct(x,M,w.length);b.layers.enable(hn),w.forEach(({x:y,y:C,z:_,sx:T,sy:A,sz:k},I)=>{v.position.set(y,C,_),v.scale.set(T,A,k),v.updateMatrix(),u.copy(v.matrix),b.setMatrixAt(I,u)}),t.add(b)}t.add(Ea(94,18,"#3830a6",-3,1.5,-76.5),Ea(58,12,"#5634a8",0,1.6,-61.5));const P=[];for(let M=0;M<13;M++){const w=new ie,b=M%5;it(w,l[0],0,0,0,.82,.15,.31,.055),it(w,o[b],.13,.008,.162,.3,.05,.032,.01),it(w,i[b],-.79,-.012,0,1.36,.019,.048,.006),it(w,o[b],-.42,-.013,0,.64,.032,.051,.008),it(w,o[(b+1)%5],.33,.014,0,.15,.06,.17,.018),t.add(w),P.push({hull:w,band:M%3,bias:M<3?[.46,.56,.38][M]:s(),speed:.026+s()*.022,near:M<3,direction:M%3===0?-1:1})}return M=>{for(const{hull:w,band:b,bias:y,speed:C,direction:_,near:T}of P){const A=(y+M*C)%1,k=(T?-48.5-b*1.28:-57-b*7.1)+Math.sin(A*Math.PI)*2.3,I=e+(T?4.9+b*1.08:5.8+b*5.4)+y*1.4;w.position.set((A-.5)*(T?60:95)*_,I,k),w.rotation.y=_>0?0:Math.PI}}}function gr(t,e,n,a){const s=new ln(a),o=qt.ReflectorShader,i=new qt(s,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:o.uniforms,vertexShader:`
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
      `}}),l=i.onBeforeRender;return i.onBeforeRender=function(r,p,c){c===e&&c.position.z<-20.5&&l.call(this,r,p,c)},i.camera.layers.set(hn),i.position.set(0,n+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=gt,i.material.depthWrite=!1,i.renderOrder=1,t.add(i),i.camera}const Po=4,bn=2.54,wn=1.64;function vr(t,e){const n=Math.floor(e/wn);return[Math.floor(t/bn+Math.abs(n%2)*.5),n]}const xr=5.35,Vo=-36.05,xs=1.55,bs=6.95,ws=(xs+bs)/2,Fa=ws-2.175,br=ws+2.175,Qo=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],$o=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],Gn=[[8.7,-47],[-9,-47],[-9,-26]],wr=[[0,1.28,Qo],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,$o],[2,1.46,Gn],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Vo],[Fa,Vo]]],[2,xr,[[Fa,Vo],[br,Vo]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],Ko=wr.flatMap(([t,e,n,a=!1])=>n.slice(1).map(([s,o],i)=>{const[l,r]=n[i],p=Math.hypot(s-l,o-r);return{ax:l,az:r,bx:s,bz:o,dx:(s-l)/p,dz:(o-r)/p,length:p,zone:t,h:e,mural:a,bays:a?1:Math.max(1,Math.round(p/2.95))}}));function Mr(t,e){return Ko.some(({ax:n,az:a,dx:s,dz:o,length:i})=>{const l=Math.max(0,Math.min(i,(t-n)*s+(e-a)*o));return Math.hypot(t-n-s*l,e-a-o*l)<.63})}function yr(t,e){const s=new Uint8Array(491520),o=e.map(c=>new K(c)),i=16,l=384/i,r=Array.from({length:l*320/i},()=>[]);for(const c of t){const{ax:f,az:m,bx:h,bz:g}=c,d=Math.max(0,Math.floor((Math.min(f,h)-6+12)/32*l)),u=Math.min(l-1,Math.floor((Math.max(f,h)+6+12)/32*l)),v=Math.max(0,Math.floor((Math.min(m,g)-6+51)/30*320/i)),x=Math.min(320/i-1,Math.floor((Math.max(m,g)+6+51)/30*320/i));for(let P=v;P<=x;P++)for(let M=d;M<=u;M++)r[P*l+M].push(c)}for(let c=0;c<320;c++)for(let f=0;f<384;f++){const m=-12+32*(f+.5)/384,h=-51+30*(c+.5)/320;let g=.008,d=.007,u=.024,v=6;for(const P of r[Math.floor(c/i)*l+Math.floor(f/i)]){const{ax:M,az:w,dx:b,dz:y,length:C,zone:_}=P,T=O.clamp((m-M)*b+(h-w)*y,0,C),A=m-M-b*T,k=h-w-y*T,I=Math.sqrt(A*A+k*k);if(v=Math.min(v,I),I>5.6)continue;const D=Math.max(0,I-.44),F=(.62+.38*Math.cos(T/C*P.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-D*D*.64)+.16*Math.exp(-D*.78)),B=o[_];g+=B.r*F,d+=B.g*F,u+=B.b*F}const x=(c*384+f)*4;s[x]=Math.min(255,g*195),s[x+1]=Math.min(255,d*195),s[x+2]=Math.min(255,u*195),s[x+3]=Math.round(Math.min(1,v/6)*255)}const p=new os(s,384,320,ti);return p.minFilter=p.magFilter=ns,p.needsUpdate=!0,p}function Sr(t,e,n){const a=new Be({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return a.customProgramCacheKey=()=>"maze-machined-deck",a.onBeforeCompile=s=>{s.uniforms.irradiance={value:t},s.uniforms.deckClock=e,s.uniforms.trailTile=n,s.vertexShader=`varying vec3 deckWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform sampler2D irradiance; uniform float deckClock; uniform vec4 trailTile; varying vec3 deckWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
    `)},a}function kr(t,e,n,a){return new Se({uniforms:{clock:a,ink:{value:new K(t)},fringe:{value:new K(e)}},vertexShader:`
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
      }`})}function Pr(t,e){return new Se({uniforms:{clock:t,well:e},vertexShader:`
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
    }`})}function Cr(t,e,n){t.customProgramCacheKey=()=>"maze-anodized-metal",t.onBeforeCompile=a=>{a.uniforms.mazeLight={value:e},a.uniforms.deckY={value:n},a.vertexShader=`varying vec3 casingWorld;
`+a.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
casingWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`uniform sampler2D mazeLight;uniform float deckY;varying vec3 casingWorld;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec2 coords=(casingWorld.xz-vec2(-12.,-51.))/vec2(32.,30.);
      vec3 bounce=texture2D(mazeLight,clamp(coords,0.,1.)).rgb;
      float up=casingWorld.y-deckY;
      float grazing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.4);
      float facing=.65+.35*abs(inverseTransformDirection(normal,viewMatrix).x);
      float lobe=exp(-abs(up-1.18)*1.9)+.52*exp(-abs(up-.17)*3.);
      totalEmissiveRadiance+=bounce*facing*((.033+.098*lobe)+.16*grazing);
    `)}}const bo=["#29dcf2","#846cff","#cf50af","#a78ada"],zr=["#8984ff","#ee8cdb","#ff93c4","#ffca82"];function Zt(t,e=1){return new We({color:new K(t).multiplyScalar(e)})}function Yt(t,e,n){return new Be({color:t,roughness:e,metalness:n,envMapIntensity:.67})}function Tr(t,e,n){const a=t*.5,s=e*.5,o=Math.min(n,e*.4,t*.21),i=new Ot;return i.moveTo(-a+o,-s),i.lineTo(a-o*.42,-s),i.lineTo(a,-s+o*.42),i.lineTo(a,s-o),i.lineTo(a-o,s),i.lineTo(-a+o*.42,s),i.lineTo(-a,s-o*.42),i.lineTo(-a,-s+o),i.closePath(),i}function _r(t,e,n,a){const s=e.terrace,o=new ie,i=new Map,l={value:0},r=Yt("#263351",.37,.56),p=Yt("#465473",.36,.63),c=Yt("#121b32",.46,.41),f=Yt("#848aa2",.27,.72),m=["#22586c","#494580","#664060","#665460"].map(R=>Yt(R,.32,.55)),h=bo.map(R=>Zt(R,2.2)),g=bo.map(R=>Zt(R,.63)),d={tile:{value:new so},well:{value:0},cat:{value:new so(0,0,0,0)}},u=Yt("#101044",.59,.18),v=Zt("#79a0ff",1.64),x=ur(l,d.cat),P=bo.map((R,N)=>kr(R,zr[N],N,l)),M=yr(Ko,bo),w=Sr(M,l,d.tile);for(const R of[r,p,c,f,...m])Cr(R,M,s);const b=new Map,y=new Map,C=new ie,_=new ie;let T=i;function A(R,N,W,V,Y,Q=0){Q&&R.rotateY(Q),R.translate(W,V,Y),T.has(N)||T.set(N,[]);const J=R.index?R.toNonIndexed():R;T.get(N).push(J),R.index&&R.dispose()}function k(R,N,W,V,Y,Q,J,pe=.025,ne=0){const Ce=pe?new Oe(V,Y,Q,1,Math.min(pe,V*.24,Y*.24,Q*.24)):new To(V,Y,Q);A(Ce,J,R,N,W,ne)}const I=e.center(e.exit),D=-26.26,F=[[I-2.63,D],[I+2.63,D]],B=[...Qo,...F,...$o,...Gn.slice(1,-1)],j=new Ot(B.map(([R,N])=>new Ie(R,-N))),H=new eo(j,{depth:.56,bevelEnabled:!1});H.rotateX(-Math.PI/2),A(H,r,0,s-.56,0);const ee=new ln(j);ee.rotateX(-Math.PI/2),A(ee,w,0,s+.003,0);function te(R,N){let W=!1;for(let V=0,Y=B.length-1;V<B.length;Y=V++){const[Q,J]=B[V],[pe,ne]=B[Y];J>N!=ne>N&&R<Q+(N-J)*(pe-Q)/(ne-J)&&(W=!W)}return W}const oe=[[Qo.at(-1),F[0]],[F[1],$o[0]]];for(const[[R,N],[W,V]]of oe){const Y=Math.hypot(W-R,V-N),Q=-Math.atan2(V-N,W-R);k((R+W)/2,s+.16,(N+V)/2,Y,.32,.18,p,.03,Q),k((R+W)/2,s+.325,(N+V)/2,Y,.022,.11,v,.008,Q)}k(I,s-.17,-24.65,5.55,.34,4.76,r),k(I,s-.047,-24.65,5.5,.098,4.73,w),k(2.5,s-.94,-40,47,.18,39,Zt("#10122f"),.07);for(const R of[-1,1]){const N=I+R*2.63;k(N,s+.19,-24.59,.19,.38,4,p),k(N,s+.39,-24.59,.08,.035,3.98,h[0],.012)}function ce(R,N,W,V,Y,Q,J,pe,ne,Ce){const ye=Tr(Q,J,pe),Re=ne?new eo(ye,{depth:ne,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new ln(ye);if(!ne){const ze=Re.attributes.uv,fe=Re.attributes.position;for(let we=0;we<fe.count;we++)ze.setXY(we,fe.getX(we)/Q+.5,fe.getY(we)/J+.5)}A(Re,Ce,R.ax+R.dx*N-R.dz*V*Y,s+W,R.az+R.dz*N+R.dx*V*Y,-Math.atan2(R.dz,R.dx)+(Y<0?Math.PI:0))}for(const R of Ko){T=R.mural?y:i;const{ax:N,az:W,bx:V,bz:Y,length:Q,dx:J,dz:pe,h:ne,zone:Ce,bays:ye}=R,Re=-Math.atan2(pe,J),ze=(fe,we,Te,Ue,_e,Ke,Mt,nt)=>k(N+J*fe-pe*Te,s+we,W+pe*fe+J*Te,Ue,_e,Ke,Mt,nt,Re);ze(Q*.5,ne*.5,0,Q+.18,ne,.61,c,.08),ze(Q*.5,.12,0,Q+.26,.23,.87,r,.055),ze(Q*.5,ne-.04,0,Q+.23,.15,.79,u,.045);for(const fe of[-1,1]){ze(Q*.5,.185,.418*fe,Q+.17,.043,.035,g[Ce],.009),ze(Q*.5,ne+.043,.377*fe,Q+.25,.051,.075,v,.012);const we=Q/ye;for(let Te=0;Te<ye;Te++){const Ue=(Te+.5)*we,_e=we-.11;if(ce(R,Ue,ne*.52,.309,fe,_e,ne*.8,.22,.059,m[Ce]),_e<.84)continue;if(R.mural){ce(R,Ue,ne*.54,.392,fe,_e*.963,ne*.83,.23,.031,p),ce(R,Ue,ne*.54,.445,fe,_e*.93,ne*.79,.19,0,x);continue}const Ke=_e*.87,Mt=ne*.33,nt=ne*.62;ce(R,Ue,nt,.388,fe,Ke,Mt,.18,.027,f),ce(R,Ue,nt,.435,fe,Ke-.065,Mt-.047,.15,0,c),ce(R,Ue,nt,.437,fe,Ke-.18,Mt-.129,.12,0,P[Ce]),ce(R,Ue-.025,ne*.304,.392,fe,_e*.86,ne*.165,.1,.048,r),ce(R,Ue,ne*.848,.386,fe,_e*.9,ne*.092,.064,.042,p);const Lo=Ue+fe*_e*.24;ze(Lo,ne*.298,.452*fe,_e*.21,.031,.018,h[Ce],.006);for(let Rt=0;Rt<3;Rt++)ze(Ue-fe*(_e*.3-Rt*.073),ne*.305,.451*fe,.027,ne*.08,.014,c,.004)}}for(const[fe,we]of[[N,W],[V,Y]])k(fe,s+ne*.5,we,.6,ne+.01,.6,r,.095,Re),k(fe,s+ne+.047,we,.8,.048,.8,v,.022,Re),k(fe,s+ne+.075,we,.64,.026,.64,u,.014,Re)}T=i;for(const R of Ko.filter(({length:N,h:W,zone:V})=>N>3.8&&W>=1.8&&V<2)){const{ax:N,az:W,dx:V,dz:Y,length:Q,h:J,zone:pe}=R,ne=-Math.atan2(Y,V),Ce=Math.min(2.44,Q*.52),ye=Q*.19,Re=7;for(let ze=0;ze<Re;ze++){const fe=ze/(Re-1),we=ye+fe*Ce,Te=.17+.53*Math.sin(fe*Math.PI*.78),Ue=new Oe(.095,Te,.49,1,.031);Ue.rotateZ(-.38);const _e=N+we*V,Ke=W+we*Y;A(Ue,p,_e,s+J+Te*.41,Ke,ne),k(_e+.16*Te*V,s+J+Te*.85,Ke+.16*Te*Y,.107,.034,.43,ze===Re-1?h[pe]:g[pe],.007,ne)}}const ve=new le(.2126,.7152,.0722),Le=Zt(bo[1],2.2),re=R=>new le(R.color.r,R.color.g,R.color.b).dot(ve);Le.color.multiplyScalar(re(h[0])/re(Le));function Ge(R,N,W,V,Y,Q){const J=[[0,0],[.35,0],[.35,W-.99],[.98,W-.38],[V,W-.38],[V+.2,W-.17],[V+.2,W],[.8,W],[0,W-.83]],pe=new Ot;J.forEach(([ye,Re],ze)=>pe[ze?"lineTo":"moveTo"](ye*Y,Re)),pe.closePath();const ne=new eo(pe,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});A(ne,r,R,s,N-.16);const Ce=[[.22,.36],[.22,W-.93],[.9,W-.25],[V+.03,W-.25]];for(let ye=1;ye<Ce.length;ye++){const[Re,ze]=Ce[ye-1],[fe,we]=Ce[ye],Te=new Oe(Math.hypot(fe-Re,we-ze)+.016,.048,.042,1,.012);Te.rotateZ(Math.atan2(we-ze,(fe-Re)*Y)),A(Te,Q,R+(Re+fe)*.5*Y,s+(ze+we)*.5,N+.244)}return{x:R+.15*Y,z:N}}T=b;const qe=[];for(const[R,N,W]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])qe.push(Ge(xs,R,N,W,1,h[0]),Ge(bs,R,N,W,-1,Le));T=i;const wt=new Ye(1.62,1.62,.018,72);A(wt,p,2.9,s+.013,-39.7);const He=new ro(1.48,88);He.rotateX(-Math.PI*.5),A(He,Pr(l,d.well),2.9,s+.026,-39.7);for(let R=0;R<32;R++){const N=Math.PI*2*R/32;k(2.9+1.55*Math.cos(N),s+.025,-39.7+1.55*Math.sin(N),R%4===0?.085:.045,.012,.025,R%4===0?h[3]:f,.002,-N)}const Me={x:3.55,y:s+6.08,z:-50.65},Xe=(R,N,W)=>A(new ot(R,N,12,108),W,Me.x,Me.y,Me.z);Xe(2.73,.185,r),Xe(2.75,.066,Zt("#87f1ff",2.15)),Xe(2.48,.034,h[1]);for(let R=0;R<3;R++){const N=new ot(3.03,.037,7,48,Math.PI*.41);N.rotateZ(R*Math.PI*(2/3)+.45),A(N,R===1?h[3]:h[2],Me.x,Me.y,Me.z+.19)}for(let R=0;R<8;R++){const N=R*Math.PI*.25-.13,W=Me.x+Math.cos(N)*2.72,V=Me.y+Math.sin(N)*2.72,Y=new Oe(.18,.37,.37,2,.042);Y.rotateZ(N),A(Y,p,W,V,Me.z+.045)}const Ve=new ie;for(const[R,N]of[[.79,g[2]],[1.06,h[0]]]){const W=new be(new ot(R,.022,7,52),N);W.rotation.x=R,Ve.add(W)}const Z=new be(new po(.41,1),h[2]);Z.scale.y=1.57,Ve.add(Z),Ve.traverse(R=>R.layers.enable(3)),Ve.position.set(Me.x,Me.y,Me.z),o.add(Ve),o.add(C,_);for(const[R,N]of[[i,o],[b,C],[y,_]])for(const[W,V]of R){const Y=dn(V);if(!Y)throw new Error("Could not merge maze geometry.");const Q=new be(Y,W);Q.receiveShadow=W===w||W===r,W!==w&&Q.layers.enable(3),N.add(Q),V.forEach(J=>J.dispose())}o.traverse(R=>R.layers.enable(Po)),t.traverse(R=>{R.isLight&&R.layers.enable(Po)});const he=mr(o,s,a),me=gr(o,n,s,j);return t.add(o),{reflections:o.children.filter(R=>R.isInstancedMesh&&me.layers.test(R.layers)).map(R=>({object:R,view:me})),overhead(R){C.visible=R<.95,_.scale.y=1-.61*R,_.position.y=s*(1-_.scale.y)},signal:d,outerRim:[F[1],...$o,...Gn.slice(1,-1),...Qo,F[0]],onFloor(R,N){return N>=D?Math.abs(R-I)<2.43:te(R,N)},blocked(R,N){for(const[[W,V],[Y,Q]]of oe){const J=Y-W,pe=Q-V,ne=O.clamp(((R-W)*J+(N-V)*pe)/(J*J+pe*pe),0,1);if(Math.hypot(R-W-J*ne,N-V-pe*ne)<.29)return!0}return N>-26.75&&N<-22.43&&Math.abs(Math.abs(R-I)-2.63)<.26||qe.some(W=>Math.abs(W.x-R)<.36&&Math.abs(W.z-N)<.39)?!0:Mr(R,N)},update(R){l.value=R,he(R),Ve.rotation.set(.19*Math.sin(R*.4),R*.36,R*.17)}}}const{lerp:Tt}=O,ue=t=>Math.sin(Math.PI*t),yt=t=>new K(t);function Dr(){const e=new Uint8Array(16384);for(let a=0;a<64;a++)for(let s=0;s<64;s++){const o=Math.cos(s*Math.PI*.5),i=Math.cos(a*Math.PI*.5),l=(Math.floor(s/4)+Math.floor(a/4))%2,r=Math.round(244+(l?o+.34*i:i+.34*o)*6+Math.sin((s*3+a)*Math.PI/16)*1.8);e.set([r,r,r,255],(a*64+s)*4)}const n=new os(e,64,64);return n.wrapS=n.wrapT=ni,n.repeat.set(6,5),n.magFilter=ns,n.minFilter=ai,n.generateMipmaps=!0,n.anisotropy=4,n.colorSpace=bt,n.needsUpdate=!0,n}function St(t,e,n,a,s,o){const i=new Ne(1,1,n,a),l=i.attributes.position,r=i.attributes.uv,p=[];for(let c=0;c<l.count;c++){const f=r.getX(c),m=r.getY(c),h=s(f,m),g=o(f,m);l.setXYZ(c,h.x,h.y,h.z),p.push(g.r,g.g,g.b)}return i.setAttribute("color",new de(p,3)),i.computeVertexNormals(),G(t,i,e)}function Ze(t,e,n,a,s=22){const o=Array.from({length:s+1},(i,l)=>e(l/s));return G(t,new $e(new Qe(o),s*2,n,6,!1),a)}function rt(t,e,n){const a=Tt(1.6,1.75,n)-.125*ue(n),s=.18+.065*(1-ue(n))+.029*Math.cos(4*Math.PI*n),o=n+.26*(1-e),i=(.082*Math.sin(4*Math.PI*o)+.031*Math.sin(8*Math.PI*o+.5))*ue(e)*(.38+.62*ue(n)),l=n-(.1+.48*(1-e)),r=.08*(Math.exp(-(l*l)/.006)-.58*Math.exp(-((l+.1)**2)/.012))*ue(e),p=.05*ue(e)+i+r;return L(t*(e*(1.19-.074*ue(n))+.77*p),Tt(a,s,e)-.05*ue(e)+.61*p,Tt(-1.09,1.12,n)+.043*ue(e)*(2*n-1))}function wo(t,e,n){const a=rt(t,n,1),s=Math.exp(-((n-.66)**2)/.022),o=a.x*(.52+.34*s),i=.087*Math.sin(e*3*Math.PI+n*1.35)*ue(e)*ue(n)*(1-.68*s);return L(Tt(a.x,o,e),a.y-.072*e*n+.035*i,a.z+.026+.107*e*n+i)}function Ar(t){const e=new ie,n=Dr(),a=new Be({map:n,vertexColors:!0,side:Fe,roughness:.89,bumpMap:n,bumpScale:.0014}),s=a.clone();s.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},s.customProgramCacheKey=()=>"backlit-tent-door";const o=yt("#af462a"),i=yt("#e97b41"),l=yt("#ff9a52"),r=yt("#653b36"),p=yt("#a3543e"),c=q("#bc673c"),f=q("#753f32"),m=q("#c9a478"),h=q("#76462f"),g=q("#586162"),d=G(e,new Oe(2.22,.14,2.1,2,.046),q("#513c39"),0,.095,-.015);d.name="Groundsheet and raised floor";for(const y of[-1,1]){St(e,a,32,40,(D,F)=>rt(y,D,F),(D,F)=>{const B=.16+.32*D+.14*ue(F)+.07*Math.sin(4*Math.PI*(F+.26*(1-D)))*ue(D),j=Math.exp(-((F-(.63-.45*D))**2)/.018)*ue(D),H=Math.exp(-((F-(.49-.42*D))**2)/.014)*ue(D);return i.clone().lerp(o,B+.44*j).lerp(l,.21*(1-D)+.12*F+.37*H)}),St(e,a,6,28,(D,F)=>{const B=rt(y,1,F);return B.x-=y*.085*(1-D),B.y=Tt(t(B.x,B.z)-.013,B.y,D),B},(D,F)=>r.clone().lerp(p,.12+.51*D+.09*ue(F))),Ze(e,D=>rt(y,1,D),.016,f);for(const D of[.33,.69])Ze(e,F=>{const B=rt(y,F,D);return B.x+=y*.004,B.y+=.004,B},.006,c);St(e,a,20,25,(D,F)=>wo(y,D,F),(D,F)=>i.clone().lerp(o,.25+.37*ue(D)*ue(F)).lerp(l,.09+.19*D)),Ze(e,D=>wo(y,1,D),.012,c),Ze(e,D=>wo(y,0,D),.014,f);const C=wo(y,.6,.66);ke(e,C.clone().add(L(-.062,-.016,.016)),C.clone().add(L(.062,.016,.016)),.011,.011,m);const _=(D,F)=>Math.sin(2*Math.PI*(D*(1.72+.34*F)+.23*Math.sin(F*3.3)+.36*F+.046*y)),T=(D,F)=>{const B=.99*(1-F)+.008,j=Math.max(0,1-F/.67),H=.35*j**.86*(1+.11*Math.sin(8*F+y)),ee=_(D,F)*ue(D)*(.24+.76*ue(.93*F))*(1-.65*F);return L(y*Tt(H,B,D),.147+1.4*F+.02*ee,.838+.037*ue(F)+.092*ee-.068*j*(1-D))},A=yt("#9e4227"),k=yt("#ed8b2f"),I=yt("#ffd46b");St(e,s,36,32,T,(D,F)=>{const B=T(D,F),j=Math.exp(-((B.x+.08)**2/.37+(B.y-.58)**2/.34)),H=.26+.46*j+.26*_(D,F)*ue(D)+.08*F;return A.clone().lerp(k,H).lerp(I,j*(.29+.23*_(D,F)))}),Ze(e,D=>T(1,D),.011,c),Ze(e,D=>T(0,D*.67),.008,h),y===1&&Ze(e,D=>T(0,.67+D*.33),.006,c),Ze(e,D=>T(D,0),.013,f),St(e,a,6,16,(D,F)=>{const B=T(1,F);return B.x-=y*.1*ue(D)*ue(F),B.z-=D*1.8,B.y-=.058*D*F,B},(D,F)=>o.clone().lerp(r,.2+.37*D+.26*(1-F)));for(const D of[0,1]){St(e,a,6,8,(j,H)=>{const ee=D===1?1-j*(.124*(1-H)+.002):j*(.124*(1-H)+.002),te=rt(y,.84+.15*(1-H),ee);return te.x+=y*.006,te.y+=.004,te},(j,H)=>p.clone().lerp(o,.34+.2*H));const F=rt(y,.97,D),B=L(y*1.44,0,D===1?1.36:-1.27);B.y=t(B.x,B.z)+.027,Ze(e,j=>F.clone().lerp(B,j).add(L(0,-.025*ue(j),0)),.007,m,6),ke(e,B.clone().add(L(0,-.054,0)),B.clone().add(L(y*.022,.043,.01)),.011,.01,g)}}St(e,a,64,6,(y,C)=>{const _=2*y-1,T=rt(Math.sign(_),Math.abs(_),0);return T.x-=_*.085*(1-C),T.z+=.026*ue(y)*ue(C),T.y=Tt(t(T.x,T.z)-.013,T.y,C),T},(y,C)=>p.clone().lerp(i,.14+.32*C));for(const y of[-1,1])Ze(e,C=>rt(y,C,0),.012,f,32),St(e,a,10,8,(C,_)=>{const T=wo(y,C,1),A=T.x*(.93+.07*_),k=T.z-.14*(1-_)-.02;return L(A,Tt(t(A,k)-.012,T.y,_),k)},(C,_)=>r.clone().lerp(p,.42*_));const u=q("#526868"),v=q("#415658");G(e,new Oe(.52,.075,1.38,3,.035),u,-.42,.198,-.12);for(const y of[-.64,-.39,-.14,.11,.36])Ze(e,C=>L(-.666+.493*C,.235+.004*ue(C),y+.016*ue(C)),.0035,v,8);const x=G(e,new Ye(.094,.094,.5,22),u,-.42,.28,-.69);x.rotation.z=Math.PI*.5;const P=-.055,M=.49,w=q("#574536");G(e,new Ye(.074,.081,.035,12),w,P,.18,M);const b=new Be({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return G(e,new oi(.049,.059,3,12),b,P,.267,M),G(e,new Qn(.077,.047,12),w,P,.351,M),Ze(e,y=>L(P+.057*Math.cos(y*Math.PI),.346+.071*Math.sin(y*Math.PI),M),.005,w,14),Ze(e,y=>rt(1,0,y),.017,c),e}function Ir(){const t=new ie,e={value:0},n=Pe(97),a=new Se({uniforms:{time:e},side:Fe,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let s=0;s<8;s++){const o=s*2.4,i=s===0?0:.2*n(),l=s===0?.88:.28+.48*n(),r=new Ye(.003,.11+.035*n(),l,9,8,!0),p=r.attributes.position;for(let f=0;f<p.count;f++){const m=r.attributes.uv.getY(f),h=1+.74*Math.sin(Math.PI*m);p.setXYZ(f,p.getX(f)*h+.1*Math.sin(o)*m*m,p.getY(f)+l/2,p.getZ(f)*h+.14*Math.cos(o)*m*m)}const c=new be(r,a);c.position.set(i*Math.sin(o),0,i*Math.cos(o)),t.add(c)}return{group:t,time:e}}const Jo={west:-19.5,east:17.5,south:21.5,north:-16},Kt={x:-6.45,z:-10.5};function Lr(t,e){const{west:n,east:a,south:s,north:o}=Jo;if(!e)return[[n,s],[a,s],[a,o],[n,o]];const i=[],l=[];for(let r=0;r<=16;r++){const p=O.lerp(t.entrance,t.exit,r/16),c=t.center(p),f=t.width(p)+.55;i.push([c-f,p]),l.push([c+f,p])}return[[n,s],[a,s],[a,t.entrance],...l,...e.outerRim,...i.reverse(),[Kt.x,t.entrance],[Kt.x,Kt.z],[n,Kt.z]]}function Rr(t){const e=t.map(([d,u])=>new Ie(d,u)),n=.78,a=t.map(([d,u],v)=>{const x=e[v].clone().sub(e[(v+e.length-1)%e.length]).normalize(),P=e[(v+1)%e.length].clone().sub(e[v]).normalize(),M=n/Math.max(.42,1+x.dot(P));return new Ie(d-M*(x.y+P.y),u+M*(x.x+P.x))}),s=new si().setFromPoints(a).getCenter(new Ie),o=Math.max(...a.map(d=>d.distanceTo(s))),i=a.length,l=[0],r=[],p=[],c=[];for(let d=0;d<i;d++)l.push(l[d]+a[d].distanceTo(a[(d+1)%i]));const f=Math.round(l[i]/1.55);function m(d,u,v){for(let x=0;x<=i;x++){const P=a[x%i];r.push(s.x+(P.x-s.x)*d,u,s.y+(P.y-s.y)*d),p.push(l[x]/l[i]*f,v)}}const h=9;m(1,-10,(-10-h)/1.6);for(let d=0;d<=24;d++){const u=d*Math.PI/48;m(Math.cos(u),h+o*.64*Math.sin(u),u*o/1.6)}for(let d=0;d<25;d++)for(let u=0;u<i;u++){const v=d*(i+1)+u,x=v+i+1;c.push(v,x,v+1,v+1,x,x+1)}const g=new je;return g.setAttribute("position",new de(r,3)),g.setAttribute("uv",new de(p,2)),g.setIndex(c),g}function Er(t,e,n){const a=Lr(e,n),s=matchMedia("(prefers-reduced-motion: reduce)"),o={contact:{value:new le},age:{value:1},still:{value:0}},i=new Se({uniforms:o,transparent:!0,depthWrite:!1,side:Fe,blending:gt,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),l=new be(Rr(a),i);l.name="Finale boundary dome",l.renderOrder=3,l.visible=!1,t.add(l);let r=-1/0;return{blocked(p,c,f,m){let h=!1;for(let g=0,d=a.length-1;g<a.length;d=g++){const[u,v]=a[g],[x,P]=a[d];v>c!=P>c&&p<(x-u)*(c-v)/(P-v)+u&&(h=!h)}return h?!1:(m-r<1.12||(r=m,o.contact.value.copy(f),l.visible=!0),!0)},update(p){const c=p-r;l.visible=c<1,o.age.value=Math.min(1,c),o.still.value=s.matches?1:0}}}const en={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Fr=new as(-1,1,1,-1,0,1);class Br extends je{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const Wr=new Br;class aa{constructor(e){this._mesh=new be(Wr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Fr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class sa extends uo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Se?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=io.clone(e.uniforms),this.material=new Se({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new aa(this.material)}render(e,n,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ba extends uo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,a){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let i,l;this.inverse?(i=0,l=1):(i=1,l=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),o.buffers.stencil.setClear(l),o.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Ur extends uo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Nr{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const a=e.getSize(new Ie);this._width=a.width,this._height=a.height,n=new to(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oo}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sa(en),this.copyPass.material.blending=ii,this.clock=new ri}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let a=!1;for(let s=0,o=this.passes.length;s<o;s++){const i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),i.needsSwap){if(a){const l=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Ba!==void 0&&(i instanceof Ba?a=!0:i instanceof Ur&&(a=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const a=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(a,s),this.renderTarget2.setSize(a,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(a,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jr extends uo{constructor(e,n,a=null,s=null,o=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=a,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new K}render(e,n,a){const s=e.autoClear;e.autoClear=!1;let o,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=s}}const Gr={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class lo extends uo{constructor(e,n=1,a,s){super(),this.strength=n,this.radius=a,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new to(o,i,{type:oo}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new to(o,i,{type:oo});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new to(o,i,{type:oo});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),o=Math.round(o/2),i=Math.round(i/2)}const l=Gr;this.highPassUniforms=io.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[6,10,14,18,22];o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ie(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=io.clone(en.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:en.vertexShader,fragmentShader:en.fragmentShader,blending:gt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new We,this._fsQuad=new aa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let a=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(a,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(a,s),this.renderTargetsVertical[o].setSize(a,s),this.separableBlurMaterials[o].uniforms.invSize.value=new Ie(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2)}render(e,n,a,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=lo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=lo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const n=[],a=e/3;for(let s=0;s<e;s++)n.push(.39894*Math.exp(-.5*s*s/(a*a))/a);return new Se({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Se({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}lo.BlurDirectionX=new Ie(1,0);lo.BlurDirectionY=new Ie(0,1);const Vr={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ie(1/1024,1/512)}},vertexShader:`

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

		}`};class Or extends sa{constructor(){super(Vr)}setSize(e,n){this.material.uniforms.resolution.value.set(1/e,1/n)}}const Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class qr extends uo{constructor(){super(),this.uniforms=io.clone(Oo.uniforms),this.material=new li({name:Oo.name,uniforms:this.uniforms,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this._fsQuad=new aa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ci.getTransfer(this._outputColorSpace)===fi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===di?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ee={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},Nt=2.8,Xr=44.95,{smoothstep:jt,lerp:Vn}=O;function mt(t){const e=Math.max(0,t-Nt),n=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),a=1.49+.47*jt(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:n,half:a}}function Hr(t,e){const n=(t-Ee.x)/Ee.rx,a=(e-Ee.z)/Ee.rz,s=Math.atan2(a,n);return Math.hypot(n,a)/(1+.047*Math.sin(5*s+.5)+.033*Math.cos(3*s-.9)+.021*Math.sin(8*s))}function pt(t,e){const n=Hr(t,e);if(e<Nt)return n;const{center:a,half:s}=mt(e),o=Math.abs(t-a)/s,i=jt(e,Nt,Nt+1),l=Math.max(0,.38-Math.abs(n-o));return Vn(n,Math.min(n,o)-l*l/(4*.38),i)}function Zr(t){const a=[],s=[],o=[],i=[],l=Ee.z-Ee.rz*1.33;for(let p=0;p<=246;p++){const c=Vn(l,Xr,p/246),{center:f,half:m}=mt(c),h=(c-Ee.z)/(Ee.rz*1.33),g=Ee.rx*1.34*Math.sqrt(Math.max(0,1-h*h)),d=c>=Nt-1,u=Math.min(g>0?Ee.x-g:1/0,d?f-m*1.44:1/0),v=Math.max(g>0?Ee.x+g:-1/0,d?f+m*1.44:-1/0);for(let x=0;x<=74;x++){const P=Number.isFinite(u)?Vn(u,v,x/74):Ee.x;if(a.push(P,-c,0),o.push(Ee.level-t(P,c)),i.push((P-f)/m,c-Nt),x<74&&p<246){const M=p*75+x,w=M+74+1;s.push(M,w,M+1,M+1,w,w+1)}}}const r=new je;return r.setIndex(s),r.setAttribute("position",new de(a,3)),r.setAttribute("bankDepth",new de(o,1)),r.setAttribute("riverCoord",new de(i,2)),r}function Yr(t){const{center:e,half:n}=mt(t);return e+n*1.35+1.18}function qo(t,e){return jt(e,4.5,7)*(1-jt(e,20.5,24))*(1-jt(Math.abs(t-Yr(e)),.65,1.18))}function Qr(t,e,n){const a=Pe(12428),s=["#737982","#8c8891","#9a9085","#78777d"].map(f=>q(f));for(const[f,m,h]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let g=0;g<h;g++){const d=f+(a()-.5)*3.15,{center:u,half:v}=mt(d),x=u+m*v*(.77+a()*.47),P=.063+a()**3*.37,M=xe(t,x,e(x,d)+P*.15,d,P,P*(.36+a()*.24),P*.73,s[g%4],a);P>.3&&xt(M,a(),a(),a(),a())}const o=[],i=[],l=new K("#486951"),r=new K("#bfc679"),p=new K;for(const[f,m]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let h=0;h<12;h++){const g=f+(a()-.5)*2.6,{center:d,half:u}=mt(g),v=d+m*u*(1.03+a()*.17),x=e(v,g);for(let P=0;P<11;P++){const M=a()*Math.PI*2,w=.12+a()*.37,b=w*(.21+.55*a()),y=.01+a()*.017,C=v+(a()-.5)*.16,_=g+(a()-.5)*.16,T=Math.cos(M),A=Math.sin(M),k=(I,D)=>[C+T*b*I*I+A*y*(1-I)*D,x+w*(I-.15*I*I),_+A*b*I*I-T*y*(1-I)*D];for(const[I,D]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])o.push(...k(I,D)),p.copy(l).lerp(r,I*.86),i.push(p.r,p.g,p.b)}}const c=new je;c.setAttribute("position",new de(o,3)),c.setAttribute("color",new de(i,3)),c.computeVertexNormals(),t.add(new be(c,new Be({vertexColors:!0,side:Fe,roughness:.88})));for(const[f,m,h]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:g,half:d}=mt(f),u=g+m*d,v=xe(t,u,n-.11,f,h,h*.57,h*.86,s[1],a);xt(v,a(),a(),a(),a())}}function $r(){const t=Pe(9307),e=19,n=[],a=new je;a.setAttribute("position",new de([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),a.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),a.computeVertexNormals();const s=new ct(a,new Be({side:Fe,roughness:.67}),e),o=new Lt;for(let l=0;l<e;l++)n.push({distance:(l+t()*.74)*32/e,speed:.51+t()*.16,lane:(t()-.5)*1.24,twist:t()*6.28,size:.64+t()*.36}),s.setColorAt(l,new K(["#c9a05b","#9eaa58","#b07b50"][l%3]));s.frustumCulled=!1;function i(l){n.forEach(({distance:r,speed:p,lane:c,twist:f,size:m},h)=>{const g=(r+l*p)%32,d=Nt+g,{center:u,half:v}=mt(d);o.position.set(u+(c+.065*Math.sin(g*.71+f))*v,Ee.level+.027,d),o.rotation.set(.046*Math.sin(l*.93+f),f+.19*g+.18*Math.sin(g*.8),.045*Math.cos(l+f)),o.scale.setScalar(m*jt(g,0,.65)*(1-jt(g,31.3,32))),o.updateMatrix(),s.setMatrixAt(h,o.matrix)}),s.instanceMatrix.needsUpdate=!0}return i(0),{mesh:s,update:i}}function Kr(){const t=Io.load(Ri);t.colorSpace=bt,t.wrapS=xi;const e=new be(new ho(112,64,32),new Se({uniforms:{panorama:{value:t},night:{value:0},clock:{value:0}},side:Yn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function Jr(t,e,n){const a=t.getPixelRatio()>=1.5,s=new to(1,1,{type:oo,samples:a?0:2}),o=new Nr(t,s);return o.addPass(new jr(e,n)),o.addPass(new lo(new Ie(1,1),.28,.38,1.24)),o.addPass(new qr),a&&o.addPass(new Or),o}function el(t,e){const n=i=>{const l=$t(i,0,i.steps*fn/2);return{value:new so(l.x,l.z,Math.cos(i.yaw),Math.sin(i.yaw))}},a={uniforms:{...io.clone(qt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new so(Ee.x,Ee.z,Ee.rx,Ee.rz)},homePier:n(tt),campPier:n(ut),worldToHull:{value:new Dt}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
      vec2 docks=min(pierDistances(p,homePier,${tt.halfWidth}),pierDistances(p,campPier,${ut.halfWidth}));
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
    }`},s=Zr(t),o=new qt(s,{shader:a,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return o.position.y=Ee.level,o.rotation.x=-Math.PI/2,o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=2,o}function Mn(t,e,n,a,s,o,i){const l=new Ne(1,1,2,5),r=l.attributes.position,p=l.attributes.uv;for(let f=0;f<r.count;f++){const m=p.getY(f),h=p.getX(f)*2-1,g=Math.sin(Math.PI*(.015+.97*m))**.68*s;r.setXYZ(f,h*g,o*m+Math.sin(m*Math.PI)*a*.23+(1-Math.abs(h))*g*.38,m*a)}l.computeVertexNormals();const c=G(t,l,i,e.x,e.y,e.z);c.rotation.y=n}function Wa(t=!1){const e=[],n=[],a=[],s=t?9:36,o=t?[[0,.006],[.24,.036],[.48,.045],[.7,.038],[.91,.016]]:[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],i=new K("#706292"),l=new K("#9266bb"),r=new K("#c094dd"),p=new K("#eed0f2"),c=new K;for(const[v,x]of o){const P=Math.sin(Math.PI*v);for(let M=0;M<s;M++){const w=M/s,b=w*2*Math.PI+.99*v+.19*v*v,y=w*3%1,C=Math.exp(-Math.pow((y-.32)/.09,2)),_=Math.exp(-Math.pow((y-.48)/.13,2)),T=x*(1+P*(.07*_-.13*C))*(1+.038*Math.cos(b-.7));e.push(.012*v*v+T*Math.cos(b),.115*v+.004*P*_,T*Math.sin(b)),c.copy(l).lerp(r,.22+.78*v).lerp(p,v*v*.64+P*_*.32).lerp(i,Math.max(0,1-4*v)).multiplyScalar(1-.24*P*C),a.push(c.r,c.g,c.b)}}for(let v=0;v<o.length-1;v++)for(let x=0;x<s;x++){const P=v*s+x,M=v*s+(x+1)%s;n.push(P,P+s,M,M,P+s,M+s)}const f=e.length/3;e.push(.014,.116,0),a.push(p.r,p.g,p.b);const m=e.length/3;e.push(0,-.002,0),a.push(i.r,i.g,i.b);const h=(o.length-1)*s;for(let v=0;v<s;v++){const x=(v+1)%s;n.push(h+v,f,h+x,v,x,m)}const g=new K("#756387"),d=new K("#cc9cce");if(!t)for(let v=0;v<3;v++)for(const[x,P,M]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let w=0;w<5;w++){const b=(w-2)/2,y=v*2*Math.PI/3+.62*x+b*M,C=P+.002*(1-Math.abs(b));if(e.push(C*Math.cos(y)+.002*x,.007+.054*x-.008*b*b*Math.sin(x*Math.PI),C*Math.sin(y)),c.copy(g).lerp(d,.85*x+.1*(1-Math.abs(b))),a.push(c.r,c.g,c.b),x<1&&w<4){const _=e.length/3-1;n.push(_,_+5,_+1,_+1,_+5,_+6)}}const u=new je;return u.setIndex(n),u.setAttribute("position",new de(e,3)),u.setAttribute("color",new de(a,3)),u.computeVertexNormals(),u}function tl(){const t=new Ne(1,1,4,8),e=t.attributes.position,n=t.attributes.uv,a=[],s=new K("#527b71"),o=new K("#81a58b"),i=new K("#b2c194"),l=new K;for(let r=0;r<e.count;r++){const p=n.getY(r),c=n.getX(r)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*p))**.84;e.setXYZ(r,c*f+.034*p*p,.23*p+.29*Math.sin(Math.PI*p*.93)-Math.abs(c)*f*.6,p),l.copy(s).lerp(o,.24+.55*p+.17*(c+1)).lerp(i,(1-Math.abs(c))**5*.56),a.push(l.r,l.g,l.b)}return t.setAttribute("color",new de(a,3)),t.computeVertexNormals(),t}function ol(t,e){const n=Pe(8101),a=["#297553","#478d50","#86ae51","#b2ba56"].map(P=>q(P)),s=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],o=11,i=17,l=new $n({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});l.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const r=tl(),p=new Be({vertexColors:!0,roughness:.78,side:Fe}),c=new ie,f=Wa(),m=Wa(!0),h=new Lt,g=L(0,1,0),d=L(0,1,0),u=new K("#efebff"),v=new K("#fff2ff"),x=new K;for(const[P,M]of s){const w=new ct(f,l,o*i),b=new bi;b.position.set(P,e(P,M)+.4,M);const y=new ct(m,l,w.count);w.castShadow=w.receiveShadow=y.castShadow=y.receiveShadow=!0,b.addLevel(w,0),b.addLevel(y,5,.1),c.add(b);let C=0;for(let _=0;_<o;_++){const T=n()*6.28,A=Math.sqrt(n())*.95,k=P+Math.cos(T)*A,I=M+Math.sin(T)*A,D=e(k,I),F=.27+n()*.67,B=L(.1*Math.sin(T),F,.1*Math.cos(T));ke(t,L(k,D,I),L(k+B.x,D+F,I+B.z),.012,.006,a[0],5);for(let j=0;j<7;j++){const H=j/7,ee=(.21+.21*F)*(1-.44*H),te=G(t,r,p,k+B.x*H*.6,D+F*H*.64,I+B.z*H*.6);te.rotation.y=j*2.4+T,te.scale.setScalar(ee)}for(let j=0;j<i;j++){const H=j/(i-1),ee=j*2.399+T,te=F*(.45+.54*H),oe=.038*(1-H)+.006,ce=(1.03+.19*F)*(1-.57*H);d.set((1-H)*.84*Math.cos(ee),.82+.18*H,(1-H)*.84*Math.sin(ee)).normalize(),h.position.set(k+B.x*te/F+oe*Math.cos(ee),D+te,I+B.z*te/F+oe*Math.sin(ee)).sub(b.position),h.quaternion.setFromUnitVectors(g,d),h.rotateY(ee),h.scale.set(ce,ce*(.93+.19*H),ce),h.updateMatrix(),w.setMatrixAt(C,h.matrix),x.copy(u).lerp(v,.48+.43*Math.sin(T)).multiplyScalar(.84+.16*H),w.setColorAt(C++,x)}}y.instanceMatrix=w.instanceMatrix,y.instanceColor=w.instanceColor}for(const[P,M]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let w=0;w<4;w++){const b=P+n()*.65,y=M+n()*.65,C=e(b,y);for(let _=0;_<7;_++){const T=_*2.4+n()*.3,A=.42+n()*.48;for(let k=1;k<9;k++){const I=k/9,D=A*(.73*Math.sin(I*2.15)),F=A*I,B=L(b+Math.sin(T)*F,C+D,y+Math.cos(T)*F);for(const j of[-1,1])Mn(t,B,T+j*.89,A*(.25*(1-I)+.07),A*(.043*(1-I)+.012),.035,a[(_+k)%3+1])}}}return c}function nl(t,e,n,a){const s=Pe(182);for(const l of[-1,1])for(let r=0;r<4;r++){const p=[],c=l<0?2.3+r*.15:.9-r*.15;for(let f=0;f<=18;f++){const m=f/18,h=c+l*-.17*Math.sin(m*3),g=L(e+2.48*Math.cos(h)+.1*Math.sin(12*m+r),n+1.65+2.47*Math.sin(c)-m*(.93+r*.14),a+.79+.04*Math.cos(m*8));if(p.push(g),f%2===0){const d=q(f%4===0?"#96aa45":"#67934b");Mn(t,g,l*.69+f*.42,.15+s()*.11,.065,-.12,d)}}G(t,new $e(new Qe(p),18,.015,5,!1),q("#726d38"))}G(t,new ts(.27,0),q("#506275"),e,n+4.01,a+.86).scale.set(.9,1.2,.25),G(t,new po(.129),q("#ffd773",!0),e,n+4.01,a+.95).scale.set(.63,1.55,.4)}function Ua(t,e,n,a){const s=Pe(850);for(let o=0;o<23;o++){const i=s()*6.28,l=Math.sqrt(s()),r=e+l*.83*Math.cos(i),p=a+l*.58*Math.sin(i),c=.08+s()*.13,f=new ro(c,18,.2,5.98);f.rotateX(-Math.PI/2);const m=G(t,f,q(o%2?"#8ca846":"#609e58"),r,n+.016+o*65e-5,p);if(m.rotation.y=i,o%8===0){for(let h=0;h<9;h++)Mn(t,L(r,n+.025,p),h*.698+s()*.1,c*.59,.031,c*.39,q(h%2?"#ffd6bc":"#e997a8"));xe(t,r,n+.054,p,.037,.035,.037,q("#ffcf78"),s)}}}function al(t,e,n){const a=Pe(4219),s=["#897868","#ad9a7f","#807875"].map(i=>q(i)),o=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>q(i));for(let i=0;i<95;i++){const l=a()*27-16,r=a()<.5?-1:1,p=n(l)+r*(1.23+.32*a()),c=a()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const m=p+(a()-.5)*.37,h=l+(a()-.5)*.66,g=e(m,h);if(f%3===0){const d=.033+.071*a();xe(t,m,g+.008,h,d,d*.31,d*.64,s[i%3],a)}else Mn(t,L(m,g+.021,h),c+(a()-.5)*2.4,.055+.076*a(),.012+.013*a(),.002,o[f%4])}}}function sl(t,e,n,a){const s=Pe(711),o=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>q(i));for(let i=0;i<11;i++){const l=i*.571+.09;for(let r=0;r<39;r++){const p=l+(s()-.5)*.45,c=.94+s()*.19,f=a.x+Math.cos(p)*a.rx*.97*c,m=a.z+Math.sin(p)*a.rz*c;if(Math.abs(f+1.42)<1&&m>2.1)continue;const h=e(f,m),g=.032+s()**2*.11;if(xe(t,f,h+.01,m,g,g*.34,g*.68,o[r%4],s),!(r%4||h-n>.21||h-n<-.19))for(let d=0;d<6;d++){const u=.19+s()*.32,v=(s()-.5)*.17,x=(s()-.5)*.17,P=new Ne(1,1,1,5),M=P.attributes.position,w=P.attributes.uv;for(let b=0;b<M.count;b++){const y=w.getY(b),C=(1-y*.97)*.011;M.setXYZ(b,v*y*y+(w.getX(b)*2-1)*C,u*y,x*y*y)}P.computeVertexNormals(),G(t,P,q(d%2?"#779349":"#adac65"),f,h,m)}}}}function Na(t,e,n){const a=e.halfWidth*2,s=e.halfWidth-.02;for(let i=0;i<=e.steps;i++){const l=i*fn,{x:r,z:p}=$t(e,0,l),c=G(t,new Oe(a+n()*.038,.11,.177,2,.013),q(["#ab5039","#bc6142","#bf6947","#a6533b"][i%4]),r,e.y,p);c.rotation.y=e.yaw+(n()-.5)*.011;for(const f of[-1,1]){const m=$t(e,f*(e.halfWidth-.15),l);G(t,new Ye(.019,.019,.009,6),q("#67534c"),m.x,e.y+.06,m.z)}}for(const i of[-1,1])for(const l of[0,e.steps*fn]){const{x:r,z:p}=$t(e,i*s,l);ke(t,L(r,-1.25,p),L(r,e.y+.28,p),.095,.097,q("#8c5237"));for(let c=0;c<3;c++){const f=G(t,new ot(.1,.014,5,11),q("#d9b988"),r,e.y+.1+.028*c,p);f.rotation.x=Math.PI/2}}const o=$t(e,-s,.072);return L(o.x,e.y+.17,o.z)}function il(t,e){const n=L(0,.9,2.093),a=L(0,0,0);for(const h of[-1,1]){const g=G(t,new ot(.045,.01,7,16),q("#ab8350"),n.x,n.y,h*n.z);g.rotation.y=Math.PI/2}const s=new Qe([e.clone(),e.clone(),e.clone(),e.clone()]),o=24,i=7,l=.012,r=new $e(new wi(e,e.clone().add(L(1,0,0))),o,l,i,!1),p=new be(r,q("#dfbd88"));p.frustumCulled=!1;const c=new le,f=new le;function m(h,g){s.points[0].copy(h),n.z=g?-2.093:2.093,t.localToWorld(a.copy(n)),s.points[3].copy(a),s.points[1].lerpVectors(h,a,.28).y-=.14,s.points[2].lerpVectors(h,a,.65).y-=.16,s.updateArcLengths();const d=s.computeFrenetFrames(o,!1),u=r.attributes.position,v=r.attributes.normal;for(let x=0;x<=o;x++){s.getPointAt(x/o,c);for(let P=0;P<=i;P++){const M=P/i*Math.PI*2,w=x*(i+1)+P;f.copy(d.normals[x]).multiplyScalar(-Math.cos(M)).addScaledVector(d.binormals[x],Math.sin(M)),u.setXYZ(w,c.x+f.x*l,c.y+f.y*l,c.z+f.z*l),v.setXYZ(w,f.x,f.y,f.z)}}u.needsUpdate=!0,v.needsUpdate=!0}return m(e,!1),{rope:p,update:m}}function rl(t,e,n){const a=new ie,s={value:0},o=Pe(191),i=new Se({transparent:!0,depthWrite:!1,side:Fe,uniforms:{time:s},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),l=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,n-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,n-.04,1.13]]];for(let g=0;g<l.length;g++){const d=new Qe(l[g].map(M=>new le(...M))),u=new Ne(1,1,22,32),v=u.attributes.uv,x=u.attributes.position;for(let M=0;M<x.count;M++){const w=v.getX(M)-.5,b=v.getY(M),y=d.getPoint(b),C=[.76,.86,.46][g]*(.84+.24*b+.13*Math.sin(5.7*b+g));x.setXYZ(M,t+y.x+w*C,y.y+.052*Math.sin(w*7+b*3+g),e+y.z+.072*Math.sin(w*5.4+b*2))}const P=new be(u,i);P.renderOrder=3,a.add(P)}const r=124,p=new Float32Array(r),c=new Float32Array(r),f=new Float32Array(r*3);for(let g=0;g<r;g++){const d=g%3!==0;f.set([t+(d?-.53:.34)+(o()-.5)*.37,n+.025,e+(d?1.26:1.13)+(o()-.5)*.12],g*3),p[g]=o(),c[g]=o()}const m=new je;m.setAttribute("position",new lt(f,3)),m.setAttribute("phase",new lt(p,1)),m.setAttribute("seed",new lt(c,1));const h=new zo(m,new Se({uniforms:{time:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return h.renderOrder=4,a.add(h),{group:a,time:s}}function Ms(t){if(t.some(n=>n.index))for(const n of t)n.index||n.setIndex(Array.from({length:n.attributes.position.count},(a,s)=>s));const e=dn(t);for(const n of t)n.dispose();return e}function ys(t){const e=[];t.traverseVisible(n=>{n.isGroup&&e.push(n)});for(const n of e){const a=new Map;for(const s of n.children){const{material:o,geometry:i}=s;!s.isMesh||s.isInstancedMesh||s.isSkinnedMesh||s.children.length||s.name||!s.visible||s.renderOrder||!o.isMaterial||o.transparent||o.map||o.vertexColors||!i.attributes.normal||i.drawRange.count!==1/0||Object.keys(i.morphAttributes).length||Object.keys(i.attributes).some(l=>!["position","normal","uv"].includes(l))||(s.updateMatrix(),!(s.matrix.determinant()<0)&&(a.has(o)||a.set(o,[]),a.get(o).push(s)))}for(const[s,o]of a){if(o.length<2)continue;const i=o.map(({geometry:r,matrix:p})=>{const c=r.clone();return c.deleteAttribute("uv"),c.applyMatrix4(p)}),l=new be(Ms(i),s);l.castShadow=o[0].castShadow,l.receiveShadow=o[0].receiveShadow,n.remove(...o),n.add(l)}}}const{smoothstep:Xo}=O,dt=-1,_t=34,co=15,Ss=t=>Math.max(0,10.8-t),_o=t=>11.6-.83*(t-co)+1.65*(Math.hypot(t-co,3.7)-3.7)-.13*Ss(t)**2,ks=t=>1.76+.024*(t-5)+.22*Math.cos((t-6)*.24),yn=t=>-.83+1.65*(t-co)/Math.hypot(t-co,3.7)+.26*Ss(t),kt=(t,e,n)=>new le(_o(t)-n*Math.hypot(1,yn(t)),ks(t)+e,t),Ps=10.8,On=Math.atan2(yn(Ps),1),qn=kt(Ps,0,0).add(new le(Math.cos(On),0,-Math.sin(On)).multiplyScalar(3.5));function ll(t,e,n){const a=Math.abs(t-_o(e))/Math.hypot(1,yn(e)),s=(1-Xo(a,1.9,4.5))*Xo(e,dt-2,dt+1)*(1-Xo(e,_t,_t+2))*Xo(pt(t,e),1.18,1.52);return O.lerp(n,Math.max(n,ks(e)-.06),s)}function cl(t,e,n){return e>dt-n&&e<_t+n&&Math.abs(t-_o(e))/Math.hypot(1,yn(e))<1.84+n}function ja(t,e,n=.36,a=dt,s=_t){const o=[],i=[],l=Math.ceil((s-a)/n);for(let p=0;p<=l;p++){const c=O.lerp(a,s,p/l);for(const f of[t,e])o.push(...f(c).toArray());if(p<l){const f=p*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const r=new je;return r.setAttribute("position",new de(o,3)),r.setIndex(i),r.computeVertexNormals(),r}function fl(t){const e=new Map,n=new Be({color:"#b6bcc1",roughness:.38,metalness:.67,side:Fe}),a=new Be({color:"#e3d9b7",roughness:.78,side:Fe}),s=new Be({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Fe}),o=new Be({color:"#454451",roughness:.79,side:Fe});o.onBeforeCompile=r=>{r.vertexShader=`varying vec3 roadLocal;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),r.fragmentShader=`varying vec3 roadLocal;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(r,p){e.has(p)||e.set(p,[]);const c=r.index?r.toNonIndexed():r;c.deleteAttribute("uv"),e.get(p).push(c),c!==r&&r.dispose()}const l=(r,p,c,f,m=dt,h=_t)=>i(ja(g=>kt(g,c,r),g=>kt(g,c,p),.32,m,h),f);l(-1.84,1.84,.055,o);for(const r of[-1,1]){const p=r*1.56;l(p-.023,p+.023,.064,a);const c=r*1.73,f=r*.047,m=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let h=1;h<m.length;h++){const[g,d]=m[h-1],[u,v]=m[h];i(ja(x=>kt(x,d,g),x=>kt(x,v,u)),n)}for(let h=dt+.4;h<_t;h+=1.1){const g=kt(h,.17,c+r*.043),d=new To(.066,.44,.06);if(d.translate(g.x,g.y,g.z),i(d,n),r>0&&Math.round((h-dt-.4)/1.1)%2===0){const u=new To(.09,.05,.035),v=kt(h,.36,c+r*.065);u.translate(v.x,v.y,v.z),i(u,s)}}}for(let r=dt+.2;r<_t-.9;r+=1.9)l(-.033,.033,.067,a,r,r+.87);for(const[r,p]of e){const c=dn(p);p.forEach(m=>m.dispose());const f=new be(c,r);f.receiveShadow=!0,t.add(f)}}function hl(t,e){const n=new ie;n.name="Greenwood exit",n.position.copy(qn),n.rotation.y=On,t.add(n);const a=Mi(Ta),s=new Be({color:8885393,roughness:.62,metalness:.48}),o=new We({map:a,alphaTest:.45,toneMapped:!1}),i=3.65,l=i*221/410,r=1.1,p=new be(new Ne(i,l),o);p.name=`Exit ${Ta.number} sign face`,p.position.y=r+l/2,n.add(p);const c=s.clone();c.map=a,c.alphaTest=.45,c.side=Yn,c.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new be(p.geometry,c);f.position.copy(p.position),f.position.z=-.038,n.add(f);for(const m of[-1.04,1.04]){const h=n.localToWorld(new le(m,0,-.1)),g=e(h.x,h.z)-n.position.y-.1,d=r+l*.51,u=new be(new To(.082,d-g,.1),s);u.position.set(m,(g+d)/2,-.1),n.add(u)}}function pl(t){const e=[yi(t,new le),Si(t)],n=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),a=e.map((l,r)=>{l.body.scale.setScalar(.62),ys(l.body);const p=new Set;l.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,p.add(f.material))});for(const f of p){const m=n.get(f.emissive?.getHex());m&&f.emissive.multiplyScalar(m)}const c=new ki;return c.arcLengthDivisions=768,c.getPoint=f=>kt(O.lerp(_t-1.8,dt+1.8,f),.062,r?-.68:.7),c}),s=9.8,o=Math.max(...a.map(l=>l.getLength()))/s+1.25;let i;return(l,r=!0)=>{const p=i===void 0?0:O.clamp(l-i,0,.08);i=l,e.forEach((c,f)=>{const m=a[f],{body:h}=c,d=O.euclideanModulo(l+1.12-f*1.55,o)*s/m.getLength();if(h.visible=r&&d<1,!h.visible)return;h.position.copy(m.getPointAt(d));const u=m.getTangentAt(d);h.rotation.set(-Math.asin(u.y),Math.atan2(u.x,u.z),0,"YXZ"),c.drive(p,s/.62,0,!1)})}}const Bt={bankHeight:ll,clearRoad:cl,obscuresBend(t,e,n){if(Math.hypot(t-qn.x,e-qn.z)<2+1.6*n)return!0;const a=tt.z-1.43,s=(t-tt.x)/(_o(co)-tt.x),o=O.lerp(a,co,s);return s>0&&t<_o(e)-1.55&&Math.abs(e-o)<5.7*s+1.6*n},build(t,e){return fl(t),hl(t,e),pl(t)}};function ul(t,e){const n=document.createElement("canvas");n.width=n.height=192;const a=n.getContext("2d");a.translate(96,80),a.shadowColor=t,a.shadowBlur=20,a.fillStyle="#16132eee",a.strokeStyle=t,a.lineWidth=5,a.lineJoin=a.lineCap="round",a.beginPath(),a.arc(0,0,56,0,Math.PI*2),a.fill(),a.stroke(),a.shadowBlur=10,a.lineWidth=8,a.stroke(new Path2D("M-17 76L0 89L17 76")),a.scale(3.5,3.5),a.translate(-12,-12),a.lineWidth=1.85,a.stroke(new Path2D(e));const s=new ao(n);return s.colorSpace=bt,s}function Ga(t,{x:e,z:n}){return t.find(({spot:a})=>Math.hypot(e-a.x,n-a.z)<=a.radius)}function dl(t,e,n,a){e.layers.enable(5);const o=new ie;o.visible=!1,t.add(o);const i=n.map(({spot:l,color:r,icon:p})=>{const c=new ss(new is({map:ul(r,p),depthWrite:!1,fog:!1}));return c.layers.set(5),c.renderOrder=5,c.position.set(l.x,l.y,l.z),o.add(c),c});return{hide(){o.visible=!1},update(l,r){const p=e.position;o.visible=!0,i.forEach((c,f)=>{const m=n[f],{spot:h}=m,g=Math.hypot(p.x-h.x,p.z-h.z),d=O.smoothstep(g,.4,1.1)*(1-O.smoothstep(g,11,17));if(c.visible=d>0,!c.visible)return;c.position.y=h.y+(a?0:.04*Math.sin(2.5*l+f)),c.material.opacity=d;const u=p.distanceTo(c.position);c.scale.setScalar(Math.min(1.18,u*(r===m?.15:.13)))})}}}const Sn="Play again",Cs="Show again",kn='<button type="button" data-action="leave" aria-keyshortcuts="Escape"><kbd>Esc</kbd> Leave</button>';function zs(t){return`<button type="button" data-action="replay" aria-keyshortcuts="R"><kbd>R</kbd> ${t}</button>`}const ia=zs(Sn)+kn,ml=zs(Cs)+kn,Mo=[1,-16],Wt=[[[[1,-17],[2,-17],[1,-17],[1,-18]],[[2,-17],[1,-17],[2,-17],[1,-18]],[[1,-17],[1,-16],[2,-17],[1,-18]]],[[[2,-19],[1,-20],[2,-21],[1,-22],[1,-21]],[[1,-19],[2,-19],[1,-20],[2,-21],[1,-21]],[[2,-19],[1,-19],[1,-20],[2,-21],[1,-21]]],[[[0,-22],[-1,-22],[-2,-22],[-2,-20],[-2,-21]],[[0,-21],[-1,-22],[-2,-22],[-2,-20],[-2,-21]],[[0,-21],[-1,-21],[-2,-20],[-2,-22],[-2,-21]]],[[[-2,-22],[-3,-22],[-3,-21],[-3,-23],[-3,-24],[-2,-24]],[[-3,-21],[-3,-20],[-3,-22],[-3,-23],[-3,-24],[-2,-24]],[[-2,-20],[-2,-22],[-3,-22],[-3,-23],[-3,-24],[-2,-24]]],[[[-1,-25],[-1,-26],[-1,-25],[-1,-27],[-1,-28],[0,-28]],[[-1,-25],[-1,-27],[-1,-26],[-1,-27],[-1,-28],[0,-28]],[[-1,-25],[-1,-26],[-1,-28],[-2,-28],[-1,-28],[0,-28]]],[[[1,-28],[2,-28],[3,-27],[3,-28],[4,-28],[4,-26],[3,-26]],[[1,-28],[2,-28],[3,-28],[3,-27],[4,-27],[4,-25],[3,-26]],[[1,-28],[2,-28],[3,-28],[4,-27],[4,-25],[4,-26],[3,-26]]],[[[3,-27],[3,-28],[4,-27],[4,-25],[4,-24],[5,-23],[5,-21]],[[3,-27],[4,-27],[4,-25],[3,-24],[4,-24],[5,-23],[5,-21]],[[4,-27],[4,-28],[4,-26],[4,-25],[4,-24],[5,-23],[5,-21]]],[[[4,-20],[3,-20],[3,-18],[3,-19],[4,-19],[4,-21],[3,-22]],[[4,-20],[5,-19],[4,-19],[3,-19],[3,-18],[3,-20],[3,-22]],[[5,-19],[4,-20],[3,-20],[3,-19],[4,-19],[4,-21],[3,-22]]],[[[4,-21],[3,-20],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[3,-20],[4,-21],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[4,-21],[4,-19],[3,-20],[4,-21],[3,-22],[3,-23],[2,-24],null]]];function ra(t){if(!t)return{x:2.9,z:-39.7};const[e,n]=t;return{x:(e+.5-Math.abs(n%2)*.5)*bn,z:(n+.5)*wn}}function Ho(t){return t?.[0]===3&&t[1]===-23?{x:7.12,z:-36.75}:ra(t)}function Va(t,e){return!e||Math.abs(e[1]-t[1])>1}function gl(t,e,n=Math.random){const a=Wt[t].filter(s=>s!==e);return a[Math.floor(n()*a.length)]}const la=[{radius:.104,points:50},{radius:.287,points:25},{radius:.49,points:10}];function vl(t,e){return la.find(n=>Math.hypot(t,e)<=n.radius)?.points??0}const Ts=[[.72,1.67,0],[.28,2.81,.61]],tn=t=>Ts.reduce((e,[n,a,s])=>e+n*Math.sin(a*t+s),0),Oa=t=>Ts.reduce((e,[n,a,s])=>e-n*Math.cos(a*t+s)/a,0),xl=1.12;function bl(t){const e=Math.max(0,t)/xl%2;return 1-Math.abs(e-1)}const Do=.65,Xn=.07,_s=t=>t<Do-Xn?"low":t>Do+Xn?"high":"level";function wl(t,e){const n=.66-.29*t,a=.21*e*(1-.53*t),s=1.84*(t-Do),o=4*(.51-.21*t);return{duration:n,sample(i,l,r,p){return i.copy(l).lerp(r,p),i.x+=a*p*p,i.y+=p*(s+o*(1-p)),i}}}const Zo=2.6,pn=8,Hn=2,Ml=t=>Math.max(0,Math.ceil(t*pn-1e-8)),ca=[{at:2.9,type:"rock"},{at:5.15,type:"root"},{at:7.08,type:"log"},{at:8.95,type:"spire"},{at:10.6,type:"root",span:1.04},{at:13.36,type:"rock"},{at:14.75,type:"log"},{at:16.37,type:"root",span:1.54},{at:19.72,type:"spire"},{at:21.46,type:"log"},{at:23.04,type:"root",span:1.8},{at:26.38,type:"rock"},{at:28.24,type:"spire"}],Pn=29.78,yl={log:76,rock:99,spire:215},on=t=>Math.max(0,560*t*(1.12-t)),Ds=t=>500+Math.max(0,.45-t)*470,As=(t,e,n)=>Math.max(0,t+n*(e-560*n)),Is=ca.flatMap(({at:t,type:e,span:n=0})=>{if(e==="spire")return[-.65,-.37,0,.32,.55].map(s=>{const o=s+.46,i=o<0?on(.48+o):As(on(.48),Ds(.48),o);return{at:t+s,y:i+38}});const a=2+Math.round(n/.34);return Array.from({length:a+1},(s,o)=>{const i=-.34+(n+.68)*o/a;return{at:t+i,y:e==="root"?-99:on(.56+i)+38}})});function qa(){let t=0,e=0,n=-1,a=0,s=!1,o=0,i=0,l=0,r=null,p=0;const c=Is.map(f=>({...f,taken:!1}));return{pearls:c,get time(){return t},get height(){return e},get score(){return i},get boostAge(){return r===null?-1:n},get bubbles(){return Ml(this.breath)},get breath(){return 1-a/Zo},get pitch(){return n>=0?-.26*Math.cos(Math.PI*n/1.12):0},leap(){return n<0?(l=.2,!1):r!==null?!1:(r=e,p=Ds(n),n=0,!0)},tick(f,m){!m&&e>=0&&(s=!1),l>0&&n<0&&e>=-30&&!m&&(n=0,r=null,l=0),l-=f,n>=0?(n+=f,e=r===null?on(n):As(r,p,n),n>0&&e===0&&(n=-1)):m&&!s?e=Math.max(-147,e-430*f):e=Math.min(0,e+440*f),a=e<0?Math.min(Zo,a+f):0,a>=Zo-1e-9&&(a=Zo,s=!0),t+=f;for(const d of c)!d.taken&&Math.hypot((t-d.at)*360,e+42-d.y)<53&&(d.taken=!0,i++);const h=ca[o];if(!h)return t>=Pn?"finish":null;const g=h.at+(h.span??0)+.185;if(t>g)o++;else if(t>h.at-.185){if(h.type==="root"){if(e>-112)return s?"air":"root"}else if(e<yl[h.type])return h.type}return null}}}const Qt=O.smoothstep,Xa='<svg aria-hidden="true" viewBox="0 0 18 24"><rect x="2" y="1" width="14" height="22" rx="7"/><path d="M9 6v4"/></svg> Click tiles <em></em>'+ml,Pt=.12,nn=36,Ha="<kbd>777</kbd> Auto play on · Press again to take over <em></em>"+kn;function Sl(t,e,n,a,{top:s,bottom:o,side:i}){let l=1/0,r=-1/0,p=1/0,c=-1/0;for(const P of e){const{x:M,z:w}=ra(P),b=P?bn/2:1.62,y=P?wn/2:1.62;l=Math.min(l,M-b),r=Math.max(r,M+b),p=Math.min(p,w-y),c=Math.max(c,w+y)}const f=Math.tan(nn*Math.PI/360),m=Math.tan(Pt+Math.atan(f*(1-2*s))),h=Math.tan(Pt+Math.atan(f*(2*o-1))),g=i?.365:.5,d=r-l+.74;p-=.47,c+=.33;const u=Math.max((c-p)/(m-h),d/(2*f*a*(i?.55:.92)*(Math.cos(Pt)-Math.sin(Pt)*h))),v=(c+p+u*(m+h))/2,x=u*Math.cos(Pt)+(v-(c+p)/2)*Math.sin(Pt);t.set((l+r)/2+(1-2*g)*x*f*a,n+u,v)}function kl({camera:t,scene:e,maze:n,route:a,ui:s,sound:o,record:i,place:l,reduced:r}){const{actor:p,pose:c}=Pi(Ci());ys(p);const f=a.terrace+.04,{tile:m,cat:h,well:g}=n.signal,d=new be(new ro(.48,32),new We({color:1052205,opacity:.53,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2;const u=new ie;u.add(p,d),u.traverse(W=>W.layers.enable(Po)),u.visible=!1,e.add(u);const v=new rs,x=new Kn(new le(0,1,0),-f),P=new le,M=new le;let w,b,y,C,_,T,A,k;const I=[];let D,F,B,j;const H=(W,V,Y=0)=>{m.value.z=0,g.value=0,W?m.value.set(...W,V,Y):g.value=V};let ee,te,oe,ce=!1,ve=0,Le=0,re=0;function Ge(){const{clientWidth:W,clientHeight:V}=s.host||{};oe={w:W,h:V,aspect:t.aspect};const Y=s.trailLayout?.()??{top:.07,bottom:.24,side:!1};Sl(P,te,f,t.aspect,Y)}function qe(W){t.position.copy(M).lerp(P,W),t.rotation.set(-Math.PI*.5+Pt,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld()}function wt(W){const{x:V,z:Y}=Ho(W);u.position.set(V,f,Y),p.position.y=0,c(0)}function He(W=!1){A=w?Wt[w-1][0].at(-1):Mo,W||(b=gl(w,b)),wt(A),y=0,T=-1,_=0,C="watch",I.length=0,te=[A,...b],H(A,.15),s.hint(ce?Ha:Xa),s.badge("Smush Says",w+1+" / "+Wt.length,w/Wt.length),Me("Watch the floor"),Ge(),M.copy(!w||W?P:t.position),qe(r?1:0)}function Me(W,V=-1){const Y=b.map((Q,J)=>'<i class="'+(J<y?"lit":V===J?"pulse":"")+'"></i>');s.caption("<small>"+W+'</small><div class="beats">'+Y.join("")+"</div>")}function Xe(){ee=t.layers.mask,t.layers.set(Po),t.fov=nn,n.overhead(1),ce=!1,ve=0,Le=0,p.rotation.y=Math.PI,u.visible=!0,w=0,k=0,o.loadVoice(),h.value.set(0,0,0,0),He()}function Ve(){C==="found"?Xe():!ce&&["watch","repeat","step"].includes(C)&&He(!0)}function Z(W){const V=y?b[y-1]:A;if(!W){k++,_=0,C="miss",H(V,1,-1),o.miss(),s.caption('<span class="miss">Lost the sequence</span> · Watch again');return}D=Ho(V),F=Ho(b[y]),B=Va(V,b[y]),_=0,j=B?.47:.29,C="step",p.rotation.y=Math.atan2(F.x-D.x,F.z-D.z),H(b[y],.82,B?1:0),o.note(y)}function he(W){if(W==="Digit7"||W==="Numpad7"){if(C==="found"||C==="reveal")return;ve=Le>0?ve+1:1,Le=.85,ve===3&&(ve=0,ce=!ce,re=.3,I.length=0,s.hint(ce?Ha:Xa));return}ve=0,W==="KeyR"&&Ve()}function me(W,V,Y){if(ce||!Y||C!=="repeat"&&C!=="step")return;const Q=C==="step"?y+1+I.length:y;if(Q>=b.length)return;v.setFromCamera({x:W,y:V},t);const J=v.ray.intersectPlane(x,new le);if(!J||!n.onFloor(J.x,J.z))return;const[pe,ne]=vr(J.x,J.z),Ce=b[Q],ye=Ce?pe===Ce[0]&&ne===Ce[1]:Math.hypot(J.x-2.9,J.z+39.7)<1.65;C==="step"?I.push(ye):Z(ye)}function R(){const W=r?1:Qt(_,.38,1.87);if(g.value=1.6*(1-W),u.visible=W<.09,t.fov=nn+(64-nn)*W,t.updateProjectionMatrix(),n.overhead(1-W),t.position.copy(P).lerp(new le(2.9,f+1.68,-39.7),W),t.quaternion.setFromEuler(new Nn(-Math.PI/2+Pt,0,0,"YXZ")).slerp(new Ja().setFromEuler(new Nn(.31,-2.745,0,"YXZ")),W),_<1.77)return;C==="reveal"&&(C="found",i(1),o.meow(),s.badge("Smush Says",Wt.length+" / "+Wt.length,1),s.caption("<small>Smush</small>"+(k?"You took the scenic route. Did you bring fish?":"First try? Fine. You can pet me.")),s.hint(ia));const V=_-1.77,Y=Math.pow(Math.max(0,Math.cos((V-.39)*2.5)),75);h.value.set(Qt(V,0,.41)+.075*Math.sin(V*3),1.15-2*Qt(V,.13,.62),Y,V<1.48?Math.abs(Math.sin(V*10)):0)}function N(W){if(_+=W,Le-=W,C==="found"||C==="reveal")return R();if((oe.aspect!==t.aspect||oe.w!==s.host?.clientWidth||oe.h!==s.host?.clientHeight)&&(Ge(),qe(1),M.copy(P)),C==="repeat"&&ce){re-=W,re<=0&&Z(!0);return}if(C==="watch"){_-W<.63&&qe(r?1:Qt(_,0,.63));const V=.69-w*.033,Y=(_-.84)/V,Q=Math.floor(Y);if(Q<0)return;if(Q>=b.length){C="repeat",re=.35,H(A,.22),Me("Your turn · Click in order");return}Q!==T&&(T=Q,o.note(Q),Me("Watch the floor",Q));const J=Y-Q;H(b[Q],.86*(1-Qt(J,.52,.95)),Va(Q?b[Q-1]:A,b[Q])?1:0)}else if(C==="step"){const V=Math.min(1,_/j),Y=Qt(V,0,1);if(u.position.set(O.lerp(D.x,F.x,Y),f,O.lerp(D.z,F.z,Y)),p.position.y=Math.sin(V*Math.PI)*(B?.92:.1),c(Math.sin(V*Math.PI*(B?1:2)),B?.46*Math.sin(V*Math.PI):0),V<1)return;y++,y<b.length?(C="repeat",re=.08,Me("Keep going"),H(b[y-1],.23),I.length&&Z(I.shift())):(_=0,w++,C=w===Wt.length?"reveal":"saved",C==="reveal"?(ce=!1,t.layers.mask=ee,s.clearTrailLayout?.(),o.win(),s.caption(),s.hint(kn)):(o.note(6),s.caption("<b>✓</b> Saved")))}else(C==="saved"&&_>.54||C==="miss"&&_>.88)&&He()}return{start:Xe,key:he,point:me,update:N,replay:Ve,replayLabel:()=>C==="found"?Sn:C==="reveal"||ce?null:Cs,prepare(W){const V=t.clone(),{x:Y,z:Q}=Ho(Mo);V.layers.set(Po),V.position.set(Y,f+6,Q),V.rotation.set(-Math.PI/2,0,0);const J=W.passes[0],pe=J.camera;J.camera=V,u.position.set(Y,f,Q),u.visible=!0;try{W.render()}finally{u.visible=!1,J.camera=pe}},spot:{...ra(Mo),y:f+1.16,radius:1.95},idle:W=>H(Mo,.18+.1*Math.sin(W*2)),stop(){t.layers.mask=ee,s.clearTrailLayout?.(),n.overhead(0),u.visible=!1,H(Mo,0),h.value.set(0,0,0,0),C==="found"&&l(2.9,-39.7,-2.745,.31)}}}function Pl(t){if(!t)return;const e=t.createGain(),n=t.createGain();e.connect(t.destination),n.connect(t.destination),n.gain.value=.55;const a=rn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e),s=rn(t,new URL("/gs-not-so-tiny-game/assets/leaf-air-pop-D7W4M3qU.ogg",import.meta.url),n);return{dive(){a.stop(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(.08,t.currentTime),a.play(.12,1,{offset:.07})},pop(o){const i=2**((pn-1-o)/12);s.stop(),s.play(.08,i,{offset:.03,duration:.23})},surface(){s.stop(),e.gain.setTargetAtTime(0,t.currentTime,.035)},stop(){a.stop(),s.stop()}}}const Za=`
  varying vec2 screen;
  void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function Cl(t,e,n){const a=Pe(472),s={value:0},o={value:0},i={value:0},l={value:new Ie},r=G(t,new Ne(2,2),new Se({uniforms:{panorama:{value:e},span:l,time:o,scroll:i,twilight:s},depthWrite:!1,vertexShader:Za,fragmentShader:`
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
    }`}));r.frustumCulled=!1,r.renderOrder=-100;const p=us().children[0],c=G(t,new Ne(2,2),new Se({uniforms:{span:l},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),0,0,-3.65);c.frustumCulled=!1,c.renderOrder=-2;const f=[];for(const[h,g,d,u]of[[-18,2.47,9986715,.058],[-13,2.04,5455738,.11],[-8,1.53,1975885,.19]]){const v=new Ne(1,1);v.translate(0,.5,0);const x=new We({map:p.material.map,alphaTest:.24,color:8558014});x.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb=diffuseColor.rgb*.38+vec3(${new K(d).toArray().join(",")})*(1.-.38*vMapUv.y);`)},x.customProgramCacheKey=()=>String(d);const P=new ct(v,x,120),M=new Lt;for(let w=0;w<120;w++){const b=w*.28,C=g*(.75+.23*Math.sin(b*.9+h)+.13*Math.cos(b*1.7+h))*(.81+.32*a());M.scale.set(C*(.52+.23*a()),C,1),M.position.set(b+a()*.21,-.14,h+a()*.49),M.rotation.z=(a()-.5)*.15,M.updateMatrix(),P.setMatrixAt(w,M.matrix)}for(let w=-1;w<=1;w++){const b=w?P.clone():P;t.add(b),f.push({trees:b,offset:w*33.6,speed:u})}}const m=new sa({uniforms:{tDiffuse:{value:null},span:l,time:o,scroll:i},vertexShader:Za,fragmentShader:`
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
    }`});return Object.assign(m.uniforms,{span:l,time:o,scroll:i}),{water:m,update(h,g,d,u,v){s.value=O.smoothstep(v,3,Pn),l.value.set(d,u),o.value=h*(n?.4:1),i.value=g;for(const{trees:x,offset:P,speed:M}of f)x.position.x=P-g*M%33.6}}}const ft=(t,e=.78)=>oa(new Be({color:t,roughness:e,side:Fe}),t,!1,!0),Ao=ft("#737982"),fo=ft("#88472f",.56),mo=ft("#6d9047"),an=ft("#4b292a"),zl=ft("#D58B4F"),At=ft("#74ac37"),un=ft("#35723b"),Ls=ft("#ce80bb"),Tl=ft("#1a7474"),Ya=ft("#092938"),Wn=new We({color:new K(2.6,1.42,.32),side:Fe});function Gt(t,e,n,a=fo){const s=new Qe(e),o=e.length*4,i=24,l=new $e(s,o,1,i,!1),r=l.attributes.position;for(let p=0;p<=o;p++){const c=p/o*(n.length-1),f=Math.min(n.length-2,Math.floor(c)),m=s.getPointAt(p/o),h=O.lerp(n[f],n[f+1],c-f);for(let g=0;g<=i;g++){const d=g*2*Math.PI/i,u=p*(i+1)+g,v=h*(1+.075*Math.sin(d*9+c*.93)+.046*Math.sin(d*3-c)),x=L().fromBufferAttribute(r,u).sub(m).multiplyScalar(v).add(m);r.setXYZ(u,x.x,x.y,x.z)}}l.computeVertexNormals(),G(t,l,a)}function It(t,e,n,a,s,o,i){const l=[],r=[];for(let p=0;p<12;p++){const c=p*2.4,f=s*(.52+.57*i()),m=f*.105,h=Math.cos(c)*s*.86;for(let g=0;g<=5;g++){const d=g/5,u=l.length/3,v=e+h*d**1.5,x=n+f*d-.58*Math.abs(h)*d*d,P=a+Math.sin(c)*s*d*.58,M=m*Math.sin(.07+d*3.07);if(l.push(v-M,x,P,v,x+.45*M,P+.57*M,v+M,x,P),g)for(let w=u;w<u+2;w++)r.push(w-3,w-2,w,w,w-2,w+1)}}G(t,vt(l,r),o)}function fa(t,e,n,a,s){It(t,e,n,a,.28,un,s);for(let o=-1;o<=1;o++){const i=.3+.26*s(),l=o*.15;ke(t,L(e,n,a),L(e+l,n+i,a),.011,.005,At);for(let r=0;r<9;r++){const p=.047-.003*r,c=.53+r*.06;xe(t,e+l*c+.026*Math.cos(r*2.7),n+c*i,a+.03*Math.sin(r*2.7),p,p*1.2,p,Ls,s)}}}function Rs(t,e){const n=.82+e()*.09;for(const s of[-1,1]){const o=s*.31,i=s<0?.22+e()*.11:.39+e()*.14,l=xe(t,o,-1.48,-.18,.58,1.97,.62,Ao,e);l.rotation.set(-.06,e()*.65,.27*s),xt(l,e(),e(),i*.8,e())}const a=xe(t,.04,n-.78,.17,.63,.87,.61,Ao,e);xt(a,e(),e(),.65,e()),a.rotation.set(-.08,.3,.23);for(let s=0;s<9;s++){const o=e()*.61-.41;xe(t,o,n-.1+o*.41,.07+e()*.3,.17,.082,.24,mo,e)}It(t,-.17,n-.15,.16,.31,At,e)}const _l=new We({color:new K(.46,2.7,2.25),side:Fe});function Dl(t,e){Rs(t,e);const n=xe(t,0,.7,-.16,.66,1.47,.67,Ao,e);xt(n,e(),e(),.31,e()),n.rotation.set(-.04,.18,.07);const a=xe(t,.45,.45,-.07,.47,.92,.6,Ao,e);xt(a,e(),e(),.48,e()),a.rotation.set(.1,.32,-.19),It(t,.57,1.12,.14,.41,At,e);for(let s=0;s<8;s++){const o=e()*.6-.4;xe(t,o,1.97+.13*o,.03+e()*.17,.21,.1,.26,mo,e)}It(t,-.19,1.96,.11,.25,At,e);for(const s of[.84,1.12]){const o=vt([-.25,0,0,0,.17,0,.25,0,0,.25,-.11,0,0,.05,0,-.25,-.11,0],[0,1,4,0,4,5,1,2,3,1,3,4]);G(t,o,_l,0,s,.89)}}function Es(t,e){const n=.22+e()*.38;Gt(t,[L(1,10,0),L(1,5,0),L(n,3,0),L(-.12,1.54,0),L(.04,.7,0),L(.14,-.31,0)],[1.34,1,.55,.51,.45,.06]);for(const a of[-1,1]){Gt(t,[L(.04,1.48,.1),L(a*.36,.89,.21),L(a*.64,.48,.22),L(a*.58,-.02,.25),L(a*.3,-.4,.26)],[.32,.24,.136,.086,.012]),Gt(t,[L(.29,2.76,0),L(a*.72,3.25,0),L(a*1.24,3.94,.1),L(a*2.5,4.36,.08)],[.39,.3,.14,.018]);for(let s=0;s<4;s++){const o=a*(.4+e()*.48),i=1.01+.44*e(),l=new Qe([L(a*.22,i+.66,.33),L(o,i,.48),L(o+.08,i-.35,.46),L(o,i-.78,.44)]);G(t,new $e(l,18,.01,5,!1),un);for(let r=1;r<=9;r++){const p=l.getPointAt(r/9);xe(t,p.x+(r%2?.042:-.042),p.y-.044,p.z,.043,.099,.025,r%3?un:At,e).rotation.set(.12,0,r%2?.65:-.65)}}for(let s=0;s<15;s++){const o=no(t,a*(1.14+e()*.7),3.83+.085*s,1.22+1.17*e(),.52+e()*.47,.4+e()*.43,.16,"#b1df72");o.rotation.x=.21+e()*.49,o.position.x=a*(.3+e()*.56)}}for(let a=0;a<8;a++){const s=a*.72;xe(t,.57*Math.cos(s),1.04+.32*e(),.47*Math.sin(s),.28,.17,.16,mo,e)}fa(t,.23,1.21,.55,e)}function Al(t,e,n){for(const s of[0,n]){const o=new ie;Es(o,e),o.scale.set(s===0?1:-1,.92+.14*e(),1),o.position.x=s,t.add(o)}const a=s=>Math.sin(s/n*Math.PI);for(const s of[-1,1]){const o=[],i=[];for(let l=0;l<=12;l++){const r=n*l/12,p=Math.sin(r*2.9)*s;o.push(L(r,.14+.62*(1-a(r))**3+.105*p,.06+s*.21*Math.cos(r*2.9))),i.push(.27+.11*Math.cos(r*1.9+s)**2)}Gt(t,o,i,s===1?fo:an)}for(let s=.43;s<n-.25;s+=.31+e()*.13){const o=.46+.53*(1-a(s))**3+.09*e();xe(t,s,o,.12,.38,.15,.34,mo,e),e()<.22?fa(t,s,o+.07,.23,e):It(t,s,o+.07,.2,.18+e()*.33,At,e);const i=e()-.5;Gt(t,[L(s,o,.22),L(s+i*.48,.18,.41),L(s+i*.76,-.04,.37),L(s+i,-.19-e()*.22,.29)],[.105,.091,.047,.006],fo)}}function Il(t,e){const n=new ie;t.add(n),n.rotation.set(-.035,-.61,.18),Gt(n,[L(0,0,-1.63),L(-.04,.012,-.65),L(.024,.01,.3),L(0,0,.62)],[.59,.56,.555,.51]);for(let a=0;a<23;a++){const s=a*2.399,o=Math.cos(s),i=Math.sin(s);Gt(n,[L(o*.55,i*.55,-1.61),L(o*.53-.05,i*.52,-.43),L(o*.51+.06,i*.51,.37),L(o*.48,i*.48,.61)],[.045,.07,.049,.026],a%4?fo:an)}G(n,new ro(.53,48),an,0,0,.623),G(n,new ro(.47,48),zl,0,0,.635);for(let a=0;a<7;a++){const s=G(n,new ot(.051+a*.059,.009,5,42),an,.028,0,.642);s.scale.y=.87+e()*.19}ke(n,L(0,.39,0),L(-.24,.78,.02),.13,.069,fo);for(let a=0;a<9;a++)xe(t,.11+e()*.64,.47,-.17,.23,.13,.29,mo,e);It(t,.26,.52,-.07,.21,At,e)}function Ll(t,e,n){const a=new ie;for(let o=0;o<54;o++){const i=o*.48,l=n===0?.02+.158*Math.sin(i*1.78)+.09*Math.cos(i*2.6):n===1?-2.87:-3.38,r=.27+.4*e();xe(a,i,l-.36,e()*.45,.45+r,.4+r*.64,.49,n===2?Ya:Ao,e),n===0?(xe(a,i,l+.085,.42,r+.18,.18,.29,mo,e),o%4===0?fa(a,i,l+.17,.48,e):It(a,i,l+.22,.39,.13+e()*.36,o%2?At:un,e)):It(a,i,l+.08,.38,.34+e()*.55,n===1?Tl:Ya,e)}const s=t(a);if(!n)for(const o of s.children){const i=o.geometry.attributes.position;for(let l=0;l<i.count;l++)i.setY(l,Math.max(-.041,i.getY(l)))}return s}function Rl(){const t=new ie;for(const n of[0,2.7])ke(t,L(n,-3.7,0),L(n,3.1,0),.047,.039,fo),G(t,new po(.11),Wn,n,3.1,0).scale.y=1.55;const e=new Qe([L(0,3,0),L(1.35,2.74,0),L(2.7,3,0)]);G(t,new $e(e,24,.012,6,!1),Wn);for(let n=0;n<9;n++){const a=e.getPointAt(n/9),s=e.getPointAt((n+1)/9);G(t,vt([...a.toArray(),...s.toArray(),a.x+.13,a.y-.37,.05],[0,1,2]),n%2?Ls:Wn)}return t}function El(t,e){const n=[],a=[],s=[];for(const[c,f]of[[-.24,.008],[-.17,.065],[-.07,.079],[.08,.052],[.185,.018],[.28,.085]]){const m=n.length/3;for(let h=0;h<10;h++){const g=h*.2*Math.PI,d=Math.sin(g);if(n.push(c,d*f,Math.cos(g)*f*(c>.2?.12:.6)),s.push(...new K(1524327).lerp(new K(7256490),.53-d*.46).toArray()),m){const u=m+h,v=m+(h+1)%10;a.push(u-10,v-10,u,v-10,v,u)}}}const o=vt(n,a);o.setAttribute("color",new de(s,3));const i=new Be({vertexColors:!0,roughness:.33,metalness:.38,side:Fe}),l=new ct(o,i,7),r=new Lt,p=Array.from({length:l.count},(c,f)=>[f*.38,e()*.43,e()*.37+.63]);return t.add(l),l.frustumCulled=!1,(c,f,m)=>{const h=m+5,g=m*.5+1-(c*.47+f*.57)%h;p.forEach(([d,u,v],x)=>{const P=f*2.2-x*.85;r.rotation.set(0,.41*Math.sin(5*P),.125*Math.cos(P)),r.scale.setScalar(v),r.position.set(g+d,-1.96+u+.105*Math.sin(P),-2.1-.11*x),r.updateMatrix(),l.setMatrixAt(x,r.matrix)}),l.instanceMatrix.needsUpdate=!0}}function Fl(t,e){const n=Pe(817),a=[];for(const[l,r,p]of[[0,.32,-4.5],[1,.65,-3],[2,1.18,2.8]]){const c=Ll(e,n,l);for(let f=-1;f<=1;f++){const m=f?c.clone():c;t.add(m),m.position.z=p,a.push({group:m,offset:f*25.92,rate:r})}}const s=ca.map(({type:l,at:r,span:p=0})=>{const c=new ie;return p?Al(c,n,p*3.6):{root:Es,log:Il,rock:Rs,spire:Dl}[l](c,n),{at:r,span:p,group:e(c)}}),o=e(Rl());s.push({at:Pn,group:o});for(const{group:l}of s)t.add(l),l.position.z=-1.3;const i=El(t,n);return(l,r,p,c,f)=>{i(l,f,c);for(const{group:m,offset:h,rate:g}of a)m.position.x=h-l*g%25.92;for(const{at:m,group:h,span:g=0}of s)h.position.x=r+m*p-l-(h===o?1.35:0),g&&(h.scale.x=p/3.6),h.visible=h.position.x<c/2+3&&h.position.x+g*p>-c/2-3,h.visible&&h!==o&&(h.position.y=.023*Math.sin(3.4*f+m))}}function Bl(t){const e=Is.length,n=new Ne(1.14,1.14),a=new zi(new Float32Array(e),1);n.setAttribute("fade",a);const s=new Se({transparent:!0,depthWrite:!1,blending:gt,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),o=new ct(n,s,e),i=new Dt;o.frustumCulled=!1,t.add(o);const l=new Map;return(r,p,c,f,m)=>{r.time||l.clear(),s.uniforms.time.value=p;let h=0;for(const g of r.pearls){const d=c+(g.at-r.time)*f;if(Math.abs(d)>m/2+.8)continue;g.taken&&!l.has(g)&&l.set(g,p);const u=g.taken?.001+(p-l.get(g))*3.2:0;u>=1||(a.setX(h,u),o.setMatrixAt(h++,i.makeTranslation(d,g.y/100+.038*Math.sin(4*p+g.at),1)))}a.needsUpdate=o.instanceMatrix.needsUpdate=!0,o.count=h}}function Wl(t,e){const n=Pe(209),a=224,s=new je,o=new lt(new Float32Array(a*3),3),i=new lt(new Float32Array(a),1);s.setAttribute("position",o),s.setAttribute("size",i);const l=new Se({transparent:!0,depthWrite:!1,blending:gt,vertexShader:`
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
      }`}),r=new zo(s,l);r.frustumCulled=!1,t.add(r);const p=Array.from({length:158},()=>[n(),n(),n()]);let c=[];return{reset(){c=[]},splash(f=0){if(!e)for(let m=0;m<24;m++)c.push({height:f,x:n()*1.54-.77,vx:4.6*(n()-.68),vy:f?n()*1.5-.6:.75+n()*2.9,age:0})},update(f,m,h,g,d,u,v,x){let P=0;function M(w,b,y,C){P!==a&&(o.setXYZ(P,w,b,y),i.setX(P++,C*x))}for(const[w,b,y]of p){const C=O.euclideanModulo(w-m*(.1+.45*y)/h,1),_=u?(b+.29*f)%1*6-1:b*6.5-2.92+.18*Math.sin(w*49+f*1.1);M((C-.5)*h,_,u?1:-2,(_>0?10:6)*(.38+y)*(.82+.24*Math.sin(5*f+50*y)))}if(d<.01)for(let w=0;w<18;w++){const b=(w/18+f*1.67)%1,y=d<-.2?d+.24+b*.85+.12*Math.sin(w*31):.025+.137*Math.sin(Math.PI*b)*Math.cos(w*2.43);M(g-.62-1.87*b,y,1,(1-b)*10)}for(const w of c)w.age+=v,M(g+w.x+w.age*w.vx,w.height+w.age*(w.vy-4.5*w.age),1,14*(1-w.age));c=c.filter(w=>w.age<.81),o.needsUpdate=i.needsUpdate=!0,s.setDrawRange(0,P)}}}function Ul({environment:t,panorama:e,bake:n,rider:a,reduced:s}){const o=new Zn,i=new as(-7,7,4.4,-3.6,.1,42);i.position.z=8,o.environment=t,o.environmentIntensity=.78;const l=Cl(o,e,s),r=new cn(16765081,3.1),p=new cn(11987199,3.8);r.position.set(4,5,1),p.position.set(-2,3,-4),o.add(r,p,new ls(16768508,4506863,1.03));const c=Fl(o,n),f=Bl(o),m=Wl(o,s);let h=0;function g(d,u,v,x,P,M,w){if(!(M>0&&Number.isFinite(M)))return;const b=Math.max(9,8*M),y=b/M;(b!==h||i.top!==y*.55)&&(h=b,i.left=-b/2,i.right=b/2,i.top=y*.55,i.bottom=-y*.45,i.updateProjectionMatrix());const C=-.265*b,_=O.clamp(b*.26,3.1,4.2),T=d.time*_;l.update(u,T,b,y,d.time),c(T,C,_,b,u),f(d,u,C,_,b);const A=d.height/100,k=v==="lost",I=v==="finish",D=s?0:.036*Math.sin(4.9*u);a.root.position.set(C,A+.087+D,.05),a.root.rotation.z=s?0:k?-.36*Math.min(1,x*3):A>0?-d.pitch:D*1.5;const F=k?1:A>0?Math.abs(d.pitch)*3.65:A<-.1?.68:0;a.pose(u,F,s||k||I?-1:d.boostAge),m.update(u,T,b,C,A,I,P,w/y/85)}return{draw:g,mount(){o.add(a.root)},reset:m.reset,splash:m.splash,compile(d,u){return cs(d,i,o,{outputTarget:u})},render(d){const[u,v]=d.passes,x=u.scene,P=u.camera,{strength:M,threshold:w}=v;u.scene=o,u.camera=i,v.strength=.48,v.threshold=.83,d.insertPass(l.water,1);try{d.render()}finally{d.removePass(l.water),u.scene=x,u.camera=P,v.strength=M,v.threshold=w}}}}const Nl=new $n({color:13107189,roughness:.08,metalness:.55,clearcoat:1}),Fs=new ho(1,12,9);function jl(t,e,n,a,s,o,i,l,r=Fs){const p=G(t,r,e,n,a,s);return p.scale.set(o,i,l),p}function Gl(t){const a=L(0,1,0),s=new ie,o=new ie,i=[];s.name="Smush · river spider",s.rotation.y=-2.2,s.scale.setScalar(3.56);const{leg:l,stripe:r}=Ei(o,({hip:_,knee:T,ankle:A,tip:k})=>{const I=k.clone().applyAxisAngle(a,-2.2).multiplyScalar(3.0616),D=I.x/1.15,F=Ut(D,1).z-.07*D*D,B=.91*Math.tanh(1.25*(I.z-.07*D*D)/F),j=Ut(D,B).divideScalar(3.56).applyAxisAngle(a,2.2);A.copy(j).multiplyScalar(.88),A.y=j.y+.018,T.lerp(A,.11);const H=a.clone().cross(T).normalize();i.push({hip:_,knee:T,ankle:A,toe:j,hinge:H})}),p=t(o);s.add(p);function c(_,T){const A=new ct(_,T,8);return A.instanceMatrix.setUsage(Ti),s.add(A),A}const f=L(),m=new Lt;function h([_,T]){const A=new Ye(T,_,1,12).translate(0,.5,0),k=c(A,l);return(I,D,F)=>{f.subVectors(F,D),m.scale.y=f.length(),m.position.copy(D),m.quaternion.setFromUnitVectors(a,f.normalize()),m.updateMatrix(),k.setMatrixAt(I,m.matrix),I===7&&(k.instanceMatrix.needsUpdate=!0)}}const g=h(jo.upper),d=h(jo.lower),u=h(jo.foot),v=c(Fs,r),x=new Dt,P=jo.knee,M=L(),w=L(),b=L(),y=L();function C(_,T,A){p.position.y=.017+.003*Math.sin(4*_)-.021*T,p.rotation.x=.035*Math.sin(_*3)-.14*T;for(const[k,{hip:I,knee:D,ankle:F,toe:B,hinge:j}]of i.entries())M.copy(I).applyQuaternion(p.quaternion).add(p.position),w.copy(D),w.y+=.004+.003*Math.sin(4*_+k*1.5)-.019*T,w.x*=1+.08*T,b.copy(F),y.copy(B),A&&(y.sub(F).applyAxisAngle(j,1.84*A),b.sub(w).applyAxisAngle(j,1.07*A),w.sub(M).applyAxisAngle(j,-.28*A).add(M),b.add(w),y.add(b)),g(k,M,w),d(k,w,b),u(k,b,y),v.setMatrixAt(k,x.makeScale(P,P,P).setPosition(w));v.instanceMatrix.needsUpdate=!0}return{spider:s,pose:C}}function Ut(t,e){const n=.79*Math.pow(Math.max(0,1-t*t),.8)*(1-.22*t),a=.15*t*t+.05*t**5+.1*e*e*(1-t*t);return L(1.15*t,a+.009*e*Math.sin(18*t),e*n+.07*t*t)}function Vl(t){const e=new ie,n=[],a=[],s=[],o=new Be({color:12773233,roughness:.48}),i=new Be({vertexColors:!0,side:Fe,roughness:.61}),l=new K(1464103),r=new K(9030441);for(let f=0;f<=64;f++)for(let m=0;m<=24;m++){const h=f/32-1,g=m/12-1,d=f*25+m,u=Ut(h,g);n.push(...u.toArray());const v=.25+.25*Math.abs(g)+.23*h*h+.18*Math.sin(19*h-4*Math.abs(g)),x=1-.79*Math.exp(-4*u.x**2-6*u.z**2);s.push(...l.clone().lerp(r,v).multiplyScalar(x).toArray()),f&&m&&a.push(d-26,d-25,d,d-26,d,d-1)}const p=vt(n,a);p.setAttribute("color",new de(s,3)),G(e,p,i);function c(f,m){const h=new Qe(f);G(e,new $e(h,f.length*2,m,5,!1),o)}c([L(-1.38,.26,-.015),L(-1.24,.153,.02),...Array.from({length:17},(f,m)=>Ut(m/8-1,0))],.018);for(const f of[-1,1]){c(Array.from({length:33},(m,h)=>Ut(h/16-1,f)),.009);for(let m=0;m<9;m++){const h=-.9+.194*m;c(Array.from({length:7},(g,d)=>Ut(h+.27*(1-h*.35)*(d/6)**1.4,f*d/6)),.005)}}for(const[f,m,h]of[[-.74,.34,.053],[-.66,.53,.026],[.56,.73,.04],[.63,.74,.019],[.76,-.64,.029]]){const g=Ut(f,m);jl(e,Nl,g.x,g.y+h*.52,g.z,h,h*.76,h)}return t(e)}function Ol(t){const e=new ie,n=new ie,{spider:a,pose:s}=Gl(t),o=.29;a.position.y=-o,n.add(a),e.add(Vl(t),n),e.rotation.x=.335;function i(l,r,p=-1){const c=O.clamp(p/.68,0,1),f=O.smoothstep(c,0,.3)*O.smoothstep(1-c,0,.3);n.position.y=o+.44*4*c*(1-c),n.rotation.z=-2*Math.PI*O.smoothstep(c,.05,.95);const m=Math.max(0,1-Math.abs(p-.7)/.12);s(l,Math.max(r,.91*m),f)}return i(0,0),{root:e,pose:i}}function ql({scene:t,camera:e,canvas:n,panorama:a,bake:s,ui:o,sound:i,getAudio:l,record:r,reduced:p}){const c=Ol(s),f=new ie;t.add(f),f.add(c.root),f.rotation.y=.65,f.scale.setScalar(.41);const m={x:-5.49,y:.67,z:5.38,radius:2.45};function h(I){f.position.set(m.x,-.18+Math.sin(I*2)*.024,m.z+.048*Math.cos(I*1.2)),f.rotation.z=Math.sin(I*1.9)*.06,c.pose(I,0)}h(0);const g="<span><kbd>Space</kbd> or <kbd>Click</kbd> Jump<span> · Tap again in midair</span></span> <em></em> <span>Hold <kbd>S</kbd> to dive</span> <em></em> <span><kbd>R</kbd> Restart</span> <span><kbd>Esc</kbd> Leave</span>";let d,u,v,x,P,M,w,b;function y(){d??=Ul({environment:t.environment,panorama:a,bake:s,rider:c,reduced:p}),d.mount()}function C(){c.root.position.set(0,0,0),c.root.rotation.z=0,f.add(c.root),h(0)}function _(I){y();try{d.draw(qa(),0,"ready",0,0,e.aspect,n.height),d.render(I)}finally{C()}}function T(){y(),u??=Pl(l()),u?.stop(),v=qa(),x="ready",P=M=b=0,w=!1,o.hint(g),o.caption("<small>Collect the fireflies</small>Double jump over tall rocks. Dive under roots."),d.reset(),k(0,new Set)}function A(I){if(I==="KeyR")return T();x==="run"&&["KeyW","Space","ArrowUp"].includes(I)&&v.leap()&&(d.splash(v.height/100),i.tone(415,1040,.042,.28,0,"triangle"))}function k(I,D){if(P+=I,M+=I,x==="ready"&&P>1.26&&(x="run",o.caption(),i.note(2)),x==="run"){w=D.has("KeyS")||D.has("ArrowDown");const F=v.height,B=v.bubbles,j=v.tick(I,w);for(v.bubbles<B&&v.bubbles<=Hn&&u?.pop(v.bubbles);b<v.score;)i.note(2+b%3),b++;F===0&&v.height>0&&i.tone(260,650,.043,.29,0,"triangle"),F<0!=v.height<0?(d.splash(),v.height<0?u?.dive():u?.surface()):F>0&&v.height===0&&(d.splash(),i.tone(170,440,.055,.21),i.tone(550,830,.024,.13,.065)),j&&(P=0,x=j==="finish"?"finish":"lost",d.splash(),x==="finish"?(i.win(),r(b,v.pearls.length),o.caption("<small>"+b+" / "+v.pearls.length+" fireflies</small>"+(b===v.pearls.length?"A perfect run!":"Made it downstream!"))):(u?.surface(),i.miss(),j==="air"?o.caption("Out of air! Dive a little later."):j==="root"?o.caption(w?"Dive a little earlier.":"Hold <kbd>S</kbd> until the last root passes."):j==="spire"?o.caption("Tap <kbd>Space</kbd> again in midair to clear the tall rock."):o.caption("Jump just before the "+(j==="rock"?"rocks.":"log."))),o.hint(ia))}o.air(x==="run"?v.bubbles:null),o.badge("Leaf of Faith","✦ "+b+" / "+v.pearls.length,v.time/Pn),d.draw(v,M,x,P,I,e.aspect,n.height)}return{idle:h,prepare:_,start:T,key:A,update:k,spot:m,replay:T,replayLabel:()=>x==="lost"||x==="finish"?Sn:"Restart",compile(I,D){y();try{return d.compile(I,D)}finally{C()}},point(I,D,F){F&&((x==="finish"||x==="lost")&&P>.34?T():A("Space"))},render(I){d.render(I)},stop(){u?.stop(),C()}}}const Qa="#100e21",Xl={low:"#ffca70",level:"#79ffe1",high:"#ff8875"};function Hl(t,e,n,a){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","ag-dart-guide"),s.setAttribute("aria-hidden","true"),s.style.display="none",s.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="arc">
        <path stroke="${Qa}" stroke-width="7" stroke-opacity=".83"/>
        <path stroke="#fffbed" stroke-width="4"/>
      </g>
      <g class="timing" stroke-dashoffset="-4">
        <circle pathLength="100" stroke="${Qa}" stroke-width="6.5"/>
        <circle pathLength="100" stroke="currentColor" stroke-width="3"/>
      </g>
    </g>`,t.prepend(s);const o=s.querySelector(".timing"),i=s.querySelector(".arc"),l=new Dt,r=new le;function p(c,f,m,h,g){const d=t.clientWidth,u=t.clientHeight,v=Math.max(.84,Math.min(1.36,Math.min(u,d*1.45)/680));l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(e.matrixWorld);const x=()=>((1+r.x)*d*.5).toFixed(2),P=()=>((1-r.y)*u*.5).toFixed(2);s.style.display="block",r.copy(m).applyMatrix4(l),o.setAttribute("transform","translate("+x()+" "+P()+") scale("+v+")"),o.style.display=g?"":"none",i.style.opacity=g?"1":".72";const M=_s(h);s.style.color=Xl[M],o.setAttribute("stroke-dasharray",M==="level"?"none":"17 8");const w=23+(a?0:38*Math.abs(h-Do));for(const y of o.children)y.setAttribute("r",w);let b="";for(let y=0;y<=24;y++)f.sample(r,m,c,y/36).applyMatrix4(l),b+=(y?"L":"M")+x()+" "+P();i.setAttribute("stroke-dasharray",".1 "+15*v);for(const y of i.children)y.setAttribute("d",b)}return{show:p,hide(){s.style.display="none"}}}const Co=2.46,Bs=.118,$a=Bs+.002,Jt=-17.4,Vt=-1.62,yo=2.65,Ka=(t,e)=>t<-13.25&&t>-19.15&&Math.abs(e-Vt)<2.18,Zl=(t,e)=>Math.hypot(t-Jt+.56,e-Vt+1.4)<.63||Math.abs(t-Jt-.05)<.37&&e>Vt-1.97&&e<Vt+1.47,sn=["#88ffe4","#ffae75","#ff90c4"],Un="<span><kbd>Mouse</kbd> or <kbd>WASD</kbd> Aim</span> <em></em> <span>Hold <kbd>Click</kbd> or <kbd>Space</kbd> · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>",Yl='<span><i class="ag-level"></i> Level power</span> <em></em> <span>Power cycles · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>';function Ws(t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const a=new ao(n);return a.colorSpace=bt,a.anisotropy=8,{ctx:n.getContext("2d"),material:new We({map:a})}}function Ql(){const{ctx:t,material:e}=Ws(1024,1024);t.translate(512,512),t.scale(1e3,1e3),t.fillStyle="#182839",t.fillRect(-.512,-.512,1.024,1.024);const n=[["#ff5642","#e23e35"],["#1f827c","#295c5e"],["#f7b369","#933e38"]],a=(i,l,r)=>{t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.strokeStyle=l,t.lineWidth=r,t.stroke()},s=Math.PI/10;for(let i=2;i>=0;i--){const l=la[i].radius;for(let r=0;r<20;r++)t.rotate(s),t.beginPath(),t.moveTo(0,0),t.arc(0,0,l,-s/2,s/2),t.fillStyle=n[i][r%2],t.fill();a(l,"#1b1b28",.015),a(l,"#ffdb89",.004)}const o=Pe(765);for(let i=0;i<18e3;i++){const l=Math.sqrt(o())*.486,r=o()*Math.PI*2;t.fillStyle=i%2?"#fff7be2d":"#32181740",t.fillRect(l*Math.cos(r),l*Math.sin(r),.0015,.0035)}for(let i=0;i<10;i++)t.rotate(2*s),t.fillStyle="#ffe4aa",t.fillRect(-.004,-.46,.008,.034),t.fillStyle="#202339",t.fillRect(-.004,-.245,.008,.029);return t.fillStyle="#172030",t.beginPath(),t.arc(0,0,.039,0,2*Math.PI),t.fill(),a(.039,"#ffe5a4",.005),e}function $l(t,e,n,a,s,o){const i=ms(174,4.2);i.position.set(1.4,-.17,-.56),t.add(i);const l=(h,g,d)=>{const u=new Qe(h),v=h.length*5,x=new $e(u,v,1,10,!1),P=x.attributes.position;for(let M=0;M<=v;M++){const w=M/v,b=u.getPointAt(w),y=O.lerp(g,d,w)*(1+.05*Math.sin(w*22));for(let C=M*11;C<(M+1)*11;C++){const _=L().fromBufferAttribute(P,C).lerp(b,1-y);P.setXYZ(C,_.x,_.y,_.z)}}return x.computeVertexNormals(),G(t,x,e),u},r=l([L(1.43,2.1,-.47),L(.79,2.47,-.24),L(.33,2.63,.03),L(-.05,2.65,.08),L(-.61,2.62,.09),L(-1.22,2.68,.06),L(-1.85,2.87,-.29)],.203,.032),p=l([L(-.69,2.63,.09),L(-1.12,2.8,.18),L(-1.95,2.76,.56)],.082,.021),c=Pe(108);for(let h=0;h<24;h++){const g=(h%3?r:p).getPointAt(.69+.31*c()),d=no(t,-.58-c()*2.7,0,.58+.75*c(),.25+.12*c(),.33+.48*c(),.11,"#b4eea6");d.position.copy(g),d.rotation.z=c()-.5}for(let h=0;h<10;h++)no(t,h*.65,0,1.28,.37,.42,.09,"#abd694").position.set(1.4,2.93+c()*.12,-.5);for(let h=-2;h<=2;h++){const g=G(t,new ot(.138,.014,6,28),n,h*.026,2.65,.08);g.rotation.y=Math.PI/2,g.rotation.z=h*.028}ke(t,L(0,2.56,.08),L(0,Co,.08),.021,.021,n),G(t,new ot(.044,.012,8,24),s,0,Co,.08);const f=new Qe([L(-1.4,2.72,.07),L(-.71,2.43,.13),L(0,2.53,.22),L(.8,2.28,.09),L(1.47,2.44,-.2)]);G(t,new $e(f,42,.007,5,!1),q("#4e2527"));for(let h=1;h<17;h++){const g=f.getPointAt(h/17);o(g.x,g.y-.028,g.z,.023,.046,.024,e),G(t,new ho(.026,10,8),a,g.x,g.y-.058,g.z).scale.y=1.38}const m=-1.24;ke(t,L(m,2.67,.06),L(m,1.86,.06),.008,.008,s);for(const h of[-.17,.17])o(m,1.62+h,.06,.238,.05,.238,e);o(m,1.62,.06,.157,.315,.157,a);for(const h of[-.082,.082])o(m+h,1.62,.146,.017,.32,.018,e);G(t,new Qn(.19,.128,4),s,m,1.88,.06).rotation.y=Math.PI/4}function Kl(t,e){const n=["#ff8851","#ffe6a4"].map((i,l)=>{const r=G(t,new Ne(1,1,2,16),q(i),-1.24,2.29-l*.065,.08);return r.frustumCulled=!1,r.geometry}),a=Pe(477),s=new po(1),o=Array.from({length:e?7:23},(i,l)=>{const r=G(t,s,q(["#ffb259","#97d7a2","#ffd384"][l%3],!0));return r.scale.set(.014+a()*.018,.007+a()*.006,.003),r.castShadow=!1,r.receiveShadow=!1,{m:r,x:a()*6-3,phase:a()*7,speed:.32+a()*.48,z:-.27-a()*2.8}});return(i,l)=>{for(const[r,p]of n.entries()){const c=p.attributes.position;let f=0,m=0;for(let h=0;h<=16;h++){const g=h/16,d=1.61*tn(i-g*.32)+.24*g*Math.sin(8*g-8*i+r)+.1-r*.24,u=Math.sin(d),v=Math.cos(d);h&&(f+=u*(.034-r*.008),m-=v*(.034-r*.008));for(let x=0;x<3;x++){const P=(x-1)*(.034-r*.01),M=h===16&&x===1?.053:0;c.setXYZ(h*3+x,f+P*v-M*u,m+P*u+M*v,.016*Math.sin(g*9-i*5))}}c.needsUpdate=!0,p.computeVertexNormals()}for(const{m:r,x:p,phase:c,speed:f,z:m}of o){const h=(i*f+c)%3.6;r.position.set(p+1.65*(Oa(i)-Oa(i-h/f)),3.23-h+.11*Math.sin(c+i*4),m),r.rotation.set(c+2.2*i,Math.sin(i*2+c),c+2*i+.5*l)}}}function Jl(t,e){const n=new ie,a=q("#88472f"),s=q("#b67441"),o=q("#ecad54"),i=q("#ffd28a",!0).clone();i.color.setRGB(4.1,2.1,.67);const l=(d,u,v,x,P,M,w)=>G(n,new Oe(x,P,M,2,.014),w,d,u,v),r=q("#d7a969");$l(n,a,r,i,o,l);const p=new ie;for(const d of[-1,1]){const u=L(d*.26,2.098,-.04);ke(p,L(0,Co,-.04),u,.014,.014,r),G(p,new ot(.032,.01,8,20),o,...u.toArray())}G(p,new Ye(.595,.61,.17,80),q("#252335"),0,1.56,-.092).rotation.x=Math.PI/2;for(const d of[.513,.578])G(p,new ot(d,.012,6,90),o,0,1.56,-.001);for(let d=0;d<20;d++){const u=Math.PI*d/10;G(p,new po(.014),d%5?o:i,.548*Math.sin(u),1.56+.548*Math.cos(u),.004)}l(1.37,1.56,-.084,.89,1.15,.125,s);for(let d=0;d<4;d++)l(0,.085,2.35+d*.16,1.36,.15,.155,d%2?s:a);l(0,.162,2.39,1.32,.009,.029,i),t.add(e(n));const c=new ie,f=e(p);c.position.set(0,Co,Bs),f.position.y=-Co,t.add(c),c.add(f),G(f,new ro(.512,96),Ql(),0,1.56,.002);const m=Ws(512,660);G(t,new Ne(.82,1.08),m.material,1.37,1.56,-.018);const h=new So("#ffaf51",3.8,4.8,1.7);return h.position.set(.28,2.09,.85),t.add(h),{draw:d=>{const u=m.ctx;u.fillStyle="#152738",u.fillRect(0,0,512,660),u.textAlign="center",u.font='bold 41px "Space Grotesk",sans-serif',u.fillStyle="#ffdf99",u.fillText("BLAME THE WIND",256,83,426),u.fillRect(43,112,426,4);for(const[v,{points:x}]of la.entries()){const P=119+v*137;u.fillStyle=["#ff6850","#4eb6a5","#f4b669"][v],u.beginPath(),u.arc(P,189,46,0,7),u.fill(),u.fillStyle="#15192b",u.fillText(x,P,203)}u.font='bold 34px "IBM Plex Mono",monospace';for(let v=0;v<3;v++){const x=310+61*v;u.fillStyle=sn[v],u.fillText("0"+(v+1),92,x),u.fillStyle="#9d9daf",u.fillText("··········",246,x),u.fillStyle="#fff3d6",u.fillText(d[v]??"–",416,x)}u.fillStyle="#ffdf99",u.fillRect(43,476,426,4),u.font='bold 67px "Space Grotesk",sans-serif',u.fillText(d.reduce((v,x)=>v+x,0)+" pts",256,578),u.font='bold 27px "IBM Plex Mono",monospace',u.fillText("TARGET  60",256,625),m.material.map.needsUpdate=!0},pivot:c,disk:f}}function ec(t){const e=new ie,n=new Be({color:"#ffc681",metalness:.49,roughness:.31});ke(e,L(0,0,0),L(0,0,.26),.005,.011,n),ke(e,L(0,0,.044),L(0,0,.109),.016,.014,q("#1e213a")),ke(e,L(0,0,.06),L(0,0,.088),.017,.016,q(t,!0));const a=new Ot;a.moveTo(0,.15),a.lineTo(.033,.214),a.lineTo(.031,.247),a.lineTo(0,.264),a.closePath();const s=new ln(a);s.rotateX(Math.PI/2);for(let o=0;o<4;o++){const i=G(e,s,q(t,o%2===1));i.rotation.z=o*Math.PI/2}return e.visible=!1,e}function tc({scene:t,camera:e,ui:n,height:a,sound:s,record:o,reduced:i,bake:l}){const r=new ie;t.add(r),r.position.set(Jt,a(Jt+yo,Vt),Vt),r.rotation.y=Math.PI/2;const{draw:p,pivot:c,disk:f}=Jl(r,l);p([]);const m=sn.map(ec);r.add(...m);const h=L(),g=Hl(n.host,r,e,i),d=G(r,new _i(.94,1,52),new We({transparent:!0,depthWrite:!1}));d.visible=!1;const u=new ct(new ho(1,6,4),new We({transparent:!0,opacity:.8,depthWrite:!1,blending:gt}),12),v=new Lt;u.visible=!1,u.frustumCulled=!1,r.add(u);const x=new Ie,P=L(),M=new rs,w=new Kn(L(1,0,0),-Jt-$a),b=L(),y=L(0,0,1),C=L(),_=Kl(r,i);let T,A=0,k,I,D,F,B,j;const H=Z=>i?.72*Z:Z;function ee(Z){c.rotation.z=(i?.115:.25)*tn(H(Z)-.25)}function te(Z){ee(Z);const he=H(Z),me=tn(he);return _(he,me),me}function oe(){j=.17+.11*O.smoothstep(e.aspect,1.34,1.58),e.position.copy(r.localToWorld(L(j,1.62,yo))),e.rotation.set(0,Math.PI/2,0,"YXZ"),e.fov=Math.max(52,2*Math.atan(1.72/(yo*e.aspect))*180/Math.PI),e.updateProjectionMatrix(),e.updateMatrixWorld()}function ce(){oe(),T=[],D=0,I=0,k="aim",F=null,p(T),x.set(-.24,.19),d.visible=!1,m.forEach(Z=>{r.add(Z),Z.visible=!1}),ve(),n.hint(Un),n.caption("Time the swing · Score <b>60</b> in three throws"),n.badge("Blame the Wind","0 pts")}function ve(Z=tn(H(A))){x.x=O.clamp(x.x,-.82,.82),x.y=O.clamp(x.y,-.65,.67),h.set(x.x,1.56+x.y,$a);const he=k==="charge"?bl(I):0;re(he),b.copy(m[T.length].position),B=wl(he,Z),g.show(h,B,b,he,k==="charge"),n.throwMeter(he,Z)}function Le(Z,he,me,R){if(k!=="aim"&&k!=="charge")return;M.setFromCamera({x:Z,y:he},e);const N=M.ray.intersectPlane(w,L());N&&(r.worldToLocal(N),x.set(N.x,N.y-1.56),me&&k==="aim"?Ge(R):ve())}function re(Z){const he=m[T.length];he.visible=!0;const me=1.8+.22*Z,R=yo-me;he.position.set(j+R*(.37+.045*Z+.025*x.x),1.62-R*(.31-.018*x.y),me),he.rotation.set(.18+.04*Z,.18-.15*x.x,.28+.52*Z)}function Ge(Z){k==="aim"&&(k="charge",F=Z,I=0,n.caption(),n.hint(Yl),ve())}function qe(Z){if(k==="end"&&Z==="KeyR")return ce();Z==="Space"&&Ge(Z)}function wt(Z){k!=="charge"||Z!==void 0&&Z!==F||(F=null,k="aim",I=0,n.hint(Un),ve())}function He(Z){k!=="charge"||Z!==F||(P.copy(h),k="flight",F=null,I=0,g.hide(),n.hint(Un),u.material.color.set(sn[T.length]).multiplyScalar(2.4),s.tone(570,140,.024,.18,0,"triangle"))}function Me(Z){const he=Math.min(.31,Z);if(u.visible=!i&&Z>.13,!!u.visible){for(let me=0;me<u.count;me++){const R=me/u.count;B.sample(v.position,b,P,Z-.13-R*(he-.13)),v.scale.setScalar(.011*(1-R)*Math.min(1,(Z-.13)*6)),v.updateMatrix(),u.setMatrixAt(me,v.matrix)}u.instanceMatrix.needsUpdate=!0}}function Xe(Z){u.visible=!1,ee(A-(I-B.duration));const he=f.worldToLocal(r.localToWorld(Z.position.clone())),me=he.y-1.56,R=vl(he.x,me);Math.hypot(he.x,me)<=.602?(f.attach(Z),f.add(d),d.position.copy(he),d.position.z=.02):(Z.visible=!1,r.add(d),d.position.copy(Z.position)),ee(A),T.push(R),D+=R,p(T),s.tone(218,54,.12,.18,0,"triangle"),R&&(s.tone(1180,262,.037,.071),s.note(R===50?6:R===25?4:2)),d.material.color.set(sn[T.length-1]),d.scale.setScalar(.035),d.material.opacity=1,d.visible=!0;const N=me<-.46?"Short · Hold longer":me>.46?"High · Release sooner":"Just outside!";n.caption(R===50?"Bullseye! <b>+50</b>":R?"<b>+"+R+"</b>":N),n.badge("Blame the Wind",D+" pts",Math.min(1,D/60)),k="hit",I=0}function Ve(Z,he){A+=Z,I+=Z,oe();const me=te(A);if(s.wind(me),k==="aim"||k==="charge"){const R=(N,W,V,Y)=>Number(he.has(N)||he.has(W))-Number(he.has(V)||he.has(Y));x.x+=R("KeyD","ArrowRight","KeyA","ArrowLeft")*Z*.76,x.y+=R("KeyW","ArrowUp","KeyS","ArrowDown")*Z*.76,ve(me),I>2.2&&n.caption()}else if(k==="flight"){const R=m[T.length],N=Math.min(1,I/B.duration);B.sample(R.position,b,P,N),B.sample(C,b,P,N-.01).sub(R.position).normalize(),R.quaternion.setFromUnitVectors(y,C),R.rotateZ(.8+N*2.4),N===1?Xe(R):Me(N)}else if(k==="hit"){if(d.scale.setScalar(.035+.27*I),d.material.opacity=Math.max(0,1-2.25*I),I<.78)return;if(d.visible=!1,I=0,T.length<3){k="aim",n.caption(),ve(me);return}k="end",o(D),D>=60?s.win():s.miss(),n.caption("<small>"+D+" points</small>"+(D===150?"Three bullseyes!":D>=60?"Target reached!":"Give it another throw?")),n.hint(ia)}}return{start:ce,point:Le,key:qe,update:Ve,release:He,cancel:wt,replay:ce,replayLabel:()=>k==="end"?Sn:null,idle(Z){A=Z,te(Z)},spot:{x:Jt+yo,y:r.position.y+1.13,z:Vt,radius:1.65},stop(){g.hide(),u.visible=d.visible=!1,(k==="aim"||k==="charge"||k==="flight")&&(m[T.length].visible=!1),F=null}}}const oc="/gs-not-so-tiny-game/assets/smush-meow-quick-D1wE7Ebz.mp3",Yo=[293.66,369.99,440,554.37,659.25,739.99,880];function nc(t){let e,n,a;function s(l){const r=t();if(r?.state!=="running")return;if(!a){let x=function(P){const M=r.createBiquadFilter(),w=r.createGain();return M.type="bandpass",M.Q.value=P,w.gain.value=0,u.connect(M).connect(w).connect(v),{filter:M,gain:w}};const g=r.createBuffer(1,r.sampleRate*4,r.sampleRate),d=g.getChannelData(0);for(let P=0;P<d.length;P++)d[P]=Math.random()*2-1;const u=r.createBufferSource(),v=r.createStereoPanner();u.buffer=g,u.loop=!0,v.connect(r.destination),a={source:u,pan:v,rush:x(.82),leaves:x(1.16)},u.start()}const{rush:p,leaves:c,pan:f}=a,m=r.currentTime,h=Math.abs(l);f.pan.setTargetAtTime(.54*l,m,.12),p.filter.frequency.setTargetAtTime(195+365*h,m,.13),p.gain.gain.setTargetAtTime(.023+.125*h,m,.105),c.filter.frequency.setTargetAtTime(1500+1360*h,m,.09),c.gain.gain.setTargetAtTime(.002+.025*h*h,m,.075)}function o(l,r=l,p=.036,c=.3,f=0,m="sine"){const h=t();if(h?.state!=="running")return;const g=h.currentTime+f,d=h.createOscillator(),u=h.createGain();d.type=m,d.frequency.setValueAtTime(l,g),d.frequency.exponentialRampToValueAtTime(r,g+c*.68),u.gain.setValueAtTime(1e-4,g),u.gain.exponentialRampToValueAtTime(p,g+.009),u.gain.exponentialRampToValueAtTime(1e-4,g+c),d.connect(u).connect(h.destination),d.start(g),d.stop(g+c+.01)}function i(l=0){const r=Yo[l%Yo.length];o(r,r,.052,.57),o(2.003*r,r*2,.014,.31)}return{note:i,tone:o,wind:s,win(){[0,2,3,6].forEach((l,r)=>o(Yo[l],Yo[l],.04,.7,r*.085))},miss(){o(246,130,.044,.34,0,"triangle"),o(196,98,.04,.38,.1)},loadVoice(){const l=t();l&&!n&&fetch(oc).then(r=>r.arrayBuffer()).then(r=>l.decodeAudioData(r)).then(r=>n=r).catch(()=>{})},meow(){const l=t();if(!l||!n)return i(5);e=l.createBufferSource(),e.buffer=n,e.connect(l.destination),e.start()},stop(){if(e?.stop(),e=null,!a)return;const{rush:l,leaves:r,source:p}=a,c=p.context.currentTime;for(const f of[l,r])f.gain.gain.setTargetAtTime(0,c,.035);p.stop(c+.18),a=null}}}function ac(t){const e=document.createElement("section");e.className="after-games",e.hidden=!0,e.innerHTML=`
    <div class="ag-badge" hidden><strong></strong><span></span><div><i></i></div></div>
    <div class="ag-air" role="meter" aria-label="Air" aria-valuemin="0" aria-valuemax="${pn}" hidden>
      Air ${'<i aria-hidden="true"></i>'.repeat(pn)}
    </div>
    <div class="ag-caption" aria-live="polite"></div>
    <div class="ag-throw" hidden>
      <label>Power <span><i></i><b></b></span></label>
      <label>Wind <span><i></i></span></label>
    </div>
    <div class="ag-hint" aria-live="polite"></div>`,t.after(e);const n=h=>e.querySelector(h);function a(h,g){h.lastContent!==g&&(h.innerHTML=g,h.lastContent=g)}const s=n(".ag-badge"),o=n("strong"),i=n("span"),l=n("i"),r=n(".ag-air"),p=r.querySelectorAll("i");p.forEach((h,g)=>h.style.setProperty("--delay",g*24+"ms"));const c=n(".ag-throw");c.style.setProperty("--level",Do*100+"%"),c.style.setProperty("--band",Xn*200+"%");const f=n(".ag-throw i"),m=n(".ag-throw label:last-child i");return{activity(h){const g=document.getElementById("pause-game");g.querySelector("kbd").hidden=!!h,g.title=h?"Pause":"Pause (Esc)",h?(e.dataset.game=h.id,g.removeAttribute("aria-keyshortcuts")):(delete e.dataset.game,g.setAttribute("aria-keyshortcuts","Escape"))},host:e,air(h){r.hidden=h==null,!(r.hidden||r.getAttribute("aria-valuenow")===String(h))&&(r.setAttribute("aria-valuenow",h),r.dataset.state=h<Hn?"low":h===Hn?"reserve":"full",p.forEach((g,d)=>g.classList.toggle("spent",d>=h)))},throwMeter(h,g){c.hidden=!1;const d=_s(h);c.dataset.band!==d&&(c.dataset.band=d),f.style.transform="scaleX("+h+")",m.style.width=Math.abs(g)*45+"%",m.style.transform=g<0?"scaleX(-1)":""},trailLayout(){const h=e.clientWidth,g=e.clientHeight,d=h>=1080&&h>1.55*g;if(e.classList.toggle("trail-side",d),d)return{side:d,top:.022,bottom:.022};const u=Math.max(g-n(".ag-caption").offsetTop+8,150);return{side:d,top:Math.min(.19,(s.offsetTop+s.offsetHeight+5)/g),bottom:Math.min(.44,u/g)}},clearTrailLayout(){e.classList.remove("trail-side")},badge(h,g="",d=0){s.hidden=!h,a(o,h),a(i,g),l.parentElement.hidden=!d,l.style.transform="scaleX("+d+")"},hint(h=""){a(n(".ag-hint"),h)},caption(h=""){a(n(".ag-caption"),h)},reset(){r.hidden=c.hidden=!0,this.badge(""),this.caption(),this.hint()}}}function sc({scene:t,camera:e,crossing:n,canvas:a,panorama:s,maze:o,route:i,height:l,getAudio:r,reduced:p,place:c,bake:f,orient:m}){const h=ac(a),g=nc(r),d={scene:t,camera:e,canvas:a,panorama:s,ui:h,sound:g,getAudio:r,maze:o,route:i,height:l,reduced:p,record:b,place:c,bake:f},u=[{...ql(d),id:"leaf",title:"Leaf of Faith",color:"#8fffe0",icon:"M3 21Q15 14 19 5M6 18C0 6 14 7 21 2C23 17 14 23 6 18Z M12 14L11 10M12 14L17 14"},{...tc(d),id:"darts",title:"Blame the Wind",color:"#ffd184",icon:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L21 3M17 7V4l3-2v3h3l-3 3Z"},{...kl(d),id:"maze",title:"Smush Says",color:"#c4b0ff",icon:"M3 6L8 8L12 6L16 8L21 6L20 18L12 22L4 18Z M6 12L10 14M14 14L18 12M11 17H13"}],v=dl(t,e,u,p);let x=null,P,M,w=0;function b(_,T){x.best=Math.max(x.best??0,_),x.result=x.id==="maze"?"Smush found":"Best ✦ "+x.best+(T?" / "+T:" pts")}function y(_){!_||x||(x=_,P=void 0,v.hide(),document.pointerLockElement===a&&document.exitPointerLock(),a.focus({preventScroll:!0}),M=e.position.clone(),h.reset(),h.host.hidden=!1,h.activity(_),x.start())}function C(){return x?(e.position.copy(M),e.near=.055,e.fov=64,e.updateProjectionMatrix(),x.stop(),g.stop(),x=null,m(),h.reset(),h.activity(null),a.focus({preventScroll:!0}),!0):!1}return h.host.querySelector(".ag-hint").onclick=_=>{const T=_.target.closest("button")?.dataset.action;T==="replay"&&x?.replay?.(),T==="leave"&&C()},{compile(_,T){return Promise.all(u.map(A=>A.compile?.(_,T)))},prepare(_){const T=_.renderToScreen;_.renderToScreen=!1;try{for(const A of u)A.prepare?.(_)}finally{_.renderToScreen=T}},preview(_){y(u.find(T=>T.id===_))},get active(){return!!x},get activity(){return x&&{id:x.id,title:x.title,replayLabel:x.replayLabel()}},renderRiver(_){return x?.id!=="leaf"?!1:(x.render(_),!0)},leave:C,key(_){x?x.key(_):_==="KeyF"&&!n.active&&(n.board()?(P=void 0,h.hint(),v.hide()):y(Ga(u,e.position)))},point(_,T){const A=a.getBoundingClientRect();x?.point?.((_.clientX-A.left)*2/A.width-1,1-(_.clientY-A.top)*2/A.height,T,_.pointerId)},release(_){x?.release?.(_)},cancel(_){x?.cancel?.(_)},update(_,T){x.update(_,T)},explore(_){w+=_,h.host.hidden=!1;for(const I of u)I.idle(w);const T=Ga(u,e.position);v.update(w,T);const A=T||n.prompt();if(P===A)return;if(P=A,!P){h.hint();return}if(typeof P=="string"){h.hint("<kbd>F</kbd> "+P);return}const k=P.result?"<em></em><small>"+P.result+"</small>":"";h.hint("<kbd>F</kbd> Play "+P.title+k)}}}async function cc(t,e,n,a,s){const o=Pe(7027),i=new Zn;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const l=Jr(t,i,e);t.toneMappingExposure=1.05,i.environment=Gi(t),i.environmentIntensity=.57,i.fog=new Di("#625884",.032),i.add(new ls("#b4caee","#665477",.85));const r=new cn("#ffdb9b",3.05);r.position.set(-16,12,-8),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.045,r.shadow.bias=-3e-4,i.add(r);const p=new cn("#86a8ef",.86);p.position.set(6,8,-13),i.add(p);const c=Oi(i);function f(S){S.updateMatrixWorld(!0);const z=new Map;S.traverse(U=>{if(!U.isMesh)return;const X=U.geometry.clone();U.material.map||X.deleteAttribute("uv"),X.applyMatrix4(U.matrixWorld),z.has(U.material)||z.set(U.material,[]),z.get(U.material).push(X)});const E=new ie;for(const[U,X]of z)G(E,Ms(X),U);return E}const m=Kr();i.add(m);const{x:h,z:g,rx:d,rz:u,level:v}=Ee,x=-11.55,P=-2.98,M=-8.1,w=-3.14;function b(S,z){const E=Math.hypot((S-(x+M)*.5)/4.65,(z-(P+w)*.5)/2.55);return 1-O.smoothstep(E,.7,1.18)}const y=S=>2.45+1.5*Math.cos((S+3)*.25),C=-5.3,_=y(C);function T(S,z){const E=pt(S,z),X=.1+(.095*Math.sin(S*.49+z*.15)+.075*Math.cos(z*.57))+.62*Math.exp(-((S-7)**2+(z+10)**2)/48),ae=O.smoothstep(E,.64,1.19),se=O.smoothstep(z,5,14)*(1-O.smoothstep(E,1.12,4.5)),$=mt(z),ge=O.smoothstep((S-$.center)/$.half*Math.sin(z*.52-.3),.12,.88),Ae=-1.12+se*(.28+ge*.35);return O.lerp(Ae,O.lerp(X+se*(.17+.1*Math.cos(z*.64+S*.72)),.38,b(S,z)),ae)}const A=T(_,C),k=ir(_,A),I=S=>S<C?k.center(S):y(S);function D(S,z){const E=T(S,z),U=Bt.bankHeight(S,z,E);if(z>=C+.5)return U;const X=1-O.smoothstep(Math.abs(S-k.center(z)),k.width(z)+.32,k.width(z)+1.1),ae=O.smoothstep(C+.5-z,0,1.08);if(z>k.exit){const se=O.lerp(.01,.085,O.smoothstep(k.entrance-z,0,3.5));return O.lerp(U,k.floor(z)-se,ae*X)}return Math.min(U,k.terrace-.21)}function F(S,z){return z>=k.exit&&z<C-.2?Math.abs(S-k.center(z))<k.width(z)+.59:z<k.exit&&S>-13.8&&S<20.8}for(let S=0;S<453;S++)o();const B=new Ne(90,90,210,210);B.rotateX(-Math.PI/2);const j=B.attributes.position,H=[],ee=new Float32Array(j.count),te=new Float32Array(j.count),oe=new K,ce=new K("#a99c88"),ve=new K("#70a99b"),Le=new K;for(let S=0;S<j.count;S++){let z=j.getX(S),E=j.getZ(S);z+=(o()-.5)*.14,E+=(o()-.5)*.14;const U=pt(z,E);j.setXYZ(S,z,D(z,E),E);const X=.5+.5*Math.sin(z*.43+Math.sin(E*.62))*Math.cos(E*.53);Le.set("#799448").lerp(new K("#abc45c"),X*.83),oe.copy(Le);const ae=Math.abs(z-I(E));if(oe.lerp(ce,1-O.smoothstep(ae,1.05,1.75)),ee[S]=Math.max(b(z,E),qo(z,E)*.76)*O.smoothstep(U,1.05,1.28),oe.lerp(ce,ee[S]*.86),E<C+.65&&ae<2.3&&E>k.exit){const se=(1-O.smoothstep(ae,1.55,2.3))*O.smoothstep(C+.65-E,0,1.4);ee[S]=Math.max(ee[S],se),oe.multiplyScalar(1-.55*se*O.smoothstep(k.entrance+.45-E,0,3.2))}te[S]=O.smoothstep(E,2.8,6.5)*(1-O.smoothstep(U,1,1.3+.12*Math.sin(E*1.18+z*.75))),oe.lerp(ve,1-O.smoothstep(U,.91,1.23)),oe.multiplyScalar(.94+o()*.095),H.push(oe.r,oe.g,oe.b)}B.setAttribute("gravel",new lt(te,1)),B.setAttribute("campWear",new lt(ee,1)),B.setAttribute("color",new de(H,3)),B.computeVertexNormals(),G(i,B,oa(new Be({vertexColors:!0,roughness:.97}),null,!0)).castShadow=!1,await go();const re=new ie,Ge=[],qe=[],wt=[],He=S=>wt.push(Fi(S));function Me(S,z,E,U=o()*6,X=!0){const ae=z<k.entrance-1&&z>k.exit-1.5&&Math.abs(S-k.center(z))<k.width(z)+Math.max(3.65,3.5*E),se=pt(S,z)>1.2&&qo(S,z)<.08,ge=!(Math.abs(S+16.15)<1.72+3.1*E&&Math.abs(z+2)<1.8+3.1*E)&&!ae&&!F(S,z)&&se&&!(Bt.clearRoad(S,z,1.3*E)||Bt.obscuresBend(S,z,E));Ge.push({x:S,z,s:E,rot:U,visible:ge,detailed:X}),ge&&qe.push({x:S,z,r:.4*E})}[[-15.85,3.48,.94],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.95,-6.75,.97],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(S=>Me(...S));for(let S=0;S<370;S++){const z=o()*Math.PI*2,E=15+o()*28,U=Math.cos(z)*E,X=Math.sin(z)*E;Math.abs(U-y(X))>2.8&&!(X<-14&&U>1&&U<5.5)&&Me(U,X,.43+o()*.9,o()*6,!1)}for(const[S,z,E,U,X]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:ae,half:se}=mt(S);Me(ae+z*(se*1.3+E),S,U,X)}const Xe=new Lt;for(let S=0;S<4;S++){const z=f(S===3?us():ms(42+S)),E=Ge.filter(({visible:U,detailed:X},ae)=>U&&(X?ae%3===S:S===3));for(const U of z.children){const X=S!==3&&U.material.map?E.map(ae=>[ae]):[E];for(const ae of X){const se=new ct(U.geometry,U.material,ae.length);ae.forEach(({x:$,z:ge,s:Ae,rot:st},Je)=>{Xe.position.set($,D($,ge)-.04,ge),Xe.rotation.set(0,st,0),Xe.scale.setScalar(Ae),Xe.updateMatrix(),se.setMatrixAt(Je,Xe.matrix)}),se.castShadow=S!==3,se.receiveShadow=!0,i.add(se)}}}const Ve=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function Z(S,z,E,U=!0){E*=1-.91*b(S,z);const X=D(S,z),ae=E*(.48+o()*.35),se=xe(re,S,X+.03,z,E,ae,E*(.74+.26*o()),q(Ve[Math.floor(o()*5)]),o);if(U&&xt(se,o(),o(),o(),o()),Math.hypot(S-x,z-P)<3.05||ko(ut,S,z,E+.3)||Ka(S,z)||F(S,z)||qo(S,z)>.08||z>4.25&&pt(S,z)<1.2||Bt.clearRoad(S,z,E)){re.remove(se);return}E>.6&&qe.push({x:S,z,r:E*.66})}for(let S=0;S<54;S++){const z=S/54*Math.PI*2+o()*.055,E=.98+o()*.13,U=h+Math.cos(z)*d*E,X=g+Math.sin(z)*u*E;(X<2.9||U<-6)&&Z(U,X,.25+o()*.48)}for(let S=0;S<170;S++){const z=o()*55-27,E=o()*55-27;pt(z,E)>1.23&&Math.abs(z-y(E))>2.2&&!(z>-8&&z<5&&E>-4&&E<12)&&Z(z,E,.4+o()*2)}for(let S=0;S<200;S++){const z=h+(o()-.5)*d*2,E=g+(o()-.5)*u*2;if(pt(z,E)<.97){const U=.07+o()*.2;xe(re,z,D(z,E)+.025,E,U,U*.55,U*.82,q(S%3?"#6fa99a":"#a5a887"),o)}}const he=B.getAttribute("color");for(let S=0;S<j.count;S++){const z=j.getX(S),E=j.getZ(S);if(Math.abs(z)>20||Math.abs(E)>20)continue;let U=1;for(const X of qe){const ae=z-X.x,se=E-X.z,$=X.r+.75;Math.abs(ae)>$||Math.abs(se)>$||(U=Math.min(U,.53+.47*O.smoothstep(Math.hypot(ae,se),X.r*.47,$)))}he.setXYZ(S,he.getX(S)*U,he.getY(S)*U,he.getZ(S)*(.16+.84*U))}he.needsUpdate=!0,await go();const me=fr(i,k,!0,He),R=Bt.build(i,D),N=_r(i,k,e,f),W=Er(i,k,N);await go();const V=nr();V.position.set(_,A,C),re.add(V);for(const S of[-1,1])qe.push({x:_+S*2.06,z:C,r:.72});for(const S of[-1,1])for(let z=0;z<4;z++){const E=_+S*(2.55+z*.58),U=C-.26*z;Z(E,U,.66+.26*Math.sin(z))}const{x:Y,z:Q}=tt,J={home:Na(re,tt,o),camp:Na(re,ut,Pe(551))},pe=sr(),ne=pe.getObjectByName("Canoe hull"),Ce=pe.getObjectByName("Stowed paddle");pe.remove(ne,Ce);const ye=f(pe);ye.add(ne,Ce),i.add(ye);const Re=il(ye,J.home);i.add(Re.rope);function ze(S,z,E,U=!1){E*=1-.91*b(S,z);const X=D(S,z);for(let ae=0;ae<7;ae++){const se=ae*2.4+o()*.28,$=E*(.5+o()*.48),ge=$*.16;if(ko(ut,S,z,.18)||Ka(S,z)||F(S,z)||Bt.clearRoad(S,z,.18))continue;const Ae=vt([0,0,0,-ge,$*.36,$*.29,0,$*.5,$*.34,ge,$*.36,$*.29,0,$*.62,$*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),st=G(re,Ae,q(U?["#b54872","#db6281","#f895a3"][ae%3]:["#487848","#77a444","#91b85a","#427b58"][ae%4]),S,X,z);st.rotation.y=se}}for(let S=0;S<1650;S++){const z=o()*41-20,E=o()*39-19;if(qo(z,E)>.16||pt(z,E)<1.13||Math.abs(z-y(E))<1.35||Math.hypot(z-Y,E-Q)<1.4)continue;const U=Math.sin(z*1.23)*Math.cos(E*.69)>.62&&o()>.5;ze(z,E,.15+o()*(U?.72:.68),U)}for(let S=0;S<280;S++){const z=o()*32-16,E=I(z)+(o()-.5)*3.3;if(pt(E,z)>1.18){const U=O.smoothstep(k.entrance-z,0,3.2),X=(.03+o()*.09)*(1-.55*U);xe(re,E,D(E,z)+.01,z,X,X*.34,X*.75,q(U>.6?"#7b716d":"#a3896a"),o)}}const fe=-4.4,we=-2.85;for(let S=0;S<3;S++)for(let z=-2;z<=2;z++){const E=fe+z*.64,U=we-S*.82,X=xe(re,E,.07+S*.28,U,.64,.58+.16*S,.84,q(Ve[(z+2+S)%5]),o);xt(X,o(),o(),o(),o()),He(X)}const Te=D(M,w);for(let S=0;S<12;S++){const z=S*Math.PI/6;xe(re,M+.49*Math.cos(z),Te+.1,w+.49*Math.sin(z),.18,.16,.15,q(Ve[S%5]),o)}for(let S=0;S<3;S++){const z=S*Math.PI/3;ke(re,L(M-.36*Math.cos(z),Te+.14,w-.36*Math.sin(z)),L(M+.36*Math.cos(z),Te+.17,w+.36*Math.sin(z)),.09,.095,q("#88472f"),8)}const Ue=D(x,P),_e=.54,Ke=Ue-.05,Mt=Bi(x,P,_e),nt=Ar((S,z)=>D(x+S*Math.cos(_e)+z*Math.sin(_e),P-S*Math.sin(_e)+z*Math.cos(_e))-Ke);nt.position.set(x,Ke,P),nt.rotation.y=_e,re.add(nt),He(xe(re,fe+.04,.19,we+.83,.27,.48,.5,q("#737982"),Pe(49)));const Lo=ol(re,D);i.add(Lo),al(re,D,I),nl(re,_,A,C),Ua(re,-6.95,v,3.1),Ua(re,-1.45,v,-.43);for(const S of[-1,1]){const z=new Qe([L(S*2.13,.09,.76),L(S*2.05,.35,.765),L(S*2.16,.55,.76),L(S*2.02,.73,.76),L(S*2.1,1.04,.76)]),E=G(re,new $e(z,14,.013,5,!1),q(S<0?"#66f5d9":"#ffd764",!0),_,A,C);E.castShadow=!1}sl(re,D,v,Ee),Qr(re,D,v),await go(),i.add(f(re));const Rt=Ir();Rt.group.position.set(M,Te+.13,w),i.add(Rt.group);function Ro(S,z,E,U,X,ae){const se=document.createElement("canvas");se.width=se.height=64;const $=se.getContext("2d"),ge=$.createRadialGradient(32,32,0,32,32,32);ge.addColorStop(0,"rgba(255,255,255,.92)"),ge.addColorStop(.19,"rgba(255,255,255,.52)"),ge.addColorStop(.49,"rgba(255,255,255,.17)"),ge.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ge,$.fillRect(0,0,64,64);const Ae=new ss(new is({map:new ao(se),color:U,transparent:!0,opacity:ae,depthWrite:!1,blending:gt}));return Ae.position.set(S,z,E),Ae.scale.setScalar(X),i.add(Ae),Ae}const ha=Ro(M,Te+.51,w,"#ff962a",2.3,.49),Eo=new So("#ff8d28",22,6);Eo.position.copy(ha.position),i.add(Eo);const pa=Ro(_,A+4.01,C+1.03,"#ffc557",1.2,.22);for(const S of[-1,1])Ro(_+2.06*S,A+1.62,C+.96,"#ffb736",1.22,.82);const Us=[No(i,L(-3.5,7.4,-.2),L(2.3,.03,1),.92,.073,"#ffda98"),No(i,L(-3.9,7.2,-.8),L(1.55,.05,.45),.32,.043,"#fff0bf"),No(i,L(-6.6,3.05,-3.92),L(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),No(i,L(-6.2,2.82,-3.83),L(-4.63,.02,-2.49),.26,.035,"#c6f4df")],ua=new So("#ffac48",2.1,3.4);ua.position.copy(nt.localToWorld(L(-.055,.34,.49))),i.add(ua);const Fo=new es("#ffcc7a",55,21,.99,.82,1.7);Fo.position.set(-7.4,6.4,2.1),Fo.target.position.set(-5.2,2,-2.5),i.add(Fo,Fo.target);const Ns=Ro(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),da=rl(fe,we,v);i.add(da.group);const ma=[];for(let S=0;S<1100;S++){const z=o()*Math.PI*2,E=.09+o()*.89,U=89;ma.push(Math.sin(z)*Math.sqrt(1-E*E)*U,E*U,Math.cos(z)*Math.sqrt(1-E*E)*U)}const ga=new je;ga.setAttribute("position",new de(ma,3)),i.add(new zo(ga,new Ai({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const Xt=el(D,Eo.position),Cn=$r();i.add(Xt,Cn.mesh);const js=new Ii().setFromObject(Xt),va=new Li,Gs=new Dt,Bo=86,xa=new Float32Array(Bo*3),ba=new Float32Array(Bo),wa=new Float32Array(Bo*3),Vs=[[-4.4,-2.1,1.07,.91,"#9af9db"],[M+.3,w+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let S=0;S<Bo;S++){const[z,E,U,X,ae]=Vs[S%4],se=o()*6.283,$=Math.sqrt(o())*U,ge=z+$*Math.cos(se),Ae=E+$*Math.sin(se);xa.set([ge,Math.max(.05,D(ge,Ae))+.23+o()*X,Ae],S*3),new K(ae).toArray(wa,S*3),ba[S]=o()*19}const Wo=new je;Wo.setAttribute("position",new lt(xa,3)),Wo.setAttribute("phase",new lt(ba,1)),Wo.setAttribute("tint",new lt(wa,3));const zn=new Se({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:gt,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),Ma=new zo(Wo,zn);Ma.renderOrder=4,i.add(Ma);for(const S of[-1,1]){const z=new So("#ffb955",23,7);z.position.set(_+S*1.75,A+1.7,C+.6),i.add(z)}const Tn=new So("#ffc171",0,6);Tn.position.set(_,A+3.1,C+.35),i.add(Tn);const _n=new ie;i.add(_n);const Os=new We({color:new K(2.9,1.7,.43)});for(let S=0;S<22;S++){const z=new be(new po(.013+S%3*.004),Os);z.userData.phase=S*2.399,_n.add(z)}function qs(S){const z=Math.hypot(e.position.x-_,e.position.z-C),E=1-O.smoothstep(z,1.5,8);Tn.intensity=2+E*29,pa.material.opacity=.18+E*.62,pa.scale.setScalar(.7+E*1.3),_n.children.forEach((U,X)=>{const ae=U.userData.phase,se=(S*.13+X/22)%1,$=se*Math.PI;U.position.set(_+Math.cos($)*1.67,A+1.64+Math.sin($)*1.66+.04*Math.sin(ae+S*2),C+.84+.13*Math.sin(S+ae)),U.scale.setScalar((.09+E)*Math.sin(se*Math.PI))})}let at=0,Et=0,De=2.5;function Ht(){e.rotation.set(Et,at,0,"YXZ"),e.updateMatrixWorld()}const ya=(S,z)=>ko(tt,S,z)?tt:ko(ut,S,z)?ut:null,Sa=(S,z)=>z<k.entrance&&(S>=Kt.x||z<=k.exit);function Dn(S,z){if(Sa(S,z))return z>k.exit?k.floor(z)+na(k,S,z):k.terrace;const E=ya(S,z);return E?E.y+.06:D(S,z)}function An(S,z){if(Sa(S,z)){const E=Math.abs(S-k.center(z));return z>=k.exit?E<k.width(z)-.26&&(z>-14||rr(k,S,z)>1.73):N.onFloor(S,z)&&!N.blocked(S,z)}return S<Jo.west||S>Jo.east||z>Jo.south||z<Kt.z||D(S,z)<v+.1&&!ya(S,z)||Zl(S,z)||Bt.clearRoad(S,z,.18)||Mt.contains(S,z)||wt.some(E=>E(S,z))||Math.hypot(S-M,z-w)<.62?!1:!qe.some(E=>Math.hypot(S-E.x,z-E.z)<E.r+.19)}function ka(S,z){const E=O.smootherstep(S,.3,2.28),U=O.smootherstep(S,.75,3.15),X=Y-.09+.058*Math.sin(2*Math.PI*E)*Math.sin(Math.PI*E)-.11*E,ae=5.23-1.47*E,se=.055*Math.sin(2*Math.PI*E)**2-.035*Math.sin(Math.PI*E);e.position.set(X,Dn(X,ae)+1.68+se,ae);const $=L(-4.38-1.3*U,.42+.68*U,1.08-1.75*U).sub(e.position).normalize(),ge=Math.atan2(-$.x,-$.z),Ae=Math.asin($.y),st=O.smootherstep(S,.6,3.2);if(st>=1)at=ge,Et=Ae;else{const Je=L(M,Te+.52,w).sub(e.position).normalize(),Pa=Math.tan(O.degToRad(e.fov)/2),Ft=L((2*z.x-1)*Pa*e.aspect,(1-2*z.y)*Pa,-1).normalize(),Ln=Math.asin(O.clamp(Je.y/Math.hypot(Ft.y,Ft.z),-1,1))-Math.atan2(Ft.y,-Ft.z),Ca=Math.atan2(Je.x,Je.z)-Math.atan2(Ft.x,Ft.y*Math.sin(Ln)+Ft.z*Math.cos(Ln)),za=ge-Ca;at=Ca+st*Math.atan2(Math.sin(za),Math.cos(za)),Et=O.lerp(Ln,Ae,st)}Ht()}const Uo=ji({boat:ye,paddle:Ce,line:Re,posts:J,camera:e,waterY:v,getAudio:a,reduced:s,look(S,z){at=S,Et=z,Ht()}}),ht=sc({scene:i,camera:e,crossing:Uo,canvas:t.domElement,panorama:m.material.uniforms.panorama.value,maze:N,route:k,height:D,getAudio:a,reduced:s,bake:f,orient:Ht,place(S,z,E,U){e.position.set(S,Dn(S,z)+1.68,z),at=E,Et=U}});function Xs(S,z){ht.active||Uo.active||(at-=S,Et=O.clamp(Et-z,-1.32,1.32),Ht())}function Hs(S,z){if(Uo.active){n(!1,S);return}if(ht.active){ht.update(S,z),n(!1,S);return}const E=Number(z.has("KeyW"))-Number(z.has("KeyS")),U=Number(z.has("KeyD"))-Number(z.has("KeyA"));let X=!1;if(E||U){const ae=Math.max(1,Math.ceil(S*3.25/.14)),se=S*3.25/(ae*Math.hypot(E,U)),$=e.position,ge=(-Math.sin(at)*E+Math.cos(at)*U)*se,Ae=(-Math.cos(at)*E-Math.sin(at)*U)*se;for(let st=0;st<ae;st++){const Je=Mt.slide($.x+ge,$.z+Ae);Je&&An(Je.x,Je.z)?($.x=Je.x,$.z=Je.z):(An($.x+ge,$.z)?$.x+=ge:ge&&(X=W.blocked($.x+ge,$.z,$,De)||X),An($.x,$.z+Ae)?$.z+=Ae:Ae&&(X=W.blocked($.x,$.z+Ae,$,De)||X))}$.y=Dn($.x,$.z)+1.68,Ht()}ht.explore(S),n(X,S)}function Zs(S,z,E=!1){const U=t.getPixelRatio(),X=E&&U>1?1/U:1;zn.uniforms.pixelScale.value=U*z*X/800,l.setSize(S*X,z*X),U>1&&!E&&l.passes[1].setSize(S,z)}await go(),await Promise.all([qi(),cs(t,e,i,{outputTarget:l.readBuffer,extras:N.reflections}),ht.compile(t,l.readBuffer)]),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0;function In(S){if(ht.renderRiver(l))return;De+=S,W.update(De);const z=e.position.z>k.exit+3;(z||r.shadow.needsUpdate)&&Uo.update(S,De),va.setFromProjectionMatrix(Gs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Xt.visible=Cn.mesh.visible=z&&va.intersectsBox(js),Lo.visible=z||r.shadow.needsUpdate,Xt.visible&&(Xt.material.uniforms.worldToHull.value.copy(ye.matrixWorld).invert(),Cn.update(De)),da.time.value=De,Rt.time.value=De,Eo.intensity=18+1.8*Math.sin(De*5.5)+.7*Math.sin(De*9.7),Ns.material.opacity=.23+.04*Math.sin(De*1.4),ha.material.opacity=.39+.03*Math.sin(De*5),zn.uniforms.clock.value=De,Xt.material.uniforms.clock.value=De,hs.value=De,c(De);for(const X of Us)X.uniforms.time.value=De;qs(De),me(De),N.update(De),R(De,z);const E=O.smoothstep(-e.position.z,16.8,21.6);m.material.uniforms.night.value=E,m.material.uniforms.clock.value=De;const U=l.passes[1];U.strength=O.lerp(.28,.52,E),U.threshold=O.lerp(1.24,.77,E),l.render()}function Ys(){e.position.set(k.center(k.exit),k.terrace+1.68,k.exit),Ht(),In(0),ka(4.2),In(0)}return{resize:Zs,frameArrival:ka,turnView:Xs,move:Hs,render:In,prepare:Ys,games:ht,prepareGames:()=>ht.prepare(l),leaveGame:ht.leave}}export{cc as finaleWorld};
