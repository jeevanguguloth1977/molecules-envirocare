(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hero=document.querySelector('.hero');
let seen=true;new IntersectionObserver(a=>seen=a[0].isIntersecting).observe(hero);

// water: light caustics rendered on the GPU (the CSS gradient shows if WebGL is unavailable)
const sea=document.getElementById('sea'),gl=sea.getContext('webgl');
let drawSea=()=>{};
if(gl){
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r;uniform float t;
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=mod(uv*vec2(r.x/r.y,1.)*6.2831,6.2831)-250.;vec2 i=p;float c=1.;
for(int n=0;n<5;n++){float k=t*(1.-3.5/float(n+1));i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));
c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005)));}
c=pow(abs(1.17-pow(c/5.,1.4)),8.);
vec3 base=mix(vec3(.012,.078,.125),vec3(.03,.33,.45),smoothstep(0.,1.,uv.y*.7+uv.x*.5-.15));
gl_FragColor=vec4(base+vec3(.35,.85,.9)*c*(.12+.38*uv.y*uv.x),1.);}`));
gl.linkProgram(pr);
if(gl.getProgramParameter(pr,gl.LINK_STATUS)){
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const R=gl.getUniformLocation(pr,'r'),T=gl.getUniformLocation(pr,'t');
drawSea=t=>{gl.uniform2f(R,sea.width,sea.height);gl.uniform1f(T,t/4200+23);gl.drawArrays(gl.TRIANGLES,0,3)};
}}

// the "M" molecule from the MEC logo, turning in 3D with water molecules around it
const mol=document.getElementById('mol'),x=mol.getContext('2d');
const M=[[-1.5,.75,0],[-.75,-.75,.35],[0,.15,-.2],[.75,-.75,.35],[1.5,.75,0]];
const drops=Array.from({length:16},(_,i)=>({a:i*2.4,h:(i*.618%1)*3.4-1.7,d:2.1+(i*.37%1)*1.2}));
let W,H,mx=0,my=0;
function size(){const b=hero.getBoundingClientRect(),k=Math.min(devicePixelRatio,2);W=b.width;H=b.height;
mol.width=W*k;mol.height=H*k;x.setTransform(k,0,0,k,0,0);sea.width=W/1.6;sea.height=H/1.6;if(gl)gl.viewport(0,0,sea.width,sea.height);frame(0)}
function ball(p,r,c){const g=x.createRadialGradient(p.x-r*.35,p.y-r*.4,r*.05,p.x,p.y,r);g.addColorStop(0,'#fff');g.addColorStop(.28,c);g.addColorStop(1,'#04466e');
x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill()}
function frame(t){
drawSea(t);x.clearRect(0,0,W,H);
const wide=W>980,u=wide?Math.min(W*.095,150):W*.1,cx=wide?W*.73:W*.74,cy=wide?H*.4:H*.6;
const ay=Math.sin(t/3200)*.6+mx*.5,ax=Math.sin(t/4100)*.18+my*.3;
const P=([a,b,c])=>{const X=a*Math.cos(ay)-c*Math.sin(ay),Z=a*Math.sin(ay)+c*Math.cos(ay),Y=b*Math.cos(ax)-Z*Math.sin(ax),z=b*Math.sin(ax)+Z*Math.cos(ax),f=6/(6+z);
return{x:cx+X*u*f,y:cy+Y*u*f+Math.sin(t/1500)*8,z,f}};
const items=[];
M.map(P).forEach((p,i,all)=>{items.push({z:p.z,draw:()=>ball(p,u*(i==2?.36:.44)*p.f,'#31b4ee')});
if(i){const q=all[i-1];items.push({z:(p.z+q.z)/2+.05,draw:()=>{x.strokeStyle='#8be9ee';x.lineCap='round';x.lineWidth=u*.11;x.beginPath();x.moveTo(q.x,q.y);x.lineTo(p.x,p.y);x.stroke()}})}});
drops.forEach(d=>{const a=d.a+t/6000,p=P([Math.cos(a)*d.d,d.h,Math.sin(a)*d.d]),r=u*.1*p.f;
items.push({z:p.z,draw:()=>{x.globalAlpha=.85;[-1,1].forEach(s=>{const q={x:p.x+s*r*1.25,y:p.y+r*.9};ball(q,r*.55,'#d9fbff')});ball(p,r,'#6fdc8c');x.globalAlpha=1}})});
items.sort((a,b)=>b.z-a.z).forEach(i=>i.draw());
}
addEventListener('resize',size);
hero.addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/innerHeight-.5});
size();
if(!calm)(function loop(t){if(seen)frame(t);requestAnimationFrame(loop)})(0);

// scroll: statement lights up, process pipe fills, active menu item
const words=[...document.querySelectorAll('#lead w')],flow=document.querySelector('.flow'),links=[...document.querySelectorAll('#menu a')];
const clamp=v=>Math.max(0,Math.min(1,v));
function scroll(){
const lead=document.getElementById('lead').getBoundingClientRect();
const n=clamp((innerHeight*.92-lead.top)/(innerHeight*.5))*words.length;
words.forEach((w,i)=>w.classList.toggle('lit',i<n));
flow.style.setProperty('--p',clamp((innerHeight*.9-flow.getBoundingClientRect().top)/(innerHeight*.5)));
let on;links.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.4)on=a});
links.forEach(a=>a.classList.toggle('on',a===on));
}
if(!calm){document.documentElement.classList.add('js');addEventListener('scroll',scroll,{passive:true});scroll();
const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.25});
document.querySelectorAll('.show figure').forEach(f=>io.observe(f));
// count up the headline figures once
document.querySelectorAll('[data-n]').forEach(el=>{if('plain'in el.dataset)return;const end=+el.dataset.n,t0=performance.now();
(function step(t){const k=clamp((t-t0)/1600);el.textContent=Math.round(end*(1-Math.pow(1-k,3))).toLocaleString('en-IN');if(k<1)requestAnimationFrame(step)})(t0)})}
})();
