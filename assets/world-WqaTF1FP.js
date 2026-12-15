import{V as ce,M as q,r as ln,Q as Ja,E as jn,S as Zn,a as be,b as qt,c as Se,B as Yn,P as Zs,C as io,d as es,T as Ys,L as Qs,G as re,e as Ue,f as $,F as de,g as vt,h as Ks,D as Re,I as ts,i as Be,j as Ae,R as Ve,k as Ye,l as Qn,m as Lo,n as Ke,o as Qe,p as Vt,q as oo,s as Ne,t as De,A as dt,u as To,v as mn,w as $s,x as Kn,y as _t,z as ro,W as no,H as ao,U as lo,J as tt,O as It,K as _o,N as rt,X as cn,Y as os,Z as Js,_ as ns,$ as co,a0 as uo,a1 as ei,a2 as ti,a3 as oi,a4 as ni,a5 as as,a6 as ai,a7 as si,a8 as ii,a9 as ri,aa as li,ab as ci,ac as fi,ad as hi,ae as pi,af as ui,ag as di,ah as mi,ai as gi,aj as vi,ak as xi,al as it,am as bi,an as za,ao as wi,ap as Mi,aq as yi,ar as ss,as as is,at as Si,au as ki,av as rs,aw as fn,ax as ls,ay as cs,az as Pi,aA as Ci,aB as zi,aC as Ti,aD as ko,aE as _i,aF as vo,aG as jo,aH as Di,aI as Ai,aJ as Ii}from"./index-BIxa1EGn.js";const xo=Array.from({length:16},(t,e)=>[Math.cos(e*Math.PI/8),Math.sin(e*Math.PI/8)]);function Li(t){t.updateMatrix();const e=t.geometry.attributes.position,n=new ce,a=xo.map(()=>-1/0);for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s).applyMatrix4(t.matrix);for(let o=0;o<xo.length;o++){const[i,l]=xo[o];a[o]=Math.max(a[o],i*n.x+l*n.z)}}return(s,o)=>{for(let i=0;i<xo.length;i++){const[l,r]=xo[i];if(s*l+o*r>a[i]+.14)return!1}return!0}}function Ri(t,e,n){const a=Math.cos(n),s=Math.sin(n),o=(c,f)=>a*(c-t)-s*(f-e),i=(c,f)=>s*(c-t)+a*(f-e),l=1.14,r=1.1,p=.16;return{contains(c,f){const m=Math.max(0,Math.abs(o(c,f))-l),h=Math.max(0,Math.abs(i(c,f))-r);return m*m+h*h<p*p},slide(c,f){const m=o(c,f),h=i(c,f),g=m-q.clamp(m,-l,l),d=h-q.clamp(h,-r,r),u=Math.hypot(g,d);if(u>=p||!u)return null;const v=(p+.001)/u-1;return{x:c+(a*g+s*d)*v,z:f+(a*d-s*g)*v}}}}const et={x:-1.28,z:5.38,y:.18,yaw:0,halfWidth:.83,steps:12},ht={x:-9.38,z:-.8,y:.29,yaw:.55-Math.PI,halfWidth:.6,steps:12},hn=.19;function Jt(t,e,n){const a=Math.cos(t.yaw),s=Math.sin(t.yaw);return{x:t.x+a*e-s*n,z:t.z-s*e-a*n}}function Po(t,e,n,a=0){const s=Math.cos(t.yaw),o=Math.sin(t.yaw),i=(e-t.x)*s-(n-t.z)*o,l=-(e-t.x)*o-(n-t.z)*s;return Math.abs(i)<=t.halfWidth+a&&l>=-.09-a&&l<=t.steps*hn+.09+a}function Rn(t){return{x:q.lerp(-3.04,-6.75,t),z:q.lerp(2.66,1.04,t)-.24*Math.sin(2*Math.PI*t),yaw:q.lerp(.35,.55,t)+.84*Math.sin(Math.PI*t)**2}}const{lerp:Ei,smootherstep:bo}=q,En=3.2,Fn=.88,Fi=t=>Math.atan2(Math.sin(t),Math.cos(t));function Bi(t){if(!t)return;const e=t.createGain();e.connect(t.destination),e.gain.value=.09;const n=ln(t,new URL("/gs-not-so-tiny-game/assets/soft-wooden-creak-BcP5dd5V.flac",import.meta.url),e),a=ln(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e);return{board(){n.play(.2,1.08)},dip(s){a.play(.14,s,{offset:.08,duration:.86})}}}function Wi({boat:t,paddle:e,line:n,posts:a,camera:s,waterY:o,getAudio:i,reduced:l,look:r}){const p=e.position.clone(),c=e.quaternion.clone(),f=new ce,m=new ce,h=new Ja,g=new ce,d=new ce;let u=!1,v=!1,x=0,C,M,y,w,b,S;function z(){return v||!Po(u?ht:et,s.position.x,s.position.z,.12)?"":u?"Canoe back to the dock":"Canoe to the campsite"}function _(){if(!z())return!1;v=!0,x=0,g.copy(s.position),C=s.rotation.y,M=s.rotation.x;const P=Rn(u?1:0).yaw+(u?Math.PI:0);y=Fi(P-C),w=.93+.6*bo(Math.abs(y),.9,Math.PI),b=w+En+Fn;const I=u?et:ht,D=Jt(I,0,1.62);return d.set(D.x,I.y+.06+1.68,D.z),S??=Bi(i()),S?.board(),!0}function A(P,I){const D=x;v&&(x=l?b:Math.min(b,x+P));const E=v?q.clamp((x-w)/En,0,1):0,B=.5-.5*Math.cos(Math.PI*E),V=Rn(u?1-B:B),Y=4*Math.PI*E,te=v&&!l?bo(x,.25,w)*(1-bo(x,b-Fn,b-.2)):0,oe=l?0:.022*Math.sin(I*1.6);if(t.position.set(V.x,o-.16+oe,V.z),t.rotation.set(0,V.yaw,l?0:.012*Math.cos(I*1.18)+.025*te*Math.sin(Y),"YXZ"),v){const ne=u?-1:1,he=(1-Math.sin(Y))*.5;m.set(ne*.84,1.03+.39*he,ne*(-.3-.54*Math.cos(Y))),h.setFromEuler(new jn(1.05,u?Math.PI+.55:.55,.21,"YXZ")),e.position.lerpVectors(p,m,te),e.position.y+=.23*Math.sin(Math.PI*te),e.quaternion.copy(c).slerp(h,te);for(const je of[w,w+En/2])!l&&D<je&&x>=je&&S?.dip(je===w?1.12:1.03);const ge=bo(x,0,w),Ie=bo(x,b-Fn,b);f.set(t.position.x+ne*.74*Math.sin(V.yaw),o+1.22+oe,t.position.z+ne*.74*Math.cos(V.yaw)),s.position.lerpVectors(g,f,ge).lerp(d,Ie);const le=C+y*ge+V.yaw-Rn(u?1:0).yaw;r(le+.13*Ie,Ei(M,-.24,ge)+.08*Ie),x===b&&(u=!u,v=!1,x=0)}t.updateMatrixWorld(!0),n.rope.visible=!v,v||n.update(u?a.camp:a.home,u)}return{prompt:z,board:_,update:A,get active(){return v}}}function Ui(t){const e=new Zn,n=new be(new qt(16,48,24),new Se({side:Yn,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
    void main(){vec3 d=normalize(ray);
      vec3 c=mix(vec3(.037,.050,.045),vec3(.39,.48,.71),smoothstep(-.14,.43,d.y));
      float crown=.18+.19*sin(16.*d.x+6.*d.z)*sin(5.*d.x-9.*d.z);
      c*=mix(.23,1.,smoothstep(crown-.04,crown+.09,d.y));
      float opening=max(0.,dot(d,normalize(vec3(-.68,.48,-.31))));
      c+=vec3(5.5,3.25,1.32)*pow(opening,22.);
      gl_FragColor=vec4(c,1.);}`}));e.add(n);const a=new Zs(t),s=a.fromScene(e,.02,.1,35);return a.dispose(),n.geometry.dispose(),n.material.dispose(),s.texture}function Ni(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createRadialGradient(126,130,14,128,128,123);n.addColorStop(0,"#fffbeb"),n.addColorStop(.56,"#f3edde"),n.addColorStop(.86,"#747061"),n.addColorStop(1,"#000"),e.fillStyle=n,e.fillRect(0,0,256,256),e.filter="blur(4px)",e.lineCap="round";for(const[a,s,o]of[[3,3,.76],[249,49,2.64],[30,228,-.72],[86,19,1.23]]){e.save(),e.translate(a,s),e.rotate(o),e.strokeStyle="rgba(0,0,0,.82)",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(78,6,141,24),e.stroke();for(let i=1;i<17;i++){const l=i/17;for(const r of[-1,1]){const p=r*(.28+.72*Math.sin(l*Math.PI))*(22+8*Math.sin(i*2.1));e.fillStyle="rgba(0,0,0,.72)",e.beginPath(),e.ellipse(134*l+6,22*l*l+p*.55,Math.abs(p)*.76,3.4,r*.87,0,2*Math.PI),e.fill()}}e.restore()}return new io(t)}function ji(t){const e=Ni();function n(o,i,l,r,p){const c=new es(o,i,22,p,.75,1.4);return c.position.set(...l),c.target.position.set(...r),c.map=e,t.add(c,c.target),c}const a=n("#ffd38c",100,[-3.5,7.4,-.2],[2.3,.05,1],.32),s=n("#99eee5",36,[-6.6,3.05,-3.92],[-4.55,.32,-2.55],.37);return o=>{a.target.position.x=2.3+.2*Math.sin(.42*o),a.target.position.z=1+.09*Math.sin(.67*o+.5),s.target.position.x=-4.55+.09*Math.sin(.33*o+.8)}}const gn=new Qs,Ro=new Ys(gn);let $n=!1,fs=!1,Gn;gn.onStart=()=>{$n=!0};gn.onError=()=>{fs=!0};gn.onLoad=()=>{$n=!1,Gn?.(),Gn=void 0};function Gi(){return new Promise((t,e)=>{const n=()=>fs?e(new Error("A finale texture could not load")):t();$n?Gn=n:n()})}const Vi="/gs-not-so-tiny-game/assets/fir-bough-4ZAB_7Sh.webp",Oi="/gs-not-so-tiny-game/assets/fir-distance-Bdmux2os.webp",hs={value:0};function ps(t,e,n){const a=Ro.load(t);a.colorSpace=vt,a.anisotropy=4;const s=new Ks({map:a,color:e,alphaTest:.31,side:Re,vertexColors:n});return s.onBeforeCompile=o=>{o.uniforms.windTime=hs,o.vertexShader=`uniform float windTime;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec2 treeOrigin=instanceMatrix[3].xz;
      float gust=dot(treeOrigin,vec2(.23,.15))+windTime*.84;
      float sway=sin(gust+position.y*.32)+.31*sin(gust*2.12+position.z);
      transformed.x+=sway*.055*smoothstep(.4,7.,position.y);
      transformed.z+=sway*.018;
      #endif`)},s}const qi=ps(Vi,"#eff4df",!0),Xi=ps(Oi,"#859fb4",!1);function us(){const t=new re;for(let e=0;e<2;e++){const n=new Ue(6,9.6,1,3);n.translate(0,4.8,0),n.rotateY(e*Math.PI/2);const a=new be(n,Xi);t.add(a)}return t}function so(t,e,n,a,s,o,i,l){const r=new Ue(1,1,6,9),p=r.attributes.position,c=r.attributes.uv,f=[],m=new $("#305f62"),h=new $(l);for(let d=0;d<p.count;d++){const u=c.getX(d)*2-1,v=c.getY(d),x=u*s+Math.sin(v*Math.PI*.91)*i,C=a*(.25*Math.sin(Math.PI*v)-o*v+.24*v*v*v*v);p.setXYZ(d,x,C+(1-u*u)*a*.18*Math.sin(v*Math.PI)-u*u*s*.45,v*a);const M=m.clone().lerp(h,.24+.76*v);f.push(M.r,M.g,M.b)}r.setAttribute("color",new de(f,3)),r.computeVertexNormals();const g=new be(r,qi);return g.position.set(.08*Math.sin(n*.62),n,.055*Math.cos(n*.91)),g.rotation.y=e,t.add(g),g}const Hi="/gs-not-so-tiny-game/assets/woodland-materials-FCJLvSTr.jpg",ds="/gs-not-so-tiny-game/assets/slate-cedar-Bq9SlCSF.webp",Jn=Ro.load(ds);Jn.colorSpace=vt;Jn.anisotropy=8;const ea=Ro.load(Hi);ea.colorSpace=vt;ea.anisotropy=4;const Zi=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78","#737982","#8c8891","#8b7975","#9a9085","#78777d","#6fa99a","#a5a887"]),Yi=new Set(["#8e796f","#a18978","#a79485","#b69a86","#927e78"]),Qi=new Set(["#88472f","#755441","#8c5237","#ab5039","#bc6142","#bf6947","#a6533b","#b67441","#e6ae69","#945432"]),Ki=new Set(["#ab5039","#bc6142","#bf6947","#a6533b","#e6ae69"]),$i=new Set(["#737982","#8c8891","#8b7975","#9a9085","#78777d"]),Ji=new Set(["#6f9748","#90ad51","#86a348","#6d9047"]);function ta(t,e,n=!1,a=!1){const s=n?"ground":e==="#b67441"?"planks":Ki.has(e)?"deck":$i.has(e)?"streamStone":Yi.has(e)?"masonry":Zi.has(e)?"stone":Qi.has(e)?"wood":Ji.has(e)?"moss":null;return s&&(s==="streamStone"&&(t.flatShading=!1),t.customProgramCacheKey=()=>a?s+"-local":s,t.onBeforeCompile=o=>{o.uniforms.tileAtlas={value:ea},o.uniforms.paintedSurface={value:Jn},o.vertexShader=`varying vec3 pigmentPosition; varying vec3 pigmentNormal;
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
`+i)}),t}function Pe(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const Bn=new Map;function X(t,e=!1){const n=t+String(e);Bn.has(n)||Bn.set(n,e?new Be({color:t,side:Re}):new Ae({color:t,roughness:.87,flatShading:!0,side:Re}));const a=Bn.get(n);return!e&&!a.userData.painted&&(ta(a,t),a.userData.painted=!0),a}function j(t,e,n,a=0,s=0,o=0){const i=new be(e,n);return i.position.set(a,s,o),i.castShadow=!0,i.receiveShadow=!0,t.add(i),i}function mt(t,e){const n=new Ne;return n.setAttribute("position",new de(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function ke(t,e,n,a,s,o,i=8){const l=new ce().subVectors(n,e),r=j(t,new Ye(s,a,l.length(),i),o);return r.position.copy(e).addScaledVector(l,.5),r.quaternion.setFromUnitVectors(new ce(0,1,0),l.normalize()),r}const L=(t,e,n)=>new ce(t,e,n);function xe(t,e,n,a,s,o,i,l,r){const p=j(t,new ts(1,s>.36?1:0),l,e,n,a);return p.scale.set(s,o,i),p.rotation.set(.25*r(),r()*6,.25*r()),p}function gt(t,e,n,a,s){const o=[],i=[];for(const[h,g]of[[-.91,.73],[-.49,1],[.4,.95],[.84,.72]])for(let d=0;d<8;d++){const u=(d+.5)*Math.PI/4,v=Math.cos(u),x=Math.sin(u),C=g*(1+.13*Math.sin(3*u+e*5)+.07*Math.cos(5*u+n*4));o.push(Math.sign(v)*Math.abs(v)**.69*C+s*h*.14,h+a*.33*v+.11*x+.068*Math.sin(u*3+e*8),Math.sign(x)*Math.abs(x)**.69*C)}for(let h=0;h<3;h++)for(let g=0;g<8;g++){const d=h*8+g,u=h*8+(g+1)%8;i.push(d,d+8,u,u,d+8,u+8)}for(let h=1;h<7;h++)i.push(24,24+h+1,24+h,0,h,h+1);const r=mt(o,i).toNonIndexed(),p=r.attributes.normal.clone();r.computeVertexNormals();const c=r.attributes.normal,f=new ce,m=new ce;for(let h=0;h<c.count;h++)m.fromBufferAttribute(c,h).lerp(f.fromBufferAttribute(p,h),.32).normalize(),c.setXYZ(h,m.x,m.y,m.z);t.geometry.dispose(),t.geometry=r}function ms(t=1,e=1.68){const n=new re,a=Pe(t),s=X("#88472f"),o=8.5+a()+(e-1.68),i=(a()-.5)*.62,l=f=>L(i*f+.09*Math.sin(f*5),o*f,.13*Math.sin(f*3.8));for(let f=0;f<5;f++){const m=f/5,h=(f+1)/5;ke(n,l(m),l(h),.035+.4*(1-m)**1.25,.035+.4*(1-h)**1.25,s,12)}for(let f=0;f<7;f++){const m=f*.9+a()*.32,h=L(.43*Math.sin(m),.28,.43*Math.cos(m));ke(n,L(0,1.05,0),h,.23,.15,s),ke(n,h,L(.99*Math.sin(m),-.04,.99*Math.cos(m)),.15,.025,s)}const r=2.65+a()*.49,p=["#d2ed88","#d4edaa","#f0e997","#c6efa7"];let c=a()*6;for(let f=0;f<9;f++){const m=f/9,h=e+m*(o-e+.64),g=r*(1-m)**.78,d=f<6?8:6;c+=2.39;for(let u=0;u<d;u++){const v=c+u*2*Math.PI/d+a()*.3,x=g*(.78+a()*.37),C=h+a()*.37,M=.31+a()*.21;f<5&&ke(n,l(C/o),L(Math.sin(v)*x*.68,C-x*M*.48,Math.cos(v)*x*.68),.062,.018,s,7),so(n,v,C,x,x*.37,M,(a()-.5)*.34,p[(u+f)%4]);for(const y of[-1,1]){const w=.27+.08*a(),b=so(n,v+y*(.58+a()*.19),C+.08,x*.68,x*.22,M+.18,y*.1,p[(u+1)%4]);b.position.x+=Math.sin(v)*x*w,b.position.z+=Math.cos(v)*x*w,b.rotation.z=y*(.14+.1*a())}}}for(let f=0;f<8;f++){const m=so(n,f*Math.PI/4,o-.2,.71,.16,-.62,0,"#e5edae");m.position.x=i+.09*Math.sin(5),m.position.z=.13*Math.sin(3.8)}return n.name="Wind-shaped western cedar",n}function Ta(t,e,n,a,s){const o=new Vt;o.absarc(0,0,t,n,a,!1),o.lineTo(Math.cos(a)*e,Math.sin(a)*e),o.absarc(0,0,e,a,n,!0),o.closePath();const i=s>.1?.039:.002,l=new oo(o,{depth:s-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:4});return l.translate(0,0,-s/2+i),l}function er(){const t=new re,e=["#8e796f","#a18978","#a79485","#b69a86","#927e78"],n=1.65,a=1.72,s=2.41;for(const d of[-1,1])for(let u=0;u<4;u++){const v=j(t,new Ve(.77+(u===0?.23:0),.398,1.48+(u===0?.25:0),2,.036),X(e[(u+(d+1))%5]),d*2.06,.21+u*.413,0);v.rotation.y=.012*Math.sin(u+d)}for(let d=0;d<15;d++){const u=d*Math.PI/15,v=(d+1)*Math.PI/15,x=d===7;j(t,Ta(a-(x?.1:0),s+(x?.18:0),u+.004,v-.004,1.5+(x?.21:0)),X(e[d*3%5]),0,n,0),j(t,Ta(a-.02,a+.028,u+.007,v-.007,.05),X("#ffbd49",!0),0,n,.755)}const o=X("#766047"),i=X("#b49263"),l=X("#574f4a"),r=X("#bca286");function p(d,u,v){const x=d.clone().lerp(u,.5),C=L(-(u.y-d.y),u.x-d.x,0).normalize().multiplyScalar(v),M=x.clone().add(C),y=x.clone().sub(C);j(t,mt([...d,...M,...u],[0,1,2]),l),j(t,mt([...d,...y,...u],[0,2,1]),r)}for(const d of[2,4,6,8,10,12]){const u=(d+.5)*Math.PI/15,v=(x,C)=>L(x*Math.cos(u)-C*Math.sin(u),n+x*Math.sin(u)+C*Math.cos(u),.753);p(v(1.86,0),v(2.25,0),.012);for(let x=0;x<3;x++)for(const C of[-1,1]){const M=1.91+x*.094;p(v(M,0),v(M+.11,C*(.1-x*.018)),.017)}}const c=new Ye(.125,.102,.33,6,4,!0),f=c.attributes.position,m=[];for(let d=0;d<f.count;d++){const u=f.getY(d)/.33+.5,v=Math.max(0,1-Math.abs(u-.38)*1.85);m.push(1.05+v*1.6,.41+v*.95,.09+v*.37)}c.setAttribute("color",new de(m,3));const h=new Be({vertexColors:!0,side:Re});for(const d of[-1,1]){const u=d*2.06;j(t,new Ve(.32,.11,.31,2,.019),o,u,1.36,.9),j(t,new Ye(.108,.075,.115,6),i,u,1.418,.93),j(t,c,h,u,1.62,.93);for(const[v,x,C,M]of[[1.46,.128,.036,o],[1.785,.153,.038,i],[1.815,.177,.025,o]])j(t,new Ye(x,x*.95,C,6),M,u,v,.93);j(t,new Qn(.188,.15,6),o,u,1.896,.93),j(t,new qt(.027,8,5),i,u,1.987,.93);for(let v=0;v<6;v++){const x=v*Math.PI/3;ke(t,L(u+.103*Math.sin(x),1.46,.93+.103*Math.cos(x)),L(u+.128*Math.sin(x),1.78,.93+.128*Math.cos(x)),.009,.008,o,5)}}const g=Pe(43);for(let d=0;d<37;d++){const u=.16+g()*2.82,v=s+.045;xe(t,v*Math.cos(u),n+v*Math.sin(u),g()*1.3-.65,.26+g()*.19,.11,.3,X(d%2?"#6f9748":"#90ad51"),g)}return t.name="Lantern arch",t}function tr(){const e=[[-1,1],[-.95,.56],[-.63,.18],[0,0],[.63,.18],[.95,.56],[1,1]],n=e.length,a=41*n,s=[],o=[],i=(c,f,m=!1)=>c*n+f+(m?a:0),l=(c,f,m,h)=>o.push(c,f,m,c,m,h);for(const c of[!1,!0])for(let f=0;f<=40;f++){const m=f/40,h=Math.sin(Math.PI*m)**.72,g=.032+.54*h,d=.42*(1-h);for(const[u,v]of e)s.push(u*g*(c?.93:1),d+v*(c?.54:.58)+(c?.048:0),(m-.5)*(c?4.09:4.15))}const r=new Ne;for(const c of[!1,!0]){const f=o.length;for(let m=0;m<40;m++)for(let h=0;h<n-1;h++){const g=i(m,h,c),d=g+1,u=d+n,v=g+n;c?l(g,v,u,d):l(g,d,u,v)}for(const m of[0,40]){const h=i(m,0,c);for(let g=1;g<n-1;g++)m===0!==c?o.push(h,h+g+1,h+g):o.push(h,h+g,h+g+1)}r.addGroup(f,o.length-f,c?1:0)}const p=o.length;for(let c=0;c<40;c++)for(const f of[0,n-1]){const m=i(c,f),h=m+n;f===0?l(m,h,h+a,m+a):l(h,m,m+a,h+a)}for(const c of[0,40]){const f=i(c,0),m=f+n-1;c===0?l(f,f+a,m+a,m):l(f,m,m+a,f+a)}return r.addGroup(p,o.length-p,2),r.setAttribute("position",new de(s,3)),r.setIndex(o),r.computeVertexNormals(),r}function or(){const t=new re,e=40,n=new Lo({color:"#b62e25",roughness:.32,clearcoat:.82,clearcoatRoughness:.19,envMapIntensity:1.18}),a=tr();j(t,a,[n,X("#b67441"),X("#d69855")]).name="Canoe hull";const s=(c,f)=>{const m=Math.sin(Math.PI*f/e)**.72;return L(c*(.032+.54*m),.594+.42*(1-m),(f/e-.5)*4.15)},o=[];for(let c=0;c<=e;c++)o.push(s(1,c));for(let c=e;c>=0;c--)o.push(s(-1,c));j(t,new Ke(new Qe(o,!0),150,.033,8,!0),X("#d69855"));const i=o.map(c=>L(c.x*.983,c.y-.102,c.z));j(t,new Ke(new Qe(i,!0),150,.012,6,!0),X("#edbd78"));for(const c of[-.89,.86])for(let f=0;f<3;f++)j(t,new Ve(.88,.048,.066,2,.011),X("#e6ae69"),0,.5,c+f*.078-.08);const l=new re;l.name="Stowed paddle",l.position.set(-.025,.532,0),l.rotation.set(-.012,.12,0,"YXZ"),t.add(l),ke(l,L(0,.03,-1.17),L(0,0,.65),.023,.032,X("#d29b57"));const r=new Vt;r.moveTo(-.029,.55),r.bezierCurveTo(-.06,.69,-.14,.8,-.134,1.06),r.quadraticCurveTo(-.15,1.27,0,1.31),r.quadraticCurveTo(.15,1.27,.134,1.06),r.bezierCurveTo(.14,.8,.06,.69,.029,.55),r.closePath();const p=new oo(r,{depth:.013,bevelThickness:.006,bevelSize:.006,bevelSegments:2});p.rotateX(Math.PI/2),j(l,p,X("#b77642")),ke(l,L(-.062,.03,-1.17),L(.062,.03,-1.17),.026,.026,X("#d29b57"));for(const c of[-1.4,-.48,0,.48,1.4]){const f=.53*(1-Math.pow(Math.abs(c)/2.1,2));for(const m of[-1,1])ke(t,L(0,.078,c),L(m*f,.47,c),.032,.032,X("#945432"),6)}return t.name="Red lake canoe",t}const{clamp:vn,lerp:Je,smoothstep:Pt}=q,xn=Ro.load(ds);xn.colorSpace=vt;xn.anisotropy=8;function nr(t,e){const o=p=>vn((-5.85-p)/17.35,0,1);return{entrance:-5.85,exit:-23.2,terrace:.76,center:p=>{const c=o(p);return t+3.12*Math.sin(Math.PI*c)*Pt(c,0,.14)*Pt(1-c,0,.14)+.48*Pt(c,0,1)},floor:p=>Je(e,.76,Pt(o(p),0,1)),width:p=>1.7+.2*Math.sin(o(p)*Math.PI)+.13*Math.cos(o(p)*Math.PI*2)}}function _a(t,e,n,a=!1,s=!1){return new Se({side:Re,vertexColors:!0,transparent:a,uniforms:{slate:{value:xn},lamps:{value:t},clock:{value:0},exitPoint:{value:L(e,2.17,n)}},vertexShader:`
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
      }`})}const Ct=3.2/(3.2+8.4);function bn(t,e){return Pt(-t,9.9,16.1)*Pt(t,e,e+1.85)}function oa(t,e,n){const a=t.width(n),s=a*(1-Ct),o=vn((Math.abs(e-t.center(n))-a*Ct)/s,0,1);return bn(n,t.exit)*s*(1-Math.sqrt(1-o*o))}function ar(t,e,n){const a=t.width(n),s=(e-t.center(n))/a,o=.016+a*(1-Ct)*bn(n,t.exit);return o+(3.12-o)*Math.sqrt(Math.max(0,1-s*s))-oa(t,e,n)}function gs(t){const e=Math.PI*vn((t-.2)/.6,0,1);return new De(1.72*Math.cos(e),t<.2||t>.8?Je(-.1,1.65,Math.min(t,1-t)/.2):1.65+1.72*Math.sin(e))}function Da(t,e,n=!1,a=!1){const{entrance:s,exit:o,center:i,width:l,floor:r}=t,p=n?a?56:18:30,c=74,f=[],m=[],h=[],g=[],d=c+(n&&a?6:0);for(let x=0;x<=d;x++){const C=Math.min(1,x/c),M=Je(s,o,C)-Math.max(0,x-c)*.22;for(let y=0;y<=p;y++){const w=y/p,b=w*Math.PI,S=a?Pt(-M,10.7,16.1):0,z=(1-S)*(.095*Math.sin(y*8.3+x*3.1+Math.sin(x*4.6-y*.21))+.067*Math.cos(y*2.2-x*.73+Math.sin(y*1.6+x*.47))),_=l(M);if(n){const P=Math.abs(2*w-1),I=P<.25?Ct*P/.25:Ct+(1-Ct)*Math.sin((P-.25)/.75*Math.PI/2),D=Je((w*2-1)*(_+.22),Math.sign(2*w-1)*_*I,S),E=i(M)+D,V=.016+(.012*Math.sin(E*6.1+M*4.1)*Math.sin(M*8.4)-.018*Math.cos((w-.5)*6.3))*(1-S)+(a?oa(t,E,M):0);f.push(E,r(M)+V,M),g.push(D/_,V)}else{const P=Je(Math.sign(Math.cos(b))*Math.abs(Math.cos(b))**.72,Math.cos(b),S),I=z*(.68+.32*Math.sin(b)),D=-.08+(3.17+z*.65+.08*Math.sin(C*12))*Math.sin(b)**.71,E=.016+_*(1-Ct)*bn(M,o),V=Je(D,(3.12-.016)*Math.sin(b)+.016,S)+(a?(E-.016)*(1-Math.sin(b)):0),Y=Pt(s-M,.12,2.6),te=gs(w);f.push(i(M)+Je(te.x,P*(_+I),Y),r(M)+Je(te.y,V,Y),M+.078*Math.sin(y*4.4+x*.31)*Math.sin(C*Math.PI)*(1-S)*Y),g.push(P,V)}const A=.76+.19*Math.sin(x*.93+y*.78)+.043*Math.cos(y*13+x*18);if(h.push(A*(n?.27:.37),A*(n?.25:.35),A*(n?.32:.42)),x<d&&y<p){const P=x*(p+1)+y,I=P+p+1;m.push(P,P+1,I,P+1,I+1,I)}}}const u=new Ne;u.setIndex(m),u.setAttribute("position",new de(f,3)),u.setAttribute("color",new de(h,3)),u.setAttribute("sectionCoords",new de(g,2)),u.computeVertexNormals();const v=u.toNonIndexed();if(u.dispose(),!n){const x=v.attributes.normal.clone(),C=L(0,0,0),M=L(0,0,0);v.computeVertexNormals();const y=v.attributes.normal;for(let w=0;w<y.count;w++)C.fromBufferAttribute(y,w),M.fromBufferAttribute(x,w),C.lerp(M,.33).normalize(),y.setXYZ(w,C.x,C.y,C.z)}return new be(v,e)}function sr(){const t=new Ae({color:"#7d8191",flatShading:!0,roughness:.86});return t.onBeforeCompile=e=>{e.uniforms.slateMap={value:xn},e.vertexShader=`varying vec3 rockWorld; varying vec3 rockNormal;
`+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
rockWorld=(modelMatrix*vec4(transformed,1.)).xyz;rockNormal=normalize(mat3(modelMatrix)*objectNormal);`),e.fragmentShader=`uniform sampler2D slateMap;varying vec3 rockWorld;varying vec3 rockNormal;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 rn=abs(normalize(rockNormal));vec3 xyz=rockWorld*.54;
      vec2 q=rn.y>max(rn.x,rn.z)?xyz.xz:(rn.x>rn.z?xyz.zy:xyz.xy);
      vec2 f=mix(fract(q),1.-fract(q),mod(floor(q),2.));
      vec3 slate=texture2D(slateMap,vec2(.009+.475*f.x,.008+.984*f.y)).rgb;
      float moss=smoothstep(.38,.79,rockNormal.y+slate.r*.48+sin(rockWorld.z*3.+rockWorld.x*4.)*.17);
      diffuseColor.rgb=mix(diffuseColor.rgb*(slate*2.7+.35),vec3(.155,.211,.074)*(.71+slate.g*2.),moss*.80);
    `)},t}function Aa(t,e,n,a){const s=e?t.entrance:t.exit,o=e?1:-1,i=[],l=[],r=40;for(let f=0;f<5;f++)for(let m=0;m<=r;m++){const h=m/r,g=h*Math.PI,d=e?gs(h):new De(t.width(s)*Math.cos(g),.016+3.104*Math.sin(g));!e&&!n&&(d.x=t.width(s)*Math.sign(Math.cos(g))*Math.abs(Math.cos(g))**.72,d.y=-.08+3.17*Math.sin(g)**.71);const u=new De(d.x,Math.max(0,d.y-(e?1.65:0))).normalize(),v=.48*Math.sin(7*g+.35)+.25*Math.sin(13*g+.8),x=[e?.22:n?.115:0,.69,1.78,3.45,3.9][f],C=[0,.055,.26,.48,.5][f]*v,M=d.x+u.x*(x+C)*(f>1?1.34:1),y=d.y+u.y*(x+C)-(1-Math.sin(g))**8*(f?.75:.2),w=[e?.41:0,e?.29:-.15,-.46,-.91,-3.4][f]+(f?C:0);if(i.push(t.center(s)+M,t.floor(s)+y,s+o*w),f&&m){const b=f*(r+1)+m,S=b-r-1;e?l.push(S-1,b-1,S,S,b-1,b):l.push(S-1,S,b-1,S,b,b-1)}}const p=new Ne;p.setAttribute("position",new de(i,3)),p.setIndex(l),p.computeVertexNormals();const c=new be(p,a);return c.receiveShadow=!0,c.castShadow=!0,c}function Ia(t){t.updateMatrixWorld(!0);const e=new Map;t.traverse(a=>{if(!a.isMesh)return;const s=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();s.applyMatrix4(a.matrixWorld),e.has(a.material)||e.set(a.material,[]),e.get(a.material).push(s)});const n=new re;for(const[a,s]of e){const o=mn(s);o&&j(n,o,a),s.forEach(i=>i.dispose())}return n}function ir(t){const e=Pe(407),n=[],a=[];for(let l=0;l<93;l++){const r=Je(t.entrance-.85,t.exit+1.5,e());n.push(t.center(r)+(e()-.5)*2.4,t.floor(r)+.18+e()*2.2,r),a.push(e()*15)}const s=new Ne;s.setAttribute("position",new de(n,3)),s.setAttribute("phase",new de(a,1));const o={value:0},i=new Se({transparent:!0,depthWrite:!1,blending:dt,uniforms:{clock:o},vertexShader:`uniform float clock;attribute float phase;varying float shimmer;varying float depth;
    void main(){
      vec3 p=position+vec3(.12*sin(clock*.39+phase),.075*cos(clock*.50+phase),.13*cos(clock*.71+phase));
      vec4 view=modelViewMatrix*vec4(p,1.);shimmer=(.40+.60*sin(phase+clock)*sin(phase+clock));
      depth=smoothstep(13.,22.,-p.z);gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(16./max(1.,-view.z),1.0,5.0);}
    `,fragmentShader:`varying float shimmer,depth;void main(){
      float fade=1.-smoothstep(.05,1.,length(gl_PointCoord-.5)*2.);
      gl_FragColor=vec4(mix(vec3(.96,.64,.32),vec3(.41,.70,1.),depth),fade*shimmer*.43);}
    `});return{cloud:new To(s,i),clock:o}}function rr(t,e,n=!1,a){const{entrance:s,exit:o,center:i,floor:l,width:r}=e,p=[-7.7,-10.4,-13.2,-16,-18.8,-21.3].map((w,b)=>L(i(w)+(b%2?1:-1)*(r(w)-.31),l(w)+1.68,w)),c=_a(p,i(o),o,!1,n),f=_a(p,i(o),o,!0,n),m=Da(e,f,!0,n);m.renderOrder=-1,t.add(Da(e,c,!1,n),m);const h=new re,g=Pe(813),d=sr();t.add(Aa(e,!0,n,d),Aa(e,!1,n,d));function u(w,b,S,z,_,A){const P=xe(h,w,b,S,z,_,A,d,g);return gt(P,g(),g(),g(),g()),S>s-1&&b-_<l(s)+1.7&&a?.(P),P}for(const w of[s,o]){const b=w===s,S=w+(b?-.22:.15),z=l(w),_=i(w);for(const A of[-1,1])for(let P=0;P<4;P++){const I=_+A*(4.31+P*1.46),D=Je(4.8,2.7,P/3);u(I,z+D*.47,S+(b?-.58:.63),1.16+P*.28,D*.59,1.45+P*.28),u(I+.26*A,z+.43,S+(b?.42:-.48),1.17,.69,1.4)}for(let A=0;A<5;A++){const P=A-2,I=_+P*1.53;u(I,z+5.15+(.8-.17*Math.abs(P)),S+(b?-1:1),1.05,1.2+.18*(2-Math.abs(P)),1.63),b&&u(I+.23,z+5.53+(.35-.3*Math.abs(P)),S-1.1,1.18,1.22,1.66)}}for(let w=0;w<21;w++){const b=Je(s-1.7,o+1.4,w/20),S=i(b);u(S,l(b)+5,b,2.6,1.01,1.27);for(const z of[-1,1])u(S+z*4.55,l(b)+1.88,b,1.25,2.33,1.41)}const v=new re,x=X("#43383b"),C=new Be({color:new $(5.8,2.35,.51)}),M=new Be({color:"#674136"});if(p.forEach(w=>{if(n&&w.z<-13.5)return;const b=Math.sign(w.x-i(w.z));j(v,new Ve(.09,.54,.3,1,.028),M,w.x+b*.2,w.y,w.z),j(v,new Ye(.081,.074,.23,9),C,w.x,w.y,w.z);for(const S of[-1,1])j(v,new Ye(.1,.1,.047,9),x,w.x,w.y+S*.13,w.z);for(const S of[0,2.094,4.188]){const z=w.x+.077*Math.cos(S),_=w.z+.077*Math.sin(S);ke(v,L(z,w.y-.13,_),L(z,w.y+.13,_),.009,.009,x,5)}}),n){const w=(z,_)=>new De((r(o)+_)*Math.cos(z),-.06+(3.1+_)*Math.sin(z)),b=["#888577","#aaa390","#99978c","#b6aa95"].map(z=>X(z));for(let z=0;z<21;z++){const _=z*Math.PI/21+.005,A=(z+1)*Math.PI/21-.005,P=z===10?.34:.24,I=new Vt([w(_,0),w(A,0),w(A,P),w(_,P)]),D=new oo(I,{depth:z===10?.27:.22,bevelEnabled:!0,bevelSegments:1,bevelThickness:.012,bevelSize:.009});j(v,D,b[z%4],i(o),l(o),o-.11)}const S=new Be({color:new $(4.8,2.37,.65)});for(let z=-15.5;z>o+.3;z-=2.15)for(const _ of[-1,1]){const A=.016+r(z)*(1-Ct)*bn(z,o),P=Math.asin(vn((1.55-A)/(3.12-A),0,1)),I=i(z)+_*(r(z)*Math.cos(P)-.07),D=l(z)+1.55,E=Math.atan2(i(z+.05)-i(z-.05),.1),B=j(v,new Ve(.13,.19,.79,2,.035),x,I,D,z),V=j(v,new Ve(.06,.105,.64,2,.021),S,I-_*.073*Math.cos(E),D,z+_*.073*Math.sin(E));B.rotation.y=V.rotation.y=E}}const y=ir(e);return t.add(Ia(h),Ia(v),y.cloud),w=>{c.uniforms.clock.value=w,f.uniforms.clock.value=w,y.clock.value=w}}const lr=["111111","011010","101101","110011","011010","101101","111111"],cr=["1010101","1101011","1010101","1010101","1101011","1010101"];function fr(t,e){const n=document.createElement("canvas"),a=document.createElement("canvas"),s=1600;n.width=a.width=s,n.height=a.height=s;const o=n.getContext("2d"),i=a.getContext("2d");o.scale(2,2),i.scale(2,2),o.lineJoin=o.lineCap=i.lineJoin=i.lineCap="round",o.fillStyle="#0a1029",o.fillRect(0,0,800,800);const l=o.createRadialGradient(401,415,45,401,415,375);l.addColorStop(0,"#26344d"),l.addColorStop(.6,"#17243d"),l.addColorStop(1,"#0a1029"),o.fillStyle=l,o.fillRect(0,0,800,800),o.fillStyle="#364454";for(let _=18;_<800;_+=18)for(let A=18;A<800;A+=18)o.fillRect(A,_,1.7,1.7);const r=_=>_.map(([A,P])=>[800-A,P]);function p(_,A,P){o.beginPath(),_.forEach(([I,D],E)=>o[E?"lineTo":"moveTo"](I,D)),o.strokeStyle=A,o.lineWidth=P,o.stroke()}function c(_,A){o.beginPath(),_.forEach(([P,I],D)=>o[D?"lineTo":"moveTo"](P,I)),o.closePath(),o.fillStyle=A,o.fill()}function f(_,A,P=5){p(_,"#100f25",P+8),p(_,"#38506a",P+3),p(_,A,P)}function m(_){const A=_.slice(1).map(([D,E],B)=>Math.hypot(D-_[B][0],E-_[B][1])),P=A.reduce((D,E)=>D+E,0);let I=0;for(let D=0;D<A.length;D++){const E=_[D],B=_[D+1],V=i.createLinearGradient(...E,...B),Y=te=>"rgb("+Math.round(te/P*255)+",255,0)";V.addColorStop(0,Y(I)),I+=A[D],V.addColorStop(1,Y(I)),i.strokeStyle=V,i.lineWidth=4,i.beginPath(),i.moveTo(...E),i.lineTo(...B),i.stroke()}}const h=[[400,233],[343,233],[307,248],[171,126],[154,131],[169,329],[149,367],[145,410],[124,441],[155,451],[143,475],[181,494],[185,523],[219,530],[241,569],[292,586],[325,620],[366,628],[388,647],[400,647]],g="#69dfed",d="#af98fc",u="#e6a368",v=[...h,...r(h).reverse().slice(1)];c(v,"#10182e"),f(h,g,7),f(r(h),d,7);const x=[[183,165],[193,288],[212,308],[239,308],[251,294]],C=[[196,183],[258,241],[258,257],[234,278],[222,278],[219,251]];for(const[_,A]of[P=>P,r].entries()){const P=_?d:g;f(A(x),P,4.5),p(A(C),_?"#af6f9e":u,4);const I=[[159,450],[194,450],[215,471],[249,471],[269,491],[307,491]],D=[[202,508],[231,508],[258,536],[285,536],[312,563],[341,563],[353,551]];f(A(I),P),f(A(D),P,5),p(A([[242,556],[273,556],[300,583],[319,583]]),_?"#a681d6":"#be805b",4)}const M=[60,87,116,141,159,176,188],y=[245,261,278,294,310,326,341],w=(_,A)=>{const P=(_-3)/3;return[400+P*M[A],y[A]+Math.abs(P)*(28-A*1.4)+Math.max(0,A-3)*4*(1-Math.abs(P))]};lr.forEach((_,A)=>[..._].forEach((P,I)=>{P==="1"&&p([w(I,A),w(I+1,A)],A===3?"#ab9bd4":"#497c9d",A===3?4:3.4)})),cr.forEach((_,A)=>[..._].forEach((P,I)=>{if(P==="1"){const D=w(I,A),E=w(I,A+1),B=(D[1]+E[1])*.5;p([D,[D[0],B],[E[0],B],E],I===3?"#dbad79":"#7096ba",4)}}));for(const[_,A]of[P=>P,r].entries()){const P=_?d:g,I=[[167,344],[201,319],[238,319],[262,339],[301,339],[325,362],[343,362],[371,397],[371,434]];f(A(I),_?"#bc94d5":u,6);const D=[[190,377],[228,360],[273,364],[321,383],[348,416],[303,442],[263,439],[224,418],[190,377]];c(A(D),"#090e20"),p(A(D),_?"#9d85d5":"#71b8c9",5);const E=A([[212,380],[242,376],[272,380],[310,394],[329,412],[300,425],[268,423],[236,406]]),B=o.createLinearGradient(0,377,0,426);B.addColorStop(0,"#bc7b36"),B.addColorStop(.48,"#ffd16a"),B.addColorStop(1,"#cca147"),c(E,B),c(A([[267,376],[276,394],[271,421],[264,410],[261,394]]),"#182033"),c(A([[250,384],[257,384],[252,389],[246,389]]),"#fff2ba"),p(A([[187,462],[201,464],[232,447],[259,447],[290,465],[324,465],[346,447],[363,447],[382,462]]),P,4),p(A([[350,351],[378,377],[378,394],[389,408],[389,439],[400,450]]),_?"#ae8ace":"#aadcdf",4.7),p(A([[400,474],[400,500],[380,519],[354,519],[340,508]]),"#bf9c96",4.3);const oe=[[[316,476],[281,476],[252,457],[182,457],[157,432],[108,432],[72,406],[34,406]],[[292,492],[270,492],[248,481],[211,481],[189,493],[137,493],[114,505],[49,505]],[[315,515],[283,516],[264,502],[240,502],[211,523],[160,523],[132,547],[84,547]]];for(const[ne,he]of oe.entries()){const ge=A(he);f(ge,ne===0?P:ne===1?"#8cabc8":"#6971a3",ne===0?5.2:3.5);const[Ie,le]=ge.at(-1);o.fillStyle=ne===0?P:"#8497bd",o.fillRect(Ie-3,le-3,6,6)}m(A(oe[0]).reverse()),m(A(I)),p(A([[252,522],[268,522],[268,530],[294,530],[294,547],[322,547],[322,534],[332,534]]),"#7287ae",4),p(A([[382,581],[371,594],[350,594],[326,571]]),"#6888ab",4)}c([[374,454],[426,454],[431,460],[406,482],[394,482],[369,460]],"#bf839c"),p([[375,455],[425,455]],"#f3ba9b",4),p([[371,615],[388,626],[411,626],[430,613]],"#859cba",4),f([[172,154],[278,249],[278,267],[293,280],w(0,2)],"#e0aa73",4);const b=new io(n),S=new io(a);b.colorSpace=vt,b.anisotropy=S.anisotropy=8;const z=new Be({map:b});return z.customProgramCacheKey=()=>"smush-circuit-portrait",z.onBeforeCompile=_=>{_.uniforms.routeMask={value:S},_.uniforms.muralTime=t,_.uniforms.expression=e,_.fragmentShader=`uniform sampler2D routeMask;uniform float muralTime;uniform vec4 expression;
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
    `)},z}class Ot extends be{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new $s;const a=this,s=n.color!==void 0?new $(n.color):new $(8355711),o=n.textureWidth||512,i=n.textureHeight||512,l=n.clipBias||0,r=n.shader||Ot.ReflectorShader,p=n.multisample!==void 0?n.multisample:4,c=new Kn,f=new ce,m=new ce,h=new ce,g=new _t,d=new ce(0,0,-1),u=new ro,v=new ce,x=new ce,C=new ro,M=new _t,y=this.camera,w=new no(o,i,{samples:p,type:ao}),b=new Se({name:r.name!==void 0?r.name:"unspecified",uniforms:lo.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});b.uniforms.tDiffuse.value=w.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=M,this.material=b,this.onBeforeRender=function(S,z,_){if(m.setFromMatrixPosition(a.matrixWorld),h.setFromMatrixPosition(_.matrixWorld),g.extractRotation(a.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),v.subVectors(m,h),v.dot(f)>0===!0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(m),g.extractRotation(_.matrixWorld),d.set(0,0,-1),d.applyMatrix4(g),d.add(h),x.subVectors(m,d),x.reflect(f).negate(),x.add(m),y.position.copy(v),y.up.set(0,1,0),y.up.applyMatrix4(g),y.up.reflect(f),y.lookAt(x),y.far=_.far,y.updateMatrixWorld(),y.projectionMatrix.copy(_.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(y.projectionMatrix),M.multiply(y.matrixWorldInverse),M.multiply(a.matrixWorld),c.setFromNormalAndCoplanarPoint(f,m),c.applyMatrix4(y.matrixWorldInverse),u.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const P=y.projectionMatrix;C.x=(Math.sign(u.x)+P.elements[8])/P.elements[0],C.y=(Math.sign(u.y)+P.elements[9])/P.elements[5],C.z=-1,C.w=(1+P.elements[10])/P.elements[14],u.multiplyScalar(2/u.dot(C)),P.elements[2]=u.x,P.elements[6]=u.y,P.elements[10]=u.z+1-l,P.elements[14]=u.w,a.visible=!1;const I=S.getRenderTarget(),D=S.xr.enabled,E=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(w),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(z,y),S.xr.enabled=D,S.shadowMap.autoUpdate=E,S.setRenderTarget(I);const B=_.viewport;B!==void 0&&S.state.viewport(B),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),a.material.dispose()}}}Ot.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const pn=3,La=["#28a4f1","#7cddea","#9263f7","#e35d9c","#ffa163"];function Go(t,e){return new Be({color:new $(t).multiplyScalar(e)})}function vs(t,e,n,a,s,o){const i=new be(e,n);return i.position.set(a,s,o),i.layers.enable(pn),t.add(i),i}function at(t,e,n,a,s,o,i,l,r=.08){return vs(t,new Ve(o,i,l,1,Math.min(r,o*.25,i*.25,l*.25)),e,n,a,s)}function Ra(t,e,n,a,s,o){const i=new Se({transparent:!0,depthWrite:!1,uniforms:{tint:{value:new $(n)}},vertexShader:"varying vec2 uvh;void main(){uvh=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 uvh;uniform vec3 tint;
    void main(){
      float stretch=sin(uvh.x*3.14159);
      float level=uvh.y;
      float mist=pow(max(0.,stretch),.95)*smoothstep(0.,.17,level)*(1.-smoothstep(.18,.92,level));
      float threads=.72+.28*sin(uvh.x*16.+level*9.)*sin(uvh.x*7.-level*14.);
      gl_FragColor=vec4(tint,mist*threads*.28);
      #include <colorspace_fragment>
    }`}),l=new be(new Ue(t,e),i);return l.position.set(a,s,o),l.renderOrder=3,l}function hr(t,e){const n=new Ae({color:t,roughness:.67,metalness:.26,envMapIntensity:.48,fog:!1}),a=new $(e%2===1?"#79547b":"#506c9e"),s=new $(e%2===1?"#361a58":"#263d6b");return n.customProgramCacheKey=()=>"maze-tower",n.onBeforeCompile=o=>{o.uniforms.towerRim={value:a},o.uniforms.towerDusk={value:s},o.vertexShader=`varying vec3 cityWorld;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
cityWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`uniform vec3 towerRim,towerDusk;varying vec3 cityWorld;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec3 p=cityWorld;
      vec3 facing=inverseTransformDirection(normal,viewMatrix);
      float top=max(.0,facing.y),edge=pow(max(.0,facing.x*.31+facing.z*.76),1.8);
      float panel=.88+.11*sin(p.x*12.+p.z*11.)+.025*sin(p.y*56.);
      float fogLift=(1.-smoothstep(1.,10.9,p.y))*smoothstep(46.,70.,-p.z);
      totalEmissiveRadiance+=(towerDusk*(.23+.46*edge+fogLift*.48)+towerRim*(.10+.68*top))*panel;
    `)},n}function pr(t,e,n){const a=new re,s=Pe(40404),o=La.map(M=>Go(M,2.48)),i=La.map(M=>Go(M,.74)),l=["#171e38","#231d36","#15223b","#201e39"].map(hr),r=["#2d3065","#353072","#323874","#293664"].map(M=>Go(M,.77)),p=["#345488","#6b49a6","#235777","#a75f58"].map(M=>Go(M,.79)),c=new Map;function f(M,y,w,b,S,z,_){c.has(M)||c.set(M,[]),c.get(M).push({x:y,y:w,z:b,sx:S,sy:z,sz:_})}function m(M,y,w,b,S,z,_=0){const A=z>=30,P=(A?r:l)[z%4],I=z*7%5,D=w*(.39+.29*s()),E=b*(.14+.2*s()),B=_+b*.38;at(a,P,M,B,y,w,b*.76,S,.16),at(a,P,M+w*.09,_+b*.77,y-.39,w*.79,b*.35,S*.9,.15),at(a,P,M-w*.07,_+b*.92+E*.1,y-.43,D,E,S*.7,.19),f(i[I],M-w*.07,_+b*.92+E*.61,y-.43,D*.98,.075,S*.7);const V=2+z%3;for(let oe=0;oe<V;oe++){const ne=_+b*(.22+.21*oe);f(i[(I+1)%5],M,ne,y+S*.502,w*1.02,.045,.036),oe%2===0&&f(i[I],M+w*.498,ne,y,.038,.047,S*.98)}for(const oe of[-1,1]){const ne=M+oe*w*.394;f(o[I],ne,_+b*.36,y+S*.514,.045,b*.63,.033),z%3!==1&&f(i[(I+1)%5],ne+oe*.12,_+b*.39,y+S*.518,.023,b*.56,.023)}const Y=Math.max(5,Math.round(b*.86)),te=3+Math.floor(w*.65);for(let oe=0;oe<Y;oe++)for(let ne=0;ne<te;ne++){if(s()>.77)continue;const he=(ne+.5)/te-.5,ge=_+(oe+.95)/Y*b*.69,Ie=s()>.895?(A?i:o)[(z+ne)%5]:p[(z+oe)%4];f(Ie,M+he*w*.76,ge,y+S*.503,w/te*.44,.093+s()*.096,.019),z%4===2&&ne===te-1&&oe%3===0&&f(i[I],M+w*.506,ge,y+.08,.02,.12,S*.57)}if(z%3===1){const oe=b*.14;f(i[I],M+w*.12,_+b+oe*.53,y-.43,.037,oe,.037),f(o[I],M+w*.12,_+b+oe*1.04,y-.43,.085,.09,.085)}}for(let M=0;M<22;M++){const y=-51+M*4.79+(s()-.5)*2.7,w=-78-s()*10,b=2.65+s()*3.5,S=11+s()*15;m(y,w,b,S,2.4+s()*3.1,M+30,e-5)}[[-24,-57,5.2,11.7],[-18.9,-61,4,19.8],[-13.8,-65.5,5.1,16],[-8.1,-64.1,5.7,12.3],[-2.4,-68.1,5.2,17.3],[3.1,-69.3,4,12],[8.1,-66.5,5.4,15.5],[14.7,-62.3,5.4,20],[21.5,-58.4,5.5,14.9],[26,-53.4,4,11.7]].forEach(([M,y,w,b],S)=>m(M,y,w,b,3.6+S%3*.75,S+6,e-2.4)),[[-15.4,-36.4,2.85,6.2],[-17,-43.7,4.2,9.1],[-12.2,-47.6,3.4,8.3],[-6.8,-53.2,3.3,8],[12,-52,3.7,10.4],[17.3,-46.3,3.3,8.7],[20,-37,2.7,7.3]].forEach(([M,y,w,b],S)=>m(M,y,w,b,2.1+S%2*1,S,e-1.3));for(const[M,y,w,b]of[[-11.9,8.54,-57.7,12.1],[14.8,10.4,-58.6,14.5],[-21.7,6.7,-48.7,10.2]]){at(a,l[0],M,y,w,b,.5,1.46,.14),f(i[0],M,y+.13,w+.737,b,.042,.034),f(i[3],M,y-.175,w+.737,b,.027,.027);for(let S=0;S<Math.round(b*1.5);S++){const z=M-b*.48+S*.64;f(p[S%4],z,y+.012,w+.747,.39,.15,.022)}}for(const[M,y,w,b,S,z]of[[-16.5,5.9,-42.08,1.46,3,3],[-5.7,5.8,-51.62,1.92,1.42,1],[12.8,7.6,-50.89,1.38,2.8,0],[17.3,5.8,-45.18,1.2,2.15,4]]){at(a,l[0],M,y,w,b,S,.16,.12);for(const P of[-1,1])f(i[z],M+P*b*.47,y,w+.103,.029,S*.86,.026),f(i[z],M,y+P*S*.435,w+.103,b*.86,.029,.026);const _=new tt(Math.min(b,S)*.22,.022,7,30);vs(a,_,o[z],M,y+S*.12,w+.115).scale.set(1,.74,1);for(let P=0;P<4;P++)f(P%2?o[z]:i[z],M-.12+P*.1,y-S*.205,w+.115,.063,.105+P*.027,.021)}const d=n(a);for(const M of d.children)M.castShadow=M.receiveShadow=!1,M.layers.enable(pn);t.add(d);const u=new _t,v=new It,x=new _o(1,1,1);for(const[M,y]of c){const w=new rt(x,M,y.length);w.layers.enable(pn),y.forEach(({x:b,y:S,z,sx:_,sy:A,sz:P},I)=>{v.position.set(b,S,z),v.scale.set(_,A,P),v.updateMatrix(),u.copy(v.matrix),w.setMatrixAt(I,u)}),t.add(w)}t.add(Ra(94,18,"#3830a6",-3,1.5,-76.5),Ra(58,12,"#5634a8",0,1.6,-61.5));const C=[];for(let M=0;M<13;M++){const y=new re,w=M%5;at(y,l[0],0,0,0,.82,.15,.31,.055),at(y,o[w],.13,.008,.162,.3,.05,.032,.01),at(y,i[w],-.79,-.012,0,1.36,.019,.048,.006),at(y,o[w],-.42,-.013,0,.64,.032,.051,.008),at(y,o[(w+1)%5],.33,.014,0,.15,.06,.17,.018),t.add(y),C.push({hull:y,band:M%3,bias:M<3?[.46,.56,.38][M]:s(),speed:.026+s()*.022,near:M<3,direction:M%3===0?-1:1})}return M=>{for(const{hull:y,band:w,bias:b,speed:S,direction:z,near:_}of C){const A=(b+M*S)%1,P=(_?-48.5-w*1.28:-57-w*7.1)+Math.sin(A*Math.PI)*2.3,I=e+(_?4.9+w*1.08:5.8+w*5.4)+b*1.4;y.position.set((A-.5)*(_?60:95)*z,I,P),y.rotation.y=z>0?0:Math.PI}}}function ur(t,e,n,a){const s=new cn(a),o=Ot.ReflectorShader,i=new Ot(s,{textureWidth:720,textureHeight:420,multisample:0,clipBias:.002,shader:{uniforms:o.uniforms,vertexShader:`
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
      `}}),l=i.onBeforeRender;i.onBeforeRender=function(r,p,c){c===e&&c.position.z<-20.5&&l.call(this,r,p,c)},i.camera.layers.set(pn),i.position.set(0,n+.009,0),i.rotation.x=-Math.PI*.5,i.material.transparent=!0,i.material.blending=dt,i.material.depthWrite=!1,i.renderOrder=1,t.add(i)}const Co=4,wn=2.54,Mn=1.64;function dr(t,e){const n=Math.floor(e/Mn);return[Math.floor(t/wn+Math.abs(n%2)*.5),n]}const mr=5.35,Vo=-36.05,xs=1.55,bs=6.95,ws=(xs+bs)/2,Ea=ws-2.175,gr=ws+2.175,Ko=[[-9,-26],[-3,-26],[-3,-27],[.3,-27]],$o=[[6.95,-27.9],[10.9,-27.9],[12.2,-29.2],[14,-29.2],[14,-47],[8.7,-47]],Vn=[[8.7,-47],[-9,-47],[-9,-26]],vr=[[0,1.28,Ko],[0,2.32,[[.3,-27],[1.55,-28.25],[1.55,-30.95],[.4,-32.1],[-1.1,-32.1]]],[1,1.94,[[6.95,-27.9],[6.95,-33.5],[7.95,-33.5]]],[1,1.16,$o],[2,1.46,Vn],[2,1.85,[[-5.85,-30],[-4.85,-30],[-4.35,-30.5]]],[2,2.2,[[-5.8,-37.25],[-5.8,Vo],[Ea,Vo]]],[2,mr,[[Ea,Vo],[gr,Vo]],!0],[1,1.38,[[11.1,-33.45],[11.1,-36.1],[10.15,-37.05],[8.25,-37.05],[7.35,-37.95],[7.35,-40.75]]],[3,1.67,[[4.7,-43.05],[-.35,-43.05],[-.35,-39.55],[-2,-39.55]]],[2,1.95,[[-9,-40.3],[-5.7,-40.3],[-4.25,-41.75],[-4.25,-43.65]]],[3,1.28,[[14,-40.1],[11.15,-40.1]]]],Jo=vr.flatMap(([t,e,n,a=!1])=>n.slice(1).map(([s,o],i)=>{const[l,r]=n[i],p=Math.hypot(s-l,o-r);return{ax:l,az:r,bx:s,bz:o,dx:(s-l)/p,dz:(o-r)/p,length:p,zone:t,h:e,mural:a,bays:a?1:Math.max(1,Math.round(p/2.95))}}));function xr(t,e){return Jo.some(({ax:n,az:a,dx:s,dz:o,length:i})=>{const l=Math.max(0,Math.min(i,(t-n)*s+(e-a)*o));return Math.hypot(t-n-s*l,e-a-o*l)<.63})}function br(t,e){const s=new Uint8Array(491520),o=e.map(c=>new $(c)),i=16,l=384/i,r=Array.from({length:l*320/i},()=>[]);for(const c of t){const{ax:f,az:m,bx:h,bz:g}=c,d=Math.max(0,Math.floor((Math.min(f,h)-6+12)/32*l)),u=Math.min(l-1,Math.floor((Math.max(f,h)+6+12)/32*l)),v=Math.max(0,Math.floor((Math.min(m,g)-6+51)/30*320/i)),x=Math.min(320/i-1,Math.floor((Math.max(m,g)+6+51)/30*320/i));for(let C=v;C<=x;C++)for(let M=d;M<=u;M++)r[C*l+M].push(c)}for(let c=0;c<320;c++)for(let f=0;f<384;f++){const m=-12+32*(f+.5)/384,h=-51+30*(c+.5)/320;let g=.008,d=.007,u=.024,v=6;for(const C of r[Math.floor(c/i)*l+Math.floor(f/i)]){const{ax:M,az:y,dx:w,dz:b,length:S,zone:z}=C,_=q.clamp((m-M)*w+(h-y)*b,0,S),A=m-M-w*_,P=h-y-b*_,I=Math.sqrt(A*A+P*P);if(v=Math.min(v,I),I>5.6)continue;const D=Math.max(0,I-.44),E=(.62+.38*Math.cos(_/S*C.bays*Math.PI*2-Math.PI))*(.76*Math.exp(-D*D*.64)+.16*Math.exp(-D*.78)),B=o[z];g+=B.r*E,d+=B.g*E,u+=B.b*E}const x=(c*384+f)*4;s[x]=Math.min(255,g*195),s[x+1]=Math.min(255,d*195),s[x+2]=Math.min(255,u*195),s[x+3]=Math.round(Math.min(1,v/6)*255)}const p=new os(s,384,320,Js);return p.minFilter=p.magFilter=ns,p.needsUpdate=!0,p}function wr(t,e,n){const a=new Ae({color:"#605780",metalness:.31,roughness:.48,envMapIntensity:.4});return a.customProgramCacheKey=()=>"maze-machined-deck",a.onBeforeCompile=s=>{s.uniforms.irradiance={value:t},s.uniforms.deckClock=e,s.uniforms.trailTile=n,s.vertexShader=`varying vec3 deckWorld;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
deckWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`uniform sampler2D irradiance; uniform float deckClock; uniform vec4 trailTile; varying vec3 deckWorld;
`+s.fragmentShader,s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=deckWorld.xz, panelSpan=vec2(${wn},${Mn});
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
    `)},a}function Mr(t,e,n,a){return new Se({uniforms:{clock:a,ink:{value:new $(t)},fringe:{value:new $(e)}},vertexShader:`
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
      }`})}function yr(t,e){return new Se({uniforms:{clock:t,well:e},vertexShader:`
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
    }`})}function Sr(t,e,n){t.customProgramCacheKey=()=>"maze-anodized-metal",t.onBeforeCompile=a=>{a.uniforms.mazeLight={value:e},a.uniforms.deckY={value:n},a.vertexShader=`varying vec3 casingWorld;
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
    `)}}const wo=["#29dcf2","#846cff","#cf50af","#a78ada"],kr=["#8984ff","#ee8cdb","#ff93c4","#ffca82"];function Qt(t,e=1){return new Be({color:new $(t).multiplyScalar(e)})}function Kt(t,e,n){return new Ae({color:t,roughness:e,metalness:n,envMapIntensity:.67})}function Pr(t,e,n){const a=t*.5,s=e*.5,o=Math.min(n,e*.4,t*.21),i=new Vt;return i.moveTo(-a+o,-s),i.lineTo(a-o*.42,-s),i.lineTo(a,-s+o*.42),i.lineTo(a,s-o),i.lineTo(a-o,s),i.lineTo(-a+o*.42,s),i.lineTo(-a,s-o*.42),i.lineTo(-a,-s+o),i.closePath(),i}function Cr(t,e,n,a){const s=e.terrace,o=new re,i=new Map,l={value:0},r=Kt("#263351",.37,.56),p=Kt("#465473",.36,.63),c=Kt("#121b32",.46,.41),f=Kt("#848aa2",.27,.72),m=["#22586c","#494580","#664060","#665460"].map(R=>Kt(R,.32,.55)),h=wo.map(R=>Qt(R,2.2)),g=wo.map(R=>Qt(R,.63)),d={tile:{value:new ro},well:{value:0},cat:{value:new ro(0,0,0,0)}},u=Kt("#101044",.59,.18),v=Qt("#79a0ff",1.64),x=fr(l,d.cat),C=wo.map((R,W)=>Mr(R,kr[W],W,l)),M=br(Jo,wo),y=wr(M,l,d.tile);for(const R of[r,p,c,f,...m])Sr(R,M,s);const w=new Map,b=new Map,S=new re,z=new re;let _=i;function A(R,W,G,N,O,H=0){H&&R.rotateY(H),R.translate(G,N,O),_.has(W)||_.set(W,[]);const ee=R.index?R.toNonIndexed():R;_.get(W).push(ee),R.index&&R.dispose()}function P(R,W,G,N,O,H,ee,ae=.025,J=0){const Ee=ae?new Ve(N,O,H,1,Math.min(ae,N*.24,O*.24,H*.24)):new _o(N,O,H);A(Ee,ee,R,W,G,J)}const I=e.center(e.exit),D=-26.26,E=[[I-2.63,D],[I+2.63,D]],B=[...Ko,...E,...$o,...Vn.slice(1,-1)],V=new Vt(B.map(([R,W])=>new De(R,-W))),Y=new oo(V,{depth:.56,bevelEnabled:!1});Y.rotateX(-Math.PI/2),A(Y,r,0,s-.56,0);const te=new cn(V);te.rotateX(-Math.PI/2),A(te,y,0,s+.003,0);function oe(R,W){let G=!1;for(let N=0,O=B.length-1;N<B.length;O=N++){const[H,ee]=B[N],[ae,J]=B[O];ee>W!=J>W&&R<H+(W-ee)*(ae-H)/(J-ee)&&(G=!G)}return G}const ne=[[Ko.at(-1),E[0]],[E[1],$o[0]]];for(const[[R,W],[G,N]]of ne){const O=Math.hypot(G-R,N-W),H=-Math.atan2(N-W,G-R);P((R+G)/2,s+.16,(W+N)/2,O,.32,.18,p,.03,H),P((R+G)/2,s+.325,(W+N)/2,O,.022,.11,v,.008,H)}P(I,s-.17,-24.65,5.55,.34,4.76,r),P(I,s-.047,-24.65,5.5,.098,4.73,y),P(2.5,s-.94,-40,47,.18,39,Qt("#10122f"),.07);for(const R of[-1,1]){const W=I+R*2.63;P(W,s+.19,-24.59,.19,.38,4,p),P(W,s+.39,-24.59,.08,.035,3.98,h[0],.012)}function he(R,W,G,N,O,H,ee,ae,J,Ee){const Ce=Pr(H,ee,ae),ve=J?new oo(Ce,{depth:J,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.022,bevelThickness:.017}):new cn(Ce);if(!J){const ye=ve.attributes.uv,pe=ve.attributes.position;for(let we=0;we<pe.count;we++)ye.setXY(we,pe.getX(we)/H+.5,pe.getY(we)/ee+.5)}A(ve,Ee,R.ax+R.dx*W-R.dz*N*O,s+G,R.az+R.dz*W+R.dx*N*O,-Math.atan2(R.dz,R.dx)+(O<0?Math.PI:0))}for(const R of Jo){_=R.mural?b:i;const{ax:W,az:G,bx:N,bz:O,length:H,dx:ee,dz:ae,h:J,zone:Ee,bays:Ce}=R,ve=-Math.atan2(ae,ee),ye=(pe,we,Fe,ze,We,Ge,bt,wt)=>P(W+ee*pe-ae*Fe,s+we,G+ae*pe+ee*Fe,ze,We,Ge,bt,wt,ve);ye(H*.5,J*.5,0,H+.18,J,.61,c,.08),ye(H*.5,.12,0,H+.26,.23,.87,r,.055),ye(H*.5,J-.04,0,H+.23,.15,.79,u,.045);for(const pe of[-1,1]){ye(H*.5,.185,.418*pe,H+.17,.043,.035,g[Ee],.009),ye(H*.5,J+.043,.377*pe,H+.25,.051,.075,v,.012);const we=H/Ce;for(let Fe=0;Fe<Ce;Fe++){const ze=(Fe+.5)*we,We=we-.11;if(he(R,ze,J*.52,.309,pe,We,J*.8,.22,.059,m[Ee]),We<.84)continue;if(R.mural){he(R,ze,J*.54,.392,pe,We*.963,J*.83,.23,.031,p),he(R,ze,J*.54,.445,pe,We*.93,J*.79,.19,0,x);continue}const Ge=We*.87,bt=J*.33,wt=J*.62;he(R,ze,wt,.388,pe,Ge,bt,.18,.027,f),he(R,ze,wt,.435,pe,Ge-.065,bt-.047,.15,0,c),he(R,ze,wt,.437,pe,Ge-.18,bt-.129,.12,0,C[Ee]),he(R,ze-.025,J*.304,.392,pe,We*.86,J*.165,.1,.048,r),he(R,ze,J*.848,.386,pe,We*.9,J*.092,.064,.042,p);const Xt=ze+pe*We*.24;ye(Xt,J*.298,.452*pe,We*.21,.031,.018,h[Ee],.006);for(let Ht=0;Ht<3;Ht++)ye(ze-pe*(We*.3-Ht*.073),J*.305,.451*pe,.027,J*.08,.014,c,.004)}}for(const[pe,we]of[[W,G],[N,O]])P(pe,s+J*.5,we,.6,J+.01,.6,r,.095,ve),P(pe,s+J+.047,we,.8,.048,.8,v,.022,ve),P(pe,s+J+.075,we,.64,.026,.64,u,.014,ve)}_=i;for(const R of Jo.filter(({length:W,h:G,zone:N})=>W>3.8&&G>=1.8&&N<2)){const{ax:W,az:G,dx:N,dz:O,length:H,h:ee,zone:ae}=R,J=-Math.atan2(O,N),Ee=Math.min(2.44,H*.52),Ce=H*.19,ve=7;for(let ye=0;ye<ve;ye++){const pe=ye/(ve-1),we=Ce+pe*Ee,Fe=.17+.53*Math.sin(pe*Math.PI*.78),ze=new Ve(.095,Fe,.49,1,.031);ze.rotateZ(-.38);const We=W+we*N,Ge=G+we*O;A(ze,p,We,s+ee+Fe*.41,Ge,J),P(We+.16*Fe*N,s+ee+Fe*.85,Ge+.16*Fe*O,.107,.034,.43,ye===ve-1?h[ae]:g[ae],.007,J)}}const ge=new ce(.2126,.7152,.0722),Ie=Qt(wo[1],2.2),le=R=>new ce(R.color.r,R.color.g,R.color.b).dot(ge);Ie.color.multiplyScalar(le(h[0])/le(Ie));function je(R,W,G,N,O,H){const ee=[[0,0],[.35,0],[.35,G-.99],[.98,G-.38],[N,G-.38],[N+.2,G-.17],[N+.2,G],[.8,G],[0,G-.83]],ae=new Vt;ee.forEach(([Ce,ve],ye)=>ae[ye?"lineTo":"moveTo"](Ce*O,ve)),ae.closePath();const J=new oo(ae,{depth:.34,bevelEnabled:!0,bevelSegments:2,bevelSize:.055,bevelThickness:.045});A(J,r,R,s,W-.16);const Ee=[[.22,.36],[.22,G-.93],[.9,G-.25],[N+.03,G-.25]];for(let Ce=1;Ce<Ee.length;Ce++){const[ve,ye]=Ee[Ce-1],[pe,we]=Ee[Ce],Fe=new Ve(Math.hypot(pe-ve,we-ye)+.016,.048,.042,1,.012);Fe.rotateZ(Math.atan2(we-ye,(pe-ve)*O)),A(Fe,H,R+(ve+pe)*.5*O,s+(ye+we)*.5,W+.244)}return{x:R+.15*O,z:W}}_=w;const Oe=[];for(const[R,W,G]of[[-29,3.55,1.95],[-30.71,4.05,1.64]])Oe.push(je(xs,R,W,G,1,h[0]),je(bs,R,W,G,-1,Ie));_=i;const xt=new Ye(1.62,1.62,.018,72);A(xt,p,2.9,s+.013,-39.7);const He=new co(1.48,88);He.rotateX(-Math.PI*.5),A(He,yr(l,d.well),2.9,s+.026,-39.7);for(let R=0;R<32;R++){const W=Math.PI*2*R/32;P(2.9+1.55*Math.cos(W),s+.025,-39.7+1.55*Math.sin(W),R%4===0?.085:.045,.012,.025,R%4===0?h[3]:f,.002,-W)}const Me={x:3.55,y:s+6.08,z:-50.65},qe=(R,W,G)=>A(new tt(R,W,12,108),G,Me.x,Me.y,Me.z);qe(2.73,.185,r),qe(2.75,.066,Qt("#87f1ff",2.15)),qe(2.48,.034,h[1]);for(let R=0;R<3;R++){const W=new tt(3.03,.037,7,48,Math.PI*.41);W.rotateZ(R*Math.PI*(2/3)+.45),A(W,R===1?h[3]:h[2],Me.x,Me.y,Me.z+.19)}for(let R=0;R<8;R++){const W=R*Math.PI*.25-.13,G=Me.x+Math.cos(W)*2.72,N=Me.y+Math.sin(W)*2.72,O=new Ve(.18,.37,.37,2,.042);O.rotateZ(W),A(O,p,G,N,Me.z+.045)}const Xe=new re;for(const[R,W]of[[.79,g[2]],[1.06,h[0]]]){const G=new be(new tt(R,.022,7,52),W);G.rotation.x=R,Xe.add(G)}const Z=new be(new uo(.41,1),h[2]);Z.scale.y=1.57,Xe.add(Z),Xe.traverse(R=>R.layers.enable(3)),Xe.position.set(Me.x,Me.y,Me.z),o.add(Xe),o.add(S,z);for(const[R,W]of[[i,o],[w,S],[b,z]])for(const[G,N]of R){const O=mn(N);if(!O)throw new Error("Could not merge maze geometry.");const H=new be(O,G);H.receiveShadow=G===y||G===r,G!==y&&H.layers.enable(3),W.add(H),N.forEach(ee=>ee.dispose())}o.traverse(R=>R.layers.enable(Co)),t.traverse(R=>{R.isLight&&R.layers.enable(Co)});const fe=pr(o,s,a);return ur(o,n,s,V),t.add(o),{overhead(R){S.visible=R<.95,z.scale.y=1-.61*R,z.position.y=s*(1-z.scale.y)},signal:d,outerRim:[E[1],...$o,...Vn.slice(1,-1),...Ko,E[0]],onFloor(R,W){return W>=D?Math.abs(R-I)<2.43:oe(R,W)},blocked(R,W){for(const[[G,N],[O,H]]of ne){const ee=O-G,ae=H-N,J=q.clamp(((R-G)*ee+(W-N)*ae)/(ee*ee+ae*ae),0,1);if(Math.hypot(R-G-ee*J,W-N-ae*J)<.29)return!0}return W>-26.75&&W<-22.43&&Math.abs(Math.abs(R-I)-2.63)<.26||Oe.some(G=>Math.abs(G.x-R)<.36&&Math.abs(G.z-W)<.39)?!0:xr(R,W)},update(R){l.value=R,fe(R),Xe.rotation.set(.19*Math.sin(R*.4),R*.36,R*.17)}}}const{lerp:zt}=q,ue=t=>Math.sin(Math.PI*t),Mt=t=>new $(t);function zr(){const e=new Uint8Array(16384);for(let a=0;a<64;a++)for(let s=0;s<64;s++){const o=Math.cos(s*Math.PI*.5),i=Math.cos(a*Math.PI*.5),l=(Math.floor(s/4)+Math.floor(a/4))%2,r=Math.round(244+(l?o+.34*i:i+.34*o)*6+Math.sin((s*3+a)*Math.PI/16)*1.8);e.set([r,r,r,255],(a*64+s)*4)}const n=new os(e,64,64);return n.wrapS=n.wrapT=ti,n.repeat.set(6,5),n.magFilter=ns,n.minFilter=oi,n.generateMipmaps=!0,n.anisotropy=4,n.colorSpace=vt,n.needsUpdate=!0,n}function yt(t,e,n,a,s,o){const i=new Ue(1,1,n,a),l=i.attributes.position,r=i.attributes.uv,p=[];for(let c=0;c<l.count;c++){const f=r.getX(c),m=r.getY(c),h=s(f,m),g=o(f,m);l.setXYZ(c,h.x,h.y,h.z),p.push(g.r,g.g,g.b)}return i.setAttribute("color",new de(p,3)),i.computeVertexNormals(),j(t,i,e)}function Ze(t,e,n,a,s=22){const o=Array.from({length:s+1},(i,l)=>e(l/s));return j(t,new Ke(new Qe(o),s*2,n,6,!1),a)}function st(t,e,n){const a=zt(1.6,1.75,n)-.125*ue(n),s=.18+.065*(1-ue(n))+.029*Math.cos(4*Math.PI*n),o=n+.26*(1-e),i=(.082*Math.sin(4*Math.PI*o)+.031*Math.sin(8*Math.PI*o+.5))*ue(e)*(.38+.62*ue(n)),l=n-(.1+.48*(1-e)),r=.08*(Math.exp(-(l*l)/.006)-.58*Math.exp(-((l+.1)**2)/.012))*ue(e),p=.05*ue(e)+i+r;return L(t*(e*(1.19-.074*ue(n))+.77*p),zt(a,s,e)-.05*ue(e)+.61*p,zt(-1.09,1.12,n)+.043*ue(e)*(2*n-1))}function Mo(t,e,n){const a=st(t,n,1),s=Math.exp(-((n-.66)**2)/.022),o=a.x*(.52+.34*s),i=.087*Math.sin(e*3*Math.PI+n*1.35)*ue(e)*ue(n)*(1-.68*s);return L(zt(a.x,o,e),a.y-.072*e*n+.035*i,a.z+.026+.107*e*n+i)}function Tr(t){const e=new re,n=zr(),a=new Ae({map:n,vertexColors:!0,side:Re,roughness:.89,bumpMap:n,bumpScale:.0014}),s=a.clone();s.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vec3(.77,.39,.075);`)},s.customProgramCacheKey=()=>"backlit-tent-door";const o=Mt("#af462a"),i=Mt("#e97b41"),l=Mt("#ff9a52"),r=Mt("#653b36"),p=Mt("#a3543e"),c=X("#bc673c"),f=X("#753f32"),m=X("#c9a478"),h=X("#76462f"),g=X("#586162"),d=j(e,new Ve(2.22,.14,2.1,2,.046),X("#513c39"),0,.095,-.015);d.name="Groundsheet and raised floor";for(const b of[-1,1]){yt(e,a,32,40,(D,E)=>st(b,D,E),(D,E)=>{const B=.16+.32*D+.14*ue(E)+.07*Math.sin(4*Math.PI*(E+.26*(1-D)))*ue(D),V=Math.exp(-((E-(.63-.45*D))**2)/.018)*ue(D),Y=Math.exp(-((E-(.49-.42*D))**2)/.014)*ue(D);return i.clone().lerp(o,B+.44*V).lerp(l,.21*(1-D)+.12*E+.37*Y)}),yt(e,a,6,28,(D,E)=>{const B=st(b,1,E);return B.x-=b*.085*(1-D),B.y=zt(t(B.x,B.z)-.013,B.y,D),B},(D,E)=>r.clone().lerp(p,.12+.51*D+.09*ue(E))),Ze(e,D=>st(b,1,D),.016,f);for(const D of[.33,.69])Ze(e,E=>{const B=st(b,E,D);return B.x+=b*.004,B.y+=.004,B},.006,c);yt(e,a,20,25,(D,E)=>Mo(b,D,E),(D,E)=>i.clone().lerp(o,.25+.37*ue(D)*ue(E)).lerp(l,.09+.19*D)),Ze(e,D=>Mo(b,1,D),.012,c),Ze(e,D=>Mo(b,0,D),.014,f);const S=Mo(b,.6,.66);ke(e,S.clone().add(L(-.062,-.016,.016)),S.clone().add(L(.062,.016,.016)),.011,.011,m);const z=(D,E)=>Math.sin(2*Math.PI*(D*(1.72+.34*E)+.23*Math.sin(E*3.3)+.36*E+.046*b)),_=(D,E)=>{const B=.99*(1-E)+.008,V=Math.max(0,1-E/.67),Y=.35*V**.86*(1+.11*Math.sin(8*E+b)),te=z(D,E)*ue(D)*(.24+.76*ue(.93*E))*(1-.65*E);return L(b*zt(Y,B,D),.147+1.4*E+.02*te,.838+.037*ue(E)+.092*te-.068*V*(1-D))},A=Mt("#9e4227"),P=Mt("#ed8b2f"),I=Mt("#ffd46b");yt(e,s,36,32,_,(D,E)=>{const B=_(D,E),V=Math.exp(-((B.x+.08)**2/.37+(B.y-.58)**2/.34)),Y=.26+.46*V+.26*z(D,E)*ue(D)+.08*E;return A.clone().lerp(P,Y).lerp(I,V*(.29+.23*z(D,E)))}),Ze(e,D=>_(1,D),.011,c),Ze(e,D=>_(0,D*.67),.008,h),b===1&&Ze(e,D=>_(0,.67+D*.33),.006,c),Ze(e,D=>_(D,0),.013,f),yt(e,a,6,16,(D,E)=>{const B=_(1,E);return B.x-=b*.1*ue(D)*ue(E),B.z-=D*1.8,B.y-=.058*D*E,B},(D,E)=>o.clone().lerp(r,.2+.37*D+.26*(1-E)));for(const D of[0,1]){yt(e,a,6,8,(V,Y)=>{const te=D===1?1-V*(.124*(1-Y)+.002):V*(.124*(1-Y)+.002),oe=st(b,.84+.15*(1-Y),te);return oe.x+=b*.006,oe.y+=.004,oe},(V,Y)=>p.clone().lerp(o,.34+.2*Y));const E=st(b,.97,D),B=L(b*1.44,0,D===1?1.36:-1.27);B.y=t(B.x,B.z)+.027,Ze(e,V=>E.clone().lerp(B,V).add(L(0,-.025*ue(V),0)),.007,m,6),ke(e,B.clone().add(L(0,-.054,0)),B.clone().add(L(b*.022,.043,.01)),.011,.01,g)}}yt(e,a,64,6,(b,S)=>{const z=2*b-1,_=st(Math.sign(z),Math.abs(z),0);return _.x-=z*.085*(1-S),_.z+=.026*ue(b)*ue(S),_.y=zt(t(_.x,_.z)-.013,_.y,S),_},(b,S)=>p.clone().lerp(i,.14+.32*S));for(const b of[-1,1])Ze(e,S=>st(b,S,0),.012,f,32),yt(e,a,10,8,(S,z)=>{const _=Mo(b,S,1),A=_.x*(.93+.07*z),P=_.z-.14*(1-z)-.02;return L(A,zt(t(A,P)-.012,_.y,z),P)},(S,z)=>r.clone().lerp(p,.42*z));const u=X("#526868"),v=X("#415658");j(e,new Ve(.52,.075,1.38,3,.035),u,-.42,.198,-.12);for(const b of[-.64,-.39,-.14,.11,.36])Ze(e,S=>L(-.666+.493*S,.235+.004*ue(S),b+.016*ue(S)),.0035,v,8);const x=j(e,new Ye(.094,.094,.5,22),u,-.42,.28,-.69);x.rotation.z=Math.PI*.5;const C=-.055,M=.49,y=X("#574536");j(e,new Ye(.074,.081,.035,12),y,C,.18,M);const w=new Ae({color:"#ffc778",emissive:"#ff9f40",emissiveIntensity:1.5,roughness:.38});return j(e,new ei(.049,.059,3,12),w,C,.267,M),j(e,new Qn(.077,.047,12),y,C,.351,M),Ze(e,b=>L(C+.057*Math.cos(b*Math.PI),.346+.071*Math.sin(b*Math.PI),M),.005,y,14),Ze(e,b=>st(1,0,b),.017,c),e}function _r(){const t=new re,e={value:0},n=Pe(97),a=new Se({uniforms:{time:e},side:Re,vertexShader:`uniform float time;varying float height;varying float sideLight;
    void main(){float t=uv.y;height=t;sideLight=.5+.5*cos(uv.x*6.283);
      vec3 p=position;p.x+=t*t*(.052*sin(time*3.7+position.z*12.)+.025*cos(time*6.+position.x*10.));
      p.z+=.046*t*t*sin(time*3.+position.x*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying float height;varying float sideLight;
    void main(){vec3 c=mix(vec3(4.2,.51,.027),vec3(5.6,2.85,.62),smoothstep(.01,.31,height));
      c=mix(c,vec3(2.65,.29,.024),smoothstep(.30,1.,height+.13*sideLight));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});for(let s=0;s<8;s++){const o=s*2.4,i=s===0?0:.2*n(),l=s===0?.88:.28+.48*n(),r=new Ye(.003,.11+.035*n(),l,9,8,!0),p=r.attributes.position;for(let f=0;f<p.count;f++){const m=r.attributes.uv.getY(f),h=1+.74*Math.sin(Math.PI*m);p.setXYZ(f,p.getX(f)*h+.1*Math.sin(o)*m*m,p.getY(f)+l/2,p.getZ(f)*h+.14*Math.cos(o)*m*m)}const c=new be(r,a);c.position.set(i*Math.sin(o),0,i*Math.cos(o)),t.add(c)}return{group:t,time:e}}const en={west:-19.5,east:17.5,south:21.5,north:-16},eo={x:-6.45,z:-10.5};function Dr(t,e){const{west:n,east:a,south:s,north:o}=en;if(!e)return[[n,s],[a,s],[a,o],[n,o]];const i=[],l=[];for(let r=0;r<=16;r++){const p=q.lerp(t.entrance,t.exit,r/16),c=t.center(p),f=t.width(p)+.55;i.push([c-f,p]),l.push([c+f,p])}return[[n,s],[a,s],[a,t.entrance],...l,...e.outerRim,...i.reverse(),[eo.x,t.entrance],[eo.x,eo.z],[n,eo.z]]}function Ar(t){const e=t.map(([d,u])=>new De(d,u)),n=.78,a=t.map(([d,u],v)=>{const x=e[v].clone().sub(e[(v+e.length-1)%e.length]).normalize(),C=e[(v+1)%e.length].clone().sub(e[v]).normalize(),M=n/Math.max(.42,1+x.dot(C));return new De(d-M*(x.y+C.y),u+M*(x.x+C.x))}),s=new ni().setFromPoints(a).getCenter(new De),o=Math.max(...a.map(d=>d.distanceTo(s))),i=a.length,l=[0],r=[],p=[],c=[];for(let d=0;d<i;d++)l.push(l[d]+a[d].distanceTo(a[(d+1)%i]));const f=Math.round(l[i]/1.55);function m(d,u,v){for(let x=0;x<=i;x++){const C=a[x%i];r.push(s.x+(C.x-s.x)*d,u,s.y+(C.y-s.y)*d),p.push(l[x]/l[i]*f,v)}}const h=9;m(1,-10,(-10-h)/1.6);for(let d=0;d<=24;d++){const u=d*Math.PI/48;m(Math.cos(u),h+o*.64*Math.sin(u),u*o/1.6)}for(let d=0;d<25;d++)for(let u=0;u<i;u++){const v=d*(i+1)+u,x=v+i+1;c.push(v,x,v+1,v+1,x,x+1)}const g=new Ne;return g.setAttribute("position",new de(r,3)),g.setAttribute("uv",new de(p,2)),g.setIndex(c),g}function Ir(t,e,n){const a=Dr(e,n),s=matchMedia("(prefers-reduced-motion: reduce)"),o={contact:{value:new ce},age:{value:1},still:{value:0}},i=new Se({uniforms:o,transparent:!0,depthWrite:!1,side:Re,blending:dt,forceSinglePass:!0,vertexShader:`varying vec2 grid;varying vec3 pos;
      void main(){grid=uv;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 grid;varying vec3 pos;uniform vec3 contact;uniform float age,still;
      void main(){
        vec2 line=abs(fract(grid)-.5)/max(fwidth(grid),vec2(.001));
        float wire=1.-smoothstep(.3,1.25,min(line.x,line.y));
        float d=distance(pos,contact);
        float ripple=exp(-3.*abs(d-age*8.))*(1.-still);
        float fade=1.-smoothstep(.15,1.,age);
        float nearHit=1.-smoothstep(3.,18.,d);
        gl_FragColor=vec4(.23,.78,1.,fade*(wire*(.13+.35*nearHit)+ripple*.65+.035*nearHit));
      }`}),l=new be(Ar(a),i);l.name="Finale boundary dome",l.renderOrder=3,l.visible=!1,t.add(l);let r=-1/0;return{blocked(p,c,f,m){let h=!1;for(let g=0,d=a.length-1;g<a.length;d=g++){const[u,v]=a[g],[x,C]=a[d];v>c!=C>c&&p<(x-u)*(c-v)/(C-v)+u&&(h=!h)}return h?!1:(m-r<1.12||(r=m,o.contact.value.copy(f),l.visible=!0),!0)},update(p){const c=p-r;l.visible=c<1,o.age.value=Math.min(1,c),o.still.value=s.matches?1:0}}}const tn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class mo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Lr=new as(-1,1,1,-1,0,1);class Rr extends Ne{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const Er=new Rr;class na{constructor(e){this._mesh=new be(Er,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Lr)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class aa extends mo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Se?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=lo.clone(e.uniforms),this.material=new Se({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new na(this.material)}render(e,n,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Fa extends mo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,a){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let i,l;this.inverse?(i=0,l=1):(i=1,l=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),o.buffers.stencil.setClear(l),o.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Fr extends mo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Br{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const a=e.getSize(new De);this._width=a.width,this._height=a.height,n=new no(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ao}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new aa(tn),this.copyPass.material.blending=ai,this.clock=new si}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const n=this.renderer.getRenderTarget();let a=!1;for(let s=0,o=this.passes.length;s<o;s++){const i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),i.needsSwap){if(a){const l=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Fa!==void 0&&(i instanceof Fa?a=!0:i instanceof Fr&&(a=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const a=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(a,s),this.renderTarget2.setSize(a,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(a,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Wr extends mo{constructor(e,n,a=null,s=null,o=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=a,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $}render(e,n,a){const s=e.autoClear;e.autoClear=!1;let o,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=s}}const Ur={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class fo extends mo{constructor(e,n=1,a,s){super(),this.strength=n,this.radius=a,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new $(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new no(o,i,{type:ao}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new no(o,i,{type:ao});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new no(o,i,{type:ao});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),o=Math.round(o/2),i=Math.round(i/2)}const l=Ur;this.highPassUniforms=lo.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Se({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[6,10,14,18,22];o=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new De(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new ce(1,1,1),new ce(1,1,1),new ce(1,1,1),new ce(1,1,1),new ce(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=lo.clone(tn.uniforms),this.blendMaterial=new Se({uniforms:this.copyUniforms,vertexShader:tn.vertexShader,fragmentShader:tn.fragmentShader,blending:dt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $,this._oldClearAlpha=1,this._basic=new Be,this._fsQuad=new na(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let a=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(a,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(a,s),this.renderTargetsVertical[o].setSize(a,s),this.separableBlurMaterials[o].uniforms.invSize.value=new De(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2)}render(e,n,a,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=fo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=fo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const n=[],a=e/3;for(let s=0;s<e;s++)n.push(.39894*Math.exp(-.5*s*s/(a*a))/a);return new Se({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}}fo.BlurDirectionX=new De(1,0);fo.BlurDirectionY=new De(0,1);const Nr={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new De(1/1024,1/512)}},vertexShader:`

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

		}`};class jr extends aa{constructor(){super(Nr)}setSize(e,n){this.material.uniforms.resolution.value.set(1/e,1/n)}}const Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Gr extends mo{constructor(){super(),this.uniforms=lo.clone(Oo.uniforms),this.material=new ii({name:Oo.name,uniforms:this.uniforms,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this._fsQuad=new na(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ri.getTransfer(this._outputColorSpace)===li&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ci?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ui?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===di?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Le={x:-4.02,z:1.43,rx:5.56,rz:3.84,level:-.23},Ut=2.8,Vr=44.95,{smoothstep:Nt,lerp:On}=q;function ut(t){const e=Math.max(0,t-Ut),n=-5.78-.5*e+1.35*(Math.cos(.35*e)-1)+.34*Math.sin(.71*e),a=1.49+.47*Nt(e,0,2.9)+.33*Math.sin(.4*e+.5)+.24*Math.sin(.73*e-.36);return{center:n,half:a}}function Or(t,e){const n=(t-Le.x)/Le.rx,a=(e-Le.z)/Le.rz,s=Math.atan2(a,n);return Math.hypot(n,a)/(1+.047*Math.sin(5*s+.5)+.033*Math.cos(3*s-.9)+.021*Math.sin(8*s))}function ft(t,e){const n=Or(t,e);if(e<Ut)return n;const{center:a,half:s}=ut(e),o=Math.abs(t-a)/s,i=Nt(e,Ut,Ut+1),l=Math.max(0,.38-Math.abs(n-o));return On(n,Math.min(n,o)-l*l/(4*.38),i)}function qr(t){const a=[],s=[],o=[],i=[],l=Le.z-Le.rz*1.33;for(let p=0;p<=246;p++){const c=On(l,Vr,p/246),{center:f,half:m}=ut(c),h=(c-Le.z)/(Le.rz*1.33),g=Le.rx*1.34*Math.sqrt(Math.max(0,1-h*h)),d=c>=Ut-1,u=Math.min(g>0?Le.x-g:1/0,d?f-m*1.44:1/0),v=Math.max(g>0?Le.x+g:-1/0,d?f+m*1.44:-1/0);for(let x=0;x<=74;x++){const C=Number.isFinite(u)?On(u,v,x/74):Le.x;if(a.push(C,-c,0),o.push(Le.level-t(C,c)),i.push((C-f)/m,c-Ut),x<74&&p<246){const M=p*75+x,y=M+74+1;s.push(M,y,M+1,M+1,y,y+1)}}}const r=new Ne;return r.setIndex(s),r.setAttribute("position",new de(a,3)),r.setAttribute("bankDepth",new de(o,1)),r.setAttribute("riverCoord",new de(i,2)),r}function Xr(t){const{center:e,half:n}=ut(t);return e+n*1.35+1.18}function qo(t,e){return Nt(e,4.5,7)*(1-Nt(e,20.5,24))*(1-Nt(Math.abs(t-Xr(e)),.65,1.18))}function Hr(t,e,n){const a=Pe(12428),s=["#737982","#8c8891","#9a9085","#78777d"].map(f=>X(f));for(const[f,m,h]of[[5.8,-1,17],[8.1,1,19],[12.1,-1,31],[16.5,1,25],[20,-1,18],[25,1,26],[31.8,-1,25]])for(let g=0;g<h;g++){const d=f+(a()-.5)*3.15,{center:u,half:v}=ut(d),x=u+m*v*(.77+a()*.47),C=.063+a()**3*.37,M=xe(t,x,e(x,d)+C*.15,d,C,C*(.36+a()*.24),C*.73,s[g%4],a);C>.3&&gt(M,a(),a(),a(),a())}const o=[],i=[],l=new $("#486951"),r=new $("#bfc679"),p=new $;for(const[f,m]of[[5.7,-1],[7.8,1],[10.2,-1],[14.8,1],[18.4,-1],[24.9,1],[31.2,-1]])for(let h=0;h<12;h++){const g=f+(a()-.5)*2.6,{center:d,half:u}=ut(g),v=d+m*u*(1.03+a()*.17),x=e(v,g);for(let C=0;C<11;C++){const M=a()*Math.PI*2,y=.12+a()*.37,w=y*(.21+.55*a()),b=.01+a()*.017,S=v+(a()-.5)*.16,z=g+(a()-.5)*.16,_=Math.cos(M),A=Math.sin(M),P=(I,D)=>[S+_*w*I*I+A*b*(1-I)*D,x+y*(I-.15*I*I),z+A*w*I*I-_*b*(1-I)*D];for(const[I,D]of[[0,-1],[0,1],[.56,-1],[0,1],[.56,1],[.56,-1],[.56,-1],[.56,1],[1,0]])o.push(...P(I,D)),p.copy(l).lerp(r,I*.86),i.push(p.r,p.g,p.b)}}const c=new Ne;c.setAttribute("position",new de(o,3)),c.setAttribute("color",new de(i,3)),c.computeVertexNormals(),t.add(new be(c,new Ae({vertexColors:!0,side:Re,roughness:.88})));for(const[f,m,h]of[[7.65,-.68,.67],[11,.82,.61],[15.4,-.78,.6],[23.3,.74,.77],[31,-.57,.69]]){const{center:g,half:d}=ut(f),u=g+m*d,v=xe(t,u,n-.11,f,h,h*.57,h*.86,s[1],a);gt(v,a(),a(),a(),a())}}function Zr(){const t=Pe(9307),e=19,n=[],a=new Ne;a.setAttribute("position",new de([0,0,-.107,-.051,.01,-.038,0,.022,-.028,.05,.008,-.04,-.045,.008,.044,0,.017,.045,.042,.006,.048,0,.004,.112],3)),a.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]),a.computeVertexNormals();const s=new rt(a,new Ae({side:Re,roughness:.67}),e),o=new It;for(let l=0;l<e;l++)n.push({distance:(l+t()*.74)*32/e,speed:.51+t()*.16,lane:(t()-.5)*1.24,twist:t()*6.28,size:.64+t()*.36}),s.setColorAt(l,new $(["#c9a05b","#9eaa58","#b07b50"][l%3]));s.frustumCulled=!1;function i(l){n.forEach(({distance:r,speed:p,lane:c,twist:f,size:m},h)=>{const g=(r+l*p)%32,d=Ut+g,{center:u,half:v}=ut(d);o.position.set(u+(c+.065*Math.sin(g*.71+f))*v,Le.level+.027,d),o.rotation.set(.046*Math.sin(l*.93+f),f+.19*g+.18*Math.sin(g*.8),.045*Math.cos(l+f)),o.scale.setScalar(m*Nt(g,0,.65)*(1-Nt(g,31.3,32))),o.updateMatrix(),s.setMatrixAt(h,o.matrix)}),s.instanceMatrix.needsUpdate=!0}return i(0),{mesh:s,update:i}}const Yr="/gs-not-so-tiny-game/assets/sky-BXRmyu8O.webp";function Qr(){const t=Ro.load(Yr);t.colorSpace=vt,t.wrapS=gi;const e=new be(new qt(112,64,32),new Se({uniforms:{panorama:{value:t},night:{value:0},clock:{value:0}},side:Yn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 dir;uniform sampler2D panorama;uniform float night,clock;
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
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}function Kr(t,e,n){const a=t.getPixelRatio()>=1.5,s=new no(1,1,{type:ao,samples:a?0:2}),o=new Br(t,s);return o.addPass(new Wr(e,n)),o.addPass(new fo(new De(1,1),.28,.38,1.24)),o.addPass(new Gr),a&&o.addPass(new jr),o}function $r(t,e){const n=i=>{const l=Jt(i,0,i.steps*hn/2);return{value:new ro(l.x,l.z,Math.cos(i.yaw),Math.sin(i.yaw))}},a={uniforms:{...lo.clone(Ot.ReflectorShader.uniforms),clock:{value:0},firePosition:{value:e},pondShape:{value:new ro(Le.x,Le.z,Le.rx,Le.rz)},homePier:n(et),campPier:n(ht),worldToHull:{value:new _t}},vertexShader:`attribute float bankDepth;attribute vec2 riverCoord;varying vec2 channel;uniform mat4 textureMatrix;varying vec4 proj;varying vec3 wp;varying float depth;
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
      vec2 docks=min(pierDistances(p,homePier,${et.halfWidth}),pierDistances(p,campPier,${ht.halfWidth}));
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
    }`},s=qr(t),o=new Ot(s,{shader:a,clipBias:.002,textureWidth:896,textureHeight:504,multisample:0});return o.position.y=Le.level,o.rotation.x=-Math.PI/2,o.material.transparent=!0,o.material.depthWrite=!1,o.renderOrder=2,o}function yn(t,e,n,a,s,o,i){const l=new Ue(1,1,2,5),r=l.attributes.position,p=l.attributes.uv;for(let f=0;f<r.count;f++){const m=p.getY(f),h=p.getX(f)*2-1,g=Math.sin(Math.PI*(.015+.97*m))**.68*s;r.setXYZ(f,h*g,o*m+Math.sin(m*Math.PI)*a*.23+(1-Math.abs(h))*g*.38,m*a)}l.computeVertexNormals();const c=j(t,l,i,e.x,e.y,e.z);c.rotation.y=n}function Ba(t=!1){const e=[],n=[],a=[],s=t?9:36,o=t?[[0,.006],[.24,.036],[.48,.045],[.7,.038],[.91,.016]]:[[0,.006],[.1,.021],[.24,.036],[.4,.044],[.56,.045],[.7,.038],[.82,.027],[.91,.016],[.97,.007]],i=new $("#706292"),l=new $("#9266bb"),r=new $("#c094dd"),p=new $("#eed0f2"),c=new $;for(const[v,x]of o){const C=Math.sin(Math.PI*v);for(let M=0;M<s;M++){const y=M/s,w=y*2*Math.PI+.99*v+.19*v*v,b=y*3%1,S=Math.exp(-Math.pow((b-.32)/.09,2)),z=Math.exp(-Math.pow((b-.48)/.13,2)),_=x*(1+C*(.07*z-.13*S))*(1+.038*Math.cos(w-.7));e.push(.012*v*v+_*Math.cos(w),.115*v+.004*C*z,_*Math.sin(w)),c.copy(l).lerp(r,.22+.78*v).lerp(p,v*v*.64+C*z*.32).lerp(i,Math.max(0,1-4*v)).multiplyScalar(1-.24*C*S),a.push(c.r,c.g,c.b)}}for(let v=0;v<o.length-1;v++)for(let x=0;x<s;x++){const C=v*s+x,M=v*s+(x+1)%s;n.push(C,C+s,M,M,C+s,M+s)}const f=e.length/3;e.push(.014,.116,0),a.push(p.r,p.g,p.b);const m=e.length/3;e.push(0,-.002,0),a.push(i.r,i.g,i.b);const h=(o.length-1)*s;for(let v=0;v<s;v++){const x=(v+1)%s;n.push(h+v,f,h+x,v,x,m)}const g=new $("#756387"),d=new $("#cc9cce");if(!t)for(let v=0;v<3;v++)for(const[x,C,M]of[[0,.014,.94],[.32,.033,.89],[.65,.045,.63],[1,.052,.035]])for(let y=0;y<5;y++){const w=(y-2)/2,b=v*2*Math.PI/3+.62*x+w*M,S=C+.002*(1-Math.abs(w));if(e.push(S*Math.cos(b)+.002*x,.007+.054*x-.008*w*w*Math.sin(x*Math.PI),S*Math.sin(b)),c.copy(g).lerp(d,.85*x+.1*(1-Math.abs(w))),a.push(c.r,c.g,c.b),x<1&&y<4){const z=e.length/3-1;n.push(z,z+5,z+1,z+1,z+5,z+6)}}const u=new Ne;return u.setIndex(n),u.setAttribute("position",new de(e,3)),u.setAttribute("color",new de(a,3)),u.computeVertexNormals(),u}function Jr(){const t=new Ue(1,1,4,8),e=t.attributes.position,n=t.attributes.uv,a=[],s=new $("#527b71"),o=new $("#81a58b"),i=new $("#b2c194"),l=new $;for(let r=0;r<e.count;r++){const p=n.getY(r),c=n.getX(r)*2-1,f=.09*Math.sin(Math.PI*(.01+.98*p))**.84;e.setXYZ(r,c*f+.034*p*p,.23*p+.29*Math.sin(Math.PI*p*.93)-Math.abs(c)*f*.6,p),l.copy(s).lerp(o,.24+.55*p+.17*(c+1)).lerp(i,(1-Math.abs(c))**5*.56),a.push(l.r,l.g,l.b)}return t.setAttribute("color",new de(a,3)),t.computeVertexNormals(),t}function el(t,e){const n=Pe(8101),a=["#297553","#478d50","#86ae51","#b2ba56"].map(C=>X(C)),s=[[-10.37,1.72],[-9.15,-5.45],[1.16,-1.45],[6.35,-4.2],[5.2,3.6],[-.18,6.55],[-2.25,7.07],[7,-2]],o=11,i=17,l=new Lo({vertexColors:!0,roughness:.64,sheen:.26,sheenRoughness:.6,sheenColor:12229342});l.onBeforeCompile=C=>{C.fragmentShader=C.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.075*vColor.rgb;`)};const r=Jr(),p=new Ae({vertexColors:!0,roughness:.78,side:Re}),c=new re,f=Ba(),m=Ba(!0),h=new It,g=L(0,1,0),d=L(0,1,0),u=new $("#efebff"),v=new $("#fff2ff"),x=new $;for(const[C,M]of s){const y=new rt(f,l,o*i),w=new vi;w.position.set(C,e(C,M)+.4,M);const b=new rt(m,l,y.count);y.castShadow=y.receiveShadow=b.castShadow=b.receiveShadow=!0,w.addLevel(y,0),w.addLevel(b,5,.1),c.add(w);let S=0;for(let z=0;z<o;z++){const _=n()*6.28,A=Math.sqrt(n())*.95,P=C+Math.cos(_)*A,I=M+Math.sin(_)*A,D=e(P,I),E=.27+n()*.67,B=L(.1*Math.sin(_),E,.1*Math.cos(_));ke(t,L(P,D,I),L(P+B.x,D+E,I+B.z),.012,.006,a[0],5);for(let V=0;V<7;V++){const Y=V/7,te=(.21+.21*E)*(1-.44*Y),oe=j(t,r,p,P+B.x*Y*.6,D+E*Y*.64,I+B.z*Y*.6);oe.rotation.y=V*2.4+_,oe.scale.setScalar(te)}for(let V=0;V<i;V++){const Y=V/(i-1),te=V*2.399+_,oe=E*(.45+.54*Y),ne=.038*(1-Y)+.006,he=(1.03+.19*E)*(1-.57*Y);d.set((1-Y)*.84*Math.cos(te),.82+.18*Y,(1-Y)*.84*Math.sin(te)).normalize(),h.position.set(P+B.x*oe/E+ne*Math.cos(te),D+oe,I+B.z*oe/E+ne*Math.sin(te)).sub(w.position),h.quaternion.setFromUnitVectors(g,d),h.rotateY(te),h.scale.set(he,he*(.93+.19*Y),he),h.updateMatrix(),y.setMatrixAt(S,h.matrix),x.copy(u).lerp(v,.48+.43*Math.sin(_)).multiplyScalar(.84+.16*Y),y.setColorAt(S++,x)}}b.instanceMatrix=y.instanceMatrix,b.instanceColor=y.instanceColor}for(const[C,M]of[[-2.6,5.35],[.55,2.6],[-6.7,3.2],[6.4,-4.7],[-6.8,-4.95],[1.6,-4.6],[5.8,.65]])for(let y=0;y<4;y++){const w=C+n()*.65,b=M+n()*.65,S=e(w,b);for(let z=0;z<7;z++){const _=z*2.4+n()*.3,A=.42+n()*.48;for(let P=1;P<9;P++){const I=P/9,D=A*(.73*Math.sin(I*2.15)),E=A*I,B=L(w+Math.sin(_)*E,S+D,b+Math.cos(_)*E);for(const V of[-1,1])yn(t,B,_+V*.89,A*(.25*(1-I)+.07),A*(.043*(1-I)+.012),.035,a[(z+P)%3+1])}}}return c}function tl(t,e,n,a){const s=Pe(182);for(const l of[-1,1])for(let r=0;r<4;r++){const p=[],c=l<0?2.3+r*.15:.9-r*.15;for(let f=0;f<=18;f++){const m=f/18,h=c+l*-.17*Math.sin(m*3),g=L(e+2.48*Math.cos(h)+.1*Math.sin(12*m+r),n+1.65+2.47*Math.sin(c)-m*(.93+r*.14),a+.79+.04*Math.cos(m*8));if(p.push(g),f%2===0){const d=X(f%4===0?"#96aa45":"#67934b");yn(t,g,l*.69+f*.42,.15+s()*.11,.065,-.12,d)}}j(t,new Ke(new Qe(p),18,.015,5,!1),X("#726d38"))}j(t,new ts(.27,0),X("#506275"),e,n+4.01,a+.86).scale.set(.9,1.2,.25),j(t,new uo(.129),X("#ffd773",!0),e,n+4.01,a+.95).scale.set(.63,1.55,.4)}function Wa(t,e,n,a){const s=Pe(850);for(let o=0;o<23;o++){const i=s()*6.28,l=Math.sqrt(s()),r=e+l*.83*Math.cos(i),p=a+l*.58*Math.sin(i),c=.08+s()*.13,f=new co(c,18,.2,5.98);f.rotateX(-Math.PI/2);const m=j(t,f,X(o%2?"#8ca846":"#609e58"),r,n+.016+o*65e-5,p);if(m.rotation.y=i,o%8===0){for(let h=0;h<9;h++)yn(t,L(r,n+.025,p),h*.698+s()*.1,c*.59,.031,c*.39,X(h%2?"#ffd6bc":"#e997a8"));xe(t,r,n+.054,p,.037,.035,.037,X("#ffcf78"),s)}}}function ol(t,e,n){const a=Pe(4219),s=["#897868","#ad9a7f","#807875"].map(i=>X(i)),o=["#ad783d","#ac8a4f","#97704a","#b98b49"].map(i=>X(i));for(let i=0;i<95;i++){const l=a()*27-16,r=a()<.5?-1:1,p=n(l)+r*(1.23+.32*a()),c=a()*Math.PI*2;for(let f=0;f<4+Math.floor(i%5);f++){const m=p+(a()-.5)*.37,h=l+(a()-.5)*.66,g=e(m,h);if(f%3===0){const d=.033+.071*a();xe(t,m,g+.008,h,d,d*.31,d*.64,s[i%3],a)}else yn(t,L(m,g+.021,h),c+(a()-.5)*2.4,.055+.076*a(),.012+.013*a(),.002,o[f%4])}}}function nl(t,e,n,a){const s=Pe(711),o=["#6b7477","#968879","#b3a080","#8a9690"].map(i=>X(i));for(let i=0;i<11;i++){const l=i*.571+.09;for(let r=0;r<39;r++){const p=l+(s()-.5)*.45,c=.94+s()*.19,f=a.x+Math.cos(p)*a.rx*.97*c,m=a.z+Math.sin(p)*a.rz*c;if(Math.abs(f+1.42)<1&&m>2.1)continue;const h=e(f,m),g=.032+s()**2*.11;if(xe(t,f,h+.01,m,g,g*.34,g*.68,o[r%4],s),!(r%4||h-n>.21||h-n<-.19))for(let d=0;d<6;d++){const u=.19+s()*.32,v=(s()-.5)*.17,x=(s()-.5)*.17,C=new Ue(1,1,1,5),M=C.attributes.position,y=C.attributes.uv;for(let w=0;w<M.count;w++){const b=y.getY(w),S=(1-b*.97)*.011;M.setXYZ(w,v*b*b+(y.getX(w)*2-1)*S,u*b,x*b*b)}C.computeVertexNormals(),j(t,C,X(d%2?"#779349":"#adac65"),f,h,m)}}}}function Ua(t,e,n){const a=e.halfWidth*2,s=e.halfWidth-.02;for(let i=0;i<=e.steps;i++){const l=i*hn,{x:r,z:p}=Jt(e,0,l),c=j(t,new Ve(a+n()*.038,.11,.177,2,.013),X(["#ab5039","#bc6142","#bf6947","#a6533b"][i%4]),r,e.y,p);c.rotation.y=e.yaw+(n()-.5)*.011;for(const f of[-1,1]){const m=Jt(e,f*(e.halfWidth-.15),l);j(t,new Ye(.019,.019,.009,6),X("#67534c"),m.x,e.y+.06,m.z)}}for(const i of[-1,1])for(const l of[0,e.steps*hn]){const{x:r,z:p}=Jt(e,i*s,l);ke(t,L(r,-1.25,p),L(r,e.y+.28,p),.095,.097,X("#8c5237"));for(let c=0;c<3;c++){const f=j(t,new tt(.1,.014,5,11),X("#d9b988"),r,e.y+.1+.028*c,p);f.rotation.x=Math.PI/2}}const o=Jt(e,-s,.072);return L(o.x,e.y+.17,o.z)}function al(t,e){const n=L(0,.9,2.093),a=L(0,0,0);for(const h of[-1,1]){const g=j(t,new tt(.045,.01,7,16),X("#ab8350"),n.x,n.y,h*n.z);g.rotation.y=Math.PI/2}const s=new Qe([e.clone(),e.clone(),e.clone(),e.clone()]),o=24,i=7,l=.012,r=new Ke(new xi(e,e.clone().add(L(1,0,0))),o,l,i,!1),p=new be(r,X("#dfbd88"));p.frustumCulled=!1;const c=new ce,f=new ce;function m(h,g){s.points[0].copy(h),n.z=g?-2.093:2.093,t.localToWorld(a.copy(n)),s.points[3].copy(a),s.points[1].lerpVectors(h,a,.28).y-=.14,s.points[2].lerpVectors(h,a,.65).y-=.16,s.updateArcLengths();const d=s.computeFrenetFrames(o,!1),u=r.attributes.position,v=r.attributes.normal;for(let x=0;x<=o;x++){s.getPointAt(x/o,c);for(let C=0;C<=i;C++){const M=C/i*Math.PI*2,y=x*(i+1)+C;f.copy(d.normals[x]).multiplyScalar(-Math.cos(M)).addScaledVector(d.binormals[x],Math.sin(M)),u.setXYZ(y,c.x+f.x*l,c.y+f.y*l,c.z+f.z*l),v.setXYZ(y,f.x,f.y,f.z)}}u.needsUpdate=!0,v.needsUpdate=!0}return m(e,!1),{rope:p,update:m}}function sl(t,e,n){const a=new re,s={value:0},o=Pe(191),i=new Se({transparent:!0,depthWrite:!1,side:Re,uniforms:{time:s},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time;varying vec2 st;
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
    }`}),l=[[[-.32,1.25,-1.21],[-.24,1.34,-.52],[-.18,1.24,-.17],[-.12,.78,.12],[.01,.76,.34]],[[.01,.76,.34],[-.13,.76,.52],[-.31,.68,.76],[-.39,.3,1.01],[-.53,n-.03,1.26]],[[.03,.76,.34],[.2,.74,.54],[.41,.59,.68],[.46,.21,.86],[.34,n-.04,1.13]]];for(let g=0;g<l.length;g++){const d=new Qe(l[g].map(M=>new ce(...M))),u=new Ue(1,1,22,32),v=u.attributes.uv,x=u.attributes.position;for(let M=0;M<x.count;M++){const y=v.getX(M)-.5,w=v.getY(M),b=d.getPoint(w),S=[.76,.86,.46][g]*(.84+.24*w+.13*Math.sin(5.7*w+g));x.setXYZ(M,t+b.x+y*S,b.y+.052*Math.sin(y*7+w*3+g),e+b.z+.072*Math.sin(y*5.4+w*2))}const C=new be(u,i);C.renderOrder=3,a.add(C)}const r=124,p=new Float32Array(r),c=new Float32Array(r),f=new Float32Array(r*3);for(let g=0;g<r;g++){const d=g%3!==0;f.set([t+(d?-.53:.34)+(o()-.5)*.37,n+.025,e+(d?1.26:1.13)+(o()-.5)*.12],g*3),p[g]=o(),c[g]=o()}const m=new Ne;m.setAttribute("position",new it(f,3)),m.setAttribute("phase",new it(p,1)),m.setAttribute("seed",new it(c,1));const h=new To(m,new Se({uniforms:{time:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;attribute float phase,seed;varying float alpha;void main(){float t=fract(phase+time*(.66+seed*.49));vec3 p=position;p.y+=t*(1.-t)*(.45+seed*.85);
    p.xz+=vec2(cos(phase*33.),sin(phase*33.)+.6)*t*(.15+.30*seed);
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;gl_PointSize=clamp((17.+11.*seed)/max(1.,-eye.z),1.,7.);alpha=sin(t*3.14159)*.67;}`,fragmentShader:"varying float alpha;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.70,.97,1.,(1.-smoothstep(.14,1.,r))*alpha);}"}));return h.renderOrder=4,a.add(h),{group:a,time:s}}function Ms(t){if(t.some(n=>n.index))for(const n of t)n.index||n.setIndex(Array.from({length:n.attributes.position.count},(a,s)=>s));const e=mn(t);for(const n of t)n.dispose();return e}function ys(t){const e=[];t.traverseVisible(n=>{n.isGroup&&e.push(n)});for(const n of e){const a=new Map;for(const s of n.children){const{material:o,geometry:i}=s;!s.isMesh||s.isInstancedMesh||s.isSkinnedMesh||s.children.length||s.name||!s.visible||s.renderOrder||!o.isMaterial||o.transparent||o.map||o.vertexColors||!i.attributes.normal||i.drawRange.count!==1/0||Object.keys(i.morphAttributes).length||Object.keys(i.attributes).some(l=>!["position","normal","uv"].includes(l))||(s.updateMatrix(),!(s.matrix.determinant()<0)&&(a.has(o)||a.set(o,[]),a.get(o).push(s)))}for(const[s,o]of a){if(o.length<2)continue;const i=o.map(({geometry:r,matrix:p})=>{const c=r.clone();return c.deleteAttribute("uv"),c.applyMatrix4(p)}),l=new be(Ms(i),s);l.castShadow=o[0].castShadow,l.receiveShadow=o[0].receiveShadow,n.remove(...o),n.add(l)}}}const{smoothstep:Xo}=q,pt=-1,Tt=34,ho=15,Ss=t=>Math.max(0,10.8-t),Do=t=>11.6-.83*(t-ho)+1.65*(Math.hypot(t-ho,3.7)-3.7)-.13*Ss(t)**2,ks=t=>1.76+.024*(t-5)+.22*Math.cos((t-6)*.24),Sn=t=>-.83+1.65*(t-ho)/Math.hypot(t-ho,3.7)+.26*Ss(t),St=(t,e,n)=>new ce(Do(t)-n*Math.hypot(1,Sn(t)),ks(t)+e,t),Ps=10.8,qn=Math.atan2(Sn(Ps),1),Xn=St(Ps,0,0).add(new ce(Math.cos(qn),0,-Math.sin(qn)).multiplyScalar(3.5));function il(t,e,n){const a=Math.abs(t-Do(e))/Math.hypot(1,Sn(e)),s=(1-Xo(a,1.9,4.5))*Xo(e,pt-2,pt+1)*(1-Xo(e,Tt,Tt+2))*Xo(ft(t,e),1.18,1.52);return q.lerp(n,Math.max(n,ks(e)-.06),s)}function rl(t,e,n){return e>pt-n&&e<Tt+n&&Math.abs(t-Do(e))/Math.hypot(1,Sn(e))<1.84+n}function Na(t,e,n=.36,a=pt,s=Tt){const o=[],i=[],l=Math.ceil((s-a)/n);for(let p=0;p<=l;p++){const c=q.lerp(a,s,p/l);for(const f of[t,e])o.push(...f(c).toArray());if(p<l){const f=p*2;i.push(f,f+1,f+2,f+1,f+3,f+2)}}const r=new Ne;return r.setAttribute("position",new de(o,3)),r.setIndex(i),r.computeVertexNormals(),r}function ll(t){const e=new Map,n=new Ae({color:"#b6bcc1",roughness:.38,metalness:.67,side:Re}),a=new Ae({color:"#e3d9b7",roughness:.78,side:Re}),s=new Ae({color:"#f0b555",emissive:"#dd8b31",emissiveIntensity:.42,side:Re}),o=new Ae({color:"#454451",roughness:.79,side:Re});o.onBeforeCompile=r=>{r.vertexShader=`varying vec3 roadLocal;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadLocal=position;`),r.fragmentShader=`varying vec3 roadLocal;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 cell=floor(roadLocal.xz*76.);
      float grit=fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.54);
      diffuseColor.rgb*=.88+.19*grit;
    `)};function i(r,p){e.has(p)||e.set(p,[]);const c=r.index?r.toNonIndexed():r;c.deleteAttribute("uv"),e.get(p).push(c),c!==r&&r.dispose()}const l=(r,p,c,f,m=pt,h=Tt)=>i(Na(g=>St(g,c,r),g=>St(g,c,p),.32,m,h),f);l(-1.84,1.84,.055,o);for(const r of[-1,1]){const p=r*1.56;l(p-.023,p+.023,.064,a);const c=r*1.73,f=r*.047,m=[[c,.19],[c-f,.245],[c,.29],[c-f,.34],[c,.385]];for(let h=1;h<m.length;h++){const[g,d]=m[h-1],[u,v]=m[h];i(Na(x=>St(x,d,g),x=>St(x,v,u)),n)}for(let h=pt+.4;h<Tt;h+=1.1){const g=St(h,.17,c+r*.043),d=new _o(.066,.44,.06);if(d.translate(g.x,g.y,g.z),i(d,n),r>0&&Math.round((h-pt-.4)/1.1)%2===0){const u=new _o(.09,.05,.035),v=St(h,.36,c+r*.065);u.translate(v.x,v.y,v.z),i(u,s)}}}for(let r=pt+.2;r<Tt-.9;r+=1.9)l(-.033,.033,.067,a,r,r+.87);for(const[r,p]of e){const c=mn(p);p.forEach(m=>m.dispose());const f=new be(c,r);f.receiveShadow=!0,t.add(f)}}function cl(t,e){const n=new re;n.name="Greenwood exit",n.position.copy(Xn),n.rotation.y=qn,t.add(n);const a=bi(za),s=new Ae({color:8885393,roughness:.62,metalness:.48}),o=new Be({map:a,alphaTest:.45,toneMapped:!1}),i=3.65,l=i*221/410,r=1.1,p=new be(new Ue(i,l),o);p.name=`Exit ${za.number} sign face`,p.position.y=r+l/2,n.add(p);const c=s.clone();c.map=a,c.alphaTest=.45,c.side=Yn,c.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>","diffuseColor.a *= texture2D(map,vMapUv).a;")};const f=new be(p.geometry,c);f.position.copy(p.position),f.position.z=-.038,n.add(f);for(const m of[-1.04,1.04]){const h=n.localToWorld(new ce(m,0,-.1)),g=e(h.x,h.z)-n.position.y-.1,d=r+l*.51,u=new be(new _o(.082,d-g,.1),s);u.position.set(m,(g+d)/2,-.1),n.add(u)}}function fl(t){const e=[wi(t,new ce),Mi(t)],n=new Map([[16770222,19],[11254471,23],[13506336,8],[15276832,8]]),a=e.map((l,r)=>{l.body.scale.setScalar(.62),ys(l.body);const p=new Set;l.body.traverse(f=>{f.isMesh&&(f.castShadow=!1,f.receiveShadow=!1,p.add(f.material))});for(const f of p){const m=n.get(f.emissive?.getHex());m&&f.emissive.multiplyScalar(m)}const c=new yi;return c.arcLengthDivisions=768,c.getPoint=f=>St(q.lerp(Tt-1.8,pt+1.8,f),.062,r?-.68:.7),c}),s=9.8,o=Math.max(...a.map(l=>l.getLength()))/s+1.25;let i;return(l,r=!0)=>{const p=i===void 0?0:q.clamp(l-i,0,.08);i=l,e.forEach((c,f)=>{const m=a[f],{body:h}=c,d=q.euclideanModulo(l+1.12-f*1.55,o)*s/m.getLength();if(h.visible=r&&d<1,!h.visible)return;h.position.copy(m.getPointAt(d));const u=m.getTangentAt(d);h.rotation.set(-Math.asin(u.y),Math.atan2(u.x,u.z),0,"YXZ"),c.drive(p,s/.62,0,!1)})}}const Et={bankHeight:il,clearRoad:rl,obscuresBend(t,e,n){if(Math.hypot(t-Xn.x,e-Xn.z)<2+1.6*n)return!0;const a=et.z-1.43,s=(t-et.x)/(Do(ho)-et.x),o=q.lerp(a,ho,s);return s>0&&t<Do(e)-1.55&&Math.abs(e-o)<5.7*s+1.6*n},build(t,e){return ll(t),cl(t,e),fl(t)}};function hl(t,e){const n=document.createElement("canvas");n.width=n.height=192;const a=n.getContext("2d");a.translate(96,80),a.shadowColor=t,a.shadowBlur=20,a.fillStyle="#16132eee",a.strokeStyle=t,a.lineWidth=5,a.lineJoin=a.lineCap="round",a.beginPath(),a.arc(0,0,56,0,Math.PI*2),a.fill(),a.stroke(),a.shadowBlur=10,a.lineWidth=8,a.stroke(new Path2D("M-17 76L0 89L17 76")),a.scale(3.5,3.5),a.translate(-12,-12),a.lineWidth=1.85,a.stroke(new Path2D(e));const s=new io(n);return s.colorSpace=vt,s}function ja(t,{x:e,z:n}){return t.find(({spot:a})=>Math.hypot(e-a.x,n-a.z)<=a.radius)}function pl(t,e,n,a){e.layers.enable(5);const o=new re;o.visible=!1,t.add(o);const i=n.map(({spot:l,color:r,icon:p})=>{const c=new ss(new is({map:hl(r,p),depthWrite:!1,fog:!1}));return c.layers.set(5),c.renderOrder=5,c.position.set(l.x,l.y,l.z),o.add(c),c});return{hide(){o.visible=!1},update(l,r){const p=e.position;o.visible=!0,i.forEach((c,f)=>{const m=n[f],{spot:h}=m,g=Math.hypot(p.x-h.x,p.z-h.z),d=q.smoothstep(g,.4,1.1)*(1-q.smoothstep(g,11,17));if(c.visible=d>0,!c.visible)return;c.position.y=h.y+(a?0:.04*Math.sin(2.5*l+f)),c.material.opacity=d;const u=p.distanceTo(c.position);c.scale.setScalar(Math.min(1.18,u*(r===m?.15:.13)))})}}}const yo=[1,-16],Ft=[[[[1,-17],[2,-17],[1,-17],[1,-18]],[[2,-17],[1,-17],[2,-17],[1,-18]],[[1,-17],[1,-16],[2,-17],[1,-18]]],[[[2,-19],[1,-20],[2,-21],[1,-22],[1,-21]],[[1,-19],[2,-19],[1,-20],[2,-21],[1,-21]],[[2,-19],[1,-19],[1,-20],[2,-21],[1,-21]]],[[[0,-22],[-1,-22],[-2,-22],[-2,-20],[-2,-21]],[[0,-21],[-1,-22],[-2,-22],[-2,-20],[-2,-21]],[[0,-21],[-1,-21],[-2,-20],[-2,-22],[-2,-21]]],[[[-2,-22],[-3,-22],[-3,-21],[-3,-23],[-3,-24],[-2,-24]],[[-3,-21],[-3,-20],[-3,-22],[-3,-23],[-3,-24],[-2,-24]],[[-2,-20],[-2,-22],[-3,-22],[-3,-23],[-3,-24],[-2,-24]]],[[[-1,-25],[-1,-26],[-1,-25],[-1,-27],[-1,-28],[0,-28]],[[-1,-25],[-1,-27],[-1,-26],[-1,-27],[-1,-28],[0,-28]],[[-1,-25],[-1,-26],[-1,-28],[-2,-28],[-1,-28],[0,-28]]],[[[1,-28],[2,-28],[3,-27],[3,-28],[4,-28],[4,-26],[3,-26]],[[1,-28],[2,-28],[3,-28],[3,-27],[4,-27],[4,-25],[3,-26]],[[1,-28],[2,-28],[3,-28],[4,-27],[4,-25],[4,-26],[3,-26]]],[[[3,-27],[3,-28],[4,-27],[4,-25],[4,-24],[5,-23],[5,-21]],[[3,-27],[4,-27],[4,-25],[3,-24],[4,-24],[5,-23],[5,-21]],[[4,-27],[4,-28],[4,-26],[4,-25],[4,-24],[5,-23],[5,-21]]],[[[4,-20],[3,-20],[3,-18],[3,-19],[4,-19],[4,-21],[3,-22]],[[4,-20],[5,-19],[4,-19],[3,-19],[3,-18],[3,-20],[3,-22]],[[5,-19],[4,-20],[3,-20],[3,-19],[4,-19],[4,-21],[3,-22]]],[[[4,-21],[3,-20],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[3,-20],[4,-21],[3,-22],[3,-23],[2,-23],[2,-24],[2,-25],null],[[4,-21],[4,-19],[3,-20],[4,-21],[3,-22],[3,-23],[2,-24],null]]];function sa(t){if(!t)return{x:2.9,z:-39.7};const[e,n]=t;return{x:(e+.5-Math.abs(n%2)*.5)*wn,z:(n+.5)*Mn}}function Ho(t){return t?.[0]===3&&t[1]===-23?{x:7.12,z:-36.75}:sa(t)}function Ga(t,e){return!e||Math.abs(e[1]-t[1])>1}function ul(t,e,n=Math.random){const a=Ft[t].filter(s=>s!==e);return a[Math.floor(n()*a.length)]}const ia=[{radius:.104,points:50},{radius:.287,points:25},{radius:.49,points:10}];function dl(t,e){return ia.find(n=>Math.hypot(t,e)<=n.radius)?.points??0}const Cs=[[.72,1.67,0],[.28,2.81,.61]],on=t=>Cs.reduce((e,[n,a,s])=>e+n*Math.sin(a*t+s),0),Va=t=>Cs.reduce((e,[n,a,s])=>e-n*Math.cos(a*t+s)/a,0),ml=1.12;function gl(t){const e=Math.max(0,t)/ml%2;return 1-Math.abs(e-1)}const Ao=.65,Hn=.07,zs=t=>t<Ao-Hn?"low":t>Ao+Hn?"high":"level";function vl(t,e){const n=.66-.29*t,a=.21*e*(1-.53*t),s=1.84*(t-Ao),o=4*(.51-.21*t);return{duration:n,sample(i,l,r,p){return i.copy(l).lerp(r,p),i.x+=a*p*p,i.y+=p*(s+o*(1-p)),i}}}const Zo=2.6,un=8,xl=t=>Math.max(0,Math.ceil(t*un-1e-8)),ra=[{at:2.9,type:"rock"},{at:5.15,type:"root"},{at:7.08,type:"log"},{at:8.95,type:"spire"},{at:10.6,type:"root",span:1.04},{at:13.36,type:"rock"},{at:14.75,type:"log"},{at:16.37,type:"root",span:1.54},{at:19.72,type:"spire"},{at:21.46,type:"log"},{at:23.04,type:"root",span:1.8},{at:26.38,type:"rock"},{at:28.24,type:"spire"}],kn=29.78,bl={log:76,rock:99,spire:215},nn=t=>Math.max(0,560*t*(1.12-t)),Ts=t=>500+Math.max(0,.45-t)*470,_s=(t,e,n)=>Math.max(0,t+n*(e-560*n)),Ds=ra.flatMap(({at:t,type:e,span:n=0})=>{if(e==="spire")return[-.65,-.37,0,.32,.55].map(s=>{const o=s+.46,i=o<0?nn(.48+o):_s(nn(.48),Ts(.48),o);return{at:t+s,y:i+38}});const a=2+Math.round(n/.34);return Array.from({length:a+1},(s,o)=>{const i=-.34+(n+.68)*o/a;return{at:t+i,y:e==="root"?-99:nn(.56+i)+38}})});function Oa(){let t=0,e=0,n=-1,a=0,s=!1,o=0,i=0,l=0,r=null,p=0;const c=Ds.map(f=>({...f,taken:!1}));return{pearls:c,get time(){return t},get height(){return e},get score(){return i},get boostAge(){return r===null?-1:n},get bubbles(){return xl(this.breath)},get breath(){return 1-a/Zo},get pitch(){return n>=0?-.26*Math.cos(Math.PI*n/1.12):0},leap(){return n<0?(l=.2,!1):r!==null?!1:(r=e,p=Ts(n),n=0,!0)},tick(f,m){!m&&e>=0&&(s=!1),l>0&&n<0&&e>=-30&&!m&&(n=0,r=null,l=0),l-=f,n>=0?(n+=f,e=r===null?nn(n):_s(r,p,n),n>0&&e===0&&(n=-1)):m&&!s?e=Math.max(-147,e-430*f):e=Math.min(0,e+440*f),a=e<0?Math.min(Zo,a+f):0,a>=Zo-1e-9&&(a=Zo,s=!0),t+=f;for(const d of c)!d.taken&&Math.hypot((t-d.at)*360,e+42-d.y)<53&&(d.taken=!0,i++);const h=ra[o];if(!h)return t>=kn?"finish":null;const g=h.at+(h.span??0)+.185;if(t>g)o++;else if(t>h.at-.185){if(h.type==="root"){if(e>-112)return s?"air":"root"}else if(e<bl[h.type])return h.type}return null}}}const $t=q.smoothstep,la='<button type="button" data-action="leave">Leave</button>',qa='<svg aria-hidden="true" viewBox="0 0 18 24"><rect x="2" y="1" width="14" height="22" rx="7"/><path d="M9 6v4"/></svg> Click tiles <em></em><button type="button" data-action="replay">Show again</button>'+la,kt=.12,an=36,Xa="<kbd>777</kbd> Auto play on · Press again to take over <em></em>"+la;function wl(t,e,n,a,{top:s,bottom:o,side:i}){let l=1/0,r=-1/0,p=1/0,c=-1/0;for(const C of e){const{x:M,z:y}=sa(C),w=C?wn/2:1.62,b=C?Mn/2:1.62;l=Math.min(l,M-w),r=Math.max(r,M+w),p=Math.min(p,y-b),c=Math.max(c,y+b)}const f=Math.tan(an*Math.PI/360),m=Math.tan(kt+Math.atan(f*(1-2*s))),h=Math.tan(kt+Math.atan(f*(2*o-1))),g=i?.365:.5,d=r-l+.74;p-=.47,c+=.33;const u=Math.max((c-p)/(m-h),d/(2*f*a*(i?.55:.92)*(Math.cos(kt)-Math.sin(kt)*h))),v=(c+p+u*(m+h))/2,x=u*Math.cos(kt)+(v-(c+p)/2)*Math.sin(kt);t.set((l+r)/2+(1-2*g)*x*f*a,n+u,v)}function Ml({camera:t,scene:e,maze:n,route:a,ui:s,sound:o,record:i,place:l,reduced:r}){const{actor:p,pose:c}=Si(ki());ys(p);const f=a.terrace+.04,{tile:m,cat:h,well:g}=n.signal,d=new be(new co(.48,32),new Be({color:1052205,opacity:.53,transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2;const u=new re;u.add(p,d),u.traverse(N=>N.layers.enable(Co)),u.visible=!1,e.add(u);const v=new rs,x=new Kn(new ce(0,1,0),-f),C=new ce,M=new ce;let y,w,b,S,z,_,A,P;const I=[];let D,E,B,V;const Y=(N,O,H=0)=>{m.value.z=0,g.value=0,N?m.value.set(...N,O,H):g.value=O};let te,oe,ne,he=!1,ge=0,Ie=0,le=0;function je(){const{clientWidth:N,clientHeight:O}=s.host||{};ne={w:N,h:O,aspect:t.aspect};const H=s.trailLayout?.()??{top:.07,bottom:.24,side:!1};wl(C,oe,f,t.aspect,H)}function Oe(N){t.position.copy(M).lerp(C,N),t.rotation.set(-Math.PI*.5+kt,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld()}function xt(N){const{x:O,z:H}=Ho(N);u.position.set(O,f,H),p.position.y=0,c(0)}function He(N=!1){A=y?Ft[y-1][0].at(-1):yo,N||(w=ul(y,w)),xt(A),b=0,_=-1,z=0,S="watch",I.length=0,oe=[A,...w],Y(A,.15),s.hint(he?Xa:qa),s.badge("Smush Says",y+1+" / "+Ft.length,y/Ft.length),Me("Watch the floor"),je(),M.copy(!y||N?C:t.position),Oe(r?1:0)}function Me(N,O=-1){const H=w.map((ee,ae)=>'<i class="'+(ae<b?"lit":O===ae?"pulse":"")+'"></i>');s.caption("<small>"+N+'</small><div class="beats">'+H.join("")+"</div>")}function qe(){te=t.layers.mask,t.layers.set(Co),t.fov=an,n.overhead(1),he=!1,ge=0,Ie=0,p.rotation.y=Math.PI,u.visible=!0,y=0,P=0,o.loadVoice(),h.value.set(0,0,0,0),He()}function Xe(){S==="found"?qe():!he&&["watch","repeat","step"].includes(S)&&He(!0)}function Z(N){const O=b?w[b-1]:A;if(!N){P++,z=0,S="miss",Y(O,1,-1),o.miss(),s.caption('<span class="miss">Lost the sequence</span> · Watch again');return}D=Ho(O),E=Ho(w[b]),B=Ga(O,w[b]),z=0,V=B?.47:.29,S="step",p.rotation.y=Math.atan2(E.x-D.x,E.z-D.z),Y(w[b],.82,B?1:0),o.note(b)}function fe(N){if(N==="Digit7"||N==="Numpad7"){if(S==="found"||S==="reveal")return;ge=Ie>0?ge+1:1,Ie=.85,ge===3&&(ge=0,he=!he,le=.3,I.length=0,s.hint(he?Xa:qa));return}ge=0}function R(N,O,H){if(he||!H||S!=="repeat"&&S!=="step")return;const ee=S==="step"?b+1+I.length:b;if(ee>=w.length)return;v.setFromCamera({x:N,y:O},t);const ae=v.ray.intersectPlane(x,new ce);if(!ae||!n.onFloor(ae.x,ae.z))return;const[J,Ee]=dr(ae.x,ae.z),Ce=w[ee],ve=Ce?J===Ce[0]&&Ee===Ce[1]:Math.hypot(ae.x-2.9,ae.z+39.7)<1.65;S==="step"?I.push(ve):Z(ve)}function W(){const N=r?1:$t(z,.38,1.87);if(g.value=1.6*(1-N),u.visible=N<.09,t.fov=an+(64-an)*N,t.updateProjectionMatrix(),n.overhead(1-N),t.position.copy(C).lerp(new ce(2.9,f+1.68,-39.7),N),t.quaternion.setFromEuler(new jn(-Math.PI/2+kt,0,0,"YXZ")).slerp(new Ja().setFromEuler(new jn(.31,-2.745,0,"YXZ")),N),z<1.77)return;S==="reveal"&&(S="found",i(1),o.meow(),s.badge("Smush Says",Ft.length+" / "+Ft.length,1),s.caption("<small>Smush</small>"+(P?"You took the scenic route. Did you bring fish?":"First try? Fine. You can pet me.")),s.hint('<button type="button" data-action="replay">Play again</button><button type="button" data-action="leave">Explore the rotunda</button>'));const O=z-1.77,H=Math.pow(Math.max(0,Math.cos((O-.39)*2.5)),75);h.value.set($t(O,0,.41)+.075*Math.sin(O*3),1.15-2*$t(O,.13,.62),H,O<1.48?Math.abs(Math.sin(O*10)):0)}function G(N){if(z+=N,Ie-=N,S==="found"||S==="reveal")return W();if((ne.aspect!==t.aspect||ne.w!==s.host?.clientWidth||ne.h!==s.host?.clientHeight)&&(je(),Oe(1),M.copy(C)),S==="repeat"&&he){le-=N,le<=0&&Z(!0);return}if(S==="watch"){z-N<.63&&Oe(r?1:$t(z,0,.63));const O=.69-y*.033,H=(z-.84)/O,ee=Math.floor(H);if(ee<0)return;if(ee>=w.length){S="repeat",le=.35,Y(A,.22),Me("Your turn · Click in order");return}ee!==_&&(_=ee,o.note(ee),Me("Watch the floor",ee));const ae=H-ee;Y(w[ee],.86*(1-$t(ae,.52,.95)),Ga(ee?w[ee-1]:A,w[ee])?1:0)}else if(S==="step"){const O=Math.min(1,z/V),H=$t(O,0,1);if(u.position.set(q.lerp(D.x,E.x,H),f,q.lerp(D.z,E.z,H)),p.position.y=Math.sin(O*Math.PI)*(B?.92:.1),c(Math.sin(O*Math.PI*(B?1:2)),B?.46*Math.sin(O*Math.PI):0),O<1)return;b++,b<w.length?(S="repeat",le=.08,Me("Keep going"),Y(w[b-1],.23),I.length&&Z(I.shift())):(z=0,y++,S=y===Ft.length?"reveal":"saved",S==="reveal"?(he=!1,t.layers.mask=te,s.clearTrailLayout?.(),o.win(),s.caption(),s.hint(la)):(o.note(6),s.caption("<b>✓</b> Saved")))}else(S==="saved"&&z>.54||S==="miss"&&z>.88)&&He()}return{start:qe,key:fe,point:R,update:G,replay:Xe,prepare(N){const O=t.clone(),{x:H,z:ee}=Ho(yo);O.layers.set(Co),O.position.set(H,f+6,ee),O.rotation.set(-Math.PI/2,0,0);const ae=N.passes[0],J=ae.camera;ae.camera=O,u.position.set(H,f,ee),u.visible=!0;try{N.render()}finally{u.visible=!1,ae.camera=J}},spot:{...sa(yo),y:f+1.16,radius:1.95},idle:N=>Y(yo,.18+.1*Math.sin(N*2)),stop(){t.layers.mask=te,s.clearTrailLayout?.(),n.overhead(0),u.visible=!1,Y(yo,0),h.value.set(0,0,0,0),S==="found"&&l(2.9,-39.7,-2.745,.31)}}}function yl(t){if(!t)return;const e=t.createGain(),n=t.createGain();e.connect(t.destination),n.connect(t.destination),n.gain.value=1.6;const a=ln(t,new URL("/gs-not-so-tiny-game/assets/leaf-dive-WxWpg1L6.ogg",import.meta.url),e),s=ln(t,new URL("/gs-not-so-tiny-game/assets/leaf-air-pop-D7W4M3qU.ogg",import.meta.url),n);return{dive(){a.stop(),e.gain.cancelScheduledValues(t.currentTime),e.gain.setValueAtTime(.24,t.currentTime),a.play(.12,1,{offset:.07})},pop(o){const i=2**((un-1-o)/12);s.stop(),s.play(.08,i,{offset:.03,duration:.23})},surface(){e.gain.setTargetAtTime(0,t.currentTime,.035)},stop(){a.stop(),s.stop()}}}const Ha=`
  varying vec2 screen;
  void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`;function Sl(t,e,n){const a=Pe(472),s={value:0},o={value:0},i={value:0},l={value:new De},r=j(t,new Ue(2,2),new Se({uniforms:{panorama:{value:e},span:l,time:o,scroll:i,twilight:s},depthWrite:!1,vertexShader:Ha,fragmentShader:`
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
    }`}));r.frustumCulled=!1,r.renderOrder=-100;const p=us().children[0],c=j(t,new Ue(2,2),new Se({uniforms:{span:l},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),0,0,-3.65);c.frustumCulled=!1,c.renderOrder=-2;const f=[];for(const[h,g,d,u]of[[-18,2.47,9986715,.058],[-13,2.04,5455738,.11],[-8,1.53,1975885,.19]]){const v=new Ue(1,1);v.translate(0,.5,0);const x=new Be({map:p.material.map,alphaTest:.24,color:8558014});x.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb=diffuseColor.rgb*.38+vec3(${new $(d).toArray().join(",")})*(1.-.38*vMapUv.y);`)},x.customProgramCacheKey=()=>String(d);const C=new rt(v,x,120),M=new It;for(let y=0;y<120;y++){const w=y*.28,S=g*(.75+.23*Math.sin(w*.9+h)+.13*Math.cos(w*1.7+h))*(.81+.32*a());M.scale.set(S*(.52+.23*a()),S,1),M.position.set(w+a()*.21,-.14,h+a()*.49),M.rotation.z=(a()-.5)*.15,M.updateMatrix(),C.setMatrixAt(y,M.matrix)}for(let y=-1;y<=1;y++){const w=y?C.clone():C;t.add(w),f.push({trees:w,offset:y*33.6,speed:u})}}const m=new aa({uniforms:{tDiffuse:{value:null},span:l,time:o,scroll:i},vertexShader:Ha,fragmentShader:`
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
    }`});return Object.assign(m.uniforms,{span:l,time:o,scroll:i}),{water:m,update(h,g,d,u,v){s.value=q.smoothstep(v,3,kn),l.value.set(d,u),o.value=h*(n?.4:1),i.value=g;for(const{trees:x,offset:C,speed:M}of f)x.position.x=C-g*M%33.6}}}const lt=(t,e=.78)=>ta(new Ae({color:t,roughness:e,side:Re}),t,!1,!0),Io=lt("#737982"),po=lt("#88472f",.56),go=lt("#6d9047"),sn=lt("#4b292a"),kl=lt("#D58B4F"),Dt=lt("#74ac37"),dn=lt("#35723b"),As=lt("#ce80bb"),Pl=lt("#1a7474"),Za=lt("#092938"),Wn=new Be({color:new $(2.6,1.42,.32),side:Re});function jt(t,e,n,a=po){const s=new Qe(e),o=e.length*4,i=24,l=new Ke(s,o,1,i,!1),r=l.attributes.position;for(let p=0;p<=o;p++){const c=p/o*(n.length-1),f=Math.min(n.length-2,Math.floor(c)),m=s.getPointAt(p/o),h=q.lerp(n[f],n[f+1],c-f);for(let g=0;g<=i;g++){const d=g*2*Math.PI/i,u=p*(i+1)+g,v=h*(1+.075*Math.sin(d*9+c*.93)+.046*Math.sin(d*3-c)),x=L().fromBufferAttribute(r,u).sub(m).multiplyScalar(v).add(m);r.setXYZ(u,x.x,x.y,x.z)}}l.computeVertexNormals(),j(t,l,a)}function At(t,e,n,a,s,o,i){const l=[],r=[];for(let p=0;p<12;p++){const c=p*2.4,f=s*(.52+.57*i()),m=f*.105,h=Math.cos(c)*s*.86;for(let g=0;g<=5;g++){const d=g/5,u=l.length/3,v=e+h*d**1.5,x=n+f*d-.58*Math.abs(h)*d*d,C=a+Math.sin(c)*s*d*.58,M=m*Math.sin(.07+d*3.07);if(l.push(v-M,x,C,v,x+.45*M,C+.57*M,v+M,x,C),g)for(let y=u;y<u+2;y++)r.push(y-3,y-2,y,y,y-2,y+1)}}j(t,mt(l,r),o)}function ca(t,e,n,a,s){At(t,e,n,a,.28,dn,s);for(let o=-1;o<=1;o++){const i=.3+.26*s(),l=o*.15;ke(t,L(e,n,a),L(e+l,n+i,a),.011,.005,Dt);for(let r=0;r<9;r++){const p=.047-.003*r,c=.53+r*.06;xe(t,e+l*c+.026*Math.cos(r*2.7),n+c*i,a+.03*Math.sin(r*2.7),p,p*1.2,p,As,s)}}}function Is(t,e){const n=.82+e()*.09;for(const s of[-1,1]){const o=s*.31,i=s<0?.22+e()*.11:.39+e()*.14,l=xe(t,o,-1.48,-.18,.58,1.97,.62,Io,e);l.rotation.set(-.06,e()*.65,.27*s),gt(l,e(),e(),i*.8,e())}const a=xe(t,.04,n-.78,.17,.63,.87,.61,Io,e);gt(a,e(),e(),.65,e()),a.rotation.set(-.08,.3,.23);for(let s=0;s<9;s++){const o=e()*.61-.41;xe(t,o,n-.1+o*.41,.07+e()*.3,.17,.082,.24,go,e)}At(t,-.17,n-.15,.16,.31,Dt,e)}const Cl=new Be({color:new $(.46,2.7,2.25),side:Re});function zl(t,e){Is(t,e);const n=xe(t,0,.7,-.16,.66,1.47,.67,Io,e);gt(n,e(),e(),.31,e()),n.rotation.set(-.04,.18,.07);const a=xe(t,.45,.45,-.07,.47,.92,.6,Io,e);gt(a,e(),e(),.48,e()),a.rotation.set(.1,.32,-.19),At(t,.57,1.12,.14,.41,Dt,e);for(let s=0;s<8;s++){const o=e()*.6-.4;xe(t,o,1.97+.13*o,.03+e()*.17,.21,.1,.26,go,e)}At(t,-.19,1.96,.11,.25,Dt,e);for(const s of[.84,1.12]){const o=mt([-.25,0,0,0,.17,0,.25,0,0,.25,-.11,0,0,.05,0,-.25,-.11,0],[0,1,4,0,4,5,1,2,3,1,3,4]);j(t,o,Cl,0,s,.89)}}function Ls(t,e){const n=.22+e()*.38;jt(t,[L(1,10,0),L(1,5,0),L(n,3,0),L(-.12,1.54,0),L(.04,.7,0),L(.14,-.31,0)],[1.34,1,.55,.51,.45,.06]);for(const a of[-1,1]){jt(t,[L(.04,1.48,.1),L(a*.36,.89,.21),L(a*.64,.48,.22),L(a*.58,-.02,.25),L(a*.3,-.4,.26)],[.32,.24,.136,.086,.012]),jt(t,[L(.29,2.76,0),L(a*.72,3.25,0),L(a*1.24,3.94,.1),L(a*2.5,4.36,.08)],[.39,.3,.14,.018]);for(let s=0;s<4;s++){const o=a*(.4+e()*.48),i=1.01+.44*e(),l=new Qe([L(a*.22,i+.66,.33),L(o,i,.48),L(o+.08,i-.35,.46),L(o,i-.78,.44)]);j(t,new Ke(l,18,.01,5,!1),dn);for(let r=1;r<=9;r++){const p=l.getPointAt(r/9);xe(t,p.x+(r%2?.042:-.042),p.y-.044,p.z,.043,.099,.025,r%3?dn:Dt,e).rotation.set(.12,0,r%2?.65:-.65)}}for(let s=0;s<15;s++){const o=so(t,a*(1.14+e()*.7),3.83+.085*s,1.22+1.17*e(),.52+e()*.47,.4+e()*.43,.16,"#b1df72");o.rotation.x=.21+e()*.49,o.position.x=a*(.3+e()*.56)}}for(let a=0;a<8;a++){const s=a*.72;xe(t,.57*Math.cos(s),1.04+.32*e(),.47*Math.sin(s),.28,.17,.16,go,e)}ca(t,.23,1.21,.55,e)}function Tl(t,e,n){for(const s of[0,n]){const o=new re;Ls(o,e),o.scale.set(s===0?1:-1,.92+.14*e(),1),o.position.x=s,t.add(o)}const a=s=>Math.sin(s/n*Math.PI);for(const s of[-1,1]){const o=[],i=[];for(let l=0;l<=12;l++){const r=n*l/12,p=Math.sin(r*2.9)*s;o.push(L(r,.14+.62*(1-a(r))**3+.105*p,.06+s*.21*Math.cos(r*2.9))),i.push(.27+.11*Math.cos(r*1.9+s)**2)}jt(t,o,i,s===1?po:sn)}for(let s=.43;s<n-.25;s+=.31+e()*.13){const o=.46+.53*(1-a(s))**3+.09*e();xe(t,s,o,.12,.38,.15,.34,go,e),e()<.22?ca(t,s,o+.07,.23,e):At(t,s,o+.07,.2,.18+e()*.33,Dt,e);const i=e()-.5;jt(t,[L(s,o,.22),L(s+i*.48,.18,.41),L(s+i*.76,-.04,.37),L(s+i,-.19-e()*.22,.29)],[.105,.091,.047,.006],po)}}function _l(t,e){const n=new re;t.add(n),n.rotation.set(-.035,-.61,.18),jt(n,[L(0,0,-1.63),L(-.04,.012,-.65),L(.024,.01,.3),L(0,0,.62)],[.59,.56,.555,.51]);for(let a=0;a<23;a++){const s=a*2.399,o=Math.cos(s),i=Math.sin(s);jt(n,[L(o*.55,i*.55,-1.61),L(o*.53-.05,i*.52,-.43),L(o*.51+.06,i*.51,.37),L(o*.48,i*.48,.61)],[.045,.07,.049,.026],a%4?po:sn)}j(n,new co(.53,48),sn,0,0,.623),j(n,new co(.47,48),kl,0,0,.635);for(let a=0;a<7;a++){const s=j(n,new tt(.051+a*.059,.009,5,42),sn,.028,0,.642);s.scale.y=.87+e()*.19}ke(n,L(0,.39,0),L(-.24,.78,.02),.13,.069,po);for(let a=0;a<9;a++)xe(t,.11+e()*.64,.47,-.17,.23,.13,.29,go,e);At(t,.26,.52,-.07,.21,Dt,e)}function Dl(t,e,n){const a=new re;for(let o=0;o<54;o++){const i=o*.48,l=n===0?.02+.158*Math.sin(i*1.78)+.09*Math.cos(i*2.6):n===1?-2.87:-3.38,r=.27+.4*e();xe(a,i,l-.36,e()*.45,.45+r,.4+r*.64,.49,n===2?Za:Io,e),n===0?(xe(a,i,l+.085,.42,r+.18,.18,.29,go,e),o%4===0?ca(a,i,l+.17,.48,e):At(a,i,l+.22,.39,.13+e()*.36,o%2?Dt:dn,e)):At(a,i,l+.08,.38,.34+e()*.55,n===1?Pl:Za,e)}const s=t(a);if(!n)for(const o of s.children){const i=o.geometry.attributes.position;for(let l=0;l<i.count;l++)i.setY(l,Math.max(-.041,i.getY(l)))}return s}function Al(){const t=new re;for(const n of[0,2.7])ke(t,L(n,-3.7,0),L(n,3.1,0),.047,.039,po),j(t,new uo(.11),Wn,n,3.1,0).scale.y=1.55;const e=new Qe([L(0,3,0),L(1.35,2.74,0),L(2.7,3,0)]);j(t,new Ke(e,24,.012,6,!1),Wn);for(let n=0;n<9;n++){const a=e.getPointAt(n/9),s=e.getPointAt((n+1)/9);j(t,mt([...a.toArray(),...s.toArray(),a.x+.13,a.y-.37,.05],[0,1,2]),n%2?As:Wn)}return t}function Il(t,e){const n=[],a=[],s=[];for(const[c,f]of[[-.24,.008],[-.17,.065],[-.07,.079],[.08,.052],[.185,.018],[.28,.085]]){const m=n.length/3;for(let h=0;h<10;h++){const g=h*.2*Math.PI,d=Math.sin(g);if(n.push(c,d*f,Math.cos(g)*f*(c>.2?.12:.6)),s.push(...new $(1524327).lerp(new $(7256490),.53-d*.46).toArray()),m){const u=m+h,v=m+(h+1)%10;a.push(u-10,v-10,u,v-10,v,u)}}}const o=mt(n,a);o.setAttribute("color",new de(s,3));const i=new Ae({vertexColors:!0,roughness:.33,metalness:.38,side:Re}),l=new rt(o,i,7),r=new It,p=Array.from({length:l.count},(c,f)=>[f*.38,e()*.43,e()*.37+.63]);return t.add(l),l.frustumCulled=!1,(c,f,m)=>{const h=m+5,g=m*.5+1-(c*.47+f*.57)%h;p.forEach(([d,u,v],x)=>{const C=f*2.2-x*.85;r.rotation.set(0,.41*Math.sin(5*C),.125*Math.cos(C)),r.scale.setScalar(v),r.position.set(g+d,-1.96+u+.105*Math.sin(C),-2.1-.11*x),r.updateMatrix(),l.setMatrixAt(x,r.matrix)}),l.instanceMatrix.needsUpdate=!0}}function Ll(t,e){const n=Pe(817),a=[];for(const[l,r,p]of[[0,.32,-4.5],[1,.65,-3],[2,1.18,2.8]]){const c=Dl(e,n,l);for(let f=-1;f<=1;f++){const m=f?c.clone():c;t.add(m),m.position.z=p,a.push({group:m,offset:f*25.92,rate:r})}}const s=ra.map(({type:l,at:r,span:p=0})=>{const c=new re;return p?Tl(c,n,p*3.6):{root:Ls,log:_l,rock:Is,spire:zl}[l](c,n),{at:r,span:p,group:e(c)}}),o=e(Al());s.push({at:kn,group:o});for(const{group:l}of s)t.add(l),l.position.z=-1.3;const i=Il(t,n);return(l,r,p,c,f)=>{i(l,f,c);for(const{group:m,offset:h,rate:g}of a)m.position.x=h-l*g%25.92;for(const{at:m,group:h,span:g=0}of s)h.position.x=r+m*p-l-(h===o?1.35:0),g&&(h.scale.x=p/3.6),h.visible=h.position.x<c/2+3&&h.position.x+g*p>-c/2-3,h.visible&&h!==o&&(h.position.y=.023*Math.sin(3.4*f+m))}}function Rl(t){const e=Ds.length,n=new Ue(1.14,1.14),a=new Pi(new Float32Array(e),1);n.setAttribute("fade",a);const s=new Se({transparent:!0,depthWrite:!1,blending:dt,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),o=new rt(n,s,e),i=new _t;o.frustumCulled=!1,t.add(o);const l=new Map;return(r,p,c,f,m)=>{r.time||l.clear(),s.uniforms.time.value=p;let h=0;for(const g of r.pearls){const d=c+(g.at-r.time)*f;if(Math.abs(d)>m/2+.8)continue;g.taken&&!l.has(g)&&l.set(g,p);const u=g.taken?.001+(p-l.get(g))*3.2:0;u>=1||(a.setX(h,u),o.setMatrixAt(h++,i.makeTranslation(d,g.y/100+.038*Math.sin(4*p+g.at),1)))}a.needsUpdate=o.instanceMatrix.needsUpdate=!0,o.count=h}}function El(t,e){const n=Pe(209),a=224,s=new Ne,o=new it(new Float32Array(a*3),3),i=new it(new Float32Array(a),1);s.setAttribute("position",o),s.setAttribute("size",i);const l=new Se({transparent:!0,depthWrite:!1,blending:dt,vertexShader:`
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
      }`}),r=new To(s,l);r.frustumCulled=!1,t.add(r);const p=Array.from({length:158},()=>[n(),n(),n()]);let c=[];return{reset(){c=[]},splash(f=0){if(!e)for(let m=0;m<24;m++)c.push({height:f,x:n()*1.54-.77,vx:4.6*(n()-.68),vy:f?n()*1.5-.6:.75+n()*2.9,age:0})},update(f,m,h,g,d,u,v,x){let C=0;function M(y,w,b,S){C!==a&&(o.setXYZ(C,y,w,b),i.setX(C++,S*x))}for(const[y,w,b]of p){const S=q.euclideanModulo(y-m*(.1+.45*b)/h,1),z=u?(w+.29*f)%1*6-1:w*6.5-2.92+.18*Math.sin(y*49+f*1.1);M((S-.5)*h,z,u?1:-2,(z>0?10:6)*(.38+b)*(.82+.24*Math.sin(5*f+50*b)))}if(d<.01)for(let y=0;y<18;y++){const w=(y/18+f*1.67)%1,b=d<-.2?d+.24+w*.85+.12*Math.sin(y*31):.025+.137*Math.sin(Math.PI*w)*Math.cos(y*2.43);M(g-.62-1.87*w,b,1,(1-w)*10)}for(const y of c)y.age+=v,M(g+y.x+y.age*y.vx,y.height+y.age*(y.vy-4.5*y.age),1,14*(1-y.age));c=c.filter(y=>y.age<.81),o.needsUpdate=i.needsUpdate=!0,s.setDrawRange(0,C)}}}function Fl({environment:t,panorama:e,bake:n,rider:a,reduced:s}){const o=new Zn,i=new as(-7,7,4.4,-3.6,.1,42);i.position.z=8,o.environment=t,o.environmentIntensity=.78;const l=Sl(o,e,s),r=new fn(16765081,3.1),p=new fn(11987199,3.8);r.position.set(4,5,1),p.position.set(-2,3,-4),o.add(r,p,new ls(16768508,4506863,1.03));const c=Ll(o,n),f=Rl(o),m=El(o,s);let h=0;function g(d,u,v,x,C,M,y){if(!(M>0&&Number.isFinite(M)))return;const w=Math.max(9,8*M),b=w/M;(w!==h||i.top!==b*.55)&&(h=w,i.left=-w/2,i.right=w/2,i.top=b*.55,i.bottom=-b*.45,i.updateProjectionMatrix());const S=-.265*w,z=q.clamp(w*.26,3.1,4.2),_=d.time*z;l.update(u,_,w,b,d.time),c(_,S,z,w,u),f(d,u,S,z,w);const A=d.height/100,P=v==="lost",I=v==="finish",D=s?0:.036*Math.sin(4.9*u);a.root.position.set(S,A+.087+D,.05),a.root.rotation.z=s?0:P?-.36*Math.min(1,x*3):A>0?-d.pitch:D*1.5;const E=P?1:A>0?Math.abs(d.pitch)*3.65:A<-.1?.68:0;a.pose(u,E,s||P||I?-1:d.boostAge),m.update(u,_,w,S,A,I,C,y/b/85)}return{draw:g,mount(){o.add(a.root)},reset:m.reset,splash:m.splash,compile(d,u){return cs(d,i,o,{outputTarget:u})},render(d){const[u,v]=d.passes,x=u.scene,C=u.camera,{strength:M,threshold:y}=v;u.scene=o,u.camera=i,v.strength=.48,v.threshold=.83,d.insertPass(l.water,1);try{d.render()}finally{d.removePass(l.water),u.scene=x,u.camera=C,v.strength=M,v.threshold=y}}}}const Yo=new Lo({color:3560038,roughness:.61,metalness:.08,clearcoat:.17,clearcoatRoughness:.42,sheen:.7,sheenColor:7386542,sheenRoughness:.69}),Un=new Ae({color:15116645,metalness:.25,roughness:.46}),Bl=new Be({color:16775642}),Wl=new Lo({color:1052438,roughness:.13,clearcoat:1}),Ul=new Lo({color:13107189,roughness:.08,metalness:.55,clearcoat:1}),Ya=new qt(1,32,22),Rs=new qt(1,12,9);function Bt(t,e,n,a,s,o,i,l,r=Rs){const p=j(t,r,e,n,a,s);return p.scale.set(o,i,l),p}function Nl(t){const a=L(0,1,0),s=new re,o=new re,i=[];s.name="Smush · river spider",s.rotation.y=-2.2,s.scale.setScalar(3.56),Ci((b,S,z,_,A)=>{b<0?Bt(o,Yo,0,S+.011,b-.008,z*1.31,_*1.3,A*1.12,Ya):Bt(o,Yo,0,S,b,z*1.07,_,A*.93,Ya)},(b,S,z,_)=>{const A=_.clone().applyAxisAngle(a,-2.2).multiplyScalar(3.0616),P=A.x/1.15,I=Wt(P,1).z-.07*P*P,D=.91*Math.tanh(1.25*(A.z-.07*P*P)/I),E=Wt(P,D).divideScalar(3.56).applyAxisAngle(a,2.2);z.copy(E).multiplyScalar(.88),z.y=E.y+.018,S.lerp(z,.11);const B=a.clone().cross(S).normalize();i.push({hip:b,knee:S,ankle:z,toe:E,hinge:B})});for(const b of[-1,1]){Bt(o,Wl,b*.017,.079,-.091,.013,.014,.011),Bt(o,Bl,b*.017+.003,.085,-.101,.0034,.0034,.002),Bt(o,Un,b*.031,.06,-.08,.008,.004,.006);for(let S=0;S<3;S++)Bt(o,Un,b*.028,.106,.025+.016*S,.005,.003,.011).rotation.set(-.14,b*.52,-b*.57)}const l=t(o);s.add(l);function r(b,S){const z=new rt(b,S,8);return z.instanceMatrix.setUsage(zi),s.add(z),z}const p=L(),c=new It;function f(b,S,z=Yo,_=0,A=1){const P=new Ye(S,b,A-_,12).translate(0,(_+A)/2,0),I=r(P,z);return(D,E,B)=>{p.subVectors(B,E),c.scale.y=p.length(),c.position.copy(E),c.quaternion.setFromUnitVectors(a,p.normalize()),c.updateMatrix(),I.setMatrixAt(D,c.matrix),D===7&&(I.instanceMatrix.needsUpdate=!0)}}const m=f(.009,.007),h=f(.007,.0045),g=f(.0045,.0026),d=f(.0071,.00687,Un,.08,.145),u=r(Rs,Yo),v=new _t,x=L(),C=L(),M=L(),y=L();function w(b,S,z){l.position.y=.017+.003*Math.sin(4*b)-.021*S,l.rotation.x=.035*Math.sin(b*3)-.14*S;for(const[_,{hip:A,knee:P,ankle:I,toe:D,hinge:E}]of i.entries())x.copy(A).applyQuaternion(l.quaternion).add(l.position),C.copy(P),C.y+=.004+.003*Math.sin(4*b+_*1.5)-.019*S,C.x*=1+.08*S,M.copy(I),y.copy(D),z&&(y.sub(I).applyAxisAngle(E,1.84*z),M.sub(C).applyAxisAngle(E,1.07*z),C.sub(x).applyAxisAngle(E,-.28*z).add(x),M.add(C),y.add(M)),m(_,x,C),h(_,C,M),d(_,C,M),g(_,M,y),u.setMatrixAt(_,v.makeScale(.0075,.0075,.0075).setPosition(C));u.instanceMatrix.needsUpdate=!0}return{spider:s,pose:w}}function Wt(t,e){const n=.79*Math.pow(Math.max(0,1-t*t),.8)*(1-.22*t),a=.15*t*t+.05*t**5+.1*e*e*(1-t*t);return L(1.15*t,a+.009*e*Math.sin(18*t),e*n+.07*t*t)}function jl(t){const e=new re,n=[],a=[],s=[],o=new Ae({color:12773233,roughness:.48}),i=new Ae({vertexColors:!0,side:Re,roughness:.61}),l=new $(1464103),r=new $(9030441);for(let f=0;f<=64;f++)for(let m=0;m<=24;m++){const h=f/32-1,g=m/12-1,d=f*25+m,u=Wt(h,g);n.push(...u.toArray());const v=.25+.25*Math.abs(g)+.23*h*h+.18*Math.sin(19*h-4*Math.abs(g)),x=1-.79*Math.exp(-4*u.x**2-6*u.z**2);s.push(...l.clone().lerp(r,v).multiplyScalar(x).toArray()),f&&m&&a.push(d-26,d-25,d,d-26,d,d-1)}const p=mt(n,a);p.setAttribute("color",new de(s,3)),j(e,p,i);function c(f,m){const h=new Qe(f);j(e,new Ke(h,f.length*2,m,5,!1),o)}c([L(-1.38,.26,-.015),L(-1.24,.153,.02),...Array.from({length:17},(f,m)=>Wt(m/8-1,0))],.018);for(const f of[-1,1]){c(Array.from({length:33},(m,h)=>Wt(h/16-1,f)),.009);for(let m=0;m<9;m++){const h=-.9+.194*m;c(Array.from({length:7},(g,d)=>Wt(h+.27*(1-h*.35)*(d/6)**1.4,f*d/6)),.005)}}for(const[f,m,h]of[[-.74,.34,.053],[-.66,.53,.026],[.56,.73,.04],[.63,.74,.019],[.76,-.64,.029]]){const g=Wt(f,m);Bt(e,Ul,g.x,g.y+h*.52,g.z,h,h*.76,h)}return t(e)}function Gl(t){const e=new re,n=new re,{spider:a,pose:s}=Nl(t),o=.29;a.position.y=-o,n.add(a),e.add(jl(t),n),e.rotation.x=.335;function i(l,r,p=-1){const c=q.clamp(p/.68,0,1),f=q.smoothstep(c,0,.3)*q.smoothstep(1-c,0,.3);n.position.y=o+.44*4*c*(1-c),n.rotation.z=-2*Math.PI*q.smoothstep(c,.05,.95);const m=Math.max(0,1-Math.abs(p-.7)/.12);s(l,Math.max(r,.91*m),f)}return i(0,0),{root:e,pose:i}}function Vl({scene:t,camera:e,canvas:n,panorama:a,bake:s,ui:o,sound:i,getAudio:l,record:r,reduced:p}){const c=Gl(s),f=new re;t.add(f),f.add(c.root),f.rotation.y=.65,f.scale.setScalar(.41);const m={x:-5.49,y:.67,z:5.38,radius:2.45};function h(I){f.position.set(m.x,-.18+Math.sin(I*2)*.024,m.z+.048*Math.cos(I*1.2)),f.rotation.z=Math.sin(I*1.9)*.06,c.pose(I,0)}h(0);const g="<span><kbd>Space</kbd> Jump · Tap again in midair</span> <em></em> <span>Hold <kbd>S</kbd> or <kbd>↓</kbd> Dive<span> · Release for air</span></span> <em></em> <span><kbd>R</kbd> Restart</span> <span><kbd>Esc</kbd> Leave</span>";let d,u,v,x,C,M,y,w;function b(){d??=Fl({environment:t.environment,panorama:a,bake:s,rider:c,reduced:p}),d.mount()}function S(){c.root.position.set(0,0,0),c.root.rotation.z=0,f.add(c.root),h(0)}function z(I){b();try{d.draw(Oa(),0,"ready",0,0,e.aspect,n.height),d.render(I)}finally{S()}}function _(){b(),u??=yl(l()),u?.stop(),v=Oa(),x="ready",C=M=w=0,y=!1,o.hint(g),o.caption("<small>Collect the fireflies</small>Double jump over tall rocks. Dive under roots."),d.reset(),P(0,new Set)}function A(I){if(I==="KeyR")return _();x==="run"&&["KeyW","Space","ArrowUp"].includes(I)&&v.leap()&&(d.splash(v.height/100),i.tone(415,1040,.042,.28,0,"triangle"))}function P(I,D){if(C+=I,M+=I,x==="ready"&&C>1.26&&(x="run",o.caption(),i.note(2)),x==="run"){y=D.has("KeyS")||D.has("ArrowDown");const E=v.height,B=v.bubbles,V=v.tick(I,y);v.bubbles<B&&u?.pop(v.bubbles),v.score!==w&&(w=v.score,v.height>=0&&i.note(2+(w-1)%3)),E===0&&v.height>0&&i.tone(260,650,.043,.29,0,"triangle"),E<0!=v.height<0?(d.splash(),v.height<0?u?.dive():u?.surface()):E>0&&v.height===0&&(d.splash(),i.tone(170,440,.055,.21),i.tone(550,830,.024,.13,.065)),V&&(C=0,x=V==="finish"?"finish":"lost",d.splash(),x==="finish"?(i.win(),r(w,v.pearls.length),o.caption("<small>"+w+" / "+v.pearls.length+" fireflies</small>"+(w===v.pearls.length?"A perfect run!":"Made it downstream!"))):(u?.surface(),i.miss(),V==="air"?o.caption("Out of air! Dive a little later."):V==="root"?o.caption(y?"Dive a little earlier.":"Hold <b>S</b> until the last root passes."):V==="spire"?o.caption("Tap <b>Space</b> again in midair to clear the tall rock."):o.caption("Jump just before the "+(V==="rock"?"rocks":"log"))),o.hint("<kbd>R</kbd> Restart <em></em> <kbd>Esc</kbd> Back to shore"))}o.air(x==="run"?v.bubbles:null),o.badge("Leaf of Faith","✦ "+w+" / "+v.pearls.length,v.time/kn),d.draw(v,M,x,C,I,e.aspect,n.height)}return{idle:h,prepare:z,start:_,key:A,update:P,spot:m,compile(I,D){b();try{return d.compile(I,D)}finally{S()}},point(I,D,E){E&&((x==="finish"||x==="lost")&&C>.34?_():A("Space"))},render(I){d.render(I)},stop(){u?.stop(),S()}}}const Qa="#100e21",Ol={low:"#ffca70",level:"#79ffe1",high:"#ff8875"};function ql(t,e,n,a){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("class","ag-dart-guide"),s.setAttribute("aria-hidden","true"),s.style.display="none",s.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="arc">
        <path stroke="${Qa}" stroke-width="7" stroke-opacity=".83"/>
        <path stroke="#fffbed" stroke-width="4"/>
      </g>
      <g class="timing" stroke-dashoffset="-4">
        <circle pathLength="100" stroke="${Qa}" stroke-width="6.5"/>
        <circle pathLength="100" stroke="currentColor" stroke-width="3"/>
      </g>
    </g>`,t.prepend(s);const o=s.querySelector(".timing"),i=s.querySelector(".arc"),l=new _t,r=new ce;function p(c,f,m,h,g){const d=t.clientWidth,u=t.clientHeight,v=Math.max(.84,Math.min(1.36,Math.min(u,d*1.45)/680));l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(e.matrixWorld);const x=()=>((1+r.x)*d*.5).toFixed(2),C=()=>((1-r.y)*u*.5).toFixed(2);s.style.display="block",r.copy(m).applyMatrix4(l),o.setAttribute("transform","translate("+x()+" "+C()+") scale("+v+")"),o.style.display=g?"":"none",i.style.opacity=g?"1":".72";const M=zs(h);s.style.color=Ol[M],o.setAttribute("stroke-dasharray",M==="level"?"none":"17 8");const y=23+(a?0:38*Math.abs(h-Ao));for(const b of o.children)b.setAttribute("r",y);let w="";for(let b=0;b<=24;b++)f.sample(r,m,c,b/36).applyMatrix4(l),w+=(b?"L":"M")+x()+" "+C();i.setAttribute("stroke-dasharray",".1 "+15*v);for(const b of i.children)b.setAttribute("d",w)}return{show:p,hide(){s.style.display="none"}}}const zo=2.46,Es=.118,Ka=Es+.002,to=-17.4,Gt=-1.62,So=2.65,$a=(t,e)=>t<-13.25&&t>-19.15&&Math.abs(e-Gt)<2.18,Xl=(t,e)=>Math.hypot(t-to+.56,e-Gt+1.4)<.63||Math.abs(t-to-.05)<.37&&e>Gt-1.97&&e<Gt+1.47,rn=["#88ffe4","#ffae75","#ff90c4"],Nn="<kbd>Mouse</kbd> or <kbd>Arrows</kbd> Aim <em></em> Hold <kbd>Click</kbd> or <kbd>Space</kbd> <em></em> Release to throw <em></em> <kbd>Esc</kbd> Leave",Hl='<span class="ag-level"></span> Level power <em></em> Power cycles <em></em> Release to throw <em></em> <kbd>Esc</kbd> Leave';function Fs(t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const a=new io(n);return a.colorSpace=vt,a.anisotropy=8,{ctx:n.getContext("2d"),material:new Be({map:a})}}function Zl(){const{ctx:t,material:e}=Fs(1024,1024);t.translate(512,512),t.scale(1e3,1e3),t.fillStyle="#182839",t.fillRect(-.512,-.512,1.024,1.024);const n=[["#ff5642","#e23e35"],["#1f827c","#295c5e"],["#f7b369","#933e38"]],a=(i,l,r)=>{t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.strokeStyle=l,t.lineWidth=r,t.stroke()},s=Math.PI/10;for(let i=2;i>=0;i--){const l=ia[i].radius;for(let r=0;r<20;r++)t.rotate(s),t.beginPath(),t.moveTo(0,0),t.arc(0,0,l,-s/2,s/2),t.fillStyle=n[i][r%2],t.fill();a(l,"#1b1b28",.015),a(l,"#ffdb89",.004)}const o=Pe(765);for(let i=0;i<18e3;i++){const l=Math.sqrt(o())*.486,r=o()*Math.PI*2;t.fillStyle=i%2?"#fff7be2d":"#32181740",t.fillRect(l*Math.cos(r),l*Math.sin(r),.0015,.0035)}for(let i=0;i<10;i++)t.rotate(2*s),t.fillStyle="#ffe4aa",t.fillRect(-.004,-.46,.008,.034),t.fillStyle="#202339",t.fillRect(-.004,-.245,.008,.029);return t.fillStyle="#172030",t.beginPath(),t.arc(0,0,.039,0,2*Math.PI),t.fill(),a(.039,"#ffe5a4",.005),e}function Yl(t,e,n,a,s,o){const i=ms(174,4.2);i.position.set(1.4,-.17,-.56),t.add(i);const l=(h,g,d)=>{const u=new Qe(h),v=h.length*5,x=new Ke(u,v,1,10,!1),C=x.attributes.position;for(let M=0;M<=v;M++){const y=M/v,w=u.getPointAt(y),b=q.lerp(g,d,y)*(1+.05*Math.sin(y*22));for(let S=M*11;S<(M+1)*11;S++){const z=L().fromBufferAttribute(C,S).lerp(w,1-b);C.setXYZ(S,z.x,z.y,z.z)}}return x.computeVertexNormals(),j(t,x,e),u},r=l([L(1.43,2.1,-.47),L(.79,2.47,-.24),L(.33,2.63,.03),L(-.05,2.65,.08),L(-.61,2.62,.09),L(-1.22,2.68,.06),L(-1.85,2.87,-.29)],.203,.032),p=l([L(-.69,2.63,.09),L(-1.12,2.8,.18),L(-1.95,2.76,.56)],.082,.021),c=Pe(108);for(let h=0;h<24;h++){const g=(h%3?r:p).getPointAt(.69+.31*c()),d=so(t,-.58-c()*2.7,0,.58+.75*c(),.25+.12*c(),.33+.48*c(),.11,"#b4eea6");d.position.copy(g),d.rotation.z=c()-.5}for(let h=0;h<10;h++)so(t,h*.65,0,1.28,.37,.42,.09,"#abd694").position.set(1.4,2.93+c()*.12,-.5);for(let h=-2;h<=2;h++){const g=j(t,new tt(.138,.014,6,28),n,h*.026,2.65,.08);g.rotation.y=Math.PI/2,g.rotation.z=h*.028}ke(t,L(0,2.56,.08),L(0,zo,.08),.021,.021,n),j(t,new tt(.044,.012,8,24),s,0,zo,.08);const f=new Qe([L(-1.4,2.72,.07),L(-.71,2.43,.13),L(0,2.53,.22),L(.8,2.28,.09),L(1.47,2.44,-.2)]);j(t,new Ke(f,42,.007,5,!1),X("#4e2527"));for(let h=1;h<17;h++){const g=f.getPointAt(h/17);o(g.x,g.y-.028,g.z,.023,.046,.024,e),j(t,new qt(.026,10,8),a,g.x,g.y-.058,g.z).scale.y=1.38}const m=-1.24;ke(t,L(m,2.67,.06),L(m,1.86,.06),.008,.008,s);for(const h of[-.17,.17])o(m,1.62+h,.06,.238,.05,.238,e);o(m,1.62,.06,.157,.315,.157,a);for(const h of[-.082,.082])o(m+h,1.62,.146,.017,.32,.018,e);j(t,new Qn(.19,.128,4),s,m,1.88,.06).rotation.y=Math.PI/4}function Ql(t,e){const n=["#ff8851","#ffe6a4"].map((i,l)=>{const r=j(t,new Ue(1,1,2,16),X(i),-1.24,2.29-l*.065,.08);return r.frustumCulled=!1,r.geometry}),a=Pe(477),s=new uo(1),o=Array.from({length:e?7:23},(i,l)=>{const r=j(t,s,X(["#ffb259","#97d7a2","#ffd384"][l%3],!0));return r.scale.set(.014+a()*.018,.007+a()*.006,.003),r.castShadow=!1,r.receiveShadow=!1,{m:r,x:a()*6-3,phase:a()*7,speed:.32+a()*.48,z:-.27-a()*2.8}});return(i,l)=>{for(const[r,p]of n.entries()){const c=p.attributes.position;let f=0,m=0;for(let h=0;h<=16;h++){const g=h/16,d=1.61*on(i-g*.32)+.24*g*Math.sin(8*g-8*i+r)+.1-r*.24,u=Math.sin(d),v=Math.cos(d);h&&(f+=u*(.034-r*.008),m-=v*(.034-r*.008));for(let x=0;x<3;x++){const C=(x-1)*(.034-r*.01),M=h===16&&x===1?.053:0;c.setXYZ(h*3+x,f+C*v-M*u,m+C*u+M*v,.016*Math.sin(g*9-i*5))}}c.needsUpdate=!0,p.computeVertexNormals()}for(const{m:r,x:p,phase:c,speed:f,z:m}of o){const h=(i*f+c)%3.6;r.position.set(p+1.65*(Va(i)-Va(i-h/f)),3.23-h+.11*Math.sin(c+i*4),m),r.rotation.set(c+2.2*i,Math.sin(i*2+c),c+2*i+.5*l)}}}function Kl(t,e){const n=new re,a=X("#88472f"),s=X("#b67441"),o=X("#ecad54"),i=X("#ffd28a",!0).clone();i.color.setRGB(4.1,2.1,.67);const l=(d,u,v,x,C,M,y)=>j(n,new Ve(x,C,M,2,.014),y,d,u,v),r=X("#d7a969");Yl(n,a,r,i,o,l);const p=new re;for(const d of[-1,1]){const u=L(d*.26,2.098,-.04);ke(p,L(0,zo,-.04),u,.014,.014,r),j(p,new tt(.032,.01,8,20),o,...u.toArray())}j(p,new Ye(.595,.61,.17,80),X("#252335"),0,1.56,-.092).rotation.x=Math.PI/2;for(const d of[.513,.578])j(p,new tt(d,.012,6,90),o,0,1.56,-.001);for(let d=0;d<20;d++){const u=Math.PI*d/10;j(p,new uo(.014),d%5?o:i,.548*Math.sin(u),1.56+.548*Math.cos(u),.004)}l(1.37,1.56,-.084,.89,1.15,.125,s);for(let d=0;d<4;d++)l(0,.085,2.35+d*.16,1.36,.15,.155,d%2?s:a);l(0,.162,2.39,1.32,.009,.029,i),t.add(e(n));const c=new re,f=e(p);c.position.set(0,zo,Es),f.position.y=-zo,t.add(c),c.add(f),j(f,new co(.512,96),Zl(),0,1.56,.002);const m=Fs(512,660);j(t,new Ue(.82,1.08),m.material,1.37,1.56,-.018);const h=new ko("#ffaf51",3.8,4.8,1.7);return h.position.set(.28,2.09,.85),t.add(h),{draw:d=>{const u=m.ctx;u.fillStyle="#152738",u.fillRect(0,0,512,660),u.textAlign="center",u.font='bold 41px "Space Grotesk",sans-serif',u.fillStyle="#ffdf99",u.fillText("BLAME THE WIND",256,83,426),u.fillRect(43,112,426,4);for(const[v,{points:x}]of ia.entries()){const C=119+v*137;u.fillStyle=["#ff6850","#4eb6a5","#f4b669"][v],u.beginPath(),u.arc(C,189,46,0,7),u.fill(),u.fillStyle="#15192b",u.fillText(x,C,203)}u.font='bold 34px "IBM Plex Mono",monospace';for(let v=0;v<3;v++){const x=310+61*v;u.fillStyle=rn[v],u.fillText("0"+(v+1),92,x),u.fillStyle="#9d9daf",u.fillText("··········",246,x),u.fillStyle="#fff3d6",u.fillText(d[v]??"–",416,x)}u.fillStyle="#ffdf99",u.fillRect(43,476,426,4),u.font='bold 67px "Space Grotesk",sans-serif',u.fillText(d.reduce((v,x)=>v+x,0)+" pts",256,578),u.font='bold 27px "IBM Plex Mono",monospace',u.fillText("TARGET  60",256,625),m.material.map.needsUpdate=!0},pivot:c,disk:f}}function $l(t){const e=new re,n=new Ae({color:"#ffc681",metalness:.49,roughness:.31});ke(e,L(0,0,0),L(0,0,.26),.005,.011,n),ke(e,L(0,0,.044),L(0,0,.109),.016,.014,X("#1e213a")),ke(e,L(0,0,.06),L(0,0,.088),.017,.016,X(t,!0));const a=new Vt;a.moveTo(0,.15),a.lineTo(.033,.214),a.lineTo(.031,.247),a.lineTo(0,.264),a.closePath();const s=new cn(a);s.rotateX(Math.PI/2);for(let o=0;o<4;o++){const i=j(e,s,X(t,o%2===1));i.rotation.z=o*Math.PI/2}return e.visible=!1,e}function Jl({scene:t,camera:e,ui:n,height:a,sound:s,record:o,reduced:i,bake:l}){const r=new re;t.add(r),r.position.set(to,a(to+So,Gt),Gt),r.rotation.y=Math.PI/2;const{draw:p,pivot:c,disk:f}=Kl(r,l);p([]);const m=rn.map($l);r.add(...m);const h=L(),g=ql(n.host,r,e,i),d=j(r,new Ti(.94,1,52),new Be({transparent:!0,depthWrite:!1}));d.visible=!1;const u=new rt(new qt(1,6,4),new Be({transparent:!0,opacity:.8,depthWrite:!1,blending:dt}),12),v=new It;u.visible=!1,u.frustumCulled=!1,r.add(u);const x=new De,C=L(),M=new rs,y=new Kn(L(1,0,0),-to-Ka),w=L(),b=L(0,0,1),S=L(),z=Ql(r,i);let _,A=0,P,I,D,E,B,V;const Y=Z=>i?.72*Z:Z;function te(Z){c.rotation.z=(i?.115:.25)*on(Y(Z)-.25)}function oe(Z){te(Z);const fe=Y(Z),R=on(fe);return z(fe,R),R}function ne(){V=.17+.11*q.smoothstep(e.aspect,1.34,1.58),e.position.copy(r.localToWorld(L(V,1.62,So))),e.rotation.set(0,Math.PI/2,0,"YXZ"),e.fov=Math.max(52,2*Math.atan(1.72/(So*e.aspect))*180/Math.PI),e.updateProjectionMatrix(),e.updateMatrixWorld()}function he(){ne(),_=[],D=0,I=0,P="aim",E=null,p(_),x.set(-.24,.19),d.visible=!1,m.forEach(Z=>{r.add(Z),Z.visible=!1}),ge(),n.hint(Nn),n.caption("Time the swing · Score <b>60</b> in three throws"),n.badge("Blame the Wind","0 pts")}function ge(Z=on(Y(A))){x.x=q.clamp(x.x,-.82,.82),x.y=q.clamp(x.y,-.65,.67),h.set(x.x,1.56+x.y,Ka);const fe=P==="charge"?gl(I):0;le(fe),w.copy(m[_.length].position),B=vl(fe,Z),g.show(h,B,w,fe,P==="charge"),n.throwMeter(fe,Z)}function Ie(Z,fe,R,W){if(P!=="aim"&&P!=="charge")return;M.setFromCamera({x:Z,y:fe},e);const G=M.ray.intersectPlane(y,L());G&&(r.worldToLocal(G),x.set(G.x,G.y-1.56),R&&P==="aim"?je(W):ge())}function le(Z){const fe=m[_.length];fe.visible=!0;const R=1.8+.22*Z,W=So-R;fe.position.set(V+W*(.37+.045*Z+.025*x.x),1.62-W*(.31-.018*x.y),R),fe.rotation.set(.18+.04*Z,.18-.15*x.x,.28+.52*Z)}function je(Z){P==="aim"&&(P="charge",E=Z,I=0,n.caption(),n.hint(Hl),ge())}function Oe(Z){if(P==="end"&&Z==="KeyF")return he();Z==="Space"&&je(Z)}function xt(Z){P!=="charge"||Z!==void 0&&Z!==E||(E=null,P="aim",I=0,n.hint(Nn),ge())}function He(Z){P!=="charge"||Z!==E||(C.copy(h),P="flight",E=null,I=0,g.hide(),n.hint(Nn),u.material.color.set(rn[_.length]).multiplyScalar(2.4),s.tone(570,140,.024,.18,0,"triangle"))}function Me(Z){const fe=Math.min(.31,Z);if(u.visible=!i&&Z>.13,!!u.visible){for(let R=0;R<u.count;R++){const W=R/u.count;B.sample(v.position,w,C,Z-.13-W*(fe-.13)),v.scale.setScalar(.011*(1-W)*Math.min(1,(Z-.13)*6)),v.updateMatrix(),u.setMatrixAt(R,v.matrix)}u.instanceMatrix.needsUpdate=!0}}function qe(Z){u.visible=!1,te(A-(I-B.duration));const fe=f.worldToLocal(r.localToWorld(Z.position.clone())),R=fe.y-1.56,W=dl(fe.x,R);Math.hypot(fe.x,R)<=.602?(f.attach(Z),f.add(d),d.position.copy(fe),d.position.z=.02):(Z.visible=!1,r.add(d),d.position.copy(Z.position)),te(A),_.push(W),D+=W,p(_),s.tone(218,54,.12,.18,0,"triangle"),W&&(s.tone(1180,262,.037,.071),s.note(W===50?6:W===25?4:2)),d.material.color.set(rn[_.length-1]),d.scale.setScalar(.035),d.material.opacity=1,d.visible=!0;const G=R<-.46?"Short · Hold longer":R>.46?"High · Release sooner":"Just outside!";n.caption(W===50?"Bullseye! <b>+50</b>":W?"<b>+"+W+"</b>":G),n.badge("Blame the Wind",D+" pts",Math.min(1,D/60)),P="hit",I=0}function Xe(Z,fe){A+=Z,I+=Z,ne();const R=oe(A);if(s.wind(R),P==="aim"||P==="charge"){const W=(G,N,O,H)=>Number(fe.has(G)||fe.has(N))-Number(fe.has(O)||fe.has(H));x.x+=W("KeyD","ArrowRight","KeyA","ArrowLeft")*Z*.76,x.y+=W("KeyW","ArrowUp","KeyS","ArrowDown")*Z*.76,ge(R),I>2.2&&n.caption()}else if(P==="flight"){const W=m[_.length],G=Math.min(1,I/B.duration);B.sample(W.position,w,C,G),B.sample(S,w,C,G-.01).sub(W.position).normalize(),W.quaternion.setFromUnitVectors(b,S),W.rotateZ(.8+G*2.4),G===1?qe(W):Me(G)}else if(P==="hit"){if(d.scale.setScalar(.035+.27*I),d.material.opacity=Math.max(0,1-2.25*I),I<.78)return;if(d.visible=!1,I=0,_.length<3){P="aim",n.caption(),ge(R);return}P="end",o(D),D>=60?s.win():s.miss(),n.caption("<small>"+D+" points</small>"+(D===150?"Three bullseyes!":D>=60?"Target reached!":"Give it another throw?")),n.hint("<kbd>F</kbd> Play again <em></em> <kbd>Esc</kbd> Back to camp")}}return{start:he,point:Ie,key:Oe,update:Xe,release:He,cancel:xt,idle(Z){A=Z,oe(Z)},spot:{x:to+So,y:r.position.y+1.13,z:Gt,radius:1.65},stop(){g.hide(),u.visible=d.visible=!1,(P==="aim"||P==="charge"||P==="flight")&&(m[_.length].visible=!1),E=null}}}const ec="/gs-not-so-tiny-game/assets/smush-meow-quick-D1wE7Ebz.mp3",Qo=[293.66,369.99,440,554.37,659.25,739.99,880];function tc(t){let e,n,a;function s(l){const r=t();if(r?.state!=="running")return;if(!a){let x=function(C){const M=r.createBiquadFilter(),y=r.createGain();return M.type="bandpass",M.Q.value=C,y.gain.value=0,u.connect(M).connect(y).connect(v),{filter:M,gain:y}};const g=r.createBuffer(1,r.sampleRate*4,r.sampleRate),d=g.getChannelData(0);for(let C=0;C<d.length;C++)d[C]=Math.random()*2-1;const u=r.createBufferSource(),v=r.createStereoPanner();u.buffer=g,u.loop=!0,v.connect(r.destination),a={source:u,pan:v,rush:x(.82),leaves:x(1.16)},u.start()}const{rush:p,leaves:c,pan:f}=a,m=r.currentTime,h=Math.abs(l);f.pan.setTargetAtTime(.54*l,m,.12),p.filter.frequency.setTargetAtTime(195+365*h,m,.13),p.gain.gain.setTargetAtTime(.023+.125*h,m,.105),c.filter.frequency.setTargetAtTime(1500+1360*h,m,.09),c.gain.gain.setTargetAtTime(.002+.025*h*h,m,.075)}function o(l,r=l,p=.036,c=.3,f=0,m="sine"){const h=t();if(h?.state!=="running")return;const g=h.currentTime+f,d=h.createOscillator(),u=h.createGain();d.type=m,d.frequency.setValueAtTime(l,g),d.frequency.exponentialRampToValueAtTime(r,g+c*.68),u.gain.setValueAtTime(1e-4,g),u.gain.exponentialRampToValueAtTime(p,g+.009),u.gain.exponentialRampToValueAtTime(1e-4,g+c),d.connect(u).connect(h.destination),d.start(g),d.stop(g+c+.01)}function i(l=0){const r=Qo[l%Qo.length];o(r,r,.052,.57),o(2.003*r,r*2,.014,.31)}return{note:i,tone:o,wind:s,win(){[0,2,3,6].forEach((l,r)=>o(Qo[l],Qo[l],.04,.7,r*.085))},miss(){o(246,130,.044,.34,0,"triangle"),o(196,98,.04,.38,.1)},loadVoice(){const l=t();l&&!n&&fetch(ec).then(r=>r.arrayBuffer()).then(r=>l.decodeAudioData(r)).then(r=>n=r).catch(()=>{})},meow(){const l=t();if(!l||!n)return i(5);e=l.createBufferSource(),e.buffer=n,e.connect(l.destination),e.start()},stop(){if(e?.stop(),e=null,!a)return;const{rush:l,leaves:r,source:p}=a,c=p.context.currentTime;for(const f of[l,r])f.gain.gain.setTargetAtTime(0,c,.035);p.stop(c+.18),a=null}}}function oc(t){const e=document.createElement("section");e.className="after-games",e.hidden=!0,e.innerHTML=`
    <div class="ag-badge" hidden><strong></strong><span></span><div><i></i></div></div>
    <div class="ag-air" role="meter" aria-label="Air" aria-valuemin="0" aria-valuemax="${un}" hidden>
      Air ${'<i aria-hidden="true"></i>'.repeat(un)}
    </div>
    <div class="ag-caption" aria-live="polite"></div>
    <div class="ag-throw" hidden>
      <label>Power <span><i></i><b></b></span></label>
      <label>Wind <span><i></i></span></label>
    </div>
    <div class="ag-hint" aria-live="polite"></div>`,t.after(e);const n=h=>e.querySelector(h);function a(h,g){h.lastContent!==g&&(h.innerHTML=g,h.lastContent=g)}const s=n(".ag-badge"),o=n("strong"),i=n("span"),l=n("i"),r=n(".ag-air"),p=r.querySelectorAll("i");p.forEach((h,g)=>h.style.setProperty("--delay",g*24+"ms"));const c=n(".ag-throw");c.style.setProperty("--level",Ao*100+"%"),c.style.setProperty("--band",Hn*200+"%");const f=n(".ag-throw i"),m=n(".ag-throw label:last-child i");return{host:e,air(h){r.hidden=h==null,!(r.hidden||r.getAttribute("aria-valuenow")===String(h))&&(r.setAttribute("aria-valuenow",h),r.dataset.state=h<=1?"low":h===2?"reserve":"full",p.forEach((g,d)=>g.classList.toggle("spent",d>=h)))},throwMeter(h,g){c.hidden=!1;const d=zs(h);c.dataset.band!==d&&(c.dataset.band=d),f.style.transform="scaleX("+h+")",m.style.width=Math.abs(g)*45+"%",m.style.transform=g<0?"scaleX(-1)":""},trailLayout(){const h=e.clientWidth,g=e.clientHeight,d=h>=1080&&h>1.55*g;if(e.classList.toggle("trail-side",d),d)return{side:d,top:.022,bottom:.022};const u=Math.max(g-n(".ag-caption").offsetTop+8,150);return{side:d,top:Math.min(.19,(s.offsetTop+s.offsetHeight+5)/g),bottom:Math.min(.44,u/g)}},clearTrailLayout(){e.classList.remove("trail-side")},badge(h,g="",d=0){s.hidden=!h,a(o,h),a(i,g),l.parentElement.hidden=!d,l.style.transform="scaleX("+d+")"},hint(h=""){a(n(".ag-hint"),h)},caption(h=""){a(n(".ag-caption"),h)},reset(){r.hidden=c.hidden=!0,this.badge(""),this.caption(),this.hint()}}}function nc({scene:t,camera:e,crossing:n,canvas:a,panorama:s,maze:o,route:i,height:l,getAudio:r,reduced:p,place:c,bake:f,orient:m}){const h=oc(a),g=tc(r),d={scene:t,camera:e,canvas:a,panorama:s,ui:h,sound:g,getAudio:r,maze:o,route:i,height:l,reduced:p,record:w,place:c,bake:f},u=[{...Vl(d),id:"leaf",title:"Leaf of Faith",color:"#8fffe0",icon:"M3 21Q15 14 19 5M6 18C0 6 14 7 21 2C23 17 14 23 6 18Z M12 14L11 10M12 14L17 14"},{...Jl(d),id:"darts",title:"Blame the Wind",color:"#ffd184",icon:"M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12L21 3M17 7V4l3-2v3h3l-3 3Z"},{...Ml(d),id:"maze",title:"Smush Says",color:"#c4b0ff",icon:"M3 6L8 8L12 6L16 8L21 6L20 18L12 22L4 18Z M6 12L10 14M14 14L18 12M11 17H13"}],v=pl(t,e,u,p);let x=null,C,M,y=0;function w(z,_){x.best=Math.max(x.best??0,z),x.result=x.id==="maze"?"Smush found":"Best ✦ "+x.best+(_?" / "+_:" pts")}function b(z){!z||x||(x=z,C=void 0,v.hide(),document.pointerLockElement===a&&document.exitPointerLock(),a.focus({preventScroll:!0}),M=e.position.clone(),h.reset(),h.host.hidden=!1,h.host.dataset.game=z.id,h.host.style.setProperty("--glint",z.color),x.start())}function S(){return x?(e.position.copy(M),e.near=.055,e.fov=64,e.updateProjectionMatrix(),x.stop(),g.stop(),x=null,m(),h.reset(),delete h.host.dataset.game,a.focus({preventScroll:!0}),!0):!1}return h.host.querySelector(".ag-hint").onclick=z=>{const _=z.target.closest("button")?.dataset.action;_==="replay"&&x?.replay?.(),_==="leave"&&S()},{compile(z,_){return Promise.all(u.map(A=>A.compile?.(z,_)))},prepare(z){const _=z.renderToScreen;z.renderToScreen=!1;try{for(const A of u)A.prepare?.(z)}finally{z.renderToScreen=_}},preview(z){b(u.find(_=>_.id===z))},get active(){return!!x},renderRiver(z){return x?.id!=="leaf"?!1:(x.render(z),!0)},leave:S,key(z){x?x.key(z):z==="KeyF"&&!n.active&&(n.board()?(C=void 0,h.hint(),v.hide()):b(ja(u,e.position)))},point(z,_){const A=a.getBoundingClientRect();x?.point?.((z.clientX-A.left)*2/A.width-1,1-(z.clientY-A.top)*2/A.height,_,z.pointerId)},release(z){x?.release?.(z)},cancel(z){x?.cancel?.(z)},update(z,_){x.update(z,_)},explore(z){y+=z,h.host.hidden=!1;for(const I of u)I.idle(y);const _=ja(u,e.position);v.update(y,_);const A=_||n.prompt();if(C===A)return;if(C=A,!C){h.hint();return}if(typeof C=="string"){h.host.style.setProperty("--glint","#8fffe0"),h.hint("<kbd>F</kbd> "+C);return}h.host.style.setProperty("--glint",C.color);const P=C.result?"<em></em><small>"+C.result+"</small>":"";h.hint("<kbd>F</kbd> Play "+C.title+P)}}}async function sc(t,e,n,a,s){const o=Pe(7027),i=new Zn;e.near=.055,e.far=140,e.fov=64,e.updateProjectionMatrix();const l=Kr(t,i,e);t.toneMappingExposure=1.05,i.environment=Ui(t),i.environmentIntensity=.57,i.fog=new _i("#625884",.032),i.add(new ls("#b4caee","#665477",.85));const r=new fn("#ffdb9b",3.05);r.position.set(-16,12,-8),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,far:85}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.045,r.shadow.bias=-3e-4,i.add(r);const p=new fn("#86a8ef",.86);p.position.set(6,8,-13),i.add(p);const c=ji(i);function f(k){k.updateMatrixWorld(!0);const T=new Map;k.traverse(U=>{if(!U.isMesh)return;const Q=U.geometry.clone();U.material.map||Q.deleteAttribute("uv"),Q.applyMatrix4(U.matrixWorld),T.has(U.material)||T.set(U.material,[]),T.get(U.material).push(Q)});const F=new re;for(const[U,Q]of T)j(F,Ms(Q),U);return F}const m=Qr();i.add(m);const{x:h,z:g,rx:d,rz:u,level:v}=Le,x=-11.55,C=-2.98,M=-8.1,y=-3.14;function w(k,T){const F=Math.hypot((k-(x+M)*.5)/4.65,(T-(C+y)*.5)/2.55);return 1-q.smoothstep(F,.7,1.18)}const b=k=>2.45+1.5*Math.cos((k+3)*.25),S=-5.3,z=b(S);function _(k,T){const F=ft(k,T),Q=.1+(.095*Math.sin(k*.49+T*.15)+.075*Math.cos(T*.57))+.62*Math.exp(-((k-7)**2+(T+10)**2)/48),se=q.smoothstep(F,.64,1.19),ie=q.smoothstep(T,5,14)*(1-q.smoothstep(F,1.12,4.5)),K=ut(T),me=q.smoothstep((k-K.center)/K.half*Math.sin(T*.52-.3),.12,.88),_e=-1.12+ie*(.28+me*.35);return q.lerp(_e,q.lerp(Q+ie*(.17+.1*Math.cos(T*.64+k*.72)),.38,w(k,T)),se)}const A=_(z,S),P=nr(z,A),I=k=>k<S?P.center(k):b(k);function D(k,T){const F=_(k,T),U=Et.bankHeight(k,T,F);if(T>=S+.5)return U;const Q=1-q.smoothstep(Math.abs(k-P.center(T)),P.width(T)+.32,P.width(T)+1.1),se=q.smoothstep(S+.5-T,0,1.08);if(T>P.exit){const ie=q.lerp(.01,.085,q.smoothstep(P.entrance-T,0,3.5));return q.lerp(U,P.floor(T)-ie,se*Q)}return Math.min(U,P.terrace-.21)}function E(k,T){return T>=P.exit&&T<S-.2?Math.abs(k-P.center(T))<P.width(T)+.59:T<P.exit&&k>-13.8&&k<20.8}for(let k=0;k<453;k++)o();const B=new Ue(90,90,210,210);B.rotateX(-Math.PI/2);const V=B.attributes.position,Y=[],te=new Float32Array(V.count),oe=new Float32Array(V.count),ne=new $,he=new $("#a99c88"),ge=new $("#70a99b"),Ie=new $;for(let k=0;k<V.count;k++){let T=V.getX(k),F=V.getZ(k);T+=(o()-.5)*.14,F+=(o()-.5)*.14;const U=ft(T,F);V.setXYZ(k,T,D(T,F),F);const Q=.5+.5*Math.sin(T*.43+Math.sin(F*.62))*Math.cos(F*.53);Ie.set("#799448").lerp(new $("#abc45c"),Q*.83),ne.copy(Ie);const se=Math.abs(T-I(F));if(ne.lerp(he,1-q.smoothstep(se,1.05,1.75)),te[k]=Math.max(w(T,F),qo(T,F)*.76)*q.smoothstep(U,1.05,1.28),ne.lerp(he,te[k]*.86),F<S+.65&&se<2.3&&F>P.exit){const ie=(1-q.smoothstep(se,1.55,2.3))*q.smoothstep(S+.65-F,0,1.4);te[k]=Math.max(te[k],ie),ne.multiplyScalar(1-.55*ie*q.smoothstep(P.entrance+.45-F,0,3.2))}oe[k]=q.smoothstep(F,2.8,6.5)*(1-q.smoothstep(U,1,1.3+.12*Math.sin(F*1.18+T*.75))),ne.lerp(ge,1-q.smoothstep(U,.91,1.23)),ne.multiplyScalar(.94+o()*.095),Y.push(ne.r,ne.g,ne.b)}B.setAttribute("gravel",new it(oe,1)),B.setAttribute("campWear",new it(te,1)),B.setAttribute("color",new de(Y,3)),B.computeVertexNormals(),j(i,B,ta(new Ae({vertexColors:!0,roughness:.97}),null,!0)).castShadow=!1,await vo();const le=new re,je=[],Oe=[],xt=[],He=k=>xt.push(Li(k));function Me(k,T,F,U=o()*6,Q=!0){const se=T<P.entrance-1&&T>P.exit-1.5&&Math.abs(k-P.center(T))<P.width(T)+Math.max(3.65,3.5*F),ie=ft(k,T)>1.2&&qo(k,T)<.08,me=!(Math.abs(k+16.15)<1.72+3.1*F&&Math.abs(T+2)<1.8+3.1*F)&&!se&&!E(k,T)&&ie&&!(Et.clearRoad(k,T,1.3*F)||Et.obscuresBend(k,T,F));je.push({x:k,z:T,s:F,rot:U,visible:me,detailed:Q}),me&&Oe.push({x:k,z:T,r:.4*F})}[[-15.85,3.48,.94],[-12.45,4.6,.85],[-9,-7.65,1.12],[-15.95,-6.75,.97],[-4,-8,.98],[-1,-10,.85],[9.75,-5,1.06],[10,-1,.92],[10.3,3.1,1.1],[12.3,8.6,.9],[-14,8.35,1.1],[8,-13,1.22],[-12,-12,1.18]].forEach(k=>Me(...k));for(let k=0;k<370;k++){const T=o()*Math.PI*2,F=15+o()*28,U=Math.cos(T)*F,Q=Math.sin(T)*F;Math.abs(U-b(Q))>2.8&&!(Q<-14&&U>1&&U<5.5)&&Me(U,Q,.43+o()*.9,o()*6,!1)}for(const[k,T,F,U,Q]of[[10.7,-1,1.7,.75,.4],[14.8,1,2.8,.87,1.8],[18.6,-1,.9,.68,2.35],[22.8,1,1.1,.79,.15],[26.9,-1,1.8,.98,3.25],[31.5,1,.98,.84,1.4]]){const{center:se,half:ie}=ut(k);Me(se+T*(ie*1.3+F),k,U,Q)}const qe=new It;for(let k=0;k<4;k++){const T=f(k===3?us():ms(42+k)),F=je.filter(({visible:U,detailed:Q},se)=>U&&(Q?se%3===k:k===3));for(const U of T.children){const Q=k!==3&&U.material.map?F.map(se=>[se]):[F];for(const se of Q){const ie=new rt(U.geometry,U.material,se.length);se.forEach(({x:K,z:me,s:_e,rot:nt},$e)=>{qe.position.set(K,D(K,me)-.04,me),qe.rotation.set(0,nt,0),qe.scale.setScalar(_e),qe.updateMatrix(),ie.setMatrixAt($e,qe.matrix)}),ie.castShadow=k!==3,ie.receiveShadow=!0,i.add(ie)}}}const Xe=["#737982","#8c8891","#8b7975","#9a9085","#78777d"];function Z(k,T,F,U=!0){F*=1-.91*w(k,T);const Q=D(k,T),se=F*(.48+o()*.35),ie=xe(le,k,Q+.03,T,F,se,F*(.74+.26*o()),X(Xe[Math.floor(o()*5)]),o);if(U&&gt(ie,o(),o(),o(),o()),Math.hypot(k-x,T-C)<3.05||Po(ht,k,T,F+.3)||$a(k,T)||E(k,T)||qo(k,T)>.08||T>4.25&&ft(k,T)<1.2||Et.clearRoad(k,T,F)){le.remove(ie);return}F>.6&&Oe.push({x:k,z:T,r:F*.66})}for(let k=0;k<54;k++){const T=k/54*Math.PI*2+o()*.055,F=.98+o()*.13,U=h+Math.cos(T)*d*F,Q=g+Math.sin(T)*u*F;(Q<2.9||U<-6)&&Z(U,Q,.25+o()*.48)}for(let k=0;k<170;k++){const T=o()*55-27,F=o()*55-27;ft(T,F)>1.23&&Math.abs(T-b(F))>2.2&&!(T>-8&&T<5&&F>-4&&F<12)&&Z(T,F,.4+o()*2)}for(let k=0;k<200;k++){const T=h+(o()-.5)*d*2,F=g+(o()-.5)*u*2;if(ft(T,F)<.97){const U=.07+o()*.2;xe(le,T,D(T,F)+.025,F,U,U*.55,U*.82,X(k%3?"#6fa99a":"#a5a887"),o)}}const fe=B.getAttribute("color");for(let k=0;k<V.count;k++){const T=V.getX(k),F=V.getZ(k);if(Math.abs(T)>20||Math.abs(F)>20)continue;let U=1;for(const Q of Oe){const se=T-Q.x,ie=F-Q.z,K=Q.r+.75;Math.abs(se)>K||Math.abs(ie)>K||(U=Math.min(U,.53+.47*q.smoothstep(Math.hypot(se,ie),Q.r*.47,K)))}fe.setXYZ(k,fe.getX(k)*U,fe.getY(k)*U,fe.getZ(k)*(.16+.84*U))}fe.needsUpdate=!0,await vo();const R=rr(i,P,!0,He),W=Et.build(i,D),G=Cr(i,P,e,f),N=Ir(i,P,G);await vo();const O=er();O.position.set(z,A,S),le.add(O);for(const k of[-1,1])Oe.push({x:z+k*2.06,z:S,r:.72});for(const k of[-1,1])for(let T=0;T<4;T++){const F=z+k*(2.55+T*.58),U=S-.26*T;Z(F,U,.66+.26*Math.sin(T))}const{x:H,z:ee}=et,ae={home:Ua(le,et,o),camp:Ua(le,ht,Pe(551))},J=or(),Ee=J.getObjectByName("Canoe hull"),Ce=J.getObjectByName("Stowed paddle");J.remove(Ee,Ce);const ve=f(J);ve.add(Ee,Ce),i.add(ve);const ye=al(ve,ae.home);i.add(ye.rope);function pe(k,T,F,U=!1){F*=1-.91*w(k,T);const Q=D(k,T);for(let se=0;se<7;se++){const ie=se*2.4+o()*.28,K=F*(.5+o()*.48),me=K*.16;if(Po(ht,k,T,.18)||$a(k,T)||E(k,T)||Et.clearRoad(k,T,.18))continue;const _e=mt([0,0,0,-me,K*.36,K*.29,0,K*.5,K*.34,me,K*.36,K*.29,0,K*.62,K*.9],[0,1,2,0,2,3,1,4,2,2,4,3]),nt=j(le,_e,X(U?["#b54872","#db6281","#f895a3"][se%3]:["#487848","#77a444","#91b85a","#427b58"][se%4]),k,Q,T);nt.rotation.y=ie}}for(let k=0;k<1650;k++){const T=o()*41-20,F=o()*39-19;if(qo(T,F)>.16||ft(T,F)<1.13||Math.abs(T-b(F))<1.35||Math.hypot(T-H,F-ee)<1.4)continue;const U=Math.sin(T*1.23)*Math.cos(F*.69)>.62&&o()>.5;pe(T,F,.15+o()*(U?.72:.68),U)}for(let k=0;k<280;k++){const T=o()*32-16,F=I(T)+(o()-.5)*3.3;if(ft(F,T)>1.18){const U=q.smoothstep(P.entrance-T,0,3.2),Q=(.03+o()*.09)*(1-.55*U);xe(le,F,D(F,T)+.01,T,Q,Q*.34,Q*.75,X(U>.6?"#7b716d":"#a3896a"),o)}}const we=-4.4,Fe=-2.85;for(let k=0;k<3;k++)for(let T=-2;T<=2;T++){const F=we+T*.64,U=Fe-k*.82,Q=xe(le,F,.07+k*.28,U,.64,.58+.16*k,.84,X(Xe[(T+2+k)%5]),o);gt(Q,o(),o(),o(),o()),He(Q)}const ze=D(M,y);for(let k=0;k<12;k++){const T=k*Math.PI/6;xe(le,M+.49*Math.cos(T),ze+.1,y+.49*Math.sin(T),.18,.16,.15,X(Xe[k%5]),o)}for(let k=0;k<3;k++){const T=k*Math.PI/3;ke(le,L(M-.36*Math.cos(T),ze+.14,y-.36*Math.sin(T)),L(M+.36*Math.cos(T),ze+.17,y+.36*Math.sin(T)),.09,.095,X("#88472f"),8)}const We=D(x,C),Ge=.54,bt=We-.05,wt=Ri(x,C,Ge),Xt=Tr((k,T)=>D(x+k*Math.cos(Ge)+T*Math.sin(Ge),C-k*Math.sin(Ge)+T*Math.cos(Ge))-bt);Xt.position.set(x,bt,C),Xt.rotation.y=Ge,le.add(Xt),He(xe(le,we+.04,.19,Fe+.83,.27,.48,.5,X("#737982"),Pe(49)));const Ht=el(le,D);i.add(Ht),ol(le,D,I),tl(le,z,A,S),Wa(le,-6.95,v,3.1),Wa(le,-1.45,v,-.43);for(const k of[-1,1]){const T=new Qe([L(k*2.13,.09,.76),L(k*2.05,.35,.765),L(k*2.16,.55,.76),L(k*2.02,.73,.76),L(k*2.1,1.04,.76)]),F=j(le,new Ke(T,14,.013,5,!1),X(k<0?"#66f5d9":"#ffd764",!0),z,A,S);F.castShadow=!1}nl(le,D,v,Le),Hr(le,D,v),await vo(),i.add(f(le));const Pn=_r();Pn.group.position.set(M,ze+.13,y),i.add(Pn.group);function Eo(k,T,F,U,Q,se){const ie=document.createElement("canvas");ie.width=ie.height=64;const K=ie.getContext("2d"),me=K.createRadialGradient(32,32,0,32,32,32);me.addColorStop(0,"rgba(255,255,255,.92)"),me.addColorStop(.19,"rgba(255,255,255,.52)"),me.addColorStop(.49,"rgba(255,255,255,.17)"),me.addColorStop(1,"rgba(255,255,255,0)"),K.fillStyle=me,K.fillRect(0,0,64,64);const _e=new ss(new is({map:new io(ie),color:U,transparent:!0,opacity:se,depthWrite:!1,blending:dt}));return _e.position.set(k,T,F),_e.scale.setScalar(Q),i.add(_e),_e}const fa=Eo(M,ze+.51,y,"#ff962a",2.3,.49),Fo=new ko("#ff8d28",22,6);Fo.position.copy(fa.position),i.add(Fo);const ha=Eo(z,A+4.01,S+1.03,"#ffc557",1.2,.22);for(const k of[-1,1])Eo(z+2.06*k,A+1.62,S+.96,"#ffb736",1.22,.82);const Bs=[jo(i,L(-3.5,7.4,-.2),L(2.3,.03,1),.92,.073,"#ffda98"),jo(i,L(-3.9,7.2,-.8),L(1.55,.05,.45),.32,.043,"#fff0bf"),jo(i,L(-6.6,3.05,-3.92),L(-4.55,-.07,-2.55),.83,.074,"#98e4d8"),jo(i,L(-6.2,2.82,-3.83),L(-4.63,.02,-2.49),.26,.035,"#c6f4df")],pa=new ko("#ffac48",2.1,3.4);pa.position.copy(Xt.localToWorld(L(-.055,.34,.49))),i.add(pa);const Bo=new es("#ffcc7a",55,21,.99,.82,1.7);Bo.position.set(-7.4,6.4,2.1),Bo.target.position.set(-5.2,2,-2.5),i.add(Bo,Bo.target);const Ws=Eo(-4.43,-.06,-1.83,"#b7f4fb",1.24,.26),ua=sl(we,Fe,v);i.add(ua.group);const da=[];for(let k=0;k<1100;k++){const T=o()*Math.PI*2,F=.09+o()*.89,U=89;da.push(Math.sin(T)*Math.sqrt(1-F*F)*U,F*U,Math.cos(T)*Math.sqrt(1-F*F)*U)}const ma=new Ne;ma.setAttribute("position",new de(da,3)),i.add(new To(ma,new Di({color:"#ffddcb",size:.13,transparent:!0,opacity:.67,fog:!1,depthWrite:!1})));const Zt=$r(D,Fo.position),Cn=Zr();i.add(Zt,Cn.mesh);const Us=new Ai().setFromObject(Zt),ga=new Ii,Ns=new _t,Wo=86,va=new Float32Array(Wo*3),xa=new Float32Array(Wo),ba=new Float32Array(Wo*3),js=[[-4.4,-2.1,1.07,.91,"#9af9db"],[M+.3,y+.05,1.45,1.25,"#ffd383"],[1.9,1.75,.93,1.2,"#ffdc97"],[5.45,-4.6,.96,1.05,"#fff0a4"]];for(let k=0;k<Wo;k++){const[T,F,U,Q,se]=js[k%4],ie=o()*6.283,K=Math.sqrt(o())*U,me=T+K*Math.cos(ie),_e=F+K*Math.sin(ie);va.set([me,Math.max(.05,D(me,_e))+.23+o()*Q,_e],k*3),new $(se).toArray(ba,k*3),xa[k]=o()*19}const Uo=new Ne;Uo.setAttribute("position",new it(va,3)),Uo.setAttribute("phase",new it(xa,1)),Uo.setAttribute("tint",new it(ba,3));const zn=new Se({uniforms:{clock:{value:0},pixelScale:{value:1}},transparent:!0,depthWrite:!1,blending:dt,vertexShader:`uniform float clock,pixelScale;attribute float phase;attribute vec3 tint;varying float pulse;varying vec3 hue;
   void main(){vec3 p=position;p.y+=.13*sin(phase+clock*.71);p.x+=.15*cos(phase+clock*.47);p.z+=.10*sin(phase*.81+clock*.53);
   vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   gl_PointSize=pixelScale*clamp((45.+19.*sin(phase)) / max(.7,-mv.z),2.3,15.);
   pulse=.16+.84*pow(.5+.5*sin(phase+clock*(.85+.16*sin(phase))),2.4);hue=tint;}`,fragmentShader:`varying vec3 hue;varying float pulse;void main(){float r=length(gl_PointCoord-.5)*2.;
   float core=1.-smoothstep(.06,.36,r);float halo=(1.-smoothstep(.18,1.,r))*.31;
   gl_FragColor=vec4(hue*(1.25+.95*core),pulse*(halo+.82*core));}`}),wa=new To(Uo,zn);wa.renderOrder=4,i.add(wa);for(const k of[-1,1]){const T=new ko("#ffb955",23,7);T.position.set(z+k*1.75,A+1.7,S+.6),i.add(T)}const Tn=new ko("#ffc171",0,6);Tn.position.set(z,A+3.1,S+.35),i.add(Tn);const _n=new re;i.add(_n);const Gs=new Be({color:new $(2.9,1.7,.43)});for(let k=0;k<22;k++){const T=new be(new uo(.013+k%3*.004),Gs);T.userData.phase=k*2.399,_n.add(T)}function Vs(k){const T=Math.hypot(e.position.x-z,e.position.z-S),F=1-q.smoothstep(T,1.5,8);Tn.intensity=2+F*29,ha.material.opacity=.18+F*.62,ha.scale.setScalar(.7+F*1.3),_n.children.forEach((U,Q)=>{const se=U.userData.phase,ie=(k*.13+Q/22)%1,K=ie*Math.PI;U.position.set(z+Math.cos(K)*1.67,A+1.64+Math.sin(K)*1.66+.04*Math.sin(se+k*2),S+.84+.13*Math.sin(k+se)),U.scale.setScalar((.09+F)*Math.sin(ie*Math.PI))})}let ot=0,Lt=0,Te=2.5;function Yt(){e.rotation.set(Lt,ot,0,"YXZ"),e.updateMatrixWorld()}const Ma=(k,T)=>Po(et,k,T)?et:Po(ht,k,T)?ht:null,ya=(k,T)=>T<P.entrance&&(k>=eo.x||T<=P.exit);function Dn(k,T){if(ya(k,T))return T>P.exit?P.floor(T)+oa(P,k,T):P.terrace;const F=Ma(k,T);return F?F.y+.06:D(k,T)}function An(k,T){if(ya(k,T)){const F=Math.abs(k-P.center(T));return T>=P.exit?F<P.width(T)-.26&&(T>-14||ar(P,k,T)>1.73):G.onFloor(k,T)&&!G.blocked(k,T)}return k<en.west||k>en.east||T>en.south||T<eo.z||D(k,T)<v+.1&&!Ma(k,T)||Xl(k,T)||Et.clearRoad(k,T,.18)||wt.contains(k,T)||xt.some(F=>F(k,T))||Math.hypot(k-M,T-y)<.62?!1:!Oe.some(F=>Math.hypot(k-F.x,T-F.z)<F.r+.19)}function Sa(k,T){const F=q.smootherstep(k,.3,2.28),U=q.smootherstep(k,.75,3.15),Q=H-.09+.058*Math.sin(2*Math.PI*F)*Math.sin(Math.PI*F)-.11*F,se=5.23-1.47*F,ie=.055*Math.sin(2*Math.PI*F)**2-.035*Math.sin(Math.PI*F);e.position.set(Q,Dn(Q,se)+1.68+ie,se);const K=L(-4.38-1.3*U,.42+.68*U,1.08-1.75*U).sub(e.position).normalize(),me=Math.atan2(-K.x,-K.z),_e=Math.asin(K.y),nt=q.smootherstep(k,.6,3.2);if(nt>=1)ot=me,Lt=_e;else{const $e=L(M,ze+.52,y).sub(e.position).normalize(),ka=Math.tan(q.degToRad(e.fov)/2),Rt=L((2*T.x-1)*ka*e.aspect,(1-2*T.y)*ka,-1).normalize(),Ln=Math.asin(q.clamp($e.y/Math.hypot(Rt.y,Rt.z),-1,1))-Math.atan2(Rt.y,-Rt.z),Pa=Math.atan2($e.x,$e.z)-Math.atan2(Rt.x,Rt.y*Math.sin(Ln)+Rt.z*Math.cos(Ln)),Ca=me-Pa;ot=Pa+nt*Math.atan2(Math.sin(Ca),Math.cos(Ca)),Lt=q.lerp(Ln,_e,nt)}Yt()}const No=Wi({boat:ve,paddle:Ce,line:ye,posts:ae,camera:e,waterY:v,getAudio:a,reduced:s,look(k,T){ot=k,Lt=T,Yt()}}),ct=nc({scene:i,camera:e,crossing:No,canvas:t.domElement,panorama:m.material.uniforms.panorama.value,maze:G,route:P,height:D,getAudio:a,reduced:s,bake:f,orient:Yt,place(k,T,F,U){e.position.set(k,Dn(k,T)+1.68,T),ot=F,Lt=U}});function Os(k,T){ct.active||No.active||(ot-=k,Lt=q.clamp(Lt-T,-1.32,1.32),Yt())}function qs(k,T){if(No.active){n(!1,k);return}if(ct.active){ct.update(k,T),n(!1,k);return}const F=Number(T.has("KeyW"))-Number(T.has("KeyS")),U=Number(T.has("KeyD"))-Number(T.has("KeyA"));let Q=!1;if(F||U){const se=Math.max(1,Math.ceil(k*3.25/.14)),ie=k*3.25/(se*Math.hypot(F,U)),K=e.position,me=(-Math.sin(ot)*F+Math.cos(ot)*U)*ie,_e=(-Math.cos(ot)*F-Math.sin(ot)*U)*ie;for(let nt=0;nt<se;nt++){const $e=wt.slide(K.x+me,K.z+_e);$e&&An($e.x,$e.z)?(K.x=$e.x,K.z=$e.z):(An(K.x+me,K.z)?K.x+=me:me&&(Q=N.blocked(K.x+me,K.z,K,Te)||Q),An(K.x,K.z+_e)?K.z+=_e:_e&&(Q=N.blocked(K.x,K.z+_e,K,Te)||Q))}K.y=Dn(K.x,K.z)+1.68,Yt()}ct.explore(k),n(Q,k)}function Xs(k,T){zn.uniforms.pixelScale.value=t.getPixelRatio()*T/800,l.setSize(k,T),t.getPixelRatio()>1&&l.passes[1].setSize(k,T)}await vo(),await Promise.all([Gi(),cs(t,e,i,{outputTarget:l.readBuffer}),ct.compile(t,l.readBuffer)]),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0;function In(k){if(ct.renderRiver(l))return;Te+=k,N.update(Te);const T=e.position.z>P.exit+3;(T||r.shadow.needsUpdate)&&No.update(k,Te),ga.setFromProjectionMatrix(Ns.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Zt.visible=Cn.mesh.visible=T&&ga.intersectsBox(Us),Ht.visible=T||r.shadow.needsUpdate,Zt.visible&&(Zt.material.uniforms.worldToHull.value.copy(ve.matrixWorld).invert(),Cn.update(Te)),ua.time.value=Te,Pn.time.value=Te,Fo.intensity=18+1.8*Math.sin(Te*5.5)+.7*Math.sin(Te*9.7),Ws.material.opacity=.23+.04*Math.sin(Te*1.4),fa.material.opacity=.39+.03*Math.sin(Te*5),zn.uniforms.clock.value=Te,Zt.material.uniforms.clock.value=Te,hs.value=Te,c(Te);for(const Q of Bs)Q.uniforms.time.value=Te;Vs(Te),R(Te),G.update(Te),W(Te,T);const F=q.smoothstep(-e.position.z,16.8,21.6);m.material.uniforms.night.value=F,m.material.uniforms.clock.value=Te;const U=l.passes[1];U.strength=q.lerp(.28,.52,F),U.threshold=q.lerp(1.24,.77,F),l.render()}function Hs(){e.position.set(P.center(P.exit),P.terrace+1.68,P.exit),Yt(),In(0),Sa(4.2),In(0)}return{resize:Xs,frameArrival:Sa,turnView:Os,move:qs,render:In,prepare:Hs,games:ct,prepareGames:()=>ct.prepare(l),leaveGame:ct.leave}}export{sc as finaleWorld};
