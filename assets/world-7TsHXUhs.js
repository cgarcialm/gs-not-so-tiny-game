import{V as re,g as H,aM as dn,a9 as us,aS as Qn,d as aa,e as we,aT as mo,S as ke,ao as sa,aU as fi,aV as co,aW as ps,at as hi,aX as ui,aY as pi,G as ie,P as je,_ as J,H as pe,aw as yt,aZ as di,q as Ie,aE as ds,f as Fe,Q as Le,a_ as Ve,y as He,ap as ia,a$ as ra,as as $e,j as Ze,aI as Ht,b0 as so,F as Ue,a as xe,aG as bt,a0 as Ao,b1 as Mn,am as mi,b2 as la,M as ot,c as Rt,W as io,b3 as ro,b4 as fo,ae as tt,b5 as Ft,b6 as Io,b7 as ut,aJ as mn,a2 as ms,b8 as gi,a5 as gs,B as ho,b9 as go,ba as vi,X as xi,a4 as bi,bb as yn,aP as vs,bc as wi,bd as Mi,be as yi,bf as Si,bg as ki,bh as Pi,bi as Ci,bj as Ti,bk as zi,bl as _i,bm as Di,bn as Ai,bo as ca,bp as Ii,bq as Li,aB as Ri,a6 as ht,a8 as Ei,br as Bi,bs as Ua,bt as Fi,bu as Wi,aL as Ui,bv as xs,bw as bs,af as ji,ag as Ni,aq as ws,Y as gn,Z as Ms,p as ys,bx as Gi,by as Vi,ak as qi,a7 as Oi,bz as Xi,bA as qo,aj as Hi,l as To,$ as Zi,bB as wo,bC as Oo,a1 as Yi,bD as Qi}from"./index-BkKF5-bQ.js";import{n as $i}from"./sky-DYyVJCst.js";function Ki(t,e){let o,n,a;function s(){n&&t.deleteSync(n),n=null}function i(){s(),o=performance.now()}function r(){if(o===void 0)return;const u=performance.now()-o;o=void 0,!(u<500||t.isContextLost())&&(e(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),a=performance.now()+150)}function l(){return n?performance.now()<a&&!t.isContextLost()&&t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED?!0:(s(),!1):!1}return{pause:i,resume:r,waiting:l,get pending(){return!!n}}}const Mo=Array.from({length:16},(t,e)=>[Math.cos(e*Math.PI/8),Math.sin(e*Math.PI/8)]);function Ji(t){t.updateMatrix();const e=t.geometry.attributes.position,o=new re,n=Mo.map(()=>-1/0);for(let a=0;a<e.count;a++){o.fromBufferAttribute(e,a).applyMatrix4(t.matrix);for(let s=0;s<Mo.length;s++){const[i,r]=Mo[s];n[s]=Math.max(n[s],i*o.x+r*o.z)}}return(a,s)=>{for(let i=0;i<Mo.length;i++){const[r,l]=Mo[i];if(a*r+s*l>n[i]+.14)return!1}return!0}}function er(t,e,o){const n=Math.cos(o),a=Math.sin(o),s=(c,f)=>n*(c-t)-a*(f-e),i=(c,f)=>a*(c-t)+n*(f-e),r=1.14,l=1.1,u=.16;return{contains(c,f){const m=Math.max(0,Math.abs(s(c,f))-r),h=Math.max(0,Math.abs(i(c,f))-l);return m*m+h*h<u*u},slide(c,f){const m=s(c,f),h=i(c,f),g=m-H.clamp(m,-r,r),d=h-H.clamp(h,-l,l),p=Math.hypot(g,d);if(p>=u||!p)return null;const v=(u+.001)/p-1;return{x:c+(n*g+a*d)*v,z:f+(n*d-a*g)*v}}}}const et={x:-1.28,z:5.38,y:.18,yaw:0,halfWidth:.83,steps:12},gt={x:-9.38,z:-.8,y:.29,yaw:.55-Math.PI,halfWidth:.6,steps:12},vn=.19;function oo(t,e,o){const n=Math.cos(t.yaw),a=Math.sin(t.yaw);return{x:t.x+n*e-a*o,z:t.z-a*e-n*o}}function zo(t,e,o,n=0){const a=Math.cos(t.yaw),s=Math.sin(t.yaw),i=(e-t.x)*a-(o-t.z)*s,r=-(e-t.x)*s-(o-t.z)*a;return Math.abs(i)<=t.halfWidth+n&&r>=-.09-n&&r<=t.steps*vn+.09+n}function Vn(t){return{x:H.lerp(-3.04,-6.75,t),z:H.lerp(2.66,1.04,t)-.24*Math.sin(2*Math.PI*t),yaw:H.lerp(.35,.55,t)+.84*Math.sin(Math.PI*t)**2}}const{lerp:tr,smootherstep:yo}=H,qn=3.2,On=.88,or=t=>Math.atan2(Math.sin(t),Math.cos(t));function nr(t){if(!t)return;const e=t.createGain();e.connect(t.destination),e.gain.value=.09;const o=dn(t,new URL("/gs-not-so-tiny-game/assets/soft-wooden-creak-BcP5dd5V.flac",import.meta.url),e),n=dn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e);return{board(){o.play(.2,1.08)},dip(a){n.play(.14,a,{offset:.08,duration:.86})}}}function ar({boat:t,paddle:e,line:o,posts:n,camera:a,waterY:s,getAudio:i,reduced:r,look:l}){const u=e.position.clone(),c=e.quaternion.clone(),f=new re,m=new re,h=new us,g=new re,d=new re;let p=!1,v=!1,x=0,S,M,w,b,y,_;function A(){return v||!zo(p?gt:et,a.position.x,a.position.z,.12)?"":p?"Canoe back to the dock":"Canoe to the campsite"}function T(){if(!A())return!1;v=!0,x=0,g.copy(a.position),S=a.rotation.y,M=a.rotation.x;const P=Vn(p?1:0).yaw+(p?Math.PI:0);w=or(P-S),b=.93+.6*yo(Math.abs(w),.9,Math.PI),y=b+qn+On;const z=p?et:gt,I=oo(z,0,1.62);return d.set(I.x,z.y+.06+1.68,I.z),_??=nr(i()),_?.board(),!0}function D(P,z){const I=x;v&&(x=r?y:Math.min(y,x+P));const E=v?H.clamp((x-b)/qn,0,1):0,W=.5-.5*Math.cos(Math.PI*E),G=Vn(p?1-W:W),q=4*Math.PI*E,ae=v&&!r?yo(x,.25,b)*(1-yo(x,y-On,y-.2)):0,ee=r?0:.022*Math.sin(z*1.6);if(t.position.set(G.x,s-.16+ee,G.z),t.rotation.set(0,G.yaw,r?0:.012*Math.cos(z*1.18)+.025*ae*Math.sin(q),"YXZ"),v){const le=p?-1:1,se=(1-Math.sin(q))*.5;m.set(le*.84,1.03+.39*se,le*(-.3-.54*Math.cos(q))),h.setFromEuler(new Qn(1.05,p?Math.PI+.55:.55,.21,"YXZ")),e.position.lerpVectors(u,m,ae),e.position.y+=.23*Math.sin(Math.PI*ae),e.quaternion.copy(c).slerp(h,ae);for(const Oe of[b,b+qn/2])!r&&I<Oe&&x>=Oe&&_?.dip(Oe===b?1.12:1.03);const Me=yo(x,0,b),me=yo(x,y-On,y);f.set(t.position.x+le*.74*Math.sin(G.yaw),s+1.22+ee,t.position.z+le*.74*Math.cos(G.yaw)),a.position.lerpVectors(g,f,Me).lerp(d,me);const We=S+w*Me+G.yaw-Vn(p?1:0).yaw;l(We+.13*me,tr(M,-.24,Me)+.08*me),x===y&&(p=!p,v=!1,x=0)}t.updateMatrixWorld(!0),o.rope.visible=!v,v||o.update(p?n.camp:n.home,p)}return{prompt:A,board:T,update:D,get active(){return v}}}function sr(t){const e=new aa,o=new we(new mo(16,48,24),new ke({side:sa,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(o);const n=new fi(t),a=n.fromScene(e,.02,.1,35);return n.dispose(),o.geometry.dispose(),o.material.dispose(),a.texture}function ir(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),o=e.createRadialGradient(126,130,14,128,128,123);o.addColorStop(0,"#fffbeb"),o.addColorStop(.56,"#f3edde"),o.addColorStop(.86,"#747061"),o.addColorStop(1,"#000"),e.fillStyle=o,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[n,a,s]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(n,a),e.rotate(s),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const r=i/17;for(const l of[-1,1]){const u=l*(.28+.72*Math.sin(r*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*r+6,22*r*r+u*.55,Math.abs(u)*.76,3.4,l*.87,0,2*Math.PI),e.fill()}}e.restore()}return new co(t)}function rr(t){const e=ir();function o(s,i,r,l,u){const c=new ps(s,i,22,u,.75,1.4);return c.position.set(...r),c.target.position.set(...l),c.map=e,t.add(c,c.target),c}const n=o("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),a=o("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return s=>{n.target.position.x=2.3+.2*Math.sin(.42*s),n.target.position.z=1+.09*Math.sin(.67*s+.5),a.target.position.x=-4.55+.09*Math.sin(.33*s+.8)}}const Sn=new ui,Bo=new hi(Sn);let fa=!1,Ss=!1,$n;Sn.onStart=()=>{fa=!0};Sn.onError=()=>{Ss=!0};Sn.onLoad=()=>{fa=!1,$n?.(),$n=void 0};function lr(){return new Promise((t,e)=>{const o=()=>Ss?e(new Error("A finale texture could not load")):t();fa?$n=o:o()})}const cr=pi.lights_fragment_begin.replace(/RE_Direct\( directLight,/g,"if (directLight.visible) RE_Direct( directLight,");function ks(t){t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",cr)}const fr="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",hr="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",Ps={value:0};function Cs(t,e,o){const n=Bo.load(t);n.colorSpace=yt,n.anisotropy=4;const a=new di({map:n,color:e,alphaTest:.31,side:Ie,vertexColors:o});return a.onBeforeCompile=s=>{ks(s),s.uniforms.windTime=Ps,s.vertexShader=`uniform float windTime;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},a}const ur=Cs(fr,"#eff4df",!0),pr=Cs(hr,"#859fb4",!1);function Ts(){const t=new ie;for(let e=0;e<2;e++){const o=new je(6,9.6,1,3);o.translate(0,4.8,0),o.rotateY(e*Math.PI/2);const n=new we(o,pr);t.add(n)}return t}function lo(t,e,o,n,a,s,i,r){const l=new je(1,1,6,9),u=l.attributes.position,c=l.attributes.uv,f=[],m=new J("#305f62"),h=new J(r);for(let d=0;d<u.count;d++){const p=c.getX(d)*2-1,v=c.getY(d),x=p*a+Math.sin(v*Math.PI*.91)*i,S=n*(.25*Math.sin(Math.PI*v)-s*v+.24*v*v*v*v);u.setXYZ(d,x,S+(1-p*p)*n*.18*Math.sin(v*Math.PI)-p*p*a*.45,v*n);const M=m.clone().lerp(h,.24+.76*v);f.push(M.r,M.g,M.b)}l.setAttribute("color",new pe(f,3)),l.computeVertexNormals();const g=new we(l,ur);return g.position.set(.08*Math.sin(o*.62),o,.055*Math.cos(o*.91)),g.rotation.y=e,t.add(g),g}const dr="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",zs="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",ha=Bo.load(zs);ha.colorSpace=yt;ha.anisotropy=8;const ua=Bo.load(dr);ua.colorSpace=yt;ua.anisotropy=4;const mr=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),gr=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),vr=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),xr=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),br=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),wr=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function pa(t,e,o=!1,n=!1){const a=o?"ground":e==="#b67441"?"planks":xr.has(e)?"deck":br.has(e)?"streamStone":gr.has(e)?"masonry":mr.has(e)?"stone":vr.has(e)?"wood":wr.has(e)?"moss":null;return a&&(a==="streamStone"&&(t.flatShading=!1),t.customProgramCacheKey=()=>n?a+"-local":a,t.onBeforeCompile=s=>{ks(s),s.uniforms.tileAtlas={value:ua},s.uniforms.paintedSurface={value:ha},s.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
    vec4 artP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      artP=instanceMatrix*artP;
    #endif
    pigmentPosition=(modelMatrix*artP).xyz; pigmentNormal=normalize(mat3(modelMatrix)*objectNormal);`),s.fragmentShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal; uniform sampler2D tileAtlas;uniform sampler2D paintedSurface;
`+s.fragmentShader,o&&(s.vertexShader=`attribute float campWear,gravel; varying float wornSoil,bankGravel;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wornSoil=campWear;bankGravel=gravel;`),s.fragmentShader=`varying float wornSoil,bankGravel;
`+s.fragmentShader);const i=a==="deck"?`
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
    `;a==="streamStone"&&(s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(.85,.40,wetRock),.96,mossCover);`)),(n||a==="planks"||e==="#e6ae69")&&(s.vertexShader=s.vertexShader.replace("pigmentPosition=(modelMatrix*artP).xyz","pigmentPosition=artP.xyz")),s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)}),t}function Ce(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const Xn=new Map;function X(t,e=!1){const o=t+String(e);Xn.has(o)||Xn.set(o,e?new Fe({color:t,side:Ie}):new Le({color:t,roughness:.87,flatShading:!0,side:Ie}));const n=Xn.get(o);return!e&&!n.userData.painted&&(pa(n,t),n.userData.painted=!0),n}function V(t,e,o,n=0,a=0,s=0){const i=new we(e,o);return i.position.set(n,a,s),i.castShadow=!0,i.receiveShadow=!0,t.add(i),i}function wt(t,e){const o=new Ue;return o.setAttribute("position",new pe(t,3)),o.setIndex(e),o.computeVertexNormals(),o}function Pe(t,e,o,n,a,s,i=8){const r=new re().subVectors(o,e),l=V(t,new He(a,n,r.length(),i),s);return l.position.copy(e).addScaledVector(r,.5),l.quaternion.setFromUnitVectors(new re(0,1,0),r.normalize()),l}const L=(t,e,o)=>new re(t,e,o);function be(t,e,o,n,a,s,i,r,l){const u=V(t,new ds(1,a>.36?1:0),r,e,o,n);return u.scale.set(a,s,i),u.rotation.set(.25*l(),l()*6,.25*l()),u}function Mt(t,e,o,n,a){const s=[],i=[];for(const[h,g]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let d=0;d<8;d++){const p=(d+.5)*Math.PI/4,v=Math.cos(p),x=Math.sin(p),S=g*(1+.13*Math.sin(3*p+e*5)+.07*Math.cos(5*p+o*4));s.push(Math.sign(v)*Math.abs(v)**.69*S+a*h*.14,h+n*.33*v+.11*x+.068*Math.sin(p*3+e*8),Math.sign(x)*Math.abs(x)**.69*S)}for(let h=0;h<3;h++)for(let g=0;g<8;g++){const d=h*8+g,p=h*8+(g+1)%8;i.push(d,d+8,p,p,d+8,p+8)}for(let h=1;h<7;h++)i.push(24,24+h+1,24+h,0,h,h+1);const l=wt(s,i).toNonIndexed(),u=l.attributes.normal.clone();l.computeVertexNormals();const c=l.attributes.normal,f=new re,m=new re;for(let h=0;h<c.count;h++)m.fromBufferAttribute(c,h).lerp(f.fromBufferAttribute(u,h),.32).normalize(),c.setXYZ(h,m.x,m.y,m.z);t.geometry.dispose(),t.geometry=l}function _s(t=1,e=1.68){const o=new ie,n=Ce(t),a=X("#88472f"),s=8.5+n()+(e-1.68),i=(n()-.5)*.62,r=f=>L(i*f+.09*Math.sin(f*5),s*f,.13*Math.sin(f*3.8));for(let f=0;f<5;f++){const m=f/5,h=(f+1)/5;Pe(o,r(m),r(h),.035+.4*(1-m)**1.25,.035+.4*(1-h)**1.25,a,12)}for(let f=0;f<7;f++){const m=f*.9+n()*.32,h=L(.43*Math.sin(m),.28,.43*Math.cos(m));Pe(o,L(0,1.05,0),h,.23,.15,a),Pe(o,h,L(.99*Math.sin(m),-.04,.99*Math.cos(m)),.15,.025,a)}const l=2.65+n()*.49,u=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let c=n()*6;for(let f=0;f<9;f++){const m=f/9,h=e+m*(s-e+.64),g=l*(1-m)**.78,d=f<6?8:6;c+=2.39;for(let p=0;p<d;p++){const v=c+p*2*Math.PI/d+n()*.3,x=g*(.78+n()*.37),S=h+n()*.37,M=.31+n()*.21;f<5&&Pe(o,r(S/s),L(Math.sin(v)*x*.68,S-x*M*.48,Math.cos(v)*x*.68),.062,.018,a,7),lo(o,v,S,x,x*.37,M,(n()-.5)*.34,u[(p+f)%4]);for(const w of[-1,1]){const b=.27+.08*n(),y=lo(o,v+w*(.58+n()*.19),S+.08,x*.68,x*.22,M+.18,w*.1,u[(p+1)%4]);y.position.x+=Math.sin(v)*x*b,y.position.z+=Math.cos(v)*x*b,y.rotation.z=w*(.14+.1*n())}}}for(let f=0;f<8;f++){const m=lo(o,f*Math.PI/4,s-.2,.71,.16,-.62,0,"#e5edae");m.position.x=i+.09*Math.sin(5),m.position.z=.13*Math.sin(3.8)}return o.name="Wind-shaped western cedar",o}function ja(t,e,o,n,a){const s=new Ht;s.absarc(0,0,t,o,n,!1),s.lineTo(Math.cos(n)*e,Math.sin(n)*e),s.absarc(0,0,e,n,o,!0),s.closePath();const i=a>.1?.039:.002,r=new so(s,{depth:a-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return r.translate(0,0,-a/2+i),r}function Mr(){const t=new ie,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],o=1.65,n=1.72,a=2.41;for(const d of[-1,1])for(let p=0;p<4;p++){const v=V(t,new Ve(.77+(p===0?.23:0),.398,1.48+(p===0?.25:0),2,.036),X(e[(p+(d+1))%5]),d*2.06,.21+p*.413,0);v.rotation.y=.012*Math.sin(p+d)}for(let d=0;d<15;d++){const p=d*Math.PI/15,v=(d+1)*Math.PI/15,x=d===7;V(t,ja(n-(x?.1:0),a+(x?.18:0),p+.004,v-.004,1.5+(x?.21:0)),X(e[d*3%5]),0,o,0),V(t,ja(n-.02,n+.028,p+.007,v-.007,.05),X("#ffbd49",!0),0,o,.755)}const s=X("#766047"),i=X("#b49263"),r=X("#574f4a"),l=X("#bca286");function u(d,p,v){const x=d.clone().lerp(p,.5),S=L(-(p.y-d.y),p.x-d.x,0).normalize().multiplyScalar(v),M=x.clone().add(S),w=x.clone().sub(S);V(t,wt([...d,...M,...p],[0,1,2]),r),V(t,wt([...d,...w,...p],[0,2,1]),l)}for(const d of[2,4,6,8,10,12]){const p=(d+.5)*Math.PI/15,v=(x,S)=>L(x*Math.cos(p)-S*Math.sin(p),o+x*Math.sin(p)+S*Math.cos(p),.753);u(v(1.86,0),v(2.25,0),.012);for(let x=0;x<3;x++)for(const S of[-1,1]){const M=1.91+x*.094;u(v(M,0),v(M+.11,S*(.1-x*.018)),.017)}}const c=new He(.125,.102,.33,6,4,!0),f=c.attributes.position,m=[];for(let d=0;d<f.count;d++){const p=f.getY(d)/.33+.5,v=Math.max(0,1-Math.abs(p-.38)*1.85);m.push(1.05+v*1.6,.41+v*.95,.09+v*.37)}c.setAttribute("color",new pe(m,3));const h=new Fe({vertexColors:!0,side:Ie});for(const d of[-1,1]){const p=d*2.06;V(t,new Ve(.32,.11,.31,2,.019),s,p,1.36,.9),V(t,new He(.108,.075,.115,6),i,p,1.418,.93),V(t,c,h,p,1.62,.93);for(const[v,x,S,M]of[[1.46,.128,.036,s],[1.785,.153,.038,i],[1.815,.177,.025,s]])V(t,new He(x,x*.95,S,6),M,p,v,.93);V(t,new ia(.188,.15,6),s,p,1.896,.93),V(t,new mo(.027,8,5),i,p,1.987,.93);for(let v=0;v<6;v++){const x=v*Math.PI/3;Pe(t,L(p+.103*Math.sin(x),1.46,.93+.103*Math.cos(x)),L(p+.128*Math.sin(x),1.78,.93+.128*Math.cos(x)),.009,.008,s,5)}}const g=Ce(43);for(let d=0;d<37;d++){const p=.16+g()*2.82,v=a+.045;be(t,v*Math.cos(p),o+v*Math.sin(p),g()*1.3-.65,.26+g()*.19,.11,.3,X(d%2?"#6f9748":"#90ad51"),g)}return t.name="Lantern arch",t}function yr(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],o=e.length,n=41*o,a=[],s=[],i=(c,f,m=!1)=>c*o+f+(m?n:0),r=(c,f,m,h)=>s.push(c,f,m,c,m,h);for(const c of[!1,!0])for(let f=0;f<=40;f++){const m=f/40,h=Math.sin(Math.PI*m)**.72,g=.032+.54*h,d=.42*(1-h);for(const[p,v]of e)a.push(p*g*(c?.93:1),d+v*(c?.54:.58)+(c?.048:0),(m-.5)*(c?4.09:4.15))}const l=new Ue;for(const c of[!1,!0]){const f=s.length;for(let m=0;m<40;m++)for(let h=0;h<o-1;h++){const g=i(m,h,c),d=g+1,p=d+o,v=g+o;c?r(g,v,p,d):r(g,d,p,v)}for(const m of[0,40]){const h=i(m,0,c);for(let g=1;g<o-1;g++)m===0!==c?s.push(h,h+g+1,h+g):s.push(h,h+g,h+g+1)}l.addGroup(f,s.length-f,c?1:0)}const u=s.length;for(let c=0;c<40;c++)for(const f of[0,o-1]){const m=i(c,f),h=m+o;f===0?r(m,h,h+n,m+n):r(h,m,m+n,h+n)}for(const c of[0,40]){const f=i(c,0),m=f+o-1;c===0?r(f,f+n,m+n,m):r(f,m,m+n,f+n)}return l.addGroup(u,s.length-u,2),l.setAttribute("position",new pe(a,3)),l.setIndex(s),l.computeVertexNormals(),l}function Sr(){const t=new ie,e=40,o=new ra({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),n=yr();V(t,n,[o,X("#b67441"),X("#d69855")]).name="Canoe hull";const a=(c,f)=>{const m=Math.sin(Math.PI*f/e)**.72;return L(c*(.032+.54*m),.594+.42*(1-m),(f/e-.5)*4.15)},s=[];for(let c=0;c<=e;c++)s.push(a(1,c));for(let c=e;c>=0;c--)s.push(a(-1,c));V(t,new $e(new Ze(s,!0),150,.033,8,!0),X("#d69855"));const i=s.map(c=>L(c.x*.983,c.y-.102,c.z));V(t,new $e(new Ze(i,!0),150,.012,6,!0),X("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)V(t,new Ve(.88,.048,.066,2,.011),X("#e6ae69"),0,.5,c+f*.078-.08);const r=new ie;r.name="Stowed paddle",r.position.set(-.025,.532,0),r.rotation.set(-.012,.12,0,"YXZ"),t.add(r),Pe(r,L(0,.03,-1.17),L(0,0,.65),.023,.032,X("#d29b57"));const l=new Ht;l.moveTo(-.029,.55),l.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),l.quadraticCurveTo(-.15,1.27,0,1.31),l.quadraticCurveTo(.15,1.27,.134,1.06),l.bezierCurveTo(.14,.8,.06,.69,.029,.55),l.closePath();const u=new so(l,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});u.rotateX(Math.PI/2),V(r,u,X("#b77642")),Pe(r,L(-.062,.03,-1.17),L(.062,.03,-1.17),.026,.026,X("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const m of[-1,1])Pe(t,L(0,.078,c),L(m*f,.47,c),.032,.032,X("#945432"),6)}return t.name="Red lake canoe",t}const{clamp:kn,lerp:Je,smoothstep:_t}=H,Pn=Bo.load(zs);Pn.colorSpace=yt;Pn.anisotropy=8;function kr(t,e){const s=u=>kn((-5.85-u)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:u=>{const c=s(u);return t+3.12*Math.sin(Math.PI*c)*_t(c,0,.14)*_t(1-c,0,.14)+.48*_t(c,0,1)},floor:u=>Je(e,.76,_t(s(u),0,1)),width:u=>1.7+.2*Math.sin(s(u)*Math.PI)+.13*Math.cos(s(u)*Math.PI*2)}}function Na(t,e,o,n=!1,a=!1){return new ke({side:Ie,vertexColors:!0,transparent:n,uniforms:{slate:{value:Pn},lamps:{value:t},clock:{value:0},exitPoint:{value:L(e,2.17,o)}},vertexShader:`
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
          float gloss=pow(max(0.,dot(n,normalize(l+look))),${n?"34.":"21."});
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
          ${n?`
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
        ${n?`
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
      }`})}const Dt=3.2/(3.2+8.4);function Cn(t,e){return _t(-t,9.9,16.1)*_t(t,e,e+1.85)}function da(t,e,o){const n=t.width(o),a=n*(1-Dt),s=kn((Math.abs(e-t.center(o))-n*Dt)/a,0,1);return Cn(o,t.exit)*a*(1-Math.sqrt(1-s*s))}function Pr(t,e,o){const n=t.width(o),a=(e-t.center(o))/n,s=.016+n*(1-Dt)*Cn(o,t.exit);return s+(3.12-s)*Math.sqrt(Math.max(0,1-a*a))-da(t,e,o)}function Ds(t){const e=Math.PI*kn((t-.2)/.6,0,1);return new xe(1.72*Math.cos(e),t<.2||t>.8?Je(-.1,1.65,Math.min(t,1-t)/.2):1.65+1.72*Math.sin(e))}function Ga(t,e,o=!1,n=!1){const{entrance:a,exit:s,center:i,width:r,floor:l}=t,u=o?n?56:18:30,c=74,f=[],m=[],h=[],g=[],d=c+(o&&n?6:0);for(let x=0;x<=d;x++){const S=Math.min(1,x/c),M=Je(a,s,S)-Math.max(0,x-c)*.22;for(let w=0;w<=u;w++){const b=w/u,y=b*Math.PI,_=n?_t(-M,10.7,16.1):0,A=(1-_)*(.095*Math.sin(w*8.3+x*3.1+Math.sin(x*4.6-w*.21))+.067*Math.cos(w*2.2-x*.73+Math.sin(w*1.6+x*.47))),T=r(M);if(o){const P=Math.abs(2*b-1),z=P<.25?Dt*P/.25:Dt+(1-Dt)*Math.sin((P-.25)/.75*Math.PI/2),I=Je((b*2-1)*(T+.22),Math.sign(2*b-1)*T*z,_),E=i(M)+I,G=.016+(.012*Math.sin(E*6.1+M*4.1)*Math.sin(M*8.4)-.018*Math.cos((b-.5)*6.3))*(1-_)+(n?da(t,E,M):0);f.push(E,l(M)+G,M),g.push(I/T,G)}else{const P=Je(Math.sign(Math.cos(y))*Math.abs(Math.cos(y))**.72,Math.cos(y),_),z=A*(.68+.32*Math.sin(y)),I=-.08+(3.17+A*.65+.08*Math.sin(S*12))*Math.sin(y)**.71,E=.016+T*(1-Dt)*Cn(M,s),G=Je(I,(3.12-.016)*Math.sin(y)+.016,_)+(n?(E-.016)*(1-Math.sin(y)):0),q=_t(a-M,.12,2.6),ae=Ds(b);f.push(i(M)+Je(ae.x,P*(T+z),q),l(M)+Je(ae.y,G,q),M+.078*Math.sin(w*4.4+x*.31)*Math.sin(S*Math.PI)*(1-_)*q),g.push(P,G)}const D=.76+.19*Math.sin(x*.93+w*.78)+.043*Math.cos(w*13+x*18);if(h.push(D*(o?.27:.37),D*(o?.25:.35),D*(o?.32:.42)),x<d&&w<u){const P=x*(u+1)+w,z=P+u+1;m.push(P,P+1,z,P+1,z+1,z)}}}const p=new Ue;p.setIndex(m),p.setAttribute("position",new pe(f,3)),p.setAttribute("color",new pe(h,3)),p.setAttribute("sectionCoords",new pe(g,2)),p.computeVertexNormals();const v=p.toNonIndexed();if(p.dispose(),!o){const x=v.attributes.normal.clone(),S=L(0,0,0),M=L(0,0,0);v.computeVertexNormals();const w=v.attributes.normal;for(let b=0;b<w.count;b++)S.fromBufferAttribute(w,b),M.fromBufferAttribute(x,b),S.lerp(M,.33).normalize(),w.setXYZ(b,S.x,S.y,S.z)}return new we(v,e)}function Cr(){const t=new Le({color:"#7d8191",flatShading:!0,roughness:.86});return t.onBeforeCompile=e=>{e.uniforms.slateMap={value:Pn},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},t}function Va(t,e,o,n){const a=e?t.entrance:t.exit,s=e?1:-1,i=[],r=[],l=40;for(let f=0;f<5;f++)for(let m=0;m<=l;m++){const h=m/l,g=h*Math.PI,d=e?Ds(h):new xe(t.width(a)*Math.cos(g),.016+3.104*Math.sin(g));!e&&!o&&(d.x=t.width(a)*Math.sign(Math.cos(g))*Math.abs(Math.cos(g))**.72,d.y=-.08+3.17*Math.sin(g)**.71);const p=new xe(d.x,Math.max(0,d.y-(e?1.65:0))).normalize(),v=.48*Math.sin(7*g+.35)+.25*Math.sin(13*g+.8),x=[e?.22:o?.115:0,.69,1.78,3.45,3.9][f],S=[0,.055,.26,.48,.5][f]*v,M=d.x+p.x*(x+S)*(f>1?1.34:1),w=d.y+p.y*(x+S)-(1-Math.sin(g))**8*(f?.75:.2),b=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?S:0);if(i.push(t.center(a)+M,t.floor(a)+w,a+s*b),f&&m){const y=f*(l+1)+m,_=y-l-1;e?r.push(_-1,y-1,_,_,y-1,y):r.push(_-1,_,y-1,_,y,y-1)}}const u=new Ue;u.setAttribute("position",new pe(i,3)),u.setIndex(r),u.computeVertexNormals();const c=new we(u,n);return c.receiveShadow=!0,c.castShadow=!0,c}function qa(t){t.updateMatrixWorld(!0);const e=new Map;t.traverse(n=>{if(!n.isMesh)return;const a=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();a.applyMatrix4(n.matrixWorld),e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(a)});const o=new ie;for(const[n,a]of e){const s=Mn(a);s&&V(o,s,n),a.forEach(i=>i.dispose())}return o}function Tr(t){const e=Ce(407),o=[],n=[];for(let r=0;r<93;r++){const l=Je(t.entrance-.85,t.exit+1.5,e());o.push(t.center(l)+(e()-.5)*2.4,t.floor(l)+.18+e()*2.2,l),n.push(e()*15)}const a=new Ue;a.setAttribute("position",new pe(o,3)),a.setAttribute("phase",new pe(n,1));const s={value:0},i=new ke({transparent:!0,depthWrite:!1,blending:bt,uniforms:{clock:s},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new Ao(a,i),clock:s}}function zr(t,e,o=!1,n){const{entrance:a,exit:s,center:i,floor:r,width:l}=e,u=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((b,y)=>L(i(b)+(y%2?1:-1)*(l(b)-.31),r(b)+1.68,b)),c=Na(u,i(s),s,!1,o),f=Na(u,i(s),s,!0,o),m=Ga(e,f,!0,o);m.renderOrder=-1,t.add(Ga(e,c,!1,o),m);const h=new ie,g=Ce(813),d=Cr();t.add(Va(e,!0,o,d),Va(e,!1,o,d));function p(b,y,_,A,T,D){const P=be(h,b,y,_,A,T,D,d,g);return Mt(P,g(),g(),g(),g()),_>a-1&&y-T<r(a)+1.7&&n?.(P),P}for(const b of[a,s]){const y=b===a,_=b+(y?-.22:.15),A=r(b),T=i(b);for(const D of[-1,1])for(let P=0;P<4;P++){const z=T+D*(4.31+P*1.46),I=Je(4.8,2.7,P/3);p(z,A+I*.47,_+(y?-.58:.63),1.16+P*.28,I*.59,1.45+P*.28),p(z+.26*D,A+.43,_+(y?.42:-.48),1.17,.69,1.4)}for(let D=0;D<5;D++){const P=D-2,z=T+P*1.53;p(z,A+5.15+(.8-.17*Math.abs(P)),_+(y?-1:1),1.05,1.2+.18*(2-Math.abs(P)),1.63),y&&p(z+.23,A+5.53+(.35-.3*Math.abs(P)),_-1.1,1.18,1.22,1.66)}}for(let b=0;b<21;b++){const y=Je(a-1.7,s+1.4,b/20),_=i(y);p(_,r(y)+5,y,2.6,1.01,1.27);for(const A of[-1,1])p(_+A*4.55,r(y)+1.88,y,1.25,2.33,1.41)}const v=new ie,x=X("#43383b"),S=new Fe({color:new J(5.8,2.35,.51)}),M=new Fe({color:"#674136"});if(u.forEach(b=>{if(o&&b.z<-13.5)return;const y=Math.sign(b.x-i(b.z));V(v,new Ve(.09,.54,.3,1,.028),M,b.x+y*.2,b.y,b.z),V(v,new He(.081,.074,.23,9),S,b.x,b.y,b.z);for(const _ of[-1,1])V(v,new He(.1,.1,.047,9),x,b.x,b.y+_*.13,b.z);for(const _ of[0,2.094,4.188]){const A=b.x+.077*Math.cos(_),T=b.z+.077*Math.sin(_);Pe(v,L(A,b.y-.13,T),L(A,b.y+.13,T),.009,.009,x,5)}}),o){const b=(A,T)=>new xe((l(s)+T)*Math.cos(A),-.06+(3.1+T)*Math.sin(A)),y=["#888577","#aaa390","#99978c","#b6aa95"].map(A=>X(A));for(let A=0;A<21;A++){const T=A*Math.PI/21+.005,D=(A+1)*Math.PI/21-.005,P=A===10?.34:.24,z=new Ht([b(T,0),b(D,0),b(D,P),b(T,P)]),I=new so(z,{depth:A===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});V(v,I,y[A%4],i(s),r(s),s-.11)}const _=new Fe({color:new J(4.8,2.37,.65)});for(let A=-15.5;A>s+.3;A-=2.15)for(const T of[-1,1]){const D=.016+l(A)*(1-Dt)*Cn(A,s),P=Math.asin(kn((1.55-D)/(3.12-D),0,1)),z=i(A)+T*(l(A)*Math.cos(P)-.07),I=r(A)+1.55,E=Math.atan2(i(A+.05)-i(A-.05),.1),W=V(v,new Ve(.13,.19,.79,2,.035),x,z,I,A),G=V(v,new Ve(.06,.105,.64,2,.021),_,z-T*.073*Math.cos(E),I,A+T*.073*Math.sin(E));W.rotation.y=G.rotation.y=E}}const w=Tr(e);return t.add(qa(h),qa(v),w.cloud),b=>{c.uniforms.clock.value=b,f.uniforms.clock.value=b,w.clock.value=b}}const _r=["111111","011010","101101","110011","011010","101101","111111"],Dr=["1010101","1101011","1010101","1010101","1101011","1010101"];function Ar(t,e){const o=document.createElement("canvas"),n=document.createElement("canvas"),a=1600;o.width=n.width=a,o.height=n.height=a;const s=o.getContext("2d"),i=n.getContext("2d");s.scale(2,2),i.scale(2,2),s.lineJoin=s.lineCap=i.lineJoin=i.lineCap="round",s.fillStyle="#0a1029",s.fillRect(0,0,800,800);const r=s.createRadialGradient(401,415,45,401,415,375);r.addColorStop(0,"#26344d"),r.addColorStop(.6,"#17243d"),r.addColorStop(1,"#0a1029"),s.fillStyle=r,s.fillRect(0,0,800,800),s.fillStyle="#364454";for(let T=18;T<800;T+=18)for(let D=18;D<800;D+=18)s.fillRect(D,T,1.7,1.7);const l=T=>T.map(([D,P])=>[800-D,P]);function u(T,D,P){s.beginPath(),T.forEach(([z,I],E)=>s[E?"lineTo":"moveTo"](z,I)),s.strokeStyle=D,s.lineWidth=P,s.stroke()}function c(T,D){s.beginPath(),T.forEach(([P,z],I)=>s[I?"lineTo":"moveTo"](P,z)),s.closePath(),s.fillStyle=D,s.fill()}function f(T,D,P=5){u(T,"#100f25",P+8),u(T,"#38506a",P+3),u(T,D,P)}function m(T){const D=T.slice(1).map(([I,E],W)=>Math.hypot(I-T[W][0],E-T[W][1])),P=D.reduce((I,E)=>I+E,0);let z=0;for(let I=0;I<D.length;I++){const E=T[I],W=T[I+1],G=i.createLinearGradient(...E,...W),q=ae=>"rgb("+Math.round(ae/P*255)+",255,0)";G.addColorStop(0,q(z)),z+=D[I],G.addColorStop(1,q(z)),i.strokeStyle=G,i.lineWidth=4,i.beginPath(),i.moveTo(...E),i.lineTo(...W),i.stroke()}}const h=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],g="#69dfed",d="#af98fc",p="#e6a368",v=[...h,...l(h).reverse().slice(1)];c(v,"#10182e"),f(h,g,7),f(l(h),d,7);const x=[[183,165],[193,288],[212,308],[239,308],[251,294]],S=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[T,D]of[P=>P,l].entries()){const P=T?d:g;f(D(x),P,4.5),u(D(S),T?"#af6f9e":p,4);const z=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],I=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];f(D(z),P),f(D(I),P,5),u(D([[242,556],[273,556],[300,583],[319,583]]),T?"#a681d6":"#be805b",4)}const M=[60,87,116,141,159,176,188],w=[245,261,278,294,310,326,341],b=(T,D)=>{const P=(T-3)/3;return[400+P*M[D],w[D]+Math.abs(P)*(28-D*1.4)+Math.max(0,D-3)*4*(1-Math.abs(P))]};_r.forEach((T,D)=>[...T].forEach((P,z)=>{P==="1"&&u([b(z,D),b(z+1,D)],D===3?"#ab9bd4":"#497c9d",D===3?4:3.4)})),Dr.forEach((T,D)=>[...T].forEach((P,z)=>{if(P==="1"){const I=b(z,D),E=b(z,D+1),W=(I[1]+E[1])*.5;u([I,[I[0],W],[E[0],W],E],z===3?"#dbad79":"#7096ba",4)}}));for(const[T,D]of[P=>P,l].entries()){const P=T?d:g,z=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];f(D(z),T?"#bc94d5":p,6);const I=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];c(D(I),"#090e20"),u(D(I),T?"#9d85d5":"#71b8c9",5);const E=D([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),W=s.createLinearGradient(0,377,0,426);W.addColorStop(0,"#bc7b36"),W.addColorStop(.48,"#ffd16a"),W.addColorStop(1,"#cca147"),c(E,W),c(D([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),c(D([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),u(D([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),P,4),u(D([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),T?"#ae8ace":"#aadcdf",4.7),u(D([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const ee=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[le,se]of ee.entries()){const Me=D(se);f(Me,le===0?P:le===1?"#8cabc8":"#6971a3",le===0?5.2:3.5);const[me,We]=Me.at(-1);s.fillStyle=le===0?P:"#8497bd",s.fillRect(me-3,We-3,6,6)}m(D(ee[0]).reverse()),m(D(z)),u(D([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),u(D([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}c([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),u([[375,455],[425,455]],"#f3ba9b",4),u([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),f([[172,154],[278,249],[278,267],[293,280],b(0,2)],"#e0aa73",4);const y=new co(o),_=new co(n);y.colorSpace=yt,y.anisotropy=_.anisotropy=8;const A=new Fe({map:y});return A.customProgramCacheKey=()=>"smush-circuit-portrait",A.onBeforeCompile=T=>{T.uniforms.routeMask={value:_},T.uniforms.muralTime=t,T.uniforms.expression=e,T.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;uniform vec4 expression;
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
    `)},A}class Zt extends we{constructor(e,o={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new mi;const n=this,a=o.color!==void 0?new J(o.color):new J(8355711),s=o.textureWidth||512,i=o.textureHeight||512,r=o.clipBias||0,l=o.shader||Zt.ReflectorShader,u=o.multisample!==void 0?o.multisample:4,c=new la,f=new re,m=new re,h=new re,g=new ot,d=new re(0,0,-1),p=new Rt,v=new re,x=new re,S=new Rt,M=new ot,w=this.camera,b=new io(s,i,{samples:u,type:ro}),y=new ke({name:l.name!==void 0?l.name:"unspecified",uniforms:fo.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=b.texture,y.uniforms.color.value=a,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(_,A,T){if(m.setFromMatrixPosition(n.matrixWorld),h.setFromMatrixPosition(T.matrixWorld),g.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),v.subVectors(m,h),v.dot(f)>0===!0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(m),g.extractRotation(T.matrixWorld),d.set(0,0,-1),d.applyMatrix4(g),d.add(h),x.subVectors(m,d),x.reflect(f).negate(),x.add(m),w.position.copy(v),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(f),w.lookAt(x),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(f,m),c.applyMatrix4(w.matrixWorldInverse),p.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const P=w.projectionMatrix;S.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],S.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],S.z=-1,S.w=(1+P.elements[10])/P.elements[14],p.multiplyScalar(2/p.dot(S)),P.elements[2]=p.x,P.elements[6]=p.y,P.elements[10]=p.z+1-r,P.elements[14]=p.w,n.visible=!1;const z=_.getRenderTarget(),I=_.xr.enabled,E=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(b),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(A,w),_.xr.enabled=I,_.shadowMap.autoUpdate=E,_.setRenderTarget(z);const W=T.viewport;W!==void 0&&_.state.viewport(W),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}Zt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const xn=3,Oa=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Xo(t,e){return new Fe({color:new J(t).multiplyScalar(e)})}function As(t,e,o,n,a,s){const i=new we(e,o);return i.position.set(n,a,s),i.layers.enable(xn),t.add(i),i}function lt(t,e,o,n,a,s,i,r,l=.08){return As(t,new Ve(s,i,r,1,Math.min(l,s*.25,i*.25,r*.25)),e,o,n,a)}function Xa(t,e,o,n,a,s){const i=new ke({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new J(o)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),r=new we(new je(t,e),i);return r.position.set(n,a,s),r.renderOrder=3,r}function Ir(t,e){const o=new Le({color:t,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),n=new J(e%2===1?"#79547b":"#506c9e"),a=new J(e%2===1?"#361a58":"#263d6b");return o.customProgramCacheKey=()=>"maze-tower",o.onBeforeCompile=s=>{s.uniforms.towerRim={value:n},s.uniforms.towerDusk={value:a},s.vertexShader=`varying vec3 cityWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},o}function Lr(t,e,o){const n=new ie,a=Ce(40404),s=Oa.map(M=>Xo(M,2.48)),i=Oa.map(M=>Xo(M,.74)),r=["#171e38","#231d36","#15223b","#201e39"].map(Ir),l=["#2d3065","#353072","#323874","#293664"].map(M=>Xo(M,.77)),u=["#345488","#6b49a6","#235777","#a75f58"].map(M=>Xo(M,.79)),c=new Map;function f(M,w,b,y,_,A,T){c.has(M)||c.set(M,[]),c.get(M).push({x:w,y:b,z:y,sx:_,sy:A,sz:T})}function m(M,w,b,y,_,A,T=0){const D=A>=30,P=(D?l:r)[A%4],z=A*7%5,I=b*(.39+.29*a()),E=y*(.14+.2*a()),W=T+y*.38;lt(n,P,M,W,w,b,y*.76,_,.16),lt(n,P,M+b*.09,T+y*.77,w-.39,b*.79,y*.35,_*.9,.15),lt(n,P,M-b*.07,T+y*.92+E*.1,w-.43,I,E,_*.7,.19),f(i[z],M-b*.07,T+y*.92+E*.61,w-.43,I*.98,.075,_*.7);const G=2+A%3;for(let ee=0;ee<G;ee++){const le=T+y*(.22+.21*ee);f(i[(z+1)%5],M,le,w+_*.502,b*1.02,.045,.036),ee%2===0&&f(i[z],M+b*.498,le,w,.038,.047,_*.98)}for(const ee of[-1,1]){const le=M+ee*b*.394;f(s[z],le,T+y*.36,w+_*.514,.045,y*.63,.033),A%3!==1&&f(i[(z+1)%5],le+ee*.12,T+y*.39,w+_*.518,.023,y*.56,.023)}const q=Math.max(5,Math.round(y*.86)),ae=3+Math.floor(b*.65);for(let ee=0;ee<q;ee++)for(let le=0;le<ae;le++){if(a()>.77)continue;const se=(le+.5)/ae-.5,Me=T+(ee+.95)/q*y*.69,me=a()>.895?(D?i:s)[(A+le)%5]:u[(A+ee)%4];f(me,M+se*b*.76,Me,w+_*.503,b/ae*.44,.093+a()*.096,.019),A%4===2&&le===ae-1&&ee%3===0&&f(i[z],M+b*.506,Me,w+.08,.02,.12,_*.57)}if(A%3===1){const ee=y*.14;f(i[z],M+b*.12,T+y+ee*.53,w-.43,.037,ee,.037),f(s[z],M+b*.12,T+y+ee*1.04,w-.43,.085,.09,.085)}}for(let M=0;M<22;M++){const w=-51+M*4.79+(a()-.5)*2.7,b=-78-a()*10,y=2.65+a()*3.5,_=11+a()*15;m(w,b,y,_,2.4+a()*3.1,M+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([M,w,b,y],_)=>m(M,w,b,y,3.6+_%3*.75,_+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([M,w,b,y],_)=>m(M,w,b,y,2.1+_%2*1,_,e-1.3));for(const[M,w,b,y]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){lt(n,r[0],M,w,b,y,.5,1.46,.14),f(i[0],M,w+.13,b+.737,y,.042,.034),f(i[3],M,w-.175,b+.737,y,.027,.027);for(let _=0;_<Math.round(y*1.5);_++){const A=M-y*.48+_*.64;f(u[_%4],A,w+.012,b+.747,.39,.15,.022)}}for(const[M,w,b,y,_,A]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){lt(n,r[0],M,w,b,y,_,.16,.12);for(const P of[-1,1])f(i[A],M+P*y*.47,w,b+.103,.029,_*.86,.026),f(i[A],M,w+P*_*.435,b+.103,y*.86,.029,.026);const T=new tt(Math.min(y,_)*.22,.022,7,30);As(n,T,s[A],M,w+_*.12,b+.115).scale.set(1,.74,1);for(let P=0;P<4;P++)f(P%2?s[A]:i[A],M-.12+P*.1,w-_*.205,b+.115,.063,.105+P*.027,.021)}const d=o(n);for(const M of d.children)M.castShadow=M.receiveShadow=!1,M.layers.enable(xn);t.add(d);const p=new ot,v=new Ft,x=new Io(1,1,1);for(const[M,w]of c){const b=new ut(x,M,w.length);b.layers.enable(xn),w.forEach(({x:y,y:_,z:A,sx:T,sy:D,sz:P},z)=>{v.position.set(y,_,A),v.scale.set(T,D,P),v.updateMatrix(),p.copy(v.matrix),b.setMatrixAt(z,p)}),t.add(b)}t.add(Xa(94,18,"#3830a6",-3,1.5,-76.5),Xa(58,12,"#5634a8",0,1.6,-61.5));const S=[];for(let M=0;M<13;M++){const w=new ie,b=M%5;lt(w,r[0],0,0,0,.82,.15,.31,.055),lt(w,s[b],.13,.008,.162,.3,.05,.032,.01),lt(w,i[b],-.79,-.012,0,1.36,.019,.048,.006),lt(w,s[b],-.42,-.013,0,.64,.032,.051,.008),lt(w,s[(b+1)%5],.33,.014,0,.15,.06,.17,.018),t.add(w),S.push({hull:w,band:M%3,bias:M<3?[.46,.56,.38][M]:a(),speed:.026+a()*.022,near:M<3,direction:M%3===0?-1:1})}return M=>{for(const{hull:w,band:b,bias:y,speed:_,direction:A,near:T}of S){const D=(y+M*_)%1,P=(T?-48.5-b*1.28:-57-b*7.1)+Math.sin(D*Math.PI)*2.3,z=e+(T?4.9+b*1.08:5.8+b*5.4)+y*1.4;w.position.set((D-.5)*(T?60:95)*A,z,P),w.rotation.y=A>0?0:Math.PI}}}function Rr(t,e,o,n){const a=new mn(n),s=Zt.ReflectorShader,i=new Zt(a,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:s.uniforms,vertexShader:`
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
      `}}),r=i.onBeforeRender;return i.onBeforeRender=function(l,u,c){c===e&&c.position.z<-20.5&&r.call(this,l,u,c)},i.camera.layers.set(xn),i.position.set(0,o+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=bt,i.material.depthWrite=!1,i.renderOrder=1,t.add(i),i.camera}const _o=4,Tn=2.54,zn=1.64;function Er(t,e){const o=Math.floor(e/zn);return[Math.floor(t/Tn+Math.abs(o%2)*.5),o]}const Br=5.35,Ho=-36.05,Is=1.55,Ls=6.95,Rs=(Is+Ls)/2,Ha=Rs-2.175,Fr=Rs+2.175,tn=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],on=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],Kn=[[8.7,-47],[-9,-47],[-9,-26]],Wr=[[0,1.28,tn],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,on],[2,1.46,Kn],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Ho],[Ha,Ho]]],[2,Br,[[Ha,Ho],[Fr,Ho]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],nn=Wr.flatMap(([t,e,o,n=!1])=>o.slice(1).map(([a,s],i)=>{const[r,l]=o[i],u=Math.hypot(a-r,s-l);return{ax:r,az:l,bx:a,bz:s,dx:(a-r)/u,dz:(s-l)/u,length:u,zone:t,h:e,mural:n,bays:n?1:Math.max(1,Math.round(u/2.95))}}));function Ur(t,e){return nn.some(({ax:o,az:n,dx:a,dz:s,length:i})=>{const r=Math.max(0,Math.min(i,(t-o)*a+(e-n)*s));return Math.hypot(t-o-a*r,e-n-s*r)<.63})}function jr(t,e){const a=new Uint8Array(491520),s=e.map(c=>new J(c)),i=16,r=384/i,l=Array.from({length:r*320/i},()=>[]);for(const c of t){const{ax:f,az:m,bx:h,bz:g}=c,d=Math.max(0,Math.floor((Math.min(f,h)-6+12)/32*r)),p=Math.min(r-1,Math.floor((Math.max(f,h)+6+12)/32*r)),v=Math.max(0,Math.floor((Math.min(m,g)-6+51)/30*320/i)),x=Math.min(320/i-1,Math.floor((Math.max(m,g)+6+51)/30*320/i));for(let S=v;S<=x;S++)for(let M=d;M<=p;M++)l[S*r+M].push(c)}for(let c=0;c<320;c++)for(let f=0;f<384;f++){const m=-12+32*(f+.5)/384,h=-51+30*(c+.5)/320;let g=.008,d=.007,p=.024,v=6;for(const S of l[Math.floor(c/i)*r+Math.floor(f/i)]){const{ax:M,az:w,dx:b,dz:y,length:_,zone:A}=S,T=H.clamp((m-M)*b+(h-w)*y,0,_),D=m-M-b*T,P=h-w-y*T,z=Math.sqrt(D*D+P*P);if(v=Math.min(v,z),z>5.6)continue;const I=Math.max(0,z-.44),E=(.62+.38*Math.cos(T/_*S.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-I*I*.64)+.16*Math.exp(-I*.78)),W=s[A];g+=W.r*E,d+=W.g*E,p+=W.b*E}const x=(c*384+f)*4;a[x]=Math.min(255,g*195),a[x+1]=Math.min(255,d*195),a[x+2]=Math.min(255,p*195),a[x+3]=Math.round(Math.min(1,v/6)*255)}const u=new ms(a,384,320,gi);return u.minFilter=u.magFilter=gs,u.needsUpdate=!0,u}function Nr(t,e,o){const n=new Le({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return n.customProgramCacheKey=()=>"maze-machined-deck",n.onBeforeCompile=a=>{a.uniforms.irradiance={value:t},a.uniforms.deckClock=e,a.uniforms.trailTile=o,a.vertexShader=`varying vec3 deckWorld;
`+a.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`uniform sampler2D irradiance; uniform float deckClock; uniform vec4 trailTile; varying vec3 deckWorld;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=deckWorld.xz, panelSpan=vec2(${Tn},${zn});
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
    `)},n}function Gr(t,e,o,n){return new ke({uniforms:{clock:n,ink:{value:new J(t)},fringe:{value:new J(e)}},vertexShader:`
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
        ${o===0?`
          // Layered bus bars fold into narrow channels at the ends.
          float bend=smoothstep(.24,.42,mid.x)-smoothstep(.75,.91,mid.x);
          float rail=abs(abs(mid.y-.50)-(.15+.11*bend));
          float courier=pow(.5+.5*cos(phase+deep.x*5.),12.);
          c=vec3(.004,.027,.052)+ink*(.18+.17*cell+arc(rail,7.)*.37);
          c+=ink*arc(rail,62.)*(.72+courier*2.3)+fringe*arc(rail-.073,67.)*.72;
        `:o===1?`
          // Refractive lamellae run diagonally behind the cover.
          float folds=deep.x*6.0+deep.y*.68+.14*sin(phase*.7);
          float fin=fract(folds);
          float intensity=.5+.5*cos(mid.x*4.+phase-deep.y*1.4);
          c=vec3(.025,.009,.085)+mix(ink,fringe,fin*.64)*
            (.17+.53*pow(fin,2.)+arc(fin-.91,19.)*(.32+intensity*.89));
          c+=ink*arc(mid.y-.27-.19*mid.x,22.)*(.25+intensity);
        `:o===3?`
          float ranks=fract(deep.x*15.+.28*deep.y);
          float mask=smoothstep(.2,.3,ranks)*(1.-smoothstep(.75,.85,ranks));
          c=mix(c,ink*(.11+mask*(.31+.75*arc(deep.y-.5,6.))),.70);
        `:""}
        float lip=arc(panel.y-.045,47.)+arc(panel.y-.957,61.);
        c+=ink*(lip*.87+.095*pow(1.-abs(dot(view,basis[2])),2.));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Vr(t,e){return new ke({uniforms:{clock:t,well:e},vertexShader:`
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
    }`})}function qr(t,e,o){t.customProgramCacheKey=()=>"maze-anodized-metal",t.onBeforeCompile=n=>{n.uniforms.mazeLight={value:e},n.uniforms.deckY={value:o},n.vertexShader=`varying vec3 casingWorld;
`+n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
casingWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=`uniform sampler2D mazeLight;uniform float deckY;varying vec3 casingWorld;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec2 coords=(casingWorld.xz-vec2(-12.,-51.))/vec2(32.,30.);
      vec3 bounce=texture2D(mazeLight,clamp(coords,0.,1.)).rgb;
      float up=casingWorld.y-deckY;
      float grazing=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.4);
      float facing=.65+.35*abs(inverseTransformDirection(normal,viewMatrix).x);
      float lobe=exp(-abs(up-1.18)*1.9)+.52*exp(-abs(up-.17)*3.);
      totalEmissiveRadiance+=bounce*facing*((.033+.098*lobe)+.16*grazing);
    `)}}const So=["#29dcf2","#846cff","#cf50af","#a78ada"],Or=["#8984ff","#ee8cdb","#ff93c4","#ffca82"];function $t(t,e=1){return new Fe({color:new J(t).multiplyScalar(e)})}function Kt(t,e,o){return new Le({color:t,roughness:e,metalness:o,envMapIntensity:.67})}function Xr(t,e,o){const n=t*.5,a=e*.5,s=Math.min(o,e*.4,t*.21),i=new Ht;return i.moveTo(-n+s,-a),i.lineTo(n-s*.42,-a),i.lineTo(n,-a+s*.42),i.lineTo(n,a-s),i.lineTo(n-s,a),i.lineTo(-n+s*.42,a),i.lineTo(-n,a-s*.42),i.lineTo(-n,-a+s),i.closePath(),i}function Hr(t,e,o,n){const a=e.terrace,s=new ie,i=new Map,r={value:0},l=Kt("#263351",.37,.56),u=Kt("#465473",.36,.63),c=Kt("#121b32",.46,.41),f=Kt("#848aa2",.27,.72),m=["#22586c","#494580","#664060","#665460"].map(R=>Kt(R,.32,.55)),h=So.map(R=>$t(R,2.2)),g=So.map(R=>$t(R,.63)),d={tile:{value:new Rt},well:{value:0},cat:{value:new Rt(0,0,0,0)}},p=Kt("#101044",.59,.18),v=$t("#79a0ff",1.64),x=Ar(r,d.cat),S=So.map((R,j)=>Gr(R,Or[j],j,r)),M=jr(nn,So),w=Nr(M,r,d.tile);for(const R of[l,u,c,f,...m])qr(R,M,a);const b=new Map,y=new Map,_=new ie,A=new ie;let T=i;function D(R,j,F,U,Y,Z=0){Z&&R.rotateY(Z),R.translate(F,U,Y),T.has(j)||T.set(j,[]);const te=R.index?R.toNonIndexed():R;T.get(j).push(te),R.index&&R.dispose()}function P(R,j,F,U,Y,Z,te,de=.025,oe=0){const ye=de?new Ve(U,Y,Z,1,Math.min(de,U*.24,Y*.24,Z*.24)):new Io(U,Y,Z);D(ye,te,R,j,F,oe)}const z=e.center(e.exit),I=-26.26,E=[[z-2.63,I],[z+2.63,I]],W=[...tn,...E,...on,...Kn.slice(1,-1)],G=new Ht(W.map(([R,j])=>new xe(R,-j))),q=new so(G,{depth:.56,bevelEnabled:!1});q.rotateX(-Math.PI/2),D(q,l,0,a-.56,0);const ae=new mn(G);ae.rotateX(-Math.PI/2),D(ae,w,0,a+.003,0);function ee(R,j){let F=!1;for(let U=0,Y=W.length-1;U<W.length;Y=U++){const[Z,te]=W[U],[de,oe]=W[Y];te>j!=oe>j&&R<Z+(j-te)*(de-Z)/(oe-te)&&(F=!F)}return F}const le=[[tn.at(-1),E[0]],[E[1],on[0]]];for(const[[R,j],[F,U]]of le){const Y=Math.hypot(F-R,U-j),Z=-Math.atan2(U-j,F-R);P((R+F)/2,a+.16,(j+U)/2,Y,.32,.18,u,.03,Z),P((R+F)/2,a+.325,(j+U)/2,Y,.022,.11,v,.008,Z)}P(z,a-.17,-24.65,5.55,.34,4.76,l),P(z,a-.047,-24.65,5.5,.098,4.73,w),P(2.5,a-.94,-40,47,.18,39,$t("#10122f"),.07);for(const R of[-1,1]){const j=z+R*2.63;P(j,a+.19,-24.59,.19,.38,4,u),P(j,a+.39,-24.59,.08,.035,3.98,h[0],.012)}function se(R,j,F,U,Y,Z,te,de,oe,ye){const Re=Xr(Z,te,de),ze=oe?new so(Re,{depth:oe,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new mn(Re);if(!oe){const ge=ze.attributes.uv,ce=ze.attributes.position;for(let Se=0;Se<ce.count;Se++)ge.setXY(Se,ce.getX(Se)/Z+.5,ce.getY(Se)/te+.5)}D(ze,ye,R.ax+R.dx*j-R.dz*U*Y,a+F,R.az+R.dz*j+R.dx*U*Y,-Math.atan2(R.dz,R.dx)+(Y<0?Math.PI:0))}for(const R of nn){T=R.mural?y:i;const{ax:j,az:F,bx:U,bz:Y,length:Z,dx:te,dz:de,h:oe,zone:ye,bays:Re}=R,ze=-Math.atan2(de,te),ge=(ce,Se,Ee,Be,_e,at,Qe,St)=>P(j+te*ce-de*Ee,a+Se,F+de*ce+te*Ee,Be,_e,at,Qe,St,ze);ge(Z*.5,oe*.5,0,Z+.18,oe,.61,c,.08),ge(Z*.5,.12,0,Z+.26,.23,.87,l,.055),ge(Z*.5,oe-.04,0,Z+.23,.15,.79,p,.045);for(const ce of[-1,1]){ge(Z*.5,.185,.418*ce,Z+.17,.043,.035,g[ye],.009),ge(Z*.5,oe+.043,.377*ce,Z+.25,.051,.075,v,.012);const Se=Z/Re;for(let Ee=0;Ee<Re;Ee++){const Be=(Ee+.5)*Se,_e=Se-.11;if(se(R,Be,oe*.52,.309,ce,_e,oe*.8,.22,.059,m[ye]),_e<.84)continue;if(R.mural){se(R,Be,oe*.54,.392,ce,_e*.963,oe*.83,.23,.031,u),se(R,Be,oe*.54,.445,ce,_e*.93,oe*.79,.19,0,x);continue}const at=_e*.87,Qe=oe*.33,St=oe*.62;se(R,Be,St,.388,ce,at,Qe,.18,.027,f),se(R,Be,St,.435,ce,at-.065,Qe-.047,.15,0,c),se(R,Be,St,.437,ce,at-.18,Qe-.129,.12,0,S[ye]),se(R,Be-.025,oe*.304,.392,ce,_e*.86,oe*.165,.1,.048,l),se(R,Be,oe*.848,.386,ce,_e*.9,oe*.092,.064,.042,u);const Fo=Be+ce*_e*.24;ge(Fo,oe*.298,.452*ce,_e*.21,.031,.018,h[ye],.006);for(let kt=0;kt<3;kt++)ge(Be-ce*(_e*.3-kt*.073),oe*.305,.451*ce,.027,oe*.08,.014,c,.004)}}for(const[ce,Se]of[[j,F],[U,Y]])P(ce,a+oe*.5,Se,.6,oe+.01,.6,l,.095,ze),P(ce,a+oe+.047,Se,.8,.048,.8,v,.022,ze),P(ce,a+oe+.075,Se,.64,.026,.64,p,.014,ze)}T=i;for(const R of nn.filter(({length:j,h:F,zone:U})=>j>3.8&&F>=1.8&&U<2)){const{ax:j,az:F,dx:U,dz:Y,length:Z,h:te,zone:de}=R,oe=-Math.atan2(Y,U),ye=Math.min(2.44,Z*.52),Re=Z*.19,ze=7;for(let ge=0;ge<ze;ge++){const ce=ge/(ze-1),Se=Re+ce*ye,Ee=.17+.53*Math.sin(ce*Math.PI*.78),Be=new Ve(.095,Ee,.49,1,.031);Be.rotateZ(-.38);const _e=j+Se*U,at=F+Se*Y;D(Be,u,_e,a+te+Ee*.41,at,oe),P(_e+.16*Ee*U,a+te+Ee*.85,at+.16*Ee*Y,.107,.034,.43,ge===ze-1?h[de]:g[de],.007,oe)}}const Me=new re(.2126,.7152,.0722),me=$t(So[1],2.2),We=R=>new re(R.color.r,R.color.g,R.color.b).dot(Me);me.color.multiplyScalar(We(h[0])/We(me));function Oe(R,j,F,U,Y,Z){const te=[[0,0],[.35,0],[.35,F-.99],[.98,F-.38],[U,F-.38],[U+.2,F-.17],[U+.2,F],[.8,F],[0,F-.83]],de=new Ht;te.forEach(([Re,ze],ge)=>de[ge?"lineTo":"moveTo"](Re*Y,ze)),de.closePath();const oe=new so(de,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});D(oe,l,R,a,j-.16);const ye=[[.22,.36],[.22,F-.93],[.9,F-.25],[U+.03,F-.25]];for(let Re=1;Re<ye.length;Re++){const[ze,ge]=ye[Re-1],[ce,Se]=ye[Re],Ee=new Ve(Math.hypot(ce-ze,Se-ge)+.016,.048,.042,1,.012);Ee.rotateZ(Math.atan2(Se-ge,(ce-ze)*Y)),D(Ee,Z,R+(ze+ce)*.5*Y,a+(ge+Se)*.5,j+.244)}return{x:R+.15*Y,z:j}}T=b;const he=[];for(const[R,j,F]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])he.push(Oe(Is,R,j,F,1,h[0]),Oe(Ls,R,j,F,-1,me));T=i;const nt=new He(1.62,1.62,.018,72);D(nt,u,2.9,a+.013,-39.7);const Ne=new ho(1.48,88);Ne.rotateX(-Math.PI*.5),D(Ne,Vr(r,d.well),2.9,a+.026,-39.7);for(let R=0;R<32;R++){const j=Math.PI*2*R/32;P(2.9+1.55*Math.cos(j),a+.025,-39.7+1.55*Math.sin(j),R%4===0?.085:.045,.012,.025,R%4===0?h[3]:f,.002,-j)}const Te={x:3.55,y:a+6.08,z:-50.65},Ye=(R,j,F)=>D(new tt(R,j,12,108),F,Te.x,Te.y,Te.z);Ye(2.73,.185,l),Ye(2.75,.066,$t("#87f1ff",2.15)),Ye(2.48,.034,h[1]);for(let R=0;R<3;R++){const j=new tt(3.03,.037,7,48,Math.PI*.41);j.rotateZ(R*Math.PI*(2/3)+.45),D(j,R===1?h[3]:h[2],Te.x,Te.y,Te.z+.19)}for(let R=0;R<8;R++){const j=R*Math.PI*.25-.13,F=Te.x+Math.cos(j)*2.72,U=Te.y+Math.sin(j)*2.72,Y=new Ve(.18,.37,.37,2,.042);Y.rotateZ(j),D(Y,u,F,U,Te.z+.045)}const Ge=new ie;for(const[R,j]of[[.79,g[2]],[1.06,h[0]]]){const F=new we(new tt(R,.022,7,52),j);F.rotation.x=R,Ge.add(F)}const qe=new we(new go(.41,1),h[2]);qe.scale.y=1.57,Ge.add(qe),Ge.traverse(R=>R.layers.enable(3)),Ge.position.set(Te.x,Te.y,Te.z),s.add(Ge),s.add(_,A);for(const[R,j]of[[i,s],[b,_],[y,A]])for(const[F,U]of R){const Y=Mn(U);if(!Y)throw new Error("Could not merge maze geometry.");const Z=new we(Y,F);Z.receiveShadow=F===w||F===l,F!==w&&Z.layers.enable(3),j.add(Z),U.forEach(te=>te.dispose())}s.traverse(R=>R.layers.enable(_o)),t.traverse(R=>{R.isLight&&R.layers.enable(_o)});const dt=Lr(s,a,n),$=Rr(s,o,a,G);return t.add(s),{reflections:s.children.filter(R=>R.isInstancedMesh&&$.layers.test(R.layers)).map(R=>({object:R,view:$})),overhead(R){_.visible=R<.95,A.scale.y=1-.61*R,A.position.y=a*(1-A.scale.y)},signal:d,outerRim:[E[1],...on,...Kn.slice(1,-1),...tn,E[0]],onFloor(R,j){return j>=I?Math.abs(R-z)<2.43:ee(R,j)},blocked(R,j){for(const[[F,U],[Y,Z]]of le){const te=Y-F,de=Z-U,oe=H.clamp(((R-F)*te+(j-U)*de)/(te*te+de*de),0,1);if(Math.hypot(R-F-te*oe,j-U-de*oe)<.29)return!0}return j>-26.75&&j<-22.43&&Math.abs(Math.abs(R-z)-2.63)<.26||he.some(F=>Math.abs(F.x-R)<.36&&Math.abs(F.z-j)<.39)?!0:Ur(R,j)},update(R){r.value=R,dt(R),Ge.rotation.set(.19*Math.sin(R*.4),R*.36,R*.17)}}}const{lerp:At}=H,ue=t=>Math.sin(Math.PI*t),Pt=t=>new J(t);function Zr(){const e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let a=0;a<64;a++){const s=Math.cos(a*Math.PI*.5),i=Math.cos(n*Math.PI*.5),r=(Math.floor(a/4)+Math.floor(n/4))%2,l=Math.round(244+(r?s+.34*i:i+.34*s)*6+Math.sin((a*3+n)*Math.PI/16)*1.8);e.set([l,l,l,255],(n*64+a)*4)}const o=new ms(e,64,64);return o.wrapS=o.wrapT=xi,o.repeat.set(6,5),o.magFilter=gs,o.minFilter=bi,o.generateMipmaps=!0,o.anisotropy=4,o.colorSpace=yt,o.needsUpdate=!0,o}function Ct(t,e,o,n,a,s){const i=new je(1,1,o,n),r=i.attributes.position,l=i.attributes.uv,u=[];for(let c=0;c<r.count;c++){const f=l.getX(c),m=l.getY(c),h=a(f,m),g=s(f,m);r.setXYZ(c,h.x,h.y,h.z),u.push(g.r,g.g,g.b)}return i.setAttribute("color",new pe(u,3)),i.computeVertexNormals(),V(t,i,e)}function Xe(t,e,o,n,a=22){const s=Array.from({length:a+1},(i,r)=>e(r/a));return V(t,new $e(new Ze(s),a*2,o,6,!1),n)}function ct(t,e,o){const n=At(1.6,1.75,o)-.125*ue(o),a=.18+.065*(1-ue(o))+.029*Math.cos(4*Math.PI*o),s=o+.26*(1-e),i=(.082*Math.sin(4*Math.PI*s)+.031*Math.sin(8*Math.PI*s+.5))*ue(e)*(.38+.62*ue(o)),r=o-(.1+.48*(1-e)),l=.08*(Math.exp(-(r*r)/.006)-.58*Math.exp(-((r+.1)**2)/.012))*ue(e),u=.05*ue(e)+i+l;return L(t*(e*(1.19-.074*ue(o))+.77*u),At(n,a,e)-.05*ue(e)+.61*u,At(-1.09,1.12,o)+.043*ue(e)*(2*o-1))}function ko(t,e,o){const n=ct(t,o,1),a=Math.exp(-((o-.66)**2)/.022),s=n.x*(.52+.34*a),i=.087*Math.sin(e*3*Math.PI+o*1.35)*ue(e)*ue(o)*(1-.68*a);return L(At(n.x,s,e),n.y-.072*e*o+.035*i,n.z+.026+.107*e*o+i)}function Yr(t){const e=new ie,o=Zr(),n=new Le({map:o,vertexColors:!0,side:Ie,roughness:.89,bumpMap:o,bumpScale:.0014}),a=n.clone();a.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},a.customProgramCacheKey=()=>"backlit-tent-door";const s=Pt("#af462a"),i=Pt("#e97b41"),r=Pt("#ff9a52"),l=Pt("#653b36"),u=Pt("#a3543e"),c=X("#bc673c"),f=X("#753f32"),m=X("#c9a478"),h=X("#76462f"),g=X("#586162"),d=V(e,new Ve(2.22,.14,2.1,2,.046),X("#513c39"),0,.095,-.015);d.name="Groundsheet and raised floor";for(const y of[-1,1]){Ct(e,n,32,40,(I,E)=>ct(y,I,E),(I,E)=>{const W=.16+.32*I+.14*ue(E)+.07*Math.sin(4*Math.PI*(E+.26*(1-I)))*ue(I),G=Math.exp(-((E-(.63-.45*I))**2)/.018)*ue(I),q=Math.exp(-((E-(.49-.42*I))**2)/.014)*ue(I);return i.clone().lerp(s,W+.44*G).lerp(r,.21*(1-I)+.12*E+.37*q)}),Ct(e,n,6,28,(I,E)=>{const W=ct(y,1,E);return W.x-=y*.085*(1-I),W.y=At(t(W.x,W.z)-.013,W.y,I),W},(I,E)=>l.clone().lerp(u,.12+.51*I+.09*ue(E))),Xe(e,I=>ct(y,1,I),.016,f);for(const I of[.33,.69])Xe(e,E=>{const W=ct(y,E,I);return W.x+=y*.004,W.y+=.004,W},.006,c);Ct(e,n,20,25,(I,E)=>ko(y,I,E),(I,E)=>i.clone().lerp(s,.25+.37*ue(I)*ue(E)).lerp(r,.09+.19*I)),Xe(e,I=>ko(y,1,I),.012,c),Xe(e,I=>ko(y,0,I),.014,f);const _=ko(y,.6,.66);Pe(e,_.clone().add(L(-.062,-.016,.016)),_.clone().add(L(.062,.016,.016)),.011,.011,m);const A=(I,E)=>Math.sin(2*Math.PI*(I*(1.72+.34*E)+.23*Math.sin(E*3.3)+.36*E+.046*y)),T=(I,E)=>{const W=.99*(1-E)+.008,G=Math.max(0,1-E/.67),q=.35*G**.86*(1+.11*Math.sin(8*E+y)),ae=A(I,E)*ue(I)*(.24+.76*ue(.93*E))*(1-.65*E);return L(y*At(q,W,I),.147+1.4*E+.02*ae,.838+.037*ue(E)+.092*ae-.068*G*(1-I))},D=Pt("#9e4227"),P=Pt("#ed8b2f"),z=Pt("#ffd46b");Ct(e,a,36,32,T,(I,E)=>{const W=T(I,E),G=Math.exp(-((W.x+.08)**2/.37+(W.y-.58)**2/.34)),q=.26+.46*G+.26*A(I,E)*ue(I)+.08*E;return D.clone().lerp(P,q).lerp(z,G*(.29+.23*A(I,E)))}),Xe(e,I=>T(1,I),.011,c),Xe(e,I=>T(0,I*.67),.008,h),y===1&&Xe(e,I=>T(0,.67+I*.33),.006,c),Xe(e,I=>T(I,0),.013,f),Ct(e,n,6,16,(I,E)=>{const W=T(1,E);return W.x-=y*.1*ue(I)*ue(E),W.z-=I*1.8,W.y-=.058*I*E,W},(I,E)=>s.clone().lerp(l,.2+.37*I+.26*(1-E)));for(const I of[0,1]){Ct(e,n,6,8,(G,q)=>{const ae=I===1?1-G*(.124*(1-q)+.002):G*(.124*(1-q)+.002),ee=ct(y,.84+.15*(1-q),ae);return ee.x+=y*.006,ee.y+=.004,ee},(G,q)=>u.clone().lerp(s,.34+.2*q));const E=ct(y,.97,I),W=L(y*1.44,0,I===1?1.36:-1.27);W.y=t(W.x,W.z)+.027,Xe(e,G=>E.clone().lerp(W,G).add(L(0,-.025*ue(G),0)),.007,m,6),Pe(e,W.clone().add(L(0,-.054,0)),W.clone().add(L(y*.022,.043,.01)),.011,.01,g)}}Ct(e,n,64,6,(y,_)=>{const A=2*y-1,T=ct(Math.sign(A),Math.abs(A),0);return T.x-=A*.085*(1-_),T.z+=.026*ue(y)*ue(_),T.y=At(t(T.x,T.z)-.013,T.y,_),T},(y,_)=>u.clone().lerp(i,.14+.32*_));for(const y of[-1,1])Xe(e,_=>ct(y,_,0),.012,f,32),Ct(e,n,10,8,(_,A)=>{const T=ko(y,_,1),D=T.x*(.93+.07*A),P=T.z-.14*(1-A)-.02;return L(D,At(t(D,P)-.012,T.y,A),P)},(_,A)=>l.clone().lerp(u,.42*A));const p=X("#526868"),v=X("#415658");V(e,new Ve(.52,.075,1.38,3,.035),p,-.42,.198,-.12);for(const y of[-.64,-.39,-.14,.11,.36])Xe(e,_=>L(-.666+.493*_,.235+.004*ue(_),y+.016*ue(_)),.0035,v,8);const x=V(e,new He(.094,.094,.5,22),p,-.42,.28,-.69);x.rotation.z=Math.PI*.5;const S=-.055,M=.49,w=X("#574536");V(e,new He(.074,.081,.035,12),w,S,.18,M);const b=new Le({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return V(e,new vi(.049,.059,3,12),b,S,.267,M),V(e,new ia(.077,.047,12),w,S,.351,M),Xe(e,y=>L(S+.057*Math.cos(y*Math.PI),.346+.071*Math.sin(y*Math.PI),M),.005,w,14),Xe(e,y=>ct(1,0,y),.017,c),e}function Qr(){const t=new ie,e={value:0},o=Ce(97),n=new ke({uniforms:{time:e},side:Ie,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let a=0;a<8;a++){const s=a*2.4,i=a===0?0:.2*o(),r=a===0?.88:.28+.48*o(),l=new He(.003,.11+.035*o(),r,9,8,!0),u=l.attributes.position;for(let f=0;f<u.count;f++){const m=l.attributes.uv.getY(f),h=1+.74*Math.sin(Math.PI*m);u.setXYZ(f,u.getX(f)*h+.1*Math.sin(s)*m*m,u.getY(f)+r/2,u.getZ(f)*h+.14*Math.cos(s)*m*m)}const c=new we(l,n);c.position.set(i*Math.sin(s),0,i*Math.cos(s)),t.add(c)}return{group:t,time:e}}const an={west:-19.5,east:17.5,south:21.5,north:-16},no={x:-6.45,z:-10.5};function $r(t,e){const{west:o,east:n,south:a,north:s}=an;if(!e)return[[o,a],[n,a],[n,s],[o,s]];const i=[],r=[];for(let l=0;l<=16;l++){const u=H.lerp(t.entrance,t.exit,l/16),c=t.center(u),f=t.width(u)+.55;i.push([c-f,u]),r.push([c+f,u])}return[[o,a],[n,a],[n,t.entrance],...r,...e.outerRim,...i.reverse(),[no.x,t.entrance],[no.x,no.z],[o,no.z]]}function Kr(t){const e=t.map(([d,p])=>new xe(d,p)),o=.78,n=t.map(([d,p],v)=>{const x=e[v].clone().sub(e[(v+e.length-1)%e.length]).normalize(),S=e[(v+1)%e.length].clone().sub(e[v]).normalize(),M=o/Math.max(.42,1+x.dot(S));return new xe(d-M*(x.y+S.y),p+M*(x.x+S.x))}),a=new yn().setFromPoints(n).getCenter(new xe),s=Math.max(...n.map(d=>d.distanceTo(a))),i=n.length,r=[0],l=[],u=[],c=[];for(let d=0;d<i;d++)r.push(r[d]+n[d].distanceTo(n[(d+1)%i]));const f=Math.round(r[i]/1.55);function m(d,p,v){for(let x=0;x<=i;x++){const S=n[x%i];l.push(a.x+(S.x-a.x)*d,p,a.y+(S.y-a.y)*d),u.push(r[x]/r[i]*f,v)}}const h=9;m(1,-10,(-10-h)/1.6);for(let d=0;d<=24;d++){const p=d*Math.PI/48;m(Math.cos(p),h+s*.64*Math.sin(p),p*s/1.6)}for(let d=0;d<25;d++)for(let p=0;p<i;p++){const v=d*(i+1)+p,x=v+i+1;c.push(v,x,v+1,v+1,x,x+1)}const g=new Ue;return g.setAttribute("position",new pe(l,3)),g.setAttribute("uv",new pe(u,2)),g.setIndex(c),g}function Jr(t,e,o){const n=$r(e,o),a=matchMedia("(prefers-reduced-motion: reduce)"),s={contact:{value:new re},age:{value:1},still:{value:0}},i=new ke({uniforms:s,transparent:!0,depthWrite:!1,side:Ie,blending:bt,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),r=new we(Kr(n),i);r.name="Finale boundary dome",r.renderOrder=3,r.visible=!1,t.add(r);let l=-1/0;return{blocked(u,c,f,m){let h=!1;for(let g=0,d=n.length-1;g<n.length;d=g++){const[p,v]=n[g],[x,S]=n[d];v>c!=S>c&&u<(x-p)*(c-v)/(S-v)+p&&(h=!h)}return h?!1:(m-l<1.12||(l=m,s.contact.value.copy(f),r.visible=!0),!0)},update(u){const c=u-l;r.visible=c<1,s.age.value=Math.min(1,c),s.still.value=a.matches?1:0}}}const sn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const el=new vs(-1,1,1,-1,0,1);class tl extends Ue{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}}const ol=new tl;class _n{constructor(e){this._mesh=new we(ol,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,el)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ma extends vo{constructor(e,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,e instanceof ke?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fo.clone(e.uniforms),this.material=new ke({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _n(this.material)}render(e,o,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Za extends vo{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,n){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,i,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class nl extends vo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class al{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){const n=e.getSize(new xe);this._width=n.width,this._height=n.height,o=new io(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ro}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ma(sn),this.copyPass.material.blending=wi,this.clock=new Mi}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const o=this.renderer.getRenderTarget();let n=!1;for(let a=0,s=this.passes.length;a<s;a++){const i=this.passes[a];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),i.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(i instanceof Za?n=!0:i instanceof nl&&(n=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){const o=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;const n=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(n,a),this.renderTarget2.setSize(n,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class sl extends vo{constructor(e,o,n=null,a=null,s=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=n,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new J}render(e,o,n){const a=e.autoClear;e.autoClear=!1;let s,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=a}}const il={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new xe(1/1024,1/512)}},vertexShader:`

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

		}`};class rl extends ma{constructor(){super(il)}setSize(e,o){this.material.uniforms.resolution.value.set(1/e,1/o)}}const Zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ll extends vo{constructor(){super(),this.uniforms=fo.clone(Zo.uniforms),this.material=new yi({name:Zo.name,uniforms:this.uniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader}),this._fsQuad=new _n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Si.getTransfer(this._outputColorSpace)===ki&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ci?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ti?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_i?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Di?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ai&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const cl={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class It extends vo{constructor(e,o=1,n,a){super(),this.strength=o,this.radius=n,this.threshold=a,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new io(s,i,{type:ro}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new io(s,i,{type:ro});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new io(s,i,{type:ro});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),i=Math.round(i/2)}const r=cl;this.highPassUniforms=fo.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new xe(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fo.clone(sn.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:sn.vertexShader,fragmentShader:sn.fragmentShader,blending:bt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new Fe,this._fsQuad=new _n(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,o){let n=Math.round(e/2),a=Math.round(o/2);this.renderTargetBright.setSize(n,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,a),this.renderTargetsVertical[s].setSize(n,a),this.separableBlurMaterials[s].uniforms.invSize.value=new xe(1/n,1/a),n=Math.round(n/2),a=Math.round(a/2)}render(e,o,n,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=It.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=It.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const o=[],n=e/3;for(let a=0;a<e;a++)o.push(.39894*Math.exp(-.5*a*a/(n*n))/n);return new ke({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}}It.BlurDirectionX=new xe(1,0);It.BlurDirectionY=new xe(0,1);function fl(t){for(const a of[t.renderTargetBright,...t.renderTargetsHorizontal,...t.renderTargetsVertical])a.depthBuffer=!1;const e=t.separableBlurMaterials[0],o=e.uniforms.gaussianCoefficients.value,n=[];for(let a=0;a<o.length;a+=2){const s=a===0?o[a]/2:o[a],i=o[a+1]??0;n.push(new xe(a+i/(s+i),s+i))}e.defines.PAIR_COUNT=n.length,e.uniforms.pairs={value:n},e.fragmentShader=`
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
    }`}class hl extends It{constructor(e){super(new xe(1,1),.28,.38,1.24),fl(this),this.quad=new _n(null),e.uniforms.glow={value:this.renderTargetsHorizontal[0].texture},e.material.fragmentShader=e.material.fragmentShader.replace("uniform sampler2D tDiffuse;","uniform sampler2D tDiffuse, glow;").replace("gl_FragColor = texture2D( tDiffuse, vUv );",`
        vec4 light = texture2D(glow, vUv);
        gl_FragColor = texture2D(tDiffuse, vUv) + vec4(light.rgb * light.a, light.a);
      `)}draw(e,o,n){this.quad.material=o,e.setRenderTarget(n),this.quad.render(e)}render(e,o,n){this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.draw(e,this.materialHighPassFilter,this.renderTargetBright);let a=this.renderTargetBright;for(let i=0;i<this.nMips;i++){const r=this.separableBlurMaterials[i];r.uniforms.colorTexture.value=a.texture,r.uniforms.direction.value=It.BlurDirectionX,this.draw(e,r,this.renderTargetsHorizontal[i]),r.uniforms.colorTexture.value=this.renderTargetsHorizontal[i].texture,r.uniforms.direction.value=It.BlurDirectionY,a=this.renderTargetsVertical[i],this.draw(e,r,a)}const s=this.compositeMaterial.uniforms;s.bloomStrength.value=this.strength,s.bloomRadius.value=this.radius,s.bloomTintColors.value=this.bloomTintColors,this.draw(e,this.compositeMaterial,this.renderTargetsHorizontal[0])}dispose(){this.quad.dispose(),super.dispose()}}function ul(t,e){const o=t.matrixWorld.elements,n=t.projectionMatrix.elements;if(!t.isPerspectiveCamera||Math.abs(o[1])>1e-6||o[5]<=0||n[9]!==0)return e;const a=.5+.5*n[5]*o[9]/o[5];return Math.max(1,Math.min(e,Math.ceil((a+.022)*e)+2))}function pl(t){const{position:e,bankDepth:o}=t.attributes,n=t.index.array,a=new Map,s=new re;for(let i=0;i<n.length;i+=3){if(o.getX(n[i])<=0&&o.getX(n[i+1])<=0&&o.getX(n[i+2])<=0)continue;s.fromBufferAttribute(e,n[i]);const r=Math.floor(s.x/2)+","+Math.floor(s.y/2);a.has(r)||a.set(r,new ca);const l=a.get(r);for(let u=i;u<i+3;u++)l.expandByPoint(s.fromBufferAttribute(e,n[u]))}return Array.from(a.values())}const Po=new ot,dl=new xe,Jt=Array.from({length:4},()=>new Rt),ml=new Rt,rn=new yn,Yo=new yn,gl=new yn(new xe(-1,-1),new xe(1,1));function Ya({x:t,y:e,w:o}){rn.expandByPoint(dl.set(t/o,e/o))}function vl(t,e,o,n){const{width:a,height:s,scissor:i}=n;if(!t.isPerspectiveCamera||t.projectionMatrix.elements[8]!==0)return n.scissorTest=!1,!0;Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(e),Yo.makeEmpty();for(const{min:d,max:p}of o){Jt[0].set(d.x,d.y,0,1).applyMatrix4(Po),Jt[1].set(p.x,d.y,0,1).applyMatrix4(Po),Jt[2].set(p.x,p.y,0,1).applyMatrix4(Po),Jt[3].set(d.x,p.y,0,1).applyMatrix4(Po),rn.makeEmpty();let v=Jt[3];for(const x of Jt){if(x.w>=t.near&&Ya(x),x.w<t.near!=v.w<t.near){const S=(t.near-v.w)/(x.w-v.w);Ya(ml.lerpVectors(v,x,S))}v=x}rn.intersectsBox(gl)&&Yo.union(rn)}if(Yo.isEmpty())return!1;const{min:{x:r,y:l},max:{x:u,y:c}}=Yo,f=Math.max(0,Math.floor((.5-.5*u-.016)*a)-2),m=Math.min(a,Math.ceil((.5-.5*r+.016)*a)+2),h=Math.max(0,Math.floor((.5+.5*l-.022)*s)-2),g=Math.min(ul(t,s),Math.ceil((.5+.5*c+.022)*s)+2);return g<=h?!1:(i.set(f,h,m-f,g-h),n.scissorTest=!0,!0)}function xl(t){const e=t.onBeforeRender,o=t.getRenderTarget?.(),n=o&&pl(t.geometry),a=new ot,s=new ot,i=1/30;let r=-1/0;t.onBeforeRender=function(l,u,c){const f=t.material.uniforms.clock.value,m=a.equals(c.matrixWorld)&&s.equals(c.projectionMatrix);if(!t.forceUpdate&&m&&f+5e-4<r||o&&!m&&!vl(c,t.matrixWorld,n,o))return;const h=u.matrixWorldAutoUpdate;u.matrixWorldAutoUpdate=!1;try{e.call(t,l,u,c)}finally{u.matrixWorldAutoUpdate=h}a.copy(c.matrixWorld),s.copy(c.projectionMatrix),r=m&&Math.abs(f-r)<i?r+i:f+i}}const Ae={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},Vt=2.8,bl=44.95,{smoothstep:qt,lerp:Jn}=H;function xt(t){const e=Math.max(0,t-Vt),o=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),n=1.49+.47*qt(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:o,half:n}}function wl(t,e){const o=(t-Ae.x)/Ae.rx,n=(e-Ae.z)/Ae.rz,a=Math.atan2(n,o);return Math.hypot(o,n)/(1+.047*Math.sin(5*a+.5)+.033*Math.cos(3*a-.9)+.021*Math.sin(8*a))}function mt(t,e){const o=wl(t,e);if(e<Vt)return o;const{center:n,half:a}=xt(e),s=Math.abs(t-n)/a,i=qt(e,Vt,Vt+1),r=Math.max(0,.38-Math.abs(o-s));return Jn(o,Math.min(o,s)-r*r/(4*.38),i)}function Ml(t){const n=[],a=[],s=[],i=[],r=Ae.z-Ae.rz*1.33;for(let u=0;u<=246;u++){const c=Jn(r,bl,u/246),{center:f,half:m}=xt(c),h=(c-Ae.z)/(Ae.rz*1.33),g=Ae.rx*1.34*Math.sqrt(Math.max(0,1-h*h)),d=c>=Vt-1,p=Math.min(g>0?Ae.x-g:1/0,d?f-m*1.44:1/0),v=Math.max(g>0?Ae.x+g:-1/0,d?f+m*1.44:-1/0);for(let x=0;x<=74;x++){const S=Number.isFinite(p)?Jn(p,v,x/74):Ae.x;if(n.push(S,-c,0),s.push(Ae.level-t(S,c)),i.push((S-f)/m,c-Vt),x<74&&u<246){const M=u*75+x,w=M+74+1;a.push(M,w,M+1,M+1,w,w+1)}}}const l=new Ue;return l.setIndex(a),l.setAttribute("position",new pe(n,3)),l.setAttribute("bankDepth",new pe(s,1)),l.setAttribute("riverCoord",new pe(i,2)),l}function yl(t){const{center:e,half:o}=xt(t);return e+o*1.35+1.18}function Qo(t,e){return qt(e,4.5,7)*(1-qt(e,20.5,24))*(1-qt(Math.abs(t-yl(e)),.65,1.18))}function Sl(t,e,o){const n=Ce(12428),a=["#737982","#8c8891","#9a9085","#78777d"].map(f=>X(f));for(const[f,m,h]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let g=0;g<h;g++){const d=f+(n()-.5)*3.15,{center:p,half:v}=xt(d),x=p+m*v*(.77+n()*.47),S=.063+n()**3*.37,M=be(t,x,e(x,d)+S*.15,d,S,S*(.36+n()*.24),S*.73,a[g%4],n);S>.3&&Mt(M,n(),n(),n(),n())}const s=[],i=[],r=new J("#486951"),l=new J("#bfc679"),u=new J;for(const[f,m]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let h=0;h<12;h++){const g=f+(n()-.5)*2.6,{center:d,half:p}=xt(g),v=d+m*p*(1.03+n()*.17),x=e(v,g);for(let S=0;S<11;S++){const M=n()*Math.PI*2,w=.12+n()*.37,b=w*(.21+.55*n()),y=.01+n()*.017,_=v+(n()-.5)*.16,A=g+(n()-.5)*.16,T=Math.cos(M),D=Math.sin(M),P=(z,I)=>[_+T*b*z*z+D*y*(1-z)*I,x+w*(z-.15*z*z),A+D*b*z*z-T*y*(1-z)*I];for(const[z,I]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])s.push(...P(z,I)),u.copy(r).lerp(l,z*.86),i.push(u.r,u.g,u.b)}}const c=new Ue;c.setAttribute("position",new pe(s,3)),c.setAttribute("color",new pe(i,3)),c.computeVertexNormals(),t.add(new we(c,new Le({vertexColors:!0,side:Ie,roughness:.88})));for(const[f,m,h]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:g,half:d}=xt(f),p=g+m*d,v=be(t,p,o-.11,f,h,h*.57,h*.86,a[1],n);Mt(v,n(),n(),n(),n())}}function kl(){const t=Ce(9307),e=19,o=[],n=new Ue;n.setAttribute("position",new pe([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),n.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),n.computeVertexNormals();const a=new ut(n,new Le({side:Ie,roughness:.67}),e),s=new Ft;for(let r=0;r<e;r++)o.push({distance:(r+t()*.74)*32/e,speed:.51+t()*.16,lane:(t()-.5)*1.24,twist:t()*6.28,size:.64+t()*.36}),a.setColorAt(r,new J(["#c9a05b","#9eaa58","#b07b50"][r%3]));a.frustumCulled=!1;function i(r){o.forEach(({distance:l,speed:u,lane:c,twist:f,size:m},h)=>{const g=(l+r*u)%32,d=Vt+g,{center:p,half:v}=xt(d);s.position.set(p+(c+.065*Math.sin(g*.71+f))*v,Ae.level+.027,d),s.rotation.set(.046*Math.sin(r*.93+f),f+.19*g+.18*Math.sin(g*.8),.045*Math.cos(r+f)),s.scale.setScalar(m*qt(g,0,.65)*(1-qt(g,31.3,32))),s.updateMatrix(),a.setMatrixAt(h,s.matrix)}),a.instanceMatrix.needsUpdate=!0}return i(0),{mesh:a,update:i}}function Pl(){const t=Bo.load($i);t.colorSpace=yt,t.wrapS=Ii;const e=new we(new mo(112,64,32),new ke({uniforms:{panorama:{value:t},night:{value:0},clock:{value:0}},side:sa,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function Cl(t,e,o){const n=t.getPixelRatio()>=1.5,a=new io(1,1,{type:ro,samples:n?0:2}),s=new al(t,a);s.addPass(new sl(e,o));const i=new ll;return s.addPass(new hl(i)),s.addPass(i),n&&s.addPass(new rl),s}function Tl(t,e){const o=i=>{const r=oo(i,0,i.steps*vn/2);return{value:new Rt(r.x,r.z,Math.cos(i.yaw),Math.sin(i.yaw))}},n={uniforms:{...fo.clone(Zt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new Rt(Ae.x,Ae.z,Ae.rx,Ae.rz)},homePier:o(et),campPier:o(gt),worldToHull:{value:new ot}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
      vec2 docks=min(pierDistances(p,homePier,${et.halfWidth}),pierDistances(p,campPier,${gt.halfWidth}));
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
    }`},a=Ml(t),s=new Zt(a,{shader:n,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return xl(s),s.position.y=Ae.level,s.rotation.x=-Math.PI/2,s.material.transparent=!0,s.material.depthWrite=!1,s.renderOrder=2,s}function Dn(t,e,o,n,a,s,i){const r=new je(1,1,2,5),l=r.attributes.position,u=r.attributes.uv;for(let f=0;f<l.count;f++){const m=u.getY(f),h=u.getX(f)*2-1,g=Math.sin(Math.PI*(.015+.97*m))**.68*a;l.setXYZ(f,h*g,s*m+Math.sin(m*Math.PI)*n*.23+(1-Math.abs(h))*g*.38,m*n)}r.computeVertexNormals();const c=V(t,r,i,e.x,e.y,e.z);c.rotation.y=o}function Qa(t=!1){const e=[],o=[],n=[],a=t?9:36,s=t?[[0,.006],[.24,.036],[.48,.045],[.7,.038],[.91,.016]]:[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],i=new J("#706292"),r=new J("#9266bb"),l=new J("#c094dd"),u=new J("#eed0f2"),c=new J;for(const[v,x]of s){const S=Math.sin(Math.PI*v);for(let M=0;M<a;M++){const w=M/a,b=w*2*Math.PI+.99*v+.19*v*v,y=w*3%1,_=Math.exp(-Math.pow((y-.32)/.09,2)),A=Math.exp(-Math.pow((y-.48)/.13,2)),T=x*(1+S*(.07*A-.13*_))*(1+.038*Math.cos(b-.7));e.push(.012*v*v+T*Math.cos(b),.115*v+.004*S*A,T*Math.sin(b)),c.copy(r).lerp(l,.22+.78*v).lerp(u,v*v*.64+S*A*.32).lerp(i,Math.max(0,1-4*v)).multiplyScalar(1-.24*S*_),n.push(c.r,c.g,c.b)}}for(let v=0;v<s.length-1;v++)for(let x=0;x<a;x++){const S=v*a+x,M=v*a+(x+1)%a;o.push(S,S+a,M,M,S+a,M+a)}const f=e.length/3;e.push(.014,.116,0),n.push(u.r,u.g,u.b);const m=e.length/3;e.push(0,-.002,0),n.push(i.r,i.g,i.b);const h=(s.length-1)*a;for(let v=0;v<a;v++){const x=(v+1)%a;o.push(h+v,f,h+x,v,x,m)}const g=new J("#756387"),d=new J("#cc9cce");if(!t)for(let v=0;v<3;v++)for(const[x,S,M]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let w=0;w<5;w++){const b=(w-2)/2,y=v*2*Math.PI/3+.62*x+b*M,_=S+.002*(1-Math.abs(b));if(e.push(_*Math.cos(y)+.002*x,.007+.054*x-.008*b*b*Math.sin(x*Math.PI),_*Math.sin(y)),c.copy(g).lerp(d,.85*x+.1*(1-Math.abs(b))),n.push(c.r,c.g,c.b),x<1&&w<4){const A=e.length/3-1;o.push(A,A+5,A+1,A+1,A+5,A+6)}}const p=new Ue;return p.setIndex(o),p.setAttribute("position",new pe(e,3)),p.setAttribute("color",new pe(n,3)),p.computeVertexNormals(),p}function zl(){const t=new je(1,1,4,8),e=t.attributes.position,o=t.attributes.uv,n=[],a=new J("#527b71"),s=new J("#81a58b"),i=new J("#b2c194"),r=new J;for(let l=0;l<e.count;l++){const u=o.getY(l),c=o.getX(l)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*u))**.84;e.setXYZ(l,c*f+.034*u*u,.23*u+.29*Math.sin(Math.PI*u*.93)-Math.abs(c)*f*.6,u),r.copy(a).lerp(s,.24+.55*u+.17*(c+1)).lerp(i,(1-Math.abs(c))**5*.56),n.push(r.r,r.g,r.b)}return t.setAttribute("color",new pe(n,3)),t.computeVertexNormals(),t}function _l(t,e){const o=Ce(8101),n=["#297553","#478d50","#86ae51","#b2ba56"].map(S=>X(S)),a=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],s=11,i=17,r=new ra({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});r.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const l=zl(),u=new Le({vertexColors:!0,roughness:.78,side:Ie}),c=new ie,f=Qa(),m=Qa(!0),h=new Ft,g=L(0,1,0),d=L(0,1,0),p=new J("#efebff"),v=new J("#fff2ff"),x=new J;for(const[S,M]of a){const w=new ut(f,r,s*i),b=new Li;b.position.set(S,e(S,M)+.4,M);const y=new ut(m,r,w.count);w.castShadow=w.receiveShadow=y.castShadow=y.receiveShadow=!0,b.addLevel(w,0),b.addLevel(y,5,.1),c.add(b);let _=0;for(let A=0;A<s;A++){const T=o()*6.28,D=Math.sqrt(o())*.95,P=S+Math.cos(T)*D,z=M+Math.sin(T)*D,I=e(P,z),E=.27+o()*.67,W=L(.1*Math.sin(T),E,.1*Math.cos(T));Pe(t,L(P,I,z),L(P+W.x,I+E,z+W.z),.012,.006,n[0],5);for(let G=0;G<7;G++){const q=G/7,ae=(.21+.21*E)*(1-.44*q),ee=V(t,l,u,P+W.x*q*.6,I+E*q*.64,z+W.z*q*.6);ee.rotation.y=G*2.4+T,ee.scale.setScalar(ae)}for(let G=0;G<i;G++){const q=G/(i-1),ae=G*2.399+T,ee=E*(.45+.54*q),le=.038*(1-q)+.006,se=(1.03+.19*E)*(1-.57*q);d.set((1-q)*.84*Math.cos(ae),.82+.18*q,(1-q)*.84*Math.sin(ae)).normalize(),h.position.set(P+W.x*ee/E+le*Math.cos(ae),I+ee,z+W.z*ee/E+le*Math.sin(ae)).sub(b.position),h.quaternion.setFromUnitVectors(g,d),h.rotateY(ae),h.scale.set(se,se*(.93+.19*q),se),h.updateMatrix(),w.setMatrixAt(_,h.matrix),x.copy(p).lerp(v,.48+.43*Math.sin(T)).multiplyScalar(.84+.16*q),w.setColorAt(_++,x)}}y.instanceMatrix=w.instanceMatrix,y.instanceColor=w.instanceColor}for(const[S,M]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let w=0;w<4;w++){const b=S+o()*.65,y=M+o()*.65,_=e(b,y);for(let A=0;A<7;A++){const T=A*2.4+o()*.3,D=.42+o()*.48;for(let P=1;P<9;P++){const z=P/9,I=D*(.73*Math.sin(z*2.15)),E=D*z,W=L(b+Math.sin(T)*E,_+I,y+Math.cos(T)*E);for(const G of[-1,1])Dn(t,W,T+G*.89,D*(.25*(1-z)+.07),D*(.043*(1-z)+.012),.035,n[(A+P)%3+1])}}}return c}function Dl(t,e,o,n){const a=Ce(182);for(const r of[-1,1])for(let l=0;l<4;l++){const u=[],c=r<0?2.3+l*.15:.9-l*.15;for(let f=0;f<=18;f++){const m=f/18,h=c+r*-.17*Math.sin(m*3),g=L(e+2.48*Math.cos(h)+.1*Math.sin(12*m+l),o+1.65+2.47*Math.sin(c)-m*(.93+l*.14),n+.79+.04*Math.cos(m*8));if(u.push(g),f%2===0){const d=X(f%4===0?"#96aa45":"#67934b");Dn(t,g,r*.69+f*.42,.15+a()*.11,.065,-.12,d)}}V(t,new $e(new Ze(u),18,.015,5,!1),X("#726d38"))}V(t,new ds(.27,0),X("#506275"),e,o+4.01,n+.86).scale.set(.9,1.2,.25),V(t,new go(.129),X("#ffd773",!0),e,o+4.01,n+.95).scale.set(.63,1.55,.4)}function $a(t,e,o,n){const a=Ce(850);for(let s=0;s<23;s++){const i=a()*6.28,r=Math.sqrt(a()),l=e+r*.83*Math.cos(i),u=n+r*.58*Math.sin(i),c=.08+a()*.13,f=new ho(c,18,.2,5.98);f.rotateX(-Math.PI/2);const m=V(t,f,X(s%2?"#8ca846":"#609e58"),l,o+.016+s*65e-5,u);if(m.rotation.y=i,s%8===0){for(let h=0;h<9;h++)Dn(t,L(l,o+.025,u),h*.698+a()*.1,c*.59,.031,c*.39,X(h%2?"#ffd6bc":"#e997a8"));be(t,l,o+.054,u,.037,.035,.037,X("#ffcf78"),a)}}}function Al(t,e,o){const n=Ce(4219),a=["#897868","#ad9a7f","#807875"].map(i=>X(i)),s=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>X(i));for(let i=0;i<95;i++){const r=n()*27-16,l=n()<.5?-1:1,u=o(r)+l*(1.23+.32*n()),c=n()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const m=u+(n()-.5)*.37,h=r+(n()-.5)*.66,g=e(m,h);if(f%3===0){const d=.033+.071*n();be(t,m,g+.008,h,d,d*.31,d*.64,a[i%3],n)}else Dn(t,L(m,g+.021,h),c+(n()-.5)*2.4,.055+.076*n(),.012+.013*n(),.002,s[f%4])}}}function Il(t,e,o,n){const a=Ce(711),s=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>X(i));for(let i=0;i<11;i++){const r=i*.571+.09;for(let l=0;l<39;l++){const u=r+(a()-.5)*.45,c=.94+a()*.19,f=n.x+Math.cos(u)*n.rx*.97*c,m=n.z+Math.sin(u)*n.rz*c;if(Math.abs(f+1.42)<1&&m>2.1)continue;const h=e(f,m),g=.032+a()**2*.11;if(be(t,f,h+.01,m,g,g*.34,g*.68,s[l%4],a),!(l%4||h-o>.21||h-o<-.19))for(let d=0;d<6;d++){const p=.19+a()*.32,v=(a()-.5)*.17,x=(a()-.5)*.17,S=new je(1,1,1,5),M=S.attributes.position,w=S.attributes.uv;for(let b=0;b<M.count;b++){const y=w.getY(b),_=(1-y*.97)*.011;M.setXYZ(b,v*y*y+(w.getX(b)*2-1)*_,p*y,x*y*y)}S.computeVertexNormals(),V(t,S,X(d%2?"#779349":"#adac65"),f,h,m)}}}}function Ka(t,e,o){const n=e.halfWidth*2,a=e.halfWidth-.02;for(let i=0;i<=e.steps;i++){const r=i*vn,{x:l,z:u}=oo(e,0,r),c=V(t,new Ve(n+o()*.038,.11,.177,2,.013),X(["#ab5039","#bc6142","#bf6947","#a6533b"][i%4]),l,e.y,u);c.rotation.y=e.yaw+(o()-.5)*.011;for(const f of[-1,1]){const m=oo(e,f*(e.halfWidth-.15),r);V(t,new He(.019,.019,.009,6),X("#67534c"),m.x,e.y+.06,m.z)}}for(const i of[-1,1])for(const r of[0,e.steps*vn]){const{x:l,z:u}=oo(e,i*a,r);Pe(t,L(l,-1.25,u),L(l,e.y+.28,u),.095,.097,X("#8c5237"));for(let c=0;c<3;c++){const f=V(t,new tt(.1,.014,5,11),X("#d9b988"),l,e.y+.1+.028*c,u);f.rotation.x=Math.PI/2}}const s=oo(e,-a,.072);return L(s.x,e.y+.17,s.z)}function Ll(t,e){const o=L(0,.9,2.093),n=L(0,0,0);for(const h of[-1,1]){const g=V(t,new tt(.045,.01,7,16),X("#ab8350"),o.x,o.y,h*o.z);g.rotation.y=Math.PI/2}const a=new Ze([e.clone(),e.clone(),e.clone(),e.clone()]),s=24,i=7,r=.012,l=new $e(new Ri(e,e.clone().add(L(1,0,0))),s,r,i,!1),u=new we(l,X("#dfbd88"));u.frustumCulled=!1;const c=new re,f=new re;function m(h,g){a.points[0].copy(h),o.z=g?-2.093:2.093,t.localToWorld(n.copy(o)),a.points[3].copy(n),a.points[1].lerpVectors(h,n,.28).y-=.14,a.points[2].lerpVectors(h,n,.65).y-=.16,a.updateArcLengths();const d=a.computeFrenetFrames(s,!1),p=l.attributes.position,v=l.attributes.normal;for(let x=0;x<=s;x++){a.getPointAt(x/s,c);for(let S=0;S<=i;S++){const M=S/i*Math.PI*2,w=x*(i+1)+S;f.copy(d.normals[x]).multiplyScalar(-Math.cos(M)).addScaledVector(d.binormals[x],Math.sin(M)),p.setXYZ(w,c.x+f.x*r,c.y+f.y*r,c.z+f.z*r),v.setXYZ(w,f.x,f.y,f.z)}}p.needsUpdate=!0,v.needsUpdate=!0}return m(e,!1),{rope:u,update:m}}function Rl(t,e,o){const n=new ie,a={value:0},s=Ce(191),i=new ke({transparent:!0,depthWrite:!1,side:Ie,uniforms:{time:a},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),r=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,o-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,o-.04,1.13]]];for(let g=0;g<r.length;g++){const d=new Ze(r[g].map(M=>new re(...M))),p=new je(1,1,22,32),v=p.attributes.uv,x=p.attributes.position;for(let M=0;M<x.count;M++){const w=v.getX(M)-.5,b=v.getY(M),y=d.getPoint(b),_=[.76,.86,.46][g]*(.84+.24*b+.13*Math.sin(5.7*b+g));x.setXYZ(M,t+y.x+w*_,y.y+.052*Math.sin(w*7+b*3+g),e+y.z+.072*Math.sin(w*5.4+b*2))}const S=new we(p,i);S.renderOrder=3,n.add(S)}const l=124,u=new Float32Array(l),c=new Float32Array(l),f=new Float32Array(l*3);for(let g=0;g<l;g++){const d=g%3!==0;f.set([t+(d?-.53:.34)+(s()-.5)*.37,o+.025,e+(d?1.26:1.13)+(s()-.5)*.12],g*3),u[g]=s(),c[g]=s()}const m=new Ue;m.setAttribute("position",new ht(f,3)),m.setAttribute("phase",new ht(u,1)),m.setAttribute("seed",new ht(c,1));const h=new Ao(m,new ke({uniforms:{time:a},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return h.renderOrder=4,n.add(h),{group:n,time:a}}function El(t,e=15){const o=t.attributes.position,n=t.index.array,a=new Map,s=new re;for(let i=0;i<n.length;i+=3){s.fromBufferAttribute(o,n[i]);const r=Math.floor(s.x/e)+","+Math.floor(s.z/e);let l=a.get(r);l||(l={indices:[],bounds:new ca},a.set(r,l));for(let u=i;u<i+3;u++)l.indices.push(n[u]),l.bounds.expandByPoint(s.fromBufferAttribute(o,n[u]))}return Array.from(a.values(),i=>{const r=new Ue;for(const[l,u]of Object.entries(t.attributes))r.setAttribute(l,u);return r.setIndex(i.indices),r.boundingBox=i.bounds,r.boundingSphere=i.bounds.getBoundingSphere(new Ei),r})}function ea(t){if(t.some(o=>o.index))for(const o of t)o.index||o.setIndex(Array.from({length:o.attributes.position.count},(n,a)=>a));const e=Mn(t);for(const o of t)o.dispose();return e}function Es(t){const e=[];t.traverseVisible(o=>{o.isGroup&&e.push(o)});for(const o of e){const n=new Map;for(const a of o.children){const{material:s,geometry:i}=a;!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||a.name||!a.visible||a.renderOrder||!s.isMaterial||s.transparent||s.map||s.vertexColors||!i.attributes.normal||i.drawRange.count!==1/0||Object.keys(i.morphAttributes).length||Object.keys(i.attributes).some(r=>!["position","normal","uv"].includes(r))||(a.updateMatrix(),!(a.matrix.determinant()<0)&&(n.has(s)||n.set(s,[]),n.get(s).push(a)))}for(const[a,s]of n){if(s.length<2)continue;const i=s.map(({geometry:l,matrix:u})=>{const c=l.clone();return c.deleteAttribute("uv"),c.applyMatrix4(u)}),r=new we(ea(i),a);r.castShadow=s[0].castShadow,r.receiveShadow=s[0].receiveShadow,o.remove(...s),o.add(r)}}}const{smoothstep:$o}=H,vt=-1,Lt=34,uo=15,Bs=t=>Math.max(0,10.8-t),Lo=t=>11.6-.83*(t-uo)+1.65*(Math.hypot(t-uo,3.7)-3.7)-.13*Bs(t)**2,Fs=t=>1.76+.024*(t-5)+.22*Math.cos((t-6)*.24),An=t=>-.83+1.65*(t-uo)/Math.hypot(t-uo,3.7)+.26*Bs(t),Tt=(t,e,o)=>new re(Lo(t)-o*Math.hypot(1,An(t)),Fs(t)+e,t),Ws=10.8,ta=Math.atan2(An(Ws),1),oa=Tt(Ws,0,0).add(new re(Math.cos(ta),0,-Math.sin(ta)).multiplyScalar(3.5));function Bl(t,e,o){const n=Math.abs(t-Lo(e))/Math.hypot(1,An(e)),a=(1-$o(n,1.9,4.5))*$o(e,vt-2,vt+1)*(1-$o(e,Lt,Lt+2))*$o(mt(t,e),1.18,1.52);return H.lerp(o,Math.max(o,Fs(e)-.06),a)}function Fl(t,e,o){return e>vt-o&&e<Lt+o&&Math.abs(t-Lo(e))/Math.hypot(1,An(e))<1.84+o}function Ja(t,e,o=.36,n=vt,a=Lt){const s=[],i=[],r=Math.ceil((a-n)/o);for(let u=0;u<=r;u++){const c=H.lerp(n,a,u/r);for(const f of[t,e])s.push(...f(c).toArray());if(u<r){const f=u*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const l=new Ue;return l.setAttribute("position",new pe(s,3)),l.setIndex(i),l.computeVertexNormals(),l}function Wl(t){const e=new Map,o=new Le({color:"#b6bcc1",roughness:.38,metalness:.67,side:Ie}),n=new Le({color:"#e3d9b7",roughness:.78,side:Ie}),a=new Le({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Ie}),s=new Le({color:"#454451",roughness:.79,side:Ie});s.onBeforeCompile=l=>{l.vertexShader=`varying vec3 roadLocal;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),l.fragmentShader=`varying vec3 roadLocal;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(l,u){e.has(u)||e.set(u,[]);const c=l.index?l.toNonIndexed():l;c.deleteAttribute("uv"),e.get(u).push(c),c!==l&&l.dispose()}const r=(l,u,c,f,m=vt,h=Lt)=>i(Ja(g=>Tt(g,c,l),g=>Tt(g,c,u),.32,m,h),f);r(-1.84,1.84,.055,s);for(const l of[-1,1]){const u=l*1.56;r(u-.023,u+.023,.064,n);const c=l*1.73,f=l*.047,m=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let h=1;h<m.length;h++){const[g,d]=m[h-1],[p,v]=m[h];i(Ja(x=>Tt(x,d,g),x=>Tt(x,v,p)),o)}for(let h=vt+.4;h<Lt;h+=1.1){const g=Tt(h,.17,c+l*.043),d=new Io(.066,.44,.06);if(d.translate(g.x,g.y,g.z),i(d,o),l>0&&Math.round((h-vt-.4)/1.1)%2===0){const p=new Io(.09,.05,.035),v=Tt(h,.36,c+l*.065);p.translate(v.x,v.y,v.z),i(p,a)}}}for(let l=vt+.2;l<Lt-.9;l+=1.9)r(-.033,.033,.067,n,l,l+.87);for(const[l,u]of e){const c=Mn(u);u.forEach(m=>m.dispose());const f=new we(c,l);f.receiveShadow=!0,t.add(f)}}function Ul(t,e){const o=new ie;o.name="Greenwood exit",o.position.copy(oa),o.rotation.y=ta,t.add(o);const n=Bi(Ua),a=new Le({color:8885393,roughness:.62,metalness:.48}),s=new Fe({map:n,alphaTest:.45,toneMapped:!1}),i=3.65,r=i*221/410,l=1.1,u=new we(new je(i,r),s);u.name=`Exit ${Ua.number} sign face`,u.position.y=l+r/2,o.add(u);const c=a.clone();c.map=n,c.alphaTest=.45,c.side=sa,c.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new we(u.geometry,c);f.position.copy(u.position),f.position.z=-.038,o.add(f);for(const m of[-1.04,1.04]){const h=o.localToWorld(new re(m,0,-.1)),g=e(h.x,h.z)-o.position.y-.1,d=l+r*.51,p=new we(new Io(.082,d-g,.1),a);p.position.set(m,(g+d)/2,-.1),o.add(p)}}function jl(t){const e=[Fi(t,new re),Wi(t)],o=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),n=e.map((r,l)=>{r.body.scale.setScalar(.62),Es(r.body);const u=new Set;r.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,u.add(f.material))});for(const f of u){const m=o.get(f.emissive?.getHex());m&&f.emissive.multiplyScalar(m)}const c=new Ui;return c.arcLengthDivisions=768,c.getPoint=f=>Tt(H.lerp(Lt-1.8,vt+1.8,f),.062,l?-.68:.7),c}),a=9.8,s=Math.max(...n.map(r=>r.getLength()))/a+1.25;let i;return(r,l=!0)=>{const u=i===void 0?0:H.clamp(r-i,0,.08);i=r,e.forEach((c,f)=>{const m=n[f],{body:h}=c,d=H.euclideanModulo(r+1.12-f*1.55,s)*a/m.getLength();if(h.visible=l&&d<1,!h.visible)return;h.position.copy(m.getPointAt(d));const p=m.getTangentAt(d);h.rotation.set(-Math.asin(p.y),Math.atan2(p.x,p.z),0,"YXZ"),c.drive(u,a/.62,0,!1)})}}const jt={bankHeight:Bl,clearRoad:Fl,obscuresBend(t,e,o){if(Math.hypot(t-oa.x,e-oa.z)<2+1.6*o)return!0;const n=et.z-1.43,a=(t-et.x)/(Lo(uo)-et.x),s=H.lerp(n,uo,a);return a>0&&t<Lo(e)-1.55&&Math.abs(e-s)<5.7*a+1.6*o},build(t,e){return Wl(t),Ul(t,e),jl(t)}};function Nl(t,e){const o=document.createElement("canvas");o.width=o.height=192;const n=o.getContext("2d");n.translate(96,80),n.shadowColor=t,n.shadowBlur=20,n.fillStyle="#16132eee",n.strokeStyle=t,n.lineWidth=5,n.lineJoin=n.lineCap="round",n.beginPath(),n.arc(0,0,56,0,Math.PI*2),n.fill(),n.stroke(),n.shadowBlur=10,n.lineWidth=8,n.stroke(new Path2D("M-17 76L0 89L17 76")),n.scale(3.5,3.5),n.translate(-12,-12),n.lineWidth=1.85,n.stroke(new Path2D(e));const a=new co(o);return a.colorSpace=yt,a}function es(t,{x:e,z:o}){return t.find(({spot:n})=>Math.hypot(e-n.x,o-n.z)<=n.radius)}function Gl(t,e,o,n){e.layers.enable(5);const s=new ie;s.visible=!1,t.add(s);const i=o.map(({spot:r,color:l,icon:u})=>{const c=new xs(new bs({map:Nl(l,u),depthWrite:!1,fog:!1}));return c.layers.set(5),c.renderOrder=5,c.position.set(r.x,r.y,r.z),s.add(c),c});return{hide(){s.visible=!1},update(r,l){const u=e.position;s.visible=!0,i.forEach((c,f)=>{const m=o[f],{spot:h}=m,g=Math.hypot(u.x-h.x,u.z-h.z),d=H.smoothstep(g,.4,1.1)*(1-H.smoothstep(g,11,17));if(c.visible=d>0,!c.visible)return;c.position.y=h.y+(n?0:.04*Math.sin(2.5*r+f)),c.material.opacity=d;const p=u.distanceTo(c.position);c.scale.setScalar(Math.min(1.18,p*(l===m?.15:.13)))})}}}const In="Play again",Us="Show again",Ln='<button type="button" data-action="leave" aria-keyshortcuts="Escape"><kbd>Esc</kbd> Leave</button>';function js(t){return`<button type="button" data-action="replay" aria-keyshortcuts="R"><kbd>R</kbd> ${t}</button>`}const ga=js(In)+Ln,Vl=js(Us)+Ln,Co=[1,-16],Nt=[[[[1,-17],[2,-17],[1,-18]],[[2,-17],[1,-17],[1,-18]],[[2,-16],[2,-17],[1,-18]]],[[[2,-19],[1,-19],[1,-21]],[[1,-20],[2,-21],[1,-21]],[[2,-19],[2,-21],[1,-21]]],[[[0,-22],[0,-21],[-1,-21],[-2,-21]],[[0,-21],[-1,-22],[-2,-22],[-2,-21]],[[0,-21],[-1,-21],[-2,-20],[-2,-21]]],[[[-3,-22],[-3,-21],[-3,-23],[-3,-24]],[[-3,-20],[-3,-22],[-3,-23],[-3,-24]],[[-3,-20],[-3,-21],[-3,-23],[-3,-24]]],[[[-2,-24],[-1,-25],[-1,-26],[-1,-28],[0,-28]],[[-2,-24],[-1,-26],[-1,-27],[-1,-28],[0,-28]],[[-2,-24],[-1,-25],[-1,-27],[-1,-28],[0,-28]]],[[[1,-28],[2,-28],[3,-28],[3,-27],[3,-26]],[[1,-28],[2,-28],[3,-27],[4,-27],[3,-26]],[[1,-28],[2,-28],[3,-28],[4,-27],[3,-26]]],[[[4,-27],[4,-25],[4,-24],[5,-23],[5,-21]],[[4,-27],[4,-26],[4,-25],[5,-23],[5,-21]],[[3,-24],[4,-25],[4,-24],[5,-23],[5,-21]]],[[[4,-20],[4,-19],[3,-18],[3,-20],[4,-21],[3,-22]],[[4,-20],[3,-20],[3,-19],[4,-19],[4,-21],[3,-22]],[[5,-19],[4,-19],[3,-19],[3,-20],[4,-21],[3,-22]]],[[[4,-21],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[3,-23],[2,-23],[2,-24],[2,-25],[2,-26],[1,-26],null],[[3,-23],[2,-24],[2,-25],[2,-24],[2,-23],[1,-23],null]]];function va(t){if(!t)return{x:2.9,z:-39.7};const[e,o]=t;return{x:(e+.5-Math.abs(o%2)*.5)*Tn,z:(o+.5)*zn}}function Ko(t){return t?.[0]===3&&t[1]===-23?{x:7.12,z:-36.75}:va(t)}function ts(t,e){return!e||Math.abs(e[1]-t[1])>1}function ql(t,e,o=Math.random){const n=Nt[t].filter(a=>a!==e);return n[Math.floor(o()*n.length)]}const xa=[{radius:.104,points:50},{radius:.287,points:25},{radius:.49,points:10}];function Ol(t,e){return xa.find(o=>Math.hypot(t,e)<=o.radius)?.points??0}const Ns=[[.72,1.67,0],[.28,2.81,.61]],ln=t=>Ns.reduce((e,[o,n,a])=>e+o*Math.sin(n*t+a),0),os=t=>Ns.reduce((e,[o,n,a])=>e-o*Math.cos(n*t+a)/n,0),Xl=1.12;function Hl(t){const e=Math.max(0,t)/Xl%2;return 1-Math.abs(e-1)}const Ro=.65,na=.07,Gs=t=>t<Ro-na?"low":t>Ro+na?"high":"level";function Zl(t,e){const o=.66-.29*t,n=.21*e*(1-.53*t),a=1.84*(t-Ro),s=4*(.51-.21*t);return{duration:o,sample(i,r,l,u){return i.copy(r).lerp(l,u),i.x+=n*u*u,i.y+=u*(a+s*(1-u)),i}}}const Jo=2.5,bn=8,ns=2,Yl=t=>Math.max(0,Math.ceil(t*bn-1e-8)),ba=[{at:2.9,type:"rock"},{at:5.15,type:"root"},{at:7.08,type:"log"},{at:8.95,type:"spire"},{at:10.6,type:"root",span:1.04},{at:13.36,type:"rock"},{at:14.75,type:"log"},{at:16.37,type:"root",span:1.54},{at:19.72,type:"spire"},{at:21.46,type:"log"},{at:23.04,type:"root",span:1.8},{at:26.38,type:"rock"},{at:28.24,type:"spire"}],Rn=29.78,Ql={log:76,rock:99,spire:215},cn=t=>Math.max(0,560*t*(1.12-t)),Vs=t=>500+Math.max(0,.45-t)*470,qs=(t,e,o)=>Math.max(0,t+o*(e-560*o)),Os=ba.flatMap(({at:t,type:e,span:o=0})=>{if(e==="spire")return[-.65,-.37,0,.32,.55].map(a=>{const s=a+.46,i=s<0?cn(.48+s):qs(cn(.48),Vs(.48),s);return{at:t+a,y:i+38}});const n=2+Math.round(o/.34);return Array.from({length:n+1},(a,s)=>{const i=-.34+(o+.68)*s/n;return{at:t+i,y:e==="root"?-99:cn(.56+i)+38}})});function as(){let t=0,e=0,o=-1,n=0,a=!1,s=0,i=0,r=0,l=null,u=0;const c=Os.map(f=>({...f,taken:!1}));return{pearls:c,get time(){return t},get height(){return e},get score(){return i},get boostAge(){return l===null?-1:o},get bubbles(){return Yl(this.breath)},get breath(){return 1-n/Jo},get pitch(){return o>=0?-.26*Math.cos(Math.PI*o/1.12):0},leap(){return o<0?(r=.2,!1):l!==null?!1:(l=e,u=Vs(o),o=0,!0)},tick(f,m){!m&&e>=0&&(a=!1),r>0&&o<0&&e>=-30&&!m&&(o=0,l=null,r=0),r-=f,o>=0?(o+=f,e=l===null?cn(o):qs(l,u,o),o>0&&e===0&&(o=-1)):m&&!a?e=Math.max(-147,e-430*f):e=Math.min(0,e+440*f),n=e<0?Math.min(Jo,n+f):0,n>=Jo-1e-9&&(n=Jo,a=!0),t+=f;for(const d of c)!d.taken&&Math.hypot((t-d.at)*360,e+42-d.y)<53&&(d.taken=!0,i++);const h=ba[s];if(!h)return t>=Rn?"finish":null;const g=h.at+(h.span??0)+.185;if(t>g)s++;else if(t>h.at-.185){if(h.type==="root"){if(e>-112)return a?"air":"root"}else if(e<Ql[h.type])return h.type}return null}}}const eo=H.smoothstep,ss='<svg aria-hidden="true" viewBox="0 0 18 24"><rect x="2" y="1" width="14" height="22" rx="7"/><path d="M9 6v4"/></svg> Click tiles <em></em>'+Vl,zt=.12,fn=36,is="<kbd>777</kbd> Auto play on · Press again to take over <em></em>"+Ln;function $l(t,e,o,n,{top:a,bottom:s,side:i}){let r=1/0,l=-1/0,u=1/0,c=-1/0;for(const S of e){const{x:M,z:w}=va(S),b=S?Tn/2:1.62,y=S?zn/2:1.62;r=Math.min(r,M-b),l=Math.max(l,M+b),u=Math.min(u,w-y),c=Math.max(c,w+y)}const f=Math.tan(fn*Math.PI/360),m=Math.tan(zt+Math.atan(f*(1-2*a))),h=Math.tan(zt+Math.atan(f*(2*s-1))),g=i?.365:.5,d=l-r+.74;u-=.47,c+=.33;const p=Math.max((c-u)/(m-h),d/(2*f*n*(i?.55:.92)*(Math.cos(zt)-Math.sin(zt)*h))),v=(c+u+p*(m+h))/2,x=p*Math.cos(zt)+(v-(c+u)/2)*Math.sin(zt);t.set((r+l)/2+(1-2*g)*x*f*n,o+p,v)}function Kl({camera:t,scene:e,maze:o,route:n,ui:a,sound:s,record:i,place:r,reduced:l}){const{actor:u,pose:c}=ji(Ni());Es(u);const f=n.terrace+.04,{tile:m,cat:h,well:g}=o.signal,d=new we(new ho(.48,32),new Fe({color:1052205,opacity:.53,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2;const p=new ie;p.add(u,d),p.traverse(F=>F.layers.enable(_o)),p.visible=!1,e.add(p);const v=new ws,x=new la(new re(0,1,0),-f),S=new re,M=new re;let w,b,y,_,A,T,D,P;const z=[];let I,E,W,G;const q=(F,U,Y=0)=>{m.value.z=0,g.value=0,F?m.value.set(...F,U,Y):g.value=U};let ae,ee,le,se=!1,Me=0,me=0,We=0;function Oe(){const{clientWidth:F,clientHeight:U}=a.host||{};le={w:F,h:U,aspect:t.aspect};const Y=a.trailLayout?.()??{top:.07,bottom:.24,side:!1};$l(S,ee,f,t.aspect,Y)}function he(F){t.position.copy(M).lerp(S,F),t.rotation.set(-Math.PI*.5+zt,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld()}function nt(F){const{x:U,z:Y}=Ko(F);p.position.set(U,f,Y),u.position.y=0,c(0)}function Ne(F=!1){D=w?Nt[w-1][0].at(-1):Co,F||(b=ql(w,b)),nt(D),y=0,T=-1,A=0,_="watch",z.length=0,ee=[D,...b],q(D,.15),a.hint(se?is:ss),a.badge("Smush Says",w+1+" / "+Nt.length,w/Nt.length),Te("Watch the floor"),Oe(),M.copy(!w||F?S:t.position),he(l?1:0)}function Te(F,U=-1){const Y=b.map((Z,te)=>'<i class="'+(te<y?"lit":U===te?"pulse":"")+'"></i>');a.caption("<small>"+F+'</small><div class="beats">'+Y.join("")+"</div>")}function Ye(){ae=t.layers.mask,t.layers.set(_o),t.fov=fn,o.overhead(1),se=!1,Me=0,me=0,u.rotation.y=Math.PI,p.visible=!0,w=0,P=0,s.loadVoice(),h.value.set(0,0,0,0),Ne()}function Ge(){_==="found"?Ye():!se&&["watch","repeat","step"].includes(_)&&Ne(!0)}function qe(F){const U=y?b[y-1]:D;if(!F){P++,A=0,_="miss",q(U,1,-1),s.miss(),a.caption('<span class="miss">Lost the sequence</span> · Watch again');return}I=Ko(U),E=Ko(b[y]),W=ts(U,b[y]),A=0,G=W?.47:.29,_="step",u.rotation.y=Math.atan2(E.x-I.x,E.z-I.z),q(b[y],.82,W?1:0),s.note(y)}function dt(F){if(F==="Digit7"||F==="Numpad7"){if(_==="found"||_==="reveal")return;Me=me>0?Me+1:1,me=.85,Me===3&&(Me=0,se=!se,We=.3,z.length=0,a.hint(se?is:ss));return}Me=0,F==="KeyR"&&Ge()}function $(F,U,Y){if(se||!Y||_!=="repeat"&&_!=="step")return;const Z=_==="step"?y+1+z.length:y;if(Z>=b.length)return;v.setFromCamera({x:F,y:U},t);const te=v.ray.intersectPlane(x,new re);if(!te||!o.onFloor(te.x,te.z))return;const[de,oe]=Er(te.x,te.z),ye=b[Z],Re=ye?de===ye[0]&&oe===ye[1]:Math.hypot(te.x-2.9,te.z+39.7)<1.65;_==="step"?z.push(Re):qe(Re)}function R(){const F=l?1:eo(A,.38,1.87);if(g.value=1.6*(1-F),p.visible=F<.09,t.fov=fn+(64-fn)*F,t.updateProjectionMatrix(),o.overhead(1-F),t.position.copy(S).lerp(new re(2.9,f+1.68,-39.7),F),t.quaternion.setFromEuler(new Qn(-Math.PI/2+zt,0,0,"YXZ")).slerp(new us().setFromEuler(new Qn(.31,-2.745,0,"YXZ")),F),A<1.77)return;_==="reveal"&&(_="found",i(1),s.meow(),a.badge("Smush Says",Nt.length+" / "+Nt.length,1),a.caption("<small>Smush</small>"+(P?"I knew you’d find me. Eventually.":"First try? Fine. You can pet me.")),a.hint(ga));const U=A-1.77,Y=Math.pow(Math.max(0,Math.cos((U-.39)*2.5)),75);h.value.set(eo(U,0,.41)+.075*Math.sin(U*3),1.15-2*eo(U,.13,.62),Y,U<1.48?Math.abs(Math.sin(U*10)):0)}function j(F){if(A+=F,me-=F,_==="found"||_==="reveal")return R();if((le.aspect!==t.aspect||le.w!==a.host?.clientWidth||le.h!==a.host?.clientHeight)&&(Oe(),he(1),M.copy(S)),_==="repeat"&&se){We-=F,We<=0&&qe(!0);return}if(_==="watch"){A-F<.63&&he(l?1:eo(A,0,.63));const U=Math.max(.65,.69-w*.033),Y=(A-.84)/U,Z=Math.floor(Y);if(Z<0)return;if(Z>=b.length){_="repeat",We=.35,q(D,.22),Te("Your turn · Click in order");return}Z!==T&&(T=Z,s.note(Z),Te("Watch the floor",Z));const te=Y-Z;q(b[Z],.86*(1-eo(te,.52,.95)),ts(Z?b[Z-1]:D,b[Z])?1:0)}else if(_==="step"){const U=Math.min(1,A/G),Y=eo(U,0,1);if(p.position.set(H.lerp(I.x,E.x,Y),f,H.lerp(I.z,E.z,Y)),u.position.y=Math.sin(U*Math.PI)*(W?.92:.1),c(Math.sin(U*Math.PI*(W?1:2)),W?.46*Math.sin(U*Math.PI):0),U<1)return;y++,y<b.length?(_="repeat",We=.08,Te("Keep going"),q(b[y-1],.23),z.length&&qe(z.shift())):(A=0,w++,_=w===Nt.length?"reveal":"saved",_==="reveal"?(se=!1,t.layers.mask=ae,a.clearTrailLayout?.(),s.win(),a.caption(),a.hint(Ln)):(s.note(6),a.caption("<b>✓</b> Saved")))}else(_==="saved"&&A>.54||_==="miss"&&A>.88)&&Ne()}return{start:Ye,key:dt,point:$,update:j,replay:Ge,replayLabel:()=>_==="found"?In:_==="reveal"||se?null:Us,prepare(F){const U=t.clone(),{x:Y,z:Z}=Ko(Co);U.layers.set(_o),U.position.set(Y,f+6,Z),U.rotation.set(-Math.PI/2,0,0);const te=F.passes[0],de=te.camera;te.camera=U,p.position.set(Y,f,Z),p.visible=!0;try{F.render()}finally{p.visible=!1,te.camera=de}},spot:{...va(Co),y:f+1.16,radius:1.95},idle:F=>q(Co,.18+.1*Math.sin(F*2)),stop(){t.layers.mask=ae,a.clearTrailLayout?.(),o.overhead(0),p.visible=!1,q(Co,0),h.value.set(0,0,0,0),_==="found"&&r(2.9,-39.7,-2.745,.31)}}}function Jl(t){if(!t)return;const e=t.createGain(),o=t.createGain();e.connect(t.destination),o.connect(t.destination),o.gain.value=.55;const n=dn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e),a=dn(t,new URL("/gs-not-so-tiny-game/assets/leaf-air-pop-D7W4M3qU.ogg",import.meta.url),o);return{dive(){n.stop(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(.08,t.currentTime),n.play(.12,1,{offset:.07})},pop(s){const i=2**((bn-1-s)/12);a.stop(),a.play(.08,i,{offset:.03,duration:.23})},surface(){e.gain.setTargetAtTime(0,t.currentTime,.035)},stop(){n.stop(),a.stop()}}}const rs=`
  varying vec2 screen;
  void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function ec(t,e,o){const n=Ce(472),a={value:0},s={value:0},i={value:0},r={value:new xe},l=V(t,new je(2,2),new ke({uniforms:{panorama:{value:e},span:r,time:s,scroll:i,twilight:a},depthWrite:!1,vertexShader:rs,fragmentShader:`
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
    }`}));l.frustumCulled=!1,l.renderOrder=-100;const u=Ts().children[0],c=V(t,new je(2,2),new ke({uniforms:{span:r},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),0,0,-3.65);c.frustumCulled=!1,c.renderOrder=-2;const f=[];for(const[h,g,d,p]of[[-18,2.47,9986715,.058],[-13,2.04,5455738,.11],[-8,1.53,1975885,.19]]){const v=new je(1,1);v.translate(0,.5,0);const x=new Fe({map:u.material.map,alphaTest:.24,color:8558014});x.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb=diffuseColor.rgb*.38+vec3(${new J(d).toArray().join(",")})*(1.-.38*vMapUv.y);`)},x.customProgramCacheKey=()=>String(d);const S=new ut(v,x,120),M=new Ft;for(let w=0;w<120;w++){const b=w*.28,_=g*(.75+.23*Math.sin(b*.9+h)+.13*Math.cos(b*1.7+h))*(.81+.32*n());M.scale.set(_*(.52+.23*n()),_,1),M.position.set(b+n()*.21,-.14,h+n()*.49),M.rotation.z=(n()-.5)*.15,M.updateMatrix(),S.setMatrixAt(w,M.matrix)}for(let w=-1;w<=1;w++){const b=w?S.clone():S;t.add(b),f.push({trees:b,offset:w*33.6,speed:p})}}const m=new ma({uniforms:{tDiffuse:{value:null},span:r,time:s,scroll:i},vertexShader:rs,fragmentShader:`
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
    }`});return Object.assign(m.uniforms,{span:r,time:s,scroll:i}),{water:m,update(h,g,d,p,v){a.value=H.smoothstep(v,3,Rn),r.value.set(d,p),s.value=h*(o?.4:1),i.value=g;for(const{trees:x,offset:S,speed:M}of f)x.position.x=S-g*M%33.6}}}const pt=(t,e=.78)=>pa(new Le({color:t,roughness:e,side:Ie}),t,!1,!0),Eo=pt("#737982"),po=pt("#88472f",.56),xo=pt("#6d9047"),hn=pt("#4b292a"),tc=pt("#D58B4F"),Et=pt("#74ac37"),wn=pt("#35723b"),Xs=pt("#ce80bb"),oc=pt("#1a7474"),ls=pt("#092938"),Hn=new Fe({color:new J(2.6,1.42,.32),side:Ie});function Ot(t,e,o,n=po){const a=new Ze(e),s=e.length*4,i=24,r=new $e(a,s,1,i,!1),l=r.attributes.position;for(let u=0;u<=s;u++){const c=u/s*(o.length-1),f=Math.min(o.length-2,Math.floor(c)),m=a.getPointAt(u/s),h=H.lerp(o[f],o[f+1],c-f);for(let g=0;g<=i;g++){const d=g*2*Math.PI/i,p=u*(i+1)+g,v=h*(1+.075*Math.sin(d*9+c*.93)+.046*Math.sin(d*3-c)),x=L().fromBufferAttribute(l,p).sub(m).multiplyScalar(v).add(m);l.setXYZ(p,x.x,x.y,x.z)}}r.computeVertexNormals(),V(t,r,n)}function Bt(t,e,o,n,a,s,i){const r=[],l=[];for(let u=0;u<12;u++){const c=u*2.4,f=a*(.52+.57*i()),m=f*.105,h=Math.cos(c)*a*.86;for(let g=0;g<=5;g++){const d=g/5,p=r.length/3,v=e+h*d**1.5,x=o+f*d-.58*Math.abs(h)*d*d,S=n+Math.sin(c)*a*d*.58,M=m*Math.sin(.07+d*3.07);if(r.push(v-M,x,S,v,x+.45*M,S+.57*M,v+M,x,S),g)for(let w=p;w<p+2;w++)l.push(w-3,w-2,w,w,w-2,w+1)}}V(t,wt(r,l),s)}function wa(t,e,o,n,a){Bt(t,e,o,n,.28,wn,a);for(let s=-1;s<=1;s++){const i=.3+.26*a(),r=s*.15;Pe(t,L(e,o,n),L(e+r,o+i,n),.011,.005,Et);for(let l=0;l<9;l++){const u=.047-.003*l,c=.53+l*.06;be(t,e+r*c+.026*Math.cos(l*2.7),o+c*i,n+.03*Math.sin(l*2.7),u,u*1.2,u,Xs,a)}}}function Hs(t,e){const o=.82+e()*.09;for(const a of[-1,1]){const s=a*.31,i=a<0?.22+e()*.11:.39+e()*.14,r=be(t,s,-1.48,-.18,.58,1.97,.62,Eo,e);r.rotation.set(-.06,e()*.65,.27*a),Mt(r,e(),e(),i*.8,e())}const n=be(t,.04,o-.78,.17,.63,.87,.61,Eo,e);Mt(n,e(),e(),.65,e()),n.rotation.set(-.08,.3,.23);for(let a=0;a<9;a++){const s=e()*.61-.41;be(t,s,o-.1+s*.41,.07+e()*.3,.17,.082,.24,xo,e)}Bt(t,-.17,o-.15,.16,.31,Et,e)}const nc=new Fe({color:new J(.46,2.7,2.25),side:Ie});function ac(t,e){Hs(t,e);const o=be(t,0,.7,-.16,.66,1.47,.67,Eo,e);Mt(o,e(),e(),.31,e()),o.rotation.set(-.04,.18,.07);const n=be(t,.45,.45,-.07,.47,.92,.6,Eo,e);Mt(n,e(),e(),.48,e()),n.rotation.set(.1,.32,-.19),Bt(t,.57,1.12,.14,.41,Et,e);for(let a=0;a<8;a++){const s=e()*.6-.4;be(t,s,1.97+.13*s,.03+e()*.17,.21,.1,.26,xo,e)}Bt(t,-.19,1.96,.11,.25,Et,e);for(const a of[.84,1.12]){const s=wt([-.25,0,0,0,.17,0,.25,0,0,.25,-.11,0,0,.05,0,-.25,-.11,0],[0,1,4,0,4,5,1,2,3,1,3,4]);V(t,s,nc,0,a,.89)}}function Zs(t,e){const o=.22+e()*.38;Ot(t,[L(1,10,0),L(1,5,0),L(o,3,0),L(-.12,1.54,0),L(.04,.7,0),L(.14,-.31,0)],[1.34,1,.55,.51,.45,.06]);for(const n of[-1,1]){Ot(t,[L(.04,1.48,.1),L(n*.36,.89,.21),L(n*.64,.48,.22),L(n*.58,-.02,.25),L(n*.3,-.4,.26)],[.32,.24,.136,.086,.012]),Ot(t,[L(.29,2.76,0),L(n*.72,3.25,0),L(n*1.24,3.94,.1),L(n*2.5,4.36,.08)],[.39,.3,.14,.018]);for(let a=0;a<4;a++){const s=n*(.4+e()*.48),i=1.01+.44*e(),r=new Ze([L(n*.22,i+.66,.33),L(s,i,.48),L(s+.08,i-.35,.46),L(s,i-.78,.44)]);V(t,new $e(r,18,.01,5,!1),wn);for(let l=1;l<=9;l++){const u=r.getPointAt(l/9);be(t,u.x+(l%2?.042:-.042),u.y-.044,u.z,.043,.099,.025,l%3?wn:Et,e).rotation.set(.12,0,l%2?.65:-.65)}}for(let a=0;a<15;a++){const s=lo(t,n*(1.14+e()*.7),3.83+.085*a,1.22+1.17*e(),.52+e()*.47,.4+e()*.43,.16,"#b1df72");s.rotation.x=.21+e()*.49,s.position.x=n*(.3+e()*.56)}}for(let n=0;n<8;n++){const a=n*.72;be(t,.57*Math.cos(a),1.04+.32*e(),.47*Math.sin(a),.28,.17,.16,xo,e)}wa(t,.23,1.21,.55,e)}function sc(t,e,o){for(const a of[0,o]){const s=new ie;Zs(s,e),s.scale.set(a===0?1:-1,.92+.14*e(),1),s.position.x=a,t.add(s)}const n=a=>Math.sin(a/o*Math.PI);for(const a of[-1,1]){const s=[],i=[];for(let r=0;r<=12;r++){const l=o*r/12,u=Math.sin(l*2.9)*a;s.push(L(l,.14+.62*(1-n(l))**3+.105*u,.06+a*.21*Math.cos(l*2.9))),i.push(.27+.11*Math.cos(l*1.9+a)**2)}Ot(t,s,i,a===1?po:hn)}for(let a=.43;a<o-.25;a+=.31+e()*.13){const s=.46+.53*(1-n(a))**3+.09*e();be(t,a,s,.12,.38,.15,.34,xo,e),e()<.22?wa(t,a,s+.07,.23,e):Bt(t,a,s+.07,.2,.18+e()*.33,Et,e);const i=e()-.5;Ot(t,[L(a,s,.22),L(a+i*.48,.18,.41),L(a+i*.76,-.04,.37),L(a+i,-.19-e()*.22,.29)],[.105,.091,.047,.006],po)}}function ic(t,e){const o=new ie;t.add(o),o.rotation.set(-.035,-.61,.18),Ot(o,[L(0,0,-1.63),L(-.04,.012,-.65),L(.024,.01,.3),L(0,0,.62)],[.59,.56,.555,.51]);for(let n=0;n<23;n++){const a=n*2.399,s=Math.cos(a),i=Math.sin(a);Ot(o,[L(s*.55,i*.55,-1.61),L(s*.53-.05,i*.52,-.43),L(s*.51+.06,i*.51,.37),L(s*.48,i*.48,.61)],[.045,.07,.049,.026],n%4?po:hn)}V(o,new ho(.53,48),hn,0,0,.623),V(o,new ho(.47,48),tc,0,0,.635);for(let n=0;n<7;n++){const a=V(o,new tt(.051+n*.059,.009,5,42),hn,.028,0,.642);a.scale.y=.87+e()*.19}Pe(o,L(0,.39,0),L(-.24,.78,.02),.13,.069,po);for(let n=0;n<9;n++)be(t,.11+e()*.64,.47,-.17,.23,.13,.29,xo,e);Bt(t,.26,.52,-.07,.21,Et,e)}function rc(t,e,o){const n=new ie;for(let s=0;s<54;s++){const i=s*.48,r=o===0?.02+.158*Math.sin(i*1.78)+.09*Math.cos(i*2.6):o===1?-2.87:-3.38,l=.27+.4*e();be(n,i,r-.36,e()*.45,.45+l,.4+l*.64,.49,o===2?ls:Eo,e),o===0?(be(n,i,r+.085,.42,l+.18,.18,.29,xo,e),s%4===0?wa(n,i,r+.17,.48,e):Bt(n,i,r+.22,.39,.13+e()*.36,s%2?Et:wn,e)):Bt(n,i,r+.08,.38,.34+e()*.55,o===1?oc:ls,e)}const a=t(n);if(!o)for(const s of a.children){const i=s.geometry.attributes.position;for(let r=0;r<i.count;r++)i.setY(r,Math.max(-.041,i.getY(r)))}return a}function lc(){const t=new ie;for(const o of[0,2.7])Pe(t,L(o,-3.7,0),L(o,3.1,0),.047,.039,po),V(t,new go(.11),Hn,o,3.1,0).scale.y=1.55;const e=new Ze([L(0,3,0),L(1.35,2.74,0),L(2.7,3,0)]);V(t,new $e(e,24,.012,6,!1),Hn);for(let o=0;o<9;o++){const n=e.getPointAt(o/9),a=e.getPointAt((o+1)/9);V(t,wt([...n.toArray(),...a.toArray(),n.x+.13,n.y-.37,.05],[0,1,2]),o%2?Xs:Hn)}return t}function cc(t,e){const o=[],n=[],a=[];for(const[c,f]of[[-.24,.008],[-.17,.065],[-.07,.079],[.08,.052],[.185,.018],[.28,.085]]){const m=o.length/3;for(let h=0;h<10;h++){const g=h*.2*Math.PI,d=Math.sin(g);if(o.push(c,d*f,Math.cos(g)*f*(c>.2?.12:.6)),a.push(...new J(1524327).lerp(new J(7256490),.53-d*.46).toArray()),m){const p=m+h,v=m+(h+1)%10;n.push(p-10,v-10,p,v-10,v,p)}}}const s=wt(o,n);s.setAttribute("color",new pe(a,3));const i=new Le({vertexColors:!0,roughness:.33,metalness:.38,side:Ie}),r=new ut(s,i,7),l=new Ft,u=Array.from({length:r.count},(c,f)=>[f*.38,e()*.43,e()*.37+.63]);return t.add(r),r.frustumCulled=!1,(c,f,m)=>{const h=m+5,g=m*.5+1-(c*.47+f*.57)%h;u.forEach(([d,p,v],x)=>{const S=f*2.2-x*.85;l.rotation.set(0,.41*Math.sin(5*S),.125*Math.cos(S)),l.scale.setScalar(v),l.position.set(g+d,-1.96+p+.105*Math.sin(S),-2.1-.11*x),l.updateMatrix(),r.setMatrixAt(x,l.matrix)}),r.instanceMatrix.needsUpdate=!0}}function fc(t,e){const o=Ce(817),n=[];for(const[r,l,u]of[[0,.32,-4.5],[1,.65,-3],[2,1.18,2.8]]){const c=rc(e,o,r);for(let f=-1;f<=1;f++){const m=f?c.clone():c;t.add(m),m.position.z=u,n.push({group:m,offset:f*25.92,rate:l})}}const a=ba.map(({type:r,at:l,span:u=0})=>{const c=new ie;return u?sc(c,o,u*3.6):{root:Zs,log:ic,rock:Hs,spire:ac}[r](c,o),{at:l,span:u,group:e(c)}}),s=e(lc());a.push({at:Rn,group:s});for(const{group:r}of a)t.add(r),r.position.z=-1.3;const i=cc(t,o);return(r,l,u,c,f)=>{i(r,f,c);for(const{group:m,offset:h,rate:g}of n)m.position.x=h-r*g%25.92;for(const{at:m,group:h,span:g=0}of a)h.position.x=l+m*u-r-(h===s?1.35:0),g&&(h.scale.x=u/3.6),h.visible=h.position.x<c/2+3&&h.position.x+g*u>-c/2-3,h.visible&&h!==s&&(h.position.y=.023*Math.sin(3.4*f+m))}}function hc(t){const e=Os.length,o=new je(1.14,1.14),n=new Gi(new Float32Array(e),1);o.setAttribute("fade",n);const a=new ke({transparent:!0,depthWrite:!1,blending:bt,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),s=new ut(o,a,e),i=new ot;s.frustumCulled=!1,t.add(s);const r=new Map;return(l,u,c,f,m)=>{l.time||r.clear(),a.uniforms.time.value=u;let h=0;for(const g of l.pearls){const d=c+(g.at-l.time)*f;if(Math.abs(d)>m/2+.8)continue;g.taken&&!r.has(g)&&r.set(g,u);const p=g.taken?.001+(u-r.get(g))*3.2:0;p>=1||(n.setX(h,p),s.setMatrixAt(h++,i.makeTranslation(d,g.y/100+.038*Math.sin(4*u+g.at),1)))}n.needsUpdate=s.instanceMatrix.needsUpdate=!0,s.count=h}}function uc(t,e){const o=Ce(209),n=224,a=new Ue,s=new ht(new Float32Array(n*3),3),i=new ht(new Float32Array(n),1);a.setAttribute("position",s),a.setAttribute("size",i);const r=new ke({transparent:!0,depthWrite:!1,blending:bt,vertexShader:`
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
      }`}),l=new Ao(a,r);l.frustumCulled=!1,t.add(l);const u=Array.from({length:158},()=>[o(),o(),o()]);let c=[];return{reset(){c=[]},splash(f=0){if(!e)for(let m=0;m<24;m++)c.push({height:f,x:o()*1.54-.77,vx:4.6*(o()-.68),vy:f?o()*1.5-.6:.75+o()*2.9,age:0})},update(f,m,h,g,d,p,v,x){let S=0;function M(w,b,y,_){S!==n&&(s.setXYZ(S,w,b,y),i.setX(S++,_*x))}for(const[w,b,y]of u){const _=H.euclideanModulo(w-m*(.1+.45*y)/h,1),A=p?(b+.29*f)%1*6-1:b*6.5-2.92+.18*Math.sin(w*49+f*1.1);M((_-.5)*h,A,p?1:-2,(A>0?10:6)*(.38+y)*(.82+.24*Math.sin(5*f+50*y)))}if(d<.01)for(let w=0;w<18;w++){const b=(w/18+f*1.67)%1,y=d<-.2?d+.24+b*.85+.12*Math.sin(w*31):.025+.137*Math.sin(Math.PI*b)*Math.cos(w*2.43);M(g-.62-1.87*b,y,1,(1-b)*10)}for(const w of c)w.age+=v,M(g+w.x+w.age*w.vx,w.height+w.age*(w.vy-4.5*w.age),1,14*(1-w.age));c=c.filter(w=>w.age<.81),s.needsUpdate=i.needsUpdate=!0,a.setDrawRange(0,S)}}}function pc({environment:t,panorama:e,bake:o,rider:n,reduced:a}){const s=new aa,i=new vs(-7,7,4.4,-3.6,.1,42);i.position.z=8,s.environment=t,s.environmentIntensity=.78;const r=ec(s,e,a),l=new gn(16765081,3.1),u=new gn(11987199,3.8);l.position.set(4,5,1),u.position.set(-2,3,-4),s.add(l,u,new Ms(16768508,4506863,1.03));const c=fc(s,o),f=hc(s),m=uc(s,a);let h=0;function g(d,p,v,x,S,M,w){if(!(M>0&&Number.isFinite(M)))return;const b=Math.max(9,8*M),y=b/M;(b!==h||i.top!==y*.55)&&(h=b,i.left=-b/2,i.right=b/2,i.top=y*.55,i.bottom=-y*.45,i.updateProjectionMatrix());const _=-.265*b,A=H.clamp(b*.26,3.1,4.2),T=d.time*A;r.update(p,T,b,y,d.time),c(T,_,A,b,p),f(d,p,_,A,b);const D=d.height/100,P=v==="lost",z=v==="finish",I=a?0:.036*Math.sin(4.9*p);n.root.position.set(_,D+.087+I,.05),n.root.rotation.z=a?0:P?-.36*Math.min(1,x*3):D>0?-d.pitch:I*1.5;const E=P?1:D>0?Math.abs(d.pitch)*3.65:D<-.1?.68:0;n.pose(p,E,a||P||z?-1:d.boostAge),m.update(p,T,b,_,D,z,S,w/y/85)}return{draw:g,mount(){s.add(n.root)},reset:m.reset,splash:m.splash,compile(d,p){return ys(d,i,s,{outputTarget:p})},render(d){const[p,v]=d.passes,x=p.scene,S=p.camera,{strength:M,threshold:w}=v;p.scene=s,p.camera=i,v.strength=.48,v.threshold=.83,d.insertPass(r.water,1);try{d.render()}finally{d.removePass(r.water),p.scene=x,p.camera=S,v.strength=M,v.threshold=w}}}}const dc=new ra({color:13107189,roughness:.08,metalness:.55,clearcoat:1}),Ys=new mo(1,12,9);function mc(t,e,o,n,a,s,i,r,l=Ys){const u=V(t,l,e,o,n,a);return u.scale.set(s,i,r),u}function gc(t){const n=L(0,1,0),a=new ie,s=new ie,i=[];a.name="Smush · river spider",a.rotation.y=-2.2,a.scale.setScalar(3.56);const{leg:r,stripe:l}=Vi(s,({hip:A,knee:T,ankle:D,tip:P})=>{const z=P.clone().applyAxisAngle(n,-2.2).multiplyScalar(3.0616),I=z.x/1.15,E=Gt(I,1).z-.07*I*I,W=.91*Math.tanh(1.25*(z.z-.07*I*I)/E),G=Gt(I,W).divideScalar(3.56).applyAxisAngle(n,2.2);D.copy(G).multiplyScalar(.88),D.y=G.y+.018,T.lerp(D,.11);const q=n.clone().cross(T).normalize();i.push({hip:A,knee:T,ankle:D,toe:G,hinge:q})}),u=t(s);a.add(u);function c(A,T){const D=new ut(A,T,8);return D.instanceMatrix.setUsage(Oi),a.add(D),D}const f=L(),m=new Ft;function h([A,T]){const D=new He(T,A,1,12).translate(0,.5,0),P=c(D,r);return(z,I,E)=>{f.subVectors(E,I),m.scale.y=f.length(),m.position.copy(I),m.quaternion.setFromUnitVectors(n,f.normalize()),m.updateMatrix(),P.setMatrixAt(z,m.matrix),z===7&&(P.instanceMatrix.needsUpdate=!0)}}const g=h(qo.upper),d=h(qo.lower),p=h(qo.foot),v=c(Ys,l),x=new ot,S=qo.knee,M=L(),w=L(),b=L(),y=L();function _(A,T,D){u.position.y=.017+.003*Math.sin(4*A)-.021*T,u.rotation.x=.035*Math.sin(A*3)-.14*T;for(const[P,{hip:z,knee:I,ankle:E,toe:W,hinge:G}]of i.entries())M.copy(z).applyQuaternion(u.quaternion).add(u.position),w.copy(I),w.y+=.004+.003*Math.sin(4*A+P*1.5)-.019*T,w.x*=1+.08*T,b.copy(E),y.copy(W),D&&Xi(M,w,b,y,G,D),g(P,M,w),d(P,w,b),p(P,b,y),v.setMatrixAt(P,x.makeScale(S,S,S).setPosition(w));v.instanceMatrix.needsUpdate=!0}return{spider:a,pose:_}}function Gt(t,e){const o=.79*Math.pow(Math.max(0,1-t*t),.8)*(1-.22*t),n=.15*t*t+.05*t**5+.1*e*e*(1-t*t);return L(1.15*t,n+.009*e*Math.sin(18*t),e*o+.07*t*t)}function vc(t){const e=new ie,o=[],n=[],a=[],s=new Le({color:12773233,roughness:.48}),i=new Le({vertexColors:!0,side:Ie,roughness:.61}),r=new J(1464103),l=new J(9030441);for(let f=0;f<=64;f++)for(let m=0;m<=24;m++){const h=f/32-1,g=m/12-1,d=f*25+m,p=Gt(h,g);o.push(...p.toArray());const v=.25+.25*Math.abs(g)+.23*h*h+.18*Math.sin(19*h-4*Math.abs(g)),x=1-.79*Math.exp(-4*p.x**2-6*p.z**2);a.push(...r.clone().lerp(l,v).multiplyScalar(x).toArray()),f&&m&&n.push(d-26,d-25,d,d-26,d,d-1)}const u=wt(o,n);u.setAttribute("color",new pe(a,3)),V(e,u,i);function c(f,m){const h=new Ze(f);V(e,new $e(h,f.length*2,m,5,!1),s)}c([L(-1.38,.26,-.015),L(-1.24,.153,.02),...Array.from({length:17},(f,m)=>Gt(m/8-1,0))],.018);for(const f of[-1,1]){c(Array.from({length:33},(m,h)=>Gt(h/16-1,f)),.009);for(let m=0;m<9;m++){const h=-.9+.194*m;c(Array.from({length:7},(g,d)=>Gt(h+.27*(1-h*.35)*(d/6)**1.4,f*d/6)),.005)}}for(const[f,m,h]of[[-.74,.34,.053],[-.66,.53,.026],[.56,.73,.04],[.63,.74,.019],[.76,-.64,.029]]){const g=Gt(f,m);mc(e,dc,g.x,g.y+h*.52,g.z,h,h*.76,h)}return t(e)}function xc(t){const e=new ie,o=new ie,{spider:n,pose:a}=gc(t),s=.29;n.position.y=-s,o.add(n),e.add(vc(t),o),e.rotation.x=.335;function i(r,l,u=-1){const{u:c,tuck:f,angle:m}=qi(u);o.position.y=s+.44*4*c*(1-c),o.rotation.z=m;const h=Math.max(0,1-Math.abs(u-.7)/.12);a(r,Math.max(l,.91*h),f)}return i(0,0),{root:e,pose:i}}function bc({scene:t,camera:e,canvas:o,panorama:n,bake:a,ui:s,sound:i,getAudio:r,record:l,reduced:u}){const c=xc(a),f=new ie;t.add(f),f.add(c.root),f.rotation.y=.65,f.scale.setScalar(.41);const m={x:-5.49,y:.67,z:5.38,radius:2.45};function h(z){f.position.set(m.x,-.18+Math.sin(z*2)*.024,m.z+.048*Math.cos(z*1.2)),f.rotation.z=Math.sin(z*1.9)*.06,c.pose(z,0)}h(0);const g="<span><kbd>Space</kbd> or <kbd>Click</kbd> Jump<span> · Tap again in midair</span></span> <em></em> <span>Hold <kbd>S</kbd> to dive</span> <em></em> <span><kbd>R</kbd> Restart</span> <span><kbd>Esc</kbd> Leave</span>";let d,p,v,x,S,M,w,b;function y(){d??=pc({environment:t.environment,panorama:n,bake:a,rider:c,reduced:u}),d.mount()}function _(){c.root.position.set(0,0,0),c.root.rotation.z=0,f.add(c.root),h(0)}function A(z){y();try{d.draw(as(),0,"ready",0,0,e.aspect,o.height),d.render(z)}finally{_()}}function T(){y(),p??=Jl(r()),p?.stop(),v=as(),x="ready",S=M=b=0,w=!1,s.hint(g),s.caption("<small>Collect the fireflies</small>Double jump over tall rocks. Dive under roots."),d.reset(),P(0,new Set)}function D(z){if(z==="KeyR")return T();x==="run"&&["KeyW","Space","ArrowUp"].includes(z)&&v.leap()&&(d.splash(v.height/100),i.tone(415,1040,.042,.28,0,"triangle"))}function P(z,I){if(S+=z,M+=z,x==="ready"&&S>1.26&&(x="run",s.caption(),i.note(2)),x==="run"){w=I.has("KeyS")||I.has("ArrowDown");const E=v.height,W=v.bubbles,G=v.tick(z,w);for(v.bubbles<W&&p?.pop(v.bubbles);b<v.score;)i.note(2+b%3),b++;E===0&&v.height>0&&i.tone(260,650,.043,.29,0,"triangle"),E<0!=v.height<0?(d.splash(),v.height<0?p?.dive():p?.surface()):E>0&&v.height===0&&(d.splash(),i.tone(170,440,.055,.21),i.tone(550,830,.024,.13,.065)),G&&(S=0,x=G==="finish"?"finish":"lost",d.splash(),x==="finish"?(i.win(),l(b,v.pearls.length),s.caption("<small>"+b+" / "+v.pearls.length+" fireflies</small>"+(b===v.pearls.length?"A perfect run!":"Made it downstream!"))):(p?.surface(),i.miss(),G==="air"?s.caption("Out of air! Dive a little later."):G==="root"?s.caption(w?"Dive a little earlier.":"Hold <kbd>S</kbd> until the last root passes."):G==="spire"?s.caption("Tap <kbd>Space</kbd> again in midair to clear the tall rock."):s.caption("Jump just before the "+(G==="rock"?"rocks.":"log."))),s.hint(ga))}s.air(x==="run"?v.bubbles:null),s.badge("Leaf of Faith","✦ "+b+" / "+v.pearls.length,v.time/Rn),d.draw(v,M,x,S,z,e.aspect,o.height)}return{idle:h,prepare:A,start:T,key:D,update:P,spot:m,replay:T,locksPointer:()=>x==="ready"||x==="run",replayLabel:()=>x==="lost"||x==="finish"?In:"Restart",compile(z,I){y();try{return d.compile(z,I)}finally{_()}},point(z,I,E){E&&((x==="finish"||x==="lost")&&S>.34?T():D("Space"))},render(z){d.render(z)},stop(){p?.stop(),_()}}}const cs="#100e21",wc={low:"#ffca70",level:"#79ffe1",high:"#ff8875"};function Mc(t,e,o,n){const a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("class","ag-dart-guide"),a.setAttribute("aria-hidden","true"),a.style.display="none",a.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="arc">
        <path stroke="${cs}" stroke-width="7" stroke-opacity=".83"/>
        <path stroke="#fffbed" stroke-width="4"/>
      </g>
      <g class="timing" stroke-dashoffset="-4">
        <circle pathLength="100" stroke="${cs}" stroke-width="6.5"/>
        <circle pathLength="100" stroke="currentColor" stroke-width="3"/>
      </g>
    </g>`,t.prepend(a);const s=a.querySelector(".timing"),i=a.querySelector(".arc"),r=new ot,l=new re;function u(c,f,m,h,g){const d=t.clientWidth,p=t.clientHeight,v=Math.max(.84,Math.min(1.36,Math.min(p,d*1.45)/680));r.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(e.matrixWorld);const x=()=>((1+l.x)*d*.5).toFixed(2),S=()=>((1-l.y)*p*.5).toFixed(2);a.style.display="block",l.copy(m).applyMatrix4(r),s.setAttribute("transform","translate("+x()+" "+S()+") scale("+v+")"),s.style.display=g?"":"none",i.style.opacity=g?"1":".72";const M=Gs(h);a.style.color=wc[M],s.setAttribute("stroke-dasharray",M==="level"?"none":"17 8");const w=23+(n?0:38*Math.abs(h-Ro));for(const y of s.children)y.setAttribute("r",w);let b="";for(let y=0;y<=24;y++)f.sample(l,m,c,y/36).applyMatrix4(r),b+=(y?"L":"M")+x()+" "+S();i.setAttribute("stroke-dasharray",".1 "+15*v);for(const y of i.children)y.setAttribute("d",b)}return{show:u,hide(){a.style.display="none"}}}const Do=2.46,Qs=.118,Zn=Qs+.002,ao=-17.4,Xt=-1.62,to=2.65,ft=1.56,fs=1.62,un=100,hs=(t,e)=>t<-13.25&&t>-19.15&&Math.abs(e-Xt)<2.18,yc=(t,e)=>Math.hypot(t-ao+.56,e-Xt+1.4)<.63||Math.abs(t-ao-.05)<.37&&e>Xt-1.97&&e<Xt+1.47,pn=["#88ffe4","#ffae75","#ff90c4"],Yn="<span><kbd>Mouse</kbd> or <kbd>WASD</kbd> Aim</span> <em></em> <span>Hold <kbd>Click</kbd> or <kbd>Space</kbd> · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>",Sc='<span><i class="ag-level"></i> Level power</span> <em></em> <span>Power cycles · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>';function $s(t,e){const o=document.createElement("canvas");o.width=t,o.height=e;const n=new co(o);return n.colorSpace=yt,n.anisotropy=8,{ctx:o.getContext("2d"),material:new Fe({map:n})}}function kc(){const{ctx:t,material:e}=$s(1024,1024);t.translate(512,512),t.scale(1e3,1e3),t.fillStyle="#182839",t.fillRect(-.512,-.512,1.024,1.024);const o=[["#ff5642","#e23e35"],["#1f827c","#295c5e"],["#f7b369","#933e38"]],n=(i,r,l)=>{t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.strokeStyle=r,t.lineWidth=l,t.stroke()},a=Math.PI/10;for(let i=2;i>=0;i--){const r=xa[i].radius;for(let l=0;l<20;l++)t.rotate(a),t.beginPath(),t.moveTo(0,0),t.arc(0,0,r,-a/2,a/2),t.fillStyle=o[i][l%2],t.fill();n(r,"#1b1b28",.015),n(r,"#ffdb89",.004)}const s=Ce(765);for(let i=0;i<18e3;i++){const r=Math.sqrt(s())*.486,l=s()*Math.PI*2;t.fillStyle=i%2?"#fff7be2d":"#32181740",t.fillRect(r*Math.cos(l),r*Math.sin(l),.0015,.0035)}for(let i=0;i<10;i++)t.rotate(2*a),t.fillStyle="#ffe4aa",t.fillRect(-.004,-.46,.008,.034),t.fillStyle="#202339",t.fillRect(-.004,-.245,.008,.029);return t.fillStyle="#172030",t.beginPath(),t.arc(0,0,.039,0,2*Math.PI),t.fill(),n(.039,"#ffe5a4",.005),e}function Pc(t,e,o,n,a,s){const i=_s(174,4.2);i.position.set(1.4,-.17,-.56),t.add(i);const r=(h,g,d)=>{const p=new Ze(h),v=h.length*5,x=new $e(p,v,1,10,!1),S=x.attributes.position;for(let M=0;M<=v;M++){const w=M/v,b=p.getPointAt(w),y=H.lerp(g,d,w)*(1+.05*Math.sin(w*22));for(let _=M*11;_<(M+1)*11;_++){const A=L().fromBufferAttribute(S,_).lerp(b,1-y);S.setXYZ(_,A.x,A.y,A.z)}}return x.computeVertexNormals(),V(t,x,e),p},l=r([L(1.43,2.1,-.47),L(.79,2.47,-.24),L(.33,2.63,.03),L(-.05,2.65,.08),L(-.61,2.62,.09),L(-1.22,2.68,.06),L(-1.85,2.87,-.29)],.203,.032),u=r([L(-.69,2.63,.09),L(-1.12,2.8,.18),L(-1.95,2.76,.56)],.082,.021),c=Ce(108);for(let h=0;h<24;h++){const g=(h%3?l:u).getPointAt(.69+.31*c()),d=lo(t,-.58-c()*2.7,0,.58+.75*c(),.25+.12*c(),.33+.48*c(),.11,"#b4eea6");d.position.copy(g),d.rotation.z=c()-.5}for(let h=0;h<10;h++)lo(t,h*.65,0,1.28,.37,.42,.09,"#abd694").position.set(1.4,2.93+c()*.12,-.5);for(let h=-2;h<=2;h++){const g=V(t,new tt(.138,.014,6,28),o,h*.026,2.65,.08);g.rotation.y=Math.PI/2,g.rotation.z=h*.028}Pe(t,L(0,2.56,.08),L(0,Do,.08),.021,.021,o),V(t,new tt(.044,.012,8,24),a,0,Do,.08);const f=new Ze([L(-1.4,2.72,.07),L(-.71,2.43,.13),L(0,2.53,.22),L(.8,2.28,.09),L(1.47,2.44,-.2)]);V(t,new $e(f,42,.007,5,!1),X("#4e2527"));for(let h=1;h<17;h++){const g=f.getPointAt(h/17);s(g.x,g.y-.028,g.z,.023,.046,.024,e),V(t,new mo(.026,10,8),n,g.x,g.y-.058,g.z).scale.y=1.38}const m=-1.24;Pe(t,L(m,2.67,.06),L(m,1.86,.06),.008,.008,a);for(const h of[-.17,.17])s(m,1.62+h,.06,.238,.05,.238,e);s(m,1.62,.06,.157,.315,.157,n);for(const h of[-.082,.082])s(m+h,1.62,.146,.017,.32,.018,e);V(t,new ia(.19,.128,4),a,m,1.88,.06).rotation.y=Math.PI/4}function Cc(t,e){const o=["#ff8851","#ffe6a4"].map((i,r)=>{const l=V(t,new je(1,1,2,16),X(i),-1.24,2.29-r*.065,.08);return l.frustumCulled=!1,l.geometry}),n=Ce(477),a=new go(1),s=Array.from({length:e?7:23},(i,r)=>{const l=V(t,a,X(["#ffb259","#97d7a2","#ffd384"][r%3],!0));return l.scale.set(.014+n()*.018,.007+n()*.006,.003),l.castShadow=!1,l.receiveShadow=!1,{m:l,x:n()*6-3,phase:n()*7,speed:.32+n()*.48,z:-.27-n()*2.8}});return(i,r)=>{for(const[l,u]of o.entries()){const c=u.attributes.position;let f=0,m=0;for(let h=0;h<=16;h++){const g=h/16,d=1.61*ln(i-g*.32)+.24*g*Math.sin(8*g-8*i+l)+.1-l*.24,p=Math.sin(d),v=Math.cos(d);h&&(f+=p*(.034-l*.008),m-=v*(.034-l*.008));for(let x=0;x<3;x++){const S=(x-1)*(.034-l*.01),M=h===16&&x===1?.053:0;c.setXYZ(h*3+x,f+S*v-M*p,m+S*p+M*v,.016*Math.sin(g*9-i*5))}}c.needsUpdate=!0,u.computeVertexNormals()}for(const{m:l,x:u,phase:c,speed:f,z:m}of s){const h=(i*f+c)%3.6;l.position.set(u+1.65*(os(i)-os(i-h/f)),3.23-h+.11*Math.sin(c+i*4),m),l.rotation.set(c+2.2*i,Math.sin(i*2+c),c+2*i+.5*r)}}}function Tc(t,e){const o=new ie,n=X("#88472f"),a=X("#b67441"),s=X("#ecad54"),i=X("#ffd28a",!0).clone();i.color.setRGB(4.1,2.1,.67);const r=(d,p,v,x,S,M,w)=>V(o,new Ve(x,S,M,2,.014),w,d,p,v),l=X("#d7a969");Pc(o,n,l,i,s,r);const u=new ie;for(const d of[-1,1]){const p=L(d*.26,2.098,-.04);Pe(u,L(0,Do,-.04),p,.014,.014,l),V(u,new tt(.032,.01,8,20),s,...p.toArray())}V(u,new He(.595,.61,.17,80),X("#252335"),0,ft,-.092).rotation.x=Math.PI/2;for(const d of[.513,.578])V(u,new tt(d,.012,6,90),s,0,ft,-.001);for(let d=0;d<20;d++){const p=Math.PI*d/10;V(u,new go(.014),d%5?s:i,.548*Math.sin(p),ft+.548*Math.cos(p),.004)}r(1.37,ft,-.084,.89,1.15,.125,a);for(let d=0;d<4;d++)r(0,.085,2.35+d*.16,1.36,.15,.155,d%2?a:n);r(0,.162,2.39,1.32,.009,.029,i),t.add(e(o));const c=new ie,f=e(u);c.position.set(0,Do,Qs),f.position.y=-Do,t.add(c),c.add(f),V(f,new ho(.512,96),kc(),0,ft,.002);const m=$s(512,660);V(t,new je(.82,1.08),m.material,1.37,ft,-.018);const h=new To("#ffaf51",3.8,4.8,1.7);return h.position.set(.28,2.09,.85),t.add(h),{draw:d=>{const p=m.ctx;p.fillStyle="#152738",p.fillRect(0,0,512,660),p.textAlign="center",p.font='bold 41px "Space Grotesk",sans-serif',p.fillStyle="#ffdf99",p.fillText("BLAME THE WIND",256,83,426),p.fillRect(43,112,426,4);for(const[v,{points:x}]of xa.entries()){const S=119+v*137;p.fillStyle=["#ff6850","#4eb6a5","#f4b669"][v],p.beginPath(),p.arc(S,189,46,0,7),p.fill(),p.fillStyle="#15192b",p.fillText(x,S,203)}p.font='bold 34px "IBM Plex Mono",monospace';for(let v=0;v<3;v++){const x=310+61*v;p.fillStyle=pn[v],p.fillText("0"+(v+1),92,x),p.fillStyle="#9d9daf",p.fillText("··········",246,x),p.fillStyle="#fff3d6",p.fillText(d[v]??"–",416,x)}p.fillStyle="#ffdf99",p.fillRect(43,476,426,4),p.font='bold 67px "Space Grotesk",sans-serif',p.fillText(d.reduce((v,x)=>v+x,0)+" pts",256,578),p.font='bold 27px "IBM Plex Mono",monospace',p.fillText("TARGET  "+un,256,625),m.material.map.needsUpdate=!0},pivot:c,disk:f}}function zc(t){const e=new ie,o=new Le({color:"#ffc681",metalness:.49,roughness:.31});Pe(e,L(0,0,0),L(0,0,.26),.005,.011,o),Pe(e,L(0,0,.044),L(0,0,.109),.016,.014,X("#1e213a")),Pe(e,L(0,0,.06),L(0,0,.088),.017,.016,X(t,!0));const n=new Ht;n.moveTo(0,.15),n.lineTo(.033,.214),n.lineTo(.031,.247),n.lineTo(0,.264),n.closePath();const a=new mn(n);a.rotateX(Math.PI/2);for(let s=0;s<4;s++){const i=V(e,a,X(t,s%2===1));i.rotation.z=s*Math.PI/2}return e.visible=!1,e}function _c({scene:t,camera:e,ui:o,height:n,sound:a,record:s,reduced:i,bake:r}){const l=new ie;t.add(l),l.position.set(ao,n(ao+to,Xt),Xt),l.rotation.y=Math.PI/2;const{draw:u,pivot:c,disk:f}=Tc(l,r);u([]);const m=pn.map(zc);l.add(...m);const h=L(),g=Mc(o.host,l,e,i),d=V(l,new Hi(.94,1,52),new Fe({transparent:!0,depthWrite:!1}));d.visible=!1;const p=new ut(new mo(1,6,4),new Fe({transparent:!0,opacity:.8,depthWrite:!1,blending:bt}),12),v=new Ft;p.visible=!1,p.frustumCulled=!1,l.add(p);const x=new xe,S=L(),M=new ws,w=new la(L(1,0,0),-ao-Zn),b=L(),y=L(0,0,1),_=L(),A=Cc(l,i);let T,D=0,P,z,I,E,W,G,q;const ae=$=>i?.72*$:$;function ee($){c.rotation.z=(i?.115:.25)*ln(ae($)-.25)}function le($){ee($);const R=ae($),j=ln(R);return A(R,j),j}function se(){G=.17+.11*H.smoothstep(e.aspect,1.34,1.58),e.position.copy(l.localToWorld(L(G,fs,to))),e.rotation.set(0,Math.PI/2,0,"YXZ"),e.fov=Math.max(52,2*Math.atan(1.72/(to*e.aspect))*180/Math.PI),q=(to-Zn)*Math.tan(H.degToRad(e.fov/2)),e.updateProjectionMatrix(),e.updateMatrixWorld()}function Me(){se(),T=[],I=0,z=0,P="aim",E=null,u(T),x.set(-.24,.19),d.visible=!1,m.forEach($=>{l.add($),$.visible=!1}),me(),o.hint(Yn),o.caption("Time the swing · Score <b>"+un+"</b> in three throws"),o.badge("Blame the Wind","0 pts")}function me($=ln(ae(D))){const R=q*e.aspect,j=fs-ft;x.x=H.clamp(x.x,G-R,G+R),x.y=H.clamp(x.y,j-q,j+q),h.set(x.x,ft+x.y,Zn);const F=P==="charge"?Hl(z):0;he(F),b.copy(m[T.length].position),W=Zl(F,$),g.show(h,W,b,F,P==="charge"),o.throwMeter(F,$)}function We($,R,j,F){if(P!=="aim"&&P!=="charge")return;M.setFromCamera({x:$,y:R},e);const U=M.ray.intersectPlane(w,L());U&&(l.worldToLocal(U),x.set(U.x,U.y-ft),j&&P==="aim"?nt(F):me())}function Oe($,R){P!=="aim"&&P!=="charge"||(x.x+=$*q*e.aspect,x.y+=R*q,me())}function he($){const R=m[T.length];R.visible=!0;const j=1.8+.22*$,F=to-j;R.position.set(G+F*(.37+.045*$+.025*x.x),1.62-F*(.31-.018*x.y),j),R.rotation.set(.18+.04*$,.18-.15*x.x,.28+.52*$)}function nt($){P==="aim"&&(P="charge",E=$,z=0,o.caption(),o.hint(Sc),me())}function Ne($){if(P==="end"&&$==="KeyR")return Me();$==="Space"&&nt($)}function Te($){P!=="charge"||$!==void 0&&$!==E||(E=null,P="aim",z=0,o.hint(Yn),me())}function Ye($){P!=="charge"||$!==E||(S.copy(h),P="flight",E=null,z=0,g.hide(),o.hint(Yn),p.material.color.set(pn[T.length]).multiplyScalar(2.4),a.tone(570,140,.024,.18,0,"triangle"))}function Ge($){const R=Math.min(.31,$);if(p.visible=!i&&$>.13,!!p.visible){for(let j=0;j<p.count;j++){const F=j/p.count;W.sample(v.position,b,S,$-.13-F*(R-.13)),v.scale.setScalar(.011*(1-F)*Math.min(1,($-.13)*6)),v.updateMatrix(),p.setMatrixAt(j,v.matrix)}p.instanceMatrix.needsUpdate=!0}}function qe($){p.visible=!1,ee(D-(z-W.duration));const R=f.worldToLocal(l.localToWorld($.position.clone())),j=R.y-ft,F=Ol(R.x,j);Math.hypot(R.x,j)<=.602?(f.attach($),f.add(d),d.position.copy(R),d.position.z=.02):($.visible=!1,l.add(d),d.position.copy($.position)),ee(D),T.push(F),I+=F,u(T),a.tone(218,54,.12,.18,0,"triangle"),F&&(a.tone(1180,262,.037,.071),a.note(F===50?6:F===25?4:2)),d.material.color.set(pn[T.length-1]),d.scale.setScalar(.035),d.material.opacity=1,d.visible=!0;const U=j<-.46?"Short · Hold longer":j>.46?"High · Release sooner":"Just outside!";o.caption(F===50?"Bullseye! <b>+50</b>":F?"<b>+"+F+"</b>":U),o.badge("Blame the Wind",I+" pts",Math.min(1,I/un)),P="hit",z=0}function dt($,R){D+=$,z+=$,se();const j=le(D);if(a.wind(j),P==="aim"||P==="charge"){const F=(U,Y,Z,te)=>Number(R.has(U)||R.has(Y))-Number(R.has(Z)||R.has(te));x.x+=F("KeyD","ArrowRight","KeyA","ArrowLeft")*$*.76,x.y+=F("KeyW","ArrowUp","KeyS","ArrowDown")*$*.76,me(j),z>2.2&&o.caption()}else if(P==="flight"){const F=m[T.length],U=Math.min(1,z/W.duration);W.sample(F.position,b,S,U),W.sample(_,b,S,U-.01).sub(F.position).normalize(),F.quaternion.setFromUnitVectors(y,_),F.rotateZ(.8+U*2.4),U===1?qe(F):Ge(U)}else if(P==="hit"){if(d.scale.setScalar(.035+.27*z),d.material.opacity=Math.max(0,1-2.25*z),z<.78)return;if(d.visible=!1,z=0,T.length<3){P="aim",o.caption(),me(j);return}P="end",s(I);const F=I>=un;F?a.win():a.miss(),o.caption("<small>"+I+" points</small>"+(I===150?"Three bullseyes!":F?"Target reached!":"Give it another throw?")),o.hint(ga)}}return{start:Me,point:We,aimBy:Oe,press:nt,key:Ne,update:dt,release:Ye,cancel:Te,replay:Me,locksPointer:()=>P!=="end",replayLabel:()=>P==="end"?In:null,idle($){D=$,le($)},spot:{x:ao+to,y:l.position.y+1.13,z:Xt,radius:1.65},stop(){g.hide(),p.visible=d.visible=!1,(P==="aim"||P==="charge"||P==="flight")&&(m[T.length].visible=!1),E=null}}}const Dc="/gs-not-so-tiny-game/assets/smush-meow-quick-D1wE7Ebz.mp3",en=[293.66,369.99,440,554.37,659.25,739.99,880];function Ac(t){let e,o,n;function a(r){const l=t();if(l?.state!=="running")return;if(!n){let x=function(S){const M=l.createBiquadFilter(),w=l.createGain();return M.type="bandpass",M.Q.value=S,w.gain.value=0,p.connect(M).connect(w).connect(v),{filter:M,gain:w}};const g=l.createBuffer(1,l.sampleRate*4,l.sampleRate),d=g.getChannelData(0);for(let S=0;S<d.length;S++)d[S]=Math.random()*2-1;const p=l.createBufferSource(),v=l.createStereoPanner();p.buffer=g,p.loop=!0,v.connect(l.destination),n={source:p,pan:v,rush:x(.82),leaves:x(1.16)},p.start()}const{rush:u,leaves:c,pan:f}=n,m=l.currentTime,h=Math.abs(r);f.pan.setTargetAtTime(.54*r,m,.12),u.filter.frequency.setTargetAtTime(195+365*h,m,.13),u.gain.gain.setTargetAtTime(.023+.125*h,m,.105),c.filter.frequency.setTargetAtTime(1500+1360*h,m,.09),c.gain.gain.setTargetAtTime(.002+.025*h*h,m,.075)}function s(r,l=r,u=.036,c=.3,f=0,m="sine"){const h=t();if(h?.state!=="running")return;const g=h.currentTime+f,d=h.createOscillator(),p=h.createGain();d.type=m,d.frequency.setValueAtTime(r,g),d.frequency.exponentialRampToValueAtTime(l,g+c*.68),p.gain.setValueAtTime(1e-4,g),p.gain.exponentialRampToValueAtTime(u,g+.009),p.gain.exponentialRampToValueAtTime(1e-4,g+c),d.connect(p).connect(h.destination),d.start(g),d.stop(g+c+.01)}function i(r=0){const l=en[r%en.length];s(l,l,.052,.57),s(2.003*l,l*2,.014,.31)}return{note:i,tone:s,wind:a,win(){[0,2,3,6].forEach((r,l)=>s(en[r],en[r],.04,.7,l*.085))},miss(){s(246,130,.044,.34,0,"triangle"),s(196,98,.04,.38,.1)},loadVoice(){const r=t();r&&!o&&fetch(Dc).then(l=>l.arrayBuffer()).then(l=>r.decodeAudioData(l)).then(l=>o=l).catch(()=>{})},meow(){const r=t();if(!r||!o)return i(5);e=r.createBufferSource(),e.buffer=o,e.connect(r.destination),e.start()},stop(){if(e?.stop(),e=null,!n)return;const{rush:r,leaves:l,source:u}=n,c=u.context.currentTime;for(const f of[r,l])f.gain.gain.setTargetAtTime(0,c,.035);u.stop(c+.18),n=null}}}function Ic(t){const e=document.createElement("section");e.className="after-games",e.hidden=!0,e.innerHTML=`
    <div class="ag-badge" hidden><strong></strong><span></span><div><i></i></div></div>
    <div class="ag-air" role="meter" aria-label="Air" aria-valuemin="0" aria-valuemax="${bn}" hidden>
      Air ${'<i aria-hidden="true"></i>'.repeat(bn)}
    </div>
    <div class="ag-caption" aria-live="polite"></div>
    <div class="ag-throw" hidden>
      <label>Power <span><i></i><b></b></span></label>
      <label>Wind <span><i></i></span></label>
    </div>
    <div class="ag-hint" aria-live="polite"></div>`,t.after(e);const o=h=>e.querySelector(h);function n(h,g){h.lastContent!==g&&(h.innerHTML=g,h.lastContent=g)}const a=o(".ag-badge"),s=o("strong"),i=o("span"),r=o("i"),l=o(".ag-air"),u=l.querySelectorAll("i");u.forEach((h,g)=>h.style.setProperty("--delay",g*24+"ms"));const c=o(".ag-throw");c.style.setProperty("--level",Ro*100+"%"),c.style.setProperty("--band",na*200+"%");const f=o(".ag-throw i"),m=o(".ag-throw label:last-child i");return{activity(h){const g=document.getElementById("pause-game");g.querySelector("kbd").hidden=!!h,g.title=h?"Pause":"Pause (Esc)",h?(e.dataset.game=h.id,g.removeAttribute("aria-keyshortcuts")):(delete e.dataset.game,g.setAttribute("aria-keyshortcuts","Escape"))},host:e,air(h){l.hidden=h==null,!(l.hidden||l.getAttribute("aria-valuenow")===String(h))&&(l.setAttribute("aria-valuenow",h),l.dataset.state=h<ns?"low":h===ns?"reserve":"full",u.forEach((g,d)=>g.classList.toggle("spent",d>=h)))},throwMeter(h,g){c.hidden=!1;const d=Gs(h);c.dataset.band!==d&&(c.dataset.band=d),f.style.transform="scaleX("+h+")",m.style.width=Math.abs(g)*45+"%",m.style.transform=g<0?"scaleX(-1)":""},trailLayout(){const h=e.clientWidth,g=e.clientHeight,d=h>=1080&&h>1.55*g;if(e.classList.toggle("trail-side",d),d)return{side:d,top:.022,bottom:.022};const p=Math.max(g-o(".ag-caption").offsetTop+8,150);return{side:d,top:Math.min(.19,(a.offsetTop+a.offsetHeight+5)/g),bottom:Math.min(.44,p/g)}},clearTrailLayout(){e.classList.remove("trail-side")},badge(h,g="",d=0){a.hidden=!h,n(s,h),n(i,g),r.parentElement.hidden=!d,r.style.transform="scaleX("+d+")"},hint(h=""){n(o(".ag-hint"),h)},caption(h=""){n(o(".ag-caption"),h)},reset(){l.hidden=c.hidden=!0,this.badge(""),this.caption(),this.hint()}}}function Lc({scene:t,camera:e,crossing:o,canvas:n,panorama:a,maze:s,route:i,height:r,getAudio:l,reduced:u,place:c,bake:f,orient:m,captureLookPointer:h}){const g=Ic(n),d=Ac(l),p={scene:t,camera:e,canvas:n,panorama:a,ui:g,sound:d,getAudio:l,maze:s,route:i,height:r,reduced:u,record:_,place:c,bake:f},v=[{...bc(p),id:"leaf",title:"Leaf of Faith",color:"#8fffe0",icon:"M3 21Q15 14 19 5M6 18C0 6 14 7 21 2C23 17 14 23 6 18Z M12 14L11 10M12 14L17 14"},{..._c(p),id:"darts",title:"Blame the Wind",color:"#ffd184",icon:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L21 3M17 7V4l3-2v3h3l-3 3Z"},{...Kl(p),id:"maze",title:"Smush Says",color:"#c4b0ff",icon:"M3 6L8 8L12 6L16 8L21 6L20 18L12 22L4 18Z M6 12L10 14M14 14L18 12M11 17H13"}],x=Gl(t,e,v,u);let S=null,M,w,b=0;const y=()=>!!S?.locksPointer?.();function _(D,P){S.best=Math.max(S.best??0,D),S.result=S.id==="maze"?"Smush found":"Best ✦ "+S.best+(P?" / "+P:" pts")}function A(D){!D||S||(S=D,M=void 0,x.hide(),n.focus({preventScroll:!0}),w=e.position.clone(),g.reset(),g.host.hidden=!1,g.activity(D),S.start(),y()?h():document.pointerLockElement===n&&document.exitPointerLock())}function T(){return S?(e.position.copy(w),e.near=.055,e.fov=64,e.updateProjectionMatrix(),S.stop(),d.stop(),S=null,m(),g.reset(),g.activity(null),n.focus({preventScroll:!0}),!0):!1}return g.host.querySelector(".ag-hint").onclick=D=>{const P=D.target.closest("button")?.dataset.action;P==="replay"&&S&&(S.replay?.(),n.focus({preventScroll:!0}),y()&&h()),P==="leave"&&T()},{compile(D,P){return Promise.all(v.map(z=>z.compile?.(D,P)))},prepare(D){const P=D.renderToScreen;D.renderToScreen=!1;try{for(const z of v)z.prepare?.(D)}finally{D.renderToScreen=P}},preview(D){A(v.find(P=>P.id===D))},get active(){return!!S},get locksPointer(){return y()},get activity(){return S&&{id:S.id,title:S.title,replayLabel:S.replayLabel()}},renderRiver(D){return S?.id!=="leaf"?!1:(S.render(D),!0)},leave:T,key(D){if(S){const P=D==="KeyR"&&S.replayLabel();S.key(D),P&&y()&&h()}else D==="KeyF"&&!o.active&&(o.board()?(M=void 0,g.hint(),x.hide()):A(es(v,e.position)))},point(D,P){if(S?.aimBy&&document.pointerLockElement===n){P&&S.press(D.pointerId);return}const z=n.getBoundingClientRect();S?.point?.((D.clientX-z.left)*2/z.width-1,1-(D.clientY-z.top)*2/z.height,P,D.pointerId)},aimBy(D,P){S?.aimBy?.(D*2/n.clientWidth,-P*2/n.clientHeight)},release(D){S?.release?.(D)},cancel(D){S?.cancel?.(D)},update(D,P){S.update(D,P)},explore(D){b+=D,g.host.hidden=!1;for(const E of v)E.idle(b);const P=es(v,e.position);x.update(b,P);const z=P||o.prompt();if(M===z)return;if(M=z,!M){g.hint();return}if(typeof M=="string"){g.hint("<kbd>F</kbd> "+M);return}const I=M.result?"<em></em><small>"+M.result+"</small>":"";g.hint("<kbd>F</kbd> Play "+M.title+I)}}}async function Bc(t,e,o,n,a,s){const i=Ce(7027),r=new aa;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const l=Cl(t,r,e);t.toneMappingExposure=1.05,r.environment=sr(t),r.environmentIntensity=.57,r.fog=new Zi("#625884",.032),r.add(new Ms("#b4caee","#665477",.85));const u=new gn("#ffdb9b",3.05);u.position.set(-16,12,-8),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),u.shadow.mapSize.set(2048,2048),u.shadow.normalBias=.045,u.shadow.bias=-3e-4,r.add(u);const c=new gn("#86a8ef",.86);c.position.set(6,8,-13),r.add(c);const f=rr(r);function m(k,C=!1){k.updateMatrixWorld(!0);const B=new Map;k.traverse(O=>{if(!O.isMesh)return;const K=O.geometry.clone();O.material.map||K.deleteAttribute("uv"),K.applyMatrix4(O.matrixWorld),B.has(O.material)||B.set(O.material,[]),B.get(O.material).push(K)});const N=new ie;for(const[O,K]of B){if(!C||O.transparent||K.length<12||K.reduce((Q,fe)=>Q+fe.attributes.position.count,0)<12e3){V(N,ea(K),O);continue}const ne=new Map;for(const Q of K){const fe=Q.attributes.position,ve=Math.floor(fe.getX(0)/8)+","+Math.floor(fe.getZ(0)/8);ne.has(ve)||ne.set(ve,[]),ne.get(ve).push(Q)}for(const Q of ne.values())V(N,ea(Q),O)}return N}const h=Pl();r.add(h);const{x:g,z:d,rx:p,rz:v,level:x}=Ae,S=-11.55,M=-2.98,w=-8.1,b=-3.14;function y(k,C){const B=Math.hypot((k-(S+w)*.5)/4.65,(C-(M+b)*.5)/2.55);return 1-H.smoothstep(B,.7,1.18)}const _=k=>2.45+1.5*Math.cos((k+3)*.25),A=-5.3,T=_(A);function D(k,C){const B=mt(k,C),O=.1+(.095*Math.sin(k*.49+C*.15)+.075*Math.cos(C*.57))+.62*Math.exp(-((k-7)**2+(C+10)**2)/48),K=H.smoothstep(B,.64,1.19),ne=H.smoothstep(C,5,14)*(1-H.smoothstep(B,1.12,4.5)),Q=xt(C),fe=H.smoothstep((k-Q.center)/Q.half*Math.sin(C*.52-.3),.12,.88),ve=-1.12+ne*(.28+fe*.35);return H.lerp(ve,H.lerp(O+ne*(.17+.1*Math.cos(C*.64+k*.72)),.38,y(k,C)),K)}const P=D(T,A),z=kr(T,P),I=k=>k<A?z.center(k):_(k);function E(k,C){const B=D(k,C),N=jt.bankHeight(k,C,B);if(C>=A+.5)return N;const O=1-H.smoothstep(Math.abs(k-z.center(C)),z.width(C)+.32,z.width(C)+1.1),K=H.smoothstep(A+.5-C,0,1.08);if(C>z.exit){const ne=H.lerp(.01,.085,H.smoothstep(z.entrance-C,0,3.5));return H.lerp(N,z.floor(C)-ne,K*O)}return Math.min(N,z.terrace-.21)}function W(k,C){return C>=z.exit&&C<A-.2?Math.abs(k-z.center(C))<z.width(C)+.59:C<z.exit&&k>-13.8&&k<20.8}for(let k=0;k<453;k++)i();const G=new je(90,90,210,210);G.rotateX(-Math.PI/2);const q=G.attributes.position,ae=[],ee=new Float32Array(q.count),le=new Float32Array(q.count),se=new J,Me=new J("#a99c88"),me=new J("#70a99b"),We=new J;for(let k=0;k<q.count;k++){let C=q.getX(k),B=q.getZ(k);C+=(i()-.5)*.14,B+=(i()-.5)*.14;const N=mt(C,B);q.setXYZ(k,C,E(C,B),B);const O=.5+.5*Math.sin(C*.43+Math.sin(B*.62))*Math.cos(B*.53);We.set("#799448").lerp(new J("#abc45c"),O*.83),se.copy(We);const K=Math.abs(C-I(B));if(se.lerp(Me,1-H.smoothstep(K,1.05,1.75)),ee[k]=Math.max(y(C,B),Qo(C,B)*.76)*H.smoothstep(N,1.05,1.28),se.lerp(Me,ee[k]*.86),B<A+.65&&K<2.3&&B>z.exit){const ne=(1-H.smoothstep(K,1.55,2.3))*H.smoothstep(A+.65-B,0,1.4);ee[k]=Math.max(ee[k],ne),se.multiplyScalar(1-.55*ne*H.smoothstep(z.entrance+.45-B,0,3.2))}le[k]=H.smoothstep(B,2.8,6.5)*(1-H.smoothstep(N,1,1.3+.12*Math.sin(B*1.18+C*.75))),se.lerp(me,1-H.smoothstep(N,.91,1.23)),se.multiplyScalar(.94+i()*.095),ae.push(se.r,se.g,se.b)}G.setAttribute("gravel",new ht(le,1)),G.setAttribute("campWear",new ht(ee,1)),G.setAttribute("color",new pe(ae,3)),G.computeVertexNormals();const Oe=pa(new Le({vertexColors:!0,roughness:.97}),null,!0);for(const k of El(G))V(r,k,Oe).castShadow=!1;await wo();const he=new ie,nt=[],Ne=[],Te=[],Ye=k=>Te.push(Ji(k));function Ge(k,C,B,N=i()*6,O=!0){const K=C<z.entrance-1&&C>z.exit-1.5&&Math.abs(k-z.center(C))<z.width(C)+Math.max(3.65,3.5*B),ne=mt(k,C)>1.2&&Qo(k,C)<.08,fe=!(Math.abs(k+16.15)<1.72+3.1*B&&Math.abs(C+2)<1.8+3.1*B)&&!K&&!W(k,C)&&ne&&!(jt.clearRoad(k,C,1.3*B)||jt.obscuresBend(k,C,B));nt.push({x:k,z:C,s:B,rot:N,visible:fe,detailed:O}),fe&&Ne.push({x:k,z:C,r:.4*B})}[[-15.85,3.48,.94],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.95,-6.75,.97],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(k=>Ge(...k));for(let k=0;k<370;k++){const C=i()*Math.PI*2,B=15+i()*28,N=Math.cos(C)*B,O=Math.sin(C)*B;Math.abs(N-_(O))>2.8&&!(O<-14&&N>1&&N<5.5)&&Ge(N,O,.43+i()*.9,i()*6,!1)}for(const[k,C,B,N,O]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:K,half:ne}=xt(k);Ge(K+C*(ne*1.3+B),k,N,O)}const qe=new Ft;for(let k=0;k<4;k++){const C=m(k===3?Ts():_s(42+k)),B=nt.filter(({visible:N,detailed:O},K)=>N&&(O?K%3===k:k===3));for(const N of C.children){const O=k!==3&&N.material.map?B.map(K=>[K]):[B];for(const K of O){const ne=new ut(N.geometry,N.material,K.length);K.forEach(({x:Q,z:fe,s:ve,rot:rt},Ke)=>{qe.position.set(Q,E(Q,fe)-.04,fe),qe.rotation.set(0,rt,0),qe.scale.setScalar(ve),qe.updateMatrix(),ne.setMatrixAt(Ke,qe.matrix)}),ne.castShadow=k!==3,ne.receiveShadow=!0,r.add(ne)}}}const dt=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function $(k,C,B,N=!0){B*=1-.91*y(k,C);const O=E(k,C),K=B*(.48+i()*.35),ne=be(he,k,O+.03,C,B,K,B*(.74+.26*i()),X(dt[Math.floor(i()*5)]),i);if(N&&Mt(ne,i(),i(),i(),i()),Math.hypot(k-S,C-M)<3.05||zo(gt,k,C,B+.3)||hs(k,C)||W(k,C)||Qo(k,C)>.08||C>4.25&&mt(k,C)<1.2||jt.clearRoad(k,C,B)){he.remove(ne);return}B>.6&&Ne.push({x:k,z:C,r:B*.66})}for(let k=0;k<54;k++){const C=k/54*Math.PI*2+i()*.055,B=.98+i()*.13,N=g+Math.cos(C)*p*B,O=d+Math.sin(C)*v*B;(O<2.9||N<-6)&&$(N,O,.25+i()*.48)}for(let k=0;k<170;k++){const C=i()*55-27,B=i()*55-27;mt(C,B)>1.23&&Math.abs(C-_(B))>2.2&&!(C>-8&&C<5&&B>-4&&B<12)&&$(C,B,.4+i()*2)}for(let k=0;k<200;k++){const C=g+(i()-.5)*p*2,B=d+(i()-.5)*v*2;if(mt(C,B)<.97){const N=.07+i()*.2;be(he,C,E(C,B)+.025,B,N,N*.55,N*.82,X(k%3?"#6fa99a":"#a5a887"),i)}}const R=G.getAttribute("color");for(let k=0;k<q.count;k++){const C=q.getX(k),B=q.getZ(k);if(Math.abs(C)>20||Math.abs(B)>20)continue;let N=1;for(const O of Ne){const K=C-O.x,ne=B-O.z,Q=O.r+.75;Math.abs(K)>Q||Math.abs(ne)>Q||(N=Math.min(N,.53+.47*H.smoothstep(Math.hypot(K,ne),O.r*.47,Q)))}R.setXYZ(k,R.getX(k)*N,R.getY(k)*N,R.getZ(k)*(.16+.84*N))}R.needsUpdate=!0,await wo();const j=zr(r,z,!0,Ye),F=jt.build(r,E),U=Hr(r,z,e,m),Y=Jr(r,z,U);await wo();const Z=Mr();Z.position.set(T,P,A),he.add(Z);for(const k of[-1,1])Ne.push({x:T+k*2.06,z:A,r:.72});for(const k of[-1,1])for(let C=0;C<4;C++){const B=T+k*(2.55+C*.58),N=A-.26*C;$(B,N,.66+.26*Math.sin(C))}const{x:te,z:de}=et,oe={home:Ka(he,et,i),camp:Ka(he,gt,Ce(551))},ye=Sr(),Re=ye.getObjectByName("Canoe hull"),ze=ye.getObjectByName("Stowed paddle");ye.remove(Re,ze);const ge=m(ye);ge.add(Re,ze),r.add(ge);const ce=Ll(ge,oe.home);r.add(ce.rope);function Se(k,C,B,N=!1){B*=1-.91*y(k,C);const O=E(k,C);for(let K=0;K<7;K++){const ne=K*2.4+i()*.28,Q=B*(.5+i()*.48),fe=Q*.16;if(zo(gt,k,C,.18)||hs(k,C)||W(k,C)||jt.clearRoad(k,C,.18))continue;const ve=wt([0,0,0,-fe,Q*.36,Q*.29,0,Q*.5,Q*.34,fe,Q*.36,Q*.29,0,Q*.62,Q*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),rt=V(he,ve,X(N?["#b54872","#db6281","#f895a3"][K%3]:["#487848","#77a444","#91b85a","#427b58"][K%4]),k,O,C);rt.rotation.y=ne}}for(let k=0;k<1650;k++){const C=i()*41-20,B=i()*39-19;if(Qo(C,B)>.16||mt(C,B)<1.13||Math.abs(C-_(B))<1.35||Math.hypot(C-te,B-de)<1.4)continue;const N=Math.sin(C*1.23)*Math.cos(B*.69)>.62&&i()>.5;Se(C,B,.15+i()*(N?.72:.68),N)}for(let k=0;k<280;k++){const C=i()*32-16,B=I(C)+(i()-.5)*3.3;if(mt(B,C)>1.18){const N=H.smoothstep(z.entrance-C,0,3.2),O=(.03+i()*.09)*(1-.55*N);be(he,B,E(B,C)+.01,C,O,O*.34,O*.75,X(N>.6?"#7b716d":"#a3896a"),i)}}const Ee=-4.4,Be=-2.85;for(let k=0;k<3;k++)for(let C=-2;C<=2;C++){const B=Ee+C*.64,N=Be-k*.82,O=be(he,B,.07+k*.28,N,.64,.58+.16*k,.84,X(dt[(C+2+k)%5]),i);Mt(O,i(),i(),i(),i()),Ye(O)}const _e=E(w,b);for(let k=0;k<12;k++){const C=k*Math.PI/6;be(he,w+.49*Math.cos(C),_e+.1,b+.49*Math.sin(C),.18,.16,.15,X(dt[k%5]),i)}for(let k=0;k<3;k++){const C=k*Math.PI/3;Pe(he,L(w-.36*Math.cos(C),_e+.14,b-.36*Math.sin(C)),L(w+.36*Math.cos(C),_e+.17,b+.36*Math.sin(C)),.09,.095,X("#88472f"),8)}const at=E(S,M),Qe=.54,St=at-.05,Fo=er(S,M,Qe),kt=Yr((k,C)=>E(S+k*Math.cos(Qe)+C*Math.sin(Qe),M-k*Math.sin(Qe)+C*Math.cos(Qe))-St);kt.position.set(S,St,M),kt.rotation.y=Qe,he.add(kt),Ye(be(he,Ee+.04,.19,Be+.83,.27,.48,.5,X("#737982"),Ce(49)));const Ma=_l(he,E);r.add(Ma),Al(he,E,I),Dl(he,T,P,A),$a(he,-6.95,x,3.1),$a(he,-1.45,x,-.43);for(const k of[-1,1]){const C=new Ze([L(k*2.13,.09,.76),L(k*2.05,.35,.765),L(k*2.16,.55,.76),L(k*2.02,.73,.76),L(k*2.1,1.04,.76)]),B=V(he,new $e(C,14,.013,5,!1),X(k<0?"#66f5d9":"#ffd764",!0),T,P,A);B.castShadow=!1}Il(he,E,x,Ae),Sl(he,E,x),await wo(),r.add(m(he,!0));const En=Qr();En.group.position.set(w,_e+.13,b),r.add(En.group);function Wo(k,C,B,N,O,K){const ne=document.createElement("canvas");ne.width=ne.height=64;const Q=ne.getContext("2d"),fe=Q.createRadialGradient(32,32,0,32,32,32);fe.addColorStop(0,"rgba(255,255,255,.92)"),fe.addColorStop(.19,"rgba(255,255,255,.52)"),fe.addColorStop(.49,"rgba(255,255,255,.17)"),fe.addColorStop(1,"rgba(255,255,255,0)"),Q.fillStyle=fe,Q.fillRect(0,0,64,64);const ve=new xs(new bs({map:new co(ne),color:N,transparent:!0,opacity:K,depthWrite:!1,blending:bt}));return ve.position.set(k,C,B),ve.scale.setScalar(O),r.add(ve),ve}const ya=Wo(w,_e+.51,b,"#ff962a",2.3,.49),Uo=new To("#ff8d28",22,6);Uo.position.copy(ya.position),r.add(Uo);const Sa=Wo(T,P+4.01,A+1.03,"#ffc557",1.2,.22);for(const k of[-1,1])Wo(T+2.06*k,P+1.62,A+.96,"#ffb736",1.22,.82);const Ks=[Oo(r,L(-3.5,7.4,-.2),L(2.3,.03,1),.92,.073,"#ffda98"),Oo(r,L(-3.9,7.2,-.8),L(1.55,.05,.45),.32,.043,"#fff0bf"),Oo(r,L(-6.6,3.05,-3.92),L(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),Oo(r,L(-6.2,2.82,-3.83),L(-4.63,.02,-2.49),.26,.035,"#c6f4df")],ka=new To("#ffac48",2.1,3.4);ka.position.copy(kt.localToWorld(L(-.055,.34,.49))),r.add(ka);const jo=new ps("#ffcc7a",55,21,.99,.82,1.7);jo.position.set(-7.4,6.4,2.1),jo.target.position.set(-5.2,2,-2.5),r.add(jo,jo.target);const Js=Wo(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),Pa=Rl(Ee,Be,x);r.add(Pa.group);const Ca=[];for(let k=0;k<1100;k++){const C=i()*Math.PI*2,B=.09+i()*.89,N=89;Ca.push(Math.sin(C)*Math.sqrt(1-B*B)*N,B*N,Math.cos(C)*Math.sqrt(1-B*B)*N)}const Ta=new Ue;Ta.setAttribute("position",new pe(Ca,3)),r.add(new Ao(Ta,new Yi({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const Yt=Tl(E,Uo.position),Bn=kl();r.add(Yt,Bn.mesh);const ei=new ca().setFromObject(Yt),za=new Qi,ti=new ot,No=86,_a=new Float32Array(No*3),Da=new Float32Array(No),Aa=new Float32Array(No*3),oi=[[-4.4,-2.1,1.07,.91,"#9af9db"],[w+.3,b+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let k=0;k<No;k++){const[C,B,N,O,K]=oi[k%4],ne=i()*6.283,Q=Math.sqrt(i())*N,fe=C+Q*Math.cos(ne),ve=B+Q*Math.sin(ne);_a.set([fe,Math.max(.05,E(fe,ve))+.23+i()*O,ve],k*3),new J(K).toArray(Aa,k*3),Da[k]=i()*19}const Go=new Ue;Go.setAttribute("position",new ht(_a,3)),Go.setAttribute("phase",new ht(Da,1)),Go.setAttribute("tint",new ht(Aa,3));const Fn=new ke({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:bt,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),Ia=new Ao(Go,Fn);Ia.renderOrder=4,r.add(Ia);for(const k of[-1,1]){const C=new To("#ffb955",23,7);C.position.set(T+k*1.75,P+1.7,A+.6),r.add(C)}const Wn=new To("#ffc171",0,6);Wn.position.set(T,P+3.1,A+.35),r.add(Wn);const Un=new ie;r.add(Un);const ni=new Fe({color:new J(2.9,1.7,.43)});for(let k=0;k<22;k++){const C=new we(new go(.013+k%3*.004),ni);C.userData.phase=k*2.399,Un.add(C)}function ai(k){const C=Math.hypot(e.position.x-T,e.position.z-A),B=1-H.smoothstep(C,1.5,8);Wn.intensity=2+B*29,Sa.material.opacity=.18+B*.62,Sa.scale.setScalar(.7+B*1.3),Un.children.forEach((N,O)=>{const K=N.userData.phase,ne=(k*.13+O/22)%1,Q=ne*Math.PI;N.position.set(T+Math.cos(Q)*1.67,P+1.64+Math.sin(Q)*1.66+.04*Math.sin(K+k*2),A+.84+.13*Math.sin(k+K)),N.scale.setScalar((.09+B)*Math.sin(ne*Math.PI))})}let st=0,Wt=0,De=2.5;function Qt(){e.rotation.set(Wt,st,0,"YXZ"),e.updateMatrixWorld()}const La=(k,C)=>zo(et,k,C)?et:zo(gt,k,C)?gt:null,Ra=(k,C)=>C<z.entrance&&(k>=no.x||C<=z.exit);function jn(k,C){if(Ra(k,C))return C>z.exit?z.floor(C)+da(z,k,C):z.terrace;const B=La(k,C);return B?B.y+.06:E(k,C)}function Nn(k,C){if(Ra(k,C)){const B=Math.abs(k-z.center(C));return C>=z.exit?B<z.width(C)-.26&&(C>-14||Pr(z,k,C)>1.73):U.onFloor(k,C)&&!U.blocked(k,C)}return k<an.west||k>an.east||C>an.south||C<no.z||E(k,C)<x+.1&&!La(k,C)||yc(k,C)||jt.clearRoad(k,C,.18)||Fo.contains(k,C)||Te.some(B=>B(k,C))||Math.hypot(k-w,C-b)<.62?!1:!Ne.some(B=>Math.hypot(k-B.x,C-B.z)<B.r+.19)}function Ea(k,C){const B=H.smootherstep(k,.3,2.28),N=H.smootherstep(k,.75,3.15),O=te-.09+.058*Math.sin(2*Math.PI*B)*Math.sin(Math.PI*B)-.11*B,K=5.23-1.47*B,ne=.055*Math.sin(2*Math.PI*B)**2-.035*Math.sin(Math.PI*B);e.position.set(O,jn(O,K)+1.68+ne,K);const Q=L(-4.38-1.3*N,.42+.68*N,1.08-1.75*N).sub(e.position).normalize(),fe=Math.atan2(-Q.x,-Q.z),ve=Math.asin(Q.y),rt=H.smootherstep(k,.6,3.2);if(rt>=1)st=fe,Wt=ve;else{const Ke=L(w,_e+.52,b).sub(e.position).normalize(),Ba=Math.tan(H.degToRad(e.fov)/2),Ut=L((2*C.x-1)*Ba*e.aspect,(1-2*C.y)*Ba,-1).normalize(),Gn=Math.asin(H.clamp(Ke.y/Math.hypot(Ut.y,Ut.z),-1,1))-Math.atan2(Ut.y,-Ut.z),Fa=Math.atan2(Ke.x,Ke.z)-Math.atan2(Ut.x,Ut.y*Math.sin(Gn)+Ut.z*Math.cos(Gn)),Wa=fe-Fa;st=Fa+rt*Math.atan2(Math.sin(Wa),Math.cos(Wa)),Wt=H.lerp(Gn,ve,rt)}Qt()}const bo=ar({boat:ge,paddle:ze,line:ce,posts:oe,camera:e,waterY:x,getAudio:n,reduced:a,look(k,C){st=k,Wt=C,Qt()}}),it=Lc({scene:r,camera:e,crossing:bo,canvas:t.domElement,panorama:h.material.uniforms.panorama.value,maze:U,route:z,height:E,getAudio:n,reduced:a,bake:m,orient:Qt,captureLookPointer:s,place(k,C,B,N){e.position.set(k,jn(k,C)+1.68,C),st=B,Wt=N}});function si(k,C){it.active||bo.active||(st-=k,Wt=H.clamp(Wt-C,-1.32,1.32),Qt())}function ii(k,C){if(bo.active){o(!1,k);return}if(it.active){it.update(k,C),o(!1,k);return}const B=Number(C.has("KeyW"))-Number(C.has("KeyS")),N=Number(C.has("KeyD"))-Number(C.has("KeyA"));let O=!1;if(B||N){const K=Math.max(1,Math.ceil(k*3.25/.14)),ne=k*3.25/(K*Math.hypot(B,N)),Q=e.position,fe=(-Math.sin(st)*B+Math.cos(st)*N)*ne,ve=(-Math.cos(st)*B-Math.sin(st)*N)*ne;for(let rt=0;rt<K;rt++){const Ke=Fo.slide(Q.x+fe,Q.z+ve);Ke&&Nn(Ke.x,Ke.z)?(Q.x=Ke.x,Q.z=Ke.z):(Nn(Q.x+fe,Q.z)?Q.x+=fe:fe&&(O=Y.blocked(Q.x+fe,Q.z,Q,De)||O),Nn(Q.x,Q.z+ve)?Q.z+=ve:ve&&(O=Y.blocked(Q.x,Q.z+ve,Q,De)||O))}Q.y=jn(Q.x,Q.z)+1.68,Qt()}it.explore(k),o(O,k)}function ri(k,C,B=!1){const N=t.getPixelRatio(),O=B&&N>1?1/N:1;Fn.uniforms.pixelScale.value=N*C*O/800,l.setSize(k*O,C*O),N>1&&!B&&l.passes[1].setSize(k,C)}await wo(),await Promise.all([lr(),ys(t,e,r,{outputTarget:l.readBuffer,extras:U.reflections}),it.compile(t,l.readBuffer)]),u.shadow.autoUpdate=!1,u.shadow.needsUpdate=!0;function Vo(k){if(it.renderRiver(l))return;De+=k,Y.update(De);const C=e.position.z>z.exit+3;(C||u.shadow.needsUpdate)&&bo.update(k,De),za.setFromProjectionMatrix(ti.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Yt.visible=Bn.mesh.visible=C&&za.intersectsBox(ei),Ma.visible=C||u.shadow.needsUpdate,Yt.visible&&(Yt.material.uniforms.worldToHull.value.copy(ge.matrixWorld).invert(),Bn.update(De)),Pa.time.value=De,En.time.value=De,Uo.intensity=18+1.8*Math.sin(De*5.5)+.7*Math.sin(De*9.7),Js.material.opacity=.23+.04*Math.sin(De*1.4),ya.material.opacity=.39+.03*Math.sin(De*5),Fn.uniforms.clock.value=De,Yt.material.uniforms.clock.value=De,Ps.value=De,f(De);for(const O of Ks)O.uniforms.time.value=De;ai(De),j(De),U.update(De),F(De,C);const B=H.smoothstep(-e.position.z,16.8,21.6);h.material.uniforms.night.value=B,h.material.uniforms.clock.value=De;const N=l.passes[1];N.strength=H.lerp(.28,.52,B),N.threshold=H.lerp(1.24,.77,B),l.render()}function li(){e.position.set(z.center(z.exit),z.terrace+1.68,z.exit),Qt(),Vo(0),Ea(4.2),Vo(0)}const ci=Ki(t.getContext(),()=>{const k=l.renderToScreen;l.renderToScreen=!1;try{Vo(0)}finally{l.renderToScreen=k}});return{resize:ri,frameArrival:Ea,turnView:si,move:ii,render:Vo,prepare:li,games:it,playback:ci,get inMotion(){return bo.active||it.active},prepareGames:()=>it.prepare(l),leaveGame:it.leave}}export{Bc as finaleWorld};
