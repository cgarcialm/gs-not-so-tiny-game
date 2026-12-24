import{V as re,g as H,aM as dn,a9 as us,aS as Qn,d as aa,e as we,aT as mo,S as ke,ao as sa,aU as hi,aV as co,aW as ps,at as ui,aX as pi,aY as di,G as ie,P as je,_ as J,H as pe,aw as yt,aZ as mi,q as Ie,aE as ds,f as Fe,Q as Le,a_ as Ve,y as He,ap as ia,a$ as ra,as as Ke,j as Ze,aI as Ht,b0 as so,F as Ue,a as xe,aG as bt,a0 as Ao,b1 as Mn,am as gi,b2 as la,M as ot,c as Rt,W as io,b3 as ro,b4 as fo,ae as tt,b5 as Ft,b6 as Io,b7 as ut,aJ as mn,a2 as ms,b8 as vi,a5 as gs,B as ho,b9 as go,ba as xi,X as bi,a4 as wi,bb as yn,aP as vs,bc as Mi,bd as yi,be as Si,bf as ki,bg as Pi,bh as Ci,bi as Ti,bj as zi,bk as _i,bl as Di,bm as Ai,bn as Ii,bo as ca,bp as Li,bq as Ri,aB as Ei,a6 as ht,a8 as Bi,br as Fi,bs as Ua,bt as Wi,bu as Ui,aL as ji,bv as xs,bw as bs,af as Ni,ag as Gi,aq as ws,Y as gn,Z as Ms,p as ys,bx as Vi,by as qi,ak as Oi,a7 as Xi,bz as Hi,bA as qo,aj as Zi,l as To,bB as Ss,$ as Yi,bC as wo,bD as Oo,a1 as Qi,bE as Ki}from"./index-ZnwfMs3x.js";import{n as $i}from"./sky-DYyVJCst.js";function Ji(t,e){let o,n,a;function s(){n&&t.deleteSync(n),n=null}function i(){s(),o=performance.now()}function r(){if(o===void 0)return;const h=performance.now()-o;o=void 0,!(h<500||t.isContextLost())&&(e(),n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),a=performance.now()+150)}function l(){return n?performance.now()<a&&!t.isContextLost()&&t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED?!0:(s(),!1):!1}return{pause:i,resume:r,waiting:l,get pending(){return!!n}}}const Mo=Array.from({length:16},(t,e)=>[Math.cos(e*Math.PI/8),Math.sin(e*Math.PI/8)]);function er(t){t.updateMatrix();const e=t.geometry.attributes.position,o=new re,n=Mo.map(()=>-1/0);for(let a=0;a<e.count;a++){o.fromBufferAttribute(e,a).applyMatrix4(t.matrix);for(let s=0;s<Mo.length;s++){const[i,r]=Mo[s];n[s]=Math.max(n[s],i*o.x+r*o.z)}}return(a,s)=>{for(let i=0;i<Mo.length;i++){const[r,l]=Mo[i];if(a*r+s*l>n[i]+.14)return!1}return!0}}function tr(t,e,o){const n=Math.cos(o),a=Math.sin(o),s=(c,f)=>n*(c-t)-a*(f-e),i=(c,f)=>a*(c-t)+n*(f-e),r=1.14,l=1.1,h=.16;return{contains(c,f){const m=Math.max(0,Math.abs(s(c,f))-r),d=Math.max(0,Math.abs(i(c,f))-l);return m*m+d*d<h*h},slide(c,f){const m=s(c,f),d=i(c,f),v=m-H.clamp(m,-r,r),p=d-H.clamp(d,-l,l),u=Math.hypot(v,p);if(u>=h||!u)return null;const g=(h+.001)/u-1;return{x:c+(n*v+a*p)*g,z:f+(n*p-a*v)*g}}}}const et={x:-1.28,z:5.38,y:.18,yaw:0,halfWidth:.83,steps:12},gt={x:-9.38,z:-.8,y:.29,yaw:.55-Math.PI,halfWidth:.6,steps:12},vn=.19;function oo(t,e,o){const n=Math.cos(t.yaw),a=Math.sin(t.yaw);return{x:t.x+n*e-a*o,z:t.z-a*e-n*o}}function zo(t,e,o,n=0){const a=Math.cos(t.yaw),s=Math.sin(t.yaw),i=(e-t.x)*a-(o-t.z)*s,r=-(e-t.x)*s-(o-t.z)*a;return Math.abs(i)<=t.halfWidth+n&&r>=-.09-n&&r<=t.steps*vn+.09+n}function Vn(t){return{x:H.lerp(-3.04,-6.75,t),z:H.lerp(2.66,1.04,t)-.24*Math.sin(2*Math.PI*t),yaw:H.lerp(.35,.55,t)+.84*Math.sin(Math.PI*t)**2}}const{lerp:or,smootherstep:yo}=H,qn=3.2,On=.88,nr=t=>Math.atan2(Math.sin(t),Math.cos(t));function ar(t){if(!t)return;const e=t.createGain();e.connect(t.destination),e.gain.value=.09;const o=dn(t,new URL("/gs-not-so-tiny-game/assets/soft-wooden-creak-BcP5dd5V.flac",import.meta.url),e),n=dn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e);return{board(){o.play(.2,1.08)},dip(a){n.play(.14,a,{offset:.08,duration:.86})}}}function sr({boat:t,paddle:e,line:o,posts:n,camera:a,waterY:s,getAudio:i,reduced:r,look:l}){const h=e.position.clone(),c=e.quaternion.clone(),f=new re,m=new re,d=new us,v=new re,p=new re;let u=!1,g=!1,x=0,S,M,w,b,y,_;function D(){return g||!zo(u?gt:et,a.position.x,a.position.z,.12)?"":u?"Canoe back to the dock":"Canoe to the campsite"}function z(){if(!D())return!1;g=!0,x=0,v.copy(a.position),S=a.rotation.y,M=a.rotation.x;const k=Vn(u?1:0).yaw+(u?Math.PI:0);w=nr(k-S),b=.93+.6*yo(Math.abs(w),.9,Math.PI),y=b+qn+On;const C=u?et:gt,A=oo(C,0,1.62);return p.set(A.x,C.y+.06+1.68,A.z),_??=ar(i()),_?.board(),!0}function I(k,C){const A=x;g&&(x=r?y:Math.min(y,x+k));const E=g?H.clamp((x-b)/qn,0,1):0,W=.5-.5*Math.cos(Math.PI*E),G=Vn(u?1-W:W),q=4*Math.PI*E,ae=g&&!r?yo(x,.25,b)*(1-yo(x,y-On,y-.2)):0,ee=r?0:.022*Math.sin(C*1.6);if(t.position.set(G.x,s-.16+ee,G.z),t.rotation.set(0,G.yaw,r?0:.012*Math.cos(C*1.18)+.025*ae*Math.sin(q),"YXZ"),g){const le=u?-1:1,se=(1-Math.sin(q))*.5;m.set(le*.84,1.03+.39*se,le*(-.3-.54*Math.cos(q))),d.setFromEuler(new Qn(1.05,u?Math.PI+.55:.55,.21,"YXZ")),e.position.lerpVectors(h,m,ae),e.position.y+=.23*Math.sin(Math.PI*ae),e.quaternion.copy(c).slerp(d,ae);for(const Oe of[b,b+qn/2])!r&&A<Oe&&x>=Oe&&_?.dip(Oe===b?1.12:1.03);const Me=yo(x,0,b),me=yo(x,y-On,y);f.set(t.position.x+le*.74*Math.sin(G.yaw),s+1.22+ee,t.position.z+le*.74*Math.cos(G.yaw)),a.position.lerpVectors(v,f,Me).lerp(p,me);const We=S+w*Me+G.yaw-Vn(u?1:0).yaw;l(We+.13*me,or(M,-.24,Me)+.08*me),x===y&&(u=!u,g=!1,x=0)}t.updateMatrixWorld(!0),o.rope.visible=!g,g||o.update(u?n.camp:n.home,u)}return{prompt:D,board:z,update:I,get active(){return g}}}function ir(t){const e=new aa,o=new we(new mo(16,48,24),new ke({side:sa,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(o);const n=new hi(t),a=n.fromScene(e,.02,.1,35);return n.dispose(),o.geometry.dispose(),o.material.dispose(),a.texture}function rr(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),o=e.createRadialGradient(126,130,14,128,128,123);o.addColorStop(0,"#fffbeb"),o.addColorStop(.56,"#f3edde"),o.addColorStop(.86,"#747061"),o.addColorStop(1,"#000"),e.fillStyle=o,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[n,a,s]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(n,a),e.rotate(s),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const r=i/17;for(const l of[-1,1]){const h=l*(.28+.72*Math.sin(r*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*r+6,22*r*r+h*.55,Math.abs(h)*.76,3.4,l*.87,0,2*Math.PI),e.fill()}}e.restore()}return new co(t)}function lr(t){const e=rr();function o(s,i,r,l,h){const c=new ps(s,i,22,h,.75,1.4);return c.position.set(...r),c.target.position.set(...l),c.map=e,t.add(c,c.target),c}const n=o("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),a=o("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return s=>{n.target.position.x=2.3+.2*Math.sin(.42*s),n.target.position.z=1+.09*Math.sin(.67*s+.5),a.target.position.x=-4.55+.09*Math.sin(.33*s+.8)}}const Sn=new pi,Bo=new ui(Sn);let fa=!1,ks=!1,Kn;Sn.onStart=()=>{fa=!0};Sn.onError=()=>{ks=!0};Sn.onLoad=()=>{fa=!1,Kn?.(),Kn=void 0};function cr(){return new Promise((t,e)=>{const o=()=>ks?e(new Error("A finale texture could not load")):t();fa?Kn=o:o()})}const fr=di.lights_fragment_begin.replace(/RE_Direct\( directLight,/g,"if (directLight.visible) RE_Direct( directLight,");function Ps(t){t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",fr)}const hr="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",ur="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",Cs={value:0};function Ts(t,e,o){const n=Bo.load(t);n.colorSpace=yt,n.anisotropy=4;const a=new mi({map:n,color:e,alphaTest:.31,side:Ie,vertexColors:o});return a.onBeforeCompile=s=>{Ps(s),s.uniforms.windTime=Cs,s.vertexShader=`uniform float windTime;
`+s.vertexShader,s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},a}const pr=Ts(hr,"#eff4df",!0),dr=Ts(ur,"#859fb4",!1);function zs(){const t=new ie;for(let e=0;e<2;e++){const o=new je(6,9.6,1,3);o.translate(0,4.8,0),o.rotateY(e*Math.PI/2);const n=new we(o,dr);t.add(n)}return t}function lo(t,e,o,n,a,s,i,r){const l=new je(1,1,6,9),h=l.attributes.position,c=l.attributes.uv,f=[],m=new J("#305f62"),d=new J(r);for(let p=0;p<h.count;p++){const u=c.getX(p)*2-1,g=c.getY(p),x=u*a+Math.sin(g*Math.PI*.91)*i,S=n*(.25*Math.sin(Math.PI*g)-s*g+.24*g*g*g*g);h.setXYZ(p,x,S+(1-u*u)*n*.18*Math.sin(g*Math.PI)-u*u*a*.45,g*n);const M=m.clone().lerp(d,.24+.76*g);f.push(M.r,M.g,M.b)}l.setAttribute("color",new pe(f,3)),l.computeVertexNormals();const v=new we(l,pr);return v.position.set(.08*Math.sin(o*.62),o,.055*Math.cos(o*.91)),v.rotation.y=e,t.add(v),v}const mr="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",_s="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",ha=Bo.load(_s);ha.colorSpace=yt;ha.anisotropy=8;const ua=Bo.load(mr);ua.colorSpace=yt;ua.anisotropy=4;const gr=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),vr=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),xr=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),br=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),wr=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),Mr=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function pa(t,e,o=!1,n=!1){const a=o?"ground":e==="#b67441"?"planks":br.has(e)?"deck":wr.has(e)?"streamStone":vr.has(e)?"masonry":gr.has(e)?"stone":xr.has(e)?"wood":Mr.has(e)?"moss":null;return a&&(a==="streamStone"&&(t.flatShading=!1),t.customProgramCacheKey=()=>n?a+"-local":a,t.onBeforeCompile=s=>{Ps(s),s.uniforms.tileAtlas={value:ua},s.uniforms.paintedSurface={value:ha},s.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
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
`+i)}),t}function Ce(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const Xn=new Map;function X(t,e=!1){const o=t+String(e);Xn.has(o)||Xn.set(o,e?new Fe({color:t,side:Ie}):new Le({color:t,roughness:.87,flatShading:!0,side:Ie}));const n=Xn.get(o);return!e&&!n.userData.painted&&(pa(n,t),n.userData.painted=!0),n}function V(t,e,o,n=0,a=0,s=0){const i=new we(e,o);return i.position.set(n,a,s),i.castShadow=!0,i.receiveShadow=!0,t.add(i),i}function wt(t,e){const o=new Ue;return o.setAttribute("position",new pe(t,3)),o.setIndex(e),o.computeVertexNormals(),o}function Pe(t,e,o,n,a,s,i=8){const r=new re().subVectors(o,e),l=V(t,new He(a,n,r.length(),i),s);return l.position.copy(e).addScaledVector(r,.5),l.quaternion.setFromUnitVectors(new re(0,1,0),r.normalize()),l}const L=(t,e,o)=>new re(t,e,o);function be(t,e,o,n,a,s,i,r,l){const h=V(t,new ds(1,a>.36?1:0),r,e,o,n);return h.scale.set(a,s,i),h.rotation.set(.25*l(),l()*6,.25*l()),h}function Mt(t,e,o,n,a){const s=[],i=[];for(const[d,v]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let p=0;p<8;p++){const u=(p+.5)*Math.PI/4,g=Math.cos(u),x=Math.sin(u),S=v*(1+.13*Math.sin(3*u+e*5)+.07*Math.cos(5*u+o*4));s.push(Math.sign(g)*Math.abs(g)**.69*S+a*d*.14,d+n*.33*g+.11*x+.068*Math.sin(u*3+e*8),Math.sign(x)*Math.abs(x)**.69*S)}for(let d=0;d<3;d++)for(let v=0;v<8;v++){const p=d*8+v,u=d*8+(v+1)%8;i.push(p,p+8,u,u,p+8,u+8)}for(let d=1;d<7;d++)i.push(24,24+d+1,24+d,0,d,d+1);const l=wt(s,i).toNonIndexed(),h=l.attributes.normal.clone();l.computeVertexNormals();const c=l.attributes.normal,f=new re,m=new re;for(let d=0;d<c.count;d++)m.fromBufferAttribute(c,d).lerp(f.fromBufferAttribute(h,d),.32).normalize(),c.setXYZ(d,m.x,m.y,m.z);t.geometry.dispose(),t.geometry=l}function Ds(t=1,e=1.68){const o=new ie,n=Ce(t),a=X("#88472f"),s=8.5+n()+(e-1.68),i=(n()-.5)*.62,r=f=>L(i*f+.09*Math.sin(f*5),s*f,.13*Math.sin(f*3.8));for(let f=0;f<5;f++){const m=f/5,d=(f+1)/5;Pe(o,r(m),r(d),.035+.4*(1-m)**1.25,.035+.4*(1-d)**1.25,a,12)}for(let f=0;f<7;f++){const m=f*.9+n()*.32,d=L(.43*Math.sin(m),.28,.43*Math.cos(m));Pe(o,L(0,1.05,0),d,.23,.15,a),Pe(o,d,L(.99*Math.sin(m),-.04,.99*Math.cos(m)),.15,.025,a)}const l=2.65+n()*.49,h=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let c=n()*6;for(let f=0;f<9;f++){const m=f/9,d=e+m*(s-e+.64),v=l*(1-m)**.78,p=f<6?8:6;c+=2.39;for(let u=0;u<p;u++){const g=c+u*2*Math.PI/p+n()*.3,x=v*(.78+n()*.37),S=d+n()*.37,M=.31+n()*.21;f<5&&Pe(o,r(S/s),L(Math.sin(g)*x*.68,S-x*M*.48,Math.cos(g)*x*.68),.062,.018,a,7),lo(o,g,S,x,x*.37,M,(n()-.5)*.34,h[(u+f)%4]);for(const w of[-1,1]){const b=.27+.08*n(),y=lo(o,g+w*(.58+n()*.19),S+.08,x*.68,x*.22,M+.18,w*.1,h[(u+1)%4]);y.position.x+=Math.sin(g)*x*b,y.position.z+=Math.cos(g)*x*b,y.rotation.z=w*(.14+.1*n())}}}for(let f=0;f<8;f++){const m=lo(o,f*Math.PI/4,s-.2,.71,.16,-.62,0,"#e5edae");m.position.x=i+.09*Math.sin(5),m.position.z=.13*Math.sin(3.8)}return o.name="Wind-shaped western cedar",o}function ja(t,e,o,n,a){const s=new Ht;s.absarc(0,0,t,o,n,!1),s.lineTo(Math.cos(n)*e,Math.sin(n)*e),s.absarc(0,0,e,n,o,!0),s.closePath();const i=a>.1?.039:.002,r=new so(s,{depth:a-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return r.translate(0,0,-a/2+i),r}function yr(){const t=new ie,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],o=1.65,n=1.72,a=2.41;for(const p of[-1,1])for(let u=0;u<4;u++){const g=V(t,new Ve(.77+(u===0?.23:0),.398,1.48+(u===0?.25:0),2,.036),X(e[(u+(p+1))%5]),p*2.06,.21+u*.413,0);g.rotation.y=.012*Math.sin(u+p)}for(let p=0;p<15;p++){const u=p*Math.PI/15,g=(p+1)*Math.PI/15,x=p===7;V(t,ja(n-(x?.1:0),a+(x?.18:0),u+.004,g-.004,1.5+(x?.21:0)),X(e[p*3%5]),0,o,0),V(t,ja(n-.02,n+.028,u+.007,g-.007,.05),X("#ffbd49",!0),0,o,.755)}const s=X("#766047"),i=X("#b49263"),r=X("#574f4a"),l=X("#bca286");function h(p,u,g){const x=p.clone().lerp(u,.5),S=L(-(u.y-p.y),u.x-p.x,0).normalize().multiplyScalar(g),M=x.clone().add(S),w=x.clone().sub(S);V(t,wt([...p,...M,...u],[0,1,2]),r),V(t,wt([...p,...w,...u],[0,2,1]),l)}for(const p of[2,4,6,8,10,12]){const u=(p+.5)*Math.PI/15,g=(x,S)=>L(x*Math.cos(u)-S*Math.sin(u),o+x*Math.sin(u)+S*Math.cos(u),.753);h(g(1.86,0),g(2.25,0),.012);for(let x=0;x<3;x++)for(const S of[-1,1]){const M=1.91+x*.094;h(g(M,0),g(M+.11,S*(.1-x*.018)),.017)}}const c=new He(.125,.102,.33,6,4,!0),f=c.attributes.position,m=[];for(let p=0;p<f.count;p++){const u=f.getY(p)/.33+.5,g=Math.max(0,1-Math.abs(u-.38)*1.85);m.push(1.05+g*1.6,.41+g*.95,.09+g*.37)}c.setAttribute("color",new pe(m,3));const d=new Fe({vertexColors:!0,side:Ie});for(const p of[-1,1]){const u=p*2.06;V(t,new Ve(.32,.11,.31,2,.019),s,u,1.36,.9),V(t,new He(.108,.075,.115,6),i,u,1.418,.93),V(t,c,d,u,1.62,.93);for(const[g,x,S,M]of[[1.46,.128,.036,s],[1.785,.153,.038,i],[1.815,.177,.025,s]])V(t,new He(x,x*.95,S,6),M,u,g,.93);V(t,new ia(.188,.15,6),s,u,1.896,.93),V(t,new mo(.027,8,5),i,u,1.987,.93);for(let g=0;g<6;g++){const x=g*Math.PI/3;Pe(t,L(u+.103*Math.sin(x),1.46,.93+.103*Math.cos(x)),L(u+.128*Math.sin(x),1.78,.93+.128*Math.cos(x)),.009,.008,s,5)}}const v=Ce(43);for(let p=0;p<37;p++){const u=.16+v()*2.82,g=a+.045;be(t,g*Math.cos(u),o+g*Math.sin(u),v()*1.3-.65,.26+v()*.19,.11,.3,X(p%2?"#6f9748":"#90ad51"),v)}return t.name="Lantern arch",t}function Sr(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],o=e.length,n=41*o,a=[],s=[],i=(c,f,m=!1)=>c*o+f+(m?n:0),r=(c,f,m,d)=>s.push(c,f,m,c,m,d);for(const c of[!1,!0])for(let f=0;f<=40;f++){const m=f/40,d=Math.sin(Math.PI*m)**.72,v=.032+.54*d,p=.42*(1-d);for(const[u,g]of e)a.push(u*v*(c?.93:1),p+g*(c?.54:.58)+(c?.048:0),(m-.5)*(c?4.09:4.15))}const l=new Ue;for(const c of[!1,!0]){const f=s.length;for(let m=0;m<40;m++)for(let d=0;d<o-1;d++){const v=i(m,d,c),p=v+1,u=p+o,g=v+o;c?r(v,g,u,p):r(v,p,u,g)}for(const m of[0,40]){const d=i(m,0,c);for(let v=1;v<o-1;v++)m===0!==c?s.push(d,d+v+1,d+v):s.push(d,d+v,d+v+1)}l.addGroup(f,s.length-f,c?1:0)}const h=s.length;for(let c=0;c<40;c++)for(const f of[0,o-1]){const m=i(c,f),d=m+o;f===0?r(m,d,d+n,m+n):r(d,m,m+n,d+n)}for(const c of[0,40]){const f=i(c,0),m=f+o-1;c===0?r(f,f+n,m+n,m):r(f,m,m+n,f+n)}return l.addGroup(h,s.length-h,2),l.setAttribute("position",new pe(a,3)),l.setIndex(s),l.computeVertexNormals(),l}function kr(){const t=new ie,e=40,o=new ra({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),n=Sr();V(t,n,[o,X("#b67441"),X("#d69855")]).name="Canoe hull";const a=(c,f)=>{const m=Math.sin(Math.PI*f/e)**.72;return L(c*(.032+.54*m),.594+.42*(1-m),(f/e-.5)*4.15)},s=[];for(let c=0;c<=e;c++)s.push(a(1,c));for(let c=e;c>=0;c--)s.push(a(-1,c));V(t,new Ke(new Ze(s,!0),150,.033,8,!0),X("#d69855"));const i=s.map(c=>L(c.x*.983,c.y-.102,c.z));V(t,new Ke(new Ze(i,!0),150,.012,6,!0),X("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)V(t,new Ve(.88,.048,.066,2,.011),X("#e6ae69"),0,.5,c+f*.078-.08);const r=new ie;r.name="Stowed paddle",r.position.set(-.025,.532,0),r.rotation.set(-.012,.12,0,"YXZ"),t.add(r),Pe(r,L(0,.03,-1.17),L(0,0,.65),.023,.032,X("#d29b57"));const l=new Ht;l.moveTo(-.029,.55),l.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),l.quadraticCurveTo(-.15,1.27,0,1.31),l.quadraticCurveTo(.15,1.27,.134,1.06),l.bezierCurveTo(.14,.8,.06,.69,.029,.55),l.closePath();const h=new so(l,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});h.rotateX(Math.PI/2),V(r,h,X("#b77642")),Pe(r,L(-.062,.03,-1.17),L(.062,.03,-1.17),.026,.026,X("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const m of[-1,1])Pe(t,L(0,.078,c),L(m*f,.47,c),.032,.032,X("#945432"),6)}return t.name="Red lake canoe",t}const{clamp:kn,lerp:Je,smoothstep:_t}=H,Pn=Bo.load(_s);Pn.colorSpace=yt;Pn.anisotropy=8;function Pr(t,e){const s=h=>kn((-5.85-h)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:h=>{const c=s(h);return t+3.12*Math.sin(Math.PI*c)*_t(c,0,.14)*_t(1-c,0,.14)+.48*_t(c,0,1)},floor:h=>Je(e,.76,_t(s(h),0,1)),width:h=>1.7+.2*Math.sin(s(h)*Math.PI)+.13*Math.cos(s(h)*Math.PI*2)}}function Na(t,e,o,n=!1,a=!1){return new ke({side:Ie,vertexColors:!0,transparent:n,uniforms:{slate:{value:Pn},lamps:{value:t},clock:{value:0},exitPoint:{value:L(e,2.17,o)}},vertexShader:`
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
      }`})}const Dt=3.2/(3.2+8.4);function Cn(t,e){return _t(-t,9.9,16.1)*_t(t,e,e+1.85)}function da(t,e,o){const n=t.width(o),a=n*(1-Dt),s=kn((Math.abs(e-t.center(o))-n*Dt)/a,0,1);return Cn(o,t.exit)*a*(1-Math.sqrt(1-s*s))}function Cr(t,e,o){const n=t.width(o),a=(e-t.center(o))/n,s=.016+n*(1-Dt)*Cn(o,t.exit);return s+(3.12-s)*Math.sqrt(Math.max(0,1-a*a))-da(t,e,o)}function As(t){const e=Math.PI*kn((t-.2)/.6,0,1);return new xe(1.72*Math.cos(e),t<.2||t>.8?Je(-.1,1.65,Math.min(t,1-t)/.2):1.65+1.72*Math.sin(e))}function Ga(t,e,o=!1,n=!1){const{entrance:a,exit:s,center:i,width:r,floor:l}=t,h=o?n?56:18:30,c=74,f=[],m=[],d=[],v=[],p=c+(o&&n?6:0);for(let x=0;x<=p;x++){const S=Math.min(1,x/c),M=Je(a,s,S)-Math.max(0,x-c)*.22;for(let w=0;w<=h;w++){const b=w/h,y=b*Math.PI,_=n?_t(-M,10.7,16.1):0,D=(1-_)*(.095*Math.sin(w*8.3+x*3.1+Math.sin(x*4.6-w*.21))+.067*Math.cos(w*2.2-x*.73+Math.sin(w*1.6+x*.47))),z=r(M);if(o){const k=Math.abs(2*b-1),C=k<.25?Dt*k/.25:Dt+(1-Dt)*Math.sin((k-.25)/.75*Math.PI/2),A=Je((b*2-1)*(z+.22),Math.sign(2*b-1)*z*C,_),E=i(M)+A,G=.016+(.012*Math.sin(E*6.1+M*4.1)*Math.sin(M*8.4)-.018*Math.cos((b-.5)*6.3))*(1-_)+(n?da(t,E,M):0);f.push(E,l(M)+G,M),v.push(A/z,G)}else{const k=Je(Math.sign(Math.cos(y))*Math.abs(Math.cos(y))**.72,Math.cos(y),_),C=D*(.68+.32*Math.sin(y)),A=-.08+(3.17+D*.65+.08*Math.sin(S*12))*Math.sin(y)**.71,E=.016+z*(1-Dt)*Cn(M,s),G=Je(A,(3.12-.016)*Math.sin(y)+.016,_)+(n?(E-.016)*(1-Math.sin(y)):0),q=_t(a-M,.12,2.6),ae=As(b);f.push(i(M)+Je(ae.x,k*(z+C),q),l(M)+Je(ae.y,G,q),M+.078*Math.sin(w*4.4+x*.31)*Math.sin(S*Math.PI)*(1-_)*q),v.push(k,G)}const I=.76+.19*Math.sin(x*.93+w*.78)+.043*Math.cos(w*13+x*18);if(d.push(I*(o?.27:.37),I*(o?.25:.35),I*(o?.32:.42)),x<p&&w<h){const k=x*(h+1)+w,C=k+h+1;m.push(k,k+1,C,k+1,C+1,C)}}}const u=new Ue;u.setIndex(m),u.setAttribute("position",new pe(f,3)),u.setAttribute("color",new pe(d,3)),u.setAttribute("sectionCoords",new pe(v,2)),u.computeVertexNormals();const g=u.toNonIndexed();if(u.dispose(),!o){const x=g.attributes.normal.clone(),S=L(0,0,0),M=L(0,0,0);g.computeVertexNormals();const w=g.attributes.normal;for(let b=0;b<w.count;b++)S.fromBufferAttribute(w,b),M.fromBufferAttribute(x,b),S.lerp(M,.33).normalize(),w.setXYZ(b,S.x,S.y,S.z)}return new we(g,e)}function Tr(){const t=new Le({color:"#7d8191",flatShading:!0,roughness:.86});return t.onBeforeCompile=e=>{e.uniforms.slateMap={value:Pn},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},t}function Va(t,e,o,n){const a=e?t.entrance:t.exit,s=e?1:-1,i=[],r=[],l=40;for(let f=0;f<5;f++)for(let m=0;m<=l;m++){const d=m/l,v=d*Math.PI,p=e?As(d):new xe(t.width(a)*Math.cos(v),.016+3.104*Math.sin(v));!e&&!o&&(p.x=t.width(a)*Math.sign(Math.cos(v))*Math.abs(Math.cos(v))**.72,p.y=-.08+3.17*Math.sin(v)**.71);const u=new xe(p.x,Math.max(0,p.y-(e?1.65:0))).normalize(),g=.48*Math.sin(7*v+.35)+.25*Math.sin(13*v+.8),x=[e?.22:o?.115:0,.69,1.78,3.45,3.9][f],S=[0,.055,.26,.48,.5][f]*g,M=p.x+u.x*(x+S)*(f>1?1.34:1),w=p.y+u.y*(x+S)-(1-Math.sin(v))**8*(f?.75:.2),b=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?S:0);if(i.push(t.center(a)+M,t.floor(a)+w,a+s*b),f&&m){const y=f*(l+1)+m,_=y-l-1;e?r.push(_-1,y-1,_,_,y-1,y):r.push(_-1,_,y-1,_,y,y-1)}}const h=new Ue;h.setAttribute("position",new pe(i,3)),h.setIndex(r),h.computeVertexNormals();const c=new we(h,n);return c.receiveShadow=!0,c.castShadow=!0,c}function qa(t){t.updateMatrixWorld(!0);const e=new Map;t.traverse(n=>{if(!n.isMesh)return;const a=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();a.applyMatrix4(n.matrixWorld),e.has(n.material)||e.set(n.material,[]),e.get(n.material).push(a)});const o=new ie;for(const[n,a]of e){const s=Mn(a);s&&V(o,s,n),a.forEach(i=>i.dispose())}return o}function zr(t){const e=Ce(407),o=[],n=[];for(let r=0;r<93;r++){const l=Je(t.entrance-.85,t.exit+1.5,e());o.push(t.center(l)+(e()-.5)*2.4,t.floor(l)+.18+e()*2.2,l),n.push(e()*15)}const a=new Ue;a.setAttribute("position",new pe(o,3)),a.setAttribute("phase",new pe(n,1));const s={value:0},i=new ke({transparent:!0,depthWrite:!1,blending:bt,uniforms:{clock:s},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new Ao(a,i),clock:s}}function _r(t,e,o=!1,n){const{entrance:a,exit:s,center:i,floor:r,width:l}=e,h=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((b,y)=>L(i(b)+(y%2?1:-1)*(l(b)-.31),r(b)+1.68,b)),c=Na(h,i(s),s,!1,o),f=Na(h,i(s),s,!0,o),m=Ga(e,f,!0,o);m.renderOrder=-1,t.add(Ga(e,c,!1,o),m);const d=new ie,v=Ce(813),p=Tr();t.add(Va(e,!0,o,p),Va(e,!1,o,p));function u(b,y,_,D,z,I){const k=be(d,b,y,_,D,z,I,p,v);return Mt(k,v(),v(),v(),v()),_>a-1&&y-z<r(a)+1.7&&n?.(k),k}for(const b of[a,s]){const y=b===a,_=b+(y?-.22:.15),D=r(b),z=i(b);for(const I of[-1,1])for(let k=0;k<4;k++){const C=z+I*(4.31+k*1.46),A=Je(4.8,2.7,k/3);u(C,D+A*.47,_+(y?-.58:.63),1.16+k*.28,A*.59,1.45+k*.28),u(C+.26*I,D+.43,_+(y?.42:-.48),1.17,.69,1.4)}for(let I=0;I<5;I++){const k=I-2,C=z+k*1.53;u(C,D+5.15+(.8-.17*Math.abs(k)),_+(y?-1:1),1.05,1.2+.18*(2-Math.abs(k)),1.63),y&&u(C+.23,D+5.53+(.35-.3*Math.abs(k)),_-1.1,1.18,1.22,1.66)}}for(let b=0;b<21;b++){const y=Je(a-1.7,s+1.4,b/20),_=i(y);u(_,r(y)+5,y,2.6,1.01,1.27);for(const D of[-1,1])u(_+D*4.55,r(y)+1.88,y,1.25,2.33,1.41)}const g=new ie,x=X("#43383b"),S=new Fe({color:new J(5.8,2.35,.51)}),M=new Fe({color:"#674136"});if(h.forEach(b=>{if(o&&b.z<-13.5)return;const y=Math.sign(b.x-i(b.z));V(g,new Ve(.09,.54,.3,1,.028),M,b.x+y*.2,b.y,b.z),V(g,new He(.081,.074,.23,9),S,b.x,b.y,b.z);for(const _ of[-1,1])V(g,new He(.1,.1,.047,9),x,b.x,b.y+_*.13,b.z);for(const _ of[0,2.094,4.188]){const D=b.x+.077*Math.cos(_),z=b.z+.077*Math.sin(_);Pe(g,L(D,b.y-.13,z),L(D,b.y+.13,z),.009,.009,x,5)}}),o){const b=(D,z)=>new xe((l(s)+z)*Math.cos(D),-.06+(3.1+z)*Math.sin(D)),y=["#888577","#aaa390","#99978c","#b6aa95"].map(D=>X(D));for(let D=0;D<21;D++){const z=D*Math.PI/21+.005,I=(D+1)*Math.PI/21-.005,k=D===10?.34:.24,C=new Ht([b(z,0),b(I,0),b(I,k),b(z,k)]),A=new so(C,{depth:D===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});V(g,A,y[D%4],i(s),r(s),s-.11)}const _=new Fe({color:new J(4.8,2.37,.65)});for(let D=-15.5;D>s+.3;D-=2.15)for(const z of[-1,1]){const I=.016+l(D)*(1-Dt)*Cn(D,s),k=Math.asin(kn((1.55-I)/(3.12-I),0,1)),C=i(D)+z*(l(D)*Math.cos(k)-.07),A=r(D)+1.55,E=Math.atan2(i(D+.05)-i(D-.05),.1),W=V(g,new Ve(.13,.19,.79,2,.035),x,C,A,D),G=V(g,new Ve(.06,.105,.64,2,.021),_,C-z*.073*Math.cos(E),A,D+z*.073*Math.sin(E));W.rotation.y=G.rotation.y=E}}const w=zr(e);return t.add(qa(d),qa(g),w.cloud),b=>{c.uniforms.clock.value=b,f.uniforms.clock.value=b,w.clock.value=b}}const Dr=["111111","011010","101101","110011","011010","101101","111111"],Ar=["1010101","1101011","1010101","1010101","1101011","1010101"];function Ir(t,e){const o=document.createElement("canvas"),n=document.createElement("canvas"),a=1600;o.width=n.width=a,o.height=n.height=a;const s=o.getContext("2d"),i=n.getContext("2d");s.scale(2,2),i.scale(2,2),s.lineJoin=s.lineCap=i.lineJoin=i.lineCap="round",s.fillStyle="#0a1029",s.fillRect(0,0,800,800);const r=s.createRadialGradient(401,415,45,401,415,375);r.addColorStop(0,"#26344d"),r.addColorStop(.6,"#17243d"),r.addColorStop(1,"#0a1029"),s.fillStyle=r,s.fillRect(0,0,800,800),s.fillStyle="#364454";for(let z=18;z<800;z+=18)for(let I=18;I<800;I+=18)s.fillRect(I,z,1.7,1.7);const l=z=>z.map(([I,k])=>[800-I,k]);function h(z,I,k){s.beginPath(),z.forEach(([C,A],E)=>s[E?"lineTo":"moveTo"](C,A)),s.strokeStyle=I,s.lineWidth=k,s.stroke()}function c(z,I){s.beginPath(),z.forEach(([k,C],A)=>s[A?"lineTo":"moveTo"](k,C)),s.closePath(),s.fillStyle=I,s.fill()}function f(z,I,k=5){h(z,"#100f25",k+8),h(z,"#38506a",k+3),h(z,I,k)}function m(z){const I=z.slice(1).map(([A,E],W)=>Math.hypot(A-z[W][0],E-z[W][1])),k=I.reduce((A,E)=>A+E,0);let C=0;for(let A=0;A<I.length;A++){const E=z[A],W=z[A+1],G=i.createLinearGradient(...E,...W),q=ae=>"rgb("+Math.round(ae/k*255)+",255,0)";G.addColorStop(0,q(C)),C+=I[A],G.addColorStop(1,q(C)),i.strokeStyle=G,i.lineWidth=4,i.beginPath(),i.moveTo(...E),i.lineTo(...W),i.stroke()}}const d=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],v="#69dfed",p="#af98fc",u="#e6a368",g=[...d,...l(d).reverse().slice(1)];c(g,"#10182e"),f(d,v,7),f(l(d),p,7);const x=[[183,165],[193,288],[212,308],[239,308],[251,294]],S=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[z,I]of[k=>k,l].entries()){const k=z?p:v;f(I(x),k,4.5),h(I(S),z?"#af6f9e":u,4);const C=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],A=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];f(I(C),k),f(I(A),k,5),h(I([[242,556],[273,556],[300,583],[319,583]]),z?"#a681d6":"#be805b",4)}const M=[60,87,116,141,159,176,188],w=[245,261,278,294,310,326,341],b=(z,I)=>{const k=(z-3)/3;return[400+k*M[I],w[I]+Math.abs(k)*(28-I*1.4)+Math.max(0,I-3)*4*(1-Math.abs(k))]};Dr.forEach((z,I)=>[...z].forEach((k,C)=>{k==="1"&&h([b(C,I),b(C+1,I)],I===3?"#ab9bd4":"#497c9d",I===3?4:3.4)})),Ar.forEach((z,I)=>[...z].forEach((k,C)=>{if(k==="1"){const A=b(C,I),E=b(C,I+1),W=(A[1]+E[1])*.5;h([A,[A[0],W],[E[0],W],E],C===3?"#dbad79":"#7096ba",4)}}));for(const[z,I]of[k=>k,l].entries()){const k=z?p:v,C=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];f(I(C),z?"#bc94d5":u,6);const A=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];c(I(A),"#090e20"),h(I(A),z?"#9d85d5":"#71b8c9",5);const E=I([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),W=s.createLinearGradient(0,377,0,426);W.addColorStop(0,"#bc7b36"),W.addColorStop(.48,"#ffd16a"),W.addColorStop(1,"#cca147"),c(E,W),c(I([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),c(I([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),h(I([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),k,4),h(I([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),z?"#ae8ace":"#aadcdf",4.7),h(I([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const ee=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[le,se]of ee.entries()){const Me=I(se);f(Me,le===0?k:le===1?"#8cabc8":"#6971a3",le===0?5.2:3.5);const[me,We]=Me.at(-1);s.fillStyle=le===0?k:"#8497bd",s.fillRect(me-3,We-3,6,6)}m(I(ee[0]).reverse()),m(I(C)),h(I([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),h(I([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}c([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),h([[375,455],[425,455]],"#f3ba9b",4),h([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),f([[172,154],[278,249],[278,267],[293,280],b(0,2)],"#e0aa73",4);const y=new co(o),_=new co(n);y.colorSpace=yt,y.anisotropy=_.anisotropy=8;const D=new Fe({map:y});return D.customProgramCacheKey=()=>"smush-circuit-portrait",D.onBeforeCompile=z=>{z.uniforms.routeMask={value:_},z.uniforms.muralTime=t,z.uniforms.expression=e,z.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;uniform vec4 expression;
`+z.fragmentShader,z.fragmentShader=z.fragmentShader.replace("#include <map_fragment>",`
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
    `)},D}class Zt extends we{constructor(e,o={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new gi;const n=this,a=o.color!==void 0?new J(o.color):new J(8355711),s=o.textureWidth||512,i=o.textureHeight||512,r=o.clipBias||0,l=o.shader||Zt.ReflectorShader,h=o.multisample!==void 0?o.multisample:4,c=new la,f=new re,m=new re,d=new re,v=new ot,p=new re(0,0,-1),u=new Rt,g=new re,x=new re,S=new Rt,M=new ot,w=this.camera,b=new io(s,i,{samples:h,type:ro}),y=new ke({name:l.name!==void 0?l.name:"unspecified",uniforms:fo.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=b.texture,y.uniforms.color.value=a,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(_,D,z){if(m.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(z.matrixWorld),v.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(v),g.subVectors(m,d),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(m),v.extractRotation(z.matrixWorld),p.set(0,0,-1),p.applyMatrix4(v),p.add(d),x.subVectors(m,p),x.reflect(f).negate(),x.add(m),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(v),w.up.reflect(f),w.lookAt(x),w.far=z.far,w.updateMatrixWorld(),w.projectionMatrix.copy(z.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(n.matrixWorld),c.setFromNormalAndCoplanarPoint(f,m),c.applyMatrix4(w.matrixWorldInverse),u.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const k=w.projectionMatrix;S.x=(Math.sign(u.x)+k.elements[8])/k.elements[0],S.y=(Math.sign(u.y)+k.elements[9])/k.elements[5],S.z=-1,S.w=(1+k.elements[10])/k.elements[14],u.multiplyScalar(2/u.dot(S)),k.elements[2]=u.x,k.elements[6]=u.y,k.elements[10]=u.z+1-r,k.elements[14]=u.w,n.visible=!1;const C=_.getRenderTarget(),A=_.xr.enabled,E=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(b),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(D,w),_.xr.enabled=A,_.shadowMap.autoUpdate=E,_.setRenderTarget(C);const W=z.viewport;W!==void 0&&_.state.viewport(W),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}Zt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const xn=3,Oa=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Xo(t,e){return new Fe({color:new J(t).multiplyScalar(e)})}function Is(t,e,o,n,a,s){const i=new we(e,o);return i.position.set(n,a,s),i.layers.enable(xn),t.add(i),i}function lt(t,e,o,n,a,s,i,r,l=.08){return Is(t,new Ve(s,i,r,1,Math.min(l,s*.25,i*.25,r*.25)),e,o,n,a)}function Xa(t,e,o,n,a,s){const i=new ke({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new J(o)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),r=new we(new je(t,e),i);return r.position.set(n,a,s),r.renderOrder=3,r}function Lr(t,e){const o=new Le({color:t,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),n=new J(e%2===1?"#79547b":"#506c9e"),a=new J(e%2===1?"#361a58":"#263d6b");return o.customProgramCacheKey=()=>"maze-tower",o.onBeforeCompile=s=>{s.uniforms.towerRim={value:n},s.uniforms.towerDusk={value:a},s.vertexShader=`varying vec3 cityWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},o}function Rr(t,e,o){const n=new ie,a=Ce(40404),s=Oa.map(M=>Xo(M,2.48)),i=Oa.map(M=>Xo(M,.74)),r=["#171e38","#231d36","#15223b","#201e39"].map(Lr),l=["#2d3065","#353072","#323874","#293664"].map(M=>Xo(M,.77)),h=["#345488","#6b49a6","#235777","#a75f58"].map(M=>Xo(M,.79)),c=new Map;function f(M,w,b,y,_,D,z){c.has(M)||c.set(M,[]),c.get(M).push({x:w,y:b,z:y,sx:_,sy:D,sz:z})}function m(M,w,b,y,_,D,z=0){const I=D>=30,k=(I?l:r)[D%4],C=D*7%5,A=b*(.39+.29*a()),E=y*(.14+.2*a()),W=z+y*.38;lt(n,k,M,W,w,b,y*.76,_,.16),lt(n,k,M+b*.09,z+y*.77,w-.39,b*.79,y*.35,_*.9,.15),lt(n,k,M-b*.07,z+y*.92+E*.1,w-.43,A,E,_*.7,.19),f(i[C],M-b*.07,z+y*.92+E*.61,w-.43,A*.98,.075,_*.7);const G=2+D%3;for(let ee=0;ee<G;ee++){const le=z+y*(.22+.21*ee);f(i[(C+1)%5],M,le,w+_*.502,b*1.02,.045,.036),ee%2===0&&f(i[C],M+b*.498,le,w,.038,.047,_*.98)}for(const ee of[-1,1]){const le=M+ee*b*.394;f(s[C],le,z+y*.36,w+_*.514,.045,y*.63,.033),D%3!==1&&f(i[(C+1)%5],le+ee*.12,z+y*.39,w+_*.518,.023,y*.56,.023)}const q=Math.max(5,Math.round(y*.86)),ae=3+Math.floor(b*.65);for(let ee=0;ee<q;ee++)for(let le=0;le<ae;le++){if(a()>.77)continue;const se=(le+.5)/ae-.5,Me=z+(ee+.95)/q*y*.69,me=a()>.895?(I?i:s)[(D+le)%5]:h[(D+ee)%4];f(me,M+se*b*.76,Me,w+_*.503,b/ae*.44,.093+a()*.096,.019),D%4===2&&le===ae-1&&ee%3===0&&f(i[C],M+b*.506,Me,w+.08,.02,.12,_*.57)}if(D%3===1){const ee=y*.14;f(i[C],M+b*.12,z+y+ee*.53,w-.43,.037,ee,.037),f(s[C],M+b*.12,z+y+ee*1.04,w-.43,.085,.09,.085)}}for(let M=0;M<22;M++){const w=-51+M*4.79+(a()-.5)*2.7,b=-78-a()*10,y=2.65+a()*3.5,_=11+a()*15;m(w,b,y,_,2.4+a()*3.1,M+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([M,w,b,y],_)=>m(M,w,b,y,3.6+_%3*.75,_+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([M,w,b,y],_)=>m(M,w,b,y,2.1+_%2*1,_,e-1.3));for(const[M,w,b,y]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){lt(n,r[0],M,w,b,y,.5,1.46,.14),f(i[0],M,w+.13,b+.737,y,.042,.034),f(i[3],M,w-.175,b+.737,y,.027,.027);for(let _=0;_<Math.round(y*1.5);_++){const D=M-y*.48+_*.64;f(h[_%4],D,w+.012,b+.747,.39,.15,.022)}}for(const[M,w,b,y,_,D]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){lt(n,r[0],M,w,b,y,_,.16,.12);for(const k of[-1,1])f(i[D],M+k*y*.47,w,b+.103,.029,_*.86,.026),f(i[D],M,w+k*_*.435,b+.103,y*.86,.029,.026);const z=new tt(Math.min(y,_)*.22,.022,7,30);Is(n,z,s[D],M,w+_*.12,b+.115).scale.set(1,.74,1);for(let k=0;k<4;k++)f(k%2?s[D]:i[D],M-.12+k*.1,w-_*.205,b+.115,.063,.105+k*.027,.021)}const p=o(n);for(const M of p.children)M.castShadow=M.receiveShadow=!1,M.layers.enable(xn);t.add(p);const u=new ot,g=new Ft,x=new Io(1,1,1);for(const[M,w]of c){const b=new ut(x,M,w.length);b.layers.enable(xn),w.forEach(({x:y,y:_,z:D,sx:z,sy:I,sz:k},C)=>{g.position.set(y,_,D),g.scale.set(z,I,k),g.updateMatrix(),u.copy(g.matrix),b.setMatrixAt(C,u)}),t.add(b)}t.add(Xa(94,18,"#3830a6",-3,1.5,-76.5),Xa(58,12,"#5634a8",0,1.6,-61.5));const S=[];for(let M=0;M<13;M++){const w=new ie,b=M%5;lt(w,r[0],0,0,0,.82,.15,.31,.055),lt(w,s[b],.13,.008,.162,.3,.05,.032,.01),lt(w,i[b],-.79,-.012,0,1.36,.019,.048,.006),lt(w,s[b],-.42,-.013,0,.64,.032,.051,.008),lt(w,s[(b+1)%5],.33,.014,0,.15,.06,.17,.018),t.add(w),S.push({hull:w,band:M%3,bias:M<3?[.46,.56,.38][M]:a(),speed:.026+a()*.022,near:M<3,direction:M%3===0?-1:1})}return M=>{for(const{hull:w,band:b,bias:y,speed:_,direction:D,near:z}of S){const I=(y+M*_)%1,k=(z?-48.5-b*1.28:-57-b*7.1)+Math.sin(I*Math.PI)*2.3,C=e+(z?4.9+b*1.08:5.8+b*5.4)+y*1.4;w.position.set((I-.5)*(z?60:95)*D,C,k),w.rotation.y=D>0?0:Math.PI}}}function Er(t,e,o,n){const a=new mn(n),s=Zt.ReflectorShader,i=new Zt(a,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:s.uniforms,vertexShader:`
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
      `}}),r=i.onBeforeRender;return i.onBeforeRender=function(l,h,c){c===e&&c.position.z<-20.5&&r.call(this,l,h,c)},i.camera.layers.set(xn),i.position.set(0,o+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=bt,i.material.depthWrite=!1,i.renderOrder=1,t.add(i),i.camera}const _o=4,Tn=2.54,zn=1.64;function Br(t,e){const o=Math.floor(e/zn);return[Math.floor(t/Tn+Math.abs(o%2)*.5),o]}const Fr=5.35,Ho=-36.05,Ls=1.55,Rs=6.95,Es=(Ls+Rs)/2,Ha=Es-2.175,Wr=Es+2.175,tn=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],on=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],$n=[[8.7,-47],[-9,-47],[-9,-26]],Ur=[[0,1.28,tn],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,on],[2,1.46,$n],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Ho],[Ha,Ho]]],[2,Fr,[[Ha,Ho],[Wr,Ho]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],nn=Ur.flatMap(([t,e,o,n=!1])=>o.slice(1).map(([a,s],i)=>{const[r,l]=o[i],h=Math.hypot(a-r,s-l);return{ax:r,az:l,bx:a,bz:s,dx:(a-r)/h,dz:(s-l)/h,length:h,zone:t,h:e,mural:n,bays:n?1:Math.max(1,Math.round(h/2.95))}}));function jr(t,e){return nn.some(({ax:o,az:n,dx:a,dz:s,length:i})=>{const r=Math.max(0,Math.min(i,(t-o)*a+(e-n)*s));return Math.hypot(t-o-a*r,e-n-s*r)<.63})}function Nr(t,e){const a=new Uint8Array(491520),s=e.map(c=>new J(c)),i=16,r=384/i,l=Array.from({length:r*320/i},()=>[]);for(const c of t){const{ax:f,az:m,bx:d,bz:v}=c,p=Math.max(0,Math.floor((Math.min(f,d)-6+12)/32*r)),u=Math.min(r-1,Math.floor((Math.max(f,d)+6+12)/32*r)),g=Math.max(0,Math.floor((Math.min(m,v)-6+51)/30*320/i)),x=Math.min(320/i-1,Math.floor((Math.max(m,v)+6+51)/30*320/i));for(let S=g;S<=x;S++)for(let M=p;M<=u;M++)l[S*r+M].push(c)}for(let c=0;c<320;c++)for(let f=0;f<384;f++){const m=-12+32*(f+.5)/384,d=-51+30*(c+.5)/320;let v=.008,p=.007,u=.024,g=6;for(const S of l[Math.floor(c/i)*r+Math.floor(f/i)]){const{ax:M,az:w,dx:b,dz:y,length:_,zone:D}=S,z=H.clamp((m-M)*b+(d-w)*y,0,_),I=m-M-b*z,k=d-w-y*z,C=Math.sqrt(I*I+k*k);if(g=Math.min(g,C),C>5.6)continue;const A=Math.max(0,C-.44),E=(.62+.38*Math.cos(z/_*S.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-A*A*.64)+.16*Math.exp(-A*.78)),W=s[D];v+=W.r*E,p+=W.g*E,u+=W.b*E}const x=(c*384+f)*4;a[x]=Math.min(255,v*195),a[x+1]=Math.min(255,p*195),a[x+2]=Math.min(255,u*195),a[x+3]=Math.round(Math.min(1,g/6)*255)}const h=new ms(a,384,320,vi);return h.minFilter=h.magFilter=gs,h.needsUpdate=!0,h}function Gr(t,e,o){const n=new Le({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return n.customProgramCacheKey=()=>"maze-machined-deck",n.onBeforeCompile=a=>{a.uniforms.irradiance={value:t},a.uniforms.deckClock=e,a.uniforms.trailTile=o,a.vertexShader=`varying vec3 deckWorld;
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
    `)},n}function Vr(t,e,o,n){return new ke({uniforms:{clock:n,ink:{value:new J(t)},fringe:{value:new J(e)}},vertexShader:`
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
      }`})}function qr(t,e){return new ke({uniforms:{clock:t,well:e},vertexShader:`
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
    }`})}function Or(t,e,o){t.customProgramCacheKey=()=>"maze-anodized-metal",t.onBeforeCompile=n=>{n.uniforms.mazeLight={value:e},n.uniforms.deckY={value:o},n.vertexShader=`varying vec3 casingWorld;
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
    `)}}const So=["#29dcf2","#846cff","#cf50af","#a78ada"],Xr=["#8984ff","#ee8cdb","#ff93c4","#ffca82"];function Kt(t,e=1){return new Fe({color:new J(t).multiplyScalar(e)})}function $t(t,e,o){return new Le({color:t,roughness:e,metalness:o,envMapIntensity:.67})}function Hr(t,e,o){const n=t*.5,a=e*.5,s=Math.min(o,e*.4,t*.21),i=new Ht;return i.moveTo(-n+s,-a),i.lineTo(n-s*.42,-a),i.lineTo(n,-a+s*.42),i.lineTo(n,a-s),i.lineTo(n-s,a),i.lineTo(-n+s*.42,a),i.lineTo(-n,a-s*.42),i.lineTo(-n,-a+s),i.closePath(),i}function Zr(t,e,o,n){const a=e.terrace,s=new ie,i=new Map,r={value:0},l=$t("#263351",.37,.56),h=$t("#465473",.36,.63),c=$t("#121b32",.46,.41),f=$t("#848aa2",.27,.72),m=["#22586c","#494580","#664060","#665460"].map(R=>$t(R,.32,.55)),d=So.map(R=>Kt(R,2.2)),v=So.map(R=>Kt(R,.63)),p={tile:{value:new Rt},well:{value:0},cat:{value:new Rt(0,0,0,0)}},u=$t("#101044",.59,.18),g=Kt("#79a0ff",1.64),x=Ir(r,p.cat),S=So.map((R,j)=>Vr(R,Xr[j],j,r)),M=Nr(nn,So),w=Gr(M,r,p.tile);for(const R of[l,h,c,f,...m])Or(R,M,a);const b=new Map,y=new Map,_=new ie,D=new ie;let z=i;function I(R,j,F,U,Y,Z=0){Z&&R.rotateY(Z),R.translate(F,U,Y),z.has(j)||z.set(j,[]);const te=R.index?R.toNonIndexed():R;z.get(j).push(te),R.index&&R.dispose()}function k(R,j,F,U,Y,Z,te,de=.025,oe=0){const ye=de?new Ve(U,Y,Z,1,Math.min(de,U*.24,Y*.24,Z*.24)):new Io(U,Y,Z);I(ye,te,R,j,F,oe)}const C=e.center(e.exit),A=-26.26,E=[[C-2.63,A],[C+2.63,A]],W=[...tn,...E,...on,...$n.slice(1,-1)],G=new Ht(W.map(([R,j])=>new xe(R,-j))),q=new so(G,{depth:.56,bevelEnabled:!1});q.rotateX(-Math.PI/2),I(q,l,0,a-.56,0);const ae=new mn(G);ae.rotateX(-Math.PI/2),I(ae,w,0,a+.003,0);function ee(R,j){let F=!1;for(let U=0,Y=W.length-1;U<W.length;Y=U++){const[Z,te]=W[U],[de,oe]=W[Y];te>j!=oe>j&&R<Z+(j-te)*(de-Z)/(oe-te)&&(F=!F)}return F}const le=[[tn.at(-1),E[0]],[E[1],on[0]]];for(const[[R,j],[F,U]]of le){const Y=Math.hypot(F-R,U-j),Z=-Math.atan2(U-j,F-R);k((R+F)/2,a+.16,(j+U)/2,Y,.32,.18,h,.03,Z),k((R+F)/2,a+.325,(j+U)/2,Y,.022,.11,g,.008,Z)}k(C,a-.17,-24.65,5.55,.34,4.76,l),k(C,a-.047,-24.65,5.5,.098,4.73,w),k(2.5,a-.94,-40,47,.18,39,Kt("#10122f"),.07);for(const R of[-1,1]){const j=C+R*2.63;k(j,a+.19,-24.59,.19,.38,4,h),k(j,a+.39,-24.59,.08,.035,3.98,d[0],.012)}function se(R,j,F,U,Y,Z,te,de,oe,ye){const Re=Hr(Z,te,de),ze=oe?new so(Re,{depth:oe,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new mn(Re);if(!oe){const ge=ze.attributes.uv,ce=ze.attributes.position;for(let Se=0;Se<ce.count;Se++)ge.setXY(Se,ce.getX(Se)/Z+.5,ce.getY(Se)/te+.5)}I(ze,ye,R.ax+R.dx*j-R.dz*U*Y,a+F,R.az+R.dz*j+R.dx*U*Y,-Math.atan2(R.dz,R.dx)+(Y<0?Math.PI:0))}for(const R of nn){z=R.mural?y:i;const{ax:j,az:F,bx:U,bz:Y,length:Z,dx:te,dz:de,h:oe,zone:ye,bays:Re}=R,ze=-Math.atan2(de,te),ge=(ce,Se,Ee,Be,_e,at,Qe,St)=>k(j+te*ce-de*Ee,a+Se,F+de*ce+te*Ee,Be,_e,at,Qe,St,ze);ge(Z*.5,oe*.5,0,Z+.18,oe,.61,c,.08),ge(Z*.5,.12,0,Z+.26,.23,.87,l,.055),ge(Z*.5,oe-.04,0,Z+.23,.15,.79,u,.045);for(const ce of[-1,1]){ge(Z*.5,.185,.418*ce,Z+.17,.043,.035,v[ye],.009),ge(Z*.5,oe+.043,.377*ce,Z+.25,.051,.075,g,.012);const Se=Z/Re;for(let Ee=0;Ee<Re;Ee++){const Be=(Ee+.5)*Se,_e=Se-.11;if(se(R,Be,oe*.52,.309,ce,_e,oe*.8,.22,.059,m[ye]),_e<.84)continue;if(R.mural){se(R,Be,oe*.54,.392,ce,_e*.963,oe*.83,.23,.031,h),se(R,Be,oe*.54,.445,ce,_e*.93,oe*.79,.19,0,x);continue}const at=_e*.87,Qe=oe*.33,St=oe*.62;se(R,Be,St,.388,ce,at,Qe,.18,.027,f),se(R,Be,St,.435,ce,at-.065,Qe-.047,.15,0,c),se(R,Be,St,.437,ce,at-.18,Qe-.129,.12,0,S[ye]),se(R,Be-.025,oe*.304,.392,ce,_e*.86,oe*.165,.1,.048,l),se(R,Be,oe*.848,.386,ce,_e*.9,oe*.092,.064,.042,h);const Fo=Be+ce*_e*.24;ge(Fo,oe*.298,.452*ce,_e*.21,.031,.018,d[ye],.006);for(let kt=0;kt<3;kt++)ge(Be-ce*(_e*.3-kt*.073),oe*.305,.451*ce,.027,oe*.08,.014,c,.004)}}for(const[ce,Se]of[[j,F],[U,Y]])k(ce,a+oe*.5,Se,.6,oe+.01,.6,l,.095,ze),k(ce,a+oe+.047,Se,.8,.048,.8,g,.022,ze),k(ce,a+oe+.075,Se,.64,.026,.64,u,.014,ze)}z=i;for(const R of nn.filter(({length:j,h:F,zone:U})=>j>3.8&&F>=1.8&&U<2)){const{ax:j,az:F,dx:U,dz:Y,length:Z,h:te,zone:de}=R,oe=-Math.atan2(Y,U),ye=Math.min(2.44,Z*.52),Re=Z*.19,ze=7;for(let ge=0;ge<ze;ge++){const ce=ge/(ze-1),Se=Re+ce*ye,Ee=.17+.53*Math.sin(ce*Math.PI*.78),Be=new Ve(.095,Ee,.49,1,.031);Be.rotateZ(-.38);const _e=j+Se*U,at=F+Se*Y;I(Be,h,_e,a+te+Ee*.41,at,oe),k(_e+.16*Ee*U,a+te+Ee*.85,at+.16*Ee*Y,.107,.034,.43,ge===ze-1?d[de]:v[de],.007,oe)}}const Me=new re(.2126,.7152,.0722),me=Kt(So[1],2.2),We=R=>new re(R.color.r,R.color.g,R.color.b).dot(Me);me.color.multiplyScalar(We(d[0])/We(me));function Oe(R,j,F,U,Y,Z){const te=[[0,0],[.35,0],[.35,F-.99],[.98,F-.38],[U,F-.38],[U+.2,F-.17],[U+.2,F],[.8,F],[0,F-.83]],de=new Ht;te.forEach(([Re,ze],ge)=>de[ge?"lineTo":"moveTo"](Re*Y,ze)),de.closePath();const oe=new so(de,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});I(oe,l,R,a,j-.16);const ye=[[.22,.36],[.22,F-.93],[.9,F-.25],[U+.03,F-.25]];for(let Re=1;Re<ye.length;Re++){const[ze,ge]=ye[Re-1],[ce,Se]=ye[Re],Ee=new Ve(Math.hypot(ce-ze,Se-ge)+.016,.048,.042,1,.012);Ee.rotateZ(Math.atan2(Se-ge,(ce-ze)*Y)),I(Ee,Z,R+(ze+ce)*.5*Y,a+(ge+Se)*.5,j+.244)}return{x:R+.15*Y,z:j}}z=b;const he=[];for(const[R,j,F]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])he.push(Oe(Ls,R,j,F,1,d[0]),Oe(Rs,R,j,F,-1,me));z=i;const nt=new He(1.62,1.62,.018,72);I(nt,h,2.9,a+.013,-39.7);const Ne=new ho(1.48,88);Ne.rotateX(-Math.PI*.5),I(Ne,qr(r,p.well),2.9,a+.026,-39.7);for(let R=0;R<32;R++){const j=Math.PI*2*R/32;k(2.9+1.55*Math.cos(j),a+.025,-39.7+1.55*Math.sin(j),R%4===0?.085:.045,.012,.025,R%4===0?d[3]:f,.002,-j)}const Te={x:3.55,y:a+6.08,z:-50.65},Ye=(R,j,F)=>I(new tt(R,j,12,108),F,Te.x,Te.y,Te.z);Ye(2.73,.185,l),Ye(2.75,.066,Kt("#87f1ff",2.15)),Ye(2.48,.034,d[1]);for(let R=0;R<3;R++){const j=new tt(3.03,.037,7,48,Math.PI*.41);j.rotateZ(R*Math.PI*(2/3)+.45),I(j,R===1?d[3]:d[2],Te.x,Te.y,Te.z+.19)}for(let R=0;R<8;R++){const j=R*Math.PI*.25-.13,F=Te.x+Math.cos(j)*2.72,U=Te.y+Math.sin(j)*2.72,Y=new Ve(.18,.37,.37,2,.042);Y.rotateZ(j),I(Y,h,F,U,Te.z+.045)}const Ge=new ie;for(const[R,j]of[[.79,v[2]],[1.06,d[0]]]){const F=new we(new tt(R,.022,7,52),j);F.rotation.x=R,Ge.add(F)}const qe=new we(new go(.41,1),d[2]);qe.scale.y=1.57,Ge.add(qe),Ge.traverse(R=>R.layers.enable(3)),Ge.position.set(Te.x,Te.y,Te.z),s.add(Ge),s.add(_,D);for(const[R,j]of[[i,s],[b,_],[y,D]])for(const[F,U]of R){const Y=Mn(U);if(!Y)throw new Error("Could not merge maze geometry.");const Z=new we(Y,F);Z.receiveShadow=F===w||F===l,F!==w&&Z.layers.enable(3),j.add(Z),U.forEach(te=>te.dispose())}s.traverse(R=>R.layers.enable(_o)),t.traverse(R=>{R.isLight&&R.layers.enable(_o)});const dt=Rr(s,a,n),K=Er(s,o,a,G);return t.add(s),{reflections:s.children.filter(R=>R.isInstancedMesh&&K.layers.test(R.layers)).map(R=>({object:R,view:K})),overhead(R){_.visible=R<.95,D.scale.y=1-.61*R,D.position.y=a*(1-D.scale.y)},signal:p,outerRim:[E[1],...on,...$n.slice(1,-1),...tn,E[0]],onFloor(R,j){return j>=A?Math.abs(R-C)<2.43:ee(R,j)},blocked(R,j){for(const[[F,U],[Y,Z]]of le){const te=Y-F,de=Z-U,oe=H.clamp(((R-F)*te+(j-U)*de)/(te*te+de*de),0,1);if(Math.hypot(R-F-te*oe,j-U-de*oe)<.29)return!0}return j>-26.75&&j<-22.43&&Math.abs(Math.abs(R-C)-2.63)<.26||he.some(F=>Math.abs(F.x-R)<.36&&Math.abs(F.z-j)<.39)?!0:jr(R,j)},update(R){r.value=R,dt(R),Ge.rotation.set(.19*Math.sin(R*.4),R*.36,R*.17)}}}const{lerp:At}=H,ue=t=>Math.sin(Math.PI*t),Pt=t=>new J(t);function Yr(){const e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let a=0;a<64;a++){const s=Math.cos(a*Math.PI*.5),i=Math.cos(n*Math.PI*.5),r=(Math.floor(a/4)+Math.floor(n/4))%2,l=Math.round(244+(r?s+.34*i:i+.34*s)*6+Math.sin((a*3+n)*Math.PI/16)*1.8);e.set([l,l,l,255],(n*64+a)*4)}const o=new ms(e,64,64);return o.wrapS=o.wrapT=bi,o.repeat.set(6,5),o.magFilter=gs,o.minFilter=wi,o.generateMipmaps=!0,o.anisotropy=4,o.colorSpace=yt,o.needsUpdate=!0,o}function Ct(t,e,o,n,a,s){const i=new je(1,1,o,n),r=i.attributes.position,l=i.attributes.uv,h=[];for(let c=0;c<r.count;c++){const f=l.getX(c),m=l.getY(c),d=a(f,m),v=s(f,m);r.setXYZ(c,d.x,d.y,d.z),h.push(v.r,v.g,v.b)}return i.setAttribute("color",new pe(h,3)),i.computeVertexNormals(),V(t,i,e)}function Xe(t,e,o,n,a=22){const s=Array.from({length:a+1},(i,r)=>e(r/a));return V(t,new Ke(new Ze(s),a*2,o,6,!1),n)}function ct(t,e,o){const n=At(1.6,1.75,o)-.125*ue(o),a=.18+.065*(1-ue(o))+.029*Math.cos(4*Math.PI*o),s=o+.26*(1-e),i=(.082*Math.sin(4*Math.PI*s)+.031*Math.sin(8*Math.PI*s+.5))*ue(e)*(.38+.62*ue(o)),r=o-(.1+.48*(1-e)),l=.08*(Math.exp(-(r*r)/.006)-.58*Math.exp(-((r+.1)**2)/.012))*ue(e),h=.05*ue(e)+i+l;return L(t*(e*(1.19-.074*ue(o))+.77*h),At(n,a,e)-.05*ue(e)+.61*h,At(-1.09,1.12,o)+.043*ue(e)*(2*o-1))}function ko(t,e,o){const n=ct(t,o,1),a=Math.exp(-((o-.66)**2)/.022),s=n.x*(.52+.34*a),i=.087*Math.sin(e*3*Math.PI+o*1.35)*ue(e)*ue(o)*(1-.68*a);return L(At(n.x,s,e),n.y-.072*e*o+.035*i,n.z+.026+.107*e*o+i)}function Qr(t){const e=new ie,o=Yr(),n=new Le({map:o,vertexColors:!0,side:Ie,roughness:.89,bumpMap:o,bumpScale:.0014}),a=n.clone();a.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},a.customProgramCacheKey=()=>"backlit-tent-door";const s=Pt("#af462a"),i=Pt("#e97b41"),r=Pt("#ff9a52"),l=Pt("#653b36"),h=Pt("#a3543e"),c=X("#bc673c"),f=X("#753f32"),m=X("#c9a478"),d=X("#76462f"),v=X("#586162"),p=V(e,new Ve(2.22,.14,2.1,2,.046),X("#513c39"),0,.095,-.015);p.name="Groundsheet and raised floor";for(const y of[-1,1]){Ct(e,n,32,40,(A,E)=>ct(y,A,E),(A,E)=>{const W=.16+.32*A+.14*ue(E)+.07*Math.sin(4*Math.PI*(E+.26*(1-A)))*ue(A),G=Math.exp(-((E-(.63-.45*A))**2)/.018)*ue(A),q=Math.exp(-((E-(.49-.42*A))**2)/.014)*ue(A);return i.clone().lerp(s,W+.44*G).lerp(r,.21*(1-A)+.12*E+.37*q)}),Ct(e,n,6,28,(A,E)=>{const W=ct(y,1,E);return W.x-=y*.085*(1-A),W.y=At(t(W.x,W.z)-.013,W.y,A),W},(A,E)=>l.clone().lerp(h,.12+.51*A+.09*ue(E))),Xe(e,A=>ct(y,1,A),.016,f);for(const A of[.33,.69])Xe(e,E=>{const W=ct(y,E,A);return W.x+=y*.004,W.y+=.004,W},.006,c);Ct(e,n,20,25,(A,E)=>ko(y,A,E),(A,E)=>i.clone().lerp(s,.25+.37*ue(A)*ue(E)).lerp(r,.09+.19*A)),Xe(e,A=>ko(y,1,A),.012,c),Xe(e,A=>ko(y,0,A),.014,f);const _=ko(y,.6,.66);Pe(e,_.clone().add(L(-.062,-.016,.016)),_.clone().add(L(.062,.016,.016)),.011,.011,m);const D=(A,E)=>Math.sin(2*Math.PI*(A*(1.72+.34*E)+.23*Math.sin(E*3.3)+.36*E+.046*y)),z=(A,E)=>{const W=.99*(1-E)+.008,G=Math.max(0,1-E/.67),q=.35*G**.86*(1+.11*Math.sin(8*E+y)),ae=D(A,E)*ue(A)*(.24+.76*ue(.93*E))*(1-.65*E);return L(y*At(q,W,A),.147+1.4*E+.02*ae,.838+.037*ue(E)+.092*ae-.068*G*(1-A))},I=Pt("#9e4227"),k=Pt("#ed8b2f"),C=Pt("#ffd46b");Ct(e,a,36,32,z,(A,E)=>{const W=z(A,E),G=Math.exp(-((W.x+.08)**2/.37+(W.y-.58)**2/.34)),q=.26+.46*G+.26*D(A,E)*ue(A)+.08*E;return I.clone().lerp(k,q).lerp(C,G*(.29+.23*D(A,E)))}),Xe(e,A=>z(1,A),.011,c),Xe(e,A=>z(0,A*.67),.008,d),y===1&&Xe(e,A=>z(0,.67+A*.33),.006,c),Xe(e,A=>z(A,0),.013,f),Ct(e,n,6,16,(A,E)=>{const W=z(1,E);return W.x-=y*.1*ue(A)*ue(E),W.z-=A*1.8,W.y-=.058*A*E,W},(A,E)=>s.clone().lerp(l,.2+.37*A+.26*(1-E)));for(const A of[0,1]){Ct(e,n,6,8,(G,q)=>{const ae=A===1?1-G*(.124*(1-q)+.002):G*(.124*(1-q)+.002),ee=ct(y,.84+.15*(1-q),ae);return ee.x+=y*.006,ee.y+=.004,ee},(G,q)=>h.clone().lerp(s,.34+.2*q));const E=ct(y,.97,A),W=L(y*1.44,0,A===1?1.36:-1.27);W.y=t(W.x,W.z)+.027,Xe(e,G=>E.clone().lerp(W,G).add(L(0,-.025*ue(G),0)),.007,m,6),Pe(e,W.clone().add(L(0,-.054,0)),W.clone().add(L(y*.022,.043,.01)),.011,.01,v)}}Ct(e,n,64,6,(y,_)=>{const D=2*y-1,z=ct(Math.sign(D),Math.abs(D),0);return z.x-=D*.085*(1-_),z.z+=.026*ue(y)*ue(_),z.y=At(t(z.x,z.z)-.013,z.y,_),z},(y,_)=>h.clone().lerp(i,.14+.32*_));for(const y of[-1,1])Xe(e,_=>ct(y,_,0),.012,f,32),Ct(e,n,10,8,(_,D)=>{const z=ko(y,_,1),I=z.x*(.93+.07*D),k=z.z-.14*(1-D)-.02;return L(I,At(t(I,k)-.012,z.y,D),k)},(_,D)=>l.clone().lerp(h,.42*D));const u=X("#526868"),g=X("#415658");V(e,new Ve(.52,.075,1.38,3,.035),u,-.42,.198,-.12);for(const y of[-.64,-.39,-.14,.11,.36])Xe(e,_=>L(-.666+.493*_,.235+.004*ue(_),y+.016*ue(_)),.0035,g,8);const x=V(e,new He(.094,.094,.5,22),u,-.42,.28,-.69);x.rotation.z=Math.PI*.5;const S=-.055,M=.49,w=X("#574536");V(e,new He(.074,.081,.035,12),w,S,.18,M);const b=new Le({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return V(e,new xi(.049,.059,3,12),b,S,.267,M),V(e,new ia(.077,.047,12),w,S,.351,M),Xe(e,y=>L(S+.057*Math.cos(y*Math.PI),.346+.071*Math.sin(y*Math.PI),M),.005,w,14),Xe(e,y=>ct(1,0,y),.017,c),e}function Kr(){const t=new ie,e={value:0},o=Ce(97),n=new ke({uniforms:{time:e},side:Ie,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let a=0;a<8;a++){const s=a*2.4,i=a===0?0:.2*o(),r=a===0?.88:.28+.48*o(),l=new He(.003,.11+.035*o(),r,9,8,!0),h=l.attributes.position;for(let f=0;f<h.count;f++){const m=l.attributes.uv.getY(f),d=1+.74*Math.sin(Math.PI*m);h.setXYZ(f,h.getX(f)*d+.1*Math.sin(s)*m*m,h.getY(f)+r/2,h.getZ(f)*d+.14*Math.cos(s)*m*m)}const c=new we(l,n);c.position.set(i*Math.sin(s),0,i*Math.cos(s)),t.add(c)}return{group:t,time:e}}const an={west:-19.5,east:17.5,south:21.5,north:-16},no={x:-6.45,z:-10.5};function $r(t,e){const{west:o,east:n,south:a,north:s}=an;if(!e)return[[o,a],[n,a],[n,s],[o,s]];const i=[],r=[];for(let l=0;l<=16;l++){const h=H.lerp(t.entrance,t.exit,l/16),c=t.center(h),f=t.width(h)+.55;i.push([c-f,h]),r.push([c+f,h])}return[[o,a],[n,a],[n,t.entrance],...r,...e.outerRim,...i.reverse(),[no.x,t.entrance],[no.x,no.z],[o,no.z]]}function Jr(t){const e=t.map(([p,u])=>new xe(p,u)),o=.78,n=t.map(([p,u],g)=>{const x=e[g].clone().sub(e[(g+e.length-1)%e.length]).normalize(),S=e[(g+1)%e.length].clone().sub(e[g]).normalize(),M=o/Math.max(.42,1+x.dot(S));return new xe(p-M*(x.y+S.y),u+M*(x.x+S.x))}),a=new yn().setFromPoints(n).getCenter(new xe),s=Math.max(...n.map(p=>p.distanceTo(a))),i=n.length,r=[0],l=[],h=[],c=[];for(let p=0;p<i;p++)r.push(r[p]+n[p].distanceTo(n[(p+1)%i]));const f=Math.round(r[i]/1.55);function m(p,u,g){for(let x=0;x<=i;x++){const S=n[x%i];l.push(a.x+(S.x-a.x)*p,u,a.y+(S.y-a.y)*p),h.push(r[x]/r[i]*f,g)}}const d=9;m(1,-10,(-10-d)/1.6);for(let p=0;p<=24;p++){const u=p*Math.PI/48;m(Math.cos(u),d+s*.64*Math.sin(u),u*s/1.6)}for(let p=0;p<25;p++)for(let u=0;u<i;u++){const g=p*(i+1)+u,x=g+i+1;c.push(g,x,g+1,g+1,x,x+1)}const v=new Ue;return v.setAttribute("position",new pe(l,3)),v.setAttribute("uv",new pe(h,2)),v.setIndex(c),v}function el(t,e,o){const n=$r(e,o),a=matchMedia("(prefers-reduced-motion: reduce)"),s={contact:{value:new re},age:{value:1},still:{value:0}},i=new ke({uniforms:s,transparent:!0,depthWrite:!1,side:Ie,blending:bt,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),r=new we(Jr(n),i);r.name="Finale boundary dome",r.renderOrder=3,r.visible=!1,t.add(r);let l=-1/0;return{blocked(h,c,f,m){let d=!1;for(let v=0,p=n.length-1;v<n.length;p=v++){const[u,g]=n[v],[x,S]=n[p];g>c!=S>c&&h<(x-u)*(c-g)/(S-g)+u&&(d=!d)}return d?!1:(m-l<1.12||(l=m,s.contact.value.copy(f),r.visible=!0),!0)},update(h){const c=h-l;r.visible=c<1,s.age.value=Math.min(1,c),s.still.value=a.matches?1:0}}}const sn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tl=new vs(-1,1,1,-1,0,1);class ol extends Ue{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}}const nl=new ol;class _n{constructor(e){this._mesh=new we(nl,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tl)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ma extends vo{constructor(e,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,e instanceof ke?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fo.clone(e.uniforms),this.material=new ke({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _n(this.material)}render(e,o,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Za extends vo{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,n){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,i,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class al extends vo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class sl{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){const n=e.getSize(new xe);this._width=n.width,this._height=n.height,o=new io(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ro}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ma(sn),this.copyPass.material.blending=Mi,this.clock=new yi}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const o=this.renderer.getRenderTarget();let n=!1;for(let a=0,s=this.passes.length;a<s;a++){const i=this.passes[a];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),i.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(i instanceof Za?n=!0:i instanceof al&&(n=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){const o=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;const n=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(n,a),this.renderTarget2.setSize(n,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class il extends vo{constructor(e,o,n=null,a=null,s=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=n,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new J}render(e,o,n){const a=e.autoClear;e.autoClear=!1;let s,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=a}}const rl={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new xe(1/1024,1/512)}},vertexShader:`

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

		}`};class ll extends ma{constructor(){super(rl)}setSize(e,o){this.material.uniforms.resolution.value.set(1/e,1/o)}}const Zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class cl extends vo{constructor(){super(),this.uniforms=fo.clone(Zo.uniforms),this.material=new Si({name:Zo.name,uniforms:this.uniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader}),this._fsQuad=new _n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ki.getTransfer(this._outputColorSpace)===Pi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ci?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ti?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_i?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Di?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ai?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ii&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const fl={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class It extends vo{constructor(e,o=1,n,a){super(),this.strength=o,this.radius=n,this.threshold=a,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new io(s,i,{type:ro}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new io(s,i,{type:ro});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new io(s,i,{type:ro});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),i=Math.round(i/2)}const r=fl;this.highPassUniforms=fo.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new xe(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fo.clone(sn.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:sn.vertexShader,fragmentShader:sn.fragmentShader,blending:bt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new Fe,this._fsQuad=new _n(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,o){let n=Math.round(e/2),a=Math.round(o/2);this.renderTargetBright.setSize(n,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,a),this.renderTargetsVertical[s].setSize(n,a),this.separableBlurMaterials[s].uniforms.invSize.value=new xe(1/n,1/a),n=Math.round(n/2),a=Math.round(a/2)}render(e,o,n,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=It.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=It.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const o=[],n=e/3;for(let a=0;a<e;a++)o.push(.39894*Math.exp(-.5*a*a/(n*n))/n);return new ke({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}}It.BlurDirectionX=new xe(1,0);It.BlurDirectionY=new xe(0,1);function hl(t){for(const a of[t.renderTargetBright,...t.renderTargetsHorizontal,...t.renderTargetsVertical])a.depthBuffer=!1;const e=t.separableBlurMaterials[0],o=e.uniforms.gaussianCoefficients.value,n=[];for(let a=0;a<o.length;a+=2){const s=a===0?o[a]/2:o[a],i=o[a+1]??0;n.push(new xe(a+i/(s+i),s+i))}e.defines.PAIR_COUNT=n.length,e.uniforms.pairs={value:n},e.fragmentShader=`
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
    }`}class ul extends It{constructor(e){super(new xe(1,1),.28,.38,1.24),hl(this),this.quad=new _n(null),e.uniforms.glow={value:this.renderTargetsHorizontal[0].texture},e.material.fragmentShader=e.material.fragmentShader.replace("uniform sampler2D tDiffuse;","uniform sampler2D tDiffuse, glow;").replace("gl_FragColor = texture2D( tDiffuse, vUv );",`
        vec4 light = texture2D(glow, vUv);
        gl_FragColor = texture2D(tDiffuse, vUv) + vec4(light.rgb * light.a, light.a);
      `)}draw(e,o,n){this.quad.material=o,e.setRenderTarget(n),this.quad.render(e)}render(e,o,n){this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.draw(e,this.materialHighPassFilter,this.renderTargetBright);let a=this.renderTargetBright;for(let i=0;i<this.nMips;i++){const r=this.separableBlurMaterials[i];r.uniforms.colorTexture.value=a.texture,r.uniforms.direction.value=It.BlurDirectionX,this.draw(e,r,this.renderTargetsHorizontal[i]),r.uniforms.colorTexture.value=this.renderTargetsHorizontal[i].texture,r.uniforms.direction.value=It.BlurDirectionY,a=this.renderTargetsVertical[i],this.draw(e,r,a)}const s=this.compositeMaterial.uniforms;s.bloomStrength.value=this.strength,s.bloomRadius.value=this.radius,s.bloomTintColors.value=this.bloomTintColors,this.draw(e,this.compositeMaterial,this.renderTargetsHorizontal[0])}dispose(){this.quad.dispose(),super.dispose()}}function pl(t,e){const o=t.matrixWorld.elements,n=t.projectionMatrix.elements;if(!t.isPerspectiveCamera||Math.abs(o[1])>1e-6||o[5]<=0||n[9]!==0)return e;const a=.5+.5*n[5]*o[9]/o[5];return Math.max(1,Math.min(e,Math.ceil((a+.022)*e)+2))}function dl(t){const{position:e,bankDepth:o}=t.attributes,n=t.index.array,a=new Map,s=new re;for(let i=0;i<n.length;i+=3){if(o.getX(n[i])<=0&&o.getX(n[i+1])<=0&&o.getX(n[i+2])<=0)continue;s.fromBufferAttribute(e,n[i]);const r=Math.floor(s.x/2)+","+Math.floor(s.y/2);a.has(r)||a.set(r,new ca);const l=a.get(r);for(let h=i;h<i+3;h++)l.expandByPoint(s.fromBufferAttribute(e,n[h]))}return Array.from(a.values())}const Po=new ot,ml=new xe,Jt=Array.from({length:4},()=>new Rt),gl=new Rt,rn=new yn,Yo=new yn,vl=new yn(new xe(-1,-1),new xe(1,1));function Ya({x:t,y:e,w:o}){rn.expandByPoint(ml.set(t/o,e/o))}function xl(t,e,o,n){const{width:a,height:s,scissor:i}=n;if(!t.isPerspectiveCamera||t.projectionMatrix.elements[8]!==0)return n.scissorTest=!1,!0;Po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(e),Yo.makeEmpty();for(const{min:p,max:u}of o){Jt[0].set(p.x,p.y,0,1).applyMatrix4(Po),Jt[1].set(u.x,p.y,0,1).applyMatrix4(Po),Jt[2].set(u.x,u.y,0,1).applyMatrix4(Po),Jt[3].set(p.x,u.y,0,1).applyMatrix4(Po),rn.makeEmpty();let g=Jt[3];for(const x of Jt){if(x.w>=t.near&&Ya(x),x.w<t.near!=g.w<t.near){const S=(t.near-g.w)/(x.w-g.w);Ya(gl.lerpVectors(g,x,S))}g=x}rn.intersectsBox(vl)&&Yo.union(rn)}if(Yo.isEmpty())return!1;const{min:{x:r,y:l},max:{x:h,y:c}}=Yo,f=Math.max(0,Math.floor((.5-.5*h-.016)*a)-2),m=Math.min(a,Math.ceil((.5-.5*r+.016)*a)+2),d=Math.max(0,Math.floor((.5+.5*l-.022)*s)-2),v=Math.min(pl(t,s),Math.ceil((.5+.5*c+.022)*s)+2);return v<=d?!1:(i.set(f,d,m-f,v-d),n.scissorTest=!0,!0)}function bl(t){const e=t.onBeforeRender,o=t.getRenderTarget?.(),n=o&&dl(t.geometry),a=new ot,s=new ot,i=1/30;let r=-1/0;t.onBeforeRender=function(l,h,c){const f=t.material.uniforms.clock.value,m=a.equals(c.matrixWorld)&&s.equals(c.projectionMatrix);if(!t.forceUpdate&&m&&f+5e-4<r||o&&!m&&!xl(c,t.matrixWorld,n,o))return;const d=h.matrixWorldAutoUpdate;h.matrixWorldAutoUpdate=!1;try{e.call(t,l,h,c)}finally{h.matrixWorldAutoUpdate=d}a.copy(c.matrixWorld),s.copy(c.projectionMatrix),r=m&&Math.abs(f-r)<i?r+i:f+i}}const Ae={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},Vt=2.8,wl=44.95,{smoothstep:qt,lerp:Jn}=H;function xt(t){const e=Math.max(0,t-Vt),o=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),n=1.49+.47*qt(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:o,half:n}}function Ml(t,e){const o=(t-Ae.x)/Ae.rx,n=(e-Ae.z)/Ae.rz,a=Math.atan2(n,o);return Math.hypot(o,n)/(1+.047*Math.sin(5*a+.5)+.033*Math.cos(3*a-.9)+.021*Math.sin(8*a))}function mt(t,e){const o=Ml(t,e);if(e<Vt)return o;const{center:n,half:a}=xt(e),s=Math.abs(t-n)/a,i=qt(e,Vt,Vt+1),r=Math.max(0,.38-Math.abs(o-s));return Jn(o,Math.min(o,s)-r*r/(4*.38),i)}function yl(t){const n=[],a=[],s=[],i=[],r=Ae.z-Ae.rz*1.33;for(let h=0;h<=246;h++){const c=Jn(r,wl,h/246),{center:f,half:m}=xt(c),d=(c-Ae.z)/(Ae.rz*1.33),v=Ae.rx*1.34*Math.sqrt(Math.max(0,1-d*d)),p=c>=Vt-1,u=Math.min(v>0?Ae.x-v:1/0,p?f-m*1.44:1/0),g=Math.max(v>0?Ae.x+v:-1/0,p?f+m*1.44:-1/0);for(let x=0;x<=74;x++){const S=Number.isFinite(u)?Jn(u,g,x/74):Ae.x;if(n.push(S,-c,0),s.push(Ae.level-t(S,c)),i.push((S-f)/m,c-Vt),x<74&&h<246){const M=h*75+x,w=M+74+1;a.push(M,w,M+1,M+1,w,w+1)}}}const l=new Ue;return l.setIndex(a),l.setAttribute("position",new pe(n,3)),l.setAttribute("bankDepth",new pe(s,1)),l.setAttribute("riverCoord",new pe(i,2)),l}function Sl(t){const{center:e,half:o}=xt(t);return e+o*1.35+1.18}function Qo(t,e){return qt(e,4.5,7)*(1-qt(e,20.5,24))*(1-qt(Math.abs(t-Sl(e)),.65,1.18))}function kl(t,e,o){const n=Ce(12428),a=["#737982","#8c8891","#9a9085","#78777d"].map(f=>X(f));for(const[f,m,d]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let v=0;v<d;v++){const p=f+(n()-.5)*3.15,{center:u,half:g}=xt(p),x=u+m*g*(.77+n()*.47),S=.063+n()**3*.37,M=be(t,x,e(x,p)+S*.15,p,S,S*(.36+n()*.24),S*.73,a[v%4],n);S>.3&&Mt(M,n(),n(),n(),n())}const s=[],i=[],r=new J("#486951"),l=new J("#bfc679"),h=new J;for(const[f,m]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let d=0;d<12;d++){const v=f+(n()-.5)*2.6,{center:p,half:u}=xt(v),g=p+m*u*(1.03+n()*.17),x=e(g,v);for(let S=0;S<11;S++){const M=n()*Math.PI*2,w=.12+n()*.37,b=w*(.21+.55*n()),y=.01+n()*.017,_=g+(n()-.5)*.16,D=v+(n()-.5)*.16,z=Math.cos(M),I=Math.sin(M),k=(C,A)=>[_+z*b*C*C+I*y*(1-C)*A,x+w*(C-.15*C*C),D+I*b*C*C-z*y*(1-C)*A];for(const[C,A]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])s.push(...k(C,A)),h.copy(r).lerp(l,C*.86),i.push(h.r,h.g,h.b)}}const c=new Ue;c.setAttribute("position",new pe(s,3)),c.setAttribute("color",new pe(i,3)),c.computeVertexNormals(),t.add(new we(c,new Le({vertexColors:!0,side:Ie,roughness:.88})));for(const[f,m,d]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:v,half:p}=xt(f),u=v+m*p,g=be(t,u,o-.11,f,d,d*.57,d*.86,a[1],n);Mt(g,n(),n(),n(),n())}}function Pl(){const t=Ce(9307),e=19,o=[],n=new Ue;n.setAttribute("position",new pe([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),n.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),n.computeVertexNormals();const a=new ut(n,new Le({side:Ie,roughness:.67}),e),s=new Ft;for(let r=0;r<e;r++)o.push({distance:(r+t()*.74)*32/e,speed:.51+t()*.16,lane:(t()-.5)*1.24,twist:t()*6.28,size:.64+t()*.36}),a.setColorAt(r,new J(["#c9a05b","#9eaa58","#b07b50"][r%3]));a.frustumCulled=!1;function i(r){o.forEach(({distance:l,speed:h,lane:c,twist:f,size:m},d)=>{const v=(l+r*h)%32,p=Vt+v,{center:u,half:g}=xt(p);s.position.set(u+(c+.065*Math.sin(v*.71+f))*g,Ae.level+.027,p),s.rotation.set(.046*Math.sin(r*.93+f),f+.19*v+.18*Math.sin(v*.8),.045*Math.cos(r+f)),s.scale.setScalar(m*qt(v,0,.65)*(1-qt(v,31.3,32))),s.updateMatrix(),a.setMatrixAt(d,s.matrix)}),a.instanceMatrix.needsUpdate=!0}return i(0),{mesh:a,update:i}}function Cl(){const t=Bo.load($i);t.colorSpace=yt,t.wrapS=Li;const e=new we(new mo(112,64,32),new ke({uniforms:{panorama:{value:t},night:{value:0},clock:{value:0}},side:sa,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function Tl(t,e,o){const n=t.getPixelRatio()>=1.5,a=new io(1,1,{type:ro,samples:n?0:2}),s=new sl(t,a);s.addPass(new il(e,o));const i=new cl;return s.addPass(new ul(i)),s.addPass(i),n&&s.addPass(new ll),s}function zl(t,e){const o=i=>{const r=oo(i,0,i.steps*vn/2);return{value:new Rt(r.x,r.z,Math.cos(i.yaw),Math.sin(i.yaw))}},n={uniforms:{...fo.clone(Zt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new Rt(Ae.x,Ae.z,Ae.rx,Ae.rz)},homePier:o(et),campPier:o(gt),worldToHull:{value:new ot}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
    }`},a=yl(t),s=new Zt(a,{shader:n,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return bl(s),s.position.y=Ae.level,s.rotation.x=-Math.PI/2,s.material.transparent=!0,s.material.depthWrite=!1,s.renderOrder=2,s}function Dn(t,e,o,n,a,s,i){const r=new je(1,1,2,5),l=r.attributes.position,h=r.attributes.uv;for(let f=0;f<l.count;f++){const m=h.getY(f),d=h.getX(f)*2-1,v=Math.sin(Math.PI*(.015+.97*m))**.68*a;l.setXYZ(f,d*v,s*m+Math.sin(m*Math.PI)*n*.23+(1-Math.abs(d))*v*.38,m*n)}r.computeVertexNormals();const c=V(t,r,i,e.x,e.y,e.z);c.rotation.y=o}function Qa(t=!1){const e=[],o=[],n=[],a=t?9:36,s=t?[[0,.006],[.24,.036],[.48,.045],[.7,.038],[.91,.016]]:[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],i=new J("#706292"),r=new J("#9266bb"),l=new J("#c094dd"),h=new J("#eed0f2"),c=new J;for(const[g,x]of s){const S=Math.sin(Math.PI*g);for(let M=0;M<a;M++){const w=M/a,b=w*2*Math.PI+.99*g+.19*g*g,y=w*3%1,_=Math.exp(-Math.pow((y-.32)/.09,2)),D=Math.exp(-Math.pow((y-.48)/.13,2)),z=x*(1+S*(.07*D-.13*_))*(1+.038*Math.cos(b-.7));e.push(.012*g*g+z*Math.cos(b),.115*g+.004*S*D,z*Math.sin(b)),c.copy(r).lerp(l,.22+.78*g).lerp(h,g*g*.64+S*D*.32).lerp(i,Math.max(0,1-4*g)).multiplyScalar(1-.24*S*_),n.push(c.r,c.g,c.b)}}for(let g=0;g<s.length-1;g++)for(let x=0;x<a;x++){const S=g*a+x,M=g*a+(x+1)%a;o.push(S,S+a,M,M,S+a,M+a)}const f=e.length/3;e.push(.014,.116,0),n.push(h.r,h.g,h.b);const m=e.length/3;e.push(0,-.002,0),n.push(i.r,i.g,i.b);const d=(s.length-1)*a;for(let g=0;g<a;g++){const x=(g+1)%a;o.push(d+g,f,d+x,g,x,m)}const v=new J("#756387"),p=new J("#cc9cce");if(!t)for(let g=0;g<3;g++)for(const[x,S,M]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let w=0;w<5;w++){const b=(w-2)/2,y=g*2*Math.PI/3+.62*x+b*M,_=S+.002*(1-Math.abs(b));if(e.push(_*Math.cos(y)+.002*x,.007+.054*x-.008*b*b*Math.sin(x*Math.PI),_*Math.sin(y)),c.copy(v).lerp(p,.85*x+.1*(1-Math.abs(b))),n.push(c.r,c.g,c.b),x<1&&w<4){const D=e.length/3-1;o.push(D,D+5,D+1,D+1,D+5,D+6)}}const u=new Ue;return u.setIndex(o),u.setAttribute("position",new pe(e,3)),u.setAttribute("color",new pe(n,3)),u.computeVertexNormals(),u}function _l(){const t=new je(1,1,4,8),e=t.attributes.position,o=t.attributes.uv,n=[],a=new J("#527b71"),s=new J("#81a58b"),i=new J("#b2c194"),r=new J;for(let l=0;l<e.count;l++){const h=o.getY(l),c=o.getX(l)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*h))**.84;e.setXYZ(l,c*f+.034*h*h,.23*h+.29*Math.sin(Math.PI*h*.93)-Math.abs(c)*f*.6,h),r.copy(a).lerp(s,.24+.55*h+.17*(c+1)).lerp(i,(1-Math.abs(c))**5*.56),n.push(r.r,r.g,r.b)}return t.setAttribute("color",new pe(n,3)),t.computeVertexNormals(),t}function Dl(t,e){const o=Ce(8101),n=["#297553","#478d50","#86ae51","#b2ba56"].map(S=>X(S)),a=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],s=11,i=17,r=new ra({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});r.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const l=_l(),h=new Le({vertexColors:!0,roughness:.78,side:Ie}),c=new ie,f=Qa(),m=Qa(!0),d=new Ft,v=L(0,1,0),p=L(0,1,0),u=new J("#efebff"),g=new J("#fff2ff"),x=new J;for(const[S,M]of a){const w=new ut(f,r,s*i),b=new Ri;b.position.set(S,e(S,M)+.4,M);const y=new ut(m,r,w.count);w.castShadow=w.receiveShadow=y.castShadow=y.receiveShadow=!0,b.addLevel(w,0),b.addLevel(y,5,.1),c.add(b);let _=0;for(let D=0;D<s;D++){const z=o()*6.28,I=Math.sqrt(o())*.95,k=S+Math.cos(z)*I,C=M+Math.sin(z)*I,A=e(k,C),E=.27+o()*.67,W=L(.1*Math.sin(z),E,.1*Math.cos(z));Pe(t,L(k,A,C),L(k+W.x,A+E,C+W.z),.012,.006,n[0],5);for(let G=0;G<7;G++){const q=G/7,ae=(.21+.21*E)*(1-.44*q),ee=V(t,l,h,k+W.x*q*.6,A+E*q*.64,C+W.z*q*.6);ee.rotation.y=G*2.4+z,ee.scale.setScalar(ae)}for(let G=0;G<i;G++){const q=G/(i-1),ae=G*2.399+z,ee=E*(.45+.54*q),le=.038*(1-q)+.006,se=(1.03+.19*E)*(1-.57*q);p.set((1-q)*.84*Math.cos(ae),.82+.18*q,(1-q)*.84*Math.sin(ae)).normalize(),d.position.set(k+W.x*ee/E+le*Math.cos(ae),A+ee,C+W.z*ee/E+le*Math.sin(ae)).sub(b.position),d.quaternion.setFromUnitVectors(v,p),d.rotateY(ae),d.scale.set(se,se*(.93+.19*q),se),d.updateMatrix(),w.setMatrixAt(_,d.matrix),x.copy(u).lerp(g,.48+.43*Math.sin(z)).multiplyScalar(.84+.16*q),w.setColorAt(_++,x)}}y.instanceMatrix=w.instanceMatrix,y.instanceColor=w.instanceColor}for(const[S,M]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let w=0;w<4;w++){const b=S+o()*.65,y=M+o()*.65,_=e(b,y);for(let D=0;D<7;D++){const z=D*2.4+o()*.3,I=.42+o()*.48;for(let k=1;k<9;k++){const C=k/9,A=I*(.73*Math.sin(C*2.15)),E=I*C,W=L(b+Math.sin(z)*E,_+A,y+Math.cos(z)*E);for(const G of[-1,1])Dn(t,W,z+G*.89,I*(.25*(1-C)+.07),I*(.043*(1-C)+.012),.035,n[(D+k)%3+1])}}}return c}function Al(t,e,o,n){const a=Ce(182);for(const r of[-1,1])for(let l=0;l<4;l++){const h=[],c=r<0?2.3+l*.15:.9-l*.15;for(let f=0;f<=18;f++){const m=f/18,d=c+r*-.17*Math.sin(m*3),v=L(e+2.48*Math.cos(d)+.1*Math.sin(12*m+l),o+1.65+2.47*Math.sin(c)-m*(.93+l*.14),n+.79+.04*Math.cos(m*8));if(h.push(v),f%2===0){const p=X(f%4===0?"#96aa45":"#67934b");Dn(t,v,r*.69+f*.42,.15+a()*.11,.065,-.12,p)}}V(t,new Ke(new Ze(h),18,.015,5,!1),X("#726d38"))}V(t,new ds(.27,0),X("#506275"),e,o+4.01,n+.86).scale.set(.9,1.2,.25),V(t,new go(.129),X("#ffd773",!0),e,o+4.01,n+.95).scale.set(.63,1.55,.4)}function Ka(t,e,o,n){const a=Ce(850);for(let s=0;s<23;s++){const i=a()*6.28,r=Math.sqrt(a()),l=e+r*.83*Math.cos(i),h=n+r*.58*Math.sin(i),c=.08+a()*.13,f=new ho(c,18,.2,5.98);f.rotateX(-Math.PI/2);const m=V(t,f,X(s%2?"#8ca846":"#609e58"),l,o+.016+s*65e-5,h);if(m.rotation.y=i,s%8===0){for(let d=0;d<9;d++)Dn(t,L(l,o+.025,h),d*.698+a()*.1,c*.59,.031,c*.39,X(d%2?"#ffd6bc":"#e997a8"));be(t,l,o+.054,h,.037,.035,.037,X("#ffcf78"),a)}}}function Il(t,e,o){const n=Ce(4219),a=["#897868","#ad9a7f","#807875"].map(i=>X(i)),s=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>X(i));for(let i=0;i<95;i++){const r=n()*27-16,l=n()<.5?-1:1,h=o(r)+l*(1.23+.32*n()),c=n()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const m=h+(n()-.5)*.37,d=r+(n()-.5)*.66,v=e(m,d);if(f%3===0){const p=.033+.071*n();be(t,m,v+.008,d,p,p*.31,p*.64,a[i%3],n)}else Dn(t,L(m,v+.021,d),c+(n()-.5)*2.4,.055+.076*n(),.012+.013*n(),.002,s[f%4])}}}function Ll(t,e,o,n){const a=Ce(711),s=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>X(i));for(let i=0;i<11;i++){const r=i*.571+.09;for(let l=0;l<39;l++){const h=r+(a()-.5)*.45,c=.94+a()*.19,f=n.x+Math.cos(h)*n.rx*.97*c,m=n.z+Math.sin(h)*n.rz*c;if(Math.abs(f+1.42)<1&&m>2.1)continue;const d=e(f,m),v=.032+a()**2*.11;if(be(t,f,d+.01,m,v,v*.34,v*.68,s[l%4],a),!(l%4||d-o>.21||d-o<-.19))for(let p=0;p<6;p++){const u=.19+a()*.32,g=(a()-.5)*.17,x=(a()-.5)*.17,S=new je(1,1,1,5),M=S.attributes.position,w=S.attributes.uv;for(let b=0;b<M.count;b++){const y=w.getY(b),_=(1-y*.97)*.011;M.setXYZ(b,g*y*y+(w.getX(b)*2-1)*_,u*y,x*y*y)}S.computeVertexNormals(),V(t,S,X(p%2?"#779349":"#adac65"),f,d,m)}}}}function $a(t,e,o){const n=e.halfWidth*2,a=e.halfWidth-.02;for(let i=0;i<=e.steps;i++){const r=i*vn,{x:l,z:h}=oo(e,0,r),c=V(t,new Ve(n+o()*.038,.11,.177,2,.013),X(["#ab5039","#bc6142","#bf6947","#a6533b"][i%4]),l,e.y,h);c.rotation.y=e.yaw+(o()-.5)*.011;for(const f of[-1,1]){const m=oo(e,f*(e.halfWidth-.15),r);V(t,new He(.019,.019,.009,6),X("#67534c"),m.x,e.y+.06,m.z)}}for(const i of[-1,1])for(const r of[0,e.steps*vn]){const{x:l,z:h}=oo(e,i*a,r);Pe(t,L(l,-1.25,h),L(l,e.y+.28,h),.095,.097,X("#8c5237"));for(let c=0;c<3;c++){const f=V(t,new tt(.1,.014,5,11),X("#d9b988"),l,e.y+.1+.028*c,h);f.rotation.x=Math.PI/2}}const s=oo(e,-a,.072);return L(s.x,e.y+.17,s.z)}function Rl(t,e){const o=L(0,.9,2.093),n=L(0,0,0);for(const d of[-1,1]){const v=V(t,new tt(.045,.01,7,16),X("#ab8350"),o.x,o.y,d*o.z);v.rotation.y=Math.PI/2}const a=new Ze([e.clone(),e.clone(),e.clone(),e.clone()]),s=24,i=7,r=.012,l=new Ke(new Ei(e,e.clone().add(L(1,0,0))),s,r,i,!1),h=new we(l,X("#dfbd88"));h.frustumCulled=!1;const c=new re,f=new re;function m(d,v){a.points[0].copy(d),o.z=v?-2.093:2.093,t.localToWorld(n.copy(o)),a.points[3].copy(n),a.points[1].lerpVectors(d,n,.28).y-=.14,a.points[2].lerpVectors(d,n,.65).y-=.16,a.updateArcLengths();const p=a.computeFrenetFrames(s,!1),u=l.attributes.position,g=l.attributes.normal;for(let x=0;x<=s;x++){a.getPointAt(x/s,c);for(let S=0;S<=i;S++){const M=S/i*Math.PI*2,w=x*(i+1)+S;f.copy(p.normals[x]).multiplyScalar(-Math.cos(M)).addScaledVector(p.binormals[x],Math.sin(M)),u.setXYZ(w,c.x+f.x*r,c.y+f.y*r,c.z+f.z*r),g.setXYZ(w,f.x,f.y,f.z)}}u.needsUpdate=!0,g.needsUpdate=!0}return m(e,!1),{rope:h,update:m}}function El(t,e,o){const n=new ie,a={value:0},s=Ce(191),i=new ke({transparent:!0,depthWrite:!1,side:Ie,uniforms:{time:a},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),r=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,o-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,o-.04,1.13]]];for(let v=0;v<r.length;v++){const p=new Ze(r[v].map(M=>new re(...M))),u=new je(1,1,22,32),g=u.attributes.uv,x=u.attributes.position;for(let M=0;M<x.count;M++){const w=g.getX(M)-.5,b=g.getY(M),y=p.getPoint(b),_=[.76,.86,.46][v]*(.84+.24*b+.13*Math.sin(5.7*b+v));x.setXYZ(M,t+y.x+w*_,y.y+.052*Math.sin(w*7+b*3+v),e+y.z+.072*Math.sin(w*5.4+b*2))}const S=new we(u,i);S.renderOrder=3,n.add(S)}const l=124,h=new Float32Array(l),c=new Float32Array(l),f=new Float32Array(l*3);for(let v=0;v<l;v++){const p=v%3!==0;f.set([t+(p?-.53:.34)+(s()-.5)*.37,o+.025,e+(p?1.26:1.13)+(s()-.5)*.12],v*3),h[v]=s(),c[v]=s()}const m=new Ue;m.setAttribute("position",new ht(f,3)),m.setAttribute("phase",new ht(h,1)),m.setAttribute("seed",new ht(c,1));const d=new Ao(m,new ke({uniforms:{time:a},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return d.renderOrder=4,n.add(d),{group:n,time:a}}function Bl(t,e=15){const o=t.attributes.position,n=t.index.array,a=new Map,s=new re;for(let i=0;i<n.length;i+=3){s.fromBufferAttribute(o,n[i]);const r=Math.floor(s.x/e)+","+Math.floor(s.z/e);let l=a.get(r);l||(l={indices:[],bounds:new ca},a.set(r,l));for(let h=i;h<i+3;h++)l.indices.push(n[h]),l.bounds.expandByPoint(s.fromBufferAttribute(o,n[h]))}return Array.from(a.values(),i=>{const r=new Ue;for(const[l,h]of Object.entries(t.attributes))r.setAttribute(l,h);return r.setIndex(i.indices),r.boundingBox=i.bounds,r.boundingSphere=i.bounds.getBoundingSphere(new Bi),r})}function ea(t){if(t.some(o=>o.index))for(const o of t)o.index||o.setIndex(Array.from({length:o.attributes.position.count},(n,a)=>a));const e=Mn(t);for(const o of t)o.dispose();return e}function Bs(t){const e=[];t.traverseVisible(o=>{o.isGroup&&e.push(o)});for(const o of e){const n=new Map;for(const a of o.children){const{material:s,geometry:i}=a;!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||a.children.length||a.name||!a.visible||a.renderOrder||!s.isMaterial||s.transparent||s.map||s.vertexColors||!i.attributes.normal||i.drawRange.count!==1/0||Object.keys(i.morphAttributes).length||Object.keys(i.attributes).some(r=>!["position","normal","uv"].includes(r))||(a.updateMatrix(),!(a.matrix.determinant()<0)&&(n.has(s)||n.set(s,[]),n.get(s).push(a)))}for(const[a,s]of n){if(s.length<2)continue;const i=s.map(({geometry:l,matrix:h})=>{const c=l.clone();return c.deleteAttribute("uv"),c.applyMatrix4(h)}),r=new we(ea(i),a);r.castShadow=s[0].castShadow,r.receiveShadow=s[0].receiveShadow,o.remove(...s),o.add(r)}}}const{smoothstep:Ko}=H,vt=-1,Lt=34,uo=15,Fs=t=>Math.max(0,10.8-t),Lo=t=>11.6-.83*(t-uo)+1.65*(Math.hypot(t-uo,3.7)-3.7)-.13*Fs(t)**2,Ws=t=>1.76+.024*(t-5)+.22*Math.cos((t-6)*.24),An=t=>-.83+1.65*(t-uo)/Math.hypot(t-uo,3.7)+.26*Fs(t),Tt=(t,e,o)=>new re(Lo(t)-o*Math.hypot(1,An(t)),Ws(t)+e,t),Us=10.8,ta=Math.atan2(An(Us),1),oa=Tt(Us,0,0).add(new re(Math.cos(ta),0,-Math.sin(ta)).multiplyScalar(3.5));function Fl(t,e,o){const n=Math.abs(t-Lo(e))/Math.hypot(1,An(e)),a=(1-Ko(n,1.9,4.5))*Ko(e,vt-2,vt+1)*(1-Ko(e,Lt,Lt+2))*Ko(mt(t,e),1.18,1.52);return H.lerp(o,Math.max(o,Ws(e)-.06),a)}function Wl(t,e,o){return e>vt-o&&e<Lt+o&&Math.abs(t-Lo(e))/Math.hypot(1,An(e))<1.84+o}function Ja(t,e,o=.36,n=vt,a=Lt){const s=[],i=[],r=Math.ceil((a-n)/o);for(let h=0;h<=r;h++){const c=H.lerp(n,a,h/r);for(const f of[t,e])s.push(...f(c).toArray());if(h<r){const f=h*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const l=new Ue;return l.setAttribute("position",new pe(s,3)),l.setIndex(i),l.computeVertexNormals(),l}function Ul(t){const e=new Map,o=new Le({color:"#b6bcc1",roughness:.38,metalness:.67,side:Ie}),n=new Le({color:"#e3d9b7",roughness:.78,side:Ie}),a=new Le({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Ie}),s=new Le({color:"#454451",roughness:.79,side:Ie});s.onBeforeCompile=l=>{l.vertexShader=`varying vec3 roadLocal;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),l.fragmentShader=`varying vec3 roadLocal;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(l,h){e.has(h)||e.set(h,[]);const c=l.index?l.toNonIndexed():l;c.deleteAttribute("uv"),e.get(h).push(c),c!==l&&l.dispose()}const r=(l,h,c,f,m=vt,d=Lt)=>i(Ja(v=>Tt(v,c,l),v=>Tt(v,c,h),.32,m,d),f);r(-1.84,1.84,.055,s);for(const l of[-1,1]){const h=l*1.56;r(h-.023,h+.023,.064,n);const c=l*1.73,f=l*.047,m=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let d=1;d<m.length;d++){const[v,p]=m[d-1],[u,g]=m[d];i(Ja(x=>Tt(x,p,v),x=>Tt(x,g,u)),o)}for(let d=vt+.4;d<Lt;d+=1.1){const v=Tt(d,.17,c+l*.043),p=new Io(.066,.44,.06);if(p.translate(v.x,v.y,v.z),i(p,o),l>0&&Math.round((d-vt-.4)/1.1)%2===0){const u=new Io(.09,.05,.035),g=Tt(d,.36,c+l*.065);u.translate(g.x,g.y,g.z),i(u,a)}}}for(let l=vt+.2;l<Lt-.9;l+=1.9)r(-.033,.033,.067,n,l,l+.87);for(const[l,h]of e){const c=Mn(h);h.forEach(m=>m.dispose());const f=new we(c,l);f.receiveShadow=!0,t.add(f)}}function jl(t,e){const o=new ie;o.name="Greenwood exit",o.position.copy(oa),o.rotation.y=ta,t.add(o);const n=Fi(Ua),a=new Le({color:8885393,roughness:.62,metalness:.48}),s=new Fe({map:n,alphaTest:.45,toneMapped:!1}),i=3.65,r=i*221/410,l=1.1,h=new we(new je(i,r),s);h.name=`Exit ${Ua.number} sign face`,h.position.y=l+r/2,o.add(h);const c=a.clone();c.map=n,c.alphaTest=.45,c.side=sa,c.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new we(h.geometry,c);f.position.copy(h.position),f.position.z=-.038,o.add(f);for(const m of[-1.04,1.04]){const d=o.localToWorld(new re(m,0,-.1)),v=e(d.x,d.z)-o.position.y-.1,p=l+r*.51,u=new we(new Io(.082,p-v,.1),a);u.position.set(m,(v+p)/2,-.1),o.add(u)}}function Nl(t){const e=[Wi(t,new re),Ui(t)],o=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),n=e.map((r,l)=>{r.body.scale.setScalar(.62),Bs(r.body);const h=new Set;r.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,h.add(f.material))});for(const f of h){const m=o.get(f.emissive?.getHex());m&&f.emissive.multiplyScalar(m)}const c=new ji;return c.arcLengthDivisions=768,c.getPoint=f=>Tt(H.lerp(Lt-1.8,vt+1.8,f),.062,l?-.68:.7),c}),a=9.8,s=Math.max(...n.map(r=>r.getLength()))/a+1.25;let i;return(r,l=!0)=>{const h=i===void 0?0:H.clamp(r-i,0,.08);i=r,e.forEach((c,f)=>{const m=n[f],{body:d}=c,p=H.euclideanModulo(r+1.12-f*1.55,s)*a/m.getLength();if(d.visible=l&&p<1,!d.visible)return;d.position.copy(m.getPointAt(p));const u=m.getTangentAt(p);d.rotation.set(-Math.asin(u.y),Math.atan2(u.x,u.z),0,"YXZ"),c.drive(h,a/.62,0,!1)})}}const jt={bankHeight:Fl,clearRoad:Wl,obscuresBend(t,e,o){if(Math.hypot(t-oa.x,e-oa.z)<2+1.6*o)return!0;const n=et.z-1.43,a=(t-et.x)/(Lo(uo)-et.x),s=H.lerp(n,uo,a);return a>0&&t<Lo(e)-1.55&&Math.abs(e-s)<5.7*a+1.6*o},build(t,e){return Ul(t),jl(t,e),Nl(t)}};function Gl(t,e){const o=document.createElement("canvas");o.width=o.height=192;const n=o.getContext("2d");n.translate(96,80),n.shadowColor=t,n.shadowBlur=20,n.fillStyle="#16132eee",n.strokeStyle=t,n.lineWidth=5,n.lineJoin=n.lineCap="round",n.beginPath(),n.arc(0,0,56,0,Math.PI*2),n.fill(),n.stroke(),n.shadowBlur=10,n.lineWidth=8,n.stroke(new Path2D("M-17 76L0 89L17 76")),n.scale(3.5,3.5),n.translate(-12,-12),n.lineWidth=1.85,n.stroke(new Path2D(e));const a=new co(o);return a.colorSpace=yt,a}function es(t,{x:e,z:o}){return t.find(({spot:n})=>Math.hypot(e-n.x,o-n.z)<=n.radius)}function Vl(t,e,o,n){e.layers.enable(5);const s=new ie;s.visible=!1,t.add(s);const i=o.map(({spot:r,color:l,icon:h})=>{const c=new xs(new bs({map:Gl(l,h),depthWrite:!1,fog:!1}));return c.layers.set(5),c.renderOrder=5,c.position.set(r.x,r.y,r.z),s.add(c),c});return{hide(){s.visible=!1},update(r,l){const h=e.position;s.visible=!0,i.forEach((c,f)=>{const m=o[f],{spot:d}=m,v=Math.hypot(h.x-d.x,h.z-d.z),p=H.smoothstep(v,.4,1.1)*(1-H.smoothstep(v,11,17));if(c.visible=p>0,!c.visible)return;c.position.y=d.y+(n?0:.04*Math.sin(2.5*r+f)),c.material.opacity=p;const u=h.distanceTo(c.position);c.scale.setScalar(Math.min(1.18,u*(l===m?.15:.13)))})}}}const In="Play again",js="Show again",Ln='<button type="button" data-action="leave" aria-keyshortcuts="Escape"><kbd>Esc</kbd> Leave</button>';function Ns(t){return`<button type="button" data-action="replay" aria-keyshortcuts="R"><kbd>R</kbd> ${t}</button>`}const ga=Ns(In)+Ln,ql=Ns(js)+Ln,Co=[1,-16],Nt=[[[[1,-17],[2,-17],[1,-18]],[[2,-17],[1,-17],[1,-18]],[[2,-16],[2,-17],[1,-18]]],[[[2,-19],[1,-19],[1,-21]],[[1,-20],[2,-21],[1,-21]],[[2,-19],[2,-21],[1,-21]]],[[[0,-22],[0,-21],[-1,-21],[-2,-21]],[[0,-21],[-1,-22],[-2,-22],[-2,-21]],[[0,-21],[-1,-21],[-2,-20],[-2,-21]]],[[[-3,-22],[-3,-21],[-3,-23],[-3,-24]],[[-3,-20],[-3,-22],[-3,-23],[-3,-24]],[[-3,-20],[-3,-21],[-3,-23],[-3,-24]]],[[[-2,-24],[-1,-25],[-1,-26],[-1,-28],[0,-28]],[[-2,-24],[-1,-26],[-1,-27],[-1,-28],[0,-28]],[[-2,-24],[-1,-25],[-1,-27],[-1,-28],[0,-28]]],[[[1,-28],[2,-28],[3,-28],[3,-27],[3,-26]],[[1,-28],[2,-28],[3,-27],[4,-27],[3,-26]],[[1,-28],[2,-28],[3,-28],[4,-27],[3,-26]]],[[[4,-27],[4,-25],[4,-24],[5,-23],[5,-21]],[[4,-27],[4,-26],[4,-25],[5,-23],[5,-21]],[[3,-24],[4,-25],[4,-24],[5,-23],[5,-21]]],[[[4,-20],[4,-19],[3,-18],[3,-20],[4,-21],[3,-22]],[[4,-20],[3,-20],[3,-19],[4,-19],[4,-21],[3,-22]],[[5,-19],[4,-19],[3,-19],[3,-20],[4,-21],[3,-22]]],[[[4,-21],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[3,-23],[2,-23],[2,-24],[2,-25],[2,-26],[1,-26],null],[[3,-23],[2,-24],[2,-25],[2,-24],[2,-23],[1,-23],null]]];function va(t){if(!t)return{x:2.9,z:-39.7};const[e,o]=t;return{x:(e+.5-Math.abs(o%2)*.5)*Tn,z:(o+.5)*zn}}function $o(t){return t?.[0]===3&&t[1]===-23?{x:7.12,z:-36.75}:va(t)}function ts(t,e){return!e||Math.abs(e[1]-t[1])>1}function Ol(t,e,o=Math.random){const n=Nt[t].filter(a=>a!==e);return n[Math.floor(o()*n.length)]}const xa=[{radius:.104,points:50},{radius:.287,points:25},{radius:.49,points:10}];function Xl(t,e){return xa.find(o=>Math.hypot(t,e)<=o.radius)?.points??0}const Gs=[[.72,1.67,0],[.28,2.81,.61]],ln=t=>Gs.reduce((e,[o,n,a])=>e+o*Math.sin(n*t+a),0),os=t=>Gs.reduce((e,[o,n,a])=>e-o*Math.cos(n*t+a)/n,0),Hl=1.12;function Zl(t){const e=Math.max(0,t)/Hl%2;return 1-Math.abs(e-1)}const Ro=.65,na=.07,Vs=t=>t<Ro-na?"low":t>Ro+na?"high":"level";function Yl(t,e){const o=.66-.29*t,n=.21*e*(1-.53*t),a=1.84*(t-Ro),s=4*(.51-.21*t);return{duration:o,sample(i,r,l,h){return i.copy(r).lerp(l,h),i.x+=n*h*h,i.y+=h*(a+s*(1-h)),i}}}const Jo=2.5,bn=8,ns=2,Ql=t=>Math.max(0,Math.ceil(t*bn-1e-8)),ba=[{at:2.9,type:"rock"},{at:5.15,type:"root"},{at:7.08,type:"log"},{at:8.95,type:"spire"},{at:10.6,type:"root",span:1.04},{at:13.36,type:"rock"},{at:14.75,type:"log"},{at:16.37,type:"root",span:1.54},{at:19.72,type:"spire"},{at:21.46,type:"log"},{at:23.04,type:"root",span:1.8},{at:26.38,type:"rock"},{at:28.24,type:"spire"}],Rn=29.78,Kl={log:76,rock:99,spire:215},cn=t=>Math.max(0,560*t*(1.12-t)),qs=t=>500+Math.max(0,.45-t)*470,Os=(t,e,o)=>Math.max(0,t+o*(e-560*o)),Xs=ba.flatMap(({at:t,type:e,span:o=0})=>{if(e==="spire")return[-.65,-.37,0,.32,.55].map(a=>{const s=a+.46,i=s<0?cn(.48+s):Os(cn(.48),qs(.48),s);return{at:t+a,y:i+38}});const n=2+Math.round(o/.34);return Array.from({length:n+1},(a,s)=>{const i=-.34+(o+.68)*s/n;return{at:t+i,y:e==="root"?-99:cn(.56+i)+38}})});function as(){let t=0,e=0,o=-1,n=0,a=!1,s=0,i=0,r=0,l=null,h=0;const c=Xs.map(f=>({...f,taken:!1}));return{pearls:c,get time(){return t},get height(){return e},get score(){return i},get boostAge(){return l===null?-1:o},get bubbles(){return Ql(this.breath)},get breath(){return 1-n/Jo},get pitch(){return o>=0?-.26*Math.cos(Math.PI*o/1.12):0},leap(){return o<0?(r=.2,!1):l!==null?!1:(l=e,h=qs(o),o=0,!0)},tick(f,m){!m&&e>=0&&(a=!1),r>0&&o<0&&e>=-30&&!m&&(o=0,l=null,r=0),r-=f,o>=0?(o+=f,e=l===null?cn(o):Os(l,h,o),o>0&&e===0&&(o=-1)):m&&!a?e=Math.max(-147,e-430*f):e=Math.min(0,e+440*f),n=e<0?Math.min(Jo,n+f):0,n>=Jo-1e-9&&(n=Jo,a=!0),t+=f;for(const p of c)!p.taken&&Math.hypot((t-p.at)*360,e+42-p.y)<53&&(p.taken=!0,i++);const d=ba[s];if(!d)return t>=Rn?"finish":null;const v=d.at+(d.span??0)+.185;if(t>v)s++;else if(t>d.at-.185){if(d.type==="root"){if(e>-112)return a?"air":"root"}else if(e<Kl[d.type])return d.type}return null}}}const eo=H.smoothstep,ss='<svg aria-hidden="true" viewBox="0 0 18 24"><rect x="2" y="1" width="14" height="22" rx="7"/><path d="M9 6v4"/></svg> Click tiles <em></em>'+ql,zt=.12,fn=36,is="<kbd>777</kbd> Auto play on · Press again to take over <em></em>"+Ln;function $l(t,e,o,n,{top:a,bottom:s,side:i}){let r=1/0,l=-1/0,h=1/0,c=-1/0;for(const S of e){const{x:M,z:w}=va(S),b=S?Tn/2:1.62,y=S?zn/2:1.62;r=Math.min(r,M-b),l=Math.max(l,M+b),h=Math.min(h,w-y),c=Math.max(c,w+y)}const f=Math.tan(fn*Math.PI/360),m=Math.tan(zt+Math.atan(f*(1-2*a))),d=Math.tan(zt+Math.atan(f*(2*s-1))),v=i?.365:.5,p=l-r+.74;h-=.47,c+=.33;const u=Math.max((c-h)/(m-d),p/(2*f*n*(i?.55:.92)*(Math.cos(zt)-Math.sin(zt)*d))),g=(c+h+u*(m+d))/2,x=u*Math.cos(zt)+(g-(c+h)/2)*Math.sin(zt);t.set((r+l)/2+(1-2*v)*x*f*n,o+u,g)}function Jl({camera:t,scene:e,maze:o,route:n,ui:a,sound:s,record:i,place:r,reduced:l}){const{actor:h,pose:c}=Ni(Gi());Bs(h);const f=n.terrace+.04,{tile:m,cat:d,well:v}=o.signal,p=new we(new ho(.48,32),new Fe({color:1052205,opacity:.53,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2;const u=new ie;u.add(h,p),u.traverse(F=>F.layers.enable(_o)),u.visible=!1,e.add(u);const g=new ws,x=new la(new re(0,1,0),-f),S=new re,M=new re;let w,b,y,_,D,z,I,k;const C=[];let A,E,W,G;const q=(F,U,Y=0)=>{m.value.z=0,v.value=0,F?m.value.set(...F,U,Y):v.value=U};let ae,ee,le,se=!1,Me=0,me=0,We=0;function Oe(){const{clientWidth:F,clientHeight:U}=a.host||{};le={w:F,h:U,aspect:t.aspect};const Y=a.trailLayout?.()??{top:.07,bottom:.24,side:!1};$l(S,ee,f,t.aspect,Y)}function he(F){t.position.copy(M).lerp(S,F),t.rotation.set(-Math.PI*.5+zt,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld()}function nt(F){const{x:U,z:Y}=$o(F);u.position.set(U,f,Y),h.position.y=0,c(0)}function Ne(F=!1){I=w?Nt[w-1][0].at(-1):Co,F||(b=Ol(w,b)),nt(I),y=0,z=-1,D=0,_="watch",C.length=0,ee=[I,...b],q(I,.15),a.hint(se?is:ss),a.badge("Smush Says",w+1+" / "+Nt.length,w/Nt.length),Te("Watch the floor"),Oe(),M.copy(!w||F?S:t.position),he(l?1:0)}function Te(F,U=-1){const Y=b.map((Z,te)=>'<i class="'+(te<y?"lit":U===te?"pulse":"")+'"></i>');a.caption("<small>"+F+'</small><div class="beats">'+Y.join("")+"</div>")}function Ye(){ae=t.layers.mask,t.layers.set(_o),t.fov=fn,o.overhead(1),se=!1,Me=0,me=0,h.rotation.y=Math.PI,u.visible=!0,w=0,k=0,s.loadVoice(),d.value.set(0,0,0,0),Ne()}function Ge(){_==="found"?Ye():!se&&["watch","repeat","step"].includes(_)&&Ne(!0)}function qe(F){const U=y?b[y-1]:I;if(!F){k++,D=0,_="miss",q(U,1,-1),s.miss(),a.caption('<span class="miss">Lost the sequence</span> · Watch again');return}A=$o(U),E=$o(b[y]),W=ts(U,b[y]),D=0,G=W?.47:.29,_="step",h.rotation.y=Math.atan2(E.x-A.x,E.z-A.z),q(b[y],.82,W?1:0),s.note(y)}function dt(F){if(F==="Digit7"||F==="Numpad7"){if(_==="found"||_==="reveal")return;Me=me>0?Me+1:1,me=.85,Me===3&&(Me=0,se=!se,We=.3,C.length=0,a.hint(se?is:ss));return}Me=0,F==="KeyR"&&Ge()}function K(F,U,Y){if(se||!Y||_!=="repeat"&&_!=="step")return;const Z=_==="step"?y+1+C.length:y;if(Z>=b.length)return;g.setFromCamera({x:F,y:U},t);const te=g.ray.intersectPlane(x,new re);if(!te||!o.onFloor(te.x,te.z))return;const[de,oe]=Br(te.x,te.z),ye=b[Z],Re=ye?de===ye[0]&&oe===ye[1]:Math.hypot(te.x-2.9,te.z+39.7)<1.65;_==="step"?C.push(Re):qe(Re)}function R(){const F=l?1:eo(D,.38,1.87);if(v.value=1.6*(1-F),u.visible=F<.09,t.fov=fn+(64-fn)*F,t.updateProjectionMatrix(),o.overhead(1-F),t.position.copy(S).lerp(new re(2.9,f+1.68,-39.7),F),t.quaternion.setFromEuler(new Qn(-Math.PI/2+zt,0,0,"YXZ")).slerp(new us().setFromEuler(new Qn(.31,-2.745,0,"YXZ")),F),D<1.77)return;_==="reveal"&&(_="found",i(1),s.meow(),a.badge("Smush Says",Nt.length+" / "+Nt.length,1),a.caption("<small>Smush</small>"+(k?"I knew you’d find me. Eventually.":"First try? Fine. You can pet me.")),a.hint(ga));const U=D-1.77,Y=Math.pow(Math.max(0,Math.cos((U-.39)*2.5)),75);d.value.set(eo(U,0,.41)+.075*Math.sin(U*3),1.15-2*eo(U,.13,.62),Y,U<1.48?Math.abs(Math.sin(U*10)):0)}function j(F){if(D+=F,me-=F,_==="found"||_==="reveal")return R();if((le.aspect!==t.aspect||le.w!==a.host?.clientWidth||le.h!==a.host?.clientHeight)&&(Oe(),he(1),M.copy(S)),_==="repeat"&&se){We-=F,We<=0&&qe(!0);return}if(_==="watch"){D-F<.63&&he(l?1:eo(D,0,.63));const U=Math.max(.65,.69-w*.033),Y=(D-.84)/U,Z=Math.floor(Y);if(Z<0)return;if(Z>=b.length){_="repeat",We=.35,q(I,.22),Te("Your turn · Click in order");return}Z!==z&&(z=Z,s.note(Z),Te("Watch the floor",Z));const te=Y-Z;q(b[Z],.86*(1-eo(te,.52,.95)),ts(Z?b[Z-1]:I,b[Z])?1:0)}else if(_==="step"){const U=Math.min(1,D/G),Y=eo(U,0,1);if(u.position.set(H.lerp(A.x,E.x,Y),f,H.lerp(A.z,E.z,Y)),h.position.y=Math.sin(U*Math.PI)*(W?.92:.1),c(Math.sin(U*Math.PI*(W?1:2)),W?.46*Math.sin(U*Math.PI):0),U<1)return;y++,y<b.length?(_="repeat",We=.08,Te("Keep going"),q(b[y-1],.23),C.length&&qe(C.shift())):(D=0,w++,_=w===Nt.length?"reveal":"saved",_==="reveal"?(se=!1,t.layers.mask=ae,a.clearTrailLayout?.(),s.win(),a.caption(),a.hint(Ln)):(s.note(6),a.caption("<b>✓</b> Saved")))}else(_==="saved"&&D>.54||_==="miss"&&D>.88)&&Ne()}return{start:Ye,key:dt,point:K,update:j,replay:Ge,replayLabel:()=>_==="found"?In:_==="reveal"||se?null:js,prepare(F){const U=t.clone(),{x:Y,z:Z}=$o(Co);U.layers.set(_o),U.position.set(Y,f+6,Z),U.rotation.set(-Math.PI/2,0,0);const te=F.passes[0],de=te.camera;te.camera=U,u.position.set(Y,f,Z),u.visible=!0;try{F.render()}finally{u.visible=!1,te.camera=de}},spot:{...va(Co),y:f+1.16,radius:1.95},idle:F=>q(Co,.18+.1*Math.sin(F*2)),stop(){t.layers.mask=ae,a.clearTrailLayout?.(),o.overhead(0),u.visible=!1,q(Co,0),d.value.set(0,0,0,0),_==="found"&&r(2.9,-39.7,-2.745,.31)}}}function ec(t){if(!t)return;const e=t.createGain(),o=t.createGain();e.connect(t.destination),o.connect(t.destination),o.gain.value=.55;const n=dn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e),a=dn(t,new URL("/gs-not-so-tiny-game/assets/leaf-air-pop-D7W4M3qU.ogg",import.meta.url),o);return{dive(){n.stop(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(.08,t.currentTime),n.play(.12,1,{offset:.07})},pop(s){const i=2**((bn-1-s)/12);a.stop(),a.play(.08,i,{offset:.03,duration:.23})},surface(){e.gain.setTargetAtTime(0,t.currentTime,.035)},stop(){n.stop(),a.stop()}}}const rs=`
  varying vec2 screen;
  void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function tc(t,e,o){const n=Ce(472),a={value:0},s={value:0},i={value:0},r={value:new xe},l=V(t,new je(2,2),new ke({uniforms:{panorama:{value:e},span:r,time:s,scroll:i,twilight:a},depthWrite:!1,vertexShader:rs,fragmentShader:`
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
    }`}));l.frustumCulled=!1,l.renderOrder=-100;const h=zs().children[0],c=V(t,new je(2,2),new ke({uniforms:{span:r},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),0,0,-3.65);c.frustumCulled=!1,c.renderOrder=-2;const f=[];for(const[d,v,p,u]of[[-18,2.47,9986715,.058],[-13,2.04,5455738,.11],[-8,1.53,1975885,.19]]){const g=new je(1,1);g.translate(0,.5,0);const x=new Fe({map:h.material.map,alphaTest:.24,color:8558014});x.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb=diffuseColor.rgb*.38+vec3(${new J(p).toArray().join(",")})*(1.-.38*vMapUv.y);`)},x.customProgramCacheKey=()=>String(p);const S=new ut(g,x,120),M=new Ft;for(let w=0;w<120;w++){const b=w*.28,_=v*(.75+.23*Math.sin(b*.9+d)+.13*Math.cos(b*1.7+d))*(.81+.32*n());M.scale.set(_*(.52+.23*n()),_,1),M.position.set(b+n()*.21,-.14,d+n()*.49),M.rotation.z=(n()-.5)*.15,M.updateMatrix(),S.setMatrixAt(w,M.matrix)}for(let w=-1;w<=1;w++){const b=w?S.clone():S;t.add(b),f.push({trees:b,offset:w*33.6,speed:u})}}const m=new ma({uniforms:{tDiffuse:{value:null},span:r,time:s,scroll:i},vertexShader:rs,fragmentShader:`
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
    }`});return Object.assign(m.uniforms,{span:r,time:s,scroll:i}),{water:m,update(d,v,p,u,g){a.value=H.smoothstep(g,3,Rn),r.value.set(p,u),s.value=d*(o?.4:1),i.value=v;for(const{trees:x,offset:S,speed:M}of f)x.position.x=S-v*M%33.6}}}const pt=(t,e=.78)=>pa(new Le({color:t,roughness:e,side:Ie}),t,!1,!0),Eo=pt("#737982"),po=pt("#88472f",.56),xo=pt("#6d9047"),hn=pt("#4b292a"),oc=pt("#D58B4F"),Et=pt("#74ac37"),wn=pt("#35723b"),Hs=pt("#ce80bb"),nc=pt("#1a7474"),ls=pt("#092938"),Hn=new Fe({color:new J(2.6,1.42,.32),side:Ie});function Ot(t,e,o,n=po){const a=new Ze(e),s=e.length*4,i=24,r=new Ke(a,s,1,i,!1),l=r.attributes.position;for(let h=0;h<=s;h++){const c=h/s*(o.length-1),f=Math.min(o.length-2,Math.floor(c)),m=a.getPointAt(h/s),d=H.lerp(o[f],o[f+1],c-f);for(let v=0;v<=i;v++){const p=v*2*Math.PI/i,u=h*(i+1)+v,g=d*(1+.075*Math.sin(p*9+c*.93)+.046*Math.sin(p*3-c)),x=L().fromBufferAttribute(l,u).sub(m).multiplyScalar(g).add(m);l.setXYZ(u,x.x,x.y,x.z)}}r.computeVertexNormals(),V(t,r,n)}function Bt(t,e,o,n,a,s,i){const r=[],l=[];for(let h=0;h<12;h++){const c=h*2.4,f=a*(.52+.57*i()),m=f*.105,d=Math.cos(c)*a*.86;for(let v=0;v<=5;v++){const p=v/5,u=r.length/3,g=e+d*p**1.5,x=o+f*p-.58*Math.abs(d)*p*p,S=n+Math.sin(c)*a*p*.58,M=m*Math.sin(.07+p*3.07);if(r.push(g-M,x,S,g,x+.45*M,S+.57*M,g+M,x,S),v)for(let w=u;w<u+2;w++)l.push(w-3,w-2,w,w,w-2,w+1)}}V(t,wt(r,l),s)}function wa(t,e,o,n,a){Bt(t,e,o,n,.28,wn,a);for(let s=-1;s<=1;s++){const i=.3+.26*a(),r=s*.15;Pe(t,L(e,o,n),L(e+r,o+i,n),.011,.005,Et);for(let l=0;l<9;l++){const h=.047-.003*l,c=.53+l*.06;be(t,e+r*c+.026*Math.cos(l*2.7),o+c*i,n+.03*Math.sin(l*2.7),h,h*1.2,h,Hs,a)}}}function Zs(t,e){const o=.82+e()*.09;for(const a of[-1,1]){const s=a*.31,i=a<0?.22+e()*.11:.39+e()*.14,r=be(t,s,-1.48,-.18,.58,1.97,.62,Eo,e);r.rotation.set(-.06,e()*.65,.27*a),Mt(r,e(),e(),i*.8,e())}const n=be(t,.04,o-.78,.17,.63,.87,.61,Eo,e);Mt(n,e(),e(),.65,e()),n.rotation.set(-.08,.3,.23);for(let a=0;a<9;a++){const s=e()*.61-.41;be(t,s,o-.1+s*.41,.07+e()*.3,.17,.082,.24,xo,e)}Bt(t,-.17,o-.15,.16,.31,Et,e)}const ac=new Fe({color:new J(.46,2.7,2.25),side:Ie});function sc(t,e){Zs(t,e);const o=be(t,0,.7,-.16,.66,1.47,.67,Eo,e);Mt(o,e(),e(),.31,e()),o.rotation.set(-.04,.18,.07);const n=be(t,.45,.45,-.07,.47,.92,.6,Eo,e);Mt(n,e(),e(),.48,e()),n.rotation.set(.1,.32,-.19),Bt(t,.57,1.12,.14,.41,Et,e);for(let a=0;a<8;a++){const s=e()*.6-.4;be(t,s,1.97+.13*s,.03+e()*.17,.21,.1,.26,xo,e)}Bt(t,-.19,1.96,.11,.25,Et,e);for(const a of[.84,1.12]){const s=wt([-.25,0,0,0,.17,0,.25,0,0,.25,-.11,0,0,.05,0,-.25,-.11,0],[0,1,4,0,4,5,1,2,3,1,3,4]);V(t,s,ac,0,a,.89)}}function Ys(t,e){const o=.22+e()*.38;Ot(t,[L(1,10,0),L(1,5,0),L(o,3,0),L(-.12,1.54,0),L(.04,.7,0),L(.14,-.31,0)],[1.34,1,.55,.51,.45,.06]);for(const n of[-1,1]){Ot(t,[L(.04,1.48,.1),L(n*.36,.89,.21),L(n*.64,.48,.22),L(n*.58,-.02,.25),L(n*.3,-.4,.26)],[.32,.24,.136,.086,.012]),Ot(t,[L(.29,2.76,0),L(n*.72,3.25,0),L(n*1.24,3.94,.1),L(n*2.5,4.36,.08)],[.39,.3,.14,.018]);for(let a=0;a<4;a++){const s=n*(.4+e()*.48),i=1.01+.44*e(),r=new Ze([L(n*.22,i+.66,.33),L(s,i,.48),L(s+.08,i-.35,.46),L(s,i-.78,.44)]);V(t,new Ke(r,18,.01,5,!1),wn);for(let l=1;l<=9;l++){const h=r.getPointAt(l/9);be(t,h.x+(l%2?.042:-.042),h.y-.044,h.z,.043,.099,.025,l%3?wn:Et,e).rotation.set(.12,0,l%2?.65:-.65)}}for(let a=0;a<15;a++){const s=lo(t,n*(1.14+e()*.7),3.83+.085*a,1.22+1.17*e(),.52+e()*.47,.4+e()*.43,.16,"#b1df72");s.rotation.x=.21+e()*.49,s.position.x=n*(.3+e()*.56)}}for(let n=0;n<8;n++){const a=n*.72;be(t,.57*Math.cos(a),1.04+.32*e(),.47*Math.sin(a),.28,.17,.16,xo,e)}wa(t,.23,1.21,.55,e)}function ic(t,e,o){for(const a of[0,o]){const s=new ie;Ys(s,e),s.scale.set(a===0?1:-1,.92+.14*e(),1),s.position.x=a,t.add(s)}const n=a=>Math.sin(a/o*Math.PI);for(const a of[-1,1]){const s=[],i=[];for(let r=0;r<=12;r++){const l=o*r/12,h=Math.sin(l*2.9)*a;s.push(L(l,.14+.62*(1-n(l))**3+.105*h,.06+a*.21*Math.cos(l*2.9))),i.push(.27+.11*Math.cos(l*1.9+a)**2)}Ot(t,s,i,a===1?po:hn)}for(let a=.43;a<o-.25;a+=.31+e()*.13){const s=.46+.53*(1-n(a))**3+.09*e();be(t,a,s,.12,.38,.15,.34,xo,e),e()<.22?wa(t,a,s+.07,.23,e):Bt(t,a,s+.07,.2,.18+e()*.33,Et,e);const i=e()-.5;Ot(t,[L(a,s,.22),L(a+i*.48,.18,.41),L(a+i*.76,-.04,.37),L(a+i,-.19-e()*.22,.29)],[.105,.091,.047,.006],po)}}function rc(t,e){const o=new ie;t.add(o),o.rotation.set(-.035,-.61,.18),Ot(o,[L(0,0,-1.63),L(-.04,.012,-.65),L(.024,.01,.3),L(0,0,.62)],[.59,.56,.555,.51]);for(let n=0;n<23;n++){const a=n*2.399,s=Math.cos(a),i=Math.sin(a);Ot(o,[L(s*.55,i*.55,-1.61),L(s*.53-.05,i*.52,-.43),L(s*.51+.06,i*.51,.37),L(s*.48,i*.48,.61)],[.045,.07,.049,.026],n%4?po:hn)}V(o,new ho(.53,48),hn,0,0,.623),V(o,new ho(.47,48),oc,0,0,.635);for(let n=0;n<7;n++){const a=V(o,new tt(.051+n*.059,.009,5,42),hn,.028,0,.642);a.scale.y=.87+e()*.19}Pe(o,L(0,.39,0),L(-.24,.78,.02),.13,.069,po);for(let n=0;n<9;n++)be(t,.11+e()*.64,.47,-.17,.23,.13,.29,xo,e);Bt(t,.26,.52,-.07,.21,Et,e)}function lc(t,e,o){const n=new ie;for(let s=0;s<54;s++){const i=s*.48,r=o===0?.02+.158*Math.sin(i*1.78)+.09*Math.cos(i*2.6):o===1?-2.87:-3.38,l=.27+.4*e();be(n,i,r-.36,e()*.45,.45+l,.4+l*.64,.49,o===2?ls:Eo,e),o===0?(be(n,i,r+.085,.42,l+.18,.18,.29,xo,e),s%4===0?wa(n,i,r+.17,.48,e):Bt(n,i,r+.22,.39,.13+e()*.36,s%2?Et:wn,e)):Bt(n,i,r+.08,.38,.34+e()*.55,o===1?nc:ls,e)}const a=t(n);if(!o)for(const s of a.children){const i=s.geometry.attributes.position;for(let r=0;r<i.count;r++)i.setY(r,Math.max(-.041,i.getY(r)))}return a}function cc(){const t=new ie;for(const o of[0,2.7])Pe(t,L(o,-3.7,0),L(o,3.1,0),.047,.039,po),V(t,new go(.11),Hn,o,3.1,0).scale.y=1.55;const e=new Ze([L(0,3,0),L(1.35,2.74,0),L(2.7,3,0)]);V(t,new Ke(e,24,.012,6,!1),Hn);for(let o=0;o<9;o++){const n=e.getPointAt(o/9),a=e.getPointAt((o+1)/9);V(t,wt([...n.toArray(),...a.toArray(),n.x+.13,n.y-.37,.05],[0,1,2]),o%2?Hs:Hn)}return t}function fc(t,e){const o=[],n=[],a=[];for(const[c,f]of[[-.24,.008],[-.17,.065],[-.07,.079],[.08,.052],[.185,.018],[.28,.085]]){const m=o.length/3;for(let d=0;d<10;d++){const v=d*.2*Math.PI,p=Math.sin(v);if(o.push(c,p*f,Math.cos(v)*f*(c>.2?.12:.6)),a.push(...new J(1524327).lerp(new J(7256490),.53-p*.46).toArray()),m){const u=m+d,g=m+(d+1)%10;n.push(u-10,g-10,u,g-10,g,u)}}}const s=wt(o,n);s.setAttribute("color",new pe(a,3));const i=new Le({vertexColors:!0,roughness:.33,metalness:.38,side:Ie}),r=new ut(s,i,7),l=new Ft,h=Array.from({length:r.count},(c,f)=>[f*.38,e()*.43,e()*.37+.63]);return t.add(r),r.frustumCulled=!1,(c,f,m)=>{const d=m+5,v=m*.5+1-(c*.47+f*.57)%d;h.forEach(([p,u,g],x)=>{const S=f*2.2-x*.85;l.rotation.set(0,.41*Math.sin(5*S),.125*Math.cos(S)),l.scale.setScalar(g),l.position.set(v+p,-1.96+u+.105*Math.sin(S),-2.1-.11*x),l.updateMatrix(),r.setMatrixAt(x,l.matrix)}),r.instanceMatrix.needsUpdate=!0}}function hc(t,e){const o=Ce(817),n=[];for(const[r,l,h]of[[0,.32,-4.5],[1,.65,-3],[2,1.18,2.8]]){const c=lc(e,o,r);for(let f=-1;f<=1;f++){const m=f?c.clone():c;t.add(m),m.position.z=h,n.push({group:m,offset:f*25.92,rate:l})}}const a=ba.map(({type:r,at:l,span:h=0})=>{const c=new ie;return h?ic(c,o,h*3.6):{root:Ys,log:rc,rock:Zs,spire:sc}[r](c,o),{at:l,span:h,group:e(c)}}),s=e(cc());a.push({at:Rn,group:s});for(const{group:r}of a)t.add(r),r.position.z=-1.3;const i=fc(t,o);return(r,l,h,c,f)=>{i(r,f,c);for(const{group:m,offset:d,rate:v}of n)m.position.x=d-r*v%25.92;for(const{at:m,group:d,span:v=0}of a)d.position.x=l+m*h-r-(d===s?1.35:0),v&&(d.scale.x=h/3.6),d.visible=d.position.x<c/2+3&&d.position.x+v*h>-c/2-3,d.visible&&d!==s&&(d.position.y=.023*Math.sin(3.4*f+m))}}function uc(t){const e=Xs.length,o=new je(1.14,1.14),n=new Vi(new Float32Array(e),1);o.setAttribute("fade",n);const a=new ke({transparent:!0,depthWrite:!1,blending:bt,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),s=new ut(o,a,e),i=new ot;s.frustumCulled=!1,t.add(s);const r=new Map;return(l,h,c,f,m)=>{l.time||r.clear(),a.uniforms.time.value=h;let d=0;for(const v of l.pearls){const p=c+(v.at-l.time)*f;if(Math.abs(p)>m/2+.8)continue;v.taken&&!r.has(v)&&r.set(v,h);const u=v.taken?.001+(h-r.get(v))*3.2:0;u>=1||(n.setX(d,u),s.setMatrixAt(d++,i.makeTranslation(p,v.y/100+.038*Math.sin(4*h+v.at),1)))}n.needsUpdate=s.instanceMatrix.needsUpdate=!0,s.count=d}}function pc(t,e){const o=Ce(209),n=224,a=new Ue,s=new ht(new Float32Array(n*3),3),i=new ht(new Float32Array(n),1);a.setAttribute("position",s),a.setAttribute("size",i);const r=new ke({transparent:!0,depthWrite:!1,blending:bt,vertexShader:`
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
      }`}),l=new Ao(a,r);l.frustumCulled=!1,t.add(l);const h=Array.from({length:158},()=>[o(),o(),o()]);let c=[];return{reset(){c=[]},splash(f=0){if(!e)for(let m=0;m<24;m++)c.push({height:f,x:o()*1.54-.77,vx:4.6*(o()-.68),vy:f?o()*1.5-.6:.75+o()*2.9,age:0})},update(f,m,d,v,p,u,g,x){let S=0;function M(w,b,y,_){S!==n&&(s.setXYZ(S,w,b,y),i.setX(S++,_*x))}for(const[w,b,y]of h){const _=H.euclideanModulo(w-m*(.1+.45*y)/d,1),D=u?(b+.29*f)%1*6-1:b*6.5-2.92+.18*Math.sin(w*49+f*1.1);M((_-.5)*d,D,u?1:-2,(D>0?10:6)*(.38+y)*(.82+.24*Math.sin(5*f+50*y)))}if(p<.01)for(let w=0;w<18;w++){const b=(w/18+f*1.67)%1,y=p<-.2?p+.24+b*.85+.12*Math.sin(w*31):.025+.137*Math.sin(Math.PI*b)*Math.cos(w*2.43);M(v-.62-1.87*b,y,1,(1-b)*10)}for(const w of c)w.age+=g,M(v+w.x+w.age*w.vx,w.height+w.age*(w.vy-4.5*w.age),1,14*(1-w.age));c=c.filter(w=>w.age<.81),s.needsUpdate=i.needsUpdate=!0,a.setDrawRange(0,S)}}}function dc({environment:t,panorama:e,bake:o,rider:n,reduced:a}){const s=new aa,i=new vs(-7,7,4.4,-3.6,.1,42);i.position.z=8,s.environment=t,s.environmentIntensity=.78;const r=tc(s,e,a),l=new gn(16765081,3.1),h=new gn(11987199,3.8);l.position.set(4,5,1),h.position.set(-2,3,-4),s.add(l,h,new Ms(16768508,4506863,1.03));const c=hc(s,o),f=uc(s),m=pc(s,a);let d=0;function v(p,u,g,x,S,M,w){if(!(M>0&&Number.isFinite(M)))return;const b=Math.max(9,8*M),y=b/M;(b!==d||i.top!==y*.55)&&(d=b,i.left=-b/2,i.right=b/2,i.top=y*.55,i.bottom=-y*.45,i.updateProjectionMatrix());const _=-.265*b,D=H.clamp(b*.26,3.1,4.2),z=p.time*D;r.update(u,z,b,y,p.time),c(z,_,D,b,u),f(p,u,_,D,b);const I=p.height/100,k=g==="lost",C=g==="finish",A=a?0:.036*Math.sin(4.9*u);n.root.position.set(_,I+.087+A,.05),n.root.rotation.z=a?0:k?-.36*Math.min(1,x*3):I>0?-p.pitch:A*1.5;const E=k?1:I>0?Math.abs(p.pitch)*3.65:I<-.1?.68:0;n.pose(u,E,a||k||C?-1:p.boostAge),m.update(u,z,b,_,I,C,S,w/y/85)}return{draw:v,mount(){s.add(n.root)},reset:m.reset,splash:m.splash,compile(p,u){return ys(p,i,s,{outputTarget:u})},render(p){const[u,g]=p.passes,x=u.scene,S=u.camera,{strength:M,threshold:w}=g;u.scene=s,u.camera=i,g.strength=.48,g.threshold=.83,p.insertPass(r.water,1);try{p.render()}finally{p.removePass(r.water),u.scene=x,u.camera=S,g.strength=M,g.threshold=w}}}}const mc=new ra({color:13107189,roughness:.08,metalness:.55,clearcoat:1}),Qs=new mo(1,12,9);function gc(t,e,o,n,a,s,i,r,l=Qs){const h=V(t,l,e,o,n,a);return h.scale.set(s,i,r),h}function vc(t){const n=L(0,1,0),a=new ie,s=new ie,i=[];a.name="Smush · river spider",a.rotation.y=-2.2,a.scale.setScalar(3.56);const{leg:r,stripe:l}=qi(s,({hip:D,knee:z,ankle:I,tip:k})=>{const C=k.clone().applyAxisAngle(n,-2.2).multiplyScalar(3.0616),A=C.x/1.15,E=Gt(A,1).z-.07*A*A,W=.91*Math.tanh(1.25*(C.z-.07*A*A)/E),G=Gt(A,W).divideScalar(3.56).applyAxisAngle(n,2.2);I.copy(G).multiplyScalar(.88),I.y=G.y+.018,z.lerp(I,.11);const q=n.clone().cross(z).normalize();i.push({hip:D,knee:z,ankle:I,toe:G,hinge:q})}),h=t(s);a.add(h);function c(D,z){const I=new ut(D,z,8);return I.instanceMatrix.setUsage(Xi),a.add(I),I}const f=L(),m=new Ft;function d([D,z]){const I=new He(z,D,1,12).translate(0,.5,0),k=c(I,r);return(C,A,E)=>{f.subVectors(E,A),m.scale.y=f.length(),m.position.copy(A),m.quaternion.setFromUnitVectors(n,f.normalize()),m.updateMatrix(),k.setMatrixAt(C,m.matrix),C===7&&(k.instanceMatrix.needsUpdate=!0)}}const v=d(qo.upper),p=d(qo.lower),u=d(qo.foot),g=c(Qs,l),x=new ot,S=qo.knee,M=L(),w=L(),b=L(),y=L();function _(D,z,I){h.position.y=.017+.003*Math.sin(4*D)-.021*z,h.rotation.x=.035*Math.sin(D*3)-.14*z;for(const[k,{hip:C,knee:A,ankle:E,toe:W,hinge:G}]of i.entries())M.copy(C).applyQuaternion(h.quaternion).add(h.position),w.copy(A),w.y+=.004+.003*Math.sin(4*D+k*1.5)-.019*z,w.x*=1+.08*z,b.copy(E),y.copy(W),I&&Hi(M,w,b,y,G,I),v(k,M,w),p(k,w,b),u(k,b,y),g.setMatrixAt(k,x.makeScale(S,S,S).setPosition(w));g.instanceMatrix.needsUpdate=!0}return{spider:a,pose:_}}function Gt(t,e){const o=.79*Math.pow(Math.max(0,1-t*t),.8)*(1-.22*t),n=.15*t*t+.05*t**5+.1*e*e*(1-t*t);return L(1.15*t,n+.009*e*Math.sin(18*t),e*o+.07*t*t)}function xc(t){const e=new ie,o=[],n=[],a=[],s=new Le({color:12773233,roughness:.48}),i=new Le({vertexColors:!0,side:Ie,roughness:.61}),r=new J(1464103),l=new J(9030441);for(let f=0;f<=64;f++)for(let m=0;m<=24;m++){const d=f/32-1,v=m/12-1,p=f*25+m,u=Gt(d,v);o.push(...u.toArray());const g=.25+.25*Math.abs(v)+.23*d*d+.18*Math.sin(19*d-4*Math.abs(v)),x=1-.79*Math.exp(-4*u.x**2-6*u.z**2);a.push(...r.clone().lerp(l,g).multiplyScalar(x).toArray()),f&&m&&n.push(p-26,p-25,p,p-26,p,p-1)}const h=wt(o,n);h.setAttribute("color",new pe(a,3)),V(e,h,i);function c(f,m){const d=new Ze(f);V(e,new Ke(d,f.length*2,m,5,!1),s)}c([L(-1.38,.26,-.015),L(-1.24,.153,.02),...Array.from({length:17},(f,m)=>Gt(m/8-1,0))],.018);for(const f of[-1,1]){c(Array.from({length:33},(m,d)=>Gt(d/16-1,f)),.009);for(let m=0;m<9;m++){const d=-.9+.194*m;c(Array.from({length:7},(v,p)=>Gt(d+.27*(1-d*.35)*(p/6)**1.4,f*p/6)),.005)}}for(const[f,m,d]of[[-.74,.34,.053],[-.66,.53,.026],[.56,.73,.04],[.63,.74,.019],[.76,-.64,.029]]){const v=Gt(f,m);gc(e,mc,v.x,v.y+d*.52,v.z,d,d*.76,d)}return t(e)}function bc(t){const e=new ie,o=new ie,{spider:n,pose:a}=vc(t),s=.29;n.position.y=-s,o.add(n),e.add(xc(t),o),e.rotation.x=.335;function i(r,l,h=-1){const{u:c,tuck:f,angle:m}=Oi(h);o.position.y=s+.44*4*c*(1-c),o.rotation.z=m;const d=Math.max(0,1-Math.abs(h-.7)/.12);a(r,Math.max(l,.91*d),f)}return i(0,0),{root:e,pose:i}}function wc({scene:t,camera:e,canvas:o,panorama:n,bake:a,ui:s,sound:i,getAudio:r,record:l,reduced:h}){const c=bc(a),f=new ie;t.add(f),f.add(c.root),f.rotation.y=.65,f.scale.setScalar(.41);const m={x:-5.49,y:.67,z:5.38,radius:2.45};function d(C){f.position.set(m.x,-.18+Math.sin(C*2)*.024,m.z+.048*Math.cos(C*1.2)),f.rotation.z=Math.sin(C*1.9)*.06,c.pose(C,0)}d(0);const v="<span><kbd>Space</kbd> or <kbd>Click</kbd> Jump<span> · Tap again in midair</span></span> <em></em> <span>Hold <kbd>S</kbd> to dive</span> <em></em> <span><kbd>R</kbd> Restart</span> <span><kbd>Esc</kbd> Leave</span>";let p,u,g,x,S,M,w,b;function y(){p??=dc({environment:t.environment,panorama:n,bake:a,rider:c,reduced:h}),p.mount()}function _(){c.root.position.set(0,0,0),c.root.rotation.z=0,f.add(c.root),d(0)}function D(C){y();try{p.draw(as(),0,"ready",0,0,e.aspect,o.height),p.render(C)}finally{_()}}function z(){y(),u??=ec(r()),u?.stop(),g=as(),x="ready",S=M=b=0,w=!1,s.hint(v),s.caption("<small>Collect the fireflies</small>Double jump over tall rocks. Dive under roots."),p.reset(),k(0,new Set)}function I(C){if(C==="KeyR")return z();x==="run"&&["KeyW","Space","ArrowUp"].includes(C)&&g.leap()&&(p.splash(g.height/100),i.tone(415,1040,.042,.28,0,"triangle"))}function k(C,A){if(S+=C,M+=C,x==="ready"&&S>1.26&&(x="run",s.caption(),i.note(2)),x==="run"){w=A.has("KeyS")||A.has("ArrowDown");const E=g.height,W=g.bubbles,G=g.tick(C,w);for(g.bubbles<W&&u?.pop(g.bubbles);b<g.score;)i.note(2+b%3),b++;E===0&&g.height>0&&i.tone(260,650,.043,.29,0,"triangle"),E<0!=g.height<0?(p.splash(),g.height<0?u?.dive():u?.surface()):E>0&&g.height===0&&(p.splash(),i.tone(170,440,.055,.21),i.tone(550,830,.024,.13,.065)),G&&(S=0,x=G==="finish"?"finish":"lost",p.splash(),x==="finish"?(i.win(),l(b,g.pearls.length),s.caption("<small>"+b+" / "+g.pearls.length+" fireflies</small>"+(b===g.pearls.length?"A perfect run!":"Made it downstream!"))):(u?.surface(),i.miss(),G==="air"?s.caption("Out of air! Dive a little later."):G==="root"?s.caption(w?"Dive a little earlier.":"Hold <kbd>S</kbd> until the last root passes."):G==="spire"?s.caption("Tap <kbd>Space</kbd> again in midair to clear the tall rock."):s.caption("Jump just before the "+(G==="rock"?"rocks.":"log."))),s.hint(ga))}s.air(x==="run"?g.bubbles:null),s.badge("Leaf of Faith","✦ "+b+" / "+g.pearls.length,g.time/Rn),p.draw(g,M,x,S,C,e.aspect,o.height)}return{idle:d,prepare:D,start:z,key:I,update:k,spot:m,replay:z,locksPointer:()=>x==="ready"||x==="run",replayLabel:()=>x==="lost"||x==="finish"?In:"Restart",compile(C,A){y();try{return p.compile(C,A)}finally{_()}},point(C,A,E){E&&((x==="finish"||x==="lost")&&S>.34?z():I("Space"))},render(C){p.render(C)},stop(){u?.stop(),_()}}}const cs="#100e21",Mc={low:"#ffca70",level:"#79ffe1",high:"#ff8875"};function yc(t,e,o,n){const a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("class","ag-dart-guide"),a.setAttribute("aria-hidden","true"),a.style.display="none",a.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="arc">
        <path stroke="${cs}" stroke-width="7" stroke-opacity=".83"/>
        <path stroke="#fffbed" stroke-width="4"/>
      </g>
      <g class="timing" stroke-dashoffset="-4">
        <circle pathLength="100" stroke="${cs}" stroke-width="6.5"/>
        <circle pathLength="100" stroke="currentColor" stroke-width="3"/>
      </g>
    </g>`,t.prepend(a);const s=a.querySelector(".timing"),i=a.querySelector(".arc"),r=new ot,l=new re;function h(c,f,m,d,v){const p=t.clientWidth,u=t.clientHeight,g=Math.max(.84,Math.min(1.36,Math.min(u,p*1.45)/680));r.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(e.matrixWorld);const x=()=>((1+l.x)*p*.5).toFixed(2),S=()=>((1-l.y)*u*.5).toFixed(2);a.style.display="block",l.copy(m).applyMatrix4(r),s.setAttribute("transform","translate("+x()+" "+S()+") scale("+g+")"),s.style.display=v?"":"none",i.style.opacity=v?"1":".72";const M=Vs(d);a.style.color=Mc[M],s.setAttribute("stroke-dasharray",M==="level"?"none":"17 8");const w=23+(n?0:38*Math.abs(d-Ro));for(const y of s.children)y.setAttribute("r",w);let b="";for(let y=0;y<=24;y++)f.sample(l,m,c,y/36).applyMatrix4(r),b+=(y?"L":"M")+x()+" "+S();i.setAttribute("stroke-dasharray",".1 "+15*g);for(const y of i.children)y.setAttribute("d",b)}return{show:h,hide(){a.style.display="none"}}}const Do=2.46,Ks=.118,Zn=Ks+.002,ao=-17.4,Xt=-1.62,to=2.65,ft=1.56,fs=1.62,un=100,hs=(t,e)=>t<-13.25&&t>-19.15&&Math.abs(e-Xt)<2.18,Sc=(t,e)=>Math.hypot(t-ao+.56,e-Xt+1.4)<.63||Math.abs(t-ao-.05)<.37&&e>Xt-1.97&&e<Xt+1.47,pn=["#88ffe4","#ffae75","#ff90c4"],Yn="<span><kbd>Mouse</kbd> or <kbd>WASD</kbd> Aim</span> <em></em> <span>Hold <kbd>Click</kbd> or <kbd>Space</kbd> · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>",kc='<span><i class="ag-level"></i> Level power</span> <em></em> <span>Power cycles · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>';function $s(t,e){const o=document.createElement("canvas");o.width=t,o.height=e;const n=new co(o);return n.colorSpace=yt,n.anisotropy=8,{ctx:o.getContext("2d"),material:new Fe({map:n})}}function Pc(){const{ctx:t,material:e}=$s(1024,1024);t.translate(512,512),t.scale(1e3,1e3),t.fillStyle="#182839",t.fillRect(-.512,-.512,1.024,1.024);const o=[["#ff5642","#e23e35"],["#1f827c","#295c5e"],["#f7b369","#933e38"]],n=(i,r,l)=>{t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.strokeStyle=r,t.lineWidth=l,t.stroke()},a=Math.PI/10;for(let i=2;i>=0;i--){const r=xa[i].radius;for(let l=0;l<20;l++)t.rotate(a),t.beginPath(),t.moveTo(0,0),t.arc(0,0,r,-a/2,a/2),t.fillStyle=o[i][l%2],t.fill();n(r,"#1b1b28",.015),n(r,"#ffdb89",.004)}const s=Ce(765);for(let i=0;i<18e3;i++){const r=Math.sqrt(s())*.486,l=s()*Math.PI*2;t.fillStyle=i%2?"#fff7be2d":"#32181740",t.fillRect(r*Math.cos(l),r*Math.sin(l),.0015,.0035)}for(let i=0;i<10;i++)t.rotate(2*a),t.fillStyle="#ffe4aa",t.fillRect(-.004,-.46,.008,.034),t.fillStyle="#202339",t.fillRect(-.004,-.245,.008,.029);return t.fillStyle="#172030",t.beginPath(),t.arc(0,0,.039,0,2*Math.PI),t.fill(),n(.039,"#ffe5a4",.005),e}function Cc(t,e,o,n,a,s){const i=Ds(174,4.2);i.position.set(1.4,-.17,-.56),t.add(i);const r=(d,v,p)=>{const u=new Ze(d),g=d.length*5,x=new Ke(u,g,1,10,!1),S=x.attributes.position;for(let M=0;M<=g;M++){const w=M/g,b=u.getPointAt(w),y=H.lerp(v,p,w)*(1+.05*Math.sin(w*22));for(let _=M*11;_<(M+1)*11;_++){const D=L().fromBufferAttribute(S,_).lerp(b,1-y);S.setXYZ(_,D.x,D.y,D.z)}}return x.computeVertexNormals(),V(t,x,e),u},l=r([L(1.43,2.1,-.47),L(.79,2.47,-.24),L(.33,2.63,.03),L(-.05,2.65,.08),L(-.61,2.62,.09),L(-1.22,2.68,.06),L(-1.85,2.87,-.29)],.203,.032),h=r([L(-.69,2.63,.09),L(-1.12,2.8,.18),L(-1.95,2.76,.56)],.082,.021),c=Ce(108);for(let d=0;d<24;d++){const v=(d%3?l:h).getPointAt(.69+.31*c()),p=lo(t,-.58-c()*2.7,0,.58+.75*c(),.25+.12*c(),.33+.48*c(),.11,"#b4eea6");p.position.copy(v),p.rotation.z=c()-.5}for(let d=0;d<10;d++)lo(t,d*.65,0,1.28,.37,.42,.09,"#abd694").position.set(1.4,2.93+c()*.12,-.5);for(let d=-2;d<=2;d++){const v=V(t,new tt(.138,.014,6,28),o,d*.026,2.65,.08);v.rotation.y=Math.PI/2,v.rotation.z=d*.028}Pe(t,L(0,2.56,.08),L(0,Do,.08),.021,.021,o),V(t,new tt(.044,.012,8,24),a,0,Do,.08);const f=new Ze([L(-1.4,2.72,.07),L(-.71,2.43,.13),L(0,2.53,.22),L(.8,2.28,.09),L(1.47,2.44,-.2)]);V(t,new Ke(f,42,.007,5,!1),X("#4e2527"));for(let d=1;d<17;d++){const v=f.getPointAt(d/17);s(v.x,v.y-.028,v.z,.023,.046,.024,e),V(t,new mo(.026,10,8),n,v.x,v.y-.058,v.z).scale.y=1.38}const m=-1.24;Pe(t,L(m,2.67,.06),L(m,1.86,.06),.008,.008,a);for(const d of[-.17,.17])s(m,1.62+d,.06,.238,.05,.238,e);s(m,1.62,.06,.157,.315,.157,n);for(const d of[-.082,.082])s(m+d,1.62,.146,.017,.32,.018,e);V(t,new ia(.19,.128,4),a,m,1.88,.06).rotation.y=Math.PI/4}function Tc(t,e){const o=["#ff8851","#ffe6a4"].map((i,r)=>{const l=V(t,new je(1,1,2,16),X(i),-1.24,2.29-r*.065,.08);return l.frustumCulled=!1,l.geometry}),n=Ce(477),a=new go(1),s=Array.from({length:e?7:23},(i,r)=>{const l=V(t,a,X(["#ffb259","#97d7a2","#ffd384"][r%3],!0));return l.scale.set(.014+n()*.018,.007+n()*.006,.003),l.castShadow=!1,l.receiveShadow=!1,{m:l,x:n()*6-3,phase:n()*7,speed:.32+n()*.48,z:-.27-n()*2.8}});return(i,r)=>{for(const[l,h]of o.entries()){const c=h.attributes.position;let f=0,m=0;for(let d=0;d<=16;d++){const v=d/16,p=1.61*ln(i-v*.32)+.24*v*Math.sin(8*v-8*i+l)+.1-l*.24,u=Math.sin(p),g=Math.cos(p);d&&(f+=u*(.034-l*.008),m-=g*(.034-l*.008));for(let x=0;x<3;x++){const S=(x-1)*(.034-l*.01),M=d===16&&x===1?.053:0;c.setXYZ(d*3+x,f+S*g-M*u,m+S*u+M*g,.016*Math.sin(v*9-i*5))}}c.needsUpdate=!0,h.computeVertexNormals()}for(const{m:l,x:h,phase:c,speed:f,z:m}of s){const d=(i*f+c)%3.6;l.position.set(h+1.65*(os(i)-os(i-d/f)),3.23-d+.11*Math.sin(c+i*4),m),l.rotation.set(c+2.2*i,Math.sin(i*2+c),c+2*i+.5*r)}}}function zc(t,e){const o=new ie,n=X("#88472f"),a=X("#b67441"),s=X("#ecad54"),i=X("#ffd28a",!0).clone();i.color.setRGB(4.1,2.1,.67);const r=(p,u,g,x,S,M,w)=>V(o,new Ve(x,S,M,2,.014),w,p,u,g),l=X("#d7a969");Cc(o,n,l,i,s,r);const h=new ie;for(const p of[-1,1]){const u=L(p*.26,2.098,-.04);Pe(h,L(0,Do,-.04),u,.014,.014,l),V(h,new tt(.032,.01,8,20),s,...u.toArray())}V(h,new He(.595,.61,.17,80),X("#252335"),0,ft,-.092).rotation.x=Math.PI/2;for(const p of[.513,.578])V(h,new tt(p,.012,6,90),s,0,ft,-.001);for(let p=0;p<20;p++){const u=Math.PI*p/10;V(h,new go(.014),p%5?s:i,.548*Math.sin(u),ft+.548*Math.cos(u),.004)}r(1.37,ft,-.084,.89,1.15,.125,a);for(let p=0;p<4;p++)r(0,.085,2.35+p*.16,1.36,.15,.155,p%2?a:n);r(0,.162,2.39,1.32,.009,.029,i),t.add(e(o));const c=new ie,f=e(h);c.position.set(0,Do,Ks),f.position.y=-Do,t.add(c),c.add(f),V(f,new ho(.512,96),Pc(),0,ft,.002);const m=$s(512,660);V(t,new je(.82,1.08),m.material,1.37,ft,-.018);const d=new To("#ffaf51",3.8,4.8,1.7);return d.position.set(.28,2.09,.85),t.add(d),{draw:p=>{const u=m.ctx;u.fillStyle="#152738",u.fillRect(0,0,512,660),u.textAlign="center",u.font='bold 41px "Space Grotesk",sans-serif',u.fillStyle="#ffdf99",u.fillText("BLAME THE WIND",256,83,426),u.fillRect(43,112,426,4);for(const[g,{points:x}]of xa.entries()){const S=119+g*137;u.fillStyle=["#ff6850","#4eb6a5","#f4b669"][g],u.beginPath(),u.arc(S,189,46,0,7),u.fill(),u.fillStyle="#15192b",u.fillText(x,S,203)}u.font='bold 34px "IBM Plex Mono",monospace';for(let g=0;g<3;g++){const x=310+61*g;u.fillStyle=pn[g],u.fillText("0"+(g+1),92,x),u.fillStyle="#9d9daf",u.fillText("··········",246,x),u.fillStyle="#fff3d6",u.fillText(p[g]??"–",416,x)}u.fillStyle="#ffdf99",u.fillRect(43,476,426,4),u.font='bold 67px "Space Grotesk",sans-serif',u.fillText(p.reduce((g,x)=>g+x,0)+" pts",256,578),u.font='bold 27px "IBM Plex Mono",monospace',u.fillText("TARGET  "+un,256,625),m.material.map.needsUpdate=!0},pivot:c,disk:f}}function _c(t){const e=new ie,o=new Le({color:"#ffc681",metalness:.49,roughness:.31});Pe(e,L(0,0,0),L(0,0,.26),.005,.011,o),Pe(e,L(0,0,.044),L(0,0,.109),.016,.014,X("#1e213a")),Pe(e,L(0,0,.06),L(0,0,.088),.017,.016,X(t,!0));const n=new Ht;n.moveTo(0,.15),n.lineTo(.033,.214),n.lineTo(.031,.247),n.lineTo(0,.264),n.closePath();const a=new mn(n);a.rotateX(Math.PI/2);for(let s=0;s<4;s++){const i=V(e,a,X(t,s%2===1));i.rotation.z=s*Math.PI/2}return e.visible=!1,e}function Dc({scene:t,camera:e,ui:o,height:n,sound:a,record:s,reduced:i,bake:r}){const l=new ie;t.add(l),l.position.set(ao,n(ao+to,Xt),Xt),l.rotation.y=Math.PI/2;const{draw:h,pivot:c,disk:f}=zc(l,r);h([]);const m=pn.map(_c);l.add(...m);const d=L(),v=yc(o.host,l,e,i),p=V(l,new Zi(.94,1,52),new Fe({transparent:!0,depthWrite:!1}));p.visible=!1;const u=new ut(new mo(1,6,4),new Fe({transparent:!0,opacity:.8,depthWrite:!1,blending:bt}),12),g=new Ft;u.visible=!1,u.frustumCulled=!1,l.add(u);const x=new xe,S=L(),M=new ws,w=new la(L(1,0,0),-ao-Zn),b=L(),y=L(0,0,1),_=L(),D=Tc(l,i);let z,I=0,k,C,A,E,W,G,q;const ae=K=>i?.72*K:K;function ee(K){c.rotation.z=(i?.115:.25)*ln(ae(K)-.25)}function le(K){ee(K);const R=ae(K),j=ln(R);return D(R,j),j}function se(){G=.17+.11*H.smoothstep(e.aspect,1.34,1.58),e.position.copy(l.localToWorld(L(G,fs,to))),e.rotation.set(0,Math.PI/2,0,"YXZ"),e.fov=Math.max(52,2*Math.atan(1.72/(to*e.aspect))*180/Math.PI),q=(to-Zn)*Math.tan(H.degToRad(e.fov/2)),e.updateProjectionMatrix(),e.updateMatrixWorld()}function Me(){se(),z=[],A=0,C=0,k="aim",E=null,h(z),x.set(-.24,.19),p.visible=!1,m.forEach(K=>{l.add(K),K.visible=!1}),me(),o.hint(Yn),o.caption("Time the swing · Score <b>"+un+"</b> in three throws"),o.badge("Blame the Wind","0 pts")}function me(K=ln(ae(I))){const R=q*e.aspect,j=fs-ft;x.x=H.clamp(x.x,G-R,G+R),x.y=H.clamp(x.y,j-q,j+q),d.set(x.x,ft+x.y,Zn);const F=k==="charge"?Zl(C):0;he(F),b.copy(m[z.length].position),W=Yl(F,K),v.show(d,W,b,F,k==="charge"),o.throwMeter(F,K)}function We(K,R,j,F){if(k!=="aim"&&k!=="charge")return;M.setFromCamera({x:K,y:R},e);const U=M.ray.intersectPlane(w,L());U&&(l.worldToLocal(U),x.set(U.x,U.y-ft),j&&k==="aim"?nt(F):me())}function Oe(K,R){k!=="aim"&&k!=="charge"||(x.x+=K*q*e.aspect,x.y+=R*q,me())}function he(K){const R=m[z.length];R.visible=!0;const j=1.8+.22*K,F=to-j;R.position.set(G+F*(.37+.045*K+.025*x.x),1.62-F*(.31-.018*x.y),j),R.rotation.set(.18+.04*K,.18-.15*x.x,.28+.52*K)}function nt(K){k==="aim"&&(k="charge",E=K,C=0,o.caption(),o.hint(kc),me())}function Ne(K){if(k==="end"&&K==="KeyR")return Me();K==="Space"&&nt(K)}function Te(K){k!=="charge"||K!==void 0&&K!==E||(E=null,k="aim",C=0,o.hint(Yn),me())}function Ye(K){k!=="charge"||K!==E||(S.copy(d),k="flight",E=null,C=0,v.hide(),o.hint(Yn),u.material.color.set(pn[z.length]).multiplyScalar(2.4),a.tone(570,140,.024,.18,0,"triangle"))}function Ge(K){const R=Math.min(.31,K);if(u.visible=!i&&K>.13,!!u.visible){for(let j=0;j<u.count;j++){const F=j/u.count;W.sample(g.position,b,S,K-.13-F*(R-.13)),g.scale.setScalar(.011*(1-F)*Math.min(1,(K-.13)*6)),g.updateMatrix(),u.setMatrixAt(j,g.matrix)}u.instanceMatrix.needsUpdate=!0}}function qe(K){u.visible=!1,ee(I-(C-W.duration));const R=f.worldToLocal(l.localToWorld(K.position.clone())),j=R.y-ft,F=Xl(R.x,j);Math.hypot(R.x,j)<=.602?(f.attach(K),f.add(p),p.position.copy(R),p.position.z=.02):(K.visible=!1,l.add(p),p.position.copy(K.position)),ee(I),z.push(F),A+=F,h(z),a.tone(218,54,.12,.18,0,"triangle"),F&&(a.tone(1180,262,.037,.071),a.note(F===50?6:F===25?4:2)),p.material.color.set(pn[z.length-1]),p.scale.setScalar(.035),p.material.opacity=1,p.visible=!0;const U=j<-.46?"Short · Hold longer":j>.46?"High · Release sooner":"Just outside!";o.caption(F===50?"Bullseye! <b>+50</b>":F?"<b>+"+F+"</b>":U),o.badge("Blame the Wind",A+" pts",Math.min(1,A/un)),k="hit",C=0}function dt(K,R){I+=K,C+=K,se();const j=le(I);if(a.wind(j),k==="aim"||k==="charge"){const F=(U,Y,Z,te)=>Number(R.has(U)||R.has(Y))-Number(R.has(Z)||R.has(te));x.x+=F("KeyD","ArrowRight","KeyA","ArrowLeft")*K*.76,x.y+=F("KeyW","ArrowUp","KeyS","ArrowDown")*K*.76,me(j),C>2.2&&o.caption()}else if(k==="flight"){const F=m[z.length],U=Math.min(1,C/W.duration);W.sample(F.position,b,S,U),W.sample(_,b,S,U-.01).sub(F.position).normalize(),F.quaternion.setFromUnitVectors(y,_),F.rotateZ(.8+U*2.4),U===1?qe(F):Ge(U)}else if(k==="hit"){if(p.scale.setScalar(.035+.27*C),p.material.opacity=Math.max(0,1-2.25*C),C<.78)return;if(p.visible=!1,C=0,z.length<3){k="aim",o.caption(),me(j);return}k="end",s(A);const F=A>=un;F?a.win():a.miss(),o.caption("<small>"+A+" points</small>"+(A===150?"Three bullseyes!":F?"Target reached!":"Give it another throw?")),o.hint(ga)}}return{start:Me,point:We,aimBy:Oe,press:nt,key:Ne,update:dt,release:Ye,cancel:Te,replay:Me,locksPointer:()=>k!=="end",replayLabel:()=>k==="end"?In:null,idle(K){I=K,le(K)},spot:{x:ao+to,y:l.position.y+1.13,z:Xt,radius:1.65},stop(){v.hide(),u.visible=p.visible=!1,(k==="aim"||k==="charge"||k==="flight")&&(m[z.length].visible=!1),E=null}}}const Ac="/gs-not-so-tiny-game/assets/smush-meow-quick-D1wE7Ebz.mp3",en=[293.66,369.99,440,554.37,659.25,739.99,880];function Ic(t){let e,o,n;function a(r){const l=t();if(l?.state!=="running")return;if(!n){let x=function(S){const M=l.createBiquadFilter(),w=l.createGain();return M.type="bandpass",M.Q.value=S,w.gain.value=0,u.connect(M).connect(w).connect(g),{filter:M,gain:w}};const v=l.createBuffer(1,l.sampleRate*4,l.sampleRate),p=v.getChannelData(0);for(let S=0;S<p.length;S++)p[S]=Math.random()*2-1;const u=l.createBufferSource(),g=l.createStereoPanner();u.buffer=v,u.loop=!0,g.connect(l.destination),n={source:u,pan:g,rush:x(.82),leaves:x(1.16)},u.start()}const{rush:h,leaves:c,pan:f}=n,m=l.currentTime,d=Math.abs(r);f.pan.setTargetAtTime(.54*r,m,.12),h.filter.frequency.setTargetAtTime(195+365*d,m,.13),h.gain.gain.setTargetAtTime(.023+.125*d,m,.105),c.filter.frequency.setTargetAtTime(1500+1360*d,m,.09),c.gain.gain.setTargetAtTime(.002+.025*d*d,m,.075)}function s(r,l=r,h=.036,c=.3,f=0,m="sine"){const d=t();if(d?.state!=="running")return;const v=d.currentTime+f,p=d.createOscillator(),u=d.createGain();p.type=m,p.frequency.setValueAtTime(r,v),p.frequency.exponentialRampToValueAtTime(l,v+c*.68),u.gain.setValueAtTime(1e-4,v),u.gain.exponentialRampToValueAtTime(h,v+.009),u.gain.exponentialRampToValueAtTime(1e-4,v+c),p.connect(u).connect(d.destination),p.start(v),p.stop(v+c+.01)}function i(r=0){const l=en[r%en.length];s(l,l,.052,.57),s(2.003*l,l*2,.014,.31)}return{note:i,tone:s,wind:a,win(){[0,2,3,6].forEach((r,l)=>s(en[r],en[r],.04,.7,l*.085))},miss(){s(246,130,.044,.34,0,"triangle"),s(196,98,.04,.38,.1)},loadVoice(){const r=t();r&&!o&&fetch(Ac).then(l=>l.arrayBuffer()).then(l=>r.decodeAudioData(l)).then(l=>o=l).catch(()=>{})},meow(){const r=t();if(!r||!o)return i(5);e=r.createBufferSource(),e.buffer=o,e.connect(r.destination),e.start()},stop(){if(e?.stop(),e=null,!n)return;const{rush:r,leaves:l,source:h}=n,c=h.context.currentTime;for(const f of[r,l])f.gain.gain.setTargetAtTime(0,c,.035);h.stop(c+.18),n=null}}}function Lc(t){const e=document.createElement("section");e.className="after-games",e.hidden=!0,e.innerHTML=`
    <div class="ag-badge" hidden><strong></strong><span></span><div><i></i></div></div>
    <div class="ag-air" role="meter" aria-label="Air" aria-valuemin="0" aria-valuemax="${bn}" hidden>
      Air ${'<i aria-hidden="true"></i>'.repeat(bn)}
    </div>
    <div class="ag-caption" aria-live="polite"></div>
    <div class="ag-throw" hidden>
      <label>Power <span><i></i><b></b></span></label>
      <label>Wind <span><i></i></span></label>
    </div>
    <div class="ag-hint" aria-live="polite"></div>
    <div class="ag-completion" hidden>
      <p role="status">That's all :) you can hang out or exit any time</p>
      <button type="button" aria-label="Exit to chapters" aria-keyshortcuts="X"><kbd aria-hidden="true">X</kbd> Exit</button>
    </div>`,t.after(e);const o=p=>e.querySelector(p);function n(p,u){p.lastContent!==u&&(p.innerHTML=u,p.lastContent=u)}const a=o(".ag-badge"),s=o("strong"),i=o("span"),r=o("i"),l=o(".ag-air"),h=l.querySelectorAll("i");h.forEach((p,u)=>p.style.setProperty("--delay",u*24+"ms"));const c=o(".ag-throw"),f=o(".ag-completion"),m=f.querySelector("p");f.querySelector("button").onclick=Ss,c.style.setProperty("--level",Ro*100+"%"),c.style.setProperty("--band",na*200+"%");const d=o(".ag-throw i"),v=o(".ag-throw label:last-child i");return{activity(p){const u=document.getElementById("pause-game");u.querySelector("kbd").hidden=!!p,u.title=p?"Pause":"Pause (Esc)",p?(e.dataset.game=p.id,u.removeAttribute("aria-keyshortcuts")):(delete e.dataset.game,u.setAttribute("aria-keyshortcuts","Escape"))},host:e,air(p){l.hidden=p==null,!(l.hidden||l.getAttribute("aria-valuenow")===String(p))&&(l.setAttribute("aria-valuenow",p),l.dataset.state=p<ns?"low":p===ns?"reserve":"full",h.forEach((u,g)=>u.classList.toggle("spent",g>=p)))},throwMeter(p,u){c.hidden=!1;const g=Vs(p);c.dataset.band!==g&&(c.dataset.band=g),d.style.transform="scaleX("+p+")",v.style.width=Math.abs(u)*45+"%",v.style.transform=u<0?"scaleX(-1)":""},trailLayout(){const p=e.clientWidth,u=e.clientHeight,g=p>=1080&&p>1.55*u;if(e.classList.toggle("trail-side",g),g)return{side:g,top:.022,bottom:.022};const x=Math.max(u-o(".ag-caption").offsetTop+8,150);return{side:g,top:Math.min(.19,(a.offsetTop+a.offsetHeight+5)/u),bottom:Math.min(.44,x/u)}},clearTrailLayout(){e.classList.remove("trail-side")},badge(p,u="",g=0){a.hidden=!p,n(s,p),n(i,u),r.parentElement.hidden=!g,r.style.transform="scaleX("+g+")"},hint(p=""){n(o(".ag-hint"),p)},caption(p=""){n(o(".ag-caption"),p)},completion(p,u){f.hidden=!p,m.hidden=!u},reset(){l.hidden=c.hidden=!0,this.badge(""),this.caption(),this.hint()}}}function Rc({scene:t,camera:e,crossing:o,canvas:n,panorama:a,maze:s,route:i,height:r,getAudio:l,reduced:h,place:c,bake:f,orient:m,captureLookPointer:d}){const v=Lc(n),p=Ic(l),u={scene:t,camera:e,canvas:n,panorama:a,ui:v,sound:p,getAudio:l,maze:s,route:i,height:r,reduced:h,record:D,place:c,bake:f},g=[{...wc(u),id:"leaf",title:"Leaf of Faith",color:"#8fffe0",icon:"M3 21Q15 14 19 5M6 18C0 6 14 7 21 2C23 17 14 23 6 18Z M12 14L11 10M12 14L17 14"},{...Dc(u),id:"darts",title:"Blame the Wind",color:"#ffd184",icon:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L21 3M17 7V4l3-2v3h3l-3 3Z"},{...Jl(u),id:"maze",title:"Smush Says",color:"#c4b0ff",icon:"M3 6L8 8L12 6L16 8L21 6L20 18L12 22L4 18Z M6 12L10 14M14 14L18 12M11 17H13"}],x=Vl(t,e,g,h);let S=null,M,w,b=0,y=null;const _=()=>!!S?.locksPointer?.();function D(k,C){S.best=Math.max(S.best??0,k),S.result=S.id==="maze"?"Smush found":"Best ✦ "+S.best+(C?" / "+C:" pts")}function z(k){!k||S||(S=k,M=void 0,x.hide(),n.focus({preventScroll:!0}),w=e.position.clone(),v.reset(),v.host.hidden=!1,v.activity(k),S.start(),_()?d():document.pointerLockElement===n&&document.exitPointerLock())}function I(){return S?(e.position.copy(w),e.near=.055,e.fov=64,e.updateProjectionMatrix(),S.stop(),p.stop(),S=null,m(),y===null&&g.every(k=>k.result)&&(y=b),v.reset(),v.activity(null),n.focus({preventScroll:!0}),!0):!1}return v.host.querySelector(".ag-hint").onclick=k=>{const C=k.target.closest("button")?.dataset.action;C==="replay"&&S&&(S.replay?.(),n.focus({preventScroll:!0}),_()&&d()),C==="leave"&&I()},{compile(k,C){return Promise.all(g.map(A=>A.compile?.(k,C)))},prepare(k){const C=k.renderToScreen;k.renderToScreen=!1;try{for(const A of g)A.prepare?.(k)}finally{k.renderToScreen=C}},preview(k){z(g.find(C=>C.id===k))},get active(){return!!S},get locksPointer(){return _()},get activity(){return S&&{id:S.id,title:S.title,replayLabel:S.replayLabel()}},renderRiver(k){return S?.id!=="leaf"?!1:(S.render(k),!0)},leave:I,key(k){if(S){const C=k==="KeyR"&&S.replayLabel();S.key(k),C&&_()&&d()}else k==="KeyX"&&y!==null?Ss():k==="KeyF"&&!o.active&&(o.board()?(M=void 0,v.hint(),x.hide()):z(es(g,e.position)))},point(k,C){if(S?.aimBy&&document.pointerLockElement===n){C&&S.press(k.pointerId);return}const A=n.getBoundingClientRect();S?.point?.((k.clientX-A.left)*2/A.width-1,1-(k.clientY-A.top)*2/A.height,C,k.pointerId)},aimBy(k,C){S?.aimBy?.(k*2/n.clientWidth,-C*2/n.clientHeight)},release(k){S?.release?.(k)},cancel(k){S?.cancel?.(k)},update(k,C){S.update(k,C)},explore(k){b+=k,v.host.hidden=!1,y!==null&&v.completion(!0,b-y<12);for(const W of g)W.idle(b);const C=es(g,e.position);x.update(b,C);const A=C||o.prompt();if(M===A)return;if(M=A,!M){v.hint();return}if(typeof M=="string"){v.hint("<kbd>F</kbd> "+M);return}const E=M.result?"<em></em><small>"+M.result+"</small>":"";v.hint("<kbd>F</kbd> Play "+M.title+E)}}}async function Fc(t,e,o,n,a,s){const i=Ce(7027),r=new aa;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const l=Tl(t,r,e);t.toneMappingExposure=1.05,r.environment=ir(t),r.environmentIntensity=.57,r.fog=new Yi("#625884",.032),r.add(new Ms("#b4caee","#665477",.85));const h=new gn("#ffdb9b",3.05);h.position.set(-16,12,-8),h.castShadow=!0,Object.assign(h.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),h.shadow.mapSize.set(2048,2048),h.shadow.normalBias=.045,h.shadow.bias=-3e-4,r.add(h);const c=new gn("#86a8ef",.86);c.position.set(6,8,-13),r.add(c);const f=lr(r);function m(P,T=!1){P.updateMatrixWorld(!0);const B=new Map;P.traverse(O=>{if(!O.isMesh)return;const $=O.geometry.clone();O.material.map||$.deleteAttribute("uv"),$.applyMatrix4(O.matrixWorld),B.has(O.material)||B.set(O.material,[]),B.get(O.material).push($)});const N=new ie;for(const[O,$]of B){if(!T||O.transparent||$.length<12||$.reduce((Q,fe)=>Q+fe.attributes.position.count,0)<12e3){V(N,ea($),O);continue}const ne=new Map;for(const Q of $){const fe=Q.attributes.position,ve=Math.floor(fe.getX(0)/8)+","+Math.floor(fe.getZ(0)/8);ne.has(ve)||ne.set(ve,[]),ne.get(ve).push(Q)}for(const Q of ne.values())V(N,ea(Q),O)}return N}const d=Cl();r.add(d);const{x:v,z:p,rx:u,rz:g,level:x}=Ae,S=-11.55,M=-2.98,w=-8.1,b=-3.14;function y(P,T){const B=Math.hypot((P-(S+w)*.5)/4.65,(T-(M+b)*.5)/2.55);return 1-H.smoothstep(B,.7,1.18)}const _=P=>2.45+1.5*Math.cos((P+3)*.25),D=-5.3,z=_(D);function I(P,T){const B=mt(P,T),O=.1+(.095*Math.sin(P*.49+T*.15)+.075*Math.cos(T*.57))+.62*Math.exp(-((P-7)**2+(T+10)**2)/48),$=H.smoothstep(B,.64,1.19),ne=H.smoothstep(T,5,14)*(1-H.smoothstep(B,1.12,4.5)),Q=xt(T),fe=H.smoothstep((P-Q.center)/Q.half*Math.sin(T*.52-.3),.12,.88),ve=-1.12+ne*(.28+fe*.35);return H.lerp(ve,H.lerp(O+ne*(.17+.1*Math.cos(T*.64+P*.72)),.38,y(P,T)),$)}const k=I(z,D),C=Pr(z,k),A=P=>P<D?C.center(P):_(P);function E(P,T){const B=I(P,T),N=jt.bankHeight(P,T,B);if(T>=D+.5)return N;const O=1-H.smoothstep(Math.abs(P-C.center(T)),C.width(T)+.32,C.width(T)+1.1),$=H.smoothstep(D+.5-T,0,1.08);if(T>C.exit){const ne=H.lerp(.01,.085,H.smoothstep(C.entrance-T,0,3.5));return H.lerp(N,C.floor(T)-ne,$*O)}return Math.min(N,C.terrace-.21)}function W(P,T){return T>=C.exit&&T<D-.2?Math.abs(P-C.center(T))<C.width(T)+.59:T<C.exit&&P>-13.8&&P<20.8}for(let P=0;P<453;P++)i();const G=new je(90,90,210,210);G.rotateX(-Math.PI/2);const q=G.attributes.position,ae=[],ee=new Float32Array(q.count),le=new Float32Array(q.count),se=new J,Me=new J("#a99c88"),me=new J("#70a99b"),We=new J;for(let P=0;P<q.count;P++){let T=q.getX(P),B=q.getZ(P);T+=(i()-.5)*.14,B+=(i()-.5)*.14;const N=mt(T,B);q.setXYZ(P,T,E(T,B),B);const O=.5+.5*Math.sin(T*.43+Math.sin(B*.62))*Math.cos(B*.53);We.set("#799448").lerp(new J("#abc45c"),O*.83),se.copy(We);const $=Math.abs(T-A(B));if(se.lerp(Me,1-H.smoothstep($,1.05,1.75)),ee[P]=Math.max(y(T,B),Qo(T,B)*.76)*H.smoothstep(N,1.05,1.28),se.lerp(Me,ee[P]*.86),B<D+.65&&$<2.3&&B>C.exit){const ne=(1-H.smoothstep($,1.55,2.3))*H.smoothstep(D+.65-B,0,1.4);ee[P]=Math.max(ee[P],ne),se.multiplyScalar(1-.55*ne*H.smoothstep(C.entrance+.45-B,0,3.2))}le[P]=H.smoothstep(B,2.8,6.5)*(1-H.smoothstep(N,1,1.3+.12*Math.sin(B*1.18+T*.75))),se.lerp(me,1-H.smoothstep(N,.91,1.23)),se.multiplyScalar(.94+i()*.095),ae.push(se.r,se.g,se.b)}G.setAttribute("gravel",new ht(le,1)),G.setAttribute("campWear",new ht(ee,1)),G.setAttribute("color",new pe(ae,3)),G.computeVertexNormals();const Oe=pa(new Le({vertexColors:!0,roughness:.97}),null,!0);for(const P of Bl(G))V(r,P,Oe).castShadow=!1;await wo();const he=new ie,nt=[],Ne=[],Te=[],Ye=P=>Te.push(er(P));function Ge(P,T,B,N=i()*6,O=!0){const $=T<C.entrance-1&&T>C.exit-1.5&&Math.abs(P-C.center(T))<C.width(T)+Math.max(3.65,3.5*B),ne=mt(P,T)>1.2&&Qo(P,T)<.08,fe=!(Math.abs(P+16.15)<1.72+3.1*B&&Math.abs(T+2)<1.8+3.1*B)&&!$&&!W(P,T)&&ne&&!(jt.clearRoad(P,T,1.3*B)||jt.obscuresBend(P,T,B));nt.push({x:P,z:T,s:B,rot:N,visible:fe,detailed:O}),fe&&Ne.push({x:P,z:T,r:.4*B})}[[-15.85,3.48,.94],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.95,-6.75,.97],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(P=>Ge(...P));for(let P=0;P<370;P++){const T=i()*Math.PI*2,B=15+i()*28,N=Math.cos(T)*B,O=Math.sin(T)*B;Math.abs(N-_(O))>2.8&&!(O<-14&&N>1&&N<5.5)&&Ge(N,O,.43+i()*.9,i()*6,!1)}for(const[P,T,B,N,O]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:$,half:ne}=xt(P);Ge($+T*(ne*1.3+B),P,N,O)}const qe=new Ft;for(let P=0;P<4;P++){const T=m(P===3?zs():Ds(42+P)),B=nt.filter(({visible:N,detailed:O},$)=>N&&(O?$%3===P:P===3));for(const N of T.children){const O=P!==3&&N.material.map?B.map($=>[$]):[B];for(const $ of O){const ne=new ut(N.geometry,N.material,$.length);$.forEach(({x:Q,z:fe,s:ve,rot:rt},$e)=>{qe.position.set(Q,E(Q,fe)-.04,fe),qe.rotation.set(0,rt,0),qe.scale.setScalar(ve),qe.updateMatrix(),ne.setMatrixAt($e,qe.matrix)}),ne.castShadow=P!==3,ne.receiveShadow=!0,r.add(ne)}}}const dt=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function K(P,T,B,N=!0){B*=1-.91*y(P,T);const O=E(P,T),$=B*(.48+i()*.35),ne=be(he,P,O+.03,T,B,$,B*(.74+.26*i()),X(dt[Math.floor(i()*5)]),i);if(N&&Mt(ne,i(),i(),i(),i()),Math.hypot(P-S,T-M)<3.05||zo(gt,P,T,B+.3)||hs(P,T)||W(P,T)||Qo(P,T)>.08||T>4.25&&mt(P,T)<1.2||jt.clearRoad(P,T,B)){he.remove(ne);return}B>.6&&Ne.push({x:P,z:T,r:B*.66})}for(let P=0;P<54;P++){const T=P/54*Math.PI*2+i()*.055,B=.98+i()*.13,N=v+Math.cos(T)*u*B,O=p+Math.sin(T)*g*B;(O<2.9||N<-6)&&K(N,O,.25+i()*.48)}for(let P=0;P<170;P++){const T=i()*55-27,B=i()*55-27;mt(T,B)>1.23&&Math.abs(T-_(B))>2.2&&!(T>-8&&T<5&&B>-4&&B<12)&&K(T,B,.4+i()*2)}for(let P=0;P<200;P++){const T=v+(i()-.5)*u*2,B=p+(i()-.5)*g*2;if(mt(T,B)<.97){const N=.07+i()*.2;be(he,T,E(T,B)+.025,B,N,N*.55,N*.82,X(P%3?"#6fa99a":"#a5a887"),i)}}const R=G.getAttribute("color");for(let P=0;P<q.count;P++){const T=q.getX(P),B=q.getZ(P);if(Math.abs(T)>20||Math.abs(B)>20)continue;let N=1;for(const O of Ne){const $=T-O.x,ne=B-O.z,Q=O.r+.75;Math.abs($)>Q||Math.abs(ne)>Q||(N=Math.min(N,.53+.47*H.smoothstep(Math.hypot($,ne),O.r*.47,Q)))}R.setXYZ(P,R.getX(P)*N,R.getY(P)*N,R.getZ(P)*(.16+.84*N))}R.needsUpdate=!0,await wo();const j=_r(r,C,!0,Ye),F=jt.build(r,E),U=Zr(r,C,e,m),Y=el(r,C,U);await wo();const Z=yr();Z.position.set(z,k,D),he.add(Z);for(const P of[-1,1])Ne.push({x:z+P*2.06,z:D,r:.72});for(const P of[-1,1])for(let T=0;T<4;T++){const B=z+P*(2.55+T*.58),N=D-.26*T;K(B,N,.66+.26*Math.sin(T))}const{x:te,z:de}=et,oe={home:$a(he,et,i),camp:$a(he,gt,Ce(551))},ye=kr(),Re=ye.getObjectByName("Canoe hull"),ze=ye.getObjectByName("Stowed paddle");ye.remove(Re,ze);const ge=m(ye);ge.add(Re,ze),r.add(ge);const ce=Rl(ge,oe.home);r.add(ce.rope);function Se(P,T,B,N=!1){B*=1-.91*y(P,T);const O=E(P,T);for(let $=0;$<7;$++){const ne=$*2.4+i()*.28,Q=B*(.5+i()*.48),fe=Q*.16;if(zo(gt,P,T,.18)||hs(P,T)||W(P,T)||jt.clearRoad(P,T,.18))continue;const ve=wt([0,0,0,-fe,Q*.36,Q*.29,0,Q*.5,Q*.34,fe,Q*.36,Q*.29,0,Q*.62,Q*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),rt=V(he,ve,X(N?["#b54872","#db6281","#f895a3"][$%3]:["#487848","#77a444","#91b85a","#427b58"][$%4]),P,O,T);rt.rotation.y=ne}}for(let P=0;P<1650;P++){const T=i()*41-20,B=i()*39-19;if(Qo(T,B)>.16||mt(T,B)<1.13||Math.abs(T-_(B))<1.35||Math.hypot(T-te,B-de)<1.4)continue;const N=Math.sin(T*1.23)*Math.cos(B*.69)>.62&&i()>.5;Se(T,B,.15+i()*(N?.72:.68),N)}for(let P=0;P<280;P++){const T=i()*32-16,B=A(T)+(i()-.5)*3.3;if(mt(B,T)>1.18){const N=H.smoothstep(C.entrance-T,0,3.2),O=(.03+i()*.09)*(1-.55*N);be(he,B,E(B,T)+.01,T,O,O*.34,O*.75,X(N>.6?"#7b716d":"#a3896a"),i)}}const Ee=-4.4,Be=-2.85;for(let P=0;P<3;P++)for(let T=-2;T<=2;T++){const B=Ee+T*.64,N=Be-P*.82,O=be(he,B,.07+P*.28,N,.64,.58+.16*P,.84,X(dt[(T+2+P)%5]),i);Mt(O,i(),i(),i(),i()),Ye(O)}const _e=E(w,b);for(let P=0;P<12;P++){const T=P*Math.PI/6;be(he,w+.49*Math.cos(T),_e+.1,b+.49*Math.sin(T),.18,.16,.15,X(dt[P%5]),i)}for(let P=0;P<3;P++){const T=P*Math.PI/3;Pe(he,L(w-.36*Math.cos(T),_e+.14,b-.36*Math.sin(T)),L(w+.36*Math.cos(T),_e+.17,b+.36*Math.sin(T)),.09,.095,X("#88472f"),8)}const at=E(S,M),Qe=.54,St=at-.05,Fo=tr(S,M,Qe),kt=Qr((P,T)=>E(S+P*Math.cos(Qe)+T*Math.sin(Qe),M-P*Math.sin(Qe)+T*Math.cos(Qe))-St);kt.position.set(S,St,M),kt.rotation.y=Qe,he.add(kt),Ye(be(he,Ee+.04,.19,Be+.83,.27,.48,.5,X("#737982"),Ce(49)));const Ma=Dl(he,E);r.add(Ma),Il(he,E,A),Al(he,z,k,D),Ka(he,-6.95,x,3.1),Ka(he,-1.45,x,-.43);for(const P of[-1,1]){const T=new Ze([L(P*2.13,.09,.76),L(P*2.05,.35,.765),L(P*2.16,.55,.76),L(P*2.02,.73,.76),L(P*2.1,1.04,.76)]),B=V(he,new Ke(T,14,.013,5,!1),X(P<0?"#66f5d9":"#ffd764",!0),z,k,D);B.castShadow=!1}Ll(he,E,x,Ae),kl(he,E,x),await wo(),r.add(m(he,!0));const En=Kr();En.group.position.set(w,_e+.13,b),r.add(En.group);function Wo(P,T,B,N,O,$){const ne=document.createElement("canvas");ne.width=ne.height=64;const Q=ne.getContext("2d"),fe=Q.createRadialGradient(32,32,0,32,32,32);fe.addColorStop(0,"rgba(255,255,255,.92)"),fe.addColorStop(.19,"rgba(255,255,255,.52)"),fe.addColorStop(.49,"rgba(255,255,255,.17)"),fe.addColorStop(1,"rgba(255,255,255,0)"),Q.fillStyle=fe,Q.fillRect(0,0,64,64);const ve=new xs(new bs({map:new co(ne),color:N,transparent:!0,opacity:$,depthWrite:!1,blending:bt}));return ve.position.set(P,T,B),ve.scale.setScalar(O),r.add(ve),ve}const ya=Wo(w,_e+.51,b,"#ff962a",2.3,.49),Uo=new To("#ff8d28",22,6);Uo.position.copy(ya.position),r.add(Uo);const Sa=Wo(z,k+4.01,D+1.03,"#ffc557",1.2,.22);for(const P of[-1,1])Wo(z+2.06*P,k+1.62,D+.96,"#ffb736",1.22,.82);const Js=[Oo(r,L(-3.5,7.4,-.2),L(2.3,.03,1),.92,.073,"#ffda98"),Oo(r,L(-3.9,7.2,-.8),L(1.55,.05,.45),.32,.043,"#fff0bf"),Oo(r,L(-6.6,3.05,-3.92),L(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),Oo(r,L(-6.2,2.82,-3.83),L(-4.63,.02,-2.49),.26,.035,"#c6f4df")],ka=new To("#ffac48",2.1,3.4);ka.position.copy(kt.localToWorld(L(-.055,.34,.49))),r.add(ka);const jo=new ps("#ffcc7a",55,21,.99,.82,1.7);jo.position.set(-7.4,6.4,2.1),jo.target.position.set(-5.2,2,-2.5),r.add(jo,jo.target);const ei=Wo(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),Pa=El(Ee,Be,x);r.add(Pa.group);const Ca=[];for(let P=0;P<1100;P++){const T=i()*Math.PI*2,B=.09+i()*.89,N=89;Ca.push(Math.sin(T)*Math.sqrt(1-B*B)*N,B*N,Math.cos(T)*Math.sqrt(1-B*B)*N)}const Ta=new Ue;Ta.setAttribute("position",new pe(Ca,3)),r.add(new Ao(Ta,new Qi({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const Yt=zl(E,Uo.position),Bn=Pl();r.add(Yt,Bn.mesh);const ti=new ca().setFromObject(Yt),za=new Ki,oi=new ot,No=86,_a=new Float32Array(No*3),Da=new Float32Array(No),Aa=new Float32Array(No*3),ni=[[-4.4,-2.1,1.07,.91,"#9af9db"],[w+.3,b+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let P=0;P<No;P++){const[T,B,N,O,$]=ni[P%4],ne=i()*6.283,Q=Math.sqrt(i())*N,fe=T+Q*Math.cos(ne),ve=B+Q*Math.sin(ne);_a.set([fe,Math.max(.05,E(fe,ve))+.23+i()*O,ve],P*3),new J($).toArray(Aa,P*3),Da[P]=i()*19}const Go=new Ue;Go.setAttribute("position",new ht(_a,3)),Go.setAttribute("phase",new ht(Da,1)),Go.setAttribute("tint",new ht(Aa,3));const Fn=new ke({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:bt,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),Ia=new Ao(Go,Fn);Ia.renderOrder=4,r.add(Ia);for(const P of[-1,1]){const T=new To("#ffb955",23,7);T.position.set(z+P*1.75,k+1.7,D+.6),r.add(T)}const Wn=new To("#ffc171",0,6);Wn.position.set(z,k+3.1,D+.35),r.add(Wn);const Un=new ie;r.add(Un);const ai=new Fe({color:new J(2.9,1.7,.43)});for(let P=0;P<22;P++){const T=new we(new go(.013+P%3*.004),ai);T.userData.phase=P*2.399,Un.add(T)}function si(P){const T=Math.hypot(e.position.x-z,e.position.z-D),B=1-H.smoothstep(T,1.5,8);Wn.intensity=2+B*29,Sa.material.opacity=.18+B*.62,Sa.scale.setScalar(.7+B*1.3),Un.children.forEach((N,O)=>{const $=N.userData.phase,ne=(P*.13+O/22)%1,Q=ne*Math.PI;N.position.set(z+Math.cos(Q)*1.67,k+1.64+Math.sin(Q)*1.66+.04*Math.sin($+P*2),D+.84+.13*Math.sin(P+$)),N.scale.setScalar((.09+B)*Math.sin(ne*Math.PI))})}let st=0,Wt=0,De=2.5;function Qt(){e.rotation.set(Wt,st,0,"YXZ"),e.updateMatrixWorld()}const La=(P,T)=>zo(et,P,T)?et:zo(gt,P,T)?gt:null,Ra=(P,T)=>T<C.entrance&&(P>=no.x||T<=C.exit);function jn(P,T){if(Ra(P,T))return T>C.exit?C.floor(T)+da(C,P,T):C.terrace;const B=La(P,T);return B?B.y+.06:E(P,T)}function Nn(P,T){if(Ra(P,T)){const B=Math.abs(P-C.center(T));return T>=C.exit?B<C.width(T)-.26&&(T>-14||Cr(C,P,T)>1.73):U.onFloor(P,T)&&!U.blocked(P,T)}return P<an.west||P>an.east||T>an.south||T<no.z||E(P,T)<x+.1&&!La(P,T)||Sc(P,T)||jt.clearRoad(P,T,.18)||Fo.contains(P,T)||Te.some(B=>B(P,T))||Math.hypot(P-w,T-b)<.62?!1:!Ne.some(B=>Math.hypot(P-B.x,T-B.z)<B.r+.19)}function Ea(P,T){const B=H.smootherstep(P,.3,2.28),N=H.smootherstep(P,.75,3.15),O=te-.09+.058*Math.sin(2*Math.PI*B)*Math.sin(Math.PI*B)-.11*B,$=5.23-1.47*B,ne=.055*Math.sin(2*Math.PI*B)**2-.035*Math.sin(Math.PI*B);e.position.set(O,jn(O,$)+1.68+ne,$);const Q=L(-4.38-1.3*N,.42+.68*N,1.08-1.75*N).sub(e.position).normalize(),fe=Math.atan2(-Q.x,-Q.z),ve=Math.asin(Q.y),rt=H.smootherstep(P,.6,3.2);if(rt>=1)st=fe,Wt=ve;else{const $e=L(w,_e+.52,b).sub(e.position).normalize(),Ba=Math.tan(H.degToRad(e.fov)/2),Ut=L((2*T.x-1)*Ba*e.aspect,(1-2*T.y)*Ba,-1).normalize(),Gn=Math.asin(H.clamp($e.y/Math.hypot(Ut.y,Ut.z),-1,1))-Math.atan2(Ut.y,-Ut.z),Fa=Math.atan2($e.x,$e.z)-Math.atan2(Ut.x,Ut.y*Math.sin(Gn)+Ut.z*Math.cos(Gn)),Wa=fe-Fa;st=Fa+rt*Math.atan2(Math.sin(Wa),Math.cos(Wa)),Wt=H.lerp(Gn,ve,rt)}Qt()}const bo=sr({boat:ge,paddle:ze,line:ce,posts:oe,camera:e,waterY:x,getAudio:n,reduced:a,look(P,T){st=P,Wt=T,Qt()}}),it=Rc({scene:r,camera:e,crossing:bo,canvas:t.domElement,panorama:d.material.uniforms.panorama.value,maze:U,route:C,height:E,getAudio:n,reduced:a,bake:m,orient:Qt,captureLookPointer:s,place(P,T,B,N){e.position.set(P,jn(P,T)+1.68,T),st=B,Wt=N}});function ii(P,T){it.active||bo.active||(st-=P,Wt=H.clamp(Wt-T,-1.32,1.32),Qt())}function ri(P,T){if(bo.active){o(!1,P);return}if(it.active){it.update(P,T),o(!1,P);return}const B=Number(T.has("KeyW"))-Number(T.has("KeyS")),N=Number(T.has("KeyD"))-Number(T.has("KeyA"));let O=!1;if(B||N){const $=Math.max(1,Math.ceil(P*3.25/.14)),ne=P*3.25/($*Math.hypot(B,N)),Q=e.position,fe=(-Math.sin(st)*B+Math.cos(st)*N)*ne,ve=(-Math.cos(st)*B-Math.sin(st)*N)*ne;for(let rt=0;rt<$;rt++){const $e=Fo.slide(Q.x+fe,Q.z+ve);$e&&Nn($e.x,$e.z)?(Q.x=$e.x,Q.z=$e.z):(Nn(Q.x+fe,Q.z)?Q.x+=fe:fe&&(O=Y.blocked(Q.x+fe,Q.z,Q,De)||O),Nn(Q.x,Q.z+ve)?Q.z+=ve:ve&&(O=Y.blocked(Q.x,Q.z+ve,Q,De)||O))}Q.y=jn(Q.x,Q.z)+1.68,Qt()}it.explore(P),o(O,P)}function li(P,T,B=!1){const N=t.getPixelRatio(),O=B&&N>1?1/N:1;Fn.uniforms.pixelScale.value=N*T*O/800,l.setSize(P*O,T*O),N>1&&!B&&l.passes[1].setSize(P,T)}await wo(),await Promise.all([cr(),ys(t,e,r,{outputTarget:l.readBuffer,extras:U.reflections}),it.compile(t,l.readBuffer)]),h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0;function Vo(P){if(it.renderRiver(l))return;De+=P,Y.update(De);const T=e.position.z>C.exit+3;(T||h.shadow.needsUpdate)&&bo.update(P,De),za.setFromProjectionMatrix(oi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Yt.visible=Bn.mesh.visible=T&&za.intersectsBox(ti),Ma.visible=T||h.shadow.needsUpdate,Yt.visible&&(Yt.material.uniforms.worldToHull.value.copy(ge.matrixWorld).invert(),Bn.update(De)),Pa.time.value=De,En.time.value=De,Uo.intensity=18+1.8*Math.sin(De*5.5)+.7*Math.sin(De*9.7),ei.material.opacity=.23+.04*Math.sin(De*1.4),ya.material.opacity=.39+.03*Math.sin(De*5),Fn.uniforms.clock.value=De,Yt.material.uniforms.clock.value=De,Cs.value=De,f(De);for(const O of Js)O.uniforms.time.value=De;si(De),j(De),U.update(De),F(De,T);const B=H.smoothstep(-e.position.z,16.8,21.6);d.material.uniforms.night.value=B,d.material.uniforms.clock.value=De;const N=l.passes[1];N.strength=H.lerp(.28,.52,B),N.threshold=H.lerp(1.24,.77,B),l.render()}function ci(){e.position.set(C.center(C.exit),C.terrace+1.68,C.exit),Qt(),Vo(0),Ea(4.2),Vo(0)}const fi=Ji(t.getContext(),()=>{const P=l.renderToScreen;l.renderToScreen=!1;try{Vo(0)}finally{l.renderToScreen=P}});return{resize:li,frameArrival:Ea,turnView:ii,move:ri,render:Vo,prepare:ci,games:it,playback:fi,get inMotion(){return bo.active||it.active},prepareGames:()=>it.prepare(l),leaveGame:it.leave}}export{Fc as finaleWorld};
