import{$r as e,$s as t,As as n,B as r,Bt as i,Co as a,Dr as o,Ds as s,Fr as c,Fs as l,Gi as u,Gn as d,Gs as f,Hn as p,Hs as m,Ht as h,Is as g,It as _,Jr as v,Kr as y,Mr as b,Ms as x,Mt as S,Nn as C,No as w,Nr as T,Nt as E,Po as D,Ps as O,Pt as k,Q as A,Qr as j,Qs as M,Qt as N,R as P,So as F,Ts as I,Us as L,V as R,Vt as ee,Xi as z,Y as B,Yi as V,Yr as H,Zi as U,Zr as W,_i as G,as as K,ba as q,bo as te,cc as ne,cn as re,dc as ie,do as ae,ec as oe,ei as se,eo as ce,et as J,ft as le,gi as ue,gt as de,ic as fe,jn as pe,jr as me,js as he,ks as ge,li as _e,ln as ve,lo as ye,ma as be,mn as xe,mo as Se,nc as Ce,no as we,nt as Te,oc as Ee,oo as De,pi as Y,pn as Oe,pt as ke,sc as Ae,so as je,tc as Me,to as Ne,ua as X,uc as Pe,ur as Fe,vs as Ie,ws as Le,xa as Re,xo as ze,y as Be,yn as Ve,ys as He}from"./three.core-BPJjJpKA.js";import{i as Ue,n as We,r as Ge,t as Ke}from"./preparation-DQ2a1ifn.js";
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function qe(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Je(e){let t=/* @__PURE__ */ new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}const Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:/*@__PURE__*/ new J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new v},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new v},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new v}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new v},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new v}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new v}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new v},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new v},normalScale:{value:/*@__PURE__*/ new O(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new v},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new v}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new v}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new v}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new J(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:/*@__PURE__*/ new l},probesMax:{value:/*@__PURE__*/ new l},probesResolution:{value:/*@__PURE__*/ new l}},points:{diffuse:{value:/*@__PURE__*/ new J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new v},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new v}},sprite:{diffuse:{value:/*@__PURE__*/ new J(16777215)},opacity:{value:1},center:{value:/*@__PURE__*/ new O(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new v},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new v},alphaTest:{value:0}}},Ye={basic:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:/*@__PURE__*/ new J(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:/*@__PURE__*/ new J(0)},specular:{value:/*@__PURE__*/ new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:/*@__PURE__*/ new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:/*@__PURE__*/ new J(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ Ae([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ Ae([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new v},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new v}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:/*@__PURE__*/ Ae([Q.common,Q.displacementmap,{referencePosition:{value:/*@__PURE__*/ new l},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:/*@__PURE__*/ Ae([Q.lights,Q.fog,{color:{value:/*@__PURE__*/ new J(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};Ye.physical={uniforms:/*@__PURE__*/ Ae([Ye.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new v},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new v},clearcoatNormalScale:{value:/*@__PURE__*/ new O(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new v},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new v},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new v},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new v},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new v},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new v},transmissionSamplerSize:{value:/*@__PURE__*/ new O},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new v},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new J(0)},specularColor:{value:/*@__PURE__*/ new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new v},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new v},anisotropyVector:{value:/*@__PURE__*/ new O},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new v}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};const Xe={r:0,b:0,g:0},Ze=/*@__PURE__*/ new H,Qe=/*@__PURE__*/ new v;Qe.set(-1,0,0,0,1,0,0,0,1);function $e(e,t,n,r,i,o){let s=new J(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&(i.isCubeTexture||i.mapping===306)?(u===void 0&&(u=new W(new P(1,1,1),new a({name:`BackgroundCubeMaterial`,uniforms:M(Ye.backgroundCube.uniforms),vertexShader:Ye.backgroundCube.vertexShader,fragmentShader:Ye.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ze.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Qe),u.material.toneMapped=Te.getTransfer(i.colorSpace)!==ze,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new W(new U(2,2),new a({name:`BackgroundMaterial`,uniforms:M(Ye.background.uniforms),vertexShader:Ye.background.vertexShader,fragmentShader:Ye.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=Te.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(Xe,fe(e)),n.buffers.color.setClear(Xe.r,Xe.g,Xe.b,r,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function et(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function nt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Pe(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&Pe(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new z,s=new v,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}const it=[.125,.215,.35,.446,.526,.582],at=/*@__PURE__*/ new u,ot=/*@__PURE__*/ new J;let st=null,ct=0,lt=0,ut=!1;const dt=/*@__PURE__*/ new l;var ft=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dt}=i;st=this._renderer.getRenderTarget(),ct=this._renderer.getActiveCubeFace(),lt=this._renderer.getActiveMipmapLevel(),ut=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(st,ct,lt),this._renderer.xr.enabled=ut,e.scissorTest=!1,ht(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),st=this._renderer.getRenderTarget(),ct=this._renderer.getActiveCubeFace(),lt=this._renderer.getActiveMipmapLevel(),ut=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:C,format:q,colorSpace:T,depthBuffer:!1},r=mt(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mt(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=pt(r)),this._blurMaterial=_t(r,e,t),this._ggxMaterial=gt(r,e,t)}return r}_compileMaterial(e){let t=new W(new R,e);this._renderer.compile(t,at)}_sceneToCubeUV(e,t,n,r,i){let a=new V(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ot),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new W(new P,new j({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ot),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;ht(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yt()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vt());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;ht(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,at)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-4?n-d+4:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,ht(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,at),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,ht(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,at)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&Me(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):20;m>20&&Pe(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let h=[],g=0;for(let e=0;e<20;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];ht(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,at)}};function pt(e){let t=[],n=[],i=[],a=e,o=e-4+1+it.length;for(let s=0;s<o;s++){let o=2**a;t.push(o);let c=1/o;s>e-4?c=it[s-e+4-1]:s===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=/* @__PURE__ */ new Float32Array(108),m=/* @__PURE__ */ new Float32Array(72),h=/* @__PURE__ */ new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];p.set(r,18*e),m.set(f,12*e);let i=[e,e,e,e,e,e];h.set(i,6*e)}let g=new R;g.setAttribute(`position`,new r(p,3)),g.setAttribute(`uv`,new r(m,2)),g.setAttribute(`faceIndex`,new r(h,1)),i.push(new W(g,null)),a>4&&a--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function mt(e,t,n){let r=new L(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function ht(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function gt(e,t,n){return new a({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bt(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _t(e,t,n){let r=/* @__PURE__ */ new Float32Array(20),i=new l(0,1,0);return new a({name:`SphericalGaussianBlur`,defines:{n:20,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vt(){return new a({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yt(){return new a({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bt(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var xt=class extends L{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new de(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new P(5,5,5),i=new a({name:`CubemapFromEquirect`,uniforms:M(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let s=new W(r,i),c=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new le(1,10,this).update(e,s),t.minFilter=c,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function St(e){let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new xt(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ft(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ft(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ct(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ie(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wt(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?He:Ie)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Tt(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Et(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Me(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Dt(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new g;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new E(h,p,m,u);g.type=xe,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new O(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ot(e,t,n,r,i){let a=/* @__PURE__ */ new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=/* @__PURE__ */ new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}const kt={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function At(e,t,n,r,i,a){let o=new L(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new h(t,n):void 0}),s=new L(t,n,{type:C,depthBuffer:!1,stencilBuffer:!1}),c=new R;c.setAttribute(`position`,new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new Oe([0,2,0,0,2,0],2));let l=new we({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new W(c,l),f=new u(-1,1,1,-1,0,1),p=null,m=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,l.defines={},Te.getTransfer(p)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=kt[m];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}const jt=/*@__PURE__*/ new K,Mt=/*@__PURE__*/ new h(1,1),Nt=/*@__PURE__*/ new E,Pt=/*@__PURE__*/ new S,Ft=/*@__PURE__*/ new de,It=[],Lt=[],Rt=/* @__PURE__ */ new Float32Array(16),zt=/* @__PURE__ */ new Float32Array(9),Bt=/* @__PURE__ */ new Float32Array(4);function Vt(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=It[i];if(a===void 0&&(a=new Float32Array(i),It[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ht(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ut(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wt(e,t){let n=Lt[t];n===void 0&&(n=new Int32Array(t),Lt[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gt(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ht(n,t))return;e.uniform2fv(this.addr,t),Ut(n,t)}}function qt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ht(n,t))return;e.uniform3fv(this.addr,t),Ut(n,t)}}function Jt(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ht(n,t))return;e.uniform4fv(this.addr,t),Ut(n,t)}}function Yt(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ht(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ut(n,t)}else{if(Ht(n,r))return;Bt.set(r),e.uniformMatrix2fv(this.addr,!1,Bt),Ut(n,r)}}function Xt(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ht(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ut(n,t)}else{if(Ht(n,r))return;zt.set(r),e.uniformMatrix3fv(this.addr,!1,zt),Ut(n,r)}}function Zt(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ht(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ut(n,t)}else{if(Ht(n,r))return;Rt.set(r),e.uniformMatrix4fv(this.addr,!1,Rt),Ut(n,r)}}function Qt(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $t(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ht(n,t))return;e.uniform2iv(this.addr,t),Ut(n,t)}}function en(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ht(n,t))return;e.uniform3iv(this.addr,t),Ut(n,t)}}function tn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ht(n,t))return;e.uniform4iv(this.addr,t),Ut(n,t)}}function nn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ht(n,t))return;e.uniform2uiv(this.addr,t),Ut(n,t)}}function an(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ht(n,t))return;e.uniform3uiv(this.addr,t),Ut(n,t)}}function on(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ht(n,t))return;e.uniform4uiv(this.addr,t),Ut(n,t)}}function sn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Mt.compareFunction=n.isReversedDepthBuffer()?518:515,a=Mt):a=jt,n.setTexture2D(t||a,i)}function cn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pt,i)}function ln(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ft,i)}function un(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nt,i)}function dn(e){switch(e){case 5126:return Gt;case 35664:return Kt;case 35665:return qt;case 35666:return Jt;case 35674:return Yt;case 35675:return Xt;case 35676:return Zt;case 5124:case 35670:return Qt;case 35667:case 35671:return $t;case 35668:case 35672:return en;case 35669:case 35673:return tn;case 5125:return nn;case 36294:return rn;case 36295:return an;case 36296:return on;case 35678:case 36198:case 36298:case 36306:case 35682:return sn;case 35679:case 36299:case 36307:return cn;case 35680:case 36300:case 36308:case 36293:return ln;case 36289:case 36303:case 36311:case 36292:return un}}function fn(e,t){e.uniform1fv(this.addr,t)}function pn(e,t){let n=Vt(t,this.size,2);e.uniform2fv(this.addr,n)}function mn(e,t){let n=Vt(t,this.size,3);e.uniform3fv(this.addr,n)}function hn(e,t){let n=Vt(t,this.size,4);e.uniform4fv(this.addr,n)}function gn(e,t){let n=Vt(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _n(e,t){let n=Vt(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vn(e,t){let n=Vt(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yn(e,t){e.uniform1iv(this.addr,t)}function bn(e,t){e.uniform2iv(this.addr,t)}function xn(e,t){e.uniform3iv(this.addr,t)}function Sn(e,t){e.uniform4iv(this.addr,t)}function Cn(e,t){e.uniform1uiv(this.addr,t)}function wn(e,t){e.uniform2uiv(this.addr,t)}function Tn(e,t){e.uniform3uiv(this.addr,t)}function En(e,t){e.uniform4uiv(this.addr,t)}function Dn(e,t,n){let r=this.cache,i=t.length,a=Wt(n,i);Ht(r,a)||(e.uniform1iv(this.addr,a),Ut(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Mt:jt;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function On(e,t,n){let r=this.cache,i=t.length,a=Wt(n,i);Ht(r,a)||(e.uniform1iv(this.addr,a),Ut(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pt,a[e])}function kn(e,t,n){let r=this.cache,i=t.length,a=Wt(n,i);Ht(r,a)||(e.uniform1iv(this.addr,a),Ut(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ft,a[e])}function An(e,t,n){let r=this.cache,i=t.length,a=Wt(n,i);Ht(r,a)||(e.uniform1iv(this.addr,a),Ut(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nt,a[e])}function jn(e){switch(e){case 5126:return fn;case 35664:return pn;case 35665:return mn;case 35666:return hn;case 35674:return gn;case 35675:return _n;case 35676:return vn;case 5124:case 35670:return yn;case 35667:case 35671:return bn;case 35668:case 35672:return xn;case 35669:case 35673:return Sn;case 5125:return Cn;case 36294:return wn;case 36295:return Tn;case 36296:return En;case 35678:case 36198:case 36298:case 36306:case 35682:return Dn;case 35679:case 36299:case 36307:return On;case 35680:case 36300:case 36308:case 36293:return kn;case 36289:case 36303:case 36311:case 36292:return An}}var Mn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dn(t.type)}},Nn=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jn(t.type)}},Pn=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};const Fn=/(\w+)(\])?(\[|\.)?/g;function In(e,t){e.seq.push(t),e.map[t.id]=t}function Ln(e,t,n){let r=e.name,i=r.length;for(Fn.lastIndex=0;;){let a=Fn.exec(r),o=Fn.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){In(n,l===void 0?new Mn(s,e,t):new Nn(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pn(s),In(n,e)),n=e}}}var Rn=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ln(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zn(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let Bn=0;function Vn(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}const Hn=/*@__PURE__*/ new v;function Un(e){Te._getMatrix(Hn,Te.workingColorSpace,e);let t=`mat3( ${Hn.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(e)){case c:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return Pe(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wn(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vn(e.getShaderSource(t),r)}return i}function Gn(e,t){let n=Un(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}const Kn={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function qn(e,t){let n=Kn[t];return n===void 0?(Pe(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}const Jn=/*@__PURE__*/ new l;function Yn(){return Te.getLuminanceCoefficients(Jn),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jn.x.toFixed(4)}, ${Jn.y.toFixed(4)}, ${Jn.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xn(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($n).join(`
`)}function Zn(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Qn(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $n(e){return e!==``}function er(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nr=/^[ \t]*#include +<([\w\d./]+)>/gm;function rr(e){return e.replace(nr,ar)}const ir=/* @__PURE__ */ new Map;function ar(e,t){let n=Z[t];if(n===void 0){let e=ir.get(t);if(e!==void 0)n=Z[e],Pe(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return rr(n)}const or=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sr(e){return e.replace(or,cr)}function cr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}const ur={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function dr(e){return ur[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}const fr={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function pr(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:fr[e.envMapMode]||`ENVMAP_TYPE_CUBE`}const mr={302:`ENVMAP_MODE_REFRACTION`};function hr(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:mr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}const gr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _r(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:gr[e.combine]||`ENVMAP_BLENDING_NONE`}function vr(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function yr(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=dr(n),l=pr(n),u=hr(n),d=_r(n),f=vr(n),p=Xn(n),m=Zn(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($n).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($n).join(`
`),_.length>0&&(_+=`
`)):(g=[lr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($n).join(`
`),_=[lr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:qn(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,Gn(`linearToOutputTexel`,n.outputColorSpace),Yn(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($n).join(`
`)),o=rr(o),o=er(o,n),o=tr(o,n),s=rr(s),s=er(s,n),s=tr(s,n),o=sr(o),s=sr(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=zn(i,i.VERTEX_SHADER,y),S=zn(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Wn(i,x,`vertex`),n=Wn(i,S,`fragment`);Me(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Pe(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Rn(i,h),T=Qn(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,37297)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Bn++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}let br=0;var xr=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sr(e),t.set(e,n)),n}},Sr=class{constructor(e){this.id=br++,this.code=e,this.usedTimes=0}};function Cr(e){return e===1030||e===37490||e===36285}function wr(e,t,n,r,i,a){let o=new Fe,s=new xr,c=/* @__PURE__ */ new Set,l=[],u=/* @__PURE__ */ new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&Pe(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Ye[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=h.isInstancedMesh===!0,P=h.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=!!i.aoMap,ee=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,V=!!i.displacementMap,H=!!i.emissiveMap,U=!!i.metalnessMap,W=!!i.roughnessMap,G=i.anisotropy>0,K=i.clearcoat>0,q=i.dispersion>0,te=i.iridescence>0,ne=i.sheen>0,re=i.transmission>0,ie=G&&!!i.anisotropyMap,ae=K&&!!i.clearcoatMap,oe=K&&!!i.clearcoatNormalMap,se=K&&!!i.clearcoatRoughnessMap,ce=te&&!!i.iridescenceMap,J=te&&!!i.iridescenceThicknessMap,le=ne&&!!i.sheenColorMap,ue=ne&&!!i.sheenRoughnessMap,de=!!i.specularMap,fe=!!i.specularColorMap,pe=!!i.specularIntensityMap,me=re&&!!i.transmissionMap,he=re&&!!i.thicknessMap,ge=!!i.gradientMap,_e=!!i.alphaMap,ve=i.alphaTest>0,ye=!!i.alphaHash,be=!!i.extensions,xe=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(xe=e.toneMapping);let Se={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:P,batchingColor:P&&h._colorsTexture!==null,instancing:N,instancingColor:N&&h.instanceColor!==null,instancingMorph:N&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapCubeUVHeight:S,aoMap:R,lightMap:ee,bumpMap:z,normalMap:B,displacementMap:V,emissiveMap:H,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&Cr(i.normalMap.format),metalnessMap:U,roughnessMap:W,anisotropy:G,anisotropyMap:ie,clearcoat:K,clearcoatMap:ae,clearcoatNormalMap:oe,clearcoatRoughnessMap:se,dispersion:q,iridescence:te,iridescenceMap:ce,iridescenceThicknessMap:J,sheen:ne,sheenColorMap:le,sheenRoughnessMap:ue,specularMap:de,specularColorMap:fe,specularIntensityMap:pe,transmission:re,transmissionMap:me,thicknessMap:he,gradientMap:ge,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:_e,alphaTest:ve,alphaHash:ye,combine:i.combine,mapUv:F&&m(i.map.channel),aoMapUv:R&&m(i.aoMap.channel),lightMapUv:ee&&m(i.lightMap.channel),bumpMapUv:z&&m(i.bumpMap.channel),normalMapUv:B&&m(i.normalMap.channel),displacementMapUv:V&&m(i.displacementMap.channel),emissiveMapUv:H&&m(i.emissiveMap.channel),metalnessMapUv:U&&m(i.metalnessMap.channel),roughnessMapUv:W&&m(i.roughnessMap.channel),anisotropyMapUv:ie&&m(i.anisotropyMap.channel),clearcoatMapUv:ae&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:oe&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:J&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:le&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ue&&m(i.sheenRoughnessMap.channel),specularMapUv:de&&m(i.specularMap.channel),specularColorMapUv:fe&&m(i.specularColorMap.channel),specularIntensityMapUv:pe&&m(i.specularIntensityMap.channel),transmissionMapUv:me&&m(i.transmissionMap.channel),thicknessMapUv:he&&m(i.thicknessMap.channel),alphaMapUv:_e&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||G),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(F||_e),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:xe,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&Te.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:H&&i.emissiveMap.isVideoTexture===!0&&Te.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:be&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(be&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Ye[t];n=Le.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new yr(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Tr(){let e=/* @__PURE__ */ new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=/* @__PURE__ */ new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Er(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Dr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Or(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||Er),r.length>1&&r.sort(t||Dr),i.length>1&&i.sort(t||Dr),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function kr(){let e=/* @__PURE__ */ new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Or,e.set(t,[i])):n>=r.length?(i=new Or,r.push(i)):i=r[n],i}function n(){e=/* @__PURE__ */ new WeakMap}return{get:t,dispose:n}}function Ar(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new l,color:new J};break;case`SpotLight`:n={position:new l,direction:new l,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new l,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new l,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new l,halfWidth:new l,halfHeight:new l}}return e[t.id]=n,n}}}function jr(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new O,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}let Mr=0;function Nr(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Pr(e){let t=new Ar,n=jr(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new l);let i=new l,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Nr);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Mr++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Fr(e){let t=new Pr(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Ir(e){let t=/* @__PURE__ */ new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Fr(e),t.set(n,[a])):r>=i.length?(a=new Fr(e),i.push(a)):a=i[r],a}function r(){t=/* @__PURE__ */ new WeakMap}return{get:n,dispose:r}}const Lr=[/*@__PURE__*/ new l(1,0,0),/*@__PURE__*/ new l(-1,0,0),/*@__PURE__*/ new l(0,1,0),/*@__PURE__*/ new l(0,-1,0),/*@__PURE__*/ new l(0,0,1),/*@__PURE__*/ new l(0,0,-1)],Rr=[/*@__PURE__*/ new l(0,-1,0),/*@__PURE__*/ new l(0,-1,0),/*@__PURE__*/ new l(0,0,1),/*@__PURE__*/ new l(0,0,-1),/*@__PURE__*/ new l(0,-1,0),/*@__PURE__*/ new l(0,-1,0)],zr=/*@__PURE__*/ new H,Br=/*@__PURE__*/ new l,Vr=/*@__PURE__*/ new l;function Hr(t,n,s){let c=new Ve,l=new O,u=new O,d=new g,f=new e,p=new se,m={},_=s.maxTextureSize,v={0:1,1:0,2:2},y=new a({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new O},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),b=y.clone();b.defines.HORIZONTAL_PASS=1;let x=new R;x.setAttribute(`position`,new r(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new W(x,y),w=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let T=this.type;this.render=function(e,n,r){if(w.enabled===!1||w.autoUpdate===!1&&w.needsUpdate===!1||e.length===0)return;this.type===2&&(Pe(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let a=t.getRenderTarget(),s=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=T!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let a=0,s=e.length;a<s;a++){let s=e[a],f=s.shadow;if(f===void 0){Pe(`WebGLShadowMap:`,s,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;l.copy(f.mapSize);let g=f.getFrameExtents();l.multiply(g),u.copy(f.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/g.x),l.x=u.x*g.x,f.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/g.y),l.y=u.y*g.y,f.mapSize.y=u.y));let v=t.state.buffers.depth.getReversed();if(f.camera._reversedDepth=v,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(s.isPointLight){Pe(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new L(l.x,l.y,{format:ce,type:C,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=s.name+`.shadowMap`,f.map.depthTexture=new h(l.x,l.y,xe),f.map.depthTexture.name=s.name+`.shadowMapDepth`,f.map.depthTexture.format=i,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Y,f.map.depthTexture.magFilter=Y}else s.isPointLight?(f.map=new xt(l.x),f.map.depthTexture=new ke(l.x,ge)):(f.map=new L(l.x,l.y),f.map.depthTexture=new h(l.x,l.y,ge)),f.map.depthTexture.name=s.name+`.shadowMap`,f.map.depthTexture.format=i,this.type===1?(f.map.depthTexture.compareFunction=v?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Y,f.map.depthTexture.magFilter=Y);f.camera.updateProjectionMatrix()}let y=f.map.isWebGLCubeRenderTarget?6:1;for(let e=0;e<y;e++){if(f.map.isWebGLCubeRenderTarget)t.setRenderTarget(f.map,e),t.clear();else{e===0&&(t.setRenderTarget(f.map),t.clear());let n=f.getViewport(e);d.set(u.x*n.x,u.y*n.y,u.x*n.z,u.y*n.w),p.viewport(d)}if(s.isPointLight){let t=f.camera,n=f.matrix,r=s.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),Br.setFromMatrixPosition(s.matrixWorld),t.position.copy(Br),Vr.copy(t.position),Vr.add(Lr[e]),t.up.copy(Rr[e]),t.lookAt(Vr),t.updateMatrixWorld(),n.makeTranslation(-Br.x,-Br.y,-Br.z),zr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),f._frustum.setFromProjectionMatrix(zr,t.coordinateSystem,t.reversedDepth)}else f.updateMatrices(s);c=f.getFrustum(),k(n,r,f.camera,s,this.type)}f.isPointLightShadow!==!0&&this.type===3&&E(f,r),f.needsUpdate=!1}T=this.type,w.needsUpdate=!1,t.setRenderTarget(a,s,f)};function E(e,r){let i=n.update(S);y.defines.VSM_SAMPLES!==e.blurSamples&&(y.defines.VSM_SAMPLES=e.blurSamples,b.defines.VSM_SAMPLES=e.blurSamples,y.needsUpdate=!0,b.needsUpdate=!0),e.mapPass===null&&(e.mapPass=new L(l.x,l.y,{format:ce,type:C})),y.uniforms.shadow_pass.value=e.map.depthTexture,y.uniforms.resolution.value=e.mapSize,y.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,y,S,null),b.uniforms.shadow_pass.value=e.mapPass.texture,b.uniforms.resolution.value=e.mapSize,b.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,b,S,null)}function D(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,A)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?v[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function k(e,r,i,a,o){if(e.visible===!1)return;if(e.layers.test(r.layers)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&o===3)&&(!e.frustumCulled||c.intersectsObject(e))){e.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,e.matrixWorld);let s=n.update(e),c=e.material;if(Array.isArray(c)){let n=s.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=c[u.materialIndex];if(d&&d.visible){let n=D(e,d,a,o);e.onBeforeShadow(t,e,r,i,s,n,u),t.renderBufferDirect(i,null,s,n,e,u),e.onAfterShadow(t,e,r,i,s,n,u)}}}else if(c.visible){let n=D(e,c,a,o);e.onBeforeShadow(t,e,r,i,s,n,null),t.renderBufferDirect(i,null,s,n,e,null),e.onAfterShadow(t,e,r,i,s,n,null)}}let s=e.children;for(let e=0,t=s.length;e<t;e++)k(s[e],r,i,a,o)}function A(e){e.target.removeEventListener(`dispose`,A);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ur(e,t){function n(){let t=!1,n=new g,r=null,i=new g(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?W(e.DEPTH_TEST):G(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Se[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?W(e.STENCIL_TEST):G(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=/* @__PURE__ */ new WeakMap,l=/* @__PURE__ */ new WeakMap,u={},d={},f={},p=/* @__PURE__ */ new WeakMap,m=[],h=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new J(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,I=e.getParameter(e.VERSION);I.indexOf(`WebGL`)===-1?I.indexOf(`OpenGL ES`)!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=F>=1);let L=null,R={},ee=e.getParameter(e.SCISSOR_BOX),z=e.getParameter(e.VIEWPORT),B=new g().fromArray(ee),V=new g().fromArray(z);function H(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let U={};U[e.TEXTURE_2D]=H(e.TEXTURE_2D,e.TEXTURE_2D,1),U[e.TEXTURE_CUBE_MAP]=H(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[e.TEXTURE_2D_ARRAY]=H(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),U[e.TEXTURE_3D]=H(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),W(e.DEPTH_TEST),o.setFunc(3),oe(!1),se(1),W(e.CULL_FACE),ie(0);function W(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function G(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function K(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function q(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function te(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ne={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ne[103]=e.MIN,ne[104]=e.MAX;let re={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(G(e.BLEND),_=!1);else if(_===!1&&(W(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Me(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Me(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Me(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Me(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(ne[n],ne[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function ae(t,n){t.side===2?G(e.CULL_FACE):W(e.CULL_FACE);let r=t.side===1;n&&(r=!r),oe(r),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?W(e.SAMPLE_ALPHA_TO_COVERAGE):G(e.SAMPLE_ALPHA_TO_COVERAGE)}function oe(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function se(t){t===0?G(e.CULL_FACE):(W(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function ce(t){t!==A&&(P&&e.lineWidth(t),A=t)}function le(t,n,r){t?(W(e.POLYGON_OFFSET_FILL),(j!==n||M!==r)&&(j=n,M=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):G(e.POLYGON_OFFSET_FILL)}function ue(t){t?W(e.SCISSOR_TEST):G(e.SCISSOR_TEST)}function de(t){t===void 0&&(t=e.TEXTURE0+N-1),L!==t&&(e.activeTexture(t),L=t)}function fe(t,n,r){r===void 0&&(r=L===null?e.TEXTURE0+N-1:L);let i=R[r];i===void 0&&(i={type:void 0,texture:void 0},R[r]=i),(i.type!==t||i.texture!==n)&&(L!==r&&(e.activeTexture(r),L=r),e.bindTexture(t,n||U[t]),i.type=t,i.texture=n)}function pe(){let t=R[L];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function me(){try{e.compressedTexImage2D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function he(){try{e.compressedTexImage3D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function ge(){try{e.texSubImage2D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function _e(){try{e.texSubImage3D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function ve(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function ye(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function be(){try{e.texStorage2D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function xe(){try{e.texStorage3D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function Ce(){try{e.texImage2D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function we(){try{e.texImage3D(...arguments)}catch(e){Me(`WebGLState:`,e)}}function Te(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ee(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function De(t){B.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),B.copy(t))}function Y(t){V.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),V.copy(t))}function Oe(t,n){let r=l.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function ke(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},L=null,R={},f={},p=/* @__PURE__ */ new WeakMap,m=[],h=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new J(0,0,0),E=0,D=!1,O=null,k=null,A=null,j=null,M=null,B.set(0,0,e.canvas.width,e.canvas.height),V.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:W,disable:G,bindFramebuffer:K,drawBuffers:q,useProgram:te,setBlending:ie,setMaterial:ae,setFlipSided:oe,setCullFace:se,setLineWidth:ce,setPolygonOffset:le,setScissorTest:ue,activeTexture:de,bindTexture:fe,unbindTexture:pe,compressedTexImage2D:me,compressedTexImage3D:he,texImage2D:Ce,texImage3D:we,pixelStorei:Ee,getParameter:Te,updateUBOMapping:Oe,uniformBlockBinding:ke,texStorage2D:be,texStorage3D:xe,texSubImage2D:ge,texSubImage3D:_e,compressedTexSubImage2D:ve,compressedTexSubImage3D:ye,scissor:De,viewport:Y,reset:Ae}}function Wr(e,t,n,r,i,a,s){let l=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new O,f=/* @__PURE__ */ new WeakMap,p=/* @__PURE__ */ new Set,m,h=/* @__PURE__ */ new WeakMap,g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):oe(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=_(n,a));let o=t?_(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Pe(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Pe(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Pe(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;a&&(l=t.get(`EXT_texture_norm16`),l||Pe(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),i===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),i===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),i===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?c:Te.getTransfer(o);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),i===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Pe(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),k(t),t.isVideoTexture&&f.delete(t),t.isHTMLTexture&&p.delete(t)}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),M(t)}function k(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],s.memory.textures--}function M(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(i[t])}r.remove(t)}let N=0;function P(){N=0}function F(){return N}function I(e){N=e}function L(){let e=N;return e>=i.maxTextures&&Pe(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),N+=1,e}function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function z(t,i){let a=r.get(t);if(t.isVideoTexture&&Se(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Pe(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Pe(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ie(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function B(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function V(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function H(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let U={[ae]:e.REPEAT,[A]:e.CLAMP_TO_EDGE,[_e]:e.MIRRORED_REPEAT},W={[Y]:e.NEAREST,[G]:e.NEAREST_MIPMAP_NEAREST,[ue]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[b]:e.LINEAR_MIPMAP_NEAREST,[me]:e.LINEAR_MIPMAP_LINEAR},K={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function q(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Pe(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,U[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,U[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,U[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,W[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,W[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,K[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,E));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=R(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ne(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ne(n.start,r.width,4),c=ne(t.start,r.width,4);n.start<=i+1&&a===c&&ne(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ie(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Te.getPrimaries(Te.workingColorSpace),r=o.colorSpace===``?null:Te.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=we(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),m=C(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);q(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,b=d.__version===void 0||l===!0,S=u.dataReady,E=T(o,t);if(o.isDepthTexture)m=w(o.format===ee,o.type),b&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(g.length>0){_&&b&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,f,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,f,h.data);o.generateMipmaps=!1}else _?(b&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),S&&re(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(S){if(o.layerUpdates.size>0){let t=Ce(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Pe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,f,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,f,h.data)}else{_&&b&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,f,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,f,h.data):r===null?Pe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),S){if(o.layerUpdates.size>0){let i=Ce(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)_?(b&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(b){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&b){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,h):n.texImage2D(e.TEXTURE_2D,t,m,r,f,h);o.generateMipmaps=!1}else if(_){if(b){let r=Ee(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,f,t);y(o)&&x(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=te(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Te.getPrimaries(Te.workingColorSpace),r=o.colorSpace===``?null:Te.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),b=C(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,w=u.__version===void 0||c===!0,E=l.dataReady,D=T(o,h);q(e.TEXTURE_CUBE_MAP,o);let O;if(f){S&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,b,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?S?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,g,_,i.data):g===null?Pe(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,S&&w){O.length>0&&D++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,b,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;S?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,i.width,i.height,0,g,_,i.data)}}else{S?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];S?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,g,_,i.image[t])}}}y(o)&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,s,c,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(c,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,h.__webglTexture,0,be(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function J(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),u=C(o.internalFormat,s,c,o.normalized,o.colorSpace);xe(n)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,o){let s=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);if(c.__renderTarget=i,c.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),s){if(c.__webglInit===void 0&&(c.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,E)),c.__webglTexture===void 0){c.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),q(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else z(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=s?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),J(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),J(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)}function pe(t){let i=t.texture,o=r.get(t),c=r.get(i);t.addEventListener(`dispose`,D);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&xe(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),c=C(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),J(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),q(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)&&x(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],s=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),q(c,a),ce(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&x(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),q(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)&&x(r),n.unbindTexture()}t.depthBuffer&&de(t)}function he(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}}let ge=[],ve=[];function ye(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),u===!0&&(ge.length=0,ve.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ge.push(c),ve.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ve)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&u){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e){let t=s.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Te.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Pe(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Me(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.getTextureUnits=F,this.setTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=H,this.rebindTextures=fe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=xe,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Gr(e,t){function n(n,r=``){let i,a=Te.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Kr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ve(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new a({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new U(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qr=class extends re{constructor(e,t){super();let n=this,r=null,a=1,o=null,c=`local-floor`,u=1,d=null,p=null,m=null,_=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new Kr,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],k=new O,A=null,j=new V;j.viewport=new g;let M=new V;M.viewport=new g;let N=[j,M],P=new Be,F=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new f,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new f,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new f,E[e]=t),t.getHandSpace()};function z(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,d||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function B(){r.removeEventListener(`select`,z),r.removeEventListener(`selectstart`,z),r.removeEventListener(`selectend`,z),r.removeEventListener(`squeeze`,z),r.removeEventListener(`squeezestart`,z),r.removeEventListener(`squeezeend`,z),r.removeEventListener(`end`,B),r.removeEventListener(`inputsourceschange`,H);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}F=null,R=null,x.reset();for(let e in S)delete S[e];e.setRenderTarget(w),v=null,_=null,m=null,r=null,T=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&Pe(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,n.isPresenting===!0&&Pe(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(e){d=e},this.getBaseLayer=function(){return _===null?v:_},this.getBinding=function(){return m===null&&b&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,z),r.addEventListener(`selectstart`,z),r.addEventListener(`selectend`,z),r.addEventListener(`squeeze`,z),r.addEventListener(`squeezestart`,z),r.addEventListener(`squeezeend`,z),r.addEventListener(`end`,B),r.addEventListener(`inputsourceschange`,H),C.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(k),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,c=null;C.depth&&(c=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?ee:i,o=C.stencil?s:ge);let l={colorFormat:t.RGBA8,depthFormat:c,scaleFactor:a};m=this.getBinding(),_=m.createProjectionLayer(l),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new L(_.textureWidth,_.textureHeight,{format:q,type:I,depthTexture:new h(_.textureWidth,_.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new L(v.framebufferWidth,v.framebufferHeight,{format:q,type:I,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),d=null,o=await r.requestReferenceSpace(c),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}let U=new l,W=new l;function G(e,t,n){U.setFromMatrixPosition(t.matrixWorld),W.setFromMatrixPosition(n.matrixWorld);let r=U.distanceTo(W),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function K(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||R!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,R=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;K(P,i);for(let e=0;e<a.length;e++)K(a[e],i);a.length===2?G(P,j,M):P.projectionMatrix.copy(j.projectionMatrix),te(e,P,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=be*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(_!==null||v!==null)return u},this.setFoveation=function(e){u=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(e){return S[e]};let ne=null;function re(t,i){if(p=i.getViewerPose(d||o),y=i,p!==null){let t=p.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=m.getViewSubImage(_,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=N[n];o===void 0&&(o=new V,o.layers.enable(n),o.viewport=new g,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){m=n.getBinding();let e=m.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),m=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new ve,S[n]=e);let t=m.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,d||o)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}let ie=new qe;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}};const Jr=/*@__PURE__*/ new H,Yr=/*@__PURE__*/ new v;Yr.set(-1,0,0,0,1,0,0,0,1);function Xr(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,fe(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Jr.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Yr),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Zr(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return Me(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Pe(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):Pe(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}const Qr=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $r=null;function ei(){return $r===null&&($r=new k(Qr,16,16,ce,C),$r.name=`DFG_LUT`,$r.minFilter=o,$r.magFilter=o,$r.wrapS=A,$r.wrapT=A,$r.generateMipmaps=!1,$r.needsUpdate=!0),$r}var ti=class{constructor(e={}){let{canvas:r=t(),context:i=null,depth:a=!0,stencil:o=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:_=!1,outputBufferType:v=I}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=i.getContextAttributes().alpha}else y=c;let b=v,S=/* @__PURE__ */ new Set([Re,Ne,je]),w=/* @__PURE__ */ new Set([I,ge,x,s,n,he]),T=/* @__PURE__ */ new Uint32Array(4),E=/* @__PURE__ */ new Int32Array(4),D=new l,O=null,k=null,A=[],j=[],M=null;this.domElement=r,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,R=null,ee=null,z=null;this._outputColorSpace=te;let B=0,V=0,U=null,W=-1,G=null,K=new g,q=new g,re=null,ie=new J(0),ae=0,oe=r.width,se=r.height,ce=1,le=null,ue=null,de=new g(0,0,oe,se),fe=new g(0,0,oe,se),pe=!1,_e=new Ve,ve=!1,ye=!1,be=new H,xe=new l,Se=new g,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function De(){return U===null?ce:1}let Y=i;function Oe(e,t){return r.getContext(e,t)}try{let e={alpha:!0,depth:a,stencil:o,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r185`),r.addEventListener(`webglcontextlost`,ut,!1),r.addEventListener(`webglcontextrestored`,dt,!1),r.addEventListener(`webglcontextcreationerror`,ft,!1),Y===null){let t=`webgl2`;if(Y=Oe(t,e),Y===null)throw Oe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw Me(`WebGLRenderer: `+e.message),e}let ke,Ae,X,Fe,Ie,Le,ze,Be,He,Ue,We,Ge,Ke,Z,Q,Ye,Xe,Ze,Qe,it,at,ot,st;function ct(){ke=new Ct(Y),ke.init(),at=new Gr(Y,ke),Ae=new nt(Y,ke,e,at),X=new Ur(Y,ke),Ae.reversedDepthBuffer&&_&&X.buffers.depth.setReversed(!0),R=Y.createFramebuffer(),ee=Y.createFramebuffer(),z=Y.createFramebuffer(),Fe=new Et(Y),Ie=new Tr,Le=new Wr(Y,ke,X,Ie,Ae,at,Fe),ze=new St(N),Be=new Je(Y),ot=new et(Y,Be),He=new wt(Y,Be,Fe,ot),Ue=new Ot(Y,He,Be,ot,Fe),Ze=new Dt(Y,Ae,Le),Q=new rt(Ie),We=new wr(N,ze,ke,Ae,ot,Q),Ge=new Xr(N,Ie),Ke=new kr,Z=new Ir(ke),Xe=new $e(N,ze,X,Ue,y,d),Ye=new Hr(N,Ue,Ae),st=new Zr(Y,Fe,Ae,X),Qe=new tt(Y,ke,Fe),it=new Tt(Y,ke,Fe),Fe.programs=We.programs,N.capabilities=Ae,N.extensions=ke,N.properties=Ie,N.renderLists=Ke,N.shadowMap=Ye,N.state=X,N.info=Fe}ct(),b!==1009&&(M=new At(b,r.width,r.height,u,a,o));let lt=new qr(N,Y);this.xr=lt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,t,n=!0){lt.isPresenting?Pe(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=t,r.width=Math.floor(e*ce),r.height=Math.floor(t*ce),n===!0&&(r.style.width=e+`px`,r.style.height=t+`px`),M!==null&&M.setSize(r.width,r.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,t,n){oe=e,se=t,ce=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(b===1009)Me(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Pe(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(K)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),X.viewport(K.copy(de).multiplyScalar(ce).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),X.scissor(q.copy(fe).multiplyScalar(ce).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){X.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(U!==null){let t=U.texture.format;e=S.has(t)}if(e){let e=U.texture.type,t=w.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,Y.clearBufferuiv(Y.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,Y.clearBufferiv(Y.COLOR,0,E))}else r|=Y.COLOR_BUFFER_BIT}t&&(r|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&Y.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,ut,!1),r.removeEventListener(`webglcontextrestored`,dt,!1),r.removeEventListener(`webglcontextcreationerror`,ft,!1),Xe.dispose(),Ke.dispose(),Z.dispose(),Ie.dispose(),ze.dispose(),Ue.dispose(),ot.dispose(),st.dispose(),We.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),Ee(`WebGLRenderer: Context Lost.`),P=!0}function dt(){Ee(`WebGLRenderer: Context Restored.`),P=!1;let e=Fe.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;ct(),Fe.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function ft(e){Me(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),Ie.remove(e)}function ht(e){let t=Ie.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=zt(e,t,n,r,i);X.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Be.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(X.setLineWidth(r.wireframeLinewidth*De()),g.setMode(Y.LINES)):g.setMode(Y.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),X.setLineWidth(e*De()),i.isLineSegments?g.setMode(Y.LINES):i.isLineLoop?g.setMode(Y.LINE_LOOP):g.setMode(Y.LINE_STRIP)}else i.isPoints?g.setMode(Y.POINTS):i.isSprite&&g.setMode(Y.TRIANGLES);if(i.isBatchedMesh){if(ke.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=Ie.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(Y,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ft(e,t,n),e.side=0,e.needsUpdate=!0,Ft(e,t,n),e.side=2):Ft(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),k=Z.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights();let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];gt(a,n,e),r.add(a)}else gt(t,n,e),r.add(t)}}),k=j.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){Ie.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ke.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new qe;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Me(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=M!==null&&(U===null||n)&&M.begin(N,U);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,U),k=Z.get(e,j.length),k.init(t),k.state.textureUnits=Le.getTextureUnits(),j.push(k),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),_e.setFromProjectionMatrix(be,m,t.reversedDepth),ye=this.localClippingEnabled,ve=Q.init(this.clippingPlanes,ye),O=Ke.get(e,A.length),O.init(),A.push(O),lt.enabled===!0&&lt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&kt(e,t,-1/0,N.sortObjects)}kt(e,t,0,N.sortObjects),O.finish(),N.sortObjects===!0&&O.sort(le,ue,t.reversedDepth),we=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,we&&Xe.addToRenderList(O,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ve===!0&&Q.beginShadows();let i=k.state.shadowsArray;if(Ye.render(i,e,t),ve===!0&&Q.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Mt(n,r,e,a)}we&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];jt(O,e,n,n.viewport)}}else r.length>0&&Mt(n,r,e,t),we&&Xe.render(e),jt(O,e,t)}U!==null&&V===0&&(Le.updateMultisampleRenderTarget(U),Le.updateRenderTargetMipmap(U)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ot.resetDefaultState(),W=-1,G=null,j.pop(),j.length>0?(k=j[j.length-1],Le.setTextureUnits(k.state.textureUnits),ve===!0&&Q.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function kt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)k.pushLightProbeGrid(e);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||_e.intersectsSprite(e)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let t=Ue.update(e),i=e.material;i.visible&&O.push(e,t,i,n,Se.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||_e.intersectsObject(e))){let t=Ue.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Se.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&O.push(e,t,s,n,Se.z,o)}}else i.visible&&O.push(e,t,i,n,Se.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)kt(i[e],t,n,r)}function jt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),ve===!0&&Q.setGlobalState(N.clippingPlanes,n),r&&X.viewport(K.copy(r)),i.length>0&&Nt(i,t,n),a.length>0&&Nt(a,t,n),o.length>0&&Nt(o,t,n),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function Mt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ke.has(`EXT_color_buffer_half_float`)||ke.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new L(1,1,{generateMipmaps:!0,type:e?C:I,minFilter:me,samples:Math.max(4,Ae.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let i=k.state.transmissionRenderTarget[r.id],a=r.viewport||K;i.setSize(a.z*N.transmissionResolutionScale,a.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(i),N.getClearColor(ie),ae=N.getClearAlpha(),ae<1&&N.setClearColor(16777215,.5),N.clear(),we&&Xe.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),ve===!0&&Q.setGlobalState(N.clippingPlanes,r),Nt(e,n,r),Le.updateMultisampleRenderTarget(i),Le.updateRenderTargetMipmap(i),ke.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Pt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Le.updateMultisampleRenderTarget(i),Le.updateRenderTargetMipmap(i))}N.setRenderTarget(s,c,l),N.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),N.toneMapping=u}function Nt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Pt(o,t,n,s,l,c)}}function Pt(e,t,n,r,i,a){e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ft(e,t,n){t.isScene!==!0&&(t=Ce);let r=Ie.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=/* @__PURE__ */ new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Lt(e,s),d}else s.uniforms=We.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Q.uniform),Lt(e,s),r.needsLights=Vt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=k.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function It(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rn.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Lt(e,t){let n=Ie.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Rt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function zt(e,t,n,r,i){t.isScene!==!0&&(t=Ce),Le.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=U===null?N.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Te.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ie.get(r),y=k.state.lights;if(ve===!0&&(ye===!0||e!==G)){let t=e===G&&r.id===W;Q.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Q.numPlanes||v.numIntersection!==Q.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=k.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Ft(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(X.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==W&&(W=r.id,C=!0),v.needsLights){let e=Rt(k.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||G!==e){X.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(Y,`projectionMatrix`,e.projectionMatrix),T.setValue(Y,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(Y,xe.setFromMatrixPosition(e.matrixWorld)),Ae.logarithmicDepthBuffer&&T.setValue(Y,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(Y,`isOrthographic`,e.isOrthographicCamera===!0),G!==e&&(G=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(Y,`directionalShadowMap`,y.state.directionalShadowMap,Le),y.state.spotShadowMap.length>0&&T.setValue(Y,`spotShadowMap`,y.state.spotShadowMap,Le),y.state.pointShadowMap.length>0&&T.setValue(Y,`pointShadowMap`,y.state.pointShadowMap,Le)),i.isSkinnedMesh){T.setOptional(Y,i,`bindMatrix`),T.setOptional(Y,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(Y,`boneTexture`,e.boneTexture,Le))}i.isBatchedMesh&&(T.setOptional(Y,i,`batchingTexture`),T.setValue(Y,`batchingTexture`,i._matricesTexture,Le),T.setOptional(Y,i,`batchingIdTexture`),T.setValue(Y,`batchingIdTexture`,i._indirectTexture,Le),T.setOptional(Y,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(Y,`batchingColorTexture`,i._colorsTexture,Le));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&Ze.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(Y,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=ei()),C){if(T.setValue(Y,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Bt(E,w),a&&r.fog===!0&&Ge.refreshFogUniforms(E,a),Ge.refreshMaterialUniforms(E,r,ce,se,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Rn.upload(Y,It(v),E,Le)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Rn.upload(Y,It(v),E,Le),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(Y,`center`,i.center),T.setValue(Y,`modelViewMatrix`,i.modelViewMatrix),T.setValue(Y,`normalMatrix`,i.normalMatrix),T.setValue(Y,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,x),st.bind(n,x)}}return x}function Bt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(e,t,n){let r=Ie.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ie.get(e.texture).__webglTexture=t,Ie.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ie.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){U=e,B=t,V=n;let r=null,i=!1,a=!1;if(e){let o=Ie.get(e);if(o.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(Y.FRAMEBUFFER,o.__webglFramebuffer),K.copy(e.viewport),q.copy(e.scissor),re=e.scissorTest,X.viewport(K),X.scissor(q),X.setScissorTest(re),W=-1;return}if(o.__webglFramebuffer===void 0)Le.setupRenderTarget(e);else if(o.__hasExternalTextures)Le.rebindTextures(e,Ie.get(e.texture).__webglTexture,Ie.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ie.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Le.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ie.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Le.useMultisampledRTT(e)===!1?Ie.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,K.copy(e.viewport),q.copy(e.scissor),re=e.scissorTest}else K.copy(de).multiplyScalar(ce).floor(),q.copy(fe).multiplyScalar(ce).floor(),re=pe;if(n!==0&&(r=R),X.bindFramebuffer(Y.FRAMEBUFFER,r)&&X.drawBuffers(e,r),X.viewport(K),X.scissor(q),X.setScissorTest(re),i){let r=Ie.get(e.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ie.get(e.textures[t]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ie.get(e.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,t.__webglTexture,n)}W=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ie.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){X.bindFramebuffer(Y.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+s),!Ae.textureFormatReadable(c)){Me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ae.textureTypeReadable(l)){Me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&Y.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=U===null?null:Ie.get(U).__webglFramebuffer;X.bindFramebuffer(Y.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ie.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){X.bindFramebuffer(Y.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+s),!Ae.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ae.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,d),Y.bufferData(Y.PIXEL_PACK_BUFFER,a.byteLength,Y.STREAM_READ),Y.readPixels(t,n,r,i,at.convert(l),at.convert(u),0);let f=U===null?null:Ie.get(U).__webglFramebuffer;X.bindFramebuffer(Y.FRAMEBUFFER,f);let p=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await ne(Y,p,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,d),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,a),Y.deleteBuffer(d),Y.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Le.setTexture2D(e,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,n,0,0,o,s,i,a),X.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Le.setTexture3D(t,0),v=Y.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Le.setTexture2DArray(t,0),v=Y.TEXTURE_2D_ARRAY):(Le.setTexture2D(t,0),v=Y.TEXTURE_2D),X.activeTexture(Y.TEXTURE0),X.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,t.flipY),X.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),X.pixelStorei(Y.UNPACK_ALIGNMENT,t.unpackAlignment);let y=X.getParameter(Y.UNPACK_ROW_LENGTH),b=X.getParameter(Y.UNPACK_IMAGE_HEIGHT),x=X.getParameter(Y.UNPACK_SKIP_PIXELS),S=X.getParameter(Y.UNPACK_SKIP_ROWS),C=X.getParameter(Y.UNPACK_SKIP_IMAGES);X.pixelStorei(Y.UNPACK_ROW_LENGTH,h.width),X.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,h.height),X.pixelStorei(Y.UNPACK_SKIP_PIXELS,l),X.pixelStorei(Y.UNPACK_SKIP_ROWS,u),X.pixelStorei(Y.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ie.get(e),r=Ie.get(t),h=Ie.get(n.__renderTarget),g=Ie.get(r.__renderTarget);X.bindFramebuffer(Y.READ_FRAMEBUFFER,h.__webglFramebuffer),X.bindFramebuffer(Y.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ie.get(e).__webglTexture,i,d+n),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ie.get(t).__webglTexture,a,m+n)),Y.blitFramebuffer(l,u,o,s,f,p,o,s,Y.DEPTH_BUFFER_BIT,Y.NEAREST);X.bindFramebuffer(Y.READ_FRAMEBUFFER,null),X.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ie.has(e)){let n=Ie.get(e),r=Ie.get(t);X.bindFramebuffer(Y.READ_FRAMEBUFFER,ee),X.bindFramebuffer(Y.DRAW_FRAMEBUFFER,z);for(let e=0;e<c;e++)w?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,n.__webglTexture,i),T?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,r.__webglTexture,a),i===0?T?Y.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):Y.copyTexSubImage2D(v,a,f,p,l,u,o,s):Y.blitFramebuffer(l,u,o,s,f,p,o,s,Y.COLOR_BUFFER_BIT,Y.NEAREST);X.bindFramebuffer(Y.READ_FRAMEBUFFER,null),X.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?Y.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?Y.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):Y.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):Y.texSubImage2D(Y.TEXTURE_2D,a,f,p,o,s,g,_,h);X.pixelStorei(Y.UNPACK_ROW_LENGTH,y),X.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,b),X.pixelStorei(Y.UNPACK_SKIP_PIXELS,x),X.pixelStorei(Y.UNPACK_SKIP_ROWS,S),X.pixelStorei(Y.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&Y.generateMipmap(v),X.unbindTexture()},this.initRenderTarget=function(e){Ie.get(e).__webglFramebuffer===void 0&&Le.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Le.setTextureCube(e,0):e.isData3DTexture?Le.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Le.setTexture2DArray(e,0):Le.setTexture2D(e,0),X.unbindTexture()},this.resetState=function(){B=0,V=0,U=null,X.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return m}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(e),t.unpackColorSpace=Te._getUnpackColorSpace()}};const ni=52428.8,ri=Object.freeze([.247,.685]),ii=Object.freeze([.48,-.41]),ai=Object.freeze([-152,-271,44]);function*oi(e,t){if(!(e instanceof Uint8Array)||!Number.isInteger(t)||t<8||e.length!==t*t*4)throw RangeError(`Expected an RGBA8 weather map`);for(let n=0;n<t;n++){n&3||(yield);let r=n*t,i=(n+t-1)%t*t,a=(n+1)%t*t,o=(n+t-2)%t*t,s=(n+2)%t*t;for(let n=0;n<t;n++){let c=(n+t-1)%t,l=(n+1)%t,u=6*e[4*(r+n)]+4*(e[4*(r+c)]+e[4*(r+l)])+4*(e[4*(i+n)]+e[4*(a+n)])+2*(e[4*(i+c)]+e[4*(a+l)]+e[4*(i+l)]+e[4*(a+c)])+e[4*(o+c)]+e[4*(s+l)];e[4*(r+n)+3]=u+16>>5}}return e}function si(e,t,n,r){let i=e.width,a=e.data,o=((t+ii[0]*n)/ni+ri[0])*i-.5,s=((r+ii[1]*n)/ni+ri[1])*i-.5,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=c-i*Math.floor(c/i),p=l-i*Math.floor(l/i),m=4*f+3,h=f===i-1?3:m+4,g=4*i*p,_=p===i-1?0:g+4*i;return((a[g+m]*(1-u)+a[g+h]*u)*(1-d)+(a[_+m]*(1-u)+a[_+h]*u)*d)/255}function ci(e,t,n,r,i,a){return si(e,t+r.x+ai[0]-i*23,307+r.y+ai[1],n+r.z+ai[2]-a*23)}const li=.348;function ui(e){let t=Math.min(1,Math.max(0,(e-li)/.263));return t*t*(3-2*t)}const di=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},fi=(e,t,n)=>{let r=e=>e-n*Math.floor((e+n*.5)/n),i=(e,t)=>di(r(e),r(t)),a=Math.floor(e),o=Math.floor(t),s=e-a,c=t-o;return s=s*s*(3-2*s),c=c*c*(3-2*c),(i(a,o)*(1-s)+i(a+1,o)*s)*(1-c)+(i(a,o+1)*(1-s)+i(a+1,o+1)*s)*c};let pi;function mi(e){return pi??=e??We(hi())}function*hi(){if(pi)return pi;let e=/* @__PURE__ */ new Uint8Array(1048576);for(let t=0;t<512;t++)for(let n=0;n<512;n++){n===0&&(yield);let r=(n+.5)*32-8192,i=(t+.5)*32-8192,a=(t*512+n)*4;e[a]=Math.round(255*(fi(r*77/16384,i*77/16384,77)*.7+fi(r*158/16384+21,i*158/16384+21,158)*.3))}yield*oi(e,512);for(let t=0;t<512;t++){t&3||(yield);for(let n=0;n<512;n++){let r=(t*512+n)*4,i=e[(t*512+(n+1&511))*4]-e[(t*512+(n+511&511))*4],a=e[((t+1&511)*512+n)*4]-e[((t+511&511)*512+n)*4];e[r+1]=Math.min(255,Math.max(0,128+i)),e[r+2]=Math.min(255,Math.max(0,128+a))}}return pi??={width:512,height:512,data:e}}const gi=e=>1050*e,_i=e=>Math.max(9500,1550*e+1800*(e-1)),vi=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),yi=(e,t)=>vi(e)&&e>0&&Number.isFinite(Math.fround(t/e));function bi(e){if(e===void 0)return null;let{x:t,z:n,width:r,depth:i}=e??{};if(!vi(t)||!vi(n)||!yi(r,2)||!yi(i,2))throw RangeError(`Expected cloudscape x, z and positive width and depth`);return Object.freeze({x:t,z:n,across:2/r,along:2/i})}function xi(e,t){if(e==null)return null;if(typeof e!=`object`||Array.isArray(e))throw TypeError(`Expected a cloudscape`);let{bearing:n=0,spacing:r=320,verticalScale:i=1,development:a=.35,streets:o=.3,shelf:s=0,cirrus:c=.25,ripples:l=0,stratus:u=0,green:d=0}=e;if(!yi(r,320))throw RangeError(`Expected positive cloud spacing in metres`);if(!Number.isFinite(i)||i<1||i>5)throw RangeError(`Expected a cloudscape verticalScale from 1 to 5`);let{middleHeight:f=gi(i),cirrusHeight:p=_i(i)}=e;if(!vi(f)||!vi(p)||f<=785*i||p<=f||p>2e4)throw RangeError(`Expected the middle layer above the bank and cirrus above it up to 20000 m`);let m=[a,o,s,c,l,u,d];if(!Number.isFinite(n)||m.some(e=>!Number.isFinite(e)||e<0||e>1))throw RangeError(`Invalid cloudscape direction or layer weight`);let h=n%360*Math.PI/180;return Object.freeze({originX:t.x,originZ:t.z,axisX:Math.cos(h),axisZ:Math.sin(h),spacing:r,verticalScale:i,middleHeight:f,cirrusHeight:p,development:a,streets:o,shelf:s,cirrus:c,ripples:l,stratus:u,green:d,shower:bi(e.shower),opening:bi(e.opening)})}function Si(e,t,n){let r=e.cloudscape,i=r.shower,a=t+(e.flow.x-r.originX)-i.x-e.windX*23,o=n+(e.flow.z-r.originZ)-i.z-e.windZ*23,s=(a*r.axisX+o*r.axisZ)*i.across,c=(a*r.axisZ-o*r.axisX)*i.along,l=Math.max(0,Math.min(1,(1-s*s-c*c)/.84));return l*l*(3-2*l)}function Ci({season:e,hour:t,day:n,weather:r},i){let a=Math.imul(i+1,73244475)^Math.imul(n+23,668265261)^Math.imul(e+1,295559667);a=Math.imul(a^a>>>16,2146121005),a=Math.imul(a^a>>>15,2221713035);let o=((a^a>>>16)>>>0)/4294967296;if(r===`storm`||r===`rain`||r===`snow`)return`cloudy`;if(r===`fog`)return t>=7&&t<=14?`clear`:`cloudy`;let s=t<8.5||t>21?[.19,.25,.49,.32][e]??.22:0;if(o<s)return`fog`;if(r!==`cloudy`)return`cloudy`;let c=[.36,.51,.49,.46][e]??.4,l=(o-s)/(1-s);return l<c?e===3?`snow`:e===0&&l<.11?`storm`:`rain`:l>.86?`clear`:`fair`}const $=Object.freeze({radius:6360,top:100,rayleigh:[.007875,.013558,.0331],ozone:[.001728,.001881,85e-6],g:.67,scatteringAlbedo:.9}),{radius:wi,top:Ti,rayleigh:Ei,ozone:Di}=$,Oi=wi+Ti;function ki({turbidity:e=3,groundAlbedo:t=.2}={}){if(!Number.isFinite(e)||e<1||e>10)throw RangeError(`Expected turbidity from 1 to 10`);if(!Number.isFinite(t)||t<0||t>1)throw RangeError(`Expected groundAlbedo from 0 to 1`);let n=.04608*e-.04586;return{turbidity:e,groundAlbedo:t,extinction:[.63,.55,.44].map(e=>n*e**-1.3/1.2)}}const Ai=ki();function ji(e){let t=$.g;return(1-t*t)/(4*Math.PI*(1+t*t-2*t*e)**1.5)}const Mi=e=>e*e,Ni=e=>Math.max(0,1-Math.abs(e-25)/15);function Pi(e,t){let n=Oi*Oi-e*e,r=e*t;return Math.sqrt(r*r+n)-r}function Fi(e,t,n){return Math.sqrt(e*e+n*(n+2*e*t))-wi}function Ii(e){return Math.sqrt(1-Mi(wi/e))}function Li(e,t,n=64,r=[0,0,0],i=0,a=Ai){let o=a.rayleigh??Ei,s=a.ozone??Di,c=wi+e;if(t<-Ii(c)){for(let e=0;e<o.length;e++)r[i+e]=0;return r}let l=Pi(c,t),u=Math.max(0,-t*c),d=0,f=0,p=0;for(let e=-1;e<=1;e+=2){let r=e<0?u:l-u;if(r<=0)continue;let i=Math.ceil(n*r/l);for(let n=0;n<i;n++){let a=r*(2*n+1)/(i*i),o=Fi(c,t,u+e*(r*Mi(n/i)+a*.5));d+=Math.exp(-o/8)*a,f+=Math.exp(-o/1.2)*a,p+=Ni(o)*a}}for(let e=0;e<o.length;e++)r[i+e]=Math.exp(-d*o[e]-f*a.extinction[e]-p*s[e]);return r}const Ri=Object.freeze({beam:[256,64],bounce:[32,32]}),{radius:zi,top:Bi,rayleigh:Vi,ozone:Hi,scatteringAlbedo:Ui}=$,Wi=Math.sqrt(Bi*(2*zi+Bi)),Gi=e=>Math.max(0,Math.min(1,e));function Ki(e,t,n){let r=Math.exp(-e/8),i=Math.exp(-e/1.2),a=Ni(e);for(let e=0;e<3;e++){let o=i*n.extinction[e];t[e]=r*Vi[e]+o*Ui,t[e+3]=r*Vi[e]+o+a*Hi[e]}return t}const qi=e=>-Math.sqrt(e*(2*zi+e))/(zi+e);function Ji(e,t){let n=(zi+e)*t;return Math.sqrt(n*n+(Bi-e)*(2*zi+Bi+e))-n}function Yi(e,t){let n=(zi+e)*t,r=n*n-e*(2*zi+e);return t<0&&r>=0?e*(2*zi+e)/(-n+Math.sqrt(r)):-1}function*Xi(e){let[t,n]=Ri.beam,r=new Float32Array(4*t*n);for(let i=0,a=0;i<n;i++){let o=i/(n-1)*Wi,s=Math.sqrt(zi*zi+o*o)-zi,c=Bi-s,l=o+Wi;for(let n=0;n<t;n++,a+=4){n&31||(yield);let i=c+n/(t-1)*(l-c),o=i<=1e-6?1:((Bi-s)*(2*zi+Bi+s)-i*i)/(2*(zi+s)*i);s>=Bi?r[a]=r[a+1]=r[a+2]=1:Li(s,Math.max(qi(s)+1e-12,Math.min(1,o)),48,r,a,e),r[a+3]=1}}return r}function Zi(e,t,n,r){let[i,a]=Ri.beam,o=qi(t),s=Gi((n-o+.0046)/.0092);if(s<=0)return r[0]=r[1]=r[2]=0,r;let c=Math.sqrt(t*(2*zi+t)),l=Bi-t,u=Gi((Ji(t,Math.max(n,o))-l)/(c+Wi-l))*(i-1),d=Gi(c/Wi)*(a-1),f=Math.min(i-2,Math.floor(u)),p=Math.min(a-2,Math.floor(d)),m=u-f,h=d-p,g=4*(f+i*p),_=s*s*(3-2*s);for(let t=0;t<3;t++){let n=e[g+t]*(1-m)+e[g+4+t]*m,a=e[g+4*i+t]*(1-m)+e[g+4*i+4+t]*m;r[t]=_*(n*(1-h)+a*h)}return r}const Qi=[.0694318442,.3300094782,.6699905218,.9305681558],$i=[.1739274226,.3260725774,.3260725774,.1739274226],ea=Array.from({length:4},(e,t)=>Math.cos(Math.PI*(t+.5)/4));function ta(e,t,n,r,i){let a=Yi(e,t),o=a>0?a:Ji(e,t),s=/* @__PURE__ */ new Float64Array(6),c=[1,1,1],l=[];for(let a=0;a<24;a++){let u=o*(2*a+1)/576,d=o*(a/24)**2+u*.5,f=Math.sqrt((zi+e)**2+d*d+2*(zi+e)*d*t),p=Math.max(0,f-zi);Ki(p,s,r);let m=[0,0,0];for(let e=0;e<3;e++){let t=-Math.expm1(-s[e+3]*u),r=c[e]*s[e]*t/s[e+3];i[e]+=n*r,m[e]=n*r/(4*Math.PI*ea.length),c[e]*=1-t}l.push({height:p,t:d,r:f,source:m})}let u=c.map(e=>e*n*r.groundAlbedo/(Math.PI*ea.length));return{mu:t,flat:Math.sqrt(1-t*t),samples:l,hit:a,ground:u}}function*na(e,t){let[n,r]=Ri.bounce,i=new Float32Array(4*n*r),a=[0,0,0],o=[0,0,0],s=[0,0,0];for(let c=0,l=0;c<r;c++){let u=.001+(Bi-.002)*(c/(r-1))**2,d=qi(u),f=zi+u,p=[];o.fill(0);for(let e of[-1,1])for(let n=0;n<Qi.length;n++){let r=d+(e-d)*Qi[n],i=.5*Math.abs(e-d)*$i[n];p.push(ta(u,r,i,t,o))}for(let t=0;t<n;t++,l+=4){let r=2*t/(n-1)-1,c=r*Math.abs(r),u=Math.sqrt(Math.max(0,1-c*c));a.fill(0);for(let t of p){yield;for(let n of ea){let r=t.mu*c+t.flat*u*n;for(let n of t.samples){Zi(e,n.height,(f*c+n.t*r)/n.r,s);for(let e=0;e<3;e++)a[e]+=n.source[e]*s[e]}if(t.hit>0){let n=(f*c+t.hit*r)/zi;if(n<=0)continue;Zi(e,0,n,s);for(let e=0;e<3;e++)a[e]+=t.ground[e]*s[e]*n}}}for(let e=0;e<3;e++)i[l+e]=a[e]/(1-o[e]);i[l+3]=1}}return i}function ra(e,t,n,r){let[i,a]=Ri.bounce,o=Gi(.5+.5*Math.sign(n)*Math.sqrt(Math.abs(n)))*(i-1),s=Math.sqrt(Gi(t/Bi))*(a-1),c=Math.min(i-2,Math.floor(o)),l=Math.min(a-2,Math.floor(s)),u=o-c,d=s-l,f=4*(c+i*l);for(let t=0;t<3;t++)r[t]=(e[f+t]*(1-u)+e[f+4+t]*u)*(1-d)+(e[f+4*i+t]*(1-u)+e[f+4*i+4+t]*u)*d;return r}function*ia(e){let t=ki(e),n=yield*Xi(t);return{beam:n,bounce:yield*na(n,t),turbidity:t.turbidity,groundAlbedo:t.groundAlbedo}}function aa(e,t){let n=.5*(t+Math.sqrt(t*t+.0036)),r=Gi((.08715574-t)/.12205524);return 7.5*Math.min(16,(.75/n)**.48)*(1+3*r*r*(3-2*r))}const{radius:oa,top:sa,rayleigh:ca,ozone:la,scatteringAlbedo:ua}=$,da=e=>e*e,fa=e=>Math.max(0,Math.min(1,e)),pa=/* @__PURE__ */ new WeakMap;function ma(e,t,n=Ai){let r=pa.get(n);if(!r){r=/* @__PURE__ */ new Float32Array(82);for(let e=0;e<41;e++){let[t,i,a]=Li(.42,da(e/40),96,[0,0,0],0,n);r[e*2]=i/t,r[e*2+1]=a/t}pa.set(n,r)}let i=Math.sqrt(fa(t))*40,a=Math.min(39,Math.floor(i)),o=a*2,s=i-a;return e.r=1,e.g=r[o]*(1-s)+r[o+2]*s,e.b=r[o+1]*(1-s)+r[o+3]*s,e}function ha(e,t,n){let r=[],i=oa*e,a=Math.sqrt(i*i+sa*(2*oa+sa))-i,o=[1,1,1];for(let e=0;e<t;e++){let s=a*(2*e+1)/(t*t),c=a*da(e/t)+s*.5,l=Math.sqrt(oa*oa+c*(c+2*i)),u=l-oa,d=Math.exp(-u/8),f=Math.exp(-u/1.2),p=Ni(u),m=[];for(let e=0;e<3;e++){let t=d*ca[e],r=f*n.extinction[e],i=t+r+p*la[e],a=-Math.expm1(-s*i),c=o[e]*a/i;m.push(t*c,r*ua*c),o[e]*=1-a}r.push({height:u,t:c,ratio:1/l,source:m})}return r}function ga(e,t,n,r,i,a,o,s,c){let l=3*(1+n*n)/(16*Math.PI),u=ji(n);o.fill(0);for(let d of e){let e=(oa*t+d.t*n)*d.ratio,f=d.source;a?Li(d.height,e,128,s,0,r):Zi(i.beam,d.height,e,s),i&&ra(i.bounce,d.height,e,c);for(let e=0;e<3;e++){let t=f[2*e],n=f[2*e+1];o[e]+=s[e]*(t*l+n*u)+c[e]*(t+n)}}return o}const _a=(e,t,n)=>e*t+Math.sqrt(Math.max(0,(1-e*e)*(1-t*t)))*n,va=Object.freeze({view:40,sun:45,back:16,below:12,range:.5}),ya=e=>e*Math.abs(e)/(e*e+da(1-Math.abs(e)));function ba(e){let t=Math.sqrt(fa(Math.abs(e)));return Math.sign(e)*t/(t+Math.sqrt(fa(1-Math.abs(e))))}function*xa(e){let t=yield*ia(e),n=ki(t),{view:r,sun:i,back:a,below:o,range:s}=va,c=new Uint8Array(r*i*a*4),l=[0,0,0],u=[0,0,0],d=[0,0,0];for(let e=0;e<r;e++){let f=ya(e/(r-1)),p=ha(f,40,n);for(let m=0;m<i;m++){yield;let h=ya((m-o)/(i-o-1));for(let o=0;o<a;o++){let g=1-2*da(o/(a-1)),_=4*(e+r*(m+i*o));ga(p,h,_a(f,h,g),n,t,!1,l,u,d);for(let e=0;e<3;e++)c[_+e]=Math.round(255*Math.cbrt(fa(l[e]/s)));c[_+3]=255}}}return c}function Sa(e,t,n,r,i=[0,0,0]){let{view:a,sun:o,back:s,below:c,range:l}=va,u=(a-1)*ba(fa(t)),d=Math.max(0,Math.min(o-1,c+(o-c-1)*ba(n))),f=(s-1)*Math.sqrt(fa(.5-.5*r)),p=Math.min(a-2,Math.floor(u)),m=Math.min(o-2,Math.floor(d)),h=Math.min(s-2,Math.floor(f)),g=u-p,_=d-m,v=f-h,y=4*(p+a*(m+o*h)),b=4*a,x=b*o;for(let t=0;t<3;t++){let n=y+t,r=n+x,a=((1-g)*e[n]+g*e[n+4])*(1-_)+((1-g)*e[n+b]+g*e[n+b+4])*_,o=((1-g)*e[r]+g*e[r+4])*(1-_)+((1-g)*e[r+b]+g*e[r+b+4])*_;i[t]=l*(((1-v)*a+v*o)/255)**3}return i}const Ca=Math.PI/180,wa=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function Ta(e,t=225,n=39,r=0,i={}){let a=23.44*Ca*Math.sin(2*Math.PI*(t-81)/365),o=n*Ca,s=(e-12)*Math.PI/12,c=r*Ca,l=-Math.cos(a)*Math.sin(s),u=Math.sin(a)*Math.cos(o)-Math.cos(a)*Math.sin(o)*Math.cos(s);return i.x=Math.cos(c)*l+Math.sin(c)*u,i.z=Math.sin(c)*l-Math.cos(c)*u,i.y=Math.sin(a)*Math.sin(o)+Math.cos(a)*Math.cos(o)*Math.cos(s),i}function Ea(e,t,n){let r=Ta(e.hour,e.day,t,n,e.sun);Ta(e.hour+11.47,e.day+172,t,n,e.moon);let i=1-wa(-.19,.051,r.y),a=(1-wa(.055,.52,r.y))*wa(-.175,.017,r.y),o=wa(-.053,.104,r.y),s=wa(-.01,.22,e.moon.y)*i,c=wa(.52,.98,e.clouds);e.night=i,e.sunset=a,e.daylight=o,e.moonlight=s,ma(e.tint,r.y);let l=1-(1-c*.63)*(1-e.fog)*(1-.59*e.rain)*(1-.42*e.snow),u=1-.46*e.rain-.23*e.storm+.23*e.snow,d=(1-i)*u,f=d*(.6-.15*c),{horizon:p}=e;if(p.r=.009+d*(.232+.331*a)*(1-l)+f*l*.934,p.g=.015+d*(.356+.001*a)*(1-l)+f*l,p.b=.037+d*(.631-.247*a)*(1-l)+f*l*1.091,e.sunlight=o*(1-.82*c)*(1-.88*e.rain)*(1-.77*e.snow)*(1-.92*e.fog),e.ambient=.065+.51*(1-i)*(.82+.18*o)*u,e.cloudscape&&!e.passage){let t=e.cloudscape.shelf*wa(.28,.74,e.clouds),n=1-(1-(1-.85*t)*(.33+.67*wa(-.04,.23,r.y)))*(1-i);p.r*=n,p.g*=n,p.b*=n,e.ambient*=n;let a=e.cloudscape.stratus*Math.min(1,e.clouds/.15);e.sunlight*=wa(-.029,.146,r.y)*Math.exp(-2.36*a),e.ambient+=.082*a*o*(1-t)}}const Da=e=>Math.min(1,Math.max(0,e)),Oa=.116,ka=(e,t)=>e<0?0:Math.exp(-e/t);function Aa(e,t,n,r){let i=e>=-.116&&e<2.4&&t>0;if(r.age=i?e:2.4,r.leader=r.returnStroke=r.impact=r.afterglow=r.bolt=r.charge=0,!i)return r;let a=(n&1)==1,o=Da((e+Oa)/Oa);if(r.leader=o*(.91+.09*o),e<0)return r.bolt=t*(.008+.041*o)*o,r.charge=t*.066*o*o,r;let s=e-(a?.143:.154),c=e-(a?.379:.307),l=ka(e,.052)*1.41+ka(s,.042)*(a?1.06:.86)+ka(c,.064)*(a?.73:.32),u=ka(e,.269)+.42*ka(s,.19)+.53*ka(c,.31);return r.returnStroke=Da(l)*t,r.bolt=t*Da(l+.117*u)*Da((.96-e)*4),r.impact=t*Da(1.38*ka(e,.081)+.84*ka(s,.068)+(a?.67:.29)*ka(c,.108)),r.afterglow=t*Da((1-Math.exp(-e*39))*.82*ka(e,.47)+.19*ka(s,.31)+.17*ka(c,.41))*Da((2.4-e)*1.8),r.charge=Da(.71*r.returnStroke+.66*r.afterglow+.12*r.impact),r}function ja(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Ma(e,t){let n=0,r=1/0,i=!1,a={},o={};function s(t,i){let a=ja(e+11*n+7);r=t+(i?1.8+a*2.7:7+a*14),o.time=1/0}function c(t,i){if(o.time===r)return;let a=e+11*n,s=2*Math.PI*ja(a+1),c=420+1590*ja(a+2);o.x=(i?.x??0)+c*Math.sin(s),o.z=(i?.z??0)-c*Math.cos(s),o.y=385+ja(a+3)*197,o.strength=t.storm*(.62+.38*ja(a+4)),o.time=r,o.id=t.flash.id+1}function l(l,u){let d=l.flash;if(l.storm<.15){l.charge=0,d.strength=0,i=!1,r=1/0,l.strike=null;return}i||=(s(l.time,!0),!0);let f=!1;for(;r<=l.time;)c(l,u),Object.assign(d,o),n++,s(r,!1),f=!0;let p=l.time>=r-Oa;p&&c(l,u);let m=p?o:d,h=l.time-m.time;if(h<2.4&&m.strength>0){l.strike=Aa(h,m.strength,m.id-1,a),a.source=m,a.id=m.id;let t=2*Math.PI*ja(e+11*m.id+5);a.cloudX=m.x+m.y*.36*Math.sin(t),a.cloudZ=m.z+m.y*.36*Math.cos(t),l.charge=p?0:a.charge}else l.charge=0,l.strike=null;f&&l.time-d.time<1.8&&t&&t({...d})}return l.reset=()=>{i=!1,r=1/0},l}function Na(e,t,n){e?(t.set(e.axisX,e.axisZ,e.originX,e.originZ),n.set(e.phase,e.weight,e.twist,e.scale)):(t.set(0,0,0,0),n.set(0,0,0,0))}const Pa=1500;function Fa(e,t){let n=e^Math.imul(t+1,2654435761);return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}function Ia(e,t){return Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)}function La(e,t,n,r,i,a,o){if(n-t<2)return;let s=t+n>>1,c=e[t],l=e[n],u=(s-t)/(n-t)+.19*(o()-.5);e[s]={x:c.x+(l.x-c.x)*u+(o()-.5)*r,y:Math.max(a,c.y+(l.y-c.y)*u+(o()-.5)*r*i),z:c.z+(l.z-c.z)*u+(o()-.5)*r},La(e,t,s,r*.505,i,a,o),La(e,s,n,r*.505,i,a,o)}function Ra(e,t=1,n=0){if(![e?.x,e?.y,e?.z,n].every(Number.isFinite)||!Number.isInteger(t))throw TypeError(`Expected finite strike and ground coordinates and an integer seed`);let{x:r,y:i,z:a,id:o=0,cloudX:s=r,cloudZ:c=a}=e;if(!Number.isFinite(s)||!Number.isFinite(c))throw TypeError(`Expected finite cloud coordinates`);if(n>=i)throw RangeError(`The ground must be below the source`);let l=i-n,u=Fa(t,o),d=[],f=[[],[],[]];function p(e,t,i,o,p,m,h){let g=[e];g[i]=t;let _=Ia(e,t);if(La(g,0,i,_*(o?.32:.38),o?.48:.29,n,u),!o){let e=e=>{let t=(e.y-n)/l;return[e.x-r-(s-r)*t,e.z-a-(c-a)*t]},t=1e-5;for(let n of g)t=Math.max(t,Math.hypot(...e(n)));let o=l*(.123+.066*u())/t;for(let t=1;t<i;t++){let[n,r]=e(g[t]);g[t].x+=n*(o-1),g[t].z+=r*(o-1)}}let v=[0];for(let e=1;e<=i;e++)v.push(v[e-1]+Ia(g[e-1],g[e]));let y=v.map(e=>m+(h-m)*e/v[i]);y[i]=h;for(let e=0;e<i&&d.length<1500;e++){let t=o?Math.exp(-((e/i)**2)*2.35):1;d.push({a:g[e],b:g[e+1],level:o,power:p*t,t0:y[e],t1:y[e+1]})}let b={points:g,times:y,power:p,span:_,heading:Math.atan2(t.z-e.z,t.x-e.x)};return f[o]?.push(b),b}let m=p({x:s,y:i,z:c},{x:r,y:n,z:a},168+Math.floor(u()*54),0,1,0,1);function h(e,t,r,i,a,o,s){let c=Math.round(t*(e.points.length-1)),d=e.points[c],f=e.times[c],m={x:d.x+a*Math.cos(i),z:d.z+a*Math.sin(i),y:Math.max(n+.04*(d.y-n),d.y-o)},h=Ia(d,m)/l,g=f+(1-f)*Math.min(.94,h*(.88+.67*u()));p(d,m,Math.min(122,Math.ceil(3+h*(136+49*u()))),r,s,f,g)}let g=s===r&&c===a?2*Math.PI*u():m.heading,_=u()<.5?1:-1;for(let e=0;e<4;e++){let t=.082+.145*e+.103*u();h(m,t,1,g+(e%2==0?0:Math.PI)+_*(u()-.5)*1.48,l*(e<2?.36+.32*u():.115+.21*u()),l*(1-t)*(e===0?.12+.18*u():.29+.48*u()),.77+.23*u())}for(let e=0;e<9;e++){let e=.096+.84*u();h(m,e,1,u()*2*Math.PI,l*(.028+.128*u()),l*(1-e)*(.064+.186*u()),.36+.44*u())}for(let e=2;e<=3;e++)for(let t of f[e-1]){let n=Math.floor(t.span/l*(e===2?5:3.3)+u());for(let r=0;r<n&&d.length<1500;r++){let n=t.heading+(u()<.5?-1:1)*(.46+u()*1.14);h(t,.1+u()*.64,e,n,t.span*(.068+.26*u()),t.span*(.08+.28*u()),t.power*(.5+.32*u()))}}return d}const za=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Ba=(e,t)=>e-t*Math.floor(e/t),Va=(e,t,n)=>e+(t-e)*n,Ha=(e,t)=>-Math.expm1(-e/t),Ua=[`clouds`,`speed`,`rain`,`fog`,`snow`,`storm`];function Wa(...e){return Object.freeze(Object.fromEntries(Ua.map((t,n)=>[t,e[n]])))}const Ga=Object.freeze({clear:Wa(.06,2.1,0,0,0,0),fair:Wa(.42,4.6,0,0,0,0),cloudy:Wa(.77,5.1,0,.03,0,0),fog:Wa(.6,1.3,0,.89,0,0),drizzle:Wa(.74,3.8,.22,.16,0,0),rain:Wa(.92,7.3,.79,.15,0,0),storm:Wa(.98,13.2,1,.1,0,1),snow:Wa(.86,2.6,0,.21,.9,0)});function Ka(e){if(typeof e==`string`){if(!Object.hasOwn(Ga,e))throw RangeError(`Unknown weather preset: `+e);return Ga[e]}if(!e||typeof e!=`object`)throw TypeError(`Expected a preset or weather controls`);let t={};for(let n of Object.keys(e)){if(!Ua.includes(n))throw RangeError(`Unknown weather control: `+n);if(!Number.isFinite(e[n]))throw TypeError(`Expected a finite `+n);t[n]=za(e[n],0,n===`speed`?45:1)}return t}function qa(e,t,n,r,i){return Va(t,n,Ha(e,n>t?r:i))}function Ja({preset:e=`fair`,hour:t=17+40/60,day:n=225,latitude:r=39,north:i=0,season:a=0,direction:o=249,seed:s=0,timeScale:c=1,forecastEvery:l=0,localRain:u=!1,transition:d=3,flashes:f=!0,onLightning:p,stormFront:m=null,rainbow:h=0,cloudscape:g=null,ambientCover:_}={}){if(![t,n,r,i,a,o,s,c,l,d,h].every(Number.isFinite)||Math.abs(r)>90||!Number.isInteger(a)||a<0||a>3||h<0||h>1||d<0||c<0||l<0||l>0&&l<1)throw RangeError(`Invalid climate or time settings`);let v=u?mi():null,y={...Ga.fair,...Ka(e)},b=typeof e==`string`?e:`custom`,x=0,S=o*Math.PI/180,C=Ma(s|0,p),w=e=>(e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)/2147483648),T=w(s|0)*12672,E=w(Math.imul(s|0,587))*12672,D={...y,time:0,hour:Ba(t,24),day:1+Ba(n-1,365),season:a,rainbow:h,flow:{x:T,y:0,z:E},airTravel:0,windX:0,windZ:0,wind:0,sun:{},moon:{},horizon:{},tint:{},passage:null,strike:null,front:y.rain,charge:0,flash:{id:0,x:0,y:0,z:0,time:-2,strength:0},wetness:y.rain,leafWater:y.rain,fabric:y.rain,snowCover:y.snow};if(_!==void 0){if(!Number.isFinite(_)||_<0||_>1)throw RangeError(`Expected ambientCover from 0 to 1`);D.ambientCover=_}g!=null&&(D.cloudscape=xi(g,D.flow));function O(){D.wind=za(D.speed/7.5,0,2),D.windX=.45*D.speed*Math.sin(S),D.windZ=-.45*D.speed*Math.cos(S)}let k=null,A=0,j=-1,M=!1,N={},P={},F={x:0,z:0};function I(e,t){e.clouds=t.clouds,e.speed=t.speed,e.front=t.front,e.fog=t.fog,e.snow=t.snow,e.storm=t.storm}function L(e){if(e!==null&&(typeof e?.sample!=`function`||!Number.isFinite(e.duration)||e.duration<=0||!Array.isArray(e.events)))throw TypeError(`Expected a storm front or null`);return!e&&!k?D:(k&&I(D,P),k=e,A=D.time,j=-1,M=!1,D.passage=D.strike=null,D.charge=0,D.flash.strength=0,C.reset(),e&&(I(P,D),N.travel=N.coveredTime=0),U(0,F))}function R(e,t,n){I(P,D);let r=N.travel,i=N.coveredTime,a=D.passage=k.sample(D.time+e-A,t?.x,t?.z,N),o=a.weight,s=a.travel-r,c=e>0?n*za((a.coveredTime-i)/e):0;if(D.airTravel+=(s-c)*.306,D.flow.x-=1.531*(s*a.axisX-c*Math.sin(S)),D.flow.z-=1.531*(s*a.axisZ+c*Math.cos(S)),D.flow.y=-.038*D.airTravel,D.speed=Va(D.speed,a.speed,o),D.wind=za(D.speed/7.5,0,2),D.windX=Va(D.windX,a.windX,o),D.windZ=Va(D.windZ,a.windZ,o),D.front=Va(D.front,a.band,o),D.rain=Va(D.rain,a.rain,o),D.storm=Va(D.storm,a.storm,o),D.snow*=1-o,D.clouds=Va(D.clouds,a.clouds,o),D.fog=Va(D.fog,a.fog,o),!f)a.bolt=a.charge=a.leader=a.returnStroke=a.impact=a.afterglow=0,a.source=null,D.strike=null;else{if(D.charge=a.charge,a.event>j){j=a.event;let e=k.events[a.event];Object.assign(D.flash,e,{time:A+e.time,id:D.flash.id+1}),M=!0}a.id=D.flash.id+ +(a.age<0),D.strike=a.source?a:null}}function ee(e,t){k&&I(D,P);let n=d===0?1:Ha(e,d),r=d===0?1:Ha(e,d*1.35),i=e*y.speed+d*(D.speed-y.speed)*n;D.speed=Va(D.speed,y.speed,n),D.airTravel+=i*.306,D.flow.x-=Math.sin(S)*i*1.531,D.flow.y=-.038*D.airTravel,D.flow.z+=Math.cos(S)*i*1.531,O(),D.front=Va(D.front,y.rain,r),D.snow=Va(D.snow,y.snow,r),D.storm=Va(D.storm,y.storm,r),D.clouds=Va(D.clouds,y.clouds,n),D.fog=Va(D.fog,y.fog,n),D.rain=D.front*B(t),k&&R(e,t,i);let a=1.28-.82*D.clouds;D.wetness=qa(e,D.wetness,D.rain,4.4,39/a),D.fabric=qa(e,D.fabric,D.rain,3.3,25/a),D.leafWater=qa(e,D.leafWater,D.rain,1.45,12/a),D.snowCover=qa(e,D.snowCover,D.snow,42,110/(a+D.rain*2.7)),D.time+=e;let o=D.hour+e*c/3600;D.day=1+Ba(D.day-1+Math.floor(o/24),365),D.hour=Ba(o,24),!k&&f&&C(D,t)}function z(e,t){let n=D.time+e;for(;k&&D.time<n;){let e=A+k.duration,r=Math.min(e,n,D.time+.1);ee(r-D.time,t),D.time=r,r>=e-1e-9&&(k=null,D.passage=D.strike=null,D.charge=0,D.flash.strength=0,D.cloudscape?.shower&&(D.rain=D.front*B(t)))}(e===0||D.time<n)&&ee(n-D.time,t)}function B(e){return D.cloudscape?.shower&&!k?Si(D,e?.x??0,e?.z??0):v&&D.front>0?ui(ci(v,e?.x??0,e?.z??0,D.flow,D.windX,D.windZ)):1}function V(e,{immediate:t=!1}={}){let n=Ka(e);return Object.keys(n).length?(k&&L(null),H(e,n,t)):D}function H(e,t,n){return Object.assign(y,t),b=typeof e==`string`?e:`custom`,n&&(Object.assign(D,t),`rain`in t&&(D.front=t.rain),O(),(v||D.cloudscape?.shower)&&(D.rain=D.front*B(F)),f&&D.storm<.15&&C(D),Ea(D,r,i)),D}function U(e,t){if(!Number.isFinite(e)||e<0||e>86400)throw RangeError(`dt must be 0 to 86400 seconds`);if(t&&(!Number.isFinite(t.x)||!Number.isFinite(t.z)))throw TypeError(`Expected observer.x and observer.z`);F.x=t?.x??0,F.z=t?.z??0;let n=D.time+e;for(;l>0&&(x+1)*l<=n;){z((x+1)*l-D.time,t);let e=Ci({season:a,hour:D.hour,day:D.day,weather:b},++x+(s|0));H(e,Ka(e),!1)}return z(n-D.time,t),Ea(D,r,i),M&&(M=!1,k&&p&&D.time-D.flash.time<1.6&&p({...D.flash})),D}function W(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite hour`);return D.hour=Ba(e,24),Ea(D,r,i),D}function G(e){if(!Number.isFinite(e))throw TypeError(`Expected a finite bearing`);S=Ba(e,360)*Math.PI/180,k||v||D.cloudscape?.shower?U(0,F):O()}return m===null?U(0):L(m),(v||D.cloudscape?.shower)&&(D.wetness=D.leafWater=D.fabric=D.rain),{state:D,set:V,setHour:W,setDirection:G,setStormFront:L,update:U,get stormFront(){return k},get preset(){return b}}}const Ya=e=>Math.min(1,Math.max(0,e)),Xa=3378;function Za(){let e=/* @__PURE__ */ new Uint8Array(36864);for(let t=0;t<9216;t++){let n=(t%96+.5)*2/96-1,r=(Math.floor(t/96)+.5)*2/96-1,i=n*n+r*r;e.fill(255,4*t,4*t+3),e[4*t+3]=Math.round(255*Math.exp(-5.3*i)*Ya(2.5*(1-i)))}let t=new k(e,96,96);return t.minFilter=t.magFilter=o,t.needsUpdate=!0,t}function Qa({scene:e,seed:t=1,groundAt:n,maxWidth:i=3.9}={}){if(!e?.isObject3D)throw TypeError(`Supply a Three.js scene or group`);if(!Number.isInteger(t))throw TypeError(`The lightning seed must be an integer`);if(!(i>0&&Number.isFinite(i)))throw RangeError(`Expected a positive maxWidth in metres`);if(n!==void 0&&typeof n!=`function`)throw TypeError(`Expected groundAt(x, z)`);let a=new pe,o=new R,s=Za(),c=new j({map:s,vertexColors:!0,transparent:!0,blending:2,side:2,forceSinglePass:!0,depthTest:!0,depthWrite:!1,toneMapped:!1,fog:!1}),u=new W(o,c);a.name=`AllWeatherJS lightning`,u.name=`Lightning channel and ground contact`,a.visible=!1,u.renderOrder=2,u.raycast=()=>{},a.add(u),e.add(a);let d=new r(new Float32Array(Xa*12),3),f=new r(new Float32Array(Xa*12),3).setUsage(N),p=new r(new Float32Array(Xa*8),2),m=new Uint16Array(Xa*6);for(let e=0;e<Xa;e++){let t=4*e;m.set([t,t+1,t+2,t+2,t+1,t+3],6*e)}o.setAttribute(`position`,d),o.setAttribute(`color`,f),o.setAttribute(`uv`,p),o.setIndex(new r(m,1)),o.setDrawRange(0,0),o.boundingSphere=new D;let h=new H,g=new l,_=new l,v=new l,y=new l,b=new l,x=new l,S=new l,C=new l(0,1,0),w=new l(1,0,0),T=new Float32Array(Pa),E=new Float32Array(Pa),O=[],k=[],A=0,M=-1,P=!1,F,I,L,ee,z,B,V;function U(e,t,n,r,i){b.copy(e).addScaledVector(y,t*n).applyMatrix4(h);let a=4*A+t*.5+.5+2*r;d.setXYZ(a,b.x,b.y,b.z),p.setXY(a,t*.5+.5,i)}function G(e,t=!1){U(g,-1,e,0,t?0:.5),U(g,1,e,0,t?0:.5),U(_,-1,e,1,t?1:.5),U(_,1,e,1,t?1:.5),A++}function K(e){e.clearUpdateRanges(),e.addUpdateRange(0,A*4*e.itemSize),e.needsUpdate=!0}function q(r,a,s,c,l){let u=n?.(a.x,a.z),f=Number.isFinite(u)?u:0;M=s,F=a.x,I=a.y,L=a.z,ee=c,z=l,B=V=void 0,k=I>f?Ra({x:F,y:I,z:L,id:s,cloudX:c,cloudZ:l},t,f):[],e.updateWorldMatrix(!0,!1),h.copy(e.matrixWorld).invert(),r.getWorldPosition(x),S.set(F,f,L).sub(x);let m=Math.min(i,Math.max(.64,S.length()*.00212));A=0;for(let e=0;e<k.length;e++){let t=k[e];g.copy(t.a),_.copy(t.b),v.subVectors(_,g);let n=v.length();v.normalize(),S.subVectors(g,x),y.crossVectors(v,S),y.lengthSq()<1e-10&&y.crossVectors(v,Math.abs(v.y)>.9?w:C),y.normalize();let r=m*(t.level===0?1.53:.59+t.power*.43);g.addScaledVector(v,-r*.4),_.addScaledVector(v,r*.4),G(r);let i=r*(t.level===0?7.3:5.1);v.crossVectors(S,y).normalize(),g.addScaledVector(v,-i*.83),_.addScaledVector(v,i*.83),G(i,!0),E[e]=n/(n+i*.59);let a=Ya(((I-t.a.y)/Math.min(102,(I-f)*.26)-.46)/.54);T[e]=a*a*t.power*(t.level===0?1:t.level===1?.416:t.level===2?.234:.113)}O.length=0;let D=m*53;for(let e=0;e<k.length&&!k[e].level;e+=4){let t=e;for(;t<e+4-1&&k[t+1]?.level===0;)t++;let n=k[e],r=k[t];g.copy(n.a),_.copy(r.b),S.subVectors(g,x).normalize(),y.crossVectors(C,S).normalize(),y.lengthSq()<1e-10&&y.copy(w),v.crossVectors(S,y).normalize();let i=g.distanceTo(_)/D;O.push({t:n.t0,weight:i*T[e]}),g.lerp(_,.5),_.copy(g).addScaledVector(v,D),g.addScaledVector(v,-D),G(D,!0)}S.set(F,f,L).sub(x),y.crossVectors(C,S).normalize(),y.lengthSq()<1e-10&&y.copy(w),g.set(F,f-11,L),_.set(F,f+18,L),G(18,!0),g.y=f-27,_.y=f+37,G(62,!0),g.set(ee,I-124,z),_.set(ee,I+43,z),G(104,!0),o.setDrawRange(0,A*6);let j=o.boundingSphere;j.center.set(F,(I+f)*.5,L).applyMatrix4(h);let N=0;for(let e=0;e<A*4;e++)N=Math.max(N,b.fromBufferAttribute(d,e).distanceToSquared(j.center));j.radius=Math.sqrt(N)+.01,K(d),K(p)}function te(e,t,n,r,i){for(let a=4*e;a<4*e+4;a++)f.setXYZ(a,t*n,t*r,t*i)}function ne(e,t){let n=e?.age??.045;if(n===B&&t===V)return;B=n,V=t;let r=e?.leader??1,i=e?.returnStroke??t,a=e?.impact??t,o=.102+.898*Math.exp(-Math.max(0,n)*8.6);for(let e=0;e<k.length;e++){let a=k[e],s=a.level!==0,c=Ya((r-a.t0)/Math.max(.003,a.t1-a.t0)),l=n<0?0:Ya((n+.001-(1-a.t0)*.014)*295),u=s?o:1,d=n<0?t*(s?2.36:4.7):.023*(1-l),f=T[e]*c*(d+u*l*(1.17*t+6.85*i));te(e*2,f,.837,.893,1),te(e*2+1,f*E[e]*(s?.15:.188),.306,.448,1)}for(let e=0;e<O.length;e++){let r=O[e],a=Ya((n+.001-(1-r.t)*.014)*295);te(k.length*2+e,r.weight*a*(i*.58+t*.115),.29,.38,1)}te(A-3,a*14,1,.922,.824),te(A-2,a*1.95,.49,.59,1),te(A-1,i*.51,.44,.55,1),K(f)}function re(e,t){if(P)return;let n=t?.strike,r=n?.source??t?.flash,i=n?.id??r?.id,o=n?.bolt??t?.passage?.bolt??0;if(!(o>1e-4)||!Number.isFinite(o)||!Number.isInteger(i)||!Number.isFinite(r?.x)||!Number.isFinite(r?.y)||!Number.isFinite(r?.z)){a.visible=!1;return}let s=n?.cloudX??r.x,c=n?.cloudZ??r.z;!Number.isFinite(s)||!Number.isFinite(c)?a.visible=!1:((i!==M||F!==r.x||I!==r.y||L!==r.z||ee!==s||z!==c)&&q(e,r,i,s,c),k.length?(ne(n,Ya(o)),a.visible=!0):a.visible=!1)}function ie(){P||(P=!0,a.visible=!1,a.removeFromParent(),a.clear(),o.dispose(),s.dispose(),c.dispose(),k=[],O.length=0)}return{group:a,update:re,dispose:ie,get visible(){return a.visible},get eventId(){return M}}}const $a=/* @__PURE__ */ new WeakMap;function eo(e){$a.set(e[0].data,e)}async function to(e,t){$a.has(e)||eo(await Ge(ro({data:e,width:t,height:t,depth:t})))}function no(e){return We(ro(e))}function*ro(e){let t=[e],{width:n,data:r}=e,i=r?.length/n**3;if(!Number.isInteger(n)||n<1||e.height!==n||e.depth!==n||!(r instanceof Uint8Array)||i!==2&&i!==4)throw TypeError(`Expected a cubic RG8 or RGBA8 noise field`);for(;n>1;){let e=Math.floor(n/2),a=i*n,o=n*a,s=new Uint8Array(i*e**3),c=0;for(let t=0;t<e;t++)for(let l=0;l<e;l++)for(let u=0;u<e;u++){u===0&&!(l&7)&&(yield);for(let e=0;e<i;e++){if(n===3){let t=0;for(let n=e;n<r.length;n+=i)t+=r[n];s[c++]=Math.round(t/27);continue}let d=2*(o*t+a*l+u*i)+e,f=d+o,p=r[d]+r[d+i]+r[d+a]+r[d+a+i]+r[f]+r[f+i]+r[f+a]+r[f+a+i];s[c++]=p+4>>3}}t.push({data:s,width:e,height:e,depth:e}),n=e,r=s}return t}function io(e,t){if(!e.generateMipmaps)return;e.mipmaps=($a.get(e.image.data)??no(e.image)).slice(),e.generateMipmaps=!1,e.unpackAlignment=1;let n=e.onUpdate;e.onUpdate=function(e){t(e.mipmaps),n&&n.call(this,e)}}function ao(e,t){io(t,t=>{let n=e.getContext();for(let e=1;e<t.length;e++){let{width:r,data:i}=t[e];n.texSubImage3D(n.TEXTURE_3D,e,0,0,0,r,r,r,i.length===4*r**3?n.RGBA:n.RG,n.UNSIGNED_BYTE,i)}})}function oo(e,t){io(t,n=>{let{backend:r}=e,{texture:i}=r.get(t);for(let e=1;e<n.length;e++){let{width:t,data:a}=n[e];r.device.queue.writeTexture({texture:i,mipLevel:e},a,{bytesPerRow:a.length/(t*t),rowsPerImage:t},[t,t,t])}})}function*so(e,t){function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}let r=e+2,i=r*r,a=r*i,o=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),l=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let t=1;t<=e;t++)for(let a=1;a<=e;a++)for(let f=1;f<=e;f++){let e=f+a*r+t*i;f===1&&(a&7)==1&&(yield),o[e]=.08+.84*n(),s[e]=.08+.84*n(),c[e]=.08+.84*n();let p=n()*Math.PI*2,m=n()*2-1,h=Math.sqrt(1-m*m);l[e]=Math.cos(p)*h,u[e]=Math.sin(p)*h,d[e]=m}let f=t=>t===0?e:t>e?1:t;for(let e=0;e<r;e++)for(let t=0;t<r;t++)for(let n=0;n<r;n++){n===0&&!(t&7)&&(yield);let a=n+t*r+e*i,p=f(n)+f(t)*r+f(e)*i;o[a]=o[p],s[a]=s[p],c[a]=c[p],l[a]=l[p],u[a]=u[p],d[a]=d[p]}function p(t,n,a){t*=e,n*=e,a*=e;let l=Math.floor(t),u=Math.floor(n),d=Math.floor(a);t-=l,n-=u,a-=d;let f=l+1+(u+1)*r+(d+1)*i,p=2;for(let e=-1;e<=1;e++)for(let l=-1;l<=1;l++){let u=f+e*i+l*r;for(let r=-1;r<=1;r++){let i=u+r,d=r+o[i]-t,f=l+s[i]-n,m=e+c[i]-a;p=Math.min(p,d*d+f*f+m*m)}}return 1-Math.sqrt(p)}let m=e=>e*e*e*(e*(e*6-15)+10);function h(t,n,a){t*=e,n*=e,a*=e;let o=Math.floor(t),s=Math.floor(n),c=Math.floor(a);t-=o,n-=s,a-=c;let f=o+1+(s+1)*r+(c+1)*i,p=m(t),h=m(n),g=m(a),_=0;for(let e=0;e<2;e++)for(let o=0;o<2;o++){let s=f+e*i+o*r,c=(o?h:1-h)*(e?g:1-g),m=t*l[s]+(n-o)*u[s]+(a-e)*d[s],v=(t-1)*l[s+1]+(n-o)*u[s+1]+(a-e)*d[s+1];_+=c*(m+(v-m)*p)}return _}return{cells:p,waves:h}}function*co(e=96){let t=yield*so(21,621),n=yield*so(11,1701),r=yield*so(5,1982),i=new Uint8Array(e**3*2),a=e=>Math.max(0,Math.min(255,Math.round(e*255))),o=0;for(let s=0;s<e;s++)for(let c=0;c<e;c++)for(let l=0;l<e;l++){l===0&&!(c&1)&&(yield);let u=(l+.5)/e,d=(c+.5)/e,f=(s+.5)/e,p=r.waves(u,d,f),m=n.waves(u,d,f),h=.59*r.cells(u,d,f)+.29*n.cells(u,d,f)+.12*t.cells(u,d,f);i[o++]=a(.48+1.3*(h-.5)+.19*m),i[o++]=a(.5+.83*p+.3*m+.15*t.waves(u,d,f))}return i}function*lo(e,t=!0){let{turbidity:n,groundAlbedo:r}=ki(e);return{daylight:yield*xa(e),coverage:t?yield*hi():null,turbidity:n,groundAlbedo:r}}function*uo(){return yield*ro({data:yield*co(),width:96,height:96,depth:96})}function fo({daylight:e,noise:t}){if(!(e instanceof Uint8Array)||e.length!==4*va.view*va.sun*va.back||!(t instanceof Uint8Array)||t.length!==2*96**3)throw TypeError(`Expected RGBA8 daylight and RG8 volume data from prepareSky()`)}function po({beam:e,bounce:t}){let n=([e,t])=>4*e*t;if(!(e instanceof Float32Array)||e.length!==n(Ri.beam)||!(t instanceof Float32Array)||t.length!==n(Ri.bounce))throw TypeError(`Expected atmosphere:true or the tables from prepareAtmosphere()`)}function mo(e){let t;return({worker:n=!0,...r}={})=>{let{turbidity:i,groundAlbedo:a}=ki(r),o=n&&typeof Worker<`u`;if(t&&t.turbidity===i&&t.groundAlbedo===a&&t.useWorker===o)return t.task;let s=e({turbidity:i,groundAlbedo:a},o);return t={turbidity:i,groundAlbedo:a,useWorker:o,task:s},s.catch(()=>{t?.task===s&&(t=null)}),s}}const ho=mo((e,t)=>{let n=()=>ia(e);return t?Ke(()=>new Worker(new URL(
/* @vite-ignore */
``+new URL(`atmosphere-worker-B_lyy159.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),n,e):Ge(n())});let go,_o=!1;const vo=mo(async(e,t)=>{let n=!_o,r=()=>lo(e,n),{coverage:i,...a}=t?await Ke(()=>new Worker(new URL(
/* @vite-ignore */
``+new URL(`bake-worker-BKB3B5yg.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`air`}),r,{...e,withCoverage:n}):await Ge(r());return i&&(mi(i),_o=!0),a}),yo=mo(async(e,t)=>{let n=vo({...e,worker:t});go??=(t?Ke(()=>new Worker(new URL(
/* @vite-ignore */
``+new URL(`bake-worker-BKB3B5yg.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`grain`}),uo):Ge(uo())).catch(e=>{throw go=null,e});let[r,i]=await Promise.all([n,go]);return eo(i),{...r,noise:i[0].data}});async function bo(e,t){fo(e);let n=ki(e);return e.turbidity===void 0||e.groundAlbedo===void 0||n.turbidity!==t.turbidity||n.groundAlbedo!==t.groundAlbedo?e={...await vo(t),noise:e.noise}:_o||=(await Ge(hi()),!0),await to(e.noise,96),e}function*xo(e,t){let n=128/e,r=/* @__PURE__ */ new Float32Array(2097152);function i(){return t=Math.imul(t,1103515245)+12345>>>0,t/4294967296}for(let t=0;t<e;t++)for(let a=0;a<e;a++)for(let o=0;o<e;o++){(n>8||!(o&7))&&(yield);let e=(o+.13+.74*i())*n,s=(a+.13+.74*i())*n,c=(t+.13+.74*i())*n,l=(.866+.253*i())*n,u=1/(l*l);for(let t=Math.ceil(c-l);t<=c+l;t++)for(let i=Math.ceil(s-l);i<=s+l;i++){n>16&&i===Math.ceil(s-l)&&(yield);let a=128*((i&127)+128*(t&127)),o=1-u*((i-s)**2+(t-c)**2);if(!(o<=0))for(let t=Math.ceil(e-l);t<=e+l;t++){let n=o-u*(t-e)*(t-e),i=a+(t&127);n>0&&(r[i]=Math.max(r[i],n*n))}}}return r}function So(e,t,n,r){let i=Math.floor(t),a=Math.floor(n),o=Math.floor(r);t-=i,n-=a,r-=o;let s=i&127,c=i+1&127,l=(a&127)*128,u=(a+1&127)*128,d=(o&127)*16384,f=(o+1&127)*16384;return(1-r)*((1-n)*((1-t)*e[s+l+d]+t*e[c+l+d])+n*((1-t)*e[s+u+d]+t*e[c+u+d]))+r*((1-n)*((1-t)*e[s+l+f]+t*e[c+l+f])+n*((1-t)*e[s+u+f]+t*e[c+u+f]))}let Co;const wo=()=>Co??=We(To());function*To(){if(Co)return Co;let e=yield*xo(5,404),t=yield*xo(12,982),n=yield*xo(31,3137),r=new Uint8Array(4*128**3),i=/* @__PURE__ */ new Float32Array(128);for(let e=0;e<128;e++)i[e]=Math.sin(e*2*Math.PI/128);let a=0;for(let o=0;o<128;o++)for(let s=0;s<128;s++)for(let c=0;c<128;c++,a++){c===0&&!(s&1)&&(yield);let l=c+6.9*i[2*s-2*o&127]+2.48*i[5*o+7*s&127],u=s+8.1*i[2*o+3*c&127]+3.14*i[4*c-7*o&127],d=o+7.7*i[3*c-s&127]+2.73*i[6*s-3*c&127],f=So(e,l,u,d),p=So(t,l,u,d),m=So(n,l,u,d),h=So(e,c+.23*(l-c),s+.23*(u-s),o+.23*(d-o));r[4*a]=Math.round(255*(.7*h+.22*t[a]+.08*n[a])),r[4*a+1]=Math.round(255*(.59*t[a]+.41*n[a])),r[4*a+2]=Math.round(255*(1-.69*f-.31*p)),r[4*a+3]=Math.round(255*(1-.45*p-.55*m))}return r}function*Eo(){return yield*ro({data:yield*To(),width:128,height:128,depth:128})}let Do;function Oo(e){return Co||(Do||=(e&&typeof Worker<`u`?Ke(()=>new Worker(new URL(
/* @vite-ignore */
``+new URL(`form-worker-DYmtIk_V.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),Eo):Ge(Eo())).then(e=>(eo(e),Co=e[0].data)),Do)}const ko=.052,Ao=e=>Math.min(255,Math.round(255/16*Math.log2(1+64*e))),jo=e=>Math.min(1,Math.max(0,e)),Mo=e=>e*e*(3-2*e);function No(e,t,n,r,i){return 27*e[t]+9*(e[t+n]+e[t+r]+e[t+i])+3*(e[t+n+r]+e[t+n+i]+e[t+r+i])+e[t+n+r+i]}function*Po({volume:e,grain:t,scale:n,density:r},i,a,o){let{data:s,material:c,width:l,height:u,depth:d}=e,f=wo(),p=new Float32Array(i*a*o),m=t.x*128/l,h=t.y*128/u,g=t.z*128/d,_=c&&new Uint16Array(c.length);if(c)for(let e=0;e<c.length;e++){e&2047||(yield);let t=c[e];_[e]=(t&240)<<6|t&15}let v=new Float64Array(l);for(let e=0;e<l;e++){let n=Math.max(0,(e+.5)/l-.43);v[e]=(e+.5-l/2-l*t.w*n*n/(.098+n))*m}let y=0;for(let e=0;e<d;e++)for(let t=0;t<u;t++){t&1||(yield);let r=(e+.5-d/2)*g,c=(t+.5-u/2)*h,m=_?((e>>1)*a+(t>>1))*i:(Math.floor((e+.5)*o/d)*a+Math.floor((t+.5)*a/u))*i,b=t===0||t===u-1?0:t&1?i:-i,x=e===0||e===d-1?0:e&1?i*a:-i*a;for(let e=0;e<l;e++,y++){if(!s[y])continue;let t=m+(_?e>>1:Math.floor((e+.5)*i/l)),a=1,o=1;if(_){let n=No(_,t,e===0||e===l-1?0:e&1?1:-1,b,x);a=(n&1023)/960,o=(n>>10)/960}let u=s[y]/255,d=Mo(jo((Math.sqrt(Math.sqrt(u))-.53)/.45)),h=v[e],g=4*((Math.floor(.83*h+.47*r-.35*c)&127)+128*((Math.floor(.72*c+.64*h+.21*r)&127)+128*(Math.floor(.87*r-.45*h+.33*c)&127))),S=f[g]+d*(f[g+1]-f[g]),C=f[g+2]+(.29+.57*d)*(f[g+3]-f[g+2]),w=(C+o*(S-C))/255,T=n.w*Math.min(.68,Math.max(.091,(1-w)*(.64-.21*o)+.026));u>T&&(p[t]+=a*((u-T)/(1-T)*a)**(.3+.3*a))}}let b=ko*r*i*a*o/s.length;for(let e=0;e<p.length;e++)e&2047||(yield),p[e]*=b;return p}function Fo(e,t,n,r,i,a=0,o=e.length/r){let s=1/(2*i+1);for(let c=a;c<o;c++){let a=c%n,o=(c-a)*r+a,l=i;for(let t=0;t<=i;t++)l+=e[o+t*n];let u=o;for(let a=0;a<r;a++,u+=n)t[u]=l*s,l+=(a+i+1<r?e[u+(i+1)*n]:1)-(a>=i?e[u-i*n]:1)}}function*Io(e,t,n,r,i){let a=e.length/r,o=Math.max(1,Math.floor(2048/r));for(let s=0;s<a;s+=o)Fo(e,t,n,r,i,s,Math.min(a,s+o)),yield}function*Lo(e,t,n,r,i){let a=new Float32Array(e.length),o=new Float32Array(a.length);for(let t=0;t<a.length;t++)t&2047||(yield),a[t]=jo(.47+(e[t]-110)/24);for(let e of[5,6])yield*Io(a,o,1,t,Math.min(t-1,e)),yield*Io(o,a,t,n,Math.min(n-1,e));yield*Io(a,o,t*n,r,Math.min(r-1,5)),yield*Io(o,a,t*n,r,Math.min(r-1,6));for(let e=0;e<a.length;e++){e&2047||(yield);let r=Math.floor(e/t)%n,o=r?a[e-t]:1,s=r<n-1?a[e+t]:1;i[4*e+3]=Math.round(255*jo(.5+3.3*(s-o)))}}function*Ro(e,t,n,r,i){let a=yield*Po(e,t,n,r),o=a.length,s=new Float32Array(o),c=new Float32Array(o),l=new Float32Array(o),u=new Uint8Array(4*o),d=[t,n,r],f=[1,t,t*n],p=[1/(t*e.scale.x),1/(n*e.scale.y),1/(r*e.scale.z)],m=e=>p.map((t,n)=>Math.min(d[n]-1,Math.max(0,Math.round(e/t)))),h=m(89),g=m(390),_=[0,0,0],v=new Float32Array((2*Math.max(t,n,r)+2)**2),y=.25;for(let e=0;e<r;e++)for(let r=0;r<t;r++){r&31||(yield);let i=0;for(let o=n-1;o>=0;o--){let s=r+t*(o+n*e),c=a[s]*p[1];u[4*s+3]=Ao(i+.5*c),i+=c}}let b,x,S,C,w,T,E,D;function O(t){let n=e.turn.x,r=e.turn.y;_[0]=(t.x*n+t.z*r)/p[0],_[1]=t.y/p[1],_[2]=(t.z*n-t.x*r)/p[2],b=+(Math.abs(_[1])>Math.abs(_[0])),Math.abs(_[2])>Math.abs(_[b])&&(b=2),x=(b+1)%3,S=(b+2)%3,C=1/Math.max(1e-12,Math.abs(_[b])),w=_[x]*C,T=_[S]*C,D=_[b]>0,E=d[b]+d[x]+1,v.fill(y)}function k(e,t,n,r){let i=d[b],o=d[x],c=f[x],l=f[S],p=(D?i-1-e:e)*f[b],m=(w<0?i:0)+e*w,h=(T<0?i:0)+e*T,g=Math.floor(m),_=Math.floor(h),O=m-g,k=h-_,A=(1-O)*(1-k),j=O*(1-k),M=(1-O)*k,N=O*k;for(let e=n;e<r;e++){let n=p+e*l,r=g+(_+e)*E;if(t)for(let e=0;e<o;e++,n+=c,r++){if(!a[n])continue;let e=C*a[n];v[r]+=e*A,v[r+1]+=e*j,v[r+E]+=e*M,v[r+E+1]+=e*N}else for(let e=0;e<o;e++,n+=c,r++){let e=A/v[r]+j/v[r+1]+M/v[r+E]+N/v[r+E+1],t=(e<1/y-1e-7?1/e-y:0)+.5*C*a[n];u[4*n]=t?Ao(t):0,s[n]=t?Math.exp(-t):1}}}function A(e,i){if(e===0&&O(i),e<4){let t=Math.floor((e+1)*d[b]/4);for(let n=Math.floor(e*d[b]/4);n<t;n++)k(n,!1,0,d[S]),k(n,!0,0,d[S]);return}let a=e<6?h:g;e%2==0?(Fo(s,c,1,t,a[0]),Fo(c,l,t,n,a[1])):(Fo(l,c,t*n,r,a[2]),j(e===5?1:2,0,o))}function j(e,t,n){for(let r=t;r<n;r++)u[4*r+e]=Math.round(255*c[r])}if(i){O(i);let e=Math.max(1,Math.floor(1024/d[x]));for(let t=0;t<d[b];t++)for(let n=0;n<2;n++)for(let r=0;r<d[S];r+=e)k(t,n===1,r,Math.min(r+e,d[S])),yield;for(let e of[h,g]){yield*Io(s,c,1,t,e[0]),yield*Io(c,l,t,n,e[1]),yield*Io(l,c,t*n,r,e[2]);for(let t=0;t<o;t+=4096)j(e===h?1:2,t,Math.min(o,t+4096)),yield}}return{step:A,output:u,w:t,h:n,d:r}}const zo=e=>We(Bo(e));function*Bo(e,t){let n=0,r=0,i=0,a=[];for(let o of e){let{volume:e}=o,s=e.width>>1,c=e.height>>1,l=e.depth>>1;n=Math.max(n,s),r=Math.max(r,c),i+=l,a.push(yield*Ro(o,s,c,l,t))}let s=new Uint8Array(4*n*r*i),c=new S(s,n,r,i);c.name=`Cloud · solar depth, local and broad visibility, sky depth`,c.minFilter=c.magFilter=o;let u=new l,d=new l,f=0,p=0,m=!1;function h({output:e,w:t,h:i},a,o,c){let l=o*t*4;for(let u=o;u<c;u++){let o=a+4*n*(u%i+r*Math.floor(u/i));for(let n=0;n<t*4;n++)s[o++]=e[l++]}}function g(){let e=0;for(let t=0;t<a.length;t++){let{output:i,w:o,h:c,d:l}=a[t];o===n&&c===r?s.set(i,e):h(a[t],e,0,c*l),e+=4*n*r*l}u.copy(d),c.needsUpdate=!0,p++}if(t){let e=0;for(let t of a){let i=t.h*t.d;for(let n=0;n<i;n+=32)h(t,e,n,Math.min(i,n+32)),yield;e+=4*n*r*t.d}u.copy(t),c.needsUpdate=!0,p=1}function _(e,t=!1){if(!f&&p&&(t?e.equals(u):e.distanceToSquared(u)<1e-8))return m=!1,!1;let n=t||!p||e.distanceToSquared(u)>.068;n&&(f=0),f||d.copy(e);do{for(let e=0;e<a.length;e++)a[e].step(f,d);if(++f===8)return g(),f=0,m=e.distanceToSquared(u)>=1e-8,!0}while(n);return!1}return{advance:_,texture:c,bricks:a,get pending(){return f?8-f:m?8:0},get writes(){return p}}}const Vo={congestus:new URL(``+new URL(`congestus-Bll2adjQ.bin`,import.meta.url).href,``+import.meta.url),supercell:new URL(``+new URL(`supercell-M7KwDGu9.bin`,import.meta.url).href,``+import.meta.url),lenticular:new URL(``+new URL(`lenticular-CYos-Ox_.bin`,import.meta.url).href,``+import.meta.url),"kelvin-helmholtz":new URL(``+new URL(`kelvin-helmholtz-Ce3Lngrb.bin`,import.meta.url).href,``+import.meta.url),mammatus:new URL(``+new URL(`mammatus-Ddn_cAsP.bin`,import.meta.url).href,``+import.meta.url)},Ho=Object.freeze(Object.keys(Vo));async function Uo(e){let t=await fetch(e);if(!t.ok)throw Error(`Cloud form request failed (`+t.status+`): `+e);return new Uint8Array(await t.arrayBuffer())}async function Wo(e,{load:t=Uo,worker:n=!0}={}){let r=Ho.indexOf(e);if(r<0)throw RangeError(`Unknown cloud form: `+e);let i=new Uint8Array(await t(new URL(Vo[e])));if(i[0]===31&&i[1]===139){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream(`gzip`));i=new Uint8Array(await new Response(e).arrayBuffer())}let[a,o,s,c,l,u,d,f]=i,p=u*d*f,m=c===2&&!(u%2||d%2||f%2);if(a!==65||o!==87||s!==70||!m&&c!==1||l!==r||Math.min(u,d,f)<2||i.length!==8+p+(m?p/4:0))throw TypeError(`Invalid `+e+` density volume`);await Oo(n);let h={kind:e,width:u,height:d,depth:f,data:i.subarray(8,8+p)};return m&&(h.distance=i.subarray(8+p,8+p+p/8),h.material=i.subarray(8+p+p/8)),Object.freeze(h)}const Go=Symbol(`formSunLoss`),Ko={congestus:1,supercell:.93,lenticular:.43,"kelvin-helmholtz":.81,mammatus:.48},qo=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),Jo=e=>qo(e?.x)&&qo(e.y)&&qo(e.z);function Yo(e){if(!Array.isArray(e))throw TypeError(`Expected an array of cloud forms`);if(e.length>4)throw RangeError(`At most four cloud forms per sky`);return Array.from(e,e=>{let{volume:t,position:n,size:r,bearing:i=0,density:a=1,drift:o=1,edge:s=0}=e??{},{kind:c,data:l,width:u,height:d,depth:f}=t??{};if(!Ho.includes(c)||!(l instanceof Uint8Array)||![u,d,f].every(e=>Number.isInteger(e)&&e>=2&&e<=255)||l.length!==u*d*f||(t.distance!=null||t.material!=null)&&(u%2||d%2||f%2||!(t.distance instanceof Uint8Array)||!(t.material instanceof Uint8Array)||t.distance.length!==l.length/8||t.material.length!==l.length/8))throw TypeError(`Expected a volume from prepareCloudForm()`);if(!Jo(n)||!Jo(r)||![r.x,r.y,r.z].every(e=>e>0&&qo(1/e))||!qo(i)||!qo(a)||a<0||a>4||!qo(o)||o<0||o>1||!qo(s)||s<0||s>.25)throw RangeError(`Expected finite cloud position, positive size, bearing, density 0–4, drift 0–1 and edge 0–0.25`);let p=i%360*Math.PI/180,m=Math.cbrt(r.x/u*(r.y/d)*(r.z/f)),h=Math.min(512,Math.max(32,m*(c===`congestus`?8.21:10.4))),_=new g(r.x/h,r.y/h,r.z/h,c===`supercell`?.89:0);return c===`lenticular`&&(_.x*=.296,_.z*=.751),{volume:t,grain:_,sunLoss:e[Go]??0,cells:new g(u,d,f,h),x:n.x,y:n.y,z:n.z,density:a,drift:o,edge:s,turn:new O(Math.cos(p),Math.sin(p)),scale:new g(1/r.x,1/r.y,1/r.z,Ko[c])}}).filter(e=>e.density>0)}function Xo({kind:e,data:t,width:n,height:r,depth:i}){let a=new S(t,n,r,i);return a.name=`Cloud · `+e,a.format=De,a.minFilter=a.magFilter=o,a.needsUpdate=!0,a}function Zo(){let e=new S(wo(),128,128,128);return e.name=`Cloud · billows and filaments`,e.wrapS=e.wrapT=e.wrapR=ae,e.magFilter=o,e.minFilter=me,e.generateMipmaps=!0,e.needsUpdate=!0,e}const Qo=e=>We($o(e));function*$o({distance:e,material:t,width:n,height:r,depth:i}){if(!e)return{data:new Uint8Array([0,255,255,128]),width:1,height:1,depth:1};let a=new Uint8Array(4*e.length),o=n/2;for(let n=0;n<e.length;n++)n&4095||(yield),a[n*4]=e[n],a[n*4+1]=(t[n]>>4)*17,a[n*4+2]=(t[n]&15)*17;return yield*Lo(e,o,r/2,i/2,a),{data:a,width:o,height:r/2,depth:i/2}}function es(e,t){let n=Xo(e),{data:r,width:i,height:a,depth:s}=t??Qo(e),c=new S(r,i,a,s);return c.name=`Cloud · distance and material`,c.minFilter=c.magFilter=o,c.needsUpdate=!0,{profile:n,bounds:c,dispose(){n.dispose(),c.dispose()}}}function ts(e,t,n){let r=e.formNoise={value:null},i=e.formLightGrid={value:null},a=e.formAtlas={value:new g},o=e.formSunLoss={value:new g(0,0,0,0)},s=e.formFade={value:new g(1,1,1,1)},c=e.formEdge={value:new g(0,0,0,0)},u=e.formRelief={value:0},d=[],f=t,p=/* @__PURE__ */ new Map,m=null,h=0,_=null,v=/* @__PURE__ */ new Set;function y(e,t=null){h++,_?.lights?.texture.dispose(),_=t,f=e}async function b(e,t,n){let r=Yo(e);if(!Jo(t))throw TypeError(`Expected a finite light direction`);let i=new l().copy(t);if(Math.abs(i.lengthSq()-1)>.001)throw RangeError(`Expected a unit light direction`);return x(r,i,n)}async function x(e,t,n){let r=++h,i=()=>r===h,a=/* @__PURE__ */ new Map;if(e.length){await Oo(!0);for(let{volume:t}of e){if(!i())return!1;a.has(t)||a.set(t,await Ge($o(t),n,i))}}let o=e.length?await Ge(Bo(e,t),n,i):null;return i()?(y(e,{lights:o,support:a}),!0):(o?.texture.dispose(),!1)}for(let t=0;t<4;t++)e[`formData`+t]={value:null},e[`formBounds`+t]={value:null},e[`formCells`+t]={value:new g},e[`formGrain`+t]={value:new g},e[`formMap`+t]={value:new g},e[`formCentre`+t]={value:new g},e[`formTurn`+t]={value:new O},e[`formScale`+t]={value:new g};let S=0,C=0;return{get count(){return d.length},get attenuated(){return o.value.lengthSq()>0},get pending(){return m?.pending??0},get writes(){return m?.writes??0},finish(){return m?.advance(e.sunDir.value,!0)},prepare:b,initialize:()=>x(t),replace(e){y(Yo(e))},fade(e,t=0){if(!Array.isArray(e)||e.length>4||e.some(e=>!qo(e)||e<0||e>1))throw RangeError(`Expected up to four weights from 0 to 1`);if(!qo(t)||t<0||t>3)throw RangeError(`Expected a detail from 0 to 3`);u.value=t;for(let t=0;t<4;t++)s.value.setComponent(t,e[t]??1)},hold(e){v=new Set(e)},sync(t){if(f){let s=!!_||d.length!==f.length||f.some((e,t)=>{let n=d[t];return e.volume!==n.volume||e.density!==n.density||!e.turn.equals(n.turn)||!e.scale.equals(n.scale)});d=f,f=null,S=t.x,C=t.z,d.length&&!r.value?(r.value=Zo(),n.isWebGLRenderer?ao(n,r.value):oo(n,r.value)):!d.length&&r.value&&(r.value.dispose(),r.value=null);let l=/* @__PURE__ */ new Map;o.value.set(0,0,0,0);for(let t=0;t<4;t++){let n=d[t],r=e[`formData`+t],i=e[`formBounds`+t];if(c.value.setComponent(t,n?.edge??0),!n){r.value=i.value=null;continue}o.value.setComponent(t,n.sunLoss*n.density);let{volume:a,turn:s,scale:u,grain:f,cells:m}=n,h=l.get(a)??p.get(a)??es(a,_?.support.get(a));l.set(a,h),r.value=h.profile,i.value=h.bounds,e[`formCells`+t].value.copy(m),e[`formGrain`+t].value.copy(f),e[`formTurn`+t].value.copy(s),e[`formScale`+t].value.copy(u)}for(let[e,t]of p)l.has(e)||(v.has(e)?l.set(e,t):t.dispose());if(p=l,s&&(m?.texture.dispose(),m=_?_.lights:d.length?zo(d):null,i.value=m?.texture??null,m)){let{width:t,height:n,depth:r}=i.value.image;a.value.set(1/t,1/n,1/r,0);let o=0;for(let t=0;t<d.length;t++){let{w:n,h:r,d:i}=m.bricks[t];e[`formMap`+t].value.set(n,r,i,o),o+=i}}_=null}for(let n=0;n<d.length;n++){let{x:r,y:i,z:a,drift:o,density:c}=d[n];e[`formCentre`+n].value.set(r+(S-t.x)*o,i,a+(C-t.z)*o,c*s.value.getComponent(n))}return m?.advance(e.sunDir.value)},dispose(){for(let e of p.values())e.dispose();r.value?.dispose(),r.value=null,m?.texture.dispose(),m=null,i.value=null,p.clear(),d=[],y(null)}}}function ns(e){let{view:t,sun:n,back:r}=va,i=new S(e,t,n,r);return i.name=`Daylight · view, sun and azimuth`,i.minFilter=i.magFilter=o,i.needsUpdate=!0,i}function rs(e,t){let n=new S(e,t,t,t);return n.name=`Cumulus · density and convection`,n.format=ce,n.wrapS=n.wrapT=n.wrapR=ae,n.magFilter=o,n.minFilter=me,n.generateMipmaps=!0,n.needsUpdate=!0,n}function is({daylight:e,noise:t}){let n=mi(),r=new k(n.data,n.width,n.height);r.minFilter=r.magFilter=o,r.wrapS=r.wrapT=ae,r.needsUpdate=!0;let i=rs(t,96),a=ns(e);return{volume:{value:i},daylight:{value:a},coverage:r,dispose(){r.dispose(),i.dispose(),a.dispose()}}}const as=e=>`
uniform vec4 strata,aloft,drySlot,showerCell;
uniform float midCover,greenCast;
vec2 layerAxes(vec2 p){
  return vec2(dot(p,aloft.xy),p.x*aloft.y-p.y*aloft.x);
}
vec2 cellPoint(vec2 p,vec4 cell){
  return layerAxes(p-cell.xy)*cell.zw;
}
float showerSource(vec2 p){
  vec2 q=cellPoint(p,showerCell);
  return 1.-smoothstep(.16,1.,dot(q,q));
}
float cloudVolume(vec3 p,float h,float level,bool fine,float swell){
  // Without a shelf the foot cannot reach the first 4% (bounds below).
  if(h<(strata.z>0.?0.:.04)||h>1.||cloud<.001)return 0.;
  float stretch=1.-1./layerScale;
  float growth=strata.x,rows=strata.y,bank=strata.z;
  vec3 adv=p+flow+fieldBias;
  vec2 lane=layerAxes(adv.xz)*strata.w;
  // A slow horizontal modulation breaks the cloud streets into families.
  vec2 air=cloudGrain(vec3(lane.x*.00029,lane.y*.00017,adv.y*.00014),0.);
  float shear=(air.g-.5)*113.+h*(updraft.x+54.);
  float across=lane.x+shear;
  float along=lane.y+74.*(air.r-.5)+h*updraft.z;
  float height=h*(layerDepth/layerScale);
  vec3 q=vec3(across,along,height+flow.y);
  vec2 bend=cloudGrain(q*vec3(.00089,.00052,.00063)+.17,0.);
  float belt=rows*(bend.g-.5);
  q+=vec3(bend.r-.49,bend.g-.5,0.)*51.;
  // As the field grows taller its feeding column tilts less than
  // its billows. Keep the raised crowns attached to their own base.
  vec2 stem=mix(q.xy,lane,.77*stretch);
  vec2 roots=cloudGrain(vec3(stem*vec2(.00061,.00067-.00017*rows),.267+flow.y*.0008),level*.55);
  float moisture=.57*(roots.g-.49)+.44*(roots.r-.47)+.25*(air.g-.49)+.31*belt;
  float supply=moisture+.69*(cloud-.43);
  float base=.127+.043*(bend.g-.49)+.029*(air.r-.48);
  float tower=.051+growth*.177+(.143+1.23*growth)*max(0.,moisture);
  float u=(h-base)/max(.08,tower);
  // Even the largest RG8 billow and erosion cannot bridge these gaps.
  // Maximum relief is .2972. It lifts the foot by .0203, with another
  // .0227 from the shred term and .008 from the condensation ramp.
  float core=supply-.118+.088*u-.251*u*u;
  float dry=(1.-bank)*(1.-smoothstep(-.052,.124,core));
  float erosion=stretch*(.004+.103*h-.175*(roots.g-.5)+.08*(bend.g-air.g)+.083*dry);
  float reliefGain=(.54+.89*h)*(1.-.29*stretch);
  // A remnant adds at most .1275 + .31*bank before evaporation.
  // Subtracting erosion adds at most .1635*stretch back to it.
  bool scudPossible=drySlot.z>0.&&.13+.31*bank+swell-.5*stretch>=-.11;
  if(bank<=0.&&showerCell.z<=0.&&
     (h<base-.051||(!scudPossible&&core+swell-erosion+.298*reliefGain<-.11)))return 0.;
  vec2 heads=cloudGrain(q*vec3(.00211,.00187,.00247)+vec3(.47,.13,.61),level*.83);
  float relief=.36*(heads.r-.48)+.22*(heads.g-.5);
  float mass=core+relief*reliefGain;
  float foot=h-base+.068*relief;
  float feed=0.;
  float reach=0.;
  if(showerCell.z>0.){
    vec2 uv=cellPoint(p.xz,showerCell);
    reach=dot(uv,uv);
    feed=1.-smoothstep(.25,2.54,reach);
    // Lifting a finite moisture source can produce a single tall
    // cumulus even before the first drops reach the ground.
    float rise=(h-base)/(.122+.76*growth);
    vec2 tilt=uv+vec2(.47*(bend.g-.5)+.26*rise,.42*(air.r-.48)-.19*rise);
    float plume=.379-.418*dot(tilt,tilt)-.46*rise*rise+.135*rise;
    float puff=.47*(bend.r-.5)+.4*(roots.g-.5)+relief*(.84+1.4*h);
    float apron=.12-.143*reach+.28*(roots.r-.47)+.4*(bend.g-.46)-.78*abs(h-.211);
    mass=max(mass,max(plume+puff,apron)-.74*bank);
  }
  if(bank>.0){
    // A broad stratiform layer with a curling leading lip and a deeper
    // convective mass above the supply of the local shower.
    float edge=0.,arc=0.;
    if(showerCell.z>0.){
      arc=sqrt(reach+.01)-1.08+.31*(bend.g-.5)+.086*sin(15.*h);
      edge=1.-smoothstep(.0,.56,abs(arc));
    }
    float curl=.48*(air.g-.5)+.32*(bend.g-.46)+.24*(bend.r-.5)+.39*relief;
    float under=.216-.104*feed-.095*edge+.41*curl+.18*(air.r-.52);
    float span=.167+.233*growth+.188*feed;
    float t=(h-under)/span;
    float cover=.151+.53*(cloud-.61)+curl+.19*feed+.071*edge-.67*(t-.42)*(t-.42);
    if(showerCell.z>0.)cover-=.43*smoothstep(1.3,4.9,sqrt(reach));
    cover-=.48*(1.-bank);
    mass-=.389*bank;
    float gather=smoothstep(-.08,.044,cover-mass);
    foot=mix(foot,h-under+.027*relief,gather);
    mass=max(mass,cover);
    if(showerCell.z>0.&&bank>.45&&abs(arc)<.73){
      // Cold air at the moving boundary lifts a broken roll below the
      // deck. Its leading face curls back into the parent cloud.
      float curlHeight=h-.136+.054*(air.g-.52)-.082*arc;
      float rim=arc-.16+.17*sin(12.*h+1.6*bend.g);
      float roll=.228-1.83*rim*rim-7.9*curlHeight*curlHeight;
      roll+=.71*relief+.29*(bend.r-.483)+.26*(bend.g-.48)-.66*(1.-bank);
      float fringe=smoothstep(-.07,.049,roll-mass);
      foot=mix(foot,h-.029+.12*relief+.04*(heads.r-.5),fringe);
      mass=max(mass,roll);
    }
  }
  if(drySlot.z>0.){
    // Sloping dry air cuts through the whole bank. Its broken rim
    // filters the actual sunlight rays, including those hitting terrain.
    vec2 gap=cellPoint(p.xz,drySlot);
    // Keep an open corridor under a high broken ceiling. The tilted
    // edges still cast shadows into the gap.
    float gapCore=dot(gap,gap);
    gap.y-=(h-.16)*layerDepth*2.35*drySlot.w;
    gap.x+=.52*(bend.g-.5)+.56*(air.r-.5);
    gap.y+=.84*(bend.r-.5)+.43*(air.g-.5)-.27*gap.x;
    float ragged=1.15*(bend.r-.47)+.78*(heads.g-.49)+.54*(air.g-.52);
    float opening=1.-smoothstep(.04,1.71,dot(gap,gap)+ragged);
    opening=max(opening,(1.-smoothstep(.24,1.08,gapCore))*stretch);
    mass-=opening*(.379+.21*growth+.32*stretch);
    if(opening>.0&&scudPossible){
      // Narrow streamers crossing an opening split the sunlight below.
      vec2 scud=cloudGrain(q*vec3(.00317,.00123,.00536)+.41,.4+level*.38);
      float rift=.37*(scud.g-.48)+.19*(scud.r-.51)+.25*(bend.g-.5);
      float remnant=rift+.027-1.42*abs(h-.285-.089*(heads.r-.5))-.31*(1.-bank);
      mass=max(mass,remnant-.36*(1.-opening)-.67*stretch);
    }
  }
  mass-=erosion;
  mass+=swell-.51*(1.-smoothstep(.0,.21,cloud));
  if(mass<-.11||foot<-.032)return 0.;
  // At worst the shred removes .1922 * 1.65 from mass and .1922 * .33
  // from the foot. Skip it where both ramps will remain saturated.
  if(fine&&level<4.6&&(mass<.447||foot<.109)){
    // Erode lobes in a separate, advected coordinate frame. Thin
    // edges fray, while the undersides of small fair cells stay flat.
    vec3 fold=q+vec3(heads.g,heads.r,bend.g)*46.;
    vec2 grit=cloudGrain(fold/202.+.19,${e?`max(level*.64+.05,level*1.83-2.31)`:`level*.64+.05`});
    vec2 eddy=cloudGrain((fold.zxy+12.*grit.g+flow.zxy*.067)/69.,level+.16);
    float grain=.086*(eddy.r-.48)+.044*(eddy.g-.5);
    float shred=.17*(grit.r-.47)+.098*(grit.g-.5)+grain${e?`*(.32+.68*smoothstep(-.03,.12,mass))`:``};
    mass+=shred*(.84+.81*h-.26*bank-.196*stretch);
    mass+=stretch*(.008+.11*shred);
    foot+=shred*(.11+.22*bank);
  }
  return ${e?`smoothstep(-.011,.115-.028*stretch,mass)`:`smoothstep(-.019,.129,mass)`}*smoothstep(-.008,.022+.023*bank,foot)*(1.-smoothstep(.88,1.,h));
}
`,os=.85*$.g,ss=`
uniform vec3 middleBeam;
uniform mat3 midPaths;
uniform float sheetDepth;
// At sunset the distant, sunward part of a sheet may still be lit
// above the shadow. Its excess radiance reaches the near air from a
// low band of sky (0-10 degrees, about .087 of the full sphere).
vec3 sheetGlow(float h,float mu){
  if(sheetDepth<=0.)return vec3(0.);
  vec2 area=vec2(.65*aloft.w,.22*aloft.z);
  vec3 remote=area.x*max(vec3(0.),midPaths[1]-middleBeam)
    +area.y*max(vec3(0.),icePaths[1]-iceBeam);
  float q=inversesqrt(${1+os**2}-${2*os}*mu);
  float phase=${1-os**2}*q*q*q;
  float path=sheetDepth*inversesqrt(h*h+.00026);
  // Probability of two or more events. The direct and forward terms
  // are already present in the sheet-to-eye transfer.
  float scatter=1.-(1.+path)*exp(-path);
  return scatter*(.087*phase*remote+1.5*(area.x+area.y)*skyDiffuse);
}
// RGB is premultiplied light, W is the fraction transmitted. A sample
// can be in front of both sheets, between them or behind both.
mat4 upperSky(vec3 background,vec3 ray,float rise,float mu,float pixelAngle){
  vec4 iceLight=vec4(0.,0.,0.,1.),midLight=iceLight;
  float stretch=1.-1./layerScale;
  // Stretch the ice deck further than the middle layer. Preserve the
  // angular scale of its wind streaks while breaking up parallel lines.
  float middle=sheetHeights.x;
  float iceHeight=sheetHeights.y;
  if((rise<=0.&&heightASL<=middle)||(rise>=0.&&heightASL>=iceHeight))
    return mat4(vec4(background,1.),iceLight,midLight,vec4(1.e7));
  float h=abs(rise);
  float elevation=dot(solarDir,skyAxis);
  float facing=max(.0,mu);
  float daylight=smoothstep(-.144,.057,elevation);
  float dusk=smoothstep(-.145,-.057,elevation)*(1.-smoothstep(.026,.191,elevation));
  float blueHour=1.-smoothstep(-.079,-.016,elevation);
  // A clear gap transmits the sky unchanged, even at civil twilight.
  float reach=pow(facing,4.);
  float low=exp(-h*5.4);
  float bright=pow(facing,38.);
  vec3 col=background;
  float highLight=pow(.5+.5*mu,3.);
  float filterWidth=clamp(pixelAngle*128.,.13,1.6);
  float iceAt=1.e7,midAt=1.e7;
  if(aloft.z>.0)iceAt=sheetDistance(rise,iceHeight);
  if(iceAt>0.&&iceAt<1.e7){
    float distance=iceAt;
    vec2 uv=layerAxes(origin.xz+ray.xz*distance+flow.xz*2.37)*(1550./iceHeight);
    vec3 warp=vec3(uv*.000106,flow.y*.00024+.137);
    vec2 bend=cloudGrain(warp,0.);
    vec3 fibre=vec3(uv.x*.00061,uv.y*(.000169+.000115*stretch),warp.z+.074*bend.g);
    fibre.x+=.26*bend.g+.16*bend.r;
    fibre.y+=stretch*(.2*bend.r+.17*bend.g);
    fibre.z+=stretch*(.32*bend.g+.12*bend.r);
    vec2 longWave=cloudGrain(fibre,.12);
    float blur=clamp(log2(1.+distance*(1550./iceHeight)*filterWidth*.0011),.01,2.7);
    vec3 brush=fibre*vec3(4.1+2.6*stretch,1.82+2.8*stretch,2.33)+(.04+.29*stretch)*longWave.g;
    vec2 wisp=cloudGrain(brush,blur*(.69-.57*stretch));
    float veil=.33*bend.g+.41*longWave.g+.18*wisp.g+.08*wisp.r;
    veil+=stretch*(.137*(wisp.g-longWave.g)+.12*(wisp.r-longWave.g)+.01);
    veil+=stretch*(.32*(bend.r-.54)+.21*(longWave.r-.55));
    float ice=smoothstep(.57-.23*aloft.z,.81-.12*aloft.z,veil);
    vec3 direct=sheetSun(iceBeam,icePaths,iceHeight,distance,mu,0.);
    vec3 lit=skyDiffuse+direct*(1.15+.72*highLight+bright)+vec3(.014,.02,.05)*night;
    lit=throughAir(background,lit,icePaths[2],iceHeight,distance);
    float opacity=ice*aloft.z*(.33+.36*bend.g)*smoothstep(.016,.17,h);
    iceLight=vec4(lit*opacity,1.-opacity);
  }else iceAt=1.e7;
  if(aloft.w>.0||midCover>.0)midAt=sheetDistance(rise,middle);
  if(midAt>0.&&midAt<1.e7){
    float distance=midAt;
    vec2 uv=layerAxes(origin.xz+ray.xz*distance+flow.xz*1.52)*(1050./middle);
    vec3 band=vec3(uv.x*.00036,uv.y*.000185,.61+flow.y*.00037);
    vec2 curl=cloudGrain(band,0.);
    vec2 warp=cloudGrain(band*2.7+.17*curl.r,0.);
    vec3 q=vec3(uv.x*.00254,uv.y*.00232,.23+curl.g*.13);
    q+=vec3(curl.g-.49,warp.g-.51,curl.r-.5)*.381;
    float blur=clamp(log2(1.+distance*(1050./middle)*filterWidth*.00142),.03,3.);
    vec2 flock=cloudGrain(q,blur*.32);
    vec2 grain=cloudGrain(q.zxy*vec3(1.73,3.8,2.64)+.11*flock.g,blur*.74);
    float width=.17*curl.g+.24*warp.g+.28*flock.r+.16*flock.g+.15*grain.r;
    float lay=smoothstep(.596-.23*aloft.w,.809-.193*aloft.w,width);
    float crown=smoothstep(.32,.68,.33*warp.r+.41*flock.r+.26*grain.r);
    float rim=(1.-lay)*(.51+.49*crown);
    float back=pow(facing,8.);
    // Corrugated tops and troughs enter the shadow at different times.
    float relief=.23*(.7*crown+.3*warp.g-.5);
    vec3 direct=sheetSun(middleBeam,midPaths,middle,distance,mu,relief);
    vec3 top=skyDiffuse+direct*(1.15+.72*highLight)+vec3(.014,.02,.05)*night;
    float lobe=inversesqrt(1.4489-1.34*mu);
    vec3 underside=skyDiffuse+direct*(.92+.19*lobe*lobe*lobe)+vec3(.014,.02,.05)*night;
    vec3 lit=top*(.533+.6*crown+rim*(.52+.5*back));
    lit+=direct*strata.z*pow(facing,22.)*1.8*(.41+rim);
    vec3 shade=skyDiffuse*(.62+.38*low)+vec3(.012,.017,.041)*night;
    vec3 sunlit=underside*(.45+.37*crown+.68*rim);
    float exposed=smoothstep(.16,.88,low*.56+.53*highLight+.77*(warp.g-.58)-h*.61+.11*grain.g+.23*blueHour);
    lit=mix(lit,mix(shade,sunlit,exposed),dusk);
    float cover=lay*aloft.w*.96*smoothstep(.009,.108,h);
    lit=throughAir(background,lit,midPaths[2],middle,distance);
    midLight=vec4(lit*cover,1.-cover);
    if(midCover>.0){
      // When cells merge, a broader, flatter sheet obscures the blue
      // gaps. Its underside receives diffuse light from the whole vault.
      float weight=.48*curl.g+.27*warp.g+.16*curl.r+.09*grain.r;
      float layer=smoothstep(.67-.61*midCover,.93-.65*midCover,weight);
      float pearl=.36+.67*(1.-weight)+.21*flock.r;
      vec3 grey=skyDiffuse*(.6+.75*pearl*pearl)+direct*(.54*pearl*pearl);
      grey+=direct*pow(facing,14.)*(.67+1.26*rim);
      vec3 sheet=grey+vec3(.012,.017,.041)*night;
      sheet=throughAir(background,sheet,midPaths[2],middle,distance);
      midLight=mix(midLight,vec4(sheet,0.),layer*midCover);
    }
  }else midAt=1.e7;
  vec4 first=midLight,last=iceLight;
  if(iceAt<midAt){first=iceLight;last=midLight;}
  vec4 both=vec4(first.rgb+first.a*last.rgb,first.a*last.a);
  vec4 distances=vec4(min(iceAt,midAt),max(iceAt,midAt),0.,0.);
  if(rise<0.)return mat4(vec4(background*both.a+both.rgb,1.),first,both,distances);
  col=col*both.a+both.rgb;
  if(greenCast>0.){
    // Sunlight that has crossed kilometres of water and ice keeps its
    // green. It fills the gap between the storm and the horizon.
    float grey=dot(col,vec3(.25,.6,.15));
    vec3 murk=grey*vec3(.86,1.06,.83)*(.78+.2*low);
    col=mix(col,murk,greenCast*daylight*(1.-.55*smoothstep(.12,.7,h)));
  }
  float moisture=strata.z*smoothstep(.37,.69,cloud);
  float path=moisture*(1.-smoothstep(.10,.39,h));
  // The illuminated rain skirt sees the same low sun as the bank.
  vec3 skirt=.85*skyDiffuse+broadBeam+1.5*baseBeam;
  vec3 hazeColour=mix(vec3(.17,.218,.268),skirt,dusk*reach);
  col=mix(col,hazeColour*daylight+vec3(.013,.023,.042)*night,.79*path);
  return mat4(vec4(col,1.),first,both,distances);
}
`,cs=42e3;function ls(e,t=!1,n=t){if(!Number.isFinite(e)||e<1)throw RangeError(`Atmosphere radius must be positive`);let r=t?`uniform float layerScale,airRadius,baseHeight,layerDepth,topHeight;`:`
const float layerScale=1.,airRadius=${e.toFixed(5)},baseHeight=307.0,layerDepth=478.0;
const float topHeight=baseHeight+layerDepth;`;return`
uniform highp sampler3D cloudNoise;
uniform sampler2D weatherFieldMap;
uniform vec3 origin,skyAxis,sunDir,flow;
uniform vec3 updraft;
uniform vec2 groundWind;
uniform float charge;
uniform vec3 flashPoint;
uniform vec3 solarDir,moonDir;
uniform vec2 lightMix;
uniform vec3 horizonColor;
uniform float heightASL,cloud,night,haze,sunset,rainfall,snowfall,clock;
uniform float rainFront,airSpeed;
uniform vec4 vortexDisc,vortexTurn;
const vec3 fieldBias=vec3(${ai});
${r}

uniform vec4 stormAxis,stormTiming;
vec2 stormCell(vec2 positionXZ){
  vec2 rel=(positionXZ-stormAxis.zw)*stormTiming.w;
  float side=dot(rel,vec2(-stormAxis.y,stormAxis.x));
  float localPhase=stormTiming.x-dot(rel,stormAxis.xy)
    +.61*sin(side*.68+stormTiming.z)+.24*sin(side*2.08-stormTiming.z);
  return vec2(localPhase,side);
}
float stormRain(vec2 positionXZ){
  float age=stormCell(positionXZ).x;
  return smoothstep(9.,11.8,age)-smoothstep(18.1,22.4,age);
}

vec2 cloudGrain(vec3 uv,float level){
  return textureLod(cloudNoise,uv,level).rg;
}
vec2 weatherUV(vec3 p){
  return (p.xz+vec2(${ii})*p.y)/${ni}+vec2(${ri});
}
float rainCell(float alpha){return smoothstep(${li},0.611,alpha);}
float weatherAt(vec3 p){
  return textureLod(weatherFieldMap,weatherUV(p),0.).r;
}
// Ray in coordinates centred under the observer. The factorised expression
// avoids subtracting two squares of planetary radii at low altitude.
vec2 airRoots(float alt,float cosine,float shell){
  float b=cosine*(airRadius+alt);
  float k=(alt-shell)*(2.*airRadius+alt+shell);
  float det=b*b-k;
  if(det<0.)return vec2(-1.);
  float root=sqrt(det);
  return vec2(-b-root,-b+root);
}
// A sheet is seen on the outgoing branch from below, and on the
// incoming branch from above. Ignore the far side of the planet.
float sheetDistance(float cosine,float shell){
  if(cosine*(shell-heightASL)<=0.)return -1.;
  // The upper sheets can be tens of kilometres away. Use the Earth's
  // curvature here, independent of the shortened horizon of the bank.
  float b=(${$.radius*1e3}.+heightASL)*cosine;
  float k=(shell-heightASL)*(${$.radius*2e3}.+shell+heightASL);
  float disc=b*b+k;
  if(disc<0.)return -1.;
  return k/(b+sign(cosine)*sqrt(disc));
}
${n?`// The ground plane can cut a grazing ray beyond the second crossing of
// the cloud base. Keep both pieces in that case. Once the second one is
// below ground, shorten the empty tail gradually to keep LOD continuous.`:`// First connected volume segment. Preserve upward, tangent and descending
// views, including a camera inside the layer or above the highest tower.`}
vec3 cloudRange(float alt,float cosine,float limit){
  vec2 outer=airRoots(alt,cosine,topHeight);
  vec2 inner=airRoots(alt,cosine,baseHeight);
  float start=max(0.,outer.x),end=min(limit,outer.y);
  float fullEnd=end;
  if(inner.x>start)${n?`{
    float tail=smoothstep(end,end+max(1.,end-start),inner.y);
    end=mix(end,min(end,inner.x),tail);
  }`:`end=min(end,inner.x);`}
  else if(inner.y>start)start=inner.y;
  return vec3(start,end,fullEnd);
}
float cloudLevel(float d,float cosine,float altitude){
  float r=airRadius+altitude;
  float y=d*(d+2.*r*cosine);
  float rise=y/(sqrt(max(0.,r*r+y))+r);
  return (altitude+rise-baseHeight)/layerDepth;
}
float cloudExtinction(){
  return (.045/layerScale)*(1.+.21*smoothstep(.43,.93,cloud));
}
`}const us=ls(cs),ds=ls(cs,!1,!0),fs=ls(cs,!0),ps=(e,t)=>t?e?fs:ds:us,ms=e=>`
// The top billows drift across the column faster than the nearly flat
// condensation base. Low and high frequency erosion advance independently.
float cloudVolume(vec3 p,float h,float level,bool fine,float swell){
  if(h<0.||h>1.)return 0.;
  float front=smoothstep(.42,.95,cloud);
  vec3 advected=p+flow+fieldBias;
  vec3 column=advected-skyAxis*(h*layerDepth*.918)+
    (vec3(-51.,6.,32.)+updraft)*(h*h);
  vec4 climate=textureLod(weatherFieldMap,weatherUV(column),0.);
  float weather=climate.r;
  float water=rainCell(climate.a);
  vec2 lift=cloudGrain(column/4480.+vec3(.23,.36,.83),0.);
  // A convective bank has shared shoulders but unequal columns.
  // Align those shoulders with the wind, retaining gaps downwind.
  vec2 cell=cloudGrain(column.zxy*vec3(.000147,.000096,.000168)+vec3(.14,.81,.24),0.);
  float convection=smoothstep(.29,.72,cell.g+.31*(cell.r-.43));
  // Rounded shoulders form above the lifting condensation level.
  // Overcast days form a lower, less sharply defined layer.
  float rising=(lift.g-.5)*.792+(weather-.5)*.779+.132*(lift.r-.46)
          +.358*(cell.g-.493)+.125*(cell.r-.473);
  float heat=1.-.55*snowfall;
  float head=heat*(.156+1.424*max(0.,rising)+.145*convection);
  // The downwind shoulder bends over its rising column. The base is
  // anchored to the moisture field while distinct lobes open above it.
  float liftHeight=h*h*(.6+.76*convection);
  vec3 q=advected+(vec3(-153.,12.,72.)+updraft*1.54)*liftHeight;
  q+=91.*vec3(lift.g-.45,.4*(lift.r-.53),.52-lift.g);
  q+=skyAxis*(32.*(cell.g-.48)+updraft.y*h*(lift.g-.27));
  vec2 billow=cloudGrain(q/1320.+vec3(.74,.132,.57),level);
  float belly=(1.-.72*front)*(.13*(billow.r-.47)+.042*(billow.g-.48));
  float base=h-.109+belly+.135*(lift.r-.45)+(.115+.14*front)*(billow.g-.5)+.077*(billow.r-.468)
          +.092*(weather-.48)+.089*(convection-.45);
  float shelf=1.-smoothstep(-.058,.113,base);
  float towering=(.31-.094*heat-.187*convection)*h*h+(.357-.114*convection)*h*h*h;
  float mass=rising+(billow.r-.46)*(.261+.451*h)+.192*(billow.g-.5)
          -.151-towering+head*h*.37-(.30-.12*front)*shelf;
  // Dilute the lifted column into the surrounding lower cloud.
  float shoulder=smoothstep(.023,.24,h)*(1.-smoothstep(.247,.599,h));
  mass+=shoulder*(.024+.077*(billow.r-.49))*(1.-front);
  mass+=.433*(cloud-.32)+(.022+.071*front)*(water-.5);
  // Avoid the same soft ball at every altitude. Narrow the top of
  // weak cells and give the strongest ones several uneven turrets.
  float cap=clamp(2.44*h-.51,0.,1.);
  mass+=cap*(.178*(convection-.46)+.107*(lift.g-.41)+.082*(billow.g-.5));
  // Small fair-weather cells disperse as the convective lift falls.
  // Density is shared by the marching view, water and sunlight maps.
  float calm=1.-smoothstep(.318,.587,cloud);
  mass-=calm*(.058+.061*smoothstep(.04,.79,sunset));
  // A broader, lower deck closes holes from below when a front advances.
  float stratus=.097-.57*abs(h-.27)+.28*(billow.r-.465)+.31*(weather-.5)+.25*(lift.g-.5);
  stratus+=front*(water-.5)*.136;
  mass=max(mass,stratus-.296*(1.-front));
  mass-=.98*(1.-smoothstep(.0,.31,cloud));
  mass+=swell;base+=.3*swell;
  if(stormTiming.y>0.){
    // A cold outflow rolls under the growing towers. The anvil extends
    // ahead of the rain. Use the same volume for view and light rays.
    vec2 localCell=stormCell(p.xz);
    float age=localCell.x+1.67*(lift.r-.48)+.72*(billow.r-.48);
    float line=smoothstep(6.7,10.4,age)-smoothstep(17.,21.3,age);
    float wake=smoothstep(18.,22.,age);
    float curl=.25*(billow.g-.47)+.15*(lift.g-.43)+.11*(weather-.47);
    float rollAge=age-7.5+.62*sin(h*10.+2.8*billow.g);
    float roll=.22-.087*rollAge*rollAge-2.9*(h-.26)*(h-.26)+curl;
    float trunk=.23-.46*abs(h-.41)+curl+.21*(cell.g-.48)-.57*(1.-line);
    float capAge=age+1.55*(billow.g-.49);
    float anvil=.104-.84*abs(h-.794)+.58*curl
      -.48*(1.-smoothstep(2.9,6.1,capAge)+smoothstep(18.9,23.,capAge));
    float ragged=-.072+.66*(billow.r-.495)+.4*(billow.g-.46)+.34*(lift.r-.48);
    float leading=1.-smoothstep(5.4,8.2,age);
    float gap=1.-smoothstep(.18,1.34,abs(dot(p.xz-stormAxis.zw,vec2(-sunDir.z,sunDir.x))*.004
      +.21+.53*(billow.r-.47)));
    float opening=smoothstep(19.,22.7,stormTiming.x);
    float split=opening*(1.-smoothstep(24.,28.,stormTiming.x));
    float torn=mass-.24*leading-.075*wake+.095*(cell.r-.5);
    float back=.092-.59*abs(h-.27)+1.08*curl+.27*(cell.g-.48)-.32*(1.-split);
    float body=max(max(back,torn),max(roll,max(trunk,anvil)))-.48*opening*wake*gap;
    mass=mix(mass,body,stormTiming.y);
    base+=stormTiming.y*ragged*max(line,smoothstep(-.04,.15,roll));
  }
  if(mass<-.17)return 0.;
  if(fine${e?`&&level<5.`:``}){
    vec3 fold=q+(billow.g-.45)*92.*vec3(1.,-.7,.45);
    vec2 grit=cloudGrain((fold.yzx+flow.yzx*.09)/345.+vec3(.26,.205,.05),${e?`max(level*.55+.08,1.9*level-3.46)`:`level*.55+.08`});
    vec2 fray=cloudGrain((fold.zxy+flow.zxy*.19+28.*(grit.g-.48))/94.+vec3(.03,.61,.205),level*.96+.24);
    float erosion=(grit.r-.49)*.202+.095*(grit.g-.5);
    // Curl shreds along the edge without drilling holes in dense interiors.
    float shred=fray.r-.503+.64*(fray.g-.5);
    float curls=erosion*(.64+.79*h)+${e?`mix(.037,.09,smoothstep(-.06,.14,mass))`:`.09`}*shred;
    if(stormTiming.y>0.)curls*=1.+.87*stormTiming.y*(1.-smoothstep(.15,.43,h));
    base+=.49*curls;
    mass+=1.01*curls;
    if(${e?`level<3.7&&(mass<.115||base<.078)`:`mass<.115||base<.078`}){
      vec2 fringe=cloudGrain((fold+flow*.092+9.*shred)/34.,level);
      float fineEdge=(fringe.r-.48)*.061+(fringe.g-.53)*.028;
      mass+=fineEdge*.53;base+=.485*fineEdge;
    }
  }
  float body=${e?`smoothstep(-.014,.158,mass)`:`smoothstep(-.02,.177,mass)`};
  return body*smoothstep(-.033,.088,base)*(1.-smoothstep(.9,1.,h));
}
`,hs=(e,t)=>(e?as(t):ms(t))+`
vec3 aroundVortex(vec3 p,vec2 rel,float angle){
  float c=cos(angle);
  float s=sin(angle);
  return vec3(vortexDisc.x+rel.x*c-rel.y*s,p.y,vortexDisc.y+rel.x*s+rel.y*c);
}
// Two inflow arms, strongest between the core and the rim.
float vortexArms(vec2 rel,float far){
  // sin(2 angle + turn) without atan, whose two-argument form WGSL lacks.
  float turn=9.*far+2.*vortexTurn.x*vortexTurn.y;
  vec2 unit=rel/max(1.,length(rel));
  float twice=2.*unit.x*unit.y*cos(turn)+(unit.x*unit.x-unit.y*unit.y)*sin(turn);
  return twice*smoothstep(.04,.2,far);
}
float vortexShade(vec2 spot){
  vec2 rel=spot-vortexDisc.xy;
  float far=length(rel)/vortexDisc.z;
  if(far>=1.)return 0.;
  return vortexDisc.w*(1.-far*far)*(.8+.35*vortexArms(rel,far));
}
// vortexDisc = centre.xz, radius, weight. vortexTurn = seconds, rate.
// The deck turns faster towards the centre. Two copies take turns and start
// over while hidden, so the spiral never winds up without limit.
float cloudDensity(vec3 p,float h,float level,bool fine){
  vec2 rel=p.xz-vortexDisc.xy;
  float share=1.,swell=0.;
  vec3 first=p,second=p;
  int copies=1;
  if(vortexDisc.w>0.&&dot(rel,rel)<vortexDisc.z*vortexDisc.z){
    float far=length(rel)/vortexDisc.z;
    float fall=(1.-far*far)*(1.-far*far);
    swell=vortexDisc.w*fall*(.24+.2*vortexArms(rel,far));
    float period=44.;
    float beat=vortexTurn.x/period;
    float phase=fract(beat);
    share=smoothstep(0.,1.,1.-abs(2.*phase-1.));
    float rate=vortexTurn.y*period*fall;
    float coil=1.5*fall;
    first=aroundVortex(p,rel,vortexDisc.w*(coil+(phase-.5)*rate));
    if(share<.99){
      second=aroundVortex(p,rel,vortexDisc.w*(coil+(fract(beat+.5)-.5)*rate));
      copies=2;
    }
  }
  // Keep one call site for the density kernel. D3D shader compilers can
  // otherwise inline four copies at every light and primary sample.
  float sum=0.;
  for(int j=0;j<copies;j++){
    float weight=j==0?share:1.-share;
    if(weight>.01)sum+=weight*cloudVolume(j==0?first:second,h,level,fine,swell);
  }
  return sum;
}
`,[gs,_s]=Ri.beam,[vs,ys]=Ri.bounce,bs=e=>e.map(e=>e.toFixed(6)).join(`,`),xs=`
uniform sampler2D airBeam,airBounce;
uniform float airGain,groundAlbedo;
uniform vec3 aerosolLoss;
vec2 airCell(vec2 p,vec2 size){
  return (clamp(p,vec2(0.),vec2(1.))*(size-1.)+.5)/size;
}
// Sunlight left at height z. The edge of the planet's shadow has the
// width of the solar disc.
vec3 airSunAt(float z,float mu){
  const float R=${$.radius}.;
  float rho=sqrt(max(0.,z*(2.*R+z)));
  float edge=-rho/(R+z);
  float b=(R+z)*max(mu,edge);
  float room=(${$.top}.-z)*(2.*R+${$.top}.+z);
  float way=sqrt(b*b+room)-b;
  float low=${$.top}.-z;
  float far=rho+${Math.sqrt($.top*(2*$.radius+$.top)).toFixed(4)};
  vec2 p=vec2((way-low)/max(.001,far-low),rho/${Math.sqrt($.top*(2*$.radius+$.top)).toFixed(4)});
  return smoothstep(-.0046,.0046,mu-edge)*textureLod(airBeam,airCell(p,vec2(${gs}.,${_s}.)),0.).rgb;
}
vec3 airSoftAt(float z,float mu){
  vec2 p=vec2(.5+.5*sign(mu)*sqrt(abs(mu)),sqrt(clamp(z/${$.top}.,0.,1.)));
  return .01*textureLod(airBounce,airCell(p,vec2(${vs}.,${ys}.)),0.).rgb;
}
float airRise(float z,float h,float t){
  float r=${$.radius}.+z;
  float k=t*(t+2.*r*h);
  return max(0.,z+k/(sqrt(max(0.,r*r+k))+r));
}
vec3 airLoss(float z){
  return vec3(${bs($.rayleigh)})*exp(-z*.125)+aerosolLoss*exp(-z*.8333333)
    +vec3(${bs($.ozone)})*max(0.,1.-abs(z-25.)*.0666667);
}
// Distance to the ground, or to the top of the atmosphere.
vec2 airEnd(float z,float h){
  float r=${$.radius}.+z;
  float b=r*h;
  float down=z*(${2*$.radius}.+z);
  float k=b*b-down;
  if(h<0.&&k>=0.)return vec2(down/(sqrt(k)-b),1.);
  return vec2(sqrt(b*b+(${$.top}.-z)*(${2*$.radius+$.top}.+z))-b,0.);
}
vec3 airPass(float z,float h,float span){
  vec3 depth=vec3(0.);
  for(int i=0;i<8;i++){
    float u=(float(i)+.5)*.125;
    depth+=airLoss(airRise(z,h,span*u*u))*(u*.25*span);
  }
  return exp(-depth);
}
// Light scattered towards the eye between two distances on a ray. h, s and
// mu are the cosines up-view, up-sun and view-sun.
vec3 airGlow(float z,float h,float s,float mu,float begin,float finish,int count){
  const float g=${$.g};
  float ray=.0596831*(1.+mu*mu);
  float mie=.07957747*(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5);
  float r=${$.radius}.+z;
  vec3 total=vec3(0.);
  vec3 through=vec3(1.);
  if(begin>0.)through=airPass(z,h,begin);
  for(int i=0;i<40;i++){
    if(i>=count)break;
    float a=float(i)/float(count);
    float b=float(i+1)/float(count);
    float dt=(finish-begin)*(b*b-a*a);
    float t=begin+(finish-begin)*a*a+.5*dt;
    float y=airRise(z,h,t);
    float sunUp=(r*s+t*mu)/(${$.radius}.+y);
    vec3 clean=vec3(${bs($.rayleigh)})*exp(-y*.125);
    vec3 dust=aerosolLoss*exp(-y*.8333333);
    vec3 loss=clean+dust+vec3(${bs($.ozone)})*max(0.,1.-abs(y-25.)*.0666667);
    dust*=${$.scatteringAlbedo};
    vec3 kept=exp(-loss*dt);
    vec3 light=(clean*ray+dust*mie)*airSunAt(y,sunUp)+(clean+dust)*airSoftAt(y,sunUp);
    total+=through*light*(vec3(1.)-kept)/loss;
    through*=kept;
  }
  return total*airGain;
}
// A closed deck removes the direct light below it. What is left is dim and
// nearly colourless. Above the deck the air is clear again.
vec3 airUnderDeck(vec3 light,float cover,float above){
  float grey=dot(light,vec3(.2126,.7152,.0722));
  return mix(light,grey*vec3(.46,.5,.58),cover*(1.-above));
}
`,Ss=Object.freeze({size:32,slices:24,far:120}),{size:Cs,slices:ws,far:Ts}=Ss,Es=`
precision highp float;
varying vec2 uvSky;
uniform mat4 airUnproject;
uniform vec3 solarDir,skyAxis,airForward;
uniform float heightASL,cloud;
${xs}
void main(){
  float column=uvSky.x*${ws}.;
  float layer=floor(column);
  vec2 p=(vec2(fract(column),uvSky.y)*${Cs}.-.5)/${Cs-1}.;
  vec4 q=airUnproject*vec4(p*2.-1.,.5,1.);
  vec3 ray=normalize(q.xyz/q.w);
  float z=max(.0005,heightASL*.001);
  float h=dot(skyAxis,ray);
  float part=(layer+1.)/${ws}.;
  float slant=1./max(.01,dot(ray,airForward));
  float span=min(part*part*${Ts}.*slant,airEnd(z,h).x);
  vec3 glow=airGlow(z,h,dot(skyAxis,solarDir),dot(solarDir,ray),0.,span,14);
  glow=airUnderDeck(glow,.85*smoothstep(.5,.96,cloud),smoothstep(.5,1.2,z));
  gl_FragColor=vec4(glow,dot(airPass(z,h,span),vec3(.3333333)));
}`,Ds=`
uniform sampler2D airVolume;
vec4 awAir(vec2 screen,float depthMetres){
  float w=sqrt(clamp(depthMetres*${(.001/Ts).toExponential(8)},0.,1.))*${ws}.;
  float upper=clamp(ceil(w),1.,${ws}.);
  // Near the camera the light grows in proportion to the depth.
  float t=clamp((w*w-(upper-1.)*(upper-1.))/(2.*upper-1.),0.,1.);
  vec2 cell=(clamp(screen,0.,1.)*${Cs-1}.+.5)/${Cs}.;
  vec4 b=texture2D(airVolume,vec2((cell.x+upper-1.)/${ws}.,cell.y));
  vec4 a=vec4(0.,0.,0.,1.);
  if(upper>1.5)a=texture2D(airVolume,vec2((cell.x+upper-2.)/${ws}.,cell.y));
  return mix(a,b,t);
}
vec3 awAerial(vec3 surface,vec2 screen,float depthMetres){
  vec4 air=awAir(screen,depthMetres);
  return surface*air.a+air.rgb;
}
`;function*Os(e,[t,n],r){let i=new Uint16Array(e.length);for(let t=0;t<e.length;t++)t&1023||(yield),i[t]=_.toHalfFloat(t%4==3?1:e[t]*r);let a=new k(i,t,n,q,C);return a.minFilter=a.magFilter=o,a.needsUpdate=!0,a}async function ks(e,{makePass:t,target:n,uniforms:r,vertex:i}){let a=await Ge(Os(e.beam,Ri.beam,1)),s=await Ge(Os(e.bounce,Ri.bounce,100)),c=n({type:C,depthBuffer:!1,stencilBuffer:!1,minFilter:o,magFilter:o});c.setSize(Cs*ws,Cs);let d=new H,f=new H,p=new H,m=new l,h=new l,g=ki(e),_={airBeam:{value:a},airBounce:{value:s},airGain:r.airGain,aerosolLoss:{value:new l().fromArray(g.extinction)},groundAlbedo:{value:g.groundAlbedo}},v=t({...r,..._,airUnproject:{value:d},airForward:{value:h}},Es,i,`air`),y=new F,b=new u(-1,1,1,-1,0,1);y.add(v);let x=NaN,S=NaN,w=NaN;return{uniforms:_,host:{airVolume:{value:c.texture}},invalidate(){x=NaN},release(){c.dispose(),x=NaN},draw(e,t){p.copy(t.matrixWorldInverse).invert().setPosition(0,0,0),d.multiplyMatrices(p,t.projectionMatrixInverse),h.setFromMatrixColumn(p,2).normalize().negate();let n=r;x===n.heightASL.value&&S===n.cloud.value&&w===_.airGain.value&&f.equals(d)&&m.equals(n.solarDir.value)||(e.setRenderTarget(c),e.render(y,b),x=n.heightASL.value,S=n.cloud.value,w=_.airGain.value,f.copy(d),m.copy(n.solarDir.value))},dispose(){v.geometry.dispose(),v.material.dispose(),c.dispose(),a.dispose(),s.dispose()}}}const As=.0061,js=Object.freeze({stop:126,extinction:.06,broad:.098}),Ms=[.009,.015,.037],Ns=[.003,.0075,.026],Ps=Math.PI*As*As,Fs=aa(null,-.19);function Is(e,t,n,r,i){if(t>.15)return 1;let a=Math.min($.top,Math.max(0,e*.001)),o=Math.sqrt(a*(2*$.radius+a))/($.radius+a),s=Math.min(1,(t+o)/As);if(s<=-1)return 0;let c=Math.sqrt(1-s*s),l=Math.acos(-s)+s*c;return Li(a,t+2*As*c**3/(3*l),48,i,0,r),l/Math.PI*Math.min(1,n*i[0]/(Ps*21))}const Ls=.012,Rs=(.75*Math.PI/180)**2,zs=1-$.scatteringAlbedo*$.g**2,Bs=$.g/(1+$.g),Vs=3*Bs,Hs=2.5*Bs*Bs;function Us(e,t,n,r,i){Li(t,n,48,e,0,i);for(let t=0;t<3;t++)e[t]*=r/(4*Math.PI)}function Ws(e,t,n,r,i,a){Us(e,n,r,i,a);for(let o=0;o<2;o++){let s=3*o;if(r>-.13&&r<.25){let e=Ls*Math.min(1,(.25-r)*10);Li(n,r+(o?e:-e),48,t,s,a);for(let e=0;e<3;e++)t[s+e]*=i/(4*Math.PI)}else t.set(e,s)}}function Gs(e){return e<=25?Math.max(0,e-10)**2/30:15-Math.max(0,40-e)**2/30}function Ks(e,t,n,r,i,a){let o=Math.min(n,r),s=Math.abs(r-n),c=-8*Math.exp(-o/8)*Math.expm1(-s/8),l=-1.2*Math.exp(-o/1.2)*Math.expm1(-s/1.2),u=Math.abs(Gs(n)-Gs(r));for(let r=0;r<3;r++){let o=c*$.rayleigh[r]+u*$.ozone[r];a?e[t+r]=o+zs*l*i.extinction[r]:s>1e-6?e[t+r]=.001*(o+l*i.extinction[r])/s:e[t+r]=.001*($.rayleigh[r]*Math.exp(-n/8)+i.extinction[r]*Math.exp(-n/1.2))}}const qs=[Math.sqrt(1/6),Math.sqrt(.5),Math.sqrt(5/6)],Js=[.92387953,.38268343,-.38268343,-.92387953],Ys=[1.474,1.8504,1.91198].map(e=>e/1.553),Xs=[3,1,2],Zs=[...$.rayleigh,$.rayleigh[0]*(630/680)**4],Qs=[...$.ozone,65e-5];function $s(e,t){e.fraction=Math.exp(-.785*t/8);for(let t=0;t<3;t++){let n=8*e.fraction*Zs[Xs[t]],r=e=>Math.exp(-.5*n/e);e.escape[t]=.17392742*(r(.06943184)+r(.93056816))+.32607258*(r(.33000948)+r(.66999052)),e.back[t]=.5*(1-Math.exp(-2*n))}}const ec=Array.from({length:12},(e,t)=>{let n=(t+.5)/12,r=-8*Math.log(1-n);return{z:r,molecules:8*n,dust:1.2*(1-Math.exp(-r/1.2)),ozone:Gs(r)}});function tc(e,t,n,r,i){e.fill(0);for(let{z:n,molecules:a,dust:o,ozone:s}of ec){Li(n,t,32,i,0,r);for(let t=0;t<4;t++){let n=r.rayleigh[t],c=n*i[t];e[t]+=c,e[t+4]+=c*(a*n+o*r.extinction[t]+s*r.ozone[t])}}for(let t=0;t<4;t++)e[t+4]/=e[t]||1,e[t]*=8/ec.length*n*3/(16*Math.PI)}function nc(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}const rc=Math.log(1-$.g),ic={escape:[],back:[]};$s(ic,0);const ac=e=>nc(.06,.53,e),oc=e=>Math.log(Math.max(.001,1-e));function sc(e,t,n,r,i){let{profile:a,sky:o,clear:s,moments:c,upper:l,gas:u,surface:d}=i,{diffuse:f,screen:p,column:m,crest:h,fairDay:g,returnDepth:_,aerosol:v}=e,y=ac(r),b=nc(0,1-zs,y),x=1-b,S=b*y*(.75-a.groundAlbedo),C=1-g,w=1.2*(1-Math.exp(-n/1.2));p[1]=1/Math.max(.15,t),p[2]=nc(-.02,.04,t),p[0]=oc(y)+x*p[2]*rc;let T=p[2]*(1-Math.exp(p[0]*(p[1]+1.5)));for(let e=0;e<3;e++){if(f[e]=s[e],!T){m[e]=m[e+3]=m[e+6]=v[e]=0,_[e]=8*$.rayleigh[e];continue}let n=S*(.5*o[e]+2*Math.max(t,0)*h[e]),r=.5*(1-Math.exp(-16*$.rayleigh[e])),i=Math.fround(Math.max(0,s[e]+n)/(1-S*r)),p=Xs[e],y=Ys[e],E=s[e]*(b+x/ic.escape[e])+n*l.fraction/l.escape[e],D=Math.max(0,E)/(1-S*l.back[e]);m[e]=C*c[e]+g*y*c[p],m[e+3]=C*c[e+4]+g*c[p+4];let O=x*1.2*(C*a.extinction[e]+g*u.extinction[p]),k=8*(C*$.rayleigh[e]+g*Zs[p])+O*zs,A=1-O*(1-$.scatteringAlbedo)/k;m[e+6]=(C*i+g*y*D)*A,_[e]=k;let j=C*d[e]+g*y*d[p],M=O*$.scatteringAlbedo*(1-$.g**2);v[e]=Math.min(m[e+6],j*M/k);let N=b*c[e]+x*m[e],P=b*i+x*m[e+6],F=b*8*$.rayleigh[e]+x*k,I=Math.max(0,b*c[4+e]+x*m[e+3]-w*a.extinction[e]),L=0;for(let n of qs){let r=1/Math.sqrt(n*n+.0025),i=n*n*t*t+.5*(1-n*n)*(1-t*t),a=Vs*n*t+Hs*(3*i-1),o=P+x*v[e]*a;L+=N*(1+i)*r*Math.exp(-I*r)+o*(1-Math.exp(-F*r))}f[e]+=T*(L/qs.length-s[e])}}function cc(e){let t=ki(e),n={extinction:t.extinction.map(e=>zs*e)},r={rayleigh:Zs,ozone:Qs,extinction:[...t.extinction,t.extinction[0]*(630/680)**1.3]},i={fraction:1,escape:[1,1,1],back:[0,0,0]},a=/* @__PURE__ */ new Float32Array(8),o=$.rayleigh.map(e=>8*e),s=[0,0,0],c=[0,0,0],l=[0,0,0],u=[0,0,0],d=[0,0,0],f=[0,0,0,0],p=[0,0,0],m=[0,0,0],h=[0,0,0],g=/* @__PURE__ */ new Float32Array(9),_=/* @__PURE__ */ new Float32Array(9),v=/* @__PURE__ */ new Float32Array(9),y=[0,0,0],b=[0,0,0,0],x=[0,0,0],S=[0,0,0],C=[0,0,0,0],w=[0,0,0],T={profile:t,sky:x,clear:S,moments:a,upper:i,gas:r,surface:C},E={fairDay:0,aureole:310,returnDepth:o,aerosol:w,column:v,eyeLoss:y,screen:b,beam:s,broad:p,base:m,crest:h,middle:c,ice:l,midPaths:g,icePaths:_,diffuse:u,horizon:d,gain:0,loss:0,disc:0,nightGain:0,sheetDepth:0},D,O,k,A,j,M,N,P;return function(o,u,v,w=!1,F,I=0,L=0,R=0){let ee=nc(0,.15,L),z=Math.max(nc(.5,.64,I),ee),B=z===1?I:R+(I-R)*z,V=E.fairDay;E.fairDay=nc(.12,.32,o)*(1-nc(.4,.64,B))*(1-ee);let H=$.scatteringAlbedo*1.2*t.extinction[1]/Math.max(.15,o),U=Rs*(1+4*H);E.aureole=1/((1-E.fairDay)/310+.5*E.fairDay*U);let W=F?.x??gi(u),G=F?.y??_i(u),K=.55*u,q=Math.max(0,v*.001),te=o!==D||O!==u,ne=k!==v;o!==D&&(E.gain=aa(null,o));let re=E.gain;if(o!==D||ne){E.disc=Is(v,o,re,t,f);let e=Math.sqrt(q*(2*$.radius+q))/($.radius+q),n=nc(-.0061,As,-o-e);E.sheetDepth=n*$.scatteringAlbedo*t.extinction[1]*1.2*Math.exp(-q/1.2)}if(O!==u&&$s(i,u),(ne||O!==u)&&(Ks(y,0,K,q,t,!1),E.loss=y[1],k=v),w?(o===D&&A&&j===W||Ws(c,g,W*.001,o,re,t),(ne||!A||j!==W)&&Ks(g,6,W*.001,q,t,!0)):A&&(c.fill(0),g.fill(0)),(o!==D||M!==G)&&Ws(l,_,G*.001,o,re,t),(ne||M!==G)&&Ks(_,6,G*.001,q,t,!0),A=w,j=W,M=G,te&&(Us(s,K,o,re,t),Us(p,K,o,re,n),Us(m,.307*u,o,re,t),Us(h,.785*u,o,re,t),O=u),o!==D){D=o,o>-.02&&tc(a,o,re,r,f),E.nightGain=Math.min(1,re/Fs),Sa(e.daylight,0,o,0,d),x.fill(0);for(let t of qs)for(let n of Js){Sa(e.daylight,t,o,n,f);for(let e=0;e<3;e++)x[e]+=f[e]}Li(0,o,48,f,0,r);for(let e=0;e<4;e++)C[e]=f[e]*re/(4*Math.PI);for(let e=0;e<3;e++){x[e]*=re/(qs.length*Js.length);let n=t.groundAlbedo*(x[e]+re*f[e]*Math.max(0,o)/Math.PI);S[e]=.5*(x[e]+n),d[e]*=re}}if((te||P!==B||V!==E.fairDay)&&(P=B,sc(E,o,K,B,T)),te||N!==I){N=I;let e=oc(ac(I));b[3]=b[2]*(1-Math.exp(e*(b[1]+1.5)))}return E}}const lc=`
vec3 nightAir(float h,float above){
  return mix(vec3(${Ms}),vec3(${Ns}),max(above,smoothstep(.0,.16,h)))*airNight;
}
float sunPower(){return (1.-night)*lightMix.x*(1.-.86*rainfall)*(1.-.62*snowfall);}
vec3 beamColour(){
  return airSun;
}
float glint(float angleCos,float radius,float blur){
  return smoothstep(cos(radius+blur),cos(max(.0004,radius-blur)),angleCos);
}
// High ice fibres stretch across whole weather systems. Two slightly
// different shears prevent a rigid stripe from sliding over the cumulus.
float iceVeil(vec3 ray,float h,float t){
  if(t<=0.)return 0.;
  // Scale the world position, including observer motion, so the
  // pattern stays anchored to the sheet as the camera moves.
  vec3 p=(origin+ray*t+flow*2.16)*(.00024*1550./sheetHeights.y);
  vec2 bend=cloudGrain(p*.48,0.);
  vec3 u=vec3(.69*p.x+.58*p.z,p.z-.37*p.x,.38*p.y);
  u.y+=bend.g*.047+.018*bend.r;
  u.z+=bend.g*.04;
  vec2 threads=cloudGrain(u*vec3(.87,4.7,2.8),.05);
  vec2 ripples=cloudGrain(u*vec3(2.31,13.4,6.41),.37);
  float folds=.42*bend.g+.32*threads.g+.26*ripples.r;
  return smoothstep(.504,.751,folds)*smoothstep(.338,.624,bend.g)*smoothstep(.02,.43,h);
}
`,uc=`
uniform vec3 cloudBeam,broadBeam,baseBeam,crestBeam,iceBeam,skyDiffuse;
uniform mat3 icePaths;
uniform vec2 sheetHeights;
uniform float airNight,fairDay,aureole;
uniform mat3 airColumn;
uniform vec3 returnDepth,aerosolReturn;
uniform vec4 bankScreen;
float bankShade(){return bankScreen.w*(1.-smoothstep(baseHeight,topHeight,heightASL));}
// Apply the same angular response to the ground table and altitude
// solver. The local cloud march later composites water over this sky.
vec3 directionalSky(vec3 full,float h,float mu){
  if(bankScreen.z<=0.||h<=0.||heightASL>=topHeight)return full;
  float path=inversesqrt(h*h+.0025);
  float exposed=exp(bankScreen.x*min(10.,bankScreen.y+path));
  float cone=inversesqrt(1.+aureole*max(0.,1.-mu));
  float overlap=cone*cone*cone;
  float shade=bankScreen.z*(1.-exposed)*(1.-exp(-23.*h))*
    (1.-smoothstep(baseHeight,topHeight,heightASL));
  float square=mu*mu;
  vec3 single=airColumn[0]*((1.+square)*path)*exp(-airColumn[1]*path);
  float phase=${Vs}*mu+${Hs}*(3.*square-1.);
  vec3 bounce=(airColumn[2]+aerosolReturn*phase)*(1.-exp(-returnDepth*path));
  // A shared opening admits extra forward scatter. In very clean air
  // the clear column can be dimmer than the cloud return. Keep that
  // diffuse source across the solar direction to avoid a dark ring.
  vec3 gap=single+bounce;
  vec3 diffuse=max(gap-full,vec3(0.));
  return mix(full,gap,shade*(1.-overlap))+diffuse*(shade*fairDay*overlap);
}
vec3 sheetSun(vec3 centre,mat3 paths,float altitude,float distance,float mu,float relief){
  float s=dot(solarDir,skyAxis);
  if(s>=.25||s<=-.13)return centre;
  float r=${$.radius*1e3}.+altitude;
  float delta=(distance*mu+(heightASL-altitude)*s)/r;
  float dip=sqrt(altitude*(${2*$.radius*1e3}.+altitude))/r;
  // To first order, a fractional height change shifts the tangent
  // by half as much in angular units (dip is proportional to sqrt(z)).
  delta+=.5*relief*dip;
  float visible=smoothstep(-.0046,.0046,s+delta+dip);
  vec3 lateral=delta>0.?paths[1]:paths[0];
  // Square-root interpolation follows the steep extinction around
  // the shadow and keeps blocked beams exactly zero.
  vec3 beam=mix(sqrt(centre),sqrt(lateral),min(1.,abs(delta)/${Ls}));
  return visible*beam*beam;
}
vec3 throughAir(vec3 background,vec3 source,vec3 depth,float altitude,float distance){
  float mass=distance/max(1.,abs(altitude-heightASL));
  return mix(background,source,exp(-mass*depth));
}
`,dc=`
uniform highp sampler3D daylightAir;
uniform float airGain;
uniform vec3 clearLoss;
vec3 clearAir(float h,float mu,float elevation){
  const vec3 size=vec3(${va.view}.,${va.sun}.,${va.back}.);
  float v=clamp(h,0.,1.),s=clamp(elevation,-1.,1.);
  float axis=inversesqrt(max(1.e-7,(1.-v*v)*(1.-s*s)));
  float az=clamp((mu-h*s)*axis,-1.,1.);
  vec2 sine=vec2(v,abs(s));
  vec2 root=sqrt(sine);
  vec2 p=root/(root+sqrt(vec2(1.)-sine));
  float day=${va.below}.+${va.sun-va.below-1}.*sign(s)*p.y;
  vec3 coord=vec3((size.x-1.)*p.x,day,(size.z-1.)*sqrt(.5-.5*az));
  vec3 l=texture(daylightAir,(coord+.5)/size).rgb;
  return l*l*l*(${va.range.toFixed(2)}*airGain);
}
`,fc=`  float z=max(.0005,heightASL*.001);
  float above=smoothstep(.5,1.2,z);
  vec2 finish=airEnd(z,h);
  vec3 col=airGlow(z,h,s,mu,0.,finish.x,32);
  if(finish.y>.5){
    // Bare ground of the planet, for views past the host's terrain.
    float rise=(${$.radius}.*s+finish.x*mu)/${$.radius}.;
    col+=airPass(z,h,finish.x)*airGain*groundAlbedo*
      (airSunAt(0.,rise)*max(0.,rise)*.31830989+airSoftAt(0.,rise));
  }
`;function pc(e,t){let n=e?xs:dc,r=e?`airUnderDeck(col,rain*.85,above)`:`mix(col,vec3(.164,.204,.295)*(1.-night),rain*.85)`,i=t?e?`  if(finish.y<.5)col+=sheetGlow(h,mu);
`:`  col+=sheetGlow(h,mu);
`:``;return uc+(t?ss:``)+`
uniform vec3 airSun;
${n}${lc}
vec3 skyLight(vec3 ray,float h,float mu,float pixelAngle){
  float rain=smoothstep(.5,.96,cloud);
  float s=dot(solarDir,skyAxis);
${e?fc:`  float above=0.;
  vec3 col=clearAir(h,mu,s);
`}  col=directionalSky(col,h,mu);
  col=${r};
  col+=nightAir(h,above);
  col=mix(col,horizonColor,rain*(1.-above)*(1.-smoothstep(-.062,.156,h)));
${i}  if(h>0.&&night>.01){
    float lunar=dot(ray,moonDir);
    float haloMoon=.22*pow(max(lunar,0.),148.)+.082*pow(max(lunar,0.),21.);
    float disc=glint(lunar,.021,pixelAngle);
    float albedo=0.;
    if(disc>0.){
      vec3 tangent=(ray-moonDir*lunar)/.021;
      float nz=sqrt(max(0.,1.-dot(tangent,tangent)));
      vec3 surface=tangent-nz*moonDir;
      vec2 mare=cloudGrain(surface*.285,1.3);
      albedo=(.68+.46*nz)*(.42+.64*smoothstep(.21,.62,mare.g)+.22*mare.r);
    }
    col+=lightMix.y*night*smoothstep(.015,.18,h)*(
      vec3(.54,.69,.97)*haloMoon+vec3(1.,.964,.86)*disc*albedo*1.84);
  }
  return col;
}
`+(t?``:`
vec4 highIce(vec3 ray,float h,float t,float mu,vec3 background){
  if(h>.02&&cloud>0.){
    float wisps=iceVeil(ray,h,t);
    vec3 beam=sheetSun(iceBeam,icePaths,sheetHeights.y,t,mu,0.);
    vec3 shine=skyDiffuse+beam*1.65+vec3(.024,.039,.079)*night;
    shine=throughAir(background,shine,icePaths[2],sheetHeights.y,t);
    float strength=mix(.014,.054,smoothstep(.265,.64,cloud));
    return vec4(shine,wisps*strength*smoothstep(.0,.06,cloud)*(1.-.88*smoothstep(.5,.96,cloud)));
  }
  return vec4(0.);
}
`)}const mc=`
vec4 cloudPhase(float mu){
  float forward=max(0.,mu),squared=forward*forward;
  // A photon already deflected by haze has a wider distribution at
  // its first water droplet. Convolve the two angular distributions.
  float halo=.87*cloudLobe(mu,${.765*$.g})+.13*cloudLobe(mu,${-.295*$.g});
  return vec4(firstPhase(mu),squared*squared*squared,squared,halo);
}
`,hc=e=>`
vec3 lightCloud(float depth,float density,float h,vec4 phase,float front,float sunGain,float ceiling){
  float body=smoothstep(.0,.56,density);
  vec3 penetration=exp(-depth*vec3(1.,${e?`(.493-.095*body)*(1.-.216*phase.z)`:`.376`},${js.broad}));
  float rim=phase.y*(1.55-.76*density);
  float spread=(1.68+.72*rim)*body+.65*(1.-penetration.x);
  vec3 beam=mix(baseBeam,crestBeam,clamp(h,0.,1.));
  vec3 first=beam*(phase.x*penetration.x)+(broadBeam-cloudBeam)*(phase.w*penetration.y);
  vec3 deep=mix(broadBeam,skyDiffuse,.5*(1.-penetration.y));
  vec3 scattered=first+broadBeam*(spread*penetration.y)+deep*(.36*body*penetration.z);
  float open=smoothstep(.026,.68,h);
  float shadow=1.-.42*smoothstep(.15,.83,ceiling);
  vec3 ambient=skyDiffuse*mix(1.,.51+.74*open,body)*shadow;
  vec3 light=ambient*(1.-front*.24)+scattered*sunGain;
  float lead=smoothstep(.57,.97,cloud);
  light*=1.-.43*lead;
  light*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(penetration.y*.72+.22*h+rim*.09*penetration.y));
  return mix(light,lunar,night);
}
`,gc=(e,t)=>`
vec3 lightCloud(float depth,float density,float h,vec4 phase,float front,float sunGain,float ceiling${t?`,float skyWeight`:``}){
  float bank=strata.z*smoothstep(.31,.73,cloud);
  float floorLight=smoothstep(.07,.59,h);
  float lid=smoothstep(.04,.88,ceiling);
  float dusk=1.-smoothstep(.0,.25,dot(solarDir,skyAxis));
  float profile=smoothstep(.0,.56,density);
  float stretch=${e?`1.-1./layerScale`:`0.`};
  depth*=1.+.67*stretch;
  float soft=exp(-depth*(.443-.122*profile)*(1.-.27*phase.z));
  float through=exp(-depth);
  float rim=phase.y*(1.48-.88*density);
  float spread=(1.85+rim*(.87-.43*strata.z))*profile+.65*(1.-through);
  float body=1.-.81*bank*(.43+.57*lid);
  ${t?`// A remote shadow still receives light from other directions.
  // Approximate the lower hemisphere with the ground return. Split
  // the upper one between the horizon, open sky and sunlit neighbours.
  // The broader order still penetrates according to the local column.
  vec3 fill=skyDiffuse;
  if(skyWeight<1.){
    vec3 ground=(baseBeam*(4.*max(0.,dot(solarDir,skyAxis)))+.54*skyDiffuse)*groundAlbedo;
    float skyView=(1.-lid)*(.42+.58*floorLight);
    vec3 overhead=mix(.5*broadBeam,skyDiffuse,skyView);
    vec3 shade=.5*ground+.25*horizonColor+.125*overhead+broadBeam*(.15+.115*soft);
    fill=mix(shade,skyDiffuse,skyWeight);
  }
  vec3 ambient=fill`:`vec3 ambient=skyDiffuse`}*mix(1.,.51+.82*floorLight,profile);
  ambient*=mix(vec3(1.),vec3(.36,.66,.82),bank);
  ambient*=body*(1.-.42*lid);
  vec3 sun=mix(baseBeam,crestBeam,clamp(h,0.,1.));
  float gain=sunGain*(1.23-.43*bank-.33*stretch)*(.89+.11*density-.23*stretch*(1.-profile));
  vec3 first=sun*(phase.x*through)+(broadBeam-cloudBeam)*(phase.w*soft);
  vec3 deep=mix(broadBeam,skyDiffuse,.5*(1.-soft));
  vec3 beam=(first+broadBeam*(soft*spread)+deep*(.36*profile*exp(-.14*depth)))*gain*mix(.53,1.,body);
  beam*=mix(vec3(1.),vec3(1.,.735,.234),.89*bank*(1.-dusk));
  beam*=1.-.61*strata.z*dusk;
  beam*=mix(vec3(1.),vec3(.29,.52,.78),bank*(1.-soft));
  float underside=1.-smoothstep(.115,.187+.176*strata.x,h);
  beam*=1.-(.86-.74*strata.z)*underside*(.58+.42*density);
  vec3 diffuse=skyDiffuse*(.45+.44*floorLight+.25*soft);
  vec3 lit=ambient+beam*exp(-2.36*midCover)+diffuse*midCover*(1.-.49*bank);${e?`
  if(greenCast>0.){
    // The bright strip along the horizon reaches the lowest folds only.
    // This is what models the underside of a dark shelf.
    float low=1.-smoothstep(.02,.27,h);
    lit*=1.-.45*greenCast*bank*(1.-low)*(1.-floorLight);
    lit+=greenCast*bank*horizonColor*low*low*(.3+1.05*(1.-profile))*(1.-.5*lid);
    lit*=mix(vec3(1.),vec3(.84,1.09,.8),greenCast);
  }`:``}
  lit*=mix(vec3(1.),vec3(.49,.64,.823),rainfall);
  vec3 lunar=mix(vec3(.008,.015,.037),vec3(.057,.082,.149),
    lightMix.y*(soft*.72+.22*h+rim*.09*through));
  return mix(lit,lunar,night);
}
`,_c=(e,t,n=0)=>mc+(e?gc(t,n):hc(t)),vc=`
uniform sampler2D cloudShadeMap;
uniform vec3 cloudCentre,cloudAxisU,cloudAxisV;
uniform float cloudStrength;
vec2 sunGrid(vec3 p){
  vec3 v=p-cloudCentre;
  return vec2(dot(v,cloudAxisU),dot(v,cloudAxisV));
}
float cloudShade(vec2 uv,float blur){
  return textureLod(cloudShadeMap,uv+.5,blur).r;
}
float cloudShadow(vec3 p){
  vec2 uv=sunGrid(p);
  float nearGrid=1.-smoothstep(.428,.495,max(abs(uv.x),abs(uv.y)));
  return cloudStrength*nearGrid*cloudShade(uv,.65);
}
`,yc=1920,bc=`vec3(groundWind.x,0.,groundWind.y)*23.`,xc=e=>`
vec2 rainAlongGround(vec2 cell){
  if(rainFront<.001||heightASL>=baseHeight)return vec2(0.);
  vec3 start=origin+flow+fieldBias+(baseHeight-heightASL)*skyAxis-(${bc});
  vec3 leg=(sunAcross*cell.x+cross(skyAxis,sunAcross)*cell.y)*${2*yc}.;
  float sum=0.,body=0.;
  for(int j=0;j<7;j++){
    float u=(float(j)+.5)/7.;
    vec3 p=start+leg*u;
    vec4 field=textureLod(weatherFieldMap,weatherUV(p),0.);
    float core=rainCell(field.a);
    ${e?`if(showerCell.z>0.)core=showerSource(origin.xz+leg.xz*u-groundWind*23.);`:``}
    if(stormTiming.y>0.)core=mix(core,stormRain(origin.xz+leg.xz*u),stormTiming.y);
    vec2 wisps=cloudGrain(p/784.,.79);
    float streak=.36+.64*smoothstep(.22,.62,.65*wisps.g+.35*wisps.r);
    body=core*streak;
    sum+=body;
  }
  return vec2(body,1.-exp(-.000306*sum*length(leg)))*rainFront;
}
`,Sc=`
vec2 groundShower(vec3 leg){
  vec3 u=normalize(cloudAxisU);
  vec3 v=cross(vec3(0.,1.,0.),u);
  vec2 side=vec2(dot(leg,u),dot(leg,v));
  float m=length(side);
  vec2 uv=side*(.5/max(${yc}.,m*1.013))+.5;
  return textureLod(cloudShadeMap,uv,.35).ba;
}
vec3 rainDistanceColour(vec3 horizon,float core,float air){
  return horizon*(vec3(.83,.848,.86)-vec3(.32,.288,.253)*core+.135*air);
}
`,Cc=`
vec3 showerLight(vec3 background,vec3 ray,float h,float mu,float reach,float clear){
  float wet=max(rainFront,.66*snowfall);
  if(wet<.001||reach<1.||heightASL>=baseHeight)return background;
  vec3 start=origin+flow+fieldBias;
  vec3 sweep=${bc};
  float span=min(3350.,reach);
  float thickness=0.,shaft=0.;
  float behind=0.;
  // Keep the rays aligned with the column at the base. The last part
  // of the fall follows the low wind. Strong cores reach the earth and
  // weak wisps evaporate higher up. A continuous weight avoids popping
  // as the camera passes the toe of a shaft.
  for(int j=0;j<5;j++){
    float d=(float(j)+.5)*(.2*span);
    float below=-layerDepth*cloudLevel(d,h,heightASL);
    float fallen=clamp(below/baseHeight,0.,1.);
    vec3 p=start+ray*d+skyAxis*below-sweep*fallen;
    vec4 source=textureLod(weatherFieldMap,weatherUV(p),0.);
    float water=rainCell(source.a);
    if(stormTiming.y>0.){
      vec2 foot=origin.xz+ray.xz*d+sweep.xz*(1.-fallen);
      water=mix(water,stormRain(foot),stormTiming.y);
    }
    float density=water*(.31+.69*smoothstep(.22,.96,water+source.r*.52-.32*fallen));
    float fades=smoothstep(.03,.46,water+.37-.53*fallen);
    float fade=smoothstep(64.,293.,d)*(1.-smoothstep(1530.,3450.,d));
    // wisps are stretched down the falling column, never painted in
    // screen coordinates. Integrate their contribution before tonemapping.
    vec2 wisps=cloudGrain((p+skyAxis*below*.077)/784.,clamp(d*.00064,0.,2.2));
    float strands=.24+1.01*smoothstep(.26,.64,.65*wisps.g+.35*wisps.r);
    float slice=density*fades*strands*fade;
    thickness+=slice;
    shaft+=slice*(1.-water);
    behind+=slice*smoothstep(250.,1700.,d);
  }
  float depth=wet*span*.000348*thickness;
  float light=shaft/max(.001,thickness),farAir=behind/max(.001,thickness);
  float rim=pow(max(0.,mu),7.)*sunPower();
  vec3 mist=horizonColor*(vec3(.39,.437,.48)+.46*farAir+.43*light);
  mist+=beamColour()*rim*(.17+.54*light);
  // Retain a cooler, almost opaque mass directly below dark cloud.
  float amount=(1.-exp(-depth))*(1.-.52*clear)*(1.-.77*haze);
  return mix(background,mist,amount);
}
`,wc=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``);function Tc(e,t=!1,n=!1,r=!1){return e?`
uniform highp sampler3D formLightGrid;
uniform vec4 formAtlas,formFade;
${t?``:`uniform vec4 formEdge;
uniform float formRelief;
`}${wc(e,e=>`${t?``:`uniform highp sampler3D formData${e};
uniform highp sampler3D formBounds${e};
uniform vec4 formGrain${e},formCells${e};
`}uniform vec4 formCentre${e},formScale${e},formMap${e};
uniform vec2 formTurn${e};
`)}
// Bearing is clockwise from -Z. Do not normalize the transformed ray:
// the slab parameters must remain world metres under non-uniform scale.
vec3 formLocal(vec3 p,vec2 turn,vec3 scale){
  return vec3(dot(p.xz,turn),p.y,p.z*turn.x-p.x*turn.y)*scale;
}
vec2 formInterval(vec3 p,vec3 dir){
  vec3 safe=mix(vec3(-1.),vec3(1.),step(vec3(0.),dir))/max(abs(dir),vec3(1.e-12));
  vec3 a=-p*safe;
  vec3 b=(vec3(1.)-p)*safe;
  vec3 lo=min(a,b),hi=max(a,b);
  return vec2(max(lo.x,max(lo.y,lo.z)),min(hi.x,min(hi.y,hi.z)));
}
vec4 formGrid(vec3 q,vec4 box){
  vec3 cell=clamp(q*box.xyz,vec3(.5),box.xyz-.5);
  cell.z+=box.w;
  vec4 v=textureLod(formLightGrid,cell*formAtlas.xyz,0.);
  return vec4((exp2(v.r*16.)-1.)/64.,v.g,v.b,(exp2(v.a*16.)-1.)/64.);
}
// A placement that is still forming casts only its share of the shadow.
vec4 formFaded(vec4 v,float fade){
  return vec4(v.r*fade,mix(vec2(1.),v.gb,fade),v.a*fade);
}
${t?`
// Ground receivers see the complete column in either direction along
// the projection, clipped at ground height.
float formColumn(vec3 p){
  float optical=0.;
  ${wc(e,e=>`
  vec3 pos${e}=formLocal(p-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
  vec3 dir${e}=formLocal(sunDir,formTurn${e},formScale${e}.xyz);
  vec2 hit${e}=formInterval(pos${e},dir${e});
  if(sunDir.y>.00001)hit${e}.x=max(hit${e}.x,-p.y/sunDir.y);
  if(sunDir.y<-.00001)hit${e}.y=min(hit${e}.y,-p.y/sunDir.y);
  if(hit${e}.y>hit${e}.x)optical+=formGrid(pos${e}+dir${e}*hit${e}.x,formMap${e}).x*formFade.${`xyzw`[e]};
  `)}
  return optical;
}
`:`

uniform highp sampler3D formNoise;
vec3 grainPosition(vec3 q,vec4 tiles){
  vec3 uv=(q-.5)*tiles.xyz;
  // Stretch downwind of the updraft. Varying the horizontal scale with
  // height instead would flatten the noise at the top of a tall tower.
  float wake=max(0.,q.x-.43);
  uv.x-=tiles.x*tiles.w*wake*wake/(.098+wake);
  return vec3(.83*uv.x+.47*uv.z-.35*uv.y,.72*uv.y+.64*uv.x+.21*uv.z,
    .87*uv.z-.45*uv.x+.33*uv.y);
}
float formErosion(float profile,vec4 block,float amount,vec4 grain,float nearWeight){
  // Let the outermost caps keep their curvature. Introduce the short
  // wavelengths in the interior, not at every change of silhouette.
  float inside=sqrt(sqrt(profile));
  float high=smoothstep(.53,.98,inside);
  float roundness=mix(grain.x,grain.y,high);
  float fibres=mix(grain.z,grain.w,.29+.57*high);
  float keep=mix(fibres,roundness,block.y);
  float fold=abs(2.*abs(2.*keep-1.)-1.);
  keep+=nearWeight*.115*(fold-.5);
  float cut=amount*clamp((1.-keep)*mix(.64,.43,block.y)+.026,.091,.68);
  float remapped=clamp((profile-cut)/(1.-cut),0.,1.);
  // Thin ice has a sharp optical boundary but less material per metre.
  float scale=block.z;
  return scale*pow(remapped*scale,.30+.30*scale);
}
float formSample(vec3 q,vec4 tiles,float amount,float profile,vec4 block,float level,float nearWeight){
  vec4 grain=textureLod(formNoise,grainPosition(q,tiles),level);
  return formErosion(profile,block,amount,grain,nearWeight);
}
${n?`
float bankVisibility(vec3 q,vec3 dims,vec3 scale,float wide){
  vec3 radius=min(dims-1.,floor(390.*scale*dims+.5));
  vec3 cell=clamp(q*dims-.5,vec3(0.),dims-1.);
  vec3 weight=(1.+min(cell,radius)+min(dims-1.-cell,radius))/(1.+radius*2.);
  return max(0.,1.-(1.-wide)/(weight.x*weight.y*weight.z));
}
`:``}
// A form can reach the sides of its box. Fray it there, so that a visitor
// who comes round the side does not see where the volume ends.
float formFray(vec3 q,float edge){
  vec2 rim=min(q.xz,1.-q.xz);
  float room=min(rim.x,rim.y);
  if(room>=edge*2.2)return 1.;
  vec4 wide=textureLod(formNoise,q.zxy*vec3(1.9,.7,1.3)+.23,0.);
  vec4 fine=textureLod(formNoise,q.yzx*vec3(3.1,5.3,2.3)+.61,1.);
  float cut=edge*(.12+1.55*smoothstep(.3,.72,.62*wide.r+.38*fine.b));
  return smoothstep(cut,cut+.3*edge,room);
}
// Evaporation at the supercell's base leaves a low veil between scraps
// of denser water. Shear the noise in box space so it moves with the wall.
float formSkirt(vec3 q,float range){
  if(range>=1.08)return 1.;
  vec3 uv=vec3(q.x*4.43+q.z*.38-q.y*2.7,q.z*2.05,q.y*4.38+q.x*.47);
  vec4 eddy=textureLod(formNoise,uv,1.);
  float billow=.65*eddy.x+.35*eddy.y;
  float level=(q.y-.08)*5.4+billow+.62*(eddy.w-.44);
  float water=.001+.006*billow+.4*smoothstep(.65,1.02,level);
  // Fade optical thickness gradually as the box recedes past one width.
  float weight=(1.-smoothstep(.95,1.08,range))*(1.-smoothstep(.112,.165,q.y));
  return pow(water,weight);
}
// The first part of the solar path is marched with detail. The lookup
// starts *after* that part to avoid counting the first two samples twice.
// Other boxes intercept the light even when the point lies outside them.
vec4 formLighting(vec3 p,float footprint,float eye,vec4 centreWater){
  vec4 light=vec4(0.,1.,1.,0.);
  ${wc(e,e=>`
  vec3 pos${e}=formLocal(p-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
  vec3 dir${e}=formLocal(sunDir,formTurn${e},formScale${e}.xyz);
  vec2 hit${e}=formInterval(pos${e},dir${e});
  vec4 sky${e}=vec4(0.,1.,1.,0.);
  if(pos${e}.y<1.&&pos${e}.x>0.&&pos${e}.x<1.&&pos${e}.z>0.&&pos${e}.z<1.){
    sky${e}=formFaded(formGrid(pos${e},formMap${e}),formFade.${`xyzw`[e]});
    light.a+=sky${e}.a;
  }
  if(hit${e}.y>max(0.,hit${e}.x)){
    float end=max(0.,hit${e}.x);
    vec4 farLight=vec4(0.,1.,1.,0.);
    float variation=0.;
    ${r?``:`if(hit${e}.x<=0.){
      // Reuse the primary density, then take just two more probes.
      // The weights sum to one, with a first moment of half the chord.
      end=min(hit${e}.y,min(297.5,3.5/length(dir${e}*formCells${e}.xyz)));
      float mip=max(0.,log2(max(.001,footprint*128./formCells${e}.w)));
      float startMass=centreWater.${`xyzw`[e]};
      float mass=.08*startMass;
      for(int tap=0;tap<2;tap++){
        float f=tap==0?.25:.70;
        vec3 q=pos${e}+dir${e}*(end*f);
        vec4 block=textureLod(formBounds${e},q,0.);
        if(block.x<.50196){
          float profile=textureLod(formData${e},q,0.).x;
          if(profile>.001){
            float amount=formSample(q,formGrain${e},formScale${e}.w,profile,block,mip,eye);
            mass+=(tap==0?.32:.60)*amount;
          }
        }
      }
      variation=min(1.,24.*abs(startMass-mass));
      light.r+=mass*end*${ko}*formCentre${e}.w;
    }`}
    if(end<hit${e}.y)farLight=formFaded(formGrid(pos${e}+dir${e}*end,formMap${e}),formFade.${`xyzw`[e]});
    // Exponentiating a filtered column underestimates transmission at
    // a grazing boundary. Limit this correction to varying densities
    // and partially transmitting columns. Preserve solid shadows.
    light.r+=farLight.r*(1.-.30*variation*max(0.,1.-.25*farLight.r));
    vec2 spread=hit${e}.x<=0.?sky${e}.gb:farLight.gb;${n&&!r?`
    if(spread.y>0.&&spread.y<1.&&dot(centreWater,vec4(1.))==0.){
      vec3 entry=pos${e}+dir${e}*max(0.,hit${e}.x);
      spread.y=bankVisibility(entry,formMap${e}.xyz,formScale${e}.xyz,spread.y);
    }`:``}
    light.g*=spread.x;
    light.b*=spread.y;
  }
  `)}
  return light;
}
// A saturated core seen from within is an even grey. Real towers are
// stirred by dry air, so open rooms, walls and passing shreds around an
// eye inside one. The outside view never samples this field.
float formFold(vec3 p,bool fine,float level){
  vec4 wide=textureLod(formNoise,p.xzy/1390.+.31,0.);
  float wall=.64*wide.r+.36*wide.b;
  if(fine){
    vec4 fold=textureLod(formNoise,p.zxy/431.+.19*wide.gba,max(0.,level-1.));
    vec4 thread=textureLod(formNoise,p.yzx/113.+.23*fold.gbr,level+.1);
    wall+=.21*(fold.b-.46)+.1*(fold.r-.54)+.15*(thread.a-.46);
  }
  return wall;
}
float formShred(vec3 p,float level){
  vec4 bend=textureLod(formNoise,p/610.,0.);
  vec4 thread=textureLod(formNoise,p.yzx*vec3(2.1,1.,1.)/217.+.31*bend.rgb,level);
  return smoothstep(.5,.78,.5*thread.a+.5*bend.b);
}
// A span ends at the next entry or exit, including across nested boxes.
vec2 formEvent(float cursor,vec2 interval,vec2 state){
  if(interval.y<=interval.x||cursor>=interval.y)return state;
  if(cursor<interval.x)return vec2(min(state.x,interval.x),state.y);
  return vec2(min(state.x,interval.y),state.y+1.);
}
`}
`:``}function Ec(e,t=!1){return`
    vec2 bank=bounds.xy;
    if(cloud<=0.&&stormTiming.y<=0.&&vortexDisc.w<=0.)bank.y=bank.x;
    float bankRate=1./max(.0001,span);
    float limit=groundLimit(h);
    ${wc(e,e=>`
    vec3 localRay${e}=formLocal(ray,formTurn${e},formScale${e}.xyz);
    vec3 localEye${e}=formLocal(origin-formCentre${e}.xyz,formTurn${e},formScale${e}.xyz)+.5;
    vec2 box${e}=formInterval(localEye${e},localRay${e});
    box${e}.x=max(0.,box${e}.x);
    box${e}.y=formFade.${`xyzw`[e]}>0.?min(limit,box${e}.y):-1.;
    float metres${e}=1./max(.0000001,length(localRay${e}*formCells${e}.xyz));`)}
    // How deep the eye itself sits in a cloud. It starts a little outside,
    // so that a wall opens into shreds on the approach.
    float within=0.;
    ${wc(e,e=>`if(box${e}.y>0.&&box${e}.x<=0.){
      float gap=(textureLod(formBounds${e},localEye${e},0.).r*255.-110.)*.25/(formScale${e}.x*formCells${e}.x);
      within=max(within,(1.-smoothstep(-90.,210.,gap))*formFade.${`xyzw`[e]});
    }
    `)}
    float cursor=0.;
    // Both reduced targets use subpixel jitter. Cuts and exports set
    // jitter to zero and keep metre-scale strides throughout.
    float coneSpacing=jitter>0.&&jitter<1.?halfPixel*1.43:0.;
    float qualityStep=1.+.42*max(0.,6.-float(lightSteps));
    for(int part=0;part<${2*e+2};part++){
      if(trans<.008)break;
      vec2 edge=formEvent(cursor,bank,vec2(limit,0.));
      ${wc(e,e=>`edge=formEvent(cursor,box${e},edge);
      `)}
      float start=cursor;
      cursor=edge.x;
      if(cursor<=start)break;
      if(edge.y<=0.)continue;
      float width=cursor-start;
      bool inBank=start>=bank.x&&start<bank.y;
      bool inForm=!inBank||edge.y>1.5;
      float cell=width,nearEye=0.,samples=1.;
      if(inBank&&layerScale<=1.){
        float portion=sqrt((cursor-bank.x)*bankRate)-sqrt((start-bank.x)*bankRate);
        samples=max(1.,ceil(mix(width*bankRate,portion,focus)*float(steps)));
        cell=width/samples;
        nearEye=.94*(1.-smoothstep(0.,170.,start));
      }
      float growth=2.*nearEye*cell/samples;
      float bankStep=cell*(1.-nearEye)+.5*growth;
      if(inBank&&layerScale>1.){
        // Count cells in the same reciprocal coordinates used by the
        // unsplit bank. Re-entering after a form keeps its local rate.
        float depth=anchor+(start-bank.x);
        samples=max(1.,ceil(width/(unit*depth*(depth+width))));
        bankStep=projectedStride(depth,unit);
      }
      float bankLeft=bankStep;${t?`
      // Bring in the longest cells first on a climb or a grazing ray.
      // Never rewind a span that contains a placed volume.
      float bankDetail=inBank&&!inForm&&layerScale>1.?overBank*smoothstep(.05,.15,-h):0.;
      float dryWidth=0.,fineStride=0.;`:``}
      // Keep one last step for each remaining bank cell.
      float reserve=inBank?samples-1.:0.;
      float frontEdge=start;
      // Only the coarse bank cells move on in motion. The fine steps of a
      // form have no visible pattern, and moving them would shimmer.
      float roam=step(1.,jitter);
      if(inBank)roam=max(roam,far);
      if(within>0.)roam=1.;
      float litAt=-100.,lightDepth=0.,ceiling=0.;
      vec4 sampledLight=vec4(0.,0.,0.,-1.);
      float denseStep=1.;
      vec4 weighted=vec4(0.),waterSum=vec4(0.);
      float sumWeight=0.,atLight=0.,formMass=0.;
      ${wc(e,e=>`bool activeBox${e}=start>=box${e}.x&&start<box${e}.y;
      `)}
      for(int i=0;i<1536;i++){
        if(frontEdge>=cursor||trans<.008)break;
        float stepSize=bankLeft;
        if(inForm){
          float adaptive=max(qualityStep*max(1.,.08*sqrt(frontEdge)),min(14.,coneSpacing*frontEdge));
          // A saturated interior has no moving silhouette. Take longer
          // steps there, keeping the minimum rate at all interfaces.
          float budget=(cursor-frontEdge)/max(1.,float(1536-i)-reserve);
          stepSize=min(bankLeft,max(budget,max(adaptive,denseStep)));
        }${t?`else if(fineStride>0.)stepSize=min(stepSize,fineStride);`:``}
        stepSize=min(stepSize,cursor-frontEdge);
        float nearby=1.-smoothstep(70.,150.,frontEdge);
        float close=formRelief*(1.-smoothstep(120.,1100.,frontEdge));
        float phase=fract(n+jitter*max(roam,nearby));
        ${t?`if(fineStride==0.)`:``}phase=.054+.892*phase;
        float distance=frontEdge+stepSize*phase;
        vec4 local=vec4(0.);
        vec4 centreWater=vec4(0.);
        if(inForm){
          float skip=cursor-frontEdge;
          ${wc(e,e=>`
          if(activeBox${e}){
            vec3 q=localEye${e}+localRay${e}*distance;
            vec4 block=textureLod(formBounds${e},q,0.);
            float signedVoxels=(block.r*255.-110.)*.25;
            float sdf=signedVoxels-3.5;
            skip=min(skip,sdf*metres${e});
            if(sdf<0.){
              float profile=textureLod(formData${e},q,0.).r;
              if(formEdge.${`xyzw`[e]}>0.)profile*=formFray(q,formEdge.${`xyzw`[e]});
              if(profile>.091*formScale${e}.w){
                float mip=max(0.,log2(max(.001,distance*halfPixel*128./formCells${e}.w)));
                float water=formSample(q,formGrain${e},formScale${e}.w,profile,block,mip,nearby+close);
                // Only supercells have a downwind stretch (grain.w).
                if(formGrain${e}.w>0.&&q.y<.165&&water>0.){
                  water*=formSkirt(q,length(origin-formCentre${e}.xyz)*formScale${e}.x);
                }
                centreWater.${`xyzw`[e]}=water;
                local+=water*formCentre${e}.w*vec4(1.,profile,2.*block.a-1.,max(0.,-signedVoxels));
              }
            }
          }`)}
          if(within>0.&&local.x>0.){
            float open=within*(1.-smoothstep(420.,1250.,distance));
            vec3 place=origin+flow+ray*distance;
            float level=log2(1.+distance*.011);
            float wall=smoothstep(.54,.645,formFold(place,true,level));
            float thin=mix(1.,.0006+.015*formShred(place,level)+.4*wall*wall,open);
            local*=thin;centreWater*=thin;
          }
          // Measured at a jittered point within the cell. The whole
          // proposed wider interval lies inside the safe radius.
          // Never average light across the gap left by a jump.
          if(skip>stepSize&&sumWeight==0.){
            stepSize=min(skip+stepSize*phase,min(cursor-frontEdge,bankLeft));
            distance=frontEdge+stepSize*phase;
          }
        }
        frontEdge+=stepSize;
        // A form can split one bank interval into many short
        // steps. Grow the next interval only after consuming this one.
        if(inBank){
          bankLeft-=stepSize;
          if(bankLeft<.005){
            reserve=max(0.,reserve-1.);
            if(layerScale>1.)bankStep=projectedStride(anchor+(frontEdge-bank.x),unit);
            else bankStep+=growth;
            bankLeft=bankStep;${t?`fineStride=0.;`:``}
          }
        }
        denseStep=(1.+4.*smoothstep(.65,.97,local.y))*(1.+1.6*within);
        if(within>0.)denseStep=max(denseStep,5.*within);
        // Outside a bank, combine up to four adjacent primary samples.
        // Each keeps its exact Beer weight. Evaluate the light once at
        // their opacity-weighted centre and flush at the span boundary.
        // Bank overlaps still integrate the two sources at every step.
        if(!inBank){
          if(local.x>.002){
            float opacity=1.-exp(-stepSize*local.x*${ko});
            float piece=(1.-sumWeight)*opacity;
            weighted+=vec4(local.x,local.yzw/local.x)*piece;
            atLight+=distance*piece;
            sumWeight+=piece;
            waterSum+=centreWater*piece;
          }
          if(i%4!=3&&frontEdge<cursor&&i<1535)continue;
          if(sumWeight<=0.)continue;
          float invPiece=1./sumWeight;
          local=weighted*invPiece;
          local.yzw*=local.x;
          distance=atLight*invPiece;
          nearby=1.-smoothstep(70.,150.,distance);
          centreWater=waterSum*invPiece;
          formMass=sumWeight;
          sumWeight=0.;
          weighted=vec4(0.);
          waterSum=vec4(0.);
          atLight=0.;
        }`}function Dc(e,t){return`
${e?``:`uniform float groundAlbedo;`}
vec3 lightForm(vec3 p,vec4 physical,vec4 light,float mu,float phase,float rise,float h,float sunGain${e&&t?`,float lowerView`:``}){
  float direct=formDirect(phase,light.x);
  vec2 response=formIndirect(physical,light,mu,rise,h);
  ${e?`float z=clamp(p.y*.001,0.,80.);
  float solarUp=dot(solarDir,skyAxis);
  vec3 beam=airSunAt(z,solarUp)*(airGain*.07957747);
  vec3 diffuse=airSoftAt(z,solarUp)*airGain+skyDiffuse*.5;`:`vec3 beam=cloudBeam;
  vec3 diffuse=skyDiffuse;`}
  float energy=sunGain${t?`*exp(-2.36*midCover)`:``};
  // Convert the directional term into radiance using the incident
  // beam. The downward-facing surface sees reflected irradiance from
  // the ground as well as the sky through the surrounding cloud.
  float down=smoothstep(.04,.77,-physical.z);
  float exposed=down*(1.-exp(-light.a*.32));
  vec3 reflected=(beam*(energy*4.*max(0.,rise))+.54*diffuse)*groundAlbedo;${e&&t?`
  if(lowerView>0.){
    // A shadowed wall sees more than the open sky. The broad beam
    // estimates light scattered back from nearby sunlit cloud. Distance
    // must not enter here: only the air in between depends on it.
    vec3 fill=.5*reflected+.25*horizonColor+.25*broadBeam;
    diffuse=mix(diffuse,fill,.12*lowerView*smoothstep(1.,6.,light.r));
  }`:``}
  vec3 lit=beam*(energy*(direct+response.x)*.75)+diffuse*(response.y*(1.-.24*exposed));
  lit+=reflected*(.36*exposed);
  vec3 lunar=horizonColor*response.y+vec3(.024,.037,.067)*lightMix.y*(direct+response.x);
  return mix(lit,lunar,night);
}
`}function Oc(){let e={matrixWorld:new H,matrixWorldInverse:new H,projectionMatrix:new H,rayBasis:new v,asymmetric:!1,scaled:!1},t=new v,n=new H,r=new l,i=new v,a=new v,o=new l,s={value:new v},c={value:new v},u={value:new v},d={value:0};function f(l,f,p=!0){e.projectionMatrix.copy(l.projectionMatrix);let m=e.projectionMatrix.elements,h=m[0],g=m[5],_=m[4],v=m[1],y=m[8],b=m[9];if(!Number.isFinite(h+g+y+b+_+v)||h<=0||g<=0||h*g<=_*v)throw RangeError(`Expected a finite perspective projection`);let x=i.setFromMatrix4(l.matrixWorld).determinant();if(!x||!Number.isFinite(x))throw RangeError(`Expected an invertible camera transform`);let S=Math.abs(x-1)>1e-10||Math.abs(r.setFromMatrixColumn(l.matrixWorld,0).lengthSq()-1)>1e-10||Math.abs(r.setFromMatrixColumn(l.matrixWorld,1).lengthSq()-1)>1e-10||Math.abs(r.setFromMatrixColumn(l.matrixWorld,2).lengthSq()-1)>1e-10;e.scaled=S,S?e.matrixWorld.copy(l.matrixWorldInverse).invert():e.matrixWorld.copy(l.matrixWorld);let C=e.rayBasis;e.asymmetric=!!(y||b||_||v),e.asymmetric?C.set(h,_,y,v,g,b,0,0,1).invert().multiply(a.set(h,0,0,0,g,0,0,0,1)):C.identity(),S?(r.copy(f.skyAxis.value).applyMatrix3(i.setFromMatrix4(l.matrixWorldInverse)),o.copy(f.skyAxis.value).applyMatrix3(i.setFromMatrix4(e.matrixWorld).transpose())):(r.copy(f.skyAxis.value).transformDirection(l.matrixWorldInverse),o.copy(r));let{x:w,y:T,z:E}=r,{x:D,y:O,z:k}=o,A=p&&k+D*C.elements[6]+O*C.elements[7]>0&&f.mode.value===0&&f.heightASL.value<217;A?(t.set(1-2*w*D,-2*w*O,-2*w*k,2*T*D,2*T*O-1,2*T*k,-2*E*D,-2*E*O,1-2*E*k),n.setFromMatrix3(t),S?n.invert():n.transpose(),e.matrixWorld.multiply(n),m[1]*=-1,m[4]*=-1,m[9]*=-1):t.identity(),e.matrixWorldInverse.copy(e.matrixWorld).invert();let j=s.value.set(h*.5,m[4]*.5,(m[8]-1)*.5,m[1]*.5,g*.5,(m[9]-1)*.5,0,0,-1);if(d.value=S||e.asymmetric?1:0,d.value&&u.value.copy(j).invert().premultiply(i.setFromMatrix4(e.matrixWorld)),j.multiply(t),c.value.copy(j),f.cameraBasis.value.copy(e.matrixWorld),e.asymmetric){if(c.value.multiply(C),A){let e=C.elements;e[1]*=-1,e[3]*=-1,e[7]*=-1}f.cameraBasis.value.multiply(n.setFromMatrix3(C))}return f.aspect.value=g/h,f.tanFov.value=1/g,e}return{projection:s,screen:c,skyToWorld:u,correctView:d,aim:f}}const kc=(e=!1)=>`
 // Evaluate pin lights at the actual screen resolution, outside the
 // moving history of the clouds. Pixel footprint controls both the
 // radius and the total energy of an unresolved point.
 vec3 starlight(vec3 ray){
   vec3 grid=ray*78.;
   vec3 cell=floor(grid);
   vec3 p=fract(cell*vec3(.1031,.11369,.13787));
   p+=dot(p,p.yxz+33.33);
   vec3 seed=fract((p.xxy+p.yxx)*p.zyx);
   vec3 d=grid-cell-.26-.48*seed;
   float axial=dot(d,ray);
   float dsq=dot(d,d);
   float fall=(1.-smoothstep(.0064,.018,axial*axial))*(1.-smoothstep(.026,.06,dsq));
   float size=.045+.039*seed.z;
   ${e?`// The longitude footprint contracts towards the pole.
   float pitch=78.*3.14159265359*pixelSize.y;
   float spread=size*size+.125*pitch*pitch*(2.-ray.y*ray.y);`:`vec3 dx=dFdx(grid),dy=dFdy(grid);
   float spread=size*size+.125*(dot(dx,dx)+dot(dy,dy));`}
   float k=exp2(-max(0.,dsq-axial*axial)/spread)*size*size/spread;
   float lum=seed.y*seed.y;
   return mix(vec3(.62,.78,1.),vec3(1.,.79,.52),seed.x)*k*fall*lum*lum*1.72;
 }
 vec3 visibleStars(vec4 sky,vec3 r){
   float clear=clamp((sky.a-2350.)/(12000.*layerScale-2350.),0.,1.)*smoothstep(.054,.26,dot(r,skyAxis));
   float dark=1.-smoothstep(.017,.153,dot(sky.rgb,vec3(.213,.715,.072)));
   return starlight(r)*clear*smoothstep(.67,.996,night)*dark*(1.-haze);
 }
`,Ac=`
 varying vec3 skyCoord,worldRay;
 uniform sampler2D skyTexture;
 uniform vec3 horizonColor,skyAxis;
 uniform float night,haze,layerScale;
 uniform int mode;
 uniform mat3 skyToWorld;
 uniform int correctView,skyDither;
 ${kc()}
 void main(){
   vec2 p=skyCoord.xy/max(.0001,skyCoord.z);
   vec4 sky=texture2D(skyTexture,p);
   vec3 radiance=sky.rgb;
   if(night>.61&&mode==0){
     vec3 r=normalize(worldRay);
     if(correctView!=0)r=normalize(skyToWorld*skyCoord);
     radiance+=visibleStars(sky,r);
   }
   vec2 edge=min(p,1.-p);
   if(skyCoord.z<=0.||min(edge.x,edge.y)<0.)radiance=horizonColor;
   gl_FragColor=vec4(radiance,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   // Static interleaved gradient noise. WebGL outputs display values
   // here. WebGPU maps its linear framebuffer later, so approximate
   // one display code step from the local scene radiance.
   if(skyDither>0&&mode==0){
     float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
     vec3 outputRGB=gl_FragColor.rgb;
     vec3 quant=vec3(1.);
     if(skyDither==2)quant=min(vec3(3.25),.221+outputRGB*(3.08+outputRGB));
     gl_FragColor=vec4(max(vec3(0.),outputRGB+grain*quant*(1.12/255.)),1.);
   }
 }`,jc=`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`,Mc=Symbol(`terrainMatte`),Nc=Object.freeze({near:750,clear:12e3,inner:24500,outer:29e3,rim:.03,ridgeStart:24e3,ridgeEnd:46e3,fadeStart:3500,fadeEnd:11200}),{near:Pc,clear:Fc,inner:Ic,outer:Lc,rim:Rc,ridgeStart:zc,ridgeEnd:Bc,fadeStart:Vc,fadeEnd:Hc}=Nc,Uc=`
uniform vec4 terrain;
float valleyRadius(vec3 dir){
  if(dir.y>=0.)return 1.e7;
  return length(terrain.xy+dir.xz*(terrain.w/max(.00001,-dir.y)));
}
float valleyCover(float radius){
  // Seen from low down the whole rim is a few rows of pixels. Keep it at
  // least ${(Math.atan(Rc)*180/Math.PI).toFixed(1)} degrees wide, or the sky beside it bleeds into the land.
  float begin=min(${Ic}.,terrain.w/(terrain.w/${Lc}.+${Rc}));
  return terrain.z*(1.-smoothstep(begin,${Lc}.,radius));
}`,Wc=`
  float depth=distanceSum+trans*${Fc}.*layerScale;
  // The march stops short of zero. Nothing bright may show through that.
  trans=max(0.,trans-.008)/.992;
  float background=1.;
  if(terrain.z>0.&&landDistance()>0.){
    // One encoding for all land. Towards the skyline closed cloud keeps its
    // own distance, as it does against the sky. A change of it would draw
    // the horizon or the ridges across the clouds in front.
    // Inside a cloud the eye sees closed walls close by. They keep
    // their own distance, which the receiver also reads as closed. The
    // common plane would make the depth jump along the horizon and leave a
    // line there in the history.
    float enclosed=(1.-smoothstep(1000.,2400.,depth))*(1.-smoothstep(0.,.02,trans));
    float plane=mix(min(depth,${Vc}.*layerScale),${Pc}.*layerScale,coverGround);
    depth=mix(mix(plane,${Fc}.*layerScale,trans),min(depth,${Pc}.*layerScale),enclosed);
    // At the distant ridges hand back to the original depth fade. Its
    // remaining sky weight is 1 - (1 - coverGround) * fade. Only the
    // uncovered part of that weight may contain the bare planet.
    float fade=smoothstep(${Vc}.,${Hc}.,depth/layerScale)*(1.-smoothstep(${zc}.,${Bc}.,radius));
    float open=(1.-coverGround)*(1.-fade);
    if(coverGround>0.)background=open/(open+coverGround);
  }
  colour+=sky*(trans*background);`,Gc=(e,t,n,r)=>`if(trans<${e?`.997`:`.99999`}){
    float distance=distanceSum/(1.-trans);
    float airShadow=bankShade();
    // The short cloud shell saves march steps. Only the air path needs
    // the true chord to the same altitude. Reprojection keeps the original
    // depth and the ground hit stays a separate geometric edge.
    if(fairDay>0.&&heightASL<baseHeight${t?`&&bankWeight>0.`:``}){
      float slopeAir=max(.00001,h);
      float shortPath=${t?`bankDistance/bankWeight`:`distance`};
      float level=cloudLevel(shortPath,slopeAir,heightASL);
      float chord=sheetDistance(slopeAir,baseHeight+layerDepth*clamp(level,0.,1.));
      float restore=fairDay*(1.-smoothstep(baseHeight-90.,baseHeight,heightASL));
      float extra=restore*max(0.,chord-shortPath)${t?`*min(1.,bankWeight/(1.-trans))`:``};
      // The local shadow occupies only its fraction of the longer column.
      airShadow*=distance/max(.001,distance+extra);
      distance+=extra;
    }
    ${r?`// The longer path to the real shell still ends at the land.
    float solid=landDistance();
    if(solid>0.)distance=min(distance,solid);
    `:``}float cover=smoothstep(.43,.93,cloud);
    float water=.000086*cover+.00112*bankMist;
    vec3 veil=horizonColor*vec3(.68,.75,.9);${e?`
    colour=mix(veil*(1.-trans),colour,exp(-distance*water));
    float eyeKm=max(.0005,heightASL*.001);
    float cloudKm=.001*distance;
    float above=smoothstep(.5,1.2,eyeKm);
    vec3 front=airGlow(eyeKm,h,dot(solarDir,skyAxis),sunCos,0.,cloudKm,10);
    front=airUnderDeck(front,.85*smoothstep(.5,.96,cloud),above);
    vec3 passAir=airPass(eyeKm,h,cloudKm);
    // Air in shadow sees the diffuse field. Solar in-scattering
    // vanishes at night, but the moonlit air remains.
    ${n?`if(lowerView>0.){
      // The mean light on low air comes from the bright horizon and the
      // ground as well as the zenith. The wavelength dependence of the
      // scattering is already in passAir, so blue incident light would
      // count it twice. This holds for every cloud at any distance.
      vec3 incident=mix(skyDiffuse,horizonColor,.56*lowerView);
      // The part above the deck still receives sunlight. Weight its
      // contribution by the transmission back to the eye.
      float openPath=max(0.,1.-(topHeight-heightASL)/max(1.,h*distance));
      float available=lowerView*openPath*passAir.g;
      front=mix(front,incident*(1.-passAir),airShadow*(1.-available));
      // The remote side of the curved bank can fall between probes.
      // As its green-band transmission vanishes, converge to the same
      // radiance as a clear tangent ray, including at a partial hit.
      float tangent=1.-smoothstep(.02,.085,abs(h));
      float veilWeight=lowerView*tangent*smoothstep(.40,.85,1.-passAir.g);
      front=mix(front,${r?`mix(sky,horizonColor,coverGround)`:`sky`},veilWeight);
      passAir*=1.-veilWeight;
    }else `:``}front=mix(front,skyDiffuse*(1.-passAir),airShadow);
    front+=nightAir(h,above)*(1.-passAir);
    colour=colour*passAir+front*(1.-trans);`:`
    vec3 source=mix(mix(sky,skyDiffuse,airShadow),veil,cover);
    colour=mix(source*(1.-trans),colour,exp(-distance*(clearLoss+water)));`}
  }
  `,Kc=`if(stormTiming.y>0.){
          float belly=(1.-smoothstep(.09,.62,y))*stormTiming.y;
          float heavy=belly*smoothstep(.13,2.1,lightDepth+.71*ceiling);
          radiance*=mix(vec3(1.),vec3(.39,.5,.68),heavy);
        }
        if(vortexDisc.w>0.){
          // The thick turning deck lets less light through its base.
          radiance*=mix(vec3(1.),vec3(.3,.36,.45),min(1.,vortexShade(p.xz))*(1.-smoothstep(.2,.8,y)));
        }
        if(charge>0.)radiance+=lightDischarge(p,density,y);`,qc=(e,t)=>`if(span>0.){
    float slope=dot(skyAxis,sunDir);
    float front=smoothstep(.43,.93,cloud);
    float sunGain=1.-.63*front;
    vec4 phaseLight=cloudPhase(mu);
    float stepSize=span/float(steps);
    float distance=bounds.x+stepSize*(.054+.892*n);
    // At a grazing angle a step spans a long slanted segment. Keep
    // lateral detail when its footprint is still resolvable. The
    // resolved pixel spans twice a moving half-resolution sample grid.
    float lateral=halfPixel*(bounds.x+span*.245);
    // An additional integration sample at a cut must not change the
    // physical spectrum. The spatial LOD follows the nominal spacing.
    float spacing=span/sampleBudget;
    float filterLevel=clamp(log2(max(spacing/14.,lateral*.57))*.55,0.,2.77);
    float absorb=cloudExtinction();
    for(int i=0;i<${t?320:128};i++){
      if(i>=steps||trans<.008)break;
      float y=cloudLevel(distance,h,heightASL);
      vec3 p=origin+ray*distance;
      float density=cloudDensity(p,y,filterLevel,true);
      if(density>.002){
        float mass=1.-exp(-density*stepSize*absorb);
        float solarRise=slope+distance*(mu-h*slope)/airRadius;
        vec2 probes=sunlight(p,y,solarRise,density,lightSteps>=4);
        float lightDepth=probes.x;
        float ceiling=lightSteps<4?density:probes.y;
        ${e?`// Reuse the measured column at low quality. A single
        // density sample on the frayed underside can miss a solid roof.
        if(lightSteps<4)ceiling=max(ceiling,strata.z*.88*smoothstep(.7,4.,lightDepth));`:``}
        vec3 radiance=lightCloud(lightDepth,density,y,phaseLight,front,sunGain,ceiling);
        ${Kc}
        colour+=trans*mass*radiance;
        distanceSum+=trans*mass*distance;
        trans*=1.-mass;
      }
      distance+=stepSize;
    }
  }`;function Jc({volume:e,intersection:t=`
float groundLimit(float h){
  return h<-.00001?max(0.,heightASL)/-h:1.e7;
}`,shadow:n=vc,terrain:r=!1,curtain:i=Cc,column:a=Sc,beams:o=`
uniform vec3 cloudAir;
uniform float cloudPath;
// Integrate light through the same gaps above the foothills and in front
// of the cloud base. The sun's shadow plane is also a light-space field
// for points in the air. Stop at the actual receiver, including tree hits.
vec3 sunWindow(vec3 ro,vec3 ray,float distance,float mu){
  if(cloudAir.r<.002||distance<=34.||mu<=.46)return vec3(0.);
  if(cloudPath>0.){
    // Sample one continuous light shaft up to the first receiver. Spacing
    // grows with depth, with a matching filter footprint in the sun atlas.
    float reach=min(2550.,distance);
    vec2 grid=sunGrid(ro);
    vec2 span=sunGrid(ro+ray*reach)-grid;
    float column=0.;
    float visibility=1.;
    for(int k=0;k<20;k++){
      float f=(float(k)+.5)/20.;
      float u=f*(.74+.26*f);
      float stepLength=(.74+.52*f)/20.;
      vec2 uv=grid+span*u;
      float blur=clamp(log2(max(1.,length(span)*stepLength*355.)),.29,2.95);
      float clear=1.-cloudShade(uv,blur);
      float scatter=1.-exp(-cloudPath*reach*stepLength);
      float valid=1.-smoothstep(.43,.50,max(abs(uv.x),abs(uv.y)));
      column+=visibility*scatter*clear*valid;
      visibility*=1.-scatter;
    }
    float phase=.14*pow(mu,4.)+.7*pow(mu,12.)+.29*pow(mu,85.);
    return cloudAir*column*phase*smoothstep(34.,130.,distance);
  }
  float lengthMetres=min(1100.,distance);
  vec2 a=sunGrid(ro),b=sunGrid(ro+ray*lengthMetres);
  float sum=0.;
  float footprint=clamp(log2(1.+length(b)*52.)-2.,.22,1.9);
  for(int j=0;j<8;j++){
    float u=(float(j)+.5)/8.;
    sum+=1.-cloudShade(mix(a,b,u),footprint+u*.37);
  }
  float visible=sum*.125;
  float forward=pow(mu,6.)*.56+pow(mu,38.)*.69+pow(mu,245.)*.5;
  float air=1.-exp(-.00167*(lengthMetres-34.));
  float gain=.065*visible+.79*smoothstep(.16,.88,visible);
  float top=max(0.,ray.y);
  return cloudAir*air*gain*forward*smoothstep(.62,.85,mu)*(1.-.91*smoothstep(.12,.43,top));
}
`,atmosphere:s=!1,layered:c=!1,forms:l=0,raised:u=l>0,panorama:d=!1,network:f=``,attenuated:p=!1,calm:m=!1,quick:h=!1}={}){let g=r&&s&&l>0&&!d,_=s&&c&&l>0,v=`
precision highp float;
varying vec2 uvSky;
${d?`uniform vec2 stripe;`:`uniform mat4 cameraBasis;
uniform float aspect,tanFov;
uniform vec2 offset;`}
uniform float jitter;
uniform vec2 pixelSize;
uniform int steps,mode,lightSteps;
uniform float sampleBudget,bow;
uniform float flashScale;
uniform vec4 discharge;${p?`
uniform vec4 formSunLoss;`:``}
${e??ps(c,u)}
${hs(c,u)}
${Tc(l,!1,c,h)}
${pc(s,c)}
${l?(f?`
float cloudLobe(float cosine,float g){
  float v=1.+g*g-2.*g*cosine;
  return (1.-g*g)/(v*sqrt(v));
}
float firstPhase(float cosine){
  return .87*cloudLobe(cosine,.765)+.13*cloudLobe(cosine,-.295);
}

float formDirect(float phase,float optical){
  return .995*phase*exp(-optical);
}
`+f:`
float cloudLobe(float cosine,float g){
  float v=1.+g*g-2.*g*cosine;
  return (1.-g*g)/(v*sqrt(v));
}
float firstPhase(float cosine){
  return .87*cloudLobe(cosine,.765)+.13*cloudLobe(cosine,-.295);
}

float formDirect(float phase,float optical){
  return .995*phase*exp(-optical);
}

vec2 formIndirect(vec4 physical,vec4 light,float cosine,float elevation,float up){
  float profile=physical.y;
  float slope=physical.z;
  float depth=light.r;
  float narrow=light.g;
  float broad=light.b;
  float roof=light.a;
  float forward=max(cosine,0.);
  float inner=profile*(.64+.36*smoothstep(0.,2.8,physical.w));
  // Angular spreading with successive collisions lets forward-scattered
  // light reach the observer even through an optically thick sunward core.
  float gain=1.-.30*forward*forward;
  float reach=exp(-depth*gain*.288*(1.-.429*inner));
  float probability=1.-exp(-14.*profile);
  // Illumination from a neighbouring head requires both a bright
  // neighbourhood and scattering material along the local light path.
  float scatter=1.-narrow;
  float supply=.369+2.07*physical.x+1.024*(1.-broad)+.084*up+
    elevation*(.495*slope+.516*scatter);
  float local=probability*max(.04,supply)*(1.+.858*pow(forward,7.42))*reach;
  float neighbours=.307*broad*scatter;
  float exposed=.5+.5*slope;
  float sky=sqrt(max(0.,1.-profile))*exp(-.205*roof);
  float ambient=(.176+.558*exposed+.096*broad+.025*up)*exp(-.0063*roof)+sky*.13*(1.+up);
  return vec2(local+neighbours,ambient);
}
`)+Dc(s,c):`
float cloudLobe(float cosine,float g){
  float v=1.+g*g-2.*g*cosine;
  return (1.-g*g)/(v*sqrt(v));
}
float firstPhase(float cosine){
  return .87*cloudLobe(cosine,.765)+.13*cloudLobe(cosine,-.295);
}
`}
${_c(c,u,l)}
${i}
${c?`
// Intersect the actual sloping rain column first. Sampling only the chord
// keeps narrow shafts continuous without tracing the entire horizon.
vec4 localShower(vec3 ray,float h,float mu,float reach){
  if(rainFront<.001||reach<1.||heightASL>=baseHeight)return vec4(0.);
  vec2 sweep=groundWind*23.;
  vec2 foot=origin.xz-sweep*(1.-heightASL/baseHeight);
  vec2 trail=ray.xz+sweep*(h/baseHeight);
  vec2 start=cellPoint(foot,showerCell);
  vec2 path=layerAxes(trail)*showerCell.zw;
  float a=max(1.e-12,dot(path,path));
  float b=dot(start,path);
  float disc=b*b-a*(dot(start,start)-1.);
  if(disc<=0.)return vec4(0.);
  float left=max(0.,(-b-sqrt(disc))/a);
  float right=min(reach,(-b+sqrt(disc))/a);
  if(h<-.00001)right=min(right,heightASL/-h);
  if(right<=left)return vec4(0.);
  float stride=(right-left)*.125;
  // Follow a band of drops back to the same part of the parent cell,
  // including when the view only clips its upper section. A column's
  // projected width thus survives integration along many metres of rain.
  float centre=max(0.,-b/a);
  vec2 root=layerAxes(foot+trail*centre+flow.xz);
  float altitude=clamp((heightASL+h*centre)/baseHeight,0.,1.);
  vec3 uvw=vec3(root.x*.00124,root.y*.00041,.34+.024*altitude);
  vec2 band=cloudGrain(uvw,.19);
  vec2 fineBand=cloudGrain(uvw*vec3(4.713,1.702,1.38)+.031*band.g,.61);
  float shafts=smoothstep(.11,.84,.38*band.g+.27*band.r+.21*fineBand.g+.14*fineBand.r);
  float depth=0.;
  float margin=0.;
  for(int j=0;j<8;j++){
    float d=left+(float(j)+.5)*stride;
    float fall=clamp(1.-(heightASL+h*d)/baseHeight,0.,1.);
    vec2 column=foot+trail*d;
    float core=showerSource(column);
    vec2 uv=layerAxes(column+flow.xz);
    vec3 q=vec3(uv*vec2(.00161,.00054),.37+.03*fall);
    vec2 curl=cloudGrain(q,.5);
    vec2 fine=cloudGrain(q*vec3(5.3,1.78,1.47)+.044*curl.r,1.);
    float streak=.59*curl.g+.23*curl.r+.18*fine.g;
    float broken=smoothstep(.22,.7,streak+.3*core-.27*fall);
    float humidity=smoothstep(-.17,.23,core+streak*.56-.56*fall);
    float top=(heightASL+h*d-baseHeight)/layerDepth;
    float density=core*(.31+.83*broken)*humidity*(1.-smoothstep(.0,.175,top));
    depth+=density;
    margin+=density*(1.-core);
  }
  float edge=margin/max(.001,depth);
  float wet=1.-exp(-depth*stride*rainFront*(.0037+.005*shafts));
  float lit=pow(max(0.,mu),5.);
  float elevation=dot(solarDir,skyAxis);
  float dusk=smoothstep(-.117,.04,elevation)*(1.-smoothstep(.067,.234,elevation));
  float gap=1.-shafts;
  float waterLight=.38+.39*edge+.24*gap+.36*(1.-altitude);
  float daylight=smoothstep(-.043,.39,elevation);
  vec3 mist=vec3(.078,.106,.159)*waterLight;
  mist+=vec3(.121,.16,.199)*(1.-lit)*(.67+.54*edge);
  // Forward scattering keeps a translucent silver foot beneath a cold
  // deck, even when the observer stands in the rain shadow.
  float silver=pow(max(0.,mu),14.)*daylight*(1.-.76*altitude);
  mist+=vec3(.274,.241,.179)*silver*(.71+.29*gap);
  vec3 warm=.55*skyDiffuse+(broadBeam+baseBeam)*
    (.55*edge+.34*gap+.42*(1.-altitude));
  mist=mix(mist,warm,dusk*lit);
  mist*=1.-.31*smoothstep(.16,1.12,altitude);
  mist+=vec3(.165,.173,.18)*midCover*daylight*(.96-.42*altitude);
  mist*=mix(vec3(1.),vec3(.8,1.13,.86),greenCast);
  mist*=1.-.94*night;
  return vec4(mist,wet);
}
`:``}
${n}
${a}
${o}
${g?`
uniform sampler2D landRange;
uniform vec3 landGrid;
float landDistance(){
  if(landGrid.z<0.)return 0.;
  vec2 at=vec2(uvSky.x,mix(uvSky.y,1.-uvSky.y,landGrid.z));
  return textureLod(landRange,(floor(at*landGrid.xy)+.5)/landGrid.xy,0.).r;
}
float groundLimit(float h){
  float sea=h<-.00001?max(0.,heightASL)/-h:1.e7,land=landDistance();
  return land>0.?min(land,sea):sea;
}`+Uc:t}
// Longer intervals near the horizon sample a prefiltered version of the
// volume. The close light taps are kept tight to recover the small lobes.
vec3 lightDischarge(vec3 p,float rho,float height){
  vec3 delta=(p-flashPoint)/flashScale;
  vec3 q=delta*vec3(.003,.004,.003);
  float nearby=dot(q,q);
  if(nearby>11.)return vec3(.016,.022,.035)*charge;
  // Two channels of scattered light. The short blue-white return
  // originates at the channel, the slower lobe fans out in the cloud.
  float age=max(0.,discharge.w);
  // Hold the charge pockets in world space while the density field moves.
  // All strokes sample the same mask, with a different intensity in time.
  vec2 wisps=cloudGrain(delta*.0024+.53,.35);
  float depth=.17+.83*smoothstep(.16,.71,wisps.x+.42*wisps.y-.25);
  float arc=exp(-nearby*5.7);
  float spread=exp(-nearby*(1.97-.85*smoothstep(.0,.47,age)));
  vec3 branch=q-vec3(.75,.31,-.23);
  vec3 pocket=q+vec3(.63,-.23,-.09);
  float reach=exp(-dot(branch,branch)*3.49);
  float fork=exp(-dot(pocket,pocket)*4.95);
  float scattered=(.088+.91*rho)*depth${l?`*exp(-rho*(1.15+nearby))`:``};
  float energy=charge*(.023+1.16*spread+3.89*arc)+discharge.x*(.38+6.6*arc)*spread;
  float flicker=(2.3*fork+reach)*discharge.x;
  vec3 glow=vec3(.318,.346,1.)*discharge.z*(1.37*spread+reach*1.72+fork*.79);
  return (vec3(.474,.564,1.)*(energy+flicker)+glow)*scattered*(1.+.32*height);
}
// x is the optical path towards the sun, y the density a little higher up.
// Both come out of one loop: a Direct3D driver copies the density function
// into the shader at every call, and optimising the copies takes seconds.
vec2 sunlight(vec3 p,float h,float solarRise,float density,bool roof){
  float tau=1.27*density;
  ${l?`if(cloud<=0.&&stormTiming.y<=0.&&vortexDisc.w<=0.)return vec2(0.);
  // An isolated form may lie entirely below the ordinary bank.
  float entry=0.;
  if(h<0.&&solarRise>.00001)entry=-h*layerDepth/solarRise;
  if(h>1.&&solarRise<-.00001)entry=(1.-h)*layerDepth/solarRise;`:``}
  float d=6.4;
  // xy advance the probe distance and zw weight the optical path in metres.
  vec4 stride=vec4(1.81,6.,.835,6.);
  float lod=.0,lodStep=.445;
  ${c?`${u?`int firstTap=0;
  float extra=0.;`:``}
  // Truncating the high-quality sequence reaches only 38 m at
  // low and 141 m at medium. Spread the same taps across the bank
  // so even the three-tap path checks the far side (~257 m).
  if(lightSteps<4){
    d=13.;stride=vec4(3.9,12.,1.45,17.);
    lod=.245;lodStep=.91;
  }else if(lightSteps<6){
    stride=vec4(2.2,4.4,.935,5.6);
    lodStep=.53;
    ${u?`// Interpolate the 6.4 m probe between the primary density and
    // the 18.48 m probe. Split its 11.584 m weight in that ratio.
    // The form chord has its own integral and must not enter twice.
    tau+=7.572*density;
    extra=4.012;
    d=18.48;
    firstTap=1;`:``}
  }`:``}
  float above=0.;
  for(int i=-1;i<6;i++){
    if(i>=lightSteps)break;
    bool up=i<0;
    if(up&&!roof)continue;
    ${c&&u?`if(!up&&i<firstTap)continue;`:``}
    float probe=d*layerScale;
    vec3 at=p+skyAxis*(33.*layerScale);
    float y=h+33.*layerScale/layerDepth,detail=.83;
    if(!up){
      y=h+${l?`(entry+probe)`:`probe`}*solarRise/layerDepth;
      if(y>=1.||y<0.)break;
      at=p+sunDir*${l?`(entry+probe)`:`probe`};
      detail=float(i)*lodStep+lod;
    }
    float mass=cloudDensity(at,y,detail,!up&&${u?`i==0`:`i<2`}&&lightSteps>3);
    if(up){
      above=mass;
      continue;
    }
    tau+=mass*(d*stride.z+stride.w${c&&u?`+extra`:``});
    ${c&&u?`extra=0.;`:``}
    if(tau>${js.stop}.)break;
    d=stride.x*d+stride.y;
  }
  // A ray just short of the cutoff picks up one more long interval.
  // Make both paths converge before the exit. At the cutoff direct
  // light is spent but the broadest order still transmits almost half.
  float opaque=fairDay*smoothstep(${js.stop/2}.,${js.stop}.,tau);
  return vec2(mix(${js.extinction}*tau,1./${js.broad},opaque),above);
}
${u?`// Uniform steps in reciprocal distance keep the first kilometres
// stable on a long horizon ray. The metric width of a cell grows
// towards the far end. One division, no extra volume taps.
float projectedStride(float depth,float unit){
  float f=depth*unit;
  return depth*f/max(.00001,1.-f);
}`:``}
vec4 trace(vec3 ray){
  float h=dot(skyAxis,ray),mu=dot(sunDir,ray),sunCos=dot(solarDir,ray);
  float halfPixel=pixelSize.y*${d?`1.570796327`:`tanFov*1.4`};
  ${s||l?``:`if(mode==0&&h< -halfPixel&&heightASL<baseHeight-90.${c?`&&showerCell.z<=0.`:``})return vec4(horizonColor,12000.);`}
  vec3 bounds=cloudRange(heightASL,h,groundLimit(h));${s?`
  // The shortened cloud shell must not project over the real planet.
  if(h<0.&&heightASL<baseHeight&&airEnd(max(.0005,heightASL*.001),h).y>.5)bounds.y=bounds.x;`:``}
  ${g?`
  float radius=valleyRadius(ray);
  float coverGround=valleyCover(radius);
  vec3 sky=vec3(0.);
  // The valley already supplies the air behind these clouds. The bare
  // planet integral is needed only outside it or behind an upper sheet.
  if(coverGround<1.||heightASL>sheetHeights.x)sky=skyLight(ray,h,sunCos,halfPixel);`:`vec3 sky=skyLight(ray,h,sunCos,halfPixel);`}
  ${c?u?`mat4 sheets=upperSky(sky,ray,h,sunCos,halfPixel);
  sky=sheets[0].rgb;`:`if(h>0.)sky=upperSky(sky,ray,h,sunCos,halfPixel)[0].rgb;`:`float iceAt=sheetDistance(h,sheetHeights.y);
  vec4 ice=highIce(ray,${u?`abs(h)`:`h`},iceAt,sunCos,sky);
  ${l?`ice.a*=smoothstep(.0,.11,cloud);`:``}
  sky=mix(sky,ice.rgb,ice.a);`}
  // Light surface mist is confined to the low exponential layer.
  // Thick fog and the night veil can also fill the whole bank.
  float bankMist=haze*max(night,smoothstep(.06,.38,haze));
  float trans=1.,distanceSum=0.;${l?`
  float bankWeight=0.,bankDistance=0.;`:``}${_?`
  // The sides still see the lower hemisphere halfway up the layer.
  // Fade out before overBank starts lighting the upper faces.
  float lowerView=layerScale>1.?fairDay*(1.-smoothstep(.60,.735,(heightASL-baseHeight)/layerDepth)):0.;`:``}
  vec3 colour=vec3(0.);
  float span=bounds.y-bounds.x;
  vec2 texel=${d?`vec2(min(uvSky.x,1.-uvSky.x),stripe.x+uvSky.y*stripe.y)/pixelSize`:`gl_FragCoord.xy`};
  vec3 rnd=fract(texel.xyx*vec3(.1031,.103,.0973));
  rnd+=dot(rnd,rnd.yzx+33.33);
  float noise=fract((rnd.x+rnd.y)*rnd.z);
  ${u?d?`// The panorama has no spatial resolve pass.
  float n=fract(52.9829*fract(dot(texel,vec2(.06711056,.00583715)))+noise);
  float far=0.;`:`// Each 3 x 3 neighbourhood visits all nine strata once. Randomise
  // inside the stratum so thin oblique decks do not develop bands.
  float stratum=dot(floor(texel),vec2(3.,2.));
  float n=fract((stratum+(layerScale>1.?mix(noise,.5,.35):noise))/9.);
  // Nine strata leave nine faint contours per cell. A settling view has
  // time for a stratified average at each pixel, from a random start.
  if(jitter>=1.)n=noise;
  // In motion move the whole ray on, so that the history averages the
  // strata of a distant bank instead of keeping them on the screen.
  float far=${c?`layerScale>1.?1.:`:``}step(1.,jitter);`:`// Scramble the first sample across rows in a layered sky. Thin, oblique
  // decks otherwise expose the interleaved pattern at a camera cut.
  float n=fract(52.9829*fract(dot(texel,vec2(.06711056,.00583715)))+jitter);${c?`
  n=fract(n+noise);`:``}`}
  ${u?`if(${l?`groundLimit(h)>0.`:`span>0.&&(cloud>0.||stormTiming.y>0.||vortexDisc.w>0.)`}){
    float slope=dot(skyAxis,sunDir);
    float front=smoothstep(.43,.93,cloud);
    float sunGain=1.-.63*front;
    float absorb=cloudExtinction();
    vec4 phaseLight=cloudPhase(mu);
    // Keep the bank's filter continuous across the sides of each box.
    // A cut spends more samples but should preserve the physical spectrum.
    // Use the continuous footprint of the outer shell, even where an
    // empty gap opens up at the base. Close cells have tighter spacing.
    float filterSpan=bounds.z-bounds.x;
    float lateral=halfPixel*(bounds.x+filterSpan*.245);
    float focus=.94*(1.-smoothstep(0.,170.*layerScale*layerScale,bounds.x));
    float lod=log2(max(.001,max(filterSpan/(sampleBudget*14.),lateral*.57)/layerScale));
    float filterLevel=clamp(lod*.55,0.,2.77);
    filterLevel=mix(filterLevel,clamp((lod+.64)*${c?`1.19`:`.98`},0.,5.6),focus);
    float fineAtEye=.42*focus*filterLevel;
    ${c?`// Prefilter wide cells on grazing rays. A single bank footprint
    // prevents a change of mip where a box clips the integration range.
    filterLevel=max(filterLevel,clamp((lod+.73)*(1.-focus),0.,3.7));
    // The squared spacing of the near-eye quadratic sequence grows
    // linearly with distance. Prefilter the fine layer at that footprint,
    // independent of how many form boundaries split the ray.
    float cone=.36*filterSpan/(sampleBudget*sampleBudget*layerScale*layerScale);
    filterLevel=max(0.,filterLevel-1.11*(1.-1./layerScale));
    float grazing=.65*focus*smoothstep(22000.,85000.,filterSpan);`:``}
    // Anchor the near samples when the far edge moves rapidly on a
    // tangent ray. Short paths retain the full budget. The integral
    // always stops at the actual bank boundary.
    // Towards the horizon give some of the near cells to the far end. The
    // last ones would otherwise be longer than a cloud and cut it in slabs.
    float anchor=mix(7550.,16000.,smoothstep(12000.,30000.,span))+.58*bounds.x;
    float reach=span*(1.+3.*smoothstep(1000.,3800.,span));
    float endRange=max(span,clamp(reach,0.,40000.));
    float unit=endRange/((anchor+endRange)*anchor*float(steps));
    ${l&&c?`// Keep the underside lighting on the climb. The upper faces
    // come into view across the last quarter of the bank.
    float overBank=smoothstep(topHeight-.25*layerDepth,topHeight,heightASL);
    // Looking down, forward scatter also carries light up from
    // below a self-shadowed fold. Ease in over six degrees at the horizon.
    float groundView=.88*overBank*smoothstep(0.,.1045,-h);
    float bankDepth=0.,bankSun=1.,bankSky=1.;`:``}
    ${l?Ec(l,c):`float start=bounds.x,width=span;
    int countHere=steps;
    // A linear progression of cell widths gives a quadratic distribution
    // near the lens. Their sum is exactly width, even on a jittered ray.
    float cell=width/float(countHere);
    float nearEye=focus;
    float growth=2.*nearEye*cell/float(countHere);
    float stepSize=cell*(1.-nearEye)+.5*growth;
    if(layerScale>1.)stepSize=min(width,projectedStride(anchor,unit));
    float phase=.054+.892*fract(n+jitter*max(far,1.-smoothstep(70.,150.,start)));
    float distance=start+stepSize*phase;
    float litAt=-100.,lightDepth=0.,ceiling=0.;
    for(int i=0;i<${d?320:128};i++){
      if(i>=countHere||trans<.008)break;`}
      float y=cloudLevel(distance,h,heightASL);
      vec3 p=origin+ray*distance;
      float level=filterLevel-fineAtEye*max(0.,1.-distance*.00076/layerScale);
      ${c?`level=max(level,focus*.5*log2(max(1.,(distance-bounds.x)*cone)));
      // In an elevated field a single ray can run to the horizon.
      // Limit its near filter by distance to this sample, especially
      // while crossing the outer shell in a climb.
      if(layerScale>1.)level=min(level,max(.72,log2(1.54+distance*.00131/layerScale))+grazing);`:``}
      ${l?`float bankDensity=0.;
      if(inBank)bankDensity=cloudDensity(p,y,level,true);${c&&!h?`
      // A dense cell over 1.44 optical depths can hide its whole leading
      // edge between two probes. Replay only this interval and the last
      // empty one, before committing any extinction. The cap prevents a
      // retry from splitting again. Resume at the original cell boundary.
      if(stepSize*bankDetail>32.*layerScale){
        if(bankDensity>.002){
          bankLeft=stepSize+dryWidth;
          frontEdge-=bankLeft;
          fineStride=min(32.*layerScale,.25*stepSize);
          dryWidth=0.;
          continue;
        }
        dryWidth=stepSize;
      }`:``}
      float formDensity=local.x*${ko}/absorb;
      float density=bankDensity+formDensity;`:`float density=cloudDensity(p,y,level,true);`}
      if(${l?`!inBank||`:``}density>.002){
        float mass=${l?`!inBank?formMass:`:``}1.-exp(-density*stepSize*absorb);
        // A form group always gets a fresh light probe. The bank may
        // share probes in the opaque tail, within the same span.
        ${l?`float profile=local.y/max(.000001,local.x);
        if(!inBank||trans>.25||distance-litAt>38.||(local.x>0.&&abs(sampledLight.a-profile)>.13)){`:`if(trans>.25||distance-litAt>38.){`}
          ${l?`float roomLight=1.;`:``}
          float solarRise=slope+distance*(mu-h*slope)/airRadius;
          bool roof=lightSteps>=4${l?`&&inBank`:``};
          vec2 probes=sunlight(p,y,solarRise,${l?`bankDensity`:`density`},roof);
          lightDepth=probes.x;
          if(roof)ceiling=probes.y;
          ${l?`else ceiling=bankDensity;`:``}
          ${l?`vec4 formSun=formLighting(p,distance*halfPixel,nearby,centreWater);
          if(within>0.){
            // The same rooms let the sun in from its side.
            float open=within*(1.-smoothstep(420.,1250.,distance));
            vec3 to=p+flow+sunDir*24.;
            vec3 folds=vec3(formFold(to,true,.8),formFold(to+sunDir*62.,true,1.4),formFold(to+sunDir*190.,false,0.));
            float shade=dot(smoothstep(vec3(.485),vec3(.625),folds),vec3(.4,.35,.25));
            formSun.r=mix(formSun.r,.15+.04*min(formSun.r,20.)+30.*shade*shade,open);
            formSun.gb=mix(formSun.gb,vec2(1.-shade,1.-.8*shade),open);
            formSun.a=mix(formSun.a,2.+45.*shade,open);
            // Beyond the rooms the cloud closes. It glows towards the sun
            // and falls off to a dark blue grey on the other side.
            float towards=max(0.,mu);
            float glow=.5+.55*pow(towards,3.)+.7*pow(towards,14.);
            float lit=(1.-shade)*(1.-shade)*(.3+.7*towards*towards);
            roomLight=mix(1.,mix(glow,.4+1.6*lit,open),within);
          }
          ${c?`if(inBank){
            // Separate self-shadow from the penumbra cast by a placement.
            bankDepth=lightDepth+(1.-overBank)*formSun.r;
            bankSun=mix(1.,smoothstep(0.,1.,formSun.b),overBank);
            bankSky=bankSun*(1.-groundView*smoothstep(2.,7.,bankDepth));${_?`
            // From below the exposed sides still see the ground and
            // neighbouring clouds when their own column hides the sun.
            if(lowerView>0.)bankSky*=1.-.66*lowerView*smoothstep(1.,6.,bankDepth);`:``}
          }`:``}
          formSun.r+=lightDepth;
          formSun.gb*=exp(-lightDepth*vec2(.73,.38));
          lightDepth=formSun.r;
          // Share vertical cover in both directions. The bank contributes
          // its existing 33 m probe and the placements their full columns.
          float bankCover=ceiling;
          if(inBank)ceiling=max(ceiling,1.-exp(-.39*formSun.a));
          formSun.a+=1.98*bankCover;
          sampledLight.a=-1.;
          if(local.x>.0){
            vec4 physical=vec4(min(1.,local.x),local.yzw/local.x);
            ${p?`// The same density weights as the medium mixture. Shield
            // folds more than exposed caps; leave sky fill and bank light alone.
            float loss=dot(centreWater,formSunLoss)/local.x;
            float gain=sunGain*(1.-loss*(1.-.5*formSun.g));
            `:``}sampledLight=vec4(lightForm(p,physical,formSun,mu,phaseLight.x,slope,h,${p?`gain`:`sunGain`}${_?`,lowerView`:``}),profile);
            sampledLight.rgb*=mix(vec3(.8,.92,1.1)*roomLight,vec3(roomLight),smoothstep(.1,.8,roomLight));
          }`:``}
          litAt=distance;
        }
        ${l?``:`if(lightSteps<4)ceiling=density;`}
        ${l?`float fraction=formDensity/density;
        // Placed volumes already use real distances.
        float bankMass=trans*mass*(1.-fraction);
        bankWeight+=bankMass;
        bankDistance+=bankMass*distance;
        if(!inBank)ceiling=0.;
        ceiling=clamp(ceiling,0.,1.);`:``}
        ${c?`// Reuse the measured column at low quality. A single
        // density sample on the frayed underside can miss a solid roof.
        if(lightSteps<4)ceiling=max(ceiling,strata.z*.88*smoothstep(.7,4.,lightDepth));`:``}
        ${l?`vec3 radiance=vec3(0.);
        if(bankDensity>.0)radiance=${c?`lightCloud(bankDepth,bankDensity,y,phaseLight,front,sunGain*bankSun,ceiling,bankSky)`:`lightCloud(lightDepth,bankDensity,y,phaseLight,front,sunGain,ceiling)`};
        if(local.x>.0){
          radiance=mix(radiance,sampledLight.rgb,fraction);
          y=clamp(mix(y,profile,fraction),0.,1.);
        }`:`vec3 radiance=lightCloud(lightDepth,density,y,phaseLight,front,sunGain,ceiling);`}
        ${l&&c?`// Applying a sheet to every contribution behind it, including
        // the sky, gives the same weights as splitting the integral there.
        if(distance>sheets[3].x){
          vec4 sheet=sheets[1];
          if(distance>sheets[3].y)sheet=sheets[2];
          radiance=radiance*sheet.a+sheet.rgb;
        }`:l?`if(distance>iceAt)radiance=mix(radiance,ice.rgb,ice.a);`:``}
        ${Kc}
        colour+=trans*mass*radiance;
        distanceSum+=trans*mass*distance;
        trans*=1.-mass;
      }
      ${l?``:`if(layerScale>1.){
        start+=stepSize;
        if(start>=bounds.y)break;
        stepSize=min(bounds.y-start,projectedStride(anchor+(start-bounds.x),unit));
        distance=start+stepSize*phase;
      }else{
        distance+=stepSize+phase*growth;
        stepSize+=growth;
      }`}
    }
    ${l?`}`:``}
  }`:qc(c,d)}
  ${l||!u?``:c?`// The entire ordinary bank lies below the sheets.
  if(heightASL>sheetHeights.x&&h<0.)colour=colour*sheets[2].a+sheets[2].rgb*(1.-trans);`:`if(heightASL>sheetHeights.y&&h<0.)colour=mix(colour,ice.rgb*(1.-trans),ice.a);`}
  ${Gc(s,l,_,g)}${g?Wc:`colour+=sky*trans;`}
  ${l?`// Shreds blur the disc before thicker cloud leaves only its glow.
  // A wider image of the same light is dimmer.
  float smear=.0105*(1.-smoothstep(.45,.98,trans));
  float seen=smoothstep(.12,.7,trans)*pow(${As}/(${As}+smear),2.);
  float disk=glint(sunCos,${As},max(.00053,halfPixel)+smear);`:`float seen=smoothstep(.011,.09,trans);
  float disk=glint(sunCos,${As},max(.00053,halfPixel));`}
  vec3 core=beamColour();
  colour+=core*disk*sunPower()*21.*trans*seen${c?`*exp(-5.3*midCover)`:``};
  ${c?`if(showerCell.z<=0.)`:``}colour=showerLight(colour,ray,h,sunCos,bounds.x,trans);
  // The unbroken solar column is already in the sky integral.
  if(heightASL<baseHeight&&span>0.&&cloud>.06){
    float roof=${c?`distanceSum+trans*bounds.y`:`bounds.x`};
    // Ordinary open sky already includes direct aerosol scattering.
    // The localised shaft model also traces beams through dry slots.
    float receiver=cloudPath>0.?1.:1.-trans;
    if(receiver>.001)colour+=sunWindow(origin,ray,roof,mu)*smoothstep(.06,.42,cloud)*receiver;
  }
  // A ground hit is a geometric edge. The height-aware solver already
  // stops at the planet. Filter the flat fallback over one pixel only.
  float aerial=${s?`0.`:`(1.-smoothstep(-halfPixel,halfPixel,h))*(1.-smoothstep(baseHeight-90.,baseHeight,heightASL))`};
  ${l?`aerial*=trans;`:``}
  // The storm is viewed through the same low, wet valley as the distant
  // terrain. Integrate two exponential layers up to open sky. At grazing
  // angles the curvature of the atmosphere limits the effective path.
  float height=max(0.,heightASL-12.);
  float wetColumn=(.070*rainfall+.109*snowfall)*exp(-height/118.);
  float fogColumn=.315*haze*exp(-height/9.);
  float lowAir=wetColumn*inversesqrt(max(h,0.)*max(h,0.)+.0032)
    +fogColumn*inversesqrt(max(h,0.)*max(h,0.)+.00026);
  aerial=1.-(1.-aerial)*exp(-lowAir);
  colour=mix(colour,horizonColor,max(aerial,bankMist*.71));
  float droplets=1.;
  ${c?`if(showerCell.z>0.){
    float reach=min(bounds.x*1.35,distanceSum+trans*12000.);
    vec4 veil=localShower(ray,h,sunCos,reach);
    droplets=veil.a;
    colour=mix(colour,veil.rgb,droplets);
  }else `:``}if(rainFront>.001&&h<.40&&heightASL<baseHeight){
    vec2 cell=groundShower(ray*min(2050.,bounds.x));
    vec3 mist=rainDistanceColour(horizonColor,cell.x,cell.y);
    float belt=(1.-smoothstep(.012,.39,h))*smoothstep(-.075,.026,h);
    colour=mix(colour,mist,belt*(.32*rainfall+.52*cell.y));
  }
  if(charge>.001){
    // Let the wet air in front of the deck carry light from the actual
    // strike. The angle follows the world-space source during a pan.
    vec3 channel=flashPoint-origin;
    float align=clamp(dot(ray,normalize(channel)),0.,1.);
    float corona=pow(align,83.)+.32*pow(align,19.);
    colour+=vec3(.37,.47,1.)*corona/flashScale*(.27*charge+.15*discharge.z)*(.71+.29*rainfall);
  }
  // Primary bow in angular space about the antisolar direction. Falling
  // droplets are in front of the sky but behind opaque scene geometry.
  if(bow>.001&&sunCos<${c?`-.57&&h>-.075`:`-.69&&h>.0`}){
    float radius=acos(clamp(-sunCos,.0,1.));
    vec3 channel=(vec3(.736,.719,.701)-radius)*${c?`58.`:`69.`};
    vec3 spectrum=exp(-channel*channel);
    vec2 drops=cloudGrain((origin+ray*1050.+flow)*.00046,1.4);
    float column=.54+.53*smoothstep(.22,.62,drops.g);
    float visible=smoothstep(${c?`-.056,.014`:`0.,.072`},h)*bow*column*droplets${c?`*.66`:``};
    float inner=1.-smoothstep(.684,.734,radius);
    colour+=visible*(spectrum*vec3(.24,.182,.194)+vec3(.035,.035,.038)*inner);
    ${c?`vec3 outer=(vec3(.876,.903,.929)-radius)*44.;
    colour+=visible*exp(-outer*outer)*vec3(.027,.021,.022);`:``}
  }
  if(mode==1)colour=vec3(1.-trans);
  if(mode==2)colour=vec3(weatherAt(origin+ray*800.+flow));
  // A grazing ray through a raised bank may exceed the finite range
  // of the reflection and history targets' half-float depth channel.
  ${g?`depth=min(65504.,depth);`:`float depth=min(65504.,distanceSum+trans*12000.*layerScale);`}
  return vec4(max(colour,vec3(0.)),depth);
}
${d?kc(!0)+`
// Inverse of Three's equirectUv. UV zero addresses the first downloaded
// row on both backends. Radiance -Y writes the north pole first.
void main(){
  float az=(uvSky.x-.5)*6.28318530718;
  float elevation=(.5-stripe.x-uvSky.y*stripe.y)*3.14159265359;
  float ring=cos(elevation);
  vec3 ray=vec3(ring*cos(az),sin(elevation),ring*sin(az));
  vec4 sky=trace(ray);
  vec3 radiance=sky.rgb;
  if(night>.61)radiance+=visibleStars(sky,ray);
  gl_FragColor=vec4(radiance,1.);
}`:`void main(){
  vec2 screen=(uvSky+pixelSize*offset)*2.-1.;
  vec3 ray=normalize(mat3(cameraBasis)*vec3(screen*vec2(aspect,1.)*tanFov,-1.));
  gl_FragColor=trace(ray);
}`}`;return m?Xc(v):v}const Yc=[`charge`,`discharge`,`bow`,`mode`,`rainfall`,`snowfall`,`rainFront`,`greenCast`,`showerCell`,`stormAxis`,`stormTiming`,`vortexDisc`,`vortexTurn`];function Xc(e){let t=[];return e.replace(/uniform (int|float|vec4) ([^;]+);/g,(e,n,r)=>{let i=r.split(`,`).map(e=>e.trim()),a=i.filter(e=>!Yc.includes(e));if(a.length===i.length)return e;for(let e of i)a.includes(e)||t.push(`const ${n} ${e}=${n===`int`?`0`:n===`float`?`0.`:e===`vortexDisc`?`vec4(0.,0.,1.,0.)`:`vec4(0.)`};`);return a.length?`uniform ${n} ${a.join(`,`)};`:``}).replace(/(float cloudDensity\(vec3 p,float h,float level,bool fine\)\{)[\s\S]*?\n\}/,`$1
  return cloudVolume(p,h,level,fine,0.);
}`).replace(`varying vec2 uvSky;
`,e=>e+t.join(`
`)+`
`)}const Zc=e=>Yc.every(t=>{let n=e[t]?.value??0;return t===`stormAxis`||t===`vortexTurn`?!0:t===`stormTiming`?n.y===0:t===`vortexDisc`?n.w===0:t===`showerCell`?n.z===0:n.isVector4?n.lengthSq()===0:n===0}),Qc=Jc();function $c(e,t,n,r,i){let a=[],o=[],s=[],c,l=(e,t,n,r,i,a)=>(a?128:0)+t*16+(i?8:0)+(r?4:0)+(e?2:0)+ +!!n;function u(e,t,n,a,o,s=!1){return{pass:i+(e?`Layers`:``)+(t?`Forms`+t:o?`Raised`:``)+(n?`Attenuated`:``)+(a?`Calm`:``)+(s?`Quick`:``),source:r(e,t,n,a,o,s)}}function d(e,r,i,o,s,c){let d=l(e,r,i,o,s,c);if(!a[d]){let l=u(e,r,i,o,s,c);a[d]=t(n,l.source,jc,l.pass)}return a[d]}return{describe:u,compile(e,t,n,r,i,a=t>0,u=!1){let f=l(e,t,n,r,a,u);return o[f]??=(async()=>{let o=d(e,t,n,r,a,u);if(o!==c){let e=new F;e.add(o),await i(e)}s[f]=!0})().catch(e=>{throw o[f]=null,e})},select(t,n=0,r=!1,i=!1,o=n>0){let u=l(t,n,r,i,o),f=!s[u]&&s[u+128]?a[u+128]:d(t,n,r,i,o);c!==f&&(c?.removeFromParent(),e.add(f),c=f)},dispose(){for(let e of a)e&&(e.removeFromParent(),e.geometry.dispose(),e.material.dispose())}}}const el=1344,tl=(e,t=0,n=!1,r=!1,i=t>0)=>`
precision highp float;
varying vec2 uvSky;
uniform vec3 sunAcross,sunVertical;
uniform int shadeTaps;
${t?`uniform float shadeWidth;`:``}
${ps(e,i)}
${hs(e,i)}
${Tc(t,!0)}
${xc(e)}
void main(){
  vec2 uv=(uvSky-.5)*${t?`shadeWidth`:`2688.`};
  vec3 plane=sunAcross*uv.x+sunVertical*uv.y;
  // The axis is the sunlight direction, so the linear term in the shell
  // intersection is constant across the whole map.
  float r=airRadius+heightASL;
  float b=dot(sunDir,skyAxis)*r;
  float d=b*b-dot(plane,plane)-2.*r*dot(skyAxis,plane);
  float nearD=d-(heightASL-baseHeight)*(r+airRadius+baseHeight);
  float farD=d-(heightASL-topHeight)*(r+airRadius+topHeight);
  vec2 rainPath=rainAlongGround(uvSky-.5);
  float extinction=cloudExtinction();
  float thick=${t?`formColumn(origin+plane)`:`0.`};
  if(farD<=0.${t?`||(cloud<=0.&&stormTiming.y<=0.&&vortexDisc.w<=0.)`:``}){
    gl_FragColor=vec4(${t?`1.-exp(-thick)`:`0.`},0.,rainPath);return;
  }
  float entry=sqrt(max(nearD,0.))-b;
  float stride=(sqrt(farD)-b-entry)/float(shadeTaps);
  float t=entry+.5*stride;
  for(int i=0;i<32;i++){
    if(i>=shadeTaps||thick>5.)break;
    float rise=sqrt((airRadius+baseHeight)*(airRadius+baseHeight)+(b+t)*(b+t)-nearD);
    float h=(rise-airRadius-baseHeight)/layerDepth;
    vec3 p=origin+plane+sunDir*t;
    float rho=cloudDensity(p,h,.62,true);
    thick+=rho*stride*extinction;
    t+=stride;
  }
  gl_FragColor=vec4(1.-exp(-thick),0.,rainPath);
}`;function nl(e,{makePass:t,target:n}){let r=n({depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,format:q,minFilter:me}),i=new F,a=new u(-1,1,1,-1,0,1),o=new l,s=new l,c=new l,d=new l,f=new l,p=new O,m=new g(0,0,0,0),h=new g(0,0,0,0),_=new g(0,0,0,0),v={cloudShadeMap:{value:r.texture},cloudAxisU:{value:new l},cloudAxisV:{value:new l},cloudCentre:{value:c},cloudStrength:{value:0},cloudAir:{value:new J},cloudPath:{value:0}},b={value:16},x={value:2*el},S=new l,C=$c(i,t,{...e,sunAcross:{value:o},sunVertical:{value:s},shadeTaps:b,shadeWidth:x},tl,`shadow`),w=0,T=0,E=0,D=0,k=0,A=0,j=-1,M=null,N=null;return{uniforms:v,describe:C.describe,target:r,compile:C.compile,invalidate(){M=null},release(){r.dispose(),M=null},draw(t,n,l=0,u=l>0){let g=n===`high`?384:n===`low`?144:256,{origin:O,sunDir:P,skyAxis:F,cloud:I,flow:L,clock:R,snowfall:ee,night:z,rainFront:B}=e;w++;let V=e.lightMix.value;v.cloudStrength.value=(1-z.value)*V.x*(.765+.099*I.value)+z.value*V.y*.46;let H=e.sunset.value,U=V.x*(1-z.value)*(1-.96*e.rainfall.value)*(1-.65*ee.value)*(1-e.haze.value)*(1-.61*y.smoothstep(I.value,.55,.95));if(v.cloudAir.value.copy(e.cloudBeam.value).multiplyScalar(.8*U),v.cloudPath.value=0,e.strata.value.w){let t=e.drySlot.value.z>0,n=e.strata.value.z*y.smoothstep(I.value,.42,.71),r=t?(.23+4.22*n*n)*(1-.967*H*H):.21;v.cloudPath.value=89e-5+.001*e.haze.value,v.cloudAir.value.multiplyScalar(2.8*r*Math.exp(-2.36*e.midCover.value))}if(e.stormTiming?.value.y>0){let t=e.stormTiming.value.x,n=y.smoothstep(t,20,22.5)-y.smoothstep(t,24,28);v.cloudAir.value.multiplyScalar(1+1.9*n)}if(T&&r.width===g&&M===e.cloudNoise.value&&N===e.weatherFieldMap.value&&(e.showerCell.value.z<=0||p.distanceToSquared(e.groundWind.value)<4e-4)&&(!e.vortexDisc||Math.hypot(_.x-e.vortexDisc.value.x,_.y-e.vortexDisc.value.y,_.z-e.vortexDisc.value.z)<6&&Math.abs(_.w-e.vortexDisc.value.w)<.02)&&(!e.stormTiming||m.equals(e.stormTiming.value)&&h.equals(e.stormAxis.value))&&Math.abs(B.value-k)<.009&&Math.abs(I.value-E)<.006&&Math.abs(D-ee.value)<.02&&Math.abs(A-H)<.009&&d.distanceToSquared(P.value)<3e-6&&f.distanceToSquared(L.value)<.52&&c.distanceToSquared(O.value)<.56&&Math.abs(R.value-j)<.185)return;A=H,p.copy(e.groundWind.value),e.vortexDisc&&_.copy(e.vortexDisc.value),e.stormTiming&&(m.copy(e.stormTiming.value),h.copy(e.stormAxis.value)),c.copy(O.value),d.copy(P.value),o.crossVectors(F.value,d),o.lengthSq()<1e-6&&o.set(+(Math.abs(d.x)<.75),0,Math.abs(d.x)<.75?0:1).projectOnPlane(d),o.normalize(),s.crossVectors(d,o).normalize();let W=el;for(let t=0;t<l;t++){let n=e[`formCentre`+t].value,r=e[`formScale`+t].value;S.set(n.x,n.y,n.z).sub(c);let i=Math.max(Math.abs(S.dot(o)),Math.abs(S.dot(s))),a=.5*Math.hypot(1/r.x,1/r.y,1/r.z);W=Math.max(W,(i+a)/.85)}x.value=2*W;let G=1/x.value;v.cloudAxisU.value.copy(o).multiplyScalar(G),v.cloudAxisV.value.copy(s).multiplyScalar(G);let K=1-y.smoothstep(Math.abs(d.dot(F.value)),.07,.42);b.value=n===`high`?26+Math.round(6*K):n===`low`?10+Math.round(4*K):17+Math.round(10*K),f.copy(L.value),E=I.value,j=R.value,D=ee.value,k=B.value,r.setSize(g,g),C.select(e.strata.value.w>0,l,!1,!1,u),t.setRenderTarget(r),t.render(i,a),T++,M=e.cloudNoise.value,N=e.weatherFieldMap.value},stats:()=>({width:r.width,taps:b.value,frames:w,writes:T}),dispose(){C.dispose(),r.dispose()}}}const rl=`
precision highp float;
varying vec2 uvSky;
uniform sampler2D presentFrame,previousFrame;
uniform mat3 toPrevious,previousBasis;
uniform int scaledView;
uniform vec3 moved;
uniform vec2 oldLens,pixelSize,offset,scale;
uniform vec4 oldOffset;
uniform float retention,cloud,tracking,settle,wide,raised,soft;
vec4 tap(vec2 p){
  return texture2D(presentFrame,scale*clamp(p,pixelSize*.5,1.-pixelSize*.5));
}
// Average all nine strata around a traced pixel, then interpolate between
// pixel centres. In an enlarged target the plain taps fall between them
// and leave a comb.
vec4 strata(vec2 c){
  vec2 d=pixelSize*.6666667,p=(c+.5)*pixelSize;
  return .25*(tap(p+d)+tap(p-d)+tap(p+vec2(d.x,-d.y))+tap(p-vec2(d.x,-d.y)));
}
vec4 enlarged(vec2 p){
  vec2 g=p/pixelSize-.5,c=floor(g),f=g-c;
  return mix(mix(strata(c),strata(c+vec2(1.,0.)),f.x),
    mix(strata(c+vec2(0.,1.)),strata(c+1.),f.x),f.y);
}
void main(){
  // A still view averages subpixel samples in place. Undoing their
  // offset would blur the edges that this pass is here to clean up.
  vec2 p=uvSky-offset*pixelSize*(1.-step(.5,settle));
  vec4 now=tap(p);
  // Four bilinear taps at +/- 2/3 pixel average nine strata on a cut.
  // Widen the footprint during fast travel too. Otherwise the pattern
  // can show through the thin, backlit edge of a moving bank. Tall banks
  // are marched in long cells and need it at any speed.
  float bank=raised*smoothstep(.02,.23,cloud)*(retention<=0.?1.:max(tracking,wide));
  vec2 ds=pixelSize*(.5+bank/6.);
  vec4 s0=tap(p+vec2(ds.x,ds.y));
  vec4 s1=tap(p+vec2(-ds.x,ds.y));
  vec4 s2=tap(p-vec2(ds.x,ds.y));
  vec4 s3=tap(p-vec2(-ds.x,ds.y));
  // Transport the same footprint to a terrain receiver using depth.
  vec4 filtered=(s0+s1+s2+s3)*.25;
  if(settle>.5){
    // Start from the filtered frame and sharpen as the average fills up.
    // The first pass replaces the reduced picture that filled the wait.
    vec4 fresh=mix(filtered,now,min(1.,settle*.2));
    gl_FragColor=settle<1.5?fresh:mix(texture2D(previousFrame,uvSky),fresh,1./settle);
    return;
  }
  if(retention<=0.){
    vec4 cut=mix(now,scale.y<.99?enlarged(p):filtered,.38+.62*bank);
    gl_FragColor=vec4(cut.rgb,mix(now.a,cut.a,raised));
    return;
  }
  // Use the wider average on uncertain depth and distant cells.
  // Keep the detail on the face of a solid head.
  if(bank>0.){
    float highDepth=max(max(s0.a,s1.a),max(s2.a,s3.a));
    float lowDepth=min(min(s0.a,s1.a),min(s2.a,s3.a));
    float contrast=(highDepth-lowDepth)/max(500.,filtered.a);
    float scatter=max(smoothstep(.003,.084,contrast),.77*smoothstep(3600.,6000.,filtered.a));
    now=mix(now,filtered,bank*scatter);
  }
  // Inside a cloud every ray is random and nothing has an outline.
  if(soft>0.){
    vec4 round=enlarged(p)*.2;
    for(int k=0;k<8;k++){
      float a=float(k)*.7853982+.39;
      round+=.1*tap(p+pixelSize*(k%2==0?1.9:3.7)*vec2(cos(a),sin(a)));
    }
    now=mix(now,round,soft);
    filtered=mix(filtered,now,soft);
    s0=mix(s0,enlarged(p+ds*2.),soft);s1=mix(s1,enlarged(p+vec2(-ds.x,ds.y)*2.),soft);
    s2=mix(s2,enlarged(p-ds*2.),soft);s3=mix(s3,enlarged(p+vec2(ds.x,-ds.y)*2.),soft);
  }
  vec3 mean=filtered.rgb;
  vec3 low=min(min(s0.rgb,s1.rgb),min(s2.rgb,s3.rgb));
  vec3 high=max(max(s0.rgb,s1.rgb),max(s2.rgb,s3.rgb));
  // The lens transform carries rotation exactly. Translation is correct
  // at the measured cloud depth and tends to zero against clear sky.
  vec3 ray=normalize(toPrevious*vec3(uvSky*2.-1.,-1.));
  // Extinction distance is in world metres, even under a scaled rig.
  if(scaledView!=0)ray/=length(previousBasis*ray);
  vec3 prev=ray*now.a+moved;
  vec2 q=.5+(oldLens*prev.xy+oldOffset.zw*prev.yx)/max(.01,-prev.z)-oldOffset.xy;
  vec2 margin=min(q,1.-q);
  if(prev.z>=0.||min(margin.x,margin.y)<=0.){
    gl_FragColor=now;
    return;
  }
  vec4 history=texture2D(previousFrame,q);
  vec3 span=high-low;
  vec3 guard=span*.43+.056*mean+.009;
  vec3 limited=clamp(history.rgb,low-guard,high+guard);
  vec2 local=fract(p/pixelSize)-.5;
  float contribution=1.-smoothstep(.0,.62,dot(local,local));
  float miss=length(limited-history.rgb)/(length(mean)+.14);
  float reuse=retention-.167*contribution;
  reuse*=1.-.81*smoothstep(.031,.28,miss);
  // Very bright sources such as the small solar disc do not follow the wind.
  reuse*=1.-.75*smoothstep(1.7,5.1,max(now.r,history.r));
  // A soft edge seen against a different background has unreliable
  // parallax. Reject its history in proportion to the depth change.
  if(max(tracking,soft)>0.){
    float change=abs(history.a-now.a)/max(1.,max(now.a,history.a));
    reuse*=1.-max(.72*tracking,.5*soft)*smoothstep(.055,.4,change);
  }
  // Where a flash or a new edge leaves no history, hide the strata.
  float bare=bank*(1.-smoothstep(.3,.66,reuse));
  if(bare>0.)now.rgb=mix(now.rgb,enlarged(p).rgb,bare);
  float depth=mix(now.a,history.a,clamp(reuse,0.,.77));
  gl_FragColor=vec4(mix(now.rgb,limited,reuse),depth);
}`;function il(e=0){let t={index:0,count:1},n=null,r=0,i=!1,a=Math.max(1,Math.round(e*.618)),o=(e,t)=>t?o(t,e%t):e;for(;o(a,e)>1;)a++;let s=new H,c=new H,u=new H,d=0,f=0,p=!1,m=new H,h=new J,_=new l,b=new l,x=new l,S=new O,C=new l,w=new l,T=new g(0,0,0,0),E=new O,D=new O,k=new g(0,0,0,0),A=new g(0,0,0,0),j=new g(0,0,0,0),M=new g(0,0,0,0),N=new v,P=new l,F=new v,I=[[-.25,.25],[.25,-.25],[-.25,-.25],[.25,.25]],L={presentFrame:{value:null},previousFrame:{value:null},toPrevious:{value:N},oldLens:{value:S},oldOffset:{value:T},moved:{value:P},previousBasis:{value:new v},scaledView:{value:0},retention:{value:0},tracking:{value:0},settle:{value:0},wide:{value:0},raised:{value:0},soft:{value:0},scale:{value:new O(1,1)}},R={first:0,reused:0,stationary:0,settling:0,traced:[0,0]},ee=-1,z=0,B=-1,V,U,W,G,K,q,te,ne,re,ie,ae;function oe(o,l,g,v,O,H=!1){let oe=ae===O&&V===l.cloudNoise.value&&U===l.weatherFieldMap.value&&B===l.mode.value,se=l.showerCell?.value.z>0?D.distanceTo(l.groundWind.value):0,ce=l.clock.value-ee,J=oe?Math.max(_.distanceTo(l.sunDir.value),E.distanceTo(l.lightMix.value),Math.abs(l.cloud.value-W),Math.abs(l.night.value-K),Math.abs(l.sunset.value-q),Math.abs(l.haze.value-G),Math.min((l.flashScale?.value??1)>1?.05:1,Math.abs((l.charge?.value??0)-d)*.8),Math.abs(l.rainfall.value-te),Math.abs(l.snowfall.value-ne),Math.abs((l.bow?.value??0)-f),Math.abs(l.rainFront.value-re),Math.abs(l.airSpeed.value-ie)*.25,se*.15):1/0,le=o.projectionMatrix.elements,ue=m.elements,de=Math.max(Math.abs(le[8]-ue[8]),Math.abs(le[9]-ue[9]),Math.abs(le[1]-ue[1]),Math.abs(le[4]-ue[4]));if(oe&&ce===0&&J===0&&(!l.stormTiming||k.equals(l.stormTiming.value)&&A.equals(l.stormAxis.value))&&(!l.vortexDisc||j.equals(l.vortexDisc.value)&&M.equals(l.vortexTurn.value))&&x.equals(l.flow.value)&&h.equals(l.horizonColor.value)&&o.matrixWorld.equals(u)&&de<1e-12&&Math.abs(le[0]-ue[0])<1e-12&&Math.abs(le[5]-ue[5])<1e-12&&(!H||e&&B===0)){if(H&&(r=0,i=!1),i&&t.index+1<t.count)return t.index++,R.settling--,`settle`;if(i=!1,r>=e||B!==0)return R.settling=0,R.stationary++,`hold`;t.index=0,t.count=Math.max(1,Math.min(8,Math.round(g*v/21e4))),i=!0;let n=++r;return R.settling=(e-n+1)*t.count-1,l.offset.value.set((.5+n*.7548776662)%1-.5,(.5+n*.569840291)%1-.5),l.jitter.value=1+n*a%e/e,L.settle.value=n,L.retention.value=L.tracking.value=0,l.pixelSize.value.set(1/g,1/v),L.scale.value.set(1,1),R.traced[0]=g,R.traced[1]=v,`settle`}r=0,i=!1,R.settling=e,t.index=0,t.count=1,L.wide.value=(l.layerScale?.value??1)>1?.75:0,L.settle.value=0,w.setFromMatrixColumn(o.matrixWorld,2),o.scaled&&w.normalize();let fe=b.distanceToSquared(l.origin.value),pe=6+12*((l.layerScale?.value??1)-1),me=oe&&B===0&&ce>0&&ce<.19&&J<.058&&x.distanceToSquared(l.flow.value)<9&&fe<pe*pe&&w.dot(C)>.925&&de<.25&&Math.abs(le[5]/ue[5]-1)<.13&&Math.abs(le[0]/ue[0]-1)<.13;if(me){F.setFromMatrix4(c),s.multiplyMatrices(c,o.matrixWorld),N.setFromMatrix4(s),o.asymmetric&&N.multiply(o.rayBasis);let e=N.elements;for(let t=0;t<3;t++)e[t]/=le[0],e[3+t]/=le[5];S.set(ue[0]*.5,ue[5]*.5),T.set(ue[8]*.5,ue[9]*.5,ue[4]*.5,ue[1]*.5),L.scaledView.value=+!!p,p&&L.previousBasis.value.setFromMatrix4(u),P.copy(l.origin.value).sub(b).add(l.flow.value).sub(x).applyMatrix3(F),L.retention.value=Math.max(.56,.928-J*3.1-ce*.43-.11*y.smoothstep(fe,36,900)),l.offset.value.fromArray(I[z%4]),z++,l.jitter.value=z*.61803398875%1,R.reused++}else z=0,L.retention.value=0,l.offset.value.set(0,0),l.jitter.value=e?1e-5:0,R.first++;let he=me&&fe>=36;L.tracking.value=he?y.smoothstep(fe,36,103):0;let ge=me?n??(he?.6:.5):e&&l.mode.value===0?.6:1,_e=Math.ceil(g*ge),ve=Math.ceil(v*ge);return l.pixelSize.value.set(1/_e,1/ve),L.scale.value.set(_e/g,ve/v),R.traced[0]=_e,R.traced[1]=ve,me?he&&n===null?`rapid`:`motion`:`first`}function se(e,t,n){b.copy(t.origin.value),_.copy(t.sunDir.value),x.copy(t.flow.value),E.copy(t.lightMix.value),t.groundWind&&D.copy(t.groundWind.value),c.copy(e.matrixWorldInverse),C.copy(w),p=e.scaled,u.copy(e.matrixWorld),m.copy(e.projectionMatrix),h.copy(t.horizonColor.value),d=t.charge?.value??0,f=t.bow?.value??0,t.vortexDisc&&(j.copy(t.vortexDisc.value),M.copy(t.vortexTurn.value)),t.stormTiming&&(k.copy(t.stormTiming.value),A.copy(t.stormAxis.value)),ee=t.clock.value,B=t.mode.value,V=t.cloudNoise.value,U=t.weatherFieldMap.value,W=t.cloud.value,G=t.haze.value,K=t.night.value,q=t.sunset.value,te=t.rainfall.value,ne=t.snowfall.value,re=t.rainFront.value,ie=t.airSpeed.value,ae=n}return{resolve:L,stats:R,strip:t,prepare:oe,save:se,set scale(e){n=e},invalidate:()=>{ae=void 0}}}function al(e,t){if(!Number.isSafeInteger(e)||e<=0)throw RangeError(`${t} must be a positive safe integer`)}function ol(e,t,n,r,i){let a=Math.max(n,r,i),o=t*4;if(a===0){e[o]=0,e[o+1]=0,e[o+2]=0,e[o+3]=0;return}let s=Math.floor(Math.log2(a))+1,c=2**s;a>=c?s++:a<c/2&&s--,s=Math.max(-127,Math.min(127,s));let l=2**(8-s);e[o]=Math.min(255,Math.floor(n*l)),e[o+1]=Math.min(255,Math.floor(r*l)),e[o+2]=Math.min(255,Math.floor(i*l)),e[o+3]=s+128}function sl(e,t,n,r){let i=e[n*4+t],a=n+1,o=Math.min(r,n+127);for(;a<o&&e[a*4+t]===i;)a++;return a-n}function cl(e,t,n,r,i){let a=0;for(;a<n;){let o=sl(e,t,a,n);if(o>=4){r[i++]=128+o,r[i++]=e[a*4+t],a+=o;continue}let s=a;for(a+=o;a<n&&a-s<128;){let r=sl(e,t,a,n);if(r>=4)break;let i=Math.min(r,128-(a-s));if(a+=i,i<r)break}let c=a-s;r[i++]=c;for(let n=s;n<a;n++)r[i++]=e[n*4+t]}return i}function ll(e,t,n,r){let i=new Uint8Array(t*4);for(let a=0;a<t;a++){let t=r+a*n;ol(i,a,Math.max(0,e[t]),Math.max(0,e[t+1]),Math.max(0,e[t+2]))}if(t<8||t>32767)return i;let a=4+4*(t+Math.ceil(t/128)),o=new Uint8Array(a);o[0]=2,o[1]=2,o[2]=t>>8,o[3]=t&255;let s=4;for(let e=0;e<4;e++)s=cl(i,e,t,o,s);return s===o.length?o:o.slice(0,s)}function ul(e,t){if(al(e,`width`),al(t,`height`),!Number.isSafeInteger(e*4))throw RangeError(`width is too large`);let n=`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${t} +X ${e}\n`,r=new TextEncoder().encode(n),i=[],a=0,o=r.length,s;return{writeRow(n,r=4,c=0){if(s)throw TypeError(`cannot write after finish()`);if(a>=t)throw RangeError(`all image rows have already been written`);if(!(n instanceof Float32Array))throw TypeError(`row must be a Float32Array`);if(r!==3&&r!==4)throw RangeError(`stride must be 3 or 4`);if(!Number.isSafeInteger(c)||c<0)throw RangeError(`offset must be a non-negative safe integer`);let l=c+e*r-1;if(!Number.isSafeInteger(l)||l>=n.length)throw RangeError(`row does not contain enough RGB components`);for(let t=0;t<e;t++){let e=c+t*r;if(!Number.isFinite(n[e])||!Number.isFinite(n[e+1])||!Number.isFinite(n[e+2]))throw RangeError(`row RGB components must be finite`)}let u=ll(n,e,r,c);i.push(u),o+=u.length,a++},finish(){if(s)return s;if(a!==t)throw RangeError(`expected ${t} rows, received ${a}`);s=new Uint8Array(o),s.set(r);let e=r.length;for(let t of i)s.set(t,e),e+=t.length;return i.length=0,s}}}function dl(e,t,n){let r={};for(let[i,{value:a}]of Object.entries(t))if(i.startsWith(`form`)&&a?.isTexture){if(!n.has(a)){let t=a.clone();t.wrapR=a.wrapR;let r=a.image;t.source=new w(i===`formLightGrid`?{...r,data:r.data.slice()}:r),i===`formNoise`&&(t.generateMipmaps=!0,e.isWebGLRenderer&&ao(e,t)),t.needsUpdate=!0,n.set(a,t)}r[i]={value:n.get(a)}}else r[i]={value:a?.isTexture?a:a?.clone?.()??a};return r}async function fl(e,t,{width:n,forms:r,raised:i=r>0,atmosphere:a,settings:o,makePass:s,target:c,offscreen:l,disposed:d,network:f}){let p=n/2,m=32768/n,h=ul(n,p),g=e.isWebGLRenderer?new Float32Array(4*m*n):null,_=new u(-1,1,1,-1,0,1),v=new F,y=/* @__PURE__ */ new Map,b,x,S;try{let u=dl(e,t,y),C=u.strata.value.w>0;u.stripe={value:new O(0,m/p)},u.pixelSize.value.set(1/n,1/p),u.steps.value=o.steps*4,u.sampleBudget.value=o.steps,u.lightSteps.value=o.lights,u.jitter.value=u.mode.value=0,b=nl(u,{makePass:s,target:c}),Object.assign(u,b.uniforms);let w=Jc({atmosphere:a,layered:C,forms:r,raised:i,panorama:!0,network:f}),T=`panorama`+(a?`Air`:``)+(C?`Layers`:``)+r+(i&&!r?`Raised`:``)+(f?`Neural`:``);x=s(u,w,jc,T),x.material.toneMapped=!1,v.add(x),S=c({type:xe,minFilter:Y,magFilter:Y,depthBuffer:!1,stencilBuffer:!1}),S.setSize(n,m);for(let t=0;t<p;t+=m){u.stripe.value.x=t/p;let a=await l(()=>(t===0&&b.draw(e,`high`,r,i),e.setRenderTarget(S),e.render(v,_),g?e.readRenderTargetPixelsAsync(S,0,0,n,m,g):e.readRenderTargetPixelsAsync(S,0,0,n,m)));if(d())throw Error(`Sky disposed during export`);if(!(a instanceof Float32Array)||a.length!==n*m*4)throw Error(`Expected linear RGBA float pixels from sky export`);for(let e=0;e<m;e++)h.writeRow(a,4,e*n*4)}return h.finish()}finally{x?.geometry.dispose(),x?.material.dispose(),S?.dispose(),b?.dispose();for(let e of y.values())e.dispose()}}const pl={low:{height:216,steps:24,lights:3},medium:{height:432,steps:48,lights:5},high:{height:768,steps:76,lights:6}};function ml(e,t,n=jc){let r=new a({depthWrite:!1,depthTest:!1,uniforms:e,vertexShader:n,fragmentShader:t}),i=new W(new U(2,2),r);return i.frustumCulled=!1,i}function hl(e,t){let n=ml({},Jc(t)),r=new F,i=gl({type:C,depthBuffer:!1});r.add(n);let a=e.getRenderTarget();e.setRenderTarget(i);let o=e.compileAsync(r,new u(-1,1,1,-1,0,1));return e.setRenderTarget(a),{ready:o,dispose(){n.geometry.dispose(),n.material.dispose(),i.dispose()}}}const gl=e=>new L(1,1,e);function _l(e){let t=new g,n=new g,r=new g,i=new g,a,o,s,c;function l(l){if(a=o=s=!1,c=e.getScissorTest?.()??!1,!e.isWebGLRenderer){c&&e.setScissorTest(!1);return}let u=e.getPixelRatio();e.getViewport(t),e.getCurrentViewport(i),a=!i.equals(l?.viewport??r.copy(t).multiplyScalar(u).floor()),e.getScissor(n),r.copy(n).multiplyScalar(u);let d=l?.scissor??i.copy(r).floor();if(!r.round().equals(d)){let t=e.getContext();o=!r.fromArray(t.getParameter(t.SCISSOR_BOX)).equals(d)}if(l&&c!==l.scissorTest){let t=e.getContext();s=t.isEnabled(t.SCISSOR_TEST)===c}}function u(){a&&e.setViewport(t),o&&e.setScissor(n),(s||!e.isWebGLRenderer&&c)&&e.setScissorTest(c)}return function(t){let n=e.getRenderTarget(),r=e.getActiveCubeFace(),i=e.getActiveMipmapLevel(),a=e.xr.enabled,o=e.getMRT?.();l(n),e.xr.enabled=!1;try{return o&&e.setMRT(null),t()}finally{e.xr.enabled=a,o&&e.setMRT(o),e.setRenderTarget(n,r,i),u()}}}async function vl(e,t,n,r,i,a=null,o=null,s=[],c=``,d=0,f=!1){let p=a?.makePass??ml,m=()=>(a?.target??gl)({type:C,depthBuffer:!1,stencilBuffer:!1}),h=is(i),_=cc(i),b=new J,x=new J().fromArray(Ms);a||ao(n,h.volume.value);let S={broadBeam:{value:new J},baseBeam:{value:new J},crestBeam:{value:new J},airColumn:{value:new v},returnDepth:{value:new l},bankScreen:{value:new g},aerosolReturn:{value:new l},midPaths:{value:new v},icePaths:{value:new v},cloudBeam:{value:new J},middleBeam:{value:new J},iceBeam:{value:new J},skyDiffuse:{value:new J},groundAlbedo:{value:i.groundAlbedo},fairDay:{value:0},aureole:{value:310},sheetDepth:{value:0},clearLoss:{value:new l},airGain:{value:1},airNight:{value:0},rainfall:{value:0},snowfall:{value:0},rainFront:{value:0},airSpeed:{value:1},solarDir:r.sunDir,moonDir:{value:new l(.45,.65,-.5).normalize()},lightMix:{value:new O(1,0)},...r,weatherFieldMap:{value:h.coverage},cloudNoise:h.volume,daylightAir:h.daylight,origin:{value:new l},skyAxis:{value:new l},heightASL:{value:0},updraft:{value:new l},cameraBasis:{value:new H},aspect:{value:1},tanFov:{value:1},steps:{value:0},sampleBudget:{value:1},lightSteps:{value:0},mode:{value:0},jitter:{value:0},pixelSize:{value:new O},offset:{value:new O}},w=ts(S,s,n);s.length&&await w.initialize();let T=nl(S,{makePass:p,target:a?.target??gl});Object.assign(S,T.uniforms);let E=m(),D=new F,k=new u(-1,1,1,-1,0,1),A=$c(D,p,S,(e,t,n,i,a,s)=>!e&&!o&&!t&&!i&&!a?Qc:Jc({atmosphere:!!o,layered:e,forms:t,raised:a,network:c,attenuated:n,calm:i,quick:s,terrain:!!r.terrain}),(o?`traceAir`:`trace`)+(c?`Neural`:``));if(a){let e=s.length,t=e>0,n=[{pass:`resolve`,source:rl},{pass:`display`,source:Ac},T.describe(!1,e,!1,!1,t),A.describe(!1,e,s.some(e=>e.sunLoss>0),f,t)];o&&n.push({pass:`air`,source:Es}),await a.prepare(n),await Ue()}let j=o&&await ks(o,{makePass:p,target:a?.target??gl,uniforms:S,vertex:`
varying vec2 uvSky;
void main(){
  uvSky=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`});j&&Object.assign(S,j.uniforms);let M=il(d),N=new F,P=p({...M.resolve,pixelSize:S.pixelSize,offset:S.offset,cloud:S.cloud},rl,jc,`resolve`);N.add(P);let I=m(),L=m();M.resolve.presentFrame.value=E.texture;let R=Oc(),ee={skyTexture:{value:E.texture},toSky:R.projection,waterHorizon:S.horizonColor},z=()=>w.count>0||S.layerScale.value>1||S.greenCast.value>0,B={value:0};a&&await Ue();let V=p({skyDither:B,...ee,toSky:R.screen,skyToWorld:R.skyToWorld,correctView:R.correctView,aspect:S.aspect,tanFov:S.tanFov,horizonColor:S.horizonColor,night:S.night,haze:S.haze,mode:S.mode,layerScale:S.layerScale,skyAxis:S.skyAxis},Ac,`
 varying vec3 skyCoord;
 varying vec3 worldRay;
 uniform mat3 toSky;
 uniform float aspect,tanFov;
 void main(){
   vec3 ray=vec3(position.xy*vec2(aspect,1.)*tanFov,-1.);
   skyCoord=toSky*ray;
   worldRay=transpose(mat3(viewMatrix))*ray;
   #ifdef USE_REVERSED_DEPTH_BUFFER
     gl_Position=vec4(position.xy,0.,1.);
   #else
     gl_Position=vec4(position.xy,1.,1.);
   #endif
 }`,`display`),U=V.onBeforeRender;V.onBeforeRender=function(){let e=n.getRenderTarget(),t=a?(!e||e.isPostProcessingRenderTarget)&&!n.getOutputRenderTarget?.():!e;B.value=t&&z()?a?2:1:0,U.apply(this,arguments)},V.name=`AllWeatherJS · Sky`,V.renderOrder=1e3,V.material.depthTest=!0,V.material.fog=!1,V.raycast=()=>{},e.add(V);let W=_l(n),G=!1,K=!1,q=!1,te=null,ne=()=>{G=!1,M.invalidate(),T.invalidate(),j?.invalidate()},re=a?null:n.domElement;return re?.addEventListener(`webglcontextrestored`,ne),{uniforms:S,sky:V,shadow:T,reflection:ee,air:j,setCloudForms(e){w.replace(e),ne()},async prepareCloudForms(e,t,n,{keepHistory:r=!1,hold:i}={}){return i&&w.hold(i),!await w.prepare(e,t,n)||K?!1:(r?T.invalidate():ne(),!0)},fadeCloudForms(e,t){w.fade(e,t)},setMotionScale(e){M.scale=e},setMotionFilter(e){M.resolve.soft.value=e},async compile({layered:e=!1,forms:t=0,storms:r=!1,raised:i=!1,quick:o=!1}={}){if(!Number.isInteger(t)||t<0||t>4)throw RangeError(`Expected 0 to 4 cloud forms`);if(a&&(await a.prepare([T.describe(!!e,t,!1,!1,i||t>0),A.describe(!!e,t,!1,f&&!r,i||t>0)]),K))throw Error(`Sky already disposed`);let s=e=>t=>{let r;return W(()=>{n.setRenderTarget(e),r=n.compileAsync(t,k)}),r};await Promise.all([A.compile(!!e,t,!1,f&&!r,s(E),i||t>0,o&&!a&&t>0),a?null:T.compile(!!e,t,!1,!1,s(T.target),i||t>0),a?null:te??=s(L)(N)])},async exportHDR({width:e=2048}={}){if(e!==2048&&e!==4096)throw RangeError(`Expected an HDR width of 2048 or 4096`);if(!G)throw Error(`Call sky.update before exporting`);if(q)throw Error(`Sky export already in progress`);if(e>(a?.maxTextureSize??n.capabilities.maxTextureSize))throw RangeError(`HDR width exceeds the device texture limit`);q=!0;try{return w.finish()&&(M.invalidate(),T.invalidate()),await fl(n,S,{width:e,forms:w.count,raised:z(),atmosphere:!!j,settings:pl.high,offscreen:W,network:c,makePass:p,target:a?.target??gl,disposed:()=>K})}finally{q=!1}},invalidateHistory(e=!1){ne(),e&&(T.release(),j?.release(),I.dispose(),L.dispose())},setCamera(e){t!==e&&(t=e,ne())},render(e=`medium`,r){G=!1;let i=pl[e]??pl.medium,o=a?.maxTextureSize??n.capabilities.maxTextureSize;t.updateWorldMatrix(!0,!1),S.origin.value.setFromMatrixPosition(t.matrixWorld),S.skyAxis.value.set(0,1,0),S.heightASL.value=S.origin.value.y;let s=w.sync(S.flow.value);s&&T.invalidate();let c=S.aloft.value.w>0||S.midCover.value>0,l=_(S.solarDir.value.y,S.layerScale.value,S.heightASL.value,c,S.sheetHeights.value,S.cloud.value,Math.max(S.rainFront.value,S.rainfall.value,S.snowfall.value,S.stormTiming.value.y),r);S.fairDay.value=l.fairDay,S.aureole.value=l.aureole,S.airColumn.value.fromArray(l.column),S.returnDepth.value.fromArray(l.returnDepth),S.aerosolReturn.value.fromArray(l.aerosol),S.bankScreen.value.fromArray(l.screen),S.airGain.value=l.gain,S.airNight.value=S.night.value*l.nightGain,S.airSun.value.multiplyScalar(l.disc),S.cloudBeam.value.fromArray(l.beam),S.broadBeam.value.fromArray(l.broad),S.baseBeam.value.fromArray(l.base),S.crestBeam.value.fromArray(l.crest),S.midPaths.value.fromArray(l.midPaths),S.icePaths.value.fromArray(l.icePaths),S.middleBeam.value.fromArray(l.middle),S.iceBeam.value.fromArray(l.ice),S.skyDiffuse.value.fromArray(l.diffuse),S.clearLoss.value.fromArray(l.eyeLoss),S.sheetDepth.value=l.sheetDepth;let u=Math.max(y.smoothstep(S.cloud.value,.5,.9),S.haze.value,S.snowfall.value,S.rainfall.value);b.copy(x).multiplyScalar(S.airNight.value),b.r+=l.horizon[0],b.g+=l.horizon[1],b.b+=l.horizon[2],S.horizonColor.value.lerp(b,1-u);let d=R.aim(t,S,w.count===0),p=S.aspect.value,m=Math.abs(t.aspect-p)<1e-10?t.aspect:p,h=Math.max(1,Math.floor(Math.min(i.height*Math.min(1,Math.sqrt(2.4/m)),o/m))),g=Math.min(o,Math.max(1,Math.round(h*m))),v=S.airTravel.value;S.updraft.value.set(76*Math.sin(v*.013),48*Math.sin(v*.017),-59*Math.sin(v*.021));let C=h*65536+g,O=M.prepare(d,S,g,h,C,s);if(O===`hold`){G=!0;return}E.setSize(g,h),I.setSize(g,h),L.setSize(g,h),E.viewport.set(0,0,...M.stats.traced);let P=z();M.resolve.raised.value=+!!P;let{index:F,count:B}=M.strip,V=O===`settle`&&B>1;if(E.scissorTest=V,V){let e=Math.floor(h*F/B);E.scissor.set(0,e,g,Math.floor(h*(F+1)/B)-e)}else E.scissor.set(0,0,g,h);S.steps.value=O===`motion`||O===`first`&&M.stats.traced[1]<h?i.steps:Math.round(i.steps*1.5),S.sampleBudget.value=i.steps,S.lightSteps.value=i.lights,M.resolve.previousFrame.value=O===`first`?null:I.texture;try{if(W(()=>{T.draw(n,e,w.count,P),j?.draw(n,t),A.select(S.strata.value.w>0,w.count,w.attenuated,f&&Zc(S),P),n.setRenderTarget(E);let r=n.autoClear,i=V&&!n.isWebGLRenderer;n.autoClear=r&&!V;let a=i&&n.getScissorTest();i&&n.setScissorTest(!0);try{n.render(D,k)}finally{n.autoClear=r,i&&n.setScissorTest(a)}V&&F+1<B||(n.setRenderTarget(L),n.render(N,k))}),V&&F+1<B){G=!0;return}[I,L]=[L,I],ee.skyTexture.value=I.texture,M.save(d,S,C),G=!0}catch(e){throw ne(),e}},stats:()=>({cloudTarget:[E.width,E.height],primarySteps:S.steps.value,lightSamples:S.lightSteps.value,layers:S.strata.value.w?3:2,integration:S.strata.value.w?`world-space cloud bank, altocumulus and cirrus`:`world-space volumetric cumulus and high cirrus`,noiseResolution:h.volume.value?.image.width,cloudForms:w.count,shadow:T.stats(),history:M.stats,formLighting:{mode:c?`neural`:`analytic`,pending:w.pending,writes:w.writes}}),dispose(){K=!0,re?.removeEventListener(`webglcontextrestored`,ne),V.removeFromParent(),t=null,A.dispose(),w.dispose();for(let e of[P,V])e.geometry.dispose(),e.material.dispose();E.dispose(),I.dispose(),L.dispose(),T.dispose(),j?.dispose(),h.dispose()}}}const yl=()=>({value:new l}),bl=()=>({value:new J}),xl=()=>({value:0}),Sl=e=>e?.isPerspectiveCamera&&!e.isArrayCamera;function Cl(e){if(![`low`,`medium`,`high`].includes(e))throw RangeError(`Unknown sky quality: `+e)}function wl(){return{cloud:xl(),clock:xl(),sunset:xl(),night:xl(),haze:xl(),charge:xl(),bow:xl(),airTravel:xl(),groundWind:{value:new O},discharge:{value:new g(0,0,0,0)},flashScale:{value:1},layerScale:{value:1},airRadius:xl(),baseHeight:xl(),layerDepth:xl(),topHeight:xl(),strata:{value:new g(0,0,0,0)},aloft:{value:new g(1,0,0,0)},midCover:xl(),greenCast:xl(),sheetHeights:{value:new O(gi(1),_i(1))},drySlot:{value:new g(0,0,0,0)},showerCell:{value:new g(0,0,0,0)},vortexDisc:{value:new g(0,0,0,0)},vortexTurn:{value:new g(0,0,0,0)},stormAxis:{value:new g(0,0,0,0)},stormTiming:{value:new g(0,0,0,0)},horizonColor:bl(),airSun:bl(),solarDir:yl(),sunDir:yl(),flow:yl(),flashPoint:yl()}}function Tl(e,t,n,r){t?e.set(t.x-n,t.z-r,t.across,t.along):e.set(0,0,0,0)}function El(e,t,n,r){if(n){let r=n.verticalScale??1;e.layerScale.value=r,e.sheetHeights.value.set(n.middleHeight??gi(r),n.cirrusHeight??_i(r)),e.airRadius.value=Math.min($.radius*1e3,cs*r**3),e.baseHeight.value=307*r,e.layerDepth.value=478*r,e.topHeight.value=785*r,e.strata.value.set(n.development,n.streets,n.shelf,320/n.spacing);let i=Math.min(1,t.clouds/.15);e.aloft.value.set(n.axisX,n.axisZ,n.cirrus*i,n.ripples*i),e.midCover.value=n.stratus*i,e.greenCast.value=(n.green??0)*i;let a=t.flow.x-n.originX,o=t.flow.z-n.originZ;Tl(e.drySlot.value,n.opening,a,o),Tl(e.showerCell.value,n.shower,a,o)}else e.strata.value.w&&(e.layerScale.value=1,e.sheetHeights.value.set(gi(1),_i(1)),e.strata.value.set(0,0,0,0),e.aloft.value.set(1,0,0,0),e.midCover.value=e.greenCast.value=0,e.drySlot.value.set(0,0,0,0),e.showerCell.value.set(0,0,0,0));e.sunDir.value.copy(t.night>.7?t.moon:t.sun),e.solarDir.value.copy(t.sun),e.moonDir.value.copy(t.moon),e.lightMix.value.set(t.daylight,t.moonlight),e.horizonColor.value.copy(t.horizon),r.turbidity===Ai.turbidity?e.airSun.value.copy(t.tint):ma(e.airSun.value,t.sun.y,r),e.clock.value=t.time,e.night.value=t.night,e.sunset.value=t.sunset,e.haze.value=t.fog,e.cloud.value=t.clouds,e.rainFront.value=t.front,e.rainfall.value=t.rain,e.snowfall.value=t.snow,e.airSpeed.value=t.speed*.2,e.airTravel.value=t.airTravel,e.flow.value.copy(t.flow),e.groundWind.value.set(t.windX,t.windZ),Na(t.passage,e.stormAxis.value,e.stormTiming.value);let i=t.vortex;e.vortexDisc.value.set(i?.x??0,i?.z??0,i?.radius??0,i?.weight??0),e.vortexTurn.value.set(i?.time??0,i?.rate??0,0,0),e.charge.value=t.charge,e.bow.value=(t.rainbow??0)*(t.sunlight??0);let a=t.strike,o=a?.source??t.flash;e.flashScale.value=o.spread??1,e.flashPoint.value.set(a?.cloudX??o.x,o.y,a?.cloudZ??o.z),e.discharge.value.set(a?.returnStroke??0,a?.impact??0,a?.afterglow??0,a?.age??0)}async function Dl({scene:e,renderer:t,camera:n,quality:r=`medium`,fields:i,atmosphere:a=!1,turbidity:o=a?.turbidity??i?.turbidity,groundAlbedo:s=a?.groundAlbedo??i?.groundAlbedo,cloudForms:c=[],cloudFormLighting:l=`analytic`,settle:u=0,staged:d=!1,[Mc]:f}={}){if(!e?.isScene||!Sl(n)||!(t?.isWebGLRenderer||t?.isWebGPURenderer))throw TypeError(`Expected a Scene, PerspectiveCamera and a Three.js renderer`);Cl(r);let p=ki({turbidity:o,groundAlbedo:s});if(a&&a!==!0){po(a);let e=ki(a);if(a.turbidity===void 0||a.groundAlbedo===void 0)a=!0;else if(e.turbidity!==p.turbidity||e.groundAlbedo!==p.groundAlbedo)throw RangeError(`Atmosphere tables must match sky turbidity and groundAlbedo`)}if(!Number.isInteger(u)||u<0||u>64)throw RangeError(`Expected settle from 0 to 64 frames`);let m=Yo(c);if(l!==`analytic`&&l!==`neural`)throw RangeError(`Expected analytic or neural cloud form lighting`);let h=null;if(t.isWebGPURenderer){if(await t.init(),!t.backend.isWebGPUBackend)throw Error(`Use WebGLRenderer when native WebGPU is unavailable`);let{createSkyBackend:e}=await import(`./gpu-BKwzOS2y.js`);h=await e(t)}else if(!t.extensions.has(`EXT_color_buffer_float`))throw Error(`The sky needs renderable half-float textures`);i=i==null?await yo(p):await bo(i,p);let g=a===!0?await ho(p):a||null,_=l===`neural`?(await import(`./form-network-DXAbL7pQ.js`)).formNetwork:``,v=wl();f&&Object.assign(v,{terrain:{value:f.plane},landRange:f.range,landGrid:f.grid});let y=await vl(e,n,t,v,i,h,g,m,_,u,d===!0),b,x=null,S;return{sky:y.sky,shadowUniforms:y.shadow.uniforms,reflection:y.reflection,airUniforms:y.air?.host??null,invalidateHistory(e){y?.invalidateHistory(e?.releaseTargets===!0)},stats(){return y?y.stats():b},async exportHDR(e){if(!y)throw Error(`Sky already disposed`);return y.exportHDR(e)},setCloudForms(e){if(!y)throw Error(`Sky already disposed`);y.setCloudForms(e)},async prepareCloudForms(e,t,n,r){if(!y)throw Error(`Sky already disposed`);return y.prepareCloudForms(e,t,n,r)},fadeCloudForms(e,t=0){if(!y)throw Error(`Sky already disposed`);y.fadeCloudForms(e,t)},setMotionFilter(e=0){if(!Number.isFinite(e)||e<0||e>1)throw RangeError(`Expected a motion filter from 0 to 1`);y.setMotionFilter(e)},setMotionScale(e=null){if(!y)throw Error(`Sky already disposed`);if(e!==null&&!(e>=.25&&e<=1))throw RangeError(`Expected a motion scale from 0.25 to 1 or null`);y.setMotionScale(e)},async compile(e){if(!y)throw Error(`Sky already disposed`);return y.compile(e)},setCamera(e){if(!y)throw Error(`Sky already disposed`);if(!Sl(e))throw TypeError(`Expected a PerspectiveCamera`);y.setCamera(e)},update(e,t=r){if(!y)throw Error(`Sky already disposed`);Cl(t);let n=e.passage?null:e.cloudscape??null,i=e.ambientCover;(n!==x||S!==i)&&(y.invalidateHistory(),x=n,S=i);try{El(y.uniforms,e,n,p)}catch(e){throw y.invalidateHistory(),e}y.render(t,i)},dispose(){if(!y)return;b=y.stats();let e=y;y=null,e.dispose()}}}const Ol={congestus:{title:`Cumulus congestus`,size:[4600,4150,3800],altitude:2710,yaw:-.19,rise:.345,zoom:.955,aim:-.076,core:-.169,afternoon:[16.37,-1],detail:`Updrafts build a cauliflower crown above a common condensation level.`},supercell:{title:`Supercell anvil`,size:[19e3,1e4,11e3],altitude:5330,yaw:-.18,rise:.245,core:-.145,zoom:.89,aim:-.03,afternoon:[16.6,20],detail:`A tilted updraft spreads into a high ice fan with an overshooting top.`},lenticular:{title:`Lenticular`,size:[5600,1860,3900],altitude:3450,yaw:.182,rise:.132,zoom:.82,aim:-.04,afternoon:[17.71,-18],detail:`Two thin lenses condense on a mountain wave and unravel downwind.`},"kelvin-helmholtz":{title:`Kelvin–Helmholtz`,size:[6100,1550,1700],altitude:2260,yaw:-.146,rise:.228,zoom:.84,aim:-.042,detail:`Wind shear rolls a narrow ribbon of cloud into a row of breaking waves.`},mammatus:{title:`Mammatus`,size:[11900,2730,9300],yaw:-.53,rise:.394,altitude:3670,zoom:.578,aim:-.111,afternoon:[18.43,-57],detail:`Pockets of sinking air hang beneath a turbulent canopy.`},landscape:{title:`Across the range`,size:[4600,4150,3800],altitude:2710,yaw:0,rise:.17,zoom:1,aim:0,afternoon:[16.55,10],detail:`Sunlit towers rise above the foothills. A distant storm spreads ice across the valley.`},front:{title:`Storm front`,size:[4e3,1e3,4e3],altitude:800,yaw:0,rise:.25,zoom:1,aim:0,afternoon:[17.6,57],detail:`A shelf cloud rolls over the valley ahead of the rain.`}};function kl(e,t,n){let{size:[r,i,a],altitude:o}=Ol[e],s=Math.max(0,Math.min(1,(t-.55)/(1.48-.55))),c=s*s*(3-2*s),l=67-28*c,u=n*(Math.max(i/.82,r/(t*(.91-.19*c)))/(2*Math.tan(l*Math.PI/360))+.13*a);return{narrow:c,fov:l,distance:u,ceiling:Math.asin(Math.min(1,(o-150)/u))}}function Al(e,t,n){if(!e.manualAim)return t;let r=n*Math.PI/360,i=(t<0?.45:.84)*r,a=Math.abs(t)-i;return a<=0?t:Math.sign(t)*(i+a/(1+a/(.1*r)))}function jl(e,t){let n=Ol[t];Object.assign(e,{yaw:n.yaw,rise:n.rise,zoom:n.zoom??1,manualAim:!1,flight:0,shadow:!1,bank:t===`landscape`||t===`front`})}function Ml(e,t,n){let[r,i]=Ol[t].afternoon??[17.3,-36],a={afternoon:r,noon:12,side:t===`mammatus`?18.65:18.25,back:17.95}[n];if(!Number.isFinite(a))throw RangeError(`Unknown light preset`);if(e.hour=a,e.north=n===`afternoon`?i:-119,n===`back`||n===`side`){let r=Ta(e.hour,200,38),i=n===`back`?{congestus:.222,supercell:-.112,lenticular:.125,"kelvin-helmholtz":.094,mammatus:.16}[t]??.22:Math.PI*(t===`mammatus`?.607:.552);e.north=(Math.atan2(-r.x,-r.z)-e.yaw-i)*180/Math.PI}}function Nl(e){return e>=750/1199?0:y.smoothstep(e,500/1199,590/1199)}function Pl(e,t){if(!t)return e;let n=e.volume,{width:r,height:i,depth:a}=n,o=n.data.slice(),s=n.distance.slice(),c=n.material.slice(),l=741,u=()=>((l=Math.imul(l,1664525)+1013904223)>>>0)/4294967296;function d(e,t,n,l,f=2){let p=y.smoothstep(l,0,1),m=e=>Math.max(0,Math.floor(e-l-2)),h=(e,t)=>Math.min(t,Math.ceil(e+l+2));for(let s=m(n);s<h(n,a);s++)for(let a=m(t);a<h(t,i);a++)for(let c=m(e);c<h(e,r);c++){let u=c+r*(a+i*s),d=Math.sqrt((c+.5-e)**2+(a+.5-t)**2+(s+.5-n)**2)-l;o[u]=Math.max(o[u],Math.round(255*p*y.smoothstep(-d,-1.4,2.3)))}let g=f===2?.42*l:0,_=f===2?40+g:6,v=e=>Math.max(0,Math.floor((e-l-_)/2)),b=(e,t)=>Math.min(t/2,Math.ceil((e+l+_)/2));for(let o=v(n);o<b(n,a);o++)for(let a=v(t);a<b(t,i);a++)for(let u=v(e);u<b(e,r);u++){let d=u+r/2*(a+i/2*o),f=Math.sqrt((2*u+1-e)**2+(2*a+1-t)**2+(2*o+1-n)**2)-l,m=f-1.5-g*y.smoothstep(f,4,6);if(s[d]=Math.min(s[d],Math.floor(110+4*m)),f<4){let e=Math.round(15*p*(1-y.smoothstep(f,2,4)));c[d]=Math.max(c[d]>>4,e)<<4|Math.max(c[d]&15,e)}}if(f)for(let r=0;r<13;r++){let i=r*2.4+u()*.6,a=1.03-(r+u())*.15,o=Math.sqrt(Math.max(0,1-a*a)),s=l*(.27+.24*u()),c=l-.46*s;d(e+Math.cos(i)*o*c,t+a*c,n+Math.sin(i)*o*c,s,f-1)}}d(29-5*t,68+3*t,42-5*t,7.4*t),d(24-6*t,65+4*t,43-5*t,4.2*t),d(28-7*t,91+4*t,40-6*t,8*t),d(27-6*t,77+4*t,44-7*t,6.7*t),d(21-6*t,73+5*t,52-6*t,5.2*t),d(20-4*t,90+6*t,61-4*t,5*t),d(19-5*t,66+4*t,54-4*t,5.6*t),d(17-6*t,81+4*t,58-8*t,5.5*t),d(25-9*t,87+3*t,45-6*t,5*t),d(21-6*t,76+t,45-5*t,4.6*t),d(24-7*t,83+2*t,42-8*t,5*t),d(20-3*t,62+3*t,42-3*t,4.6*t);let f=t*t;if(d(15-2*t,80+t,55+3*t,3.1*t),d(16-6*f,79-2*t,55,3.4*t),d(17-9*f,77-3*t,52-t,2.5*t),d(21-9*f,66+5*t,42-4*t,5.5*t),d(20-7*f,65-4*t,41-6*t,6.9*t),d(20-8*f,60-8*t,39-5*t,7.1*t),d(20-9*f,66-7*t,46+2*t,5.1*t),d(20-7*f,57-11*t,46-4*t,8*t),d(25-12*f,51-14*t,39-6*t,8.6*t),d(19-7*f,56-2*t,46+8*f,5*t),d(17-2*t,68+6*t,57+5*t,3.6*t),d(16-4*t,68+3*t,56+2*t,2.6*t),d(19-5*t,66-5*t,53-t,3.4*t),d(19-5*t,60-3*t,57+2*t,3.7*t),d(20-3*t,72+2*t,72+4*t,3.7*t),d(17-3*t,73-2*t,70+2*t,2.5*t),t<.08){let e=y.smoothstep(t,0,.08);for(let t=0;t<s.length;t++)s[t]=Math.round(y.lerp(n.distance[t],s[t],e))}let p={...n,data:o,distance:s,material:c};return{...e,volume:p,density:e.density+.9*t,[Go]:.61*t}}const Fl=3e4;function Il(e){return()=>(e=e*16807%2147483647)/2147483647}function Ll(e){let t=[],n=[],r=[],i=[];for(let a=0;a<6;a++){let o=2*Math.PI*(a+e())/6,s=(e()-.5)*.34,c=(e()-.5)*.34,l=.55+.45*e(),u=.12+.34*e(),d=.011+.008*e(),f=e(),p=Math.cos(o),m=Math.sin(o),h=t.length/3;for(let e=0;e<4;e++){let i=e/3,a=u*i*i,o=d*(1-i*i*.96);for(let d of e===3?[0]:[-1,1])t.push(s+p*a-m*o*d,l*i*(1-.18*i*u),c+m*a+p*o*d),n.push(p*.35,1,m*.35),r.push(f,i)}for(let[e,t,n]of[[0,1,2],[2,1,3],[2,3,4],[4,3,5],[4,5,6]])i.push(h+e,h+t,h+n)}let a=new R;return a.setAttribute(`position`,new Oe(t,3)),a.setAttribute(`normal`,new Oe(n,3)),a.setAttribute(`uv`,new Oe(r,2)),a.setIndex(i),a}async function Rl({native:e,map:t,fill:n,flash:i}){let a=Il(4127),o=Ll(a),s={value:new O},c={value:0},u;if(e){let[{MeshBasicNodeMaterial:e},r]=await Promise.all([import(`./three.webgpu-Bi3XihIr.js`).then(e=>e.r),import(`./three.tsl-CXhgbVZ0.js`)]),{gustAt:a,strikeLight:o}=await zl({map:t,wind:s,time:c,flash:i});u=new e({side:2});let l=r.instancedBufferAttribute(new p(new Float32Array(Fl*4),4));u.userData.seat=l.value;let d=r.uv().y,f=r.uv().x.mul(6.283),m=r.varying(a(l.xy)),h=r.uniform(new O).onRenderUpdate(()=>s.value),g=r.uniform(0).onRenderUpdate(()=>c.value).mul(r.uv().x.mul(3).add(7)).add(f).add(l.x.mul(1.7)).sin().mul(.035).mul(m.add(.4)),_=h.mul(m.mul(.066).add(.018).add(g.mul(.06))).mul(d.mul(d)).mul(l.w),v=l.z.cos(),y=l.z.sin(),b=r.positionLocal.y,x=l.w,S=r.positionLocal.x.mul(v).add(r.positionLocal.z.mul(y)).mul(x),C=r.positionLocal.z.mul(v).sub(r.positionLocal.x.mul(y)).mul(x),w=_.dot(_).mul(.42).min(b.mul(x).mul(.6));u.positionNode=r.vec3(S.add(l.x).add(_.x),b.mul(x).sub(w),C.add(l.y).add(_.y));let T=r.vec3(.035,.045,.024),E=r.mix(r.vec3(.19,.225,.095),r.vec3(.34,.31,.17),r.uv().x.mul(r.uv().x)),D=r.mix(T,E,d.pow(1.3)).mul(m.mul(.95).add(.66)),k=r.uniform(new J).onRenderUpdate(()=>n);u.colorNode=D.mul(k.mul(d.mul(.75).add(.4)).add(o(r.positionWorld,r.vec3(0,1,0)).mul(d.pow(2.2).mul(r.uv().x.mul(.55).add(.2))).mul(m.mul(.6).add(.55))))}else{let e=o.attributes.position.count,t=new Float32Array(e*3);for(let n=0;n<e;n++){let e=o.attributes.uv.getY(n);t.set([.035+.22*e,.045+.23*e,.024+.1*e],3*n)}o.setAttribute(`color`,new r(t,3)),u=new j({vertexColors:!0,side:2})}let f=new d(o,u,Fl);f.name=`Meadow`,f.frustumCulled=!1,f.visible=!1;let m=new H,h=new X,g=new l(0,1,0),_=u.userData.seat;for(let e=0;e<Fl;e++){let t=1.1+125*a()**1.75,n=2*Math.PI*a(),r=t*Math.sin(n),i=-t*Math.cos(n),o=2*Math.PI*a(),s=(.62+.5*a())*(1+.011*t);_?_.setXYZW(e,r,i,o,s):f.setMatrixAt(e,m.compose(new l(r,0,i),h.setFromAxisAngle(g,o),new l(s,s,s)))}if(_)for(let e=0;e<Fl;e++)f.setMatrixAt(e,m.identity());return{mesh:f,wind:s,time:c,update(t){f.count=t===`low`?1e4:t===`medium`?19500:Fl,e||u.color.copy(i.color).multiplyScalar(.014).add(n)},dispose(){o.dispose(),u.dispose(),f.dispose()}}}async function zl({map:e,wind:t,time:n,flash:r}){let{uniform:i,texture:a,vec2:o,vec3:s,smoothstep:c,normalize:u}=await import(`./three.tsl-CXhgbVZ0.js`),d=i(new O).onRenderUpdate(()=>t.value),f=i(0).onRenderUpdate(()=>n.value),p=i(new l).onRenderUpdate(()=>r.position),m=i(new J).onRenderUpdate(()=>r.color),h=i(1).onRenderUpdate(()=>r.reach);function g(t){let n=t.sub(d.mul(f)),r=a(e,n.div(1450)).level(5).r,i=a(e,n.yx.mul(o(1,-1)).div(420)).level(4).r;return c(.45,.68,r.mul(.55).add(i.mul(.45)))}function _(e,t){let n=p.sub(e),r=n.dot(n),i=t.dot(u(n)).mul(.8).add(.2).max(0);return m.mul(i.div(r.div(h.mul(h)).add(1))).add(m.mul(.05))}return{gustAt:g,strikeLight:_,vec3:s}}const Bl=[{at:1.1,x:-260,z:-1480,y:430,ground:!0},{at:4.4,x:640,z:-1350,y:470},{at:5,x:-520,z:-1050,y:440},{at:8.2,x:330,z:-1130,y:420,ground:!0},{at:11.6,x:-90,z:-1700,y:480}],Vl=14.2;function Hl(e,t){let n=e-Math.floor(e/Vl)*Vl,r=Bl.length-1;for(;r>0&&n<Bl[r].at-.116;)r--;let i=Bl[r];Aa(n-i.at,.86+.14*Math.sin(7*r),r,t);let a=t.source??={};return a.x=i.x,a.y=i.y,a.z=i.z,a.spread=i.ground?1.7:2.6,t.id=a.id=1+r,t.cloudX=i.x+(i.ground?70:0),t.cloudZ=i.z-40,t.ground=!!i.ground,i.ground||(t.bolt=t.impact=0),t}const Ul=(e,t,n)=>Math.max(t,Math.min(n,e)),Wl=(e,t,n)=>e+(t-e)*n,Gl=e=>(e=Ul(e,0,1),e*e*(3-2*e)),Kl=(e,t,n)=>Gl((e-t)/(n-t)),ql=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),Jl={centre:{x:0,z:-7e3},edge:17500,margin:3500,ceiling:13600,floor:75,start:{x:3640,y:2560,z:3905,yaw:.95,pitch:.05,roll:0,speed:280}},Yl=(e,t,n)=>({x:e,y:t,z:n}),Xl=[{name:`storm`,kind:`supercell`,position:Yl(-5e3,5410,-18e3),size:Yl(19e3,1e4,11e3),bearing:12,density:1,edge:.1,always:!0},{name:`tower`,kind:`congestus`,position:Yl(1300,2710,2700),size:Yl(4600,4150,3800),bearing:-3,density:2.36},{name:`waves`,kind:`kelvin-helmholtz`,position:Yl(5400,3900,-5400),size:Yl(8200,2080,2300),bearing:14,density:1.2,edge:.07},{name:`pouches`,kind:`mammatus`,position:Yl(1500,6560,-16700),size:Yl(11900,2730,9300),bearing:12,density:1,edge:.13},{name:`lens`,kind:`lenticular`,position:Yl(-7600,5e3,-5200),size:Yl(6700,2230,4700),bearing:-24,density:1,edge:.05},{name:`shoulder`,kind:`congestus`,position:Yl(-5200,2150,2100),size:Yl(3900,3e3,3200),bearing:68,density:1.9},{name:`crown`,kind:`congestus`,position:Yl(9300,2800,-12600),size:Yl(4700,4300,3900),bearing:150,density:2.36}];function Zl(e,{sides:t=1456,rings:n=156,radius:r=46e3}={}){return(i,a)=>{let o=Ul((Math.sqrt(Math.hypot(i,a)/r)-1e-4)/.9999*n,0,n-1e-6),s=Math.atan2(-a,i)*t/(2*Math.PI);s<0&&(s+=t);let c=Math.floor(o),l=Math.floor(s)%t,u=(l+1)%t,d=s-Math.floor(s),f=o-c,p=(n,r)=>e[3*(n*t+r)+1];return Wl(Wl(p(c,l),p(c,u),d),Wl(p(c+1,l),p(c+1,u),d),f)}}const Ql=[.5,1,1.7,2.6,3.8,5.2];function $l({groundAt:e=()=>0,area:t=Jl}={}){let n={...t.start,cruise:t.start.speed,aimYaw:t.start.yaw,aimPitch:t.start.pitch,yawRate:0,pitchRate:0,boost:0,distance:0,time:0};function r(e=t.start){Object.assign(n,t.start,e),Object.assign(n,{cruise:n.speed,aimYaw:n.yaw,aimPitch:n.pitch,yawRate:0,pitchRate:0,boost:0,distance:0,time:0})}function i(e,t){n.aimYaw=n.yaw+Ul(n.aimYaw+e-n.yaw,-1.15,1.15),n.aimPitch=Ul(n.aimPitch+t,-1.1,1.1)}function a(e){n.cruise=Ul(n.cruise+e,90,480)}function o(e){n.cruise=Wl(90,480,Ul(e,0,1))}function s(r,o){let{turn:s=0,climb:c=0,throttle:l=0,boost:u=!1}=o;(s||c)&&i(s*.85*r,c*.6*r),l&&a(l*170*r),n.boost+=(+!!u-n.boost)*(1-Math.exp(-r/.55));let d=n.cruise*(1+1.5*n.boost)*(1-.22*Math.sin(n.pitch));n.speed+=(d-n.speed)*(1-Math.exp(-r/.85));let f=n.x-t.centre.x,p=n.z-t.centre.z,m=Math.hypot(f,p),h=Kl(m,t.edge,t.edge+t.margin);if(h>0){let e=ql(n.aimYaw,Math.atan2(f,p)),a=.21*Math.max(1,n.speed/420)*h,o=s*e<0?.85*Math.abs(s)*h:0,c=Kl(m,t.edge+t.margin,t.edge+1.6*t.margin);i(Math.sign(e)*(a+o+c)*Kl(Math.abs(e),1.1,1.5)*r,0)}let g=Math.max(40,n.speed*Math.cos(n.pitch)),_=-Math.sin(n.yaw),v=-Math.cos(n.yaw),y=-1.2;for(let r of Ql){let i=g*r,a=e(n.x+_*i,n.z+v*i)+t.floor;y=Math.max(y,Math.atan((a-n.y)/i))}let b=Math.min(1.1,(t.ceiling-n.y)/2600),x=Math.min(Math.max(n.aimPitch,y),Math.max(b,y));x!==n.aimPitch&&(n.aimPitch+=(x-n.aimPitch)*(1-Math.exp(-r/.5)));let S=+(y>n.pitch&&y>-1.1),C=Ul((n.aimYaw-n.yaw)*1.9,-.62,.62),w=Ul((x-n.pitch)*(2.1+1.6*S),-.5,.5+.8*S);n.yawRate+=(C-n.yawRate)*(1-Math.exp(-r/.24)),n.pitchRate+=(w-n.pitchRate)*(1-Math.exp(-r/(.2-.08*S))),n.yaw+=n.yawRate*r,n.pitch=Ul(n.pitch+n.pitchRate*r,-1.15,1.15),n.roll+=(Ul(n.yawRate*1.35,-.78,.78)-n.roll)*(1-Math.exp(-r/.38));let T=n.speed*Math.cos(n.pitch)*r;n.x-=Math.sin(n.yaw)*T,n.z-=Math.cos(n.yaw)*T,n.y+=n.speed*Math.sin(n.pitch)*r;let E=e(n.x,n.z)+.55*t.floor;return n.y<E&&(n.y+=(E-n.y)*(1-Math.exp(-r/.08))),n.y=Math.max(n.y,E-.25*t.floor),n.distance+=n.speed*r,n.time+=r,n}return{state:n,aim:i,push:a,pace:o,step:s,reset:r,get share(){return(n.cruise-90)/390}}}const eu=e=>.5*Math.hypot(e.size.x,e.size.y,e.size.z),tu=(e,t)=>e.size.x/Math.max(900,Math.hypot(e.position.x-t.x,e.position.y-t.y,e.position.z-t.z));function nu(e,t,n,r){let i=e.position.x-t.x,a=e.position.y-t.y,o=e.position.z-t.z,s=Math.hypot(i,a,o),c=eu(e);return s<=c?!1:Math.acos(Ul((i*n.x+a*n.y+o*n.z)/s,-1,1))-Math.asin(c/s)>r}function ru(e=Xl,t=4){let n=[],r=!1,i=0;function a(t,n,r=[]){return e.filter(e=>!e.always&&!r.includes(e)).sort((e,n)=>tu(n,t)-tu(e,t)).slice(0,n)}function o(o,s=t){let c=e.filter(e=>e.always);n.splice(0,n.length,...[...c,...a(o,s-c.length)].map(e=>({site:e,fade:1,goal:1,rate:1}))),r=!1,i=0}function s(e,t,o,{halfAngle:s=.95,inside:c=0}={}){for(let t of n)t.fade<t.goal?t.fade=Math.min(t.goal,t.fade+t.rate*e):t.fade>t.goal&&(t.fade=Math.max(t.goal,t.fade-t.rate*e));if(r)return null;i=Math.max(0,i-e);let l=e=>c>.85||nu(e,t,o,s),u=n.find(e=>e.next);if(u)return u.fade>0&&l(u.site)&&(u.fade=0),u.fade>0?null:(r=!0,{slot:n.indexOf(u),site:u.next});if(i>0)return null;let[d]=a(t,1,n.map(e=>e.site));if(!d)return null;let f=null;for(let e of n)!e.site.always&&(!f||tu(e.site,t)<tu(f.site,t))&&(f=e);if(!f||tu(d,t)<1.3*tu(f.site,t))return null;let p=l(f.site),m=f.site.size.x/tu(f.site,t);return!p&&m<7e3||(f.next=d,f.goal=0,f.rate=1/7),null}function c(e){if(r||n.length>=t||n.some(e=>e.next))return null;let[i]=a(e,1,n.map(e=>e.site));return i&&(r=!0),i??null}function l(e,t,a,{halfAngle:o=.95,inside:s=0}={}){let c=s>.85||nu(e,t,a,o);n.push({site:e,next:null,fade:+!!c,goal:1,rate:1/7}),r=!1,i=2}function u(e,t,{halfAngle:a=.95,inside:o=0}={}){let s=n.find(e=>e.next);if(s){let{next:n}=s,r=o>.85||nu(n,e,t,a);Object.assign(s,{site:n,next:null,fade:+!!r,goal:1,rate:1/7})}r=!1,i=2}return{slots:n,reset:o,update:s,grow:c,joined:l,placed:u,cancel(){r=!1,i=2}}}function iu(e){let t=ru();return t.reset(Jl.start,e),[...new Set(t.slots.map(e=>e.site.kind))]}const au=e=>e<=0?0:e>=1?1:Math.expm1(6.5*e)/Math.expm1(6.5),ou={sunrise:{hour:5.2,north:-5,storm:0},midday:{hour:12.4,north:10,storm:0},afternoon:{hour:16.55,north:10,storm:0},dusk:{hour:18.95,north:-8,storm:0},storm:{hour:19.38,north:-8,storm:1}};function su(e=`afternoon`){let t={...ou[e]},n={...t},r={...t},i=1;return{now:t,go(e,a=3){Object.assign(n,t),Object.assign(r,ou[e]??e);let o=(r.north-n.north+540)%360-180;r.north=n.north+o,i=0,this.rate=1/Math.max(.001,a),a<=0&&(i=1,Object.assign(t,r))},rate:1,get moving(){return i<1},step(e){if(i>=1)return t;i=Math.min(1,i+e*this.rate);let a=Gl(i);for(let e of[`hour`,`north`,`storm`])t[e]=Wl(n[e],r[e],a);return t}}}const cu=[{at:1.2,x:-900,y:4300,z:500,spread:8,strength:1},{at:3.6,x:1100,y:6900,z:1500,spread:7,strength:.72},{at:5.6,x:-1900,y:1500,z:1900,spread:6.5,strength:1,ground:!0},{at:8.5,x:2600,y:7700,z:900,spread:7.5,strength:.8},{at:10.6,x:-300,y:3e3,z:2300,spread:7,strength:.9},{at:13.2,x:900,y:1500,z:2600,spread:6.5,strength:.95,ground:!0},{at:15.2,x:-1500,y:5900,z:-300,spread:8,strength:.66}];function lu(e){let t=Math.floor(e/17),n=e-t*17,r=cu.length-1;for(;r>0&&n<cu[r].at-.116;)r--;return{index:r,lap:t,event:cu[r],age:n<cu[r].at-.116?2.4:n-cu[r].at}}const{smoothstep:uu,clamp:du,lerp:fu}=y;function pu({volume:e,position:t,size:n,bearing:r},i){let a=r*Math.PI/180,o=Math.cos(a),s=Math.sin(a),c=i.x-t.x,l=i.z-t.z,u=(c*o+l*s)/n.x+.5,d=(i.y-t.y)/n.y+.5,f=(l*o-c*s)/n.z+.5;if(u<=0||u>=1||d<=0||d>=1||f<=0||f>=1||!e)return 1e4;let{width:p,height:m,depth:h,distance:g}=e,_=(e,t)=>Math.min(t/2-1,Math.floor(e*t/2));return(g[_(u,p)+p/2*(_(d,m)+m/2*_(f,h))]-110)*.25*n.x/p}const mu=1.8;function hu({camera:e,sky:t,weather:n,ground:r,matte:i,flash:a,scene:o,renderer:s,native:c,quick:u,loadForm:d,fieldScale:f,view:p,hide:m}){let h=r.mesh.geometry.attributes.position.array,g=Zl(h),_=(e,t)=>g(e-Jl.centre.x,t-Jl.centre.z),v=$l({groundAt:_}),y=ru(),b=su(),x={turn:0,climb:0,throttle:0,boost:!1},S=new l,C=new l,w=new l;new l;let T=/* @__PURE__ */ new Map,E={},D={...b.now},O=!1,k=0,A=0,j=0,M=0,N=null,P=1,F=null,I=null,L=!1,R=!1,ee=0,z=null,B={x:0,z:0},V=s.toneMappingExposure,H=e=>({volume:T.get(e.kind),position:e.position,size:e.size,bearing:e.bearing,density:e.density,drift:0,edge:e.edge??0}),U=()=>y.slots.map(e=>au(e.fade)),W=e=>Promise.all([...new Set(e.map(e=>e.kind))].map(async e=>T.set(e,await d(e))));async function G(e,t,r){let i=++k;b.go(e in{sunrise:1,midday:1,afternoon:1,dusk:1,storm:1}?e:`afternoon`,0),v.reset(),y.reset(v.state,c||L?4:3),A=j=M=0,await W(y.slots.map(e=>e.site)),Ta(b.now.hour,n.state.day,38,b.now.north,w);let a=r.track(`building the cloud shader`,K().catch(()=>{}),!0),s=await r.track(`lighting the clouds`,te(t));return await a,!s||i!==k?!1:(N??=Qa({scene:o,seed:47,maxWidth:24}),O=!0,W(Xl).catch(()=>{}),!0)}function K(){return F??=t.compile({layered:!0,raised:!0,forms:c?4:3,quick:u}).then(()=>{q()}).catch(e=>{throw F=null,e})}function q(){return I??=(async()=>{await t.compile({layered:!0,raised:!0,forms:4}),L=!0,await t.compile({layered:!0,raised:!0,forms:4,storms:!0}),R=!0})().catch(()=>{I=null})}async function te(e){return await W(y.slots.map(e=>e.site)),t.fadeCloudForms(U(),mu),t.prepareCloudForms(y.slots.map(e=>H(e.site)),z?n.state.sun:w,e,{hold:[...T.values()]})}function ne(){k++,O&&(O=!1,z&&(s.toneMappingExposure=V),z=null,Object.assign(x,{turn:0,climb:0,throttle:0,boost:!1}),n.state.strike=null,n.state.charge=0,r.lake.value=-1e5,t.fadeCloudForms([]),t.setMotionScale(null),t.setMotionFilter(0),N&&(N.group.visible=!1),e.up.set(0,1,0))}function re(){v.reset(),t.invalidateHistory()}async function ie(e){try{let r=k;return await W(e()),r===k&&await t.prepareCloudForms(e().map(H),n.state.sun,void 0,{keepHistory:!0,hold:[...T.values()]})}catch{return!1}}async function ae({slot:t,site:n}){let r=k,i=await ie(()=>y.slots.map((e,r)=>r===t?n:e.site));r===k&&(i?(y.placed(e.position,S,{halfAngle:P,inside:M}),ee++):y.cancel())}async function oe(){let t=y.grow(e.position);if(!t)return;let n=k,r=await ie(()=>[...y.slots.map(e=>e.site),t]);n===k&&(r?y.joined(t,e.position,S,{halfAngle:P,inside:M}):y.cancel())}function se(e){let t=n.state,r=D.storm;if(r<=.02||!c&&!R){t.strike=null,t.charge=0,a.color.setRGB(0,0,0),N.group.visible=!1;return}j+=e;let{event:i,index:o,lap:s,age:l}=z?.strike?{event:cu[z.strike.index],...z.strike}:lu(j),u=y.slots[0].site.position;Aa(l,i.strength*r,o,E);let d=E.source??={};d.x=u.x+i.x,d.z=u.z+i.z,d.y=i.y,d.spread=i.spread,E.id=d.id=1+o+cu.length*(s%50),E.cloudX=d.x+(i.ground?420:0),E.cloudZ=d.z-260,i.ground||(E.bolt=E.impact=0),t.strike=E,t.charge=Math.max(1e-5,E.charge),a.position.set(d.x,Math.max(900,i.ground?700:d.y),d.z),a.reach=i.reach??(i.ground?2600:4200),a.color.setRGB(.6,.72,1).multiplyScalar((i.light??1)*((i.ground?5:1.6)*E.returnStroke+.9*E.afterglow))}function ce(c=0){let l=n.state,u=v.state;m(),z?(Object.assign(D,z.light),Object.assign(u,z.eye)):(c>0&&v.step(c,x),Object.assign(D,b.step(c))),A+=c;let{hour:d,north:h,storm:g}=D,_=fu(.44,.5,g),w=fu(.013,.02,g);(l.clouds!==_||l.speed!==5.5||l.fog!==w)&&n.set({clouds:_,speed:5.5,fog:w},{immediate:!0}),l.hour!==d&&n.setHour(d),n.update(c);for(let e of[`x`,`z`]){let t=z?.bank?.[e]??0;l.flow[e]+=t-B[e],B[e]=t}Ta(l.hour,l.day,38,h,l.sun);let T=uu(e.aspect,.55,1.48),E=z?.fov??fu(74,55,T)+7*u.boost;Math.abs(e.fov-E)>1e-4&&(e.fov=E,e.updateProjectionMatrix()),P=Math.atan(Math.tan(E*Math.PI/360)*Math.hypot(1,e.aspect))+.04;let O=M*+!z*Math.min(1,u.speed/300),k=(e,t)=>O*(Math.sin(A*e)+.6*Math.sin(A*t+1.3)),j=u.yaw+.0016*k(5.3,8.9),F=u.pitch+.0022*k(6.1,10.7),I=u.roll+.006*k(3.7,6.9);e.position.set(u.x,u.y,u.z),S.set(-Math.sin(j)*Math.cos(F),Math.sin(F),-Math.cos(j)*Math.cos(F)),e.lookAt(C.copy(e.position).add(S)),e.rotateZ(I),e.updateMatrixWorld(),r.mirror.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let R=0,ee=0;for(let{site:e,fade:t}of y.slots){let n=pu(H(e),u);R=Math.max(R,t*uu(-n,20,150)),ee=Math.max(ee,t*uu(-n,-210,0))}if(M+=(R-M)*(1-Math.exp(-c/.25)),!z?.slots){let e=y.update(c,u,S,{halfAngle:P,inside:M});e?ae(e):L&&y.slots.length<4&&oe()}t.fadeCloudForms(z?.weights??U(),mu),se(c),t.setMotionFilter(Math.max(ee,Math.min(1,2*l.charge))),r.mesh.position.set(Jl.centre.x,0,Jl.centre.z),r.mask.value=1,r.lake.value=125,r.range.value=f,r.reach.value=a.reach,r.gusts.value=0;let W=Math.min(250,u.y*.125);i.set(u.x-Jl.centre.x,u.z-Jl.centre.z,r.mask.value,Math.max(1,u.y-W)),r.sun.copy(l.sun),r.beam.copy(l.tint).multiplyScalar(1.95*l.sunlight),r.fill.copy(l.horizon).multiplyScalar(l.ambient*(1+4.6*l.sunset)),r.fill.r+=.12*l.sunset,r.fill.g+=.17*l.sunset,r.fill.b+=.3*l.sunset,N.update(e,l),z&&(s.toneMappingExposure=V*(z.exposure??1)),r.measure(s,e),t.update(l,p.quality),s.render(o,e)}return{pilot:v,input:x,light:b,director:y,prepare:G,rebuild:te,compile:K,leave:ne,restart:re,draw:ce,groundAt:_,get active(){return O},get complete(){return c||R},set direct(e){z=e},get state(){let{x:e,y:t,z:n,speed:r,roll:i,pitch:a,yaw:o}=v.state;return{x:e,y:t,z:n,speed:r,roll:i,pitch:a,yaw:o,share:v.share,inside:M,swaps:ee,height:t-_(e,n),places:y.slots.map(({site:e,fade:t})=>[e.name,+t.toFixed(3)])}},dispose(){ne(),N?.dispose()}}}const gu=e=>[...e].sort((e,t)=>e-t)[e.length>>1];function _u({low:e=.34,high:t=.6,start:n=.5,budget:r=11.5}={}){let i=n,a=0,o=0,s=0;return{get scale(){return i},get load(){return a},add(n){return a=o?a+(n-a)*.06:n,++o%15||(a>r?(s=0,i=Math.max(e,i*Math.max(.96,Math.sqrt(r/a)**.5))):a<r*.72&&++s>4&&(i=Math.min(t,i*1.008))),i}}}function vu({lab:e,settings:t,report:n,fail:r}){let{study:i}=e,{flight:a}=i,o=globalThis.requestAnimationFrame?.bind(globalThis)??(e=>setTimeout(()=>e(performance.now()),16)),s=!1,c=!1,l=null,u=0,d=0,f=1/60,p=0,m=null,h=0,g=null,_=[];function v(y){if(h=0,!s||(h=o(v),l!==null&&y-l<12.6||u>=2))return;let b=l===null?1/60:(y-l)/1e3;l=y,g&&g.gaps.push(b*1e3),_.push(Math.min(.1,b)),_.length>9&&_.shift();let x=gu(_);f=Math.abs(b-x)<.3*x?x:Math.min(.05,b);try{m&&i.sky.setMotionScale(m.scale);let n=performance.now(),a=e.paint({...t,view:i.view,dt:c?0:f}),o=performance.now();g&&g.cpu.push(o-n),u++;let d=performance.now();e.drained().then(()=>{u--;let e=performance.now(),t=e-Math.max(d,p);p=e,c||(m?.add(t),g?.gpu.push(t))},r),c&&!a&&(s=!1,l=null)}catch(e){s=!1,r(e);return}y-d>90&&(d=y,n({...a.state,paused:c,scale:m?.scale,load:m?.load}))}function y(){s||(s=!0,l=null),h||=o(v)}return{start(){c=!1,m=t.auto?_u():null,i.sky.setMotionScale(null),y()},stop(){s=!1,l=null},set(e){let{width:n,height:r,auto:a}=t;Object.assign(t,e),t.auto!==a&&(m=t.auto?_u():null,i.sky.setMotionScale(null)),(n!==t.width||r!==t.height)&&y()},steer({left:e=0,up:t=0,push:n,pace:r,moment:o,pause:s,quality:u,...d}){(e||t)&&a.pilot.aim(e,t),n&&a.pilot.push(n),r!==void 0&&a.pilot.pace(r),Object.assign(a.input,d),o&&a.light.go(o,c?0:3),u&&(i.view.quality=u),s!==void 0&&s!==c&&(c=s,l=null),y()},record(e=!0){let t=g;return g=e?{gaps:[],cpu:[],gpu:[]}:null,t},get running(){return s}}}const yu=3.45,bu=/* @__PURE__ */ new Map;function xu(e){return bu.has(e)||bu.set(e,Wo(e).catch(t=>{throw bu.delete(e),t})),bu.get(e)}function Su(e=()=>{}){let t=[];function n(){let n=t.filter(e=>!e.done),r=n.find(e=>!e.last)??n[0];e({done:t.length-n.length,total:t.length,name:r?.name??``,age:r?performance.now()-r.since:0})}return{begin(){t=t.filter(e=>!e.done)},track(e,r,i=!1){let a=i&&t.find(t=>t.name===e&&!t.done),o={name:e,last:i,since:a?.since??performance.now(),done:!1};a&&t.splice(t.indexOf(a),1),t.push(o),n();let s=()=>{o.done=!0,t.includes(o)&&n()};return r.then(s,s),r}}}const Cu=(e,t)=>e===`world`?iu(t?4:3):e===`front`?[]:e===`landscape`?[`congestus`,`supercell`]:[e],wu=e=>new B(e.map(e=>new l(...e)),!1,`catmullrom`),Tu=wu([[0,209,7510],[86,244,6180],[238,387,4860],[413,882,3600],[570,1610,2290],[640,2280,950],[557,2610,-485],[361,2830,-2070],[50,2980,-3540],[-308,3080,-4840],[-736,3130,-6040]]),Eu=wu([[0,.17,0],[-.038,.145,-.017],[-.119,.255,-.044],[-.208,.314,-.052],[-.317,.275,-.019],[-.314,.167,.059],[-.129,.085,.084],[.073,.07,.048],[.193,.114,.016],[.223,.142,.002],[.222,.166,0]]);function*Du(){let e=1456,t=e*157,n=new Float32Array(t*3),i=new Float32Array(t*3),a=new Uint32Array(e*156*6),o=yield*so(23,131),s=yield*so(9,231),c=e=>e-Math.floor(e),u=(e,t,n,r)=>o.waves(c(e*n),c(t*n),r);for(let r=0;r<t;r++){r&63||(yield);let t=r%e*2*Math.PI/e,i=Math.floor(r/e),o=46e3*(1e-4+.9999*i/156)**2,l=Math.cos(t)*o,d=-Math.sin(t)*o,f=s.waves(c(l*9e-6),c(d*9e-6),.72),p=l+.46*d+1390*f,m=d-.46*l-803*f,h=u(p,m,18e-6,.44),g=u(.64*p+.71*m,.71*p-.64*m,41e-6,.814),_=u(p,m,98e-6,.631),v=u(p,m,21e-5,.37),b=u(p,m,43e-5,.21),x=y.smoothstep(Math.abs(l+.21*d+o*f)/o,.08,.72),S=1-Math.abs(1.34*f+.74*h+.26*g+.095*_+.039*v),C=(118+910*y.smoothstep(o,4200,27700))*(.38+.55*x+.22*f)*Math.max(0,S)**1.75+420*h+161*g+89*_+44*v+17*b;if(n[3*r]=l,n[3*r+1]=C*y.smoothstep(o,120,1900),n[3*r+2]=d,i<156){let t=r%e==1455?r-e+1:r+1,n=r*6;a[n]=r,a[n+1]=r+e,a[n+2]=t,a[n+3]=r+e,a[n+4]=t+e,a[n+5]=t}}let d=new Float32Array(t*3),f=new l,p=new l,m=new l,h=new J(2637362),g=new J(8749904),_=new J,v=new Float32Array(t*2);for(let r=0;r<t;r++){r&127||(yield);let a=r%e==0?r+e-1:r-1,o=r%e==1455?r-e+1:r+1;f.fromArray(n,3*(r+e<t?r+e:r)).sub(m.fromArray(n,3*(r<e?r:r-e))),p.fromArray(n,3*o).sub(m.fromArray(n,3*a)),f.cross(p).normalize().toArray(i,r*3);let s=n[3*r],c=n[3*r+2],l=.59+1.91*u(s,c,56e-6,.43)-1.12*u(s,c,19e-5,.324),y=f.y;_.copy(h).lerp(g,Math.min(1,Math.max(0,l*y))**2),_.multiplyScalar(.34+.68*y*y).toArray(d,r*3),v[2*r]=s/790,v[2*r+1]=c/790}let b=new R;b.setIndex(new r(a,1)),b.setAttribute(`position`,new r(n,3)),b.setAttribute(`normal`,new r(i,3)),b.boundingSphere=new D(new l,46200),b.setAttribute(`color`,new r(d,3)),b.setAttribute(`uv`,new r(v,2));let x=yield*so(11,966),S=yield*so(47,183),C=/* @__PURE__ */ new Uint8Array(1048576);for(let e=0;e<262144;e++){e&255||(yield);let t=e%512/512,n=Math.floor(e/512)/512,r=x.waves(t,n,.11)+.69*S.waves(t,n,.41),i=Math.imul(e^e>>>7,1790402869);i=Math.imul(i^i>>>16,1042572407);let a=139+83*((i>>>21)/2048)+32*Math.tanh(r*6);C[4*e]=C[4*e+1]=C[4*e+2]=a,C[4*e+3]=255}return{geometry:b,pixels:C}}async function Ou(e,t,n,r,i,s){let{geometry:c,pixels:u}=await n,{near:d,clear:f,inner:p,outer:m,rim:h,ridgeStart:g,ridgeEnd:_,fadeStart:v,fadeEnd:y}=Nc,b=f-100,x=f-16,S=new k(u,512,512);S.wrapS=S.wrapT=ae,S.magFilter=o,S.minFilter=me,S.anisotropy=4,S.generateMipmaps=!0,S.needsUpdate=!0;let C=new J,w=new J,T=new l,E={value:0},D={value:1},A={value:1},M={value:new O},N={value:0},P={value:0},I={value:-1e5},L={value:new H},R=[[.004,.36],[.016,.28],[.038,.21],[.075,.15]],ee,z;if(t){let[{MeshBasicNodeMaterial:t},{uniform:n,texture:a,attribute:o,normalWorld:s,positionGeometry:c,positionLocal:l,positionWorld:u,vec3:O,vec4:k,cameraPosition:A,vec2:j,screenUV:F,smoothstep:B,mix:V},{createCloudShadow:H},{createAirPerspective:U}]=await Promise.all([import(`./three.webgpu-Bi3XihIr.js`).then(e=>e.r),import(`./three.tsl-CXhgbVZ0.js`),import(`./shadow-iX7m1Njf.js`),import(`./air-DQJewutx.js`)]);ee=new t;let W=H(e.shadowUniforms),G=U(e.airUniforms),K=s.dot(n(T)).max(0),{gustAt:q,strikeLight:te}=await zl({map:S,wind:M,time:N,flash:r}),ne=V(1,q(l.xz).mul(.62).add(.7),n(0).onRenderUpdate(()=>P.value)),re=n(w).add(n(C).mul(K).mul(W().oneMinus())).mul(ne).add(te(u,s)),ie=a(e.reflection.skyTexture.value),ae=n(0).onRenderUpdate(()=>I.value),oe=n(L.value);ee.positionNode=O(c.x,c.y.max(ae),c.z),z=new t,z.positionNode=ee.positionNode,z.colorNode=k(u.sub(A).length());let se=u.sub(A).normalize(),ce=u.xz,J=a(S,ce.div(930)).rg.add(a(S,ce.yx.div(j(-370,370))).rg).sub(1.41),le=J.mul(.035),ue=O(0);for(let[t,r]of R){let i=oe.mul(k(se.x.add(le.x),se.y.negate().max(0).add(t).add(le.y.abs()),se.z,0)),a=i.xy.div(i.w.max(.001)).mul(.5).add(.5),o=a.min(a.oneMinus()),s=B(.002,.066,o.x.min(o.y)).mul(i.w.greaterThan(.01).select(1,0));ue=ue.add(V(n(e.reflection.waterHorizon.value),ie.sample(a.clamp(0,1)).level(0).rgb,s).mul(r))}let de=se.y.negate().max(0).add(.03).oneMinus().clamp(0,1).pow(5).mul(.98).add(.02),fe=V(re.mul(O(.012,.026,.03)),ue,de),pe=B(ae.sub(3),ae,c.y.add(J.x.mul(16))).oneMinus(),me=G(V(a(S).rgb.mul(o(`color`,`vec3`)).mul(re),fe,pe)),he=n(0).onRenderUpdate(()=>(ie.value=e.reflection.skyTexture.value,E.value)),ge=ie.sample(j(F.x,F.y.oneMinus())).level(0),_e=n(1).onRenderUpdate(()=>D.value),ve=n(i),ye=u.sub(A),be=ve.xy.add(ye.xz.mul(ve.w.div(ye.y.negate().max(1e-5)))).length(),xe=ge.a.div(_e),Se=B(ve.w.div(ve.w.div(m).add(h)).min(p),m,be).oneMinus().mul(ve.z).mul(ye.y.lessThan(0).select(1,0)).mul(B(b,x,xe).oneMinus()),Ce=xe.sub(d).div(f-d).clamp(0,1),we=B(g,_,l.xz.length()).oneMinus(),Te=V(1,V(B(v,y,xe).mul(we),1,Se),he);ee.opacityNode=Te,ee.colorNode=V(me,ge.rgb.add(me.mul(Ce)),he.mul(Se).div(Te.max(1e-5)))}else{let t=`
      vec3 view=normalize(groundPoint-cameraPosition),mirrored=vec3(0.);
      vec2 swell=texture2D(map,groundPoint.xz/930.).rg+texture2D(map,groundPoint.zx/vec2(-370.,370.)).rg-1.41,ripple=.035*swell;
      ${R.map(([e,t])=>`{
        vec4 clip=mirror*vec4(view.x+ripple.x,max(0.,-view.y)+${e}+abs(ripple.y),view.z,0.);
        vec2 at=.5+.5*clip.xy/max(.001,clip.w),edge=min(at,1.-at);
        float seen=clip.w>.01?smoothstep(.002,.066,min(edge.x,edge.y)):0.;
        mirrored+=${t}*mix(waterHorizon,textureLod(skyLayer,clamp(at,0.,1.),0.).rgb,seen);
      }`).join(``)}
      float fresnel=.02+.98*pow(clamp(.97-max(0.,-view.y),0.,1.),5.);
      vec3 water=mix(lit*vec3(.012,.026,.03),mirrored,fresnel);
      diffuseColor.rgb=mix(water,diffuseColor.rgb,smoothstep(lake-3.,lake,bed+16.*swell.x));`;ee=new j({vertexColors:!0,map:S}),ee.onBeforeCompile=n=>{Object.assign(n.uniforms,e.shadowUniforms,e.airUniforms,{beam:{value:C},fill:{value:w},sun:{value:T},skyLayer:e.reflection.skyTexture,terrain:{value:i},above:E,range:D,strikePlace:{value:r.position},strikeColour:{value:r.color},strikeReach:A,lake:I,mirror:L,waterHorizon:e.reflection.waterHorizon});let a=`varying vec3 groundPoint,groundNormal; varying vec4 groundClip; varying float ridgeRange,bed; uniform float lake;
`;n.vertexShader=a+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 bed=position.y;transformed.y=max(bed,lake);groundPoint=(modelMatrix*vec4(transformed,1.)).xyz;groundNormal=mat3(modelMatrix)*normal;groundClip=projectionMatrix*viewMatrix*vec4(groundPoint,1.);ridgeRange=length(position.xz);`),n.fragmentShader=a+`uniform vec3 beam,fill,sun,strikePlace,strikeColour;uniform float strikeReach;uniform sampler2D skyLayer;uniform float above,range;uniform mat4 mirror;uniform vec3 waterHorizon;
`+vc+Ds+Uc+n.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 vec3 up=normalize(groundNormal),leg=strikePlace-groundPoint;float facing=max(0.,.2+.8*dot(up,normalize(leg)));vec3 strike=strikeColour*(facing/(1.+dot(leg,leg)/(strikeReach*strikeReach))+.05);vec3 lit=fill+beam*max(0.,dot(up,sun))*(1.-cloudShadow(groundPoint))+strike;diffuseColor.rgb*=lit;`+t+`vec2 screen=.5+.5*groundClip.xy/groundClip.w;diffuseColor.rgb=awAerial(diffuseColor.rgb,screen,groundClip.w);
        vec4 layer=texture2D(skyLayer,screen);
        float distanceM=layer.a/range;
        float covered=valleyCover(valleyRadius(groundPoint-cameraPosition));
        float cover=covered*(1.-smoothstep(${b}.,${x}.,distanceM));
        float through=clamp((distanceM-${d}.)/${f-d}.,0.,1.);
        float ridges=1.-smoothstep(${g}.,${_}.,ridgeRange);
        float fade=ridges*smoothstep(${v}.,${y}.,distanceM);
        float groundAlpha=mix(1.,mix(fade,1.,cover),above);
        diffuseColor.rgb=mix(diffuseColor.rgb,layer.rgb+diffuseColor.rgb*through,above*cover/max(.00001,groundAlpha));
        diffuseColor.a*=groundAlpha;`)}}z??=new a({uniforms:{lake:I},vertexShader:`uniform float lake;varying vec3 leg;void main(){vec3 p=position;p.y=max(p.y,lake);vec4 at=modelMatrix*vec4(p,1.);leg=at.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*at;}`,fragmentShader:`varying vec3 leg;void main(){gl_FragColor=vec4(length(leg));}`}),z.toneMapped=!1,z.fog=!1,ee.transparent=!0;let B=new W(c,ee),U=new W(c,z),G=new F,K=new V;U.frustumCulled=!1,G.add(U);let q=new O;function te(e,n){if(!(E.value>0)){s.grid.value.z=-1;return}e.getDrawingBufferSize(q),s.target.setSize(q.x,q.y),U.position.copy(B.position),K.copy(n,!1),K.near=2,K.updateProjectionMatrix();let r=[e.getRenderTarget(),e.getActiveCubeFace(),e.getActiveMipmapLevel()];e.setRenderTarget(s.target),e.render(G,K),e.setRenderTarget(...r),s.grid.value.set(q.x,q.y,+!!t)}function ne(e){let t=e.getRenderTarget();e.setRenderTarget(s.target);let n=e.compileAsync(G,K);return e.setRenderTarget(t),n}return{measure:te,prepare:ne,ruler:z,mesh:B,beam:C,fill:w,map:S,sun:T,mask:E,range:D,reach:A,wind:M,time:N,gusts:P,lake:I,mirror:L.value}}async function ku(e,t=`medium`,n=`analytic`,r,i=t===`high`,a=null,s=Su()){let c=new F,u=new V(39,1,.1,95e3),d=Ja({preset:{clouds:0,speed:5.5,fog:.009},hour:17.3,day:200,seed:3254,latitude:38,north:-36,direction:101,timeScale:0,transition:0,flashes:!1,cloudscape:{development:.79,streets:.55,cirrus:.244,ripples:0,spacing:1660,bearing:23,verticalScale:yu,opening:{x:100,z:2980,width:11250,depth:17780}}}),f=Ja({preset:{clouds:.71,speed:13.5,fog:.02,rain:.93},hour:17.6,day:200,seed:191,latitude:38,north:57,direction:78,timeScale:0,transition:0,flashes:!1,cloudscape:{bearing:355,development:.52,streets:.5,shelf:.95,cirrus:.1,ripples:.2,stratus:.3,green:.9,verticalScale:1.1,shower:{x:260,z:-1250,width:1900,depth:1250},opening:{x:-2100,z:-3700,width:2300,depth:1900}}}),p=s.track(`shaping the valley`,Ge(Du(),r)),m=!e.isWebGPURenderer&&a&&[`world`,`landscape`].includes(a.kind)&&n===`analytic`?hl(e,{atmosphere:!0,layered:!0,forms:3,raised:!0,calm:!0,quick:!i,terrain:!0}):null;m&&s.track(`building the cloud shader`,m.ready,!0);let[h,_]=await s.track(`mixing the sky`,Promise.all([yo(),ho()]));await Ue();let v=new g(0,1,0,0),b={grid:{value:new l(1,1,-1)},target:new ye(1,1,{type:C,format:De,minFilter:o,magFilter:o,generateMipmaps:!1})};e.isWebGPURenderer||(b.target=new L(1,1,{type:C,minFilter:o,magFilter:o,generateMipmaps:!1}));let x=await Dl({renderer:e,scene:c,camera:u,quality:t,fields:h,atmosphere:_,cloudFormLighting:n,settle:16,staged:!0,[Mc]:{plane:v,range:{value:b.target.texture},grid:b.grid}}),S=!e.isWebGPURenderer&&!i&&n===`analytic`;async function w(e,t){let n={layered:e===`front`||t,storms:e===`front`,raised:!0,forms:e===`front`?0:e===`landscape`?3:1};try{if(!S||e!==`landscape`||!t)return await x.compile(n);await x.compile({...n,quick:S}),x.compile(n).catch(()=>{})}catch{}}let T=a&&(a.kind===`world`?x.compile({layered:!0,raised:!0,forms:e.isWebGPURenderer?4:3,quick:S}).catch(()=>{}):w(a.kind,a.bank));m&&Promise.all([T,m.ready]).catch(()=>{}).then(()=>m.dispose());let E=Object.create(d.state,{cloudscape:{value:xi({development:.63,streets:.43,cirrus:.28,ripples:.15},d.state.flow)}}),D=Object.create(d.state,{cloudscape:{value:null}}),O={position:new l,color:new J(0,0,0),reach:420},k=!!e.isWebGPURenderer,A=await Ou(x,k,p,O,v,b);c.add(A.mesh);let j=await Rl({native:k,map:A.map,fill:A.fill,flash:O});c.add(j.mesh);let M=Qa({scene:c,seed:23});if(!k&&a)for(let t of[e.compileAsync(c,u),A.prepare(e)])t.catch(()=>{});let N={},P={},I=new l(0,645,0),R=new l,ee=new l,z=new l,B=new l,H=new l,U={yaw:0,rise:0,zoom:1,flight:0,shadow:!1,bank:!1,wind:!1,hour:d.state.hour,north:-36,quality:t},W=new l,G,K=0,q=!0,te,ne=0,re=0,ie=hu({camera:u,sky:x,weather:d,ground:A,matte:v,flash:O,bolt:M,scene:c,renderer:e,native:k,quick:S,loadForm:xu,fieldScale:yu,view:U,hide(){j.mesh.visible=!1,M.group.visible=!1}});function ae(){if(G===`world`)return ie.restart();H.copy(d.state.flow),re=0,jl(U,G),x.invalidateHistory()}async function oe(t,n=`afternoon`,a=t===`landscape`||t===`front`){let o=++K;if(t!==`world`&&!Object.hasOwn(Ol,t))throw RangeError(`Unknown cloud study`);s.begin();let c=await Promise.all(Cu(t,e.isWebGPURenderer).map(e=>s.track(`loading the clouds`,xu(e))));if(o!==K)return!1;if(ie.leave(),t===`world`)return!await ie.prepare(n,r,s)||o!==K?!1:(G=t,te=null,!0);G=t,q=!0,I.set(0,Ol[G].altitude,0);let u=new l(...Ol[G].size),f=G===`front`?[]:[{volume:c[0],position:I,size:u,density:c[0].kind===`congestus`?2.36:1}];G===`landscape`&&(I.set(3250,2710,-550),f[0].bearing=-3,f.push({volume:c[1],position:new l(-4720,5410,-18420),size:new l(...Ol.supercell.size),bearing:-16},{volume:c[0],position:new l(-4720,1610,900),size:new l(3640,1400,3080),bearing:68,density:1.75})),te=i&&G===`landscape`?f:null,ne=0,B.copy(d.state.flow),ae(),n!==`manual`&&se(n);let p=Ta(U.hour,d.state.day,38,U.north),m=s.track(`building the cloud shader`,w(G,a),!0),h=await s.track(`lighting the clouds`,x.prepareCloudForms(f,p,r));return await m,h&&o===K}function se(e){Ml(U,G,e)}function ce(t){let n=f.state;n.hour!==U.hour&&f.setHour(U.hour),f.update(U.wind?t:0),Ta(n.hour,n.day,38,U.north,n.sun),U.wind&&(re+=t);let r=U.flash??(U.wind?re:-1);r>=0?(Hl(r,N),n.strike=N,n.charge=N.charge,O.position.set(N.source.x,N.ground?160:N.source.y,N.source.z),O.reach=N.ground?520:760,O.color.setRGB(.62,.74,1).multiplyScalar((N.ground?21:7)*N.returnStroke+2.4*N.afterglow)):(n.strike=null,n.charge=0,O.color.setRGB(0,0,0)),u.fov=y.clamp((74-14*y.smoothstep(u.aspect,.55,1.48))*U.zoom,24,93),u.updateProjectionMatrix(),u.position.set(6*U.flight,1.65+2.2*U.flight,-46*U.flight);let i=Al(U,y.clamp(U.rise,-1.4,1.4),u.fov);R.set(-Math.sin(U.yaw),Math.tan(i),-Math.cos(U.yaw)).add(u.position),u.lookAt(R),A.mesh.position.set(0,0,0),A.mask.value=0,A.range.value=1,v.z=0,A.measure(e,u),A.sun.copy(n.sun),A.beam.copy(n.tint).multiplyScalar(1.5*n.sunlight),A.fill.setRGB(.33,.42,.32).multiplyScalar(n.daylight).add(n.horizon);for(let e of[A,j])e.wind.value.set(n.windX,n.windZ),e.time.value+=U.wind?t:0;if(A.gusts.value=1,A.reach.value=O.reach,j.mesh.visible=!0,j.update(U.quality),!k){Object.assign(P,N);for(let e of[`bolt`,`returnStroke`,`impact`])P[e]*=.045}M.update(u,k?n:{strike:n.strike&&P}),x.update(n,U.quality),e.render(c,u)}function le(t=0){if(G===`front`)return ce(t);if(G===`world`)return ie.draw(t);let n=d.state,r=U.bank?G===`landscape`?.44:.295:0,i=U.wind?5.5:0,a=G===`landscape`?.013:.009;(n.clouds!==r||n.speed!==i||n.fog!==a)&&d.set({clouds:r,speed:i,fog:a},{immediate:!0}),n.hour!==U.hour&&d.setHour(U.hour),d.update(t),Ta(n.hour,n.day,38,U.north,n.sun),j.mesh.visible=!1,A.gusts.value=0,O.color.setRGB(0,0,0),M.group.visible=!1,z.set(I.x+B.x-n.flow.x,I.y,I.z+B.z-n.flow.z);let{size:[o,s,l],core:f=0,aim:p=0}=Ol[G],{yaw:m,rise:h,zoom:g,flight:_}=U;if(te){let e=u.aspect===16/9&&!U.shadow&&!U.wind?Nl(_):0;if(e!==ne){let[t,n,r]=te;x.setCloudForms(e?[Pl(t,e),n,r]:te),ne=e}}let{narrow:b,fov:S,distance:C,ceiling:w}=kl(G,u.aspect,g),T=1-y.smoothstep(u.aspect,.5,1.05),k=y.smoothstep(_,.24,.68),N=67-19*b+5*y.smoothstep(_,.35,.91)+T*(5+14*k),P=G===`landscape`&&!U.shadow?y.clamp(N*g,22,93):S;u.fov!==P&&(u.fov=P,u.updateProjectionMatrix());let F=Math.min(h,w);if(ee.set(Math.sin(m)*Math.cos(F),-Math.sin(F),Math.cos(m)*Math.cos(F)),U.shadow){let e=z.y/Math.max(.03,n.sun.y);R.set(z.x-n.sun.x*e,0,z.z-n.sun.z*e);let t=g*Math.max(890,o/u.aspect,s,l)*1.95;u.position.copy(R).addScaledVector(n.sun,t).addScaledVector(ee,t*.25),u.position.y=Math.max(850,t*(n.sun.y+.18))}else if(G===`landscape`){Tu.getPoint(_,u.position),Eu.getPoint(_,W);let e=m+W.x+T*(-.33+.435*k),t=Al(U,y.clamp(h+W.y-Ol.landscape.rise+T*.073,-1.47,1.47),P);R.set(-Math.sin(e),Math.tan(t),-Math.cos(e)).add(u.position)}else{let e=C+l*.84;u.position.copy(z).addScaledVector(ee,C-e*_),u.position.x+=o*f*y.smoothstep(_,0,.49);let t=G===`congestus`?y.smoothstep(_,.045,.58):0,r=G===`congestus`?y.smoothstep(_,.548,.962):0;u.position.y+=s*.333*t;let i=.24*o*(1-y.smoothstep(_,0,.45));u.position.x+=i*Math.tanh((n.flow.x-H.x)/(.24*o)),u.position.z+=i*Math.tanh((n.flow.z-H.z)/(.24*o));let a=Al(U,F+p*b*(1-y.smoothstep(_,.02,.56))-.686*r,P),c=m-(Math.PI-.217)*r;R.set(-Math.sin(c)*Math.cos(a),Math.sin(a),-Math.cos(c)*Math.cos(a)).add(u.position)}if(u.lookAt(R),G===`landscape`&&!U.shadow&&u.rotateZ(W.z),q&&!U.shadow){let e=G===`landscape`?Tu.points[0]:u.position;A.mesh.position.set(e.x,0,e.z),q=!1}A.mask.value=+!U.shadow,A.range.value=G===`landscape`&&U.bank?yu:1;let L=Math.min(250,u.position.y*.125);v.set(u.position.x-A.mesh.position.x,u.position.z-A.mesh.position.z,A.mask.value,Math.max(1,u.position.y-L)),A.sun.copy(n.sun),A.beam.copy(n.tint).multiplyScalar(1.95*n.sunlight),A.fill.copy(n.horizon).multiplyScalar(n.ambient*(1+4.6*n.sunset)),A.fill.r+=.12*n.sunset,A.fill.g+=.17*n.sunset,A.fill.b+=.3*n.sunset,A.measure(e,u),x.update(U.bank?G===`landscape`?n:E:D,U.quality),e.render(c,u)}function ue(){K++,ie.dispose(),x.dispose(),M.dispose(),j.dispose(),A.mesh.geometry.dispose(),A.mesh.material.dispose(),A.ruler.dispose(),b.target.dispose(),A.map.dispose()}async function de(){await ie.compile().catch(()=>{});for(let[e,t]of[[`congestus`,!0],[`front`,!0],[`congestus`,!1],[`landscape`,!0]]){if(ie.active)return;await w(e,t)}}return{camera:u,sky:x,view:U,flight:ie,select:oe,warm:de,draw:le,reset:ae,lighting:se,dispose:ue,get state(){return G===`front`?f.state:d.state},get kind(){return G},get duration(){return G===`landscape`||G===`front`?20:14}}}async function Au({canvas:e,backend:t,quality:n,model:r,ratio:i,kind:a=`landscape`,bank:o=a===`landscape`||a===`front`,tell:s}){for(let e of[yo(),ho(),...Cu(a,t===`webgpu`).map(xu)])e.catch(()=>{});let c=Su(s),l={canvas:e,antialias:!0,powerPreference:`high-performance`},u;if(t===`webgpu`){let{WebGPURenderer:e}=await import(`./three.webgpu-Bi3XihIr.js`).then(e=>e.r);if(u=new e(l),await u.init(),!u.backend.isWebGPUBackend)throw Error(`Native WebGPU unavailable. Select WebGL2.`)}else u=new ti(l);u.setPixelRatio(i),u.toneMapping=4,u.toneMappingExposure=.715;let d={batches:0,maxMs:0,over8:0,firstDrawMs:null},f=await ku(u,n,r,e=>{d.firstDrawMs===null&&(d.batches++,d.maxMs=Math.max(d.maxMs,e),e>8&&d.over8++)},!1,{kind:a,bank:o},c),p=0,m=0;function h({width:e,height:t,view:n,dt:r,reset:i,invalidate:a}){(p!==e||m!==t)&&(p=e,m=t,f.camera.aspect=p/m,f.camera.updateProjectionMatrix(),u.setSize(p,m,!1)),i&&f.reset(),a&&f.sky.invalidateHistory(),n!==f.view&&Object.assign(f.view,n);let o=performance.now();f.draw(r),d.firstDrawMs??=performance.now()-o;let{formLighting:s,history:c}=f.sky.stats();return s.pending+c.settling}async function g(){let e=performance.now();if(t===`webgpu`)await u.backend.device.queue.onSubmittedWorkDone();else{let e=u.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);for(e.flush();t&&!e.isContextLost()&&e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(e=>setTimeout(e,1));t&&e.deleteSync(t)}return performance.now()-e}let _={renderer:u,study:f,paint:h,stats:d,drained:g,dispose(){_.land(),f.dispose(),u.dispose()}},v=null;return Object.assign(_,{fly(e,t,n){return v?.stop(),v=vu({lab:_,settings:{...e},report:t,fail:n}),v.start(),v},steer(e){v?.steer(e)},resize(e){v?.set(e)},land(){v?.stop(),v=null},get loop(){return v}}),_}export{Au as createCloudCanvas,oo as n,Ss as t};