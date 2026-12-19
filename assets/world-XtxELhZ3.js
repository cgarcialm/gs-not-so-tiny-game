import{V as re,g as X,aM as un,a9 as ls,aS as Hn,d as ta,e as Me,aT as po,S as Ce,ao as oa,aU as ii,aV as lo,aW as cs,at as ri,aX as li,aY as ci,G as ie,P as Ve,_ as J,H as ge,aw as wt,aZ as fi,q as Ee,aE as fs,f as We,Q as Be,a_ as Oe,y as He,ap as na,a$ as aa,as as $e,j as Ze,aI as Ot,b0 as ao,F as Ne,a as be,aG as vt,a0 as Ao,b1 as bn,am as hi,b2 as sa,M as at,c as It,W as so,b3 as io,b4 as co,ae as nt,b5 as Et,b6 as Io,b7 as ht,aJ as pn,a2 as hs,b8 as ui,a5 as us,B as fo,b9 as mo,ba as pi,X as di,a4 as mi,bb as wn,aP as ps,bc as gi,bd as vi,be as xi,bf as bi,bg as wi,bh as Mi,bi as yi,bj as Si,bk as ki,bl as Pi,bm as Ci,bn as Ti,bo as ia,bp as zi,bq as _i,aB as Di,a6 as ft,a8 as Ai,br as Ii,bs as Ea,bt as Li,bu as Ri,aL as Ei,bv as ds,bw as ms,af as Bi,ag as Fi,aq as gs,Y as dn,Z as vs,p as xs,bx as Wi,by as Ui,ak as ji,a7 as Ni,bz as Gi,bA as Vo,aj as Vi,l as To,$ as qi,bB as bo,bC as qo,a1 as Oi,bD as Xi}from"./index-CPXee4a0.js";import{n as Hi}from"./sky-DYyVJCst.js";function Zi(t,e){let o,a,s;function n(){a&&t.deleteSync(a),a=null}function i(){n(),o=performance.now()}function l(){if(o===void 0)return;const u=performance.now()-o;o=void 0,!(u<500||t.isContextLost())&&(e(),a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),s=performance.now()+150)}function r(){return a?performance.now()<s&&!t.isContextLost()&&t.clientWaitSync(a,0,0)===t.TIMEOUT_EXPIRED?!0:(n(),!1):!1}return{pause:i,resume:l,waiting:r,get pending(){return!!a}}}const wo=Array.from({length:16},(t,e)=>[Math.cos(e*Math.PI/8),Math.sin(e*Math.PI/8)]);function Yi(t){t.updateMatrix();const e=t.geometry.attributes.position,o=new re,a=wo.map(()=>-1/0);for(let s=0;s<e.count;s++){o.fromBufferAttribute(e,s).applyMatrix4(t.matrix);for(let n=0;n<wo.length;n++){const[i,l]=wo[n];a[n]=Math.max(a[n],i*o.x+l*o.z)}}return(s,n)=>{for(let i=0;i<wo.length;i++){const[l,r]=wo[i];if(s*l+n*r>a[i]+.14)return!1}return!0}}function Qi(t,e,o){const a=Math.cos(o),s=Math.sin(o),n=(c,f)=>a*(c-t)-s*(f-e),i=(c,f)=>s*(c-t)+a*(f-e),l=1.14,r=1.1,u=.16;return{contains(c,f){const m=Math.max(0,Math.abs(n(c,f))-l),h=Math.max(0,Math.abs(i(c,f))-r);return m*m+h*h<u*u},slide(c,f){const m=n(c,f),h=i(c,f),g=m-X.clamp(m,-l,l),d=h-X.clamp(h,-r,r),p=Math.hypot(g,d);if(p>=u||!p)return null;const v=(u+.001)/p-1;return{x:c+(a*g+s*d)*v,z:f+(a*d-s*g)*v}}}}const ot={x:-1.28,z:5.38,y:.18,yaw:0,halfWidth:.83,steps:12},dt={x:-9.38,z:-.8,y:.29,yaw:.55-Math.PI,halfWidth:.6,steps:12},mn=.19;function to(t,e,o){const a=Math.cos(t.yaw),s=Math.sin(t.yaw);return{x:t.x+a*e-s*o,z:t.z-s*e-a*o}}function zo(t,e,o,a=0){const s=Math.cos(t.yaw),n=Math.sin(t.yaw),i=(e-t.x)*s-(o-t.z)*n,l=-(e-t.x)*n-(o-t.z)*s;return Math.abs(i)<=t.halfWidth+a&&l>=-.09-a&&l<=t.steps*mn+.09+a}function Nn(t){return{x:X.lerp(-3.04,-6.75,t),z:X.lerp(2.66,1.04,t)-.24*Math.sin(2*Math.PI*t),yaw:X.lerp(.35,.55,t)+.84*Math.sin(Math.PI*t)**2}}const{lerp:$i,smootherstep:Mo}=X,Gn=3.2,Vn=.88,Ki=t=>Math.atan2(Math.sin(t),Math.cos(t));function Ji(t){if(!t)return;const e=t.createGain();e.connect(t.destination),e.gain.value=.09;const o=un(t,new URL("/gs-not-so-tiny-game/assets/soft-wooden-creak-BcP5dd5V.flac",import.meta.url),e),a=un(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e);return{board(){o.play(.2,1.08)},dip(s){a.play(.14,s,{offset:.08,duration:.86})}}}function er({boat:t,paddle:e,line:o,posts:a,camera:s,waterY:n,getAudio:i,reduced:l,look:r}){const u=e.position.clone(),c=e.quaternion.clone(),f=new re,m=new re,h=new ls,g=new re,d=new re;let p=!1,v=!1,x=0,P,M,w,b,y,C;function _(){return v||!zo(p?dt:ot,s.position.x,s.position.z,.12)?"":p?"Canoe back to the dock":"Canoe to the campsite"}function T(){if(!_())return!1;v=!0,x=0,g.copy(s.position),P=s.rotation.y,M=s.rotation.x;const k=Nn(p?1:0).yaw+(p?Math.PI:0);w=Ki(k-P),b=.93+.6*Mo(Math.abs(w),.9,Math.PI),y=b+Gn+Vn;const I=p?ot:dt,D=to(I,0,1.62);return d.set(D.x,I.y+.06+1.68,D.z),C??=Ji(i()),C?.board(),!0}function A(k,I){const D=x;v&&(x=l?y:Math.min(y,x+k));const B=v?X.clamp((x-b)/Gn,0,1):0,F=.5-.5*Math.cos(Math.PI*B),N=Nn(p?1-F:F),H=4*Math.PI*B,te=v&&!l?Mo(x,.25,b)*(1-Mo(x,y-Vn,y-.2)):0,oe=l?0:.022*Math.sin(I*1.6);if(t.position.set(N.x,n-.16+oe,N.z),t.rotation.set(0,N.yaw,l?0:.012*Math.cos(I*1.18)+.025*te*Math.sin(H),"YXZ"),v){const ne=p?-1:1,le=(1-Math.sin(H))*.5;m.set(ne*.84,1.03+.39*le,ne*(-.3-.54*Math.cos(H))),h.setFromEuler(new Hn(1.05,p?Math.PI+.55:.55,.21,"YXZ")),e.position.lerpVectors(u,m,te),e.position.y+=.23*Math.sin(Math.PI*te),e.quaternion.copy(c).slerp(h,te);for(const ce of[b,b+Gn/2])!l&&D<ce&&x>=ce&&C?.dip(ce===b?1.12:1.03);const ve=Mo(x,0,b),Ae=Mo(x,y-Vn,y);f.set(t.position.x+ne*.74*Math.sin(N.yaw),n+1.22+oe,t.position.z+ne*.74*Math.cos(N.yaw)),s.position.lerpVectors(g,f,ve).lerp(d,Ae);const Ge=P+w*ve+N.yaw-Nn(p?1:0).yaw;r(Ge+.13*Ae,$i(M,-.24,ve)+.08*Ae),x===y&&(p=!p,v=!1,x=0)}t.updateMatrixWorld(!0),o.rope.visible=!v,v||o.update(p?a.camp:a.home,p)}return{prompt:_,board:T,update:A,get active(){return v}}}function tr(t){const e=new ta,o=new Me(new po(16,48,24),new Ce({side:oa,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(o);const a=new ii(t),s=a.fromScene(e,.02,.1,35);return a.dispose(),o.geometry.dispose(),o.material.dispose(),s.texture}function or(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),o=e.createRadialGradient(126,130,14,128,128,123);o.addColorStop(0,"#fffbeb"),o.addColorStop(.56,"#f3edde"),o.addColorStop(.86,"#747061"),o.addColorStop(1,"#000"),e.fillStyle=o,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[a,s,n]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(a,s),e.rotate(n),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const l=i/17;for(const r of[-1,1]){const u=r*(.28+.72*Math.sin(l*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*l+6,22*l*l+u*.55,Math.abs(u)*.76,3.4,r*.87,0,2*Math.PI),e.fill()}}e.restore()}return new lo(t)}function nr(t){const e=or();function o(n,i,l,r,u){const c=new cs(n,i,22,u,.75,1.4);return c.position.set(...l),c.target.position.set(...r),c.map=e,t.add(c,c.target),c}const a=o("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),s=o("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return n=>{a.target.position.x=2.3+.2*Math.sin(.42*n),a.target.position.z=1+.09*Math.sin(.67*n+.5),s.target.position.x=-4.55+.09*Math.sin(.33*n+.8)}}const Mn=new li,Bo=new ri(Mn);let ra=!1,bs=!1,Zn;Mn.onStart=()=>{ra=!0};Mn.onError=()=>{bs=!0};Mn.onLoad=()=>{ra=!1,Zn?.(),Zn=void 0};function ar(){return new Promise((t,e)=>{const o=()=>bs?e(new Error("A finale texture could not load")):t();ra?Zn=o:o()})}const sr=ci.lights_fragment_begin.replace(/RE_Direct\( directLight,/g,"if (directLight.visible) RE_Direct( directLight,");function ws(t){t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",sr)}const ir="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",rr="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",Ms={value:0};function ys(t,e,o){const a=Bo.load(t);a.colorSpace=wt,a.anisotropy=4;const s=new fi({map:a,color:e,alphaTest:.31,side:Ee,vertexColors:o});return s.onBeforeCompile=n=>{ws(n),n.uniforms.windTime=Ms,n.vertexShader=`uniform float windTime;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},s}const lr=ys(ir,"#eff4df",!0),cr=ys(rr,"#859fb4",!1);function Ss(){const t=new ie;for(let e=0;e<2;e++){const o=new Ve(6,9.6,1,3);o.translate(0,4.8,0),o.rotateY(e*Math.PI/2);const a=new Me(o,cr);t.add(a)}return t}function ro(t,e,o,a,s,n,i,l){const r=new Ve(1,1,6,9),u=r.attributes.position,c=r.attributes.uv,f=[],m=new J("#305f62"),h=new J(l);for(let d=0;d<u.count;d++){const p=c.getX(d)*2-1,v=c.getY(d),x=p*s+Math.sin(v*Math.PI*.91)*i,P=a*(.25*Math.sin(Math.PI*v)-n*v+.24*v*v*v*v);u.setXYZ(d,x,P+(1-p*p)*a*.18*Math.sin(v*Math.PI)-p*p*s*.45,v*a);const M=m.clone().lerp(h,.24+.76*v);f.push(M.r,M.g,M.b)}r.setAttribute("color",new ge(f,3)),r.computeVertexNormals();const g=new Me(r,lr);return g.position.set(.08*Math.sin(o*.62),o,.055*Math.cos(o*.91)),g.rotation.y=e,t.add(g),g}const fr="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",ks="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",la=Bo.load(ks);la.colorSpace=wt;la.anisotropy=8;const ca=Bo.load(fr);ca.colorSpace=wt;ca.anisotropy=4;const hr=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),ur=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),pr=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),dr=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),mr=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),gr=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function fa(t,e,o=!1,a=!1){const s=o?"ground":e==="#b67441"?"planks":dr.has(e)?"deck":mr.has(e)?"streamStone":ur.has(e)?"masonry":hr.has(e)?"stone":pr.has(e)?"wood":gr.has(e)?"moss":null;return s&&(s==="streamStone"&&(t.flatShading=!1),t.customProgramCacheKey=()=>a?s+"-local":s,t.onBeforeCompile=n=>{ws(n),n.uniforms.tileAtlas={value:ca},n.uniforms.paintedSurface={value:la},n.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
    vec4 artP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      artP=instanceMatrix*artP;
    #endif
    pigmentPosition=(modelMatrix*artP).xyz; pigmentNormal=normalize(mat3(modelMatrix)*objectNormal);`),n.fragmentShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal; uniform sampler2D tileAtlas;uniform sampler2D paintedSurface;
`+n.fragmentShader,o&&(n.vertexShader=`attribute float campWear,gravel; varying float wornSoil,bankGravel;
`+n.vertexShader,n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wornSoil=campWear;bankGravel=gravel;`),n.fragmentShader=`varying float wornSoil,bankGravel;
`+n.fragmentShader);const i=s==="deck"?`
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
    `;s==="streamStone"&&(n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(mix(.85,.40,wetRock),.96,mossCover);`)),(a||s==="planks"||e==="#e6ae69")&&(n.vertexShader=n.vertexShader.replace("pigmentPosition=(modelMatrix*artP).xyz","pigmentPosition=artP.xyz")),n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+i)}),t}function ze(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const qn=new Map;function O(t,e=!1){const o=t+String(e);qn.has(o)||qn.set(o,e?new We({color:t,side:Ee}):new Be({color:t,roughness:.87,flatShading:!0,side:Ee}));const a=qn.get(o);return!e&&!a.userData.painted&&(fa(a,t),a.userData.painted=!0),a}function G(t,e,o,a=0,s=0,n=0){const i=new Me(e,o);return i.position.set(a,s,n),i.castShadow=!0,i.receiveShadow=!0,t.add(i),i}function xt(t,e){const o=new Ne;return o.setAttribute("position",new ge(t,3)),o.setIndex(e),o.computeVertexNormals(),o}function Te(t,e,o,a,s,n,i=8){const l=new re().subVectors(o,e),r=G(t,new He(s,a,l.length(),i),n);return r.position.copy(e).addScaledVector(l,.5),r.quaternion.setFromUnitVectors(new re(0,1,0),l.normalize()),r}const L=(t,e,o)=>new re(t,e,o);function we(t,e,o,a,s,n,i,l,r){const u=G(t,new fs(1,s>.36?1:0),l,e,o,a);return u.scale.set(s,n,i),u.rotation.set(.25*r(),r()*6,.25*r()),u}function bt(t,e,o,a,s){const n=[],i=[];for(const[h,g]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let d=0;d<8;d++){const p=(d+.5)*Math.PI/4,v=Math.cos(p),x=Math.sin(p),P=g*(1+.13*Math.sin(3*p+e*5)+.07*Math.cos(5*p+o*4));n.push(Math.sign(v)*Math.abs(v)**.69*P+s*h*.14,h+a*.33*v+.11*x+.068*Math.sin(p*3+e*8),Math.sign(x)*Math.abs(x)**.69*P)}for(let h=0;h<3;h++)for(let g=0;g<8;g++){const d=h*8+g,p=h*8+(g+1)%8;i.push(d,d+8,p,p,d+8,p+8)}for(let h=1;h<7;h++)i.push(24,24+h+1,24+h,0,h,h+1);const r=xt(n,i).toNonIndexed(),u=r.attributes.normal.clone();r.computeVertexNormals();const c=r.attributes.normal,f=new re,m=new re;for(let h=0;h<c.count;h++)m.fromBufferAttribute(c,h).lerp(f.fromBufferAttribute(u,h),.32).normalize(),c.setXYZ(h,m.x,m.y,m.z);t.geometry.dispose(),t.geometry=r}function Ps(t=1,e=1.68){const o=new ie,a=ze(t),s=O("#88472f"),n=8.5+a()+(e-1.68),i=(a()-.5)*.62,l=f=>L(i*f+.09*Math.sin(f*5),n*f,.13*Math.sin(f*3.8));for(let f=0;f<5;f++){const m=f/5,h=(f+1)/5;Te(o,l(m),l(h),.035+.4*(1-m)**1.25,.035+.4*(1-h)**1.25,s,12)}for(let f=0;f<7;f++){const m=f*.9+a()*.32,h=L(.43*Math.sin(m),.28,.43*Math.cos(m));Te(o,L(0,1.05,0),h,.23,.15,s),Te(o,h,L(.99*Math.sin(m),-.04,.99*Math.cos(m)),.15,.025,s)}const r=2.65+a()*.49,u=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let c=a()*6;for(let f=0;f<9;f++){const m=f/9,h=e+m*(n-e+.64),g=r*(1-m)**.78,d=f<6?8:6;c+=2.39;for(let p=0;p<d;p++){const v=c+p*2*Math.PI/d+a()*.3,x=g*(.78+a()*.37),P=h+a()*.37,M=.31+a()*.21;f<5&&Te(o,l(P/n),L(Math.sin(v)*x*.68,P-x*M*.48,Math.cos(v)*x*.68),.062,.018,s,7),ro(o,v,P,x,x*.37,M,(a()-.5)*.34,u[(p+f)%4]);for(const w of[-1,1]){const b=.27+.08*a(),y=ro(o,v+w*(.58+a()*.19),P+.08,x*.68,x*.22,M+.18,w*.1,u[(p+1)%4]);y.position.x+=Math.sin(v)*x*b,y.position.z+=Math.cos(v)*x*b,y.rotation.z=w*(.14+.1*a())}}}for(let f=0;f<8;f++){const m=ro(o,f*Math.PI/4,n-.2,.71,.16,-.62,0,"#e5edae");m.position.x=i+.09*Math.sin(5),m.position.z=.13*Math.sin(3.8)}return o.name="Wind-shaped western cedar",o}function Ba(t,e,o,a,s){const n=new Ot;n.absarc(0,0,t,o,a,!1),n.lineTo(Math.cos(a)*e,Math.sin(a)*e),n.absarc(0,0,e,a,o,!0),n.closePath();const i=s>.1?.039:.002,l=new ao(n,{depth:s-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return l.translate(0,0,-s/2+i),l}function vr(){const t=new ie,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],o=1.65,a=1.72,s=2.41;for(const d of[-1,1])for(let p=0;p<4;p++){const v=G(t,new Oe(.77+(p===0?.23:0),.398,1.48+(p===0?.25:0),2,.036),O(e[(p+(d+1))%5]),d*2.06,.21+p*.413,0);v.rotation.y=.012*Math.sin(p+d)}for(let d=0;d<15;d++){const p=d*Math.PI/15,v=(d+1)*Math.PI/15,x=d===7;G(t,Ba(a-(x?.1:0),s+(x?.18:0),p+.004,v-.004,1.5+(x?.21:0)),O(e[d*3%5]),0,o,0),G(t,Ba(a-.02,a+.028,p+.007,v-.007,.05),O("#ffbd49",!0),0,o,.755)}const n=O("#766047"),i=O("#b49263"),l=O("#574f4a"),r=O("#bca286");function u(d,p,v){const x=d.clone().lerp(p,.5),P=L(-(p.y-d.y),p.x-d.x,0).normalize().multiplyScalar(v),M=x.clone().add(P),w=x.clone().sub(P);G(t,xt([...d,...M,...p],[0,1,2]),l),G(t,xt([...d,...w,...p],[0,2,1]),r)}for(const d of[2,4,6,8,10,12]){const p=(d+.5)*Math.PI/15,v=(x,P)=>L(x*Math.cos(p)-P*Math.sin(p),o+x*Math.sin(p)+P*Math.cos(p),.753);u(v(1.86,0),v(2.25,0),.012);for(let x=0;x<3;x++)for(const P of[-1,1]){const M=1.91+x*.094;u(v(M,0),v(M+.11,P*(.1-x*.018)),.017)}}const c=new He(.125,.102,.33,6,4,!0),f=c.attributes.position,m=[];for(let d=0;d<f.count;d++){const p=f.getY(d)/.33+.5,v=Math.max(0,1-Math.abs(p-.38)*1.85);m.push(1.05+v*1.6,.41+v*.95,.09+v*.37)}c.setAttribute("color",new ge(m,3));const h=new We({vertexColors:!0,side:Ee});for(const d of[-1,1]){const p=d*2.06;G(t,new Oe(.32,.11,.31,2,.019),n,p,1.36,.9),G(t,new He(.108,.075,.115,6),i,p,1.418,.93),G(t,c,h,p,1.62,.93);for(const[v,x,P,M]of[[1.46,.128,.036,n],[1.785,.153,.038,i],[1.815,.177,.025,n]])G(t,new He(x,x*.95,P,6),M,p,v,.93);G(t,new na(.188,.15,6),n,p,1.896,.93),G(t,new po(.027,8,5),i,p,1.987,.93);for(let v=0;v<6;v++){const x=v*Math.PI/3;Te(t,L(p+.103*Math.sin(x),1.46,.93+.103*Math.cos(x)),L(p+.128*Math.sin(x),1.78,.93+.128*Math.cos(x)),.009,.008,n,5)}}const g=ze(43);for(let d=0;d<37;d++){const p=.16+g()*2.82,v=s+.045;we(t,v*Math.cos(p),o+v*Math.sin(p),g()*1.3-.65,.26+g()*.19,.11,.3,O(d%2?"#6f9748":"#90ad51"),g)}return t.name="Lantern arch",t}function xr(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],o=e.length,a=41*o,s=[],n=[],i=(c,f,m=!1)=>c*o+f+(m?a:0),l=(c,f,m,h)=>n.push(c,f,m,c,m,h);for(const c of[!1,!0])for(let f=0;f<=40;f++){const m=f/40,h=Math.sin(Math.PI*m)**.72,g=.032+.54*h,d=.42*(1-h);for(const[p,v]of e)s.push(p*g*(c?.93:1),d+v*(c?.54:.58)+(c?.048:0),(m-.5)*(c?4.09:4.15))}const r=new Ne;for(const c of[!1,!0]){const f=n.length;for(let m=0;m<40;m++)for(let h=0;h<o-1;h++){const g=i(m,h,c),d=g+1,p=d+o,v=g+o;c?l(g,v,p,d):l(g,d,p,v)}for(const m of[0,40]){const h=i(m,0,c);for(let g=1;g<o-1;g++)m===0!==c?n.push(h,h+g+1,h+g):n.push(h,h+g,h+g+1)}r.addGroup(f,n.length-f,c?1:0)}const u=n.length;for(let c=0;c<40;c++)for(const f of[0,o-1]){const m=i(c,f),h=m+o;f===0?l(m,h,h+a,m+a):l(h,m,m+a,h+a)}for(const c of[0,40]){const f=i(c,0),m=f+o-1;c===0?l(f,f+a,m+a,m):l(f,m,m+a,f+a)}return r.addGroup(u,n.length-u,2),r.setAttribute("position",new ge(s,3)),r.setIndex(n),r.computeVertexNormals(),r}function br(){const t=new ie,e=40,o=new aa({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),a=xr();G(t,a,[o,O("#b67441"),O("#d69855")]).name="Canoe hull";const s=(c,f)=>{const m=Math.sin(Math.PI*f/e)**.72;return L(c*(.032+.54*m),.594+.42*(1-m),(f/e-.5)*4.15)},n=[];for(let c=0;c<=e;c++)n.push(s(1,c));for(let c=e;c>=0;c--)n.push(s(-1,c));G(t,new $e(new Ze(n,!0),150,.033,8,!0),O("#d69855"));const i=n.map(c=>L(c.x*.983,c.y-.102,c.z));G(t,new $e(new Ze(i,!0),150,.012,6,!0),O("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)G(t,new Oe(.88,.048,.066,2,.011),O("#e6ae69"),0,.5,c+f*.078-.08);const l=new ie;l.name="Stowed paddle",l.position.set(-.025,.532,0),l.rotation.set(-.012,.12,0,"YXZ"),t.add(l),Te(l,L(0,.03,-1.17),L(0,0,.65),.023,.032,O("#d29b57"));const r=new Ot;r.moveTo(-.029,.55),r.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),r.quadraticCurveTo(-.15,1.27,0,1.31),r.quadraticCurveTo(.15,1.27,.134,1.06),r.bezierCurveTo(.14,.8,.06,.69,.029,.55),r.closePath();const u=new ao(r,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});u.rotateX(Math.PI/2),G(l,u,O("#b77642")),Te(l,L(-.062,.03,-1.17),L(.062,.03,-1.17),.026,.026,O("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const m of[-1,1])Te(t,L(0,.078,c),L(m*f,.47,c),.032,.032,O("#945432"),6)}return t.name="Red lake canoe",t}const{clamp:yn,lerp:tt,smoothstep:Tt}=X,Sn=Bo.load(ks);Sn.colorSpace=wt;Sn.anisotropy=8;function wr(t,e){const n=u=>yn((-5.85-u)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:u=>{const c=n(u);return t+3.12*Math.sin(Math.PI*c)*Tt(c,0,.14)*Tt(1-c,0,.14)+.48*Tt(c,0,1)},floor:u=>tt(e,.76,Tt(n(u),0,1)),width:u=>1.7+.2*Math.sin(n(u)*Math.PI)+.13*Math.cos(n(u)*Math.PI*2)}}function Fa(t,e,o,a=!1,s=!1){return new Ce({side:Ee,vertexColors:!0,transparent:a,uniforms:{slate:{value:Sn},lamps:{value:t},clock:{value:0},exitPoint:{value:L(e,2.17,o)}},vertexShader:`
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
      }`})}const zt=3.2/(3.2+8.4);function kn(t,e){return Tt(-t,9.9,16.1)*Tt(t,e,e+1.85)}function ha(t,e,o){const a=t.width(o),s=a*(1-zt),n=yn((Math.abs(e-t.center(o))-a*zt)/s,0,1);return kn(o,t.exit)*s*(1-Math.sqrt(1-n*n))}function Mr(t,e,o){const a=t.width(o),s=(e-t.center(o))/a,n=.016+a*(1-zt)*kn(o,t.exit);return n+(3.12-n)*Math.sqrt(Math.max(0,1-s*s))-ha(t,e,o)}function Cs(t){const e=Math.PI*yn((t-.2)/.6,0,1);return new be(1.72*Math.cos(e),t<.2||t>.8?tt(-.1,1.65,Math.min(t,1-t)/.2):1.65+1.72*Math.sin(e))}function Wa(t,e,o=!1,a=!1){const{entrance:s,exit:n,center:i,width:l,floor:r}=t,u=o?a?56:18:30,c=74,f=[],m=[],h=[],g=[],d=c+(o&&a?6:0);for(let x=0;x<=d;x++){const P=Math.min(1,x/c),M=tt(s,n,P)-Math.max(0,x-c)*.22;for(let w=0;w<=u;w++){const b=w/u,y=b*Math.PI,C=a?Tt(-M,10.7,16.1):0,_=(1-C)*(.095*Math.sin(w*8.3+x*3.1+Math.sin(x*4.6-w*.21))+.067*Math.cos(w*2.2-x*.73+Math.sin(w*1.6+x*.47))),T=l(M);if(o){const k=Math.abs(2*b-1),I=k<.25?zt*k/.25:zt+(1-zt)*Math.sin((k-.25)/.75*Math.PI/2),D=tt((b*2-1)*(T+.22),Math.sign(2*b-1)*T*I,C),B=i(M)+D,N=.016+(.012*Math.sin(B*6.1+M*4.1)*Math.sin(M*8.4)-.018*Math.cos((b-.5)*6.3))*(1-C)+(a?ha(t,B,M):0);f.push(B,r(M)+N,M),g.push(D/T,N)}else{const k=tt(Math.sign(Math.cos(y))*Math.abs(Math.cos(y))**.72,Math.cos(y),C),I=_*(.68+.32*Math.sin(y)),D=-.08+(3.17+_*.65+.08*Math.sin(P*12))*Math.sin(y)**.71,B=.016+T*(1-zt)*kn(M,n),N=tt(D,(3.12-.016)*Math.sin(y)+.016,C)+(a?(B-.016)*(1-Math.sin(y)):0),H=Tt(s-M,.12,2.6),te=Cs(b);f.push(i(M)+tt(te.x,k*(T+I),H),r(M)+tt(te.y,N,H),M+.078*Math.sin(w*4.4+x*.31)*Math.sin(P*Math.PI)*(1-C)*H),g.push(k,N)}const A=.76+.19*Math.sin(x*.93+w*.78)+.043*Math.cos(w*13+x*18);if(h.push(A*(o?.27:.37),A*(o?.25:.35),A*(o?.32:.42)),x<d&&w<u){const k=x*(u+1)+w,I=k+u+1;m.push(k,k+1,I,k+1,I+1,I)}}}const p=new Ne;p.setIndex(m),p.setAttribute("position",new ge(f,3)),p.setAttribute("color",new ge(h,3)),p.setAttribute("sectionCoords",new ge(g,2)),p.computeVertexNormals();const v=p.toNonIndexed();if(p.dispose(),!o){const x=v.attributes.normal.clone(),P=L(0,0,0),M=L(0,0,0);v.computeVertexNormals();const w=v.attributes.normal;for(let b=0;b<w.count;b++)P.fromBufferAttribute(w,b),M.fromBufferAttribute(x,b),P.lerp(M,.33).normalize(),w.setXYZ(b,P.x,P.y,P.z)}return new Me(v,e)}function yr(){const t=new Be({color:"#7d8191",flatShading:!0,roughness:.86});return t.onBeforeCompile=e=>{e.uniforms.slateMap={value:Sn},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},t}function Ua(t,e,o,a){const s=e?t.entrance:t.exit,n=e?1:-1,i=[],l=[],r=40;for(let f=0;f<5;f++)for(let m=0;m<=r;m++){const h=m/r,g=h*Math.PI,d=e?Cs(h):new be(t.width(s)*Math.cos(g),.016+3.104*Math.sin(g));!e&&!o&&(d.x=t.width(s)*Math.sign(Math.cos(g))*Math.abs(Math.cos(g))**.72,d.y=-.08+3.17*Math.sin(g)**.71);const p=new be(d.x,Math.max(0,d.y-(e?1.65:0))).normalize(),v=.48*Math.sin(7*g+.35)+.25*Math.sin(13*g+.8),x=[e?.22:o?.115:0,.69,1.78,3.45,3.9][f],P=[0,.055,.26,.48,.5][f]*v,M=d.x+p.x*(x+P)*(f>1?1.34:1),w=d.y+p.y*(x+P)-(1-Math.sin(g))**8*(f?.75:.2),b=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?P:0);if(i.push(t.center(s)+M,t.floor(s)+w,s+n*b),f&&m){const y=f*(r+1)+m,C=y-r-1;e?l.push(C-1,y-1,C,C,y-1,y):l.push(C-1,C,y-1,C,y,y-1)}}const u=new Ne;u.setAttribute("position",new ge(i,3)),u.setIndex(l),u.computeVertexNormals();const c=new Me(u,a);return c.receiveShadow=!0,c.castShadow=!0,c}function ja(t){t.updateMatrixWorld(!0);const e=new Map;t.traverse(a=>{if(!a.isMesh)return;const s=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();s.applyMatrix4(a.matrixWorld),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(s)});const o=new ie;for(const[a,s]of e){const n=bn(s);n&&G(o,n,a),s.forEach(i=>i.dispose())}return o}function Sr(t){const e=ze(407),o=[],a=[];for(let l=0;l<93;l++){const r=tt(t.entrance-.85,t.exit+1.5,e());o.push(t.center(r)+(e()-.5)*2.4,t.floor(r)+.18+e()*2.2,r),a.push(e()*15)}const s=new Ne;s.setAttribute("position",new ge(o,3)),s.setAttribute("phase",new ge(a,1));const n={value:0},i=new Ce({transparent:!0,depthWrite:!1,blending:vt,uniforms:{clock:n},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new Ao(s,i),clock:n}}function kr(t,e,o=!1,a){const{entrance:s,exit:n,center:i,floor:l,width:r}=e,u=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((b,y)=>L(i(b)+(y%2?1:-1)*(r(b)-.31),l(b)+1.68,b)),c=Fa(u,i(n),n,!1,o),f=Fa(u,i(n),n,!0,o),m=Wa(e,f,!0,o);m.renderOrder=-1,t.add(Wa(e,c,!1,o),m);const h=new ie,g=ze(813),d=yr();t.add(Ua(e,!0,o,d),Ua(e,!1,o,d));function p(b,y,C,_,T,A){const k=we(h,b,y,C,_,T,A,d,g);return bt(k,g(),g(),g(),g()),C>s-1&&y-T<l(s)+1.7&&a?.(k),k}for(const b of[s,n]){const y=b===s,C=b+(y?-.22:.15),_=l(b),T=i(b);for(const A of[-1,1])for(let k=0;k<4;k++){const I=T+A*(4.31+k*1.46),D=tt(4.8,2.7,k/3);p(I,_+D*.47,C+(y?-.58:.63),1.16+k*.28,D*.59,1.45+k*.28),p(I+.26*A,_+.43,C+(y?.42:-.48),1.17,.69,1.4)}for(let A=0;A<5;A++){const k=A-2,I=T+k*1.53;p(I,_+5.15+(.8-.17*Math.abs(k)),C+(y?-1:1),1.05,1.2+.18*(2-Math.abs(k)),1.63),y&&p(I+.23,_+5.53+(.35-.3*Math.abs(k)),C-1.1,1.18,1.22,1.66)}}for(let b=0;b<21;b++){const y=tt(s-1.7,n+1.4,b/20),C=i(y);p(C,l(y)+5,y,2.6,1.01,1.27);for(const _ of[-1,1])p(C+_*4.55,l(y)+1.88,y,1.25,2.33,1.41)}const v=new ie,x=O("#43383b"),P=new We({color:new J(5.8,2.35,.51)}),M=new We({color:"#674136"});if(u.forEach(b=>{if(o&&b.z<-13.5)return;const y=Math.sign(b.x-i(b.z));G(v,new Oe(.09,.54,.3,1,.028),M,b.x+y*.2,b.y,b.z),G(v,new He(.081,.074,.23,9),P,b.x,b.y,b.z);for(const C of[-1,1])G(v,new He(.1,.1,.047,9),x,b.x,b.y+C*.13,b.z);for(const C of[0,2.094,4.188]){const _=b.x+.077*Math.cos(C),T=b.z+.077*Math.sin(C);Te(v,L(_,b.y-.13,T),L(_,b.y+.13,T),.009,.009,x,5)}}),o){const b=(_,T)=>new be((r(n)+T)*Math.cos(_),-.06+(3.1+T)*Math.sin(_)),y=["#888577","#aaa390","#99978c","#b6aa95"].map(_=>O(_));for(let _=0;_<21;_++){const T=_*Math.PI/21+.005,A=(_+1)*Math.PI/21-.005,k=_===10?.34:.24,I=new Ot([b(T,0),b(A,0),b(A,k),b(T,k)]),D=new ao(I,{depth:_===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});G(v,D,y[_%4],i(n),l(n),n-.11)}const C=new We({color:new J(4.8,2.37,.65)});for(let _=-15.5;_>n+.3;_-=2.15)for(const T of[-1,1]){const A=.016+r(_)*(1-zt)*kn(_,n),k=Math.asin(yn((1.55-A)/(3.12-A),0,1)),I=i(_)+T*(r(_)*Math.cos(k)-.07),D=l(_)+1.55,B=Math.atan2(i(_+.05)-i(_-.05),.1),F=G(v,new Oe(.13,.19,.79,2,.035),x,I,D,_),N=G(v,new Oe(.06,.105,.64,2,.021),C,I-T*.073*Math.cos(B),D,_+T*.073*Math.sin(B));F.rotation.y=N.rotation.y=B}}const w=Sr(e);return t.add(ja(h),ja(v),w.cloud),b=>{c.uniforms.clock.value=b,f.uniforms.clock.value=b,w.clock.value=b}}const Pr=["111111","011010","101101","110011","011010","101101","111111"],Cr=["1010101","1101011","1010101","1010101","1101011","1010101"];function Tr(t,e){const o=document.createElement("canvas"),a=document.createElement("canvas"),s=1600;o.width=a.width=s,o.height=a.height=s;const n=o.getContext("2d"),i=a.getContext("2d");n.scale(2,2),i.scale(2,2),n.lineJoin=n.lineCap=i.lineJoin=i.lineCap="round",n.fillStyle="#0a1029",n.fillRect(0,0,800,800);const l=n.createRadialGradient(401,415,45,401,415,375);l.addColorStop(0,"#26344d"),l.addColorStop(.6,"#17243d"),l.addColorStop(1,"#0a1029"),n.fillStyle=l,n.fillRect(0,0,800,800),n.fillStyle="#364454";for(let T=18;T<800;T+=18)for(let A=18;A<800;A+=18)n.fillRect(A,T,1.7,1.7);const r=T=>T.map(([A,k])=>[800-A,k]);function u(T,A,k){n.beginPath(),T.forEach(([I,D],B)=>n[B?"lineTo":"moveTo"](I,D)),n.strokeStyle=A,n.lineWidth=k,n.stroke()}function c(T,A){n.beginPath(),T.forEach(([k,I],D)=>n[D?"lineTo":"moveTo"](k,I)),n.closePath(),n.fillStyle=A,n.fill()}function f(T,A,k=5){u(T,"#100f25",k+8),u(T,"#38506a",k+3),u(T,A,k)}function m(T){const A=T.slice(1).map(([D,B],F)=>Math.hypot(D-T[F][0],B-T[F][1])),k=A.reduce((D,B)=>D+B,0);let I=0;for(let D=0;D<A.length;D++){const B=T[D],F=T[D+1],N=i.createLinearGradient(...B,...F),H=te=>"rgb("+Math.round(te/k*255)+",255,0)";N.addColorStop(0,H(I)),I+=A[D],N.addColorStop(1,H(I)),i.strokeStyle=N,i.lineWidth=4,i.beginPath(),i.moveTo(...B),i.lineTo(...F),i.stroke()}}const h=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],g="#69dfed",d="#af98fc",p="#e6a368",v=[...h,...r(h).reverse().slice(1)];c(v,"#10182e"),f(h,g,7),f(r(h),d,7);const x=[[183,165],[193,288],[212,308],[239,308],[251,294]],P=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[T,A]of[k=>k,r].entries()){const k=T?d:g;f(A(x),k,4.5),u(A(P),T?"#af6f9e":p,4);const I=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],D=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];f(A(I),k),f(A(D),k,5),u(A([[242,556],[273,556],[300,583],[319,583]]),T?"#a681d6":"#be805b",4)}const M=[60,87,116,141,159,176,188],w=[245,261,278,294,310,326,341],b=(T,A)=>{const k=(T-3)/3;return[400+k*M[A],w[A]+Math.abs(k)*(28-A*1.4)+Math.max(0,A-3)*4*(1-Math.abs(k))]};Pr.forEach((T,A)=>[...T].forEach((k,I)=>{k==="1"&&u([b(I,A),b(I+1,A)],A===3?"#ab9bd4":"#497c9d",A===3?4:3.4)})),Cr.forEach((T,A)=>[...T].forEach((k,I)=>{if(k==="1"){const D=b(I,A),B=b(I,A+1),F=(D[1]+B[1])*.5;u([D,[D[0],F],[B[0],F],B],I===3?"#dbad79":"#7096ba",4)}}));for(const[T,A]of[k=>k,r].entries()){const k=T?d:g,I=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];f(A(I),T?"#bc94d5":p,6);const D=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];c(A(D),"#090e20"),u(A(D),T?"#9d85d5":"#71b8c9",5);const B=A([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),F=n.createLinearGradient(0,377,0,426);F.addColorStop(0,"#bc7b36"),F.addColorStop(.48,"#ffd16a"),F.addColorStop(1,"#cca147"),c(B,F),c(A([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),c(A([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),u(A([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),k,4),u(A([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),T?"#ae8ace":"#aadcdf",4.7),u(A([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const oe=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[ne,le]of oe.entries()){const ve=A(le);f(ve,ne===0?k:ne===1?"#8cabc8":"#6971a3",ne===0?5.2:3.5);const[Ae,Ge]=ve.at(-1);n.fillStyle=ne===0?k:"#8497bd",n.fillRect(Ae-3,Ge-3,6,6)}m(A(oe[0]).reverse()),m(A(I)),u(A([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),u(A([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}c([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),u([[375,455],[425,455]],"#f3ba9b",4),u([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),f([[172,154],[278,249],[278,267],[293,280],b(0,2)],"#e0aa73",4);const y=new lo(o),C=new lo(a);y.colorSpace=wt,y.anisotropy=C.anisotropy=8;const _=new We({map:y});return _.customProgramCacheKey=()=>"smush-circuit-portrait",_.onBeforeCompile=T=>{T.uniforms.routeMask={value:C},T.uniforms.muralTime=t,T.uniforms.expression=e,T.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;uniform vec4 expression;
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
    `)},_}class Xt extends Me{constructor(e,o={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new hi;const a=this,s=o.color!==void 0?new J(o.color):new J(8355711),n=o.textureWidth||512,i=o.textureHeight||512,l=o.clipBias||0,r=o.shader||Xt.ReflectorShader,u=o.multisample!==void 0?o.multisample:4,c=new sa,f=new re,m=new re,h=new re,g=new at,d=new re(0,0,-1),p=new It,v=new re,x=new re,P=new It,M=new at,w=this.camera,b=new so(n,i,{samples:u,type:io}),y=new Ce({name:r.name!==void 0?r.name:"unspecified",uniforms:co.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});y.uniforms.tDiffuse.value=b.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(C,_,T){if(m.setFromMatrixPosition(a.matrixWorld),h.setFromMatrixPosition(T.matrixWorld),g.extractRotation(a.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),v.subVectors(m,h),v.dot(f)>0===!0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(m),g.extractRotation(T.matrixWorld),d.set(0,0,-1),d.applyMatrix4(g),d.add(h),x.subVectors(m,d),x.reflect(f).negate(),x.add(m),w.position.copy(v),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(f),w.lookAt(x),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(a.matrixWorld),c.setFromNormalAndCoplanarPoint(f,m),c.applyMatrix4(w.matrixWorldInverse),p.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const k=w.projectionMatrix;P.x=(Math.sign(p.x)+k.elements[8])/k.elements[0],P.y=(Math.sign(p.y)+k.elements[9])/k.elements[5],P.z=-1,P.w=(1+k.elements[10])/k.elements[14],p.multiplyScalar(2/p.dot(P)),k.elements[2]=p.x,k.elements[6]=p.y,k.elements[10]=p.z+1-l,k.elements[14]=p.w,a.visible=!1;const I=C.getRenderTarget(),D=C.xr.enabled,B=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(_,w),C.xr.enabled=D,C.shadowMap.autoUpdate=B,C.setRenderTarget(I);const F=T.viewport;F!==void 0&&C.state.viewport(F),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),a.material.dispose()}}}Xt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const gn=3,Na=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Oo(t,e){return new We({color:new J(t).multiplyScalar(e)})}function Ts(t,e,o,a,s,n){const i=new Me(e,o);return i.position.set(a,s,n),i.layers.enable(gn),t.add(i),i}function lt(t,e,o,a,s,n,i,l,r=.08){return Ts(t,new Oe(n,i,l,1,Math.min(r,n*.25,i*.25,l*.25)),e,o,a,s)}function Ga(t,e,o,a,s,n){const i=new Ce({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new J(o)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),l=new Me(new Ve(t,e),i);return l.position.set(a,s,n),l.renderOrder=3,l}function zr(t,e){const o=new Be({color:t,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),a=new J(e%2===1?"#79547b":"#506c9e"),s=new J(e%2===1?"#361a58":"#263d6b");return o.customProgramCacheKey=()=>"maze-tower",o.onBeforeCompile=n=>{n.uniforms.towerRim={value:a},n.uniforms.towerDusk={value:s},n.vertexShader=`varying vec3 cityWorld;
`+n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},o}function _r(t,e,o){const a=new ie,s=ze(40404),n=Na.map(M=>Oo(M,2.48)),i=Na.map(M=>Oo(M,.74)),l=["#171e38","#231d36","#15223b","#201e39"].map(zr),r=["#2d3065","#353072","#323874","#293664"].map(M=>Oo(M,.77)),u=["#345488","#6b49a6","#235777","#a75f58"].map(M=>Oo(M,.79)),c=new Map;function f(M,w,b,y,C,_,T){c.has(M)||c.set(M,[]),c.get(M).push({x:w,y:b,z:y,sx:C,sy:_,sz:T})}function m(M,w,b,y,C,_,T=0){const A=_>=30,k=(A?r:l)[_%4],I=_*7%5,D=b*(.39+.29*s()),B=y*(.14+.2*s()),F=T+y*.38;lt(a,k,M,F,w,b,y*.76,C,.16),lt(a,k,M+b*.09,T+y*.77,w-.39,b*.79,y*.35,C*.9,.15),lt(a,k,M-b*.07,T+y*.92+B*.1,w-.43,D,B,C*.7,.19),f(i[I],M-b*.07,T+y*.92+B*.61,w-.43,D*.98,.075,C*.7);const N=2+_%3;for(let oe=0;oe<N;oe++){const ne=T+y*(.22+.21*oe);f(i[(I+1)%5],M,ne,w+C*.502,b*1.02,.045,.036),oe%2===0&&f(i[I],M+b*.498,ne,w,.038,.047,C*.98)}for(const oe of[-1,1]){const ne=M+oe*b*.394;f(n[I],ne,T+y*.36,w+C*.514,.045,y*.63,.033),_%3!==1&&f(i[(I+1)%5],ne+oe*.12,T+y*.39,w+C*.518,.023,y*.56,.023)}const H=Math.max(5,Math.round(y*.86)),te=3+Math.floor(b*.65);for(let oe=0;oe<H;oe++)for(let ne=0;ne<te;ne++){if(s()>.77)continue;const le=(ne+.5)/te-.5,ve=T+(oe+.95)/H*y*.69,Ae=s()>.895?(A?i:n)[(_+ne)%5]:u[(_+oe)%4];f(Ae,M+le*b*.76,ve,w+C*.503,b/te*.44,.093+s()*.096,.019),_%4===2&&ne===te-1&&oe%3===0&&f(i[I],M+b*.506,ve,w+.08,.02,.12,C*.57)}if(_%3===1){const oe=y*.14;f(i[I],M+b*.12,T+y+oe*.53,w-.43,.037,oe,.037),f(n[I],M+b*.12,T+y+oe*1.04,w-.43,.085,.09,.085)}}for(let M=0;M<22;M++){const w=-51+M*4.79+(s()-.5)*2.7,b=-78-s()*10,y=2.65+s()*3.5,C=11+s()*15;m(w,b,y,C,2.4+s()*3.1,M+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([M,w,b,y],C)=>m(M,w,b,y,3.6+C%3*.75,C+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([M,w,b,y],C)=>m(M,w,b,y,2.1+C%2*1,C,e-1.3));for(const[M,w,b,y]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){lt(a,l[0],M,w,b,y,.5,1.46,.14),f(i[0],M,w+.13,b+.737,y,.042,.034),f(i[3],M,w-.175,b+.737,y,.027,.027);for(let C=0;C<Math.round(y*1.5);C++){const _=M-y*.48+C*.64;f(u[C%4],_,w+.012,b+.747,.39,.15,.022)}}for(const[M,w,b,y,C,_]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){lt(a,l[0],M,w,b,y,C,.16,.12);for(const k of[-1,1])f(i[_],M+k*y*.47,w,b+.103,.029,C*.86,.026),f(i[_],M,w+k*C*.435,b+.103,y*.86,.029,.026);const T=new nt(Math.min(y,C)*.22,.022,7,30);Ts(a,T,n[_],M,w+C*.12,b+.115).scale.set(1,.74,1);for(let k=0;k<4;k++)f(k%2?n[_]:i[_],M-.12+k*.1,w-C*.205,b+.115,.063,.105+k*.027,.021)}const d=o(a);for(const M of d.children)M.castShadow=M.receiveShadow=!1,M.layers.enable(gn);t.add(d);const p=new at,v=new Et,x=new Io(1,1,1);for(const[M,w]of c){const b=new ht(x,M,w.length);b.layers.enable(gn),w.forEach(({x:y,y:C,z:_,sx:T,sy:A,sz:k},I)=>{v.position.set(y,C,_),v.scale.set(T,A,k),v.updateMatrix(),p.copy(v.matrix),b.setMatrixAt(I,p)}),t.add(b)}t.add(Ga(94,18,"#3830a6",-3,1.5,-76.5),Ga(58,12,"#5634a8",0,1.6,-61.5));const P=[];for(let M=0;M<13;M++){const w=new ie,b=M%5;lt(w,l[0],0,0,0,.82,.15,.31,.055),lt(w,n[b],.13,.008,.162,.3,.05,.032,.01),lt(w,i[b],-.79,-.012,0,1.36,.019,.048,.006),lt(w,n[b],-.42,-.013,0,.64,.032,.051,.008),lt(w,n[(b+1)%5],.33,.014,0,.15,.06,.17,.018),t.add(w),P.push({hull:w,band:M%3,bias:M<3?[.46,.56,.38][M]:s(),speed:.026+s()*.022,near:M<3,direction:M%3===0?-1:1})}return M=>{for(const{hull:w,band:b,bias:y,speed:C,direction:_,near:T}of P){const A=(y+M*C)%1,k=(T?-48.5-b*1.28:-57-b*7.1)+Math.sin(A*Math.PI)*2.3,I=e+(T?4.9+b*1.08:5.8+b*5.4)+y*1.4;w.position.set((A-.5)*(T?60:95)*_,I,k),w.rotation.y=_>0?0:Math.PI}}}function Dr(t,e,o,a){const s=new pn(a),n=Xt.ReflectorShader,i=new Xt(s,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:n.uniforms,vertexShader:`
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
      `}}),l=i.onBeforeRender;return i.onBeforeRender=function(r,u,c){c===e&&c.position.z<-20.5&&l.call(this,r,u,c)},i.camera.layers.set(gn),i.position.set(0,o+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=vt,i.material.depthWrite=!1,i.renderOrder=1,t.add(i),i.camera}const _o=4,Pn=2.54,Cn=1.64;function Ar(t,e){const o=Math.floor(e/Cn);return[Math.floor(t/Pn+Math.abs(o%2)*.5),o]}const Ir=5.35,Xo=-36.05,zs=1.55,_s=6.95,Ds=(zs+_s)/2,Va=Ds-2.175,Lr=Ds+2.175,en=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],tn=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],Yn=[[8.7,-47],[-9,-47],[-9,-26]],Rr=[[0,1.28,en],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,tn],[2,1.46,Yn],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Xo],[Va,Xo]]],[2,Ir,[[Va,Xo],[Lr,Xo]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],on=Rr.flatMap(([t,e,o,a=!1])=>o.slice(1).map(([s,n],i)=>{const[l,r]=o[i],u=Math.hypot(s-l,n-r);return{ax:l,az:r,bx:s,bz:n,dx:(s-l)/u,dz:(n-r)/u,length:u,zone:t,h:e,mural:a,bays:a?1:Math.max(1,Math.round(u/2.95))}}));function Er(t,e){return on.some(({ax:o,az:a,dx:s,dz:n,length:i})=>{const l=Math.max(0,Math.min(i,(t-o)*s+(e-a)*n));return Math.hypot(t-o-s*l,e-a-n*l)<.63})}function Br(t,e){const s=new Uint8Array(491520),n=e.map(c=>new J(c)),i=16,l=384/i,r=Array.from({length:l*320/i},()=>[]);for(const c of t){const{ax:f,az:m,bx:h,bz:g}=c,d=Math.max(0,Math.floor((Math.min(f,h)-6+12)/32*l)),p=Math.min(l-1,Math.floor((Math.max(f,h)+6+12)/32*l)),v=Math.max(0,Math.floor((Math.min(m,g)-6+51)/30*320/i)),x=Math.min(320/i-1,Math.floor((Math.max(m,g)+6+51)/30*320/i));for(let P=v;P<=x;P++)for(let M=d;M<=p;M++)r[P*l+M].push(c)}for(let c=0;c<320;c++)for(let f=0;f<384;f++){const m=-12+32*(f+.5)/384,h=-51+30*(c+.5)/320;let g=.008,d=.007,p=.024,v=6;for(const P of r[Math.floor(c/i)*l+Math.floor(f/i)]){const{ax:M,az:w,dx:b,dz:y,length:C,zone:_}=P,T=X.clamp((m-M)*b+(h-w)*y,0,C),A=m-M-b*T,k=h-w-y*T,I=Math.sqrt(A*A+k*k);if(v=Math.min(v,I),I>5.6)continue;const D=Math.max(0,I-.44),B=(.62+.38*Math.cos(T/C*P.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-D*D*.64)+.16*Math.exp(-D*.78)),F=n[_];g+=F.r*B,d+=F.g*B,p+=F.b*B}const x=(c*384+f)*4;s[x]=Math.min(255,g*195),s[x+1]=Math.min(255,d*195),s[x+2]=Math.min(255,p*195),s[x+3]=Math.round(Math.min(1,v/6)*255)}const u=new hs(s,384,320,ui);return u.minFilter=u.magFilter=us,u.needsUpdate=!0,u}function Fr(t,e,o){const a=new Be({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return a.customProgramCacheKey=()=>"maze-machined-deck",a.onBeforeCompile=s=>{s.uniforms.irradiance={value:t},s.uniforms.deckClock=e,s.uniforms.trailTile=o,s.vertexShader=`varying vec3 deckWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform sampler2D irradiance; uniform float deckClock; uniform vec4 trailTile; varying vec3 deckWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=deckWorld.xz, panelSpan=vec2(${Pn},${Cn});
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
    `)},a}function Wr(t,e,o,a){return new Ce({uniforms:{clock:a,ink:{value:new J(t)},fringe:{value:new J(e)}},vertexShader:`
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
      }`})}function Ur(t,e){return new Ce({uniforms:{clock:t,well:e},vertexShader:`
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
    }`})}function jr(t,e,o){t.customProgramCacheKey=()=>"maze-anodized-metal",t.onBeforeCompile=a=>{a.uniforms.mazeLight={value:e},a.uniforms.deckY={value:o},a.vertexShader=`varying vec3 casingWorld;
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
    `)}}const yo=["#29dcf2","#846cff","#cf50af","#a78ada"],Nr=["#8984ff","#ee8cdb","#ff93c4","#ffca82"];function $t(t,e=1){return new We({color:new J(t).multiplyScalar(e)})}function Kt(t,e,o){return new Be({color:t,roughness:e,metalness:o,envMapIntensity:.67})}function Gr(t,e,o){const a=t*.5,s=e*.5,n=Math.min(o,e*.4,t*.21),i=new Ot;return i.moveTo(-a+n,-s),i.lineTo(a-n*.42,-s),i.lineTo(a,-s+n*.42),i.lineTo(a,s-n),i.lineTo(a-n,s),i.lineTo(-a+n*.42,s),i.lineTo(-a,s-n*.42),i.lineTo(-a,-s+n),i.closePath(),i}function Vr(t,e,o,a){const s=e.terrace,n=new ie,i=new Map,l={value:0},r=Kt("#263351",.37,.56),u=Kt("#465473",.36,.63),c=Kt("#121b32",.46,.41),f=Kt("#848aa2",.27,.72),m=["#22586c","#494580","#664060","#665460"].map(R=>Kt(R,.32,.55)),h=yo.map(R=>$t(R,2.2)),g=yo.map(R=>$t(R,.63)),d={tile:{value:new It},well:{value:0},cat:{value:new It(0,0,0,0)}},p=Kt("#101044",.59,.18),v=$t("#79a0ff",1.64),x=Tr(l,d.cat),P=yo.map((R,U)=>Wr(R,Nr[U],U,l)),M=Br(on,yo),w=Fr(M,l,d.tile);for(const R of[r,u,c,f,...m])jr(R,M,s);const b=new Map,y=new Map,C=new ie,_=new ie;let T=i;function A(R,U,W,V,Q,$=0){$&&R.rotateY($),R.translate(W,V,Q),T.has(U)||T.set(U,[]);const ae=R.index?R.toNonIndexed():R;T.get(U).push(ae),R.index&&R.dispose()}function k(R,U,W,V,Q,$,ae,de=.025,ee=0){const Ie=de?new Oe(V,Q,$,1,Math.min(de,V*.24,Q*.24,$*.24)):new Io(V,Q,$);A(Ie,ae,R,U,W,ee)}const I=e.center(e.exit),D=-26.26,B=[[I-2.63,D],[I+2.63,D]],F=[...en,...B,...tn,...Yn.slice(1,-1)],N=new Ot(F.map(([R,U])=>new be(R,-U))),H=new ao(N,{depth:.56,bevelEnabled:!1});H.rotateX(-Math.PI/2),A(H,r,0,s-.56,0);const te=new pn(N);te.rotateX(-Math.PI/2),A(te,w,0,s+.003,0);function oe(R,U){let W=!1;for(let V=0,Q=F.length-1;V<F.length;Q=V++){const[$,ae]=F[V],[de,ee]=F[Q];ae>U!=ee>U&&R<$+(U-ae)*(de-$)/(ee-ae)&&(W=!W)}return W}const ne=[[en.at(-1),B[0]],[B[1],tn[0]]];for(const[[R,U],[W,V]]of ne){const Q=Math.hypot(W-R,V-U),$=-Math.atan2(V-U,W-R);k((R+W)/2,s+.16,(U+V)/2,Q,.32,.18,u,.03,$),k((R+W)/2,s+.325,(U+V)/2,Q,.022,.11,v,.008,$)}k(I,s-.17,-24.65,5.55,.34,4.76,r),k(I,s-.047,-24.65,5.5,.098,4.73,w),k(2.5,s-.94,-40,47,.18,39,$t("#10122f"),.07);for(const R of[-1,1]){const U=I+R*2.63;k(U,s+.19,-24.59,.19,.38,4,u),k(U,s+.39,-24.59,.08,.035,3.98,h[0],.012)}function le(R,U,W,V,Q,$,ae,de,ee,Ie){const Le=Gr($,ae,de),Se=ee?new ao(Le,{depth:ee,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new pn(Le);if(!ee){const Pe=Se.attributes.uv,fe=Se.attributes.position;for(let ye=0;ye<fe.count;ye++)Pe.setXY(ye,fe.getX(ye)/$+.5,fe.getY(ye)/ae+.5)}A(Se,Ie,R.ax+R.dx*U-R.dz*V*Q,s+W,R.az+R.dz*U+R.dx*V*Q,-Math.atan2(R.dz,R.dx)+(Q<0?Math.PI:0))}for(const R of on){T=R.mural?y:i;const{ax:U,az:W,bx:V,bz:Q,length:$,dx:ae,dz:de,h:ee,zone:Ie,bays:Le}=R,Se=-Math.atan2(de,ae),Pe=(fe,ye,Fe,_e,je,qe,Mt,yt)=>k(U+ae*fe-de*Fe,s+ye,W+de*fe+ae*Fe,_e,je,qe,Mt,yt,Se);Pe($*.5,ee*.5,0,$+.18,ee,.61,c,.08),Pe($*.5,.12,0,$+.26,.23,.87,r,.055),Pe($*.5,ee-.04,0,$+.23,.15,.79,p,.045);for(const fe of[-1,1]){Pe($*.5,.185,.418*fe,$+.17,.043,.035,g[Ie],.009),Pe($*.5,ee+.043,.377*fe,$+.25,.051,.075,v,.012);const ye=$/Le;for(let Fe=0;Fe<Le;Fe++){const _e=(Fe+.5)*ye,je=ye-.11;if(le(R,_e,ee*.52,.309,fe,je,ee*.8,.22,.059,m[Ie]),je<.84)continue;if(R.mural){le(R,_e,ee*.54,.392,fe,je*.963,ee*.83,.23,.031,u),le(R,_e,ee*.54,.445,fe,je*.93,ee*.79,.19,0,x);continue}const qe=je*.87,Mt=ee*.33,yt=ee*.62;le(R,_e,yt,.388,fe,qe,Mt,.18,.027,f),le(R,_e,yt,.435,fe,qe-.065,Mt-.047,.15,0,c),le(R,_e,yt,.437,fe,qe-.18,Mt-.129,.12,0,P[Ie]),le(R,_e-.025,ee*.304,.392,fe,je*.86,ee*.165,.1,.048,r),le(R,_e,ee*.848,.386,fe,je*.9,ee*.092,.064,.042,u);const Ht=_e+fe*je*.24;Pe(Ht,ee*.298,.452*fe,je*.21,.031,.018,h[Ie],.006);for(let Zt=0;Zt<3;Zt++)Pe(_e-fe*(je*.3-Zt*.073),ee*.305,.451*fe,.027,ee*.08,.014,c,.004)}}for(const[fe,ye]of[[U,W],[V,Q]])k(fe,s+ee*.5,ye,.6,ee+.01,.6,r,.095,Se),k(fe,s+ee+.047,ye,.8,.048,.8,v,.022,Se),k(fe,s+ee+.075,ye,.64,.026,.64,p,.014,Se)}T=i;for(const R of on.filter(({length:U,h:W,zone:V})=>U>3.8&&W>=1.8&&V<2)){const{ax:U,az:W,dx:V,dz:Q,length:$,h:ae,zone:de}=R,ee=-Math.atan2(Q,V),Ie=Math.min(2.44,$*.52),Le=$*.19,Se=7;for(let Pe=0;Pe<Se;Pe++){const fe=Pe/(Se-1),ye=Le+fe*Ie,Fe=.17+.53*Math.sin(fe*Math.PI*.78),_e=new Oe(.095,Fe,.49,1,.031);_e.rotateZ(-.38);const je=U+ye*V,qe=W+ye*Q;A(_e,u,je,s+ae+Fe*.41,qe,ee),k(je+.16*Fe*V,s+ae+Fe*.85,qe+.16*Fe*Q,.107,.034,.43,Pe===Se-1?h[de]:g[de],.007,ee)}}const ve=new re(.2126,.7152,.0722),Ae=$t(yo[1],2.2),Ge=R=>new re(R.color.r,R.color.g,R.color.b).dot(ve);Ae.color.multiplyScalar(Ge(h[0])/Ge(Ae));function ce(R,U,W,V,Q,$){const ae=[[0,0],[.35,0],[.35,W-.99],[.98,W-.38],[V,W-.38],[V+.2,W-.17],[V+.2,W],[.8,W],[0,W-.83]],de=new Ot;ae.forEach(([Le,Se],Pe)=>de[Pe?"lineTo":"moveTo"](Le*Q,Se)),de.closePath();const ee=new ao(de,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});A(ee,r,R,s,U-.16);const Ie=[[.22,.36],[.22,W-.93],[.9,W-.25],[V+.03,W-.25]];for(let Le=1;Le<Ie.length;Le++){const[Se,Pe]=Ie[Le-1],[fe,ye]=Ie[Le],Fe=new Oe(Math.hypot(fe-Se,ye-Pe)+.016,.048,.042,1,.012);Fe.rotateZ(Math.atan2(ye-Pe,(fe-Se)*Q)),A(Fe,$,R+(Se+fe)*.5*Q,s+(Pe+ye)*.5,U+.244)}return{x:R+.15*Q,z:U}}T=b;const Ke=[];for(const[R,U,W]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])Ke.push(ce(zs,R,U,W,1,h[0]),ce(_s,R,U,W,-1,Ae));T=i;const Je=new He(1.62,1.62,.018,72);A(Je,u,2.9,s+.013,-39.7);const Ye=new fo(1.48,88);Ye.rotateX(-Math.PI*.5),A(Ye,Ur(l,d.well),2.9,s+.026,-39.7);for(let R=0;R<32;R++){const U=Math.PI*2*R/32;k(2.9+1.55*Math.cos(U),s+.025,-39.7+1.55*Math.sin(U),R%4===0?.085:.045,.012,.025,R%4===0?h[3]:f,.002,-U)}const ke={x:3.55,y:s+6.08,z:-50.65},Qe=(R,U,W)=>A(new nt(R,U,12,108),W,ke.x,ke.y,ke.z);Qe(2.73,.185,r),Qe(2.75,.066,$t("#87f1ff",2.15)),Qe(2.48,.034,h[1]);for(let R=0;R<3;R++){const U=new nt(3.03,.037,7,48,Math.PI*.41);U.rotateZ(R*Math.PI*(2/3)+.45),A(U,R===1?h[3]:h[2],ke.x,ke.y,ke.z+.19)}for(let R=0;R<8;R++){const U=R*Math.PI*.25-.13,W=ke.x+Math.cos(U)*2.72,V=ke.y+Math.sin(U)*2.72,Q=new Oe(.18,.37,.37,2,.042);Q.rotateZ(U),A(Q,u,W,V,ke.z+.045)}const Ue=new ie;for(const[R,U]of[[.79,g[2]],[1.06,h[0]]]){const W=new Me(new nt(R,.022,7,52),U);W.rotation.x=R,Ue.add(W)}const Y=new Me(new mo(.41,1),h[2]);Y.scale.y=1.57,Ue.add(Y),Ue.traverse(R=>R.layers.enable(3)),Ue.position.set(ke.x,ke.y,ke.z),n.add(Ue),n.add(C,_);for(const[R,U]of[[i,n],[b,C],[y,_]])for(const[W,V]of R){const Q=bn(V);if(!Q)throw new Error("Could not merge maze geometry.");const $=new Me(Q,W);$.receiveShadow=W===w||W===r,W!==w&&$.layers.enable(3),U.add($),V.forEach(ae=>ae.dispose())}n.traverse(R=>R.layers.enable(_o)),t.traverse(R=>{R.isLight&&R.layers.enable(_o)});const he=_r(n,s,a),pe=Dr(n,o,s,N);return t.add(n),{reflections:n.children.filter(R=>R.isInstancedMesh&&pe.layers.test(R.layers)).map(R=>({object:R,view:pe})),overhead(R){C.visible=R<.95,_.scale.y=1-.61*R,_.position.y=s*(1-_.scale.y)},signal:d,outerRim:[B[1],...tn,...Yn.slice(1,-1),...en,B[0]],onFloor(R,U){return U>=D?Math.abs(R-I)<2.43:oe(R,U)},blocked(R,U){for(const[[W,V],[Q,$]]of ne){const ae=Q-W,de=$-V,ee=X.clamp(((R-W)*ae+(U-V)*de)/(ae*ae+de*de),0,1);if(Math.hypot(R-W-ae*ee,U-V-de*ee)<.29)return!0}return U>-26.75&&U<-22.43&&Math.abs(Math.abs(R-I)-2.63)<.26||Ke.some(W=>Math.abs(W.x-R)<.36&&Math.abs(W.z-U)<.39)?!0:Er(R,U)},update(R){l.value=R,he(R),Ue.rotation.set(.19*Math.sin(R*.4),R*.36,R*.17)}}}const{lerp:_t}=X,me=t=>Math.sin(Math.PI*t),St=t=>new J(t);function qr(){const e=new Uint8Array(16384);for(let a=0;a<64;a++)for(let s=0;s<64;s++){const n=Math.cos(s*Math.PI*.5),i=Math.cos(a*Math.PI*.5),l=(Math.floor(s/4)+Math.floor(a/4))%2,r=Math.round(244+(l?n+.34*i:i+.34*n)*6+Math.sin((s*3+a)*Math.PI/16)*1.8);e.set([r,r,r,255],(a*64+s)*4)}const o=new hs(e,64,64);return o.wrapS=o.wrapT=di,o.repeat.set(6,5),o.magFilter=us,o.minFilter=mi,o.generateMipmaps=!0,o.anisotropy=4,o.colorSpace=wt,o.needsUpdate=!0,o}function kt(t,e,o,a,s,n){const i=new Ve(1,1,o,a),l=i.attributes.position,r=i.attributes.uv,u=[];for(let c=0;c<l.count;c++){const f=r.getX(c),m=r.getY(c),h=s(f,m),g=n(f,m);l.setXYZ(c,h.x,h.y,h.z),u.push(g.r,g.g,g.b)}return i.setAttribute("color",new ge(u,3)),i.computeVertexNormals(),G(t,i,e)}function Xe(t,e,o,a,s=22){const n=Array.from({length:s+1},(i,l)=>e(l/s));return G(t,new $e(new Ze(n),s*2,o,6,!1),a)}function ct(t,e,o){const a=_t(1.6,1.75,o)-.125*me(o),s=.18+.065*(1-me(o))+.029*Math.cos(4*Math.PI*o),n=o+.26*(1-e),i=(.082*Math.sin(4*Math.PI*n)+.031*Math.sin(8*Math.PI*n+.5))*me(e)*(.38+.62*me(o)),l=o-(.1+.48*(1-e)),r=.08*(Math.exp(-(l*l)/.006)-.58*Math.exp(-((l+.1)**2)/.012))*me(e),u=.05*me(e)+i+r;return L(t*(e*(1.19-.074*me(o))+.77*u),_t(a,s,e)-.05*me(e)+.61*u,_t(-1.09,1.12,o)+.043*me(e)*(2*o-1))}function So(t,e,o){const a=ct(t,o,1),s=Math.exp(-((o-.66)**2)/.022),n=a.x*(.52+.34*s),i=.087*Math.sin(e*3*Math.PI+o*1.35)*me(e)*me(o)*(1-.68*s);return L(_t(a.x,n,e),a.y-.072*e*o+.035*i,a.z+.026+.107*e*o+i)}function Or(t){const e=new ie,o=qr(),a=new Be({map:o,vertexColors:!0,side:Ee,roughness:.89,bumpMap:o,bumpScale:.0014}),s=a.clone();s.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},s.customProgramCacheKey=()=>"backlit-tent-door";const n=St("#af462a"),i=St("#e97b41"),l=St("#ff9a52"),r=St("#653b36"),u=St("#a3543e"),c=O("#bc673c"),f=O("#753f32"),m=O("#c9a478"),h=O("#76462f"),g=O("#586162"),d=G(e,new Oe(2.22,.14,2.1,2,.046),O("#513c39"),0,.095,-.015);d.name="Groundsheet and raised floor";for(const y of[-1,1]){kt(e,a,32,40,(D,B)=>ct(y,D,B),(D,B)=>{const F=.16+.32*D+.14*me(B)+.07*Math.sin(4*Math.PI*(B+.26*(1-D)))*me(D),N=Math.exp(-((B-(.63-.45*D))**2)/.018)*me(D),H=Math.exp(-((B-(.49-.42*D))**2)/.014)*me(D);return i.clone().lerp(n,F+.44*N).lerp(l,.21*(1-D)+.12*B+.37*H)}),kt(e,a,6,28,(D,B)=>{const F=ct(y,1,B);return F.x-=y*.085*(1-D),F.y=_t(t(F.x,F.z)-.013,F.y,D),F},(D,B)=>r.clone().lerp(u,.12+.51*D+.09*me(B))),Xe(e,D=>ct(y,1,D),.016,f);for(const D of[.33,.69])Xe(e,B=>{const F=ct(y,B,D);return F.x+=y*.004,F.y+=.004,F},.006,c);kt(e,a,20,25,(D,B)=>So(y,D,B),(D,B)=>i.clone().lerp(n,.25+.37*me(D)*me(B)).lerp(l,.09+.19*D)),Xe(e,D=>So(y,1,D),.012,c),Xe(e,D=>So(y,0,D),.014,f);const C=So(y,.6,.66);Te(e,C.clone().add(L(-.062,-.016,.016)),C.clone().add(L(.062,.016,.016)),.011,.011,m);const _=(D,B)=>Math.sin(2*Math.PI*(D*(1.72+.34*B)+.23*Math.sin(B*3.3)+.36*B+.046*y)),T=(D,B)=>{const F=.99*(1-B)+.008,N=Math.max(0,1-B/.67),H=.35*N**.86*(1+.11*Math.sin(8*B+y)),te=_(D,B)*me(D)*(.24+.76*me(.93*B))*(1-.65*B);return L(y*_t(H,F,D),.147+1.4*B+.02*te,.838+.037*me(B)+.092*te-.068*N*(1-D))},A=St("#9e4227"),k=St("#ed8b2f"),I=St("#ffd46b");kt(e,s,36,32,T,(D,B)=>{const F=T(D,B),N=Math.exp(-((F.x+.08)**2/.37+(F.y-.58)**2/.34)),H=.26+.46*N+.26*_(D,B)*me(D)+.08*B;return A.clone().lerp(k,H).lerp(I,N*(.29+.23*_(D,B)))}),Xe(e,D=>T(1,D),.011,c),Xe(e,D=>T(0,D*.67),.008,h),y===1&&Xe(e,D=>T(0,.67+D*.33),.006,c),Xe(e,D=>T(D,0),.013,f),kt(e,a,6,16,(D,B)=>{const F=T(1,B);return F.x-=y*.1*me(D)*me(B),F.z-=D*1.8,F.y-=.058*D*B,F},(D,B)=>n.clone().lerp(r,.2+.37*D+.26*(1-B)));for(const D of[0,1]){kt(e,a,6,8,(N,H)=>{const te=D===1?1-N*(.124*(1-H)+.002):N*(.124*(1-H)+.002),oe=ct(y,.84+.15*(1-H),te);return oe.x+=y*.006,oe.y+=.004,oe},(N,H)=>u.clone().lerp(n,.34+.2*H));const B=ct(y,.97,D),F=L(y*1.44,0,D===1?1.36:-1.27);F.y=t(F.x,F.z)+.027,Xe(e,N=>B.clone().lerp(F,N).add(L(0,-.025*me(N),0)),.007,m,6),Te(e,F.clone().add(L(0,-.054,0)),F.clone().add(L(y*.022,.043,.01)),.011,.01,g)}}kt(e,a,64,6,(y,C)=>{const _=2*y-1,T=ct(Math.sign(_),Math.abs(_),0);return T.x-=_*.085*(1-C),T.z+=.026*me(y)*me(C),T.y=_t(t(T.x,T.z)-.013,T.y,C),T},(y,C)=>u.clone().lerp(i,.14+.32*C));for(const y of[-1,1])Xe(e,C=>ct(y,C,0),.012,f,32),kt(e,a,10,8,(C,_)=>{const T=So(y,C,1),A=T.x*(.93+.07*_),k=T.z-.14*(1-_)-.02;return L(A,_t(t(A,k)-.012,T.y,_),k)},(C,_)=>r.clone().lerp(u,.42*_));const p=O("#526868"),v=O("#415658");G(e,new Oe(.52,.075,1.38,3,.035),p,-.42,.198,-.12);for(const y of[-.64,-.39,-.14,.11,.36])Xe(e,C=>L(-.666+.493*C,.235+.004*me(C),y+.016*me(C)),.0035,v,8);const x=G(e,new He(.094,.094,.5,22),p,-.42,.28,-.69);x.rotation.z=Math.PI*.5;const P=-.055,M=.49,w=O("#574536");G(e,new He(.074,.081,.035,12),w,P,.18,M);const b=new Be({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return G(e,new pi(.049,.059,3,12),b,P,.267,M),G(e,new na(.077,.047,12),w,P,.351,M),Xe(e,y=>L(P+.057*Math.cos(y*Math.PI),.346+.071*Math.sin(y*Math.PI),M),.005,w,14),Xe(e,y=>ct(1,0,y),.017,c),e}function Xr(){const t=new ie,e={value:0},o=ze(97),a=new Ce({uniforms:{time:e},side:Ee,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let s=0;s<8;s++){const n=s*2.4,i=s===0?0:.2*o(),l=s===0?.88:.28+.48*o(),r=new He(.003,.11+.035*o(),l,9,8,!0),u=r.attributes.position;for(let f=0;f<u.count;f++){const m=r.attributes.uv.getY(f),h=1+.74*Math.sin(Math.PI*m);u.setXYZ(f,u.getX(f)*h+.1*Math.sin(n)*m*m,u.getY(f)+l/2,u.getZ(f)*h+.14*Math.cos(n)*m*m)}const c=new Me(r,a);c.position.set(i*Math.sin(n),0,i*Math.cos(n)),t.add(c)}return{group:t,time:e}}const nn={west:-19.5,east:17.5,south:21.5,north:-16},oo={x:-6.45,z:-10.5};function Hr(t,e){const{west:o,east:a,south:s,north:n}=nn;if(!e)return[[o,s],[a,s],[a,n],[o,n]];const i=[],l=[];for(let r=0;r<=16;r++){const u=X.lerp(t.entrance,t.exit,r/16),c=t.center(u),f=t.width(u)+.55;i.push([c-f,u]),l.push([c+f,u])}return[[o,s],[a,s],[a,t.entrance],...l,...e.outerRim,...i.reverse(),[oo.x,t.entrance],[oo.x,oo.z],[o,oo.z]]}function Zr(t){const e=t.map(([d,p])=>new be(d,p)),o=.78,a=t.map(([d,p],v)=>{const x=e[v].clone().sub(e[(v+e.length-1)%e.length]).normalize(),P=e[(v+1)%e.length].clone().sub(e[v]).normalize(),M=o/Math.max(.42,1+x.dot(P));return new be(d-M*(x.y+P.y),p+M*(x.x+P.x))}),s=new wn().setFromPoints(a).getCenter(new be),n=Math.max(...a.map(d=>d.distanceTo(s))),i=a.length,l=[0],r=[],u=[],c=[];for(let d=0;d<i;d++)l.push(l[d]+a[d].distanceTo(a[(d+1)%i]));const f=Math.round(l[i]/1.55);function m(d,p,v){for(let x=0;x<=i;x++){const P=a[x%i];r.push(s.x+(P.x-s.x)*d,p,s.y+(P.y-s.y)*d),u.push(l[x]/l[i]*f,v)}}const h=9;m(1,-10,(-10-h)/1.6);for(let d=0;d<=24;d++){const p=d*Math.PI/48;m(Math.cos(p),h+n*.64*Math.sin(p),p*n/1.6)}for(let d=0;d<25;d++)for(let p=0;p<i;p++){const v=d*(i+1)+p,x=v+i+1;c.push(v,x,v+1,v+1,x,x+1)}const g=new Ne;return g.setAttribute("position",new ge(r,3)),g.setAttribute("uv",new ge(u,2)),g.setIndex(c),g}function Yr(t,e,o){const a=Hr(e,o),s=matchMedia("(prefers-reduced-motion: reduce)"),n={contact:{value:new re},age:{value:1},still:{value:0}},i=new Ce({uniforms:n,transparent:!0,depthWrite:!1,side:Ee,blending:vt,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),l=new Me(Zr(a),i);l.name="Finale boundary dome",l.renderOrder=3,l.visible=!1,t.add(l);let r=-1/0;return{blocked(u,c,f,m){let h=!1;for(let g=0,d=a.length-1;g<a.length;d=g++){const[p,v]=a[g],[x,P]=a[d];v>c!=P>c&&u<(x-p)*(c-v)/(P-v)+p&&(h=!h)}return h?!1:(m-r<1.12||(r=m,n.contact.value.copy(f),l.visible=!0),!0)},update(u){const c=u-r;l.visible=c<1,n.age.value=Math.min(1,c),n.still.value=s.matches?1:0}}}const an={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class go{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Qr=new ps(-1,1,1,-1,0,1);class $r extends Ne{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}}const Kr=new $r;class Tn{constructor(e){this._mesh=new Me(Kr,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Qr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ua extends go{constructor(e,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,e instanceof Ce?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=co.clone(e.uniforms),this.material=new Ce({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Tn(this.material)}render(e,o,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class qa extends go{constructor(e,o){super(),this.scene=e,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,o,a){const s=e.getContext(),n=e.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let i,l;this.inverse?(i=0,l=1):(i=1,l=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),n.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),n.buffers.stencil.setClear(l),n.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(s.EQUAL,1,4294967295),n.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),n.buffers.stencil.setLocked(!0)}}class Jr extends go{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class el{constructor(e,o){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),o===void 0){const a=e.getSize(new be);this._width=a.width,this._height=a.height,o=new so(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:io}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ua(an),this.copyPass.material.blending=gi,this.clock=new vi}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,o){this.passes.splice(o,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const o=this.passes.indexOf(e);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(e){for(let o=e+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const o=this.renderer.getRenderTarget();let a=!1;for(let s=0,n=this.passes.length;s<n;s++){const i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),i.needsSwap){if(a){const l=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}qa!==void 0&&(i instanceof qa?a=!0:i instanceof Jr&&(a=!1))}}this.renderer.setRenderTarget(o)}reset(e){if(e===void 0){const o=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,o){this._width=e,this._height=o;const a=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(a,s),this.renderTarget2.setSize(a,s);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(a,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tl extends go{constructor(e,o,a=null,s=null,n=null){super(),this.scene=e,this.camera=o,this.overrideMaterial=a,this.clearColor=s,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new J}render(e,o,a){const s=e.autoClear;e.autoClear=!1;let n,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(n=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=s}}const ol={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new be(1/1024,1/512)}},vertexShader:`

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

		}`};class nl extends ua{constructor(){super(ol)}setSize(e,o){this.material.uniforms.resolution.value.set(1/e,1/o)}}const Ho={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class al extends go{constructor(){super(),this.uniforms=co.clone(Ho.uniforms),this.material=new xi({name:Ho.name,uniforms:this.uniforms,vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader}),this._fsQuad=new Tn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,o,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},bi.getTransfer(this._outputColorSpace)===wi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Si?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ki?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ci?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ti&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const sl={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Dt extends go{constructor(e,o=1,a,s){super(),this.strength=o,this.radius=a,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new so(n,i,{type:io}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new so(n,i,{type:io});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new so(n,i,{type:io});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),n=Math.round(n/2),i=Math.round(i/2)}const l=sl;this.highPassUniforms=co.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[6,10,14,18,22];n=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new be(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1),new re(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=co.clone(an.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:an.vertexShader,fragmentShader:an.fragmentShader,blending:vt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new We,this._fsQuad=new Tn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,o){let a=Math.round(e/2),s=Math.round(o/2);this.renderTargetBright.setSize(a,s);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(a,s),this.renderTargetsVertical[n].setSize(a,s),this.separableBlurMaterials[n].uniforms.invSize.value=new be(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2)}render(e,o,a,s,n){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),n&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=Dt.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=Dt.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const o=[],a=e/3;for(let s=0;s<e;s++)o.push(.39894*Math.exp(-.5*s*s/(a*a))/a);return new Ce({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Ce({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Dt.BlurDirectionX=new be(1,0);Dt.BlurDirectionY=new be(0,1);function il(t){for(const s of[t.renderTargetBright,...t.renderTargetsHorizontal,...t.renderTargetsVertical])s.depthBuffer=!1;const e=t.separableBlurMaterials[0],o=e.uniforms.gaussianCoefficients.value,a=[];for(let s=0;s<o.length;s+=2){const n=s===0?o[s]/2:o[s],i=o[s+1]??0;a.push(new be(s+i/(n+i),n+i))}e.defines.PAIR_COUNT=a.length,e.uniforms.pairs={value:a},e.fragmentShader=`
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
    }`}class rl extends Dt{constructor(e){super(new be(1,1),.28,.38,1.24),il(this),this.quad=new Tn(null),e.uniforms.glow={value:this.renderTargetsHorizontal[0].texture},e.material.fragmentShader=e.material.fragmentShader.replace("uniform sampler2D tDiffuse;","uniform sampler2D tDiffuse, glow;").replace("gl_FragColor = texture2D( tDiffuse, vUv );",`
        vec4 light = texture2D(glow, vUv);
        gl_FragColor = texture2D(tDiffuse, vUv) + vec4(light.rgb * light.a, light.a);
      `)}draw(e,o,a){this.quad.material=o,e.setRenderTarget(a),this.quad.render(e)}render(e,o,a){this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.draw(e,this.materialHighPassFilter,this.renderTargetBright);let s=this.renderTargetBright;for(let i=0;i<this.nMips;i++){const l=this.separableBlurMaterials[i];l.uniforms.colorTexture.value=s.texture,l.uniforms.direction.value=Dt.BlurDirectionX,this.draw(e,l,this.renderTargetsHorizontal[i]),l.uniforms.colorTexture.value=this.renderTargetsHorizontal[i].texture,l.uniforms.direction.value=Dt.BlurDirectionY,s=this.renderTargetsVertical[i],this.draw(e,l,s)}const n=this.compositeMaterial.uniforms;n.bloomStrength.value=this.strength,n.bloomRadius.value=this.radius,n.bloomTintColors.value=this.bloomTintColors,this.draw(e,this.compositeMaterial,this.renderTargetsHorizontal[0])}dispose(){this.quad.dispose(),super.dispose()}}function ll(t,e){const o=t.matrixWorld.elements,a=t.projectionMatrix.elements;if(!t.isPerspectiveCamera||Math.abs(o[1])>1e-6||o[5]<=0||a[9]!==0)return e;const s=.5+.5*a[5]*o[9]/o[5];return Math.max(1,Math.min(e,Math.ceil((s+.022)*e)+2))}function cl(t){const{position:e,bankDepth:o}=t.attributes,a=t.index.array,s=new Map,n=new re;for(let i=0;i<a.length;i+=3){if(o.getX(a[i])<=0&&o.getX(a[i+1])<=0&&o.getX(a[i+2])<=0)continue;n.fromBufferAttribute(e,a[i]);const l=Math.floor(n.x/2)+","+Math.floor(n.y/2);s.has(l)||s.set(l,new ia);const r=s.get(l);for(let u=i;u<i+3;u++)r.expandByPoint(n.fromBufferAttribute(e,a[u]))}return Array.from(s.values())}const ko=new at,fl=new be,Jt=Array.from({length:4},()=>new It),hl=new It,sn=new wn,Zo=new wn,ul=new wn(new be(-1,-1),new be(1,1));function Oa({x:t,y:e,w:o}){sn.expandByPoint(fl.set(t/o,e/o))}function pl(t,e,o,a){const{width:s,height:n,scissor:i}=a;if(!t.isPerspectiveCamera||t.projectionMatrix.elements[8]!==0)return a.scissorTest=!1,!0;ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(e),Zo.makeEmpty();for(const{min:d,max:p}of o){Jt[0].set(d.x,d.y,0,1).applyMatrix4(ko),Jt[1].set(p.x,d.y,0,1).applyMatrix4(ko),Jt[2].set(p.x,p.y,0,1).applyMatrix4(ko),Jt[3].set(d.x,p.y,0,1).applyMatrix4(ko),sn.makeEmpty();let v=Jt[3];for(const x of Jt){if(x.w>=t.near&&Oa(x),x.w<t.near!=v.w<t.near){const P=(t.near-v.w)/(x.w-v.w);Oa(hl.lerpVectors(v,x,P))}v=x}sn.intersectsBox(ul)&&Zo.union(sn)}if(Zo.isEmpty())return!1;const{min:{x:l,y:r},max:{x:u,y:c}}=Zo,f=Math.max(0,Math.floor((.5-.5*u-.016)*s)-2),m=Math.min(s,Math.ceil((.5-.5*l+.016)*s)+2),h=Math.max(0,Math.floor((.5+.5*r-.022)*n)-2),g=Math.min(ll(t,n),Math.ceil((.5+.5*c+.022)*n)+2);return g<=h?!1:(i.set(f,h,m-f,g-h),a.scissorTest=!0,!0)}function dl(t){const e=t.onBeforeRender,o=t.getRenderTarget?.(),a=o&&cl(t.geometry),s=new at,n=new at,i=1/30;let l=-1/0;t.onBeforeRender=function(r,u,c){const f=t.material.uniforms.clock.value,m=s.equals(c.matrixWorld)&&n.equals(c.projectionMatrix);if(!t.forceUpdate&&m&&f+5e-4<l||o&&!m&&!pl(c,t.matrixWorld,a,o))return;const h=u.matrixWorldAutoUpdate;u.matrixWorldAutoUpdate=!1;try{e.call(t,r,u,c)}finally{u.matrixWorldAutoUpdate=h}s.copy(c.matrixWorld),n.copy(c.projectionMatrix),l=m&&Math.abs(f-l)<i?l+i:f+i}}const Re={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},Nt=2.8,ml=44.95,{smoothstep:Gt,lerp:Qn}=X;function gt(t){const e=Math.max(0,t-Nt),o=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),a=1.49+.47*Gt(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:o,half:a}}function gl(t,e){const o=(t-Re.x)/Re.rx,a=(e-Re.z)/Re.rz,s=Math.atan2(a,o);return Math.hypot(o,a)/(1+.047*Math.sin(5*s+.5)+.033*Math.cos(3*s-.9)+.021*Math.sin(8*s))}function pt(t,e){const o=gl(t,e);if(e<Nt)return o;const{center:a,half:s}=gt(e),n=Math.abs(t-a)/s,i=Gt(e,Nt,Nt+1),l=Math.max(0,.38-Math.abs(o-n));return Qn(o,Math.min(o,n)-l*l/(4*.38),i)}function vl(t){const a=[],s=[],n=[],i=[],l=Re.z-Re.rz*1.33;for(let u=0;u<=246;u++){const c=Qn(l,ml,u/246),{center:f,half:m}=gt(c),h=(c-Re.z)/(Re.rz*1.33),g=Re.rx*1.34*Math.sqrt(Math.max(0,1-h*h)),d=c>=Nt-1,p=Math.min(g>0?Re.x-g:1/0,d?f-m*1.44:1/0),v=Math.max(g>0?Re.x+g:-1/0,d?f+m*1.44:-1/0);for(let x=0;x<=74;x++){const P=Number.isFinite(p)?Qn(p,v,x/74):Re.x;if(a.push(P,-c,0),n.push(Re.level-t(P,c)),i.push((P-f)/m,c-Nt),x<74&&u<246){const M=u*75+x,w=M+74+1;s.push(M,w,M+1,M+1,w,w+1)}}}const r=new Ne;return r.setIndex(s),r.setAttribute("position",new ge(a,3)),r.setAttribute("bankDepth",new ge(n,1)),r.setAttribute("riverCoord",new ge(i,2)),r}function xl(t){const{center:e,half:o}=gt(t);return e+o*1.35+1.18}function Yo(t,e){return Gt(e,4.5,7)*(1-Gt(e,20.5,24))*(1-Gt(Math.abs(t-xl(e)),.65,1.18))}function bl(t,e,o){const a=ze(12428),s=["#737982","#8c8891","#9a9085","#78777d"].map(f=>O(f));for(const[f,m,h]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let g=0;g<h;g++){const d=f+(a()-.5)*3.15,{center:p,half:v}=gt(d),x=p+m*v*(.77+a()*.47),P=.063+a()**3*.37,M=we(t,x,e(x,d)+P*.15,d,P,P*(.36+a()*.24),P*.73,s[g%4],a);P>.3&&bt(M,a(),a(),a(),a())}const n=[],i=[],l=new J("#486951"),r=new J("#bfc679"),u=new J;for(const[f,m]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let h=0;h<12;h++){const g=f+(a()-.5)*2.6,{center:d,half:p}=gt(g),v=d+m*p*(1.03+a()*.17),x=e(v,g);for(let P=0;P<11;P++){const M=a()*Math.PI*2,w=.12+a()*.37,b=w*(.21+.55*a()),y=.01+a()*.017,C=v+(a()-.5)*.16,_=g+(a()-.5)*.16,T=Math.cos(M),A=Math.sin(M),k=(I,D)=>[C+T*b*I*I+A*y*(1-I)*D,x+w*(I-.15*I*I),_+A*b*I*I-T*y*(1-I)*D];for(const[I,D]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])n.push(...k(I,D)),u.copy(l).lerp(r,I*.86),i.push(u.r,u.g,u.b)}}const c=new Ne;c.setAttribute("position",new ge(n,3)),c.setAttribute("color",new ge(i,3)),c.computeVertexNormals(),t.add(new Me(c,new Be({vertexColors:!0,side:Ee,roughness:.88})));for(const[f,m,h]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:g,half:d}=gt(f),p=g+m*d,v=we(t,p,o-.11,f,h,h*.57,h*.86,s[1],a);bt(v,a(),a(),a(),a())}}function wl(){const t=ze(9307),e=19,o=[],a=new Ne;a.setAttribute("position",new ge([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),a.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),a.computeVertexNormals();const s=new ht(a,new Be({side:Ee,roughness:.67}),e),n=new Et;for(let l=0;l<e;l++)o.push({distance:(l+t()*.74)*32/e,speed:.51+t()*.16,lane:(t()-.5)*1.24,twist:t()*6.28,size:.64+t()*.36}),s.setColorAt(l,new J(["#c9a05b","#9eaa58","#b07b50"][l%3]));s.frustumCulled=!1;function i(l){o.forEach(({distance:r,speed:u,lane:c,twist:f,size:m},h)=>{const g=(r+l*u)%32,d=Nt+g,{center:p,half:v}=gt(d);n.position.set(p+(c+.065*Math.sin(g*.71+f))*v,Re.level+.027,d),n.rotation.set(.046*Math.sin(l*.93+f),f+.19*g+.18*Math.sin(g*.8),.045*Math.cos(l+f)),n.scale.setScalar(m*Gt(g,0,.65)*(1-Gt(g,31.3,32))),n.updateMatrix(),s.setMatrixAt(h,n.matrix)}),s.instanceMatrix.needsUpdate=!0}return i(0),{mesh:s,update:i}}function Ml(){const t=Bo.load(Hi);t.colorSpace=wt,t.wrapS=zi;const e=new Me(new po(112,64,32),new Ce({uniforms:{panorama:{value:t},night:{value:0},clock:{value:0}},side:oa,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function yl(t,e,o){const a=t.getPixelRatio()>=1.5,s=new so(1,1,{type:io,samples:a?0:2}),n=new el(t,s);n.addPass(new tl(e,o));const i=new al;return n.addPass(new rl(i)),n.addPass(i),a&&n.addPass(new nl),n}function Sl(t,e){const o=i=>{const l=to(i,0,i.steps*mn/2);return{value:new It(l.x,l.z,Math.cos(i.yaw),Math.sin(i.yaw))}},a={uniforms:{...co.clone(Xt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new It(Re.x,Re.z,Re.rx,Re.rz)},homePier:o(ot),campPier:o(dt),worldToHull:{value:new at}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
      vec2 docks=min(pierDistances(p,homePier,${ot.halfWidth}),pierDistances(p,campPier,${dt.halfWidth}));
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
    }`},s=vl(t),n=new Xt(s,{shader:a,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return dl(n),n.position.y=Re.level,n.rotation.x=-Math.PI/2,n.material.transparent=!0,n.material.depthWrite=!1,n.renderOrder=2,n}function zn(t,e,o,a,s,n,i){const l=new Ve(1,1,2,5),r=l.attributes.position,u=l.attributes.uv;for(let f=0;f<r.count;f++){const m=u.getY(f),h=u.getX(f)*2-1,g=Math.sin(Math.PI*(.015+.97*m))**.68*s;r.setXYZ(f,h*g,n*m+Math.sin(m*Math.PI)*a*.23+(1-Math.abs(h))*g*.38,m*a)}l.computeVertexNormals();const c=G(t,l,i,e.x,e.y,e.z);c.rotation.y=o}function Xa(t=!1){const e=[],o=[],a=[],s=t?9:36,n=t?[[0,.006],[.24,.036],[.48,.045],[.7,.038],[.91,.016]]:[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],i=new J("#706292"),l=new J("#9266bb"),r=new J("#c094dd"),u=new J("#eed0f2"),c=new J;for(const[v,x]of n){const P=Math.sin(Math.PI*v);for(let M=0;M<s;M++){const w=M/s,b=w*2*Math.PI+.99*v+.19*v*v,y=w*3%1,C=Math.exp(-Math.pow((y-.32)/.09,2)),_=Math.exp(-Math.pow((y-.48)/.13,2)),T=x*(1+P*(.07*_-.13*C))*(1+.038*Math.cos(b-.7));e.push(.012*v*v+T*Math.cos(b),.115*v+.004*P*_,T*Math.sin(b)),c.copy(l).lerp(r,.22+.78*v).lerp(u,v*v*.64+P*_*.32).lerp(i,Math.max(0,1-4*v)).multiplyScalar(1-.24*P*C),a.push(c.r,c.g,c.b)}}for(let v=0;v<n.length-1;v++)for(let x=0;x<s;x++){const P=v*s+x,M=v*s+(x+1)%s;o.push(P,P+s,M,M,P+s,M+s)}const f=e.length/3;e.push(.014,.116,0),a.push(u.r,u.g,u.b);const m=e.length/3;e.push(0,-.002,0),a.push(i.r,i.g,i.b);const h=(n.length-1)*s;for(let v=0;v<s;v++){const x=(v+1)%s;o.push(h+v,f,h+x,v,x,m)}const g=new J("#756387"),d=new J("#cc9cce");if(!t)for(let v=0;v<3;v++)for(const[x,P,M]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let w=0;w<5;w++){const b=(w-2)/2,y=v*2*Math.PI/3+.62*x+b*M,C=P+.002*(1-Math.abs(b));if(e.push(C*Math.cos(y)+.002*x,.007+.054*x-.008*b*b*Math.sin(x*Math.PI),C*Math.sin(y)),c.copy(g).lerp(d,.85*x+.1*(1-Math.abs(b))),a.push(c.r,c.g,c.b),x<1&&w<4){const _=e.length/3-1;o.push(_,_+5,_+1,_+1,_+5,_+6)}}const p=new Ne;return p.setIndex(o),p.setAttribute("position",new ge(e,3)),p.setAttribute("color",new ge(a,3)),p.computeVertexNormals(),p}function kl(){const t=new Ve(1,1,4,8),e=t.attributes.position,o=t.attributes.uv,a=[],s=new J("#527b71"),n=new J("#81a58b"),i=new J("#b2c194"),l=new J;for(let r=0;r<e.count;r++){const u=o.getY(r),c=o.getX(r)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*u))**.84;e.setXYZ(r,c*f+.034*u*u,.23*u+.29*Math.sin(Math.PI*u*.93)-Math.abs(c)*f*.6,u),l.copy(s).lerp(n,.24+.55*u+.17*(c+1)).lerp(i,(1-Math.abs(c))**5*.56),a.push(l.r,l.g,l.b)}return t.setAttribute("color",new ge(a,3)),t.computeVertexNormals(),t}function Pl(t,e){const o=ze(8101),a=["#297553","#478d50","#86ae51","#b2ba56"].map(P=>O(P)),s=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],n=11,i=17,l=new aa({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});l.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const r=kl(),u=new Be({vertexColors:!0,roughness:.78,side:Ee}),c=new ie,f=Xa(),m=Xa(!0),h=new Et,g=L(0,1,0),d=L(0,1,0),p=new J("#efebff"),v=new J("#fff2ff"),x=new J;for(const[P,M]of s){const w=new ht(f,l,n*i),b=new _i;b.position.set(P,e(P,M)+.4,M);const y=new ht(m,l,w.count);w.castShadow=w.receiveShadow=y.castShadow=y.receiveShadow=!0,b.addLevel(w,0),b.addLevel(y,5,.1),c.add(b);let C=0;for(let _=0;_<n;_++){const T=o()*6.28,A=Math.sqrt(o())*.95,k=P+Math.cos(T)*A,I=M+Math.sin(T)*A,D=e(k,I),B=.27+o()*.67,F=L(.1*Math.sin(T),B,.1*Math.cos(T));Te(t,L(k,D,I),L(k+F.x,D+B,I+F.z),.012,.006,a[0],5);for(let N=0;N<7;N++){const H=N/7,te=(.21+.21*B)*(1-.44*H),oe=G(t,r,u,k+F.x*H*.6,D+B*H*.64,I+F.z*H*.6);oe.rotation.y=N*2.4+T,oe.scale.setScalar(te)}for(let N=0;N<i;N++){const H=N/(i-1),te=N*2.399+T,oe=B*(.45+.54*H),ne=.038*(1-H)+.006,le=(1.03+.19*B)*(1-.57*H);d.set((1-H)*.84*Math.cos(te),.82+.18*H,(1-H)*.84*Math.sin(te)).normalize(),h.position.set(k+F.x*oe/B+ne*Math.cos(te),D+oe,I+F.z*oe/B+ne*Math.sin(te)).sub(b.position),h.quaternion.setFromUnitVectors(g,d),h.rotateY(te),h.scale.set(le,le*(.93+.19*H),le),h.updateMatrix(),w.setMatrixAt(C,h.matrix),x.copy(p).lerp(v,.48+.43*Math.sin(T)).multiplyScalar(.84+.16*H),w.setColorAt(C++,x)}}y.instanceMatrix=w.instanceMatrix,y.instanceColor=w.instanceColor}for(const[P,M]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let w=0;w<4;w++){const b=P+o()*.65,y=M+o()*.65,C=e(b,y);for(let _=0;_<7;_++){const T=_*2.4+o()*.3,A=.42+o()*.48;for(let k=1;k<9;k++){const I=k/9,D=A*(.73*Math.sin(I*2.15)),B=A*I,F=L(b+Math.sin(T)*B,C+D,y+Math.cos(T)*B);for(const N of[-1,1])zn(t,F,T+N*.89,A*(.25*(1-I)+.07),A*(.043*(1-I)+.012),.035,a[(_+k)%3+1])}}}return c}function Cl(t,e,o,a){const s=ze(182);for(const l of[-1,1])for(let r=0;r<4;r++){const u=[],c=l<0?2.3+r*.15:.9-r*.15;for(let f=0;f<=18;f++){const m=f/18,h=c+l*-.17*Math.sin(m*3),g=L(e+2.48*Math.cos(h)+.1*Math.sin(12*m+r),o+1.65+2.47*Math.sin(c)-m*(.93+r*.14),a+.79+.04*Math.cos(m*8));if(u.push(g),f%2===0){const d=O(f%4===0?"#96aa45":"#67934b");zn(t,g,l*.69+f*.42,.15+s()*.11,.065,-.12,d)}}G(t,new $e(new Ze(u),18,.015,5,!1),O("#726d38"))}G(t,new fs(.27,0),O("#506275"),e,o+4.01,a+.86).scale.set(.9,1.2,.25),G(t,new mo(.129),O("#ffd773",!0),e,o+4.01,a+.95).scale.set(.63,1.55,.4)}function Ha(t,e,o,a){const s=ze(850);for(let n=0;n<23;n++){const i=s()*6.28,l=Math.sqrt(s()),r=e+l*.83*Math.cos(i),u=a+l*.58*Math.sin(i),c=.08+s()*.13,f=new fo(c,18,.2,5.98);f.rotateX(-Math.PI/2);const m=G(t,f,O(n%2?"#8ca846":"#609e58"),r,o+.016+n*65e-5,u);if(m.rotation.y=i,n%8===0){for(let h=0;h<9;h++)zn(t,L(r,o+.025,u),h*.698+s()*.1,c*.59,.031,c*.39,O(h%2?"#ffd6bc":"#e997a8"));we(t,r,o+.054,u,.037,.035,.037,O("#ffcf78"),s)}}}function Tl(t,e,o){const a=ze(4219),s=["#897868","#ad9a7f","#807875"].map(i=>O(i)),n=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>O(i));for(let i=0;i<95;i++){const l=a()*27-16,r=a()<.5?-1:1,u=o(l)+r*(1.23+.32*a()),c=a()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const m=u+(a()-.5)*.37,h=l+(a()-.5)*.66,g=e(m,h);if(f%3===0){const d=.033+.071*a();we(t,m,g+.008,h,d,d*.31,d*.64,s[i%3],a)}else zn(t,L(m,g+.021,h),c+(a()-.5)*2.4,.055+.076*a(),.012+.013*a(),.002,n[f%4])}}}function zl(t,e,o,a){const s=ze(711),n=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>O(i));for(let i=0;i<11;i++){const l=i*.571+.09;for(let r=0;r<39;r++){const u=l+(s()-.5)*.45,c=.94+s()*.19,f=a.x+Math.cos(u)*a.rx*.97*c,m=a.z+Math.sin(u)*a.rz*c;if(Math.abs(f+1.42)<1&&m>2.1)continue;const h=e(f,m),g=.032+s()**2*.11;if(we(t,f,h+.01,m,g,g*.34,g*.68,n[r%4],s),!(r%4||h-o>.21||h-o<-.19))for(let d=0;d<6;d++){const p=.19+s()*.32,v=(s()-.5)*.17,x=(s()-.5)*.17,P=new Ve(1,1,1,5),M=P.attributes.position,w=P.attributes.uv;for(let b=0;b<M.count;b++){const y=w.getY(b),C=(1-y*.97)*.011;M.setXYZ(b,v*y*y+(w.getX(b)*2-1)*C,p*y,x*y*y)}P.computeVertexNormals(),G(t,P,O(d%2?"#779349":"#adac65"),f,h,m)}}}}function Za(t,e,o){const a=e.halfWidth*2,s=e.halfWidth-.02;for(let i=0;i<=e.steps;i++){const l=i*mn,{x:r,z:u}=to(e,0,l),c=G(t,new Oe(a+o()*.038,.11,.177,2,.013),O(["#ab5039","#bc6142","#bf6947","#a6533b"][i%4]),r,e.y,u);c.rotation.y=e.yaw+(o()-.5)*.011;for(const f of[-1,1]){const m=to(e,f*(e.halfWidth-.15),l);G(t,new He(.019,.019,.009,6),O("#67534c"),m.x,e.y+.06,m.z)}}for(const i of[-1,1])for(const l of[0,e.steps*mn]){const{x:r,z:u}=to(e,i*s,l);Te(t,L(r,-1.25,u),L(r,e.y+.28,u),.095,.097,O("#8c5237"));for(let c=0;c<3;c++){const f=G(t,new nt(.1,.014,5,11),O("#d9b988"),r,e.y+.1+.028*c,u);f.rotation.x=Math.PI/2}}const n=to(e,-s,.072);return L(n.x,e.y+.17,n.z)}function _l(t,e){const o=L(0,.9,2.093),a=L(0,0,0);for(const h of[-1,1]){const g=G(t,new nt(.045,.01,7,16),O("#ab8350"),o.x,o.y,h*o.z);g.rotation.y=Math.PI/2}const s=new Ze([e.clone(),e.clone(),e.clone(),e.clone()]),n=24,i=7,l=.012,r=new $e(new Di(e,e.clone().add(L(1,0,0))),n,l,i,!1),u=new Me(r,O("#dfbd88"));u.frustumCulled=!1;const c=new re,f=new re;function m(h,g){s.points[0].copy(h),o.z=g?-2.093:2.093,t.localToWorld(a.copy(o)),s.points[3].copy(a),s.points[1].lerpVectors(h,a,.28).y-=.14,s.points[2].lerpVectors(h,a,.65).y-=.16,s.updateArcLengths();const d=s.computeFrenetFrames(n,!1),p=r.attributes.position,v=r.attributes.normal;for(let x=0;x<=n;x++){s.getPointAt(x/n,c);for(let P=0;P<=i;P++){const M=P/i*Math.PI*2,w=x*(i+1)+P;f.copy(d.normals[x]).multiplyScalar(-Math.cos(M)).addScaledVector(d.binormals[x],Math.sin(M)),p.setXYZ(w,c.x+f.x*l,c.y+f.y*l,c.z+f.z*l),v.setXYZ(w,f.x,f.y,f.z)}}p.needsUpdate=!0,v.needsUpdate=!0}return m(e,!1),{rope:u,update:m}}function Dl(t,e,o){const a=new ie,s={value:0},n=ze(191),i=new Ce({transparent:!0,depthWrite:!1,side:Ee,uniforms:{time:s},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),l=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,o-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,o-.04,1.13]]];for(let g=0;g<l.length;g++){const d=new Ze(l[g].map(M=>new re(...M))),p=new Ve(1,1,22,32),v=p.attributes.uv,x=p.attributes.position;for(let M=0;M<x.count;M++){const w=v.getX(M)-.5,b=v.getY(M),y=d.getPoint(b),C=[.76,.86,.46][g]*(.84+.24*b+.13*Math.sin(5.7*b+g));x.setXYZ(M,t+y.x+w*C,y.y+.052*Math.sin(w*7+b*3+g),e+y.z+.072*Math.sin(w*5.4+b*2))}const P=new Me(p,i);P.renderOrder=3,a.add(P)}const r=124,u=new Float32Array(r),c=new Float32Array(r),f=new Float32Array(r*3);for(let g=0;g<r;g++){const d=g%3!==0;f.set([t+(d?-.53:.34)+(n()-.5)*.37,o+.025,e+(d?1.26:1.13)+(n()-.5)*.12],g*3),u[g]=n(),c[g]=n()}const m=new Ne;m.setAttribute("position",new ft(f,3)),m.setAttribute("phase",new ft(u,1)),m.setAttribute("seed",new ft(c,1));const h=new Ao(m,new Ce({uniforms:{time:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return h.renderOrder=4,a.add(h),{group:a,time:s}}function Al(t,e=15){const o=t.attributes.position,a=t.index.array,s=new Map,n=new re;for(let i=0;i<a.length;i+=3){n.fromBufferAttribute(o,a[i]);const l=Math.floor(n.x/e)+","+Math.floor(n.z/e);let r=s.get(l);r||(r={indices:[],bounds:new ia},s.set(l,r));for(let u=i;u<i+3;u++)r.indices.push(a[u]),r.bounds.expandByPoint(n.fromBufferAttribute(o,a[u]))}return Array.from(s.values(),i=>{const l=new Ne;for(const[r,u]of Object.entries(t.attributes))l.setAttribute(r,u);return l.setIndex(i.indices),l.boundingBox=i.bounds,l.boundingSphere=i.bounds.getBoundingSphere(new Ai),l})}function $n(t){if(t.some(o=>o.index))for(const o of t)o.index||o.setIndex(Array.from({length:o.attributes.position.count},(a,s)=>s));const e=bn(t);for(const o of t)o.dispose();return e}function As(t){const e=[];t.traverseVisible(o=>{o.isGroup&&e.push(o)});for(const o of e){const a=new Map;for(const s of o.children){const{material:n,geometry:i}=s;!s.isMesh||s.isInstancedMesh||s.isSkinnedMesh||s.children.length||s.name||!s.visible||s.renderOrder||!n.isMaterial||n.transparent||n.map||n.vertexColors||!i.attributes.normal||i.drawRange.count!==1/0||Object.keys(i.morphAttributes).length||Object.keys(i.attributes).some(l=>!["position","normal","uv"].includes(l))||(s.updateMatrix(),!(s.matrix.determinant()<0)&&(a.has(n)||a.set(n,[]),a.get(n).push(s)))}for(const[s,n]of a){if(n.length<2)continue;const i=n.map(({geometry:r,matrix:u})=>{const c=r.clone();return c.deleteAttribute("uv"),c.applyMatrix4(u)}),l=new Me($n(i),s);l.castShadow=n[0].castShadow,l.receiveShadow=n[0].receiveShadow,o.remove(...n),o.add(l)}}}const{smoothstep:Qo}=X,mt=-1,At=34,ho=15,Is=t=>Math.max(0,10.8-t),Lo=t=>11.6-.83*(t-ho)+1.65*(Math.hypot(t-ho,3.7)-3.7)-.13*Is(t)**2,Ls=t=>1.76+.024*(t-5)+.22*Math.cos((t-6)*.24),_n=t=>-.83+1.65*(t-ho)/Math.hypot(t-ho,3.7)+.26*Is(t),Pt=(t,e,o)=>new re(Lo(t)-o*Math.hypot(1,_n(t)),Ls(t)+e,t),Rs=10.8,Kn=Math.atan2(_n(Rs),1),Jn=Pt(Rs,0,0).add(new re(Math.cos(Kn),0,-Math.sin(Kn)).multiplyScalar(3.5));function Il(t,e,o){const a=Math.abs(t-Lo(e))/Math.hypot(1,_n(e)),s=(1-Qo(a,1.9,4.5))*Qo(e,mt-2,mt+1)*(1-Qo(e,At,At+2))*Qo(pt(t,e),1.18,1.52);return X.lerp(o,Math.max(o,Ls(e)-.06),s)}function Ll(t,e,o){return e>mt-o&&e<At+o&&Math.abs(t-Lo(e))/Math.hypot(1,_n(e))<1.84+o}function Ya(t,e,o=.36,a=mt,s=At){const n=[],i=[],l=Math.ceil((s-a)/o);for(let u=0;u<=l;u++){const c=X.lerp(a,s,u/l);for(const f of[t,e])n.push(...f(c).toArray());if(u<l){const f=u*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const r=new Ne;return r.setAttribute("position",new ge(n,3)),r.setIndex(i),r.computeVertexNormals(),r}function Rl(t){const e=new Map,o=new Be({color:"#b6bcc1",roughness:.38,metalness:.67,side:Ee}),a=new Be({color:"#e3d9b7",roughness:.78,side:Ee}),s=new Be({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Ee}),n=new Be({color:"#454451",roughness:.79,side:Ee});n.onBeforeCompile=r=>{r.vertexShader=`varying vec3 roadLocal;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),r.fragmentShader=`varying vec3 roadLocal;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(r,u){e.has(u)||e.set(u,[]);const c=r.index?r.toNonIndexed():r;c.deleteAttribute("uv"),e.get(u).push(c),c!==r&&r.dispose()}const l=(r,u,c,f,m=mt,h=At)=>i(Ya(g=>Pt(g,c,r),g=>Pt(g,c,u),.32,m,h),f);l(-1.84,1.84,.055,n);for(const r of[-1,1]){const u=r*1.56;l(u-.023,u+.023,.064,a);const c=r*1.73,f=r*.047,m=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let h=1;h<m.length;h++){const[g,d]=m[h-1],[p,v]=m[h];i(Ya(x=>Pt(x,d,g),x=>Pt(x,v,p)),o)}for(let h=mt+.4;h<At;h+=1.1){const g=Pt(h,.17,c+r*.043),d=new Io(.066,.44,.06);if(d.translate(g.x,g.y,g.z),i(d,o),r>0&&Math.round((h-mt-.4)/1.1)%2===0){const p=new Io(.09,.05,.035),v=Pt(h,.36,c+r*.065);p.translate(v.x,v.y,v.z),i(p,s)}}}for(let r=mt+.2;r<At-.9;r+=1.9)l(-.033,.033,.067,a,r,r+.87);for(const[r,u]of e){const c=bn(u);u.forEach(m=>m.dispose());const f=new Me(c,r);f.receiveShadow=!0,t.add(f)}}function El(t,e){const o=new ie;o.name="Greenwood exit",o.position.copy(Jn),o.rotation.y=Kn,t.add(o);const a=Ii(Ea),s=new Be({color:8885393,roughness:.62,metalness:.48}),n=new We({map:a,alphaTest:.45,toneMapped:!1}),i=3.65,l=i*221/410,r=1.1,u=new Me(new Ve(i,l),n);u.name=`Exit ${Ea.number} sign face`,u.position.y=r+l/2,o.add(u);const c=s.clone();c.map=a,c.alphaTest=.45,c.side=oa,c.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new Me(u.geometry,c);f.position.copy(u.position),f.position.z=-.038,o.add(f);for(const m of[-1.04,1.04]){const h=o.localToWorld(new re(m,0,-.1)),g=e(h.x,h.z)-o.position.y-.1,d=r+l*.51,p=new Me(new Io(.082,d-g,.1),s);p.position.set(m,(g+d)/2,-.1),o.add(p)}}function Bl(t){const e=[Li(t,new re),Ri(t)],o=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),a=e.map((l,r)=>{l.body.scale.setScalar(.62),As(l.body);const u=new Set;l.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,u.add(f.material))});for(const f of u){const m=o.get(f.emissive?.getHex());m&&f.emissive.multiplyScalar(m)}const c=new Ei;return c.arcLengthDivisions=768,c.getPoint=f=>Pt(X.lerp(At-1.8,mt+1.8,f),.062,r?-.68:.7),c}),s=9.8,n=Math.max(...a.map(l=>l.getLength()))/s+1.25;let i;return(l,r=!0)=>{const u=i===void 0?0:X.clamp(l-i,0,.08);i=l,e.forEach((c,f)=>{const m=a[f],{body:h}=c,d=X.euclideanModulo(l+1.12-f*1.55,n)*s/m.getLength();if(h.visible=r&&d<1,!h.visible)return;h.position.copy(m.getPointAt(d));const p=m.getTangentAt(d);h.rotation.set(-Math.asin(p.y),Math.atan2(p.x,p.z),0,"YXZ"),c.drive(u,s/.62,0,!1)})}}const Wt={bankHeight:Il,clearRoad:Ll,obscuresBend(t,e,o){if(Math.hypot(t-Jn.x,e-Jn.z)<2+1.6*o)return!0;const a=ot.z-1.43,s=(t-ot.x)/(Lo(ho)-ot.x),n=X.lerp(a,ho,s);return s>0&&t<Lo(e)-1.55&&Math.abs(e-n)<5.7*s+1.6*o},build(t,e){return Rl(t),El(t,e),Bl(t)}};function Fl(t,e){const o=document.createElement("canvas");o.width=o.height=192;const a=o.getContext("2d");a.translate(96,80),a.shadowColor=t,a.shadowBlur=20,a.fillStyle="#16132eee",a.strokeStyle=t,a.lineWidth=5,a.lineJoin=a.lineCap="round",a.beginPath(),a.arc(0,0,56,0,Math.PI*2),a.fill(),a.stroke(),a.shadowBlur=10,a.lineWidth=8,a.stroke(new Path2D("M-17 76L0 89L17 76")),a.scale(3.5,3.5),a.translate(-12,-12),a.lineWidth=1.85,a.stroke(new Path2D(e));const s=new lo(o);return s.colorSpace=wt,s}function Qa(t,{x:e,z:o}){return t.find(({spot:a})=>Math.hypot(e-a.x,o-a.z)<=a.radius)}function Wl(t,e,o,a){e.layers.enable(5);const n=new ie;n.visible=!1,t.add(n);const i=o.map(({spot:l,color:r,icon:u})=>{const c=new ds(new ms({map:Fl(r,u),depthWrite:!1,fog:!1}));return c.layers.set(5),c.renderOrder=5,c.position.set(l.x,l.y,l.z),n.add(c),c});return{hide(){n.visible=!1},update(l,r){const u=e.position;n.visible=!0,i.forEach((c,f)=>{const m=o[f],{spot:h}=m,g=Math.hypot(u.x-h.x,u.z-h.z),d=X.smoothstep(g,.4,1.1)*(1-X.smoothstep(g,11,17));if(c.visible=d>0,!c.visible)return;c.position.y=h.y+(a?0:.04*Math.sin(2.5*l+f)),c.material.opacity=d;const p=u.distanceTo(c.position);c.scale.setScalar(Math.min(1.18,p*(r===m?.15:.13)))})}}}const Dn="Play again",Es="Show again",An='<button type="button" data-action="leave" aria-keyshortcuts="Escape"><kbd>Esc</kbd> Leave</button>';function Bs(t){return`<button type="button" data-action="replay" aria-keyshortcuts="R"><kbd>R</kbd> ${t}</button>`}const pa=Bs(Dn)+An,Ul=Bs(Es)+An,Po=[1,-16],Ut=[[[[1,-17],[2,-17],[1,-18]],[[2,-17],[1,-17],[1,-18]],[[2,-16],[2,-17],[1,-18]]],[[[2,-19],[1,-19],[1,-21]],[[1,-20],[2,-21],[1,-21]],[[2,-19],[2,-21],[1,-21]]],[[[0,-22],[0,-21],[-1,-21],[-2,-21]],[[0,-21],[-1,-22],[-2,-22],[-2,-21]],[[0,-21],[-1,-21],[-2,-20],[-2,-21]]],[[[-3,-22],[-3,-21],[-3,-23],[-3,-24]],[[-3,-20],[-3,-22],[-3,-23],[-3,-24]],[[-3,-20],[-3,-21],[-3,-23],[-3,-24]]],[[[-2,-24],[-1,-25],[-1,-26],[-1,-28],[0,-28]],[[-2,-24],[-1,-26],[-1,-27],[-1,-28],[0,-28]],[[-2,-24],[-1,-25],[-1,-27],[-1,-28],[0,-28]]],[[[1,-28],[2,-28],[3,-28],[3,-27],[3,-26]],[[1,-28],[2,-28],[3,-27],[4,-27],[3,-26]],[[1,-28],[2,-28],[3,-28],[4,-27],[3,-26]]],[[[4,-27],[4,-25],[4,-24],[5,-23],[5,-21]],[[4,-27],[4,-26],[4,-25],[5,-23],[5,-21]],[[3,-24],[4,-25],[4,-24],[5,-23],[5,-21]]],[[[4,-20],[4,-19],[3,-18],[3,-20],[4,-21],[3,-22]],[[4,-20],[3,-20],[3,-19],[4,-19],[4,-21],[3,-22]],[[5,-19],[4,-19],[3,-19],[3,-20],[4,-21],[3,-22]]],[[[4,-21],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[3,-23],[2,-23],[2,-24],[2,-25],[2,-26],[1,-26],null],[[3,-23],[2,-24],[2,-25],[2,-24],[2,-23],[1,-23],null]]];function da(t){if(!t)return{x:2.9,z:-39.7};const[e,o]=t;return{x:(e+.5-Math.abs(o%2)*.5)*Pn,z:(o+.5)*Cn}}function $o(t){return t?.[0]===3&&t[1]===-23?{x:7.12,z:-36.75}:da(t)}function $a(t,e){return!e||Math.abs(e[1]-t[1])>1}function jl(t,e,o=Math.random){const a=Ut[t].filter(s=>s!==e);return a[Math.floor(o()*a.length)]}const ma=[{radius:.104,points:50},{radius:.287,points:25},{radius:.49,points:10}];function Nl(t,e){return ma.find(o=>Math.hypot(t,e)<=o.radius)?.points??0}const Fs=[[.72,1.67,0],[.28,2.81,.61]],rn=t=>Fs.reduce((e,[o,a,s])=>e+o*Math.sin(a*t+s),0),Ka=t=>Fs.reduce((e,[o,a,s])=>e-o*Math.cos(a*t+s)/a,0),Gl=1.12;function Vl(t){const e=Math.max(0,t)/Gl%2;return 1-Math.abs(e-1)}const Ro=.65,ea=.07,Ws=t=>t<Ro-ea?"low":t>Ro+ea?"high":"level";function ql(t,e){const o=.66-.29*t,a=.21*e*(1-.53*t),s=1.84*(t-Ro),n=4*(.51-.21*t);return{duration:o,sample(i,l,r,u){return i.copy(l).lerp(r,u),i.x+=a*u*u,i.y+=u*(s+n*(1-u)),i}}}const Ko=2.5,vn=8,Ja=2,Ol=t=>Math.max(0,Math.ceil(t*vn-1e-8)),ga=[{at:2.9,type:"rock"},{at:5.15,type:"root"},{at:7.08,type:"log"},{at:8.95,type:"spire"},{at:10.6,type:"root",span:1.04},{at:13.36,type:"rock"},{at:14.75,type:"log"},{at:16.37,type:"root",span:1.54},{at:19.72,type:"spire"},{at:21.46,type:"log"},{at:23.04,type:"root",span:1.8},{at:26.38,type:"rock"},{at:28.24,type:"spire"}],In=29.78,Xl={log:76,rock:99,spire:215},ln=t=>Math.max(0,560*t*(1.12-t)),Us=t=>500+Math.max(0,.45-t)*470,js=(t,e,o)=>Math.max(0,t+o*(e-560*o)),Ns=ga.flatMap(({at:t,type:e,span:o=0})=>{if(e==="spire")return[-.65,-.37,0,.32,.55].map(s=>{const n=s+.46,i=n<0?ln(.48+n):js(ln(.48),Us(.48),n);return{at:t+s,y:i+38}});const a=2+Math.round(o/.34);return Array.from({length:a+1},(s,n)=>{const i=-.34+(o+.68)*n/a;return{at:t+i,y:e==="root"?-99:ln(.56+i)+38}})});function es(){let t=0,e=0,o=-1,a=0,s=!1,n=0,i=0,l=0,r=null,u=0;const c=Ns.map(f=>({...f,taken:!1}));return{pearls:c,get time(){return t},get height(){return e},get score(){return i},get boostAge(){return r===null?-1:o},get bubbles(){return Ol(this.breath)},get breath(){return 1-a/Ko},get pitch(){return o>=0?-.26*Math.cos(Math.PI*o/1.12):0},leap(){return o<0?(l=.2,!1):r!==null?!1:(r=e,u=Us(o),o=0,!0)},tick(f,m){!m&&e>=0&&(s=!1),l>0&&o<0&&e>=-30&&!m&&(o=0,r=null,l=0),l-=f,o>=0?(o+=f,e=r===null?ln(o):js(r,u,o),o>0&&e===0&&(o=-1)):m&&!s?e=Math.max(-147,e-430*f):e=Math.min(0,e+440*f),a=e<0?Math.min(Ko,a+f):0,a>=Ko-1e-9&&(a=Ko,s=!0),t+=f;for(const d of c)!d.taken&&Math.hypot((t-d.at)*360,e+42-d.y)<53&&(d.taken=!0,i++);const h=ga[n];if(!h)return t>=In?"finish":null;const g=h.at+(h.span??0)+.185;if(t>g)n++;else if(t>h.at-.185){if(h.type==="root"){if(e>-112)return s?"air":"root"}else if(e<Xl[h.type])return h.type}return null}}}const eo=X.smoothstep,ts='<svg aria-hidden="true" viewBox="0 0 18 24"><rect x="2" y="1" width="14" height="22" rx="7"/><path d="M9 6v4"/></svg> Click tiles <em></em>'+Ul,Ct=.12,cn=36,os="<kbd>777</kbd> Auto play on · Press again to take over <em></em>"+An;function Hl(t,e,o,a,{top:s,bottom:n,side:i}){let l=1/0,r=-1/0,u=1/0,c=-1/0;for(const P of e){const{x:M,z:w}=da(P),b=P?Pn/2:1.62,y=P?Cn/2:1.62;l=Math.min(l,M-b),r=Math.max(r,M+b),u=Math.min(u,w-y),c=Math.max(c,w+y)}const f=Math.tan(cn*Math.PI/360),m=Math.tan(Ct+Math.atan(f*(1-2*s))),h=Math.tan(Ct+Math.atan(f*(2*n-1))),g=i?.365:.5,d=r-l+.74;u-=.47,c+=.33;const p=Math.max((c-u)/(m-h),d/(2*f*a*(i?.55:.92)*(Math.cos(Ct)-Math.sin(Ct)*h))),v=(c+u+p*(m+h))/2,x=p*Math.cos(Ct)+(v-(c+u)/2)*Math.sin(Ct);t.set((l+r)/2+(1-2*g)*x*f*a,o+p,v)}function Zl({camera:t,scene:e,maze:o,route:a,ui:s,sound:n,record:i,place:l,reduced:r}){const{actor:u,pose:c}=Bi(Fi());As(u);const f=a.terrace+.04,{tile:m,cat:h,well:g}=o.signal,d=new Me(new fo(.48,32),new We({color:1052205,opacity:.53,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2;const p=new ie;p.add(u,d),p.traverse(W=>W.layers.enable(_o)),p.visible=!1,e.add(p);const v=new gs,x=new sa(new re(0,1,0),-f),P=new re,M=new re;let w,b,y,C,_,T,A,k;const I=[];let D,B,F,N;const H=(W,V,Q=0)=>{m.value.z=0,g.value=0,W?m.value.set(...W,V,Q):g.value=V};let te,oe,ne,le=!1,ve=0,Ae=0,Ge=0;function ce(){const{clientWidth:W,clientHeight:V}=s.host||{};ne={w:W,h:V,aspect:t.aspect};const Q=s.trailLayout?.()??{top:.07,bottom:.24,side:!1};Hl(P,oe,f,t.aspect,Q)}function Ke(W){t.position.copy(M).lerp(P,W),t.rotation.set(-Math.PI*.5+Ct,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld()}function Je(W){const{x:V,z:Q}=$o(W);p.position.set(V,f,Q),u.position.y=0,c(0)}function Ye(W=!1){A=w?Ut[w-1][0].at(-1):Po,W||(b=jl(w,b)),Je(A),y=0,T=-1,_=0,C="watch",I.length=0,oe=[A,...b],H(A,.15),s.hint(le?os:ts),s.badge("Smush Says",w+1+" / "+Ut.length,w/Ut.length),ke("Watch the floor"),ce(),M.copy(!w||W?P:t.position),Ke(r?1:0)}function ke(W,V=-1){const Q=b.map(($,ae)=>'<i class="'+(ae<y?"lit":V===ae?"pulse":"")+'"></i>');s.caption("<small>"+W+'</small><div class="beats">'+Q.join("")+"</div>")}function Qe(){te=t.layers.mask,t.layers.set(_o),t.fov=cn,o.overhead(1),le=!1,ve=0,Ae=0,u.rotation.y=Math.PI,p.visible=!0,w=0,k=0,n.loadVoice(),h.value.set(0,0,0,0),Ye()}function Ue(){C==="found"?Qe():!le&&["watch","repeat","step"].includes(C)&&Ye(!0)}function Y(W){const V=y?b[y-1]:A;if(!W){k++,_=0,C="miss",H(V,1,-1),n.miss(),s.caption('<span class="miss">Lost the sequence</span> · Watch again');return}D=$o(V),B=$o(b[y]),F=$a(V,b[y]),_=0,N=F?.47:.29,C="step",u.rotation.y=Math.atan2(B.x-D.x,B.z-D.z),H(b[y],.82,F?1:0),n.note(y)}function he(W){if(W==="Digit7"||W==="Numpad7"){if(C==="found"||C==="reveal")return;ve=Ae>0?ve+1:1,Ae=.85,ve===3&&(ve=0,le=!le,Ge=.3,I.length=0,s.hint(le?os:ts));return}ve=0,W==="KeyR"&&Ue()}function pe(W,V,Q){if(le||!Q||C!=="repeat"&&C!=="step")return;const $=C==="step"?y+1+I.length:y;if($>=b.length)return;v.setFromCamera({x:W,y:V},t);const ae=v.ray.intersectPlane(x,new re);if(!ae||!o.onFloor(ae.x,ae.z))return;const[de,ee]=Ar(ae.x,ae.z),Ie=b[$],Le=Ie?de===Ie[0]&&ee===Ie[1]:Math.hypot(ae.x-2.9,ae.z+39.7)<1.65;C==="step"?I.push(Le):Y(Le)}function R(){const W=r?1:eo(_,.38,1.87);if(g.value=1.6*(1-W),p.visible=W<.09,t.fov=cn+(64-cn)*W,t.updateProjectionMatrix(),o.overhead(1-W),t.position.copy(P).lerp(new re(2.9,f+1.68,-39.7),W),t.quaternion.setFromEuler(new Hn(-Math.PI/2+Ct,0,0,"YXZ")).slerp(new ls().setFromEuler(new Hn(.31,-2.745,0,"YXZ")),W),_<1.77)return;C==="reveal"&&(C="found",i(1),n.meow(),s.badge("Smush Says",Ut.length+" / "+Ut.length,1),s.caption("<small>Smush</small>"+(k?"I knew you’d find me. Eventually.":"First try? Fine. You can pet me.")),s.hint(pa));const V=_-1.77,Q=Math.pow(Math.max(0,Math.cos((V-.39)*2.5)),75);h.value.set(eo(V,0,.41)+.075*Math.sin(V*3),1.15-2*eo(V,.13,.62),Q,V<1.48?Math.abs(Math.sin(V*10)):0)}function U(W){if(_+=W,Ae-=W,C==="found"||C==="reveal")return R();if((ne.aspect!==t.aspect||ne.w!==s.host?.clientWidth||ne.h!==s.host?.clientHeight)&&(ce(),Ke(1),M.copy(P)),C==="repeat"&&le){Ge-=W,Ge<=0&&Y(!0);return}if(C==="watch"){_-W<.63&&Ke(r?1:eo(_,0,.63));const V=Math.max(.65,.69-w*.033),Q=(_-.84)/V,$=Math.floor(Q);if($<0)return;if($>=b.length){C="repeat",Ge=.35,H(A,.22),ke("Your turn · Click in order");return}$!==T&&(T=$,n.note($),ke("Watch the floor",$));const ae=Q-$;H(b[$],.86*(1-eo(ae,.52,.95)),$a($?b[$-1]:A,b[$])?1:0)}else if(C==="step"){const V=Math.min(1,_/N),Q=eo(V,0,1);if(p.position.set(X.lerp(D.x,B.x,Q),f,X.lerp(D.z,B.z,Q)),u.position.y=Math.sin(V*Math.PI)*(F?.92:.1),c(Math.sin(V*Math.PI*(F?1:2)),F?.46*Math.sin(V*Math.PI):0),V<1)return;y++,y<b.length?(C="repeat",Ge=.08,ke("Keep going"),H(b[y-1],.23),I.length&&Y(I.shift())):(_=0,w++,C=w===Ut.length?"reveal":"saved",C==="reveal"?(le=!1,t.layers.mask=te,s.clearTrailLayout?.(),n.win(),s.caption(),s.hint(An)):(n.note(6),s.caption("<b>✓</b> Saved")))}else(C==="saved"&&_>.54||C==="miss"&&_>.88)&&Ye()}return{start:Qe,key:he,point:pe,update:U,replay:Ue,replayLabel:()=>C==="found"?Dn:C==="reveal"||le?null:Es,prepare(W){const V=t.clone(),{x:Q,z:$}=$o(Po);V.layers.set(_o),V.position.set(Q,f+6,$),V.rotation.set(-Math.PI/2,0,0);const ae=W.passes[0],de=ae.camera;ae.camera=V,p.position.set(Q,f,$),p.visible=!0;try{W.render()}finally{p.visible=!1,ae.camera=de}},spot:{...da(Po),y:f+1.16,radius:1.95},idle:W=>H(Po,.18+.1*Math.sin(W*2)),stop(){t.layers.mask=te,s.clearTrailLayout?.(),o.overhead(0),p.visible=!1,H(Po,0),h.value.set(0,0,0,0),C==="found"&&l(2.9,-39.7,-2.745,.31)}}}function Yl(t){if(!t)return;const e=t.createGain(),o=t.createGain();e.connect(t.destination),o.connect(t.destination),o.gain.value=.55;const a=un(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e),s=un(t,new URL("/gs-not-so-tiny-game/assets/leaf-air-pop-D7W4M3qU.ogg",import.meta.url),o);return{dive(){a.stop(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(.08,t.currentTime),a.play(.12,1,{offset:.07})},pop(n){const i=2**((vn-1-n)/12);s.stop(),s.play(.08,i,{offset:.03,duration:.23})},surface(){e.gain.setTargetAtTime(0,t.currentTime,.035)},stop(){a.stop(),s.stop()}}}const ns=`
  varying vec2 screen;
  void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function Ql(t,e,o){const a=ze(472),s={value:0},n={value:0},i={value:0},l={value:new be},r=G(t,new Ve(2,2),new Ce({uniforms:{panorama:{value:e},span:l,time:n,scroll:i,twilight:s},depthWrite:!1,vertexShader:ns,fragmentShader:`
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
    }`}));r.frustumCulled=!1,r.renderOrder=-100;const u=Ss().children[0],c=G(t,new Ve(2,2),new Ce({uniforms:{span:l},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),0,0,-3.65);c.frustumCulled=!1,c.renderOrder=-2;const f=[];for(const[h,g,d,p]of[[-18,2.47,9986715,.058],[-13,2.04,5455738,.11],[-8,1.53,1975885,.19]]){const v=new Ve(1,1);v.translate(0,.5,0);const x=new We({map:u.material.map,alphaTest:.24,color:8558014});x.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb=diffuseColor.rgb*.38+vec3(${new J(d).toArray().join(",")})*(1.-.38*vMapUv.y);`)},x.customProgramCacheKey=()=>String(d);const P=new ht(v,x,120),M=new Et;for(let w=0;w<120;w++){const b=w*.28,C=g*(.75+.23*Math.sin(b*.9+h)+.13*Math.cos(b*1.7+h))*(.81+.32*a());M.scale.set(C*(.52+.23*a()),C,1),M.position.set(b+a()*.21,-.14,h+a()*.49),M.rotation.z=(a()-.5)*.15,M.updateMatrix(),P.setMatrixAt(w,M.matrix)}for(let w=-1;w<=1;w++){const b=w?P.clone():P;t.add(b),f.push({trees:b,offset:w*33.6,speed:p})}}const m=new ua({uniforms:{tDiffuse:{value:null},span:l,time:n,scroll:i},vertexShader:ns,fragmentShader:`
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
    }`});return Object.assign(m.uniforms,{span:l,time:n,scroll:i}),{water:m,update(h,g,d,p,v){s.value=X.smoothstep(v,3,In),l.value.set(d,p),n.value=h*(o?.4:1),i.value=g;for(const{trees:x,offset:P,speed:M}of f)x.position.x=P-g*M%33.6}}}const ut=(t,e=.78)=>fa(new Be({color:t,roughness:e,side:Ee}),t,!1,!0),Eo=ut("#737982"),uo=ut("#88472f",.56),vo=ut("#6d9047"),fn=ut("#4b292a"),$l=ut("#D58B4F"),Lt=ut("#74ac37"),xn=ut("#35723b"),Gs=ut("#ce80bb"),Kl=ut("#1a7474"),as=ut("#092938"),On=new We({color:new J(2.6,1.42,.32),side:Ee});function Vt(t,e,o,a=uo){const s=new Ze(e),n=e.length*4,i=24,l=new $e(s,n,1,i,!1),r=l.attributes.position;for(let u=0;u<=n;u++){const c=u/n*(o.length-1),f=Math.min(o.length-2,Math.floor(c)),m=s.getPointAt(u/n),h=X.lerp(o[f],o[f+1],c-f);for(let g=0;g<=i;g++){const d=g*2*Math.PI/i,p=u*(i+1)+g,v=h*(1+.075*Math.sin(d*9+c*.93)+.046*Math.sin(d*3-c)),x=L().fromBufferAttribute(r,p).sub(m).multiplyScalar(v).add(m);r.setXYZ(p,x.x,x.y,x.z)}}l.computeVertexNormals(),G(t,l,a)}function Rt(t,e,o,a,s,n,i){const l=[],r=[];for(let u=0;u<12;u++){const c=u*2.4,f=s*(.52+.57*i()),m=f*.105,h=Math.cos(c)*s*.86;for(let g=0;g<=5;g++){const d=g/5,p=l.length/3,v=e+h*d**1.5,x=o+f*d-.58*Math.abs(h)*d*d,P=a+Math.sin(c)*s*d*.58,M=m*Math.sin(.07+d*3.07);if(l.push(v-M,x,P,v,x+.45*M,P+.57*M,v+M,x,P),g)for(let w=p;w<p+2;w++)r.push(w-3,w-2,w,w,w-2,w+1)}}G(t,xt(l,r),n)}function va(t,e,o,a,s){Rt(t,e,o,a,.28,xn,s);for(let n=-1;n<=1;n++){const i=.3+.26*s(),l=n*.15;Te(t,L(e,o,a),L(e+l,o+i,a),.011,.005,Lt);for(let r=0;r<9;r++){const u=.047-.003*r,c=.53+r*.06;we(t,e+l*c+.026*Math.cos(r*2.7),o+c*i,a+.03*Math.sin(r*2.7),u,u*1.2,u,Gs,s)}}}function Vs(t,e){const o=.82+e()*.09;for(const s of[-1,1]){const n=s*.31,i=s<0?.22+e()*.11:.39+e()*.14,l=we(t,n,-1.48,-.18,.58,1.97,.62,Eo,e);l.rotation.set(-.06,e()*.65,.27*s),bt(l,e(),e(),i*.8,e())}const a=we(t,.04,o-.78,.17,.63,.87,.61,Eo,e);bt(a,e(),e(),.65,e()),a.rotation.set(-.08,.3,.23);for(let s=0;s<9;s++){const n=e()*.61-.41;we(t,n,o-.1+n*.41,.07+e()*.3,.17,.082,.24,vo,e)}Rt(t,-.17,o-.15,.16,.31,Lt,e)}const Jl=new We({color:new J(.46,2.7,2.25),side:Ee});function ec(t,e){Vs(t,e);const o=we(t,0,.7,-.16,.66,1.47,.67,Eo,e);bt(o,e(),e(),.31,e()),o.rotation.set(-.04,.18,.07);const a=we(t,.45,.45,-.07,.47,.92,.6,Eo,e);bt(a,e(),e(),.48,e()),a.rotation.set(.1,.32,-.19),Rt(t,.57,1.12,.14,.41,Lt,e);for(let s=0;s<8;s++){const n=e()*.6-.4;we(t,n,1.97+.13*n,.03+e()*.17,.21,.1,.26,vo,e)}Rt(t,-.19,1.96,.11,.25,Lt,e);for(const s of[.84,1.12]){const n=xt([-.25,0,0,0,.17,0,.25,0,0,.25,-.11,0,0,.05,0,-.25,-.11,0],[0,1,4,0,4,5,1,2,3,1,3,4]);G(t,n,Jl,0,s,.89)}}function qs(t,e){const o=.22+e()*.38;Vt(t,[L(1,10,0),L(1,5,0),L(o,3,0),L(-.12,1.54,0),L(.04,.7,0),L(.14,-.31,0)],[1.34,1,.55,.51,.45,.06]);for(const a of[-1,1]){Vt(t,[L(.04,1.48,.1),L(a*.36,.89,.21),L(a*.64,.48,.22),L(a*.58,-.02,.25),L(a*.3,-.4,.26)],[.32,.24,.136,.086,.012]),Vt(t,[L(.29,2.76,0),L(a*.72,3.25,0),L(a*1.24,3.94,.1),L(a*2.5,4.36,.08)],[.39,.3,.14,.018]);for(let s=0;s<4;s++){const n=a*(.4+e()*.48),i=1.01+.44*e(),l=new Ze([L(a*.22,i+.66,.33),L(n,i,.48),L(n+.08,i-.35,.46),L(n,i-.78,.44)]);G(t,new $e(l,18,.01,5,!1),xn);for(let r=1;r<=9;r++){const u=l.getPointAt(r/9);we(t,u.x+(r%2?.042:-.042),u.y-.044,u.z,.043,.099,.025,r%3?xn:Lt,e).rotation.set(.12,0,r%2?.65:-.65)}}for(let s=0;s<15;s++){const n=ro(t,a*(1.14+e()*.7),3.83+.085*s,1.22+1.17*e(),.52+e()*.47,.4+e()*.43,.16,"#b1df72");n.rotation.x=.21+e()*.49,n.position.x=a*(.3+e()*.56)}}for(let a=0;a<8;a++){const s=a*.72;we(t,.57*Math.cos(s),1.04+.32*e(),.47*Math.sin(s),.28,.17,.16,vo,e)}va(t,.23,1.21,.55,e)}function tc(t,e,o){for(const s of[0,o]){const n=new ie;qs(n,e),n.scale.set(s===0?1:-1,.92+.14*e(),1),n.position.x=s,t.add(n)}const a=s=>Math.sin(s/o*Math.PI);for(const s of[-1,1]){const n=[],i=[];for(let l=0;l<=12;l++){const r=o*l/12,u=Math.sin(r*2.9)*s;n.push(L(r,.14+.62*(1-a(r))**3+.105*u,.06+s*.21*Math.cos(r*2.9))),i.push(.27+.11*Math.cos(r*1.9+s)**2)}Vt(t,n,i,s===1?uo:fn)}for(let s=.43;s<o-.25;s+=.31+e()*.13){const n=.46+.53*(1-a(s))**3+.09*e();we(t,s,n,.12,.38,.15,.34,vo,e),e()<.22?va(t,s,n+.07,.23,e):Rt(t,s,n+.07,.2,.18+e()*.33,Lt,e);const i=e()-.5;Vt(t,[L(s,n,.22),L(s+i*.48,.18,.41),L(s+i*.76,-.04,.37),L(s+i,-.19-e()*.22,.29)],[.105,.091,.047,.006],uo)}}function oc(t,e){const o=new ie;t.add(o),o.rotation.set(-.035,-.61,.18),Vt(o,[L(0,0,-1.63),L(-.04,.012,-.65),L(.024,.01,.3),L(0,0,.62)],[.59,.56,.555,.51]);for(let a=0;a<23;a++){const s=a*2.399,n=Math.cos(s),i=Math.sin(s);Vt(o,[L(n*.55,i*.55,-1.61),L(n*.53-.05,i*.52,-.43),L(n*.51+.06,i*.51,.37),L(n*.48,i*.48,.61)],[.045,.07,.049,.026],a%4?uo:fn)}G(o,new fo(.53,48),fn,0,0,.623),G(o,new fo(.47,48),$l,0,0,.635);for(let a=0;a<7;a++){const s=G(o,new nt(.051+a*.059,.009,5,42),fn,.028,0,.642);s.scale.y=.87+e()*.19}Te(o,L(0,.39,0),L(-.24,.78,.02),.13,.069,uo);for(let a=0;a<9;a++)we(t,.11+e()*.64,.47,-.17,.23,.13,.29,vo,e);Rt(t,.26,.52,-.07,.21,Lt,e)}function nc(t,e,o){const a=new ie;for(let n=0;n<54;n++){const i=n*.48,l=o===0?.02+.158*Math.sin(i*1.78)+.09*Math.cos(i*2.6):o===1?-2.87:-3.38,r=.27+.4*e();we(a,i,l-.36,e()*.45,.45+r,.4+r*.64,.49,o===2?as:Eo,e),o===0?(we(a,i,l+.085,.42,r+.18,.18,.29,vo,e),n%4===0?va(a,i,l+.17,.48,e):Rt(a,i,l+.22,.39,.13+e()*.36,n%2?Lt:xn,e)):Rt(a,i,l+.08,.38,.34+e()*.55,o===1?Kl:as,e)}const s=t(a);if(!o)for(const n of s.children){const i=n.geometry.attributes.position;for(let l=0;l<i.count;l++)i.setY(l,Math.max(-.041,i.getY(l)))}return s}function ac(){const t=new ie;for(const o of[0,2.7])Te(t,L(o,-3.7,0),L(o,3.1,0),.047,.039,uo),G(t,new mo(.11),On,o,3.1,0).scale.y=1.55;const e=new Ze([L(0,3,0),L(1.35,2.74,0),L(2.7,3,0)]);G(t,new $e(e,24,.012,6,!1),On);for(let o=0;o<9;o++){const a=e.getPointAt(o/9),s=e.getPointAt((o+1)/9);G(t,xt([...a.toArray(),...s.toArray(),a.x+.13,a.y-.37,.05],[0,1,2]),o%2?Gs:On)}return t}function sc(t,e){const o=[],a=[],s=[];for(const[c,f]of[[-.24,.008],[-.17,.065],[-.07,.079],[.08,.052],[.185,.018],[.28,.085]]){const m=o.length/3;for(let h=0;h<10;h++){const g=h*.2*Math.PI,d=Math.sin(g);if(o.push(c,d*f,Math.cos(g)*f*(c>.2?.12:.6)),s.push(...new J(1524327).lerp(new J(7256490),.53-d*.46).toArray()),m){const p=m+h,v=m+(h+1)%10;a.push(p-10,v-10,p,v-10,v,p)}}}const n=xt(o,a);n.setAttribute("color",new ge(s,3));const i=new Be({vertexColors:!0,roughness:.33,metalness:.38,side:Ee}),l=new ht(n,i,7),r=new Et,u=Array.from({length:l.count},(c,f)=>[f*.38,e()*.43,e()*.37+.63]);return t.add(l),l.frustumCulled=!1,(c,f,m)=>{const h=m+5,g=m*.5+1-(c*.47+f*.57)%h;u.forEach(([d,p,v],x)=>{const P=f*2.2-x*.85;r.rotation.set(0,.41*Math.sin(5*P),.125*Math.cos(P)),r.scale.setScalar(v),r.position.set(g+d,-1.96+p+.105*Math.sin(P),-2.1-.11*x),r.updateMatrix(),l.setMatrixAt(x,r.matrix)}),l.instanceMatrix.needsUpdate=!0}}function ic(t,e){const o=ze(817),a=[];for(const[l,r,u]of[[0,.32,-4.5],[1,.65,-3],[2,1.18,2.8]]){const c=nc(e,o,l);for(let f=-1;f<=1;f++){const m=f?c.clone():c;t.add(m),m.position.z=u,a.push({group:m,offset:f*25.92,rate:r})}}const s=ga.map(({type:l,at:r,span:u=0})=>{const c=new ie;return u?tc(c,o,u*3.6):{root:qs,log:oc,rock:Vs,spire:ec}[l](c,o),{at:r,span:u,group:e(c)}}),n=e(ac());s.push({at:In,group:n});for(const{group:l}of s)t.add(l),l.position.z=-1.3;const i=sc(t,o);return(l,r,u,c,f)=>{i(l,f,c);for(const{group:m,offset:h,rate:g}of a)m.position.x=h-l*g%25.92;for(const{at:m,group:h,span:g=0}of s)h.position.x=r+m*u-l-(h===n?1.35:0),g&&(h.scale.x=u/3.6),h.visible=h.position.x<c/2+3&&h.position.x+g*u>-c/2-3,h.visible&&h!==n&&(h.position.y=.023*Math.sin(3.4*f+m))}}function rc(t){const e=Ns.length,o=new Ve(1.14,1.14),a=new Wi(new Float32Array(e),1);o.setAttribute("fade",a);const s=new Ce({transparent:!0,depthWrite:!1,blending:vt,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),n=new ht(o,s,e),i=new at;n.frustumCulled=!1,t.add(n);const l=new Map;return(r,u,c,f,m)=>{r.time||l.clear(),s.uniforms.time.value=u;let h=0;for(const g of r.pearls){const d=c+(g.at-r.time)*f;if(Math.abs(d)>m/2+.8)continue;g.taken&&!l.has(g)&&l.set(g,u);const p=g.taken?.001+(u-l.get(g))*3.2:0;p>=1||(a.setX(h,p),n.setMatrixAt(h++,i.makeTranslation(d,g.y/100+.038*Math.sin(4*u+g.at),1)))}a.needsUpdate=n.instanceMatrix.needsUpdate=!0,n.count=h}}function lc(t,e){const o=ze(209),a=224,s=new Ne,n=new ft(new Float32Array(a*3),3),i=new ft(new Float32Array(a),1);s.setAttribute("position",n),s.setAttribute("size",i);const l=new Ce({transparent:!0,depthWrite:!1,blending:vt,vertexShader:`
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
      }`}),r=new Ao(s,l);r.frustumCulled=!1,t.add(r);const u=Array.from({length:158},()=>[o(),o(),o()]);let c=[];return{reset(){c=[]},splash(f=0){if(!e)for(let m=0;m<24;m++)c.push({height:f,x:o()*1.54-.77,vx:4.6*(o()-.68),vy:f?o()*1.5-.6:.75+o()*2.9,age:0})},update(f,m,h,g,d,p,v,x){let P=0;function M(w,b,y,C){P!==a&&(n.setXYZ(P,w,b,y),i.setX(P++,C*x))}for(const[w,b,y]of u){const C=X.euclideanModulo(w-m*(.1+.45*y)/h,1),_=p?(b+.29*f)%1*6-1:b*6.5-2.92+.18*Math.sin(w*49+f*1.1);M((C-.5)*h,_,p?1:-2,(_>0?10:6)*(.38+y)*(.82+.24*Math.sin(5*f+50*y)))}if(d<.01)for(let w=0;w<18;w++){const b=(w/18+f*1.67)%1,y=d<-.2?d+.24+b*.85+.12*Math.sin(w*31):.025+.137*Math.sin(Math.PI*b)*Math.cos(w*2.43);M(g-.62-1.87*b,y,1,(1-b)*10)}for(const w of c)w.age+=v,M(g+w.x+w.age*w.vx,w.height+w.age*(w.vy-4.5*w.age),1,14*(1-w.age));c=c.filter(w=>w.age<.81),n.needsUpdate=i.needsUpdate=!0,s.setDrawRange(0,P)}}}function cc({environment:t,panorama:e,bake:o,rider:a,reduced:s}){const n=new ta,i=new ps(-7,7,4.4,-3.6,.1,42);i.position.z=8,n.environment=t,n.environmentIntensity=.78;const l=Ql(n,e,s),r=new dn(16765081,3.1),u=new dn(11987199,3.8);r.position.set(4,5,1),u.position.set(-2,3,-4),n.add(r,u,new vs(16768508,4506863,1.03));const c=ic(n,o),f=rc(n),m=lc(n,s);let h=0;function g(d,p,v,x,P,M,w){if(!(M>0&&Number.isFinite(M)))return;const b=Math.max(9,8*M),y=b/M;(b!==h||i.top!==y*.55)&&(h=b,i.left=-b/2,i.right=b/2,i.top=y*.55,i.bottom=-y*.45,i.updateProjectionMatrix());const C=-.265*b,_=X.clamp(b*.26,3.1,4.2),T=d.time*_;l.update(p,T,b,y,d.time),c(T,C,_,b,p),f(d,p,C,_,b);const A=d.height/100,k=v==="lost",I=v==="finish",D=s?0:.036*Math.sin(4.9*p);a.root.position.set(C,A+.087+D,.05),a.root.rotation.z=s?0:k?-.36*Math.min(1,x*3):A>0?-d.pitch:D*1.5;const B=k?1:A>0?Math.abs(d.pitch)*3.65:A<-.1?.68:0;a.pose(p,B,s||k||I?-1:d.boostAge),m.update(p,T,b,C,A,I,P,w/y/85)}return{draw:g,mount(){n.add(a.root)},reset:m.reset,splash:m.splash,compile(d,p){return xs(d,i,n,{outputTarget:p})},render(d){const[p,v]=d.passes,x=p.scene,P=p.camera,{strength:M,threshold:w}=v;p.scene=n,p.camera=i,v.strength=.48,v.threshold=.83,d.insertPass(l.water,1);try{d.render()}finally{d.removePass(l.water),p.scene=x,p.camera=P,v.strength=M,v.threshold=w}}}}const fc=new aa({color:13107189,roughness:.08,metalness:.55,clearcoat:1}),Os=new po(1,12,9);function hc(t,e,o,a,s,n,i,l,r=Os){const u=G(t,r,e,o,a,s);return u.scale.set(n,i,l),u}function uc(t){const a=L(0,1,0),s=new ie,n=new ie,i=[];s.name="Smush · river spider",s.rotation.y=-2.2,s.scale.setScalar(3.56);const{leg:l,stripe:r}=Ui(n,({hip:_,knee:T,ankle:A,tip:k})=>{const I=k.clone().applyAxisAngle(a,-2.2).multiplyScalar(3.0616),D=I.x/1.15,B=jt(D,1).z-.07*D*D,F=.91*Math.tanh(1.25*(I.z-.07*D*D)/B),N=jt(D,F).divideScalar(3.56).applyAxisAngle(a,2.2);A.copy(N).multiplyScalar(.88),A.y=N.y+.018,T.lerp(A,.11);const H=a.clone().cross(T).normalize();i.push({hip:_,knee:T,ankle:A,toe:N,hinge:H})}),u=t(n);s.add(u);function c(_,T){const A=new ht(_,T,8);return A.instanceMatrix.setUsage(Ni),s.add(A),A}const f=L(),m=new Et;function h([_,T]){const A=new He(T,_,1,12).translate(0,.5,0),k=c(A,l);return(I,D,B)=>{f.subVectors(B,D),m.scale.y=f.length(),m.position.copy(D),m.quaternion.setFromUnitVectors(a,f.normalize()),m.updateMatrix(),k.setMatrixAt(I,m.matrix),I===7&&(k.instanceMatrix.needsUpdate=!0)}}const g=h(Vo.upper),d=h(Vo.lower),p=h(Vo.foot),v=c(Os,r),x=new at,P=Vo.knee,M=L(),w=L(),b=L(),y=L();function C(_,T,A){u.position.y=.017+.003*Math.sin(4*_)-.021*T,u.rotation.x=.035*Math.sin(_*3)-.14*T;for(const[k,{hip:I,knee:D,ankle:B,toe:F,hinge:N}]of i.entries())M.copy(I).applyQuaternion(u.quaternion).add(u.position),w.copy(D),w.y+=.004+.003*Math.sin(4*_+k*1.5)-.019*T,w.x*=1+.08*T,b.copy(B),y.copy(F),A&&Gi(M,w,b,y,N,A),g(k,M,w),d(k,w,b),p(k,b,y),v.setMatrixAt(k,x.makeScale(P,P,P).setPosition(w));v.instanceMatrix.needsUpdate=!0}return{spider:s,pose:C}}function jt(t,e){const o=.79*Math.pow(Math.max(0,1-t*t),.8)*(1-.22*t),a=.15*t*t+.05*t**5+.1*e*e*(1-t*t);return L(1.15*t,a+.009*e*Math.sin(18*t),e*o+.07*t*t)}function pc(t){const e=new ie,o=[],a=[],s=[],n=new Be({color:12773233,roughness:.48}),i=new Be({vertexColors:!0,side:Ee,roughness:.61}),l=new J(1464103),r=new J(9030441);for(let f=0;f<=64;f++)for(let m=0;m<=24;m++){const h=f/32-1,g=m/12-1,d=f*25+m,p=jt(h,g);o.push(...p.toArray());const v=.25+.25*Math.abs(g)+.23*h*h+.18*Math.sin(19*h-4*Math.abs(g)),x=1-.79*Math.exp(-4*p.x**2-6*p.z**2);s.push(...l.clone().lerp(r,v).multiplyScalar(x).toArray()),f&&m&&a.push(d-26,d-25,d,d-26,d,d-1)}const u=xt(o,a);u.setAttribute("color",new ge(s,3)),G(e,u,i);function c(f,m){const h=new Ze(f);G(e,new $e(h,f.length*2,m,5,!1),n)}c([L(-1.38,.26,-.015),L(-1.24,.153,.02),...Array.from({length:17},(f,m)=>jt(m/8-1,0))],.018);for(const f of[-1,1]){c(Array.from({length:33},(m,h)=>jt(h/16-1,f)),.009);for(let m=0;m<9;m++){const h=-.9+.194*m;c(Array.from({length:7},(g,d)=>jt(h+.27*(1-h*.35)*(d/6)**1.4,f*d/6)),.005)}}for(const[f,m,h]of[[-.74,.34,.053],[-.66,.53,.026],[.56,.73,.04],[.63,.74,.019],[.76,-.64,.029]]){const g=jt(f,m);hc(e,fc,g.x,g.y+h*.52,g.z,h,h*.76,h)}return t(e)}function dc(t){const e=new ie,o=new ie,{spider:a,pose:s}=uc(t),n=.29;a.position.y=-n,o.add(a),e.add(pc(t),o),e.rotation.x=.335;function i(l,r,u=-1){const{u:c,tuck:f,angle:m}=ji(u);o.position.y=n+.44*4*c*(1-c),o.rotation.z=m;const h=Math.max(0,1-Math.abs(u-.7)/.12);s(l,Math.max(r,.91*h),f)}return i(0,0),{root:e,pose:i}}function mc({scene:t,camera:e,canvas:o,panorama:a,bake:s,ui:n,sound:i,getAudio:l,record:r,reduced:u}){const c=dc(s),f=new ie;t.add(f),f.add(c.root),f.rotation.y=.65,f.scale.setScalar(.41);const m={x:-5.49,y:.67,z:5.38,radius:2.45};function h(I){f.position.set(m.x,-.18+Math.sin(I*2)*.024,m.z+.048*Math.cos(I*1.2)),f.rotation.z=Math.sin(I*1.9)*.06,c.pose(I,0)}h(0);const g="<span><kbd>Space</kbd> or <kbd>Click</kbd> Jump<span> · Tap again in midair</span></span> <em></em> <span>Hold <kbd>S</kbd> to dive</span> <em></em> <span><kbd>R</kbd> Restart</span> <span><kbd>Esc</kbd> Leave</span>";let d,p,v,x,P,M,w,b;function y(){d??=cc({environment:t.environment,panorama:a,bake:s,rider:c,reduced:u}),d.mount()}function C(){c.root.position.set(0,0,0),c.root.rotation.z=0,f.add(c.root),h(0)}function _(I){y();try{d.draw(es(),0,"ready",0,0,e.aspect,o.height),d.render(I)}finally{C()}}function T(){y(),p??=Yl(l()),p?.stop(),v=es(),x="ready",P=M=b=0,w=!1,n.hint(g),n.caption("<small>Collect the fireflies</small>Double jump over tall rocks. Dive under roots."),d.reset(),k(0,new Set)}function A(I){if(I==="KeyR")return T();x==="run"&&["KeyW","Space","ArrowUp"].includes(I)&&v.leap()&&(d.splash(v.height/100),i.tone(415,1040,.042,.28,0,"triangle"))}function k(I,D){if(P+=I,M+=I,x==="ready"&&P>1.26&&(x="run",n.caption(),i.note(2)),x==="run"){w=D.has("KeyS")||D.has("ArrowDown");const B=v.height,F=v.bubbles,N=v.tick(I,w);for(v.bubbles<F&&p?.pop(v.bubbles);b<v.score;)i.note(2+b%3),b++;B===0&&v.height>0&&i.tone(260,650,.043,.29,0,"triangle"),B<0!=v.height<0?(d.splash(),v.height<0?p?.dive():p?.surface()):B>0&&v.height===0&&(d.splash(),i.tone(170,440,.055,.21),i.tone(550,830,.024,.13,.065)),N&&(P=0,x=N==="finish"?"finish":"lost",d.splash(),x==="finish"?(i.win(),r(b,v.pearls.length),n.caption("<small>"+b+" / "+v.pearls.length+" fireflies</small>"+(b===v.pearls.length?"A perfect run!":"Made it downstream!"))):(p?.surface(),i.miss(),N==="air"?n.caption("Out of air! Dive a little later."):N==="root"?n.caption(w?"Dive a little earlier.":"Hold <kbd>S</kbd> until the last root passes."):N==="spire"?n.caption("Tap <kbd>Space</kbd> again in midair to clear the tall rock."):n.caption("Jump just before the "+(N==="rock"?"rocks.":"log."))),n.hint(pa))}n.air(x==="run"?v.bubbles:null),n.badge("Leaf of Faith","✦ "+b+" / "+v.pearls.length,v.time/In),d.draw(v,M,x,P,I,e.aspect,o.height)}return{idle:h,prepare:_,start:T,key:A,update:k,spot:m,replay:T,replayLabel:()=>x==="lost"||x==="finish"?Dn:"Restart",compile(I,D){y();try{return d.compile(I,D)}finally{C()}},point(I,D,B){B&&((x==="finish"||x==="lost")&&P>.34?T():A("Space"))},render(I){d.render(I)},stop(){p?.stop(),C()}}}const ss="#100e21",gc={low:"#ffca70",level:"#79ffe1",high:"#ff8875"};function vc(t,e,o,a){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","ag-dart-guide"),s.setAttribute("aria-hidden","true"),s.style.display="none",s.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="arc">
        <path stroke="${ss}" stroke-width="7" stroke-opacity=".83"/>
        <path stroke="#fffbed" stroke-width="4"/>
      </g>
      <g class="timing" stroke-dashoffset="-4">
        <circle pathLength="100" stroke="${ss}" stroke-width="6.5"/>
        <circle pathLength="100" stroke="currentColor" stroke-width="3"/>
      </g>
    </g>`,t.prepend(s);const n=s.querySelector(".timing"),i=s.querySelector(".arc"),l=new at,r=new re;function u(c,f,m,h,g){const d=t.clientWidth,p=t.clientHeight,v=Math.max(.84,Math.min(1.36,Math.min(p,d*1.45)/680));l.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(e.matrixWorld);const x=()=>((1+r.x)*d*.5).toFixed(2),P=()=>((1-r.y)*p*.5).toFixed(2);s.style.display="block",r.copy(m).applyMatrix4(l),n.setAttribute("transform","translate("+x()+" "+P()+") scale("+v+")"),n.style.display=g?"":"none",i.style.opacity=g?"1":".72";const M=Ws(h);s.style.color=gc[M],n.setAttribute("stroke-dasharray",M==="level"?"none":"17 8");const w=23+(a?0:38*Math.abs(h-Ro));for(const y of n.children)y.setAttribute("r",w);let b="";for(let y=0;y<=24;y++)f.sample(r,m,c,y/36).applyMatrix4(l),b+=(y?"L":"M")+x()+" "+P();i.setAttribute("stroke-dasharray",".1 "+15*v);for(const y of i.children)y.setAttribute("d",b)}return{show:u,hide(){s.style.display="none"}}}const Do=2.46,Xs=.118,is=Xs+.002,no=-17.4,qt=-1.62,Co=2.65,rs=(t,e)=>t<-13.25&&t>-19.15&&Math.abs(e-qt)<2.18,xc=(t,e)=>Math.hypot(t-no+.56,e-qt+1.4)<.63||Math.abs(t-no-.05)<.37&&e>qt-1.97&&e<qt+1.47,hn=["#88ffe4","#ffae75","#ff90c4"],Xn="<span><kbd>Mouse</kbd> or <kbd>WASD</kbd> Aim</span> <em></em> <span>Hold <kbd>Click</kbd> or <kbd>Space</kbd> · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>",bc='<span><i class="ag-level"></i> Level power</span> <em></em> <span>Power cycles · Release to throw</span> <em></em> <span><kbd>Esc</kbd> Leave</span>';function Hs(t,e){const o=document.createElement("canvas");o.width=t,o.height=e;const a=new lo(o);return a.colorSpace=wt,a.anisotropy=8,{ctx:o.getContext("2d"),material:new We({map:a})}}function wc(){const{ctx:t,material:e}=Hs(1024,1024);t.translate(512,512),t.scale(1e3,1e3),t.fillStyle="#182839",t.fillRect(-.512,-.512,1.024,1.024);const o=[["#ff5642","#e23e35"],["#1f827c","#295c5e"],["#f7b369","#933e38"]],a=(i,l,r)=>{t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.strokeStyle=l,t.lineWidth=r,t.stroke()},s=Math.PI/10;for(let i=2;i>=0;i--){const l=ma[i].radius;for(let r=0;r<20;r++)t.rotate(s),t.beginPath(),t.moveTo(0,0),t.arc(0,0,l,-s/2,s/2),t.fillStyle=o[i][r%2],t.fill();a(l,"#1b1b28",.015),a(l,"#ffdb89",.004)}const n=ze(765);for(let i=0;i<18e3;i++){const l=Math.sqrt(n())*.486,r=n()*Math.PI*2;t.fillStyle=i%2?"#fff7be2d":"#32181740",t.fillRect(l*Math.cos(r),l*Math.sin(r),.0015,.0035)}for(let i=0;i<10;i++)t.rotate(2*s),t.fillStyle="#ffe4aa",t.fillRect(-.004,-.46,.008,.034),t.fillStyle="#202339",t.fillRect(-.004,-.245,.008,.029);return t.fillStyle="#172030",t.beginPath(),t.arc(0,0,.039,0,2*Math.PI),t.fill(),a(.039,"#ffe5a4",.005),e}function Mc(t,e,o,a,s,n){const i=Ps(174,4.2);i.position.set(1.4,-.17,-.56),t.add(i);const l=(h,g,d)=>{const p=new Ze(h),v=h.length*5,x=new $e(p,v,1,10,!1),P=x.attributes.position;for(let M=0;M<=v;M++){const w=M/v,b=p.getPointAt(w),y=X.lerp(g,d,w)*(1+.05*Math.sin(w*22));for(let C=M*11;C<(M+1)*11;C++){const _=L().fromBufferAttribute(P,C).lerp(b,1-y);P.setXYZ(C,_.x,_.y,_.z)}}return x.computeVertexNormals(),G(t,x,e),p},r=l([L(1.43,2.1,-.47),L(.79,2.47,-.24),L(.33,2.63,.03),L(-.05,2.65,.08),L(-.61,2.62,.09),L(-1.22,2.68,.06),L(-1.85,2.87,-.29)],.203,.032),u=l([L(-.69,2.63,.09),L(-1.12,2.8,.18),L(-1.95,2.76,.56)],.082,.021),c=ze(108);for(let h=0;h<24;h++){const g=(h%3?r:u).getPointAt(.69+.31*c()),d=ro(t,-.58-c()*2.7,0,.58+.75*c(),.25+.12*c(),.33+.48*c(),.11,"#b4eea6");d.position.copy(g),d.rotation.z=c()-.5}for(let h=0;h<10;h++)ro(t,h*.65,0,1.28,.37,.42,.09,"#abd694").position.set(1.4,2.93+c()*.12,-.5);for(let h=-2;h<=2;h++){const g=G(t,new nt(.138,.014,6,28),o,h*.026,2.65,.08);g.rotation.y=Math.PI/2,g.rotation.z=h*.028}Te(t,L(0,2.56,.08),L(0,Do,.08),.021,.021,o),G(t,new nt(.044,.012,8,24),s,0,Do,.08);const f=new Ze([L(-1.4,2.72,.07),L(-.71,2.43,.13),L(0,2.53,.22),L(.8,2.28,.09),L(1.47,2.44,-.2)]);G(t,new $e(f,42,.007,5,!1),O("#4e2527"));for(let h=1;h<17;h++){const g=f.getPointAt(h/17);n(g.x,g.y-.028,g.z,.023,.046,.024,e),G(t,new po(.026,10,8),a,g.x,g.y-.058,g.z).scale.y=1.38}const m=-1.24;Te(t,L(m,2.67,.06),L(m,1.86,.06),.008,.008,s);for(const h of[-.17,.17])n(m,1.62+h,.06,.238,.05,.238,e);n(m,1.62,.06,.157,.315,.157,a);for(const h of[-.082,.082])n(m+h,1.62,.146,.017,.32,.018,e);G(t,new na(.19,.128,4),s,m,1.88,.06).rotation.y=Math.PI/4}function yc(t,e){const o=["#ff8851","#ffe6a4"].map((i,l)=>{const r=G(t,new Ve(1,1,2,16),O(i),-1.24,2.29-l*.065,.08);return r.frustumCulled=!1,r.geometry}),a=ze(477),s=new mo(1),n=Array.from({length:e?7:23},(i,l)=>{const r=G(t,s,O(["#ffb259","#97d7a2","#ffd384"][l%3],!0));return r.scale.set(.014+a()*.018,.007+a()*.006,.003),r.castShadow=!1,r.receiveShadow=!1,{m:r,x:a()*6-3,phase:a()*7,speed:.32+a()*.48,z:-.27-a()*2.8}});return(i,l)=>{for(const[r,u]of o.entries()){const c=u.attributes.position;let f=0,m=0;for(let h=0;h<=16;h++){const g=h/16,d=1.61*rn(i-g*.32)+.24*g*Math.sin(8*g-8*i+r)+.1-r*.24,p=Math.sin(d),v=Math.cos(d);h&&(f+=p*(.034-r*.008),m-=v*(.034-r*.008));for(let x=0;x<3;x++){const P=(x-1)*(.034-r*.01),M=h===16&&x===1?.053:0;c.setXYZ(h*3+x,f+P*v-M*p,m+P*p+M*v,.016*Math.sin(g*9-i*5))}}c.needsUpdate=!0,u.computeVertexNormals()}for(const{m:r,x:u,phase:c,speed:f,z:m}of n){const h=(i*f+c)%3.6;r.position.set(u+1.65*(Ka(i)-Ka(i-h/f)),3.23-h+.11*Math.sin(c+i*4),m),r.rotation.set(c+2.2*i,Math.sin(i*2+c),c+2*i+.5*l)}}}function Sc(t,e){const o=new ie,a=O("#88472f"),s=O("#b67441"),n=O("#ecad54"),i=O("#ffd28a",!0).clone();i.color.setRGB(4.1,2.1,.67);const l=(d,p,v,x,P,M,w)=>G(o,new Oe(x,P,M,2,.014),w,d,p,v),r=O("#d7a969");Mc(o,a,r,i,n,l);const u=new ie;for(const d of[-1,1]){const p=L(d*.26,2.098,-.04);Te(u,L(0,Do,-.04),p,.014,.014,r),G(u,new nt(.032,.01,8,20),n,...p.toArray())}G(u,new He(.595,.61,.17,80),O("#252335"),0,1.56,-.092).rotation.x=Math.PI/2;for(const d of[.513,.578])G(u,new nt(d,.012,6,90),n,0,1.56,-.001);for(let d=0;d<20;d++){const p=Math.PI*d/10;G(u,new mo(.014),d%5?n:i,.548*Math.sin(p),1.56+.548*Math.cos(p),.004)}l(1.37,1.56,-.084,.89,1.15,.125,s);for(let d=0;d<4;d++)l(0,.085,2.35+d*.16,1.36,.15,.155,d%2?s:a);l(0,.162,2.39,1.32,.009,.029,i),t.add(e(o));const c=new ie,f=e(u);c.position.set(0,Do,Xs),f.position.y=-Do,t.add(c),c.add(f),G(f,new fo(.512,96),wc(),0,1.56,.002);const m=Hs(512,660);G(t,new Ve(.82,1.08),m.material,1.37,1.56,-.018);const h=new To("#ffaf51",3.8,4.8,1.7);return h.position.set(.28,2.09,.85),t.add(h),{draw:d=>{const p=m.ctx;p.fillStyle="#152738",p.fillRect(0,0,512,660),p.textAlign="center",p.font='bold 41px "Space Grotesk",sans-serif',p.fillStyle="#ffdf99",p.fillText("BLAME THE WIND",256,83,426),p.fillRect(43,112,426,4);for(const[v,{points:x}]of ma.entries()){const P=119+v*137;p.fillStyle=["#ff6850","#4eb6a5","#f4b669"][v],p.beginPath(),p.arc(P,189,46,0,7),p.fill(),p.fillStyle="#15192b",p.fillText(x,P,203)}p.font='bold 34px "IBM Plex Mono",monospace';for(let v=0;v<3;v++){const x=310+61*v;p.fillStyle=hn[v],p.fillText("0"+(v+1),92,x),p.fillStyle="#9d9daf",p.fillText("··········",246,x),p.fillStyle="#fff3d6",p.fillText(d[v]??"–",416,x)}p.fillStyle="#ffdf99",p.fillRect(43,476,426,4),p.font='bold 67px "Space Grotesk",sans-serif',p.fillText(d.reduce((v,x)=>v+x,0)+" pts",256,578),p.font='bold 27px "IBM Plex Mono",monospace',p.fillText("TARGET  60",256,625),m.material.map.needsUpdate=!0},pivot:c,disk:f}}function kc(t){const e=new ie,o=new Be({color:"#ffc681",metalness:.49,roughness:.31});Te(e,L(0,0,0),L(0,0,.26),.005,.011,o),Te(e,L(0,0,.044),L(0,0,.109),.016,.014,O("#1e213a")),Te(e,L(0,0,.06),L(0,0,.088),.017,.016,O(t,!0));const a=new Ot;a.moveTo(0,.15),a.lineTo(.033,.214),a.lineTo(.031,.247),a.lineTo(0,.264),a.closePath();const s=new pn(a);s.rotateX(Math.PI/2);for(let n=0;n<4;n++){const i=G(e,s,O(t,n%2===1));i.rotation.z=n*Math.PI/2}return e.visible=!1,e}function Pc({scene:t,camera:e,ui:o,height:a,sound:s,record:n,reduced:i,bake:l}){const r=new ie;t.add(r),r.position.set(no,a(no+Co,qt),qt),r.rotation.y=Math.PI/2;const{draw:u,pivot:c,disk:f}=Sc(r,l);u([]);const m=hn.map(kc);r.add(...m);const h=L(),g=vc(o.host,r,e,i),d=G(r,new Vi(.94,1,52),new We({transparent:!0,depthWrite:!1}));d.visible=!1;const p=new ht(new po(1,6,4),new We({transparent:!0,opacity:.8,depthWrite:!1,blending:vt}),12),v=new Et;p.visible=!1,p.frustumCulled=!1,r.add(p);const x=new be,P=L(),M=new gs,w=new sa(L(1,0,0),-no-is),b=L(),y=L(0,0,1),C=L(),_=yc(r,i);let T,A=0,k,I,D,B,F,N;const H=Y=>i?.72*Y:Y;function te(Y){c.rotation.z=(i?.115:.25)*rn(H(Y)-.25)}function oe(Y){te(Y);const he=H(Y),pe=rn(he);return _(he,pe),pe}function ne(){N=.17+.11*X.smoothstep(e.aspect,1.34,1.58),e.position.copy(r.localToWorld(L(N,1.62,Co))),e.rotation.set(0,Math.PI/2,0,"YXZ"),e.fov=Math.max(52,2*Math.atan(1.72/(Co*e.aspect))*180/Math.PI),e.updateProjectionMatrix(),e.updateMatrixWorld()}function le(){ne(),T=[],D=0,I=0,k="aim",B=null,u(T),x.set(-.24,.19),d.visible=!1,m.forEach(Y=>{r.add(Y),Y.visible=!1}),ve(),o.hint(Xn),o.caption("Time the swing · Score <b>60</b> in three throws"),o.badge("Blame the Wind","0 pts")}function ve(Y=rn(H(A))){x.x=X.clamp(x.x,-.82,.82),x.y=X.clamp(x.y,-.65,.67),h.set(x.x,1.56+x.y,is);const he=k==="charge"?Vl(I):0;Ge(he),b.copy(m[T.length].position),F=ql(he,Y),g.show(h,F,b,he,k==="charge"),o.throwMeter(he,Y)}function Ae(Y,he,pe,R){if(k!=="aim"&&k!=="charge")return;M.setFromCamera({x:Y,y:he},e);const U=M.ray.intersectPlane(w,L());U&&(r.worldToLocal(U),x.set(U.x,U.y-1.56),pe&&k==="aim"?ce(R):ve())}function Ge(Y){const he=m[T.length];he.visible=!0;const pe=1.8+.22*Y,R=Co-pe;he.position.set(N+R*(.37+.045*Y+.025*x.x),1.62-R*(.31-.018*x.y),pe),he.rotation.set(.18+.04*Y,.18-.15*x.x,.28+.52*Y)}function ce(Y){k==="aim"&&(k="charge",B=Y,I=0,o.caption(),o.hint(bc),ve())}function Ke(Y){if(k==="end"&&Y==="KeyR")return le();Y==="Space"&&ce(Y)}function Je(Y){k!=="charge"||Y!==void 0&&Y!==B||(B=null,k="aim",I=0,o.hint(Xn),ve())}function Ye(Y){k!=="charge"||Y!==B||(P.copy(h),k="flight",B=null,I=0,g.hide(),o.hint(Xn),p.material.color.set(hn[T.length]).multiplyScalar(2.4),s.tone(570,140,.024,.18,0,"triangle"))}function ke(Y){const he=Math.min(.31,Y);if(p.visible=!i&&Y>.13,!!p.visible){for(let pe=0;pe<p.count;pe++){const R=pe/p.count;F.sample(v.position,b,P,Y-.13-R*(he-.13)),v.scale.setScalar(.011*(1-R)*Math.min(1,(Y-.13)*6)),v.updateMatrix(),p.setMatrixAt(pe,v.matrix)}p.instanceMatrix.needsUpdate=!0}}function Qe(Y){p.visible=!1,te(A-(I-F.duration));const he=f.worldToLocal(r.localToWorld(Y.position.clone())),pe=he.y-1.56,R=Nl(he.x,pe);Math.hypot(he.x,pe)<=.602?(f.attach(Y),f.add(d),d.position.copy(he),d.position.z=.02):(Y.visible=!1,r.add(d),d.position.copy(Y.position)),te(A),T.push(R),D+=R,u(T),s.tone(218,54,.12,.18,0,"triangle"),R&&(s.tone(1180,262,.037,.071),s.note(R===50?6:R===25?4:2)),d.material.color.set(hn[T.length-1]),d.scale.setScalar(.035),d.material.opacity=1,d.visible=!0;const U=pe<-.46?"Short · Hold longer":pe>.46?"High · Release sooner":"Just outside!";o.caption(R===50?"Bullseye! <b>+50</b>":R?"<b>+"+R+"</b>":U),o.badge("Blame the Wind",D+" pts",Math.min(1,D/60)),k="hit",I=0}function Ue(Y,he){A+=Y,I+=Y,ne();const pe=oe(A);if(s.wind(pe),k==="aim"||k==="charge"){const R=(U,W,V,Q)=>Number(he.has(U)||he.has(W))-Number(he.has(V)||he.has(Q));x.x+=R("KeyD","ArrowRight","KeyA","ArrowLeft")*Y*.76,x.y+=R("KeyW","ArrowUp","KeyS","ArrowDown")*Y*.76,ve(pe),I>2.2&&o.caption()}else if(k==="flight"){const R=m[T.length],U=Math.min(1,I/F.duration);F.sample(R.position,b,P,U),F.sample(C,b,P,U-.01).sub(R.position).normalize(),R.quaternion.setFromUnitVectors(y,C),R.rotateZ(.8+U*2.4),U===1?Qe(R):ke(U)}else if(k==="hit"){if(d.scale.setScalar(.035+.27*I),d.material.opacity=Math.max(0,1-2.25*I),I<.78)return;if(d.visible=!1,I=0,T.length<3){k="aim",o.caption(),ve(pe);return}k="end",n(D),D>=60?s.win():s.miss(),o.caption("<small>"+D+" points</small>"+(D===150?"Three bullseyes!":D>=60?"Target reached!":"Give it another throw?")),o.hint(pa)}}return{start:le,point:Ae,key:Ke,update:Ue,release:Ye,cancel:Je,replay:le,replayLabel:()=>k==="end"?Dn:null,idle(Y){A=Y,oe(Y)},spot:{x:no+Co,y:r.position.y+1.13,z:qt,radius:1.65},stop(){g.hide(),p.visible=d.visible=!1,(k==="aim"||k==="charge"||k==="flight")&&(m[T.length].visible=!1),B=null}}}const Cc="/gs-not-so-tiny-game/assets/smush-meow-quick-D1wE7Ebz.mp3",Jo=[293.66,369.99,440,554.37,659.25,739.99,880];function Tc(t){let e,o,a;function s(l){const r=t();if(r?.state!=="running")return;if(!a){let x=function(P){const M=r.createBiquadFilter(),w=r.createGain();return M.type="bandpass",M.Q.value=P,w.gain.value=0,p.connect(M).connect(w).connect(v),{filter:M,gain:w}};const g=r.createBuffer(1,r.sampleRate*4,r.sampleRate),d=g.getChannelData(0);for(let P=0;P<d.length;P++)d[P]=Math.random()*2-1;const p=r.createBufferSource(),v=r.createStereoPanner();p.buffer=g,p.loop=!0,v.connect(r.destination),a={source:p,pan:v,rush:x(.82),leaves:x(1.16)},p.start()}const{rush:u,leaves:c,pan:f}=a,m=r.currentTime,h=Math.abs(l);f.pan.setTargetAtTime(.54*l,m,.12),u.filter.frequency.setTargetAtTime(195+365*h,m,.13),u.gain.gain.setTargetAtTime(.023+.125*h,m,.105),c.filter.frequency.setTargetAtTime(1500+1360*h,m,.09),c.gain.gain.setTargetAtTime(.002+.025*h*h,m,.075)}function n(l,r=l,u=.036,c=.3,f=0,m="sine"){const h=t();if(h?.state!=="running")return;const g=h.currentTime+f,d=h.createOscillator(),p=h.createGain();d.type=m,d.frequency.setValueAtTime(l,g),d.frequency.exponentialRampToValueAtTime(r,g+c*.68),p.gain.setValueAtTime(1e-4,g),p.gain.exponentialRampToValueAtTime(u,g+.009),p.gain.exponentialRampToValueAtTime(1e-4,g+c),d.connect(p).connect(h.destination),d.start(g),d.stop(g+c+.01)}function i(l=0){const r=Jo[l%Jo.length];n(r,r,.052,.57),n(2.003*r,r*2,.014,.31)}return{note:i,tone:n,wind:s,win(){[0,2,3,6].forEach((l,r)=>n(Jo[l],Jo[l],.04,.7,r*.085))},miss(){n(246,130,.044,.34,0,"triangle"),n(196,98,.04,.38,.1)},loadVoice(){const l=t();l&&!o&&fetch(Cc).then(r=>r.arrayBuffer()).then(r=>l.decodeAudioData(r)).then(r=>o=r).catch(()=>{})},meow(){const l=t();if(!l||!o)return i(5);e=l.createBufferSource(),e.buffer=o,e.connect(l.destination),e.start()},stop(){if(e?.stop(),e=null,!a)return;const{rush:l,leaves:r,source:u}=a,c=u.context.currentTime;for(const f of[l,r])f.gain.gain.setTargetAtTime(0,c,.035);u.stop(c+.18),a=null}}}function zc(t){const e=document.createElement("section");e.className="after-games",e.hidden=!0,e.innerHTML=`
    <div class="ag-badge" hidden><strong></strong><span></span><div><i></i></div></div>
    <div class="ag-air" role="meter" aria-label="Air" aria-valuemin="0" aria-valuemax="${vn}" hidden>
      Air ${'<i aria-hidden="true"></i>'.repeat(vn)}
    </div>
    <div class="ag-caption" aria-live="polite"></div>
    <div class="ag-throw" hidden>
      <label>Power <span><i></i><b></b></span></label>
      <label>Wind <span><i></i></span></label>
    </div>
    <div class="ag-hint" aria-live="polite"></div>`,t.after(e);const o=h=>e.querySelector(h);function a(h,g){h.lastContent!==g&&(h.innerHTML=g,h.lastContent=g)}const s=o(".ag-badge"),n=o("strong"),i=o("span"),l=o("i"),r=o(".ag-air"),u=r.querySelectorAll("i");u.forEach((h,g)=>h.style.setProperty("--delay",g*24+"ms"));const c=o(".ag-throw");c.style.setProperty("--level",Ro*100+"%"),c.style.setProperty("--band",ea*200+"%");const f=o(".ag-throw i"),m=o(".ag-throw label:last-child i");return{activity(h){const g=document.getElementById("pause-game");g.querySelector("kbd").hidden=!!h,g.title=h?"Pause":"Pause (Esc)",h?(e.dataset.game=h.id,g.removeAttribute("aria-keyshortcuts")):(delete e.dataset.game,g.setAttribute("aria-keyshortcuts","Escape"))},host:e,air(h){r.hidden=h==null,!(r.hidden||r.getAttribute("aria-valuenow")===String(h))&&(r.setAttribute("aria-valuenow",h),r.dataset.state=h<Ja?"low":h===Ja?"reserve":"full",u.forEach((g,d)=>g.classList.toggle("spent",d>=h)))},throwMeter(h,g){c.hidden=!1;const d=Ws(h);c.dataset.band!==d&&(c.dataset.band=d),f.style.transform="scaleX("+h+")",m.style.width=Math.abs(g)*45+"%",m.style.transform=g<0?"scaleX(-1)":""},trailLayout(){const h=e.clientWidth,g=e.clientHeight,d=h>=1080&&h>1.55*g;if(e.classList.toggle("trail-side",d),d)return{side:d,top:.022,bottom:.022};const p=Math.max(g-o(".ag-caption").offsetTop+8,150);return{side:d,top:Math.min(.19,(s.offsetTop+s.offsetHeight+5)/g),bottom:Math.min(.44,p/g)}},clearTrailLayout(){e.classList.remove("trail-side")},badge(h,g="",d=0){s.hidden=!h,a(n,h),a(i,g),l.parentElement.hidden=!d,l.style.transform="scaleX("+d+")"},hint(h=""){a(o(".ag-hint"),h)},caption(h=""){a(o(".ag-caption"),h)},reset(){r.hidden=c.hidden=!0,this.badge(""),this.caption(),this.hint()}}}function _c({scene:t,camera:e,crossing:o,canvas:a,panorama:s,maze:n,route:i,height:l,getAudio:r,reduced:u,place:c,bake:f,orient:m}){const h=zc(a),g=Tc(r),d={scene:t,camera:e,canvas:a,panorama:s,ui:h,sound:g,getAudio:r,maze:n,route:i,height:l,reduced:u,record:b,place:c,bake:f},p=[{...mc(d),id:"leaf",title:"Leaf of Faith",color:"#8fffe0",icon:"M3 21Q15 14 19 5M6 18C0 6 14 7 21 2C23 17 14 23 6 18Z M12 14L11 10M12 14L17 14"},{...Pc(d),id:"darts",title:"Blame the Wind",color:"#ffd184",icon:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L21 3M17 7V4l3-2v3h3l-3 3Z"},{...Zl(d),id:"maze",title:"Smush Says",color:"#c4b0ff",icon:"M3 6L8 8L12 6L16 8L21 6L20 18L12 22L4 18Z M6 12L10 14M14 14L18 12M11 17H13"}],v=Wl(t,e,p,u);let x=null,P,M,w=0;function b(_,T){x.best=Math.max(x.best??0,_),x.result=x.id==="maze"?"Smush found":"Best ✦ "+x.best+(T?" / "+T:" pts")}function y(_){!_||x||(x=_,P=void 0,v.hide(),document.pointerLockElement===a&&document.exitPointerLock(),a.focus({preventScroll:!0}),M=e.position.clone(),h.reset(),h.host.hidden=!1,h.activity(_),x.start())}function C(){return x?(e.position.copy(M),e.near=.055,e.fov=64,e.updateProjectionMatrix(),x.stop(),g.stop(),x=null,m(),h.reset(),h.activity(null),a.focus({preventScroll:!0}),!0):!1}return h.host.querySelector(".ag-hint").onclick=_=>{const T=_.target.closest("button")?.dataset.action;T==="replay"&&x?.replay?.(),T==="leave"&&C()},{compile(_,T){return Promise.all(p.map(A=>A.compile?.(_,T)))},prepare(_){const T=_.renderToScreen;_.renderToScreen=!1;try{for(const A of p)A.prepare?.(_)}finally{_.renderToScreen=T}},preview(_){y(p.find(T=>T.id===_))},get active(){return!!x},get activity(){return x&&{id:x.id,title:x.title,replayLabel:x.replayLabel()}},renderRiver(_){return x?.id!=="leaf"?!1:(x.render(_),!0)},leave:C,key(_){x?x.key(_):_==="KeyF"&&!o.active&&(o.board()?(P=void 0,h.hint(),v.hide()):y(Qa(p,e.position)))},point(_,T){const A=a.getBoundingClientRect();x?.point?.((_.clientX-A.left)*2/A.width-1,1-(_.clientY-A.top)*2/A.height,T,_.pointerId)},release(_){x?.release?.(_)},cancel(_){x?.cancel?.(_)},update(_,T){x.update(_,T)},explore(_){w+=_,h.host.hidden=!1;for(const I of p)I.idle(w);const T=Qa(p,e.position);v.update(w,T);const A=T||o.prompt();if(P===A)return;if(P=A,!P){h.hint();return}if(typeof P=="string"){h.hint("<kbd>F</kbd> "+P);return}const k=P.result?"<em></em><small>"+P.result+"</small>":"";h.hint("<kbd>F</kbd> Play "+P.title+k)}}}async function Ic(t,e,o,a,s){const n=ze(7027),i=new ta;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const l=yl(t,i,e);t.toneMappingExposure=1.05,i.environment=tr(t),i.environmentIntensity=.57,i.fog=new qi("#625884",.032),i.add(new vs("#b4caee","#665477",.85));const r=new dn("#ffdb9b",3.05);r.position.set(-16,12,-8),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.045,r.shadow.bias=-3e-4,i.add(r);const u=new dn("#86a8ef",.86);u.position.set(6,8,-13),i.add(u);const c=nr(i);function f(S,z=!1){S.updateMatrixWorld(!0);const E=new Map;S.traverse(q=>{if(!q.isMesh)return;const K=q.geometry.clone();q.material.map||K.deleteAttribute("uv"),K.applyMatrix4(q.matrixWorld),E.has(q.material)||E.set(q.material,[]),E.get(q.material).push(K)});const j=new ie;for(const[q,K]of E){if(!z||q.transparent||K.length<12||K.reduce((Z,ue)=>Z+ue.attributes.position.count,0)<12e3){G(j,$n(K),q);continue}const se=new Map;for(const Z of K){const ue=Z.attributes.position,xe=Math.floor(ue.getX(0)/8)+","+Math.floor(ue.getZ(0)/8);se.has(xe)||se.set(xe,[]),se.get(xe).push(Z)}for(const Z of se.values())G(j,$n(Z),q)}return j}const m=Ml();i.add(m);const{x:h,z:g,rx:d,rz:p,level:v}=Re,x=-11.55,P=-2.98,M=-8.1,w=-3.14;function b(S,z){const E=Math.hypot((S-(x+M)*.5)/4.65,(z-(P+w)*.5)/2.55);return 1-X.smoothstep(E,.7,1.18)}const y=S=>2.45+1.5*Math.cos((S+3)*.25),C=-5.3,_=y(C);function T(S,z){const E=pt(S,z),q=.1+(.095*Math.sin(S*.49+z*.15)+.075*Math.cos(z*.57))+.62*Math.exp(-((S-7)**2+(z+10)**2)/48),K=X.smoothstep(E,.64,1.19),se=X.smoothstep(z,5,14)*(1-X.smoothstep(E,1.12,4.5)),Z=gt(z),ue=X.smoothstep((S-Z.center)/Z.half*Math.sin(z*.52-.3),.12,.88),xe=-1.12+se*(.28+ue*.35);return X.lerp(xe,X.lerp(q+se*(.17+.1*Math.cos(z*.64+S*.72)),.38,b(S,z)),K)}const A=T(_,C),k=wr(_,A),I=S=>S<C?k.center(S):y(S);function D(S,z){const E=T(S,z),j=Wt.bankHeight(S,z,E);if(z>=C+.5)return j;const q=1-X.smoothstep(Math.abs(S-k.center(z)),k.width(z)+.32,k.width(z)+1.1),K=X.smoothstep(C+.5-z,0,1.08);if(z>k.exit){const se=X.lerp(.01,.085,X.smoothstep(k.entrance-z,0,3.5));return X.lerp(j,k.floor(z)-se,K*q)}return Math.min(j,k.terrace-.21)}function B(S,z){return z>=k.exit&&z<C-.2?Math.abs(S-k.center(z))<k.width(z)+.59:z<k.exit&&S>-13.8&&S<20.8}for(let S=0;S<453;S++)n();const F=new Ve(90,90,210,210);F.rotateX(-Math.PI/2);const N=F.attributes.position,H=[],te=new Float32Array(N.count),oe=new Float32Array(N.count),ne=new J,le=new J("#a99c88"),ve=new J("#70a99b"),Ae=new J;for(let S=0;S<N.count;S++){let z=N.getX(S),E=N.getZ(S);z+=(n()-.5)*.14,E+=(n()-.5)*.14;const j=pt(z,E);N.setXYZ(S,z,D(z,E),E);const q=.5+.5*Math.sin(z*.43+Math.sin(E*.62))*Math.cos(E*.53);Ae.set("#799448").lerp(new J("#abc45c"),q*.83),ne.copy(Ae);const K=Math.abs(z-I(E));if(ne.lerp(le,1-X.smoothstep(K,1.05,1.75)),te[S]=Math.max(b(z,E),Yo(z,E)*.76)*X.smoothstep(j,1.05,1.28),ne.lerp(le,te[S]*.86),E<C+.65&&K<2.3&&E>k.exit){const se=(1-X.smoothstep(K,1.55,2.3))*X.smoothstep(C+.65-E,0,1.4);te[S]=Math.max(te[S],se),ne.multiplyScalar(1-.55*se*X.smoothstep(k.entrance+.45-E,0,3.2))}oe[S]=X.smoothstep(E,2.8,6.5)*(1-X.smoothstep(j,1,1.3+.12*Math.sin(E*1.18+z*.75))),ne.lerp(ve,1-X.smoothstep(j,.91,1.23)),ne.multiplyScalar(.94+n()*.095),H.push(ne.r,ne.g,ne.b)}F.setAttribute("gravel",new ft(oe,1)),F.setAttribute("campWear",new ft(te,1)),F.setAttribute("color",new ge(H,3)),F.computeVertexNormals();const Ge=fa(new Be({vertexColors:!0,roughness:.97}),null,!0);for(const S of Al(F))G(i,S,Ge).castShadow=!1;await bo();const ce=new ie,Ke=[],Je=[],Ye=[],ke=S=>Ye.push(Yi(S));function Qe(S,z,E,j=n()*6,q=!0){const K=z<k.entrance-1&&z>k.exit-1.5&&Math.abs(S-k.center(z))<k.width(z)+Math.max(3.65,3.5*E),se=pt(S,z)>1.2&&Yo(S,z)<.08,ue=!(Math.abs(S+16.15)<1.72+3.1*E&&Math.abs(z+2)<1.8+3.1*E)&&!K&&!B(S,z)&&se&&!(Wt.clearRoad(S,z,1.3*E)||Wt.obscuresBend(S,z,E));Ke.push({x:S,z,s:E,rot:j,visible:ue,detailed:q}),ue&&Je.push({x:S,z,r:.4*E})}[[-15.85,3.48,.94],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.95,-6.75,.97],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(S=>Qe(...S));for(let S=0;S<370;S++){const z=n()*Math.PI*2,E=15+n()*28,j=Math.cos(z)*E,q=Math.sin(z)*E;Math.abs(j-y(q))>2.8&&!(q<-14&&j>1&&j<5.5)&&Qe(j,q,.43+n()*.9,n()*6,!1)}for(const[S,z,E,j,q]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:K,half:se}=gt(S);Qe(K+z*(se*1.3+E),S,j,q)}const Ue=new Et;for(let S=0;S<4;S++){const z=f(S===3?Ss():Ps(42+S)),E=Ke.filter(({visible:j,detailed:q},K)=>j&&(q?K%3===S:S===3));for(const j of z.children){const q=S!==3&&j.material.map?E.map(K=>[K]):[E];for(const K of q){const se=new ht(j.geometry,j.material,K.length);K.forEach(({x:Z,z:ue,s:xe,rot:rt},et)=>{Ue.position.set(Z,D(Z,ue)-.04,ue),Ue.rotation.set(0,rt,0),Ue.scale.setScalar(xe),Ue.updateMatrix(),se.setMatrixAt(et,Ue.matrix)}),se.castShadow=S!==3,se.receiveShadow=!0,i.add(se)}}}const Y=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function he(S,z,E,j=!0){E*=1-.91*b(S,z);const q=D(S,z),K=E*(.48+n()*.35),se=we(ce,S,q+.03,z,E,K,E*(.74+.26*n()),O(Y[Math.floor(n()*5)]),n);if(j&&bt(se,n(),n(),n(),n()),Math.hypot(S-x,z-P)<3.05||zo(dt,S,z,E+.3)||rs(S,z)||B(S,z)||Yo(S,z)>.08||z>4.25&&pt(S,z)<1.2||Wt.clearRoad(S,z,E)){ce.remove(se);return}E>.6&&Je.push({x:S,z,r:E*.66})}for(let S=0;S<54;S++){const z=S/54*Math.PI*2+n()*.055,E=.98+n()*.13,j=h+Math.cos(z)*d*E,q=g+Math.sin(z)*p*E;(q<2.9||j<-6)&&he(j,q,.25+n()*.48)}for(let S=0;S<170;S++){const z=n()*55-27,E=n()*55-27;pt(z,E)>1.23&&Math.abs(z-y(E))>2.2&&!(z>-8&&z<5&&E>-4&&E<12)&&he(z,E,.4+n()*2)}for(let S=0;S<200;S++){const z=h+(n()-.5)*d*2,E=g+(n()-.5)*p*2;if(pt(z,E)<.97){const j=.07+n()*.2;we(ce,z,D(z,E)+.025,E,j,j*.55,j*.82,O(S%3?"#6fa99a":"#a5a887"),n)}}const pe=F.getAttribute("color");for(let S=0;S<N.count;S++){const z=N.getX(S),E=N.getZ(S);if(Math.abs(z)>20||Math.abs(E)>20)continue;let j=1;for(const q of Je){const K=z-q.x,se=E-q.z,Z=q.r+.75;Math.abs(K)>Z||Math.abs(se)>Z||(j=Math.min(j,.53+.47*X.smoothstep(Math.hypot(K,se),q.r*.47,Z)))}pe.setXYZ(S,pe.getX(S)*j,pe.getY(S)*j,pe.getZ(S)*(.16+.84*j))}pe.needsUpdate=!0,await bo();const R=kr(i,k,!0,ke),U=Wt.build(i,D),W=Vr(i,k,e,f),V=Yr(i,k,W);await bo();const Q=vr();Q.position.set(_,A,C),ce.add(Q);for(const S of[-1,1])Je.push({x:_+S*2.06,z:C,r:.72});for(const S of[-1,1])for(let z=0;z<4;z++){const E=_+S*(2.55+z*.58),j=C-.26*z;he(E,j,.66+.26*Math.sin(z))}const{x:$,z:ae}=ot,de={home:Za(ce,ot,n),camp:Za(ce,dt,ze(551))},ee=br(),Ie=ee.getObjectByName("Canoe hull"),Le=ee.getObjectByName("Stowed paddle");ee.remove(Ie,Le);const Se=f(ee);Se.add(Ie,Le),i.add(Se);const Pe=_l(Se,de.home);i.add(Pe.rope);function fe(S,z,E,j=!1){E*=1-.91*b(S,z);const q=D(S,z);for(let K=0;K<7;K++){const se=K*2.4+n()*.28,Z=E*(.5+n()*.48),ue=Z*.16;if(zo(dt,S,z,.18)||rs(S,z)||B(S,z)||Wt.clearRoad(S,z,.18))continue;const xe=xt([0,0,0,-ue,Z*.36,Z*.29,0,Z*.5,Z*.34,ue,Z*.36,Z*.29,0,Z*.62,Z*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),rt=G(ce,xe,O(j?["#b54872","#db6281","#f895a3"][K%3]:["#487848","#77a444","#91b85a","#427b58"][K%4]),S,q,z);rt.rotation.y=se}}for(let S=0;S<1650;S++){const z=n()*41-20,E=n()*39-19;if(Yo(z,E)>.16||pt(z,E)<1.13||Math.abs(z-y(E))<1.35||Math.hypot(z-$,E-ae)<1.4)continue;const j=Math.sin(z*1.23)*Math.cos(E*.69)>.62&&n()>.5;fe(z,E,.15+n()*(j?.72:.68),j)}for(let S=0;S<280;S++){const z=n()*32-16,E=I(z)+(n()-.5)*3.3;if(pt(E,z)>1.18){const j=X.smoothstep(k.entrance-z,0,3.2),q=(.03+n()*.09)*(1-.55*j);we(ce,E,D(E,z)+.01,z,q,q*.34,q*.75,O(j>.6?"#7b716d":"#a3896a"),n)}}const ye=-4.4,Fe=-2.85;for(let S=0;S<3;S++)for(let z=-2;z<=2;z++){const E=ye+z*.64,j=Fe-S*.82,q=we(ce,E,.07+S*.28,j,.64,.58+.16*S,.84,O(Y[(z+2+S)%5]),n);bt(q,n(),n(),n(),n()),ke(q)}const _e=D(M,w);for(let S=0;S<12;S++){const z=S*Math.PI/6;we(ce,M+.49*Math.cos(z),_e+.1,w+.49*Math.sin(z),.18,.16,.15,O(Y[S%5]),n)}for(let S=0;S<3;S++){const z=S*Math.PI/3;Te(ce,L(M-.36*Math.cos(z),_e+.14,w-.36*Math.sin(z)),L(M+.36*Math.cos(z),_e+.17,w+.36*Math.sin(z)),.09,.095,O("#88472f"),8)}const je=D(x,P),qe=.54,Mt=je-.05,yt=Qi(x,P,qe),Ht=Or((S,z)=>D(x+S*Math.cos(qe)+z*Math.sin(qe),P-S*Math.sin(qe)+z*Math.cos(qe))-Mt);Ht.position.set(x,Mt,P),Ht.rotation.y=qe,ce.add(Ht),ke(we(ce,ye+.04,.19,Fe+.83,.27,.48,.5,O("#737982"),ze(49)));const Zt=Pl(ce,D);i.add(Zt),Tl(ce,D,I),Cl(ce,_,A,C),Ha(ce,-6.95,v,3.1),Ha(ce,-1.45,v,-.43);for(const S of[-1,1]){const z=new Ze([L(S*2.13,.09,.76),L(S*2.05,.35,.765),L(S*2.16,.55,.76),L(S*2.02,.73,.76),L(S*2.1,1.04,.76)]),E=G(ce,new $e(z,14,.013,5,!1),O(S<0?"#66f5d9":"#ffd764",!0),_,A,C);E.castShadow=!1}zl(ce,D,v,Re),bl(ce,D,v),await bo(),i.add(f(ce,!0));const Ln=Xr();Ln.group.position.set(M,_e+.13,w),i.add(Ln.group);function Fo(S,z,E,j,q,K){const se=document.createElement("canvas");se.width=se.height=64;const Z=se.getContext("2d"),ue=Z.createRadialGradient(32,32,0,32,32,32);ue.addColorStop(0,"rgba(255,255,255,.92)"),ue.addColorStop(.19,"rgba(255,255,255,.52)"),ue.addColorStop(.49,"rgba(255,255,255,.17)"),ue.addColorStop(1,"rgba(255,255,255,0)"),Z.fillStyle=ue,Z.fillRect(0,0,64,64);const xe=new ds(new ms({map:new lo(se),color:j,transparent:!0,opacity:K,depthWrite:!1,blending:vt}));return xe.position.set(S,z,E),xe.scale.setScalar(q),i.add(xe),xe}const xa=Fo(M,_e+.51,w,"#ff962a",2.3,.49),Wo=new To("#ff8d28",22,6);Wo.position.copy(xa.position),i.add(Wo);const ba=Fo(_,A+4.01,C+1.03,"#ffc557",1.2,.22);for(const S of[-1,1])Fo(_+2.06*S,A+1.62,C+.96,"#ffb736",1.22,.82);const Zs=[qo(i,L(-3.5,7.4,-.2),L(2.3,.03,1),.92,.073,"#ffda98"),qo(i,L(-3.9,7.2,-.8),L(1.55,.05,.45),.32,.043,"#fff0bf"),qo(i,L(-6.6,3.05,-3.92),L(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),qo(i,L(-6.2,2.82,-3.83),L(-4.63,.02,-2.49),.26,.035,"#c6f4df")],wa=new To("#ffac48",2.1,3.4);wa.position.copy(Ht.localToWorld(L(-.055,.34,.49))),i.add(wa);const Uo=new cs("#ffcc7a",55,21,.99,.82,1.7);Uo.position.set(-7.4,6.4,2.1),Uo.target.position.set(-5.2,2,-2.5),i.add(Uo,Uo.target);const Ys=Fo(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),Ma=Dl(ye,Fe,v);i.add(Ma.group);const ya=[];for(let S=0;S<1100;S++){const z=n()*Math.PI*2,E=.09+n()*.89,j=89;ya.push(Math.sin(z)*Math.sqrt(1-E*E)*j,E*j,Math.cos(z)*Math.sqrt(1-E*E)*j)}const Sa=new Ne;Sa.setAttribute("position",new ge(ya,3)),i.add(new Ao(Sa,new Oi({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const Yt=Sl(D,Wo.position),Rn=wl();i.add(Yt,Rn.mesh);const Qs=new ia().setFromObject(Yt),ka=new Xi,$s=new at,jo=86,Pa=new Float32Array(jo*3),Ca=new Float32Array(jo),Ta=new Float32Array(jo*3),Ks=[[-4.4,-2.1,1.07,.91,"#9af9db"],[M+.3,w+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let S=0;S<jo;S++){const[z,E,j,q,K]=Ks[S%4],se=n()*6.283,Z=Math.sqrt(n())*j,ue=z+Z*Math.cos(se),xe=E+Z*Math.sin(se);Pa.set([ue,Math.max(.05,D(ue,xe))+.23+n()*q,xe],S*3),new J(K).toArray(Ta,S*3),Ca[S]=n()*19}const No=new Ne;No.setAttribute("position",new ft(Pa,3)),No.setAttribute("phase",new ft(Ca,1)),No.setAttribute("tint",new ft(Ta,3));const En=new Ce({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:vt,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),za=new Ao(No,En);za.renderOrder=4,i.add(za);for(const S of[-1,1]){const z=new To("#ffb955",23,7);z.position.set(_+S*1.75,A+1.7,C+.6),i.add(z)}const Bn=new To("#ffc171",0,6);Bn.position.set(_,A+3.1,C+.35),i.add(Bn);const Fn=new ie;i.add(Fn);const Js=new We({color:new J(2.9,1.7,.43)});for(let S=0;S<22;S++){const z=new Me(new mo(.013+S%3*.004),Js);z.userData.phase=S*2.399,Fn.add(z)}function ei(S){const z=Math.hypot(e.position.x-_,e.position.z-C),E=1-X.smoothstep(z,1.5,8);Bn.intensity=2+E*29,ba.material.opacity=.18+E*.62,ba.scale.setScalar(.7+E*1.3),Fn.children.forEach((j,q)=>{const K=j.userData.phase,se=(S*.13+q/22)%1,Z=se*Math.PI;j.position.set(_+Math.cos(Z)*1.67,A+1.64+Math.sin(Z)*1.66+.04*Math.sin(K+S*2),C+.84+.13*Math.sin(S+K)),j.scale.setScalar((.09+E)*Math.sin(se*Math.PI))})}let st=0,Bt=0,De=2.5;function Qt(){e.rotation.set(Bt,st,0,"YXZ"),e.updateMatrixWorld()}const _a=(S,z)=>zo(ot,S,z)?ot:zo(dt,S,z)?dt:null,Da=(S,z)=>z<k.entrance&&(S>=oo.x||z<=k.exit);function Wn(S,z){if(Da(S,z))return z>k.exit?k.floor(z)+ha(k,S,z):k.terrace;const E=_a(S,z);return E?E.y+.06:D(S,z)}function Un(S,z){if(Da(S,z)){const E=Math.abs(S-k.center(z));return z>=k.exit?E<k.width(z)-.26&&(z>-14||Mr(k,S,z)>1.73):W.onFloor(S,z)&&!W.blocked(S,z)}return S<nn.west||S>nn.east||z>nn.south||z<oo.z||D(S,z)<v+.1&&!_a(S,z)||xc(S,z)||Wt.clearRoad(S,z,.18)||yt.contains(S,z)||Ye.some(E=>E(S,z))||Math.hypot(S-M,z-w)<.62?!1:!Je.some(E=>Math.hypot(S-E.x,z-E.z)<E.r+.19)}function Aa(S,z){const E=X.smootherstep(S,.3,2.28),j=X.smootherstep(S,.75,3.15),q=$-.09+.058*Math.sin(2*Math.PI*E)*Math.sin(Math.PI*E)-.11*E,K=5.23-1.47*E,se=.055*Math.sin(2*Math.PI*E)**2-.035*Math.sin(Math.PI*E);e.position.set(q,Wn(q,K)+1.68+se,K);const Z=L(-4.38-1.3*j,.42+.68*j,1.08-1.75*j).sub(e.position).normalize(),ue=Math.atan2(-Z.x,-Z.z),xe=Math.asin(Z.y),rt=X.smootherstep(S,.6,3.2);if(rt>=1)st=ue,Bt=xe;else{const et=L(M,_e+.52,w).sub(e.position).normalize(),Ia=Math.tan(X.degToRad(e.fov)/2),Ft=L((2*z.x-1)*Ia*e.aspect,(1-2*z.y)*Ia,-1).normalize(),jn=Math.asin(X.clamp(et.y/Math.hypot(Ft.y,Ft.z),-1,1))-Math.atan2(Ft.y,-Ft.z),La=Math.atan2(et.x,et.z)-Math.atan2(Ft.x,Ft.y*Math.sin(jn)+Ft.z*Math.cos(jn)),Ra=ue-La;st=La+rt*Math.atan2(Math.sin(Ra),Math.cos(Ra)),Bt=X.lerp(jn,xe,rt)}Qt()}const xo=er({boat:Se,paddle:Le,line:Pe,posts:de,camera:e,waterY:v,getAudio:a,reduced:s,look(S,z){st=S,Bt=z,Qt()}}),it=_c({scene:i,camera:e,crossing:xo,canvas:t.domElement,panorama:m.material.uniforms.panorama.value,maze:W,route:k,height:D,getAudio:a,reduced:s,bake:f,orient:Qt,place(S,z,E,j){e.position.set(S,Wn(S,z)+1.68,z),st=E,Bt=j}});function ti(S,z){it.active||xo.active||(st-=S,Bt=X.clamp(Bt-z,-1.32,1.32),Qt())}function oi(S,z){if(xo.active){o(!1,S);return}if(it.active){it.update(S,z),o(!1,S);return}const E=Number(z.has("KeyW"))-Number(z.has("KeyS")),j=Number(z.has("KeyD"))-Number(z.has("KeyA"));let q=!1;if(E||j){const K=Math.max(1,Math.ceil(S*3.25/.14)),se=S*3.25/(K*Math.hypot(E,j)),Z=e.position,ue=(-Math.sin(st)*E+Math.cos(st)*j)*se,xe=(-Math.cos(st)*E-Math.sin(st)*j)*se;for(let rt=0;rt<K;rt++){const et=yt.slide(Z.x+ue,Z.z+xe);et&&Un(et.x,et.z)?(Z.x=et.x,Z.z=et.z):(Un(Z.x+ue,Z.z)?Z.x+=ue:ue&&(q=V.blocked(Z.x+ue,Z.z,Z,De)||q),Un(Z.x,Z.z+xe)?Z.z+=xe:xe&&(q=V.blocked(Z.x,Z.z+xe,Z,De)||q))}Z.y=Wn(Z.x,Z.z)+1.68,Qt()}it.explore(S),o(q,S)}function ni(S,z,E=!1){const j=t.getPixelRatio(),q=E&&j>1?1/j:1;En.uniforms.pixelScale.value=j*z*q/800,l.setSize(S*q,z*q),j>1&&!E&&l.passes[1].setSize(S,z)}await bo(),await Promise.all([ar(),xs(t,e,i,{outputTarget:l.readBuffer,extras:W.reflections}),it.compile(t,l.readBuffer)]),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0;function Go(S){if(it.renderRiver(l))return;De+=S,V.update(De);const z=e.position.z>k.exit+3;(z||r.shadow.needsUpdate)&&xo.update(S,De),ka.setFromProjectionMatrix($s.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Yt.visible=Rn.mesh.visible=z&&ka.intersectsBox(Qs),Zt.visible=z||r.shadow.needsUpdate,Yt.visible&&(Yt.material.uniforms.worldToHull.value.copy(Se.matrixWorld).invert(),Rn.update(De)),Ma.time.value=De,Ln.time.value=De,Wo.intensity=18+1.8*Math.sin(De*5.5)+.7*Math.sin(De*9.7),Ys.material.opacity=.23+.04*Math.sin(De*1.4),xa.material.opacity=.39+.03*Math.sin(De*5),En.uniforms.clock.value=De,Yt.material.uniforms.clock.value=De,Ms.value=De,c(De);for(const q of Zs)q.uniforms.time.value=De;ei(De),R(De),W.update(De),U(De,z);const E=X.smoothstep(-e.position.z,16.8,21.6);m.material.uniforms.night.value=E,m.material.uniforms.clock.value=De;const j=l.passes[1];j.strength=X.lerp(.28,.52,E),j.threshold=X.lerp(1.24,.77,E),l.render()}function ai(){e.position.set(k.center(k.exit),k.terrace+1.68,k.exit),Qt(),Go(0),Aa(4.2),Go(0)}const si=Zi(t.getContext(),()=>{const S=l.renderToScreen;l.renderToScreen=!1;try{Go(0)}finally{l.renderToScreen=S}});return{resize:ni,frameArrival:Aa,turnView:ti,move:oi,render:Go,prepare:ai,games:it,playback:si,get inMotion(){return xo.active||it.active},prepareGames:()=>it.prepare(l),leaveGame:it.leave}}export{Ic as finaleWorld};
