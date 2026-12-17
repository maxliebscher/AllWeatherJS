import{NodeMaterial as e}from"./three.webgpu-CaMnBwN9.js";import{E as t,a as n,b as r,i,n as a,t as o,w as s,x as c,y as l}from"./assemble-DCUW7ECW.js";function u(u,d,f){let p=new e;function m(e,n,i){let{wgsl:a,controls:s}=o(`varying vec2 uvSky;
`+e,n);return t(a)(r(),...s.map(({name:e,type:t})=>i[e]??l(u[e].value,t)))}let h=m(d+`
    uniform vec4 grain;
    void main(){gl_FragColor=positionInAir(grain,uvSky);}
  `,`airborne`,{grain:a(`grain`,`vec4`)});return p.vertexNode=i.mul(n).mul(s(h.xyz,1)),p.fragmentNode=m(f+`
    uniform float airAlpha;
    void main(){gl_FragColor=paintAir(uvSky,airAlpha);}
  `,`airborneColour`,{airAlpha:c(h.w)}),p}export{u as gpuSpray};