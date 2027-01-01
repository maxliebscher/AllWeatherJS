import{Ht as e}from"./three.webgpu-JlT9n-Db.js";import{Ct as t,ad as n,fn as r,ld as i,mi as a,pd as o,qu as s,un as c,zd as l}from"./three.tsl-DNG-aDn0.js";import{t as u}from"./assemble-CWdU0xQg.js";function d(d,f,p){let m=new e;m.fog=!1;function h(e,t,r){let{wgsl:i,controls:a}=u(`varying vec2 uvSky;
`+e,t);return l(i)(n(),...a.map(({name:e,type:t})=>r[e]??s(d[e].value,t)))}let g=h(f+`
    uniform vec4 grain;
    uniform float particle;
    void main(){gl_FragColor=positionInAir(grain,uvSky,particle);}
  `,`airborne`,{grain:t(`grain`,`vec4`),particle:a.toFloat()});return m.vertexNode=c.mul(r).mul(o(g.xyz,1)),m.fragmentNode=h(p+`
    uniform float airAlpha;
    void main(){gl_FragColor=paintAir(uvSky,airAlpha);}
  `,`airborneColour`,{airAlpha:i(g.w)}),m}export{d as gpuSpray};