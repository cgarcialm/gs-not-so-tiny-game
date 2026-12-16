import{V as le,f as O,ad as cn,a1 as es,ak as jn,c as Yn,d as be,j as Ht,S as Se,al as Qn,am as $s,C as io,an as ts,ao as Ks,ap as Js,G as ie,P as Ne,E as K,F as de,h as bt,aq as ei,i as Be,a6 as os,e as We,g as Le,R as Oe,k as Ye,ar as $n,as as Lo,T as $e,o as Qe,aa as qt,at as oo,r as je,a as Ie,a8 as gt,J as To,m as gn,ah as ti,au as Kn,M as Dt,b as ro,W as no,av as ao,aw as lo,q as ot,ax as Lt,l as _o,ay as ct,ab as fn,O as ns,az as oi,Y as as,w as co,aA as uo,aB as ni,y as ai,X as si,aC as ii,ag as ss,aD as ri,aE as li,aF as ci,aG as fi,aH as hi,aI as pi,aJ as ui,aK as di,aL as mi,aM as gi,aN as vi,aO as xi,aP as bi,aQ as wi,a4 as Mi,B as lt,aR as yi,aS as Ta,aT as Si,aU as ki,ac as Pi,aV as is,aW as rs,_ as Ci,$ as zi,aX as ls,z as hn,H as cs,p as fs,aY as Ti,a2 as _i,aZ as Di,a3 as Ai,t as ko,I as Ii,a_ as vo,a$ as Go,K as Li,b0 as Ri,b1 as Ei}from"./index-G5orZ0z9.js";import{n as Fi}from"./sky-DYyVJCst.js";const xo=Array.from({length:16},(t,e)=>[Math.cos(e*Math.PI/8),Math.sin(e*Math.PI/8)]);function Bi(t){t.updateMatrix();const e=t.geometry.attributes.position,n=new le,a=xo.map(()=>-1/0);for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s).applyMatrix4(t.matrix);for(let o=0;o<xo.length;o++){const[i,l]=xo[o];a[o]=Math.max(a[o],i*n.x+l*n.z)}}return(s,o)=>{for(let i=0;i<xo.length;i++){const[l,r]=xo[i];if(s*l+o*r>a[i]+.14)return!1}return!0}}function Wi(t,e,n){const a=Math.cos(n),s=Math.sin(n),o=(c,f)=>a*(c-t)-s*(f-e),i=(c,f)=>s*(c-t)+a*(f-e),l=1.14,r=1.1,p=.16;return{contains(c,f){const m=Math.max(0,Math.abs(o(c,f))-l),h=Math.max(0,Math.abs(i(c,f))-r);return m*m+h*h<p*p},slide(c,f){const m=o(c,f),h=i(c,f),g=m-O.clamp(m,-l,l),d=h-O.clamp(h,-r,r),u=Math.hypot(g,d);if(u>=p||!u)return null;const v=(p+.001)/u-1;return{x:c+(a*g+s*d)*v,z:f+(a*d-s*g)*v}}}}const tt={x:-1.28,z:5.38,y:.18,yaw:0,halfWidth:.83,steps:12},ut={x:-9.38,z:-.8,y:.29,yaw:.55-Math.PI,halfWidth:.6,steps:12},pn=.19;function Jt(t,e,n){const a=Math.cos(t.yaw),s=Math.sin(t.yaw);return{x:t.x+a*e-s*n,z:t.z-s*e-a*n}}function Po(t,e,n,a=0){const s=Math.cos(t.yaw),o=Math.sin(t.yaw),i=(e-t.x)*s-(n-t.z)*o,l=-(e-t.x)*o-(n-t.z)*s;return Math.abs(i)<=t.halfWidth+a&&l>=-.09-a&&l<=t.steps*pn+.09+a}function Rn(t){return{x:O.lerp(-3.04,-6.75,t),z:O.lerp(2.66,1.04,t)-.24*Math.sin(2*Math.PI*t),yaw:O.lerp(.35,.55,t)+.84*Math.sin(Math.PI*t)**2}}const{lerp:Ui,smootherstep:bo}=O,En=3.2,Fn=.88,Ni=t=>Math.atan2(Math.sin(t),Math.cos(t));function ji(t){if(!t)return;const e=t.createGain();e.connect(t.destination),e.gain.value=.09;const n=cn(t,new URL("/gs-not-so-tiny-game/assets/soft-wooden-creak-BcP5dd5V.flac",import.meta.url),e),a=cn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e);return{board(){n.play(.2,1.08)},dip(s){a.play(.14,s,{offset:.08,duration:.86})}}}function Gi({boat:t,paddle:e,line:n,posts:a,camera:s,waterY:o,getAudio:i,reduced:l,look:r}){const p=e.position.clone(),c=e.quaternion.clone(),f=new le,m=new le,h=new es,g=new le,d=new le;let u=!1,v=!1,x=0,C,M,y,w,b,S;function z(){return v||!Po(u?ut:tt,s.position.x,s.position.z,.12)?"":u?"Canoe back to the dock":"Canoe to the campsite"}function _(){if(!z())return!1;v=!0,x=0,g.copy(s.position),C=s.rotation.y,M=s.rotation.x;const P=Rn(u?1:0).yaw+(u?Math.PI:0);y=Ni(P-C),w=.93+.6*bo(Math.abs(y),.9,Math.PI),b=w+En+Fn;const I=u?tt:ut,D=Jt(I,0,1.62);return d.set(D.x,I.y+.06+1.68,D.z),S??=ji(i()),S?.board(),!0}function A(P,I){const D=x;v&&(x=l?b:Math.min(b,x+P));const E=v?O.clamp((x-w)/En,0,1):0,B=.5-.5*Math.cos(Math.PI*E),V=Rn(u?1-B:B),Z=4*Math.PI*E,ee=v&&!l?bo(x,.25,w)*(1-bo(x,b-Fn,b-.2)):0,te=l?0:.022*Math.sin(I*1.6);if(t.position.set(V.x,o-.16+te,V.z),t.rotation.set(0,V.yaw,l?0:.012*Math.cos(I*1.18)+.025*ee*Math.sin(Z),"YXZ"),v){const oe=u?-1:1,he=(1-Math.sin(Z))*.5;m.set(oe*.84,1.03+.39*he,oe*(-.3-.54*Math.cos(Z))),h.setFromEuler(new jn(1.05,u?Math.PI+.55:.55,.21,"YXZ")),e.position.lerpVectors(p,m,ee),e.position.y+=.23*Math.sin(Math.PI*ee),e.quaternion.copy(c).slerp(h,ee);for(const Ge of[w,w+En/2])!l&&D<Ge&&x>=Ge&&S?.dip(Ge===w?1.12:1.03);const ve=bo(x,0,w),Re=bo(x,b-Fn,b);f.set(t.position.x+oe*.74*Math.sin(V.yaw),o+1.22+te,t.position.z+oe*.74*Math.cos(V.yaw)),s.position.lerpVectors(g,f,ve).lerp(d,Re);const re=C+y*ve+V.yaw-Rn(u?1:0).yaw;r(re+.13*Re,Ui(M,-.24,ve)+.08*Re),x===b&&(u=!u,v=!1,x=0)}t.updateMatrixWorld(!0),n.rope.visible=!v,v||n.update(u?a.camp:a.home,u)}return{prompt:z,board:_,update:A,get active(){return v}}}function Vi(t){const e=new Yn,n=new be(new Ht(16,48,24),new Se({side:Qn,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(n);const a=new $s(t),s=a.fromScene(e,.02,.1,35);return a.dispose(),n.geometry.dispose(),n.material.dispose(),s.texture}function Oi(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(126,130,14,128,128,123);n.addColorStop(0,"#fffbeb"),n.addColorStop(.56,"#f3edde"),n.addColorStop(.86,"#747061"),n.addColorStop(1,"#000"),e.fillStyle=n,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[a,s,o]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(a,s),e.rotate(o),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const l=i/17;for(const r of[-1,1]){const p=r*(.28+.72*Math.sin(l*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*l+6,22*l*l+p*.55,Math.abs(p)*.76,3.4,r*.87,0,2*Math.PI),e.fill()}}e.restore()}return new io(t)}function qi(t){const e=Oi();function n(o,i,l,r,p){const c=new ts(o,i,22,p,.75,1.4);return c.position.set(...l),c.target.position.set(...r),c.map=e,t.add(c,c.target),c}const a=n("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),s=n("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return o=>{a.target.position.x=2.3+.2*Math.sin(.42*o),a.target.position.z=1+.09*Math.sin(.67*o+.5),s.target.position.x=-4.55+.09*Math.sin(.33*o+.8)}}const vn=new Js,Ro=new Ks(vn);let Jn=!1,hs=!1,Gn;vn.onStart=()=>{Jn=!0};vn.onError=()=>{hs=!0};vn.onLoad=()=>{Jn=!1,Gn?.(),Gn=void 0};function Xi(){return new Promise((t,e)=>{const n=()=>hs?e(new Error("A finale texture could not load")):t();Jn?Gn=n:n()})}const Hi="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",Zi="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",ps={value:0};function us(t,e,n){const a=Ro.load(t);a.colorSpace=bt,a.anisotropy=4;const s=new ei({map:a,color:e,alphaTest:.31,side:Be,vertexColors:n});return s.onBeforeCompile=o=>{o.uniforms.windTime=ps,o.vertexShader=`uniform float windTime;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},s}const Yi=us(Hi,"#eff4df",!0),Qi=us(Zi,"#859fb4",!1);function ds(){const t=new ie;for(let e=0;e<2;e++){const n=new Ne(6,9.6,1,3);n.translate(0,4.8,0),n.rotateY(e*Math.PI/2);const a=new be(n,Qi);t.add(a)}return t}function so(t,e,n,a,s,o,i,l){const r=new Ne(1,1,6,9),p=r.attributes.position,c=r.attributes.uv,f=[],m=new K("#305f62"),h=new K(l);for(let d=0;d<p.count;d++){const u=c.getX(d)*2-1,v=c.getY(d),x=u*s+Math.sin(v*Math.PI*.91)*i,C=a*(.25*Math.sin(Math.PI*v)-o*v+.24*v*v*v*v);p.setXYZ(d,x,C+(1-u*u)*a*.18*Math.sin(v*Math.PI)-u*u*s*.45,v*a);const M=m.clone().lerp(h,.24+.76*v);f.push(M.r,M.g,M.b)}r.setAttribute("color",new de(f,3)),r.computeVertexNormals();const g=new be(r,Yi);return g.position.set(.08*Math.sin(n*.62),n,.055*Math.cos(n*.91)),g.rotation.y=e,t.add(g),g}const $i="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",ms="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",ea=Ro.load(ms);ea.colorSpace=bt;ea.anisotropy=8;const ta=Ro.load($i);ta.colorSpace=bt;ta.anisotropy=4;const Ki=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),Ji=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),er=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),tr=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),or=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),nr=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function oa(t,e,n=!1,a=!1){const s=n?"ground":e==="#b67441"?"planks":tr.has(e)?"deck":or.has(e)?"streamStone":Ji.has(e)?"masonry":Ki.has(e)?"stone":er.has(e)?"wood":nr.has(e)?"moss":null;return s&&(s==="streamStone"&&(t.flatShading=!1),t.customProgramCacheKey=()=>a?s+"-local":s,t.onBeforeCompile=o=>{o.uniforms.tileAtlas={value:ta},o.uniforms.paintedSurface={value:ea},o.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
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
`+i)}),t}function Pe(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const Bn=new Map;function q(t,e=!1){const n=t+String(e);Bn.has(n)||Bn.set(n,e?new We({color:t,side:Be}):new Le({color:t,roughness:.87,flatShading:!0,side:Be}));const a=Bn.get(n);return!e&&!a.userData.painted&&(oa(a,t),a.userData.painted=!0),a}function j(t,e,n,a=0,s=0,o=0){const i=new be(e,n);return i.position.set(a,s,o),i.castShadow=!0,i.receiveShadow=!0,t.add(i),i}function vt(t,e){const n=new je;return n.setAttribute("position",new de(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function ke(t,e,n,a,s,o,i=8){const l=new le().subVectors(n,e),r=j(t,new Ye(s,a,l.length(),i),o);return r.position.copy(e).addScaledVector(l,.5),r.quaternion.setFromUnitVectors(new le(0,1,0),l.normalize()),r}const L=(t,e,n)=>new le(t,e,n);function xe(t,e,n,a,s,o,i,l,r){const p=j(t,new os(1,s>.36?1:0),l,e,n,a);return p.scale.set(s,o,i),p.rotation.set(.25*r(),r()*6,.25*r()),p}function xt(t,e,n,a,s){const o=[],i=[];for(const[h,g]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let d=0;d<8;d++){const u=(d+.5)*Math.PI/4,v=Math.cos(u),x=Math.sin(u),C=g*(1+.13*Math.sin(3*u+e*5)+.07*Math.cos(5*u+n*4));o.push(Math.sign(v)*Math.abs(v)**.69*C+s*h*.14,h+a*.33*v+.11*x+.068*Math.sin(u*3+e*8),Math.sign(x)*Math.abs(x)**.69*C)}for(let h=0;h<3;h++)for(let g=0;g<8;g++){const d=h*8+g,u=h*8+(g+1)%8;i.push(d,d+8,u,u,d+8,u+8)}for(let h=1;h<7;h++)i.push(24,24+h+1,24+h,0,h,h+1);const r=vt(o,i).toNonIndexed(),p=r.attributes.normal.clone();r.computeVertexNormals();const c=r.attributes.normal,f=new le,m=new le;for(let h=0;h<c.count;h++)m.fromBufferAttribute(c,h).lerp(f.fromBufferAttribute(p,h),.32).normalize(),c.setXYZ(h,m.x,m.y,m.z);t.geometry.dispose(),t.geometry=r}function gs(t=1,e=1.68){const n=new ie,a=Pe(t),s=q("#88472f"),o=8.5+a()+(e-1.68),i=(a()-.5)*.62,l=f=>L(i*f+.09*Math.sin(f*5),o*f,.13*Math.sin(f*3.8));for(let f=0;f<5;f++){const m=f/5,h=(f+1)/5;ke(n,l(m),l(h),.035+.4*(1-m)**1.25,.035+.4*(1-h)**1.25,s,12)}for(let f=0;f<7;f++){const m=f*.9+a()*.32,h=L(.43*Math.sin(m),.28,.43*Math.cos(m));ke(n,L(0,1.05,0),h,.23,.15,s),ke(n,h,L(.99*Math.sin(m),-.04,.99*Math.cos(m)),.15,.025,s)}const r=2.65+a()*.49,p=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let c=a()*6;for(let f=0;f<9;f++){const m=f/9,h=e+m*(o-e+.64),g=r*(1-m)**.78,d=f<6?8:6;c+=2.39;for(let u=0;u<d;u++){const v=c+u*2*Math.PI/d+a()*.3,x=g*(.78+a()*.37),C=h+a()*.37,M=.31+a()*.21;f<5&&ke(n,l(C/o),L(Math.sin(v)*x*.68,C-x*M*.48,Math.cos(v)*x*.68),.062,.018,s,7),so(n,v,C,x,x*.37,M,(a()-.5)*.34,p[(u+f)%4]);for(const y of[-1,1]){const w=.27+.08*a(),b=so(n,v+y*(.58+a()*.19),C+.08,x*.68,x*.22,M+.18,y*.1,p[(u+1)%4]);b.position.x+=Math.sin(v)*x*w,b.position.z+=Math.cos(v)*x*w,b.rotation.z=y*(.14+.1*a())}}}for(let f=0;f<8;f++){const m=so(n,f*Math.PI/4,o-.2,.71,.16,-.62,0,"#e5edae");m.position.x=i+.09*Math.sin(5),m.position.z=.13*Math.sin(3.8)}return n.name="Wind-shaped western cedar",n}function _a(t,e,n,a,s){const o=new qt;o.absarc(0,0,t,n,a,!1),o.lineTo(Math.cos(a)*e,Math.sin(a)*e),o.absarc(0,0,e,a,n,!0),o.closePath();const i=s>.1?.039:.002,l=new oo(o,{depth:s-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return l.translate(0,0,-s/2+i),l}function ar(){const t=new ie,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],n=1.65,a=1.72,s=2.41;for(const d of[-1,1])for(let u=0;u<4;u++){const v=j(t,new Oe(.77+(u===0?.23:0),.398,1.48+(u===0?.25:0),2,.036),q(e[(u+(d+1))%5]),d*2.06,.21+u*.413,0);v.rotation.y=.012*Math.sin(u+d)}for(let d=0;d<15;d++){const u=d*Math.PI/15,v=(d+1)*Math.PI/15,x=d===7;j(t,_a(a-(x?.1:0),s+(x?.18:0),u+.004,v-.004,1.5+(x?.21:0)),q(e[d*3%5]),0,n,0),j(t,_a(a-.02,a+.028,u+.007,v-.007,.05),q("#ffbd49",!0),0,n,.755)}const o=q("#766047"),i=q("#b49263"),l=q("#574f4a"),r=q("#bca286");function p(d,u,v){const x=d.clone().lerp(u,.5),C=L(-(u.y-d.y),u.x-d.x,0).normalize().multiplyScalar(v),M=x.clone().add(C),y=x.clone().sub(C);j(t,vt([...d,...M,...u],[0,1,2]),l),j(t,vt([...d,...y,...u],[0,2,1]),r)}for(const d of[2,4,6,8,10,12]){const u=(d+.5)*Math.PI/15,v=(x,C)=>L(x*Math.cos(u)-C*Math.sin(u),n+x*Math.sin(u)+C*Math.cos(u),.753);p(v(1.86,0),v(2.25,0),.012);for(let x=0;x<3;x++)for(const C of[-1,1]){const M=1.91+x*.094;p(v(M,0),v(M+.11,C*(.1-x*.018)),.017)}}const c=new Ye(.125,.102,.33,6,4,!0),f=c.attributes.position,m=[];for(let d=0;d<f.count;d++){const u=f.getY(d)/.33+.5,v=Math.max(0,1-Math.abs(u-.38)*1.85);m.push(1.05+v*1.6,.41+v*.95,.09+v*.37)}c.setAttribute("color",new de(m,3));const h=new We({vertexColors:!0,side:Be});for(const d of[-1,1]){const u=d*2.06;j(t,new Oe(.32,.11,.31,2,.019),o,u,1.36,.9),j(t,new Ye(.108,.075,.115,6),i,u,1.418,.93),j(t,c,h,u,1.62,.93);for(const[v,x,C,M]of[[1.46,.128,.036,o],[1.785,.153,.038,i],[1.815,.177,.025,o]])j(t,new Ye(x,x*.95,C,6),M,u,v,.93);j(t,new $n(.188,.15,6),o,u,1.896,.93),j(t,new Ht(.027,8,5),i,u,1.987,.93);for(let v=0;v<6;v++){const x=v*Math.PI/3;ke(t,L(u+.103*Math.sin(x),1.46,.93+.103*Math.cos(x)),L(u+.128*Math.sin(x),1.78,.93+.128*Math.cos(x)),.009,.008,o,5)}}const g=Pe(43);for(let d=0;d<37;d++){const u=.16+g()*2.82,v=s+.045;xe(t,v*Math.cos(u),n+v*Math.sin(u),g()*1.3-.65,.26+g()*.19,.11,.3,q(d%2?"#6f9748":"#90ad51"),g)}return t.name="Lantern arch",t}function sr(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],n=e.length,a=41*n,s=[],o=[],i=(c,f,m=!1)=>c*n+f+(m?a:0),l=(c,f,m,h)=>o.push(c,f,m,c,m,h);for(const c of[!1,!0])for(let f=0;f<=40;f++){const m=f/40,h=Math.sin(Math.PI*m)**.72,g=.032+.54*h,d=.42*(1-h);for(const[u,v]of e)s.push(u*g*(c?.93:1),d+v*(c?.54:.58)+(c?.048:0),(m-.5)*(c?4.09:4.15))}const r=new je;for(const c of[!1,!0]){const f=o.length;for(let m=0;m<40;m++)for(let h=0;h<n-1;h++){const g=i(m,h,c),d=g+1,u=d+n,v=g+n;c?l(g,v,u,d):l(g,d,u,v)}for(const m of[0,40]){const h=i(m,0,c);for(let g=1;g<n-1;g++)m===0!==c?o.push(h,h+g+1,h+g):o.push(h,h+g,h+g+1)}r.addGroup(f,o.length-f,c?1:0)}const p=o.length;for(let c=0;c<40;c++)for(const f of[0,n-1]){const m=i(c,f),h=m+n;f===0?l(m,h,h+a,m+a):l(h,m,m+a,h+a)}for(const c of[0,40]){const f=i(c,0),m=f+n-1;c===0?l(f,f+a,m+a,m):l(f,m,m+a,f+a)}return r.addGroup(p,o.length-p,2),r.setAttribute("position",new de(s,3)),r.setIndex(o),r.computeVertexNormals(),r}function ir(){const t=new ie,e=40,n=new Lo({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),a=sr();j(t,a,[n,q("#b67441"),q("#d69855")]).name="Canoe hull";const s=(c,f)=>{const m=Math.sin(Math.PI*f/e)**.72;return L(c*(.032+.54*m),.594+.42*(1-m),(f/e-.5)*4.15)},o=[];for(let c=0;c<=e;c++)o.push(s(1,c));for(let c=e;c>=0;c--)o.push(s(-1,c));j(t,new $e(new Qe(o,!0),150,.033,8,!0),q("#d69855"));const i=o.map(c=>L(c.x*.983,c.y-.102,c.z));j(t,new $e(new Qe(i,!0),150,.012,6,!0),q("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)j(t,new Oe(.88,.048,.066,2,.011),q("#e6ae69"),0,.5,c+f*.078-.08);const l=new ie;l.name="Stowed paddle",l.position.set(-.025,.532,0),l.rotation.set(-.012,.12,0,"YXZ"),t.add(l),ke(l,L(0,.03,-1.17),L(0,0,.65),.023,.032,q("#d29b57"));const r=new qt;r.moveTo(-.029,.55),r.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),r.quadraticCurveTo(-.15,1.27,0,1.31),r.quadraticCurveTo(.15,1.27,.134,1.06),r.bezierCurveTo(.14,.8,.06,.69,.029,.55),r.closePath();const p=new oo(r,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});p.rotateX(Math.PI/2),j(l,p,q("#b77642")),ke(l,L(-.062,.03,-1.17),L(.062,.03,-1.17),.026,.026,q("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const m of[-1,1])ke(t,L(0,.078,c),L(m*f,.47,c),.032,.032,q("#945432"),6)}return t.name="Red lake canoe",t}const{clamp:xn,lerp:et,smoothstep:Ct}=O,bn=Ro.load(ms);bn.colorSpace=bt;bn.anisotropy=8;function rr(t,e){const o=p=>xn((-5.85-p)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:p=>{const c=o(p);return t+3.12*Math.sin(Math.PI*c)*Ct(c,0,.14)*Ct(1-c,0,.14)+.48*Ct(c,0,1)},floor:p=>et(e,.76,Ct(o(p),0,1)),width:p=>1.7+.2*Math.sin(o(p)*Math.PI)+.13*Math.cos(o(p)*Math.PI*2)}}function Da(t,e,n,a=!1,s=!1){return new Se({side:Be,vertexColors:!0,transparent:a,uniforms:{slate:{value:bn},lamps:{value:t},clock:{value:0},exitPoint:{value:L(e,2.17,n)}},vertexShader:`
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
      }`})}const zt=3.2/(3.2+8.4);function wn(t,e){return Ct(-t,9.9,16.1)*Ct(t,e,e+1.85)}function na(t,e,n){const a=t.width(n),s=a*(1-zt),o=xn((Math.abs(e-t.center(n))-a*zt)/s,0,1);return wn(n,t.exit)*s*(1-Math.sqrt(1-o*o))}function lr(t,e,n){const a=t.width(n),s=(e-t.center(n))/a,o=.016+a*(1-zt)*wn(n,t.exit);return o+(3.12-o)*Math.sqrt(Math.max(0,1-s*s))-na(t,e,n)}function vs(t){const e=Math.PI*xn((t-.2)/.6,0,1);return new Ie(1.72*Math.cos(e),t<.2||t>.8?et(-.1,1.65,Math.min(t,1-t)/.2):1.65+1.72*Math.sin(e))}function Aa(t,e,n=!1,a=!1){const{entrance:s,exit:o,center:i,width:l,floor:r}=t,p=n?a?56:18:30,c=74,f=[],m=[],h=[],g=[],d=c+(n&&a?6:0);for(let x=0;x<=d;x++){const C=Math.min(1,x/c),M=et(s,o,C)-Math.max(0,x-c)*.22;for(let y=0;y<=p;y++){const w=y/p,b=w*Math.PI,S=a?Ct(-M,10.7,16.1):0,z=(1-S)*(.095*Math.sin(y*8.3+x*3.1+Math.sin(x*4.6-y*.21))+.067*Math.cos(y*2.2-x*.73+Math.sin(y*1.6+x*.47))),_=l(M);if(n){const P=Math.abs(2*w-1),I=P<.25?zt*P/.25:zt+(1-zt)*Math.sin((P-.25)/.75*Math.PI/2),D=et((w*2-1)*(_+.22),Math.sign(2*w-1)*_*I,S),E=i(M)+D,V=.016+(.012*Math.sin(E*6.1+M*4.1)*Math.sin(M*8.4)-.018*Math.cos((w-.5)*6.3))*(1-S)+(a?na(t,E,M):0);f.push(E,r(M)+V,M),g.push(D/_,V)}else{const P=et(Math.sign(Math.cos(b))*Math.abs(Math.cos(b))**.72,Math.cos(b),S),I=z*(.68+.32*Math.sin(b)),D=-.08+(3.17+z*.65+.08*Math.sin(C*12))*Math.sin(b)**.71,E=.016+_*(1-zt)*wn(M,o),V=et(D,(3.12-.016)*Math.sin(b)+.016,S)+(a?(E-.016)*(1-Math.sin(b)):0),Z=Ct(s-M,.12,2.6),ee=vs(w);f.push(i(M)+et(ee.x,P*(_+I),Z),r(M)+et(ee.y,V,Z),M+.078*Math.sin(y*4.4+x*.31)*Math.sin(C*Math.PI)*(1-S)*Z),g.push(P,V)}const A=.76+.19*Math.sin(x*.93+y*.78)+.043*Math.cos(y*13+x*18);if(h.push(A*(n?.27:.37),A*(n?.25:.35),A*(n?.32:.42)),x<d&&y<p){const P=x*(p+1)+y,I=P+p+1;m.push(P,P+1,I,P+1,I+1,I)}}}const u=new je;u.setIndex(m),u.setAttribute("position",new de(f,3)),u.setAttribute("color",new de(h,3)),u.setAttribute("sectionCoords",new de(g,2)),u.computeVertexNormals();const v=u.toNonIndexed();if(u.dispose(),!n){const x=v.attributes.normal.clone(),C=L(0,0,0),M=L(0,0,0);v.computeVertexNormals();const y=v.attributes.normal;for(let w=0;w<y.count;w++)C.fromBufferAttribute(y,w),M.fromBufferAttribute(x,w),C.lerp(M,.33).normalize(),y.setXYZ(w,C.x,C.y,C.z)}return new be(v,e)}function cr(){const t=new Le({color:"#7d8191",flatShading:!0,roughness:.86});return t.onBeforeCompile=e=>{e.uniforms.slateMap={value:bn},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},t}function Ia(t,e,n,a){const s=e?t.entrance:t.exit,o=e?1:-1,i=[],l=[],r=40;for(let f=0;f<5;f++)for(let m=0;m<=r;m++){const h=m/r,g=h*Math.PI,d=e?vs(h):new Ie(t.width(s)*Math.cos(g),.016+3.104*Math.sin(g));!e&&!n&&(d.x=t.width(s)*Math.sign(Math.cos(g))*Math.abs(Math.cos(g))**.72,d.y=-.08+3.17*Math.sin(g)**.71);const u=new Ie(d.x,Math.max(0,d.y-(e?1.65:0))).normalize(),v=.48*Math.sin(7*g+.35)+.25*Math.sin(13*g+.8),x=[e?.22:n?.115:0,.69,1.78,3.45,3.9][f],C=[0,.055,.26,.48,.5][f]*v,M=d.x+u.x*(x+C)*(f>1?1.34:1),y=d.y+u.y*(x+C)-(1-Math.sin(g))**8*(f?.75:.2),w=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?C:0);if(i.push(t.center(s)+M,t.floor(s)+y,s+o*w),f&&m){const b=f*(r+1)+m,S=b-r-1;e?l.push(S-1,b-1,S,S,b-1,b):l.push(S-1,S,b-1,S,b,b-1)}}const p=new je;p.setAttribute("position",new de(i,3)),p.setIndex(l),p.computeVertexNormals();const c=new be(p,a);return c.receiveShadow=!0,c.castShadow=!0,c}function La(t){t.updateMatrixWorld(!0);const e=new Map;t.traverse(a=>{if(!a.isMesh)return;const s=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();s.applyMatrix4(a.matrixWorld),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(s)});const n=new ie;for(const[a,s]of e){const o=gn(s);o&&j(n,o,a),s.forEach(i=>i.dispose())}return n}function fr(t){const e=Pe(407),n=[],a=[];for(let l=0;l<93;l++){const r=et(t.entrance-.85,t.exit+1.5,e());n.push(t.center(r)+(e()-.5)*2.4,t.floor(r)+.18+e()*2.2,r),a.push(e()*15)}const s=new je;s.setAttribute("position",new de(n,3)),s.setAttribute("phase",new de(a,1));const o={value:0},i=new Se({transparent:!0,depthWrite:!1,blending:gt,uniforms:{clock:o},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new To(s,i),clock:o}}function hr(t,e,n=!1,a){const{entrance:s,exit:o,center:i,floor:l,width:r}=e,p=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((w,b)=>L(i(w)+(b%2?1:-1)*(r(w)-.31),l(w)+1.68,w)),c=Da(p,i(o),o,!1,n),f=Da(p,i(o),o,!0,n),m=Aa(e,f,!0,n);m.renderOrder=-1,t.add(Aa(e,c,!1,n),m);const h=new ie,g=Pe(813),d=cr();t.add(Ia(e,!0,n,d),Ia(e,!1,n,d));function u(w,b,S,z,_,A){const P=xe(h,w,b,S,z,_,A,d,g);return xt(P,g(),g(),g(),g()),S>s-1&&b-_<l(s)+1.7&&a?.(P),P}for(const w of[s,o]){const b=w===s,S=w+(b?-.22:.15),z=l(w),_=i(w);for(const A of[-1,1])for(let P=0;P<4;P++){const I=_+A*(4.31+P*1.46),D=et(4.8,2.7,P/3);u(I,z+D*.47,S+(b?-.58:.63),1.16+P*.28,D*.59,1.45+P*.28),u(I+.26*A,z+.43,S+(b?.42:-.48),1.17,.69,1.4)}for(let A=0;A<5;A++){const P=A-2,I=_+P*1.53;u(I,z+5.15+(.8-.17*Math.abs(P)),S+(b?-1:1),1.05,1.2+.18*(2-Math.abs(P)),1.63),b&&u(I+.23,z+5.53+(.35-.3*Math.abs(P)),S-1.1,1.18,1.22,1.66)}}for(let w=0;w<21;w++){const b=et(s-1.7,o+1.4,w/20),S=i(b);u(S,l(b)+5,b,2.6,1.01,1.27);for(const z of[-1,1])u(S+z*4.55,l(b)+1.88,b,1.25,2.33,1.41)}const v=new ie,x=q("#43383b"),C=new We({color:new K(5.8,2.35,.51)}),M=new We({color:"#674136"});if(p.forEach(w=>{if(n&&w.z<-13.5)return;const b=Math.sign(w.x-i(w.z));j(v,new Oe(.09,.54,.3,1,.028),M,w.x+b*.2,w.y,w.z),j(v,new Ye(.081,.074,.23,9),C,w.x,w.y,w.z);for(const S of[-1,1])j(v,new Ye(.1,.1,.047,9),x,w.x,w.y+S*.13,w.z);for(const S of[0,2.094,4.188]){const z=w.x+.077*Math.cos(S),_=w.z+.077*Math.sin(S);ke(v,L(z,w.y-.13,_),L(z,w.y+.13,_),.009,.009,x,5)}}),n){const w=(z,_)=>new Ie((r(o)+_)*Math.cos(z),-.06+(3.1+_)*Math.sin(z)),b=["#888577","#aaa390","#99978c","#b6aa95"].map(z=>q(z));for(let z=0;z<21;z++){const _=z*Math.PI/21+.005,A=(z+1)*Math.PI/21-.005,P=z===10?.34:.24,I=new qt([w(_,0),w(A,0),w(A,P),w(_,P)]),D=new oo(I,{depth:z===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});j(v,D,b[z%4],i(o),l(o),o-.11)}const S=new We({color:new K(4.8,2.37,.65)});for(let z=-15.5;z>o+.3;z-=2.15)for(const _ of[-1,1]){const A=.016+r(z)*(1-zt)*wn(z,o),P=Math.asin(xn((1.55-A)/(3.12-A),0,1)),I=i(z)+_*(r(z)*Math.cos(P)-.07),D=l(z)+1.55,E=Math.atan2(i(z+.05)-i(z-.05),.1),B=j(v,new Oe(.13,.19,.79,2,.035),x,I,D,z),V=j(v,new Oe(.06,.105,.64,2,.021),S,I-_*.073*Math.cos(E),D,z+_*.073*Math.sin(E));B.rotation.y=V.rotation.y=E}}const y=fr(e);return t.add(La(h),La(v),y.cloud),w=>{c.uniforms.clock.value=w,f.uniforms.clock.value=w,y.clock.value=w}}const pr=["111111","011010","101101","110011","011010","101101","111111"],ur=["1010101","1101011","1010101","1010101","1101011","1010101"];function dr(t,e){const n=document.createElement("canvas"),a=document.createElement("canvas"),s=1600;n.width=a.width=s,n.height=a.height=s;const o=n.getContext("2d"),i=a.getContext("2d");o.scale(2,2),i.scale(2,2),o.lineJoin=o.lineCap=i.lineJoin=i.lineCap="round",o.fillStyle="#0a1029",o.fillRect(0,0,800,800);const l=o.createRadialGradient(401,415,45,401,415,375);l.addColorStop(0,"#26344d"),l.addColorStop(.6,"#17243d"),l.addColorStop(1,"#0a1029"),o.fillStyle=l,o.fillRect(0,0,800,800),o.fillStyle="#364454";for(let _=18;_<800;_+=18)for(let A=18;A<800;A+=18)o.fillRect(A,_,1.7,1.7);const r=_=>_.map(([A,P])=>[800-A,P]);function p(_,A,P){o.beginPath(),_.forEach(([I,D],E)=>o[E?"lineTo":"moveTo"](I,D)),o.strokeStyle=A,o.lineWidth=P,o.stroke()}function c(_,A){o.beginPath(),_.forEach(([P,I],D)=>o[D?"lineTo":"moveTo"](P,I)),o.closePath(),o.fillStyle=A,o.fill()}function f(_,A,P=5){p(_,"#100f25",P+8),p(_,"#38506a",P+3),p(_,A,P)}function m(_){const A=_.slice(1).map(([D,E],B)=>Math.hypot(D-_[B][0],E-_[B][1])),P=A.reduce((D,E)=>D+E,0);let I=0;for(let D=0;D<A.length;D++){const E=_[D],B=_[D+1],V=i.createLinearGradient(...E,...B),Z=ee=>"rgb("+Math.round(ee/P*255)+",255,0)";V.addColorStop(0,Z(I)),I+=A[D],V.addColorStop(1,Z(I)),i.strokeStyle=V,i.lineWidth=4,i.beginPath(),i.moveTo(...E),i.lineTo(...B),i.stroke()}}const h=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],g="#69dfed",d="#af98fc",u="#e6a368",v=[...h,...r(h).reverse().slice(1)];c(v,"#10182e"),f(h,g,7),f(r(h),d,7);const x=[[183,165],[193,288],[212,308],[239,308],[251,294]],C=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[_,A]of[P=>P,r].entries()){const P=_?d:g;f(A(x),P,4.5),p(A(C),_?"#af6f9e":u,4);const I=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],D=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];f(A(I),P),f(A(D),P,5),p(A([[242,556],[273,556],[300,583],[319,583]]),_?"#a681d6":"#be805b",4)}const M=[60,87,116,141,159,176,188],y=[245,261,278,294,310,326,341],w=(_,A)=>{const P=(_-3)/3;return[400+P*M[A],y[A]+Math.abs(P)*(28-A*1.4)+Math.max(0,A-3)*4*(1-Math.abs(P))]};pr.forEach((_,A)=>[..._].forEach((P,I)=>{P==="1"&&p([w(I,A),w(I+1,A)],A===3?"#ab9bd4":"#497c9d",A===3?4:3.4)})),ur.forEach((_,A)=>[..._].forEach((P,I)=>{if(P==="1"){const D=w(I,A),E=w(I,A+1),B=(D[1]+E[1])*.5;p([D,[D[0],B],[E[0],B],E],I===3?"#dbad79":"#7096ba",4)}}));for(const[_,A]of[P=>P,r].entries()){const P=_?d:g,I=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];f(A(I),_?"#bc94d5":u,6);const D=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];c(A(D),"#090e20"),p(A(D),_?"#9d85d5":"#71b8c9",5);const E=A([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),B=o.createLinearGradient(0,377,0,426);B.addColorStop(0,"#bc7b36"),B.addColorStop(.48,"#ffd16a"),B.addColorStop(1,"#cca147"),c(E,B),c(A([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),c(A([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),p(A([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),P,4),p(A([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),_?"#ae8ace":"#aadcdf",4.7),p(A([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const te=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[oe,he]of te.entries()){const ve=A(he);f(ve,oe===0?P:oe===1?"#8cabc8":"#6971a3",oe===0?5.2:3.5);const[Re,re]=ve.at(-1);o.fillStyle=oe===0?P:"#8497bd",o.fillRect(Re-3,re-3,6,6)}m(A(te[0]).reverse()),m(A(I)),p(A([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),p(A([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}c([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),p([[375,455],[425,455]],"#f3ba9b",4),p([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),f([[172,154],[278,249],[278,267],[293,280],w(0,2)],"#e0aa73",4);const b=new io(n),S=new io(a);b.colorSpace=bt,b.anisotropy=S.anisotropy=8;const z=new We({map:b});return z.customProgramCacheKey=()=>"smush-circuit-portrait",z.onBeforeCompile=_=>{_.uniforms.routeMask={value:S},_.uniforms.muralTime=t,_.uniforms.expression=e,_.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;uniform vec4 expression;
`+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <map_fragment>",`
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
    `)},z}class Xt extends be{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ti;const a=this,s=n.color!==void 0?new K(n.color):new K(8355711),o=n.textureWidth||512,i=n.textureHeight||512,l=n.clipBias||0,r=n.shader||Xt.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,c=new Kn,f=new le,m=new le,h=new le,g=new Dt,d=new le(0,0,-1),u=new ro,v=new le,x=new le,C=new ro,M=new Dt,y=this.camera,w=new no(o,i,{samples:p,type:ao}),b=new Se({name:r.name!==void 0?r.name:"unspecified",uniforms:lo.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});b.uniforms.tDiffuse.value=w.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=M,this.material=b,this.onBeforeRender=function(S,z,_){if(m.setFromMatrixPosition(a.matrixWorld),h.setFromMatrixPosition(_.matrixWorld),g.extractRotation(a.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),v.subVectors(m,h),v.dot(f)>0===!0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(m),g.extractRotation(_.matrixWorld),d.set(0,0,-1),d.applyMatrix4(g),d.add(h),x.subVectors(m,d),x.reflect(f).negate(),x.add(m),y.position.copy(v),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(f),y.lookAt(x),y.far=_.far,y.updateMatrixWorld(),y.projectionMatrix.copy(_.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(y.projectionMatrix),M.multiply(y.matrixWorldInverse),M.multiply(a.matrixWorld),c.setFromNormalAndCoplanarPoint(f,m),c.applyMatrix4(y.matrixWorldInverse),u.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const P=y.projectionMatrix;C.x=(Math.sign(u.x)+P.elements[8])/P.elements[0],C.y=(Math.sign(u.y)+P.elements[9])/P.elements[5],C.z=-1,C.w=(1+P.elements[10])/P.elements[14],u.multiplyScalar(2/u.dot(C)),P.elements[2]=u.x,P.elements[6]=u.y,P.elements[10]=u.z+1-l,P.elements[14]=u.w,a.visible=!1;const I=S.getRenderTarget(),D=S.xr.enabled,E=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(w),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(z,y),S.xr.enabled=D,S.shadowMap.autoUpdate=E,S.setRenderTarget(I);const B=_.viewport;B!==void 0&&S.state.viewport(B),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),a.material.dispose()}}}Xt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const un=3,Ra=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Vo(t,e){return new We({color:new K(t).multiplyScalar(e)})}function xs(t,e,n,a,s,o){const i=new be(e,n);return i.position.set(a,s,o),i.layers.enable(un),t.add(i),i}function it(t,e,n,a,s,o,i,l,r=.08){return xs(t,new Oe(o,i,l,1,Math.min(r,o*.25,i*.25,l*.25)),e,n,a,s)}function Ea(t,e,n,a,s,o){const i=new Se({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new K(n)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),l=new be(new Ne(t,e),i);return l.position.set(a,s,o),l.renderOrder=3,l}function mr(t,e){const n=new Le({color:t,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),a=new K(e%2===1?"#79547b":"#506c9e"),s=new K(e%2===1?"#361a58":"#263d6b");return n.customProgramCacheKey=()=>"maze-tower",n.onBeforeCompile=o=>{o.uniforms.towerRim={value:a},o.uniforms.towerDusk={value:s},o.vertexShader=`varying vec3 cityWorld;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},n}function gr(t,e,n){const a=new ie,s=Pe(40404),o=Ra.map(M=>Vo(M,2.48)),i=Ra.map(M=>Vo(M,.74)),l=["#171e38","#231d36","#15223b","#201e39"].map(mr),r=["#2d3065","#353072","#323874","#293664"].map(M=>Vo(M,.77)),p=["#345488","#6b49a6","#235777","#a75f58"].map(M=>Vo(M,.79)),c=new Map;function f(M,y,w,b,S,z,_){c.has(M)||c.set(M,[]),c.get(M).push({x:y,y:w,z:b,sx:S,sy:z,sz:_})}function m(M,y,w,b,S,z,_=0){const A=z>=30,P=(A?r:l)[z%4],I=z*7%5,D=w*(.39+.29*s()),E=b*(.14+.2*s()),B=_+b*.38;it(a,P,M,B,y,w,b*.76,S,.16),it(a,P,M+w*.09,_+b*.77,y-.39,w*.79,b*.35,S*.9,.15),it(a,P,M-w*.07,_+b*.92+E*.1,y-.43,D,E,S*.7,.19),f(i[I],M-w*.07,_+b*.92+E*.61,y-.43,D*.98,.075,S*.7);const V=2+z%3;for(let te=0;te<V;te++){const oe=_+b*(.22+.21*te);f(i[(I+1)%5],M,oe,y+S*.502,w*1.02,.045,.036),te%2===0&&f(i[I],M+w*.498,oe,y,.038,.047,S*.98)}for(const te of[-1,1]){const oe=M+te*w*.394;f(o[I],oe,_+b*.36,y+S*.514,.045,b*.63,.033),z%3!==1&&f(i[(I+1)%5],oe+te*.12,_+b*.39,y+S*.518,.023,b*.56,.023)}const Z=Math.max(5,Math.round(b*.86)),ee=3+Math.floor(w*.65);for(let te=0;te<Z;te++)for(let oe=0;oe<ee;oe++){if(s()>.77)continue;const he=(oe+.5)/ee-.5,ve=_+(te+.95)/Z*b*.69,Re=s()>.895?(A?i:o)[(z+oe)%5]:p[(z+te)%4];f(Re,M+he*w*.76,ve,y+S*.503,w/ee*.44,.093+s()*.096,.019),z%4===2&&oe===ee-1&&te%3===0&&f(i[I],M+w*.506,ve,y+.08,.02,.12,S*.57)}if(z%3===1){const te=b*.14;f(i[I],M+w*.12,_+b+te*.53,y-.43,.037,te,.037),f(o[I],M+w*.12,_+b+te*1.04,y-.43,.085,.09,.085)}}for(let M=0;M<22;M++){const y=-51+M*4.79+(s()-.5)*2.7,w=-78-s()*10,b=2.65+s()*3.5,S=11+s()*15;m(y,w,b,S,2.4+s()*3.1,M+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([M,y,w,b],S)=>m(M,y,w,b,3.6+S%3*.75,S+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([M,y,w,b],S)=>m(M,y,w,b,2.1+S%2*1,S,e-1.3));for(const[M,y,w,b]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){it(a,l[0],M,y,w,b,.5,1.46,.14),f(i[0],M,y+.13,w+.737,b,.042,.034),f(i[3],M,y-.175,w+.737,b,.027,.027);for(let S=0;S<Math.round(b*1.5);S++){const z=M-b*.48+S*.64;f(p[S%4],z,y+.012,w+.747,.39,.15,.022)}}for(const[M,y,w,b,S,z]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){it(a,l[0],M,y,w,b,S,.16,.12);for(const P of[-1,1])f(i[z],M+P*b*.47,y,w+.103,.029,S*.86,.026),f(i[z],M,y+P*S*.435,w+.103,b*.86,.029,.026);const _=new ot(Math.min(b,S)*.22,.022,7,30);xs(a,_,o[z],M,y+S*.12,w+.115).scale.set(1,.74,1);for(let P=0;P<4;P++)f(P%2?o[z]:i[z],M-.12+P*.1,y-S*.205,w+.115,.063,.105+P*.027,.021)}const d=n(a);for(const M of d.children)M.castShadow=M.receiveShadow=!1,M.layers.enable(un);t.add(d);const u=new Dt,v=new Lt,x=new _o(1,1,1);for(const[M,y]of c){const w=new ct(x,M,y.length);w.layers.enable(un),y.forEach(({x:b,y:S,z,sx:_,sy:A,sz:P},I)=>{v.position.set(b,S,z),v.scale.set(_,A,P),v.updateMatrix(),u.copy(v.matrix),w.setMatrixAt(I,u)}),t.add(w)}t.add(Ea(94,18,"#3830a6",-3,1.5,-76.5),Ea(58,12,"#5634a8",0,1.6,-61.5));const C=[];for(let M=0;M<13;M++){const y=new ie,w=M%5;it(y,l[0],0,0,0,.82,.15,.31,.055),it(y,o[w],.13,.008,.162,.3,.05,.032,.01),it(y,i[w],-.79,-.012,0,1.36,.019,.048,.006),it(y,o[w],-.42,-.013,0,.64,.032,.051,.008),it(y,o[(w+1)%5],.33,.014,0,.15,.06,.17,.018),t.add(y),C.push({hull:y,band:M%3,bias:M<3?[.46,.56,.38][M]:s(),speed:.026+s()*.022,near:M<3,direction:M%3===0?-1:1})}return M=>{for(const{hull:y,band:w,bias:b,speed:S,direction:z,near:_}of C){const A=(b+M*S)%1,P=(_?-48.5-w*1.28:-57-w*7.1)+Math.sin(A*Math.PI)*2.3,I=e+(_?4.9+w*1.08:5.8+w*5.4)+b*1.4;y.position.set((A-.5)*(_?60:95)*z,I,P),y.rotation.y=z>0?0:Math.PI}}}function vr(t,e,n,a){const s=new fn(a),o=Xt.ReflectorShader,i=new Xt(s,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:o.uniforms,vertexShader:`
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
      `}}),l=i.onBeforeRender;return i.onBeforeRender=function(r,p,c){c===e&&c.position.z<-20.5&&l.call(this,r,p,c)},i.camera.layers.set(un),i.position.set(0,n+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=gt,i.material.depthWrite=!1,i.renderOrder=1,t.add(i),i.camera}const Co=4,Mn=2.54,yn=1.64;function xr(t,e){const n=Math.floor(e/yn);return[Math.floor(t/Mn+Math.abs(n%2)*.5),n]}const br=5.35,Oo=-36.05,bs=1.55,ws=6.95,Ms=(bs+ws)/2,Fa=Ms-2.175,wr=Ms+2.175,Ko=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],Jo=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],Vn=[[8.7,-47],[-9,-47],[-9,-26]],Mr=[[0,1.28,Ko],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,Jo],[2,1.46,Vn],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Oo],[Fa,Oo]]],[2,br,[[Fa,Oo],[wr,Oo]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],en=Mr.flatMap(([t,e,n,a=!1])=>n.slice(1).map(([s,o],i)=>{const[l,r]=n[i],p=Math.hypot(s-l,o-r);return{ax:l,az:r,bx:s,bz:o,dx:(s-l)/p,dz:(o-r)/p,length:p,zone:t,h:e,mural:a,bays:a?1:Math.max(1,Math.round(p/2.95))}}));function yr(t,e){return en.some(({ax:n,az:a,dx:s,dz:o,length:i})=>{const l=Math.max(0,Math.min(i,(t-n)*s+(e-a)*o));return Math.hypot(t-n-s*l,e-a-o*l)<.63})}function Sr(t,e){const s=new Uint8Array(491520),o=e.map(c=>new K(c)),i=16,l=384/i,r=Array.from({length:l*320/i},()=>[]);for(const c of t){const{ax:f,az:m,bx:h,bz:g}=c,d=Math.max(0,Math.floor((Math.min(f,h)-6+12)/32*l)),u=Math.min(l-1,Math.floor((Math.max(f,h)+6+12)/32*l)),v=Math.max(0,Math.floor((Math.min(m,g)-6+51)/30*320/i)),x=Math.min(320/i-1,Math.floor((Math.max(m,g)+6+51)/30*320/i));for(let C=v;C<=x;C++)for(let M=d;M<=u;M++)r[C*l+M].push(c)}for(let c=0;c<320;c++)for(let f=0;f<384;f++){const m=-12+32*(f+.5)/384,h=-51+30*(c+.5)/320;let g=.008,d=.007,u=.024,v=6;for(const C of r[Math.floor(c/i)*l+Math.floor(f/i)]){const{ax:M,az:y,dx:w,dz:b,length:S,zone:z}=C,_=O.clamp((m-M)*w+(h-y)*b,0,S),A=m-M-w*_,P=h-y-b*_,I=Math.sqrt(A*A+P*P);if(v=Math.min(v,I),I>5.6)continue;const D=Math.max(0,I-.44),E=(.62+.38*Math.cos(_/S*C.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-D*D*.64)+.16*Math.exp(-D*.78)),B=o[z];g+=B.r*E,d+=B.g*E,u+=B.b*E}const x=(c*384+f)*4;s[x]=Math.min(255,g*195),s[x+1]=Math.min(255,d*195),s[x+2]=Math.min(255,u*195),s[x+3]=Math.round(Math.min(1,v/6)*255)}const p=new ns(s,384,320,oi);return p.minFilter=p.magFilter=as,p.needsUpdate=!0,p}function kr(t,e,n){const a=new Le({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return a.customProgramCacheKey=()=>"maze-machined-deck",a.onBeforeCompile=s=>{s.uniforms.irradiance={value:t},s.uniforms.deckClock=e,s.uniforms.trailTile=n,s.vertexShader=`varying vec3 deckWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform sampler2D irradiance; uniform float deckClock; uniform vec4 trailTile; varying vec3 deckWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=deckWorld.xz, panelSpan=vec2(${Mn},${yn});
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
    `)},a}function Pr(t,e,n,a){return new Se({uniforms:{clock:a,ink:{value:new K(t)},fringe:{value:new K(e)}},vertexShader:`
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
      }`})}function Cr(t,e){return new Se({uniforms:{clock:t,well:e},vertexShader:`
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
    }`})}function zr(t,e,n){t.customProgramCacheKey=()=>"maze-anodized-metal",t.onBeforeCompile=a=>{a.uniforms.mazeLight={value:e},a.uniforms.deckY={value:n},a.vertexShader=`varying vec3 casingWorld;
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
    `)}}const wo=["#29dcf2","#846cff","#cf50af","#a78ada"],Tr=["#8984ff","#ee8cdb","#ff93c4","#ffca82"];function Qt(t,e=1){return new We({color:new K(t).multiplyScalar(e)})}function $t(t,e,n){return new Le({color:t,roughness:e,metalness:n,envMapIntensity:.67})}function _r(t,e,n){const a=t*.5,s=e*.5,o=Math.min(n,e*.4,t*.21),i=new qt;return i.moveTo(-a+o,-s),i.lineTo(a-o*.42,-s),i.lineTo(a,-s+o*.42),i.lineTo(a,s-o),i.lineTo(a-o,s),i.lineTo(-a+o*.42,s),i.lineTo(-a,s-o*.42),i.lineTo(-a,-s+o),i.closePath(),i}function Dr(t,e,n,a){const s=e.terrace,o=new ie,i=new Map,l={value:0},r=$t("#263351",.37,.56),p=$t("#465473",.36,.63),c=$t("#121b32",.46,.41),f=$t("#848aa2",.27,.72),m=["#22586c","#494580","#664060","#665460"].map(R=>$t(R,.32,.55)),h=wo.map(R=>Qt(R,2.2)),g=wo.map(R=>Qt(R,.63)),d={tile:{value:new ro},well:{value:0},cat:{value:new ro(0,0,0,0)}},u=$t("#101044",.59,.18),v=Qt("#79a0ff",1.64),x=dr(l,d.cat),C=wo.map((R,U)=>Pr(R,Tr[U],U,l)),M=Sr(en,wo),y=kr(M,l,d.tile);for(const R of[r,p,c,f,...m])zr(R,M,s);const w=new Map,b=new Map,S=new ie,z=new ie;let _=i;function A(R,U,W,G,H,Y=0){Y&&R.rotateY(Y),R.translate(W,G,H),_.has(U)||_.set(U,[]);const J=R.index?R.toNonIndexed():R;_.get(U).push(J),R.index&&R.dispose()}function P(R,U,W,G,H,Y,J,pe=.025,ne=0){const Ce=pe?new Oe(G,H,Y,1,Math.min(pe,G*.24,H*.24,Y*.24)):new _o(G,H,Y);A(Ce,J,R,U,W,ne)}const I=e.center(e.exit),D=-26.26,E=[[I-2.63,D],[I+2.63,D]],B=[...Ko,...E,...Jo,...Vn.slice(1,-1)],V=new qt(B.map(([R,U])=>new Ie(R,-U))),Z=new oo(V,{depth:.56,bevelEnabled:!1});Z.rotateX(-Math.PI/2),A(Z,r,0,s-.56,0);const ee=new fn(V);ee.rotateX(-Math.PI/2),A(ee,y,0,s+.003,0);function te(R,U){let W=!1;for(let G=0,H=B.length-1;G<B.length;H=G++){const[Y,J]=B[G],[pe,ne]=B[H];J>U!=ne>U&&R<Y+(U-J)*(pe-Y)/(ne-J)&&(W=!W)}return W}const oe=[[Ko.at(-1),E[0]],[E[1],Jo[0]]];for(const[[R,U],[W,G]]of oe){const H=Math.hypot(W-R,G-U),Y=-Math.atan2(G-U,W-R);P((R+W)/2,s+.16,(U+G)/2,H,.32,.18,p,.03,Y),P((R+W)/2,s+.325,(U+G)/2,H,.022,.11,v,.008,Y)}P(I,s-.17,-24.65,5.55,.34,4.76,r),P(I,s-.047,-24.65,5.5,.098,4.73,y),P(2.5,s-.94,-40,47,.18,39,Qt("#10122f"),.07);for(const R of[-1,1]){const U=I+R*2.63;P(U,s+.19,-24.59,.19,.38,4,p),P(U,s+.39,-24.59,.08,.035,3.98,h[0],.012)}function he(R,U,W,G,H,Y,J,pe,ne,Ce){const ye=_r(Y,J,pe),Ee=ne?new oo(ye,{depth:ne,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new fn(ye);if(!ne){const ze=Ee.attributes.uv,ce=Ee.attributes.position;for(let we=0;we<ce.count;we++)ze.setXY(we,ce.getX(we)/Y+.5,ce.getY(we)/J+.5)}A(Ee,Ce,R.ax+R.dx*U-R.dz*G*H,s+W,R.az+R.dz*U+R.dx*G*H,-Math.atan2(R.dz,R.dx)+(H<0?Math.PI:0))}for(const R of en){_=R.mural?b:i;const{ax:U,az:W,bx:G,bz:H,length:Y,dx:J,dz:pe,h:ne,zone:Ce,bays:ye}=R,Ee=-Math.atan2(pe,J),ze=(ce,we,Te,Ue,_e,Ke,Mt,nt)=>P(U+J*ce-pe*Te,s+we,W+pe*ce+J*Te,Ue,_e,Ke,Mt,nt,Ee);ze(Y*.5,ne*.5,0,Y+.18,ne,.61,c,.08),ze(Y*.5,.12,0,Y+.26,.23,.87,r,.055),ze(Y*.5,ne-.04,0,Y+.23,.15,.79,u,.045);for(const ce of[-1,1]){ze(Y*.5,.185,.418*ce,Y+.17,.043,.035,g[Ce],.009),ze(Y*.5,ne+.043,.377*ce,Y+.25,.051,.075,v,.012);const we=Y/ye;for(let Te=0;Te<ye;Te++){const Ue=(Te+.5)*we,_e=we-.11;if(he(R,Ue,ne*.52,.309,ce,_e,ne*.8,.22,.059,m[Ce]),_e<.84)continue;if(R.mural){he(R,Ue,ne*.54,.392,ce,_e*.963,ne*.83,.23,.031,p),he(R,Ue,ne*.54,.445,ce,_e*.93,ne*.79,.19,0,x);continue}const Ke=_e*.87,Mt=ne*.33,nt=ne*.62;he(R,Ue,nt,.388,ce,Ke,Mt,.18,.027,f),he(R,Ue,nt,.435,ce,Ke-.065,Mt-.047,.15,0,c),he(R,Ue,nt,.437,ce,Ke-.18,Mt-.129,.12,0,C[Ce]),he(R,Ue-.025,ne*.304,.392,ce,_e*.86,ne*.165,.1,.048,r),he(R,Ue,ne*.848,.386,ce,_e*.9,ne*.092,.064,.042,p);const Eo=Ue+ce*_e*.24;ze(Eo,ne*.298,.452*ce,_e*.21,.031,.018,h[Ce],.006);for(let Rt=0;Rt<3;Rt++)ze(Ue-ce*(_e*.3-Rt*.073),ne*.305,.451*ce,.027,ne*.08,.014,c,.004)}}for(const[ce,we]of[[U,W],[G,H]])P(ce,s+ne*.5,we,.6,ne+.01,.6,r,.095,Ee),P(ce,s+ne+.047,we,.8,.048,.8,v,.022,Ee),P(ce,s+ne+.075,we,.64,.026,.64,u,.014,Ee)}_=i;for(const R of en.filter(({length:U,h:W,zone:G})=>U>3.8&&W>=1.8&&G<2)){const{ax:U,az:W,dx:G,dz:H,length:Y,h:J,zone:pe}=R,ne=-Math.atan2(H,G),Ce=Math.min(2.44,Y*.52),ye=Y*.19,Ee=7;for(let ze=0;ze<Ee;ze++){const ce=ze/(Ee-1),we=ye+ce*Ce,Te=.17+.53*Math.sin(ce*Math.PI*.78),Ue=new Oe(.095,Te,.49,1,.031);Ue.rotateZ(-.38);const _e=U+we*G,Ke=W+we*H;A(Ue,p,_e,s+J+Te*.41,Ke,ne),P(_e+.16*Te*G,s+J+Te*.85,Ke+.16*Te*H,.107,.034,.43,ze===Ee-1?h[pe]:g[pe],.007,ne)}}const ve=new le(.2126,.7152,.0722),Re=Qt(wo[1],2.2),re=R=>new le(R.color.r,R.color.g,R.color.b).dot(ve);Re.color.multiplyScalar(re(h[0])/re(Re));function Ge(R,U,W,G,H,Y){const J=[[0,0],[.35,0],[.35,W-.99],[.98,W-.38],[G,W-.38],[G+.2,W-.17],[G+.2,W],[.8,W],[0,W-.83]],pe=new qt;J.forEach(([ye,Ee],ze)=>pe[ze?"lineTo":"moveTo"](ye*H,Ee)),pe.closePath();const ne=new oo(pe,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});A(ne,r,R,s,U-.16);const Ce=[[.22,.36],[.22,W-.93],[.9,W-.25],[G+.03,W-.25]];for(let ye=1;ye<Ce.length;ye++){const[Ee,ze]=Ce[ye-1],[ce,we]=Ce[ye],Te=new Oe(Math.hypot(ce-Ee,we-ze)+.016,.048,.042,1,.012);Te.rotateZ(Math.atan2(we-ze,(ce-Ee)*H)),A(Te,Y,R+(Ee+ce)*.5*H,s+(ze+we)*.5,U+.244)}return{x:R+.15*H,z:U}}_=w;const qe=[];for(const[R,U,W]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])qe.push(Ge(bs,R,U,W,1,h[0]),Ge(ws,R,U,W,-1,Re));_=i;const wt=new Ye(1.62,1.62,.018,72);A(wt,p,2.9,s+.013,-39.7);const He=new co(1.48,88);He.rotateX(-Math.PI*.5),A(He,Cr(l,d.well),2.9,s+.026,-39.7);for(let R=0;R<32;R++){const U=Math.PI*2*R/32;P(2.9+1.55*Math.cos(U),s+.025,-39.7+1.55*Math.sin(U),R%4===0?.085:.045,.012,.025,R%4===0?h[3]:f,.002,-U)}const Me={x:3.55,y:s+6.08,z:-50.65},Xe=(R,U,W)=>A(new ot(R,U,12,108),W,Me.x,Me.y,Me.z);Xe(2.73,.185,r),Xe(2.75,.066,Qt("#87f1ff",2.15)),Xe(2.48,.034,h[1]);for(let R=0;R<3;R++){const U=new ot(3.03,.037,7,48,Math.PI*.41);U.rotateZ(R*Math.PI*(2/3)+.45),A(U,R===1?h[3]:h[2],Me.x,Me.y,Me.z+.19)}for(let R=0;R<8;R++){const U=R*Math.PI*.25-.13,W=Me.x+Math.cos(U)*2.72,G=Me.y+Math.sin(U)*2.72,H=new Oe(.18,.37,.37,2,.042);H.rotateZ(U),A(H,p,W,G,Me.z+.045)}const Ve=new ie;for(const[R,U]of[[.79,g[2]],[1.06,h[0]]]){const W=new be(new ot(R,.022,7,52),U);W.rotation.x=R,Ve.add(W)}const X=new be(new uo(.41,1),h[2]);X.scale.y=1.57,Ve.add(X),Ve.traverse(R=>R.layers.enable(3)),Ve.position.set(Me.x,Me.y,Me.z),o.add(Ve),o.add(S,z);for(const[R,U]of[[i,o],[w,S],[b,z]])for(const[W,G]of R){const H=gn(G);if(!H)throw new Error("Could not merge maze geometry.");const Y=new be(H,W);Y.receiveShadow=W===y||W===r,W!==y&&Y.layers.enable(3),U.add(Y),G.forEach(J=>J.dispose())}o.traverse(R=>R.layers.enable(Co)),t.traverse(R=>{R.isLight&&R.layers.enable(Co)});const fe=gr(o,s,a),me=vr(o,n,s,V);return t.add(o),{reflections:o.children.filter(R=>R.isInstancedMesh&&me.layers.test(R.layers)).map(R=>({object:R,view:me})),overhead(R){S.visible=R<.95,z.scale.y=1-.61*R,z.position.y=s*(1-z.scale.y)},signal:d,outerRim:[E[1],...Jo,...Vn.slice(1,-1),...Ko,E[0]],onFloor(R,U){return U>=D?Math.abs(R-I)<2.43:te(R,U)},blocked(R,U){for(const[[W,G],[H,Y]]of oe){const J=H-W,pe=Y-G,ne=O.clamp(((R-W)*J+(U-G)*pe)/(J*J+pe*pe),0,1);if(Math.hypot(R-W-J*ne,U-G-pe*ne)<.29)return!0}return U>-26.75&&U<-22.43&&Math.abs(Math.abs(R-I)-2.63)<.26||qe.some(W=>Math.abs(W.x-R)<.36&&Math.abs(W.z-U)<.39)?!0:yr(R,U)},update(R){l.value=R,fe(R),Ve.rotation.set(.19*Math.sin(R*.4),R*.36,R*.17)}}}const{lerp:Tt}=O,ue=t=>Math.sin(Math.PI*t),yt=t=>new K(t);function Ar(){const e=new Uint8Array(16384);for(let a=0;a<64;a++)for(let s=0;s<64;s++){const o=Math.cos(s*Math.PI*.5),i=Math.cos(a*Math.PI*.5),l=(Math.floor(s/4)+Math.floor(a/4))%2,r=Math.round(244+(l?o+.34*i:i+.34*o)*6+Math.sin((s*3+a)*Math.PI/16)*1.8);e.set([r,r,r,255],(a*64+s)*4)}const n=new ns(e,64,64);return n.wrapS=n.wrapT=ai,n.repeat.set(6,5),n.magFilter=as,n.minFilter=si,n.generateMipmaps=!0,n.anisotropy=4,n.colorSpace=bt,n.needsUpdate=!0,n}function St(t,e,n,a,s,o){const i=new Ne(1,1,n,a),l=i.attributes.position,r=i.attributes.uv,p=[];for(let c=0;c<l.count;c++){const f=r.getX(c),m=r.getY(c),h=s(f,m),g=o(f,m);l.setXYZ(c,h.x,h.y,h.z),p.push(g.r,g.g,g.b)}return i.setAttribute("color",new de(p,3)),i.computeVertexNormals(),j(t,i,e)}function Ze(t,e,n,a,s=22){const o=Array.from({length:s+1},(i,l)=>e(l/s));return j(t,new $e(new Qe(o),s*2,n,6,!1),a)}function rt(t,e,n){const a=Tt(1.6,1.75,n)-.125*ue(n),s=.18+.065*(1-ue(n))+.029*Math.cos(4*Math.PI*n),o=n+.26*(1-e),i=(.082*Math.sin(4*Math.PI*o)+.031*Math.sin(8*Math.PI*o+.5))*ue(e)*(.38+.62*ue(n)),l=n-(.1+.48*(1-e)),r=.08*(Math.exp(-(l*l)/.006)-.58*Math.exp(-((l+.1)**2)/.012))*ue(e),p=.05*ue(e)+i+r;return L(t*(e*(1.19-.074*ue(n))+.77*p),Tt(a,s,e)-.05*ue(e)+.61*p,Tt(-1.09,1.12,n)+.043*ue(e)*(2*n-1))}function Mo(t,e,n){const a=rt(t,n,1),s=Math.exp(-((n-.66)**2)/.022),o=a.x*(.52+.34*s),i=.087*Math.sin(e*3*Math.PI+n*1.35)*ue(e)*ue(n)*(1-.68*s);return L(Tt(a.x,o,e),a.y-.072*e*n+.035*i,a.z+.026+.107*e*n+i)}function Ir(t){const e=new ie,n=Ar(),a=new Le({map:n,vertexColors:!0,side:Be,roughness:.89,bumpMap:n,bumpScale:.0014}),s=a.clone();s.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},s.customProgramCacheKey=()=>"backlit-tent-door";const o=yt("#af462a"),i=yt("#e97b41"),l=yt("#ff9a52"),r=yt("#653b36"),p=yt("#a3543e"),c=q("#bc673c"),f=q("#753f32"),m=q("#c9a478"),h=q("#76462f"),g=q("#586162"),d=j(e,new Oe(2.22,.14,2.1,2,.046),q("#513c39"),0,.095,-.015);d.name="Groundsheet and raised floor";for(const b of[-1,1]){St(e,a,32,40,(D,E)=>rt(b,D,E),(D,E)=>{const B=.16+.32*D+.14*ue(E)+.07*Math.sin(4*Math.PI*(E+.26*(1-D)))*ue(D),V=Math.exp(-((E-(.63-.45*D))**2)/.018)*ue(D),Z=Math.exp(-((E-(.49-.42*D))**2)/.014)*ue(D);return i.clone().lerp(o,B+.44*V).lerp(l,.21*(1-D)+.12*E+.37*Z)}),St(e,a,6,28,(D,E)=>{const B=rt(b,1,E);return B.x-=b*.085*(1-D),B.y=Tt(t(B.x,B.z)-.013,B.y,D),B},(D,E)=>r.clone().lerp(p,.12+.51*D+.09*ue(E))),Ze(e,D=>rt(b,1,D),.016,f);for(const D of[.33,.69])Ze(e,E=>{const B=rt(b,E,D);return B.x+=b*.004,B.y+=.004,B},.006,c);St(e,a,20,25,(D,E)=>Mo(b,D,E),(D,E)=>i.clone().lerp(o,.25+.37*ue(D)*ue(E)).lerp(l,.09+.19*D)),Ze(e,D=>Mo(b,1,D),.012,c),Ze(e,D=>Mo(b,0,D),.014,f);const S=Mo(b,.6,.66);ke(e,S.clone().add(L(-.062,-.016,.016)),S.clone().add(L(.062,.016,.016)),.011,.011,m);const z=(D,E)=>Math.sin(2*Math.PI*(D*(1.72+.34*E)+.23*Math.sin(E*3.3)+.36*E+.046*b)),_=(D,E)=>{const B=.99*(1-E)+.008,V=Math.max(0,1-E/.67),Z=.35*V**.86*(1+.11*Math.sin(8*E+b)),ee=z(D,E)*ue(D)*(.24+.76*ue(.93*E))*(1-.65*E);return L(b*Tt(Z,B,D),.147+1.4*E+.02*ee,.838+.037*ue(E)+.092*ee-.068*V*(1-D))},A=yt("#9e4227"),P=yt("#ed8b2f"),I=yt("#ffd46b");St(e,s,36,32,_,(D,E)=>{const B=_(D,E),V=Math.exp(-((B.x+.08)**2/.37+(B.y-.58)**2/.34)),Z=.26+.46*V+.26*z(D,E)*ue(D)+.08*E;return A.clone().lerp(P,Z).lerp(I,V*(.29+.23*z(D,E)))}),Ze(e,D=>_(1,D),.011,c),Ze(e,D=>_(0,D*.67),.008,h),b===1&&Ze(e,D=>_(0,.67+D*.33),.006,c),Ze(e,D=>_(D,0),.013,f),St(e,a,6,16,(D,E)=>{const B=_(1,E);return B.x-=b*.1*ue(D)*ue(E),B.z-=D*1.8,B.y-=.058*D*E,B},(D,E)=>o.clone().lerp(r,.2+.37*D+.26*(1-E)));for(const D of[0,1]){St(e,a,6,8,(V,Z)=>{const ee=D===1?1-V*(.124*(1-Z)+.002):V*(.124*(1-Z)+.002),te=rt(b,.84+.15*(1-Z),ee);return te.x+=b*.006,te.y+=.004,te},(V,Z)=>p.clone().lerp(o,.34+.2*Z));const E=rt(b,.97,D),B=L(b*1.44,0,D===1?1.36:-1.27);B.y=t(B.x,B.z)+.027,Ze(e,V=>E.clone().lerp(B,V).add(L(0,-.025*ue(V),0)),.007,m,6),ke(e,B.clone().add(L(0,-.054,0)),B.clone().add(L(b*.022,.043,.01)),.011,.01,g)}}St(e,a,64,6,(b,S)=>{const z=2*b-1,_=rt(Math.sign(z),Math.abs(z),0);return _.x-=z*.085*(1-S),_.z+=.026*ue(b)*ue(S),_.y=Tt(t(_.x,_.z)-.013,_.y,S),_},(b,S)=>p.clone().lerp(i,.14+.32*S));for(const b of[-1,1])Ze(e,S=>rt(b,S,0),.012,f,32),St(e,a,10,8,(S,z)=>{const _=Mo(b,S,1),A=_.x*(.93+.07*z),P=_.z-.14*(1-z)-.02;return L(A,Tt(t(A,P)-.012,_.y,z),P)},(S,z)=>r.clone().lerp(p,.42*z));const u=q("#526868"),v=q("#415658");j(e,new Oe(.52,.075,1.38,3,.035),u,-.42,.198,-.12);for(const b of[-.64,-.39,-.14,.11,.36])Ze(e,S=>L(-.666+.493*S,.235+.004*ue(S),b+.016*ue(S)),.0035,v,8);const x=j(e,new Ye(.094,.094,.5,22),u,-.42,.28,-.69);x.rotation.z=Math.PI*.5;const C=-.055,M=.49,y=q("#574536");j(e,new Ye(.074,.081,.035,12),y,C,.18,M);const w=new Le({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return j(e,new ni(.049,.059,3,12),w,C,.267,M),j(e,new $n(.077,.047,12),y,C,.351,M),Ze(e,b=>L(C+.057*Math.cos(b*Math.PI),.346+.071*Math.sin(b*Math.PI),M),.005,y,14),Ze(e,b=>rt(1,0,b),.017,c),e}function Lr(){const t=new ie,e={value:0},n=Pe(97),a=new Se({uniforms:{time:e},side:Be,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let s=0;s<8;s++){const o=s*2.4,i=s===0?0:.2*n(),l=s===0?.88:.28+.48*n(),r=new Ye(.003,.11+.035*n(),l,9,8,!0),p=r.attributes.position;for(let f=0;f<p.count;f++){const m=r.attributes.uv.getY(f),h=1+.74*Math.sin(Math.PI*m);p.setXYZ(f,p.getX(f)*h+.1*Math.sin(o)*m*m,p.getY(f)+l/2,p.getZ(f)*h+.14*Math.cos(o)*m*m)}const c=new be(r,a);c.position.set(i*Math.sin(o),0,i*Math.cos(o)),t.add(c)}return{group:t,time:e}}const tn={west:-19.5,east:17.5,south:21.5,north:-16},eo={x:-6.45,z:-10.5};function Rr(t,e){const{west:n,east:a,south:s,north:o}=tn;if(!e)return[[n,s],[a,s],[a,o],[n,o]];const i=[],l=[];for(let r=0;r<=16;r++){const p=O.lerp(t.entrance,t.exit,r/16),c=t.center(p),f=t.width(p)+.55;i.push([c-f,p]),l.push([c+f,p])}return[[n,s],[a,s],[a,t.entrance],...l,...e.outerRim,...i.reverse(),[eo.x,t.entrance],[eo.x,eo.z],[n,eo.z]]}function Er(t){const e=t.map(([d,u])=>new Ie(d,u)),n=.78,a=t.map(([d,u],v)=>{const x=e[v].clone().sub(e[(v+e.length-1)%e.length]).normalize(),C=e[(v+1)%e.length].clone().sub(e[v]).normalize(),M=n/Math.max(.42,1+x.dot(C));return new Ie(d-M*(x.y+C.y),u+M*(x.x+C.x))}),s=new ii().setFromPoints(a).getCenter(new Ie),o=Math.max(...a.map(d=>d.distanceTo(s))),i=a.length,l=[0],r=[],p=[],c=[];for(let d=0;d<i;d++)l.push(l[d]+a[d].distanceTo(a[(d+1)%i]));const f=Math.round(l[i]/1.55);function m(d,u,v){for(let x=0;x<=i;x++){const C=a[x%i];r.push(s.x+(C.x-s.x)*d,u,s.y+(C.y-s.y)*d),p.push(l[x]/l[i]*f,v)}}const h=9;m(1,-10,(-10-h)/1.6);for(let d=0;d<=24;d++){const u=d*Math.PI/48;m(Math.cos(u),h+o*.64*Math.sin(u),u*o/1.6)}for(let d=0;d<25;d++)for(let u=0;u<i;u++){const v=d*(i+1)+u,x=v+i+1;c.push(v,x,v+1,v+1,x,x+1)}const g=new je;return g.setAttribute("position",new de(r,3)),g.setAttribute("uv",new de(p,2)),g.setIndex(c),g}function Fr(t,e,n){const a=Rr(e,n),s=matchMedia("(prefers-reduced-motion: reduce)"),o={contact:{value:new le},age:{value:1},still:{value:0}},i=new Se({uniforms:o,transparent:!0,depthWrite:!1,side:Be,blending:gt,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),l=new be(Er(a),i);l.name="Finale boundary dome",l.renderOrder=3,l.visible=!1,t.add(l);let r=-1/0;return{blocked(p,c,f,m){let h=!1;for(let g=0,d=a.length-1;g<a.length;d=g++){const[u,v]=a[g],[x,C]=a[d];v>c!=C>c&&p<(x-u)*(c-v)/(C-v)+u&&(h=!h)}return h?!1:(m-r<1.12||(r=m,o.contact.value.copy(f),l.visible=!0),!0)},update(p){const c=p-r;l.visible=c<1,o.age.value=Math.min(1,c),o.still.value=s.matches?1:0}}}const on={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class mo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Br=new ss(-1,1,1,-1,0,1);class Wr extends je{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const Ur=new Wr;class aa{constructor(e){this._mesh=new be(Ur,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Br)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class sa extends mo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Se?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=lo.clone(e.uniforms),this.material=new Se({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new aa(this.material)}render(e,n,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ba extends mo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,a){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let i,l;this.inverse?(i=0,l=1):(i=1,l=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),o.buffers.stencil.setClear(l),o.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Nr extends mo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jr{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const a=e.getSize(new Ie);this._width=a.width,this._height=a.height,n=new no(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ao}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sa(on),this.copyPass.material.blending=ri,this.clock=new li}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let a=!1;for(let s=0,o=this.passes.length;s<o;s++){const i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),i.needsSwap){if(a){const l=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Ba!==void 0&&(i instanceof Ba?a=!0:i instanceof Nr&&(a=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const a=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(a,s),this.renderTarget2.setSize(a,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(a,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Gr extends mo{constructor(e,n,a=null,s=null,o=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=a,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new K}render(e,n,a){const s=e.autoClear;e.autoClear=!1;let o,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=s}}const Vr={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new K(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class fo extends mo{constructor(e,n=1,a,s){super(),this.strength=n,this.radius=a,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new K(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new no(o,i,{type:ao}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new no(o,i,{type:ao});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new no(o,i,{type:ao});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),o=Math.round(o/2),i=Math.round(i/2)}const l=Vr;this.highPassUniforms=lo.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[6,10,14,18,22];o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ie(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1),new le(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=lo.clone(on.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:on.vertexShader,fragmentShader:on.fragmentShader,blending:gt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new K,this._oldClearAlpha=1,this._basic=new We,this._fsQuad=new aa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let a=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(a,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(a,s),this.renderTargetsVertical[o].setSize(a,s),this.separableBlurMaterials[o].uniforms.invSize.value=new Ie(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2)}render(e,n,a,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=fo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=fo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const n=[],a=e/3;for(let s=0;s<e;s++)n.push(.39894*Math.exp(-.5*s*s/(a*a))/a);return new Se({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}}fo.BlurDirectionX=new Ie(1,0);fo.BlurDirectionY=new Ie(0,1);const Or={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ie(1/1024,1/512)}},vertexShader:`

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

		}`};class qr extends sa{constructor(){super(Or)}setSize(e,n){this.material.uniforms.resolution.value.set(1/e,1/n)}}const qo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Xr extends mo{constructor(){super(),this.uniforms=lo.clone(qo.uniforms),this.material=new ci({name:qo.name,uniforms:this.uniforms,vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader}),this._fsQuad=new aa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},fi.getTransfer(this._outputColorSpace)===hi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===di?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vi?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Fe={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},jt=2.8,Hr=44.95,{smoothstep:Gt,lerp:On}=O;function mt(t){const e=Math.max(0,t-jt),n=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),a=1.49+.47*Gt(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:n,half:a}}function Zr(t,e){const n=(t-Fe.x)/Fe.rx,a=(e-Fe.z)/Fe.rz,s=Math.atan2(a,n);return Math.hypot(n,a)/(1+.047*Math.sin(5*s+.5)+.033*Math.cos(3*s-.9)+.021*Math.sin(8*s))}function pt(t,e){const n=Zr(t,e);if(e<jt)return n;const{center:a,half:s}=mt(e),o=Math.abs(t-a)/s,i=Gt(e,jt,jt+1),l=Math.max(0,.38-Math.abs(n-o));return On(n,Math.min(n,o)-l*l/(4*.38),i)}function Yr(t){const a=[],s=[],o=[],i=[],l=Fe.z-Fe.rz*1.33;for(let p=0;p<=246;p++){const c=On(l,Hr,p/246),{center:f,half:m}=mt(c),h=(c-Fe.z)/(Fe.rz*1.33),g=Fe.rx*1.34*Math.sqrt(Math.max(0,1-h*h)),d=c>=jt-1,u=Math.min(g>0?Fe.x-g:1/0,d?f-m*1.44:1/0),v=Math.max(g>0?Fe.x+g:-1/0,d?f+m*1.44:-1/0);for(let x=0;x<=74;x++){const C=Number.isFinite(u)?On(u,v,x/74):Fe.x;if(a.push(C,-c,0),o.push(Fe.level-t(C,c)),i.push((C-f)/m,c-jt),x<74&&p<246){const M=p*75+x,y=M+74+1;s.push(M,y,M+1,M+1,y,y+1)}}}const r=new je;return r.setIndex(s),r.setAttribute("position",new de(a,3)),r.setAttribute("bankDepth",new de(o,1)),r.setAttribute("riverCoord",new de(i,2)),r}function Qr(t){const{center:e,half:n}=mt(t);return e+n*1.35+1.18}function Xo(t,e){return Gt(e,4.5,7)*(1-Gt(e,20.5,24))*(1-Gt(Math.abs(t-Qr(e)),.65,1.18))}function $r(t,e,n){const a=Pe(12428),s=["#737982","#8c8891","#9a9085","#78777d"].map(f=>q(f));for(const[f,m,h]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let g=0;g<h;g++){const d=f+(a()-.5)*3.15,{center:u,half:v}=mt(d),x=u+m*v*(.77+a()*.47),C=.063+a()**3*.37,M=xe(t,x,e(x,d)+C*.15,d,C,C*(.36+a()*.24),C*.73,s[g%4],a);C>.3&&xt(M,a(),a(),a(),a())}const o=[],i=[],l=new K("#486951"),r=new K("#bfc679"),p=new K;for(const[f,m]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let h=0;h<12;h++){const g=f+(a()-.5)*2.6,{center:d,half:u}=mt(g),v=d+m*u*(1.03+a()*.17),x=e(v,g);for(let C=0;C<11;C++){const M=a()*Math.PI*2,y=.12+a()*.37,w=y*(.21+.55*a()),b=.01+a()*.017,S=v+(a()-.5)*.16,z=g+(a()-.5)*.16,_=Math.cos(M),A=Math.sin(M),P=(I,D)=>[S+_*w*I*I+A*b*(1-I)*D,x+y*(I-.15*I*I),z+A*w*I*I-_*b*(1-I)*D];for(const[I,D]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])o.push(...P(I,D)),p.copy(l).lerp(r,I*.86),i.push(p.r,p.g,p.b)}}const c=new je;c.setAttribute("position",new de(o,3)),c.setAttribute("color",new de(i,3)),c.computeVertexNormals(),t.add(new be(c,new Le({vertexColors:!0,side:Be,roughness:.88})));for(const[f,m,h]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:g,half:d}=mt(f),u=g+m*d,v=xe(t,u,n-.11,f,h,h*.57,h*.86,s[1],a);xt(v,a(),a(),a(),a())}}function Kr(){const t=Pe(9307),e=19,n=[],a=new je;a.setAttribute("position",new de([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),a.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),a.computeVertexNormals();const s=new ct(a,new Le({side:Be,roughness:.67}),e),o=new Lt;for(let l=0;l<e;l++)n.push({distance:(l+t()*.74)*32/e,speed:.51+t()*.16,lane:(t()-.5)*1.24,twist:t()*6.28,size:.64+t()*.36}),s.setColorAt(l,new K(["#c9a05b","#9eaa58","#b07b50"][l%3]));s.frustumCulled=!1;function i(l){n.forEach(({distance:r,speed:p,lane:c,twist:f,size:m},h)=>{const g=(r+l*p)%32,d=jt+g,{center:u,half:v}=mt(d);o.position.set(u+(c+.065*Math.sin(g*.71+f))*v,Fe.level+.027,d),o.rotation.set(.046*Math.sin(l*.93+f),f+.19*g+.18*Math.sin(g*.8),.045*Math.cos(l+f)),o.scale.setScalar(m*Gt(g,0,.65)*(1-Gt(g,31.3,32))),o.updateMatrix(),s.setMatrixAt(h,o.matrix)}),s.instanceMatrix.needsUpdate=!0}return i(0),{mesh:s,update:i}}function Jr(){const t=Ro.load(Fi);t.colorSpace=bt,t.wrapS=bi;const e=new be(new Ht(112,64,32),new Se({uniforms:{panorama:{value:t},night:{value:0},clock:{value:0}},side:Qn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function el(t,e,n){const a=t.getPixelRatio()>=1.5,s=new no(1,1,{type:ao,samples:a?0:2}),o=new jr(t,s);return o.addPass(new Gr(e,n)),o.addPass(new fo(new Ie(1,1),.28,.38,1.24)),o.addPass(new Xr),a&&o.addPass(new qr),o}function tl(t,e){const n=i=>{const l=Jt(i,0,i.steps*pn/2);return{value:new ro(l.x,l.z,Math.cos(i.yaw),Math.sin(i.yaw))}},a={uniforms:{...lo.clone(Xt.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new ro(Fe.x,Fe.z,Fe.rx,Fe.rz)},homePier:n(tt),campPier:n(ut),worldToHull:{value:new Dt}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
    }`},s=Yr(t),o=new Xt(s,{shader:a,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return o.position.y=Fe.level,o.rotation.x=-Math.PI/2,o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=2,o}function Sn(t,e,n,a,s,o,i){const l=new Ne(1,1,2,5),r=l.attributes.position,p=l.attributes.uv;for(let f=0;f<r.count;f++){const m=p.getY(f),h=p.getX(f)*2-1,g=Math.sin(Math.PI*(.015+.97*m))**.68*s;r.setXYZ(f,h*g,o*m+Math.sin(m*Math.PI)*a*.23+(1-Math.abs(h))*g*.38,m*a)}l.computeVertexNormals();const c=j(t,l,i,e.x,e.y,e.z);c.rotation.y=n}function Wa(t=!1){const e=[],n=[],a=[],s=t?9:36,o=t?[[0,.006],[.24,.036],[.48,.045],[.7,.038],[.91,.016]]:[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],i=new K("#706292"),l=new K("#9266bb"),r=new K("#c094dd"),p=new K("#eed0f2"),c=new K;for(const[v,x]of o){const C=Math.sin(Math.PI*v);for(let M=0;M<s;M++){const y=M/s,w=y*2*Math.PI+.99*v+.19*v*v,b=y*3%1,S=Math.exp(-Math.pow((b-.32)/.09,2)),z=Math.exp(-Math.pow((b-.48)/.13,2)),_=x*(1+C*(.07*z-.13*S))*(1+.038*Math.cos(w-.7));e.push(.012*v*v+_*Math.cos(w),.115*v+.004*C*z,_*Math.sin(w)),c.copy(l).lerp(r,.22+.78*v).lerp(p,v*v*.64+C*z*.32).lerp(i,Math.max(0,1-4*v)).multiplyScalar(1-.24*C*S),a.push(c.r,c.g,c.b)}}for(let v=0;v<o.length-1;v++)for(let x=0;x<s;x++){const C=v*s+x,M=v*s+(x+1)%s;n.push(C,C+s,M,M,C+s,M+s)}const f=e.length/3;e.push(.014,.116,0),a.push(p.r,p.g,p.b);const m=e.length/3;e.push(0,-.002,0),a.push(i.r,i.g,i.b);const h=(o.length-1)*s;for(let v=0;v<s;v++){const x=(v+1)%s;n.push(h+v,f,h+x,v,x,m)}const g=new K("#756387"),d=new K("#cc9cce");if(!t)for(let v=0;v<3;v++)for(const[x,C,M]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let y=0;y<5;y++){const w=(y-2)/2,b=v*2*Math.PI/3+.62*x+w*M,S=C+.002*(1-Math.abs(w));if(e.push(S*Math.cos(b)+.002*x,.007+.054*x-.008*w*w*Math.sin(x*Math.PI),S*Math.sin(b)),c.copy(g).lerp(d,.85*x+.1*(1-Math.abs(w))),a.push(c.r,c.g,c.b),x<1&&y<4){const z=e.length/3-1;n.push(z,z+5,z+1,z+1,z+5,z+6)}}const u=new je;return u.setIndex(n),u.setAttribute("position",new de(e,3)),u.setAttribute("color",new de(a,3)),u.computeVertexNormals(),u}function ol(){const t=new Ne(1,1,4,8),e=t.attributes.position,n=t.attributes.uv,a=[],s=new K("#527b71"),o=new K("#81a58b"),i=new K("#b2c194"),l=new K;for(let r=0;r<e.count;r++){const p=n.getY(r),c=n.getX(r)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*p))**.84;e.setXYZ(r,c*f+.034*p*p,.23*p+.29*Math.sin(Math.PI*p*.93)-Math.abs(c)*f*.6,p),l.copy(s).lerp(o,.24+.55*p+.17*(c+1)).lerp(i,(1-Math.abs(c))**5*.56),a.push(l.r,l.g,l.b)}return t.setAttribute("color",new de(a,3)),t.computeVertexNormals(),t}function nl(t,e){const n=Pe(8101),a=["#297553","#478d50","#86ae51","#b2ba56"].map(C=>q(C)),s=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],o=11,i=17,l=new Lo({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});l.onBeforeCompile=C=>{C.fragmentShader=C.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const r=ol(),p=new Le({vertexColors:!0,roughness:.78,side:Be}),c=new ie,f=Wa(),m=Wa(!0),h=new Lt,g=L(0,1,0),d=L(0,1,0),u=new K("#efebff"),v=new K("#fff2ff"),x=new K;for(const[C,M]of s){const y=new ct(f,l,o*i),w=new wi;w.position.set(C,e(C,M)+.4,M);const b=new ct(m,l,y.count);y.castShadow=y.receiveShadow=b.castShadow=b.receiveShadow=!0,w.addLevel(y,0),w.addLevel(b,5,.1),c.add(w);let S=0;for(let z=0;z<o;z++){const _=n()*6.28,A=Math.sqrt(n())*.95,P=C+Math.cos(_)*A,I=M+Math.sin(_)*A,D=e(P,I),E=.27+n()*.67,B=L(.1*Math.sin(_),E,.1*Math.cos(_));ke(t,L(P,D,I),L(P+B.x,D+E,I+B.z),.012,.006,a[0],5);for(let V=0;V<7;V++){const Z=V/7,ee=(.21+.21*E)*(1-.44*Z),te=j(t,r,p,P+B.x*Z*.6,D+E*Z*.64,I+B.z*Z*.6);te.rotation.y=V*2.4+_,te.scale.setScalar(ee)}for(let V=0;V<i;V++){const Z=V/(i-1),ee=V*2.399+_,te=E*(.45+.54*Z),oe=.038*(1-Z)+.006,he=(1.03+.19*E)*(1-.57*Z);d.set((1-Z)*.84*Math.cos(ee),.82+.18*Z,(1-Z)*.84*Math.sin(ee)).normalize(),h.position.set(P+B.x*te/E+oe*Math.cos(ee),D+te,I+B.z*te/E+oe*Math.sin(ee)).sub(w.position),h.quaternion.setFromUnitVectors(g,d),h.rotateY(ee),h.scale.set(he,he*(.93+.19*Z),he),h.updateMatrix(),y.setMatrixAt(S,h.matrix),x.copy(u).lerp(v,.48+.43*Math.sin(_)).multiplyScalar(.84+.16*Z),y.setColorAt(S++,x)}}b.instanceMatrix=y.instanceMatrix,b.instanceColor=y.instanceColor}for(const[C,M]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let y=0;y<4;y++){const w=C+n()*.65,b=M+n()*.65,S=e(w,b);for(let z=0;z<7;z++){const _=z*2.4+n()*.3,A=.42+n()*.48;for(let P=1;P<9;P++){const I=P/9,D=A*(.73*Math.sin(I*2.15)),E=A*I,B=L(w+Math.sin(_)*E,S+D,b+Math.cos(_)*E);for(const V of[-1,1])Sn(t,B,_+V*.89,A*(.25*(1-I)+.07),A*(.043*(1-I)+.012),.035,a[(z+P)%3+1])}}}return c}function al(t,e,n,a){const s=Pe(182);for(const l of[-1,1])for(let r=0;r<4;r++){const p=[],c=l<0?2.3+r*.15:.9-r*.15;for(let f=0;f<=18;f++){const m=f/18,h=c+l*-.17*Math.sin(m*3),g=L(e+2.48*Math.cos(h)+.1*Math.sin(12*m+r),n+1.65+2.47*Math.sin(c)-m*(.93+r*.14),a+.79+.04*Math.cos(m*8));if(p.push(g),f%2===0){const d=q(f%4===0?"#96aa45":"#67934b");Sn(t,g,l*.69+f*.42,.15+s()*.11,.065,-.12,d)}}j(t,new $e(new Qe(p),18,.015,5,!1),q("#726d38"))}j(t,new os(.27,0),q("#506275"),e,n+4.01,a+.86).scale.set(.9,1.2,.25),j(t,new uo(.129),q("#ffd773",!0),e,n+4.01,a+.95).scale.set(.63,1.55,.4)}function Ua(t,e,n,a){const s=Pe(850);for(let o=0;o<23;o++){const i=s()*6.28,l=Math.sqrt(s()),r=e+l*.83*Math.cos(i),p=a+l*.58*Math.sin(i),c=.08+s()*.13,f=new co(c,18,.2,5.98);f.rotateX(-Math.PI/2);const m=j(t,f,q(o%2?"#8ca846":"#609e58"),r,n+.016+o*65e-5,p);if(m.rotation.y=i,o%8===0){for(let h=0;h<9;h++)Sn(t,L(r,n+.025,p),h*.698+s()*.1,c*.59,.031,c*.39,q(h%2?"#ffd6bc":"#e997a8"));xe(t,r,n+.054,p,.037,.035,.037,q("#ffcf78"),s)}}}function sl(t,e,n){const a=Pe(4219),s=["#897868","#ad9a7f","#807875"].map(i=>q(i)),o=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>q(i));for(let i=0;i<95;i++){const l=a()*27-16,r=a()<.5?-1:1,p=n(l)+r*(1.23+.32*a()),c=a()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const m=p+(a()-.5)*.37,h=l+(a()-.5)*.66,g=e(m,h);if(f%3===0){const d=.033+.071*a();xe(t,m,g+.008,h,d,d*.31,d*.64,s[i%3],a)}else Sn(t,L(m,g+.021,h),c+(a()-.5)*2.4,.055+.076*a(),.012+.013*a(),.002,o[f%4])}}}function il(t,e,n,a){const s=Pe(711),o=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>q(i));for(let i=0;i<11;i++){const l=i*.571+.09;for(let r=0;r<39;r++){const p=l+(s()-.5)*.45,c=.94+s()*.19,f=a.x+Math.cos(p)*a.rx*.97*c,m=a.z+Math.sin(p)*a.rz*c;if(Math.abs(f+1.42)<1&&m>2.1)continue;const h=e(f,m),g=.032+s()**2*.11;if(xe(t,f,h+.01,m,g,g*.34,g*.68,o[r%4],s),!(r%4||h-n>.21||h-n<-.19))for(let d=0;d<6;d++){const u=.19+s()*.32,v=(s()-.5)*.17,x=(s()-.5)*.17,C=new Ne(1,1,1,5),M=C.attributes.position,y=C.attributes.uv;for(let w=0;w<M.count;w++){const b=y.getY(w),S=(1-b*.97)*.011;M.setXYZ(w,v*b*b+(y.getX(w)*2-1)*S,u*b,x*b*b)}C.computeVertexNormals(),j(t,C,q(d%2?"#779349":"#adac65"),f,h,m)}}}}function Na(t,e,n){const a=e.halfWidth*2,s=e.halfWidth-.02;for(let i=0;i<=e.steps;i++){const l=i*pn,{x:r,z:p}=Jt(e,0,l),c=j(t,new Oe(a+n()*.038,.11,.177,2,.013),q(["#ab5039","#bc6142","#bf6947","#a6533b"][i%4]),r,e.y,p);c.rotation.y=e.yaw+(n()-.5)*.011;for(const f of[-1,1]){const m=Jt(e,f*(e.halfWidth-.15),l);j(t,new Ye(.019,.019,.009,6),q("#67534c"),m.x,e.y+.06,m.z)}}for(const i of[-1,1])for(const l of[0,e.steps*pn]){const{x:r,z:p}=Jt(e,i*s,l);ke(t,L(r,-1.25,p),L(r,e.y+.28,p),.095,.097,q("#8c5237"));for(let c=0;c<3;c++){const f=j(t,new ot(.1,.014,5,11),q("#d9b988"),r,e.y+.1+.028*c,p);f.rotation.x=Math.PI/2}}const o=Jt(e,-s,.072);return L(o.x,e.y+.17,o.z)}function rl(t,e){const n=L(0,.9,2.093),a=L(0,0,0);for(const h of[-1,1]){const g=j(t,new ot(.045,.01,7,16),q("#ab8350"),n.x,n.y,h*n.z);g.rotation.y=Math.PI/2}const s=new Qe([e.clone(),e.clone(),e.clone(),e.clone()]),o=24,i=7,l=.012,r=new $e(new Mi(e,e.clone().add(L(1,0,0))),o,l,i,!1),p=new be(r,q("#dfbd88"));p.frustumCulled=!1;const c=new le,f=new le;function m(h,g){s.points[0].copy(h),n.z=g?-2.093:2.093,t.localToWorld(a.copy(n)),s.points[3].copy(a),s.points[1].lerpVectors(h,a,.28).y-=.14,s.points[2].lerpVectors(h,a,.65).y-=.16,s.updateArcLengths();const d=s.computeFrenetFrames(o,!1),u=r.attributes.position,v=r.attributes.normal;for(let x=0;x<=o;x++){s.getPointAt(x/o,c);for(let C=0;C<=i;C++){const M=C/i*Math.PI*2,y=x*(i+1)+C;f.copy(d.normals[x]).multiplyScalar(-Math.cos(M)).addScaledVector(d.binormals[x],Math.sin(M)),u.setXYZ(y,c.x+f.x*l,c.y+f.y*l,c.z+f.z*l),v.setXYZ(y,f.x,f.y,f.z)}}u.needsUpdate=!0,v.needsUpdate=!0}return m(e,!1),{rope:p,update:m}}function ll(t,e,n){const a=new ie,s={value:0},o=Pe(191),i=new Se({transparent:!0,depthWrite:!1,side:Be,uniforms:{time:s},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),l=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,n-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,n-.04,1.13]]];for(let g=0;g<l.length;g++){const d=new Qe(l[g].map(M=>new le(...M))),u=new Ne(1,1,22,32),v=u.attributes.uv,x=u.attributes.position;for(let M=0;M<x.count;M++){const y=v.getX(M)-.5,w=v.getY(M),b=d.getPoint(w),S=[.76,.86,.46][g]*(.84+.24*w+.13*Math.sin(5.7*w+g));x.setXYZ(M,t+b.x+y*S,b.y+.052*Math.sin(y*7+w*3+g),e+b.z+.072*Math.sin(y*5.4+w*2))}const C=new be(u,i);C.renderOrder=3,a.add(C)}const r=124,p=new Float32Array(r),c=new Float32Array(r),f=new Float32Array(r*3);for(let g=0;g<r;g++){const d=g%3!==0;f.set([t+(d?-.53:.34)+(o()-.5)*.37,n+.025,e+(d?1.26:1.13)+(o()-.5)*.12],g*3),p[g]=o(),c[g]=o()}const m=new je;m.setAttribute("position",new lt(f,3)),m.setAttribute("phase",new lt(p,1)),m.setAttribute("seed",new lt(c,1));const h=new To(m,new Se({uniforms:{time:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return h.renderOrder=4,a.add(h),{group:a,time:s}}function ys(t){if(t.some(n=>n.index))for(const n of t)n.index||n.setIndex(Array.from({length:n.attributes.position.count},(a,s)=>s));const e=gn(t);for(const n of t)n.dispose();return e}function Ss(t){const e=[];t.traverseVisible(n=>{n.isGroup&&e.push(n)});for(const n of e){const a=new Map;for(const s of n.children){const{material:o,geometry:i}=s;!s.isMesh||s.isInstancedMesh||s.isSkinnedMesh||s.children.length||s.name||!s.visible||s.renderOrder||!o.isMaterial||o.transparent||o.map||o.vertexColors||!i.attributes.normal||i.drawRange.count!==1/0||Object.keys(i.morphAttributes).length||Object.keys(i.attributes).some(l=>!["position","normal","uv"].includes(l))||(s.updateMatrix(),!(s.matrix.determinant()<0)&&(a.has(o)||a.set(o,[]),a.get(o).push(s)))}for(const[s,o]of a){if(o.length<2)continue;const i=o.map(({geometry:r,matrix:p})=>{const c=r.clone();return c.deleteAttribute("uv"),c.applyMatrix4(p)}),l=new be(ys(i),s);l.castShadow=o[0].castShadow,l.receiveShadow=o[0].receiveShadow,n.remove(...o),n.add(l)}}}const{smoothstep:Ho}=O,dt=-1,_t=34,ho=15,ks=t=>Math.max(0,10.8-t),Do=t=>11.6-.83*(t-ho)+1.65*(Math.hypot(t-ho,3.7)-3.7)-.13*ks(t)**2,Ps=t=>1.76+.024*(t-5)+.22*Math.cos((t-6)*.24),kn=t=>-.83+1.65*(t-ho)/Math.hypot(t-ho,3.7)+.26*ks(t),kt=(t,e,n)=>new le(Do(t)-n*Math.hypot(1,kn(t)),Ps(t)+e,t),Cs=10.8,qn=Math.atan2(kn(Cs),1),Xn=kt(Cs,0,0).add(new le(Math.cos(qn),0,-Math.sin(qn)).multiplyScalar(3.5));function cl(t,e,n){const a=Math.abs(t-Do(e))/Math.hypot(1,kn(e)),s=(1-Ho(a,1.9,4.5))*Ho(e,dt-2,dt+1)*(1-Ho(e,_t,_t+2))*Ho(pt(t,e),1.18,1.52);return O.lerp(n,Math.max(n,Ps(e)-.06),s)}function fl(t,e,n){return e>dt-n&&e<_t+n&&Math.abs(t-Do(e))/Math.hypot(1,kn(e))<1.84+n}function ja(t,e,n=.36,a=dt,s=_t){const o=[],i=[],l=Math.ceil((s-a)/n);for(let p=0;p<=l;p++){const c=O.lerp(a,s,p/l);for(const f of[t,e])o.push(...f(c).toArray());if(p<l){const f=p*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const r=new je;return r.setAttribute("position",new de(o,3)),r.setIndex(i),r.computeVertexNormals(),r}function hl(t){const e=new Map,n=new Le({color:"#b6bcc1",roughness:.38,metalness:.67,side:Be}),a=new Le({color:"#e3d9b7",roughness:.78,side:Be}),s=new Le({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Be}),o=new Le({color:"#454451",roughness:.79,side:Be});o.onBeforeCompile=r=>{r.vertexShader=`varying vec3 roadLocal;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),r.fragmentShader=`varying vec3 roadLocal;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(r,p){e.has(p)||e.set(p,[]);const c=r.index?r.toNonIndexed():r;c.deleteAttribute("uv"),e.get(p).push(c),c!==r&&r.dispose()}const l=(r,p,c,f,m=dt,h=_t)=>i(ja(g=>kt(g,c,r),g=>kt(g,c,p),.32,m,h),f);l(-1.84,1.84,.055,o);for(const r of[-1,1]){const p=r*1.56;l(p-.023,p+.023,.064,a);const c=r*1.73,f=r*.047,m=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let h=1;h<m.length;h++){const[g,d]=m[h-1],[u,v]=m[h];i(ja(x=>kt(x,d,g),x=>kt(x,v,u)),n)}for(let h=dt+.4;h<_t;h+=1.1){const g=kt(h,.17,c+r*.043),d=new _o(.066,.44,.06);if(d.translate(g.x,g.y,g.z),i(d,n),r>0&&Math.round((h-dt-.4)/1.1)%2===0){const u=new _o(.09,.05,.035),v=kt(h,.36,c+r*.065);u.translate(v.x,v.y,v.z),i(u,s)}}}for(let r=dt+.2;r<_t-.9;r+=1.9)l(-.033,.033,.067,a,r,r+.87);for(const[r,p]of e){const c=gn(p);p.forEach(m=>m.dispose());const f=new be(c,r);f.receiveShadow=!0,t.add(f)}}function pl(t,e){const n=new ie;n.name="Greenwood exit",n.position.copy(Xn),n.rotation.y=qn,t.add(n);const a=yi(Ta),s=new Le({color:8885393,roughness:.62,metalness:.48}),o=new We({map:a,alphaTest:.45,toneMapped:!1}),i=3.65,l=i*221/410,r=1.1,p=new be(new Ne(i,l),o);p.name=`Exit ${Ta.number} sign face`,p.position.y=r+l/2,n.add(p);const c=s.clone();c.map=a,c.alphaTest=.45,c.side=Qn,c.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new be(p.geometry,c);f.position.copy(p.position),f.position.z=-.038,n.add(f);for(const m of[-1.04,1.04]){const h=n.localToWorld(new le(m,0,-.1)),g=e(h.x,h.z)-n.position.y-.1,d=r+l*.51,u=new be(new _o(.082,d-g,.1),s);u.position.set(m,(g+d)/2,-.1),n.add(u)}}function ul(t){const e=[Si(t,new le),ki(t)],n=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),a=e.map((l,r)=>{l.body.scale.setScalar(.62),Ss(l.body);const p=new Set;l.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,p.add(f.material))});for(const f of p){const m=n.get(f.emissive?.getHex());m&&f.emissive.multiplyScalar(m)}const c=new Pi;return c.arcLengthDivisions=768,c.getPoint=f=>kt(O.lerp(_t-1.8,dt+1.8,f),.062,r?-.68:.7),c}),s=9.8,o=Math.max(...a.map(l=>l.getLength()))/s+1.25;let i;return(l,r=!0)=>{const p=i===void 0?0:O.clamp(l-i,0,.08);i=l,e.forEach((c,f)=>{const m=a[f],{body:h}=c,d=O.euclideanModulo(l+1.12-f*1.55,o)*s/m.getLength();if(h.visible=r&&d<1,!h.visible)return;h.position.copy(m.getPointAt(d));const u=m.getTangentAt(d);h.rotation.set(-Math.asin(u.y),Math.atan2(u.x,u.z),0,"YXZ"),c.drive(p,s/.62,0,!1)})}}const Bt={bankHeight:cl,clearRoad:fl,obscuresBend(t,e,n){if(Math.hypot(t-Xn.x,e-Xn.z)<2+1.6*n)return!0;const a=tt.z-1.43,s=(t-tt.x)/(Do(ho)-tt.x),o=O.lerp(a,ho,s);return s>0&&t<Do(e)-1.55&&Math.abs(e-o)<5.7*s+1.6*n},build(t,e){return hl(t),pl(t,e),ul(t)}};function dl(t,e){const n=document.createElement("canvas");n.width=n.height=192;const a=n.getContext("2d");a.translate(96,80),a.shadowColor=t,a.shadowBlur=20,a.fillStyle="#16132eee",a.strokeStyle=t,a.lineWidth=5,a.lineJoin=a.lineCap="round",a.beginPath(),a.arc(0,0,56,0,Math.PI*2),a.fill(),a.stroke(),a.shadowBlur=10,a.lineWidth=8,a.stroke(new Path2D("M-17 76L0 89L17 76")),a.scale(3.5,3.5),a.translate(-12,-12),a.lineWidth=1.85,a.stroke(new Path2D(e));const s=new io(n);return s.colorSpace=bt,s}function Ga(t,{x:e,z:n}){return t.find(({spot:a})=>Math.hypot(e-a.x,n-a.z)<=a.radius)}function ml(t,e,n,a){e.layers.enable(5);const o=new ie;o.visible=!1,t.add(o);const i=n.map(({spot:l,color:r,icon:p})=>{const c=new is(new rs({map:dl(r,p),depthWrite:!1,fog:!1}));return c.layers.set(5),c.renderOrder=5,c.position.set(l.x,l.y,l.z),o.add(c),c});return{hide(){o.visible=!1},update(l,r){const p=e.position;o.visible=!0,i.forEach((c,f)=>{const m=n[f],{spot:h}=m,g=Math.hypot(p.x-h.x,p.z-h.z),d=O.smoothstep(g,.4,1.1)*(1-O.smoothstep(g,11,17));if(c.visible=d>0,!c.visible)return;c.position.y=h.y+(a?0:.04*Math.sin(2.5*l+f)),c.material.opacity=d;const u=p.distanceTo(c.position);c.scale.setScalar(Math.min(1.18,u*(r===m?.15:.13)))})}}}const yo=[1,-16],Wt=[[[[1,-17],[2,-17],[1,-17],[1,-18]],[[2,-17],[1,-17],[2,-17],[1,-18]],[[1,-17],[1,-16],[2,-17],[1,-18]]],[[[2,-19],[1,-20],[2,-21],[1,-22],[1,-21]],[[1,-19],[2,-19],[1,-20],[2,-21],[1,-21]],[[2,-19],[1,-19],[1,-20],[2,-21],[1,-21]]],[[[0,-22],[-1,-22],[-2,-22],[-2,-20],[-2,-21]],[[0,-21],[-1,-22],[-2,-22],[-2,-20],[-2,-21]],[[0,-21],[-1,-21],[-2,-20],[-2,-22],[-2,-21]]],[[[-2,-22],[-3,-22],[-3,-21],[-3,-23],[-3,-24],[-2,-24]],[[-3,-21],[-3,-20],[-3,-22],[-3,-23],[-3,-24],[-2,-24]],[[-2,-20],[-2,-22],[-3,-22],[-3,-23],[-3,-24],[-2,-24]]],[[[-1,-25],[-1,-26],[-1,-25],[-1,-27],[-1,-28],[0,-28]],[[-1,-25],[-1,-27],[-1,-26],[-1,-27],[-1,-28],[0,-28]],[[-1,-25],[-1,-26],[-1,-28],[-2,-28],[-1,-28],[0,-28]]],[[[1,-28],[2,-28],[3,-27],[3,-28],[4,-28],[4,-26],[3,-26]],[[1,-28],[2,-28],[3,-28],[3,-27],[4,-27],[4,-25],[3,-26]],[[1,-28],[2,-28],[3,-28],[4,-27],[4,-25],[4,-26],[3,-26]]],[[[3,-27],[3,-28],[4,-27],[4,-25],[4,-24],[5,-23],[5,-21]],[[3,-27],[4,-27],[4,-25],[3,-24],[4,-24],[5,-23],[5,-21]],[[4,-27],[4,-28],[4,-26],[4,-25],[4,-24],[5,-23],[5,-21]]],[[[4,-20],[3,-20],[3,-18],[3,-19],[4,-19],[4,-21],[3,-22]],[[4,-20],[5,-19],[4,-19],[3,-19],[3,-18],[3,-20],[3,-22]],[[5,-19],[4,-20],[3,-20],[3,-19],[4,-19],[4,-21],[3,-22]]],[[[4,-21],[3,-20],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[3,-20],[4,-21],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[4,-21],[4,-19],[3,-20],[4,-21],[3,-22],[3,-23],[2,-24],null]]];function ia(t){if(!t)return{x:2.9,z:-39.7};const[e,n]=t;return{x:(e+.5-Math.abs(n%2)*.5)*Mn,z:(n+.5)*yn}}function Zo(t){return t?.[0]===3&&t[1]===-23?{x:7.12,z:-36.75}:ia(t)}function Va(t,e){return!e||Math.abs(e[1]-t[1])>1}function gl(t,e,n=Math.random){const a=Wt[t].filter(s=>s!==e);return a[Math.floor(n()*a.length)]}const ra=[{radius:.104,points:50},{radius:.287,points:25},{radius:.49,points:10}];function vl(t,e){return ra.find(n=>Math.hypot(t,e)<=n.radius)?.points??0}const zs=[[.72,1.67,0],[.28,2.81,.61]],nn=t=>zs.reduce((e,[n,a,s])=>e+n*Math.sin(a*t+s),0),Oa=t=>zs.reduce((e,[n,a,s])=>e-n*Math.cos(a*t+s)/a,0),xl=1.12;function bl(t){const e=Math.max(0,t)/xl%2;return 1-Math.abs(e-1)}const Ao=.65,Hn=.07,Ts=t=>t<Ao-Hn?"low":t>Ao+Hn?"high":"level";function wl(t,e){const n=.66-.29*t,a=.21*e*(1-.53*t),s=1.84*(t-Ao),o=4*(.51-.21*t);return{duration:n,sample(i,l,r,p){return i.copy(l).lerp(r,p),i.x+=a*p*p,i.y+=p*(s+o*(1-p)),i}}}const Yo=2.6,dn=8,Zn=2,Ml=t=>Math.max(0,Math.ceil(t*dn-1e-8)),la=[{at:2.9,type:"rock"},{at:5.15,type:"root"},{at:7.08,type:"log"},{at:8.95,type:"spire"},{at:10.6,type:"root",span:1.04},{at:13.36,type:"rock"},{at:14.75,type:"log"},{at:16.37,type:"root",span:1.54},{at:19.72,type:"spire"},{at:21.46,type:"log"},{at:23.04,type:"root",span:1.8},{at:26.38,type:"rock"},{at:28.24,type:"spire"}],Pn=29.78,yl={log:76,rock:99,spire:215},an=t=>Math.max(0,560*t*(1.12-t)),_s=t=>500+Math.max(0,.45-t)*470,Ds=(t,e,n)=>Math.max(0,t+n*(e-560*n)),As=la.flatMap(({at:t,type:e,span:n=0})=>{if(e==="spire")return[-.65,-.37,0,.32,.55].map(s=>{const o=s+.46,i=o<0?an(.48+o):Ds(an(.48),_s(.48),o);return{at:t+s,y:i+38}});const a=2+Math.round(n/.34);return Array.from({length:a+1},(s,o)=>{const i=-.34+(n+.68)*o/a;return{at:t+i,y:e==="root"?-99:an(.56+i)+38}})});function qa(){let t=0,e=0,n=-1,a=0,s=!1,o=0,i=0,l=0,r=null,p=0;const c=As.map(f=>({...f,taken:!1}));return{pearls:c,get time(){return t},get height(){return e},get score(){return i},get boostAge(){return r===null?-1:n},get bubbles(){return Ml(this.breath)},get breath(){return 1-a/Yo},get pitch(){return n>=0?-.26*Math.cos(Math.PI*n/1.12):0},leap(){return n<0?(l=.2,!1):r!==null?!1:(r=e,p=_s(n),n=0,!0)},tick(f,m){!m&&e>=0&&(s=!1),l>0&&n<0&&e>=-30&&!m&&(n=0,r=null,l=0),l-=f,n>=0?(n+=f,e=r===null?an(n):Ds(r,p,n),n>0&&e===0&&(n=-1)):m&&!s?e=Math.max(-147,e-430*f):e=Math.min(0,e+440*f),a=e<0?Math.min(Yo,a+f):0,a>=Yo-1e-9&&(a=Yo,s=!0),t+=f;for(const d of c)!d.taken&&Math.hypot((t-d.at)*360,e+42-d.y)<53&&(d.taken=!0,i++);const h=la[o];if(!h)return t>=Pn?"finish":null;const g=h.at+(h.span??0)+.185;if(t>g)o++;else if(t>h.at-.185){if(h.type==="root"){if(e>-112)return s?"air":"root"}else if(e<yl[h.type])return h.type}return null}}}const Kt=O.smoothstep,Is=t=>`<button type="button" data-action="replay" aria-keyshortcuts="R"><kbd>R</kbd> ${t}</button>`,Ls=t=>`<button type="button" data-action="leave" aria-keyshortcuts="Escape"><kbd>Esc</kbd> ${t}</button>`,ca=Ls("Leave"),Xa='<svg aria-hidden="true" viewBox="0 0 18 24"><rect x="2" y="1" width="14" height="22" rx="7"/><path d="M9 6v4"/></svg> Click tiles <em></em>'+Is("Show again")+ca,Pt=.12,sn=36,Ha="<kbd>777</kbd> Auto play on · Press again to take over <em></em>"+ca;function Sl(t,e,n,a,{top:s,bottom:o,side:i}){let l=1/0,r=-1/0,p=1/0,c=-1/0;for(const C of e){const{x:M,z:y}=ia(C),w=C?Mn/2:1.62,b=C?yn/2:1.62;l=Math.min(l,M-w),r=Math.max(r,M+w),p=Math.min(p,y-b),c=Math.max(c,y+b)}const f=Math.tan(sn*Math.PI/360),m=Math.tan(Pt+Math.atan(f*(1-2*s))),h=Math.tan(Pt+Math.atan(f*(2*o-1))),g=i?.365:.5,d=r-l+.74;p-=.47,c+=.33;const u=Math.max((c-p)/(m-h),d/(2*f*a*(i?.55:.92)*(Math.cos(Pt)-Math.sin(Pt)*h))),v=(c+p+u*(m+h))/2,x=u*Math.cos(Pt)+(v-(c+p)/2)*Math.sin(Pt);t.set((l+r)/2+(1-2*g)*x*f*a,n+u,v)}function kl({camera:t,scene:e,maze:n,route:a,ui:s,sound:o,record:i,place:l,reduced:r}){const{actor:p,pose:c}=Ci(zi());Ss(p);const f=a.terrace+.04,{tile:m,cat:h,well:g}=n.signal,d=new be(new co(.48,32),new We({color:1052205,opacity:.53,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2;const u=new ie;u.add(p,d),u.traverse(W=>W.layers.enable(Co)),u.visible=!1,e.add(u);const v=new ls,x=new Kn(new le(0,1,0),-f),C=new le,M=new le;let y,w,b,S,z,_,A,P;const I=[];let D,E,B,V;const Z=(W,G,H=0)=>{m.value.z=0,g.value=0,W?m.value.set(...W,G,H):g.value=G};let ee,te,oe,he=!1,ve=0,Re=0,re=0;function Ge(){const{clientWidth:W,clientHeight:G}=s.host||{};oe={w:W,h:G,aspect:t.aspect};const H=s.trailLayout?.()??{top:.07,bottom:.24,side:!1};Sl(C,te,f,t.aspect,H)}function qe(W){t.position.copy(M).lerp(C,W),t.rotation.set(-Math.PI*.5+Pt,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld()}function wt(W){const{x:G,z:H}=Zo(W);u.position.set(G,f,H),p.position.y=0,c(0)}function He(W=!1){A=y?Wt[y-1][0].at(-1):yo,W||(w=gl(y,w)),wt(A),b=0,_=-1,z=0,S="watch",I.length=0,te=[A,...w],Z(A,.15),s.hint(he?Ha:Xa),s.badge("Smush Says",y+1+" / "+Wt.length,y/Wt.length),Me("Watch the floor"),Ge(),M.copy(!y||W?C:t.position),qe(r?1:0)}function Me(W,G=-1){const H=w.map((Y,J)=>'<i class="'+(J<b?"lit":G===J?"pulse":"")+'"></i>');s.caption("<small>"+W+'</small><div class="beats">'+H.join("")+"</div>")}function Xe(){ee=t.layers.mask,t.layers.set(Co),t.fov=sn,n.overhead(1),he=!1,ve=0,Re=0,p.rotation.y=Math.PI,u.visible=!0,y=0,P=0,o.loadVoice(),h.value.set(0,0,0,0),He()}function Ve(){S==="found"?Xe():!he&&["watch","repeat","step"].includes(S)&&He(!0)}function X(W){const G=b?w[b-1]:A;if(!W){P++,z=0,S="miss",Z(G,1,-1),o.miss(),s.caption('<span class="miss">Lost the sequence</span> · Watch again');return}D=Zo(G),E=Zo(w[b]),B=Va(G,w[b]),z=0,V=B?.47:.29,S="step",p.rotation.y=Math.atan2(E.x-D.x,E.z-D.z),Z(w[b],.82,B?1:0),o.note(b)}function fe(W){if(W==="Digit7"||W==="Numpad7"){if(S==="found"||S==="reveal")return;ve=Re>0?ve+1:1,Re=.85,ve===3&&(ve=0,he=!he,re=.3,I.length=0,s.hint(he?Ha:Xa));return}ve=0,W==="KeyR"&&Ve()}function me(W,G,H){if(he||!H||S!=="repeat"&&S!=="step")return;const Y=S==="step"?b+1+I.length:b;if(Y>=w.length)return;v.setFromCamera({x:W,y:G},t);const J=v.ray.intersectPlane(x,new le);if(!J||!n.onFloor(J.x,J.z))return;const[pe,ne]=xr(J.x,J.z),Ce=w[Y],ye=Ce?pe===Ce[0]&&ne===Ce[1]:Math.hypot(J.x-2.9,J.z+39.7)<1.65;S==="step"?I.push(ye):X(ye)}function R(){const W=r?1:Kt(z,.38,1.87);if(g.value=1.6*(1-W),u.visible=W<.09,t.fov=sn+(64-sn)*W,t.updateProjectionMatrix(),n.overhead(1-W),t.position.copy(C).lerp(new le(2.9,f+1.68,-39.7),W),t.quaternion.setFromEuler(new jn(-Math.PI/2+Pt,0,0,"YXZ")).slerp(new es().setFromEuler(new jn(.31,-2.745,0,"YXZ")),W),z<1.77)return;S==="reveal"&&(S="found",i(1),o.meow(),s.badge("Smush Says",Wt.length+" / "+Wt.length,1),s.caption("<small>Smush</small>"+(P?"You took the scenic route. Did you bring fish?":"First try? Fine. You can pet me.")),s.hint(Is("Play again")+Ls("Explore the rotunda")));const G=z-1.77,H=Math.pow(Math.max(0,Math.cos((G-.39)*2.5)),75);h.value.set(Kt(G,0,.41)+.075*Math.sin(G*3),1.15-2*Kt(G,.13,.62),H,G<1.48?Math.abs(Math.sin(G*10)):0)}function U(W){if(z+=W,Re-=W,S==="found"||S==="reveal")return R();if((oe.aspect!==t.aspect||oe.w!==s.host?.clientWidth||oe.h!==s.host?.clientHeight)&&(Ge(),qe(1),M.copy(C)),S==="repeat"&&he){re-=W,re<=0&&X(!0);return}if(S==="watch"){z-W<.63&&qe(r?1:Kt(z,0,.63));const G=.69-y*.033,H=(z-.84)/G,Y=Math.floor(H);if(Y<0)return;if(Y>=w.length){S="repeat",re=.35,Z(A,.22),Me("Your turn · Click in order");return}Y!==_&&(_=Y,o.note(Y),Me("Watch the floor",Y));const J=H-Y;Z(w[Y],.86*(1-Kt(J,.52,.95)),Va(Y?w[Y-1]:A,w[Y])?1:0)}else if(S==="step"){const G=Math.min(1,z/V),H=Kt(G,0,1);if(u.position.set(O.lerp(D.x,E.x,H),f,O.lerp(D.z,E.z,H)),p.position.y=Math.sin(G*Math.PI)*(B?.92:.1),c(Math.sin(G*Math.PI*(B?1:2)),B?.46*Math.sin(G*Math.PI):0),G<1)return;b++,b<w.length?(S="repeat",re=.08,Me("Keep going"),Z(w[b-1],.23),I.length&&X(I.shift())):(z=0,y++,S=y===Wt.length?"reveal":"saved",S==="reveal"?(he=!1,t.layers.mask=ee,s.clearTrailLayout?.(),o.win(),s.caption(),s.hint(ca)):(o.note(6),s.caption("<b>✓</b> Saved")))}else(S==="saved"&&z>.54||S==="miss"&&z>.88)&&He()}return{start:Xe,key:fe,point:me,update:U,replay:Ve,prepare(W){const G=t.clone(),{x:H,z:Y}=Zo(yo);G.layers.set(Co),G.position.set(H,f+6,Y),G.rotation.set(-Math.PI/2,0,0);const J=W.passes[0],pe=J.camera;J.camera=G,u.position.set(H,f,Y),u.visible=!0;try{W.render()}finally{u.visible=!1,J.camera=pe}},spot:{...ia(yo),y:f+1.16,radius:1.95},idle:W=>Z(yo,.18+.1*Math.sin(W*2)),stop(){t.layers.mask=ee,s.clearTrailLayout?.(),n.overhead(0),u.visible=!1,Z(yo,0),h.value.set(0,0,0,0),S==="found"&&l(2.9,-39.7,-2.745,.31)}}}function Pl(t){if(!t)return;const e=t.createGain(),n=t.createGain();e.connect(t.destination),n.connect(t.destination),n.gain.value=.55;const a=cn(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e),s=cn(t,new URL("/gs-not-so-tiny-game/assets/leaf-air-pop-D7W4M3qU.ogg",import.meta.url),n);return{dive(){a.stop(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(.08,t.currentTime),a.play(.12,1,{offset:.07})},pop(o){const i=2**((dn-1-o)/12);s.stop(),s.play(.08,i,{offset:.03,duration:.23})},surface(){s.stop(),e.gain.setTargetAtTime(0,t.currentTime,.035)},stop(){a.stop(),s.stop()}}}const Za=`
  varying vec2 screen;
  void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function Cl(t,e,n){const a=Pe(472),s={value:0},o={value:0},i={value:0},l={value:new Ie},r=j(t,new Ne(2,2),new Se({uniforms:{panorama:{value:e},span:l,time:o,scroll:i,twilight:s},depthWrite:!1,vertexShader:Za,fragmentShader:`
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
    }`}));r.frustumCulled=!1,r.renderOrder=-100;const p=ds().children[0],c=j(t,new Ne(2,2),new Se({uniforms:{span:l},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),0,0,-3.65);c.frustumCulled=!1,c.renderOrder=-2;const f=[];for(const[h,g,d,u]of[[-18,2.47,9986715,.058],[-13,2.04,5455738,.11],[-8,1.53,1975885,.19]]){const v=new Ne(1,1);v.translate(0,.5,0);const x=new We({map:p.material.map,alphaTest:.24,color:8558014});x.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb=diffuseColor.rgb*.38+vec3(${new K(d).toArray().join(",")})*(1.-.38*vMapUv.y);`)},x.customProgramCacheKey=()=>String(d);const C=new ct(v,x,120),M=new Lt;for(let y=0;y<120;y++){const w=y*.28,S=g*(.75+.23*Math.sin(w*.9+h)+.13*Math.cos(w*1.7+h))*(.81+.32*a());M.scale.set(S*(.52+.23*a()),S,1),M.position.set(w+a()*.21,-.14,h+a()*.49),M.rotation.z=(a()-.5)*.15,M.updateMatrix(),C.setMatrixAt(y,M.matrix)}for(let y=-1;y<=1;y++){const w=y?C.clone():C;t.add(w),f.push({trees:w,offset:y*33.6,speed:u})}}const m=new sa({uniforms:{tDiffuse:{value:null},span:l,time:o,scroll:i},vertexShader:Za,fragmentShader:`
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
    }`});return Object.assign(m.uniforms,{span:l,time:o,scroll:i}),{water:m,update(h,g,d,u,v){s.value=O.smoothstep(v,3,Pn),l.value.set(d,u),o.value=h*(n?.4:1),i.value=g;for(const{trees:x,offset:C,speed:M}of f)x.position.x=C-g*M%33.6}}}const ft=(t,e=.78)=>oa(new Le({color:t,roughness:e,side:Be}),t,!1,!0),Io=ft("#737982"),po=ft("#88472f",.56),go=ft("#6d9047"),rn=ft("#4b292a"),zl=ft("#D58B4F"),At=ft("#74ac37"),mn=ft("#35723b"),Rs=ft("#ce80bb"),Tl=ft("#1a7474"),Ya=ft("#092938"),Wn=new We({color:new K(2.6,1.42,.32),side:Be});function Vt(t,e,n,a=po){const s=new Qe(e),o=e.length*4,i=24,l=new $e(s,o,1,i,!1),r=l.attributes.position;for(let p=0;p<=o;p++){const c=p/o*(n.length-1),f=Math.min(n.length-2,Math.floor(c)),m=s.getPointAt(p/o),h=O.lerp(n[f],n[f+1],c-f);for(let g=0;g<=i;g++){const d=g*2*Math.PI/i,u=p*(i+1)+g,v=h*(1+.075*Math.sin(d*9+c*.93)+.046*Math.sin(d*3-c)),x=L().fromBufferAttribute(r,u).sub(m).multiplyScalar(v).add(m);r.setXYZ(u,x.x,x.y,x.z)}}l.computeVertexNormals(),j(t,l,a)}function It(t,e,n,a,s,o,i){const l=[],r=[];for(let p=0;p<12;p++){const c=p*2.4,f=s*(.52+.57*i()),m=f*.105,h=Math.cos(c)*s*.86;for(let g=0;g<=5;g++){const d=g/5,u=l.length/3,v=e+h*d**1.5,x=n+f*d-.58*Math.abs(h)*d*d,C=a+Math.sin(c)*s*d*.58,M=m*Math.sin(.07+d*3.07);if(l.push(v-M,x,C,v,x+.45*M,C+.57*M,v+M,x,C),g)for(let y=u;y<u+2;y++)r.push(y-3,y-2,y,y,y-2,y+1)}}j(t,vt(l,r),o)}function fa(t,e,n,a,s){It(t,e,n,a,.28,mn,s);for(let o=-1;o<=1;o++){const i=.3+.26*s(),l=o*.15;ke(t,L(e,n,a),L(e+l,n+i,a),.011,.005,At);for(let r=0;r<9;r++){const p=.047-.003*r,c=.53+r*.06;xe(t,e+l*c+.026*Math.cos(r*2.7),n+c*i,a+.03*Math.sin(r*2.7),p,p*1.2,p,Rs,s)}}}function Es(t,e){const n=.82+e()*.09;for(const s of[-1,1]){const o=s*.31,i=s<0?.22+e()*.11:.39+e()*.14,l=xe(t,o,-1.48,-.18,.58,1.97,.62,Io,e);l.rotation.set(-.06,e()*.65,.27*s),xt(l,e(),e(),i*.8,e())}const a=xe(t,.04,n-.78,.17,.63,.87,.61,Io,e);xt(a,e(),e(),.65,e()),a.rotation.set(-.08,.3,.23);for(let s=0;s<9;s++){const o=e()*.61-.41;xe(t,o,n-.1+o*.41,.07+e()*.3,.17,.082,.24,go,e)}It(t,-.17,n-.15,.16,.31,At,e)}const _l=new We({color:new K(.46,2.7,2.25),side:Be});function Dl(t,e){Es(t,e);const n=xe(t,0,.7,-.16,.66,1.47,.67,Io,e);xt(n,e(),e(),.31,e()),n.rotation.set(-.04,.18,.07);const a=xe(t,.45,.45,-.07,.47,.92,.6,Io,e);xt(a,e(),e(),.48,e()),a.rotation.set(.1,.32,-.19),It(t,.57,1.12,.14,.41,At,e);for(let s=0;s<8;s++){const o=e()*.6-.4;xe(t,o,1.97+.13*o,.03+e()*.17,.21,.1,.26,go,e)}It(t,-.19,1.96,.11,.25,At,e);for(const s of[.84,1.12]){const o=vt([-.25,0,0,0,.17,0,.25,0,0,.25,-.11,0,0,.05,0,-.25,-.11,0],[0,1,4,0,4,5,1,2,3,1,3,4]);j(t,o,_l,0,s,.89)}}function Fs(t,e){const n=.22+e()*.38;Vt(t,[L(1,10,0),L(1,5,0),L(n,3,0),L(-.12,1.54,0),L(.04,.7,0),L(.14,-.31,0)],[1.34,1,.55,.51,.45,.06]);for(const a of[-1,1]){Vt(t,[L(.04,1.48,.1),L(a*.36,.89,.21),L(a*.64,.48,.22),L(a*.58,-.02,.25),L(a*.3,-.4,.26)],[.32,.24,.136,.086,.012]),Vt(t,[L(.29,2.76,0),L(a*.72,3.25,0),L(a*1.24,3.94,.1),L(a*2.5,4.36,.08)],[.39,.3,.14,.018]);for(let s=0;s<4;s++){const o=a*(.4+e()*.48),i=1.01+.44*e(),l=new Qe([L(a*.22,i+.66,.33),L(o,i,.48),L(o+.08,i-.35,.46),L(o,i-.78,.44)]);j(t,new $e(l,18,.01,5,!1),mn);for(let r=1;r<=9;r++){const p=l.getPointAt(r/9);xe(t,p.x+(r%2?.042:-.042),p.y-.044,p.z,.043,.099,.025,r%3?mn:At,e).rotation.set(.12,0,r%2?.65:-.65)}}for(let s=0;s<15;s++){const o=so(t,a*(1.14+e()*.7),3.83+.085*s,1.22+1.17*e(),.52+e()*.47,.4+e()*.43,.16,"#b1df72");o.rotation.x=.21+e()*.49,o.position.x=a*(.3+e()*.56)}}for(let a=0;a<8;a++){const s=a*.72;xe(t,.57*Math.cos(s),1.04+.32*e(),.47*Math.sin(s),.28,.17,.16,go,e)}fa(t,.23,1.21,.55,e)}function Al(t,e,n){for(const s of[0,n]){const o=new ie;Fs(o,e),o.scale.set(s===0?1:-1,.92+.14*e(),1),o.position.x=s,t.add(o)}const a=s=>Math.sin(s/n*Math.PI);for(const s of[-1,1]){const o=[],i=[];for(let l=0;l<=12;l++){const r=n*l/12,p=Math.sin(r*2.9)*s;o.push(L(r,.14+.62*(1-a(r))**3+.105*p,.06+s*.21*Math.cos(r*2.9))),i.push(.27+.11*Math.cos(r*1.9+s)**2)}Vt(t,o,i,s===1?po:rn)}for(let s=.43;s<n-.25;s+=.31+e()*.13){const o=.46+.53*(1-a(s))**3+.09*e();xe(t,s,o,.12,.38,.15,.34,go,e),e()<.22?fa(t,s,o+.07,.23,e):It(t,s,o+.07,.2,.18+e()*.33,At,e);const i=e()-.5;Vt(t,[L(s,o,.22),L(s+i*.48,.18,.41),L(s+i*.76,-.04,.37),L(s+i,-.19-e()*.22,.29)],[.105,.091,.047,.006],po)}}function Il(t,e){const n=new ie;t.add(n),n.rotation.set(-.035,-.61,.18),Vt(n,[L(0,0,-1.63),L(-.04,.012,-.65),L(.024,.01,.3),L(0,0,.62)],[.59,.56,.555,.51]);for(let a=0;a<23;a++){const s=a*2.399,o=Math.cos(s),i=Math.sin(s);Vt(n,[L(o*.55,i*.55,-1.61),L(o*.53-.05,i*.52,-.43),L(o*.51+.06,i*.51,.37),L(o*.48,i*.48,.61)],[.045,.07,.049,.026],a%4?po:rn)}j(n,new co(.53,48),rn,0,0,.623),j(n,new co(.47,48),zl,0,0,.635);for(let a=0;a<7;a++){const s=j(n,new ot(.051+a*.059,.009,5,42),rn,.028,0,.642);s.scale.y=.87+e()*.19}ke(n,L(0,.39,0),L(-.24,.78,.02),.13,.069,po);for(let a=0;a<9;a++)xe(t,.11+e()*.64,.47,-.17,.23,.13,.29,go,e);It(t,.26,.52,-.07,.21,At,e)}function Ll(t,e,n){const a=new ie;for(let o=0;o<54;o++){const i=o*.48,l=n===0?.02+.158*Math.sin(i*1.78)+.09*Math.cos(i*2.6):n===1?-2.87:-3.38,r=.27+.4*e();xe(a,i,l-.36,e()*.45,.45+r,.4+r*.64,.49,n===2?Ya:Io,e),n===0?(xe(a,i,l+.085,.42,r+.18,.18,.29,go,e),o%4===0?fa(a,i,l+.17,.48,e):It(a,i,l+.22,.39,.13+e()*.36,o%2?At:mn,e)):It(a,i,l+.08,.38,.34+e()*.55,n===1?Tl:Ya,e)}const s=t(a);if(!n)for(const o of s.children){const i=o.geometry.attributes.position;for(let l=0;l<i.count;l++)i.setY(l,Math.max(-.041,i.getY(l)))}return s}function Rl(){const t=new ie;for(const n of[0,2.7])ke(t,L(n,-3.7,0),L(n,3.1,0),.047,.039,po),j(t,new uo(.11),Wn,n,3.1,0).scale.y=1.55;const e=new Qe([L(0,3,0),L(1.35,2.74,0),L(2.7,3,0)]);j(t,new $e(e,24,.012,6,!1),Wn);for(let n=0;n<9;n++){const a=e.getPointAt(n/9),s=e.getPointAt((n+1)/9);j(t,vt([...a.toArray(),...s.toArray(),a.x+.13,a.y-.37,.05],[0,1,2]),n%2?Rs:Wn)}return t}function El(t,e){const n=[],a=[],s=[];for(const[c,f]of[[-.24,.008],[-.17,.065],[-.07,.079],[.08,.052],[.185,.018],[.28,.085]]){const m=n.length/3;for(let h=0;h<10;h++){const g=h*.2*Math.PI,d=Math.sin(g);if(n.push(c,d*f,Math.cos(g)*f*(c>.2?.12:.6)),s.push(...new K(1524327).lerp(new K(7256490),.53-d*.46).toArray()),m){const u=m+h,v=m+(h+1)%10;a.push(u-10,v-10,u,v-10,v,u)}}}const o=vt(n,a);o.setAttribute("color",new de(s,3));const i=new Le({vertexColors:!0,roughness:.33,metalness:.38,side:Be}),l=new ct(o,i,7),r=new Lt,p=Array.from({length:l.count},(c,f)=>[f*.38,e()*.43,e()*.37+.63]);return t.add(l),l.frustumCulled=!1,(c,f,m)=>{const h=m+5,g=m*.5+1-(c*.47+f*.57)%h;p.forEach(([d,u,v],x)=>{const C=f*2.2-x*.85;r.rotation.set(0,.41*Math.sin(5*C),.125*Math.cos(C)),r.scale.setScalar(v),r.position.set(g+d,-1.96+u+.105*Math.sin(C),-2.1-.11*x),r.updateMatrix(),l.setMatrixAt(x,r.matrix)}),l.instanceMatrix.needsUpdate=!0}}function Fl(t,e){const n=Pe(817),a=[];for(const[l,r,p]of[[0,.32,-4.5],[1,.65,-3],[2,1.18,2.8]]){const c=Ll(e,n,l);for(let f=-1;f<=1;f++){const m=f?c.clone():c;t.add(m),m.position.z=p,a.push({group:m,offset:f*25.92,rate:r})}}const s=la.map(({type:l,at:r,span:p=0})=>{const c=new ie;return p?Al(c,n,p*3.6):{root:Fs,log:Il,rock:Es,spire:Dl}[l](c,n),{at:r,span:p,group:e(c)}}),o=e(Rl());s.push({at:Pn,group:o});for(const{group:l}of s)t.add(l),l.position.z=-1.3;const i=El(t,n);return(l,r,p,c,f)=>{i(l,f,c);for(const{group:m,offset:h,rate:g}of a)m.position.x=h-l*g%25.92;for(const{at:m,group:h,span:g=0}of s)h.position.x=r+m*p-l-(h===o?1.35:0),g&&(h.scale.x=p/3.6),h.visible=h.position.x<c/2+3&&h.position.x+g*p>-c/2-3,h.visible&&h!==o&&(h.position.y=.023*Math.sin(3.4*f+m))}}function Bl(t){const e=As.length,n=new Ne(1.14,1.14),a=new Ti(new Float32Array(e),1);n.setAttribute("fade",a);const s=new Se({transparent:!0,depthWrite:!1,blending:gt,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),r=new To(s,l);r.frustumCulled=!1,t.add(r);const p=Array.from({length:158},()=>[n(),n(),n()]);let c=[];return{reset(){c=[]},splash(f=0){if(!e)for(let m=0;m<24;m++)c.push({height:f,x:n()*1.54-.77,vx:4.6*(n()-.68),vy:f?n()*1.5-.6:.75+n()*2.9,age:0})},update(f,m,h,g,d,u,v,x){let C=0;function M(y,w,b,S){C!==a&&(o.setXYZ(C,y,w,b),i.setX(C++,S*x))}for(const[y,w,b]of p){const S=O.euclideanModulo(y-m*(.1+.45*b)/h,1),z=u?(w+.29*f)%1*6-1:w*6.5-2.92+.18*Math.sin(y*49+f*1.1);M((S-.5)*h,z,u?1:-2,(z>0?10:6)*(.38+b)*(.82+.24*Math.sin(5*f+50*b)))}if(d<.01)for(let y=0;y<18;y++){const w=(y/18+f*1.67)%1,b=d<-.2?d+.24+w*.85+.12*Math.sin(y*31):.025+.137*Math.sin(Math.PI*w)*Math.cos(y*2.43);M(g-.62-1.87*w,b,1,(1-w)*10)}for(const y of c)y.age+=v,M(g+y.x+y.age*y.vx,y.height+y.age*(y.vy-4.5*y.age),1,14*(1-y.age));c=c.filter(y=>y.age<.81),o.needsUpdate=i.needsUpdate=!0,s.setDrawRange(0,C)}}}function Ul({environment:t,panorama:e,bake:n,rider:a,reduced:s}){const o=new Yn,i=new ss(-7,7,4.4,-3.6,.1,42);i.position.z=8,o.environment=t,o.environmentIntensity=.78;const l=Cl(o,e,s),r=new hn(16765081,3.1),p=new hn(11987199,3.8);r.position.set(4,5,1),p.position.set(-2,3,-4),o.add(r,p,new cs(16768508,4506863,1.03));const c=Fl(o,n),f=Bl(o),m=Wl(o,s);let h=0;function g(d,u,v,x,C,M,y){if(!(M>0&&Number.isFinite(M)))return;const w=Math.max(9,8*M),b=w/M;(w!==h||i.top!==b*.55)&&(h=w,i.left=-w/2,i.right=w/2,i.top=b*.55,i.bottom=-b*.45,i.updateProjectionMatrix());const S=-.265*w,z=O.clamp(w*.26,3.1,4.2),_=d.time*z;l.update(u,_,w,b,d.time),c(_,S,z,w,u),f(d,u,S,z,w);const A=d.height/100,P=v==="lost",I=v==="finish",D=s?0:.036*Math.sin(4.9*u);a.root.position.set(S,A+.087+D,.05),a.root.rotation.z=s?0:P?-.36*Math.min(1,x*3):A>0?-d.pitch:D*1.5;const E=P?1:A>0?Math.abs(d.pitch)*3.65:A<-.1?.68:0;a.pose(u,E,s||P||I?-1:d.boostAge),m.update(u,_,w,S,A,I,C,y/b/85)}return{draw:g,mount(){o.add(a.root)},reset:m.reset,splash:m.splash,compile(d,u){return fs(d,i,o,{outputTarget:u})},render(d){const[u,v]=d.passes,x=u.scene,C=u.camera,{strength:M,threshold:y}=v;u.scene=o,u.camera=i,v.strength=.48,v.threshold=.83,d.insertPass(l.water,1);try{d.render()}finally{d.removePass(l.water),u.scene=x,u.camera=C,v.strength=M,v.threshold=y}}}}const Qo=new Lo({color:3560038,roughness:.61,metalness:.08,clearcoat:.17,clearcoatRoughness:.42,sheen:.7,sheenColor:7386542,sheenRoughness:.69}),Un=new Le({color:15116645,metalness:.25,roughness:.46}),Nl=new We({color:16775642}),jl=new Lo({color:1052438,roughness:.13,clearcoat:1}),Gl=new Lo({color:13107189,roughness:.08,metalness:.55,clearcoat:1}),Qa=new Ht(1,32,22),Bs=new Ht(1,12,9);function Ut(t,e,n,a,s,o,i,l,r=Bs){const p=j(t,r,e,n,a,s);return p.scale.set(o,i,l),p}function Vl(t){const a=L(0,1,0),s=new ie,o=new ie,i=[];s.name="Smush · river spider",s.rotation.y=-2.2,s.scale.setScalar(3.56),_i((b,S,z,_,A)=>{b<0?Ut(o,Qo,0,S+.011,b-.008,z*1.31,_*1.3,A*1.12,Qa):Ut(o,Qo,0,S,b,z*1.07,_,A*.93,Qa)},(b,S,z,_)=>{const A=_.clone().applyAxisAngle(a,-2.2).multiplyScalar(3.0616),P=A.x/1.15,I=Nt(P,1).z-.07*P*P,D=.91*Math.tanh(1.25*(A.z-.07*P*P)/I),E=Nt(P,D).divideScalar(3.56).applyAxisAngle(a,2.2);z.copy(E).multiplyScalar(.88),z.y=E.y+.018,S.lerp(z,.11);const B=a.clone().cross(S).normalize();i.push({hip:b,knee:S,ankle:z,toe:E,hinge:B})});for(const b of[-1,1]){Ut(o,jl,b*.017,.079,-.091,.013,.014,.011),Ut(o,Nl,b*.017+.003,.085,-.101,.0034,.0034,.002),Ut(o,Un,b*.031,.06,-.08,.008,.004,.006);for(let S=0;S<3;S++)Ut(o,Un,b*.028,.106,.025+.016*S,.005,.003,.011).rotation.set(-.14,b*.52,-b*.57)}const l=t(o);s.add(l);function r(b,S){const z=new ct(b,S,8);return z.instanceMatrix.setUsage(Di),s.add(z),z}const p=L(),c=new Lt;function f(b,S,z=Qo,_=0,A=1){const P=new Ye(S,b,A-_,12).translate(0,(_+A)/2,0),I=r(P,z);return(D,E,B)=>{p.subVectors(B,E),c.scale.y=p.length(),c.position.copy(E),c.quaternion.setFromUnitVectors(a,p.normalize()),c.updateMatrix(),I.setMatrixAt(D,c.matrix),D===7&&(I.instanceMatrix.needsUpdate=!0)}}const m=f(.009,.007),h=f(.007,.0045),g=f(.0045,.0026),d=f(.0071,.00687,Un,.08,.145),u=r(Bs,Qo),v=new Dt,x=L(),C=L(),M=L(),y=L();function w(b,S,z){l.position.y=.017+.003*Math.sin(4*b)-.021*S,l.rotation.x=.035*Math.sin(b*3)-.14*S;for(const[_,{hip:A,knee:P,ankle:I,toe:D,hinge:E}]of i.entries())x.copy(A).applyQuaternion(l.quaternion).add(l.position),C.copy(P),C.y+=.004+.003*Math.sin(4*b+_*1.5)-.019*S,C.x*=1+.08*S,M.copy(I),y.copy(D),z&&(y.sub(I).applyAxisAngle(E,1.84*z),M.sub(C).applyAxisAngle(E,1.07*z),C.sub(x).applyAxisAngle(E,-.28*z).add(x),M.add(C),y.add(M)),m(_,x,C),h(_,C,M),d(_,C,M),g(_,M,y),u.setMatrixAt(_,v.makeScale(.0075,.0075,.0075).setPosition(C));u.instanceMatrix.needsUpdate=!0}return{spider:s,pose:w}}function Nt(t,e){const n=.79*Math.pow(Math.max(0,1-t*t),.8)*(1-.22*t),a=.15*t*t+.05*t**5+.1*e*e*(1-t*t);return L(1.15*t,a+.009*e*Math.sin(18*t),e*n+.07*t*t)}function Ol(t){const e=new ie,n=[],a=[],s=[],o=new Le({color:12773233,roughness:.48}),i=new Le({vertexColors:!0,side:Be,roughness:.61}),l=new K(1464103),r=new K(9030441);for(let f=0;f<=64;f++)for(let m=0;m<=24;m++){const h=f/32-1,g=m/12-1,d=f*25+m,u=Nt(h,g);n.push(...u.toArray());const v=.25+.25*Math.abs(g)+.23*h*h+.18*Math.sin(19*h-4*Math.abs(g)),x=1-.79*Math.exp(-4*u.x**2-6*u.z**2);s.push(...l.clone().lerp(r,v).multiplyScalar(x).toArray()),f&&m&&a.push(d-26,d-25,d,d-26,d,d-1)}const p=vt(n,a);p.setAttribute("color",new de(s,3)),j(e,p,i);function c(f,m){const h=new Qe(f);j(e,new $e(h,f.length*2,m,5,!1),o)}c([L(-1.38,.26,-.015),L(-1.24,.153,.02),...Array.from({length:17},(f,m)=>Nt(m/8-1,0))],.018);for(const f of[-1,1]){c(Array.from({length:33},(m,h)=>Nt(h/16-1,f)),.009);for(let m=0;m<9;m++){const h=-.9+.194*m;c(Array.from({length:7},(g,d)=>Nt(h+.27*(1-h*.35)*(d/6)**1.4,f*d/6)),.005)}}for(const[f,m,h]of[[-.74,.34,.053],[-.66,.53,.026],[.56,.73,.04],[.63,.74,.019],[.76,-.64,.029]]){const g=Nt(f,m);Ut(e,Gl,g.x,g.y+h*.52,g.z,h,h*.76,h)}return t(e)}function ql(t){const e=new ie,n=new ie,{spider:a,pose:s}=Vl(t),o=.29;a.position.y=-o,n.add(a),e.add(Ol(t),n),e.rotation.x=.335;function i(l,r,p=-1){const c=O.clamp(p/.68,0,1),f=O.smoothstep(c,0,.3)*O.smoothstep(1-c,0,.3);n.position.y=o+.44*4*c*(1-c),n.rotation.z=-2*Math.PI*O.smoothstep(c,.05,.95);const m=Math.max(0,1-Math.abs(p-.7)/.12);s(l,Math.max(r,.91*m),f)}return i(0,0),{root:e,pose:i}}function Xl({scene:t,camera:e,canvas:n,panorama:a,bake:s,ui:o,sound:i,getAudio:l,record:r,reduced:p}){const c=ql(s),f=new ie;t.add(f),f.add(c.root),f.rotation.y=.65,f.scale.setScalar(.41);const m={x:-5.49,y:.67,z:5.38,radius:2.45};function h(I){f.position.set(m.x,-.18+Math.sin(I*2)*.024,m.z+.048*Math.cos(I*1.2)),f.rotation.z=Math.sin(I*1.9)*.06,c.pose(I,0)}h(0);const g="<span><kbd>Space</kbd> Jump · Tap again in midair</span> <em></em> <span>Hold <kbd>S</kbd> or <kbd>↓</kbd> Dive<span> · Release for air</span></span> <em></em> <span><kbd>R</kbd> Restart</span> <span><kbd>Esc</kbd> Leave</span>";let d,u,v,x,C,M,y,w;function b(){d??=Ul({environment:t.environment,panorama:a,bake:s,rider:c,reduced:p}),d.mount()}function S(){c.root.position.set(0,0,0),c.root.rotation.z=0,f.add(c.root),h(0)}function z(I){b();try{d.draw(qa(),0,"ready",0,0,e.aspect,n.height),d.render(I)}finally{S()}}function _(){b(),u??=Pl(l()),u?.stop(),v=qa(),x="ready",C=M=w=0,y=!1,o.hint(g),o.caption("<small>Collect the fireflies</small>Double jump over tall rocks. Dive under roots."),d.reset(),P(0,new Set)}function A(I){if(I==="KeyR")return _();x==="run"&&["KeyW","Space","ArrowUp"].includes(I)&&v.leap()&&(d.splash(v.height/100),i.tone(415,1040,.042,.28,0,"triangle"))}function P(I,D){if(C+=I,M+=I,x==="ready"&&C>1.26&&(x="run",o.caption(),i.note(2)),x==="run"){y=D.has("KeyS")||D.has("ArrowDown");const E=v.height,B=v.bubbles,V=v.tick(I,y);for(v.bubbles<B&&v.bubbles<=Zn&&u?.pop(v.bubbles);w<v.score;)i.note(2+w%3),w++;E===0&&v.height>0&&i.tone(260,650,.043,.29,0,"triangle"),E<0!=v.height<0?(d.splash(),v.height<0?u?.dive():u?.surface()):E>0&&v.height===0&&(d.splash(),i.tone(170,440,.055,.21),i.tone(550,830,.024,.13,.065)),V&&(C=0,x=V==="finish"?"finish":"lost",d.splash(),x==="finish"?(i.win(),r(w,v.pearls.length),o.caption("<small>"+w+" / "+v.pearls.length+" fireflies</small>"+(w===v.pearls.length?"A perfect run!":"Made it downstream!"))):(u?.surface(),i.miss(),V==="air"?o.caption("Out of air! Dive a little later."):V==="root"?o.caption(y?"Dive a little earlier.":"Hold <b>S</b> until the last root passes."):V==="spire"?o.caption("Tap <b>Space</b> again in midair to clear the tall rock."):o.caption("Jump just before the "+(V==="rock"?"rocks":"log"))),o.hint("<kbd>R</kbd> Restart <em></em> <kbd>Esc</kbd> Back to shore"))}o.air(x==="run"?v.bubbles:null),o.badge("Leaf of Faith","✦ "+w+" / "+v.pearls.length,v.time/Pn),d.draw(v,M,x,C,I,e.aspect,n.height)}return{idle:h,prepare:z,start:_,key:A,update:P,spot:m,compile(I,D){b();try{return d.compile(I,D)}finally{S()}},point(I,D,E){E&&((x==="finish"||x==="lost")&&C>.34?_():A("Space"))},render(I){d.render(I)},stop(){u?.stop(),S()}}}const $a="#100e21",Hl={low:"#ffca70",level:"#79ffe1",high:"#ff8875"};function Zl(t,e,n,a){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","ag-dart-guide"),s.setAttribute("aria-hidden","true"),s.style.display="none",s.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="arc">
        <path stroke="${$a}" stroke-width="7" stroke-opacity=".83"/>
        <path stroke="#fffbed" stroke-width="4"/>
      </g>
      <g class="timing" stroke-dashoffset="-4">
        <circle pathLength="100" stroke="${$a}" stroke-width="6.5"/>
        <circle pathLength="100" stroke="currentColor" stroke-width="3"/>
      </g>
    </g>`,t.prepend(s);const o=s.querySelector(".timing"),i=s.querySelector(".arc"),l=new Dt,r=new le;function p(c,f,m,h,g){const d=t.clientWidth,u=t.clientHeight,v=Math.max(.84,Math.min(1.36,Math.min(u,d*1.45)/680));l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(e.matrixWorld);const x=()=>((1+r.x)*d*.5).toFixed(2),C=()=>((1-r.y)*u*.5).toFixed(2);s.style.display="block",r.copy(m).applyMatrix4(l),o.setAttribute("transform","translate("+x()+" "+C()+") scale("+v+")"),o.style.display=g?"":"none",i.style.opacity=g?"1":".72";const M=Ts(h);s.style.color=Hl[M],o.setAttribute("stroke-dasharray",M==="level"?"none":"17 8");const y=23+(a?0:38*Math.abs(h-Ao));for(const b of o.children)b.setAttribute("r",y);let w="";for(let b=0;b<=24;b++)f.sample(r,m,c,b/36).applyMatrix4(l),w+=(b?"L":"M")+x()+" "+C();i.setAttribute("stroke-dasharray",".1 "+15*v);for(const b of i.children)b.setAttribute("d",w)}return{show:p,hide(){s.style.display="none"}}}const zo=2.46,Ws=.118,Ka=Ws+.002,to=-17.4,Ot=-1.62,So=2.65,Ja=(t,e)=>t<-13.25&&t>-19.15&&Math.abs(e-Ot)<2.18,Yl=(t,e)=>Math.hypot(t-to+.56,e-Ot+1.4)<.63||Math.abs(t-to-.05)<.37&&e>Ot-1.97&&e<Ot+1.47,ln=["#88ffe4","#ffae75","#ff90c4"],Nn="<kbd>Mouse</kbd> or <kbd>Arrows</kbd> Aim <em></em> Hold <kbd>Click</kbd> or <kbd>Space</kbd> <em></em> Release to throw <em></em> <kbd>Esc</kbd> Leave",Ql='<span class="ag-level"></span> Level power <em></em> Power cycles <em></em> Release to throw <em></em> <kbd>Esc</kbd> Leave';function Us(t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const a=new io(n);return a.colorSpace=bt,a.anisotropy=8,{ctx:n.getContext("2d"),material:new We({map:a})}}function $l(){const{ctx:t,material:e}=Us(1024,1024);t.translate(512,512),t.scale(1e3,1e3),t.fillStyle="#182839",t.fillRect(-.512,-.512,1.024,1.024);const n=[["#ff5642","#e23e35"],["#1f827c","#295c5e"],["#f7b369","#933e38"]],a=(i,l,r)=>{t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.strokeStyle=l,t.lineWidth=r,t.stroke()},s=Math.PI/10;for(let i=2;i>=0;i--){const l=ra[i].radius;for(let r=0;r<20;r++)t.rotate(s),t.beginPath(),t.moveTo(0,0),t.arc(0,0,l,-s/2,s/2),t.fillStyle=n[i][r%2],t.fill();a(l,"#1b1b28",.015),a(l,"#ffdb89",.004)}const o=Pe(765);for(let i=0;i<18e3;i++){const l=Math.sqrt(o())*.486,r=o()*Math.PI*2;t.fillStyle=i%2?"#fff7be2d":"#32181740",t.fillRect(l*Math.cos(r),l*Math.sin(r),.0015,.0035)}for(let i=0;i<10;i++)t.rotate(2*s),t.fillStyle="#ffe4aa",t.fillRect(-.004,-.46,.008,.034),t.fillStyle="#202339",t.fillRect(-.004,-.245,.008,.029);return t.fillStyle="#172030",t.beginPath(),t.arc(0,0,.039,0,2*Math.PI),t.fill(),a(.039,"#ffe5a4",.005),e}function Kl(t,e,n,a,s,o){const i=gs(174,4.2);i.position.set(1.4,-.17,-.56),t.add(i);const l=(h,g,d)=>{const u=new Qe(h),v=h.length*5,x=new $e(u,v,1,10,!1),C=x.attributes.position;for(let M=0;M<=v;M++){const y=M/v,w=u.getPointAt(y),b=O.lerp(g,d,y)*(1+.05*Math.sin(y*22));for(let S=M*11;S<(M+1)*11;S++){const z=L().fromBufferAttribute(C,S).lerp(w,1-b);C.setXYZ(S,z.x,z.y,z.z)}}return x.computeVertexNormals(),j(t,x,e),u},r=l([L(1.43,2.1,-.47),L(.79,2.47,-.24),L(.33,2.63,.03),L(-.05,2.65,.08),L(-.61,2.62,.09),L(-1.22,2.68,.06),L(-1.85,2.87,-.29)],.203,.032),p=l([L(-.69,2.63,.09),L(-1.12,2.8,.18),L(-1.95,2.76,.56)],.082,.021),c=Pe(108);for(let h=0;h<24;h++){const g=(h%3?r:p).getPointAt(.69+.31*c()),d=so(t,-.58-c()*2.7,0,.58+.75*c(),.25+.12*c(),.33+.48*c(),.11,"#b4eea6");d.position.copy(g),d.rotation.z=c()-.5}for(let h=0;h<10;h++)so(t,h*.65,0,1.28,.37,.42,.09,"#abd694").position.set(1.4,2.93+c()*.12,-.5);for(let h=-2;h<=2;h++){const g=j(t,new ot(.138,.014,6,28),n,h*.026,2.65,.08);g.rotation.y=Math.PI/2,g.rotation.z=h*.028}ke(t,L(0,2.56,.08),L(0,zo,.08),.021,.021,n),j(t,new ot(.044,.012,8,24),s,0,zo,.08);const f=new Qe([L(-1.4,2.72,.07),L(-.71,2.43,.13),L(0,2.53,.22),L(.8,2.28,.09),L(1.47,2.44,-.2)]);j(t,new $e(f,42,.007,5,!1),q("#4e2527"));for(let h=1;h<17;h++){const g=f.getPointAt(h/17);o(g.x,g.y-.028,g.z,.023,.046,.024,e),j(t,new Ht(.026,10,8),a,g.x,g.y-.058,g.z).scale.y=1.38}const m=-1.24;ke(t,L(m,2.67,.06),L(m,1.86,.06),.008,.008,s);for(const h of[-.17,.17])o(m,1.62+h,.06,.238,.05,.238,e);o(m,1.62,.06,.157,.315,.157,a);for(const h of[-.082,.082])o(m+h,1.62,.146,.017,.32,.018,e);j(t,new $n(.19,.128,4),s,m,1.88,.06).rotation.y=Math.PI/4}function Jl(t,e){const n=["#ff8851","#ffe6a4"].map((i,l)=>{const r=j(t,new Ne(1,1,2,16),q(i),-1.24,2.29-l*.065,.08);return r.frustumCulled=!1,r.geometry}),a=Pe(477),s=new uo(1),o=Array.from({length:e?7:23},(i,l)=>{const r=j(t,s,q(["#ffb259","#97d7a2","#ffd384"][l%3],!0));return r.scale.set(.014+a()*.018,.007+a()*.006,.003),r.castShadow=!1,r.receiveShadow=!1,{m:r,x:a()*6-3,phase:a()*7,speed:.32+a()*.48,z:-.27-a()*2.8}});return(i,l)=>{for(const[r,p]of n.entries()){const c=p.attributes.position;let f=0,m=0;for(let h=0;h<=16;h++){const g=h/16,d=1.61*nn(i-g*.32)+.24*g*Math.sin(8*g-8*i+r)+.1-r*.24,u=Math.sin(d),v=Math.cos(d);h&&(f+=u*(.034-r*.008),m-=v*(.034-r*.008));for(let x=0;x<3;x++){const C=(x-1)*(.034-r*.01),M=h===16&&x===1?.053:0;c.setXYZ(h*3+x,f+C*v-M*u,m+C*u+M*v,.016*Math.sin(g*9-i*5))}}c.needsUpdate=!0,p.computeVertexNormals()}for(const{m:r,x:p,phase:c,speed:f,z:m}of o){const h=(i*f+c)%3.6;r.position.set(p+1.65*(Oa(i)-Oa(i-h/f)),3.23-h+.11*Math.sin(c+i*4),m),r.rotation.set(c+2.2*i,Math.sin(i*2+c),c+2*i+.5*l)}}}function ec(t,e){const n=new ie,a=q("#88472f"),s=q("#b67441"),o=q("#ecad54"),i=q("#ffd28a",!0).clone();i.color.setRGB(4.1,2.1,.67);const l=(d,u,v,x,C,M,y)=>j(n,new Oe(x,C,M,2,.014),y,d,u,v),r=q("#d7a969");Kl(n,a,r,i,o,l);const p=new ie;for(const d of[-1,1]){const u=L(d*.26,2.098,-.04);ke(p,L(0,zo,-.04),u,.014,.014,r),j(p,new ot(.032,.01,8,20),o,...u.toArray())}j(p,new Ye(.595,.61,.17,80),q("#252335"),0,1.56,-.092).rotation.x=Math.PI/2;for(const d of[.513,.578])j(p,new ot(d,.012,6,90),o,0,1.56,-.001);for(let d=0;d<20;d++){const u=Math.PI*d/10;j(p,new uo(.014),d%5?o:i,.548*Math.sin(u),1.56+.548*Math.cos(u),.004)}l(1.37,1.56,-.084,.89,1.15,.125,s);for(let d=0;d<4;d++)l(0,.085,2.35+d*.16,1.36,.15,.155,d%2?s:a);l(0,.162,2.39,1.32,.009,.029,i),t.add(e(n));const c=new ie,f=e(p);c.position.set(0,zo,Ws),f.position.y=-zo,t.add(c),c.add(f),j(f,new co(.512,96),$l(),0,1.56,.002);const m=Us(512,660);j(t,new Ne(.82,1.08),m.material,1.37,1.56,-.018);const h=new ko("#ffaf51",3.8,4.8,1.7);return h.position.set(.28,2.09,.85),t.add(h),{draw:d=>{const u=m.ctx;u.fillStyle="#152738",u.fillRect(0,0,512,660),u.textAlign="center",u.font='bold 41px "Space Grotesk",sans-serif',u.fillStyle="#ffdf99",u.fillText("BLAME THE WIND",256,83,426),u.fillRect(43,112,426,4);for(const[v,{points:x}]of ra.entries()){const C=119+v*137;u.fillStyle=["#ff6850","#4eb6a5","#f4b669"][v],u.beginPath(),u.arc(C,189,46,0,7),u.fill(),u.fillStyle="#15192b",u.fillText(x,C,203)}u.font='bold 34px "IBM Plex Mono",monospace';for(let v=0;v<3;v++){const x=310+61*v;u.fillStyle=ln[v],u.fillText("0"+(v+1),92,x),u.fillStyle="#9d9daf",u.fillText("··········",246,x),u.fillStyle="#fff3d6",u.fillText(d[v]??"–",416,x)}u.fillStyle="#ffdf99",u.fillRect(43,476,426,4),u.font='bold 67px "Space Grotesk",sans-serif',u.fillText(d.reduce((v,x)=>v+x,0)+" pts",256,578),u.font='bold 27px "IBM Plex Mono",monospace',u.fillText("TARGET  60",256,625),m.material.map.needsUpdate=!0},pivot:c,disk:f}}function tc(t){const e=new ie,n=new Le({color:"#ffc681",metalness:.49,roughness:.31});ke(e,L(0,0,0),L(0,0,.26),.005,.011,n),ke(e,L(0,0,.044),L(0,0,.109),.016,.014,q("#1e213a")),ke(e,L(0,0,.06),L(0,0,.088),.017,.016,q(t,!0));const a=new qt;a.moveTo(0,.15),a.lineTo(.033,.214),a.lineTo(.031,.247),a.lineTo(0,.264),a.closePath();const s=new fn(a);s.rotateX(Math.PI/2);for(let o=0;o<4;o++){const i=j(e,s,q(t,o%2===1));i.rotation.z=o*Math.PI/2}return e.visible=!1,e}function oc({scene:t,camera:e,ui:n,height:a,sound:s,record:o,reduced:i,bake:l}){const r=new ie;t.add(r),r.position.set(to,a(to+So,Ot),Ot),r.rotation.y=Math.PI/2;const{draw:p,pivot:c,disk:f}=ec(r,l);p([]);const m=ln.map(tc);r.add(...m);const h=L(),g=Zl(n.host,r,e,i),d=j(r,new Ai(.94,1,52),new We({transparent:!0,depthWrite:!1}));d.visible=!1;const u=new ct(new Ht(1,6,4),new We({transparent:!0,opacity:.8,depthWrite:!1,blending:gt}),12),v=new Lt;u.visible=!1,u.frustumCulled=!1,r.add(u);const x=new Ie,C=L(),M=new ls,y=new Kn(L(1,0,0),-to-Ka),w=L(),b=L(0,0,1),S=L(),z=Jl(r,i);let _,A=0,P,I,D,E,B,V;const Z=X=>i?.72*X:X;function ee(X){c.rotation.z=(i?.115:.25)*nn(Z(X)-.25)}function te(X){ee(X);const fe=Z(X),me=nn(fe);return z(fe,me),me}function oe(){V=.17+.11*O.smoothstep(e.aspect,1.34,1.58),e.position.copy(r.localToWorld(L(V,1.62,So))),e.rotation.set(0,Math.PI/2,0,"YXZ"),e.fov=Math.max(52,2*Math.atan(1.72/(So*e.aspect))*180/Math.PI),e.updateProjectionMatrix(),e.updateMatrixWorld()}function he(){oe(),_=[],D=0,I=0,P="aim",E=null,p(_),x.set(-.24,.19),d.visible=!1,m.forEach(X=>{r.add(X),X.visible=!1}),ve(),n.hint(Nn),n.caption("Time the swing · Score <b>60</b> in three throws"),n.badge("Blame the Wind","0 pts")}function ve(X=nn(Z(A))){x.x=O.clamp(x.x,-.82,.82),x.y=O.clamp(x.y,-.65,.67),h.set(x.x,1.56+x.y,Ka);const fe=P==="charge"?bl(I):0;re(fe),w.copy(m[_.length].position),B=wl(fe,X),g.show(h,B,w,fe,P==="charge"),n.throwMeter(fe,X)}function Re(X,fe,me,R){if(P!=="aim"&&P!=="charge")return;M.setFromCamera({x:X,y:fe},e);const U=M.ray.intersectPlane(y,L());U&&(r.worldToLocal(U),x.set(U.x,U.y-1.56),me&&P==="aim"?Ge(R):ve())}function re(X){const fe=m[_.length];fe.visible=!0;const me=1.8+.22*X,R=So-me;fe.position.set(V+R*(.37+.045*X+.025*x.x),1.62-R*(.31-.018*x.y),me),fe.rotation.set(.18+.04*X,.18-.15*x.x,.28+.52*X)}function Ge(X){P==="aim"&&(P="charge",E=X,I=0,n.caption(),n.hint(Ql),ve())}function qe(X){if(P==="end"&&X==="KeyF")return he();X==="Space"&&Ge(X)}function wt(X){P!=="charge"||X!==void 0&&X!==E||(E=null,P="aim",I=0,n.hint(Nn),ve())}function He(X){P!=="charge"||X!==E||(C.copy(h),P="flight",E=null,I=0,g.hide(),n.hint(Nn),u.material.color.set(ln[_.length]).multiplyScalar(2.4),s.tone(570,140,.024,.18,0,"triangle"))}function Me(X){const fe=Math.min(.31,X);if(u.visible=!i&&X>.13,!!u.visible){for(let me=0;me<u.count;me++){const R=me/u.count;B.sample(v.position,w,C,X-.13-R*(fe-.13)),v.scale.setScalar(.011*(1-R)*Math.min(1,(X-.13)*6)),v.updateMatrix(),u.setMatrixAt(me,v.matrix)}u.instanceMatrix.needsUpdate=!0}}function Xe(X){u.visible=!1,ee(A-(I-B.duration));const fe=f.worldToLocal(r.localToWorld(X.position.clone())),me=fe.y-1.56,R=vl(fe.x,me);Math.hypot(fe.x,me)<=.602?(f.attach(X),f.add(d),d.position.copy(fe),d.position.z=.02):(X.visible=!1,r.add(d),d.position.copy(X.position)),ee(A),_.push(R),D+=R,p(_),s.tone(218,54,.12,.18,0,"triangle"),R&&(s.tone(1180,262,.037,.071),s.note(R===50?6:R===25?4:2)),d.material.color.set(ln[_.length-1]),d.scale.setScalar(.035),d.material.opacity=1,d.visible=!0;const U=me<-.46?"Short · Hold longer":me>.46?"High · Release sooner":"Just outside!";n.caption(R===50?"Bullseye! <b>+50</b>":R?"<b>+"+R+"</b>":U),n.badge("Blame the Wind",D+" pts",Math.min(1,D/60)),P="hit",I=0}function Ve(X,fe){A+=X,I+=X,oe();const me=te(A);if(s.wind(me),P==="aim"||P==="charge"){const R=(U,W,G,H)=>Number(fe.has(U)||fe.has(W))-Number(fe.has(G)||fe.has(H));x.x+=R("KeyD","ArrowRight","KeyA","ArrowLeft")*X*.76,x.y+=R("KeyW","ArrowUp","KeyS","ArrowDown")*X*.76,ve(me),I>2.2&&n.caption()}else if(P==="flight"){const R=m[_.length],U=Math.min(1,I/B.duration);B.sample(R.position,w,C,U),B.sample(S,w,C,U-.01).sub(R.position).normalize(),R.quaternion.setFromUnitVectors(b,S),R.rotateZ(.8+U*2.4),U===1?Xe(R):Me(U)}else if(P==="hit"){if(d.scale.setScalar(.035+.27*I),d.material.opacity=Math.max(0,1-2.25*I),I<.78)return;if(d.visible=!1,I=0,_.length<3){P="aim",n.caption(),ve(me);return}P="end",o(D),D>=60?s.win():s.miss(),n.caption("<small>"+D+" points</small>"+(D===150?"Three bullseyes!":D>=60?"Target reached!":"Give it another throw?")),n.hint("<kbd>F</kbd> Play again <em></em> <kbd>Esc</kbd> Back to camp")}}return{start:he,point:Re,key:qe,update:Ve,release:He,cancel:wt,idle(X){A=X,te(X)},spot:{x:to+So,y:r.position.y+1.13,z:Ot,radius:1.65},stop(){g.hide(),u.visible=d.visible=!1,(P==="aim"||P==="charge"||P==="flight")&&(m[_.length].visible=!1),E=null}}}const nc="/gs-not-so-tiny-game/assets/smush-meow-quick-D1wE7Ebz.mp3",$o=[293.66,369.99,440,554.37,659.25,739.99,880];function ac(t){let e,n,a;function s(l){const r=t();if(r?.state!=="running")return;if(!a){let x=function(C){const M=r.createBiquadFilter(),y=r.createGain();return M.type="bandpass",M.Q.value=C,y.gain.value=0,u.connect(M).connect(y).connect(v),{filter:M,gain:y}};const g=r.createBuffer(1,r.sampleRate*4,r.sampleRate),d=g.getChannelData(0);for(let C=0;C<d.length;C++)d[C]=Math.random()*2-1;const u=r.createBufferSource(),v=r.createStereoPanner();u.buffer=g,u.loop=!0,v.connect(r.destination),a={source:u,pan:v,rush:x(.82),leaves:x(1.16)},u.start()}const{rush:p,leaves:c,pan:f}=a,m=r.currentTime,h=Math.abs(l);f.pan.setTargetAtTime(.54*l,m,.12),p.filter.frequency.setTargetAtTime(195+365*h,m,.13),p.gain.gain.setTargetAtTime(.023+.125*h,m,.105),c.filter.frequency.setTargetAtTime(1500+1360*h,m,.09),c.gain.gain.setTargetAtTime(.002+.025*h*h,m,.075)}function o(l,r=l,p=.036,c=.3,f=0,m="sine"){const h=t();if(h?.state!=="running")return;const g=h.currentTime+f,d=h.createOscillator(),u=h.createGain();d.type=m,d.frequency.setValueAtTime(l,g),d.frequency.exponentialRampToValueAtTime(r,g+c*.68),u.gain.setValueAtTime(1e-4,g),u.gain.exponentialRampToValueAtTime(p,g+.009),u.gain.exponentialRampToValueAtTime(1e-4,g+c),d.connect(u).connect(h.destination),d.start(g),d.stop(g+c+.01)}function i(l=0){const r=$o[l%$o.length];o(r,r,.052,.57),o(2.003*r,r*2,.014,.31)}return{note:i,tone:o,wind:s,win(){[0,2,3,6].forEach((l,r)=>o($o[l],$o[l],.04,.7,r*.085))},miss(){o(246,130,.044,.34,0,"triangle"),o(196,98,.04,.38,.1)},loadVoice(){const l=t();l&&!n&&fetch(nc).then(r=>r.arrayBuffer()).then(r=>l.decodeAudioData(r)).then(r=>n=r).catch(()=>{})},meow(){const l=t();if(!l||!n)return i(5);e=l.createBufferSource(),e.buffer=n,e.connect(l.destination),e.start()},stop(){if(e?.stop(),e=null,!a)return;const{rush:l,leaves:r,source:p}=a,c=p.context.currentTime;for(const f of[l,r])f.gain.gain.setTargetAtTime(0,c,.035);p.stop(c+.18),a=null}}}function sc(t){const e=document.createElement("section");e.className="after-games",e.hidden=!0,e.innerHTML=`
    <div class="ag-badge" hidden><strong></strong><span></span><div><i></i></div></div>
    <div class="ag-air" role="meter" aria-label="Air" aria-valuemin="0" aria-valuemax="${dn}" hidden>
      Air ${'<i aria-hidden="true"></i>'.repeat(dn)}
    </div>
    <div class="ag-caption" aria-live="polite"></div>
    <div class="ag-throw" hidden>
      <label>Power <span><i></i><b></b></span></label>
      <label>Wind <span><i></i></span></label>
    </div>
    <div class="ag-hint" aria-live="polite"></div>`,t.after(e);const n=h=>e.querySelector(h);function a(h,g){h.lastContent!==g&&(h.innerHTML=g,h.lastContent=g)}const s=n(".ag-badge"),o=n("strong"),i=n("span"),l=n("i"),r=n(".ag-air"),p=r.querySelectorAll("i");p.forEach((h,g)=>h.style.setProperty("--delay",g*24+"ms"));const c=n(".ag-throw");c.style.setProperty("--level",Ao*100+"%"),c.style.setProperty("--band",Hn*200+"%");const f=n(".ag-throw i"),m=n(".ag-throw label:last-child i");return{host:e,air(h){r.hidden=h==null,!(r.hidden||r.getAttribute("aria-valuenow")===String(h))&&(r.setAttribute("aria-valuenow",h),r.dataset.state=h<Zn?"low":h===Zn?"reserve":"full",p.forEach((g,d)=>g.classList.toggle("spent",d>=h)))},throwMeter(h,g){c.hidden=!1;const d=Ts(h);c.dataset.band!==d&&(c.dataset.band=d),f.style.transform="scaleX("+h+")",m.style.width=Math.abs(g)*45+"%",m.style.transform=g<0?"scaleX(-1)":""},trailLayout(){const h=e.clientWidth,g=e.clientHeight,d=h>=1080&&h>1.55*g;if(e.classList.toggle("trail-side",d),d)return{side:d,top:.022,bottom:.022};const u=Math.max(g-n(".ag-caption").offsetTop+8,150);return{side:d,top:Math.min(.19,(s.offsetTop+s.offsetHeight+5)/g),bottom:Math.min(.44,u/g)}},clearTrailLayout(){e.classList.remove("trail-side")},badge(h,g="",d=0){s.hidden=!h,a(o,h),a(i,g),l.parentElement.hidden=!d,l.style.transform="scaleX("+d+")"},hint(h=""){a(n(".ag-hint"),h)},caption(h=""){a(n(".ag-caption"),h)},reset(){r.hidden=c.hidden=!0,this.badge(""),this.caption(),this.hint()}}}function ic({scene:t,camera:e,crossing:n,canvas:a,panorama:s,maze:o,route:i,height:l,getAudio:r,reduced:p,place:c,bake:f,orient:m}){const h=sc(a),g=ac(r),d={scene:t,camera:e,canvas:a,panorama:s,ui:h,sound:g,getAudio:r,maze:o,route:i,height:l,reduced:p,record:w,place:c,bake:f},u=[{...Xl(d),id:"leaf",title:"Leaf of Faith",color:"#8fffe0",icon:"M3 21Q15 14 19 5M6 18C0 6 14 7 21 2C23 17 14 23 6 18Z M12 14L11 10M12 14L17 14"},{...oc(d),id:"darts",title:"Blame the Wind",color:"#ffd184",icon:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L21 3M17 7V4l3-2v3h3l-3 3Z"},{...kl(d),id:"maze",title:"Smush Says",color:"#c4b0ff",icon:"M3 6L8 8L12 6L16 8L21 6L20 18L12 22L4 18Z M6 12L10 14M14 14L18 12M11 17H13"}],v=ml(t,e,u,p);let x=null,C,M,y=0;function w(z,_){x.best=Math.max(x.best??0,z),x.result=x.id==="maze"?"Smush found":"Best ✦ "+x.best+(_?" / "+_:" pts")}function b(z){!z||x||(x=z,C=void 0,v.hide(),document.pointerLockElement===a&&document.exitPointerLock(),a.focus({preventScroll:!0}),M=e.position.clone(),h.reset(),h.host.hidden=!1,h.host.dataset.game=z.id,h.host.style.setProperty("--glint",z.color),x.start())}function S(){return x?(e.position.copy(M),e.near=.055,e.fov=64,e.updateProjectionMatrix(),x.stop(),g.stop(),x=null,m(),h.reset(),delete h.host.dataset.game,a.focus({preventScroll:!0}),!0):!1}return h.host.querySelector(".ag-hint").onclick=z=>{const _=z.target.closest("button")?.dataset.action;_==="replay"&&x?.replay?.(),_==="leave"&&S()},{compile(z,_){return Promise.all(u.map(A=>A.compile?.(z,_)))},prepare(z){const _=z.renderToScreen;z.renderToScreen=!1;try{for(const A of u)A.prepare?.(z)}finally{z.renderToScreen=_}},preview(z){b(u.find(_=>_.id===z))},get active(){return!!x},renderRiver(z){return x?.id!=="leaf"?!1:(x.render(z),!0)},leave:S,key(z){x?x.key(z):z==="KeyF"&&!n.active&&(n.board()?(C=void 0,h.hint(),v.hide()):b(Ga(u,e.position)))},point(z,_){const A=a.getBoundingClientRect();x?.point?.((z.clientX-A.left)*2/A.width-1,1-(z.clientY-A.top)*2/A.height,_,z.pointerId)},release(z){x?.release?.(z)},cancel(z){x?.cancel?.(z)},update(z,_){x.update(z,_)},explore(z){y+=z,h.host.hidden=!1;for(const I of u)I.idle(y);const _=Ga(u,e.position);v.update(y,_);const A=_||n.prompt();if(C===A)return;if(C=A,!C){h.hint();return}if(typeof C=="string"){h.host.style.setProperty("--glint","#8fffe0"),h.hint("<kbd>F</kbd> "+C);return}h.host.style.setProperty("--glint",C.color);const P=C.result?"<em></em><small>"+C.result+"</small>":"";h.hint("<kbd>F</kbd> Play "+C.title+P)}}}async function cc(t,e,n,a,s){const o=Pe(7027),i=new Yn;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const l=el(t,i,e);t.toneMappingExposure=1.05,i.environment=Vi(t),i.environmentIntensity=.57,i.fog=new Ii("#625884",.032),i.add(new cs("#b4caee","#665477",.85));const r=new hn("#ffdb9b",3.05);r.position.set(-16,12,-8),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.045,r.shadow.bias=-3e-4,i.add(r);const p=new hn("#86a8ef",.86);p.position.set(6,8,-13),i.add(p);const c=qi(i);function f(k){k.updateMatrixWorld(!0);const T=new Map;k.traverse(N=>{if(!N.isMesh)return;const Q=N.geometry.clone();N.material.map||Q.deleteAttribute("uv"),Q.applyMatrix4(N.matrixWorld),T.has(N.material)||T.set(N.material,[]),T.get(N.material).push(Q)});const F=new ie;for(const[N,Q]of T)j(F,ys(Q),N);return F}const m=Jr();i.add(m);const{x:h,z:g,rx:d,rz:u,level:v}=Fe,x=-11.55,C=-2.98,M=-8.1,y=-3.14;function w(k,T){const F=Math.hypot((k-(x+M)*.5)/4.65,(T-(C+y)*.5)/2.55);return 1-O.smoothstep(F,.7,1.18)}const b=k=>2.45+1.5*Math.cos((k+3)*.25),S=-5.3,z=b(S);function _(k,T){const F=pt(k,T),Q=.1+(.095*Math.sin(k*.49+T*.15)+.075*Math.cos(T*.57))+.62*Math.exp(-((k-7)**2+(T+10)**2)/48),ae=O.smoothstep(F,.64,1.19),se=O.smoothstep(T,5,14)*(1-O.smoothstep(F,1.12,4.5)),$=mt(T),ge=O.smoothstep((k-$.center)/$.half*Math.sin(T*.52-.3),.12,.88),Ae=-1.12+se*(.28+ge*.35);return O.lerp(Ae,O.lerp(Q+se*(.17+.1*Math.cos(T*.64+k*.72)),.38,w(k,T)),ae)}const A=_(z,S),P=rr(z,A),I=k=>k<S?P.center(k):b(k);function D(k,T){const F=_(k,T),N=Bt.bankHeight(k,T,F);if(T>=S+.5)return N;const Q=1-O.smoothstep(Math.abs(k-P.center(T)),P.width(T)+.32,P.width(T)+1.1),ae=O.smoothstep(S+.5-T,0,1.08);if(T>P.exit){const se=O.lerp(.01,.085,O.smoothstep(P.entrance-T,0,3.5));return O.lerp(N,P.floor(T)-se,ae*Q)}return Math.min(N,P.terrace-.21)}function E(k,T){return T>=P.exit&&T<S-.2?Math.abs(k-P.center(T))<P.width(T)+.59:T<P.exit&&k>-13.8&&k<20.8}for(let k=0;k<453;k++)o();const B=new Ne(90,90,210,210);B.rotateX(-Math.PI/2);const V=B.attributes.position,Z=[],ee=new Float32Array(V.count),te=new Float32Array(V.count),oe=new K,he=new K("#a99c88"),ve=new K("#70a99b"),Re=new K;for(let k=0;k<V.count;k++){let T=V.getX(k),F=V.getZ(k);T+=(o()-.5)*.14,F+=(o()-.5)*.14;const N=pt(T,F);V.setXYZ(k,T,D(T,F),F);const Q=.5+.5*Math.sin(T*.43+Math.sin(F*.62))*Math.cos(F*.53);Re.set("#799448").lerp(new K("#abc45c"),Q*.83),oe.copy(Re);const ae=Math.abs(T-I(F));if(oe.lerp(he,1-O.smoothstep(ae,1.05,1.75)),ee[k]=Math.max(w(T,F),Xo(T,F)*.76)*O.smoothstep(N,1.05,1.28),oe.lerp(he,ee[k]*.86),F<S+.65&&ae<2.3&&F>P.exit){const se=(1-O.smoothstep(ae,1.55,2.3))*O.smoothstep(S+.65-F,0,1.4);ee[k]=Math.max(ee[k],se),oe.multiplyScalar(1-.55*se*O.smoothstep(P.entrance+.45-F,0,3.2))}te[k]=O.smoothstep(F,2.8,6.5)*(1-O.smoothstep(N,1,1.3+.12*Math.sin(F*1.18+T*.75))),oe.lerp(ve,1-O.smoothstep(N,.91,1.23)),oe.multiplyScalar(.94+o()*.095),Z.push(oe.r,oe.g,oe.b)}B.setAttribute("gravel",new lt(te,1)),B.setAttribute("campWear",new lt(ee,1)),B.setAttribute("color",new de(Z,3)),B.computeVertexNormals(),j(i,B,oa(new Le({vertexColors:!0,roughness:.97}),null,!0)).castShadow=!1,await vo();const re=new ie,Ge=[],qe=[],wt=[],He=k=>wt.push(Bi(k));function Me(k,T,F,N=o()*6,Q=!0){const ae=T<P.entrance-1&&T>P.exit-1.5&&Math.abs(k-P.center(T))<P.width(T)+Math.max(3.65,3.5*F),se=pt(k,T)>1.2&&Xo(k,T)<.08,ge=!(Math.abs(k+16.15)<1.72+3.1*F&&Math.abs(T+2)<1.8+3.1*F)&&!ae&&!E(k,T)&&se&&!(Bt.clearRoad(k,T,1.3*F)||Bt.obscuresBend(k,T,F));Ge.push({x:k,z:T,s:F,rot:N,visible:ge,detailed:Q}),ge&&qe.push({x:k,z:T,r:.4*F})}[[-15.85,3.48,.94],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.95,-6.75,.97],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(k=>Me(...k));for(let k=0;k<370;k++){const T=o()*Math.PI*2,F=15+o()*28,N=Math.cos(T)*F,Q=Math.sin(T)*F;Math.abs(N-b(Q))>2.8&&!(Q<-14&&N>1&&N<5.5)&&Me(N,Q,.43+o()*.9,o()*6,!1)}for(const[k,T,F,N,Q]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:ae,half:se}=mt(k);Me(ae+T*(se*1.3+F),k,N,Q)}const Xe=new Lt;for(let k=0;k<4;k++){const T=f(k===3?ds():gs(42+k)),F=Ge.filter(({visible:N,detailed:Q},ae)=>N&&(Q?ae%3===k:k===3));for(const N of T.children){const Q=k!==3&&N.material.map?F.map(ae=>[ae]):[F];for(const ae of Q){const se=new ct(N.geometry,N.material,ae.length);ae.forEach(({x:$,z:ge,s:Ae,rot:st},Je)=>{Xe.position.set($,D($,ge)-.04,ge),Xe.rotation.set(0,st,0),Xe.scale.setScalar(Ae),Xe.updateMatrix(),se.setMatrixAt(Je,Xe.matrix)}),se.castShadow=k!==3,se.receiveShadow=!0,i.add(se)}}}const Ve=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function X(k,T,F,N=!0){F*=1-.91*w(k,T);const Q=D(k,T),ae=F*(.48+o()*.35),se=xe(re,k,Q+.03,T,F,ae,F*(.74+.26*o()),q(Ve[Math.floor(o()*5)]),o);if(N&&xt(se,o(),o(),o(),o()),Math.hypot(k-x,T-C)<3.05||Po(ut,k,T,F+.3)||Ja(k,T)||E(k,T)||Xo(k,T)>.08||T>4.25&&pt(k,T)<1.2||Bt.clearRoad(k,T,F)){re.remove(se);return}F>.6&&qe.push({x:k,z:T,r:F*.66})}for(let k=0;k<54;k++){const T=k/54*Math.PI*2+o()*.055,F=.98+o()*.13,N=h+Math.cos(T)*d*F,Q=g+Math.sin(T)*u*F;(Q<2.9||N<-6)&&X(N,Q,.25+o()*.48)}for(let k=0;k<170;k++){const T=o()*55-27,F=o()*55-27;pt(T,F)>1.23&&Math.abs(T-b(F))>2.2&&!(T>-8&&T<5&&F>-4&&F<12)&&X(T,F,.4+o()*2)}for(let k=0;k<200;k++){const T=h+(o()-.5)*d*2,F=g+(o()-.5)*u*2;if(pt(T,F)<.97){const N=.07+o()*.2;xe(re,T,D(T,F)+.025,F,N,N*.55,N*.82,q(k%3?"#6fa99a":"#a5a887"),o)}}const fe=B.getAttribute("color");for(let k=0;k<V.count;k++){const T=V.getX(k),F=V.getZ(k);if(Math.abs(T)>20||Math.abs(F)>20)continue;let N=1;for(const Q of qe){const ae=T-Q.x,se=F-Q.z,$=Q.r+.75;Math.abs(ae)>$||Math.abs(se)>$||(N=Math.min(N,.53+.47*O.smoothstep(Math.hypot(ae,se),Q.r*.47,$)))}fe.setXYZ(k,fe.getX(k)*N,fe.getY(k)*N,fe.getZ(k)*(.16+.84*N))}fe.needsUpdate=!0,await vo();const me=hr(i,P,!0,He),R=Bt.build(i,D),U=Dr(i,P,e,f),W=Fr(i,P,U);await vo();const G=ar();G.position.set(z,A,S),re.add(G);for(const k of[-1,1])qe.push({x:z+k*2.06,z:S,r:.72});for(const k of[-1,1])for(let T=0;T<4;T++){const F=z+k*(2.55+T*.58),N=S-.26*T;X(F,N,.66+.26*Math.sin(T))}const{x:H,z:Y}=tt,J={home:Na(re,tt,o),camp:Na(re,ut,Pe(551))},pe=ir(),ne=pe.getObjectByName("Canoe hull"),Ce=pe.getObjectByName("Stowed paddle");pe.remove(ne,Ce);const ye=f(pe);ye.add(ne,Ce),i.add(ye);const Ee=rl(ye,J.home);i.add(Ee.rope);function ze(k,T,F,N=!1){F*=1-.91*w(k,T);const Q=D(k,T);for(let ae=0;ae<7;ae++){const se=ae*2.4+o()*.28,$=F*(.5+o()*.48),ge=$*.16;if(Po(ut,k,T,.18)||Ja(k,T)||E(k,T)||Bt.clearRoad(k,T,.18))continue;const Ae=vt([0,0,0,-ge,$*.36,$*.29,0,$*.5,$*.34,ge,$*.36,$*.29,0,$*.62,$*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),st=j(re,Ae,q(N?["#b54872","#db6281","#f895a3"][ae%3]:["#487848","#77a444","#91b85a","#427b58"][ae%4]),k,Q,T);st.rotation.y=se}}for(let k=0;k<1650;k++){const T=o()*41-20,F=o()*39-19;if(Xo(T,F)>.16||pt(T,F)<1.13||Math.abs(T-b(F))<1.35||Math.hypot(T-H,F-Y)<1.4)continue;const N=Math.sin(T*1.23)*Math.cos(F*.69)>.62&&o()>.5;ze(T,F,.15+o()*(N?.72:.68),N)}for(let k=0;k<280;k++){const T=o()*32-16,F=I(T)+(o()-.5)*3.3;if(pt(F,T)>1.18){const N=O.smoothstep(P.entrance-T,0,3.2),Q=(.03+o()*.09)*(1-.55*N);xe(re,F,D(F,T)+.01,T,Q,Q*.34,Q*.75,q(N>.6?"#7b716d":"#a3896a"),o)}}const ce=-4.4,we=-2.85;for(let k=0;k<3;k++)for(let T=-2;T<=2;T++){const F=ce+T*.64,N=we-k*.82,Q=xe(re,F,.07+k*.28,N,.64,.58+.16*k,.84,q(Ve[(T+2+k)%5]),o);xt(Q,o(),o(),o(),o()),He(Q)}const Te=D(M,y);for(let k=0;k<12;k++){const T=k*Math.PI/6;xe(re,M+.49*Math.cos(T),Te+.1,y+.49*Math.sin(T),.18,.16,.15,q(Ve[k%5]),o)}for(let k=0;k<3;k++){const T=k*Math.PI/3;ke(re,L(M-.36*Math.cos(T),Te+.14,y-.36*Math.sin(T)),L(M+.36*Math.cos(T),Te+.17,y+.36*Math.sin(T)),.09,.095,q("#88472f"),8)}const Ue=D(x,C),_e=.54,Ke=Ue-.05,Mt=Wi(x,C,_e),nt=Ir((k,T)=>D(x+k*Math.cos(_e)+T*Math.sin(_e),C-k*Math.sin(_e)+T*Math.cos(_e))-Ke);nt.position.set(x,Ke,C),nt.rotation.y=_e,re.add(nt),He(xe(re,ce+.04,.19,we+.83,.27,.48,.5,q("#737982"),Pe(49)));const Eo=nl(re,D);i.add(Eo),sl(re,D,I),al(re,z,A,S),Ua(re,-6.95,v,3.1),Ua(re,-1.45,v,-.43);for(const k of[-1,1]){const T=new Qe([L(k*2.13,.09,.76),L(k*2.05,.35,.765),L(k*2.16,.55,.76),L(k*2.02,.73,.76),L(k*2.1,1.04,.76)]),F=j(re,new $e(T,14,.013,5,!1),q(k<0?"#66f5d9":"#ffd764",!0),z,A,S);F.castShadow=!1}il(re,D,v,Fe),$r(re,D,v),await vo(),i.add(f(re));const Rt=Lr();Rt.group.position.set(M,Te+.13,y),i.add(Rt.group);function Fo(k,T,F,N,Q,ae){const se=document.createElement("canvas");se.width=se.height=64;const $=se.getContext("2d"),ge=$.createRadialGradient(32,32,0,32,32,32);ge.addColorStop(0,"rgba(255,255,255,.92)"),ge.addColorStop(.19,"rgba(255,255,255,.52)"),ge.addColorStop(.49,"rgba(255,255,255,.17)"),ge.addColorStop(1,"rgba(255,255,255,0)"),$.fillStyle=ge,$.fillRect(0,0,64,64);const Ae=new is(new rs({map:new io(se),color:N,transparent:!0,opacity:ae,depthWrite:!1,blending:gt}));return Ae.position.set(k,T,F),Ae.scale.setScalar(Q),i.add(Ae),Ae}const ha=Fo(M,Te+.51,y,"#ff962a",2.3,.49),Bo=new ko("#ff8d28",22,6);Bo.position.copy(ha.position),i.add(Bo);const pa=Fo(z,A+4.01,S+1.03,"#ffc557",1.2,.22);for(const k of[-1,1])Fo(z+2.06*k,A+1.62,S+.96,"#ffb736",1.22,.82);const Ns=[Go(i,L(-3.5,7.4,-.2),L(2.3,.03,1),.92,.073,"#ffda98"),Go(i,L(-3.9,7.2,-.8),L(1.55,.05,.45),.32,.043,"#fff0bf"),Go(i,L(-6.6,3.05,-3.92),L(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),Go(i,L(-6.2,2.82,-3.83),L(-4.63,.02,-2.49),.26,.035,"#c6f4df")],ua=new ko("#ffac48",2.1,3.4);ua.position.copy(nt.localToWorld(L(-.055,.34,.49))),i.add(ua);const Wo=new ts("#ffcc7a",55,21,.99,.82,1.7);Wo.position.set(-7.4,6.4,2.1),Wo.target.position.set(-5.2,2,-2.5),i.add(Wo,Wo.target);const js=Fo(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),da=ll(ce,we,v);i.add(da.group);const ma=[];for(let k=0;k<1100;k++){const T=o()*Math.PI*2,F=.09+o()*.89,N=89;ma.push(Math.sin(T)*Math.sqrt(1-F*F)*N,F*N,Math.cos(T)*Math.sqrt(1-F*F)*N)}const ga=new je;ga.setAttribute("position",new de(ma,3)),i.add(new To(ga,new Li({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const Zt=tl(D,Bo.position),Cn=Kr();i.add(Zt,Cn.mesh);const Gs=new Ri().setFromObject(Zt),va=new Ei,Vs=new Dt,Uo=86,xa=new Float32Array(Uo*3),ba=new Float32Array(Uo),wa=new Float32Array(Uo*3),Os=[[-4.4,-2.1,1.07,.91,"#9af9db"],[M+.3,y+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let k=0;k<Uo;k++){const[T,F,N,Q,ae]=Os[k%4],se=o()*6.283,$=Math.sqrt(o())*N,ge=T+$*Math.cos(se),Ae=F+$*Math.sin(se);xa.set([ge,Math.max(.05,D(ge,Ae))+.23+o()*Q,Ae],k*3),new K(ae).toArray(wa,k*3),ba[k]=o()*19}const No=new je;No.setAttribute("position",new lt(xa,3)),No.setAttribute("phase",new lt(ba,1)),No.setAttribute("tint",new lt(wa,3));const zn=new Se({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:gt,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),Ma=new To(No,zn);Ma.renderOrder=4,i.add(Ma);for(const k of[-1,1]){const T=new ko("#ffb955",23,7);T.position.set(z+k*1.75,A+1.7,S+.6),i.add(T)}const Tn=new ko("#ffc171",0,6);Tn.position.set(z,A+3.1,S+.35),i.add(Tn);const _n=new ie;i.add(_n);const qs=new We({color:new K(2.9,1.7,.43)});for(let k=0;k<22;k++){const T=new be(new uo(.013+k%3*.004),qs);T.userData.phase=k*2.399,_n.add(T)}function Xs(k){const T=Math.hypot(e.position.x-z,e.position.z-S),F=1-O.smoothstep(T,1.5,8);Tn.intensity=2+F*29,pa.material.opacity=.18+F*.62,pa.scale.setScalar(.7+F*1.3),_n.children.forEach((N,Q)=>{const ae=N.userData.phase,se=(k*.13+Q/22)%1,$=se*Math.PI;N.position.set(z+Math.cos($)*1.67,A+1.64+Math.sin($)*1.66+.04*Math.sin(ae+k*2),S+.84+.13*Math.sin(k+ae)),N.scale.setScalar((.09+F)*Math.sin(se*Math.PI))})}let at=0,Et=0,De=2.5;function Yt(){e.rotation.set(Et,at,0,"YXZ"),e.updateMatrixWorld()}const ya=(k,T)=>Po(tt,k,T)?tt:Po(ut,k,T)?ut:null,Sa=(k,T)=>T<P.entrance&&(k>=eo.x||T<=P.exit);function Dn(k,T){if(Sa(k,T))return T>P.exit?P.floor(T)+na(P,k,T):P.terrace;const F=ya(k,T);return F?F.y+.06:D(k,T)}function An(k,T){if(Sa(k,T)){const F=Math.abs(k-P.center(T));return T>=P.exit?F<P.width(T)-.26&&(T>-14||lr(P,k,T)>1.73):U.onFloor(k,T)&&!U.blocked(k,T)}return k<tn.west||k>tn.east||T>tn.south||T<eo.z||D(k,T)<v+.1&&!ya(k,T)||Yl(k,T)||Bt.clearRoad(k,T,.18)||Mt.contains(k,T)||wt.some(F=>F(k,T))||Math.hypot(k-M,T-y)<.62?!1:!qe.some(F=>Math.hypot(k-F.x,T-F.z)<F.r+.19)}function ka(k,T){const F=O.smootherstep(k,.3,2.28),N=O.smootherstep(k,.75,3.15),Q=H-.09+.058*Math.sin(2*Math.PI*F)*Math.sin(Math.PI*F)-.11*F,ae=5.23-1.47*F,se=.055*Math.sin(2*Math.PI*F)**2-.035*Math.sin(Math.PI*F);e.position.set(Q,Dn(Q,ae)+1.68+se,ae);const $=L(-4.38-1.3*N,.42+.68*N,1.08-1.75*N).sub(e.position).normalize(),ge=Math.atan2(-$.x,-$.z),Ae=Math.asin($.y),st=O.smootherstep(k,.6,3.2);if(st>=1)at=ge,Et=Ae;else{const Je=L(M,Te+.52,y).sub(e.position).normalize(),Pa=Math.tan(O.degToRad(e.fov)/2),Ft=L((2*T.x-1)*Pa*e.aspect,(1-2*T.y)*Pa,-1).normalize(),Ln=Math.asin(O.clamp(Je.y/Math.hypot(Ft.y,Ft.z),-1,1))-Math.atan2(Ft.y,-Ft.z),Ca=Math.atan2(Je.x,Je.z)-Math.atan2(Ft.x,Ft.y*Math.sin(Ln)+Ft.z*Math.cos(Ln)),za=ge-Ca;at=Ca+st*Math.atan2(Math.sin(za),Math.cos(za)),Et=O.lerp(Ln,Ae,st)}Yt()}const jo=Gi({boat:ye,paddle:Ce,line:Ee,posts:J,camera:e,waterY:v,getAudio:a,reduced:s,look(k,T){at=k,Et=T,Yt()}}),ht=ic({scene:i,camera:e,crossing:jo,canvas:t.domElement,panorama:m.material.uniforms.panorama.value,maze:U,route:P,height:D,getAudio:a,reduced:s,bake:f,orient:Yt,place(k,T,F,N){e.position.set(k,Dn(k,T)+1.68,T),at=F,Et=N}});function Hs(k,T){ht.active||jo.active||(at-=k,Et=O.clamp(Et-T,-1.32,1.32),Yt())}function Zs(k,T){if(jo.active){n(!1,k);return}if(ht.active){ht.update(k,T),n(!1,k);return}const F=Number(T.has("KeyW"))-Number(T.has("KeyS")),N=Number(T.has("KeyD"))-Number(T.has("KeyA"));let Q=!1;if(F||N){const ae=Math.max(1,Math.ceil(k*3.25/.14)),se=k*3.25/(ae*Math.hypot(F,N)),$=e.position,ge=(-Math.sin(at)*F+Math.cos(at)*N)*se,Ae=(-Math.cos(at)*F-Math.sin(at)*N)*se;for(let st=0;st<ae;st++){const Je=Mt.slide($.x+ge,$.z+Ae);Je&&An(Je.x,Je.z)?($.x=Je.x,$.z=Je.z):(An($.x+ge,$.z)?$.x+=ge:ge&&(Q=W.blocked($.x+ge,$.z,$,De)||Q),An($.x,$.z+Ae)?$.z+=Ae:Ae&&(Q=W.blocked($.x,$.z+Ae,$,De)||Q))}$.y=Dn($.x,$.z)+1.68,Yt()}ht.explore(k),n(Q,k)}function Ys(k,T){zn.uniforms.pixelScale.value=t.getPixelRatio()*T/800,l.setSize(k,T),t.getPixelRatio()>1&&l.passes[1].setSize(k,T)}await vo(),await Promise.all([Xi(),fs(t,e,i,{outputTarget:l.readBuffer,extras:U.reflections}),ht.compile(t,l.readBuffer)]),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0;function In(k){if(ht.renderRiver(l))return;De+=k,W.update(De);const T=e.position.z>P.exit+3;(T||r.shadow.needsUpdate)&&jo.update(k,De),va.setFromProjectionMatrix(Vs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Zt.visible=Cn.mesh.visible=T&&va.intersectsBox(Gs),Eo.visible=T||r.shadow.needsUpdate,Zt.visible&&(Zt.material.uniforms.worldToHull.value.copy(ye.matrixWorld).invert(),Cn.update(De)),da.time.value=De,Rt.time.value=De,Bo.intensity=18+1.8*Math.sin(De*5.5)+.7*Math.sin(De*9.7),js.material.opacity=.23+.04*Math.sin(De*1.4),ha.material.opacity=.39+.03*Math.sin(De*5),zn.uniforms.clock.value=De,Zt.material.uniforms.clock.value=De,ps.value=De,c(De);for(const Q of Ns)Q.uniforms.time.value=De;Xs(De),me(De),U.update(De),R(De,T);const F=O.smoothstep(-e.position.z,16.8,21.6);m.material.uniforms.night.value=F,m.material.uniforms.clock.value=De;const N=l.passes[1];N.strength=O.lerp(.28,.52,F),N.threshold=O.lerp(1.24,.77,F),l.render()}function Qs(){e.position.set(P.center(P.exit),P.terrace+1.68,P.exit),Yt(),In(0),ka(4.2),In(0)}return{resize:Ys,frameArrival:ka,turnView:Hs,move:Zs,render:In,prepare:Qs,games:ht,prepareGames:()=>ht.prepare(l),leaveGame:ht.leave}}export{cc as finaleWorld};
