// Signed Euclidean distance on a conservative block grid. Each 2x2x2
// block is occupied if even one of its voxels contains any water.
export function signedBlocks(water,w,h,d){
  const W=w/2,H=h/2,D=d/2;
  const mask=new Uint8Array(W*H*D);
  let p=0;
  for(let k=0;k<d;k++)for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    if(water[p++])mask[(i>>1)+W*((j>>1)+H*(k>>1))]=1;
  }
  function distance(target){
    const f=Float32Array.from(mask,s=>s===target?0:1e6);
    // Lower envelope of squared distances to sites on one grid line.
    const n=Math.max(W,H,D),v=new Int32Array(n),b=new Float64Array(n),u=new Float32Array(n);
    function line(start,step,length){
      let last=-1;
      for(let x=0;x<length;x++){
        u[x]=f[start+x*step];
        let split=-Infinity;
        while(last>=0){
          const a=v[last];
          split=.5*(a+x+(u[x]-u[a])/(x-a));
          if(split>b[last])break;
          last--;
        }
        v[++last]=x;b[last]=last?split:-Infinity;
      }
      let j=0;
      for(let x=0;x<length;x++){
        while(j<last&&x>b[j+1])j++;
        const a=v[j];
        f[start+x*step]=u[a]+(a-x)*(a-x);
      }
    }
    for(let i=0;i<f.length;i+=W)line(i,1,W);
    for(let k=0;k<D;k++)for(let i=0;i<W;i++)line(k*W*H+i,W,H);
    for(let i=0;i<W*H;i++)line(i,W*H,D);
    return f;
  }
  const toCloud=distance(1),toAir=distance(0);
  // Distances in full voxels, negative inside. A nonzero trilinear sample
  // can be 1.5 sqrt(3) from its occupied block centre. Interpolating the
  // coarse distances overestimates by at most another sqrt(3) (the RMS
  // offset of the eight centres). Round down, including the safety margin.
  // Saturation on the negative side affects only the interior lighting.
  return Uint8Array.from(mask,(inside,i)=>{
    const r=inside?-Math.sqrt(toAir[i]):Math.sqrt(toCloud[i]);
    return Math.max(0,Math.min(255,128+Math.floor(8*r-18)));
  });
}
