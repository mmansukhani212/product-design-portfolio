const config={"shapes": [[1026.9408952155406, 444.4163628928987, 176.49037777329525], [998.1436138826039, 141.15138945027994, 112.55785892569403], [881.2109325405216, 345.2270111719451, 119.12301907533929], [764.8025471619525, 151.84645764184623, 97.89427509634832], [618.1668878457466, 270.38707208492184, 130.81155132073238], [451.069449637417, 409.5390744065346, 197.06950726707885], [304.2782267559028, 103.80487361845772, 308.4909736877179]], "fusion": 38.5, "baseWidth": 1120, "baseHeight": 560, "maxOffset": 6, "accent": "#1C4588"};

(()=>{
const canvas=document.getElementById('live-fluid');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
if(!gl){canvas.setAttribute('aria-label','Fluid preview unavailable in this browser');return;}
const vertex=`#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`;
const fragment=`#version 300 es
precision highp float;
uniform vec2 resolution;uniform float pixelRatio;uniform float fusion;uniform float strokeWidth;uniform vec3 circles[7];out vec4 color;
void main(){vec2 p=vec2(gl_FragCoord.x/pixelRatio,resolution.y-gl_FragCoord.y/pixelRatio);float d=100000.;for(int i=0;i<7;i++){float ring=abs(length(p-circles[i].xy)-circles[i].z)-strokeWidth*.5;if(i==0){d=ring;}else{float blend=max(fusion-abs(d-ring),0.)/fusion;d=min(d,ring)-blend*blend*fusion*.25;}}float aa=max(fwidth(d),.72);float ink=1.-smoothstep(-aa,aa,d);color=vec4(mix(vec3(1.),vec3(28.,69.,136.)/255.,ink),1.);}`;
function compile(kind,source){const shader=gl.createShader(kind);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));return shader;}
const program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
gl.useProgram(program);gl.bindVertexArray(gl.createVertexArray());
const uniforms={resolution:gl.getUniformLocation(program,'resolution'),pixelRatio:gl.getUniformLocation(program,'pixelRatio'),fusion:gl.getUniformLocation(program,'fusion'),strokeWidth:gl.getUniformLocation(program,'strokeWidth'),circles:gl.getUniformLocation(program,'circles[0]')};
const bounds={left:Math.min(...config.shapes.map(s=>s[0]-s[2]))-16,top:Math.min(...config.shapes.map(s=>s[1]-s[2]))-16,right:Math.max(...config.shapes.map(s=>s[0]+s[2]))+16,bottom:Math.max(...config.shapes.map(s=>s[1]+s[2]))+16};
let size={width:1120,height:560,scale:1,dpr:1},pointer=null,raf=0,last=0;
const states=config.shapes.map(()=>({x:0,y:0,vx:0,vy:0}));
function draw(){
const values=new Float32Array(21);let maximum=0;
config.shapes.forEach((shape,i)=>{
const x=shape[0]+states[i].x,y=shape[1]+states[i].y;
if(size.compact){values[i*3]=size.left+(x-bounds.left)*size.scale;values[i*3+1]=size.top+(y-bounds.top)*size.scale;}
else{values[i*3]=50+(x-50)*size.scale;values[i*3+1]=y*size.scale+size.top;}
values[i*3+2]=shape[2]*size.scale;maximum=Math.max(maximum,Math.hypot(states[i].x,states[i].y));
});
gl.uniform2f(uniforms.resolution,size.width,size.height);gl.uniform1f(uniforms.pixelRatio,size.dpr);gl.uniform1f(uniforms.fusion,config.fusion*size.scale);gl.uniform1f(uniforms.strokeWidth,Math.max(.8,size.scale));gl.uniform3fv(uniforms.circles,values);gl.drawArrays(gl.TRIANGLES,0,3);canvas.dataset.maxOffset=maximum.toFixed(3);
}
function resize(){
const root=document.documentElement,header=document.querySelector('.site-header'),hero=document.querySelector('.landing-space'),intro=document.querySelector('.landing-intro');
const headerHeight=header.getBoundingClientRect().height;
root.style.setProperty('--header-height',headerHeight+'px');
root.style.setProperty('--intro-height',intro.offsetHeight+'px');
root.style.setProperty('--landing-end',(headerHeight+hero.offsetHeight)+'px');
root.style.setProperty('--hero-height',hero.offsetHeight+'px');
const b=canvas.getBoundingClientRect(),compact=innerWidth<=1366;
const modelWidth=bounds.right-bounds.left,modelHeight=bounds.bottom-bounds.top;
const scale=compact?(innerWidth<768?(b.width*.66+52)/config.shapes[6][2]:Math.max(b.width/config.baseWidth,(intro.offsetWidth+64)/(2*config.shapes[6][2]))):b.width/config.baseWidth;
const left=compact?(innerWidth<768?b.width*.56+30:intro.offsetLeft+intro.offsetWidth/2)-(config.shapes[6][0]-bounds.left)*scale:0;
const top=compact?intro.offsetTop+intro.offsetHeight/2-(config.shapes[6][1]-bounds.top)*scale:(b.height-config.baseHeight*scale)/2;
size={width:b.width,height:b.height,scale,left,top,compact,dpr:Math.min(devicePixelRatio||1,1.5)};
canvas.dataset.viewportWidth=String(b.width);
canvas.dataset.layout=compact?'reference-crop':'desktop';
canvas.dataset.contentBounds=JSON.stringify({left,top,width:modelWidth*scale,height:modelHeight*scale});
canvas.width=Math.round(size.width*size.dpr);canvas.height=Math.round(size.height*size.dpr);gl.viewport(0,0,canvas.width,canvas.height);draw();}
function tick(now){raf=0;const dt=Math.min((now-last)/1000||.016,.032);last=now;let moving=false;states.forEach((state,i)=>{let tx=0,ty=0;if(pointer&&!reduce.matches){const shape=config.shapes[i],dx=shape[0]-pointer.x,dy=shape[1]-pointer.y,distance=Math.hypot(dx,dy),edge=Math.abs(distance-shape[2]);let influence=Math.max(0,1-edge/150);influence=influence*influence*(3-2*influence);tx=dx/Math.max(1,distance)*config.maxOffset*influence;ty=dy/Math.max(1,distance)*config.maxOffset*influence;}state.vx+=(100*(tx-state.x)-16*state.vx)*dt;state.vy+=(100*(ty-state.y)-16*state.vy)*dt;state.x+=state.vx*dt;state.y+=state.vy*dt;if(Math.abs(tx-state.x)+Math.abs(ty-state.y)+Math.abs(state.vx)+Math.abs(state.vy)>.015)moving=true;});draw();if(moving)raf=requestAnimationFrame(tick);}
function start(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick);}}
function followPointer(event){
if(reduce.matches||scrollY>300||(event.pointerType==='mouse'&&!fine.matches)||event.target.closest('a,button'))return;
const b=canvas.getBoundingClientRect(),x=event.clientX-b.left,y=event.clientY-b.top;
if(x<0||x>b.width||y<0||y>b.height)pointer=null;
else if(size.compact){const px=(x-size.left)/size.scale,py=(y-size.top)/size.scale;pointer={x:bounds.left+px,y:bounds.top+py};}
else pointer={x:(x-50)/size.scale+50,y:(y-size.top)/size.scale};
start();
}
window.addEventListener('pointermove',followPointer,{passive:true});
window.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse')followPointer(event);},{passive:true});
function releasePointer(event){if(event.type==='pointerout'&&event.relatedTarget)return;pointer=null;start();}
window.addEventListener('pointerout',releasePointer);
window.addEventListener('pointerup',event=>{if(event.pointerType!=='mouse')releasePointer(event);},{passive:true});
window.addEventListener('pointercancel',releasePointer,{passive:true});
window.addEventListener('scroll',()=>{if(scrollY>100){pointer=null;start();}},{passive:true});
window.addEventListener('resize',resize);new ResizeObserver(resize).observe(document.querySelector('.site-header'));document.fonts.ready.then(resize);resize();
})();
