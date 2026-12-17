import{NodeMaterial as e}from"./three.webgpu-CaMnBwN9.js";import{D as t,S as n,T as r,a as i,b as a,i as o,n as s,t as c,u as l,x as u}from"./assemble-DA0jdssr.js";function d(d,f,p){let m=new e;function h(e,n,r){let{wgsl:i,controls:o}=c(`varying vec2 uvSky;
`+e,n);return t(i)(u(),...o.map(({name:e,type:t})=>r[e]??a(d[e].value,t)))}let g=h(f+`
    uniform vec4 grain;
    uniform float particle;
    void main(){gl_FragColor=positionInAir(grain,uvSky,particle);}
  `,`airborne`,{grain:s(`grain`,`vec4`),particle:l.toFloat()});return m.vertexNode=o.mul(i).mul(r(g.xyz,1)),m.fragmentNode=h(p+`
    uniform float airAlpha;
    void main(){gl_FragColor=paintAir(uvSky,airAlpha);}
  `,`airborneColour`,{airAlpha:n(g.w)}),m}export{d as gpuSpray};