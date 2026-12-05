import{B as Ao,c as Bt,d as _o,k as ht,l as Ou,y as Ri}from"./game.chunk-OMVT7ZAL.js";import{H as Ys,b as Hu,c as Bu,y as Ro}from"./game.chunk-53EAKGXB.js";import{A as dr,C as $s,H as Uu,ca as Ks,da as Nu,ga as Fu,va as Gu,y as Du,z as Iu}from"./game.chunk-RQLUGPWR.js";import{a as Nr,b as hf,c as pf,d as mf,f as Da,g as gf}from"./game.chunk-FHQIAOKZ.js";import{$ as Jc,B as ho,Be as uf,Cc as ii,Ce as df,W as jc,X as ya,Y as Pn,Z as Lr,_ as Qc,aa as Dr,ba as Ir,bd as rf,ca as po,da as nt,ea as ft,ga as ef,ha as Ca,ie as ar,ja as tf,je as go,ka as oi,ke as Ur,la as nf,le as Ln,me as sr,ne as of,oe as ai,pe as af,qe as Pa,re as sf,se as lf,te as cf,ue as La,ve as si,we as ff}from"./game.chunk-WKP7ZQO2.js";import{j as mo}from"./game.chunk-V34HN7E4.js";import{$ as Ha,$a as mi,$b as iu,A as Af,Ab as Es,Ac as lu,B as Rf,Ba as Yt,Bb as Ms,Bc as xi,Bd as Zt,C as yf,Ca as Jf,Cb as Ts,Cc as cu,Cg as Pu,D as Cf,Da as eu,Db as bs,Dc as fu,Dd as Eu,De as Hs,Df as Tn,Dg as Lu,E as Pf,Ea as Mo,Eb as ws,Ec as Si,Ee as To,Ef as Ai,F as Lf,Fa as Xa,Fb as vi,Fc as uu,Fd as Us,Ff as Cu,G as Df,Ga as Wn,Gb as As,Gd as Ei,Ge as bo,H as If,Ha as Dn,Hc as Ps,Hd as Ce,He as Au,I as Uf,Ia as Mn,Ie as Bs,J as Nf,Ja as $a,Jd as Ns,Je as Ti,K as Ff,Ka,L as Of,La as Gr,M as Hf,Ma as tu,N as Bf,Na as nu,O as Gf,Oa as ru,Od as Ue,P as kf,Pa as ou,Q as zf,Qa as Jt,Qc as Ls,R as Vf,Ra as cr,Rc as Ds,S as Oa,Sa as fr,T as Wf,Ta as di,Td as Mu,U as Xf,Ua as Ya,V as $f,Va as ur,Vd as Tu,W as Kf,Wa as qa,X as Yf,Xd as jt,Y as qf,Ya as Za,Z as Zf,Za as hi,Zc as du,Zd as St,_ as fn,_a as pi,_b as Rs,_c as hu,a as _f,aa as Ba,ab as gi,ac as dn,ae as bu,ba as Ga,bb as ja,bc as kr,bd as Is,ca as ka,cb as Qa,cc as ys,cd as Ze,d as vf,da as za,db as Ja,dc as Cs,dd as st,e as Ia,ea as Va,eb as es,ec as rt,ed as pu,f as xf,fa as Wa,fb as ts,ff as bi,fg as zs,gb as ns,gd as mu,ge as wu,gf as Gs,hb as rs,hd as gu,he as yt,i as vo,ib as os,id as _u,if as Ct,j as Sf,ja as Br,jb as is,jd as vu,k as Fr,ka as lr,kb as _i,ke as Xn,kg as wo,l as Or,la as li,lb as as,ld as Qe,m as Gt,ma as ci,mb as ss,md as qt,me as Vr,n as $t,na as So,nb as ls,nd as te,ne as Fs,ng as Vs,nh as Xs,o as En,oa as un,ob as cs,od as Ge,oe as Os,p as xo,pa as fi,pb as fs,pd as dt,q as Ua,qa as jf,qb as us,qe as Mi,r as Na,ra as Vn,rb as ds,s as Fa,sa as Qf,sb as hs,sf as wi,t as Ef,tb as ps,td as xu,tf as Ot,ua as Eo,ub as ms,ud as Pt,uf as ks,v as Hr,vb as gs,vf as Ru,vg as Ws,w as Mf,wa as xt,wb as _s,wd as en,wf as tn,x as Tf,xa as ui,xb as vs,xd as zr,xf as yu,y as bf,yb as xs,yc as au,z as wf,za as Kt,zb as Ss,zc as su,zd as Su}from"./game.chunk-X5TZQDMQ.js";function cd(){let e=null,n=!1,t=null,r=null;function o(i,a){r=e.requestAnimationFrame(o),t(i,a)}return{start:function(){n!==!0&&t!==null&&e!==null&&(r=e.requestAnimationFrame(o),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),n=!1},setAnimationLoop:function(i){t=i},setContext:function(i){e=i}}}function jm(e){let n=new WeakMap;function t(s,l){let c=s.array,u=s.usage,f=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,u),s.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:f}}function r(s,l,c){let u=l.array,f=l.updateRanges;if(e.bindBuffer(c,s),f.length===0)e.bufferSubData(c,0,u);else{f.sort((h,_)=>h.start-_.start);let d=0;for(let h=1;h<f.length;h++){let _=f[d],E=f[h];E.start<=_.start+_.count+1?_.count=Math.max(_.count,E.start+E.count-_.start):(++d,f[d]=E)}f.length=d+1;for(let h=0,_=f.length;h<_;h++){let E=f[h];e.bufferSubData(c,E.start*u.BYTES_PER_ELEMENT,u,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function i(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=n.get(s);l&&(e.deleteBuffer(l.buffer),n.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=n.get(s);(!u||u.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=n.get(s);if(c===void 0)n.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,s,l),c.version=s.version}}return{get:o,remove:i,update:a}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,i0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ENVMAP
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
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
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
}`,j0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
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
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,a_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,h_=`uniform vec3 diffuse;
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define MATCAP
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
}`,__=`#define MATCAP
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
}`,v_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,E_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,T_=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,b_=`#define TOON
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
}`,w_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,C_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:Qm,alphahash_pars_fragment:Jm,alphamap_fragment:e0,alphamap_pars_fragment:t0,alphatest_fragment:n0,alphatest_pars_fragment:r0,aomap_fragment:o0,aomap_pars_fragment:i0,batching_pars_vertex:a0,batching_vertex:s0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:f0,iridescence_fragment:u0,bumpmap_pars_fragment:d0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:_0,color_pars_fragment:v0,color_pars_vertex:x0,color_vertex:S0,common:E0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:T0,displacementmap_pars_vertex:b0,displacementmap_vertex:w0,emissivemap_fragment:A0,emissivemap_pars_fragment:R0,colorspace_fragment:y0,colorspace_pars_fragment:C0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:W0,envmap_vertex:U0,fog_vertex:N0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:H0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:G0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:z0,lights_pars_begin:V0,lights_toon_fragment:X0,lights_toon_pars_fragment:$0,lights_phong_fragment:K0,lights_phong_pars_fragment:Y0,lights_physical_fragment:q0,lights_physical_pars_fragment:Z0,lights_fragment_begin:j0,lights_fragment_maps:Q0,lights_fragment_end:J0,lightprobes_pars_fragment:eg,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:ig,map_pars_fragment:ag,map_particle_fragment:sg,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:fg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:hg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:_g,normal_pars_fragment:vg,normal_pars_vertex:xg,normal_vertex:Sg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:wg,opaque_fragment:Ag,packing:Rg,premultiplied_alpha_fragment:yg,project_vertex:Cg,dithering_fragment:Pg,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Ng,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Hg,skinning_pars_vertex:Bg,skinning_vertex:Gg,skinnormal_vertex:kg,specularmap_fragment:zg,specularmap_pars_fragment:Vg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:$g,transmission_pars_fragment:Kg,uv_pars_fragment:Yg,uv_pars_vertex:qg,uv_vertex:Zg,worldpos_vertex:jg,background_vert:Qg,background_frag:Jg,backgroundCube_vert:e_,backgroundCube_frag:t_,cube_vert:n_,cube_frag:r_,depth_vert:o_,depth_frag:i_,distance_vert:a_,distance_frag:s_,equirect_vert:l_,equirect_frag:c_,linedashed_vert:f_,linedashed_frag:u_,meshbasic_vert:d_,meshbasic_frag:h_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:__,meshnormal_vert:v_,meshnormal_frag:x_,meshphong_vert:S_,meshphong_frag:E_,meshphysical_vert:M_,meshphysical_frag:T_,meshtoon_vert:b_,meshtoon_frag:w_,points_vert:A_,points_frag:R_,shadow_vert:y_,shadow_frag:C_,sprite_vert:P_,sprite_frag:L_},ce={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new te},probesMax:{value:new te},probesResolution:{value:new te}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},nn={basic:{uniforms:Ot([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Ot([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Ot([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Ot([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Ot([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Ot([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Ot([ce.points,ce.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Ot([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Ot([ce.common,ce.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Ot([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Ot([ce.sprite,ce.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Ot([ce.common,ce.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Ot([ce.lights,ce.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};nn.physical={uniforms:Ot([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var yi={r:0,b:0,g:0},D_=new Zt,fd=new Ge;fd.set(-1,0,0,0,1,0,0,0,1);function I_(e,n,t,r,o,i){let a=new Ce(0),s=o===!0?0:1,l,c,u=null,f=0,d=null;function h(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let g=v.backgroundBlurriness>0;S=n.get(S,g)}return S}function _(v){let S=!1,g=h(v);g===null?p(a,s):g&&g.isColor&&(p(g,1),S=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,i):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,i),(e.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(v,S){let g=h(S);g&&(g.isCubeTexture||g.mapping===So)?(c===void 0&&(c=new yt(new Ti(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:wi(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D_.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fd),c.material.toneMapped=dt.getTransfer(g.colorSpace)!==rt,(u!==g||f!==g.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,d=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new yt(new Ct(2,2),new tn({name:"BackgroundMaterial",uniforms:wi(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=dt.getTransfer(g.colorSpace)!==rt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,d=e.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,S){v.getRGB(yi,ks(e)),t.buffers.color.setClear(yi.r,yi.g,yi.b,S,i)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),s=S,p(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(v){s=v,p(a,s)},render:_,addToRenderList:E,dispose:m}}function U_(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},o=d(null),i=o,a=!1;function s(P,D,U,L,I){let B=!1,F=f(P,L,U,D);i!==F&&(i=F,c(i.object)),B=h(P,L,U,I),B&&_(P,L,U,I),I!==null&&n.update(I,e.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,g(P,D,U,L),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(I).buffer))}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function u(P){return e.deleteVertexArray(P)}function f(P,D,U,L){let I=L.wireframe===!0,B=r[D.id];B===void 0&&(B={},r[D.id]=B);let F=P.isInstancedMesh===!0?P.id:0,W=B[F];W===void 0&&(W={},B[F]=W);let X=W[U.id];X===void 0&&(X={},W[U.id]=X);let K=X[I];return K===void 0&&(K=d(l()),X[I]=K),K}function d(P){let D=[],U=[],L=[];for(let I=0;I<t;I++)D[I]=0,U[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:L,object:P,attributes:{},index:null}}function h(P,D,U,L){let I=i.attributes,B=D.attributes,F=0,W=U.getAttributes();for(let X in W)if(W[X].location>=0){let Q=I[X],ve=B[X];if(ve===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ve=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ve=P.instanceColor)),Q===void 0||Q.attribute!==ve||ve&&Q.data!==ve.data)return!0;F++}return i.attributesNum!==F||i.index!==L}function _(P,D,U,L){let I={},B=D.attributes,F=0,W=U.getAttributes();for(let X in W)if(W[X].location>=0){let Q=B[X];Q===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let ve={};ve.attribute=Q,Q&&Q.data&&(ve.data=Q.data),I[X]=ve,F++}i.attributes=I,i.attributesNum=F,i.index=L}function E(){let P=i.newAttributes;for(let D=0,U=P.length;D<U;D++)P[D]=0}function p(P){m(P,0)}function m(P,D){let U=i.newAttributes,L=i.enabledAttributes,I=i.attributeDivisors;U[P]=1,L[P]===0&&(e.enableVertexAttribArray(P),L[P]=1),I[P]!==D&&(e.vertexAttribDivisor(P,D),I[P]=D)}function v(){let P=i.newAttributes,D=i.enabledAttributes;for(let U=0,L=D.length;U<L;U++)D[U]!==P[U]&&(e.disableVertexAttribArray(U),D[U]=0)}function S(P,D,U,L,I,B,F){F===!0?e.vertexAttribIPointer(P,D,U,I,B):e.vertexAttribPointer(P,D,U,L,I,B)}function g(P,D,U,L){E();let I=L.attributes,B=U.getAttributes(),F=D.defaultAttributeValues;for(let W in B){let X=B[W];if(X.location>=0){let K=I[W];if(K===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let Q=K.normalized,ve=K.itemSize,he=n.get(K);if(he===void 0)continue;let He=he.buffer,We=he.type,$e=he.bytesPerElement,q=We===e.INT||We===e.UNSIGNED_INT||K.gpuType===Xa;if(K.isInterleavedBufferAttribute){let ee=K.data,Ee=ee.stride,Re=K.offset;if(ee.isInstancedInterleavedBuffer){for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e,ee.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let _e=0;_e<X.locationSize;_e++)p(X.location+_e);e.bindBuffer(e.ARRAY_BUFFER,He);for(let _e=0;_e<X.locationSize;_e++)S(X.location+_e,ve/X.locationSize,We,Q,Ee*$e,(Re+ve/X.locationSize*_e)*$e,q)}else{if(K.isInstancedBufferAttribute){for(let ee=0;ee<X.locationSize;ee++)m(X.location+ee,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ee=0;ee<X.locationSize;ee++)p(X.location+ee);e.bindBuffer(e.ARRAY_BUFFER,He);for(let ee=0;ee<X.locationSize;ee++)S(X.location+ee,ve/X.locationSize,We,Q,ve*$e,ve/X.locationSize*ee*$e,q)}}else if(F!==void 0){let Q=F[W];if(Q!==void 0)switch(Q.length){case 2:e.vertexAttrib2fv(X.location,Q);break;case 3:e.vertexAttrib3fv(X.location,Q);break;case 4:e.vertexAttrib4fv(X.location,Q);break;default:e.vertexAttrib1fv(X.location,Q)}}}}v()}function M(){A();for(let P in r){let D=r[P];for(let U in D){let L=D[U];for(let I in L){let B=L[I];for(let F in B)u(B[F].object),delete B[F];delete L[I]}}delete r[P]}}function b(P){if(r[P.id]===void 0)return;let D=r[P.id];for(let U in D){let L=D[U];for(let I in L){let B=L[I];for(let F in B)u(B[F].object),delete B[F];delete L[I]}}delete r[P.id]}function w(P){for(let D in r){let U=r[D];for(let L in U){let I=U[L];if(I[P.id]===void 0)continue;let B=I[P.id];for(let F in B)u(B[F].object),delete B[F];delete I[P.id]}}}function x(P){for(let D in r){let U=r[D],L=P.isInstancedMesh===!0?P.id:0,I=U[L];if(I!==void 0){for(let B in I){let F=I[B];for(let W in F)u(F[W].object),delete F[W];delete I[B]}delete U[L],Object.keys(U).length===0&&delete r[D]}}}function A(){y(),a=!0,i!==o&&(i=o,c(i.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:A,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:w,initAttributes:E,enableAttribute:p,disableUnusedAttributes:v}}function N_(e,n,t){let r;function o(l){r=l}function i(l,c){e.drawArrays(r,l,c),t.update(c,r,1)}function a(l,c,u){u!==0&&(e.drawArraysInstanced(r,l,c,u),t.update(c,r,u))}function s(l,c,u){if(u===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,r,1)}this.setMode=o,this.render=i,this.renderInstances=a,this.renderMultiDraw=s}function F_(e,n,t,r){let o;function i(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){let w=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(w){return!(w!==Jt&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(w){let x=w===Mn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(w!==Yt&&w!==Dn&&!x&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),g=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:g,maxSamples:M,samples:b}}function O_(e){let n=this,t=null,r=0,o=!1,i=!1,a=new bu,s=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||r!==0||o;return o=d,r=f.length,h},this.beginShadows=function(){i=!0,u(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let _=f.clippingPlanes,E=f.clipIntersection,p=f.clipShadows,m=e.get(f);if(!o||_===null||_.length===0||i&&!p)i?u(null):c();else{let v=i?0:r,S=v*4,g=m.clippingState||null;l.value=g,g=u(_,d,S,h);for(let M=0;M!==S;++M)g[M]=t[M];m.clippingState=g,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=r>0),n.numPlanes=r,n.numIntersection=0}function u(f,d,h,_){let E=f!==null?f.length:0,p=null;if(E!==0){if(p=l.value,_!==!0||p===null){let m=h+E*4,v=d.matrixWorldInverse;s.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,g=h;S!==E;++S,g+=4)a.copy(f[S]).applyMatrix4(v,s),a.normal.toArray(p,g),p[g+3]=a.constant}l.value=p,l.needsUpdate=!0}return n.numPlanes=E,n.numIntersection=0,p}}var Xr=4,H_=6,B_=20,G_=256,yo=new Vs,ku=new Ce,qs=null,Zs=0,js=0,Qs=!1,k_=new te,hr=new te,Pi=class{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,r=.1,o=100,i={}){let{size:a=256,position:s=k_}=i;qs=this._renderer.getRenderTarget(),Zs=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,r,o,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(qs,Zs,js),this._renderer.xr.enabled=Qs,n.scissorTest=!1,Wr(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Br||n.mapping===lr?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),qs=this._renderer.getRenderTarget(),Zs=this._renderer.getActiveCubeFace(),js=this._renderer.getActiveMipmapLevel(),Qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(n,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:Mn,format:Jt,colorSpace:ys,depthBuffer:!1},o=zu(n,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(n,t,r);let{_lodMax:i}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=z_(i)),this._blurMaterial=W_(i,n,t),this._ggxMaterial=V_(i,n,t)}return o}_compileMaterial(n){let t=new yt(new St,n);this._renderer.compile(t,yo)}_sceneToCubeUV(n,t,r,o,i){let l=new wo(90,1,t,r),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(ku),f.toneMapping=fn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(o),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new yt(new Ti,new wu({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1})));let E=this._backgroundBox,p=E.material,m=!1,v=n.background;v?v.isColor&&(p.color.copy(v),n.background=null,m=!0):(p.color.copy(ku),m=!0);for(let S=0;S<6;S++){let g=S%3;g===0?(l.up.set(0,c[S],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x+u[S],i.y,i.z)):g===1?(l.up.set(0,0,c[S]),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y+u[S],i.z)):(l.up.set(0,c[S],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y,i.z+u[S]));let M=this._cubeSize;Wr(o,g*M,S>2?M:0,M,M),f.setRenderTarget(o),m&&f.render(E,l),f.render(n,l)}f.toneMapping=h,f.autoClear=d,n.background=v}_textureToCubeUV(n,t){let r=this._renderer,o=n.mapping===Br||n.mapping===lr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let i=o?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let s=i.uniforms;s.envMap.value=n;let l=this._cubeSize;Wr(t,0,0,3*l,2*l),r.setRenderTarget(t),r.render(a,yo)}_applyPMREM(n){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let o=this._lodMeshes.length;for(let i=1;i<o;i++)this._applyGGXFilter(n,i-1,i);t.autoClear=r}_applyGGXFilter(n,t,r){let o=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,s=this._lodMeshes[r];s.material=a;let l=a.uniforms,c=r/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),d=c*1.25,h=f*d,{_lodMax:_}=this,E=this._sizeLods[r],p=3*E*(r>_-Xr?r-_+Xr:0),m=4*(this._cubeSize-E);l.envMap.value=n.texture,l.roughness.value=h,l.mipInt.value=_-t,Wr(i,p,m,3*E,2*E),o.setRenderTarget(i),o.render(s,yo),l.envMap.value=i.texture,l.roughness.value=0,l.mipInt.value=_-r,Wr(n,p,m,3*E,2*E),o.setRenderTarget(n),o.render(s,yo)}_blur(n,t,r,o){let i=this._pingPongRenderTarget,a=Math.min(o,Math.PI)/Math.SQRT2;this._blurPass(n,i,t,r,a),this._blurPass(i,n,r,r,a)}_blurPass(n,t,r,o,i){let a=this._renderer,s=this._blurMaterial,l=this._lodMeshes[o];l.material=s;let c=s.uniforms;c.envMap.value=n.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-r;let u=this._sizeLods[o],f=3*u*(o>this._lodMax-Xr?o-this._lodMax+Xr:0),d=4*(this._cubeSize-u);Wr(t,f,d,3*u,2*u),a.setRenderTarget(t),a.render(l,yo)}};function z_(e){let n=[],t=[],r=e,o=e-Xr+1+H_;for(let i=0;i<o;i++){let a=Math.pow(2,r);n.push(a);let s=1/(a-2),l=-s,c=1+s,u=[l,l,c,l,c,c,l,l,c,c,l,c],f=6,d=6,h=3,_=new Float32Array(h*d*f),E=new Float32Array(h*d*f);for(let m=0;m<f;m++){let v=m%3*2/3-1,S=m>2?0:-1,g=[v,S,0,v+2/3,S,0,v+2/3,S+1,0,v,S,0,v+2/3,S+1,0,v,S+1,0];_.set(g,h*d*m);for(let M=0;M<d;M++){let b=u[M*2]*2-1,w=u[M*2+1]*2-1;m===0?hr.set(1,w,b):m===1?hr.set(-b,1,-w):m===2?hr.set(-b,w,1):m===3?hr.set(-1,w,-b):m===4?hr.set(-b,-1,w):hr.set(b,w,-1),hr.toArray(E,(m*d+M)*h)}}let p=new St;p.setAttribute("position",new Ue(_,h)),p.setAttribute("outputDirection",new Ue(E,h)),t.push(new yt(p,null)),r>Xr&&r--}return{lodMeshes:t,sizeLods:n}}function zu(e,n,t){let r=new en(e,n,t);return r.texture.mapping=So,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Wr(e,n,t,r,o){e.viewport.set(n,t,r,o),e.scissor.set(n,t,r,o)}function V_(e,n,t){return new tn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:G_,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Di(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function W_(e,n,t){return new tn({name:"SphericalGaussianBlur",defines:{SAMPLES:B_,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Di(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Vu(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Di(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Wu(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Di(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Di(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Li=class extends en{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let r={width:n,height:n,depth:1},o=[r,r,r,r,r,r];this.texture=new Hs(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ti(5,5,5),i=new tn({name:"CubemapFromEquirect",uniforms:wi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gt,blending:En});i.uniforms.tEquirect.value=t;let a=new yt(o,i),s=t.minFilter;return t.minFilter===Kt&&(t.minFilter=xt),new Pu(1,10,this).update(n,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(n,t=!0,r=!0,o=!0){let i=n.getRenderTarget();for(let a=0;a<6;a++)n.setRenderTarget(this,a),n.clear(t,r,o);n.setRenderTarget(i)}};function X_(e){let n=new WeakMap,t=new WeakMap,r=null;function o(d,h=!1){return d==null?null:h?a(d):i(d)}function i(d){if(d&&d.isTexture){let h=d.mapping;if(h===li||h===ci)if(n.has(d)){let _=n.get(d).texture;return s(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let E=new Li(_.height);return E.fromEquirectangularTexture(e,d),n.set(d,E),d.addEventListener("dispose",c),s(E.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,_=h===li||h===ci,E=h===Br||h===lr;if(_||E){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return r===null&&(r=new Pi(e)),p=_?r.fromEquirectangular(d,p):r.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return _&&v&&v.height>0||E&&v&&l(v)?(r===null&&(r=new Pi(e)),p=_?r.fromEquirectangular(d):r.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function s(d,h){return h===li?d.mapping=Br:h===ci&&(d.mapping=lr),d}function l(d){let h=0,_=6;for(let E=0;E<_;E++)d[E]!==void 0&&h++;return h===_}function c(d){let h=d.target;h.removeEventListener("dispose",c);let _=n.get(h);_!==void 0&&(n.delete(h),_.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let _=t.get(h);_!==void 0&&(t.delete(h),_.dispose())}function f(){n=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:f}}function $_(e){let n={};function t(r){if(n[r]!==void 0)return n[r];let o=e.getExtension(r);return n[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let o=t(r);return o===null&&pu("WebGLRenderer: "+r+" extension not supported."),o}}}function K_(e,n,t,r){let o={},i=new WeakMap;function a(f){let d=f.target;d.index!==null&&n.remove(d.index);for(let _ in d.attributes)n.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete o[d.id];let h=i.get(d);h&&(n.remove(h),i.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(f,d){return o[d.id]===!0||(d.addEventListener("dispose",a),o[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let h in d)n.update(d[h],e.ARRAY_BUFFER)}function c(f){let d=[],h=f.index,_=f.attributes.position,E=0;if(_===void 0)return;if(h!==null){let v=h.array;E=h.version;for(let S=0,g=v.length;S<g;S+=3){let M=v[S+0],b=v[S+1],w=v[S+2];d.push(M,b,b,w,w,M)}}else{let v=_.array;E=_.version;for(let S=0,g=v.length/3-1;S<g;S+=3){let M=S+0,b=S+1,w=S+2;d.push(M,b,b,w,w,M)}}let p=new(_.count>=65535?Tu:Mu)(d,1);p.version=E;let m=i.get(f);m&&n.remove(m),i.set(f,p)}function u(f){let d=i.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return i.get(f)}return{get:s,update:l,getWireframeAttribute:u}}function Y_(e,n,t){let r;function o(f){r=f}let i,a;function s(f){i=f.type,a=f.bytesPerElement}function l(f,d){e.drawElements(r,d,i,f*a),t.update(d,r,1)}function c(f,d,h){h!==0&&(e.drawElementsInstanced(r,d,i,f*a,h),t.update(d,r,h))}function u(f,d,h){if(h===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,i,f,0,h);let E=0;for(let p=0;p<h;p++)E+=d[p];t.update(E,r,1)}this.setMode=o,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function q_(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(i,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(i/3);break;case e.LINES:t.lines+=s*(i/2);break;case e.LINE_STRIP:t.lines+=s*(i-1);break;case e.LINE_LOOP:t.lines+=s*i;break;case e.POINTS:t.points+=s*i;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:r}}function Z_(e,n,t){let r=new WeakMap,o=new Pt;function i(a,s,l){let c=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,f=u!==void 0?u.length:0,d=r.get(s);if(d===void 0||d.count!==f){let A=function(){w.dispose(),r.delete(s),s.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let h=s.morphAttributes.position!==void 0,_=s.morphAttributes.normal!==void 0,E=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],v=s.morphAttributes.color||[],S=0;h===!0&&(S=1),_===!0&&(S=2),E===!0&&(S=3);let g=s.attributes.position.count*S,M=1;g>n.maxTextureSize&&(M=Math.ceil(g/n.maxTextureSize),g=n.maxTextureSize);let b=new Float32Array(g*M*4*f),w=new zr(b,g,M,f);w.type=Dn,w.needsUpdate=!0;let x=S*4;for(let y=0;y<f;y++){let P=p[y],D=m[y],U=v[y],L=g*M*4*y;for(let I=0;I<P.count;I++){let B=I*x;h===!0&&(o.fromBufferAttribute(P,I),b[L+B+0]=o.x,b[L+B+1]=o.y,b[L+B+2]=o.z,b[L+B+3]=0),_===!0&&(o.fromBufferAttribute(D,I),b[L+B+4]=o.x,b[L+B+5]=o.y,b[L+B+6]=o.z,b[L+B+7]=0),E===!0&&(o.fromBufferAttribute(U,I),b[L+B+8]=o.x,b[L+B+9]=o.y,b[L+B+10]=o.z,b[L+B+11]=U.itemSize===4?o.w:1)}}d={count:f,texture:w,size:new Qe(g,M)},r.set(s,d),s.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let h=0;for(let E=0;E<c.length;E++)h+=c[E];let _=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:i}}function j_(e,n,t,r,o){let i=new WeakMap;function a(c){let u=o.render.frame,f=c.geometry,d=n.get(c,f);if(i.get(d)!==u&&(n.update(d),i.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==u&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),i.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==u&&(h.update(),i.set(h,u))}return d}function s(){i=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),r.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:s}}var Q_={[Ha]:"LINEAR_TONE_MAPPING",[Ba]:"REINHARD_TONE_MAPPING",[Ga]:"CINEON_TONE_MAPPING",[ka]:"ACES_FILMIC_TONE_MAPPING",[Va]:"AGX_TONE_MAPPING",[Wa]:"NEUTRAL_TONE_MAPPING",[za]:"CUSTOM_TONE_MAPPING"};function J_(e,n,t,r,o,i){let a=new en(n,t,{type:e,depthBuffer:o,stencilBuffer:i,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=new St;c.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new jt([0,2,0,0,2,0],2));let u=new yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yt(c,u),d=new Vs(-1,1,1,-1,0,1),h=null,_=null,E=!1,p,m=null,v=[],S=!1;this.setSize=function(g,M){a.setSize(g,M),s!==null&&s.setSize(g,M),l!==null&&l.setSize(g,M);for(let b=0;b<v.length;b++){let w=v[b];w.setSize&&w.setSize(g,M)}},this.setEffects=function(g){v=g,S=v.length>0&&v[0].isRenderPass===!0;let M=a.width,b=a.height;v.length>0&&s===null&&(s=new en(M,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new en(M,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<v.length;w++){let x=v[w];x.setSize&&x.setSize(M,b)}},this.begin=function(g,M){if(E||g.toneMapping===fn&&v.length===0)return!1;if(m=M,M!==null){let b=M.width,w=M.height;(a.width!==b||a.height!==w)&&this.setSize(b,w)}return S===!1&&g.setRenderTarget(a),p=g.toneMapping,g.toneMapping=fn,!0},this.hasRenderPass=function(){return S},this.end=function(g,M){g.toneMapping=p,E=!0;let b=a,w=s;for(let x=0;x<v.length;x++){let A=v[x];A.enabled!==!1&&(A.render(g,w,b,M),A.needsSwap!==!1&&(b=w,w=w===s?l:s))}if(h!==g.outputColorSpace||_!==g.toneMapping){h=g.outputColorSpace,_=g.toneMapping,u.defines={},dt.getTransfer(h)===rt&&(u.defines.SRGB_TRANSFER="");let x=Q_[_];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,g.setRenderTarget(m),g.render(f,d),m=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){a.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var ud=new xu,tl=new bo(1,1),dd=new zr,hd=new Su,pd=new Hs,Xu=[],$u=[],Ku=new Float32Array(16),Yu=new Float32Array(9),qu=new Float32Array(4);function Kr(e,n,t){let r=e[0];if(r<=0||r>0)return e;let o=n*t,i=Xu[o];if(i===void 0&&(i=new Float32Array(o),Xu[o]=i),n!==0){r.toArray(i,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(i,s)}return i}function Tt(e,n){if(e.length!==n.length)return!1;for(let t=0,r=e.length;t<r;t++)if(e[t]!==n[t])return!1;return!0}function bt(e,n){for(let t=0,r=n.length;t<r;t++)e[t]=n[t]}function Ii(e,n){let t=$u[n];t===void 0&&(t=new Int32Array(n),$u[n]=t);for(let r=0;r!==n;++r)t[r]=e.allocateTextureUnit();return t}function ev(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function tv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2fv(this.addr,n),bt(t,n)}}function nv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Tt(t,n))return;e.uniform3fv(this.addr,n),bt(t,n)}}function rv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4fv(this.addr,n),bt(t,n)}}function ov(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(Tt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),bt(t,n)}else{if(Tt(t,r))return;qu.set(r),e.uniformMatrix2fv(this.addr,!1,qu),bt(t,r)}}function iv(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(Tt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),bt(t,n)}else{if(Tt(t,r))return;Yu.set(r),e.uniformMatrix3fv(this.addr,!1,Yu),bt(t,r)}}function av(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(Tt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),bt(t,n)}else{if(Tt(t,r))return;Ku.set(r),e.uniformMatrix4fv(this.addr,!1,Ku),bt(t,r)}}function sv(e,n){let t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function lv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2iv(this.addr,n),bt(t,n)}}function cv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Tt(t,n))return;e.uniform3iv(this.addr,n),bt(t,n)}}function fv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4iv(this.addr,n),bt(t,n)}}function uv(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function dv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Tt(t,n))return;e.uniform2uiv(this.addr,n),bt(t,n)}}function hv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Tt(t,n))return;e.uniform3uiv(this.addr,n),bt(t,n)}}function pv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Tt(t,n))return;e.uniform4uiv(this.addr,n),bt(t,n)}}function mv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o);let i;this.type===e.SAMPLER_2D_SHADOW?(tl.compareFunction=t.isReversedDepthBuffer()?Si:xi,i=tl):i=ud,t.setTexture2D(n||i,o)}function gv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(n||hd,o)}function _v(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(n||pd,o)}function vv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(n||dd,o)}function xv(e){switch(e){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return rv;case 35674:return ov;case 35675:return iv;case 35676:return av;case 5124:case 35670:return sv;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return fv;case 5125:return uv;case 36294:return dv;case 36295:return hv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return vv}}function Sv(e,n){e.uniform1fv(this.addr,n)}function Ev(e,n){let t=Kr(n,this.size,2);e.uniform2fv(this.addr,t)}function Mv(e,n){let t=Kr(n,this.size,3);e.uniform3fv(this.addr,t)}function Tv(e,n){let t=Kr(n,this.size,4);e.uniform4fv(this.addr,t)}function bv(e,n){let t=Kr(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function wv(e,n){let t=Kr(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Av(e,n){let t=Kr(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Rv(e,n){e.uniform1iv(this.addr,n)}function yv(e,n){e.uniform2iv(this.addr,n)}function Cv(e,n){e.uniform3iv(this.addr,n)}function Pv(e,n){e.uniform4iv(this.addr,n)}function Lv(e,n){e.uniform1uiv(this.addr,n)}function Dv(e,n){e.uniform2uiv(this.addr,n)}function Iv(e,n){e.uniform3uiv(this.addr,n)}function Uv(e,n){e.uniform4uiv(this.addr,n)}function Nv(e,n,t){let r=this.cache,o=n.length,i=Ii(t,o);Tt(r,i)||(e.uniform1iv(this.addr,i),bt(r,i));let a;this.type===e.SAMPLER_2D_SHADOW?a=tl:a=ud;for(let s=0;s!==o;++s)t.setTexture2D(n[s]||a,i[s])}function Fv(e,n,t){let r=this.cache,o=n.length,i=Ii(t,o);Tt(r,i)||(e.uniform1iv(this.addr,i),bt(r,i));for(let a=0;a!==o;++a)t.setTexture3D(n[a]||hd,i[a])}function Ov(e,n,t){let r=this.cache,o=n.length,i=Ii(t,o);Tt(r,i)||(e.uniform1iv(this.addr,i),bt(r,i));for(let a=0;a!==o;++a)t.setTextureCube(n[a]||pd,i[a])}function Hv(e,n,t){let r=this.cache,o=n.length,i=Ii(t,o);Tt(r,i)||(e.uniform1iv(this.addr,i),bt(r,i));for(let a=0;a!==o;++a)t.setTexture2DArray(n[a]||dd,i[a])}function Bv(e){switch(e){case 5126:return Sv;case 35664:return Ev;case 35665:return Mv;case 35666:return Tv;case 35674:return bv;case 35675:return wv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return yv;case 35668:case 35672:return Cv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Iv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Hv}}var nl=class{constructor(n,t,r){this.id=n,this.addr=r,this.cache=[],this.type=t.type,this.setValue=xv(t.type)}},rl=class{constructor(n,t,r){this.id=n,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}},ol=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,r){let o=this.seq;for(let i=0,a=o.length;i!==a;++i){let s=o[i];s.setValue(n,t[s.id],r)}}},Js=/(\w+)(\])?(\[|\.)?/g;function Zu(e,n){e.seq.push(n),e.map[n.id]=n}function Gv(e,n,t){let r=e.name,o=r.length;for(Js.lastIndex=0;;){let i=Js.exec(r),a=Js.lastIndex,s=i[1],l=i[2]==="]",c=i[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===o){Zu(t,c===void 0?new nl(s,e,n):new rl(s,e,n));break}else{let f=t.map[s];f===void 0&&(f=new ol(s),Zu(t,f)),t=f}}}var $r=class{constructor(n,t){this.seq=[],this.map={};let r=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){let s=n.getActiveUniform(t,a),l=n.getUniformLocation(t,s.name);Gv(s,l,this)}let o=[],i=[];for(let a of this.seq)a.type===n.SAMPLER_2D_SHADOW||a.type===n.SAMPLER_CUBE_SHADOW||a.type===n.SAMPLER_2D_ARRAY_SHADOW?o.push(a):i.push(a);o.length>0&&(this.seq=o.concat(i))}setValue(n,t,r,o){let i=this.map[t];i!==void 0&&i.setValue(n,r,o)}setOptional(n,t,r){let o=t[r];o!==void 0&&this.setValue(n,r,o)}static upload(n,t,r,o){for(let i=0,a=t.length;i!==a;++i){let s=t[i],l=r[s.id];l.needsUpdate!==!1&&s.setValue(n,l.value,o)}}static seqWithValue(n,t){let r=[];for(let o=0,i=n.length;o!==i;++o){let a=n[o];a.id in t&&r.push(a)}return r}};function ju(e,n,t){let r=e.createShader(n);return e.shaderSource(r,t),e.compileShader(r),r}var kv=37297,zv=0;function Vv(e,n){let t=e.split(`
`),r=[],o=Math.max(n-6,0),i=Math.min(n+6,t.length);for(let a=o;a<i;a++){let s=a+1;r.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return r.join(`
`)}var Qu=new Ge;function Wv(e){dt._getMatrix(Qu,dt.workingColorSpace,e);let n=`mat3( ${Qu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(e)){case Cs:return[n,"LinearTransferOETF"];case rt:return[n,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Ju(e,n,t){let r=e.getShaderParameter(n,e.COMPILE_STATUS),i=(e.getShaderInfoLog(n)||"").trim();if(r&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+Vv(e.getShaderSource(n),s)}else return i}function Xv(e,n){let t=Wv(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var $v={[Ha]:"Linear",[Ba]:"Reinhard",[Ga]:"Cineon",[ka]:"ACESFilmic",[Va]:"AgX",[Wa]:"Neutral",[za]:"Custom"};function Kv(e,n){let t=$v[n];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ci=new te;function Yv(){dt.getLuminanceCoefficients(Ci);let e=Ci.x.toFixed(4),n=Ci.y.toFixed(4),t=Ci.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Zv(e){let n=[];for(let t in e){let r=e[t];r!==!1&&n.push("#define "+t+" "+r)}return n.join(`
`)}function jv(e,n){let t={},r=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let i=e.getActiveAttrib(n,o),a=i.name,s=1;i.type===e.FLOAT_MAT2&&(s=2),i.type===e.FLOAT_MAT3&&(s=3),i.type===e.FLOAT_MAT4&&(s=4),t[a]={type:i.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function Po(e){return e!==""}function ed(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function td(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(e){return e.replace(Qv,ex)}var Jv=new Map;function ex(e,n){let t=Le[n];if(t===void 0){let r=Jv.get(n);if(r!==void 0)t=Le[r],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">")}return il(t)}var tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(e){return e.replace(tx,nx)}function nx(e,n,t,r){let o="";for(let i=parseInt(n);i<parseInt(t);i++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return o}function rd(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}var rx={[vo]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function ox(e){return rx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ix={[Br]:"ENVMAP_TYPE_CUBE",[lr]:"ENVMAP_TYPE_CUBE",[So]:"ENVMAP_TYPE_CUBE_UV"};function ax(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":ix[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var sx={[lr]:"ENVMAP_MODE_REFRACTION"};function lx(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cx={[Yf]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function fx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":cx[e.combine]||"ENVMAP_BLENDING_NONE"}function ux(e){let n=e.envMapCubeUVHeight;if(n===null)return null;let t=Math.log2(n)-2,r=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function dx(e,n,t,r){let o=e.getContext(),i=t.defines,a=t.vertexShader,s=t.fragmentShader,l=ox(t),c=ax(t),u=lx(t),f=fx(t),d=ux(t),h=qv(t),_=Zv(i),E=o.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Po).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Po).join(`
`),m.length>0&&(m+=`
`)):(p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fn?"#define TONE_MAPPING":"",t.toneMapping!==fn?Le.tonemapping_pars_fragment:"",t.toneMapping!==fn?Kv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),Yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),a=il(a),a=ed(a,t),a=td(a,t),s=il(s),s=ed(s,t),s=td(s,t),a=nd(a),s=nd(s),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Ls?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ls?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=v+p+a,g=v+m+s,M=ju(o,o.VERTEX_SHADER,S),b=ju(o,o.FRAGMENT_SHADER,g);o.attachShader(E,M),o.attachShader(E,b),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function w(P){if(e.debug.checkShaderErrors){let D=o.getProgramInfoLog(E)||"",U=o.getShaderInfoLog(M)||"",L=o.getShaderInfoLog(b)||"",I=D.trim(),B=U.trim(),F=L.trim(),W=!0,X=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,E,M,b);else{let K=Ju(o,M,"vertex"),Q=Ju(o,b,"fragment");st("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+K+`
`+Q)}else I!==""?Ze("WebGLProgram: Program Info Log:",I):(B===""||F==="")&&(X=!1);X&&(P.diagnostics={runnable:W,programLog:I,vertexShader:{log:B,prefix:p},fragmentShader:{log:F,prefix:m}})}o.deleteShader(M),o.deleteShader(b),x=new $r(o,E),A=jv(o,E)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=o.getProgramParameter(E,kv)),y},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zv++,this.cacheKey=n,this.usedTimes=1,this.program=E,this.vertexShader=M,this.fragmentShader=b,this}var hx=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,r){let o=this._getShaderCacheForMaterial(n);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,r=t.get(n);return r===void 0&&(r=new Set,t.set(n,r)),r}_getShaderStage(n){let t=this.shaderCache,r=t.get(n);return r===void 0&&(r=new sl(n),t.set(n,r)),r}},sl=class{constructor(n){this.id=hx++,this.code=n,this.usedTimes=0}};function px(e){return e===ur||e===_i||e===vi}function mx(e,n,t,r,o,i){let a=new Eu,s=new al,l=new Set,c=[],u=new Map,f=r.logarithmicDepthBuffer,d=r.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function E(x,A,y,P,D,U){let L=P.fog,I=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=n.get(x.envMap||B,F),X=W&&W.mapping===So?W.image.height:null,K=h[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ve=Q!==void 0?Q.length:0,he=0;I.morphAttributes.position!==void 0&&(he=1),I.morphAttributes.normal!==void 0&&(he=2),I.morphAttributes.color!==void 0&&(he=3);let He,We,$e,q;if(K){let it=nn[K];He=it.vertexShader,We=it.fragmentShader}else{He=x.vertexShader,We=x.fragmentShader;let it=s.getVertexShaderStage(x),Ye=s.getFragmentShaderStage(x);s.update(x,it,Ye),$e=it.id,q=Ye.id}let ee=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),Re=D.isInstancedMesh===!0,_e=D.isBatchedMesh===!0,Ve=!!x.map,Mt=!!x.matcap,Fe=!!W,Ke=!!x.aoMap,ot=!!x.lightMap,Be=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,Rt=!!x.displacementMap,Ht=!!x.emissiveMap,pt=!!x.metalnessMap,_t=!!x.roughnessMap,H=x.anisotropy>0,It=x.clearcoat>0,je=x.dispersion>0,C=x.retroreflectivity>0,T=x.iridescence>0,G=x.sheen>0,V=x.transmission>0,Y=H&&!!x.anisotropyMap,re=It&&!!x.clearcoatMap,oe=It&&!!x.clearcoatNormalMap,Z=It&&!!x.clearcoatRoughnessMap,J=T&&!!x.iridescenceMap,ie=T&&!!x.iridescenceThicknessMap,be=G&&!!x.sheenColorMap,fe=G&&!!x.sheenRoughnessMap,ae=!!x.specularMap,we=!!x.specularColorMap,ye=!!x.specularIntensityMap,De=V&&!!x.transmissionMap,O=V&&!!x.thicknessMap,se=!!x.gradientMap,j=!!x.alphaMap,le=x.alphaTest>0,pe=!!x.alphaHash,ne=!!x.extensions,Ae=fn;x.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let Me={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:He,fragmentShader:We,defines:x.defines,customVertexShaderID:$e,customFragmentShaderID:q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:_e,batchingColor:_e&&D._colorsTexture!==null,instancing:Re,instancingColor:Re&&D.instanceColor!==null,instancingMorph:Re&&D.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:Mt,envMap:Fe,envMapMode:Fe&&W.mapping,envMapCubeUVHeight:X,aoMap:Ke,lightMap:ot,bumpMap:Be,normalMap:ut,displacementMap:Rt,emissiveMap:Ht,normalMapObjectSpace:ut&&x.normalMapType===iu,normalMapTangentSpace:ut&&x.normalMapType===Rs,packedNormalMap:ut&&x.normalMapType===Rs&&px(x.normalMap.format),metalnessMap:pt,roughnessMap:_t,anisotropy:H,anisotropyMap:Y,clearcoat:It,clearcoatMap:re,clearcoatNormalMap:oe,clearcoatRoughnessMap:Z,dispersion:je,retroreflection:C,iridescence:T,iridescenceMap:J,iridescenceThicknessMap:ie,sheen:G,sheenColorMap:be,sheenRoughnessMap:fe,specularMap:ae,specularColorMap:we,specularIntensityMap:ye,transmission:V,transmissionMap:De,thicknessMap:O,gradientMap:se,opaque:x.transparent===!1&&x.blending===xo&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:le,alphaHash:pe,combine:x.combine,mapUv:Ve&&_(x.map.channel),aoMapUv:Ke&&_(x.aoMap.channel),lightMapUv:ot&&_(x.lightMap.channel),bumpMapUv:Be&&_(x.bumpMap.channel),normalMapUv:ut&&_(x.normalMap.channel),displacementMapUv:Rt&&_(x.displacementMap.channel),emissiveMapUv:Ht&&_(x.emissiveMap.channel),metalnessMapUv:pt&&_(x.metalnessMap.channel),roughnessMapUv:_t&&_(x.roughnessMap.channel),anisotropyMapUv:Y&&_(x.anisotropyMap.channel),clearcoatMapUv:re&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(x.sheenRoughnessMap.channel),specularMapUv:ae&&_(x.specularMap.channel),specularColorMapUv:we&&_(x.specularColorMap.channel),specularIntensityMapUv:ye&&_(x.specularIntensityMap.channel),transmissionMapUv:De&&_(x.transmissionMap.channel),thicknessMapUv:O&&_(x.thicknessMap.channel),alphaMapUv:j&&_(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ut||H),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ve||j),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ee,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:he,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===rt,decodeVideoTextureEmissive:Ht&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$t,flipSided:x.side===Gt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let y in x.defines)A.push(y),A.push(x.defines[y]);return x.isRawShaderMaterial===!1&&(m(A,x),v(A,x),A.push(e.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function v(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let A=h[x.type],y;if(A){let P=nn[A];y=Ru.clone(P.uniforms)}else y=x.uniforms;return y}function g(x,A){let y=u.get(A);return y!==void 0?++y.usedTimes:(y=new dx(e,A,x,o),c.push(y),u.set(A,y)),y}function M(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){s.remove(x)}function w(){s.dispose()}return{getParameters:E,getProgramCacheKey:p,getUniforms:S,acquireProgram:g,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function gx(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function r(a){e.delete(a)}function o(a,s,l){e.get(a)[s]=l}function i(){e=new WeakMap}return{has:n,get:t,remove:r,update:o,dispose:i}}function _x(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function od(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function id(){let e=[],n=0,t=[],r=[],o=[];function i(){n=0,t.length=0,r.length=0,o.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function s(d,h,_,E,p,m){let v=e[n];return v===void 0?(v={id:d.id,object:d,geometry:h,material:_,materialVariant:a(d),groupOrder:E,renderOrder:d.renderOrder,z:p,group:m},e[n]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=_,v.materialVariant=a(d),v.groupOrder=E,v.renderOrder=d.renderOrder,v.z=p,v.group=m),n++,v}function l(d,h,_,E,p,m,v){v.reversedDepth===!0&&(p=-p);let S=s(d,h,_,E,p,m);_.transmission>0?r.push(S):_.transparent===!0?o.push(S):t.push(S)}function c(d,h,_,E,p,m){let v=s(d,h,_,E,p,m);_.transmission>0?r.unshift(v):_.transparent===!0?o.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||_x),r.length>1&&r.sort(h||od),o.length>1&&o.sort(h||od)}function f(){for(let d=n,h=e.length;d<h;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:r,transparent:o,init:i,push:l,unshift:c,finish:f,sort:u}}function vx(){let e=new WeakMap;function n(r,o){let i=e.get(r),a;return i===void 0?(a=new id,e.set(r,[a])):o>=i.length?(a=new id,i.push(a)):a=i[o],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function xx(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new te,color:new Ce};break;case"SpotLight":t={position:new te,direction:new te,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new te,halfWidth:new te,halfHeight:new te};break}return e[n.id]=t,t}}}function Sx(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var Ex=0;function Mx(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Tx(e){let n=new xx,t=Sx(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new te);let o=new te,i=new Zt,a=new Zt;function s(c){let u=0,f=0,d=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let h=0,_=0,E=0,p=0,m=0,v=0,S=0,g=0,M=0,b=0,w=0,x=0,A=0,y=0;c.sort(Mx);for(let D=0,U=c.length;D<U;D++){let L=c[D],I=L.color,B=L.intensity,F=L.distance,W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ur?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=I.r*B,f+=I.g*B,d+=I.b*B;else if(L.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(L.sh.coefficients[X],B);y++}else if(L.isSunLight){let X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,Q=t.get(L);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),r.sunShadow[_]=Q,r.sunShadowMap[_]=W;let ve=K.getViewportCount();for(let he=0;he<ve;he++)r.sunShadowMatrix[E+he]=K.getMatrix(he),r.sunShadowCascade[E+he]=K._cascadeData[he];E+=ve,_++}r.sun[h]=X,h++}else if(L.isDirectionalLight){let X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,Q=t.get(L);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,r.directionalShadow[p]=Q,r.directionalShadowMap[p]=W,r.directionalShadowMatrix[p]=L.shadow.matrix,M++}r.directional[p]=X,p++}else if(L.isSpotLight){let X=n.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(I).multiplyScalar(B),X.distance=F,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,r.spot[v]=X;let K=L.shadow;if(L.map&&(r.spotLightMap[x]=L.map,x++,K.updateMatrices(L),L.castShadow&&A++),r.spotLightMatrix[v]=K.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,r.spotShadow[v]=Q,r.spotShadowMap[v]=W,w++}v++}else if(L.isRectAreaLight){let X=n.get(L);X.color.copy(I).multiplyScalar(B),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),r.rectArea[S]=X,S++}else if(L.isPointLight){let X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let K=L.shadow,Q=t.get(L);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,r.pointShadow[m]=Q,r.pointShadowMap[m]=W,r.pointShadowMatrix[m]=L.shadow.matrix,b++}r.point[m]=X,m++}else if(L.isHemisphereLight){let X=n.get(L);X.skyColor.copy(L.color).multiplyScalar(B),X.groundColor.copy(L.groundColor).multiplyScalar(B),r.hemi[g]=X,g++}}S>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=f,r.ambient[2]=d;let P=r.hash;(P.sunLength!==h||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==g||P.numSunShadows!==_||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==w||P.numSpotMaps!==x||P.numLightProbes!==y)&&(r.sun.length=h,r.directional.length=p,r.spot.length=v,r.rectArea.length=S,r.point.length=m,r.hemi.length=g,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=E,r.sunShadowCascade.length=E,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.directionalShadowMatrix.length=M,r.pointShadow.length=b,r.pointShadowMap.length=b,r.pointShadowMatrix.length=b,r.spotShadow.length=w,r.spotShadowMap.length=w,r.spotLightMatrix.length=w+x-A,r.spotLightMap.length=x,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=y,P.sunLength=h,P.directionalLength=p,P.pointLength=m,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=g,P.numSunShadows=_,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=w,P.numSpotMaps=x,P.numLightProbes=y,r.version=Ex++)}function l(c,u){let f=0,d=0,h=0,_=0,E=0,p=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let g=c[v];if(g.isSunLight){let M=r.sun[f];M.direction.setFromMatrixPosition(g.matrixWorld),M.direction.transformDirection(m),f++}else if(g.isDirectionalLight){let M=r.directional[d];M.direction.setFromMatrixPosition(g.matrixWorld),o.setFromMatrixPosition(g.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),d++}else if(g.isSpotLight){let M=r.spot[_];M.position.setFromMatrixPosition(g.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(g.matrixWorld),o.setFromMatrixPosition(g.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),_++}else if(g.isRectAreaLight){let M=r.rectArea[E];M.position.setFromMatrixPosition(g.matrixWorld),M.position.applyMatrix4(m),a.identity(),i.copy(g.matrixWorld),i.premultiply(m),a.extractRotation(i),M.halfWidth.set(g.width*.5,0,0),M.halfHeight.set(0,g.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),E++}else if(g.isPointLight){let M=r.point[h];M.position.setFromMatrixPosition(g.matrixWorld),M.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let M=r.hemi[p];M.direction.setFromMatrixPosition(g.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:s,setupView:l,state:r}}function ad(e){let n=new Tx(e),t=[],r=[],o=[];function i(d){f.camera=d,t.length=0,r.length=0,o.length=0}function a(d){t.push(d)}function s(d){r.push(d)}function l(d){o.push(d)}function c(){n.setup(t)}function u(d){n.setupView(t,d)}let f={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:s,pushLightProbeGrid:l}}function bx(e){let n=new WeakMap;function t(o,i=0){let a=n.get(o),s;return a===void 0?(s=new ad(e),n.set(o,[s])):i>=a.length?(s=new ad(e),a.push(s)):s=a[i],s}function r(){n=new WeakMap}return{get:t,dispose:r}}var wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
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
}`,Rx=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],yx=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],sd=new Zt,Co=new te,el=new te;function Cx(e,n,t){let r=new Os,o=new Qe,i=new Qe,a=new Pt,s=new Ai,l=new Cu,c={},u=t.maxTextureSize,f={[Or]:Gt,[Gt]:Or,[$t]:$t},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:wx,fragmentShader:Ax}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let _=new St;_.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new yt(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let m=this.type;this.render=function(b,w,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Sf&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vo);let A=e.getRenderTarget(),y=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),D=e.state;D.setBlending(En),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==this.type;U&&w.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(I=>I.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,I=b.length;L<I;L++){let B=b[L],F=B.shadow;if(F===void 0){Ze("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);let W=F.getFrameExtents();o.multiply(W),i.copy(F.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(i.x=Math.floor(u/W.x),o.x=i.x*W.x,F.mapSize.x=i.x),o.y>u&&(i.y=Math.floor(u/W.y),o.y=i.y*W.y,F.mapSize.y=i.y));let X=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||U===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Fr){if(B.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new en(o.x,o.y,{format:ur,type:Mn,minFilter:xt,magFilter:xt,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new bo(o.x,o.y,Dn),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=cr,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Vn,F.map.depthTexture.magFilter=Vn}else B.isPointLight?(F.map=new Li(o.x),F.map.depthTexture=new Au(o.x,Wn)):(F.map=new en(o.x,o.y),F.map.depthTexture=new bo(o.x,o.y,Wn)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=cr,this.type===vo?(F.map.depthTexture.compareFunction=X?Si:xi,F.map.depthTexture.minFilter=xt,F.map.depthTexture.magFilter=xt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Vn,F.map.depthTexture.magFilter=Vn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==o.x||F.map.height!==o.y)&&F.map.setSize(o.x,o.y);let K=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,x);for(let Q=0;Q<K;Q++){let ve=F.getCamera(Q);if(B.isPointLight){let he=F.camera,He=F.matrix,We=B.distance||he.far;We!==he.far&&(he.far=We,he.updateProjectionMatrix()),Co.setFromMatrixPosition(B.matrixWorld),he.position.copy(Co),el.copy(he.position),el.add(Rx[Q]),he.up.copy(yx[Q]),he.lookAt(el),he.updateMatrixWorld(),He.makeTranslation(-Co.x,-Co.y,-Co.z),sd.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),F._frustum.setFromProjectionMatrix(sd,he.coordinateSystem,he.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,Q),e.clear();else{Q===0&&(e.setRenderTarget(F.map),e.clear());let he=F.getViewport(Q);a.set(i.x*he.x,i.y*he.y,i.x*he.z,i.y*he.w),D.viewport(a)}r=F.getFrustum(Q),g(w,x,ve,B,this.type)}F.isPointLightShadow!==!0&&this.type===Fr&&v(F,x),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(A,y,P)};function v(b,w){let x=n.update(E);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new en(o.x,o.y,{format:ur,type:Mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(w,null,x,d,E,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(w,null,x,h,E,null)}function S(b,w,x,A){let y=null,P=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)y=P;else if(y=x.isPointLight===!0?l:s,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let D=y.uuid,U=w.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let I=L[U];I===void 0&&(I=y.clone(),L[U]=I,w.addEventListener("dispose",M)),y=I}if(y.visible=w.visible,y.wireframe=w.wireframe,A===Fr?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:f[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,x.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=e.properties.get(y);D.light=x}return y}function g(b,w,x,A,y){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Fr)&&(!b.frustumCulled||b.intersectsFrustum(r))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let U=n.update(b),L=b.material;if(Array.isArray(L)){let I=U.groups;for(let B=0,F=I.length;B<F;B++){let W=I[B],X=L[W.materialIndex];if(X&&X.visible){let K=S(b,X,A,y);b.onBeforeShadow(e,b,w,x,U,K,W),e.renderBufferDirect(x,null,U,K,b,W),b.onAfterShadow(e,b,w,x,U,K,W)}}}else if(L.visible){let I=S(b,L,A,y);b.onBeforeShadow(e,b,w,x,U,I,null),e.renderBufferDirect(x,null,U,I,b,null),b.onAfterShadow(e,b,w,x,U,I,null)}}let D=b.children;for(let U=0,L=D.length;U<L;U++)g(D[U],w,x,A,y)}function M(b){b.target.removeEventListener("dispose",M);for(let x in c){let A=c[x],y=b.target.uuid;y in A&&(A[y].dispose(),delete A[y])}}}function Px(e,n){function t(){let O=!1,se=new Pt,j=null,le=new Pt(0,0,0,0);return{setMask:function(pe){j!==pe&&!O&&(e.colorMask(pe,pe,pe,pe),j=pe)},setLocked:function(pe){O=pe},setClear:function(pe,ne,Ae,Me,it){it===!0&&(pe*=Me,ne*=Me,Ae*=Me),se.set(pe,ne,Ae,Me),le.equals(se)===!1&&(e.clearColor(pe,ne,Ae,Me),le.copy(se))},reset:function(){O=!1,j=null,le.set(-1,0,0,0)}}}function r(){let O=!1,se=!1,j=null,le=null,pe=null;return{setReversed:function(ne){if(se!==ne){let Ae=n.get("EXT_clip_control");ne?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=ne;let Me=pe;pe=null,this.setClear(Me)}},getReversed:function(){return se},setTest:function(ne){ne?ee(e.DEPTH_TEST):Ee(e.DEPTH_TEST)},setMask:function(ne){j!==ne&&!O&&(e.depthMask(ne),j=ne)},setFunc:function(ne){if(se&&(ne=gu[ne]),le!==ne){switch(ne){case kf:e.depthFunc(e.NEVER);break;case zf:e.depthFunc(e.ALWAYS);break;case Vf:e.depthFunc(e.LESS);break;case Oa:e.depthFunc(e.LEQUAL);break;case Wf:e.depthFunc(e.EQUAL);break;case Xf:e.depthFunc(e.GEQUAL);break;case $f:e.depthFunc(e.GREATER);break;case Kf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=ne}},setLocked:function(ne){O=ne},setClear:function(ne){pe!==ne&&(pe=ne,se&&(ne=1-ne),e.clearDepth(ne))},reset:function(){O=!1,j=null,le=null,pe=null,se=!1}}}function o(){let O=!1,se=null,j=null,le=null,pe=null,ne=null,Ae=null,Me=null,it=null;return{setTest:function(Ye){O||(Ye?ee(e.STENCIL_TEST):Ee(e.STENCIL_TEST))},setMask:function(Ye){se!==Ye&&!O&&(e.stencilMask(Ye),se=Ye)},setFunc:function(Ye,cn,xn){(j!==Ye||le!==cn||pe!==xn)&&(e.stencilFunc(Ye,cn,xn),j=Ye,le=cn,pe=xn)},setOp:function(Ye,cn,xn){(ne!==Ye||Ae!==cn||Me!==xn)&&(e.stencilOp(Ye,cn,xn),ne=Ye,Ae=cn,Me=xn)},setLocked:function(Ye){O=Ye},setClear:function(Ye){it!==Ye&&(e.clearStencil(Ye),it=Ye)},reset:function(){O=!1,se=null,j=null,le=null,pe=null,ne=null,Ae=null,Me=null,it=null}}}let i=new t,a=new r,s=new o,l=new WeakMap,c=new WeakMap,u={},f={},d={},h=new WeakMap,_=[],E=null,p=!1,m=null,v=null,S=null,g=null,M=null,b=null,w=null,x=new Ce(0,0,0),A=0,y=!1,P=null,D=null,U=null,L=null,I=null,B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=W>=2);let K=null,Q={},ve=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),He=new Pt().fromArray(ve),We=new Pt().fromArray(he);function $e(O,se,j,le){let pe=new Uint8Array(4),ne=e.createTexture();e.bindTexture(O,ne),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<j;Ae++)O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,pe):e.texImage2D(se+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return ne}let q={};q[e.TEXTURE_2D]=$e(e.TEXTURE_2D,e.TEXTURE_2D,1),q[e.TEXTURE_CUBE_MAP]=$e(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[e.TEXTURE_2D_ARRAY]=$e(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),q[e.TEXTURE_3D]=$e(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),s.setClear(0),ee(e.DEPTH_TEST),a.setFunc(Oa),Be(!1),ut(Ia),ee(e.CULL_FACE),Ke(En);function ee(O){u[O]!==!0&&(e.enable(O),u[O]=!0)}function Ee(O){u[O]!==!1&&(e.disable(O),u[O]=!1)}function Re(O,se){return d[O]!==se?(e.bindFramebuffer(O,se),d[O]=se,O===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=se),O===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=se),!0):!1}function _e(O,se){let j=_,le=!1;if(O){j=h.get(se),j===void 0&&(j=[],h.set(se,j));let pe=O.textures;if(j.length!==pe.length||j[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Ae=pe.length;ne<Ae;ne++)j[ne]=e.COLOR_ATTACHMENT0+ne;j.length=pe.length,le=!0}}else j[0]!==e.BACK&&(j[0]=e.BACK,le=!0);le&&e.drawBuffers(j)}function Ve(O){return E!==O?(e.useProgram(O),E=O,!0):!1}let Mt={[Hr]:e.FUNC_ADD,[Mf]:e.FUNC_SUBTRACT,[Tf]:e.FUNC_REVERSE_SUBTRACT};Mt[bf]=e.MIN,Mt[wf]=e.MAX;let Fe={[Af]:e.ZERO,[Rf]:e.ONE,[yf]:e.SRC_COLOR,[Pf]:e.SRC_ALPHA,[Ff]:e.SRC_ALPHA_SATURATE,[Uf]:e.DST_COLOR,[Df]:e.DST_ALPHA,[Cf]:e.ONE_MINUS_SRC_COLOR,[Lf]:e.ONE_MINUS_SRC_ALPHA,[Nf]:e.ONE_MINUS_DST_COLOR,[If]:e.ONE_MINUS_DST_ALPHA,[Of]:e.CONSTANT_COLOR,[Hf]:e.ONE_MINUS_CONSTANT_COLOR,[Bf]:e.CONSTANT_ALPHA,[Gf]:e.ONE_MINUS_CONSTANT_ALPHA};function Ke(O,se,j,le,pe,ne,Ae,Me,it,Ye){if(O===En){p===!0&&(Ee(e.BLEND),p=!1);return}if(p===!1&&(ee(e.BLEND),p=!0),O!==Ef){if(O!==m||Ye!==y){if((v!==Hr||M!==Hr)&&(e.blendEquation(e.FUNC_ADD),v=Hr,M=Hr),Ye)switch(O){case xo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ua:e.blendFunc(e.ONE,e.ONE);break;case Na:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Fa:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:st("WebGLState: Invalid blending: ",O);break}else switch(O){case xo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ua:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Na:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fa:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",O);break}S=null,g=null,b=null,w=null,x.set(0,0,0),A=0,m=O,y=Ye}return}pe=pe||se,ne=ne||j,Ae=Ae||le,(se!==v||pe!==M)&&(e.blendEquationSeparate(Mt[se],Mt[pe]),v=se,M=pe),(j!==S||le!==g||ne!==b||Ae!==w)&&(e.blendFuncSeparate(Fe[j],Fe[le],Fe[ne],Fe[Ae]),S=j,g=le,b=ne,w=Ae),(Me.equals(x)===!1||it!==A)&&(e.blendColor(Me.r,Me.g,Me.b,it),x.copy(Me),A=it),m=O,y=!1}function ot(O,se){O.side===$t?Ee(e.CULL_FACE):ee(e.CULL_FACE);let j=O.side===Gt;se&&(j=!j),Be(j),O.blending===xo&&O.transparent===!1?Ke(En):Ke(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),i.setMask(O.colorWrite);let le=O.stencilWrite;s.setTest(le),le&&(s.setMask(O.stencilWriteMask),s.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),s.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):Ee(e.SAMPLE_ALPHA_TO_COVERAGE)}function Be(O){P!==O&&(O?e.frontFace(e.CW):e.frontFace(e.CCW),P=O)}function ut(O){O!==vf?(ee(e.CULL_FACE),O!==D&&(O===Ia?e.cullFace(e.BACK):O===xf?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ee(e.CULL_FACE),D=O}function Rt(O){O!==U&&(F&&e.lineWidth(O),U=O)}function Ht(O,se,j){O?(ee(e.POLYGON_OFFSET_FILL),(L!==se||I!==j)&&(L=se,I=j,a.getReversed()&&(se=-se),e.polygonOffset(se,j))):Ee(e.POLYGON_OFFSET_FILL)}function pt(O){O?ee(e.SCISSOR_TEST):Ee(e.SCISSOR_TEST)}function _t(O){O===void 0&&(O=e.TEXTURE0+B-1),K!==O&&(e.activeTexture(O),K=O)}function H(O,se,j){j===void 0&&(K===null?j=e.TEXTURE0+B-1:j=K);let le=Q[j];le===void 0&&(le={type:void 0,texture:void 0},Q[j]=le),(le.type!==O||le.texture!==se)&&(K!==j&&(e.activeTexture(j),K=j),e.bindTexture(O,se||q[O]),le.type=O,le.texture=se)}function It(){let O=Q[K];O!==void 0&&O.type!==void 0&&(e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function je(){try{e.compressedTexImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function C(){try{e.compressedTexImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function T(){try{e.texSubImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function G(){try{e.texSubImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function Y(){try{e.compressedTexSubImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function re(){try{e.texStorage2D(...arguments)}catch(O){st("WebGLState:",O)}}function oe(){try{e.texStorage3D(...arguments)}catch(O){st("WebGLState:",O)}}function Z(){try{e.texImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function J(){try{e.texImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function ie(O){return f[O]!==void 0?f[O]:e.getParameter(O)}function be(O,se){f[O]!==se&&(e.pixelStorei(O,se),f[O]=se)}function fe(O){He.equals(O)===!1&&(e.scissor(O.x,O.y,O.z,O.w),He.copy(O))}function ae(O){We.equals(O)===!1&&(e.viewport(O.x,O.y,O.z,O.w),We.copy(O))}function we(O,se){let j=c.get(se);j===void 0&&(j=new WeakMap,c.set(se,j));let le=j.get(O);le===void 0&&(le=e.getUniformBlockIndex(se,O.name),j.set(O,le))}function ye(O,se){let le=c.get(se).get(O);l.get(se)!==le&&(e.uniformBlockBinding(se,le,O.__bindingPointIndex),l.set(se,le))}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,Q={},d={},h=new WeakMap,_=[],E=null,p=!1,m=null,v=null,S=null,g=null,M=null,b=null,w=null,x=new Ce(0,0,0),A=0,y=!1,P=null,D=null,U=null,L=null,I=null,He.set(0,0,e.canvas.width,e.canvas.height),We.set(0,0,e.canvas.width,e.canvas.height),i.reset(),a.reset(),s.reset()}return{buffers:{color:i,depth:a,stencil:s},enable:ee,disable:Ee,bindFramebuffer:Re,drawBuffers:_e,useProgram:Ve,setBlending:Ke,setMaterial:ot,setFlipSided:Be,setCullFace:ut,setLineWidth:Rt,setPolygonOffset:Ht,setScissorTest:pt,activeTexture:_t,bindTexture:H,unbindTexture:It,compressedTexImage2D:je,compressedTexImage3D:C,texImage2D:Z,texImage3D:J,pixelStorei:be,getParameter:ie,updateUBOMapping:we,uniformBlockBinding:ye,texStorage2D:re,texStorage3D:oe,texSubImage2D:T,texSubImage3D:G,compressedTexSubImage2D:V,compressedTexSubImage3D:Y,scissor:fe,viewport:ae,reset:De}}function Lx(e,n,t,r,o,i,a){let s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,f=new Set,d,h=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(C,T){return _?new OffscreenCanvas(C,T):du("canvas")}function p(C,T,G){let V=1,Y=je(C);if((Y.width>G||Y.height>G)&&(V=G/Math.max(Y.width,Y.height)),V<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(V*Y.width),oe=Math.floor(V*Y.height);d===void 0&&(d=E(re,oe));let Z=T?E(re,oe):d;return Z.width=re,Z.height=oe,Z.getContext("2d").drawImage(C,0,0,re,oe),Ze("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+re+"x"+oe+")."),Z}else return"data"in C&&Ze("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function m(C){return C.generateMipmaps}function v(C){e.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function g(C,T,G,V,Y,re=!1){if(C!==null){if(e[C]!==void 0)return e[C];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe;V&&(oe=n.get("EXT_texture_norm16"),oe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===e.RED&&(G===e.FLOAT&&(Z=e.R32F),G===e.HALF_FLOAT&&(Z=e.R16F),G===e.UNSIGNED_BYTE&&(Z=e.R8),G===e.UNSIGNED_SHORT&&oe&&(Z=oe.R16_EXT),G===e.SHORT&&oe&&(Z=oe.R16_SNORM_EXT)),T===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.R8UI),G===e.UNSIGNED_SHORT&&(Z=e.R16UI),G===e.UNSIGNED_INT&&(Z=e.R32UI),G===e.BYTE&&(Z=e.R8I),G===e.SHORT&&(Z=e.R16I),G===e.INT&&(Z=e.R32I)),T===e.RG&&(G===e.FLOAT&&(Z=e.RG32F),G===e.HALF_FLOAT&&(Z=e.RG16F),G===e.UNSIGNED_BYTE&&(Z=e.RG8),G===e.UNSIGNED_SHORT&&oe&&(Z=oe.RG16_EXT),G===e.SHORT&&oe&&(Z=oe.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RG8UI),G===e.UNSIGNED_SHORT&&(Z=e.RG16UI),G===e.UNSIGNED_INT&&(Z=e.RG32UI),G===e.BYTE&&(Z=e.RG8I),G===e.SHORT&&(Z=e.RG16I),G===e.INT&&(Z=e.RG32I)),T===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),G===e.UNSIGNED_INT&&(Z=e.RGB32UI),G===e.BYTE&&(Z=e.RGB8I),G===e.SHORT&&(Z=e.RGB16I),G===e.INT&&(Z=e.RGB32I)),T===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),G===e.UNSIGNED_INT&&(Z=e.RGBA32UI),G===e.BYTE&&(Z=e.RGBA8I),G===e.SHORT&&(Z=e.RGBA16I),G===e.INT&&(Z=e.RGBA32I)),T===e.RGB&&(G===e.UNSIGNED_SHORT&&oe&&(Z=oe.RGB16_EXT),G===e.SHORT&&oe&&(Z=oe.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),T===e.RGBA){let J=re?Cs:dt.getTransfer(Y);G===e.FLOAT&&(Z=e.RGBA32F),G===e.HALF_FLOAT&&(Z=e.RGBA16F),G===e.UNSIGNED_BYTE&&(Z=J===rt?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&oe&&(Z=oe.RGBA16_EXT),G===e.SHORT&&oe&&(Z=oe.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Z}function M(C,T){let G;return C?T===null||T===Wn||T===Gr?G=e.DEPTH24_STENCIL8:T===Dn?G=e.DEPTH32F_STENCIL8:T===Mo&&(G=e.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wn||T===Gr?G=e.DEPTH_COMPONENT24:T===Dn?G=e.DEPTH_COMPONENT32F:T===Mo&&(G=e.DEPTH_COMPONENT16),G}function b(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vn&&C.minFilter!==xt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function w(C){let T=C.target;T.removeEventListener("dispose",w),A(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&f.delete(T)}function x(C){let T=C.target;T.removeEventListener("dispose",x),P(T)}function A(C){let T=r.get(C);if(T.__webglInit===void 0)return;let G=C.source,V=h.get(G);if(V){let Y=V[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&y(C),Object.keys(V).length===0&&h.delete(G)}r.remove(C)}function y(C){let T=r.get(C);e.deleteTexture(T.__webglTexture);let G=C.source,V=h.get(G);delete V[T.__cacheKey],a.memory.textures--}function P(C){let T=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(T.__webglFramebuffer[V]))for(let Y=0;Y<T.__webglFramebuffer[V].length;Y++)e.deleteFramebuffer(T.__webglFramebuffer[V][Y]);else e.deleteFramebuffer(T.__webglFramebuffer[V]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[V])}else{if(Array.isArray(T.__webglFramebuffer))for(let V=0;V<T.__webglFramebuffer.length;V++)e.deleteFramebuffer(T.__webglFramebuffer[V]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let V=0;V<T.__webglColorRenderbuffer.length;V++)T.__webglColorRenderbuffer[V]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[V]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=C.textures;for(let V=0,Y=G.length;V<Y;V++){let re=r.get(G[V]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),a.memory.textures--),r.remove(G[V])}r.remove(C)}let D=0;function U(){D=0}function L(){return D}function I(C){D=C}function B(){let C=D;return C>=o.maxTextures&&Ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+o.maxTextures),D+=1,C}function F(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function W(C,T){let G=r.get(C);if(C.isVideoTexture&&H(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let V=C.image;if(V===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(G,C,T);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+T)}function X(C,T){let G=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Ee(G,C,T);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+T)}function K(C,T){let G=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Ee(G,C,T);return}t.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+T)}function Q(C,T){let G=r.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&G.__version!==C.version){Re(G,C,T);return}t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+T)}let ve={[un]:e.REPEAT,[fi]:e.CLAMP_TO_EDGE,[jf]:e.MIRRORED_REPEAT},he={[Vn]:e.NEAREST,[Qf]:e.NEAREST_MIPMAP_NEAREST,[Eo]:e.NEAREST_MIPMAP_LINEAR,[xt]:e.LINEAR,[ui]:e.LINEAR_MIPMAP_NEAREST,[Kt]:e.LINEAR_MIPMAP_LINEAR},He={[au]:e.NEVER,[uu]:e.ALWAYS,[su]:e.LESS,[xi]:e.LEQUAL,[lu]:e.EQUAL,[Si]:e.GEQUAL,[cu]:e.GREATER,[fu]:e.NOTEQUAL};function We(C,T){if(T.type===Dn&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===xt||T.magFilter===ui||T.magFilter===Eo||T.magFilter===Kt||T.minFilter===xt||T.minFilter===ui||T.minFilter===Eo||T.minFilter===Kt)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,ve[T.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ve[T.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,ve[T.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,he[T.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vn||T.minFilter!==Eo&&T.minFilter!==Kt||T.type===Dn&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let G=n.get("EXT_texture_filter_anisotropic");e.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function $e(C,T){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",w));let V=T.source,Y=h.get(V);Y===void 0&&(Y={},h.set(V,Y));let re=F(T);if(re!==C.__cacheKey){Y[re]===void 0&&(Y[re]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Y[re].usedTimes++;let oe=Y[C.__cacheKey];oe!==void 0&&(Y[C.__cacheKey].usedTimes--,oe.usedTimes===0&&y(T)),C.__cacheKey=re,C.__webglTexture=Y[re].texture}return G}function q(C,T,G){return Math.floor(Math.floor(C/G)/T)}function ee(C,T,G,V){let re=C.updateRanges;if(re.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,G,V,T.data);else{re.sort((be,fe)=>be.start-fe.start);let oe=0;for(let be=1;be<re.length;be++){let fe=re[oe],ae=re[be],we=fe.start+fe.count,ye=q(ae.start,T.width,4),De=q(fe.start,T.width,4);ae.start<=we+1&&ye===De&&q(ae.start+ae.count-1,T.width,4)===ye?fe.count=Math.max(fe.count,ae.start+ae.count-fe.start):(++oe,re[oe]=ae)}re.length=oe+1;let Z=t.getParameter(e.UNPACK_ROW_LENGTH),J=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let be=0,fe=re.length;be<fe;be++){let ae=re[be],we=Math.floor(ae.start/4),ye=Math.ceil(ae.count/4),De=we%T.width,O=Math.floor(we/T.width),se=ye,j=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,De),t.pixelStorei(e.UNPACK_SKIP_ROWS,O),t.texSubImage2D(e.TEXTURE_2D,0,De,O,se,j,G,V,T.data)}C.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,Z),t.pixelStorei(e.UNPACK_SKIP_PIXELS,J),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function Ee(C,T,G){let V=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(V=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(V=e.TEXTURE_3D);let Y=$e(C,T),re=T.source;t.bindTexture(V,C.__webglTexture,e.TEXTURE0+G);let oe=r.get(re);if(re.version!==oe.__version||Y===!0){if(t.activeTexture(e.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let j=dt.getPrimaries(dt.workingColorSpace),le=T.colorSpace===dn?null:dt.getPrimaries(T.colorSpace),pe=T.colorSpace===dn||j===le?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let J=p(T.image,!1,o.maxTextureSize);J=It(T,J);let ie=i.convert(T.format,T.colorSpace),be=i.convert(T.type),fe=g(T.internalFormat,ie,be,T.normalized,T.colorSpace,T.isVideoTexture);We(V,T);let ae,we=T.mipmaps,ye=T.isVideoTexture!==!0,De=oe.__version===void 0||Y===!0,O=re.dataReady,se=b(T,J);if(T.isDepthTexture)fe=M(T.format===fr,T.type),De&&(ye?t.texStorage2D(e.TEXTURE_2D,1,fe,J.width,J.height):t.texImage2D(e.TEXTURE_2D,0,fe,J.width,J.height,0,ie,be,null));else if(T.isDataTexture)if(we.length>0){ye&&De&&t.texStorage2D(e.TEXTURE_2D,se,fe,we[0].width,we[0].height);for(let j=0,le=we.length;j<le;j++)ae=we[j],ye?O&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ae.width,ae.height,ie,be,ae.data):t.texImage2D(e.TEXTURE_2D,j,fe,ae.width,ae.height,0,ie,be,ae.data);T.generateMipmaps=!1}else ye?(De&&t.texStorage2D(e.TEXTURE_2D,se,fe,J.width,J.height),O&&ee(T,J,ie,be)):t.texImage2D(e.TEXTURE_2D,0,fe,J.width,J.height,0,ie,be,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&De&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,fe,we[0].width,we[0].height,J.depth);for(let j=0,le=we.length;j<le;j++)if(ae=we[j],T.format!==Jt)if(ie!==null)if(ye){if(O)if(T.layerUpdates.size>0){let pe=Xs(ae.width,ae.height,T.format,T.type);for(let ne of T.layerUpdates){let Ae=ae.data.subarray(ne*pe/ae.data.BYTES_PER_ELEMENT,(ne+1)*pe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,ne,ae.width,ae.height,1,ie,Ae)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,J.depth,ie,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,fe,ae.width,ae.height,J.depth,0,ae.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?O&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,J.depth,ie,be,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,fe,ae.width,ae.height,J.depth,0,ie,be,ae.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&De&&t.texStorage2D(e.TEXTURE_2D,se,fe,we[0].width,we[0].height);for(let j=0,le=we.length;j<le;j++)ae=we[j],T.format!==Jt?ie!==null?ye?O&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,ae.width,ae.height,ie,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,j,fe,ae.width,ae.height,0,ae.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?O&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ae.width,ae.height,ie,be,ae.data):t.texImage2D(e.TEXTURE_2D,j,fe,ae.width,ae.height,0,ie,be,ae.data)}else if(T.isDataArrayTexture)if(ye){if(De&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,fe,J.width,J.height,J.depth),O)if(T.layerUpdates.size>0){let j=Xs(J.width,J.height,T.format,T.type);for(let le of T.layerUpdates){let pe=J.data.subarray(le*j/J.data.BYTES_PER_ELEMENT,(le+1)*j/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,le,J.width,J.height,1,ie,be,pe)}T.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ie,be,J.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,fe,J.width,J.height,J.depth,0,ie,be,J.data);else if(T.isData3DTexture)ye?(De&&t.texStorage3D(e.TEXTURE_3D,se,fe,J.width,J.height,J.depth),O&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ie,be,J.data)):t.texImage3D(e.TEXTURE_3D,0,fe,J.width,J.height,J.depth,0,ie,be,J.data);else if(T.isFramebufferTexture){if(De)if(ye)t.texStorage2D(e.TEXTURE_2D,se,fe,J.width,J.height);else{let j=J.width,le=J.height;for(let pe=0;pe<se;pe++)t.texImage2D(e.TEXTURE_2D,pe,fe,j,le,0,ie,be,null),j>>=1,le>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in e){let j=e.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),J.parentNode!==j){j.appendChild(J),f.add(T),j.onpaint=le=>{let pe=le.changedElements;for(let ne of f)pe.includes(ne.image)&&(ne.needsUpdate=!0)},j.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,J);else{let pe=e.RGBA,ne=e.RGBA,Ae=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,pe,ne,Ae,J)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(we.length>0){if(ye&&De){let j=je(we[0]);t.texStorage2D(e.TEXTURE_2D,se,fe,j.width,j.height)}for(let j=0,le=we.length;j<le;j++)ae=we[j],ye?O&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,ie,be,ae):t.texImage2D(e.TEXTURE_2D,j,fe,ie,be,ae);T.generateMipmaps=!1}else if(ye){if(De){let j=je(J);t.texStorage2D(e.TEXTURE_2D,se,fe,j.width,j.height)}O&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,be,J)}else t.texImage2D(e.TEXTURE_2D,0,fe,ie,be,J);m(T)&&v(V),oe.__version=re.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Re(C,T,G){if(T.image.length!==6)return;let V=$e(C,T),Y=T.source;t.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+G);let re=r.get(Y);if(Y.version!==re.__version||V===!0){t.activeTexture(e.TEXTURE0+G);let oe=dt.getPrimaries(dt.workingColorSpace),Z=T.colorSpace===dn?null:dt.getPrimaries(T.colorSpace),J=T.colorSpace===dn||oe===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ie=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let ne=0;ne<6;ne++)!ie&&!be?fe[ne]=p(T.image[ne],!0,o.maxCubemapSize):fe[ne]=be?T.image[ne].image:T.image[ne],fe[ne]=It(T,fe[ne]);let ae=fe[0],we=i.convert(T.format,T.colorSpace),ye=i.convert(T.type),De=g(T.internalFormat,we,ye,T.normalized,T.colorSpace),O=T.isVideoTexture!==!0,se=re.__version===void 0||V===!0,j=Y.dataReady,le=b(T,ae);We(e.TEXTURE_CUBE_MAP,T);let pe;if(ie){O&&se&&t.texStorage2D(e.TEXTURE_CUBE_MAP,le,De,ae.width,ae.height);for(let ne=0;ne<6;ne++){pe=fe[ne].mipmaps;for(let Ae=0;Ae<pe.length;Ae++){let Me=pe[Ae];T.format!==Jt?we!==null?O?j&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,De,Me.width,Me.height,0,Me.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,we,ye,Me.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,De,Me.width,Me.height,0,we,ye,Me.data)}}}else{if(pe=T.mipmaps,O&&se){pe.length>0&&le++;let ne=je(fe[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,le,De,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(be){O?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,fe[ne].width,fe[ne].height,we,ye,fe[ne].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,De,fe[ne].width,fe[ne].height,0,we,ye,fe[ne].data);for(let Ae=0;Ae<pe.length;Ae++){let it=pe[Ae].image[ne].image;O?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,it.width,it.height,we,ye,it.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,De,it.width,it.height,0,we,ye,it.data)}}else{O?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,we,ye,fe[ne]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,De,we,ye,fe[ne]);for(let Ae=0;Ae<pe.length;Ae++){let Me=pe[Ae];O?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,we,ye,Me.image[ne]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,De,we,ye,Me.image[ne])}}}m(T)&&v(e.TEXTURE_CUBE_MAP),re.__version=Y.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function _e(C,T,G,V,Y,re){let oe=i.convert(G.format,G.colorSpace),Z=i.convert(G.type),J=g(G.internalFormat,oe,Z,G.normalized,G.colorSpace),ie=r.get(T),be=r.get(G);if(be.__renderTarget=T,!ie.__hasExternalTextures){let fe=Math.max(1,T.width>>re),ae=Math.max(1,T.height>>re);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,re,J,fe,ae,T.depth,0,oe,Z,null):t.texImage2D(Y,re,J,fe,ae,0,oe,Z,null)}t.bindFramebuffer(e.FRAMEBUFFER,C),_t(T)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,V,Y,be.__webglTexture,0,pt(T)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,V,Y,be.__webglTexture,re),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ve(C,T,G){if(e.bindRenderbuffer(e.RENDERBUFFER,C),T.depthBuffer){let V=T.depthTexture,Y=V&&V.isDepthTexture?V.type:null,re=M(T.stencilBuffer,Y),oe=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_t(T)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pt(T),re,T.width,T.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,pt(T),re,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,re,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,C)}else{let V=T.textures;for(let Y=0;Y<V.length;Y++){let re=V[Y],oe=i.convert(re.format,re.colorSpace),Z=i.convert(re.type),J=g(re.internalFormat,oe,Z,re.normalized,re.colorSpace);_t(T)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pt(T),J,T.width,T.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,pt(T),J,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,J,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Mt(C,T,G){let V=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=r.get(T.depthTexture);if(Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,T.depthTexture.addEventListener("dispose",w)),Y.__webglTexture===void 0){Y.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),We(e.TEXTURE_CUBE_MAP,T.depthTexture);let ie=i.convert(T.depthTexture.format),be=i.convert(T.depthTexture.type),fe;T.depthTexture.format===cr?fe=e.DEPTH_COMPONENT24:T.depthTexture.format===fr&&(fe=e.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,fe,T.width,T.height,0,ie,be,null)}}else W(T.depthTexture,0);let re=Y.__webglTexture,oe=pt(T),Z=V?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,J=T.depthTexture.format===fr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===cr)_t(T)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,Z,re,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,J,Z,re,0);else if(T.depthTexture.format===fr)_t(T)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,Z,re,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,J,Z,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(C){let T=r.get(C),G=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let V=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),V){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,V.removeEventListener("dispose",Y)};V.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=V}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let V=0;V<6;V++)Mt(T.__webglFramebuffer[V],C,V);else{let V=C.texture.mipmaps;V&&V.length>0?Mt(T.__webglFramebuffer[0],C,0):Mt(T.__webglFramebuffer,C,0)}else if(G){T.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[V]),T.__webglDepthbuffer[V]===void 0)T.__webglDepthbuffer[V]=e.createRenderbuffer(),Ve(T.__webglDepthbuffer[V],C,!1);else{let Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[V];e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,re)}}else{let V=C.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),Ve(T.__webglDepthbuffer,C,!1);else{let Y=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,re)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ke(C,T,G){let V=r.get(C);T!==void 0&&_e(V.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Fe(C)}function ot(C){let T=C.texture,G=r.get(C),V=r.get(T);C.addEventListener("dispose",x);let Y=C.textures,re=C.isWebGLCubeRenderTarget===!0,oe=Y.length>1;if(oe||(V.__webglTexture===void 0&&(V.__webglTexture=e.createTexture()),V.__version=T.version,a.memory.textures++),re){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[Z][J]=e.createFramebuffer()}else G.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)G.__webglFramebuffer[Z]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(oe)for(let Z=0,J=Y.length;Z<J;Z++){let ie=r.get(Y[Z]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&_t(C)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<Y.length;Z++){let J=Y[Z];G.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let ie=i.convert(J.format,J.colorSpace),be=i.convert(J.type),fe=g(J.internalFormat,ie,be,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),ae=pt(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,fe,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Ve(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(re){t.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture),We(e.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)_e(G.__webglFramebuffer[Z][J],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else _e(G.__webglFramebuffer[Z],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(T)&&v(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let Z=0,J=Y.length;Z<J;Z++){let ie=Y[Z],be=r.get(ie),fe=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(fe,be.__webglTexture),We(fe,ie),_e(G.__webglFramebuffer,C,ie,e.COLOR_ATTACHMENT0+Z,fe,0),m(ie)&&v(fe)}t.unbindTexture()}else{let Z=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Z,V.__webglTexture),We(Z,T),T.mipmaps&&T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)_e(G.__webglFramebuffer[J],C,T,e.COLOR_ATTACHMENT0,Z,J);else _e(G.__webglFramebuffer,C,T,e.COLOR_ATTACHMENT0,Z,0);m(T)&&v(Z),t.unbindTexture()}C.depthBuffer&&Fe(C)}function Be(C){let T=C.textures;for(let G=0,V=T.length;G<V;G++){let Y=T[G];if(m(Y)){let re=S(C),oe=r.get(Y).__webglTexture;t.bindTexture(re,oe),v(re),t.unbindTexture()}}}let ut=[],Rt=[];function Ht(C){if(C.samples>0){if(_t(C)===!1){let T=C.textures,G=C.width,V=C.height,Y=e.COLOR_BUFFER_BIT,re=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=r.get(C),Z=T.length>1;if(Z)for(let ie=0;ie<T.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let J=C.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ie=0;ie<T.length;ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,oe.__webglColorRenderbuffer[ie]);let be=r.get(T[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,be,0)}e.blitFramebuffer(0,0,G,V,0,0,G,V,Y,e.NEAREST),l===!0&&(ut.length=0,Rt.length=0,ut.push(e.COLOR_ATTACHMENT0+ie),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ut.push(re),Rt.push(re),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Rt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let ie=0;ie<T.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,oe.__webglColorRenderbuffer[ie]);let be=r.get(T[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,be,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function pt(C){return Math.min(o.maxSamples,C.samples)}function _t(C){let T=r.get(C);return C.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function H(C){let T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function It(C,T){let G=C.colorSpace,V=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ys&&G!==dn&&(dt.getTransfer(G)===rt?(V!==Jt||Y!==Yt)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",G)),T}function je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.getTextureUnits=L,this.setTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=Ke,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=_t,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Dx(e,n){function t(r,o=dn){let i,a=dt.getTransfer(o);if(r===Yt)return e.UNSIGNED_BYTE;if(r===$a)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Ka)return e.UNSIGNED_SHORT_5_5_5_1;if(r===tu)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===nu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Jf)return e.BYTE;if(r===eu)return e.SHORT;if(r===Mo)return e.UNSIGNED_SHORT;if(r===Xa)return e.INT;if(r===Wn)return e.UNSIGNED_INT;if(r===Dn)return e.FLOAT;if(r===Mn)return e.HALF_FLOAT;if(r===ru)return e.ALPHA;if(r===ou)return e.RGB;if(r===Jt)return e.RGBA;if(r===cr)return e.DEPTH_COMPONENT;if(r===fr)return e.DEPTH_STENCIL;if(r===di)return e.RED;if(r===Ya)return e.RED_INTEGER;if(r===ur)return e.RG;if(r===qa)return e.RG_INTEGER;if(r===Za)return e.RGBA_INTEGER;if(r===hi||r===pi||r===mi||r===gi)if(a===rt)if(i=n.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(r===hi)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===pi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===mi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===gi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=n.get("WEBGL_compressed_texture_s3tc"),i!==null){if(r===hi)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===pi)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===mi)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===gi)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ja||r===Qa||r===Ja||r===es)if(i=n.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(r===ja)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qa)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ja)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===es)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ts||r===ns||r===rs||r===os||r===is||r===_i||r===as)if(i=n.get("WEBGL_compressed_texture_etc"),i!==null){if(r===ts||r===ns)return a===rt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(r===rs)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(r===os)return i.COMPRESSED_R11_EAC;if(r===is)return i.COMPRESSED_SIGNED_R11_EAC;if(r===_i)return i.COMPRESSED_RG11_EAC;if(r===as)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===ss||r===ls||r===cs||r===fs||r===us||r===ds||r===hs||r===ps||r===ms||r===gs||r===_s||r===vs||r===xs||r===Ss)if(i=n.get("WEBGL_compressed_texture_astc"),i!==null){if(r===ss)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ls)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cs)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fs)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===us)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ds)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hs)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ps)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ms)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gs)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_s)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vs)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xs)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ss)return a===rt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Es||r===Ms||r===Ts)if(i=n.get("EXT_texture_compression_bptc"),i!==null){if(r===Es)return a===rt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ms)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ts)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===bs||r===ws||r===vi||r===As)if(i=n.get("EXT_texture_compression_rgtc"),i!==null){if(r===bs)return i.COMPRESSED_RED_RGTC1_EXT;if(r===ws)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===vi)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===As)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Gr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:t}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let r=new Bs(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,r=new tn({vertexShader:Ix,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new Ct(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends _u{constructor(n,t){super();let r=this,o=null,i=1,a=null,s="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,_=null,E=typeof XRWebGLBinding<"u",p=new ll,m={},v=t.getContextAttributes(),S=null,g=null,M=[],b=[],w=new Qe,x=null,A=null,y=new wo;y.viewport=new Pt;let P=new wo;P.viewport=new Pt;let D=[y,P],U=new Lu,L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=M[q];return ee===void 0&&(ee=new Ei,M[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=M[q];return ee===void 0&&(ee=new Ei,M[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=M[q];return ee===void 0&&(ee=new Ei,M[q]=ee),ee.getHandSpace()};function B(q){let ee=b.indexOf(q.inputSource);if(ee===-1)return;let Ee=M[ee];Ee!==void 0&&(Ee.update(q.inputSource,q.frame,c||a),Ee.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){o.removeEventListener("select",B),o.removeEventListener("selectstart",B),o.removeEventListener("selectend",B),o.removeEventListener("squeeze",B),o.removeEventListener("squeezestart",B),o.removeEventListener("squeezeend",B),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",W);for(let q=0;q<M.length;q++){let ee=b[q];ee!==null&&(b[q]=null,M[q].disconnect(ee))}L=null,I=null,p.reset();for(let q in m)delete m[q];if(n.setRenderTarget(S),h=null,d=null,f=null,o=null,g=null,$e.stop(),r.isPresenting=!1,n.setPixelRatio(x),n.setSize(w.width,w.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){i=q,r.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,r.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&E&&(f=new XRWebGLBinding(o,t)),f},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(q){if(o=q,o!==null){if(S=n.getRenderTarget(),o.addEventListener("select",B),o.addEventListener("selectstart",B),o.addEventListener("selectend",B),o.addEventListener("squeeze",B),o.addEventListener("squeezestart",B),o.addEventListener("squeezeend",B),o.addEventListener("end",F),o.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=n.getPixelRatio(),n.getSize(w),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?fr:cr,Re=v.stencil?Gr:Wn);let Ve={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:i};f=this.getBinding(),d=f.createProjectionLayer(Ve),o.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),g=new en(d.textureWidth,d.textureHeight,{format:Jt,type:Yt,depthTexture:new bo(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};h=new XRWebGLLayer(o,t,Ee),o.updateRenderState({baseLayer:h}),n.setPixelRatio(1),n.setSize(h.framebufferWidth,h.framebufferHeight,!1),g=new en(h.framebufferWidth,h.framebufferHeight,{format:Jt,type:Yt,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await o.requestReferenceSpace(s),$e.setContext(o),$e.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(q){for(let ee=0;ee<q.removed.length;ee++){let Ee=q.removed[ee],Re=b.indexOf(Ee);Re>=0&&(b[Re]=null,M[Re].disconnect(Ee))}for(let ee=0;ee<q.added.length;ee++){let Ee=q.added[ee],Re=b.indexOf(Ee);if(Re===-1){for(let Ve=0;Ve<M.length;Ve++)if(Ve>=b.length){b.push(Ee),Re=Ve;break}else if(b[Ve]===null){b[Ve]=Ee,Re=Ve;break}if(Re===-1)break}let _e=M[Re];_e&&_e.connect(Ee)}}let X=new te,K=new te;function Q(q,ee,Ee){X.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(Ee.matrixWorld);let Re=X.distanceTo(K),_e=ee.projectionMatrix.elements,Ve=Ee.projectionMatrix.elements,Mt=_e[14]/(_e[10]-1),Fe=_e[14]/(_e[10]+1),Ke=(_e[9]+1)/_e[5],ot=(_e[9]-1)/_e[5],Be=(_e[8]-1)/_e[0],ut=(Ve[8]+1)/Ve[0],Rt=Mt*Be,Ht=Mt*ut,pt=Re/(-Be+ut),_t=pt*-Be;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(_t),q.translateZ(pt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),_e[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let H=Mt+pt,It=Fe+pt,je=Rt-_t,C=Ht+(Re-_t),T=Ke*Fe/It*H,G=ot*Fe/It*H;q.projectionMatrix.makePerspective(je,C,T,G,H,It),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ve(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(o===null)return;let ee=q.near,Ee=q.far;p.texture!==null&&(p.depthNear>0&&(ee=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),U.near=P.near=y.near=ee,U.far=P.far=y.far=Ee,(L!==U.near||I!==U.far)&&(o.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,I=U.far),U.layers.mask=q.layers.mask|6,y.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Re=q.parent,_e=U.cameras;ve(U,Re);for(let Ve=0;Ve<_e.length;Ve++)ve(_e[Ve],Re);_e.length===2?Q(U,y,P):U.projectionMatrix.copy(y.projectionMatrix),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),he(q,U,Re)};function he(q,ee,Ee){Ee===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(Ee.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=vu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(q){return m[q]};let He=null;function We(q,ee){if(u=ee.getViewerPose(c||a),_=ee,u!==null){let Ee=u.views;h!==null&&(n.setRenderTargetFramebuffer(g,h.framebuffer),n.setRenderTarget(g));let Re=!1;Ee.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let Fe=0;Fe<Ee.length;Fe++){let Ke=Ee[Fe],ot=null;if(h!==null)ot=h.getViewport(Ke);else{let ut=f.getViewSubImage(d,Ke);ot=ut.viewport,Fe===0&&(n.setRenderTargetTextures(g,ut.colorTexture,ut.depthStencilTexture),n.setRenderTarget(g))}let Be=D[Fe];Be===void 0&&(Be=new wo,Be.layers.enable(Fe),Be.viewport=new Pt,D[Fe]=Be),Be.matrix.fromArray(Ke.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ke.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(ot.x,ot.y,ot.width,ot.height),Fe===0&&(U.matrix.copy(Be.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(Be)}let _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&E){f=r.getBinding();let Fe=f.getDepthInformation(Ee[0]);Fe&&Fe.isValid&&Fe.texture&&p.init(Fe,o.renderState)}if(_e&&_e.includes("camera-access")&&E){n.state.unbindTexture(),f=r.getBinding();for(let Fe=0;Fe<Ee.length;Fe++){let Ke=Ee[Fe].camera;if(Ke){let ot=m[Ke];ot||(ot=new Bs,m[Ke]=ot);let Be=f.getCameraImage(Ke);ot.sourceTexture=Be}}}}for(let Ee=0;Ee<M.length;Ee++){let Re=b[Ee],_e=M[Ee];Re!==null&&_e!==void 0&&_e.update(Re,ee,c||a)}He&&He(q,ee),ee.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ee}),_=null}let $e=new cd;$e.setAnimationLoop(We),this.setAnimationLoop=function(q){He=q},this.dispose=function(){}}},Nx=new Zt,md=new Ge;md.set(-1,0,0,0,1,0,0,0,1);function Fx(e,n){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function r(p,m){m.color.getRGB(p.fogColor.value,ks(e)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,v,S,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?i(p,m):m.isMeshLambertMaterial?(i(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(i(p,m),f(p,m)):m.isMeshPhongMaterial?(i(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(i(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,g)):m.isMeshMatcapMaterial?(i(p,m),_(p,m)):m.isMeshDepthMaterial?i(p,m):m.isMeshDistanceMaterial?(i(p,m),E(p,m)):m.isMeshNormalMaterial?i(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&s(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=n.get(m),S=v.envMap,g=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(g)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(md),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function s(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function E(p,m){let v=n.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Ox(e,n,t,r){let o={},i={},a=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,M){let b=M.program;r.uniformBlockBinding(g,b)}function c(g,M){let b=o[g.id];b===void 0&&(p(g),b=u(g),o[g.id]=b,g.addEventListener("dispose",v));let w=M.program;r.updateUBOMapping(g,w);let x=n.render.frame;i[g.id]!==x&&(d(g),i[g.id]=x)}function u(g){let M=f();g.__bindingPointIndex=M;let b=e.createBuffer(),w=g.__size,x=g.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,w,x),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,b),b}function f(){for(let g=0;g<s;g++)if(a.indexOf(g)===-1)return a.push(g),g;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let M=o[g.id],b=g.uniforms,w=g.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let x=0,A=b.length;x<A;x++){let y=b[x];if(Array.isArray(y))for(let P=0,D=y.length;P<D;P++)h(y[P],x,P,w);else h(y,x,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(g,M,b,w){if(E(g,M,b,w)===!0){let x=g.__offset,A=g.value;if(Array.isArray(A)){let y=0;for(let P=0;P<A.length;P++){let D=A[P],U=m(D);_(D,g.__data,y),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(y+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(A,g.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,x,g.__data)}}function _(g,M,b){typeof g=="number"||typeof g=="boolean"?M[0]=g:g.isMatrix3?(M[0]=g.elements[0],M[1]=g.elements[1],M[2]=g.elements[2],M[3]=0,M[4]=g.elements[3],M[5]=g.elements[4],M[6]=g.elements[5],M[7]=0,M[8]=g.elements[6],M[9]=g.elements[7],M[10]=g.elements[8],M[11]=0):ArrayBuffer.isView(g)?M.set(new g.constructor(g.buffer,g.byteOffset,M.length)):g.toArray(M,b)}function E(g,M,b,w){let x=g.value,A=M+"_"+b;if(w[A]===void 0)return typeof x=="number"||typeof x=="boolean"?w[A]=x:ArrayBuffer.isView(x)?w[A]=x.slice():w[A]=x.clone(),!0;{let y=w[A];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return w[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function p(g){let M=g.uniforms,b=0,w=16;for(let A=0,y=M.length;A<y;A++){let P=Array.isArray(M[A])?M[A]:[M[A]];for(let D=0,U=P.length;D<U;D++){let L=P[D],I=Array.isArray(L.value)?L.value:[L.value];for(let B=0,F=I.length;B<F;B++){let W=I[B],X=m(W),K=b%w,Q=K%X.boundary,ve=K+Q;b+=Q,ve!==0&&w-ve<X.storage&&(b+=w-ve),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=X.storage}}}let x=b%w;return x>0&&(b+=w-x),g.__size=b,g.__cache={},this}function m(g){let M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=48,M.storage=48):g.isMatrix4?(M.boundary=64,M.storage=64):g.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",g),M}function v(g){let M=g.target;M.removeEventListener("dispose",v);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),e.deleteBuffer(o[M.id]),delete o[M.id],delete i[M.id]}function S(){for(let g in o)e.deleteBuffer(o[g]);a=[],o={},i={}}return{bind:l,update:c,dispose:S}}var Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function Bx(){return bn===null&&(bn=new Xn(Hx,16,16,ur,Mn),bn.name="DFG_LUT",bn.minFilter=xt,bn.magFilter=xt,bn.wrapS=fi,bn.wrapT=fi,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var ld=class{constructor(n={}){let{canvas:t=hu(),context:r=null,depth:o=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Yt}=n;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=a;let E=h,p=new Set([Za,qa,Ya]),m=new Set([Yt,Wn,Mo,Gr,$a,Ka]),v=new Uint32Array(4),S=new Int32Array(4),g=new te,M=null,b=null,w=[],x=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,P=!1,D=null,U=null,L=null,I=null;this._outputColorSpace=kr;let B=0,F=0,W=null,X=-1,K=null,Q=new Pt,ve=new Pt,he=null,He=new Ce(0),We=0,$e=t.width,q=t.height,ee=1,Ee=null,Re=null,_e=new Pt(0,0,$e,q),Ve=new Pt(0,0,$e,q),Mt=!1,Fe=new Os,Ke=!1,ot=!1,Be=new Zt,ut=new te,Rt=new Pt,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function _t(){return W===null?ee:1}let H=r;function It(R,N){return t.getContext(R,N)}let je,C,T,G,V,Y,re,oe,Z,J,ie,be,fe,ae,we,ye,De,O,se,j,le,pe,ne;try{let R={alpha:!0,depth:o,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",cn,!1),H===null){let N="webgl2";if(H=It(N,R),H===null)throw It(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(R){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),st("WebGLRenderer: "+R.message),R}function Ae(){je=new $_(H),je.init(),le=new Dx(H,je),C=new F_(H,je,n,le),T=new Px(H,je),C.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),U=H.createFramebuffer(),L=H.createFramebuffer(),I=H.createFramebuffer(),G=new q_(H),V=new gx,Y=new Lx(H,je,T,V,C,le,G),re=new X_(y),oe=new jm(H),pe=new U_(H,oe),Z=new K_(H,oe,G,pe),J=new j_(H,Z,oe,pe,G),O=new Z_(H,C,Y),we=new O_(V),ie=new mx(y,re,je,C,pe,we),be=new Fx(y,V),fe=new vx,ae=new bx(je),De=new I_(y,re,T,J,_,l),ye=new Cx(y,J,C),ne=new Ox(H,G,C,T),se=new N_(H,je,G),j=new Y_(H,je,G),G.programs=ie.programs,y.capabilities=C,y.extensions=je,y.properties=V,y.renderLists=fe,y.shadowMap=ye,y.state=T,y.info=G}E!==Yt&&(A=new J_(E,t.width,t.height,s,o,i));let Me=new cl(y,H);this.xr=Me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(R){R!==void 0&&(ee=R,this.setSize($e,q,!1))},this.getSize=function(R){return R.set($e,q)},this.setSize=function(R,N,$=!0){if(Me.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}$e=R,q=N,t.width=Math.floor(R*ee),t.height=Math.floor(N*ee),$===!0&&(t.style.width=R+"px",t.style.height=N+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set($e*ee,q*ee).floor()},this.setDrawingBufferSize=function(R,N,$){$e=R,q=N,ee=$,t.width=Math.floor(R*$),t.height=Math.floor(N*$),this.setViewport(0,0,R,N)},this.setEffects=function(R){if(E===Yt){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let N=0;N<R.length;N++)if(R[N].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Q)},this.getViewport=function(R){return R.copy(_e)},this.setViewport=function(R,N,$,k){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,N,$,k),T.viewport(Q.copy(_e).multiplyScalar(ee).round())},this.getScissor=function(R){return R.copy(Ve)},this.setScissor=function(R,N,$,k){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,N,$,k),T.scissor(ve.copy(Ve).multiplyScalar(ee).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(R){T.setScissorTest(Mt=R)},this.setOpaqueSort=function(R){Ee=R},this.setTransparentSort=function(R){Re=R},this.getClearColor=function(R){return R.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(R=!0,N=!0,$=!0){let k=0;if(R){let z=!1;if(W!==null){let de=W.texture.format;z=p.has(de)}if(z){let de=W.texture.type,ge=m.has(de),ue=De.getClearColor(),xe=De.getClearAlpha(),Te=ue.r,Ie=ue.g,Oe=ue.b;ge?(v[0]=Te,v[1]=Ie,v[2]=Oe,v[3]=xe,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=Te,S[1]=Ie,S[2]=Oe,S[3]=xe,H.clearBufferiv(H.COLOR,0,S))}else k|=H.COLOR_BUFFER_BIT}N&&(k|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&H.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",cn,!1),De.dispose(),fe.dispose(),ae.dispose(),V.dispose(),re.dispose(),J.dispose(),pe.dispose(),ne.dispose(),ie.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",zc),Me.removeEventListener("sessionend",Vc),ir.stop()};function it(R){R.preventDefault(),Is("WebGLRenderer: Context Lost."),P=!0}function Ye(){Is("WebGLRenderer: Context Restored."),P=!1;let R=G.autoReset,N=ye.enabled,$=ye.autoUpdate,k=ye.needsUpdate,z=ye.type;Ae(),G.autoReset=R,ye.enabled=N,ye.autoUpdate=$,ye.needsUpdate=k,ye.type=z}function cn(R){st("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xn(R){let N=R.target;N.removeEventListener("dispose",xn),Bm(N)}function Bm(R){Gm(R),V.remove(R)}function Gm(R){let N=V.get(R).programs;N!==void 0&&(N.forEach(function($){ie.releaseProgram($)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,$,k,z,de){N===null&&(N=Ht);let ge=z.isMesh&&z.matrixWorld.determinantAffine()<0,ue=Vm(R,N,$,k,z);T.setMaterial(k,ge);let xe=$.index,Te=1;if(k.wireframe===!0){if(xe=Z.getWireframeAttribute($),xe===void 0)return;Te=2}let Ie=$.drawRange,Oe=$.attributes.position,Se=Ie.start*Te,qe=(Ie.start+Ie.count)*Te;de!==null&&(Se=Math.max(Se,de.start*Te),qe=Math.min(qe,(de.start+de.count)*Te)),xe!==null?(Se=Math.max(Se,0),qe=Math.min(qe,xe.count)):Oe!=null&&(Se=Math.max(Se,0),qe=Math.min(qe,Oe.count));let vt=qe-Se;if(vt<0||vt===1/0)return;pe.setup(z,k,ue,$,xe);let ct,tt=se;if(xe!==null&&(ct=oe.get(xe),tt=j,tt.setIndex(ct)),z.isMesh)k.wireframe===!0?(T.setLineWidth(k.wireframeLinewidth*_t()),tt.setMode(H.LINES)):tt.setMode(H.TRIANGLES);else if(z.isLine){let Ut=k.linewidth;Ut===void 0&&(Ut=1),T.setLineWidth(Ut*_t()),z.isLineSegments?tt.setMode(H.LINES):z.isLineLoop?tt.setMode(H.LINE_LOOP):tt.setMode(H.LINE_STRIP)}else z.isPoints?tt.setMode(H.POINTS):z.isSprite&&tt.setMode(H.TRIANGLES);if(z.isBatchedMesh)if(je.get("WEBGL_multi_draw"))tt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ut=z._multiDrawStarts,me=z._multiDrawCounts,Ft=z._multiDrawCount,Xe=xe?oe.get(xe).bytesPerElement:1,Qt=V.get(k).currentProgram.getUniforms();for(let Sn=0;Sn<Ft;Sn++)Qt.setValue(H,"_gl_DrawID",Sn),tt.render(Ut[Sn]/Xe,me[Sn])}else if(z.isInstancedMesh)tt.renderInstances(Se,vt,z.count);else if($.isInstancedBufferGeometry){let Ut=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,me=Math.min($.instanceCount,Ut);tt.renderInstances(Se,vt,me)}else tt.render(Se,vt)};function kc(R,N,$,k){D!==null&&R.isNodeMaterial&&D.setObject(k,R),Ke===!0&&we.setState(R,$,!1),R.transparent===!0&&R.side===$t&&R.forceSinglePass===!1?(R.side=Gt,R.needsUpdate=!0,ri(R,N,k),R.side=Or,R.needsUpdate=!0,ri(R,N,k),R.side=$t):ri(R,N,k)}this.compile=function(R,N,$=null){$===null&&($=R),D!==null&&D.renderStart(R,N,$),b=ae.get($),b.init(N),x.push(b),$.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),R!==$&&R.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),ot=this.localClippingEnabled,Ke=we.init(this.clippingPlanes,ot),Ke===!0&&we.setGlobalState(this.clippingPlanes,N),D!==null&&ye.render(b.state.shadowsArray,$,N);let k=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let de=z.material;if(de)if(Array.isArray(de))for(let ge=0;ge<de.length;ge++){let ue=de[ge];kc(ue,$,N,z),k.add(ue)}else kc(de,$,N,z),k.add(de)}),b=x.pop(),D!==null&&D.renderEnd(),k},this.compileAsync=function(R,N,$=null){let k=this.compile(R,N,$);return new Promise(z=>{function de(){if(k.forEach(function(ge){let xe=V.get(ge).currentProgram;(xe===void 0||xe.isReady())&&k.delete(ge)}),k.size===0){z(R);return}setTimeout(de,10)}je.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Aa=null;function km(R){Aa&&Aa(R)}function zc(){ir.stop()}function Vc(){ir.start()}let ir=new cd;ir.setAnimationLoop(km),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(R){Aa=R,Me.setAnimationLoop(R),R===null?ir.stop():ir.start()},Me.addEventListener("sessionstart",zc),Me.addEventListener("sessionend",Vc),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(R,N);let $=Me.enabled===!0&&Me.isPresenting===!0,k=A!==null&&(W===null||$)&&A.begin(y,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(N),N=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,N,W),b=ae.get(R,x.length),b.init(N),b.state.textureUnits=Y.getTextureUnits(),x.push(b),Be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Fe.setFromProjectionMatrix(Be,Ds,N.reversedDepth),ot=this.localClippingEnabled,Ke=we.init(this.clippingPlanes,ot),M=fe.get(R,w.length),M.init(),w.push(M),Me.enabled===!0&&Me.isPresenting===!0){let ge=y.xr.getDepthSensingMesh();ge!==null&&Ra(ge,N,-1/0,y.sortObjects)}Ra(R,N,0,y.sortObjects),M.finish(),D!==null&&D.updateLights(b.state.lightsArray),y.sortObjects===!0&&M.sort(Ee,Re),pt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,pt&&De.addToRenderList(M,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ke===!0&&we.beginShadows();let z=b.state.shadowsArray;if(ye.render(z,R,N),Ke===!0&&we.endShadows(),(k&&A.hasRenderPass())===!1){let ge=M.opaque,ue=M.transmissive;if(b.setupLights(),N.isArrayCamera){let xe=N.cameras;if(ue.length>0)for(let Te=0,Ie=xe.length;Te<Ie;Te++){let Oe=xe[Te];Xc(ge,ue,R,Oe)}pt&&De.render(R);for(let Te=0,Ie=xe.length;Te<Ie;Te++){let Oe=xe[Te];Wc(M,R,Oe,Oe.viewport)}}else ue.length>0&&Xc(ge,ue,R,N),pt&&De.render(R),Wc(M,R,N)}W!==null&&F===0&&(Y.updateMultisampleRenderTarget(W),Y.updateRenderTargetMipmap(W)),k&&A.end(y),R.isScene===!0&&R.onAfterRender(y,R,N),pe.resetDefaultState(),X=-1,K=null,x.pop(),x.length>0?(b=x[x.length-1],Y.setTextureUnits(b.state.textureUnits),Ke===!0&&we.setGlobalState(y.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,D!==null&&D.renderEnd()};function Ra(R,N,$,k){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLightProbeGrid)b.pushLightProbeGrid(R);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(Fe)){k&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Be);let ge=J.update(R),ue=R.material;ue.visible&&M.push(R,ge,ue,$,Rt.z,null,N)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(Fe))){let ge=J.update(R),ue=R.material;if(k&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Rt.copy(ge.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(Be)),Array.isArray(ue)){let xe=ge.groups;for(let Te=0,Ie=xe.length;Te<Ie;Te++){let Oe=xe[Te],Se=ue[Oe.materialIndex];Se&&Se.visible&&M.push(R,ge,Se,$,Rt.z,Oe,N)}}else ue.visible&&M.push(R,ge,ue,$,Rt.z,null,N)}}let de=R.children;for(let ge=0,ue=de.length;ge<ue;ge++)Ra(de[ge],N,$,k)}function Wc(R,N,$,k){let{opaque:z,transmissive:de,transparent:ge}=R;b.setupLightsView($),Ke===!0&&we.setGlobalState(y.clippingPlanes,$),k&&T.viewport(Q.copy(k)),z.length>0&&ni(z,N,$),de.length>0&&ni(de,N,$),ge.length>0&&ni(ge,N,$),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Xc(R,N,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let Se=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new en(1,1,{generateMipmaps:!0,type:Se?Mn:Yt,minFilter:Kt,samples:Math.max(4,C.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let de=b.state.transmissionRenderTarget[k.id],ge=k.viewport||Q;de.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);let ue=y.getRenderTarget(),xe=y.getActiveCubeFace(),Te=y.getActiveMipmapLevel();y.setRenderTarget(de),y.getClearColor(He),We=y.getClearAlpha(),We<1&&y.setClearColor(16777215,.5),y.clear(),pt&&De.render($);let Ie=y.toneMapping;y.toneMapping=fn;let Oe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),Ke===!0&&we.setGlobalState(y.clippingPlanes,k),ni(R,$,k),Y.updateMultisampleRenderTarget(de),Y.updateRenderTargetMipmap(de),je.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let qe=0,vt=N.length;qe<vt;qe++){let ct=N[qe],{object:tt,geometry:Ut,material:me,group:Ft}=ct;if(me.side===$t&&tt.layers.test(k.layers)){let Xe=me.side;me.side=Gt,me.needsUpdate=!0,$c(tt,$,k,Ut,me,Ft),me.side=Xe,me.needsUpdate=!0,Se=!0}}Se===!0&&(Y.updateMultisampleRenderTarget(de),Y.updateRenderTargetMipmap(de))}y.setRenderTarget(ue,xe,Te),y.setClearColor(He,We),Oe!==void 0&&(k.viewport=Oe),y.toneMapping=Ie}function ni(R,N,$){let k=N.isScene===!0?N.overrideMaterial:null;for(let z=0,de=R.length;z<de;z++){let ge=R[z],{object:ue,geometry:xe,group:Te}=ge,Ie=ge.material;Ie.allowOverride===!0&&k!==null&&(Ie=k),ue.layers.test($.layers)&&$c(ue,N,$,xe,Ie,Te)}}function $c(R,N,$,k,z,de){D!==null&&z.isNodeMaterial&&D.setObject(R,z),R.onBeforeRender(y,N,$,k,z,de),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(y,N,$,k,R,de),z.transparent===!0&&z.side===$t&&z.forceSinglePass===!1?(z.side=Gt,z.needsUpdate=!0,y.renderBufferDirect($,N,k,z,R,de),z.side=Or,z.needsUpdate=!0,y.renderBufferDirect($,N,k,z,R,de),z.side=$t):y.renderBufferDirect($,N,k,z,R,de),R.onAfterRender(y,N,$,k,z,de)}function ri(R,N,$){N.isScene!==!0&&(N=Ht);let k=V.get(R),z=b.state.lights,de=b.state.shadowsArray,ge=z.state.version,ue=ie.getParameters(R,z.state,de,N,$,b.state.lightProbeGridArray),xe=ie.getProgramCacheKey(ue),Te=k.programs;k.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;k.envMap=re.get(R.envMap||k.environment,Ie),k.envMapRotation=k.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Te===void 0&&(R.addEventListener("dispose",xn),Te=new Map,k.programs=Te);let Oe=Te.get(xe);if(Oe!==void 0){if(k.currentProgram===Oe&&k.lightsStateVersion===ge)return Yc(R,ue),Oe}else ue.uniforms=ie.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,$,ue),R.onBeforeCompile(ue,y),Oe=ie.acquireProgram(ue,xe),Te.set(xe,Oe),k.uniforms=ue.uniforms;let Se=k.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Se.clippingPlanes=we.uniform),Yc(R,ue),k.needsLights=Xm(R),k.lightsStateVersion=ge,k.needsLights&&(Se.ambientLightColor.value=z.state.ambient,Se.lightProbe.value=z.state.probe,Se.sunLights.value=z.state.sun,Se.sunLightShadows.value=z.state.sunShadow,Se.directionalLights.value=z.state.directional,Se.directionalLightShadows.value=z.state.directionalShadow,Se.spotLights.value=z.state.spot,Se.spotLightShadows.value=z.state.spotShadow,Se.rectAreaLights.value=z.state.rectArea,Se.ltc_1.value=z.state.rectAreaLTC1,Se.ltc_2.value=z.state.rectAreaLTC2,Se.pointLights.value=z.state.point,Se.pointLightShadows.value=z.state.pointShadow,Se.hemisphereLights.value=z.state.hemi,Se.sunShadowMatrix.value=z.state.sunShadowMatrix,Se.sunShadowCascade.value=z.state.sunShadowCascade,Se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Se.spotLightMatrix.value=z.state.spotLightMatrix,Se.spotLightMap.value=z.state.spotLightMap,Se.pointShadowMatrix.value=z.state.pointShadowMatrix),k.lightProbeGrid=b.state.lightProbeGridArray.length>0,k.currentProgram=Oe,k.uniformsList=null,Oe}function Kc(R){if(R.uniformsList===null){let N=R.currentProgram.getUniforms();R.uniformsList=$r.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function Yc(R,N){let $=V.get(R);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function zm(R,N){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;g.setFromMatrixPosition(N.matrixWorld);for(let $=0,k=R.length;$<k;$++){let z=R[$];if(z.texture!==null&&z.boundingBox.containsPoint(g))return z}return null}function Vm(R,N,$,k,z){N.isScene!==!0&&(N=Ht),Y.resetTextureUnits();let de=N.fog,ge=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,ue=W===null?y.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:dt.workingColorSpace,xe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Te=re.get(k.envMap||ge,xe),Ie=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Oe=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Se=!!$.morphAttributes.position,qe=!!$.morphAttributes.normal,vt=!!$.morphAttributes.color,ct=fn;k.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ct=y.toneMapping);let tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ut=tt!==void 0?tt.length:0,me=V.get(k),Ft=b.state.lights;if(Ke===!0&&(ot===!0||R!==K)){let at=R===K&&k.id===X;we.setState(k,R,at)}let Xe=!1;k.version===me.__version?(me.needsLights&&me.lightsStateVersion!==Ft.state.version||me.outputColorSpace!==ue||z.isBatchedMesh&&me.batching===!1||!z.isBatchedMesh&&me.batching===!0||z.isBatchedMesh&&me.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&me.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&me.instancing===!1||!z.isInstancedMesh&&me.instancing===!0||z.isSkinnedMesh&&me.skinning===!1||!z.isSkinnedMesh&&me.skinning===!0||z.isInstancedMesh&&me.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&me.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&me.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&me.instancingMorph===!1&&z.morphTexture!==null||me.envMap!==Te||k.fog===!0&&me.fog!==de||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==we.numPlanes||me.numIntersection!==we.numIntersection)||me.vertexAlphas!==Ie||me.vertexTangents!==Oe||me.morphTargets!==Se||me.morphNormals!==qe||me.morphColors!==vt||me.toneMapping!==ct||me.morphTargetsCount!==Ut||!!me.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Xe=!0):(Xe=!0,me.__version=k.version);let Qt=me.currentProgram;Xe===!0&&(Qt=ri(k,N,z),D&&k.isNodeMaterial&&D.onUpdateProgram(k,Qt,me));let Sn=!1,Gn=!1,Cr=!1,Je=Qt.getUniforms(),gt=me.uniforms;if(T.useProgram(Qt.program)&&(Sn=!0,Gn=!0,Cr=!0),k.id!==X&&(X=k.id,Gn=!0),me.needsLights){let at=zm(b.state.lightProbeGridArray,z);me.lightProbeGrid!==at&&(me.lightProbeGrid=at,Gn=!0)}if(Sn||K!==R){T.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Je.setValue(H,"projectionMatrix",R.projectionMatrix),Je.setValue(H,"viewMatrix",R.matrixWorldInverse);let zn=Je.map.cameraPosition;zn!==void 0&&zn.setValue(H,ut.setFromMatrixPosition(R.matrixWorld)),C.logarithmicDepthBuffer&&Je.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Je.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,Gn=!0,Cr=!0)}if(me.needsLights&&(Ft.state.sunShadowMap.length>0&&Je.setValue(H,"sunShadowMap",Ft.state.sunShadowMap,Y),Ft.state.directionalShadowMap.length>0&&Je.setValue(H,"directionalShadowMap",Ft.state.directionalShadowMap,Y),Ft.state.spotShadowMap.length>0&&Je.setValue(H,"spotShadowMap",Ft.state.spotShadowMap,Y),Ft.state.pointShadowMap.length>0&&Je.setValue(H,"pointShadowMap",Ft.state.pointShadowMap,Y)),z.isSkinnedMesh){Je.setOptional(H,z,"bindMatrix"),Je.setOptional(H,z,"bindMatrixInverse");let at=z.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),Je.setValue(H,"boneTexture",at.boneTexture,Y))}z.isBatchedMesh&&(Je.setOptional(H,z,"batchingTexture"),Je.setValue(H,"batchingTexture",z._matricesTexture,Y),Je.setOptional(H,z,"batchingIdTexture"),Je.setValue(H,"batchingIdTexture",z._indirectTexture,Y),Je.setOptional(H,z,"batchingColorTexture"),z._colorsTexture!==null&&Je.setValue(H,"batchingColorTexture",z._colorsTexture,Y));let kn=$.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&O.update(z,$,Qt),(Gn||me.receiveShadow!==z.receiveShadow)&&(me.receiveShadow=z.receiveShadow,Je.setValue(H,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(gt.envMapIntensity.value=N.environmentIntensity),gt.dfgLUT!==void 0&&(gt.dfgLUT.value=Bx()),Gn){if(Je.setValue(H,"toneMappingExposure",y.toneMappingExposure),me.needsLights&&Wm(gt,Cr),de&&k.fog===!0&&be.refreshFogUniforms(gt,de),be.refreshMaterialUniforms(gt,k,ee,q,b.state.transmissionRenderTarget[R.id]),me.needsLights&&me.lightProbeGrid){let at=me.lightProbeGrid;gt.probesSH.value=at.texture,gt.probesMin.value.copy(at.boundingBox.min),gt.probesMax.value.copy(at.boundingBox.max),gt.probesResolution.value.copy(at.resolution)}$r.upload(H,Kc(me),gt,Y)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&($r.upload(H,Kc(me),gt,Y),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Je.setValue(H,"center",z.center),Je.setValue(H,"modelViewMatrix",z.modelViewMatrix),Je.setValue(H,"normalMatrix",z.normalMatrix),Je.setValue(H,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let at=k.uniformsGroups;for(let zn=0,Pr=at.length;zn<Pr;zn++){let Zc=at[zn];ne.update(Zc,Qt),ne.bind(Zc,Qt)}}return Qt}function Wm(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.sunLights.needsUpdate=N,R.sunLightShadows.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function Xm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,N,$){let k=V.get(R);k.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),V.get(R.texture).__webglTexture=N,V.get(R.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,N){let $=V.get(R);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(R,N=0,$=0){W=R,B=N,F=$;let k=null,z=!1,de=!1;if(R){let ue=V.get(R);if(ue.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(H.FRAMEBUFFER,ue.__webglFramebuffer),Q.copy(R.viewport),ve.copy(R.scissor),he=R.scissorTest,T.viewport(Q),T.scissor(ve),T.setScissorTest(he),X=-1;return}else if(ue.__webglFramebuffer===void 0)Y.setupRenderTarget(R);else if(ue.__hasExternalTextures)Y.rebindTextures(R,V.get(R.texture).__webglTexture,V.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ie=R.depthTexture;if(ue.__boundDepthTexture!==Ie){if(Ie!==null&&V.has(Ie)&&(R.width!==Ie.image.width||R.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(R)}}let xe=R.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(de=!0);let Te=V.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Te[N])?k=Te[N][$]:k=Te[N],z=!0):R.samples>0&&Y.useMultisampledRTT(R)===!1?k=V.get(R).__webglMultisampledFramebuffer:Array.isArray(Te)?k=Te[$]:k=Te,Q.copy(R.viewport),ve.copy(R.scissor),he=R.scissorTest}else Q.copy(_e).multiplyScalar(ee).floor(),ve.copy(Ve).multiplyScalar(ee).floor(),he=Mt;if($!==0&&(k=U),T.bindFramebuffer(H.FRAMEBUFFER,k)&&T.drawBuffers(R,k),T.viewport(Q),T.scissor(ve),T.setScissorTest(he),z){let ue=V.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+N,ue.__webglTexture,$)}else if(de){let ue=N;for(let xe=0;xe<R.textures.length;xe++){let Te=V.get(R.textures[xe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+xe,Te.__webglTexture,$,ue)}}else if(R!==null&&$!==0){let ue=V.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ue.__webglTexture,$)}X=-1};function qc(R){let N=V.get(R);return(N.__readFormat!==R.format||N.__readType!==R.type)&&(N.__readFormat=R.format,N.__readType=R.type,N.__formatReadable=C.textureFormatReadable(R.format),N.__typeReadable=C.textureTypeReadable(R.type)),N}this.readRenderTargetPixels=function(R,N,$,k,z,de,ge,ue=0){if(!(R&&R.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe){T.bindFramebuffer(H.FRAMEBUFFER,xe);try{let Te=R.textures[ue],Ie=Te.format,Oe=Te.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ue);let Se=qc(Te);if(Se.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-k&&$>=0&&$<=R.height-z&&H.readPixels(N,$,k,z,le.convert(Ie),le.convert(Oe),de)}finally{let Te=W!==null?V.get(W).__webglFramebuffer:null;T.bindFramebuffer(H.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(R,N,$,k,z,de,ge,ue=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(xe=xe[ge]),xe)if(N>=0&&N<=R.width-k&&$>=0&&$<=R.height-z){T.bindFramebuffer(H.FRAMEBUFFER,xe);let Te=R.textures[ue],Ie=Te.format,Oe=Te.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ue);let Se=qc(Te);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,qe),H.bufferData(H.PIXEL_PACK_BUFFER,de.byteLength,H.STREAM_READ),H.readPixels(N,$,k,z,le.convert(Ie),le.convert(Oe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let vt=W!==null?V.get(W).__webglFramebuffer:null;T.bindFramebuffer(H.FRAMEBUFFER,vt);let ct=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await mu(H,ct,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,qe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,de),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(qe),H.deleteSync(ct),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,N=null,$=0){let k=Math.pow(2,-$),z=Math.floor(R.image.width*k),de=Math.floor(R.image.height*k),ge=N!==null?N.x:0,ue=N!==null?N.y:0;Y.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,ge,ue,z,de),T.unbindTexture()},this.copyTextureToTexture=function(R,N,$=null,k=null,z=0,de=0){let ge,ue,xe,Te,Ie,Oe,Se,qe,vt,ct=R.isCompressedTexture?R.mipmaps[de]:R.image;if($!==null)ge=$.max.x-$.min.x,ue=$.max.y-$.min.y,xe=$.isBox3?$.max.z-$.min.z:1,Te=$.min.x,Ie=$.min.y,Oe=$.isBox3?$.min.z:0;else{let gt=Math.pow(2,-z);ge=Math.floor(ct.width*gt),ue=Math.floor(ct.height*gt),R.isDataArrayTexture?xe=ct.depth:R.isData3DTexture?xe=Math.floor(ct.depth*gt):xe=1,Te=0,Ie=0,Oe=0}k!==null?(Se=k.x,qe=k.y,vt=k.z):(Se=0,qe=0,vt=0);let tt=le.convert(N.format),Ut=le.convert(N.type),me;N.isData3DTexture?(Y.setTexture3D(N,0),me=H.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Y.setTexture2DArray(N,0),me=H.TEXTURE_2D_ARRAY):(Y.setTexture2D(N,0),me=H.TEXTURE_2D),T.activeTexture(H.TEXTURE0),T.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(H.UNPACK_ALIGNMENT,N.unpackAlignment);let Ft=T.getParameter(H.UNPACK_ROW_LENGTH),Xe=T.getParameter(H.UNPACK_IMAGE_HEIGHT),Qt=T.getParameter(H.UNPACK_SKIP_PIXELS),Sn=T.getParameter(H.UNPACK_SKIP_ROWS),Gn=T.getParameter(H.UNPACK_SKIP_IMAGES);T.pixelStorei(H.UNPACK_ROW_LENGTH,ct.width),T.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ct.height),T.pixelStorei(H.UNPACK_SKIP_PIXELS,Te),T.pixelStorei(H.UNPACK_SKIP_ROWS,Ie),T.pixelStorei(H.UNPACK_SKIP_IMAGES,Oe);let Cr=R.isDataArrayTexture||R.isData3DTexture,Je=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){let gt=V.get(R),kn=V.get(N),at=V.get(gt.__renderTarget),zn=V.get(kn.__renderTarget);T.bindFramebuffer(H.READ_FRAMEBUFFER,at.__webglFramebuffer),T.bindFramebuffer(H.DRAW_FRAMEBUFFER,zn.__webglFramebuffer);for(let Pr=0;Pr<xe;Pr++)Cr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,V.get(R).__webglTexture,z,Oe+Pr),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,V.get(N).__webglTexture,de,vt+Pr)),H.blitFramebuffer(Te,Ie,ge,ue,Se,qe,ge,ue,H.DEPTH_BUFFER_BIT,H.NEAREST);T.bindFramebuffer(H.READ_FRAMEBUFFER,null),T.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(z!==0||R.isRenderTargetTexture||V.has(R)){let gt=V.get(R),kn=V.get(N);T.bindFramebuffer(H.READ_FRAMEBUFFER,L),T.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let at=0;at<xe;at++)Cr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.__webglTexture,z,Oe+at):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,z),Je?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,kn.__webglTexture,de,vt+at):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,kn.__webglTexture,de),z!==0?H.blitFramebuffer(Te,Ie,ge,ue,Se,qe,ge,ue,H.COLOR_BUFFER_BIT,H.NEAREST):Je?H.copyTexSubImage3D(me,de,Se,qe,vt+at,Te,Ie,ge,ue):H.copyTexSubImage2D(me,de,Se,qe,Te,Ie,ge,ue);T.bindFramebuffer(H.READ_FRAMEBUFFER,null),T.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Je?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(me,de,Se,qe,vt,ge,ue,xe,tt,Ut,ct.data):N.isCompressedArrayTexture?H.compressedTexSubImage3D(me,de,Se,qe,vt,ge,ue,xe,tt,ct.data):H.texSubImage3D(me,de,Se,qe,vt,ge,ue,xe,tt,Ut,ct):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,de,Se,qe,ge,ue,tt,Ut,ct.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,de,Se,qe,ct.width,ct.height,tt,ct.data):H.texSubImage2D(H.TEXTURE_2D,de,Se,qe,ge,ue,tt,Ut,ct);T.pixelStorei(H.UNPACK_ROW_LENGTH,Ft),T.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xe),T.pixelStorei(H.UNPACK_SKIP_PIXELS,Qt),T.pixelStorei(H.UNPACK_SKIP_ROWS,Sn),T.pixelStorei(H.UNPACK_SKIP_IMAGES,Gn),de===0&&N.generateMipmaps&&H.generateMipmap(me),T.unbindTexture()},this.initRenderTarget=function(R){V.get(R).__webglFramebuffer===void 0&&Y.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Y.setTextureCube(R,0):R.isData3DTexture?Y.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Y.setTexture2DArray(R,0):Y.setTexture2D(R,0),T.unbindTexture()},this.resetState=function(){B=0,F=0,W=null,T.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(n),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Gx=120,kx=.6,vd=e=>{let n=Ri(ht.fog);return Ri(e).map((t,r)=>t/n[r])},ul=e=>`vec3(${e.map(n=>n.toFixed(4)).join(", ")})`,zx=vd(ht.hazeSun),Vx=vd(ht.hazeShade),gd=e=>Ri(e).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4),Wx=gd(ht.hazeLand).map((e,n)=>e/gd(ht.fog)[n]),Xx=Fu-1,fl=Object.freeze({from:1800,to:3800,by:.65});var xd=`
vec3 hazeTint( vec3 fogCol, vec3 dir ) {
  float toSun = dot( dir, hazeSunDir ) * 0.5 + 0.5;
  return fogCol * mix( ${ul(Vx)}, ${ul(zx)}, toSun * toSun );
}
`,Sd="uniform vec3 hazeSunDir;",$x=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogRay;
#endif
`,Kx=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  // From the camera to here, in world directions (the view's rotation undone).
  vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif
`;function Yx(){return`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogRay;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
  ${Sd}
  ${xd}
#endif
`}var qx=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float hazeDensity = fogDensity;
  #else
    float hazeDensity = fogNear;
    #ifdef READABLE
      hazeDensity = min( hazeDensity, fogFar );
    #endif
  #endif
  float hazeDist = length( vFogRay );
  vec3 hazeDir = vFogRay / max( hazeDist, 1e-3 );
  float hazeY = max( 0.0, cameraPosition.y + 0.5 * vFogRay.y );
  float hazeThin = 1.0 - ${kx.toFixed(3)} * ( 1.0 - exp2( - hazeY / ${Gx.toFixed(1)} ) );
  float hazeD = hazeDensity * hazeThin * hazeDist;
  float fogFactor = 1.0 - exp( - hazeD * hazeD );
  // (The land's own haze colour, gone as the day turns misty: hazeLand.)
  #ifdef FOG_EXP2
    float hazeMist = 0.0;
  #else
    float hazeMist = clamp( ( fogNear / max( fogFar, 1e-9 ) - 1.0 ) / ${Xx.toFixed(3)}, 0.0, 1.0 );
  #endif
  float hazeBack = max( hazeMist, ${fl.by.toFixed(3)} * smoothstep( ${fl.from.toFixed(1)}, ${fl.to.toFixed(1)}, hazeDist ) );
  // (Water that mirrors the sky - the sea - takes the sky's: HAZE_SKY.)
  #ifdef HAZE_SKY
    hazeBack = 1.0;
  #endif
  vec3 hazeOnLand = hazeTint( fogColor, hazeDir ) * mix( ${ul(Wx)}, vec3( 1.0 ), hazeBack );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeOnLand, fogFactor );
#endif
`,Ui=null;function kA(e){if(!Ui){Ui=e.clone().normalize(),Le.fog_pars_vertex=$x,Le.fog_vertex=Kx,Le.fog_pars_fragment=Yx(),Le.fog_fragment=qx;for(let n of[...Object.values(nn??{}).map(t=>t?.uniforms),ce?.fog])n?.fogColor&&(n.hazeSunDir={value:Ui.clone()})}}var zA=()=>Ui;function VA(){return`${Sd}
${xd}`}var WA=e=>({value:e.clone().normalize()}),XA=.5,Lo=1,dl=new Set;function $A(e){Lo=e;for(let n of dl){let t=n.deref();t?t.setHaze(t.times,t.readable):dl.delete(n)}}var _d=class e extends Ns{constructor(n,t){super(n,t*Lo,t*Lo),this.isHazeFog=!0,this.fair=t,this.times=1,this.readable=1,dl.add(new WeakRef(this))}setHaze(n,t=1){this.times=n,this.readable=t,this.near=this.fair*n*Lo,this.far=this.fair*Math.min(n,t)*Lo}get density(){return this.near}clone(){return new e(this.color,this.fair)}};var rn=["standard","medium","high","ultra"],Nt={standard:"Very low",medium:"Low",high:"Standard",ultra:"Medium"},Zx={standard:"Standard",medium:"Medium",high:"High",ultra:"Ultra"};function YA(e,n){let t=e?.setting??e?.level;return n||!rn.includes(t)?"":`The graphics settings have new names - your ${Zx[t]} is now called ${Nt[t]}, the same picture. Very low, Low, Standard and Medium today; a new High and Ultra come later.`}var jx="medium",hl=rn.at(-1),pr=e=>rn.indexOf(e),qr=(e,n)=>pr(e)>pr(n),Yr=e=>rn.includes(e);function $n(e={}){let n=e&&typeof e=="object"?e:{},t=n.level==="standard"?"standard":n.level===void 0?null:"medium",r=Yr(n.highest)?n.highest:hl,o=Yr(n.setting)?n.setting:t??jx;return qr(o,r)&&(o=r),{setting:o,highest:r,fixed:n.fixed===!0||n.valve===!1}}function Do(e,{setting:n,highest:t,fixed:r}){let o={...e&&typeof e=="object"?e:{},setting:n,highest:t===hl?null:t,fixed:!!r};return o.level=n==="standard"?"standard":"high",o}function Io(e,n){let t=$n(e);return Yr(n)?Do(e,{...t,setting:n,highest:qr(n,t.highest)?n:t.highest}):Do(e,t)}function qA(e,n){let t=$n(e);return Yr(n)?Do(e,{...t,highest:n,setting:qr(t.setting,n)?n:t.setting}):Do(e,t)}function ZA(e,n){return Do(e,{...$n(e),fixed:!!n})}function Ed(e,n=hl){let t=pr(e);return t<0||t>=pr(n)?rn[0]:rn[t+1]}function Md(e,n){let t=o=>o.first?100:o.of==="effects"?99:o.of==="picture"?-1:pr(o.of),r=o=>o.of==="picture"||o.of==="effects"||o.of!=="standard"&&Yr(o.of)&&!qr(o.of,e);return n.filter(r).sort((o,i)=>t(i)-t(o)||o.order-i.order)}function jA({built:e,steps:n=[],shed:t=0,scale:r=1}){let o=Qx({built:e,steps:n,shed:t}),i=n.slice(0,t).some(s=>s.of===o),a=`${Nt[e]??e}${o!==e?` \u2192 ${Nt[o]}`:""}${i?" (reduced)":""}`;return r<1?`${a}, picture ${Math.round(r*100)}%`:a}function Qx({built:e,steps:n=[],shed:t=0}){let r=n.slice(0,t),o=e;for(;qr(o,"medium");){let i=n.filter(a=>a.of===o);if(!i.length||!i.every(a=>r.includes(a)))break;o=rn[pr(o)-1]}return o}function QA(e,n){return e.filter(t=>t.of!=="picture"&&qr(t.of,n)).length}function JA(e,n){if(!Number.isInteger(n)||n<1||n>e.length)return null;let t=e[n-1];if(t.of==="picture"||!Yr(t.of)||e.filter(i=>i.of===t.of).at(-1)!==t)return null;let o=rn[pr(t.of)-1];return o&&o!=="standard"?{upper:t.of,lower:o}:null}function eR({upper:e,lower:n}){return`The graphics keep switching between ${Nt[e]} and ${Nt[n]} on this PC. Make ${Nt[n]} the highest setting?`}function tR({built:e,fixed:n=!1,spent:t=!0,next:r="standard"}){return n?"slow picture":e==="standard"||!t?"":r==="standard"?`G for ${Nt.standard}`:`${Nt.standard} in Settings`}function nR({upper:e,lower:n}){return`Kept switching ${Nt[e]} \u2194 ${Nt[n]}: ${Nt[n]} as the highest setting would suit this PC`}var Jx=1800*1e3;function Td(e,n=null,t=Date.now(),r=""){let o=e??{},i="",a=new URLSearchParams(r).get("graphics");if(rn.includes(a))o=Io(o,a),i=`Started on ${Nt[a]} graphics - G changes it`;else{let l=$n(o),c=n&&typeof n=="object"&&n.setting===l.setting&&Number.isFinite(n.at)&&t-n.at>=0&&t-n.at<Jx,u=rn[rn.indexOf(l.setting)-1];c&&u&&(o={...Io(o,u),highest:o?.highest??null},i=`${Nt[l.setting]} didn't finish starting last time on this PC - started on ${Nt[u]}. G to try ${Nt[l.setting]} again`)}let s=$n(o).setting;return{graphics:o,setting:s,changed:o!==e,note:{setting:s,at:t},message:i}}var Uo=Td(Bt("graphics",{}),Bt("startGuard",null),Date.now(),typeof location>"u"?"":location.search);Uo.changed&&_o("graphics",Uo.graphics);_o("startGuard",Uo.note);if(typeof location<"u"&&/[?&]graphics=/.test(location.search)){let e=new URL(location.href);e.searchParams.delete("graphics"),history.replaceState(history.state,"",e)}var cR=Uo.message;function fR(){_o("startGuard",null)}var lt=Uo.setting,Pe=lt!=="standard",wt=lt==="high"||lt==="ultra",At=lt==="ultra",Lt=typeof window<"u"&&!!window.pocket;function eS(){return $n(Bt("graphics",{}))}function uR(){let e=eS();return Ed(e.setting,e.highest)}function dR(e){_o("graphics",Io(Bt("graphics",{}),e)),location.reload()}var Ni={ultra:300,high:300,medium:220,standard:150,least:100},No={camera:{ultra:80,high:70,medium:55,standard:50},close:50,give:8},wd=20,tS=.6;function Ad(e,n=tS){return Object.fromEntries(Object.entries(e).map(([t,r])=>[t,typeof r=="number"?Math.round(r*n):r]))}var pl={ultra:120,high:45},nS=10,Rd={ultra:120,high:140},yd={ultra:40,high:36},Cd={ultra:!0},Pd={ultra:!0,high:!0},bd={bin:25,band:12};function rS(e,n,{bin:t=bd.bin,band:r=bd.band}={}){let o=new Uint8Array(e.length);if(!n?.length||!e.length)return o;let i=e.map(([l,c])=>{let u={d:1/0,s:0,side:1},f=0;for(let d=0;d<Math.max(1,n.length-1);d++){let[h,_]=n[d],[E,p]=n[d+1]??n[d],m=E-h,v=p-_,S=Math.hypot(m,v),g=S>0?Math.max(0,Math.min(1,((l-h)*m+(c-_)*v)/(S*S))):0,M=h+m*g,b=_+v*g,w=Math.hypot(l-M,c-b);w<u.d&&(u={d:w,s:f+S*g,side:m*(c-_)-v*(l-h)>=0?1:-1}),f+=S}return u}),a=new Map,s=(l,c)=>`${l}:${c}`;for(let l of i){let c=s(l.side,Math.floor(l.s/t));a.set(c,Math.min(a.get(c)??1/0,l.d))}return i.forEach((l,c)=>{let u=Math.floor(l.s/t),f=1/0;for(let d of[u-1,u,u+1])f=Math.min(f,a.get(s(l.side,d))??1/0);l.d<=f+r&&(o[c]=1)}),o}var oS=19;function Ld(e,[n,t],r,{distance:o=pl.high,give:i=nS,front:a=null,frontDistance:s=0,max:l=1/0,always:c=null,ahead:u=null,behind:f=oS}={}){let d=u?.dir?Math.hypot(u.dir[0],u.dir[1]):0,[h,_]=d>1e-6?[u.dir[0]/d,u.dir[1]/d]:[0,0],E=[],p=e.length/2,m=new Uint8Array(p),v=[];for(let S=0;S<p;S++){if(c?.[S]){m[S]=1;continue}let g=Math.hypot(e[S*2]-n,e[S*2+1]-t),M=r[S]===1;if(d>1e-6){let x=(e[S*2]-n)*h+(e[S*2+1]-t)*_;if(M?x<-f-i/2:x<-f+i/2)continue}let b=a?.[S]?Math.max(o,s):o;b>0&&(M?g<=b+i/2:g<b-i/2)&&(m[S]=1,b>o&&!(M?g<=o+i/2:g<o-i/2)&&v.push([g,S]))}if(v.length>l){v.sort((S,g)=>S[0]-g[0]);for(let[,S]of v.slice(Math.max(0,l)))m[S]=0}for(let S=0;S<p;S++)r[S]===1!=(m[S]===1)&&(r[S]=m[S],E.push(S));return E}function ml(e,{far:n=!1,close:t=!1,boughs:r=!0}={},{nearOnly:o=!1,plain:i=!1,worn:a=!1}={}){return e==="far"?n:n?!1:e==="limbs"||e==="cardsClose"||e==="core"?t:i?!t&&!r:a?e==="cards"?!t&&r:t||r:e==="cards"||o?!t:!0}var wn={on:{high:!0},sides:6,toward:1,spread:60,reach:3,least:14,cover:.8,near:40,give:10};function Dd(e,{facing:n=null,sides:t=wn.sides,toward:r=wn.toward,spread:o=wn.spread,reach:i=wn.reach,least:a=wn.least,cover:s=wn.cover}={}){let l=e.length/4,c=new Uint8Array(l),u=a;for(let v=0;v<l;v++)u=Math.max(u,e[v*4+3]*i);let f=u,d=new Map,h=(v,S)=>v*73856093+S*19349663;for(let v=0;v<l;v++){let S=h(Math.floor(e[v*4]/f),Math.floor(e[v*4+1]/f));d.has(S)?d.get(S).push(v):d.set(S,[v])}let _=n?.length?n:null,E=o*Math.PI/180,p=_?r:t,m=_?rS(Array.from({length:l},(v,S)=>[e[S*4],e[S*4+1]]),_):null;for(let v=0;v<l;v++){if(m?.[v])continue;let[S,g,M,b]=[e[v*4],e[v*4+1],e[v*4+2],e[v*4+3]],w=Math.max(a,b*i),x=_?iS(S,g,_):null,A=x?Math.atan2(x[1]-g,x[0]-S):0;if(x&&Math.hypot(x[0]-S,x[1]-g)<1e-6)continue;let y=new Uint8Array(p),P=0,D=Math.floor(S/f),U=Math.floor(g/f);for(let L=D-1;L<=D+1&&P<p;L++)for(let I=U-1;I<=U+1&&P<p;I++)for(let B of d.get(h(L,I))??[]){if(B===v||e[B*4+2]<M*s)continue;let F=e[B*4]-S,W=e[B*4+1]-g,X=Math.hypot(F,W);if(X>w||X===0)continue;let K;if(_){let Q=Math.atan2(Math.sin(Math.atan2(W,F)-A),Math.cos(Math.atan2(W,F)-A));if(Math.abs(Q)>E)continue;K=Math.min(p-1,Math.floor((Q+E)/(2*E)*p))}else K=Math.floor((Math.atan2(W,F)+Math.PI)/(Math.PI*2)*t)%t;y[K]||(y[K]=1,P++)}P===p&&(c[v]=1)}return c}function iS(e,n,t){let r=null,o=1/0;for(let i=0;i<t.length;i++){let[a,s]=t[i],[l,c]=t[i+1]??t[i],u=l-a,f=c-s,d=u*u+f*f,h=d>0?Math.max(0,Math.min(1,((e-a)*u+(n-s)*f)/d)):0,_=a+u*h,E=s+f*h,p=(e-_)**2+(n-E)**2;p<o&&([r,o]=[[_,E],p])}return r}function Id(e,n,t,r,{near:o=wn.near,give:i=wn.give}={}){let a=[];n=(n??[]).filter(l=>l?.length);let s=e.length/2;for(let l=0;l<s;l++){if(!t[l])continue;let c=1/0;for(let d of n)c=Math.min(c,Ud(e[l*2],e[l*2+1],d));let u=r[l]===1,f=u?c<=o+i/2:c<o-i/2;f!==u&&(r[l]=f?1:0,a.push(l))}return a}function Ud(e,n,t){let r=1/0;for(let o=0;o<t.length;o++){let[i,a]=t[o],s=t[o+1],l;if(!s)l=(e-i)**2+(n-a)**2;else{let[c,u]=s,f=c-i,d=u-a,h=f*f+d*d,_=h>0?Math.max(0,Math.min(1,((e-i)*f+(n-a)*d)/h)):0;l=(e-i-f*_)**2+(n-a-d*_)**2}l<r&&(r=l)}return Math.sqrt(r)}function gl(e,n,t,{distance:r=Ni.medium,hysteresis:o=wd,never:i=null,shrubs:a=null,only:s=null}={}){let l=[];if(n=(n??[]).filter(h=>h?.length),!n.length)return l;let c=r+o/2,u=r-o/2,f=e.length/2,d=n[0][0];for(let h=0;h<f;h++){let _=t[h]===1,E=!1;if(a?.flags[h])E=Nd(e,h,d[0],d[1],_,a,r);else{if(s==="shrubs")continue;if(!i?.[h]){let p=1/0;for(let m of n)p=Math.min(p,Ud(e[h*2],e[h*2+1],m));E=_?p>=u:p>c}}E!==_&&(t[h]=E?1:0,l.push(h))}return l}function Nd(e,n,t,r,o,i,a){return Math.hypot(e[n*2]-t,e[n*2+1]-r)>Math.min(i.front?.[n]?i.camera:i.close,a)+(o?-1:1)*(No.give/2)}function Fd(e,n,t,r,o,i=1/0){let a=e.length/2;for(let s=0;s<a;s++)if(o.flags[s]&&Nd(e,s,t,r,n[s]===1,o,i)!==(n[s]===1))return!0;return!1}function Od(e,n,t,r,{distance:o=Ni.medium,hysteresis:i=wd,skip:a=null}={}){let s=o-i,l=s*s,c=e.length/2;for(let u=0;u<c;u++){if(n[u]!==1||a?.[u])continue;let f=e[u*2]-t,d=e[u*2+1]-r;if(f*f+d*d<l)return!0}return!1}function Hd({cut:e=!1,newPlan:n=!1,tooClose:t=!1}={}){return e||n||t}function _l(e,n){return n?.length?Array.isArray(n[0]?.[0])?[[e],...n]:[[e],n]:[[e]]}var vl={bark:{full:14,fade:28,depth:.05,cracks:.55,lean:1.3},leaves:{full:45,fade:72,through:.08,behind:.05,glint:.04,shade:.4}};var Zr=[{id:"grade",label:"Warm colour and vignette",cost:"light",help:"A slightly warmer colour over the whole picture with a little more contrast, and the corners a touch darker, as a camera sees it."},{id:"ao",label:"Ambient occlusion",cost:"heavy",step:"ambient occlusion",heavy:!0,help:"A soft shade where things meet the ground near you - the foot of a trunk, under a bunker's lip, along a wall - so they sit in it rather than float."},{id:"fxaa",label:"Smooth edges (FXAA)",cost:"light",help:"Smooths the jagged edges the picture's own smoothing misses: leaves, grass blades, thin flag poles."},{id:"sharpen",label:"Sharper picture",cost:"light",costWhen:"with any other of the picture's effects on",help:"The picture's fine detail - grass blades, leaves, the far tree line - brought back where smoothing softens it, most on the highest setting, whose picture is built up over time. Edges that are sharp already are left alone, and so is the sky."},{id:"bloom",label:"Bloom",cost:"some",step:"bloom",heavy:!0,help:"A soft glow round only the very brightest things - sun on water, the white of the ball in sunlight. Held back: nothing else glows."},{id:"sky",label:"Detailed sky",cost:"light",help:"High, thin wisps of cloud across the sky above the cumulus, and the full number of clouds. Off: a plain sky with fewer clouds."},{id:"haze",label:"Distance haze",cost:"none",help:"The air's haze, so far hills and woods fade into the sky. Off: a clearer day, the haze only right at the edge of the world."},{id:"textures",label:"Sharp ground textures",cost:"some",costWhen:"and more of the graphics card's memory",reload:!0,notOn:["standard"],help:"Grass blades and sand grains you can see on the ground near the ball, as Standard has, on Low too. A\xB2 Golf reloads to change it."},{id:"dof",label:"Blur the far distance",cost:"some",step:"the far blur",heavy:!0,help:"The far hills and woods, beyond any green, softly out of focus, as a camera focused on the hole sees them."},{id:"shafts",label:"Sun shafts and glow",cost:"heavy",costWhen:"when the sun's in the picture",step:"sun shafts",heavy:!0,notOn:["standard","medium","high"],help:"On Medium (the highest setting): rays of sunlight streaming through the leaves and round the trunks when the sun's in the picture, and a wider, softer glow round the sun's glints on water."},{id:"focus",label:"Flyover depth of field",cost:"heavy",costWhen:"only in a hole's flyover - nothing while you play",step:"flyover depth of field",heavy:!0,notOn:["standard","medium","high"],help:"On Medium (the highest setting): in a hole's flyover the camera focuses on the ball, as a film camera's would: the ball, the trees along the hole and the green ahead stay sharp, and only the grass right by the camera and the far distance go softly out of focus. Never while you're playing a shot."},{id:"taa",label:"Smooth edges over time (TAA)",cost:"some",costWhen:"in place of FXAA's",step:"smoothing over time",notOn:["standard","medium","high"],help:"On Medium (the highest setting): each frame's drawn a fraction of a pixel to one side and blended with the last few, so leaves, flag poles and far mowing stripes are smooth and never crawl. In place of FXAA while it's on."},{id:"upscale",label:"Fewer pixels, built up over time",cost:"saves",costWhen:"with Smooth edges over time on",notOn:["standard","medium","high"],help:"On Medium (the highest setting), with Smooth edges over time: the picture drawn at two-thirds of its size each way and the full-size one built up from the last few frames, each nudged a fraction of a pixel - nearly as sharp, at under half the drawing. Off: every pixel drawn every frame."},{id:"sway",label:"Camera sway",cost:"none",help:"The camera breathes very slightly, as if held, rather than standing dead still. It never moves the aim line enough to see."},{id:"evening",label:"Late-afternoon light",cost:"none",reload:!0,help:"A lower, warmer sun on the practice greens and in the Challenges: golden light, longer shadows, a warmer sky (a round and the range take their own Time of day, picked with the sky). Off: the sun higher, in the middle of the day. A\xB2 Golf reloads to change it."},{id:"hardsun",label:"Harder sunlight",cost:"none",reload:!0,help:"The sun stronger and the sky's light softer, as on a clear day: shade gets about a fifth of the light sunlit ground does rather than over half, so trees, slopes and bunker faces stand out (less so as the sun gets low, so an evening round isn't dark). Off: the softer, flatter light the game had. A\xB2 Golf reloads to change it."},{id:"grassfield",label:"Grass all over the hole",cost:"heavy",costWhen:"and a longer wait while each hole's built",reload:!0,notOn:["standard"],help:"Tufts of longer grass all over every hole's rough and long grass, as thick far out as by the ball, see-through round the ball so you can always find it. Off: tufts only by the tee and round the green. A\xB2 Golf reloads to change it."},{id:"fineleaves",label:"Finer leaves",cost:"some",costWhen:"with trees near you, and a moment longer to start",reload:!0,notOn:["standard","medium"],help:"On Standard and Medium: the trees near you drawn with more, smaller leaves - their crowns, boughs and pine sprays - so a tree close by reads as leaves, not as cards of them. Off: fewer, larger cards, as before. A\xB2 Golf reloads to change it."},{id:"leafshare",label:"Fewer leaves on far trees",cost:"spares",costWhen:"the more trees there are down the hole",notOn:["standard","medium"],help:"On Standard and Medium: a tree well down the hole is drawn with a share of its leaves - all of them within 60 m, a third by 250 m - each a little bigger, so it's as full as ever for far fewer triangles (most on Medium, where every tree of the hole is drawn at its best). Its leaves fill in a few at a time as the camera comes to it, each from nothing: no tree is swapped for another. Off: every leaf of every tree, however far."},{id:"clock",label:"Time of day from the clock",cost:"none",reload:!0,help:"The sun where it would be at this time of day on the practice greens and in the Challenges: low and soft in the morning, high at midday, low and golden in the evening (a round and the range take their own Time of day, picked with the sky). In place of Late-afternoon light while it's on. A\xB2 Golf reloads to change it."},{id:"seasons",label:"Seasons",cost:"none",reload:!0,help:"The course in today's season: fresher, lighter greens in spring, the usual deep green in summer, golds, coppers and reds in the broadleaves in autumn, duller grass and dead brown leaves in winter. A\xB2 Golf reloads to change it."},{id:"rainground",label:"Rain on the ground",cost:"some",costWhen:"only while it rains",notOn:["standard"],help:"While it rains, drops splashing on the grass all round you, and rings spreading on the puddles. (Ponds ring in the rain either way.)"},{id:"wetshine",label:"Reflections on wet ground",cost:"light",costWhen:"only after rain",reload:!0,notOn:["standard"],help:"After rain the grass and paths shine with the sky's light, most where you look along them. A\xB2 Golf reloads to change it."}],xl=Zr.map(e=>e.id),mR=Object.fromEntries(Zr.filter(e=>e.step).map(e=>[e.id,e.step])),aS={saves:"less than nothing: it saves more than half the picture's drawing",spares:"less than nothing: it spares a third or more of the trees' leaves from being drawn",none:"next to nothing (only the colours or the light change)",light:"light, about 1 to 3% of each frame",some:"some, about 4 to 8% of each frame",heavy:"heavy, about 10 to 20% of each frame"};function gR(e,n=[]){let t=Zr.find(i=>i.id===e);if(!t?.cost)return"";let r=`Typical cost: ${aS[t.cost]}${t.costWhen?`, ${t.costWhen}`:""}.`,o=t.step?sS(n,t.step):null;return o?`${r} Measured here: ${o.ms} ms a frame (${Math.round(o.share*100)}%) at Medium's slowest moment (the highest setting).`:r}function sS(e,n){for(let t of Array.isArray(e)?e:[])for(let r of t?.results??[]){let o=r?.costs?.find(i=>i.name===n);if(o&&Number.isFinite(o.ms))return o}return null}var Bd=Object.fromEntries(Zr.map(e=>[e.id,e])),Gd=typeof globalThis<"u"&&!!globalThis.pocket,lS=["textures","grassfield","fineleaves","wetshine"],Sl=["default","performance"],_R={default:"Default",performance:"Performance",custom:"Your own"};function El(e,n=Gd){return Object.fromEntries(Zr.map(t=>[t.id,e==="performance"?!t.heavy&&!(n&&lS.includes(t.id)):!0]))}var cS=(e,n=Gd)=>n||e==="standard"?"performance":"default";function kd(e,n=null){let t=xl.filter(r=>!n||zd(r,n));return Sl.find(r=>t.every(o=>!!e[o]===El(r)[o]))??"custom"}function Ml(e,n="medium"){let t=e&&typeof e=="object"?e:{},r=El(Sl.includes(t.preset)?t.preset:cS(n)),o=t.on&&typeof t.on=="object"?t.on:{},i=Object.fromEntries(xl.map(a=>[a,typeof o[a]=="boolean"?o[a]:r[a]]));return{on:i,preset:kd(i,n)}}var Fi=(e,n=null)=>({on:{...e},preset:kd(e,n)});function vR(e,n,t,r){let{on:o}=Ml(e,r);return n in Bd?Fi({...o,[n]:!!t},r):Fi(o,r)}function xR(e,n,t){return Sl.includes(n)?Fi(El(n),t):Fi(Ml(e,t).on,t)}function SR(e,n){return Zr.some(t=>t.reload&&!!e?.[t.id]!=!!n?.[t.id])}var zd=(e,n)=>!(Bd[e]?.notOn??[]).includes(n);function In(e,n){let{on:t}=Ml(e,n);return Object.fromEntries(xl.map(r=>[r,t[r]&&zd(r,n)]))}var fS=["grade","ao","fxaa","bloom","dof","shafts","focus","taa"],ER=e=>fS.some(n=>e?.[n]);var Xd="cs2",bl=2600,wl=64;function uS(e=wl,n=8,t=11){let r=t,o=()=>(r=r*16807%2147483647)/2147483647,i=Array.from({length:n*n},o),a=(c,u)=>i[(u+n)%n*n+(c+n)%n],s=new Uint8Array(e*e),l=c=>c*c*(3-2*c);for(let c=0;c<e;c++)for(let u=0;u<e;u++){let f=u/e*n,d=c/e*n,h=Math.floor(f),_=Math.floor(d),E=l(f-h),p=l(d-_),m=a(h,_)+(a(h+1,_)-a(h,_))*E,v=a(h,_+1)+(a(h+1,_+1)-a(h,_+1))*E;s[c*e+u]=Math.round((m+(v-m)*p)*255)}return s}function dS(){let e=new Xn(uS(),wl,wl,di,Yt);return e.wrapS=e.wrapT=un,e.magFilter=xt,e.minFilter=Kt,e.generateMipmaps=!0,e.needsUpdate=!0,e}var Tl=Nu({hard:In(Bt("effects",{}),lt).hardsun}),hS=Tl.sun*Math.sin(Ks*Math.PI/180)/(Tl.sun*Math.sin(Ks*Math.PI/180)+Tl.sky),Oi={csMap:{value:dS()},csDrift:{value:new Qe},csStrength:{value:0},csLo:{value:.5}},Vd=`
uniform sampler2D csMap;
uniform vec2 csDrift;
uniform float csStrength;
uniform float csLo;
`,Wd=`
if ( csStrength > 0.0 ) {
  float csN = texture2D( csMap, ( csWorld.xz - csDrift ) / ${bl.toFixed(1)} ).r;
  float csShade = smoothstep( csLo, csLo + 0.2, csN ) * min( 0.95, csStrength / ${hS.toFixed(4)} );
  reflectedLight.directDiffuse *= 1.0 - csShade;
  reflectedLight.directSpecular *= 1.0 - csShade;
}
`,$d=new Set;function RR(e){return $d.add(e),e}function yR(e,[n,t],r){let o=Oi.csDrift.value;o.x=(o.x+n*e)%bl,o.y=(o.y+t*e)%bl,Oi.csStrength.value=r;for(let i of $d)i(Oi)}function Kd(e){return Object.assign(e.uniforms,Oi),!Wd&&!Vd||(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 csWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
csWorld = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz + cameraPosition;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 csWorld;
${Vd}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${Wd}`)),e}function Yd(e,n=!1){return n||!(e>0)?0:Math.min(1,e/28)}var Hi=[],Un=[],Kn=0;function hn(e,n,t,{of:r="medium",first:o=!1}={}){let i=Hi.findIndex(a=>a.name===n);i>=0&&Hi.splice(i,1),Hi.push({order:e,name:n,apply:t,of:r,first:o}),Un=Md(lt,Hi)}function pS(){return Un.length}function IR(){return Un.map(({name:e,of:n,order:t,first:r})=>({name:e,of:n,order:t,first:r}))}function UR(){return Kn}function NR(){return Un.slice(0,Kn).map(e=>e.name)}function FR(e){for(e=Math.max(0,Math.min(pS(),e));Kn<e;)Un[Kn++].apply(!0);for(;Kn>e;)Un[--Kn].apply(!1)}function Al(e){return Un.slice(0,Kn).some(n=>n.name===e)}function OR(e,n){let t=Un.findIndex(r=>r.name===e);return t<0||t<Kn?!1:(Un[t].apply(!!n),!0)}var jd="b1",Qd={bendTime:{value:0},bendDir:{value:new Qe(1,0)},bendStrength:{value:0},bendSpeed:{value:2},bendFlutter:{value:Pe?1:0}},jr=e=>Number.isInteger(e)?`${e}.0`:`${e}`,xS=`
uniform float bendTime;
uniform vec2 bendDir;
uniform float bendStrength;
uniform float bendSpeed;
uniform float bendFlutter;
float bendHash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float bendWave(vec3 foot, float rate) {
  float along = dot(foot.xz, bendDir);
  float k = 6.2831853 / ${jr(160)};
  float gust = 0.85 + 0.15 * sin(along * k - bendTime * k * bendSpeed);
  float swing = sin(bendTime * rate - along * 0.09 + bendHash(floor(foot.xz * 2.0)) * 6.2831853);
  return bendStrength * gust * (${jr(.55)} + ${jr(1-.55)} * swing);
}
`,Jd=`
  #if defined( USE_BATCHING )
    mat4 bM = modelMatrix * batchingMatrix;
  #elif defined( USE_INSTANCING )
    mat4 bM = modelMatrix * instanceMatrix;
  #else
    mat4 bM = modelMatrix;
  #endif`,Bi=(e="")=>`
{
  ${Jd}
  vec3 bFoot = (bM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float bH = length(bM[1].xyz) * ${jr(10)};
  float bY = max(0.0, (bM * vec4(transformed, 1.0)).y - bFoot.y);
  float bT = clamp(bY / bH, 0.0, 1.0);
  vec3 bPush = vec3(bendDir.x, 0.0, bendDir.y) * (bendWave(bFoot, 1.25) * ${jr(.02)} * bH * bT * bT);
  ${e}
  transformed += inverse(mat3(bM)) * bPush;
}
`,SS=`
  float bF = bendHash(transformed.xz * 3.7 + transformed.y);
  bPush += vec3(sin(bendTime * 7.0 + bF * 6.2831853), 0.6 * sin(bendTime * 5.3 + bF * 12.0), cos(bendTime * 6.1 + bF * 9.0)) * (0.05 * bendStrength * bendFlutter);
`,ES=`
  float bHang = clamp(1.0 - bY / (bH * 0.6), 0.0, 1.0);
  bPush += vec3(bendDir.x, 0.0, bendDir.y) * (bendStrength * bHang * 0.35 * (0.6 + 0.4 * sin(bendTime * 1.7 + bendHash(bFoot.xz) * 6.2831853)));
`,Zd=`
{
  ${Jd}
  vec3 bFoot = (bM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float bY = max(0.0, transformed.y) * length(bM[1].xyz);
  float bRipple = 1.0 + 0.25 * sin(bendTime * 4.3 + bendHash(bFoot.xz) * 6.2831853 + transformed.x * 3.0);
  vec3 bPush = vec3(bendDir.x, 0.0, bendDir.y) * (bendWave(bFoot, 2.1) * bRipple * ${jr(.1)} * bY * bY);
  transformed += inverse(mat3(bM)) * bPush;
}
`,Rl={trunk:Bi(),crown:Bi(),cards:Bi(SS),strands:Bi(ES),tuft:Zd,dressing:Zd};function eh(e,n){let t=Rl[n]??"";return t&&(Object.assign(e.uniforms,Qd),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${xS}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t}`)),e}var th=!1;hn(4,"leaf flutter",e=>{th=e});var nh=new Set;function zR(e){return nh.add(e),e}function VR(e){let n=Qd;n.bendTime.value=e.time,n.bendDir.value.set(e.dir[0],e.dir[1]),n.bendStrength.value=Yd(e.gusting,e.still),n.bendSpeed.value=Math.max(2,(e.mph??0)*.447),n.bendFlutter.value=Pe&&!th?1:0;for(let t of nh)t(n);return n}var rh={trunk:{near:2,far:5,least:.25},leaves:{near:.5,far:1.5,least:0}};var MS=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];var Qr=e=>Number.isInteger(e)?`${e}.0`:`${e}`;function oh(e){return`{
    float stD = length(vViewPosition);
    if (stD < ${Qr(e.far)}) {
      float stT = clamp((stD - ${Qr(e.near)}) / ${Qr(e.far-e.near)}, 0.0, 1.0);
      float stCover = ${Qr(e.least)} + ${Qr(1-e.least)} * stT * stT * (3.0 - 2.0 * stT);
      const float stBayer[16] = float[16](${MS.map(Qr).join(", ")});
      ivec2 stP = ivec2(gl_FragCoord.xy) & 3;
      if (stCover <= (stBayer[stP.y * 4 + stP.x] + 0.5) / 16.0) discard;
    }
  }`}var TS={amount:.1,size:7,warm:[1.1,1,.6],spread:[.45,1.55],sizes:[.7,1.4]},ih="tp2",bS=new Set(["crown","cards","strands"]),pn=e=>Number.isInteger(e)?`${e}.0`:`${e}`,wS=`
  #if defined( USE_BATCHING )
    mat4 pM = modelMatrix * getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
  #elif defined( USE_INSTANCING )
    mat4 pM = modelMatrix * instanceMatrix;
  #else
    mat4 pM = modelMatrix;
  #endif`,AS="sin(p.x * k + s * 6.2832) * sin(p.y * k * 0.8 + s * 11.0) * sin(p.z * k + s * 17.0)",Gi={amount:[7.13,.37],size:[3.71,.61]};function ah(e,n){if(!bS.has(n)||!Rl[n])return e;let t=TS;return e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
    {
      ${wS}
      vec3 pFoot = (pM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      float s = fract(sin(dot(floor(pFoot.xz * 4.0), vec2(12.9898, 78.233))) * 43758.5453);
      vec3 p = position;
      float pA = fract(s * ${pn(Gi.amount[0])} + ${pn(Gi.amount[1])});
      float pS = fract(s * ${pn(Gi.size[0])} + ${pn(Gi.size[1])});
      float k = ${pn(2*Math.PI/t.size)} / mix(${pn(t.sizes[0])}, ${pn(t.sizes[1])}, pS);
      float pv = ${AS};
      vColor.rgb *= vec3(1.0) + ${pn(t.amount)} * mix(${pn(t.spread[0])}, ${pn(t.spread[1])}, pA) * pv * vec3(${t.warm.map(pn).join(", ")});
    }
    #endif
    #include <project_vertex>`),e}var Fo={sheen:.45,power:4,tint:[1,.97,.84],body:.12},sh=["ground","tuft","tuftnear","tuftfar","longgrass","nest"];var lh="gl1",RS=new Set(sh),yS=e=>RS.has(e),CS={glK:{value:new te(Fo.sheen,Fo.power,Fo.body)},glTint:{value:new te(...Fo.tint)}},ZR={value:new te(0,1,0)},PS=`
uniform vec3 glK;
uniform vec3 glTint;
float glGrass = 1.0;
`,LS=`
#if NUM_DIR_LIGHTS > 0
if ( glK.x > 0.0 || glK.z > 0.0 ) {
  vec3 glL = directionalLights[ 0 ].direction;
  vec3 glV = normalize( vViewPosition );
  vec3 glUp = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
  float glGraze = 1.0 - max( dot( glUp, glV ), 0.0 );
  float glGlance = max( dot( reflect( -glL, glUp ), glV ), 0.0 );
  float glSheen = glK.x * pow( glGlance, glK.y ) * glGraze * glGraze;
  float glLevel = dot( glV, glL ) - dot( glV, glUp ) * dot( glL, glUp );
  float glSun = dot( reflectedLight.directDiffuse, vec3( 0.2126, 0.7152, 0.0722 ) );
  reflectedLight.directDiffuse = reflectedLight.directDiffuse * ( 1.0 + glK.z * glLevel * glGrass ) + glTint * ( glSun * glSheen * glGrass );
}
#endif
`;function ch(e,n){return yS(n)&&(Object.assign(e.uniforms,CS),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${PS}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${LS}`)),e}var zt={full:60,least:250,share:.3,fade:.06,step:2,give:1,reach:4},DS=e=>{let n=Math.min(1,Math.max(0,e));return n*n*(3-2*n)};function IS(e,n=zt){return 1-(1-n.share)*DS((e-n.full)/Math.max(1,n.least-n.full))}function fh(e,n,t=zt){let r=IS(Math.max(0,e-t.step-t.give),t);return Math.min(n,Math.floor((r+t.fade)*n)+2)}function uh(e){let n=e.length;if(n<=2)return Array.from({length:n},(c,u)=>u);let t=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let c of e)for(let u=0;u<3;u++)t[u]=Math.min(t[u],c[u]),r[u]=Math.max(r[u],c[u]);let o=c=>{let u=c&1023;return u=(u|u<<16)&50331903,u=(u|u<<8)&50393103,u=(u|u<<4)&51130563,u=(u|u<<2)&153391689,u},i=e.map(c=>{let u=[0,1,2].map(f=>Math.min(1023,Math.floor((c[f]-t[f])/(r[f]-t[f]||1)*1024)));return o(u[0])+o(u[1])*2+o(u[2])*4}),a=Array.from({length:n},(c,u)=>u).sort((c,u)=>i[c]-i[u]||c-u),s=0;for(;1<<s<n;)s++;let l=[];for(let c=0;c<1<<s;c++){let u=0;for(let f=0;f<s;f++)c&1<<f&&(u|=1<<s-1-f);u<n&&l.push(a[u])}return l}function dh(e,n){let t=new Int32Array(n);for(let l=0;l<n;l++)t[l]=l;let r=l=>{for(;t[l]!==l;)t[l]=t[t[l]],l=t[l];return l},o=(l,c)=>{let u=r(l),f=r(c);u!==f&&(t[f]=u)};for(let l=0;l+2<e.length;l+=3)o(e[l],e[l+1]),o(e[l],e[l+2]);let i=new Int32Array(n).fill(-1),a=[];for(let l=0;l+2<e.length;l+=3){let c=r(e[l]);i[c]<0&&(i[c]=a.length,a.push([])),a[i[c]].push(l)}let s=new Int32Array(n);for(let l=0;l<n;l++)s[l]=i[r(l)];return{units:a.length,unitOf:s,triangles:a}}var hh="ls1",yl=e=>Number.isInteger(e)?`${e}.0`:`${e}`,zi={leafEye:{value:new te},leafShareK:{value:new Pt(zt.full,zt.least,zt.share,1)}},US=`
attribute vec4 leafPart;
uniform vec3 leafEye;
uniform vec4 leafShareK;
`,NS=`
#if defined( USE_BATCHING )
if ( leafShareK.w > 0.5 ) {
  vec3 lsFoot = ( modelMatrix * batchingMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
  float lsT = clamp( ( distance( lsFoot.xz, leafEye.xz ) - leafShareK.x ) / max( leafShareK.y - leafShareK.x, 1.0 ), 0.0, 1.0 );
  float lsShare = 1.0 - ( 1.0 - leafShareK.z ) * lsT * lsT * ( 3.0 - 2.0 * lsT );
  float lsRank = clamp( ( leafPart.w - lsShare ) / ${yl(zt.fade)}, 0.0, 1.0 );
  float lsKeep = 1.0 - lsRank * lsRank * ( 3.0 - 2.0 * lsRank );
  float lsGrow = inversesqrt( min( 1.0, lsShare + ${yl(zt.fade/2)} ) );
  transformed += leafPart.xyz * ( ${yl(zt.reach)} * ( lsGrow * lsKeep - 1.0 ) );
}
#endif
`;function ph(e,n){return n!=="cards"||(Object.assign(e.uniforms,zi),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${US}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${NS}`)),e}var ki=!0,Cl=1;function e2(e){ki!==!!e&&(ki=!!e,zi.leafShareK.value.w=ki?1:0,Cl++)}function mh(e){e?.position&&zi.leafEye.value.copy(e.position)}function Pl(e){let n=e?.index,t=e?.attributes?.position;if(!n||!t||!n.count||e.userData.leafEnds)return e;let r=t.count,o=n.array,{units:i,unitOf:a,triangles:s}=dh(o,r),l=new Float64Array(i*3),c=new Uint32Array(i);for(let v=0;v<r;v++){let S=a[v];S<0||(l[S*3]+=t.getX(v),l[S*3+1]+=t.getY(v),l[S*3+2]+=t.getZ(v),c[S]++)}let u=Array.from({length:i},(v,S)=>[l[S*3]/c[S],l[S*3+1]/c[S],l[S*3+2]/c[S]]),f=uh(u),d=new o.constructor(o.length),h=new Uint32Array(i+1),_=new Float32Array(i),E=0;f.forEach((v,S)=>{_[v]=S/i;for(let g of s[v])d[E++]=o[g],d[E++]=o[g+1],d[E++]=o[g+2];h[S+1]=E}),o.set(d),n.needsUpdate=!0;let p=new Int16Array(r*4),m=v=>Math.round(Math.max(-1,Math.min(1,v))*32767);for(let v=0;v<r;v++){let S=a[v];S<0||(p[v*4]=m((t.getX(v)-u[S][0])/zt.reach),p[v*4+1]=m((t.getY(v)-u[S][1])/zt.reach),p[v*4+2]=m((t.getZ(v)-u[S][2])/zt.reach),p[v*4+3]=m(_[S]))}return e.setAttribute("leafPart",new Ue(p,4,!0)),e.userData.leafEnds=h,e}function Ll(e){let n=e?.attributes?.position?.count??0;return e&&e.attributes.leafPart?.count!==n&&e.setAttribute("leafPart",new Ue(new Int16Array(n*4),4,!0)),e}function gh(e,n){if(!n.length||e.userData.leaves)return;let t=n.length,r=n.reduce((h,_)=>Math.max(h,_.id),0)+1,o=new Uint32Array(r),i=new Uint32Array(r),a=new Float32Array(t*3),s=new Uint32Array(t),l=n.map(h=>h.ends);n.forEach((h,_)=>{a.set([h.x,h.y,h.z],_*3),s[_]=h.id,o[h.id]=i[h.id]=h.ends[h.ends.length-1]});let c={trees:n,whole:o,sent:i,at:new te(1/0,0,0),stamp:0,shadow:!1,listed:!1,counted:0};e.userData.leaves=c;let u=(h,_)=>{let[E,p,m,v,S,g]=[h[0],h[2],h[4],h[6],h[8],h[10]],M=h[12]-_.x,b=h[14]-_.z;for(let w=0,x=0;w<t;w++,x+=3){let A=a[x],y=a[x+1],P=a[x+2],D=E*A+m*y+S*P+M,U=p*A+v*y+g*P+b,L=l[w];i[s[w]]=L[fh(Math.sqrt(D*D+U*U),L.length-1)]}c.counted++},f=e.onBeforeRender;e.onBeforeRender=function(h,_,E,p,m,...v){let S=this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects;if(f.call(this,h,_,E,p,m,...v),h?.isWebGPURenderer||m?.wireframe)return;S&&(c.listed=!1);let g=this._multiDrawCounts,M=this._indirectTexture?.image?.data;if(!g||!M)return;let b=ki&&!c.shadow,w=!1;if(b){let A=zi.leafEye.value;if((c.stamp!==Cl||A.distanceToSquared(c.at)>zt.step*zt.step)&&(c.stamp=Cl,c.at.copy(A),u(this.matrixWorld.elements,A),w=!0),c.listed&&!w)return}else if(!c.listed)return;let x=b?i:o;for(let A=0,y=this._multiDrawCount;A<y;A++){let P=M[A];P<r&&o[P]&&(g[A]=x[P])}c.listed=b};let d=e.onBeforeShadow;e.onBeforeShadow=function(...h){c.shadow=!0;try{d.apply(this,h)}finally{c.shadow=!1}}}var Eh="/textures/",Dl=["furrowed","plates","birch","plane"],Nn=Object.fromEntries(Dl.map((e,n)=>[e,n])),Il=["asphalt","concrete","gravel","wood","brick"],r2=Object.fromEntries(Il.map((e,n)=>[e,n])),Mh=[191,128,128,255];function _h(){let e=new Xn(new Uint8Array(Mh),1,1);return e.needsUpdate=!0,e}function vh(e){let n=new Uint8Array(4*e);for(let r=0;r<e;r++)n.set(Mh,r*4);let t=new zr(n,1,1,e);return t.needsUpdate=!0,t}var An={tGrass:{value:null},tSand:{value:null},tBark:{value:null},tBuilt:{value:null}};function Th(e){return e.wrapS=e.wrapT=un,e.anisotropy=wt?16:8,e.colorSpace=dn,e.generateMipmaps=!0,e.minFilter=Kt,e.magFilter=xt,e.needsUpdate=!0,e}var xh=!1,Ul=[];function Oo(){if(xh||(xh=!0,An.tGrass.value=_h(),An.tSand.value=_h(),An.tBark.value=vh(Dl.length),An.tBuilt.value=vh(Il.length),typeof document>"u"||typeof Image>"u"))return An;let e=new zs;for(let[n,t]of Lt?[["grass","tGrass"]]:[["grass","tGrass"],["sand","tSand"]])Ul.push(new Promise(r=>e.load(`${Eh}${n}.png`,o=>{An[t].value=Th(o),r()},void 0,()=>{console.warn(`Couldn't load the ${n} texture: the shader's own detail stays`),r()})));return Sh("bark",Dl,"tBark","the trunks stay plain"),Sh("built",Il,"tBuilt","paths and walls keep their shader's own detail"),An}function Sh(e,n,t,r){let o=n.map(a=>{let s=new Image;return s.src=`${Eh}${e}-${a}.png`,s.decode().then(()=>s)}),i=Promise.all(o).then(a=>{let s=a[0].naturalWidth,l=document.createElement("canvas");l.width=l.height=s;let c=l.getContext("2d",{willReadFrequently:!0}),u=new Uint8Array(s*s*4*a.length);a.forEach((d,h)=>{c.clearRect(0,0,s,s),c.drawImage(d,0,0,s,s),u.set(c.getImageData(0,0,s,s).data,h*s*s*4)});let f=new zr(u,s,s,a.length);An[t].value=Th(f)}).catch(()=>console.warn(`Couldn't load the ${e} textures: ${r}`));Ul.push(i)}function o2(){return Promise.all(Ul).then(()=>Object.values(An).map(e=>e.value).filter(Boolean))}var i2=`
  vec3 leanUv(vec3 n, vec3 viewPos, vec2 uv, vec2 lean, float k) {
    vec3 q0 = dFdx(-viewPos);
    vec3 q1 = dFdy(-viewPos);
    vec2 s0 = dFdx(uv);
    vec2 s1 = dFdy(uv);
    vec3 q1p = cross(q1, n);
    vec3 q0p = cross(n, q0);
    vec3 T = q1p * s0.x + q0p * s1.x;
    vec3 B = q1p * s0.y + q0p * s1.y;
    float det = max(dot(T, T), dot(B, B));
    float sc = det == 0.0 ? 0.0 : inversesqrt(det);
    return normalize(n + (T * lean.x + B * lean.y) * sc * k);
  }
`;var bh=["even","rings","lush"];function s2(e=1){let n=Math.imul((e|0)^24350,2654435761)>>>0;return n=(n^n>>>15)>>>0,bh[n%bh.length]}var wh={width:.8,phase:.5};var Ah="gr14",FS="vec3(0.8, 0.95, 1.02)",Jr={gWindDir:{value:[1,0]},gWindOff:{value:0},gWindK:{value:0},gWet:{value:0},gDry:{value:0},gRain:{value:0},gTime:{value:0},gFarRough:{value:[0,1,2,3]},gFarRoughK:{value:0}},OS={on:!0},HS=`
  uniform vec2 gWindDir;
  uniform float gWindOff;
  uniform float gWindK;
  uniform float gWet;
  uniform float gDry;
  uniform float gRain;
  uniform float gTime;
  uniform vec4 gFarRough;
  uniform float gFarRoughK;
`;function BS(e){let n=Fl(e?.wet),t=Fl(e?.dry)*(1-n);if(!e||e.still)return{wind:0,speed:0,dir:[1,0],wet:n,dry:t};let r=Math.max(0,e.mph??0),o=Math.min(1,Math.max(0,(r-3)/17)),i=Math.max(.6,Math.min(1.4,1+((e.gust??1)-1)*1.3)),a=Math.min(1,o*i),s=Math.max(0,e.gusting??r)*.447*.65;return{wind:a,speed:s,dir:e.dir??[1,0],wet:n,dry:t}}var Fl=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,Nl=null;function h2(e,n){let t=Nl===null?0:Math.min(.25,Math.max(0,e-Nl));Nl=e;let r=BS(n),o=Jr;o.gWindDir.value=r.dir,o.gWindOff.value+=r.speed*t,o.gWindK.value+=(r.wind-o.gWindK.value)*Math.min(1,t*1.2),o.gWindK.value<.002&&r.wind===0&&(o.gWindK.value=0),o.gWet.value=r.wet,o.gDry.value=r.dry,o.gRain.value=OS.on?Fl(n?.rain):0,o.gTime.value=e%600;for(let i of Rh)i(o);return r}var Rh=new Set;function p2(e){return Rh.add(e),e}var yh=([e,n])=>[n,-e],Ch=`
  float gHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float gNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), u.x),
               mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float gFbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * gNoise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }
  // The rough's light and dark patches: soft-edged, irregular stretches of
  // darker, lusher grass and of paler, drier grass, a few metres to twenty
  // or so across (the size they'd be from where a player stands), with
  // clumps within them. k: how strong (0 none; the rough 1, deep rough more).
  // Used by the designed holes' grass and the mapped holes' ground alike.
  vec3 gRoughPatches(vec3 grass, vec2 w, float k) {
    float big = gFbm(w * 0.07 + 41.0);
    float clump = gNoise(w * 0.45 + 7.0);
    float drift = gNoise(w * 0.16 + 3.0);
    float wobble = (clump - 0.5) * 0.14 + (drift - 0.5) * 0.1;
    float darkP = smoothstep(0.46, 0.62, big + wobble);
    float lightP = smoothstep(0.52, 0.66, 1.0 - big + wobble);
    grass *= 1.0 - k * 0.36 * darkP;
    grass *= mix(vec3(1.0), vec3(0.93, 1.0, 1.06), k * darkP);
    grass = mix(grass, grass * vec3(1.24, 1.17, 0.92), k * lightP);
    grass *= 1.0 + k * 0.18 * (clump - 0.5);
    // Clover: small patches, a metre or two across, of a darker, bluer
    // green, in the rough's lusher stretches (from the clumps' own noise,
    // no more reads of it).
    float clover = smoothstep(0.66, 0.74, clump) * (1.0 - lightP) * smoothstep(0.45, 0.65, drift);
    grass = mix(grass, grass * ${FS}, min(k, 1.0) * clover);
    // And broad swathes, lighter and darker over forty metres or so - the
    // lighter drier and goldier, the darker lusher and bluer, so from the
    // air the rough and long grass change shade across the hole in
    // patches, tufts and ground alike (the owner: "the grass to change in
    // shades of colour in patches and across areas").
    float swathe = gFbm(w * 0.022 + 13.0) - 0.44;
    grass *= 1.0 + k * 0.24 * swathe;
    float kk = min(k, 1.5);
    grass = mix(grass, grass * vec3(1.1, 1.04, 0.8), kk * 0.55 * smoothstep(0.02, 0.2, swathe));
    grass = mix(grass, grass * vec3(0.9, 1.0, 1.08), kk * 0.5 * smoothstep(-0.02, -0.18, swathe));
    return grass;
  }
`,GS=`
  ${HS}
  const vec3 G_STRAW = ${Ao(ht.straw)};
  const float G_WET = ${Ou.toFixed(4)};
  float gLuma(vec3 c) {
    return dot(c, vec3(0.2126, 0.7152, 0.0722));
  }
  // Straw on a firm day (gDry): patches (p, a patch value, 0 - 1) of this
  // grass turn the palette's straw at the grass's own brightness, so the
  // steps between the grasses hold. k: how much this grass takes (1 the
  // fairways and rough, 0 a green).
  vec3 gStraw(vec3 grass, float p, float k) {
    float s = gDry * k * smoothstep(0.48, 0.74, p);
    return mix(grass, G_STRAW * (gLuma(grass) / gLuma(G_STRAW)) * 1.06, s * 0.6);
  }
  // After rain (gWet): every grass alike a shade darker, by the palette's
  // one wet factor, so the steps between them hold.
  vec3 gWetGround(vec3 grass) {
    return grass * mix(1.0, G_WET, gWet);
  }

  // How a mower's line wavers: in stripes (add it to a stripe coordinate).
  float gWaver(vec2 w) {
    return (gNoise(w * 0.045) - 0.5) * 0.3;
  }

  // Two-tone mowing stripes along t (in stripes: one light and one dark
  // band to each whole number): 0 light, 1 dark, the edges e stripes soft.
  float gMowSoft(float t, float e) {
    return smoothstep(0.5 - e, 0.5 + e, abs(fract(t) - 0.5) * 2.0);
  }

  // gMowing's stripes (in GROUND), in a vertex shader too: their edges e
  // stripes soft - where the ground's are a pixel and a half (gMow) - for
  // Ultra's short grass across the hole, each clump the shade of the
  // stripe it stands in (look/groundbits.js).
  float gMowingAt(vec2 w, vec2 dir, float width, float kind, vec2 centre, float e) {
    float wv = gWaver(w);
    if (kind > 1.5) return gMowSoft(length(w - centre) / width + wv, e);
    vec2 s = w - centre;
    float a = gMowSoft(dot(s, dir) / width + wv, e);
    if (kind > 0.5) a = 0.5 * (a + gMowSoft(dot(s, vec2(-dir.y, dir.x)) / width + wv * 0.8, e));
    return a;
  }

  // A grass's own variety, at world position w: patches (how strong:
  // amount; how big: patchScale, per metre), a broad drift over a couple of
  // hundred metres so a long view down the hole isn't one flat block of
  // green, patches a few paces to a few tens of metres across (the size a
  // stretch of rough fills seen from the tee), and its hue - dry,
  // straw-coloured patches and lush, bluer ones (how much: tint).
  vec3 gGrassBase(vec3 grass, vec2 w, float amount, float patchScale, float tint) {
    float n = gFbm(w * patchScale);
    grass *= 1.0 + amount * (n - 0.5) * 2.0;
    grass *= mix(vec3(0.8, 0.86, 0.95), vec3(1.14, 1.1, 0.88), gNoise(w * 0.006 + 31.0));
    grass *= 1.0 + amount * 0.55 * (gNoise(w * 0.06 + 5.0) + 0.6 * gNoise(w * 0.17 + 9.0) - 0.8) * 1.25;
    float parched = gFbm(w * patchScale * 0.55 + 17.0);
    float dry = smoothstep(0.42, 0.78, parched);
    // A soft day: a deeper green, the drier patches greened over.
    grass = mix(grass, grass * vec3(1.1, 1.03, 0.7), dry * tint * (1.0 - 0.7 * gWet));
    float lush = gNoise(w * patchScale * 2.7 + 5.0);
    grass *= mix(vec3(1.0), vec3(0.9, 1.0, 1.06), lush * tint);
    // A firm day: straw in the same drier patches - on the fairways, tees
    // and fringes and in the rough (the grasses with some hue of their
    // own), never on a green (tint 0.2).
    return gStraw(grass, parched, smoothstep(0.3, 0.45, tint));
  }

  // The wind across long grass: soft, lighter bands - the grass bent over,
  // showing its paler side - running downwind, long across the wind and
  // wandering, at most 6% brighter, stronger in a gust, and gone beyond
  // about 300 m (world: the point's world position; k: how long the grass
  // is, 1 the rough's). None in a calm.
  vec3 gWindWaves(vec3 grass, vec2 w, vec3 world, float k) {
    if (gWindK * k <= 0.0) return grass;
    float u = dot(w, gWindDir) - gWindOff;
    float v = dot(w, vec2(-gWindDir.y, gWindDir.x));
    float b = min(1.0, smoothstep(0.5, 0.85, gNoise(vec2(u * 0.085, v * 0.022) + 23.0)) * gWindK * k);
    // (A links hole's long grass - k over 1.5 - shows them further and
    // stronger: the wind running across the dunes.)
    float reach = max(1.0, k * 0.8);
    b *= 1.0 - smoothstep(200.0 * reach, 300.0 * reach, distance(world.xz, cameraPosition.xz));
    vec3 pale = vec3(dot(grass, vec3(0.2126, 0.7152, 0.0722)));
    return mix(grass, mix(grass, pale, 0.3 + 0.08 * max(0.0, k - 1.0)) * (1.0 + 0.045 * max(1.0, k)), b);
  }
`,Ph=`
  ${GS}

  // The far rough (sim/farrough.mjs; fragment shaders only - GROUND, not
  // GROUND_COLOUR, which the long grass's vertices run): past where the 3D long grass thins,
  // the rough read as standing grass - its colours the long grass's own
  // (look/longgrass.js: a clump's foot 0.7 of the ground's colour, its tips
  // 1.15) - darker in the gaps between tufts, the tops paler and showing
  // more when looked across low, and the long grass's own wave
  // (the same sine down the wind) brightening it as it passes. k: how long
  // the grass is (gWindWaves's k: 1 the rough's).
  vec3 gFarRoughLook(vec3 grass, vec2 w, vec3 world, float k) {
    // (The finer tufts' blur worked out first: derivatives only outside a branch.)
    float fine = 1.0 - smoothstep(0.08, 0.35, fwidth(w.x * 2.6));
    if (gFarRoughK <= 0.0 || k <= 0.0) return grass;
    // (By the distance from the camera, height and all: seen from the air -
    // a flyover, a drive followed up - the rough under the camera is
    // standing grass too, as the tufts on it are, not a flat carpet between
    // them.)
    float dist = distance(world, cameraPosition);
    float gFarRoughOn = smoothstep(gFarRough.x, gFarRough.y, dist) * (1.0 - smoothstep(gFarRough.z, gFarRough.w, dist));
    float a = gFarRoughOn;
    // From the air (a drive followed up, a flyover) the rough's ground is
    // drawn as grass too - its tufts and darker gaps coming in with the
    // camera's height, so where the clumps thin out it still reads as long
    // grass, not a carpet (the owner, 4 December 2026: "option 2").
    float air = smoothstep(6.0, 30.0, cameraPosition.y - world.y) * gFarRoughK * min(k, 1.5);
    // (Near the camera, inside the long grass, none of it runs.)
    if (gFarRoughOn > 0.0 || air > 0.0) {
      // Tufts and gaps: two scales of noise, the finer gone before it
      // shimmers - one pattern for both.
      float c = mix(0.5, gNoise(w * 2.6 + 13.0), fine) * 0.45 + gNoise(w * 0.9 + 41.0) * 0.55;
      grass = mix(grass, grass * mix(0.8, 1.16, smoothstep(0.34, 0.66, c)), min(1.0, air));
      a *= gFarRoughK * min(k, 1.5);
      float top = smoothstep(0.3, 0.72, c);
      // Looked across low, the tops hide the gaps.
      vec3 toEye = normalize(cameraPosition - world);
      float graze = 1.0 - smoothstep(0.04, 0.45, toEye.y);
      top = mix(top, 1.0, graze * 0.55);
      vec3 col = grass * mix(0.78, 1.12, top);
      // The long grass's wave, down the wind, its tips' paler side.
      float wave = 0.5 + 0.5 * sin(dot(world.xz, gWindDir) * 1.7 - gWindOff * 1.7 + world.x * 0.3);
      col = mix(col, vec3(gLuma(col)) * 1.12, 0.25 * wave * gWindK * top);
      grass = mix(grass, col, a);
    }
    return grass;
  }

  // Two-tone mowing stripes along t (gMowSoft), soft-edged and blurred
  // out far away, where they'd shimmer: their edges a pixel and a half.
  float gMow(float t) {
    return gMowSoft(t, clamp(fwidth(t) * 1.5, 0.02, 0.5));
  }

  // Mowing: stripes width metres wide changing along dir (unit length),
  // wavering as a mower's line does. kind 0: one way; 1: checked, a second
  // set across the first (three shades where they cross); 2: rings round
  // centre, as a range's target greens are mown. 0 light, 1 dark.
  float gMowing(vec2 w, vec2 dir, float width, float kind, vec2 centre) {
    float wv = gWaver(w);
    if (kind > 1.5) return gMow(length(w - centre) / width + wv);
    // (Stripes start from centre too: a neighbour's from its own tee, as
    // when it's played; a played hole's tee is the origin.)
    vec2 s = w - centre;
    float a = gMow(dot(s, dir) / width + wv);
    if (kind > 0.5) a = 0.5 * (a + gMow(dot(s, vec2(-dir.y, dir.x)) / width + wv * 0.8));
    return a;
  }

  // A clean-up pass: the tone of the band a mower leaves going round the
  // edge (of a fairway, inside a green's fringe), between the two stripes.
  const float G_CLEANUP = 0.62;

  // Blades, fading out as they get smaller than a pixel: the blade texture
  // (tiled every scale metres) multiplied in, by strength. d: the blade
  // texture's value here; fade: how much of the blades still shows.
  // On High (GROUND_FINE) a second scale of blades, finer and turned
  // against the first, so grass close to - at address, under the putting
  // camera - stops reading as felt; inside the same fade.
  // With the blade texture (GROUND_TEX, High: look/textures.js) the
  // blades also lean, from the texture's normal map: gLean, how far across
  // world x and z, for gLeanNormal to tilt the lit normal by - so the sun
  // catches the blades rather than lighting a painted carpet.
  vec2 gLean = vec2(0.0);
  vec3 gBlades(vec3 grass, vec2 w, sampler2D detail, float scale, float strength, out float d, out float fade) {
    vec3 t1 = texture2D(detail, w / scale).rgb;
    d = t1.r;
    fade = 1.0 - smoothstep(0.02, 0.25, fwidth(w.x / scale));
    #ifdef GROUND_TEX
    // (The texture's rows run down the picture; its v runs up it.)
    gLean = vec2(t1.g * 2.0 - 1.0, 1.0 - t1.b * 2.0) * strength * fade;
    #endif
    #ifdef GROUND_FINE
    // (Not on the phone, GROUND_PHONE: too fine for its picture.)
    #ifndef GROUND_PHONE
    mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
    vec3 t2 = texture2D(detail, turn * w / (scale * 0.37) + 0.31).rgb;
    float fine = 1.0 - smoothstep(0.02, 0.25, fwidth(w.x / (scale * 0.37)));
    d = mix(d, d * t2.r * 1.35, fine);
    #ifdef GROUND_TEX
    gLean += transpose(turn) * vec2(t2.g * 2.0 - 1.0, 1.0 - t2.b * 2.0) * strength * fine * 0.6;
    #endif
    #ifdef GROUND_HERO
    // The Sharp ground textures switch (sim/effects.mjs textures): a third,
    // finer layer still, the cut grass's own blades, only in the last few
    // metres round the camera - at address, round the ball - and gone
    // before it would shimmer. Skipped where it doesn't show.
    float heroScale = scale * 0.16;
    float hero = 1.0 - smoothstep(0.03, 0.2, fwidth(w.x / heroScale));
    if (hero > 0.0) {
      mat2 turn3 = mat2(0.28, -0.96, 0.96, 0.28);
      vec3 t3 = texture2D(detail, turn3 * w / heroScale + 0.67).rgb;
      d = mix(d, d * (0.55 + t3.r * 0.75), hero * fine);
      #ifdef GROUND_TEX
      gLean += transpose(turn3) * vec2(t3.g * 2.0 - 1.0, 1.0 - t3.b * 2.0) * strength * hero * fine * 0.45;
      #endif
    }
    #endif
    #endif
    #endif
    #ifdef GROUND_TEX
    // (Leaning blades scatter the sun a little: as bright as before, on
    // average.)
    grass *= 1.0 + 0.045 * strength * fade;
    #endif
    grass *= mix(1.0, 0.45 + d * 0.75, strength * fade);
    // Past where the blades are too small to draw, the same picture
    // larger - tufts and runs of grass seven times the size, then forty -
    // so the ground keeps a grain however far off, never smooth smears of
    // colour (the owner, of a links hole from above: "far too blocky").
    // Each fades in as the one before fades out, and out before it would
    // shimmer.
    float gone = 1.0 - fade;
    if (gone > 0.0) {
      float s7 = scale * 7.0;
      float s40 = scale * 40.0;
      float midK = 1.0 - smoothstep(0.04, 0.3, fwidth(w.x / s7));
      float farK = 1.0 - smoothstep(0.04, 0.3, fwidth(w.x / s40));
      float tm = texture2D(detail, mat2(0.6, 0.8, -0.8, 0.6) * w / s7 + 0.53).r;
      float tf = texture2D(detail, mat2(0.8, -0.6, 0.6, 0.8) * w / s40 + 0.17).r;
      float macro = mix(1.0 + (tf - 0.5) * 0.55 * farK, 1.0 + (tm - 0.5) * 0.8, midK);
      grass *= mix(1.0, macro, gone * (0.5 + 0.5 * min(strength, 1.0)));
    }
    return grass;
  }

  // Daisies (cream, never white) and dandelions (yellow) in the rough,
  // close up only: a flower or none in each cell of a small grid, in
  // drifts some metres across, and gone before a flower would be under a
  // pixel. Hashes only, no noise. k: how much of the rough is here.
  vec3 gFlowers(vec3 grass, vec2 w, float k) {
    float show = k * (1.0 - smoothstep(0.006, 0.016, fwidth(w.x)));
    if (show <= 0.0) return grass;
    vec2 cell = floor(w / 0.3);
    vec2 f = fract(w / 0.3);
    float h = gHash(cell + 71.3);
    float drift = gHash(floor(w / 7.0) + 5.1);
    if (h < 1.0 - 0.3 * smoothstep(0.35, 0.85, drift)) return grass;
    vec2 at = 0.25 + 0.5 * vec2(fract(h * 37.1), fract(h * 91.7));
    float r = length(f - at) * 0.3;
    float bloom = (1.0 - smoothstep(0.012, 0.018, r)) * show;
    vec3 flower = fract(h * 13.7) < 0.55 ? ${Ao(ht.daisy)} : ${Ao(ht.dandelion)};
    // A daisy's yellow heart.
    flower = mix(flower, ${Ao(ht.dandelion)}, 1.0 - smoothstep(0.003, 0.005, r));
    return mix(grass, flower, bloom);
  }

  // Duller with distance - a third less colourful by 800 m - so the
  // playing ground is the greenest thing in view and the country beyond
  // melts into the haze rather than running on as a bright carpet.
  // (Luminance weights as written: the colours are linear.)
  vec3 gDistance(vec3 grass, vec3 world) {
    float far = smoothstep(150.0, 800.0, distance(world.xz, cameraPosition.xz));
    return mix(grass, vec3(dot(grass, vec3(0.2126, 0.7152, 0.0722))), far * 0.3);
  }
`;function Lh(e,n=.7){return`
    {
      vec3 lx = (viewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz;
      vec3 lz = (viewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz;
      lx = normalize(lx - normal * dot(normal, lx));
      lz = normalize(lz - normal * dot(normal, lz));
      normal = normalize(normal + (lx * ${e}.x + lz * ${e}.y) * ${n.toFixed(3)});
    }`}var m2="co3",g2=`
  uniform sampler2D gCountryMap;
  uniform sampler2D gCourseMap;
  uniform vec3 gCountryBox;
  vec3 gCountry(vec3 grass, vec3 world) {
    vec2 uv = (world.xz - gCountryBox.xy) * gCountryBox.z;
    vec4 c = texture2D(gCountryMap, uv);
    if (c.a <= 0.001) return grass;
    // Its colour, but keeping half the grass's own light and dark - its
    // blades and tufts - so a patch painted in a picture metres a pixel
    // never lies over the grass as a smooth smear (the owner: "far too
    // blocky").
    vec3 paint = c.rgb / c.a;
    float l = dot(paint, vec3(0.2126, 0.7152, 0.0722));
    float g = dot(grass, vec3(0.2126, 0.7152, 0.0722));
    // (Near to; the far country's fields as they were.)
    float near = 1.0 - smoothstep(150.0, 400.0, distance(world.xz, cameraPosition.xz));
    float grain = clamp(g / max(l, 1e-4), 0.5, 1.6);
    // The course's other holes' mown ground, sand and water (sim/
    // neighbours.mjs paintNeighbours's mown): the grass under them is the
    // rough's - its light and dark patches, a links hole's paler crests
    // and lusher hollows, the far rough's standing tufts - and half of
    // that came through, so from the air their fairways looked like dunes.
    // There only a faint, short grain is kept (a few per cent of the
    // grass's light and dark, close to): a hole drawn plain, as the hole
    // being played and the map have it. (No noise of its own: the near
    // rough's lookups a pixel are capped - test/noisecount.test.mjs; and
    // only where the other holes are painted at all, Medium and up:
    // GROUND_FINE.)
    float mown = 0.0;
    #ifdef GROUND_FINE
    mown = texture2D(gCourseMap, uv).r;
    #endif
    float even = 1.0 + clamp(grain - 1.0, -0.06, 0.06) * near;
    vec3 grained = mix(mix(paint, paint * grain, 0.5 * near), paint * even, mown);
    return mix(grass, grained, c.a);
  }
`;var Dh="st1";function Ih(e,n){let t=rh[n];return t&&(e.fragmentShader=e.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
${oh(t)}`)),e}var Uh=!1;function E2(e){Uh=!!e}var kS=0;function on(e,n,t={}){if(e.userData.twin={kind:n,options:t},Uh){let r=++kS,o=Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")?e.customProgramCacheKey:null;e.customProgramCacheKey=()=>`${o?o.call(e):""}#twin${r}`}return e}var zS=`${Xd}-${jd}-${Dh}-${ih}-${lh}-${hh}`;function Yn(e,n){if(e.userData.hooks)return e;e.userData.hooks=n;let t=e.onBeforeCompile,r=Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")?e.customProgramCacheKey:null,o=t===e.constructor.prototype.onBeforeCompile||!Object.prototype.hasOwnProperty.call(e,"onBeforeCompile");return e.onBeforeCompile=(i,a)=>{o||t.call(e,i,a),ph(i,n),eh(i,n),ah(i,n),ch(i,n),Kd(i),Ih(i,e.userData.seeThrough)},e.customProgramCacheKey=()=>`${r?r.call(e):o?"":t.toString()}|${n}${e.userData.seeThrough?`+${e.userData.seeThrough}`:""}|${zS}`,o&&!e.userData.twin&&on(e,"hooked",{kind:n}),e}var Nh=In(Bt("effects",{}),lt).seasons?Du(new Date):null,N2=Nh,Fh=e=>e==="summer"?null:{name:e,...Iu[e]},Rn=Fh(Nh??"summer"),Oh=0;function F2({season:e="summer",upkeep:n=0}={}){Rn=Fh(e),Oh=Math.min(1,Math.max(-1,Number.isFinite(n)?n:0))}function Ol(e){return Number.isFinite(e)?e>=2?dr.share.green:e>=.75?dr.share.fairway:dr.share.rough:dr.share.rough}var eo={h:0,s:0,l:0};function Hl(e,n="grass",t=1){let r=n==="grass"?Oh*t:0;if(!Rn&&!r||(e.getHSL(eo),eo.h<.14||eo.h>.5))return e;let o=[eo.h,eo.s,eo.l];return Rn&&(o=$s(o,Rn[n])),r&&(o=$s(o,(r>0?dr.dry:dr.lush).map(i=>i*Math.abs(r)))),e.setHSL(o[0],o[1],o[2])}var Bl=(e,n,t)=>Hl(new Ce(e),n,t);function VS(e,n,t,r,o,i,a,s,l){if(Math.min(e,t,o)>a+l||Math.max(e,t,o)<a-l||Math.min(n,r,i)>s+l||Math.max(n,r,i)<s-l)return!1;let c=(t-e)*(s-n)-(r-n)*(a-e),u=(o-t)*(s-r)-(i-r)*(a-t),f=(e-o)*(s-i)-(n-i)*(a-o);if(c>=0&&u>=0&&f>=0||c<=0&&u<=0&&f<=0)return!0;let d=l*l;return Gl(e,n,t,r,a,s)<=d||Gl(t,r,o,i,a,s)<=d||Gl(o,i,e,n,a,s)<=d}function Gl(e,n,t,r,o,i){let a=t-e,s=r-n,l=a*a+s*s,c=l>0?Math.max(0,Math.min(1,((o-e)*a+(i-n)*s)/l)):0,u=e+a*c-o,f=n+s*c-i;return u*u+f*f}function Hh(e,n,t,r=2){let o=Math.floor((n?n.length:e.length/3)/3),i=new Uint8Array(o),a=0;for(let s=0;s<o;s++){let l=(n?n[s*3]:s*3)*3,c=(n?n[s*3+1]:s*3+1)*3,u=(n?n[s*3+2]:s*3+2)*3;VS(e[l],e[l+2],e[c],e[c+2],e[u],e[u+2],t.x,t.z,r)&&(i[s]=1,a++)}return{near:i,count:a}}function Bh(e,n){let t=n.length,r=0;for(let a=0;a<t;a++)r+=n[a];let o=new Uint32Array((t-r)*3),i=new Uint32Array(r*3);for(let a=0,s=0,l=0;a<t;a++){let c=n[a]?i:o,u=n[a]?l:s;for(let f=0;f<3;f++)c[u+f]=e?e[a*3+f]:a*3+f;n[a]?l+=3:s+=3}return{far:o,near:i}}function Gh(e){let n=new Map,t=new Uint32Array(e.length);for(let r=0;r<e.length;r++){let o=n.get(e[r]);o===void 0&&(o=n.size,n.set(e[r],o)),t[r]=o}return{vertices:Uint32Array.from(n.keys()),index:t}}function kl(e,n,t){let r=new e.constructor(t.length*n);for(let o=0;o<t.length;o++){let i=t[o]*n;for(let a=0;a<n;a++)r[o*n+a]=e[i+a]}return r}var XS="GROUND_UNCUT";function Vh(e,n){return n&&n.r>0&&(e.userData.cupCut={x:n.x,z:n.z,r:n.r}),e}var kh=new WeakMap;function zh(e){let n=kh.get(e);if(n)return n;n=new e.constructor;let t=e.userData;e.userData={};try{n.copy(e)}finally{e.userData=t}return n.userData={...t},delete n.userData.cupCut,delete n.userData.twin,n.userData.uncut=!0,n.onBeforeCompile=e.onBeforeCompile,Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")&&(n.customProgramCacheKey=e.customProgramCacheKey),n.defines={...e.defines??{},[XS]:""},t.twin&&on(n,t.twin.kind,{...t.twin.options,uncut:!0}),t.shared||n.addEventListener("dispose",()=>e.dispose()),kh.set(e,n),n}function $S(e){let n=e.elements;return n[0]===1&&n[5]===1&&n[10]===1&&n[1]===0&&n[2]===0&&n[4]===0&&n[6]===0&&n[8]===0&&n[9]===0&&n[3]===0&&n[7]===0&&n[11]===0&&n[15]===1}function KS(e,n){let t=new St;for(let[r,o]of Object.entries(e.attributes))t.setAttribute(r,new Ue(kl(o.array,o.itemSize,n.vertices),o.itemSize,o.normalized));return t.setIndex(new Ue(n.vertices.length>65535?n.index:Uint16Array.from(n.index),1)),t}function YS(e,n){if(e.index){let t=0;for(let r=0;r<n.length;r++)n[r]>t&&(t=n[r]);e.setIndex(new Ue(t>=65535?n:Uint16Array.from(n),1))}else for(let[t,r]of Object.entries(e.attributes))e.setAttribute(t,new Ue(kl(r.array,r.itemSize,n),r.itemSize,r.normalized))}function k2(e,n=2){let t={pieces:0,uncut:0,split:0,patch:0},r=[];e.traverse(i=>{i.isMesh&&!i.isInstancedMesh&&!i.isBatchedMesh&&!Array.isArray(i.material)&&i.material?.userData?.cupCut&&r.push(i)}),e.updateWorldMatrix(!0,!0);for(let i of[...new Set(r.map(a=>a.material))].sort((a,s)=>a.id-s.id))zh(i);let o=new Map;for(let i of r){t.pieces++;let a=i.material,s=i.geometry,l=s.attributes.position;if(!l||l.isInterleavedBufferAttribute||s.groups.length||s.drawRange.start!==0||s.drawRange.count!==1/0||Object.keys(s.morphAttributes).length||!$S(i.matrixWorld))continue;let u=a.userData.cupCut,f={x:u.x-i.matrixWorld.elements[12],z:u.z-i.matrixWorld.elements[14]},d=o.get(s);if(!d){s.boundingBox||s.computeBoundingBox();let h=s.boundingBox,E=f.x<h.min.x-n||f.x>h.max.x+n||f.z<h.min.z-n||f.z>h.max.z+n?{count:0}:Hh(l.array,s.index?.array??null,f,n);if(d={found:E,patch:null},E.count&&E.count<E.near.length&&!a.transparent){let p=Bh(s.index?.array??null,E.near);d.patch=KS(s,Gh(p.near)),YS(s,p.far),t.split++,t.patch+=E.count}o.set(s,d)}if(!(d.found.count&&!d.patch)){if(d.patch){let h=new yt(d.patch,a);h.name=i.name?`${i.name} (round the cup)`:"round the cup";for(let E of["castShadow","receiveShadow","renderOrder","frustumCulled","visible","matrixAutoUpdate","customDepthMaterial","customDistanceMaterial"])h[E]=i[E];h.layers.mask=i.layers.mask,h.position.copy(i.position),h.quaternion.copy(i.quaternion),h.scale.copy(i.scale),h.userData={...i.userData},delete h.userData.keepGeometry;let _=i.parent;_.add(h),_.children.splice(_.children.indexOf(h),1),_.children.splice(_.children.indexOf(i)+1,0,h),h.updateMatrixWorld(!0)}i.material=zh(a),t.uncut++}}return t}function Vi(e){let n=e.length,t=0;for(let r=0;r<n;r++){let[o,i]=e[r],[a,s]=e[(r+1)%n];t+=o*s-a*i}return t>0?-1:1}function Wh(e,n=Vi(e)){let t=e.length;return e.map((r,o)=>{let[i,a]=e[(o-1+t)%t],[s,l]=e[(o+1)%t],c=Math.hypot(s-i,l-a)||1;return[-(l-a)/c*n,(s-i)/c*n]})}function V2(e,{r:n=.01,every:t=Math.PI/12,sharp:r=Math.PI/6}={}){let o=e.length,i=Vi(e),a=(u,f)=>{let d=Math.hypot(f[0]-u[0],f[1]-u[1])||1;return[(f[0]-u[0])/d,(f[1]-u[1])/d]},s=([u,f])=>[-f*i,u*i],l=[],c=[];for(let u=0;u<o;u++){let f=e[u],d=a(e[(u-1+o)%o],f),h=a(f,e[(u+1)%o]),_=s(d),E=s(h),p=Math.acos(Math.max(-1,Math.min(1,_[0]*E[0]+_[1]*E[1])));if(p<r||_[0]*h[0]+_[1]*h[1]>=0){l.push(f),c.push(u);continue}let m=Math.atan2(_[1],_[0]),v=Math.sign(_[0]*E[1]-_[1]*E[0]),S=Math.ceil(p/t);for(let g=0;g<=S;g++){let M=m+v*p*g/S;l.push([f[0]+Math.cos(M)*n,f[1]+Math.sin(M)*n]),c.push(u)}}return[l,c]}var mr={share:.6,fadeIn:.5,minFade:4,near:Ys.full,end:150,fadeOut:.3,strength:1};function Xh(e,{longGrass:n=!0,shed:t=!1}={}){if(t||e==="standard"||!e)return null;let r=n?Ys.radius[e]:void 0,o=r?r*mr.share:mr.near,i=o+Math.max(mr.minFade,o*mr.fadeIn),a=mr.end;return{start:o,full:i,fadeFrom:a*(1-mr.fadeOut),end:a,strength:mr.strength}}var $h="far rough",qS="long grass";function Kh(){let e=(lt==="high"||lt==="ultra")&&!Al(qS),n=Xh(lt,{longGrass:e,shed:Al($h)});Jr.gFarRough.value=n?[n.start,n.full,n.fadeFrom,n.end]:[0,1,2,3],Jr.gFarRoughK.value=n?n.strength:0}hn(2.8,$h,Kh,{of:"medium"});Kh();var zl=Pe&&In(Bt("effects",{}),lt).textures,Wl=Pe&&In(Bt("effects",{}),lt).wetshine,Vl=At||Wl,qn=null,Dt={rough:0,apron:.25,deep:.5,semi:.75,fairway:1,fairwayEdge:1.1,wear:1.5,fringe:2,tee:2,divot:2.1,verge:2.2,path:2.5,green:3,lip:4,sand:5,bank:4,water:6};function Xl(e,n){let t=Dt.green-n;return t!==0&&Object.assign(e,{polygonOffset:!0,polygonOffsetFactor:t,polygonOffsetUnits:t*2}),e.userData.groundLayer=n,e}function ZS(){if(qn)return qn;let e=256,n=document.createElement("canvas");n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="rgb(200,200,200)",t.fillRect(0,0,e,e);for(let r=0;r<9e3;r++){let o=Math.random()*e,i=Math.random()*e,a=Math.random()*Math.PI,s=2+Math.random()*5,l=150+Math.random()*100;t.strokeStyle=`rgba(${l},${l},${l},0.55)`,t.lineWidth=1,t.beginPath(),t.moveTo(o,i),t.lineTo(o+Math.cos(a)*s,i+Math.sin(a)*s),t.stroke()}return qn=new To(n),qn.wrapS=qn.wrapT=un,qn.anisotropy=8,qn.colorSpace=dn,qn}function py({light:e="#7e9a52",dark:n="#728c4c",stripeWidth:t=8,stripeAngle:r=Math.PI/2,patch:o=.22,patchScale:i=.03,detailScale:a=1.2,detail:s=.8,tint:l=.5,hole:c=null,edge:u=!1,layer:f=Dt.green,worn:d=0,soil:h="#7d6a4b",clumps:_=0,settle:E=!1,wind:p=0,dune:m=0,mow:v=0,mowDir:S=null,centre:g=null,cleanup:M=!1,rim:b=!1,edgeRings:w=!1,grain:x=null,shine:A=1}={}){let y=Xl(new Tn({color:16777215}),f);u&&Object.assign(y,{transparent:!0,depthWrite:!1});let P=!!c&&c.r>0;Vh(y,c);let D={gLight:{value:Bl(e,"grass",Ol(f))},gDark:{value:Bl(n,"grass",Ol(f))},gStripeWidth:{value:t},gStripeDir:{value:S?new Qe(...S).normalize():new Qe(Math.cos(r),Math.sin(r))},gMowKind:{value:v},gMowCentre:{value:new Qe(...g??[0,0])},gPatch:{value:o},gPatchScale:{value:i},gDetail:Pe?Oo().tGrass:{value:ZS()},gDetailScale:{value:a},gDetailStrength:{value:s},gTint:{value:l},gHole:{value:new te(c?.x??0,c?.z??0,c?.r??0)},gWorn:{value:d},gSoil:{value:new Ce(h)},gClumps:{value:_},gWindy:{value:p},gDune:{value:m},gGrain:{value:new te(...x?[...new Qe(...x).normalize().toArray(),Gu.sheen]:[1,0,0])},gShine:{value:A}};return y.onBeforeCompile=U=>{Object.assign(U.uniforms,D,Jr),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gWorld;${u?`
attribute float gEdgeIn;
varying float gEdge;`:""}${b||w?`
attribute float gRimIn;
varying float gRim;`:""}`).replace("#include <project_vertex>",`#include <project_vertex>
gWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;${u?`
gEdge = gEdgeIn;`:""}${b||w?`
gRim = gRimIn;`:""}`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 gWorld;
        uniform vec3 gLight;
        uniform vec3 gDark;
        uniform float gStripeWidth;
        uniform vec2 gStripeDir;
        uniform float gMowKind;
        uniform vec2 gMowCentre;
        uniform float gPatch;
        uniform float gPatchScale;
        uniform sampler2D gDetail;
        uniform float gDetailScale;
        uniform float gDetailStrength;
        uniform float gTint;
        uniform vec3 gHole;
        uniform float gWorn;
        uniform vec3 gSoil;
        uniform float gClumps;
        uniform float gWindy;
        uniform float gDune;
        uniform vec3 gGrain;
        uniform float gShine;
        ${u?"varying float gEdge;":""}
        ${b||w?"varying float gRim;":""}
        ${Pe?Lt?`#define GROUND_FINE
#define GROUND_PHONE`:`#define GROUND_FINE
#define GROUND_TEX`:""}
        ${zl?"#define GROUND_HERO":""}
        ${Vl?"#define GROUND_PUDDLES":""}
        ${Wl&&!E?"#define GROUND_SHINE":""}
        ${Ch}
        ${Ph}
        float gPuddle = 0.0;
        float gDrops = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec2 w = gWorld.xz;
          float stripe = 0.0;
          // Soft-edged bands, their edges wavering as a mower's do, in the
          // hole's pattern.
          if (gStripeWidth > 0.0) stripe = ${w?`gMow(${wh.phase.toFixed(3)} - gRim / gStripeWidth + gWaver(w))`:"gMowing(w, gStripeDir, gStripeWidth, gMowKind, gMowCentre)"};
          ${M?"stripe = G_CLEANUP;":""}
          ${b?"stripe = mix(stripe, G_CLEANUP, 1.0 - smoothstep(0.55, 0.8, gRim));":""}
          // Far off - from high in a flyover - the long grass's and deep
          // rough's strongest patches eased (to the rough's), so round a
          // links hole its long grass isn't a dark, blotched band beside
          // the fairways (the owner: "a dark streaky band"). Close to, as
          // ever. (No more lookups: only how strong.)
          float gFarEase = smoothstep(${(E?Zn.from:Zn.fromAll).toFixed(1)}, ${(E?Zn.to:Zn.toAll).toFixed(1)}, distance(gWorld, cameraPosition));
          float gPatchK = mix(gPatch, min(gPatch, ${Zn.patch.toFixed(2)}), gFarEase);
          float gClumpK = mix(gClumps, min(gClumps, ${Zn.clumps.toFixed(2)}), gFarEase);
          vec3 grass = gGrassBase(mix(gLight, gDark, stripe), w, gPatchK, gPatchScale, gTint);
          if (gClumps > 0.0) grass = gRoughPatches(grass, w, gClumpK);
          if (gGrain.z > 0.0) {
            // The grain: blades lying away from the eye catch the sky and
            // look silvery and light, lying towards it show their darker
            // sides - so a green reads lighter down-grain, darker into it,
            // a little patchily, as the grass leans more in some spots.
            vec2 look = normalize(gWorld.xz - cameraPosition.xz + vec2(1e-4));
            float k = dot(look, gGrain.xy) * (0.75 + 0.5 * gNoise(w * 0.35 + 17.0));
            grass *= 1.0 + gGrain.z * k;
          }
          ${m>0?`          if (gDune > 0.0) {
            // Up a dune's face and over its crest the grass thins over the
            // sand, paler; down in a swale it's lusher and greener. (The
            // ground's normal in the world, from the drawn one.)
            vec3 nW = normalize((vec4(vNormal, 0.0) * viewMatrix).xyz);
            float steep = smoothstep(0.06, 0.32, 1.0 - abs(nW.y));
            float crest = smoothstep(0.7, 2.6, gWorld.y);
            float hollow = 1.0 - smoothstep(-0.5, 0.25, gWorld.y);
            float thin = max(steep * 0.85, crest * 0.6) * (0.75 + 0.5 * gNoise(w * 0.35 + 61.0));
            grass = mix(grass, grass * vec3(1.22, 1.12, 0.84), gDune * 0.55 * thin);
            grass = mix(grass, grass * vec3(0.86, 1.05, 0.88), gDune * 0.5 * hollow);
          }`:""}
          if (gWindy > 0.0) grass = gWindWaves(grass, w, gWorld, gWindy);
          // Past the long grass, the rough read as standing grass (look/farrough.js).
          ${Pe?"grass = gFarRoughLook(grass, w, gWorld, gWindy);":""}
          float d;
          float fade;
          grass = gBlades(grass, w, gDetail, gDetailScale, gDetailStrength, d, fade);
          // Under the long grass close to, its blades bolder (NEAR_FLOOR).
          if (gClumps > 0.5) grass *= 1.0 + ${Ro.boost.toFixed(2)} * fade * (d - ${Ro.mean.toFixed(3)}) * (1.0 - smoothstep(${Ro.from.toFixed(1)}, ${Ro.to.toFixed(1)}, distance(gWorld, cameraPosition)));
          #ifdef GROUND_FINE
          // Daisies and dandelions in the rough, close up (not on the
          // phone: a pixel's too big for one).
          #ifndef GROUND_PHONE
          if (gClumps > 0.0) grass = gFlowers(grass, w, min(gClumps, 1.0));
          #endif
          #endif
          ${u?`// Worn: scuffs of bare soil through the grass, most where it's
          // worn hardest (the middle of a track, next to the path), and the
          // grass round them drier and browner - never an even stripe.
          if (gWorn > 0.0) {
            float scuff = 0.55 * gNoise(w * 1.1 + 11.0) + 0.45 * gNoise(w * 3.7 + 3.0);
            float bare = smoothstep(0.7, 0.92, scuff + gEdge * 0.12) * gWorn * gEdge;
            // Drier and paler as it wears, unevenly.
            float dryer = gWorn * gEdge * (0.45 + 0.55 * gNoise(w * 0.7 + 23.0));
            grass = mix(grass, grass * vec3(1.12, 1.04, 0.74), dryer);
            vec3 soil = gSoil * (0.8 + 0.4 * gNoise(w * 7.0 + 2.0)) * mix(1.0, 0.7 + d * 0.5, fade);
            grass = mix(grass, soil, bare);
          }`:""}
          // And the long grass and deep rough far off settle towards their
          // own plain colour - as the country picture paints the long
          // grass past them - rather than a dark, blotched band (their
          // patches, the far macro grain and the dunes' hollows together).
          ${E?`grass = mix(grass, mix(gLight, gDark, 0.5) * ${Zn.flat.toFixed(2)}, gFarEase * ${Zn.settle.toFixed(2)});`:""}
          // A shade darker after rain.
          grass = gWetGround(grass);
          ${Vl?`// On Ultra (or with wet reflections), after rain: puddles lying in the turf - in patches,
          // more and bigger the wetter it is, ragged at their edges; never
          // on the green with the cup.
          if (gWet > 0.05 && gHole.z <= 0.0) {
            float pn = 0.7 * gNoise(w * 0.09 + 31.0) + 0.3 * gNoise(w * 0.6 + 5.0);
            gPuddle = smoothstep(0.86 - 0.2 * gWet, 0.9 - 0.2 * gWet, pn) * smoothstep(0.05, 0.4, gWet);
            // The grass at a puddle's edge darker, soaked.
            grass *= 1.0 - 0.3 * smoothstep(0.78 - 0.2 * gWet, 0.88 - 0.2 * gWet, pn) * gWet;
          }`:""}
          ${Pe?`// While it rains (the Rain on the ground switch): drops splashing
          // on the turf near the camera - in half-metre cells, each its own
          // time, a ring spreading and fading - more the harder it rains.
          if (gRain > 0.02) {
            vec2 dc = floor(gWorld.xz * 2.0);
            vec2 df = fract(gWorld.xz * 2.0) - 0.5;
            float dh = fract(sin(dot(dc, vec2(12.9898, 78.233))) * 43758.5453);
            float dt = fract(gTime * 1.7 + dh * 7.0);
            vec2 dat = (vec2(fract(dh * 7.13), fract(dh * 3.71)) - 0.5) * 0.5;
            float dr = length(df - dat);
            float near = 1.0 - smoothstep(10.0, 28.0, distance(cameraPosition.xz, gWorld.xz));
            gDrops = (1.0 - smoothstep(0.0, 0.025, abs(dr - dt * 0.24))) * (1.0 - dt) * step(dh, gRain * 0.8) * near;
          }`:""}
          diffuseColor.rgb *= gDistance(grass, gWorld);
          ${P?`// The cup's hole - only in the patch round the cup (look/cupcut.js:
          // anywhere else the twin without it is drawn, GROUND_UNCUT).
          #ifndef GROUND_UNCUT
          if (gHole.z > 0.0 && distance(gWorld.xz, gHole.xy) < gHole.z) discard;
          #endif`:""}
          ${u?`// A ragged, soft line where it gives way to the ground beneath.
          float cut = 0.2 + 0.45 * gNoise(w * 0.35) + 0.2 * gNoise(w * 1.7);
          // Worn grass fades in softly and in clumps - thin here, thick
          // there - rather than to a ragged line.
          diffuseColor.a *= gWorn > 0.0
            ? smoothstep(0.12, 0.55, gEdge * (0.2 + 1.0 * gNoise(w * 1.3 + 7.0) + 0.45 * gNoise(w * 3.4)))
            : smoothstep(cut - 0.14, cut + 0.14, gEdge);`:""}
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Pe?Lh("gLean"):""}`).replace("#include <opaque_fragment>",`#if defined(GROUND_PUDDLES) && defined(USE_FOG)
        if (gPuddle > 0.0) {
          vec3 pv = normalize(cameraPosition - gWorld);
          float pf = 0.3 + 0.7 * pow(1.0 - max(pv.y, 0.0), 4.0);
          vec3 sky = fogColor * 1.05;
          outgoingLight = mix(outgoingLight, mix(outgoingLight * 0.45, sky, pf), gPuddle);
        }
        #endif
        // The drops' rings: a glint of the sky's light, faint on the turf,
        // clear on a puddle.
        #ifdef USE_FOG
        if (gDrops > 0.0) outgoingLight = mix(outgoingLight, fogColor * 1.15, gDrops * mix(0.22, 0.7, gPuddle));
        #endif
        // Wet turf's sheen: the sky's light off it, little looking down on
        // it, more looking along it (a Fresnel rise), in patches as water
        // lies unevenly in a sward. (Not on the long grass and deep rough,
        // which don't lie flat to shine: a hundred metres off in the rain
        // they went a pale grey under it, and the trees on them read as
        // standing on a fairway. And the rough far less than mown grass
        // (gShine): it did the same along the show reel's 15th in the rain.)
        #if defined(GROUND_SHINE) && defined(USE_FOG)
        if (gWet > 0.02) {
          vec3 sv = normalize(cameraPosition - gWorld);
          float graze = pow(1.0 - max(sv.y, 0.0), 5.0);
          float lies = 0.55 + 0.45 * gNoise(gWorld.xz * 0.21 + 11.0);
          float sheen = gWet * (0.04 + 0.42 * graze) * lies * gShine;
          outgoingLight = mix(outgoingLight, fogColor * 1.08, sheen);
        }
        #endif
        #include <opaque_fragment>`)},y.customProgramCacheKey=()=>`grass-v12${m>0?"d":""}-${Ah}-${At?"u":Pe?"h":"s"}${zl?"-hero":""}${Lt?"-p":""}${u?"-edge":""}${M?"-clean":""}${b?"-rim":""}${w?"-er2":""}${Wl?"-shine":""}${E?"-st":""}${P?"-cup":""}-r1`,on(y,"grass",{light:D.gLight.value,dark:D.gDark.value,stripeWidth:t,stripeAngle:r,mow:v,mowDir:S,centre:g,cleanup:M,rim:b,edgeRings:w,patch:o,patchScale:i,detailScale:a,detail:s,detailMap:D.gDetail,tint:l,hole:c,edge:u,layer:f,worn:d,soil:h,clumps:_,settle:E,wind:p,dune:m,grain:x,fine:Pe,hero:zl,tex:Pe,puddleDark:Vl}),Yn(y,"ground")}function my(e,n,t=()=>0,r=0){return jS(e,[{off:0,edge:1},{off:n,edge:0}],t,r)}function jS(e,n,t=()=>0,r=0){let o=e.length,i=Vi(e),a=Wh(e,i),s=typeof n=="function"?n:()=>n,l=e.map((_,E)=>s(E)),c=l[0].length,u=[],f=[],d=[];for(let _=0;_<o;_++){let[E,p]=e[_],[m,v]=a[_];for(let S of l[_]){let g=E+m*S.off,M=p+v*S.off;u.push(g,t(g,M)+r,M),f.push(S.edge)}for(let S=0;S+1<c;S++){let g=_*c+S,M=(_+1)%o*c+S,b=l[_][S+1].off>l[_][S].off;i>0===b?d.push(g,g+1,M,M,g+1,M+1):d.push(g,M,g+1,M,M+1,g+1)}}let h=new St;return h.setAttribute("position",new jt(u,3)),h.setAttribute("gEdgeIn",new jt(f,1)),h.setIndex(d),h.computeVertexNormals(),h}function gy(e,n,t,r){let o=e.geometry.attributes.position,i=new Float32Array(o.count);for(let a=0;a<o.count;a++){let s=o.getX(a)-n,l=o.getZ(a)-t;i[a]=r(Math.atan2(l,s))-Math.hypot(s,l)}return e.geometry.setAttribute("gRimIn",new Ue(i,1)),e}function _y(e){return{mow:e.kind,mowDir:yh(e.dir)}}function vy(e,n,t,r,o=1){let i=[],a=(s,l,c,u)=>{let f=Math.max(1,Math.ceil(Math.hypot(c-s,u-l)/o));for(let d=0;d<f;d++)i.push([s+(c-s)*d/f,l+(u-l)*d/f])};return a(e,n,t,n),a(t,n,t,r),a(t,r,e,r),a(e,r,e,n),i}var mt=ht,Yh=1,Wi=1.25,Zn={fromAll:90,toAll:240,from:25,to:110,patch:.2,clumps:.6,flat:.92,settle:.75},xy={rough:{light:mt.rough[0],dark:mt.rough[1],stripeWidth:0,patch:.35,patchScale:.02,detailScale:.9,tint:.7,clumps:Yh,wind:1,shine:.25,layer:Dt.rough},deep:{light:mt.deep,dark:mt.deep,stripeWidth:0,patch:.45,patchScale:.05,detailScale:.7,detail:1,tint:.8,clumps:Wi,wind:1,settle:!0,layer:Dt.deep},duneRough:{light:mt.duneRough,dark:mt.duneRough,stripeWidth:0,patch:.2,patchScale:.03,detailScale:.9,detail:1,tint:.6,clumps:Yh*.8,wind:2,dune:1,shine:.25,layer:Dt.rough},fescue:{light:mt.fescue,dark:mt.fescueDry,stripeWidth:0,patch:.22,patchScale:.035,detailScale:.6,detail:1,tint:.6,clumps:Wi*.7,wind:2.6,dune:1,settle:!0,layer:Dt.deep},hay:{light:mt.hay,dark:mt.hayDry,stripeWidth:0,patch:.25,patchScale:.03,detailScale:.6,detail:1,tint:.55,clumps:Wi*.6,wind:3.2,dune:1,settle:!0,layer:Dt.deep},longGreen:{light:mt.longGreen,dark:mt.longGreen,stripeWidth:0,patch:.65,patchScale:.035,detailScale:.7,detail:1,tint:.9,clumps:Wi*1.3,wind:2.3,dune:.7,settle:!0,layer:Dt.deep},fairway:{light:mt.fairway[0],dark:mt.fairway[1],stripeWidth:9,stripeAngle:Math.PI/2,patch:.18,layer:Dt.fairway},semi:{light:mt.firstCut[0],dark:mt.firstCut[1],stripeWidth:0,patch:.26,patchScale:.03,detailScale:.8,tint:.6,clumps:.35,wind:.5,shine:.6,layer:Dt.semi},green:{light:mt.green[0],dark:mt.green[1],stripeWidth:3,stripeAngle:0,patch:.1,patchScale:.08,detailScale:.5,detail:.5,tint:.2,layer:Dt.green},fringe:{light:mt.fringe,dark:mt.fringe,stripeWidth:0,patch:.12,detailScale:.7,layer:Dt.fringe},tee:{light:mt.tee[0],dark:mt.tee[1],stripeWidth:1.5,stripeAngle:0,patch:.1,layer:Dt.tee}};function Sy(e,n,t=Dt.fairway){let r=new yt(e,n);return r.renderOrder=-10+t,r.receiveShadow=!0,r}var QS=Object.freeze({pine:1.23,leaf:.68,plane:.7,birch:.39,willowleaf:.49,poplar:.53,bush:.31,oak:1.07,chestnut:1.53,chestnutwhorl:1.53,spruce:1.06,beech:1.31,hawthorn:.45,scots:.95,cedar:.95,holly:.43}),JS=.6,eE=.25,qh=60,Xi=e=>(QS[e]??1)*JS;function Zh(e,n,t){let r=a=>Math.min(qh,Math.max(1,Math.ceil(a/t-eE))),[o,i]=[r(e),r(n)];return o*i===1?[0,0]:[o,i]}function jh(e,n){let t=Math.min(qh-1,2*Math.round((2*e/n-1)/2)+1);return t>=3?t:0}function $l(e,n,t){let r=Math.sin(e*12.9898+n*78.233+t*37.719)*43758.5453;return Math.floor((r-Math.floor(r))*256)&255}var gr=4,Kl=(e,n,t,r=!1)=>[e,n,t&255,r?1:0],Qh=.47,Jh=.4;var tE={least:.78,turn:.3,drop:.12,shade:[.84,1.16],tint:[1.07,1.03,.88],sharp:.7,far:[12,6]},nE=`attribute vec4 leafTile;
varying vec4 vLeafTile;`,rE="vLeafTile = floor(leafTile * 255.0 + 0.5);",oE="varying vec4 vLeafTile;";function iE(e,n,t=!0){let r=i=>i.toFixed(5),o=tE;return`#ifdef USE_MAP
  vec2 fLeafUv = vMapUv;
  vec4 sampledDiffuseColor;
  {
    vec2 tCs = vec2(${r(1/e)}, ${r(1/n)});
    vec2 tOrg = floor(vMapUv / tCs) * tCs;
    vec2 tC = (vMapUv - tOrg) / tCs;
    vec2 tK = max(vLeafTile.xy, vec2(1.0));
    float tZ = vLeafTile.z;
    vec2 tT = tC * tK;
    vec2 tDx = dFdx(tT);
    vec2 tDy = dFdy(tT);
    // (How much of the card's picture shown once: by a cluster's size on screen.)
    float tFar = smoothstep(${r(1/o.far[0])}, ${r(1/o.far[1])}, max(length(tDx), length(tDy)));
    float tCut = 0.0;
    float tShift = 0.0;
    vec2 tI = floor(tT);
    if (tK.x > 1.5 && mod(tI.y + tZ, 2.0) > 0.5) {
      tT.x += 0.5;
      tShift = 0.5;
      tI.x = floor(tT.x);
      if (tI.x < 0.5 || tI.x > tK.x - 0.5) tCut = 1.0;
    }
    vec2 tF = tT - tI;
    float tH = fract(sin(dot(tI + tZ, vec2(12.9898, 78.233))) * 43758.5453);
    float tH2 = fract(sin(dot(tI + tZ, vec2(39.346, 11.135))) * 24634.6345);
    float tH3 = fract(tH2 * 17.0);
    if (tH < 0.5) tF.x = 1.0 - tF.x;
    if (fract(tH * 4.0) < 0.5) tF.y = 1.0 - tF.y;
    if (fract(tH * 16.0) < 0.5) { tF = tF.yx; tDx = tDx.yx; tDy = tDy.yx; }
    float tS = ${r(o.least)} + ${r(1-o.least)} * fract(tH * 64.0);
    float tR = (fract(tH2 * 5.0) - 0.5) * ${r(o.turn*2)};
    vec2 tP = tF - 0.5;
    tP = vec2(tP.x * cos(tR) - tP.y * sin(tR), tP.x * sin(tR) + tP.y * cos(tR)) / tS;
    tP += (vec2(tH3, fract(tH3 * 7.0)) - 0.5) * (1.0 - tS) / tS;
    tF = tP + 0.5;
    if (tF.x < 0.0 || tF.x > 1.0 || tF.y < 0.0 || tF.y > 1.0) tCut = 1.0;
    if (tH2 < ${r(o.drop)} && tK.x * tK.y > 3.5) tCut = 1.0;
    // (A shoot end: only the clusters inside its rim.)
    if (vLeafTile.w > 0.5 && length((tI + 0.5 - vec2(tShift, 0.0)) / tK - 0.5) + ${r(Jh)} / tK.x > ${r(Qh)}) tCut = 1.0;
    vec2 tUv = tOrg + (0.01 + clamp(tF, 0.0, 1.0) * 0.98) * tCs;
    vec4 tLeaf = textureGrad(map, tUv, tDx * tCs * ${r(o.sharp)} / tS, tDy * tCs * ${r(o.sharp)} / tS);
    tLeaf.a *= 1.0 - tCut;
    ${t?`tLeaf.rgb *= (${r(o.shade[0])} + ${r(o.shade[1]-o.shade[0])} * fract(tH * 256.0)) * mix(vec3(1.0), vec3(${o.tint.map(r).join(", ")}), fract(tH2 * 29.0));`:""}
    // (A card showing its picture once: exactly as it was.)
    bool tOn = vLeafTile.x * vLeafTile.y > 0.5;
    if (tOn) fLeafUv = tUv;
    vec4 tOne = texture2D(map, vMapUv);
    sampledDiffuseColor = tOn ? mix(tLeaf, tOne, tFar) : tOne;
  }
  diffuseColor *= sampledDiffuseColor;
#endif`}function Yl(e,n,t,r=!0){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${nE}`).replace("#include <uv_vertex>",`#include <uv_vertex>
${rE}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${oE}`).replace("#include <map_fragment>",iE(n,t,r)).replace(/vMapUv \* LEAF_GRID/g,"fLeafUv * LEAF_GRID")}var aE={solid:[70,130],back:.62};function ep(e,n,t,r,o=aE){let i=a=>a.toFixed(5);return`// Its kind's clusters at its cards' size, each turned by chance, and
        // clear between them - no dark balloon under the leaves.
        float tSpans[${t.length}] = float[${t.length}](${t.map(i).join(", ")});
        tQ *= ${i(r)} / tSpans[int(vCell.x * ${i(e)} + 0.5) + int(vCell.y * ${i(n)} + 0.5) * ${e}];
        vec2 tDqx = dFdx(tQ);
        vec2 tDqy = dFdy(tQ);
        vec2 tQi = floor(tQ);
        vec2 tQf = tQ - tQi;
        float tQh = fract(sin(dot(tQi + vCell * 16.0, vec2(12.9898, 78.233))) * 43758.5453);
        if (tQh < 0.5) tQf.x = 1.0 - tQf.x;
        if (fract(tQh * 4.0) < 0.5) tQf.y = 1.0 - tQf.y;
        if (fract(tQh * 16.0) < 0.5) { tQf = tQf.yx; tDqx = tDqx.yx; tDqy = tDqy.yx; }
        vec2 tUv = vCell + (0.02 + tQf * 0.96) * tCellSize;
        vec4 tLeaf = textureGrad(tLeaves, tUv, tDqx * tCellSize, tDqy * tCellSize);
        diffuseColor.a *= mix(smoothstep(0.2, 0.6, tLeaf.a), 1.0, smoothstep(${i(o.solid[0])}, ${i(o.solid[1])}, length(vViewPosition)));
        if (diffuseColor.a < 0.04) discard;
        // (Its far side, seen between the clusters: in the tree's shade.)
        if (!gl_FrontFacing) diffuseColor.rgb *= ${i(o.back)};`}function ke(e,n=!1){let t=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),i={},a={},s=e[0].morphTargetsRelative,l=new St,c=0;for(let u=0;u<e.length;++u){let f=e[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;i[h]===void 0&&(i[h]=[]),i[h].push(f.attributes[h]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(s!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(f.morphAttributes[h])}if(n){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,f=[];for(let d=0;d<e.length;++d){let h=e[d].index;for(let _=0;_<h.count;++_)f.push(h.getX(_)+u);u+=e[d].attributes.position.count}l.setIndex(f)}for(let u in i){let f=tp(i[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let E=0;E<a[u].length;++E)h.push(a[u][E][d]);let _=tp(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function tp(e){let n,t,r,o=-1,i=0;for(let c=0;c<e.length;++c){let u=e[c];if(n===void 0&&(n=u.array.constructor),n!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=u.normalized),r!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=u.count*t}let a=new n(i),s=new Ue(a,t,r),l=0;for(let c=0;c<e.length;++c){let u=e[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,h=u.count;d<h;d++)for(let _=0;_<t;_++){let E=u.getComponent(d,_);s.setComponent(d+f,_,E)}}else a.set(u.array,l);l+=u.count*t}return o!==void 0&&(s.gpuType=o),s}function ql(e,n=1e-4){n=Math.max(n,Number.EPSILON);let t={},r=e.getIndex(),o=e.getAttribute("position"),i=r?r.count:o.count,a=0,s=Object.keys(e.attributes),l={},c={},u=[],f=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,S=s.length;v<S;v++){let g=s[v],M=e.attributes[g];l[g]=new M.constructor(new M.array.constructor(M.count*M.itemSize),M.itemSize,M.normalized);let b=e.morphAttributes[g];b&&(c[g]||(c[g]=[]),b.forEach((w,x)=>{let A=new w.array.constructor(w.count*w.itemSize);c[g][x]=new w.constructor(A,w.itemSize,w.normalized)}))}let h=n*.5,_=Math.log10(1/n),E=Math.pow(10,_),p=h*E;for(let v=0;v<i;v++){let S=r?r.getX(v):v,g="";for(let M=0,b=s.length;M<b;M++){let w=s[M],x=e.getAttribute(w),A=x.itemSize;for(let y=0;y<A;y++)g+=`${Math.trunc(x[f[y]](S)*E+p)},`}if(g in t)u.push(t[g]);else{for(let M=0,b=s.length;M<b;M++){let w=s[M],x=e.getAttribute(w),A=e.morphAttributes[w],y=x.itemSize,P=l[w],D=c[w];for(let U=0;U<y;U++){let L=f[U],I=d[U];if(P[I](a,x[L](S)),A)for(let B=0,F=A.length;B<F;B++)D[B][I](a,A[B][L](S))}}t[g]=a,u.push(a),a++}}let m=e.clone();for(let v in e.attributes){let S=l[v];if(m.setAttribute(v,new S.constructor(S.array.slice(0,a*S.itemSize),S.itemSize,S.normalized)),v in c)for(let g=0;g<c[v].length;g++){let M=c[v][g];m.morphAttributes[v][g]=new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)}}return m.setIndex(u),m}function Ay(e,n=Math.PI/3){let t=e.index?e.toNonIndexed():e,r=t.attributes.position,o=r.count,i;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)i=r.array;else{i=new Float64Array(o*3);for(let g=0;g<o;g++)i[3*g+0]=r.getX(g),i[3*g+1]=r.getY(g),i[3*g+2]=r.getZ(g)}let a=Math.cos(n),s=(1+1e-10)*100,l=o/3,c=new Float64Array(l*3);for(let g=0;g<l;g++){let M=9*g,b=i[M+0],w=i[M+1],x=i[M+2],A=i[M+3],y=i[M+4],P=i[M+5],D=i[M+6],U=i[M+7],L=i[M+8],I=D-A,B=U-y,F=L-P,W=b-A,X=w-y,K=x-P,Q=B*K-F*X,ve=F*W-I*K,he=I*X-B*W,He=1/(Math.sqrt(Q*Q+ve*ve+he*he)||1);c[3*g+0]=Q*He,c[3*g+1]=ve*He,c[3*g+2]=he*He}let u=new Int32Array(o),f=new Float64Array(o*3),d=1;for(;d<o*2;)d<<=1;let h=d-1,_=new Int32Array(d),E=0;for(let g=0;g<o;g++){let M=3*g,b=Math.trunc(i[M+0]*s),w=Math.trunc(i[M+1]*s),x=Math.trunc(i[M+2]*s),A=(Math.imul(b,73856093)^Math.imul(w,19349663)^Math.imul(x,83492791))&h;for(;;){let y=_[A];if(y===0){let D=3*E;f[D+0]=b,f[D+1]=w,f[D+2]=x,_[A]=E+1,u[g]=E++;break}let P=3*(y-1);if(f[P+0]===b&&f[P+1]===w&&f[P+2]===x){u[g]=y-1;break}A=A+1&h}}let p=new Int32Array(E+1);for(let g=0;g<o;g++)p[u[g]+1]++;for(let g=0;g<E;g++)p[g+1]+=p[g];let m=new Int32Array(o),v=p.slice(0,E);for(let g=0;g<l;g++){let M=3*g;m[v[u[M+0]]++]=g,m[v[u[M+1]]++]=g,m[v[u[M+2]]++]=g}let S=new Float32Array(o*3);for(let g=0;g<l;g++){let M=3*g,b=c[M+0],w=c[M+1],x=c[M+2];for(let A=0;A<3;A++){let y=M+A,P=u[y],D=0,U=0,L=0;for(let B=p[P],F=p[P+1];B<F;B++){let W=3*m[B],X=c[W+0],K=c[W+1],Q=c[W+2];b*X+w*K+x*Q>a&&(D+=X,U+=K,L+=Q)}let I=1/(Math.sqrt(D*D+U*U+L*L)||1);S[3*y+0]=D*I,S[3*y+1]=U*I,S[3*y+2]=L*I}}return t.setAttribute("normal",new Ue(S,3,!1)),t}var sE={size:70,fine:26,hue:.03,sat:.08,light:.055};function np(e,n,t=0){let r=sE,o=ii(e,n,r.size,t^334461)*2-1,i=ii(e+113.7,n-41.3,r.fine,t^11239)*2-1,a=.7*o+.3*i,s=ii(e-57.1,n+89.9,r.size*1.3,t^30657)*2-1;return{hue:-r.hue*a,sat:r.sat*s,light:r.light*a}}var Ho={radius:9,crowded:6,hue:.012,sat:.04,light:.045};function rp(e,{radius:n=Ho.radius,crowded:t=Ho.crowded}={}){let r=n,o=new Map,i=(l,c)=>l*73856093+c*19349663;e.forEach(([l,c],u)=>{let f=i(Math.floor(l/r),Math.floor(c/r)),d=o.get(f);d?d.push(u):o.set(f,[u])});let a=new Float32Array(e.length),s=n*n;return e.forEach(([l,c],u)=>{let f=Math.floor(l/r),d=Math.floor(c/r),h=0;for(let _=f-1;_<=f+1;_++)for(let E=d-1;E<=d+1;E++)for(let p of o.get(i(_,E))??[]){if(p===u)continue;let m=e[p][0]-l,v=e[p][1]-c;m*m+v*v<=s&&h++}a[u]=Math.max(0,1-h/t)}),a}function op(e,n){let t=n*2-1;return{hue:e.hue-Ho.hue*t,sat:e.sat+Ho.sat*t,light:e.light+Ho.light*t}}var _r={r:{oak:2.1,leaf:1.8,willow:1.9,poplar:1.3,birch:1.2,bush:1,pine:1.7,scots:1.7,spruce:1.6,column:1.1,snag:.9,beech:2.2,chestnut:2,cedar:2.3,holly:1.1,hawthorn:1.2},least:.6,most:3,needles:new Set(["pine","scots","spruce","column","cedar"]),lift:.02},ip={leaves:[1,1,1],needles:[1.12,.92,.78],soil:[.92,.9,.88]};function ap(e,n=1,t=0){let r=_r.r[e]??_r.r.leaf,o=Math.min(_r.most,Math.max(_r.least,r*n)),i=e==="snag"?"soil":_r.needles.has(e)?"needles":"leaves",a=Math.sin((t+1)*12.9898)*43758.5453;return{r:o,litter:i,turn:(a-Math.floor(a))*Math.PI*2}}function lE(e){return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var to=null;function cE(){if(to)return to;let e=512,n=document.createElement("canvas");n.width=n.height=e;let t=n.getContext("2d"),r=lE(61447),o=e/2;for(let i=0;i<160;i++){let a=r()*Math.PI*2,s=Math.pow(r(),.7)*o*.78,l=o*(.08+r()*.16)*(1-s/o*.5),c=t.createRadialGradient(o+Math.cos(a)*s,o+Math.sin(a)*s,0,o+Math.cos(a)*s,o+Math.sin(a)*s,l),u=40+r()*22,f=.34+r()*.2;c&&(c.addColorStop(0,`rgba(${u+22},${u+10},${u-6},${f})`),c.addColorStop(1,`rgba(${u+22},${u+10},${u-6},0)`),t.fillStyle=c,t.fillRect(0,0,e,e))}for(let i=0;i<900;i++){let a=r()*Math.PI*2,s=Math.pow(r(),.85)*o*.86,l=1-Math.pow(s/(o*.86),2);if(r()>l+.15)continue;let c=r(),[u,f,d]=c<.45?[118,82,44]:c<.75?[150,112,60]:c<.9?[92,64,38]:[98,110,52],h=.8+r()*.4;t.save(),t.translate(o+Math.cos(a)*s,o+Math.sin(a)*s),t.rotate(r()*Math.PI),t.fillStyle=`rgba(${u*h},${f*h},${d*h},${.6+r()*.35})`,t.beginPath(),t.ellipse(0,0,3+r()*4,1.6+r()*2,0,0,Math.PI*2),t.fill(),t.restore()}t.lineCap="round";for(let i=0;i<70;i++){let a=r()*Math.PI*2,s=r()*o*.7,l=o+Math.cos(a)*s,c=o+Math.sin(a)*s,u=r()*Math.PI,f=6+r()*16;t.strokeStyle=`rgba(${60+r()*30},${44+r()*20},28,${.55+r()*.3})`,t.lineWidth=1+r()*1.4,t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(u)*f,c+Math.sin(u)*f),t.stroke()}for(let i=0;i<6;i++){let a=i/6*Math.PI*2+r()*.6;t.strokeStyle="rgba(58,40,24,0.55)",t.lineWidth=7-i*.4,t.beginPath(),t.moveTo(o,o);let s=o*(.22+r()*.18),l=(r()-.5)*.5;t.quadraticCurveTo(o+Math.cos(a+l)*s*.6,o+Math.sin(a+l)*s*.6,o+Math.cos(a)*s,o+Math.sin(a)*s),t.stroke()}return to=new To(n),to.colorSpace=kr,to.anisotropy=4,to}var fE={pc:{seg:20,rings:[0,.35,.7,1]},phone:{seg:12,rings:[0,.5,1]}};function sp(e,n,{phone:t=Lt}={}){if(!e.length)return null;let{seg:r,rings:o}=fE[t?"phone":"pc"],i=1+r*(o.length-1),a=new Float32Array(e.length*i*3),s=new Float32Array(e.length*i*2),l=new Float32Array(e.length*i*3),c=[];e.forEach((_,E)=>{let p=ap(_.kind,_.width,_.seed),m=ip[p.litter],v=E*i,S=(g,M,b,w,x)=>{a.set([M,n(M,b)+_r.lift,b],(v+g)*3),s.set([w,x],(v+g)*2),l.set(m,(v+g)*3)};S(0,_.x,_.z,.5,.5);for(let g=1;g<o.length;g++)for(let M=0;M<r;M++){let b=M/r*Math.PI*2,w=o[g]*p.r;S(1+(g-1)*r+M,_.x+Math.cos(b)*w,_.z+Math.sin(b)*w,.5+Math.cos(b+p.turn)*o[g]*.5,.5+Math.sin(b+p.turn)*o[g]*.5)}for(let g=0;g<r;g++)c.push(v,v+1+(g+1)%r,v+1+g);for(let g=1;g<o.length-1;g++){let M=v+1+(g-1)*r,b=M+r;for(let w=0;w<r;w++){let x=(w+1)%r;c.push(M+w,M+x,b+w,b+w,M+x,b+x)}}});let u=new St;u.setAttribute("position",new Ue(a,3)),u.setAttribute("uv",new Ue(s,2)),u.setAttribute("color",new Ue(l,3)),u.setIndex(c),u.computeVertexNormals();let f=u.attributes.normal;for(let _=0;_<f.count;_++)f.getY(_)<0&&f.setXYZ(_,-f.getX(_),-f.getY(_),-f.getZ(_));let d=Yn(Xl(new Tn({map:cE(),vertexColors:!0,transparent:!0,depthWrite:!1}),Dt.wear),"ground"),h=new yt(u,d);return h.name="tree feet",h.renderOrder=-10+Dt.wear,h.receiveShadow=!0,h}var xr=null,fp=typeof fetch=="function"&&typeof location<"u"&&/^https?:$/.test(location.protocol)?fetch("/api/bakes").then(e=>e.ok?e.json():null).then(e=>{xr=gf(e)}).catch(()=>{}):Promise.resolve();function Oy(){return!!xr}function Ki(e,n=!1){let t=r=>n?r.slice():r;return{attributes:Object.entries(e.attributes).map(([r,o])=>[r,t(o.array),o.itemSize,!!o.normalized]),index:e.index?t(e.index.array):null,groups:e.groups.map(r=>({...r})),drawRange:[e.drawRange.start,e.drawRange.count],sphere:!!e.boundingSphere,box:!!e.boundingBox}}function jl(e){let n=new St;for(let[t,r,o,i]of e.attributes)n.setAttribute(t,new Ue(r,o,i));e.index&&n.setIndex(new Ue(e.index,1));for(let t of e.groups??[])n.addGroup(t.start,t.count,t.materialIndex);return e.drawRange&&n.setDrawRange(e.drawRange[0],e.drawRange[1]),e.box&&n.computeBoundingBox(),e.sphere&&n.computeBoundingSphere(),n}var up=e=>e?.isBufferGeometry?Ki(e):e,uE=e=>Nr(e??null,{as:up});function $i(e){if(e===null||typeof e!="object")return e;if(ArrayBuffer.isView(e))return e.slice();if(Array.isArray(e))return e.map($i);let n={};for(let[t,r]of Object.entries(e))n[t]=$i(r);return n}var Bo=class{constructor(n,t=new Map){this.key=n,this.kept=t,this.used=new Map,this.made=new Map,this.hits=0,this.misses=0,this.first=!1,this.ms=0}partKey(n,t){return`${n}:${uE(t)}`}*partKeySteps(n,t){let r=performance.now(),o=yield*hf(t??null,{as:up});return this.ms+=performance.now()-r,`${n}:${o}`}take(n){let t=this.used.get(n)??this.made.get(n)??this.kept.get(n);if(t!==void 0)return this.made.has(n)||this.used.set(n,t),$i(t)}has(n,t){let r=this.partKey(n,t);return this.made.has(r)||this.used.has(r)||this.kept.has(r)}geometry(n,t,r,{keep:o=null}={}){let i=performance.now(),a=this.partKey(n,t),s=this.take(a);if(this.ms+=performance.now()-i,s)return this.hits++,jl(s);let l=r();if(this.misses++,o&&!o())return l;let c=performance.now();return this.made.set(a,Ki(l,!0)),this.ms+=performance.now()-c,l}find(n,t){let r=performance.now(),o=this.partKey(n,t);return this.ms+=performance.now()-r,this.findAt(o)}findAt(n){let t=performance.now(),r=this.take(n);return this.ms+=performance.now()-t,r!==void 0&&this.hits++,r}keep(n,t,r){this.keepAt(this.partKey(n,t),r)}keepAt(n,t){if(t==null)return;let r=performance.now();this.made.set(n,$i(t)),this.ms+=performance.now()-r,this.misses++}get changed(){return this.made.size>0}entries(){return new Map([...this.used,...this.made])}bytes(){return pf(this.entries())}summary(){return{hits:this.hits,misses:this.misses,ms:Math.round(this.ms)}}};async function Ql(e,n,t="holes"){await fp;let r=xr?.[t]&&n?Da(xr[t],e,n):null;if(!r)return null;try{let o=await fetch(`/api/bakes/${r}`);return o.ok?new Bo(r,mf(await o.arrayBuffer())):new Bo(r)}catch(o){return console.warn("Couldn't read the kept hole; building it afresh:",o?.message??o),new Bo(r)}}function Hy(e,n){return xr&&n?Da(xr.holes,e,n):null}async function By(){if(await fp,!xr)return null;try{let e=await fetch("/api/bakes?names=1");if(!e.ok)return null;let n=await e.json();return Array.isArray(n?.names)?new Set(n.names):null}catch{return null}}var lp=!1,vr=null,Zl=typeof Worker>"u",dE=1,no=new Map;function hE(){if(Zl)return null;if(vr)return vr;try{vr=new Worker(new URL("../bakeworker.js",import.meta.url),{type:"module"})}catch{return Zl=!0,null}return vr.onmessage=({data:e})=>{let n=no.get(e.id);no.delete(e.id),n?.(e)},vr.onerror=()=>{Zl=!0,vr=null;for(let e of no.values())e({error:"the worker stopped"});no.clear()},vr}function dp(e,n=new Set){if(!e||typeof e!="object")return n;if(ArrayBuffer.isView(e))return e.buffer instanceof ArrayBuffer&&n.add(e.buffer),n;for(let t of e instanceof Map?e.values():Object.values(e))dp(t,n);return n}var pE=(e,n=!1)=>`/api/bakes/${e}${n?"?first=1":""}`;async function hp(e){if(!e?.changed)return 0;let n=r=>(lp||console.warn("Couldn't keep the hole for next time:",r?.message??r),lp=!0,0),t=hE();if(t){let r=e.entries(),o=dE++,i=new Promise(s=>no.set(o,s));try{t.postMessage({id:o,key:e.key,first:e.first,entries:r,back:mE},[...dp(r)])}catch(s){return no.delete(o),n(s)}let a=await i;return a.error?n(new Error(a.error)):a.data?cp(e,a.data,n):a.bytes}return cp(e,e.bytes(),n)}var mE=typeof window<"u"&&!!window.pocket;async function cp(e,n,t){try{let r=await fetch(pE(e.key,e.first),{method:"PUT",headers:{"Content-Type":"application/octet-stream"},body:new Blob([n])});if(!r.ok)throw new Error(`the server said ${r.status}`);return n.byteLength}catch(r){return t(r)}}function Gy(e,n={}){if(!e)return null;try{return Nr({site:e,...n})}catch{return null}}function pp(e,n,t,r,o){let i=Math.max(0,Math.floor(o));if(!i||t<=2*i||r<=2*i)return n;let a=e===n?e.slice():e,s=new Int32Array(t*r);for(let l=0;l<r;l++){let c=l*t,u=0;for(let f=0;f<2*i;f++)a[(c+f)*4+3]>=200&&u++;for(let f=i;f<t-i;f++)a[(c+f+i)*4+3]>=200&&u++,s[c+f]=u,a[(c+f-i)*4+3]>=200&&u--}for(let l=i;l<r-i;l++)for(let c=i;c<t-i;c++){let u=(l*t+c)*4;if(a[u+3]>16)continue;let f=0;for(let E=-i;E<=i;E++)f+=s[(l+E)*t+c];if(!f)continue;let d=0,h=0,_=0;for(let E=-i;E<=i;E++)for(let p=-i;p<=i;p++){let m=((l+E)*t+(c+p))*4;a[m+3]<200||(d+=a[m],h+=a[m+1],_+=a[m+2])}n[u]=d/f,n[u+1]=h/f,n[u+2]=_/f,n[u+3]=32}return n}var Go={near:3.5,close:6,apart:.36,out:1.06,radius:[.42,.58],droop:.3,wave:.3,up:.4,under:-.6,over:1,fresh:.3,freshTint:[1,1,.74]},Fn=6;function mp(e,n,t,r=Go){let o=[];for(let[m,v,S,g]of e){let M=Math.max(12,Math.round(g*g*10));for(let b=0;b<M;b++){let w=r.under+((r.over??1)-r.under)*((b+n())/M),x=b*2.39996+n()*.8,A=Math.sqrt(Math.max(0,1-w*w)),y=[A*Math.cos(x),w,A*Math.sin(x)],P=[m+y[0]*g*r.out,v+y[1]*g*r.out,S+y[2]*g*r.out];e.some(([D,U,L,I])=>(D!==m||U!==v||L!==S)&&Math.hypot(P[0]-D,P[1]-U,P[2]-L)<I*1.02)||o.push({at:P,dir:y,r:g,pick:n()})}}o.sort((m,v)=>m.pick-v.pick);let i=[];for(let m of o){if(i.length>=t)break;i.every(v=>Math.hypot(v.at[0]-m.at[0],v.at[1]-m.at[1],v.at[2]-m.at[2])>=r.apart*Math.min(v.r,m.r))&&i.push(m)}if(!i.length)return null;let a=[],s=[],l=[],c=[],u=[],f=new te,d=new te,h=new te,_=new te,E=new te;for(let{at:m,dir:v,r:S}of i){let g=S*(r.radius[0]+n()*(r.radius[1]-r.radius[0])),M=n()*Math.PI*2,b=.86+n()*.14;f.set(v[0],v[1]+r.up,v[2]).normalize(),d.set(0,1,0),Math.abs(f.y)>.92&&d.set(1,0,0),d.cross(f).normalize(),h.crossVectors(f,d);let w=a.length/3;a.push(m[0],m[1],m[2]),s.push(f.x,f.y,f.z),l.push(.5,.5);let x=((w+1)*2654435761>>>0)/4294967296<(r.fresh??0),[A,y,P]=x?r.freshTint:[b,b,b];c.push(A,y,P);for(let D=0;D<Fn;D++){let U=M+D/Fn*Math.PI*2,[L,I]=[Math.cos(U),Math.sin(U)],B=r.droop*g*(1+(D%2?r.wave:-r.wave));_.set(m[0],m[1],m[2]).addScaledVector(d,L*g).addScaledVector(h,I*g).addScaledVector(f,-B),E.copy(f).addScaledVector(d,L*.6).addScaledVector(h,I*.6).normalize(),a.push(_.x,_.y,_.z),s.push(E.x,E.y,E.z),l.push(.5+.5*L,.5+.5*I),c.push(A*.9,y*.9,P*.9),u.push(w,w+1+D,w+1+(D+1)%Fn)}}let p=new St;return p.setAttribute("position",new Ue(new Float32Array(a),3)),p.setAttribute("normal",new Ue(new Float32Array(s),3)),p.setAttribute("uv",new Ue(new Float32Array(l),2)),p.setAttribute("color",new Ue(new Float32Array(c),3)),p.setIndex(u),p}var Jl=(e,n=1)=>`rgb(${e*.42*n|0},${e*.7*n|0},${e*.3*n|0})`,gp=e=>`rgb(${e*.6|0},${Math.min(255,e*.95)|0},${e*.42|0})`,Yi=(e,n=0)=>`rgb(${e*(.38-n*.08)|0},${e*.7|0},${e*(.3+n*.22)|0})`,gE={leaves:26,len:[34,50],wide:.44,spines:4,spine:.3,berries:4,berry:4.4},_E={leaves:46,len:[17,27],lobes:3},vE={sprays:7,leaves:7,len:[24,34],wide:.3},xE={twigs:9,needles:30,len:[7,11]},SE={tufts:11,needles:22,len:[26,40]},EE={sprays:6,rosettes:9,needles:9,len:[7,10],cones:3};function ko(e,n,t,r,o,i){let a=[];for(let s=0;s<e;s++){let l=t()*Math.PI*2,c=n*r*Math.sqrt(t());a.push([n/2+Math.cos(l)*c,n/2+Math.sin(l)*c,t()*Math.PI*2,o+t()*(i-o)])}return a.sort((s,l)=>s[3]-l[3])}function ME(e,n,t,{dilate:r}){let o=gE,i=(s,l,c,u,f)=>{let d=u*o.wide;e.save(),e.translate(s,l),e.rotate(c);let h=E=>{let p=[];for(let m=0;m<=o.spines;m++){let v=(m+.5)/(o.spines+.5),S=Math.sin(Math.min(1,v*.98)*Math.PI)*.9+.1;p.push([u*(v-.5/(o.spines+.5))*.94,E*d*S*(1-o.spine)]),p.push([u*v*.94,E*d*S*(1+o.spine)])}return p},_=()=>{e.beginPath(),e.moveTo(0,0);for(let[E,p]of h(1))e.lineTo(E,p);e.lineTo(u,0);for(let[E,p]of h(-1).reverse())e.lineTo(E,p);e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(u*.05,u*.06),_(),e.fillStyle="rgba(10,22,10,0.3)",e.fill(),e.restore(),_(),e.fillStyle=Jl(f,.9),e.fill(),e.save(),e.globalCompositeOperation="source-atop",e.fillStyle=`rgba(${Math.min(255,f*1.25)|0},${Math.min(255,f*1.5)|0},${Math.min(255,f*1.05)|0},0.4)`,e.beginPath(),e.ellipse(u*.5,-d*.3,u*.3,d*.16,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(${f*.9|0},${Math.min(255,f*1.15)|0},${f*.5|0},0.9)`,e.lineWidth=Math.max(.6,u*.028),e.beginPath(),e.moveTo(u*.04,0),e.lineTo(u*.95,0),e.stroke(),e.restore(),e.restore()},a=ko(o.leaves,n,t,.36,92,168);for(let[s,l,c,u]of a)i(s,l,c,o.len[0]+t()*(o.len[1]-o.len[0]),u);for(let s=0;s<o.berries;s++){let l=t()*Math.PI*2,c=n*.3*Math.sqrt(t()),u=n/2+Math.cos(l)*c,f=n/2+Math.sin(l)*c,d=3+Math.floor(t()*3);for(let h=0;h<d;h++){let _=u+(t()-.5)*o.berry*2.4,E=f+(t()-.5)*o.berry*2.4,p=o.berry*(.8+t()*.35);e.fillStyle="rgb(150,14,18)",e.beginPath(),e.arc(_+p*.12,E+p*.14,p,0,Math.PI*2),e.fill(),e.fillStyle="rgb(255,52,40)",e.beginPath(),e.arc(_,E,p*.88,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,225,215,0.85)",e.beginPath(),e.arc(_-p*.3,E-p*.32,p*.26,0,Math.PI*2),e.fill()}}r(e,2)}function TE(e,n,t,{dilate:r}){let o=_E,i=(a,s,l,c,u)=>{e.save(),e.translate(a,s),e.rotate(l);let f=o.lobes+Math.floor(t()*2),d=()=>{e.beginPath(),e.moveTo(0,0);let h=44;for(let _=0;_<=h;_++){let E=-1+2*_/h,p=E*1.95,m=Math.pow(Math.abs(Math.cos(E*f*Math.PI*.5)),.55),v=c*(.34+.66*m)*(.62+.38*Math.cos(p*.5));e.lineTo(c*.18+Math.cos(p)*v*.82,Math.sin(p)*v*.82)}e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(c*.06,c*.07),d(),e.fillStyle="rgba(18,30,12,0.24)",e.fill(),e.restore(),d(),e.fillStyle=Jl(u),e.fill(),e.save(),e.translate(c*.3,0),e.scale(.55,.5),e.translate(-c*.18,0),d(),e.fillStyle=gp(u),e.fill(),e.restore(),e.strokeStyle=`rgba(${u*.75|0},${Math.min(255,u)|0},${u*.35|0},0.8)`,e.lineWidth=Math.max(.5,c*.035),e.beginPath(),e.moveTo(-c*.12,0),e.lineTo(c*.78,0),e.stroke(),e.restore()};for(let[a,s,l,c]of ko(o.leaves,n,t,.39,100,178))i(a,s,l,o.len[0]+t()*(o.len[1]-o.len[0]),c);r(e,1)}function bE(e,n,t,{dilate:r}){let o=vE,i=(s,l,c,u,f)=>{let d=u*o.wide;e.save(),e.translate(s,l),e.rotate(c);let h=()=>{e.beginPath(),e.moveTo(0,0);let _=16;for(let E=1;E<=_;E++)e.lineTo(E/_*u,d*Math.pow(Math.sin(E/_*Math.PI),.8)*(1-.25*(E/_)));for(let E=_;E>=0;E--)e.lineTo(E/_*u,-d*Math.pow(Math.sin(E/_*Math.PI),.8)*(1-.25*(E/_)));e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(u*.05,u*.06),h(),e.fillStyle="rgba(18,30,12,0.22)",e.fill(),e.restore(),h(),e.fillStyle=Jl(f),e.fill(),e.save(),e.translate(u*.15,0),e.scale(.7,.55),h(),e.fillStyle=gp(f),e.fill(),e.restore(),e.save(),e.globalCompositeOperation="source-atop",e.strokeStyle=`rgba(${f*.34|0},${f*.56|0},${f*.24|0},0.5)`,e.lineWidth=Math.max(.35,u*.014),e.beginPath();for(let _=1;_<=7;_++){let E=_/8.5;for(let p of[-1,1])e.moveTo(u*E,0),e.lineTo(u*(E+.1),p*d*.9*Math.sin((E+.1)*Math.PI))}e.stroke(),e.strokeStyle=`rgba(${f*.78|0},${Math.min(255,f*1.02)|0},${f*.36|0},0.85)`,e.lineWidth=Math.max(.5,u*.024),e.beginPath(),e.moveTo(0,0),e.lineTo(u*.95,0),e.stroke(),e.restore(),e.restore()},a=ko(o.sprays,n,t,.2,100,172);for(let[s,l,c,u]of a){let f=n*(.26+t()*.1);e.strokeStyle="rgb(92,74,52)",e.lineWidth=1.4,e.beginPath(),e.moveTo(s,l),e.lineTo(s+Math.cos(c)*f,l+Math.sin(c)*f),e.stroke();for(let d=o.leaves-1;d>=0;d--){let h=(d+.6)/o.leaves,_=d%2?1:-1,E=(o.len[0]+t()*(o.len[1]-o.len[0]))*(1-.3*h);i(s+Math.cos(c)*f*h,l+Math.sin(c)*f*h,c+_*(.75+t()*.2)*(d===o.leaves-1?.15:1),E,u*(.92+t()*.16))}}r(e,2)}function wE(e,n,t,{dilate:r}){let o=xE,i=[];for(let a=0;a<o.twigs;a++)i.push([n*(.16+.68*((a+t()*.6)/o.twigs)),n*(.14+t()*.2),Math.PI/2+(t()-.5)*.5,n*(.42+t()*.22),78+t()*62]);i.sort((a,s)=>a[4]-s[4]);for(let[a,s,l,c,u]of i){e.strokeStyle="rgb(84,62,40)",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.cos(l)*c,s+Math.sin(l)*c),e.stroke();for(let f=0;f<=o.needles;f++){let d=f/o.needles,h=a+Math.cos(l)*c*d,_=s+Math.sin(l)*c*d,E=(o.len[0]+t()*(o.len[1]-o.len[0]))*(1-.35*d);for(let p of[-1,1]){let m=l+p*(1+t()*.45),v=u+(t()-.5)*34;e.strokeStyle=Yi(v,.5),e.lineWidth=2.2,e.beginPath(),e.moveTo(h,_),e.lineTo(h+Math.cos(m)*E,_+Math.sin(m)*E),e.stroke()}}e.strokeStyle=Yi(u+70,.2),e.lineWidth=3,e.beginPath(),e.moveTo(a+Math.cos(l)*c*.94,s+Math.sin(l)*c*.94),e.lineTo(a+Math.cos(l)*c*1.04,s+Math.sin(l)*c*1.04),e.stroke()}r(e,1)}function AE(e,n,t,{dilate:r}){let o=SE;for(let[i,a,s,l]of ko(o.tufts,n,t,.33,86,150)){e.strokeStyle="rgb(120,84,52)",e.lineWidth=1.8,e.beginPath(),e.moveTo(i,a),e.lineTo(i-Math.cos(s)*16,a-Math.sin(s)*16),e.stroke();for(let c=0;c<o.needles;c++){let u=s+(t()-.5)*3.6,f=o.len[0]+t()*(o.len[1]-o.len[0]),d=l+(t()-.5)*40;e.strokeStyle=Yi(d,1),e.lineWidth=1.9,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+Math.cos(u)*f*.5+(t()-.5)*4,a+Math.sin(u)*f*.5+(t()-.5)*4,i+Math.cos(u)*f,a+Math.sin(u)*f),e.stroke()}}r(e,1)}function RE(e,n,t,{dilate:r}){let o=EE,i=[];for(let[a,s,l,c]of ko(o.sprays,n,t,.12,84,140)){let u=n*(.3+t()*.1);e.strokeStyle="rgb(96,72,50)",e.lineWidth=2,e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.cos(l)*u,s+Math.sin(l)*u),e.stroke();for(let f=0;f<o.rosettes;f++){let d=(f+.7)/o.rosettes,h=f%2?1:-1,_=(6+t()*9)*(1-.4*d),E=a+Math.cos(l)*u*d+Math.cos(l+h*1.25)*_,p=s+Math.sin(l)*u*d+Math.sin(l+h*1.25)*_;e.strokeStyle="rgb(96,72,50)",e.lineWidth=1.1,e.beginPath(),e.moveTo(a+Math.cos(l)*u*d,s+Math.sin(l)*u*d),e.lineTo(E,p),e.stroke();let m=c+(t()-.5)*36;for(let v=0;v<o.needles;v++){let S=v/o.needles*Math.PI*2+t()*.5,g=o.len[0]+t()*(o.len[1]-o.len[0]);e.strokeStyle=Yi(m+(t()-.5)*24,.85),e.lineWidth=1.8,e.beginPath(),e.moveTo(E,p),e.lineTo(E+Math.cos(S)*g,p+Math.sin(S)*g),e.stroke()}i.length<o.cones&&t()<.1&&i.push([E,p])}}for(let[a,s]of i){e.fillStyle="rgb(150,160,120)",e.beginPath(),e.ellipse(a,s-9,6.5,10,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(96,104,72,0.9)",e.lineWidth=.9;for(let l=-2;l<=2;l++)e.beginPath(),e.moveTo(a-6,s-9+l*3.4),e.lineTo(a+6,s-9+l*3.4),e.stroke()}r(e,1)}var Sr={holly:{paint:ME,seed:53,needles:!1},hawthorn:{paint:TE,seed:59,needles:!1},beech:{paint:bE,seed:61,needles:!1},spruce:{paint:wE,seed:71,needles:!0},scots:{paint:AE,seed:73,needles:!0},cedar:{paint:RE,seed:79,needles:!0}};var zo={samples:64,cover:.85,seen:.12,planes:3,size:2.1,tiles:2,tile:3,shade:.55,buried:.8},ec=new Map;function yE(e){if(!ec.has(e)){let n=[];for(let t=0;t<e;t++){let r=1-2*(t+.5)/e,o=Math.sqrt(1-r*r),i=t*2.399963229728653;n.push([Math.cos(i)*o,r,Math.sin(i)*o])}ec.set(e,n)}return ec.get(e)}function CE(e,n,t,r){let o=t[3]*r,i=e[0]-t[0],a=e[1]-t[1],s=e[2]-t[2],l=i*n[0]+a*n[1]+s*n[2],c=i*i+a*a+s*s-o*o;return c<=0?!0:l<0&&l*l-c>0}function PE(e,n=zo){let t=yE(n.samples);return e.map((r,o)=>{let i=0;for(let a of t){let s=[r[0]+a[0]*r[3],r[1]+a[1]*r[3],r[2]+a[2]*r[3]],l=!1;for(let c=0;c<e.length&&!l;c++)c!==o&&CE(s,a,e[c],n.cover)&&(l=!0);l||i++}return i/t.length})}function _p(e,n=zo){let t=PE(e,n),r=[],o=[];return t.forEach((i,a)=>(i>=n.seen?r:o).push(a)),{seen:r,heart:o,shares:t}}function vp(e,n,t,r,o,i=zo){for(let a=0;a<e.length;a++){if(a===n)continue;let s=e[a],l=s[3]*i.buried,c=t-s[0],u=r-s[1],f=o-s[2];if(c*c+u*u+f*f<l*l)return!0}return!1}var Vo=Object.freeze({cut:.45,most:8,fuller:1,from:64,massAt:8});function LE(e,n,t,r,o,i,a=Vo.cut){let s=a*255,l=0;for(let c=r;c<r+i;c++){let u=(c*n+t)*4+3;for(let f=0;f<o;f++,u+=4)e[u]>=s&&l++}return l/(o*i)}function DE(e,n,t=Vo){if(t.fuller===1||e<=0)return e;let r=Math.min(1,Math.max(0,Math.log2(t.from/n)/Math.log2(t.from/t.massAt)));return Math.pow(e,1+(t.fuller-1)*r)}function IE(e,n,t,r){let o=r.cut*255;if(t<=0)return 1;let i=Math.max(1,Math.round(t*n)),a=0,s=255;for(;s>0&&(a+=e[s],!(a>=i));s--);return s<=0?r.most:Math.min(r.most,Math.max(1,o/s))}function xp(e,n,t,r=1,o=1,i=Vo){let a=[{data:e,width:n,height:t}],s=[],[l,c]=[n/r,t/o];for(let E=0;E<o;E++)for(let p=0;p<r;p++)s.push(LE(e,n,p*l,E*c,l,c,i.cut));let u=e,[f,d]=[n,t],h=1,_=new Uint32Array(256);for(;f>1||d>1;){let[E,p]=[Math.max(1,f>>1),Math.max(1,d>>1)],[m,v]=[f>1?1:0,d>1?1:0],S=new Uint8Array(E*p*4);for(let w=0;w<p;w++){let x=(w<<v)*f*4,A=((w<<v)+v)*f*4;for(let y=0;y<E;y++){let P=(y<<m)*4,D=P+m*4,U=(w*E+y)*4;for(let L=0;L<4;L++)S[U+L]=u[x+P+L]+u[x+D+L]+u[A+P+L]+u[A+D+L]+2>>2}}let g=new Uint8Array(S),[M,b]=[E/r,p/o];if(M>=1&&b>=1){let w=0;for(let x=0;x<o;x++)for(let A=0;A<r;A++){_.fill(0);for(let P=x*b;P<(x+1)*b;P++)for(let D=A*M;D<(A+1)*M;D++)_[S[(P*E+D)*4+3]]++;let y=IE(_,M*b,DE(s[x*r+A],M,i),i);if(w+=y,y>1)for(let P=x*b;P<(x+1)*b;P++)for(let D=A*M;D<(A+1)*M;D++)g[(P*E+D)*4+3]=Math.min(255,Math.round(S[(P*E+D)*4+3]*y))}h=w/(r*o)}else if(h>1)for(let w=3;w<g.length;w+=4)g[w]=Math.min(255,Math.round(S[w]*h));a.push({data:g,width:E,height:p}),u=S,[f,d]=[E,p]}return a}var et=e=>Number(e).toFixed(3),$o=vl.bark,mn=vl.leaves;function Ne(e){return()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function oc(e,n,t){let r=e.attributes.position,o=new Map;for(let i=0;i<r.count;i++){let a=`${r.getX(i).toFixed(3)},${r.getY(i).toFixed(3)},${r.getZ(i).toFixed(3)}`;o.has(a)||o.set(a,[(t()-.5)*n,(t()-.5)*n,(t()-.5)*n]);let[s,l,c]=o.get(a);r.setXYZ(i,r.getX(i)+s,r.getY(i)+l,r.getZ(i)+c)}return e.computeVertexNormals(),e}function UE(e,n,t,r=12,o=!1){let i=(o?[[.12,-n*.28],[e,-n*.46],[e*.45,n*.06],[.001,n*.5]]:[[.12,-n*.28],[e*.45,-n*.4],[e*.88,-n*.5],[e,-n*.46],[e*.62,-n*.1],[e*.3,n*.22],[.001,n*.5]]).map(([c,u])=>new Qe(c,u)),a=new Gs(i,r).toNonIndexed(),s=Array.from({length:r+1},()=>.8+t()*.35);s[r]=s[0];let l=a.attributes.position;for(let c=0;c<l.count;c++){let u=l.getX(c),f=l.getZ(c),h=(Math.atan2(u,f)+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*r,_=Math.floor(h),E=h-_,p=s[_]*(1-E)+s[(_+1)%r]*E,m=Math.min(1,Math.hypot(u,f)/e),v=1+(p-1)*m;l.setXYZ(c,u*v,l.getY(c)-(p-1)*m*n*.25,f*v)}return a.computeVertexNormals(),a}function ic(e,n,t=12,r=!1){let o=ke(e.map(([l,c,u,f,d])=>{let h=UE(l,c,n,t,r);h.scale(.88+n()*.24,1,.88+n()*.24),h.rotateY(n()*Math.PI),h.translate(f,u,d),oc(h,.25,n),h.deleteAttribute("normal"),h.deleteAttribute("uv");let _=ql(h,.001);return _.computeVertexNormals(),_.toNonIndexed()})),i=ln(o,e.length*3,n,{low:1,high:10}),a=i.attributes.normal,s=i.attributes.color;for(let l=0;l<s.count;l++){let c=1-NE*Math.max(0,-a.getY(l));s.setXYZ(l,s.getX(l)*c,s.getY(l)*c,s.getZ(l)*c)}return i}var NE=.45,Hp=.75;function ia(e,n,t=!0,r=2,o=null,i=r){let a=ke(e.map(([s,l,c,u])=>{let f=new bi(u,r),d=[.85+n()*.3,.8+n()*.3,.85+n()*.3];f.scale(...d);let h=i!==r?(oc(new bi(u,i),.35,n),Ne(Math.round((s*31+l*17+c*13+u*7)*1e3)>>>0)):n,_=f.attributes.position;for(let p=0;p<_.count;p++)_.getY(p)<0&&_.setY(p,_.getY(p)*Hp);if(o&&f.scale(o.across,o.up,o.across),f.translate(s,l,c),oc(f,.35,h),!t)return f;f.deleteAttribute("normal"),f.deleteAttribute("uv");let E=ql(f,.001);return E.computeVertexNormals(),E.toNonIndexed()}));return OE(ln(a,e.length,n,{low:3,high:8}),e)}var FE=.8;function OE(e,n,t=FE){let r=e.attributes.normal;if(!r||n.length<2||t<=0)return e;let o=e.attributes.position,[i,a,s,l]=[0,0,0,0];for(let[f,d,h,_]of n){let E=_*_*_;i+=f*E,a+=d*E,s+=h*E,l+=E}let c=new te,u=new te;for(let f=0;f<o.count;f++)c.set(o.getX(f)-i/l,o.getY(f)-a/l,o.getZ(f)-s/l).normalize(),u.set(r.getX(f),r.getY(f),r.getZ(f)).lerp(c,t).normalize(),r.setXYZ(f,u.x,u.y,u.z);return e}function Bp(e,n){return Gp(Sc(e,n),e.width,e.height)}function Sc(e,n){let{width:t,height:r}=e,o=e.getContext("2d").getImageData(0,0,t,r).data,[i,a,s]=BE(o,n),l=new Uint8Array(t*r*4);for(let c=0;c<r;c++){let u=(r-1-c)*t*4,f=c*t*4;for(let d=0;d<t*4;d+=4){let h=o[u+d+3],_=h>=HE;l[f+d]=_?o[u+d]:i,l[f+d+1]=_?o[u+d+1]:a,l[f+d+2]=_?o[u+d+2]:s,l[f+d+3]=h}}return l}function Gp(e,n,t,r=null){let o=new Xn(e,n,t,Jt);return o.colorSpace=kr,o.magFilter=xt,o.minFilter=Kt,o.generateMipmaps=!r,r&&(o.userData.cells=r,o.mipmaps=kp(e,n,t,r)),o.anisotropy=4,o.needsUpdate=!0,o}var kp=(e,n,t,[r,o])=>xp(e,n,t,r,o,{...Vo,cut:Ta}),HE=8;function BE(e,n){let t=0,r=0,o=0,i=0;for(let a=0;a<e.length;a+=4)e[a+3]<200||(t+=e[a],r+=e[a+1],o+=e[a+2],i++);return i?[Math.round(t/i),Math.round(r/i),Math.round(o/i)]:n}function zp(e,n="cards",t=[1,1]){let r=new Tn({side:$t,alphaTest:.45,...e}),o=`#define LEAF_GRID vec2(${(14*t[0]).toFixed(1)}, ${(14*t[1]).toFixed(1)})`;r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize( vNormal );`),Pe&&(a.fragmentShader=zE(a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${Vp}`),kE),Lt||(a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
${VE}`).replace("#include <common>",`#include <common>
${o}`))),t[0]>1&&Yl(a,t[0],t[1])};let i=t[0]>1?"-tiles2":"";return r.customProgramCacheKey=()=>(Pe?`foliage-v7-close-${t[0]}x${t[1]}${Lt?"-p":""}`:"foliage-v1")+i,Yn(r,n),on(r,"foliage",{kind:n,high:Pe,grid:t})}var GE=.07,Vp=Lt?"float fNear = 0.0;":`float fNear = 1.0 - smoothstep(${et(mn.full)}, ${et(mn.fade)}, length(vViewPosition));`,kE=`
		{
			float fBack = max( dot( -geometryViewDir, directLight.direction ), 0.0 );
			float fLobe = fBack * fBack;
			fLobe *= fLobe;
			reflectedLight.directDiffuse += diffuseColor.rgb * vec3( 1.0, 1.0, 0.8 ) * directLight.color * ( ( ${et(GE)} + ${et(mn.through)} * fNear ) * fLobe );
			if ( fNear > 0.0 ) {
				// The sun on the leaf's back comes through it; and a waxy glint.
				float fThrough = max( -dot( normal, directLight.direction ), 0.0 );
				float fGlint = pow( max( dot( reflect( -directLight.direction, normal ), geometryViewDir ), 0.0 ), 36.0 );
				reflectedLight.directDiffuse += directLight.color * fNear * ( diffuseColor.rgb * vec3( 1.0, 1.0, 0.75 ) * ${et(mn.behind)} * fThrough + mix( diffuseColor.rgb, vec3( 1.0 ), 0.4 ) * ${et(mn.glint)} * fGlint );
			}
		}`,Sp=!1;function zE(e,n){let t=Le.lights_fragment_begin,r="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",o=t.indexOf("DirectionalLight directionalLight;"),i=o<0?-1:t.indexOf(r,o);if(i<0)return Sp||console.warn("Light through the leaves: three.js's lighting isn't as expected; none."),Sp=!0,e;let a=i+r.length;return e.replace("#include <lights_fragment_begin>",`${t.slice(0,a)}
${n}${t.slice(a)}`)}var VE=`#ifdef USE_MAP
        {
          ${Vp}
          // (Gone where a leaf's patch is smaller than a few pixels, where
          // it was only sparkle that changed every frame.)
          float fSmall = 1.0 - smoothstep(0.25, 0.5, length(fwidth(vMapUv * LEAF_GRID)));
          if (fNear * fSmall > 0.0) {
            vec2 fCell = floor(vMapUv * LEAF_GRID);
            float fH = fract(sin(dot(fCell, vec2(12.9898, 78.233))) * 43758.5453);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0 - ${et(mn.shade/2)} + ${et(mn.shade)} * fH, 1.0 - ${et(mn.shade/2.5)} + ${et(mn.shade*.8)} * fH, 1.0 - ${et(mn.shade/2)} + ${et(mn.shade*.6)} * (1.0 - fH)), fNear * fSmall);
          }
        }
        #endif`,gn=(At?4:2)/(Lt?2:1);function Xo(e,n,t,r,o,i,a,s){e.save(),e.translate(n,t),e.rotate(r);let l=22,c=()=>{e.beginPath(),e.moveTo(0,0);for(let u=1;u<=l;u++){let f=u/l,d=Math.sin(f*Math.PI),h=a?.7+.3*Math.max(0,Math.sin(f*a*Math.PI)):1;e.lineTo(f*o,i*d*h)}for(let u=l;u>=0;u--){let f=u/l,d=Math.sin(Math.max(f,.001)*Math.PI),h=a?.7+.3*Math.max(0,Math.sin(f*a*Math.PI)):1;e.lineTo(f*o,-i*d*h)}e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(o*.05,o*.06),c(),e.fillStyle=`rgba(18,30,12,${ac.shade})`,e.fill(),e.restore(),c(),e.fillStyle=`rgb(${s*.42|0},${s*.7|0},${s*.3|0})`,e.fill(),e.fillStyle=`rgb(${s*.6|0},${s*.95|0},${s*.42|0})`,e.save(),e.translate(o*.14,0),e.scale(.66,.5),e.fill(),e.restore(),e.strokeStyle=`rgba(${Math.min(255,s*.75)|0},${Math.min(255,s)|0},${s*.35|0},0.8)`,e.lineWidth=Math.max(.45,o*.02),e.beginPath(),e.moveTo(o*.08,0),e.lineTo(o*.88,0),e.stroke(),e.globalCompositeOperation="source-atop",e.lineWidth=Math.max(.3,o*.011),e.beginPath();for(let u of ac.veins){let f=i*Math.sin(u*Math.PI)*.62;for(let d of[-1,1])e.moveTo(o*u,0),e.lineTo(o*(u+.11),d*f)}e.stroke(),e.restore()}var ac={shade:.22,veins:[.28,.46,.64]};function Ep(e,n){let t=Wp,r=(i,a,s)=>{let c=f=>a*(f<t.widest?Math.pow(f/t.widest,1.35):Math.pow(Math.max(0,(1-f)/(1-t.widest)),.55)),u=()=>{e.beginPath(),e.moveTo(0,0);for(let f=1;f<=18;f++)e.lineTo(f/18*i,c(f/18));for(let f=18;f>=0;f--)e.lineTo(f/18*i,-c(f/18));e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(i*.04,i*.05),u(),e.fillStyle=`rgba(18,30,12,${ac.shade})`,e.fill(),e.restore(),u(),e.fillStyle=`rgb(${s*.42|0},${s*.7|0},${s*.3|0})`,e.fill(),e.save(),e.translate(i*.16,0),e.scale(.72,.52),u(),e.fillStyle=`rgb(${s*.6|0},${s*.95|0},${s*.42|0})`,e.fill(),e.restore(),e.save(),e.globalCompositeOperation="source-atop",e.strokeStyle=`rgba(${Math.min(255,s*.78)|0},${Math.min(255,s*1.02)|0},${s*.36|0},0.85)`,e.lineWidth=Math.max(.5,i*.022),e.beginPath(),e.moveTo(0,0),e.lineTo(i*.94,0),e.stroke(),e.strokeStyle=`rgba(${s*.3|0},${s*.5|0},${s*.2|0},0.45)`,e.lineWidth=Math.max(.35,i*.011),e.beginPath();for(let f=0;f<t.ribs;f++){let d=.2+f/t.ribs*.68;for(let h of[-1,1])e.moveTo(i*d,0),e.lineTo(i*(d+.09),h*c(d+.09)*.86)}e.stroke(),e.restore()};return(i,a,s,l,c)=>{e.save(),e.translate(i,a),e.rotate(s),e.strokeStyle=`rgb(${c*.5|0},${c*.62|0},${c*.28|0})`,e.lineWidth=1.3,e.beginPath(),e.moveTo(0,0),e.lineTo(-l*.5,0),e.stroke();let u=t.leaflets[0]+Math.floor(n()*(t.leaflets[1]-t.leaflets[0]+1)),f=Array.from({length:u},(d,h)=>h).sort((d,h)=>Math.abs(h-(u-1)/2)-Math.abs(d-(u-1)/2));for(let d of f){let h=u>1?d/(u-1)*2-1:0,_=l*(1-t.shorter*h*h)*(.94+n()*.12);e.save(),e.rotate(h*t.fan+(n()-.5)*.08),r(_,_*t.wide,c*(1-.14*Math.abs(h))*(.95+n()*.1)),e.restore()}e.restore()}}var Wp={hands:16,reach:[44,62],leaflets:[5,7],fan:1.75,shorter:.42,wide:.19,widest:.66,ribs:7,spread:.33},WE={rings:[[6,.1,.4,100,.2],[4,.04,.27,138,.9]]};function Wo(e,n,t,{count:r,len:o,wid:i,lobes:a=0,v0:s,v1:l,spread:c=.34}){let u=[];for(let f=0;f<r;f++){let d=t()*Math.PI*2,h=n*c*Math.sqrt(t()),_=o[0]+t()*(o[1]-o[0]);u.push([n/2+Math.cos(d)*h,n/2+Math.sin(d)*h,t()*Math.PI*2,_,_*i,a,s+t()*(l-s)])}u.sort((f,d)=>f[6]-d[6]);for(let f of u)Xo(e,...f)}var Xp=new Map;function $p(e,n){return Xp.set(e,n),e.onUpdate=()=>{e.image.data=null;for(let t of e.mipmaps)t.data=null},e}function M3(){for(let[e,n]of Xp)e.image.data=n(),e.userData.cells&&(e.mipmaps=kp(e.image.data,e.image.width,e.image.height,e.userData.cells)),e.needsUpdate=!0}var qi=null;function Kp(e){if(qi??={},qi[e])return qi[e];let n=$p(Bp(lc(e),aa(e)),()=>Sc(lc(e),aa(e)));return e==="willow"&&(n.wrapS=un,n.wrapT=un),qi[e]=n,n}var aa=e=>e==="pine"||Sr[e]?.needles?[60,95,45]:e==="willow"?[110,130,60]:[80,115,50],ze={cols:4,rows:4,kinds:["pine","leaf","birch","willowleaf","poplar","bush","oak","plane","chestnut","chestnutwhorl",...Object.keys(Sr)]},Zi=null;function Ec(){if(Zi)return Zi;let{data:e,w:n,h:t}=Mp();return Zi=$p(Gp(e,n,t,[ze.cols,ze.rows]),()=>Mp().data),Zi}function Mp(){let e=256*gn,n=e*ze.cols,t=e*ze.rows,r=new Uint8Array(n*t*4),[o,i,a]=aa("leaf");for(let s=0;s<n*t*4;s+=4)r[s]=o,r[s+1]=i,r[s+2]=a;return ze.kinds.forEach((s,l)=>{let c=Sc(lc(s),aa(s)),u=l%ze.cols*e,f=Math.floor(l/ze.cols)*e;for(let d=0;d<e;d++)r.set(c.subarray(d*e*4,(d+1)*e*4),((f+d)*n+u)*4);Yp[s]=XE(c,e)}),{data:r,w:n,h:t}}var ji=.025,Yp={};function XE(e,n){let t=Math.ceil(Ta*255),[r,o,i,a]=[n,n,-1,-1];for(let s=0;s<n;s++)for(let l=0;l<n;l++)e[(s*n+l)*4+3]<t||(r=Math.min(r,l),i=Math.max(i,l),o=Math.min(o,s),a=Math.max(a,s));return i<0?null:[Math.max(0,r/n-ji),Math.max(0,o/n-ji),Math.min(1,(i+1)/n+ji),Math.min(1,(a+1)/n+ji)]}var qp=[[0,1],[1,1],[0,0],[1,0]];function $E(e,n,t=null){if(!e||!n)return e;bc(e);let r=e.attributes.uv,o=Object.values(e.attributes),i=Math.min(n[0],n[1],1-n[2],1-n[3]);for(let a=0;a+3<r.count;a+=4){if(!qp.every(([c,u],f)=>r.getX(a+f)===c&&r.getY(a+f)===u))continue;let[s,l]=t?.get(a)??[0,0];KE(o,a,s>0?[i/s,i/l,1-i/s,1-i/l]:n)}for(let a of o)a.needsUpdate=!0;return e.boundingBox=null,e.boundingSphere=null,e}function KE(e,n,t){let[r,o,i,a]=t,s=[[r,a],[i,a],[r,o],[i,o]];for(let l of e)for(let c=0;c<l.itemSize;c++){let[u,f,d,h]=[0,1,2,3].map(_=>l.getComponent(n+_,c));s.forEach(([_,E],p)=>{let m=u+(f-u)*_,v=d+(h-d)*_;l.setComponent(n+p,c,v+(m-v)*E)})}}function YE(e,n){let t=e.attributes.uv,r=e.attributes.position,o=Xi(n),i=new Uint8Array(t.count*gr),a=new Map,s=(l,c)=>Math.hypot(r.getX(l)-r.getX(c),r.getY(l)-r.getY(c),r.getZ(l)-r.getZ(c));for(let l=0;l+3<t.count;l+=4){if(!qp.every(([h,_],E)=>t.getX(l+E)===h&&t.getY(l+E)===_))continue;let c=[0,1,2].map(h=>[0,1,2,3].reduce((_,E)=>_+r.getComponent(l+E,h),0)/4),[u,f]=Zh(s(l,l+1),s(l,l+2),o);a.set(l,[u,f]);let d=Kl(u,f,$l(c[0],c[1],c[2]));for(let h=0;h<4;h++)i.set(d,(l+h)*gr)}return e.setAttribute("leafTile",new Ue(i,gr,!0)),a}function qE(e,n){let t=e.attributes.position,r=e.attributes.leafTile,o=Xi(n);for(let i=0;i+Fn<t.count;i+=Fn+1){let a=0;for(let c=1;c<=Fn;c++)a+=Math.hypot(t.getX(i+c)-t.getX(i),t.getY(i+c)-t.getY(i),t.getZ(i+c)-t.getZ(i))/Fn;let s=jh(a,o),l=Kl(s,s,$l(t.getX(i),t.getY(i),t.getZ(i)),!0);for(let c=0;c<=Fn;c++)r.set(l,(i+c)*gr)}return r.needsUpdate=!0,e}var ro=null;function ZE(){return ro||(ro=new Ai,ro.onBeforeCompile=e=>Yl(e,ze.cols,ze.rows,!1),ro.customProgramCacheKey=()=>"leaf-depth-tiles2",ro)}function sa(e){let n=e?.attributes?.position?.count??0;return e&&e.attributes.leafTile?.count!==n&&e.setAttribute("leafTile",new Ue(new Uint8Array(n*gr),gr,!0)),e}var Xt=(e,n)=>e==="leaf"&&om.has(n)?"plane":vn[e].texture,fo=e=>ze.kinds.includes(e)?"leaves":e,sc=e=>ze.kinds.includes(e)?Ec():Kp(e);function br(e,n){if(!e)return e;let t=Math.max(0,ze.kinds.indexOf(n)),r=e.attributes.position.count,o=new Float32Array(r*2);for(let i=0;i<r;i++)o[i*2]=t%ze.cols/ze.cols,o[i*2+1]=Math.floor(t/ze.cols)/ze.rows;return e.setAttribute("fCell",new Ue(o,2)),e}function Ko(e,n,t=256*gn){let r=ze.kinds.indexOf(n);if(!e||r<0||e.userData.atlas)return e;Ec(),$E(e,Yp[n],YE(e,n));let o=e.attributes.uv,i=.5/t,a=r%ze.cols,s=Math.floor(r/ze.cols);for(let l=0;l<o.count;l++)o.setXY(l,(a+i+o.getX(l)*(1-2*i))/ze.cols,(s+i+o.getY(l)*(1-2*i))/ze.rows);return o.needsUpdate=!0,e.userData.atlas=n,e}function lc(e){let t=document.createElement("canvas");t.width=t.height=256*gn;let r=t.getContext("2d",{willReadFrequently:!0});r.scale(gn,gn);let o=Ne(e==="pine"?5:e==="willow"?13:e==="oak"?9:e==="birch"?17:e==="poplar"?23:e==="bush"?29:e==="willowleaf"?31:e==="plane"?41:e==="chestnut"?43:e==="chestnutwhorl"?47:Sr[e]?.seed??37);if(Sr[e])Sr[e].paint(r,256,o,{paintLeaf:Xo,dilate:an});else if(e==="willow"){for(let a=0;a<3;a++){let s=256*(.2+a*.3);for(let l=0;l<5;l++){let c=l/5*256,u=Math.PI/2+(o()-.5)*.15,f=256/5+20+o()*6,d=6.5,h=138+o()*55,_=s+(o()-.5)*12;Xo(r,_,c,u,f,d,0,h),Xo(r,_+(o()-.5)*16,c+f*.32,u+(o()-.5)*.2,f*.75,d*.8,0,h-15),c+f>254&&Xo(r,_,c-256,u,f,d,0,h)}}an(r,1)}else if(e==="pine"){for(let i=0;i<8;i++){let a=o()*Math.PI*2,s=256*(.3+o()*.4),l=256*(.3+o()*.4),c=256*(.22+o()*.1),u=s+Math.cos(a)*c,f=l+Math.sin(a)*c;r.strokeStyle="rgb(78,58,34)",r.lineWidth=2,r.beginPath(),r.moveTo(s,l),r.lineTo(u,f),r.stroke();for(let d=1;d<=18;d++){let h=d/18,_=s+(u-s)*h,E=l+(f-l)*h,p=14+o()*18,m=90+o()*60;for(let v of[-1,1]){let S=a+v*(.5+o()*.2);r.strokeStyle=`rgb(${m*.38|0},${m*.7|0},${m*.3|0})`,r.lineWidth=2.6,r.beginPath(),r.moveTo(_,E),r.lineTo(_+Math.cos(S)*p,E+Math.sin(S)*p),r.stroke()}}}an(r,1)}else if(e==="oak"){let i=(a,s,l,c)=>{r.save(),r.translate(a,s),r.rotate(l);let u=3,f=c*.62;r.beginPath(),r.moveTo(0,0);for(let h=1;h<=28;h++){let _=h/28,E=Math.sin(_*Math.PI),p=.7+.3*Math.max(0,Math.sin(_*u*Math.PI));r.lineTo(_*c,f*E*p)}for(let h=28;h>=0;h--){let _=h/28,E=Math.sin(Math.max(_,.001)*Math.PI),p=.7+.3*Math.max(0,Math.sin(_*u*Math.PI));r.lineTo(_*c,-f*E*p)}r.closePath();let d=100+o()*70;r.fillStyle=`rgb(${d*.4|0},${d*.68|0},${d*.28|0})`,r.fill(),r.fillStyle=`rgb(${d*.58|0},${d*.94|0},${d*.4|0})`,r.save(),r.translate(c*.14,0),r.scale(.68,.52),r.fill(),r.restore(),r.strokeStyle=`rgba(${Math.min(255,d*.8)|0},${Math.min(255,d)|0},${d*.32|0},0.85)`,r.lineWidth=.9,r.beginPath(),r.moveTo(c*.08,0),r.lineTo(c*.88,0),r.stroke(),r.restore()};for(let a=0;a<22;a++){let s=o()*Math.PI*2,l=256*.34*Math.sqrt(o());i(256/2+Math.cos(s)*l,256/2+Math.sin(s)*l,o()*Math.PI*2,34+o()*28)}an(r,2)}else if(e==="birch")Wo(r,256,o,{count:26,len:[18,32],wid:.52,v0:165,v1:225,spread:.4}),an(r,1);else if(e==="plane"){let i=(a,s,l,c,u)=>{r.save(),r.translate(a,s),r.rotate(l),r.beginPath();let f=60;for(let d=0;d<=f;d++){let h=-Math.PI*.92+d/f*Math.PI*1.84,_=Math.pow(Math.abs(Math.cos(h*2.5)),.7),E=c*(.38+.62*_)*(.75+.25*Math.cos(h*.5)),p=Math.cos(h)*E,m=Math.sin(h)*E;d?r.lineTo(p,m):r.moveTo(p,m)}r.lineTo(-c*.12,0),r.closePath(),r.fillStyle=`rgb(${u*.42|0},${u*.7|0},${u*.3|0})`,r.fill(),r.save(),r.scale(.66,.66),r.fillStyle=`rgb(${u*.6|0},${u*.95|0},${u*.42|0})`,r.fill(),r.restore(),r.strokeStyle=`rgba(${Math.min(255,u*.75)|0},${Math.min(255,u)|0},${u*.35|0},0.8)`,r.lineWidth=.8;for(let d of[0,.4,-.4,.8,-.8])r.beginPath(),r.moveTo(-c*.1,0),r.lineTo(Math.cos(d*Math.PI)*c*.85,Math.sin(d*Math.PI)*c*.85),r.stroke();r.beginPath(),r.moveTo(-c*.1,0),r.lineTo(-c*.55,0),r.stroke(),r.restore()};for(let a=0;a<18;a++){let s=o()*Math.PI*2,l=256*.34*Math.sqrt(o());i(256/2+Math.cos(s)*l,256/2+Math.sin(s)*l,o()*Math.PI*2,17+o()*11,100+o()*70)}an(r,2)}else if(e==="chestnut"){let i=Wp,a=Ep(r,o),s=[];for(let l=0;l<i.hands;l++){let c=o()*Math.PI*2,u=256*i.spread*Math.sqrt(o());s.push([256/2+Math.cos(c)*u,256/2+Math.sin(c)*u,o()*Math.PI*2,i.reach[0]+o()*(i.reach[1]-i.reach[0]),96+o()*78])}s.sort((l,c)=>l[4]-c[4]);for(let l of s)a(...l);an(r,2)}else if(e==="chestnutwhorl"){let i=WE,a=Ep(r,o),s=256/2;for(let[l,c,u,f,d]of i.rings)for(let h=0;h<l;h++){let _=d+h/l*Math.PI*2+(o()-.5)*.25;a(s+Math.cos(_)*256*c,s+Math.sin(_)*256*c,_,256*u*(.94+o()*.1),f+o()*30)}an(r,2)}else e==="poplar"?(Wo(r,256,o,{count:48,len:[22,40],wid:.42,v0:90,v1:155,spread:.4}),an(r,1)):e==="bush"?(Wo(r,256,o,{count:36,len:[18,34],wid:.7,v0:110,v1:175,spread:.4}),an(r,1)):e==="willowleaf"?(Wo(r,256,o,{count:20,len:[36,64],wid:.2,v0:130,v1:190,spread:.32}),an(r,1)):(Wo(r,256,o,{count:30,len:[28,50],wid:.46,v0:100,v1:170,spread:.38}),an(r,2));return t}function an(e,n){let{width:t,height:r}=e.canvas,o=e.getImageData(0,0,t,r);pp(o.data,o.data,t,r,n),e.save(),e.setTransform(1,0,0,1,0,0),e.putImageData(o,0,0),e.restore()}function jE(e,n,t,r){let o=n+t/2,i=t*.97,a=t*.04;e.strokeStyle="rgb(150,185,120)",e.lineWidth=2.2,e.beginPath(),e.moveTo(o,i),e.lineTo(o,a+6),e.stroke();let s=l=>t*.27*(l<.3?.4+.6*(l/.3):Math.pow((1-l)/.7,.75));for(let l=0;l<190;l++){let c=.05+.95*(l/190),u=s(c),f=o+(r()*2-1)*u,d=i+(a-i)*c+(r()-.5)*3,h=2.5+r()*1.6-c*.9,_=226+r()*29;e.fillStyle=`rgb(${_},${_},${_-6|0})`;for(let E=0;E<4;E++){let p=E/4*Math.PI*2+r()*1.5;e.beginPath(),e.arc(f+Math.cos(p)*h*.9,d+Math.sin(p)*h*.9,h,0,Math.PI*2),e.fill()}e.fillStyle=r()<.5?"rgb(235,200,90)":"rgb(225,120,135)",e.beginPath(),e.arc(f,d,h*.42,0,Math.PI*2),e.fill()}}var Qi=null,Mc=2;function Zp(){if(Qi)return Qi;let e=128,n=document.createElement("canvas");n.width=e*gn*Mc,n.height=e*gn;let t=n.getContext("2d",{willReadFrequently:!0});t.scale(gn,gn),jE(t,e,e,Ne(67));let r=Ne(61);for(let o=0;o<110;o++){let i=r()*Math.PI*2,a=e*.4*Math.sqrt(r()),s=e/2+Math.cos(i)*a,l=e/2+Math.sin(i)*a,c=220+r()*35,u=2.4+r()*1.4;t.fillStyle=`rgb(${c},${c},${c})`;for(let f=0;f<5;f++){let d=f/5*Math.PI*2+r();t.beginPath(),t.arc(s+Math.cos(d)*u,l+Math.sin(d)*u,u*.85,0,Math.PI*2),t.fill()}t.fillStyle="rgb(120,110,80)",t.beginPath(),t.arc(s,l,u*.45,0,Math.PI*2),t.fill()}return Qi=Bp(n,[200,200,200]),Qi}function wr(e,n,t,r,o=0,i=null){let a=[];for(let[s,[l,c,u,f]]of e.entries())for(let d=0;d<n;d++){let h=(d+.5)/n,_=Math.acos(1-2*h)+(r()-.5)*.3,E=d*2.39996+r()*.5,p=new te(Math.sin(_)*Math.cos(E),Math.cos(_),Math.sin(_)*Math.sin(E)),m=t*f*(.8+r()*.5),v=r()*Math.PI*2,S=.85+r()*.25;o&&(S-=o*r()),p.y<0&&(S/=Math.hypot(p.x,p.z,p.y/Hp));let g=p.clone().multiplyScalar(f*S).add(new te(l,c,u));if(i?.(s,g.x,g.y,g.z))continue;let M=new Ct(m,m),b=new qt().setFromUnitVectors(new te(0,0,1),p);b.multiply(new qt().setFromAxisAngle(new te(0,0,1),v)),M.applyQuaternion(b),M.translate(g.x,g.y,g.z);let w=M.attributes.position,x=M.attributes.normal;for(let A=0;A<w.count;A++){let y=new te(w.getX(A)-l,w.getY(A)-c,w.getZ(A)-u).normalize();x.setXYZ(A,y.x,y.y,y.z)}a.push(M)}return ln(ke(a),a.length,r,{low:3,high:8.5})}var tc=new WeakMap;function jp(e,n){if(!e.shell)return{leafy:n,drop:null,heart:[]};if(!tc.has(e)){let{seen:t,heart:r}=_p(n);tc.set(e,{leafy:t.map(o=>n[o]),drop:(o,i,a,s)=>vp(n,t[o],i,a,s),heart:r.map(o=>n[o])})}return tc.get(e)}function Qp(e,n,t=zo){if(!e.length)return null;let r=[];for(let[a,s,l,c]of e){let u=n()*Math.PI;for(let f=0;f<t.planes;f++){let d=t.size*c*(.9+n()*.2),h=n()*Math.PI*2,_=f===0?-Math.PI/2+(n()-.5)*.5:(n()-.5)*.5,E=Math.max(t.tiles,Math.ceil(d/t.tile)),p=d/E;for(let m=0;m<E;m++)for(let v=0;v<E;v++){let S=new Ct(p,p);S.translate((m+.5)*p-d/2,(v+.5)*p-d/2,0),S.rotateZ(h),S.rotateX(_),S.rotateY(u+f/t.planes*Math.PI),S.translate(a,s,l);let g=S.attributes.position,M=S.attributes.normal;for(let b=0;b<g.count;b++){let w=new te(g.getX(b)-a,g.getY(b)-s,g.getZ(b)-l).normalize();M.setXYZ(b,w.x,w.y,w.z)}r.push(S)}}}let o=ke(r),i=new Float32Array(o.attributes.position.count*3).fill(t.shade);return o.setAttribute("color",new Ue(i,3)),o}var Jp=(e,n)=>e&&n?ke([e,n.clone()]):e;function cc(e,n,t,r){let o=[];for(let[i,a,s,l]of e)for(let c=0;c<n;c++){let u=r()*Math.PI*2,f=l*(.15+.9*Math.pow(r(),.5)),d=(r()-.28)*l,h=t*l*(.7+r()*.5),_=new Ct(h,h*(.8+r()*.3)),E=new te(Math.cos(u),.25+r()*.55,Math.sin(u)).normalize(),p=new qt().setFromUnitVectors(new te(0,0,1),E);p.multiply(new qt().setFromAxisAngle(new te(0,0,1),r()*Math.PI)),_.applyQuaternion(p),_.translate(i+Math.cos(u)*f,a+d,s+Math.sin(u)*f);let m=_.attributes.position,v=_.attributes.normal;for(let S=0;S<m.count;S++){let g=new te(m.getX(S)-i,(m.getY(S)-a)*.5+.45,m.getZ(S)-s).normalize();v.setXYZ(S,g.x,g.y,g.z)}o.push(_)}return ln(ke(o),o.length,r,{low:3,high:8.5})}var QE={out:[.8,.62],size:[.62,.45],drop:[.55,-.35]};function JE(e,n,t=QE){let[r,o,i,a,s]=e[0],l=e.at(-1);return[[r*t.size[0],o*.8,i-t.drop[0],a+Math.cos(n)*r*t.out[0],s+Math.sin(n)*r*t.out[0]],[r*t.size[1],o*.7,(i+l[2])/2-t.drop[1],a-Math.cos(n+.5)*r*t.out[1],s-Math.sin(n+.5)*r*t.out[1]]]}function nc(e,n,t,r,o,i,a){if(e!=="scots"||!r)return r;let s=JE(o,(n*7+t*13)%20*.314),l=s.map(([c,,u,f,d])=>[f,u,d,c]);return ke([r,Wt(ao(s,Ne(23559+a*101+t*31),i),l)])}function ao(e,n,{every:t=1,grow:r=1,deep:o=null,under:i=0}={}){let a=ya(e),s=[];for(let[u,f,d,h,_]of a){let E=Math.max(3,Math.round(d/t));for(let p=0;p<E;p++){if(n()<.12)continue;let m=p/E*Math.PI*2+n()*.4,v=(1.5+u*.45)*(.8+n()*.4)*1.28*r,S=new Ct(v,v*.8);S.rotateX(-Math.PI/2+.55+n()*.2),S.translate(0,0,u*(o?o[0]+n()*(o[1]-o[0]):.55+n()*.15)),S.rotateY(-m),S.translate(h,f-.6+n()*.4,_);let g=S.attributes.position,M=S.attributes.normal;for(let b=0;b<g.count;b++){let w=new te(g.getX(b)-h,.6,g.getZ(b)-_).normalize();M.setXYZ(b,w.x,w.y,w.z)}s.push(S)}}let l=ln(ke(s),s.length,n,{low:1,high:10});if(!i)return l;let c=tM(e,{count:i/t,grow:r});return ke([l,nM(e,{count:i/t,grow:r}),...c?[c]:[]])}var Er={gap:.45,from:.3,to:.65,perMetre:2.5,least:4},eM=e=>(1.5+e*.45)*1.28*.8;function tM(e,{count:n=1,grow:t=1}={}){if(e.some(a=>a[5]!=null))return null;let r=Ne(Math.round(e.reduce((a,[s,l,c])=>a+s*131+l*17+c*7,0)*1e3)^28702),o=ya(e).sort((a,s)=>a[1]-s[1]),i=[];for(let a=1;a<o.length;a++){let[s,l,,c,u]=o[a-1],[f,d,,h,_]=o[a],E=(s+f)/2;if(d-l<=Er.gap*eM(E))continue;let[p,m,v]=[(l+d)/2,(c+h)/2,(u+_)/2],S=Math.max(Er.least,Math.round((Er.least+E*Er.perMetre)*n));for(let g=0;g<S;g++){let M=g/S*Math.PI*2+r()*.5,b=(1.5+E*.45)*(.8+r()*.4)*1.28*t,w=new Ct(b,b*.8);w.rotateX(-Math.PI/2+.55+r()*.2),w.translate(0,0,E*(Er.from+r()*(Er.to-Er.from))),w.rotateY(-M),w.translate(m,p-.6+r()*.4,v);let x=w.attributes.position,A=w.attributes.normal;for(let y=0;y<x.count;y++){let P=new te(x.getX(y)-m,.6,x.getZ(y)-v).normalize();A.setXYZ(y,P.x,P.y,P.z)}i.push(w)}}return i.length?ln(ke(i),i.length,r,{low:1,high:10}):null}var jn={perMetre:2.6,from:.3,to:.75,size:.8,shade:.72};function nM(e,{count:n=1,grow:t=1}={}){let r=Ne(Math.round(e.reduce((s,[l,c,u])=>s+l*131+c*17+u*7,0)*1e3)^3342),o=[];for(let[s,l,c,u,f]of e){let d=Math.max(3,Math.round(s*jn.perMetre*n));for(let h=0;h<d;h++){if(r()<.1)continue;let _=h/d*Math.PI*2+r()*.5,E=jn.from+r()*(jn.to-jn.from),p=(1.5+s*.45)*(.8+r()*.4)*1.28*jn.size*t,m=new Ct(p,p*.8);m.rotateX(-Math.PI/2+.15+r()*.2),m.translate(0,0,s*E),m.rotateY(-_),m.translate(u,c-l*(.3+.22*E)-.1,f);let v=m.attributes.position,S=m.attributes.normal;for(let g=0;g<v.count;g++){let M=new te(v.getX(g)-u,-.5,v.getZ(g)-f).normalize();S.setXYZ(g,M.x,M.y,M.z)}o.push(m)}}let i=ln(ke(o),o.length,r,{low:1,high:10}),a=i.attributes.color;for(let s=0;s<a.count;s++)a.setXYZ(s,a.getX(s)*jn.shade,a.getY(s)*jn.shade,a.getZ(s)*jn.shade);return i}var tr={pine:[{name:"dark green",hue:[.292,.347],sat:[.35,.45],light:[.24,.32],weight:4},{name:"blue-grey",hue:[.4,.46],sat:[.18,.3],light:[.3,.38],weight:1.5},{name:"deep",hue:[.31,.36],sat:[.3,.4],light:[.18,.24],weight:1},{name:"yellow-green",hue:[.25,.29],sat:[.3,.4],light:[.27,.33],weight:.9}],leaf:[{name:"mid green",hue:[.236,.292],sat:[.38,.5],light:[.3,.4],weight:4},{name:"fresh",hue:[.2,.25],sat:[.48,.6],light:[.36,.44],weight:2},{name:"deep",hue:[.27,.33],sat:[.35,.45],light:[.22,.29],weight:2},{name:"olive",hue:[.15,.2],sat:[.35,.45],light:[.3,.37],weight:1.2},{name:"silvery",hue:[.24,.3],sat:[.12,.22],light:[.38,.46],weight:.8},{name:"copper beech",hue:[.96,1],sat:[.25,.38],light:[.2,.27],weight:.25},{name:"lime",hue:[.19,.23],sat:[.5,.6],light:[.38,.45],weight:.7},{name:"blue-green",hue:[.3,.36],sat:[.26,.36],light:[.26,.33],weight:.9},{name:"turning",hue:[.09,.13],sat:[.5,.62],light:[.34,.42],weight:.12}],birch:[{name:"fresh",hue:[.19,.24],sat:[.45,.58],light:[.38,.46],weight:3},{name:"mid",hue:[.23,.27],sat:[.38,.5],light:[.33,.4],weight:2},{name:"turning",hue:[.12,.16],sat:[.5,.6],light:[.38,.45],weight:.3},{name:"deep",hue:[.24,.29],sat:[.35,.45],light:[.28,.34],weight:1}],willow:[{name:"yellow-green",hue:[.17,.22],sat:[.4,.55],light:[.38,.46],weight:3},{name:"silvery",hue:[.2,.26],sat:[.18,.3],light:[.4,.47],weight:1.5}],poplar:[{name:"deep",hue:[.26,.31],sat:[.35,.45],light:[.24,.3],weight:2},{name:"fresh",hue:[.22,.26],sat:[.42,.54],light:[.32,.4],weight:1.5},{name:"silvery",hue:[.22,.28],sat:[.14,.24],light:[.36,.43],weight:.6}],bush:[{name:"dark",hue:[.28,.34],sat:[.3,.42],light:[.2,.27],weight:3},{name:"glossy",hue:[.3,.36],sat:[.35,.48],light:[.24,.3],weight:2},{name:"yellow-green",hue:[.2,.24],sat:[.35,.48],light:[.28,.35],weight:1.5},{name:"golden",hue:[.14,.18],sat:[.5,.62],light:[.36,.44],weight:.6},{name:"blue-grey",hue:[.42,.48],sat:[.14,.24],light:[.3,.37],weight:.8},{name:"purple-leaved",hue:[.93,.99],sat:[.25,.38],light:[.2,.27],weight:.4},{name:"silvery",hue:[.24,.3],sat:[.1,.18],light:[.4,.47],weight:.4}],scots:[{name:"yellow-green",hue:[.22,.27],sat:[.28,.38],light:[.27,.34],weight:3},{name:"grey-green",hue:[.27,.32],sat:[.18,.28],light:[.28,.34],weight:1.5}],oak:[{name:"mid green",hue:[.22,.28],sat:[.35,.47],light:[.27,.36],weight:3},{name:"deep",hue:[.26,.31],sat:[.32,.42],light:[.22,.28],weight:2},{name:"olive",hue:[.16,.21],sat:[.32,.42],light:[.28,.34],weight:1},{name:"fresh",hue:[.2,.24],sat:[.42,.52],light:[.32,.4],weight:1}],column:[{name:"yew",hue:[.36,.42],sat:[.25,.36],light:[.15,.19],weight:3},{name:"cypress",hue:[.3,.36],sat:[.28,.38],light:[.16,.2],weight:1.5}],spruce:[{name:"blue-green",hue:[.38,.45],sat:[.2,.32],light:[.23,.3],weight:3},{name:"dark",hue:[.33,.39],sat:[.25,.35],light:[.2,.26],weight:1.5},{name:"silver-blue",hue:[.45,.5],sat:[.15,.25],light:[.32,.38],weight:.6}],snag:[{name:"bare twigs",hue:[.07,.12],sat:[.1,.18],light:[.3,.38],weight:1}],beech:[{name:"bright",hue:[.21,.26],sat:[.45,.56],light:[.3,.38],weight:3},{name:"deep",hue:[.24,.29],sat:[.36,.46],light:[.25,.31],weight:1.5},{name:"copper",hue:[.93,.98],sat:[.24,.34],light:[.16,.21],weight:.65}],chestnut:[{name:"dark",hue:[.27,.32],sat:[.38,.48],light:[.25,.31],weight:3},{name:"mid",hue:[.25,.29],sat:[.42,.52],light:[.3,.36],weight:1.5}],cedar:[{name:"blue-green",hue:[.36,.43],sat:[.18,.28],light:[.21,.27],weight:3},{name:"silvery",hue:[.4,.47],sat:[.12,.2],light:[.3,.36],weight:1}],holly:[{name:"dark glossy",hue:[.29,.35],sat:[.32,.44],light:[.16,.21],weight:3},{name:"variegated",hue:[.17,.22],sat:[.3,.42],light:[.3,.36],weight:.4}],hawthorn:[{name:"fresh",hue:[.21,.26],sat:[.4,.5],light:[.28,.35],weight:3},{name:"grey-green",hue:[.24,.29],sat:[.24,.34],light:[.27,.33],weight:1.2}]},oo=Object.freeze({hue:-.045,sat:.9,light:.74,from:.14,to:.5,yellowest:.15});for(let e of Object.values(tr))for(let n of e){let t=(n.hue[0]+n.hue[1])/2;t<oo.from||t>oo.to||(n.hue=n.hue.map(r=>Math.max(Math.min(r,oo.yellowest),r+oo.hue)),n.sat=n.sat.map(r=>r*oo.sat),n.light=n.light.map(r=>Math.max(.15,r*oo.light)))}var rM={share:.0125};tr.accent=[{name:"gold",hue:[.11,.14],sat:[.5,.62],light:[.36,.43],weight:1.2},{name:"copper",hue:[.03,.065],sat:[.42,.55],light:[.27,.33],weight:1}];var oM=new Set([ft.leaf,ft.birch,ft.willow,ft.poplar,ft.oak,ft.beech,ft.chestnut,ft.hawthorn]);tr.autumn=[...tr.accent,{name:"rust",hue:[.07,.095],sat:[.5,.62],light:[.3,.36],weight:1},{name:"red",hue:[0,.025],sat:[.45,.6],light:[.28,.34],weight:.5},{name:"turning",hue:[.15,.19],sat:[.45,.55],light:[.32,.38],weight:1.1}];tr.scrub=[{name:"thorn",hue:[.27,.32],sat:[.3,.42],light:[.2,.26],weight:3},{name:"bramble",hue:[.3,.35],sat:[.32,.44],light:[.23,.29],weight:2},{name:"sallow",hue:[.22,.26],sat:[.28,.4],light:[.28,.34],weight:1.5},{name:"olive",hue:[.18,.22],sat:[.25,.36],light:[.25,.31],weight:.8}];tr.dead=[{name:"dead leaves",hue:[.05,.1],sat:[.3,.42],light:[.24,.3],weight:1}];var em=[{name:"pink",hue:[.93,.97],sat:[.55,.75],light:[.72,.8],weight:3},{name:"magenta",hue:[.87,.92],sat:[.55,.7],light:[.55,.65],weight:1.5},{name:"white",hue:[.1,.16],sat:[.1,.3],light:[.9,.95],weight:2},{name:"lilac",hue:[.74,.8],sat:[.35,.55],light:[.7,.78],weight:1.5},{name:"red",hue:[.98,1],sat:[.6,.75],light:[.45,.52],weight:1},{name:"yellow",hue:[.13,.16],sat:[.75,.9],light:[.55,.62],weight:1.2},{name:"orange",hue:[.06,.09],sat:[.7,.85],light:[.55,.62],weight:.4}];tr.gorse=[{name:"gorse",hue:[.3,.37],sat:[.28,.4],light:[.15,.2],weight:3},{name:"young gorse",hue:[.26,.3],sat:[.3,.4],light:[.18,.22],weight:1}];var iM=[{name:"gorse yellow",hue:[.115,.135],sat:[.88,.98],light:[.42,.5],weight:3},{name:"pale gorse",hue:[.13,.15],sat:[.75,.88],light:[.52,.58],weight:1}],aM=[{name:"white",hue:[.1,.16],sat:[.08,.22],light:[.9,.95],weight:4},{name:"cream",hue:[.13,.16],sat:[.3,.45],light:[.84,.9],weight:1}];function Tr(e,n,t=new Ce,r=tr[e]){let o=n()*r.reduce((s,l)=>s+l.weight,0),i=r.find(s=>(o-=s.weight)<0)??r[0],a=([s,l])=>s+n()*(l-s);return t.setHSL(a(i.hue)%1,a(i.sat),a(i.light))}function ln(e,n,t,{low:r=0,high:o=10}={}){let i=e.attributes.position,a=new Float32Array(i.count*3),s=i.count/n;for(let l=0;l<n;l++){let c=.84+t()*.28,u=(t()-.5)*.08;for(let f=Math.floor(l*s);f<Math.floor((l+1)*s);f++){let d=Math.min(1,Math.max(0,(i.getY(f)-r)/(o-r))),h=c*(.82+.22*d);a[f*3]=Math.min(1,h*(1+u)),a[f*3+1]=Math.min(1,h),a[f*3+2]=Math.min(1,h*(1-u))}}return e.setAttribute("color",new Ue(a,3)),e}var sM={foot:.82,crown:.5,from:0,to:.5,cool:[.02,.05]},lM={foot:.98,crown:.8,from:0,to:.5,cool:[.01,.05]},tm=e=>_a(e,lM);function _a(e,n=sM){let t=ho(n.from,n.to,e),r=n.foot+(n.crown-n.foot)*t,o=n.cool[0]+(n.cool[1]-n.cool[0])*t;return[r*(1-o),r,r*(1+o)]}var cM={high:1.5,arc:.42,tint:[.72,1.12,.6]};function fM(e,n,t=cM){let r=1-ho(t.high*.25,t.high,e),o=1-ho(t.arc*.4,t.arc,Math.abs(n-.5)),i=r*o;return i<=0?null:t.tint.map(a=>1+(a-1)*i)}var Mr={rings:4,fine:8,sides:6,fineSides:7,flare:[0,.2,.56,1],branch:[3,4]};function io(e,n=null,t="furrowed",r=!1,o=!1){let i=n===!0||n==="birch"||n==="smooth"?tm:_a,a=o?null:i,s=o?null:()=>i(1);n===!0&&(n="birch");let l=Nn[t]??0,c=Ne(Math.round(e.height*1e3+e.a*100)),u=n==="birch"||n==="scots"||n==="plane",f=null,d=null;if(n==="birch"){let w=Array.from({length:84},()=>c()<.2?.28+c()*.2:1);f=(x,A,y)=>x<.12?.45+x*3:w[y%12*7+A%7],d=()=>.85}else if(n==="plane"){let w=Array.from({length:84},()=>{let x=c();return x<.25?[1.45,1.42,1.2]:x<.45?[1.1,1.15,.9]:x<.6?[1.15,1.15,1.15]:[1,1,1]});f=(x,A,y)=>w[y%12*7+A%7]}else if(n==="scots"){let w=[.62,.66,.78],x=Array.from({length:84},()=>.9+c()*.18);f=(A,y,P)=>{let D=Math.min(1,Math.max(0,(A-.3)/.35)),U=x[P%12*7+y%7];return w.map(L=>(L+(1-L)*D)*U)},d=()=>[1,.97,.95]}let h=f,_=(w,x,A,y)=>{let P=h?h(w,x,A):1,D=fM(w*e.height,(x+.5)/y);if(!D)return P;let[U,L,I]=Array.isArray(P)?P:[P,P,P];return[U*D[0],L*D[1],I*D[2]]},E=r?u?Mr.fine:Mr.rings:u?At?18:12:At?7:6,p=Math.min(.5,Qc(e)/e.height),m=(r?Mr.flare:[0,.08,.2,.36,.56,.78,1]).map(w=>w*p);for(let w=1;w<=E;w++)m.push(p+(1-p)*(w/E));let v=r?u?Mr.fineSides:Mr.sides:At?12:10,[S,g]=r?Mr.branch:At?[6,6]:[4,5],M=[Et(w=>Pn(e,w),w=>Lr(e,w),m.length-1,v,(w,x,A)=>_(w,x,A,v),l,{ts:m,flare:(w,x)=>Jc(e,w,x),under:a})],b=0;for(let w of e.branches)if(w.stem){let x=++b*5;M.push(Et(A=>Dr(e,w,A),A=>Ir(w,A),E,v,f?(A,y,P)=>f(A,y,P+x):null,l,{under:a}))}else M.push(Et(x=>Dr(e,w,x),x=>Ir(w,x),S,g,d,l,{under:s}));return ke(M)}var uM=1.2;function Et(e,n,t,r,o=null,i=0,{ts:a=null,flare:s=null,under:l=null}={}){let c=M=>a?a[M]:M/t,u=[],f=[],d=[],h=[],_=[],E=M=>{let b=e(M),w=e(Math.min(1,M+.02)),x=e(Math.max(0,M-.02)),A=new te(w[0]-x[0],w[1]-x[1],w[2]-x[2]).normalize(),y=Math.abs(A.y)<.9?new te(0,1,0):new te(1,0,0),P=new te().crossVectors(A,y).normalize(),D=new te().crossVectors(A,P).normalize(),U=n(M),L=Math.hypot(w[0]-x[0],w[1]-x[1],w[2]-x[2])||1;return Array.from({length:r},(I,B)=>{let F=B/r*Math.PI*2,W=P.clone().multiplyScalar(Math.cos(F)).addScaledVector(D,Math.sin(F)),X=s?U*s(M,F):U,K=W;if(s){let Q=n(Math.min(1,M+.02))*s(Math.min(1,M+.02),F),ve=n(Math.max(0,M-.02))*s(Math.max(0,M-.02),F);K=W.clone().addScaledVector(A,(ve-Q)/L).normalize()}return{p:[b[0]+W.x*X,b[1]+W.y*X,b[2]+W.z*X],n:[K.x,K.y,K.z]}})},p=Array.from({length:t+1},(M,b)=>E(c(b))),m=At?.68:uM,v=Math.max(1,Math.round(2*Math.PI*n(0)/m)),S=[0];for(let M=1;M<=t;M++){let[b,w,x]=e(c(M-1)),[A,y,P]=e(c(M));S.push(S[M-1]+Math.hypot(A-b,y-w,P-x))}for(let M=0;M<t;M++)for(let b=0;b<r;b++){let w=p[M][b],x=p[M][(b+1)%r],A=p[M+1][b],y=p[M+1][(b+1)%r],P=o?o((c(M)+c(M+1))/2,b,M):1,[D,U,L]=Array.isArray(P)?P:[P,P,P],[I,B]=l?[l(c(M)),l(c(M+1))]:[null,null],F=b/r*v,W=(b+1)/r*v,X=S[M]/m,K=S[M+1]/m;for(let[Q,ve,he,He]of[[w,F,X,I],[x,W,X,I],[A,F,K,B],[x,W,X,I],[y,W,K,B],[A,F,K,B]])u.push(...Q.p),f.push(...Q.n),He?d.push(D*He[0],U*He[1],L*He[2]):d.push(D,U,L),h.push(ve,he),_.push(i)}let g=new St;return g.setAttribute("position",new jt(u,3)),g.setAttribute("normal",new jt(f,3)),g.setAttribute("color",new jt(d,3)),g.setAttribute("fBarkUv",new jt(h,2)),g.setAttribute("fBarkKind",new jt(_,1)),g}var dM=`
          float bNear = 1.0 - smoothstep(${et($o.full)}, ${et($o.fade)}, length(vViewPosition));
          if (bNear > 0.0) {
            vec3 n0 = normalize(vNormal);
            vec3 p0 = dFdx(-vViewPosition);
            vec3 p1 = dFdy(-vViewPosition);
            vec2 u0 = dFdx(vBark.xy);
            vec2 u1 = dFdy(vBark.xy);
            vec3 p1n = cross(p1, n0);
            vec3 p0n = cross(n0, p0);
            vec3 bT = p1n * u0.x + p0n * u1.x;
            vec3 bB = p1n * u0.y + p0n * u1.y;
            float bDet = max(dot(bT, bT), dot(bB, bB));
            float bS = bDet == 0.0 ? 0.0 : inversesqrt(bDet);
            vec3 bV = normalize(vViewPosition);
            vec2 bView = vec2(dot(bV, bT * bS), dot(bV, bB * bS)) / max(dot(bV, n0), 0.25);
            for (int j = 0; j < 2; j++) {
              float h = texture(tBark, vec3(bUv, layer)).r;
              bUv += bView * (h - 0.55) * ${et($o.depth)} * bNear * 0.5;
            }
          }`;function hM(e){if(!Pe)return e;let n={tBark:Oo().tBark};return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 fBarkUv;
attribute float fBarkKind;
varying vec3 vBark;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBark = vec3(fBarkUv, fBarkKind);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2DArray tBark;
varying vec3 vBark;
vec2 bLean = vec2(0.0);`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          float px = max(fwidth(vBark.x), fwidth(vBark.y));
          float k = 1.0 - smoothstep(0.03, 0.2, px);
          float layer = floor(vBark.z + 0.5);
          vec2 bUv = vBark.xy;
          ${dM}
          vec3 t = texture(tBark, vec3(bUv, layer)).rgb;
          vec3 tHi = texture(tBark, vec3(fract(bUv * 2.15), layer)).rgb;
          t = mix(t, min(t, tHi), bNear * 0.65);
          diffuseColor.rgb *= mix(1.0, 0.42 + 0.78 * t.r, k * 0.9);
          // (Close up, darker down in the cracks.)
          diffuseColor.rgb *= 1.0 - ${et($o.cracks)} * bNear * (1.0 - smoothstep(0.15, 0.6, t.r));
          bLean = vec2(t.g * 2.0 - 1.0, 1.0 - t.b * 2.0) * k * (1.0 + ${et($o.lean)} * bNear);
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          // Round the trunk and up it, in view terms, from how the bark's
          // co-ordinates change across the screen.
          vec3 q0 = dFdx(-vViewPosition);
          vec3 q1 = dFdy(-vViewPosition);
          vec2 s0 = dFdx(vBark.xy);
          vec2 s1 = dFdy(vBark.xy);
          vec3 q1p = cross(q1, normal);
          vec3 q0p = cross(normal, q0);
          vec3 T = q1p * s0.x + q0p * s1.x;
          vec3 B = q1p * s0.y + q0p * s1.y;
          float det = max(dot(T, T), dot(B, B));
          float sc = det == 0.0 ? 0.0 : inversesqrt(det);
          normal = normalize(normal + (T * bLean.x + B * bLean.y) * sc * 0.8);
        }`)},e.customProgramCacheKey=()=>"bark-v4-ultra",e}var Tp=.12,Ji={top:.2,under:.32},Qn={span:2.6,between:.6,bright:1.1,fade:[70,130],average:[.243,.445,.119]},bp=()=>Array.from({length:ze.cols*ze.rows},(e,n)=>Xi(ze.kinds[n]??"leaf"));function pM(e,n,t=!1){n&&(e.alphaToCoverage=!0);let r=n?Ec():null;return e.onBeforeCompile=o=>{r&&(o.uniforms.tLeaves={value:r}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 tLocal;
varying float tUnder;${r?`
attribute vec2 fCell;
varying vec2 vCell;
varying vec3 tAt;
varying vec3 tFace;`:""}${t?`
attribute vec4 fBark;
varying vec4 vBark;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        tLocal = position;
        #ifdef USE_INSTANCING
          tLocal += instanceMatrix[3].xyz * 0.37;
        #endif
        #ifdef USE_BATCHING
          tLocal += batchingMatrix[3].xyz * 0.37;
        #endif
        ${t?"vBark = fBark;":""}
        ${r?"vCell = fCell; tAt = position; tFace = normal;":""}
        tUnder = clamp(-normal.y, 0.0, 1.0);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 tLocal;
        varying float tUnder;
        ${r?`uniform sampler2D tLeaves;
varying vec2 vCell;
varying vec3 tAt;
varying vec3 tFace;`:""}
        ${t?"varying vec4 vBark;":""}
        float tHash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float tNoise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(tHash(i), tHash(i + vec3(1, 0, 0)), f.x), mix(tHash(i + vec3(0, 1, 0)), tHash(i + vec3(1, 1, 0)), f.x), f.y),
                     mix(mix(tHash(i + vec3(0, 0, 1)), tHash(i + vec3(1, 0, 1)), f.x), mix(tHash(i + vec3(0, 1, 1)), tHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
        }`).replace("#include <map_fragment>",`#include <map_fragment>
        float clumps = tNoise(tLocal * 1.6) * 0.6 + tNoise(tLocal * 4.3) * 0.4;
        ${n?`// The gaps' edges eased over a pixel (alpha to coverage), not cut
        // hard - a hard edge crawled as the crown swayed.
        float tCut = ${et(Ji.top)} + ${et(Ji.under-Ji.top)} * tUnder;
        float tEdge = fwidth(clumps) + 1e-4;
        float tCover = smoothstep(tCut - tEdge, tCut + tEdge, clumps);
        if (tCover <= 0.0) discard;
        diffuseColor.a *= tCover;`:""}
        // (Toned down beyond about 60 m, where it read as noise.)
        diffuseColor.rgb *= mix(0.78 + 0.4 * clumps, 0.97, smoothstep(45.0, 90.0, length(vViewPosition)));
        ${r?`// Its kind's leaves over it (CROWN_LEAVES), from the side it faces most.
        vec3 tAbs = abs(tFace);
        vec2 tQ = (tAbs.y >= tAbs.x && tAbs.y >= tAbs.z ? tAt.xz : tAbs.x >= tAbs.z ? tAt.zy : tAt.xy) / ${et(Qn.span)};
        vec2 tCellSize = vec2(${et(1/ze.cols)}, ${et(1/ze.rows)});
        ${ep(ze.cols,ze.rows,bp(),Qn.span)}
        vec3 tWorn = mix(vec3(${et(Qn.between)}), tLeaf.rgb / vec3(${Qn.average.map(et).join(", ")}) * ${et(Qn.bright)}, smoothstep(0.2, 0.6, tLeaf.a));
        diffuseColor.rgb *= mix(tWorn, vec3(1.0), smoothstep(${et(Qn.fade[0])}, ${et(Qn.fade[1])}, length(vViewPosition)));`:""}`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
        ${t?"diffuseColor.rgb = mix(diffuseColor.rgb, vBark.rgb, vBark.a);":""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * ${et(Tp)} * tUnder${t?" * (1.0 - vBark.a)":""};`)},e.customProgramCacheKey=()=>`leafy-crown-v6-${n?"g":"s"}${t?"b":""}${n?"-tiles2":""}`,Yn(e,"crown"),on(e,"crown",{gaps:n?Ji:null,bark:t,glow:Tp,leaves:r?{map:r,cols:ze.cols,rows:ze.rows,...Qn,spans:bp()}:null})}var nm=e=>Math.min(1,Math.max(0,(e-si[0])/(si[1]-si[0]))),wp=nm(1),la={across:.82,up:.92},mM=.68,Tc=e=>vn[e]?.under??mM;function bc(e,n=1,t=1){if(!e)return{r:0,y:0};if(!e.userData.reach){let i=e.attributes.position,a=0,s=0;for(let l=0;l<i.count;l++)a=Math.max(a,Math.hypot(i.getX(l),i.getZ(l))),s=Math.max(s,Math.abs(i.getY(l)));e.userData.reach={r:a,y:s}}let{r,y:o}=e.userData.reach;return{r:r*n,y:o*t}}function rm(e){if(!e)return null;if(!e.userData.hull){let n=e.attributes.position,t=[];for(let r=0;r<n.count;r++)t.push([n.getX(r),n.getZ(r)]);e.userData.hull=Float32Array.from(df(t).flat())}return e.userData.hull}var gM=.14,_M=.035,vn={pine:{bark:"bark",texture:"pine",tex:"plates"},leaf:{bark:"bark",texture:"leaf",cards:24,size:1.22,boughs:!0,ends:{near:5,close:8,droop:.4,under:-.7,radius:[.5,.7]}},birch:{bark:"barkBirch",texture:"birch",cards:46,closeCards:30,size:1.18,drawn:{cards:30,size:1.18},trunk:"birch",tex:"birch"},willow:{bark:"barkWillow",texture:"willowleaf",cards:24,size:1.13,under:.85,ends:{near:3,close:5,droop:.5,up:.1}},poplar:{bark:"barkPoplar",texture:"poplar",cards:36,closeCards:27,size:1.3,drawn:{cards:27,size:1.22},ends:{near:3,close:5,droop:-.3,up:1.6,radius:[.36,.48]}},bush:{bark:"bark",texture:"bush",cards:21,size:1.22,crownDetail:1},scots:{bark:"barkScots",texture:"scots",trunk:"scots",tex:"plates"},oak:{bark:"barkOak",texture:"oak",cards:21,size:1.35,ends:{near:3.5,close:6,droop:.22,up:.55}},column:{bark:"bark",texture:"pine",tex:"plates"},spruce:{bark:"bark",texture:"spruce",tex:"plates"},snag:{bark:"barkSnag",texture:null},beech:{bark:"barkBeech",texture:"beech",trunk:"smooth",cards:44,closeCards:26,size:1.36,drawn:{cards:26,size:1.2},under:.82,tex:"plane",ends:{near:4.5,close:7,droop:.12,up:1.3,radius:[.46,.62]}},chestnut:{bark:"barkChestnut",texture:"chestnut",cards:22,size:1.42,under:.58,ends:{near:6,close:8,droop:.34,picture:"chestnutwhorl"}},cedar:{bark:"barkCedar",texture:"cedar",tex:"plates"},holly:{bark:"barkHolly",texture:"holly",cards:24,size:1,under:.85,tex:"plane",ends:{near:3.5,close:6,droop:.2,up:.3}},hawthorn:{bark:"barkHawthorn",texture:"hawthorn",cards:34,closeCards:20,size:1.15,drawn:{cards:20,size:1},under:.8,ends:{near:6,close:9,droop:.4,up:.3,under:-.9}}},wc=e=>ef.has(ft[e]),Ac=e=>!!(e?.plates||e?.tall),Ap=0,Rp=1,om=new Set([3,5,7]),_n=null,Hn=null,yp=null,co=()=>({kinds:nt,shapes:nt.map((e,n)=>Ca(n)),high:Pe,extra:wt,ultra:At,phone:Lt,leafScale:gn,atlas:[ze.cols,ze.rows,ze.kinds.length],blossomCells:Mc,candles:Ea,haws:er,pictures:Object.keys(Sr),ends:[Go,nt.map(e=>vn[e].ends??null)],crowns:nt.map(e=>vn[e].crownDetail??null),crownLeaves:1,leafTiles:1,...Qo?{fine:xa.more}:{}});function T3(){return yp??=Ql(lt,Nr(["tree shapes",co()]),"shapes").then(e=>Hn=e).catch(()=>null),yp}var vM=e=>Object.fromEntries(Object.entries(e).map(([n,t])=>[n,t?{geometry:Ki(t),atlas:t.userData.atlas??null,...t.userData.blossomCell!=null?{blossomCell:t.userData.blossomCell}:{},...t.userData.cardCorners!=null?{cardCorners:t.userData.cardCorners}:{},...t.userData.leafEnds?{leafEnds:t.userData.leafEnds}:{}}:null]));function fc(e){return Object.fromEntries(Object.entries(e).map(([n,t])=>{if(!t)return[n,null];let r=jl(t.geometry);return t.atlas&&(r.userData.atlas=t.atlas),t.blossomCell!=null&&(r.userData.blossomCell=t.blossomCell),t.cardCorners!=null&&(r.userData.cardCorners=t.cardCorners),t.leafEnds&&(r.userData.leafEnds=Uint32Array.from(t.leafEnds)),[n,r]}))}var xM=0;function im(e,n){return yc(uc(e,function*(){return n()}))}function*uc(e,n){let t=Hn?.find(e,co());if(t&&++xM===2&&!Hn.changed&&(Hn=null),t)return t.map(o=>o.map(fc));let r=yield*n();return Hn?.keep(e,co(),r.map(o=>o.map(vM))),r}function b3(){let e=co(),n=_n||Hn?.has("tree shapes",e)?0:nt.reduce((r,o,i)=>r+Ca(i),0)+nt.length,t=!nr||sn||Hn?.has("low tree shapes",e)?0:nt.length;return n+t}function*w3(){if(!_n){let e=yield*uc("tree shapes",sm);_n??=e}if(nr&&!sn){let e=yield*uc("low tree shapes",vm);sn??=e}SM()}function SM(){let e=Hn;Hn=null,e?.changed&&hp(e)}function va(){return _n??=im("tree shapes",am),_n}function am(){return yc(sm())}function*sm(){let e=yield*EM();if(wt)for(let n of e)for(let t of n)t?.cardsClose&&Pl(t.cardsClose);return e}var A3=()=>va();function Rc(e,n,t,r){let o=tf(e,n);return t[o]??Ne(r+e*997+n*31)}function yc(e){for(;;){let n=e.next();if(n.done)return n.value}}function*EM(){let e=Ne(334494),n=Ne(334495),t=Ne(334496),r=po(),o=nt.map(()=>[]),i=(a,s,l,c)=>{let u=Rc(s,c,[e,n,t],334512),f=vn[a],d=wt?Ne(790622+nt.indexOf(a)*997+c*31):null;if(wc(a)){let I=Nn[f.tex]??0,B=io(l.trunk,f.trunk,f.tex),F=Pe?FM(l,I):null,W=l.tiers.map(([We,,$e,q,ee])=>[q,$e,ee,We]),X={trunk:F?ke([B,F]):B,crown:br(ic(l.tiers,u),f.texture),cards:Pe?nc(a,s,c,Wt(ao(l.tiers,u,{under:1}),W),l.tiers,{under:1},1):null};if(wt&&go.has(s)&&!Ac(l)&&(X.cardsHeart=nc(a,s,c,Wt(ao(ai(l.tiers,s),fa(s,c),{under:1,every:1/ca(s)}),W),l.tiers,{under:1},2)),!d)return X;let K=io(l.trunk,f.trunk,f.tex,!0);X.trunkNear=F?ke([K,F]):K;let Q=IM(),ve=go.has(s),he=ve?ai(l.tiers,s):l.tiers,He=ve?Q.every/(Yo.coreCardsOf[s]??Yo.coreCards):Q.every;return{...X,limbs:Pp(X.trunk,NM({...l,tiers:he},d,I)),cardsClose:nc(a,s,c,Wt(ao(he,d,{...Q,every:He,deep:Jn.deep,under:1}),W),l.tiers,{...Q,every:He*1.3,deep:Jn.deep,under:1},3)}}if(l.snag)return{trunk:io(l.trunk,null,"furrowed",!1,!0),crown:null,cards:null,limbs:d?OM(l.trunk,d,Nn.furrowed??0):null};let h=a==="willow"?l.spheres.slice(0,l.spheres.length-l.curtain):l.spheres,_=jp(l,h),E=_.leafy,p=Pe&&_.heart.length?Wt(Qp(_.heart,Ne(24081+s*997+c*31)),h):null,m=a==="leaf"&&om.has(c)?["plane","plane"]:[f.trunk,f.tex],v=a==="birch"?cc:wr,S=a==="birch",g=d?lm(l.trunk,E,d,Nn[m[1]]??0,S?.85:null,Ne(32284+nt.indexOf(a)*997+c*31),{plain:!S,limbs:!S}):null,M=wt&&ar.has(s)?fa(s,c):null,b=Pe&&f.ends?{...Go,...f.ends}:null,w=I=>b?Wt(mp(E,Ne(13313+s*997+c*31),Math.round(I*E.length),b),h):null,x=(I,B)=>{let F=f.boughs?bM(l.trunk,E,Nn[m[1]]??0,B):null;return F?ke([I,F]):I},A=S?wM(l.trunk,E,m):x(io(l.trunk,...m),!1),y=g?.geometry&&!S?x(io(l.trunk,...m,!0),!0):null,P=(I,B)=>GM(Jp(I,p),I?w(B):null,Xt(a,c),b?.picture??Xt(a,c)),D=l.shell&&!l.tall,U=I=>D?I:pc(s,I);Pe&&f.drawn&&v(E,f.drawn.cards,f.drawn.size,u,f.fill||0);let L=f.drawn?Ne(7855+s*997+c*31):u;return BM({trunk:A,trunkNear:y,crown:br(ia(Pe?E:h,u,!0,Pe?f.crownDetail??Ap:2,Pe?la:null,Pe?Rp:2),Xt(a,c)),cards:Pe?Wt(v(E,f.cards,f.size,L,f.fill||0,_.drop),h):null,limbs:y?Pp(A,g.geometry):g?.geometry??null,cardsClose:d?Wt(AM(U(E),v,oa(Math.round((f.closeCards??f.cards)*(At?4.2:2.4)*(ar.has(s)?ua(s).cards:1))),Cc(f.size*(At?.48:.64)*(ar.has(s)?ua(s).size:1)),d,f.fill||0,g.tips,_.drop),h):null,core:(d||M)&&ar.has(s)&&!S&&sr[Ln(s)].core<1?br(ia(U(E),d??M,!0,Pe?f.crownDetail??Ap:2,Pe?la:null,Pe?Rp:2),Xt(a,c)):null,cardsHeart:M?Wt(D?v(E,f.cards,f.size,M,f.fill||0,_.drop):v(pc(s,E),Math.max(3,Math.round(f.cards*ca(s))),f.size*dc(s),M,f.fill||0,_.drop),h):null,strands:a==="willow"?zM(l,u):null,blossom:Pe?l.gorse?lo(wr(l.spheres.map(([I,B,F,W])=>[I,B,F,W*1.08]),mc.cards,mc.size,u),0):l.flowering?lo(wr(gm(l.spheres).map(([I,B,F,W])=>[I,B,F,W*1.12]),22,.65,u),0):s===ft.chestnut?HM(E,Ne(13258014+c*31)):s===ft.hawthorn?lo(wr(E.map(([I,B,F,W])=>[I,B,F,W*1.1]),er.cards,er.size,Ne(18997+c*31)),0):null:null},P,b??Go)};for(let[a,s]of nt.entries())for(let[l,c]of r[s].entries())o[a].push(i(s,a,c,l)),yield;for(let[a,s]of o.entries())s.forEach((l,c)=>[l.cards,l.cardsClose,l.cardsHeart].forEach(u=>Ko(u,Xt(nt[a],c)))),yield;return o}var MM=1,ca=e=>(go.has(e)?Yo.coreCardsOf[e]??Yo.coreCards:ua(e).cards)*MM,fa=(e,n)=>Ne(322087+e*997+n*31),dc=e=>sr[Ln(e)].core<1?ua(e).size:1,Cp={rings:2,sides:4},On={tip:3,fork:2,small:1.4,out:[.72,.9],leaves:.35},TM={most:4,below:[2.4,4.2],thick:.5,tip:.32,into:.85,least:.3};function bM(e,n,t,r=!1,o=TM){if(!n.length)return null;let i=Math.min(...n.map(([,d,,h])=>d-h*.8)),a=n.filter(([d,h,_,E])=>Math.hypot(d,_)>E*.45&&h-E<i+2.5).map(d=>({l:d,a:Math.atan2(d[2],d[0])})).sort((d,h)=>d.a-h.a);if(!a.length)return null;let s=Math.min(o.most,a.length),l=Array.from({length:s},(d,h)=>a[Math.floor(h*a.length/s)].l),[c,u]=r?Mr.branch:[5,5],f=l.map(([d,h,_,E],p)=>{let m=Math.max(i*o.least,i-o.below[0]-(o.below[1]-o.below[0])*(p*.618%1)),v=Math.min(.95,m/e.height),S=Pn(e,v),g=[d,h-E*o.into,_],M=[S[0]+(g[0]-S[0])*.35,S[1]+(g[1]-S[1])*.7,S[2]+(g[2]-S[2])*.35],b=x=>[0,1,2].map(A=>(1-x)*(1-x)*S[A]+2*x*(1-x)*M[A]+x*x*g[A]),w=Lr(e,v)*o.thick;return Et(b,x=>w*(1-(1-o.tip)*x),c,u,null,t,{under:x=>_a(.45+.55*x)})});return ke(f)}function Pp(e,n){let t=ke([e,n]);return t.userData.trunk=(e.index?e.index.count:e.attributes.position.count)/3,t}function wM(e,n,t){let r=lm(e,n,null,Nn[t[1]]??0,.85,null,{plain:!0}).geometry,o=io(e,...t);return r?ke([o,r]):o}function lm(e,n,t,r,o,i,{plain:a=!1,limbs:s=!0}={}){let u=[],f=[],d=o==null?null:()=>o,h=(_,E,p,m,v,S,g)=>{let[M,b,w,x]=n[E];for(let A=0;A<v;A++){let y=p+(v>1?(A/(v-1)-.5)*2*m:0)+(i()-.5)*.6,P=S[0]+i()*(S[1]-S[0]),D=x*(On.out[0]+i()*(On.out[1]-On.out[0])),U=Math.sqrt(1-P*P)*D,L=[M+Math.cos(y)*U,b+P*D,w+Math.sin(y)*U];u.push(Et(so(_,L),I=>Math.max(.008,g*(1-.7*I)),1,3,d,r)),f.push([...L,E])}};for(let[_,[E,p,m,v]]of n.entries()){let S=af(e,[E*1,p*1,m*1]);if(!S)continue;let{at:g,end:M,r0:b}=S;if(a){u.push(Et(g,F=>Math.max(.025,b*(1-.75*F)),Cp.rings,Cp.sides,d,r));continue}s&&u.push(Et(g,F=>Math.max(.025,b*(1-.75*F)),3,5,d,r));let w=g(.65),x=t()*Math.PI*2,A=[M[0]+Math.cos(x)*v*1*.6,M[1]+v*1*(.2+t()*.4),M[2]+Math.sin(x)*v*1*.6];u.push(Et(F=>[0,1,2].map(W=>w[W]+(A[W]-w[W])*F),F=>Math.max(.015,b*.4*(1-.7*F)),2,4,d,r));let y=g(.35),P=x+Math.PI*(.7+t()*.6),D=[M[0]+Math.cos(P)*v*1*.75,M[1]-v*1*(.15+t()*.25),M[2]+Math.sin(P)*v*1*.75],U=F=>[0,1,2].map(W=>y[W]+(D[W]-y[W])*F+(W===1?Math.sin(F*Math.PI)*v*.25:0));u.push(Et(U,F=>Math.max(.015,b*.5*(1-.7*F)),3,4,d,r));let L=v*1<On.small?1:0,I=Math.max(.012,b*.22);h(M,_,i()*Math.PI*2,Math.PI*(1-1/On.tip),On.tip-L,[.35,.85],I),h((F=>[0,1,2].map(W=>w[W]+(A[W]-w[W])*F))(.55+i()*.3),_,x,.7,On.fork-L,[0,.5],I*.8),h(U(.55+i()*.3),_,P,.7,On.fork-L,[-.45,.1],I*.8)}return{geometry:u.length?ke(u):null,tips:f}}function AM(e,n,t,r,o,i,a,s=null){let l=[];return e.forEach((c,u)=>{let f=a.filter(_=>_[3]===u),d=Array.isArray(t)?t[u]:t,h=f.length?Math.max(1,Math.round(d*On.leaves/f.length)):0;l.push(n([c],d-h*f.length,r,o,i,s?(_,E,p,m)=>s(u,E,p,m):null)),h&&l.push(RM(c,f,h,r,o))}),ke(l)}function RM(e,n,t,r,o){let[i,a,s,l]=e,c=[];for(let[u,f,d]of n)for(let h=0;h<t;h++){let _=r*l*(.7+o()*.45),E=new te(u+(o()-.5)*_*1.4,f+(o()-.5)*_,d+(o()-.5)*_*1.4),m=E.clone().sub(new te(i,a,s)).normalize().clone().add(new te(o()-.5,o()-.5,o()-.5).multiplyScalar(.9)).normalize(),v=new Ct(_,_),S=new qt().setFromUnitVectors(new te(0,0,1),m);S.multiply(new qt().setFromAxisAngle(new te(0,0,1),o()*Math.PI*2)),v.applyQuaternion(S),v.translate(E.x,E.y,E.z);let g=v.attributes.position,M=v.attributes.normal;for(let b=0;b<g.count;b++){let w=new te(g.getX(b)-i,g.getY(b)-a,g.getZ(b)-s).normalize();M.setXYZ(b,w.x,w.y,w.z)}c.push(v)}return ln(ke(c),c.length,o,{low:3,high:8.5})}var xa={more:1.6},Qo=wt&&!!In(Bt("effects",{}),lt).fineleaves,oa=e=>Qo?Math.max(1,Math.round(e*xa.more)):e,Cc=e=>Qo?e/Math.sqrt(xa.more):e,yn={cards:{ultra:{end:18,side:12,inner:8,size:.8},high:{end:11,side:7,inner:5,size:1}},out:.5,inner:.8,under:.86,coreCards:.6,coreSize:1.15,birch:{cards:{ultra:{end:25,side:17,inner:12,size:.46},high:{end:20,side:14,inner:10,size:.62}},coreCards:.55,coreSize:1.1},poplar:{cards:{ultra:{end:14,side:9,inner:7,size:.62},high:{end:9,side:6,inner:4,size:.78}},coreCards:.6,coreSize:1.15,style:"upright"},bush:{cards:{ultra:{end:7,side:5,inner:4,size:.36},high:{end:5,side:3,inner:3,size:.46}},coreCards:.7,coreSize:1.05,style:"shell"},willow:{cards:{ultra:{end:5,side:4,inner:3,size:.62},high:{end:4,side:3,inner:2,size:.78}},coreCards:.65,coreSize:1.1,style:"curtain"},small:{cards:{ultra:{end:12,side:8,inner:6,size:.5},high:{end:8,side:5,inner:4,size:.62}},coreCards:.62,coreSize:1.12}},Yo={cards:{ultra:{end:7,side:4,inner:4,size:1.15},high:{end:4,side:3,inner:3,size:1.4}},coreCards:.7,coreCardsOf:{[ft.scots]:.8,[ft.column]:.95}},Sa=e=>e==="conifer"?Yo:yn[e]??yn,yM=(e="broad")=>{let n=Sa(e).cards[At?"ultra":"high"];return Qo?{...n,end:oa(n.end),side:oa(n.side),inner:oa(n.inner),size:Cc(n.size)}:n},ua=e=>{let n=Sa(Ln(e));return{cards:n.coreCards,size:n.coreSize}},ea={};function hc(e="broad"){if(ea[e])return ea[e];let n=Pa(e),t=yM(e),r=sr[e].radius,o=e==="birch",i=e==="conifer",a=e==="snag",s=Nn[o?"birch":i?"plates":"furrowed"]??0,l=n.map(u=>{let[f,d,h]=u.branch,_=m=>[0,1,2].map(v=>(1-m)*(1-m)*f[v]+2*m*(1-m)*d[v]+m*m*h[v]),E=o?()=>.85:null,p=[Et(_,m=>r.base+(r.tip-r.base)*m,3,o||a?3:4,E,s)];for(let[m,v]of u.twigs)p.push(Et(so(m,v),S=>r.twig+(r.twigTip-r.twig)*S,1,3,E,s));return ke(p)}),c=a?{}:fm(e,t,cm[e]??65372);for(let u of Object.values(c))for(let f of u)Pl(f);return ea[e]={bark:l,leaves:c},ea[e]}var cm={birch:728924,conifer:790364,poplar:40796,bush:745308,willow:16220,small:5922652};function fm(e,n,t){let r=new Set;for(let a of Ur)if(Ln(a)===e)for(let s=0;s<po()[nt[a]].length;s++)r.add(Xt(nt[a],s));let o=e==="birch"?"cloud":Sa(e).style??"shell",i=Pa(e).map((a,s)=>e==="conifer"?DM(a,n,Ne(t+s*131)):o==="curtain"?LM(a,n,Ne(t+s*131)):PM(a,n,Ne(t+s*131),o));return Object.fromEntries([...r].map(a=>[a,i.map(s=>Ko(Object.assign(s.clone(),{userData:{}}),a))]))}var Pc=(e,n,t)=>e.counts?e.counts[n]??0:n===0?e.end:n===t-1?e.inner:e.side,CM={mid:{counts:[3,2,2,1],grow:1.2,spread:[.15,.65],bush:{counts:[2,1,1,1],grow:1},willow:{counts:[2,1,1,0]},conifer:{counts:[2,1,1,1],grow:1}},far:{counts:[1,1,0,0],grow:1.25,spread:[0,.35],willow:{counts:[1,1,0,0],grow:1.2},conifer:{counts:[1,1,0,0],grow:1.1}}},ta={};function da(e,n="mid"){let t=`${e}:${n}`;if(ta[t])return ta[t];let r=CM[n],o=r[e]??{},i=Sa(e).cards.high,a=o.grow??r.grow,s={counts:o.counts??r.counts,spread:o.spread??r.spread,size:i.size*a};return ta[t]={leaves:e==="snag"?{}:fm(e,s,((cm[e]??65372)^(n==="far"?4002:1053))>>>0)},ta[t]}function PM(e,n,t,r="shell"){let o=r==="cloud",i=r==="upright",a=new te(...e.branch[0]),s=[],l=[],c=new te,u=new te,f=new te;e.clumps.forEach(([p,m,v,S],g)=>{let M=Pc(n,g,e.clumps.length);c.set(p,m,v),f.copy(c).sub(a).normalize();for(let b=0;b<M;b++){let w=(b+.5)/M,x=Math.acos(1-2*w)+(t()-.5)*.4,A=b*2.39996+t()*.7,y=new te(Math.sin(x)*Math.cos(A),Math.cos(x),Math.sin(x)*Math.sin(A)),P=n.size*(.8+t()*.5),D=new Ct(P,o?P*(.8+t()*.3):P),U=new qt().setFromUnitVectors(new te(0,0,1),y);U.multiply(new qt().setFromAxisAngle(new te(0,0,1),t()*Math.PI*2)),D.applyQuaternion(U);let L=y.clone().multiplyScalar(S*(n.spread?n.spread[0]+(n.spread[1]-n.spread[0])*(o?Math.sqrt(t()):t()):o?.15+.85*Math.sqrt(t()):.3+t()*.7)).add(c);o&&(L.y=m+(L.y-m)*1.8),i&&(L.y=m+(L.y-m)*1.5),D.translate(L.x,L.y,L.z);let I=D.attributes.position,B=D.attributes.normal;for(let F=0;F<I.count;F++)o?u.set(I.getX(F)-p,(I.getY(F)-m)*.5+.45*S,I.getZ(F)-v).normalize().lerp(f,yn.out*.6).normalize():u.set(I.getX(F)-p,I.getY(F)-m,I.getZ(F)-v).normalize().lerp(f,yn.out).normalize(),B.setXYZ(F,u.x,u.y,u.z);s.push(D),l.push(g)}});let d=ln(ke(s),s.length,t,{low:3,high:8.5}),h=d.attributes.position,_=d.attributes.color,E=h.count/s.length;for(let p=0;p<h.count;p++){let[m,v,S]=e.clumps[l[Math.floor(p/E)]];c.set(m,v,S),f.copy(c).sub(a).normalize(),u.set(h.getX(p)-m,h.getY(p)-v,h.getZ(p)-S).normalize();let g=(yn.inner+(1-yn.inner)*(.5+.5*u.dot(f)))*(yn.under+(1-yn.under)*(.5+.5*u.y));_.setXYZ(p,_.getX(p)*g,_.getY(p)*g,_.getZ(p)*g)}return d}function LM(e,n,t){let r=new te(...e.branch[0]),o=[];return e.clumps.forEach(([i,a,s,l],c)=>{let u=Pc(n,c,e.clumps.length),f=Math.atan2(s-r.z,i-r.x);for(let d=0;d<u;d++){let h=f+(d-(u-1)/2)*.45+(t()-.5)*.3,_=i+Math.cos(h)*l*(.3+t()*.5),E=s+Math.sin(h)*l*(.3+t()*.5),p=n.size*(.85+t()*.3),m=p*1.15,v=2+Math.floor(t()*2),S=a+l*(.4+t()*.4);for(let g=0;g<v;g++){let M=new Ct(p*(1-g*.12),m);M.translate(0,S-m/2,0),M.rotateY(-h+Math.PI/2);let b=l*.12*g;M.translate(_+Math.cos(h)*b,0,E+Math.sin(h)*b);let w=M.attributes.normal;for(let x=0;x<w.count;x++){let A=new te(Math.cos(h),.25,Math.sin(h)).normalize();w.setXYZ(x,A.x,A.y,A.z)}o.push(M),S-=m*.82}}}),ln(ke(o),o.length,t,{low:.4,high:7})}function DM(e,n,t){let r=new te(...e.branch[0]),o=[],i=new te,a=new te;e.clumps.forEach(([f,d,h,_],E)=>{let p=Pc(n,E,e.clumps.length);i.set(f-r.x,0,h-r.z).normalize();let m=Math.atan2(i.z,i.x);for(let v=0;v<p;v++){let S=n.size*(.8+t()*.4),g=new Ct(S,S*.8);g.rotateX(-Math.PI/2+.45+t()*.25),g.translate(0,0,S*.2),g.rotateY(-(m+(t()-.5)*1.1)+Math.PI/2);let M=t()*Math.PI*2,b=_*(n.spread?n.spread[0]+(n.spread[1]-n.spread[0])*Math.sqrt(t()):Math.sqrt(t()));g.translate(f+Math.cos(M)*b,d+(t()-.6)*_*.5,h+Math.sin(M)*b);let w=g.attributes.position,x=g.attributes.normal;for(let A=0;A<w.count;A++)a.set(w.getX(A)-r.x,0,w.getZ(A)-r.z).normalize(),a.y=.6,a.normalize(),x.setXYZ(A,a.x,a.y,a.z);o.push(g)}});let s=ln(ke(o),o.length,t,{low:1,high:10}),l=s.attributes.position,c=s.attributes.color,u=Math.max(.001,...e.clumps.map(([f,,d])=>Math.hypot(f-r.x,d-r.z)));for(let f=0;f<l.count;f++){let d=Math.min(1,Math.hypot(l.getX(f)-r.x,l.getZ(f)-r.z)/u),h=yn.inner+(1-yn.inner)*d;c.setXYZ(f,c.getX(f)*h,c.getY(f)*h,c.getZ(f)*h)}return s}function pc(e,n){return ar.has(e)?n.map(([t,r,o,i])=>[t,r,o,i*sr[Ln(e)].core]):n}var rc=new Map;function um(e,n,t,r,o){let i=Ln(e.kind),a=sr[i],s=po()[n][e.shape],l={close:[],near:[],far:[]};if(i==="snag"){let v=hc(i).bark;for(let S of cf(s,e.seed))l.near.push({role:"trunk",geometry:v[S.kit],matrix:e.matrix.clone().multiply(new Zt().fromArray(S.matrix)),color:t.color,key:t.key});return l}let c=s.tiers?s.tiers.map(([v,,S,g,M])=>[g,S,M,v]):of(s),u=`${e.kind}:${e.shape}`;rc.has(u)||rc.set(u,dm(c));let f=rc.get(u),d=Xt(n,e.shape),h=o?hc(i):null,_=da(i,"mid").leaves[d],E=da(i,"far").leaves[d],p=new Zt,m=i==="conifer"?lf({trunk:s.trunk,tiers:s.tiers,plates:Ac(s)},e.seed,{kind:e.kind,toward:e.open}):sf({trunk:s.trunk,dome:c},e.seed,{kind:e.kind,toward:e.open});for(let v of m){let S=e.matrix.clone().multiply(p.fromArray(v.matrix)),[g,M,b]=v.clumps[0],w=hm(f,g,M,b),[x,A,y]=f.tints?pm(f,g,M,b):[1,1,1],P=1+v.shade*a.shade.light,D=v.shade*a.shade.warm,U=r.color.clone();U.setRGB(U.r*w*x*P*(1+D),U.g*w*A*P,U.b*w*1.03*y*P*(1-D)),h&&(l.close.push({role:"limbs",geometry:h.bark[v.kit],matrix:S,color:t.color,key:t.key}),l.close.push({role:"cardsClose",geometry:h.leaves[d][v.kit],matrix:S,color:U,key:r.key})),l.near.push({role:"cards",geometry:_[v.kit],matrix:S,color:U,key:r.key}),l.far.push({role:"far",geometry:E[v.kit],matrix:S,color:U,key:r.key})}return l}var Jn={arms:[5,9],reach:[.72,.88],cards:{ultra:{every:1/3,grow:.6},high:{every:1/2,grow:.72}},deep:[.3,.78]},IM=()=>{let e=Jn.cards[At?"ultra":"high"];return Qo?{...e,every:e.every/xa.more,grow:Cc(e.grow)}:e};function UM(e){let n=[0];for(let r=1;r<e.length;r++)n.push(n[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1],e[r][2]-e[r-1][2]));let t=n.at(-1)||1;return r=>{let o=Math.min(1,Math.max(0,r))*t,i=1;for(;i<e.length-1&&n[i]<o;)i++;let a=(o-n[i-1])/(n[i]-n[i-1]||1);return[0,1,2].map(s=>e[i-1][s]+(e[i][s]-e[i-1][s])*a)}}var so=(e,n)=>t=>[0,1,2].map(r=>e[r]+(n[r]-e[r])*t);function NM(e,n,t){let{trunk:r,tiers:o}=e,i=[],a=Pn(r,1);for(let[s,l,c,u,f]of o){let d=c-l*.3,h=!e.plates&&d<=a[1]?Pn(r,Math.max(0,d/r.height)):[u,d,f],_=Math.round(Math.min(Jn.arms[1],Math.max(Jn.arms[0],s*2.4))),E=n()*Math.PI*2,p=Math.min(.09,.03+s*.018);for(let m=0;m<_;m++){let v=E+m/_*Math.PI*2+(n()-.5)*.5,S=s*(Jn.reach[0]+n()*(Jn.reach[1]-Jn.reach[0])),g=[u+Math.cos(v)*S,d-l*(.1+n()*.1),f+Math.sin(v)*S],M=[h[0]+(g[0]-h[0])*.45,Math.max(h[1],g[1])+l*.08,h[2]+(g[2]-h[2])*.45],b=w=>[0,1,2].map(x=>(1-w)*(1-w)*h[x]+2*w*(1-w)*M[x]+w*w*g[x]);if(i.push(Et(b,w=>Math.max(.012,p*(1-.8*w)),2,3,null,t)),n()<.7){let w=b(.5),x=v+(n()<.5?-1:1)*(.5+n()*.4),A=S*.35;i.push(Et(so(w,[w[0]+Math.cos(x)*A,w[1]-l*.06,w[2]+Math.sin(x)*A]),y=>Math.max(.01,p*.45*(1-.7*y)),1,3,null,t))}}}return ke(i)}function FM(e,n){let{trunk:t,tiers:r}=e;if(e.plates)return null;let o=Pn(t,1),i=r.reduce((c,u)=>u[2]+u[1]*.5>c[2]+c[1]*.5?u:c),a=[o,...[...r].sort((c,u)=>c[2]-u[2]).filter(c=>c[2]>o[1]+.3).map(([,,c,u,f])=>[u,c,f])],s=i[2]+i[1]*.2;if(s>a.at(-1)[1]+.3&&a.push([i[3],s,i[4]]),a.length<2)return null;let l=Lr(t,1);return Et(UM(a),c=>Math.max(.02,l*(1-.85*c)),Math.max(2,(a.length-1)*2),6,null,n)}function OM(e,n,t){let r=[];for(let s of e.branches){let l=n()<.6?2:1;for(let c=0;c<l;c++){let u=.55+n()*.3,f=Dr(e,s,u),d=s.b+(n()-.5)*1.6,h=s.len*(.18+n()*.12),_=[f[0]+Math.cos(d)*h*.6,f[1]+h*(.6+n()*.35),f[2]+Math.sin(d)*h*.6],E=Ir(s,u)*.55;r.push(Et(so(f,_),p=>Math.max(.012,E*(1-.75*p)),2,4,null,t))}}let o=3+Math.floor(n()*3);for(let s=0;s<o;s++){let l=.15+n()*.6,c=Pn(e,l),u=n()*Math.PI*2,f=Lr(e,l),d=f+.15+n()*.3;r.push(Et(so(c,[c[0]+Math.cos(u)*d,c[1]+d*(.2+n()*.4),c[2]+Math.sin(u)*d]),h=>f*.35*(1-.5*h),2,5,null,t))}let i=Pn(e,1),a=3+Math.floor(n()*3);for(let s=0;s<a;s++){let l=s/a*Math.PI*2+n()*.6,c=[i[0]+Math.cos(l)*e.r1*.6,i[1]-.15,i[2]+Math.sin(l)*e.r1*.6],u=.2+n()*.3;r.push(Et(so(c,[c[0]+Math.cos(l)*.06,c[1]+u,c[2]+Math.sin(l)*.06]),f=>Math.max(.006,e.r1*.35*(1-f)),2,3,null,t))}return ke(r)}var Ar={heart:.62,under:.72,round:.5,patch:.09};function dm(e){let n=0,t=0,r=0;for(let[l,c,u]of e)n+=l/e.length,t+=c/e.length,r+=u/e.length;let o=0,i=1/0,a=-1/0;for(let[l,c,u,f]of e)o=Math.max(o,Math.hypot(l-n,c-t,u-r)+f),i=Math.min(i,c-f),a=Math.max(a,c+f);let s=Ar.patch&&e.length>1?e.map(([l,c,u])=>{let d=(Math.abs(Math.sin(l*12.9898+c*78.233+u*37.719)*43758.5453)%1*2-1)*Ar.patch;return[1+d*1.2,1+d*.5,1-d*1.4]}):null;return{cx:n,cy:t,cz:r,reach:o,lo:i,hi:a,tints:s,dome:e}}function hm(e,n,t,r){let o=Math.min(1,Math.hypot(n-e.cx,t-e.cy,r-e.cz)/(e.reach||1)),i=Math.min(1,Math.max(0,(t-e.lo)/(e.hi-e.lo||1)));return(Ar.heart+(1-Ar.heart)*o**1.5)*(Ar.under+(1.08-Ar.under)*i)}function pm(e,n,t,r){let o=0,i=1/0;for(let a=0;a<e.dome.length;a++){let s=e.dome[a],l=s[3]||1,c=n-s[0],u=t-s[1],f=r-s[2],d=(c*c+u*u+f*f)/(l*l);d<i&&(i=d,o=a)}return e.tints[o]}function Wt(e,n){if(!e||!n.length)return e;let t=dm(n),r=e.attributes.position,o=e.attributes.color;for(let a=0;a<r.count;a++){let s=hm(t,r.getX(a),r.getY(a),r.getZ(a));o.setXYZ(a,Math.min(1,o.getX(a)*s),Math.min(1,o.getY(a)*s),Math.min(1,o.getZ(a)*s*1.03))}if(t.tints)for(let a=0;a<r.count;a++){let[s,l,c]=pm(t,r.getX(a),r.getY(a),r.getZ(a));o.setXYZ(a,Math.min(1,o.getX(a)*s),Math.min(1,o.getY(a)*l),Math.min(1,o.getZ(a)*c))}let i=e.attributes.normal;if(i){let a=new te,s=new te;for(let l=0;l<r.count;l++)s.set(r.getX(l)-t.cx,r.getY(l)-t.cy,r.getZ(l)-t.cz).normalize(),a.set(i.getX(l),i.getY(l),i.getZ(l)).lerp(s,Ar.round).normalize(),i.setXYZ(l,a.x,a.y,a.z)}return e}function lo(e,n,t=128*gn){if(!e||e.userData.blossomCell!=null)return e;let r=e.attributes.uv,o=.5/t;for(let i=0;i<r.count;i++)r.setX(i,(n+o+r.getX(i)*(1-2*o))/Mc);return r.needsUpdate=!0,e.userData.blossomCell=n,e}var Ea={most:24,apart:1.25,from:.12,out:1.07,height:1.12,width:.62,sunk:.12,lean:.22,share:.8,pink:.14,lit:.55,low:.74};function HM(e,n){let t=Ea,r=[];for(let[l,c,u,f]of e){let d=Math.max(6,Math.round(f*f*3.2));for(let h=0;h<d;h++){let _=t.from+(1-t.from)*((h+n())/d),E=h*2.39996+n()*.8,p=Math.sqrt(Math.max(0,1-_*_)),m=[p*Math.cos(E),_,p*Math.sin(E)],v=[l+m[0]*f*t.out,c+m[1]*f*t.out,u+m[2]*f*t.out];e.some(([S,g,M,b])=>(S!==l||g!==c||M!==u)&&Math.hypot(v[0]-S,v[1]-g,v[2]-M)<b*1.04)||r.push({at:v,dir:m,pick:n()})}}r.sort((l,c)=>l.pick-c.pick);let o=[],i=Math.round(t.most*Math.min(4,Math.max(1,e.length/19)));for(let l of r){if(o.length>=i)break;o.every(c=>Math.hypot(c.at[0]-l.at[0],c.at[1]-l.at[1],c.at[2]-l.at[2])>=t.apart)&&o.push(l)}if(!o.length)return null;let a=new te(0,1,0),s=[];for(let{at:l,dir:c}of o){let u=.85+n()*.35,f=n()*Math.PI,d=new te(c[0],0,c[2]),h=d.lengthSq()>1e-6?new te().crossVectors(a,d.normalize()):new te(1,0,0),_=new qt().setFromAxisAngle(h.normalize(),t.lean*(1-c[1])),E=new te(c[0]*t.lit,1,c[2]*t.lit).normalize(),p=(.9+n()*.1)*(t.low+(1-t.low)*c[1]);for(let m of[0,Math.PI/2]){let v=new Ct(t.width*u,t.height*u);v.translate(0,t.height*u*.5-t.sunk,0),v.rotateY(f+m),v.applyQuaternion(_),v.translate(l[0],l[1],l[2]);let S=v.attributes.normal;for(let g=0;g<S.count;g++)S.setXYZ(g,E.x,E.y,E.z);v.setAttribute("color",new Ue(new Float32Array(S.count*3).fill(p),3)),s.push(v)}}return lo(ke(s),1)}function BM(e,n,t){return e.cards&&(e.cards=n(e.cards,t.near)),e.cardsHeart&&(e.cardsHeart=n(e.cardsHeart,t.near)),e.cardsClose&&(e.cardsClose=n(e.cardsClose,t.close)),e}function GM(e,n,t,r){if(!e||!n)return e;Ko(e,t),Ko(n,r),sa(e),qE(sa(n),r);let o=ke([e,n]);return o.userData.atlas=t,o.userData.cardCorners=e.attributes.position.count,o}var er={cards:5,size:.36,may:.9,pink:.12,haws:.55,autumn:.85,dull:.5};function kM(e,n,t){if(e===ft.chestnut){let r=Ne(n^13258014);return{color:mm(r),on:(t==="summer"||t==="spring")&&r()<Ea.share}}if(e===ft.hawthorn){let r=Ne(n^18997),o=new Ce;return t==="spring"?(r()<er.pink?o.setHSL(.94+r()*.03,.5,.82):o.setHSL(.14,.2+r()*.15,.93),{color:o,on:r()<er.may}):(o.setHSL((.985+r()*.03)%1,.62+r()*.12,(.36+r()*.07)*er.dull),{color:o,on:r()<(t==="autumn"?er.autumn:er.haws)})}return null}function mm(e,n=new Ce){return e()<Ea.pink?n.setHSL(.955+e()*.03,.5+e()*.15,.7+e()*.06):n.setHSL(.13+e()*.03,.3+e()*.2,.9+e()*.04)}function gm(e){let n=e.reduce((t,r)=>t+r[1],0)/e.length;return e.filter(t=>t[1]>=n-.05)}function zM(e,n){let t=[],r=e.spheres.slice(0,e.spheres.length-e.curtain);for(let[o,i,a,s]of r){let l=Math.atan2(a,o),c=7;for(let u=0;u<c;u++){let f=l+(u-(c-1)/2)*.24+(n()-.5)*.2,d=o+Math.cos(f)*s*(.5+n()*.28),h=a+Math.sin(f)*s*(.5+n()*.28),_=i+s*(.2+n()*.35),E=_-(.4+n()*.45),p=n()<.4?E*(.28+n()*.3):E,m=_-p;if(p<1.2)continue;let v=.95+n()*.5,S=new Ct(v,p,1,5),g=S.attributes.position,M=s*(.18+n()*.3);for(let A=0;A<g.count;A++){let y=g.getY(A)/p+.5;g.setX(A,g.getX(A)*(.82+.35*y)),g.setZ(A,Math.sin((1-y)*Math.PI*.55)*M)}S.translate(0,(_+m)/2,0),S.rotateY(-f+Math.PI/2),S.translate(d,0,h);let b=S.attributes.uv,w=Math.max(2,p/.9);for(let A=0;A<b.count;A++)b.setY(A,b.getY(A)*w);let x=S.attributes.normal;for(let A=0;A<g.count;A++){let y=new te(g.getX(A),.25,g.getZ(A)).normalize();x.setXYZ(A,y.x,y.y,y.z)}t.push(S)}}return t.length?ln(ke(t),t.length,n,{low:.4,high:7}):null}var Vt={cardShare:.25,cardGrow:1.9,birchGrow:1.8,pineEvery:3,pineGrow:1.5,sides:6,rings:3};function VM(e,n,t,r=ft[e],o=0){let i=vn[e],a=Nn[i.tex??"furrowed"]??0,s=e==="birch"||e==="beech"?tm:_a,l=(I,B,F,W=1.05,X=s)=>Et(K=>Pn(I,K),K=>Lr(I,K)*W,B,F,null,a,{under:X});if(n.snag){let I=n.trunk.branches.map(B=>Et(F=>Dr(n.trunk,B,F),F=>Ir(B,F)*1.2,1,4,null,a));return{trunk:ke([l(n.trunk,Vt.rings,Vt.sides,1.1,null),...I]),crown:null,cards:null}}let c=!!n.big,[u,f]=c?[2,3]:[Vt.rings,Vt.sides],d=n.trunk.branches.filter(I=>I.stem).map(I=>Et(B=>Dr(n.trunk,I,B),B=>Ir(I,B)*1.05,u,f,null,a,{under:s})),h=d.length?ke([l(n.trunk,u,f),...d]):l(n.trunk,u,f);if(wc(e)){let I=n.tiers.map(([F,,W,X,K])=>[X,W,K,F]),B={trunk:h,crown:br(ic(n.tiers,t,Vt.sides,!0),i.texture),cards:Pe?Wt(ao(n.tiers,t,{every:Vt.pineEvery,grow:Vt.pineGrow}),I):null};if(wt&&go.has(r)&&!Ac(n)){let F=fa(r,o),W=ai(n.tiers,r);B.crownHeart=br(ic(W,F,Vt.sides,!0),i.texture),B.cardsHeart=Wt(ao(W,F,{every:Vt.pineEvery/ca(r),grow:Vt.pineGrow}),I)}return B}let _=i.drawn??i,E=c?Math.round((_.cards??12)*Lp.cardShare):Math.max(3,Math.round((_.cards??12)*Vt.cardShare)),p=c?Lp.cardGrow:Vt.cardGrow,m=e==="willow"?n.curtain??0:0,v=n.spheres.slice(0,n.spheres.length-m),S=n.spheres.slice(n.spheres.length-m),g=jp(n,v),M=g.leafy,b=Pe&&g.heart.length?Wt(Qp(g.heart,Ne(24082+r*997+o*31)),v):null,w=(I,B,F=t)=>wr(I,B,_.size*p*(F===t?1:dc(r)),F,i.fill||0,I===M?g.drop:null),x=Pe?Jp(Wt(e==="birch"?cc(n.spheres,E+1,_.size*Vt.birchGrow,t):S.length?ke([w(M,E),w(S,Math.max(2,E>>1))]):w(M,E),v),b):null,A=e==="birch"&&Pe?null:br(ia(Pe?[...M,...S]:n.spheres,t,!0,Pe?0:1,Pe?la:null),Xt(e,o));if(!wt||!ar.has(r)||c)return{trunk:h,crown:A,cards:x};if(n.shell&&!n.tall)return{trunk:h,crown:A,cards:x,cardsHeart:x,crownHeart:A};let y=fa(r,o),P=pc(r,M),D=Math.max(2,Math.round(E*ca(r))),U=Wt(e==="birch"?cc(P,D+1,_.size*Vt.birchGrow*dc(r),y):S.length?ke([w(P,D,y),w(S,Math.max(2,E>>1),y)]):w(P,D,y),M),L=e==="birch"||sr[Ln(r)].core>=1?null:br(ia([...P,...S],y,!0,0,la),Xt(e,o));return{trunk:h,crown:A,cards:x,cardsHeart:U,crownHeart:L}}var Lp={cardShare:.45,cardGrow:1.45},sn=null;function Lc(){return sn??=im("low tree shapes",_m),sn}function _m(){return yc(vm())}function*vm(){let e=Ne(4004),n=Ne(4005),t=Ne(4006),r=po(),o=[];for(let[i,a]of nt.entries())o.push(r[a].map((s,l)=>VM(a,s,Rc(i,l,[e,n,t],64176),i,l))),yield;return o.forEach((i,a)=>i.forEach((s,l)=>[s.cards,s.cardsHeart].forEach(c=>Ko(c,Xt(nt[a],l))))),Pe&&r.bush.forEach((i,a)=>{i.big&&i.gorse?o[ft.bush][a].blossom=lo(wr(i.spheres.map(([s,l,c,u])=>[s,l,c,u*1.08]),na.cards,na.size*mc.size/.65,Ne(45327+a*31)),0):i.big&&i.flowering&&(o[ft.bush][a].blossom=lo(wr(gm(i.spheres).map(([s,l,c,u])=>[s,l,c,u*1.12]),na.cards,na.size,Ne(45327+a*31)),0))}),o}var na={cards:8,size:1.1},mc={cards:34,size:.3};function Dp(e,n,t){let r=[["far",n.trunk,e.matrix,new Ce(ht[vn[t].bark]),"bark"]];if(n.cards){n.crown&&r.push(["far",n.crown,e.matrix,e.color.clone().multiplyScalar(Tc(t)),"crown"]);let o=Xt(t,e.shape);r.push(["far",n.cards,e.matrix,jo(e.color,o),fo(o)])}else n.crown&&r.push(["far",n.crown,e.matrix,e.color,"crown"]);return n.blossom&&e.flowers!==!1&&r.push(["far",n.blossom,e.matrix,e.blossom,"blossom"]),r}var nr=!0;function R3(e){nr=!!e}function y3(){return nr}var[rr,gc,Ip,Up]=[Ni,pl,Rd,yd].map(e=>Lt?Ad(e):e),or=rr[lt];hn(2,"3D trees to 220 m",e=>or=e?rr.medium:rr.high,{of:"high"});var ha=()=>!Lt&&!!Pd[lt]&&or===rr[lt];function C3(){return ha()}var Dc=new Set;function P3(e){return e&&(Dc.add(e),e.visible=!Hu(),e)}hn(1.5,"no neighbour trees",e=>{Bu(e);for(let n of Dc)n.visible=!e},{of:"high"});var xm=!1,Ma=!1,Ic=()=>!wt||xm?0:At&&!Ma?gc.ultra:gc.high,WM=()=>Ic()?At&&!Ma?Ip.ultra:Ip.high:0,XM=()=>At&&!Ma?Up.ultra:Up.high,$M=()=>!Lt&&At&&!!Cd.ultra&&Ic()===gc.ultra;hn(2,"close-up trees to 45 m",e=>Ma=e,{of:"ultra"});hn(.75,"no close-up trees",e=>xm=e,{of:"high"});hn(2,"simpler far trees",e=>{or=e?rr.standard:rr.medium});hn(2.6,"3D trees only near the shot",e=>{or=e?rr.least:rr.standard});var Ta=.2;function Np(e,n="cards"){let t=fo(e)==="leaves"?[ze.cols,ze.rows]:[1,1];return zp({map:sc(e),vertexColors:!0,alphaToCoverage:!0,alphaTest:Ta},n,t)}function L3(e,{groundY:n=()=>0,seed:t=11,shadows:r=!0,forms:o=null,farOnly:i=!1,front:a=null,own:s=null,facing:l=null}={}){let c=new Us,u=Pe,f=i?null:va(),d=i?Lc():null,h=new qt,_=new qt,E=new te(0,1,0),p=new te,m=[],v=rp(e),S=e.map((M,b)=>{let w=o?.[b]??ff(M),[x,A]=M,y=Number.isInteger(w.shape)?w.shape%((i?d:f)[w.kind]?.length??jc):0;h.setFromAxisAngle(E,w.yaw??0),_.setFromAxisAngle(p.set(Math.cos(w.leanA??0),0,Math.sin(w.leanA??0)),w.lean??0);let P=new Zt().compose(new te(x,n(x,A)-.2,A),_.clone().multiply(h),new te(w.w*(w.sx??1),w.h,w.w*(w.sz??1))),D=nm(w.thick??1),U=w.seed??La([x,A]),L=oi(w.kind,w.shape),I=L&&nf(w.kind,w.shape),B=Tr(I?"gorse":L?"scrub":nt[w.kind]??"leaf",Ne(U^29095)),F=Ne(U^2317)();if((w.kind===ft.leaf||w.kind===ft.oak)&&F<rM.share&&(B=Tr("accent",Ne(U^11325015))),Rn&&oM.has(w.kind)){let Re=Ne(U^24229),_e=Re();_e<Rn.turn?B=Tr("autumn",Re):_e<Rn.turn+Rn.brown?B=Tr("dead",Re):Hl(B,"leaves")}let W=B.clone().offsetHSL(_M*(D-wp),u?0:.1,gM*(wp-D)),X=op(np(x,A),v[b]);W.offsetHSL(X.hue,X.sat,X.light);let K=kM(w.kind,U,Rn?.name??"summer"),Q=K?K.color:Tr("bush",Ne(U^11601232),new Ce,I?iM:L?aM:em),ve=!K||K.on,he=i?null:f[w.kind]?.[y],He=he?[he.crown,he.cards,he.cardsHeart,Pe?he.strands:null,w.kind===ft.chestnut||w.kind===ft.hawthorn?null:he.blossom,he.crown?null:he.trunk]:[],We=he?He.map(Re=>bc(Re)):[{r:.65,y:.9}],$e=!!he&&!(wt&&Ur.has(w.kind)),q={r:Math.max(0,...We.map(Re=>Re.r)),y:Math.max(0,...We.map(Re=>Re.y)),...$e?{hull:He.flatMap(Re=>Re?[...rm(Re)]:[])}:{}},ee=uf(w,q),Ee=n(x,A)-.2;return m.push({x,z:A,kind:nt[w.kind],width:w.w??1,seed:U}),{kind:w.kind,shape:y,matrix:P,color:W,thick:D,blossom:Q,flowers:ve,seed:U,open:w.open??null,crown:{x,z:A,r:ee.r,top:Ee+ee.top},height:ee.top}});if(!i&&wt&&wn.on[lt]&&nr){let M=Dd(Float32Array.from(S.flatMap(b=>[b.crown.x,b.crown.z,b.height,b.crown.r])),{facing:l});S.forEach((b,w)=>b.buried=M[w]===1)}c.userData.crowns=S.map(M=>M.crown),c.userData.kinds={};for(let M of S)c.userData.kinds[nt[M.kind]]=(c.userData.kinds[nt[M.kind]]??0)+1;let g={leafMat:pM(new Tn({color:u?10135696:14476752,vertexColors:!0,...u?{side:$t}:{}}),u),cardMats:{leaves:Np("leaf"),willow:Np("willow","strands"),blossom:zp({map:Zp(),vertexColors:!0,alphaToCoverage:!0,alphaTest:Ta})}};for(let M of Object.values(g.cardMats))M.userData.seeThrough="leaves";return u&&(g.leafMat.userData.seeThrough="leaves"),i||nr?KM(c,S,f,g,r&&!i,i,a,s):rT(c,S,f,g,r),Pe&&!i&&(c.userData.feet=sp(m,n)),c}function Sm(e,n,t){let r=[["trunk",n.trunk,e.matrix,new Ce(ht[vn[t].bark]),"bark"]];if(n.cards){t!=="birch"&&!wc(t)&&r.push(["crown",n.crown,e.matrix,e.color.clone().multiplyScalar(Tc(t)),"crown"]);let o=Xt(t,e.shape);r.push(["cards",n.cards,e.matrix,jo(e.color,o),fo(o)]),Pe&&n.strands&&r.push(["strands",n.strands,e.matrix,e.color.clone().lerp(new Ce(1,1,.9),.4),"willow"]),n.blossom&&e.flowers!==!1&&r.push(["blossom",n.blossom,e.matrix,e.blossom,"blossom"])}else n.crown&&r.push(["crown",n.crown,e.matrix,e.color,"crown"]);return r}function KM(e,n,t,r,o,i=!1,a=null,s=null){let l=Lc(),c=new Map,u=n.map(h=>ym(h,t,l,i)),f=[...new Set(n.map(h=>h.kind))],d=h=>h==="bark"?tT():h==="crown"?r.leafMat:r.cardMats[h];for(let h of u)for(let _ of i?h.far:Nc(h)){let E=c.get(_.key);E||c.set(_.key,E={key:_.key,material:d(_.key),geometries:new Map,parts:[]}),E.geometries.has(_.geometry)||E.geometries.set(_.geometry,-1),E.parts.push(_)}for(let h of c.values()){let _=ZM(f).get(h.key),E=!!_&&[...h.geometries.keys()].every(v=>_.ids.has(v)),p=E?new ga(h.parts.length,_,h.material):Em(h);if(E)for(let v of h.geometries.keys())h.geometries.set(v,_.ids.get(v));p.userData.role=(h.parts.find(v=>v.role!=="far")??h.parts[0]).role;let m=[];for(let v of h.parts){let S=p.addInstance(h.geometries.get(v.geometry));p.setMatrixAt(S,v.matrix),p.setColorAt(S,v.color),p.setVisibleAt(S,i||ml(v.role,{boughs:!1},v)),v.mesh=p,v.id=S;let g=v.geometry.userData.leafEnds;g&&Uc(h.key)&&m.push({id:S,x:v.matrix.elements[12],y:v.matrix.elements[13],z:v.matrix.elements[14],ends:g})}gh(p,m),p.sortObjects=h.key==="crown"&&!Pe,p.castShadow=o&&h.key!=="blossom",h.key==="leaves"&&(p.customDepthMaterial=ZE()),h.key==="blossom"&&(p.userData.blossom=!0),h.key==="bark"&&(p.userData.trunk=!0),e.add(p)}i||(e.userData.detail=new xc(e,n,u,a,s))}var Uc=e=>wt&&e!=null&&e!=="bark"&&e!=="crown"&&e!=="willow"&&e!=="blossom";function Em(e){let n=0,t=0;if(Uc(e.key))for(let o of e.geometries.keys())Ll(o);if(e.key==="leaves")for(let o of e.geometries.keys())sa(o);for(let o of e.geometries.keys())n+=o.attributes.position.count,t+=o.index?o.index.count:0;let r=new Mi(e.parts.length,n,Math.max(1,t),e.material);for(let o of e.geometries.keys())e.geometries.set(o,r.addGeometry(o));return r}var Cn=null,qo=new Set,Fp=new Set,Mm=new Set,Tm=!1,Bn=new Set,bm=nt.map((e,n)=>n);function D3(e){Tm=!0;for(let t of e)Mm.add(t);if(!Cn||!nr)return!1;let n=_c(e);return Zo.clear(),ma(),n}var Zo=new Map,wm={stored:0,made:0};async function I3(e){let n=e.filter(o=>Bn.has(o)&&!Zo.has(o));if(!n.length)return 0;let t=await Ql(lt,Nr(["tree shapes",co()]),"shapes").catch(()=>null);if(!t)return 0;let r=co();return YM(t.kept.get(t.partKey("tree shapes",r)),t.kept.get(t.partKey("low tree shapes",r)),n)}function YM(e,n,t){if(!Array.isArray(e))return 0;let r=i=>Array.isArray(i)?i.map(a=>Object.fromEntries(Object.entries(a).map(([s,l])=>[s,l?{...l,geometry:qM(l.geometry)}:null]))):null,o=0;for(let i of t)!Bn.has(i)||!Array.isArray(e[i])||(Zo.set(i,{near:r(e[i]),low:r(n?.[i])}),o++);return o}var qM=e=>({...e,attributes:e.attributes.map(([n,t,...r])=>[n,t.slice(),...r]),index:e.index?e.index.slice():null});function U3(){let e=0;for(let{store:n}of Cn?.values()??[]){let t=n.geometry;for(let r of Object.values(t.attributes))e+=r.array.byteLength;t.index&&(e+=t.index.array.byteLength)}return e}function ZM(e=bm){return Cn?e.some(n=>!qo.has(n))&&(_c(e),ma()):(Cn=new Map,_c([...Mm,...e]),ma()),Cn}function _c(e){let n=[...new Set(e)].filter(r=>nt[r]!=null&&!qo.has(r));if(!n.length)return!1;Am(n);let t=wt?[...new Set(n.filter(r=>Ur.has(r)).map(Ln))].filter(r=>!Fp.has(r)):[];for(let[r,o]of jM(n,t)){let i=Cn.get(r),a=[...o].filter(s=>!i?.ids.has(s));if(a.length)try{if(i)QM(i,a,r);else{let s={key:r,geometries:new Map(a.map(l=>[l,-1])),parts:[null]};Cn.set(r,{store:Em(s),ids:s.geometries})}}catch(s){console.warn(`Trees: the ${r} shapes kept in each batch (${s.message})`)}}for(let r of n)qo.add(r);for(let r of t)Fp.add(r);return!0}function jM(e,n){let t=va(),r=Lc(),o=new Map,i=(a,s)=>{o.has(a)||o.set(a,new Set),o.get(a).add(s)};for(let a of e)t[a].forEach((s,l)=>{for(let c of[!1,!0]){let u={kind:a,shape:l,matrix:new Zt,color:new Ce,thick:1,blossom:new Ce,seed:1,buried:c};for(let f of Nc(ym(u,t,r,!1)))i(f.key,f.geometry)}});for(let a of n)for(let s of[hc(a),da(a,"mid"),da(a,"far")]){if(s.bark)for(let l of s.bark)i("bark",l);for(let[l,c]of Object.entries(s.leaves))for(let u of c)i(fo(l),u)}return o}function QM(e,n,t=null){let r=e.store,o=0,i=0;if(Uc(t))for(let a of n)Ll(a);if(t==="leaves")for(let a of n)sa(a);for(let a of n)o+=a.attributes.position.count,i+=a.index?a.index.count:0;r.setGeometrySize(r._maxVertexCount+o,r._maxIndexCount+i);for(let a of n)e.ids.set(a,r.addGeometry(a))}var pa=(e,n)=>e.forEach((t,r)=>{for(let[o,i]of Object.entries(t)){let a=n[r]?.[o];if(!(!i||!a)){for(let[s,l]of Object.entries(a.attributes))i.setAttribute(s,l);a.index&&i.setIndex(a.index),i.userData.gone=!1,i.userData.idle=!1}}});function Am(e){let n=e.filter(r=>Bn.has(r));if(!n.length)return;for(let r of n){let o=Zo.get(r);Zo.delete(r),!(!o?.near||sn&&!o.low)&&(pa(_n[r],o.near.map(fc)),sn&&pa(sn[r],o.low.map(fc)),Bn.delete(r),wm.stored++)}let t=n.filter(r=>Bn.has(r));t.length&&JM(t)}function JM(e){let n=am(),t=_m();for(let r of e)pa(_n[r],n[r]),sn&&pa(sn[r],t[r]),Bn.delete(r),wm.made++}var Rm=!1;function N3(){Rm=!0,ma()}function ma(){if(!Rm||!Cn||!nr||!_n)return;for(let n of _n)for(let t of n)for(let r of[t.crown,t.cards,t.cardsHeart,t.strands,t.blossom,t.trunk])r&&(bc(r),wt||rm(r));let e=n=>{for(let[t,r]of Object.entries(n.attributes))n.setAttribute(t,new Ue(new r.array.constructor(0),r.itemSize,r.normalized));n.index&&n.setIndex(new Ue(new n.index.array.constructor(0),1))};for(let{ids:n}of Cn.values())for(let t of n.keys())t.userData.onShelf||(t.userData.onShelf=!0,e(t));for(let n of qo)for(let t of[..._n[n],...sn?.[n]??[]])for(let r of Object.values(t))!r||r.userData.onShelf||r.userData.idle||(r.userData.idle=!0,e(r));if(Tm){for(let n of bm)if(!(qo.has(n)||Bn.has(n))){for(let t of[..._n[n],...sn?.[n]??[]])for(let r of Object.values(t))!r||r.userData.onShelf||r.userData.gone||r.userData.idle||(r.userData.gone=!0,e(r));Bn.add(n)}}}function F3(){Am([...Bn]);for(let{store:e,ids:n}of Cn?.values()??[]){let t=e.geometry;for(let[r,o]of n){if(!r.userData.onShelf)continue;let i=e.getGeometryRangeAt(o);for(let[a,s]of Object.entries(t.attributes))r.setAttribute(a,new Ue(s.array.slice(i.vertexStart*s.itemSize,(i.vertexStart+i.vertexCount)*s.itemSize),s.itemSize,s.normalized));t.index&&r.setIndex(new Ue(t.index.array.slice(i.indexStart,i.indexStart+i.indexCount).map(a=>a-i.vertexStart),1)),r.userData.onShelf=!1}}}var eT=["geometry","_geometryInfo","_geometryCount","_nextVertexStart","_nextIndexStart"],ga=class extends Mi{constructor(n,t,r){let o=t.store;super(n,o._maxVertexCount,o._maxIndexCount,r),this.shelf=t,this._geometryInitialized=!0}dispose(){this.shelf=null,this._own.geometry=new St,super.dispose()}};for(let e of eT)Object.defineProperty(ga.prototype,e,{get(){return this.shelf?this.shelf.store[e]:this._own?.[e]},set(n){this._own||Object.defineProperty(this,"_own",{value:{},writable:!0}),this.shelf||(this._own[e]=n)}});function ym(e,n,t,r){let o=nt[e.kind],i=r?null:n[e.kind][e.shape],a=t[e.kind][e.shape],s=wt&&e.seed!=null&&Ur.has(e.kind),l=i?Sm(e,i,o).map(([v,S,g,M,b])=>({role:v,geometry:S,matrix:g,color:M,key:b})):[],c=l.find(v=>v.role==="cards"),u=l.find(v=>v.role==="trunk"),f=l.find(v=>v.role==="crown"),d=s&&!!e.buried&&!!i;if(d){f&&Object.assign(f,{worn:!0,geometry:i.core??f.geometry}),c&&i.cardsHeart&&Object.assign(c,{worn:!0,geometry:i.cardsHeart});for(let v of l)v.role==="strands"&&(v.worn=!0);for(let[v,S,g,M,b]of Dp(e,a,o).slice(1))l.push({role:v==="far"?b==="crown"?"crown":"cards":v,geometry:S,matrix:g,color:M,key:b,plain:!0})}else s?(f&&i.core&&(f.geometry=i.core),c&&i.cardsHeart&&(c.geometry=i.cardsHeart)):f&&i?.core&&(f.nearOnly=!0);let h=Xt(o,e.shape),_=s?um(e,o,{color:u?.color??new Ce(ht[vn[o].bark]),key:"bark"},{color:c?.color??jo(e.color,h),key:fo(h)},!r&&!!i.limbs&&(c?!!i.cardsClose:!0)):null;i&&l.push(...(_?.near??[]).map(v=>d?{...v,worn:!0}:v));let E=!r&&i.limbs&&i.trunkNear&&u,p=!r&&i.limbs?[{...u,role:"limbs",geometry:i.limbs},...i.cardsClose&&c?[{...c,role:"cardsClose",geometry:i.cardsClose}]:[],...!s&&f&&i.core?[{...f,role:"core",geometry:i.core,nearOnly:!1}]:[],..._?.close??[]]:null;E&&Object.assign(u,{geometry:i.trunkNear,nearOnly:!0});let m=Dp(e,s&&!d?{...a,crown:a.crownHeart??a.crown,cards:a.cardsHeart??a.cards}:a,o).map(([v,S,g,M,b])=>({role:v,geometry:S,matrix:g,color:M,key:b}));return a.cards&&!d&&!oi(e.kind,e.shape)&&m.push(..._?.far??[]),{near:l,close:p,far:m}}function Nc(e){return e.close?[...e.near,...e.close,...e.far]:[...e.near,...e.far]}function tT(){return Cm(new Tn({color:16777215,vertexColors:!0}))}function Cm(e){e.userData.seeThrough="trunk";let n=Yn(hM(e),"trunk");return Pe?on(n,"bark",{tBark:Oo().tBark}):n}var Op={leaf:"#87b261",pine:"#7dba6f",oak:"#87b261",birch:"#a4c878",poplar:"#7eaa58",bush:"#8fb868",willowleaf:"#9cb86a",willow:"#9cb86a",plane:"#87b261",chestnut:"#87b261",chestnutwhorl:"#87b261",holly:"#87b261",hawthorn:"#87b261",beech:"#87b261",spruce:"#7dba6f",scots:"#7dba6f",cedar:"#7dba6f"};var nT=new Ce(1,1,.95),ra={h:0,s:0,l:0};function jo(e,n="leaf",t=new Ce){let r=new Ce(Op[n]??Op.leaf);e.clone().lerp(nT,.45).multiply(r).getHSL(ra);let{s:i,l:a}=ra;return e.getHSL(ra),t.setHSL(ra.h,i,a),t.setRGB(t.r/r.r,t.g/r.g,t.b/r.b)}function O3(){let e=va(),n=Ne(684453),t=Ne(684454),r=Ne(684455),o=new Ce(Pe?10135696:14476752),i=new Zt;return nt.map((a,s)=>e[s].map((l,c)=>{let u=Rc(s,c,[n,t,r],684464),f=Tr(a,u),d=Pe?f:f.clone().offsetHSL(0,.1,0),h=Tr("bush",u,new Ce,em);s===ft.chestnut&&mm(Ne(13258014+c*31+7),h);let _=[{role:"trunk",geometry:l.trunk,matrix:i,color:new Ce(ht[vn[a].bark]),map:null}],E=wt&&Ur.has(s),p=Xt(a,c),m=E?um({kind:s,shape:c,matrix:i,seed:La([s,c,176])},a,{color:_[0].color,key:"bark"},{color:jo(d,p),key:fo(p)},!1).near:[];return _.push(...m.filter(v=>v.role==="trunk").map(v=>({role:"trunk",geometry:v.geometry,matrix:v.matrix,color:v.color,map:null}))),l.cards?(a!=="birch"&&_.push({role:"crown",geometry:E&&l.core||l.crown,matrix:i,color:d.clone().multiplyScalar(Tc(a)).multiply(o),map:null}),_.push({role:"cards",geometry:E&&l.cardsHeart||l.cards,matrix:i,color:jo(d,p),map:sc(p)}),_.push(...m.filter(v=>v.role==="cards").map(v=>({role:"cards",geometry:v.geometry,matrix:v.matrix,color:v.color,map:sc(p)}))),l.strands&&_.push({role:"strands",geometry:l.strands,matrix:i,color:d.clone().lerp(new Ce(1,1,.9),.4),map:Kp("willow")}),l.blossom&&s!==ft.hawthorn&&_.push({role:"blossom",geometry:l.blossom,matrix:i,color:h,map:Zp()})):l.crown&&_.push({role:"crown",geometry:l.crown,matrix:i,color:d.clone().multiply(o),map:null}),_}))}function rT(e,n,t,r,o){let i=new Map,a=l=>{let c=vn[l].bark;return i.has(c)||i.set(c,Cm(new Tn({color:ht[c],vertexColors:!0}))),i.get(c)},s={crown:r.leafMat,...r.cardMats};for(let l=0;l<nt.length;l++){let c=nt[l];for(let u=0;u<t[l].length;u++)for(let f of[!0,!1]){let d=n.filter(E=>E.kind===l&&E.shape===u&&E.flowers!==!1===f);if(!d.length)continue;let h=t[l][u],_=d.map(E=>Sm(E,h,c));_[0].forEach(([E,p,,,m],v)=>{let S=new Fs(p,E==="trunk"?a(c):s[m],d.length);S.userData.role=E,S.userData.kind=c,_.forEach((g,M)=>{let[,,b,w]=g[v];S.setMatrixAt(M,b),E!=="trunk"&&S.setColorAt(M,w)}),E==="trunk"&&(S.userData.trunk=!0),E==="blossom"&&(S.userData.blossom=!0),S.castShadow=o&&E!=="blossom",e.add(S)})}}}var Fc=new Set;function H3(e){Dc.delete(e);let n=e.userData?.detail;n&&Fc.delete(n)}var vc=(e,n=null)=>({flags:e,front:n,camera:(No.camera[lt]??No.camera.standard)*(Lt?.6:1),close:No.close}),xc=class{constructor(n,t,r,o=null,i=null){this.group=n,this.front=o,this.own=i,this.shrubs=Uint8Array.from(t,a=>oi(a.kind,a.shape)?1:0),this.hasShrubs=this.shrubs.some(a=>a),this.placed=t,this.trees=r,this.centres=new Float32Array(t.length*2),t.forEach((a,s)=>{this.centres[s*2]=a.crown.x,this.centres[s*2+1]=a.crown.z}),this.far=new Uint8Array(t.length),this.close=new Uint8Array(t.length),this.hasClose=r.some(a=>a.close),this.buried=Uint8Array.from(t,a=>a.buried?1:0),this.boughs=new Uint8Array(t.length),this.hasBuried=this.buried.some(a=>a),this.plan=null,this.decided=!1,Fc.add(this)}decide(n,t,r=!0,o=n,i=null){let a=this.own&&$M()?this.own:null,s={distance:ha()?1/0:or,never:a},l=new Set(gl(this.centres,_l(n,t),this.far,this.hasShrubs?{...s,shrubs:vc(this.shrubs,this.front)}:s));if(this.hasClose&&r)for(let c of Ld(this.centres,o,this.close,{distance:Ic(),front:this.front,frontDistance:WM(),max:XM(),always:a,ahead:i?{dir:i}:null}))l.add(c);if(this.hasBuried&&r)for(let c of Id(this.centres,_l(n,t),this.buried,this.boughs))l.add(c);return this.show(l)}decideShrubs(n){return this.show(new Set(gl(this.centres,[[n]],this.far,{distance:ha()?1/0:or,shrubs:vc(this.shrubs,this.front),only:"shrubs"})))}show(n){let t=new Set;for(let r of n){let o=this.trees[r],i={far:this.far[r]===1,close:!!o.close&&this.close[r]===1,boughs:this.boughs[r]===1};for(let a of Nc(o))a.mesh.setVisibleAt(a.id,ml(a.role,i,a)),t.add(a.mesh)}for(let r of t)r.userData.shadowVersion=(r.userData.shadowVersion??0)+1;return this.decided=!0,n.size}};function B3(e,n,{cut:t=!1,plan:r=null,stand:o=null}={}){mh(n);let i=0,a=[n.position.x,n.position.z],s=n.quaternion,l=s?[-2*(s.x*s.z+s.w*s.y),-(1-2*(s.x*s.x+s.y*s.y))]:null,c=l&&Math.hypot(l[0],l[1])>.5?l:null;for(let u of Fc){let f=u.group;for(;f.parent;)f=f.parent;if(!f.isScene||f!==e)continue;let d=r!==u.plan;u.plan=r;let h=Od(u.centres,u.far,a[0],a[1],{distance:or,skip:u.hasShrubs?u.shrubs:null});Hd({cut:t||!u.decided,newPlan:d,tooClose:h})?i+=u.decide(a,r,t||!u.decided||d,o??a,c):u.hasShrubs&&Fd(u.centres,u.far,a[0],a[1],vc(u.shrubs,u.front),ha()?1/0:or)&&(i+=u.decideShrubs(a))}return i}var ba={factor:1.5,maxPixels:3840*2160,least:1.1},Oc={full:4,light:2,superAt:1.4};function W3({supersample:e=1,taa:n=!1}={}){return n&&e>=Oc.superAt?Oc.light:Oc.full}function oT({width:e,height:n,ratio:t=1}={}){let r=Number(e),o=Number(n),i=Number.isFinite(t)&&t>0?t:1;if(!(r>0&&o>0))return 1;let a=r*o*i*i,s=Math.sqrt(ba.maxPixels/a),l=Math.min(ba.factor,s);return l>=ba.least?Math.floor(l*100)/100:1}function X3({width:e,height:n,ratio:t=1,rec:r=null}={}){let o=oT({width:e,height:n,ratio:t}),i=Number.isFinite(t)&&t>0?t:1,a=Number(e)*i,s=Number(n)*i;if(!(r?.width>0&&r?.height>0)||!(a>0&&s>0))return 1;let l=Math.min(r.width/a,r.height/s),c=Math.min(o,l);return c>=ba.least?Math.floor(c*100)/100:1}var iT={factor:1,hold:.3};function $3(e,{moving:n=!1,recording:t=!1,dt:r=0}={}){return t?(e.eased=!1,e.left=0):n?(e.eased=!0,e.left=iT.hold):e.eased&&(e.left-=Number.isFinite(r)?r:0,e.left<=0&&(e.eased=!1)),e.eased}function K3(e,n=1,t=1){let r=Number.isFinite(e)&&e>0?e:1,o=Number.isFinite(n)&&n>0?Math.min(n,1):1,i=Number.isFinite(t)&&t>=1?t:1;return Math.round(r*o*i*1e3)/1e3}var Hc={most:2,join:.3,scale:.5,keep:{move:3,turn:.06}};function Y3(e,n,t=Hc.keep){return e<t.move&&n<t.turn}function q3(e,{most:n=Hc.most,join:t=Hc.join}={}){let r=[],o=e.map((i,a)=>({...i,i:a})).filter(i=>Number.isFinite(i.level)).sort((i,a)=>(i.near??1/0)-(a.near??1/0));for(let i of o){let a=r.find(s=>Math.abs(s.level-i.level)<=t);a?a.members.push(i.i):r.length<n&&r.push({level:i.level,members:[i.i]})}return r}var Jo={near:.45,nearSoft:.3,far:6,reach:160,farSoft:2,amount:.55};function Z3(e){if(!(e>0))return null;let n=Math.max(e*Jo.far,Jo.reach);return{near:[e*Jo.near,e*Jo.nearSoft],far:[n,n*Jo.farSoft]}}var aT={strength:.08,decay:.95,samples:40,reach:.35,fade:.6,floor:1.2,cap:6};function j3({x:e,y:n,ahead:t}){if(!t||!Number.isFinite(e)||!Number.isFinite(n))return 0;let r=Math.max(Math.abs(e),Math.abs(n))-1;if(r<=0)return 1;let o=Math.min(1,r/aT.fade);return 1-o*o*(3-2*o)}var sT={frames:8,blend:.9};function Pm(e,n){let t=1,r=0;for(let o=e+1;o>0;o=Math.floor(o/n))t/=n,r+=t*(o%n);return r}function Q3(e,{still:n=!1,upscale:t=!1}={}){if(n&&!t)return[0,0];let r=t?Lm.frames:sT.frames,o=(e%r+r)%r;return[Pm(o,2)-.5,Pm(o,3)-.5]}var Lm={share:.67,frames:16,sharp:2.2,least:.04,most:.3};function J3(e,n,t=!0){let r=t?Lm.share:1;return[Math.max(1,Math.round(e*r)),Math.max(1,Math.round(n*r))]}var Rr={most:4,life:5,speed:.8,rings:3,gap:.55};function eC(e,n){let t=e.filter(o=>n.time-o.time<Rr.life),r=Math.min(1,Math.max(0,Number(n.size)||0));return[...t,{...n,size:r}].slice(-Rr.most)}function tC(e){let n=Number.isFinite(e)?e:0;return Math.min(1,.3+n/40)}var wa=6200,ti=[0,-300],lT=.25,Dm=40,aC={high:{clouds:24,puffs:8},standard:{clouds:12,puffs:5}},ei={billow:.28,soft:.62,shrink:.3,round:.55},Bc=new Set;function cT(e,n,t=1){let r=Uu(t*104729+3),o=[],i=[];for(let a=0;a<e;a++){let l=r()<.6?-Math.PI/2+(r()-.5)*2.2:a/e*Math.PI*2+r()*.3,c=2400+r()*2900,u=a%3===2,f=u?1150+r()*350:560+r()*320,d=u?260+r()*260:380+r()*420;o.push({x:Math.cos(l)*c+ti[0],y:f,z:Math.sin(l)*c+ti[1],rank:(a+r()*.8)/e,width:d});for(let h=0;h<n;h++){let _=n===1?0:(h/(n-1)-.5)*2*(.75+r()*.2),E=1-_*_,p=h%2===0,m=d*(.17+.13*E+r()*.06)*(p?.95:.8),v=p?m*.35:m*(.55+E*.7)*(u?.6:1);i.push({cloud:a,x:_*d*.5,y:v,z:(r()-.5)*d*.35,r:m,shade:Math.min(1,v/(d*.42))})}}return{clouds:o,puffs:i}}var Im=e=>Math.min(1,1.7*Math.max(0,Number.isFinite(e)?e:0)),fT=`
  attribute vec3 aCloud;
  attribute vec4 aPuff;
  attribute vec2 aLook;
  uniform vec2 uDrift;
  uniform vec2 uMiddle;
  uniform float uWrap;
  uniform float uShowing;
  uniform float uSize;
  uniform float uReach;
  uniform vec3 uSun;
  varying vec2 vUv;
  varying float vShade;
  varying float vAlpha;
  varying vec2 vSun;
  varying vec2 vSeed;

  void main() {
    // (Each puff's billows its own: from where it sits in its cloud.)
    vSeed = aPuff.xz * 0.031 + aCloud.xz * 0.0007;
    // The cloud's place, drifted and wrapped round the middle of the scene.
    vec2 c = aCloud.xz + uDrift - uMiddle;
    c = mod(c + uWrap, 2.0 * uWrap) - uWrap + uMiddle;
    vec3 centre = vec3(c.x, aCloud.y, c.y);
    vec3 p = centre + aPuff.xyz * uSize;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    mv.xy += position.xy * aPuff.w * 2.0 * uSize;
    gl_Position = projectionMatrix * mv;
    vUv = position.xy;
    // Lit: tops brighter than bases, and the side towards the sun.
    vShade = aLook.x + 0.25 * dot(normalize(aPuff.xyz + vec3(0.0, 1.0, 0.0)), uSun);
    vec3 sunView = (viewMatrix * vec4(uSun, 0.0)).xyz;
    vSun = normalize(sunView.xy + 1e-4);
    // Faded out far away (before the wrap), and in or out with the cover.
    float d = length(centre.xz - cameraPosition.xz);
    float far = 1.0 - smoothstep(0.72 * uWrap * uReach, 0.95 * uWrap * uReach, d);
    float shown = clamp((uShowing - aLook.y) * 10.0, 0.0, 1.0);
    vAlpha = far * shown;
  }
`,uT=`
  uniform vec3 uTop;
  uniform vec3 uBase;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vShade;
  varying float vAlpha;
  varying vec2 vSun;
  varying vec2 vSeed;

  // (The ground's noise: look/glsl/ground.js gHash, gNoise.)
  float cHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float cNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), u.x), mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main() {
    vec2 q = vUv * 2.0;
    float r = length(q);
    if (r > 1.0 || vAlpha <= 0.0) discard;
    // Its edge broken into small billows (CLOUD_LOOK.billow), not a drawn
    // circle: on a phone's picture each puff read as a hard white ball.
    float edge = ${(1-ei.billow).toFixed(2)} + ${ei.billow.toFixed(2)} * (0.65 * cNoise(q * 2.6 + vSeed * 40.0) + 0.35 * cNoise(q * 6.1 + vSeed * 73.0));
    float body = 1.0 - r / edge;
    // Thinning out to its edge over CLOUD_LOOK.soft of the way in; and as
    // it fades (out far off, or in and out with the day's cover) thinner as
    // a whole and shrunk a little from its edge (CLOUD_LOOK.shrink). With
    // hard-rimmed puffs a cloud half faded was a ghost of rings, each puff's
    // outline over the next; shrunk away alone, it broke into separate
    // little balls.
    float gone = (1.0 - vAlpha) * ${ei.shrink.toFixed(2)};
    float a = smoothstep(gone, gone + ${ei.soft.toFixed(2)}, body) * vAlpha * uOpacity;
    if (a <= 0.003) discard;
    // Lit on the side towards the sun and on top, over the cloud's own
    // shading from base to top - each puff's own roundness held back
    // (CLOUD_LOOK.round), so a cloud is lit as one, not as a heap of balls.
    vec3 n = vec3(q, sqrt(max(0.0, 1.0 - r * r)));
    float towards = dot(n, normalize(vec3(vSun * 0.7, 0.6))) * 0.5 + 0.5;
    float lit = clamp(vShade * 0.55 + (n.y * 0.25 + towards * 0.45 - 0.35) * ${ei.round.toFixed(2)} + 0.3, 0.0, 1.0);
    gl_FragColor = vec4(mix(uBase, uTop, lit), a);
    #include <colorspace_fragment>
  }
`;function sC({clouds:e=24,puffs:n=8,sun:t=new te(0,1,0),seed:r=1}={}){let o=new Ct(1,1),i=new Ws;i.index=o.index,i.setAttribute("position",o.getAttribute("position"));let a=e*n,s=new Vr(new Float32Array(a*3),3),l=new Vr(new Float32Array(a*4),4),c=new Vr(new Float32Array(a*2),2);for(let d of[s,l,c])d.setUsage(Ps);i.setAttribute("aCloud",s),i.setAttribute("aPuff",l),i.setAttribute("aLook",c),i.instanceCount=a;let u=new tn({name:"Clouds",vertexShader:fT,fragmentShader:uT,uniforms:{uDrift:{value:new Qe},uMiddle:{value:new Qe(...ti)},uWrap:{value:wa},uShowing:{value:Im(.35)},uSize:{value:1},uReach:{value:1},uSun:{value:t.clone().normalize()},uTop:{value:new Ce(ht.cloud)},uBase:{value:new Ce(ht.cloudShade)},uOpacity:{value:.95}},transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});on(u,"clouds",{uniforms:u.uniforms});let f=new yt(i,u);return f.name="clouds",f.frustumCulled=!1,f.userData.clouds={count:e,perCloud:n,sortedAt:-1/0,at:new te(1/0,0,0),sorts:0},dT(f,r),f.onBeforeRender=(d,h,_)=>hT(f,_),Bc.add(f),f}function dT(e,n=1){let t=e.userData.clouds;t.layout=cT(t.count,t.perCloud,n),t.seed=n,t.sortedAt=-1/0}function lC(e,n){let t=e.material.uniforms;t.uShowing.value=Im(n.cover),t.uSize.value=1+.55*Math.max(0,n.cover-.35),t.uOpacity.value=.9+.08*n.cover,t.uBase.value.set(ht.cloudShade).lerp(new Ce(ht.cloudSlate),n.grey*.8)}function hT(e,n){let t=e.userData.clouds,r=performance.now()/1e3,o=n.getWorldPosition(pT);if(r-t.sortedAt<lT&&o.distanceToSquared(t.at)<Dm*Dm)return;t.sortedAt=r,t.at.copy(o),t.sorts++;let i=e.material.uniforms,a=i.uSize.value,[s,l]=[i.uDrift.value.x,i.uDrift.value.y],c=wa,u=(S,g)=>((S-g+c)%(2*c)+2*c)%(2*c)-c+g,{clouds:f,puffs:d}=t.layout,h=f.map(S=>[u(S.x+s,ti[0]),S.y,u(S.z+l,ti[1])]),_=d.map((S,g)=>{let M=h[S.cloud],b=M[0]+S.x*a-o.x,w=M[1]+S.y*a-o.y,x=M[2]+S.z*a-o.z;return[b*b+w*w+x*x,g]});_.sort((S,g)=>g[0]-S[0]);let E=e.geometry,p=E.getAttribute("aCloud").array,m=E.getAttribute("aPuff").array,v=E.getAttribute("aLook").array;_.forEach(([,S],g)=>{let M=d[S],b=f[M.cloud];p.set([b.x,b.y,b.z],g*3),m.set([M.x,M.y,M.z,M.r],g*4),v.set([M.shade,b.rank],g*2)});for(let S of["aCloud","aPuff","aLook"])E.getAttribute(S).needsUpdate=!0}var pT=new te,cC=e=>1/(1+.6*Math.max(0,e-1));function fC(e,[n,t]){for(let r of Bc){if(!r.parent){Bc.delete(r);continue}let o=r.material.uniforms.uDrift.value;o.x=(o.x+n*e)%(2*wa),o.y=(o.y+t*e)%(2*wa)}}var Um={base:700,top:1350,steps:32,light:3,reach:9e3,fade:.45,noise:32,cells:4,big:700,small:190};function dC(e){let n=Math.min(1,Math.max(0,Number.isFinite(e)?e:.35));return n<.35?.97-(.97-.625)*(n/.35):Math.max(.25,.8-.5*n)}function hC(e=Um.noise,n=Um.cells,t=7){let r=t,o=()=>(r=r*16807%2147483647)/2147483647,i=f=>{let d=Float32Array.from({length:f*f*f},o);return(_,E,p)=>d[(p%f+f)%f*f*f+(E%f+f)%f*f+(_%f+f)%f]},a=i(n),s=i(n*2),l=f=>f*f*(3-2*f),c=(f,d,h,_,E)=>{let p=h/e*d,m=_/e*d,v=E/e*d,S=Math.floor(p),g=Math.floor(m),M=Math.floor(v),b=l(p-S),w=l(m-g),x=l(v-M),A=(P,D,U)=>P+(D-P)*U,y=P=>A(A(f(S,g,P),f(S+1,g,P),b),A(f(S,g+1,P),f(S+1,g+1,P),b),w);return A(y(M),y(M+1),x)},u=new Uint8Array(e*e*e);for(let f=0;f<e;f++)for(let d=0;d<e;d++)for(let h=0;h<e;h++){let _=.65*c(a,n,h,d,f)+.35*c(s,n*2,h,d,f);u[f*e*e+d*e+h]=Math.round(_*255)}return u}function Nm(e,n,t){let r=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let[a,s]=e[o],[l,c]=e[i];s>t!=c>t&&n<(l-a)*(t-s)/(c-s)+a&&(r=!r)}return r}var Om=2e3;function*gC(e,{cell:n=.25,pad:t=1.5,maxCells:r=160,heightAt:o=null}={},i=Om){let a=1/0,s=1/0,l=-1/0,c=-1/0;for(let[S,g]of e)a=Math.min(a,S),s=Math.min(s,g),l=Math.max(l,S),c=Math.max(c,g);a-=t,s-=t,l+=t,c+=t,n=Math.max(n,(l-a)/(r-1),(c-s)/(r-1));let u=Math.ceil((l-a)/n)+1,f=Math.ceil((c-s)/n)+1,d=new Float32Array(u*f),h=o?new Float32Array(u*f):null,_=e.length,E=Float64Array.from(e,S=>S[0]),p=Float64Array.from(e,S=>S[1]),m=o?Float64Array.from(e,S=>o(S[0],S[1])):null,v=0;for(let S=0;S<f;S++){S&&((v+=u)>=i||mo())&&(v=0,yield);let g=s+S*n;for(let M=0;M<u;M++){let b=a+M*n,w=1/0,x=!1,A=0,y=0;for(let D=0,U=_-1;D<_;U=D++){let L=E[U],I=p[U],B=E[D]-L,F=p[D]-I,W=B*B+F*F,X=W>0?((b-L)*B+(g-I)*F)/W:0;X=X<0?0:X>1?1:X;let K=L+B*X-b,Q=I+F*X-g,ve=K*K+Q*Q;if(ve<w&&(w=ve),m){let he=Math.sqrt(W)/((ve+.25)*(ve+.25));A+=he*(m[U]+(m[D]-m[U])*X),y+=he}p[D]>g!=I>g&&b<B*(g-p[D])/F+E[D]&&(x=!x)}w=Math.sqrt(w);let P=S*u+M;d[P]=x?w:-w,h&&(h[P]=x&&y>0?Math.max(0,A/y-o(b,g)):0)}}return{x0:a,z0:s,cell:n,nx:u,nz:f,width:(u-1)*n,height:(f-1)*n,dist:d,depth:h}}function mT(e,n,t=4){let{x0:r,z0:o,cell:i,nx:a,nz:s}=e,l=r+(a-1)*i,c=o+(s-1)*i,u=n.filter(d=>{let h=d.map(E=>E[0]),_=d.map(E=>E[1]);return Math.min(...h)<l+t&&Math.max(...h)>r-t&&Math.min(..._)<c+t&&Math.max(..._)>o-t});if(!u.length)return null;let f=new Float32Array(a*s).fill(1/0);for(let d of u){let h=d.length;for(let _=0;_<s;_++){let E=o+_*i;for(let p=0;p<a;p++){let m=r+p*i,v=1/0,S=!1;for(let b=0,w=h-1;b<h;w=b++){let[x,A]=d[w],y=d[b][0]-x,P=d[b][1]-A,D=y*y+P*P,U=D>0?((m-x)*y+(E-A)*P)/D:0;U=U<0?0:U>1?1:U;let L=x+y*U-m,I=A+P*U-E;v=Math.min(v,L*L+I*I),d[b][1]>E!=A>E&&m<y*(E-d[b][1])/P+d[b][0]&&(S=!S)}let g=S?-Math.sqrt(v):Math.sqrt(v),M=_*a+p;g<f[M]&&(f[M]=g)}}}return f}function*_C(e,{cell:n=.25,pad:t=1.5,maxCells:r=160,heightAt:o=null}={},i=Om){let a=1/0,s=1/0,l=-1/0,c=-1/0;for(let p of e)for(let[m,v]of p)a=Math.min(a,m),s=Math.min(s,v),l=Math.max(l,m),c=Math.max(c,v);a-=t,s-=t,l+=t,c+=t,n=Math.max(n,(l-a)/(r-1),(c-s)/(r-1));let u=Math.ceil((l-a)/n)+1,f=Math.ceil((c-s)/n)+1,d=[];e.forEach((p,m)=>{for(let v=0,S=p.length-1;v<p.length;S=v++){let g=(p[v][0]+p[S][0])/2,M=(p[v][1]+p[S][1])/2;e.some((b,w)=>w!==m&&Nm(b,g,M))||d.push([p[S][0],p[S][1],p[v][0],p[v][1],o?o(p[S][0],p[S][1]):0,o?o(p[v][0],p[v][1]):0])}});let h=new Float32Array(u*f),_=o?new Float32Array(u*f):null,E=0;for(let p=0;p<f;p++){p&&((E+=u)>=i||mo())&&(E=0,yield);let m=s+p*n;for(let v=0;v<u;v++){let S=a+v*n,g=1/0,M=0,b=0;for(let[A,y,P,D,U,L]of d){let I=P-A,B=D-y,F=I*I+B*B,W=F>0?((S-A)*I+(m-y)*B)/F:0;W=W<0?0:W>1?1:W;let X=A+I*W-S,K=y+B*W-m,Q=X*X+K*K;if(Q<g&&(g=Q),_){let ve=Math.sqrt(F)/((Q+.25)*(Q+.25));M+=ve*(U+(L-U)*W),b+=ve}}let w=e.some(A=>Nm(A,S,m));g=Math.sqrt(g);let x=p*u+v;h[x]=w?g:-g,_&&(_[x]=w&&b>0?Math.max(0,M/b-o(S,m)):0)}}return{x0:a,z0:s,cell:n,nx:u,nz:f,width:(u-1)*n,height:(f-1)*n,dist:h,depth:_}}function vC(e,n){let t=n?.length?mT(e,n,0):null;if(!t)return e;let{dist:r}=e;for(let o=0;o<r.length;o++)t[o]<0&&-t[o]>r[o]&&(r[o]=-t[o]);return e}function*xC(e,n){let{x0:t,z0:r,cell:o,nx:i,nz:a}=e,s=new Float32Array(i*a);for(let l=0;l<a;l++){let c=r+l*o;for(let u=0;u<i;u++){let f=t+u*o,d=1/0;for(let h=1;h<n.length;h++){let[_,E]=n[h-1],p=n[h][0]-_,m=n[h][1]-E,v=p*p+m*m,S=v>0?((f-_)*p+(c-E)*m)/v:0;S=S<0?0:S>1?1:S;let g=_+p*S-f,M=E+m*S-c;d=Math.min(d,g*g+M*M)}s[l*i+u]=Math.sqrt(d)}mo()&&(yield)}return s}function*SC(e,n){let{x0:t,z0:r,cell:o,nx:i,nz:a,dist:s}=e,l=new Float32Array(i*a),c=!1;for(let u=0;u<a;u++){for(let f=0;f<i;f++){let d=u*i+f;l[d]=n(t+f*o,r+u*o),l[d]<0&&s[d]>0&&(c=!0)}mo()&&(yield)}if(!c)return null;for(let u=0;u<s.length;u++)s[u]=Math.min(s[u],l[u]);return l}var Gc=[-2,4],gT=4,Fm=4;function EC(e,n=[-2,6],t=2,r=null,o=null,i=null){let{dist:a,depth:s}=e,l=new Uint8Array(a.length*4),c=n[1]-n[0],u=Gc[1]-Gc[0];for(let f=0;f<a.length;f++)l[f*4]=Math.round(255*Math.max(0,Math.min(1,(a[f]-n[0])/c))),i?l[f*4+1]=Math.round(255*Math.max(0,Math.min(1,(i[f]+Fm)/(2*Fm)))):l[f*4+1]=s?Math.round(255*Math.max(0,Math.min(1,s[f]/t))):0,l[f*4+2]=r?Math.round(255*Math.max(0,Math.min(1,(r[f]-Gc[0])/u))):255,l[f*4+3]=o?Math.round(255*Math.max(0,Math.min(1,o[f]/gT))):255;return l}var _T=256;function vT(e=_T){let n=new Uint8ClampedArray(e*e*4),t=rf(17),r=[];for(;r.length<18;){let i=Math.round((t()-.5)*36),a=Math.round((t()-.5)*36),s=Math.hypot(i,a);s<3||r.push({kx:i,ky:a,phase:t()*6.28,amp:(4+t()*4)/s})}let o=(i,a)=>r.reduce((s,l)=>s+l.amp*Math.sin((l.kx*i+l.ky*a)/e*6.2832+l.phase),0);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let s=o(a+1,i)-o(a-1,i),l=o(a,i+1)-o(a,i-1),c=Math.hypot(s*.4,l*.4,1),u=(i*e+a)*4;n[u]=-s*.4/c*127+128,n[u+1]=-l*.4/c*127+128,n[u+2]=1/c*127+128,n[u+3]=255}return n}var uo=null;function Hm(){if(uo!=null)return uo;let e=vT();uo=0;for(let n=0;n<e.length;n+=4)uo=Math.max(uo,Math.hypot(e[n]/255*2-1,e[n+1]/255*2-1));return uo}function xT(e,n,t){let r=n.y-t;if(!(r>0))return null;let o=1/0,i=1/0,a=-1/0,s=-1/0;for(let l=0;l<8;l++){let c=l&1?e.max.x:e.min.x,u=l&2?e.max.y:e.min.y,f=l&4?e.max.z:e.min.z,d=r/(r+Math.max(0,u-t)),h=n.x+(c-n.x)*d,_=n.z+(f-n.z)*d;h<o&&(o=h),h>a&&(a=h),_<i&&(i=_),_>s&&(s=_)}return{x0:o,z0:i,x1:a,z1:s}}var ST=(e,n)=>e.x0<=n.x1&&n.x0<=e.x1&&e.z0<=n.z1&&n.z0<=e.z1;function RC(e,n,t,r){if(!e||!Number.isFinite(e.min?.x)||!Number.isFinite(e.max?.x))return!0;let o=xT(e,n,t);return!!o&&r.some(i=>ST(o,i))}function yC(e,n,t,r){let o=n.y-t;if(!(o>0))return null;let i=(o+Math.max(0,r-t))/o,a=e.x0,s=e.z0,l=e.x1,c=e.z1;for(let u of[e.x0,e.x1])for(let f of[e.z0,e.z1]){let d=n.x+(u-n.x)*i,h=n.z+(f-n.z)*i;a=Math.min(a,d),l=Math.max(l,d),s=Math.min(s,h),c=Math.max(c,h)}return{x0:a,z0:s,x1:l,z1:c}}var ET=64;function CC(e,n,t=ET){let r=Math.floor((e?e.length:n.length/3)/3),o=e?l=>e[l]:l=>l,i=Math.ceil(r/t),a=new Float32Array(i).fill(-1/0),s=new Float32Array(i).fill(1/0);for(let l=0;l<r;l++){let c=Math.floor(l/t);for(let u=0;u<3;u++){let f=n[o(l*3+u)*3+2];f>a[c]&&(a[c]=f),f<s[c]&&(s[c]=f)}}for(let l=1;l<i;l++)a[l]=Math.max(a[l],a[l-1]);for(let l=i-2;l>=0;l--)s[l]=Math.min(s[l],s[l+1]);return{count:r,block:t,top:a,bottom:s}}function PC(e,n,t){let{count:r,block:o,top:i,bottom:a}=e,s=i.length,l=0,c=s;for(;l<c;){let f=l+c>>1;i[f]<n?l=f+1:c=f}let u=l;for(l=0,c=s;l<c;){let f=l+c>>1;a[f]<=t?l=f+1:c=f}return[u*o,Math.min(r,l*o)]}var yr={coarse:.11,fine:.06,gust:1.3,rain:.5,splash:.55,ringFade:.25,mirror:.06},LC=Object.freeze({near:3,reach:40,calm:.9,wind:6}),DC=Object.freeze({tint:.35,clear:.15,poolFrom:.55,poolTo:.8,scale:2,stretch:.5,speed:.35}),MT=1/Math.sqrt(2*Math.E);function IC({chop:e=1,gust:n=0,rain:t=0,splashes:r=[],now:o=0}={},i=Hm()){let a=(yr.coarse+yr.fine)*i*Math.max(0,e)*(1+yr.gust*Math.max(0,n));t>0&&(a+=yr.rain);for(let s of r){let l=o-s.time;if(!(s.size>0)||l<0||l>=Rr.life)continue;let c=(1-l/Rr.life)**2*s.size,u=0;for(let f=0;f<Rr.rings&&l-f*Rr.gap>=0;f++)u+=1-f*yr.ringFade;a+=yr.splash*MT*c*u}return yr.mirror*2*Math.sin(Math.atan(a)/2)}export{Le as a,Pi as b,ld as c,ke as d,ql as e,Ay as f,rn as g,Nt as h,YA as i,qr as j,qA as k,ZA as l,Ed as m,jA as n,Qx as o,QA as p,JA as q,eR as r,tR as s,nR as t,cR as u,fR as v,lt as w,Pe as x,wt as y,At as z,Lt as A,eS as B,uR as C,dR as D,np as E,rS as F,vl as G,hn as H,pS as I,IR as J,UR as K,NR as L,FR as M,Al as N,OR as O,Zr as P,xl as Q,gR as R,_R as S,Ml as T,vR as U,xR as V,SR as W,zd as X,In as Y,fS as Z,ER as _,bl as $,hS as aa,Oi as ba,RR as ca,yR as da,Qd as ea,xS as fa,Rl as ga,zR as ha,VR as ia,rh as ja,MS as ka,TS as la,bS as ma,Gi as na,yS as oa,CS as pa,ZR as qa,e2 as ra,E2 as sa,on as ta,Yn as ua,Oo as va,o2 as wa,i2 as xa,s2 as ya,wh as za,N2 as Aa,F2 as Ba,Bl as Ca,Ah as Da,Jr as Ea,OS as Fa,h2 as Ga,p2 as Ha,yh as Ia,Ch as Ja,GS as Ka,Ph as La,Lh as Ma,m2 as Na,g2 as Oa,Vh as Pa,k2 as Qa,Wh as Ra,V2 as Sa,Kh as Ta,Dt as Ua,Xl as Va,ZS as Wa,py as Xa,my as Ya,jS as Za,gy as _a,_y as $a,vy as ab,Yh as bb,Wi as cb,xy as db,Sy as eb,Oy as fb,Ql as gb,Hy as hb,By as ib,hp as jb,Gy as kb,Qh as lb,Jh as mb,tE as nb,aE as ob,Ne as pb,Bp as qb,zp as rb,GE as sb,M3 as tb,wr as ub,T3 as vb,b3 as wb,w3 as xb,SM as yb,A3 as zb,R3 as Ab,y3 as Bb,C3 as Cb,P3 as Db,Ta as Eb,L3 as Fb,D3 as Gb,I3 as Hb,U3 as Ib,N3 as Jb,F3 as Kb,O3 as Lb,H3 as Mb,B3 as Nb,W3 as Ob,oT as Pb,X3 as Qb,iT as Rb,$3 as Sb,K3 as Tb,Hc as Ub,Y3 as Vb,q3 as Wb,Jo as Xb,Z3 as Yb,aT as Zb,j3 as _b,sT as $b,Q3 as ac,Lm as bc,J3 as cc,Rr as dc,eC as ec,tC as fc,aC as gc,ei as hc,sC as ic,dT as jc,lC as kc,cC as lc,fC as mc,Gx as nc,kx as oc,zx as pc,Vx as qc,Wx as rc,Xx as sc,fl as tc,kA as uc,zA as vc,VA as wc,WA as xc,XA as yc,$A as zc,_d as Ac,Um as Bc,dC as Cc,hC as Dc,Nm as Ec,gC as Fc,mT as Gc,_C as Hc,vC as Ic,xC as Jc,SC as Kc,Gc as Lc,gT as Mc,Fm as Nc,EC as Oc,_T as Pc,vT as Qc,RC as Rc,yC as Sc,ET as Tc,CC as Uc,PC as Vc,yr as Wc,LC as Xc,DC as Yc,IC as Zc};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
