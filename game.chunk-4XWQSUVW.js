import{B as No,c as Xt,d as Ao,k as mt,l as ed,y as Fi}from"./game.chunk-OMVT7ZAL.js";import{I as il,b as td,c as nd,y as Mr,z as rd}from"./game.chunk-BSABBGPT.js";import{A as Er,C as rl,H as ju,ca as ol,da as Qu,ga as Ju,va as od,y as qu,z as Zu}from"./game.chunk-47RT7UKR.js";import{a as Wr,b as Pf,c as Lf,d as Df,f as Va,g as If}from"./game.chunk-3QDBOEBT.js";import{$ as Gr,Ae as gi,Be as Rf,D as wo,E as pf,Fc as pi,Ge as yf,He as Cf,Y as mf,Z as Ba,_ as Nn,aa as gf,ba as _f,ca as kr,da as zr,ea as bo,fa as ot,ga as it,gd as Ef,ia as vf,ja as Ga,la as xf,ma as hi,na as Sf,ne as mr,oe as To,pe as Vr,qe as Fn,re as gr,se as Mf,te as mi,ue as wf,ve as ka,we as bf,xe as Tf,ye as Af,ze as za}from"./game.chunk-OVQDEIOY.js";import{k as Et,m as Mo}from"./game.chunk-VWOOHDCK.js";import{$ as qa,$a as bi,$b as Mu,A as Vf,Ab as Ds,Ac as Tu,B as Wf,Ba as Qt,Bb as Is,Bc as yi,Bd as Jt,C as Xf,Ca as gu,Cb as Us,Cc as Au,Cg as Ku,D as $f,Da as _u,Db as Ns,Dc as Ru,Dd as Hu,De as qs,Df as yn,Dg as Yu,E as Kf,Ea as Lo,Eb as Fs,Ec as Ci,Ee as Do,Ef as Ni,F as Yf,Fa as ns,Fb as Ri,Fc as yu,Fd as Xs,Ff as $u,G as qf,Ga as Zn,Gb as Os,Gd as Pi,Ge as Io,H as Zf,Ha as On,Hc as ks,Hd as ye,He as Vu,I as jf,Ia as Rn,Ie as Zs,J as Qf,Ja as rs,Jd as $s,Je as Di,K as Jf,Ka as os,L as eu,La as qr,M as tu,Ma as vu,N as nu,Na as xu,O as ru,Oa as Su,Od as Fe,P as ou,Pa as Eu,Q as iu,Qa as on,Qc as zs,R as au,Ra as vr,Rc as Vs,S as Ya,Sa as xr,T as su,Ta as Ei,Td as Bu,U as lu,Ua as is,V as cu,Va as Sr,Vd as Gu,W as fu,Wa as as,X as uu,Xd as en,Y as du,Ya as ss,Z as hu,Za as Mi,Zc as Cu,Zd as wt,_ as gn,_a as wi,_b as Hs,_c as Pu,a as Uf,aa as Za,ab as Ti,ac as vn,ae as ku,ba as ja,bb as ls,bc as Zr,bd as Ws,ca as Qa,cb as cs,cc as Bs,cd as Qe,d as Nf,da as Ja,db as fs,dc as Gs,dd as ft,e as Wa,ea as es,eb as us,ec as at,ed as Lu,f as Ff,fa as ts,fb as ds,ff as Ii,fg as Js,gb as hs,gd as Du,ge as zu,gf as js,hb as ps,hd as Iu,he as Dt,i as Ro,ib as ms,id as Uu,if as It,j as Of,ja as Yr,jb as gs,jd as Nu,k as Xr,ka as _r,kb as Ai,ke as jn,kg as Uo,l as $r,la as _i,lb as _s,ld as et,m as $t,ma as vi,mb as vs,md as kt,me as Qr,n as Zt,na as Co,nb as xs,nd as J,ne as Ks,ng as el,nh as nl,o as An,oa as _n,ob as Ss,od as Xe,oe as Ys,p as yo,pa as xi,pb as Es,pd as pt,q as Xa,qa as pu,qb as Ms,qe as Li,r as $a,ra as qn,rb as ws,s as Ka,sa as mu,sb as bs,sf as Ui,t as Hf,tb as Ts,td as Fu,tf as zt,ua as Po,ub as As,ud as Rt,uf as Qs,v as Kr,vb as Rs,vf as Wu,vg as tl,w as Bf,wa as Mt,wb as ys,wd as an,wf as sn,x as Gf,xa as Si,xb as Cs,xd as jr,xf as Xu,y as kf,yb as Ps,yc as wu,z as zf,za as jt,zb as Ls,zc as bu,zd as Ou}from"./game.chunk-X5TZQDMQ.js";function Rd(){let e=null,n=!1,t=null,r=null;function o(i,a){r=e.requestAnimationFrame(o),t(i,a)}return{start:function(){n!==!0&&t!==null&&e!==null&&(r=e.requestAnimationFrame(o),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),n=!1},setAnimationLoop:function(i){t=i},setContext:function(i){e=i}}}function Cm(e){let n=new WeakMap;function t(s,l){let c=s.array,f=s.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,f),s.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:u}}function r(s,l,c){let f=l.array,u=l.updateRanges;if(e.bindBuffer(c,s),u.length===0)e.bufferSubData(c,0,f);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],x=u[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let x=u[h];e.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function i(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=n.get(s);l&&(e.deleteBuffer(l.buffer),n.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let f=n.get(s);(!f||f.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=n.get(s);if(c===void 0)n.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,s,l),c.version=s.version}}return{get:o,remove:i,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m_=`float getShadowMask() {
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
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,v_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`#include <common>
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
}`,O_=`#if DEPTH_PACKING == 3200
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
}`,H_=`#define DISTANCE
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
}`,B_=`#define DISTANCE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,K_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,q_=`#define MATCAP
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
}`,Z_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,J_=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Im,alphatest_fragment:Um,alphatest_pars_fragment:Nm,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:Hm,batching_vertex:Bm,begin_vertex:Gm,beginnormal_vertex:km,bsdfs:zm,iridescence_fragment:Vm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Ym,color_fragment:qm,color_pars_fragment:Zm,color_pars_vertex:jm,color_vertex:Qm,common:Jm,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ig,colorspace_fragment:ag,colorspace_pars_fragment:sg,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:fg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:dg,fog_vertex:hg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:vg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:Sg,lights_pars_begin:Eg,lights_toon_fragment:wg,lights_toon_pars_fragment:bg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:yg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Lg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Fg,map_fragment:Og,map_pars_fragment:Hg,map_particle_fragment:Bg,map_particle_pars_fragment:Gg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Vg,morphcolor_vertex:Wg,morphnormal_vertex:Xg,morphtarget_pars_vertex:$g,morphtarget_vertex:Kg,normal_fragment_begin:Yg,normal_fragment_maps:qg,normal_pars_fragment:Zg,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:n_,iridescence_pars_fragment:r_,opaque_fragment:o_,packing:i_,premultiplied_alpha_fragment:a_,project_vertex:s_,dithering_fragment:l_,dithering_pars_fragment:c_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:h_,shadowmap_vertex:p_,shadowmask_pars_fragment:m_,skinbase_vertex:g_,skinning_pars_vertex:__,skinning_vertex:v_,skinnormal_vertex:x_,specularmap_fragment:S_,specularmap_pars_fragment:E_,tonemapping_fragment:M_,tonemapping_pars_fragment:w_,transmission_fragment:b_,transmission_pars_fragment:T_,uv_pars_fragment:A_,uv_pars_vertex:R_,uv_vertex:y_,worldpos_vertex:C_,background_vert:P_,background_frag:L_,backgroundCube_vert:D_,backgroundCube_frag:I_,cube_vert:U_,cube_frag:N_,depth_vert:F_,depth_frag:O_,distance_vert:H_,distance_frag:B_,equirect_vert:G_,equirect_frag:k_,linedashed_vert:z_,linedashed_frag:V_,meshbasic_vert:W_,meshbasic_frag:X_,meshlambert_vert:$_,meshlambert_frag:K_,meshmatcap_vert:Y_,meshmatcap_frag:q_,meshnormal_vert:Z_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:J_,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:nv,meshtoon_frag:rv,points_vert:ov,points_frag:iv,shadow_vert:av,shadow_frag:sv,sprite_vert:lv,sprite_frag:cv},ce={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new J},probesMax:{value:new J},probesResolution:{value:new J}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ln={basic:{uniforms:zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:zt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:zt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:zt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ye(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:zt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:zt([ce.points,ce.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:zt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:zt([ce.common,ce.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:zt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:zt([ce.sprite,ce.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:zt([ce.common,ce.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:zt([ce.lights,ce.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};ln.physical={uniforms:zt([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Oi={r:0,b:0,g:0},fv=new Jt,yd=new Xe;yd.set(-1,0,0,0,1,0,0,0,1);function uv(e,n,t,r,o,i){let a=new ye(0),s=o===!0?0:1,l,c,f=null,u=0,d=null;function h(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let v=S.backgroundBlurriness>0;M=n.get(M,v)}return M}function g(S){let M=!1,v=h(S);v===null?p(a,s):v&&v.isColor&&(p(v,1),M=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,i):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,i),(e.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(S,M){let v=h(M);v&&(v.isCubeTexture||v.mapping===Co)?(c===void 0&&(c=new Dt(new Di(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ui(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=pt.getTransfer(v.colorSpace)!==at,(f!==v||u!==v.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=e.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new It(2,2),new sn({name:"BackgroundMaterial",uniforms:Ui(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:$r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=pt.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=e.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(Oi,Qs(e)),t.buffers.color.setClear(Oi.r,Oi.g,Oi.b,M,i)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),s=M,p(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(S){s=S,p(a,s)},render:g,addToRenderList:x,dispose:m}}function dv(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},o=d(null),i=o,a=!1;function s(C,D,U,L,O){let G=!1,I=u(C,L,U,D);i!==I&&(i=I,c(i.object)),G=h(C,L,U,O),G&&g(C,L,U,O),O!==null&&n.update(O,e.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(C,D,U,L),O!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(O).buffer))}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function f(C){return e.deleteVertexArray(C)}function u(C,D,U,L){let O=L.wireframe===!0,G=r[D.id];G===void 0&&(G={},r[D.id]=G);let I=C.isInstancedMesh===!0?C.id:0,W=G[I];W===void 0&&(W={},G[I]=W);let k=W[U.id];k===void 0&&(k={},W[U.id]=k);let K=k[O];return K===void 0&&(K=d(l()),k[O]=K),K}function d(C){let D=[],U=[],L=[];for(let O=0;O<t;O++)D[O]=0,U[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:L,object:C,attributes:{},index:null}}function h(C,D,U,L){let O=i.attributes,G=D.attributes,I=0,W=U.getAttributes();for(let k in W)if(W[k].location>=0){let j=O[k],_e=G[k];if(_e===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(_e=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(_e=C.instanceColor)),j===void 0||j.attribute!==_e||_e&&j.data!==_e.data)return!0;I++}return i.attributesNum!==I||i.index!==L}function g(C,D,U,L){let O={},G=D.attributes,I=0,W=U.getAttributes();for(let k in W)if(W[k].location>=0){let j=G[k];j===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let _e={};_e.attribute=j,j&&j.data&&(_e.data=j.data),O[k]=_e,I++}i.attributes=O,i.attributesNum=I,i.index=L}function x(){let C=i.newAttributes;for(let D=0,U=C.length;D<U;D++)C[D]=0}function p(C){m(C,0)}function m(C,D){let U=i.newAttributes,L=i.enabledAttributes,O=i.attributeDivisors;U[C]=1,L[C]===0&&(e.enableVertexAttribArray(C),L[C]=1),O[C]!==D&&(e.vertexAttribDivisor(C,D),O[C]=D)}function S(){let C=i.newAttributes,D=i.enabledAttributes;for(let U=0,L=D.length;U<L;U++)D[U]!==C[U]&&(e.disableVertexAttribArray(U),D[U]=0)}function M(C,D,U,L,O,G,I){I===!0?e.vertexAttribIPointer(C,D,U,O,G):e.vertexAttribPointer(C,D,U,L,O,G)}function v(C,D,U,L){x();let O=L.attributes,G=U.getAttributes(),I=D.defaultAttributeValues;for(let W in G){let k=G[W];if(k.location>=0){let K=O[W];if(K===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let j=K.normalized,_e=K.itemSize,pe=n.get(K);if(pe===void 0)continue;let Le=pe.buffer,Ge=pe.type,Be=pe.bytesPerElement,Y=Ge===e.INT||Ge===e.UNSIGNED_INT||K.gpuType===ns;if(K.isInterleavedBufferAttribute){let te=K.data,xe=te.stride,Ue=K.offset;if(te.isInstancedInterleavedBuffer){for(let fe=0;fe<k.locationSize;fe++)m(k.location+fe,te.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<k.locationSize;fe++)p(k.location+fe);e.bindBuffer(e.ARRAY_BUFFER,Le);for(let fe=0;fe<k.locationSize;fe++)M(k.location+fe,_e/k.locationSize,Ge,j,xe*Be,(Ue+_e/k.locationSize*fe)*Be,Y)}else{if(K.isInstancedBufferAttribute){for(let te=0;te<k.locationSize;te++)m(k.location+te,K.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<k.locationSize;te++)p(k.location+te);e.bindBuffer(e.ARRAY_BUFFER,Le);for(let te=0;te<k.locationSize;te++)M(k.location+te,_e/k.locationSize,Ge,j,_e*Be,_e/k.locationSize*te*Be,Y)}}else if(I!==void 0){let j=I[W];if(j!==void 0)switch(j.length){case 2:e.vertexAttrib2fv(k.location,j);break;case 3:e.vertexAttrib3fv(k.location,j);break;case 4:e.vertexAttrib4fv(k.location,j);break;default:e.vertexAttrib1fv(k.location,j)}}}}S()}function E(){T();for(let C in r){let D=r[C];for(let U in D){let L=D[U];for(let O in L){let G=L[O];for(let I in G)f(G[I].object),delete G[I];delete L[O]}}delete r[C]}}function w(C){if(r[C.id]===void 0)return;let D=r[C.id];for(let U in D){let L=D[U];for(let O in L){let G=L[O];for(let I in G)f(G[I].object),delete G[I];delete L[O]}}delete r[C.id]}function A(C){for(let D in r){let U=r[D];for(let L in U){let O=U[L];if(O[C.id]===void 0)continue;let G=O[C.id];for(let I in G)f(G[I].object),delete G[I];delete O[C.id]}}}function _(C){for(let D in r){let U=r[D],L=C.isInstancedMesh===!0?C.id:0,O=U[L];if(O!==void 0){for(let G in O){let I=O[G];for(let W in I)f(I[W].object),delete I[W];delete O[G]}delete U[L],Object.keys(U).length===0&&delete r[D]}}}function T(){y(),a=!0,i!==o&&(i=o,c(i.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:s,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function hv(e,n,t){let r;function o(l){r=l}function i(l,c){e.drawArrays(r,l,c),t.update(c,r,1)}function a(l,c,f){f!==0&&(e.drawArraysInstanced(r,l,c,f),t.update(c,r,f))}function s(l,c,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];t.update(d,r,1)}this.setMode=o,this.render=i,this.renderInstances=a,this.renderMultiDraw=s}function pv(e,n,t,r){let o;function i(){if(o!==void 0)return o;if(n.has("EXT_texture_filter_anisotropic")===!0){let A=n.get("EXT_texture_filter_anisotropic");o=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function a(A){return!(A!==on&&r.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(A){let _=A===Rn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(A!==Qt&&A!==On&&!_&&r.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Qe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:w}}function mv(e){let n=this,t=null,r=0,o=!1,i=!1,a=new ku,s=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||r!==0||o;return o=d,r=u.length,h},this.beginShadows=function(){i=!0,f(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=e.get(u);if(!o||g===null||g.length===0||i&&!p)i?f(null):c();else{let S=i?0:r,M=S*4,v=m.clippingState||null;l.value=v,v=f(g,d,M,h);for(let E=0;E!==M;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=r>0),n.numPlanes=r,n.numIntersection=0}function f(u,d,h,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=h+x*4,S=d.matrixWorldInverse;s.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=h;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(S,s),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return n.numPlanes=x,n.numIntersection=0,p}}var eo=4,gv=6,_v=20,vv=256,Fo=new el,id=new ye,al=null,sl=0,ll=0,cl=!1,xv=new J,wr=new J,Bi=class{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,r=.1,o=100,i={}){let{size:a=256,position:s=xv}=i;al=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,r,o,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(al,sl,ll),this._renderer.xr.enabled=cl,n.scissorTest=!1,Jr(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Yr||n.mapping===_r?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),al=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(n,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Rn,format:on,colorSpace:Bs,depthBuffer:!1},o=ad(n,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(n,t,r);let{_lodMax:i}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Sv(i)),this._blurMaterial=Mv(i,n,t),this._ggxMaterial=Ev(i,n,t)}return o}_compileMaterial(n){let t=new Dt(new wt,n);this._renderer.compile(t,Fo)}_sceneToCubeUV(n,t,r,o,i){let l=new Uo(90,1,t,r),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(id),u.toneMapping=gn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(o),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new Di,new zu({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,m=!1,S=n.background;S?S.isColor&&(p.color.copy(S),n.background=null,m=!0):(p.color.copy(id),m=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x+f[M],i.y,i.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y+f[M],i.z)):(l.up.set(0,c[M],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y,i.z+f[M]));let E=this._cubeSize;Jr(o,v*E,M>2?E:0,E,E),u.setRenderTarget(o),m&&u.render(x,l),u.render(n,l)}u.toneMapping=h,u.autoClear=d,n.background=S}_textureToCubeUV(n,t){let r=this._renderer,o=n.mapping===Yr||n.mapping===_r;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let i=o?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let s=i.uniforms;s.envMap.value=n;let l=this._cubeSize;Jr(t,0,0,3*l,2*l),r.setRenderTarget(t),r.render(a,Fo)}_applyPMREM(n){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let o=this._lodMeshes.length;for(let i=1;i<o;i++)this._applyGGXFilter(n,i-1,i);t.autoClear=r}_applyGGXFilter(n,t,r){let o=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,s=this._lodMeshes[r];s.material=a;let l=a.uniforms,c=r/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),d=c*1.25,h=u*d,{_lodMax:g}=this,x=this._sizeLods[r],p=3*x*(r>g-eo?r-g+eo:0),m=4*(this._cubeSize-x);l.envMap.value=n.texture,l.roughness.value=h,l.mipInt.value=g-t,Jr(i,p,m,3*x,2*x),o.setRenderTarget(i),o.render(s,Fo),l.envMap.value=i.texture,l.roughness.value=0,l.mipInt.value=g-r,Jr(n,p,m,3*x,2*x),o.setRenderTarget(n),o.render(s,Fo)}_blur(n,t,r,o){let i=this._pingPongRenderTarget,a=Math.min(o,Math.PI)/Math.SQRT2;this._blurPass(n,i,t,r,a),this._blurPass(i,n,r,r,a)}_blurPass(n,t,r,o,i){let a=this._renderer,s=this._blurMaterial,l=this._lodMeshes[o];l.material=s;let c=s.uniforms;c.envMap.value=n.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-r;let f=this._sizeLods[o],u=3*f*(o>this._lodMax-eo?o-this._lodMax+eo:0),d=4*(this._cubeSize-f);Jr(t,u,d,3*f,2*f),a.setRenderTarget(t),a.render(l,Fo)}};function Sv(e){let n=[],t=[],r=e,o=e-eo+1+gv;for(let i=0;i<o;i++){let a=Math.pow(2,r);n.push(a);let s=1/(a-2),l=-s,c=1+s,f=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,h=3,g=new Float32Array(h*d*u),x=new Float32Array(h*d*u);for(let m=0;m<u;m++){let S=m%3*2/3-1,M=m>2?0:-1,v=[S,M,0,S+2/3,M,0,S+2/3,M+1,0,S,M,0,S+2/3,M+1,0,S,M+1,0];g.set(v,h*d*m);for(let E=0;E<d;E++){let w=f[E*2]*2-1,A=f[E*2+1]*2-1;m===0?wr.set(1,A,w):m===1?wr.set(-w,1,-A):m===2?wr.set(-w,A,1):m===3?wr.set(-1,A,-w):m===4?wr.set(-w,-1,A):wr.set(w,A,-1),wr.toArray(x,(m*d+E)*h)}}let p=new wt;p.setAttribute("position",new Fe(g,h)),p.setAttribute("outputDirection",new Fe(x,h)),t.push(new Dt(p,null)),r>eo&&r--}return{lodMeshes:t,sizeLods:n}}function ad(e,n,t){let r=new an(e,n,t);return r.texture.mapping=Co,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Jr(e,n,t,r,o){e.viewport.set(n,t,r,o),e.scissor.set(n,t,r,o)}function Ev(e,n,t){return new sn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vv,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ki(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Mv(e,n,t){return new sn({name:"SphericalGaussianBlur",defines:{SAMPLES:_v,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ki(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function sd(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ki(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function ld(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ki(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function ki(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Gi=class extends an{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let r={width:n,height:n,depth:1},o=[r,r,r,r,r,r];this.texture=new qs(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Di(5,5,5),i=new sn({name:"CubemapFromEquirect",uniforms:Ui(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:$t,blending:An});i.uniforms.tEquirect.value=t;let a=new Dt(o,i),s=t.minFilter;return t.minFilter===jt&&(t.minFilter=Mt),new Ku(1,10,this).update(n,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(n,t=!0,r=!0,o=!0){let i=n.getRenderTarget();for(let a=0;a<6;a++)n.setRenderTarget(this,a),n.clear(t,r,o);n.setRenderTarget(i)}};function wv(e){let n=new WeakMap,t=new WeakMap,r=null;function o(d,h=!1){return d==null?null:h?a(d):i(d)}function i(d){if(d&&d.isTexture){let h=d.mapping;if(h===_i||h===vi)if(n.has(d)){let g=n.get(d).texture;return s(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Gi(g.height);return x.fromEquirectangularTexture(e,d),n.set(d,x),d.addEventListener("dispose",c),s(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,g=h===_i||h===vi,x=h===Yr||h===_r;if(g||x){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return r===null&&(r=new Bi(e)),p=g?r.fromEquirectangular(d,p):r.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return g&&S&&S.height>0||x&&S&&l(S)?(r===null&&(r=new Bi(e)),p=g?r.fromEquirectangular(d):r.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function s(d,h){return h===_i?d.mapping=Yr:h===vi&&(d.mapping=_r),d}function l(d){let h=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&h++;return h===g}function c(d){let h=d.target;h.removeEventListener("dispose",c);let g=n.get(h);g!==void 0&&(n.delete(h),g.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(){n=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:u}}function bv(e){let n={};function t(r){if(n[r]!==void 0)return n[r];let o=e.getExtension(r);return n[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let o=t(r);return o===null&&Lu("WebGLRenderer: "+r+" extension not supported."),o}}}function Tv(e,n,t,r){let o={},i=new WeakMap;function a(u){let d=u.target;d.index!==null&&n.remove(d.index);for(let g in d.attributes)n.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete o[d.id];let h=i.get(d);h&&(n.remove(h),i.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(u,d){return o[d.id]===!0||(d.addEventListener("dispose",a),o[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let h in d)n.update(d[h],e.ARRAY_BUFFER)}function c(u){let d=[],h=u.index,g=u.attributes.position,x=0;if(g===void 0)return;if(h!==null){let S=h.array;x=h.version;for(let M=0,v=S.length;M<v;M+=3){let E=S[M+0],w=S[M+1],A=S[M+2];d.push(E,w,w,A,A,E)}}else{let S=g.array;x=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){let E=M+0,w=M+1,A=M+2;d.push(E,w,w,A,A,E)}}let p=new(g.count>=65535?Gu:Bu)(d,1);p.version=x;let m=i.get(u);m&&n.remove(m),i.set(u,p)}function f(u){let d=i.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&c(u)}else c(u);return i.get(u)}return{get:s,update:l,getWireframeAttribute:f}}function Av(e,n,t){let r;function o(u){r=u}let i,a;function s(u){i=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(r,d,i,u*a),t.update(d,r,1)}function c(u,d,h){h!==0&&(e.drawElementsInstanced(r,d,i,u*a,h),t.update(d,r,h))}function f(u,d,h){if(h===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,i,u,0,h);let x=0;for(let p=0;p<h;p++)x+=d[p];t.update(x,r,1)}this.setMode=o,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Rv(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(i,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(i/3);break;case e.LINES:t.lines+=s*(i/2);break;case e.LINE_STRIP:t.lines+=s*(i-1);break;case e.LINE_LOOP:t.lines+=s*i;break;case e.POINTS:t.points+=s*i;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:o,update:r}}function yv(e,n,t){let r=new WeakMap,o=new Rt;function i(a,s,l){let c=a.morphTargetInfluences,f=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=f!==void 0?f.length:0,d=r.get(s);if(d===void 0||d.count!==u){let T=function(){A.dispose(),r.delete(s),s.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let h=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],S=s.morphAttributes.color||[],M=0;h===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=s.attributes.position.count*M,E=1;v>n.maxTextureSize&&(E=Math.ceil(v/n.maxTextureSize),v=n.maxTextureSize);let w=new Float32Array(v*E*4*u),A=new jr(w,v,E,u);A.type=On,A.needsUpdate=!0;let _=M*4;for(let y=0;y<u;y++){let C=p[y],D=m[y],U=S[y],L=v*E*4*y;for(let O=0;O<C.count;O++){let G=O*_;h===!0&&(o.fromBufferAttribute(C,O),w[L+G+0]=o.x,w[L+G+1]=o.y,w[L+G+2]=o.z,w[L+G+3]=0),g===!0&&(o.fromBufferAttribute(D,O),w[L+G+4]=o.x,w[L+G+5]=o.y,w[L+G+6]=o.z,w[L+G+7]=0),x===!0&&(o.fromBufferAttribute(U,O),w[L+G+8]=o.x,w[L+G+9]=o.y,w[L+G+10]=o.z,w[L+G+11]=U.itemSize===4?o.w:1)}}d={count:u,texture:A,size:new et(v,E)},r.set(s,d),s.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:i}}function Cv(e,n,t,r,o){let i=new WeakMap;function a(c){let f=o.render.frame,u=c.geometry,d=n.get(c,u);if(i.get(d)!==f&&(n.update(d),i.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==f&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),i.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==f&&(h.update(),i.set(h,f))}return d}function s(){i=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),r.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:s}}var Pv={[qa]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[ja]:"CINEON_TONE_MAPPING",[Qa]:"ACES_FILMIC_TONE_MAPPING",[es]:"AGX_TONE_MAPPING",[ts]:"NEUTRAL_TONE_MAPPING",[Ja]:"CUSTOM_TONE_MAPPING"};function Lv(e,n,t,r,o,i){let a=new an(n,t,{type:e,depthBuffer:o,stencilBuffer:i,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=new wt;c.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new en([0,2,0,0,2,0],2));let f=new Xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Dt(c,f),d=new el(-1,1,1,-1,0,1),h=null,g=null,x=!1,p,m=null,S=[],M=!1;this.setSize=function(v,E){a.setSize(v,E),s!==null&&s.setSize(v,E),l!==null&&l.setSize(v,E);for(let w=0;w<S.length;w++){let A=S[w];A.setSize&&A.setSize(v,E)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;let E=a.width,w=a.height;S.length>0&&s===null&&(s=new an(E,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new an(E,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<S.length;A++){let _=S[A];_.setSize&&_.setSize(E,w)}},this.begin=function(v,E){if(x||v.toneMapping===gn&&S.length===0)return!1;if(m=E,E!==null){let w=E.width,A=E.height;(a.width!==w||a.height!==A)&&this.setSize(w,A)}return M===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=gn,!0},this.hasRenderPass=function(){return M},this.end=function(v,E){v.toneMapping=p,x=!0;let w=a,A=s;for(let _=0;_<S.length;_++){let T=S[_];T.enabled!==!1&&(T.render(v,A,w,E),T.needsSwap!==!1&&(w=A,A=A===s?l:s))}if(h!==v.outputColorSpace||g!==v.toneMapping){h=v.outputColorSpace,g=v.toneMapping,f.defines={},pt.getTransfer(h)===at&&(f.defines.SRGB_TRANSFER="");let _=Pv[g];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(m),v.render(u,d),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var Cd=new Fu,dl=new Io(1,1),Pd=new jr,Ld=new Ou,Dd=new qs,cd=[],fd=[],ud=new Float32Array(16),dd=new Float32Array(9),hd=new Float32Array(4);function no(e,n,t){let r=e[0];if(r<=0||r>0)return e;let o=n*t,i=cd[o];if(i===void 0&&(i=new Float32Array(o),cd[o]=i),n!==0){r.toArray(i,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(i,s)}return i}function yt(e,n){if(e.length!==n.length)return!1;for(let t=0,r=e.length;t<r;t++)if(e[t]!==n[t])return!1;return!0}function Ct(e,n){for(let t=0,r=n.length;t<r;t++)e[t]=n[t]}function zi(e,n){let t=fd[n];t===void 0&&(t=new Int32Array(n),fd[n]=t);for(let r=0;r!==n;++r)t[r]=e.allocateTextureUnit();return t}function Dv(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Iv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(yt(t,n))return;e.uniform2fv(this.addr,n),Ct(t,n)}}function Uv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(yt(t,n))return;e.uniform3fv(this.addr,n),Ct(t,n)}}function Nv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(yt(t,n))return;e.uniform4fv(this.addr,n),Ct(t,n)}}function Fv(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(yt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Ct(t,n)}else{if(yt(t,r))return;hd.set(r),e.uniformMatrix2fv(this.addr,!1,hd),Ct(t,r)}}function Ov(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(yt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Ct(t,n)}else{if(yt(t,r))return;dd.set(r),e.uniformMatrix3fv(this.addr,!1,dd),Ct(t,r)}}function Hv(e,n){let t=this.cache,r=n.elements;if(r===void 0){if(yt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Ct(t,n)}else{if(yt(t,r))return;ud.set(r),e.uniformMatrix4fv(this.addr,!1,ud),Ct(t,r)}}function Bv(e,n){let t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Gv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(yt(t,n))return;e.uniform2iv(this.addr,n),Ct(t,n)}}function kv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(yt(t,n))return;e.uniform3iv(this.addr,n),Ct(t,n)}}function zv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(yt(t,n))return;e.uniform4iv(this.addr,n),Ct(t,n)}}function Vv(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Wv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(yt(t,n))return;e.uniform2uiv(this.addr,n),Ct(t,n)}}function Xv(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(yt(t,n))return;e.uniform3uiv(this.addr,n),Ct(t,n)}}function $v(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(yt(t,n))return;e.uniform4uiv(this.addr,n),Ct(t,n)}}function Kv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o);let i;this.type===e.SAMPLER_2D_SHADOW?(dl.compareFunction=t.isReversedDepthBuffer()?Ci:yi,i=dl):i=Cd,t.setTexture2D(n||i,o)}function Yv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(n||Ld,o)}function qv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(n||Dd,o)}function Zv(e,n,t){let r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(e.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(n||Pd,o)}function jv(e){switch(e){case 5126:return Dv;case 35664:return Iv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return Hv;case 5124:case 35670:return Bv;case 35667:case 35671:return Gv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Qv(e,n){e.uniform1fv(this.addr,n)}function Jv(e,n){let t=no(n,this.size,2);e.uniform2fv(this.addr,t)}function ex(e,n){let t=no(n,this.size,3);e.uniform3fv(this.addr,t)}function tx(e,n){let t=no(n,this.size,4);e.uniform4fv(this.addr,t)}function nx(e,n){let t=no(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function rx(e,n){let t=no(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function ox(e,n){let t=no(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function ix(e,n){e.uniform1iv(this.addr,n)}function ax(e,n){e.uniform2iv(this.addr,n)}function sx(e,n){e.uniform3iv(this.addr,n)}function lx(e,n){e.uniform4iv(this.addr,n)}function cx(e,n){e.uniform1uiv(this.addr,n)}function fx(e,n){e.uniform2uiv(this.addr,n)}function ux(e,n){e.uniform3uiv(this.addr,n)}function dx(e,n){e.uniform4uiv(this.addr,n)}function hx(e,n,t){let r=this.cache,o=n.length,i=zi(t,o);yt(r,i)||(e.uniform1iv(this.addr,i),Ct(r,i));let a;this.type===e.SAMPLER_2D_SHADOW?a=dl:a=Cd;for(let s=0;s!==o;++s)t.setTexture2D(n[s]||a,i[s])}function px(e,n,t){let r=this.cache,o=n.length,i=zi(t,o);yt(r,i)||(e.uniform1iv(this.addr,i),Ct(r,i));for(let a=0;a!==o;++a)t.setTexture3D(n[a]||Ld,i[a])}function mx(e,n,t){let r=this.cache,o=n.length,i=zi(t,o);yt(r,i)||(e.uniform1iv(this.addr,i),Ct(r,i));for(let a=0;a!==o;++a)t.setTextureCube(n[a]||Dd,i[a])}function gx(e,n,t){let r=this.cache,o=n.length,i=zi(t,o);yt(r,i)||(e.uniform1iv(this.addr,i),Ct(r,i));for(let a=0;a!==o;++a)t.setTexture2DArray(n[a]||Pd,i[a])}function _x(e){switch(e){case 5126:return Qv;case 35664:return Jv;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ix;case 35667:case 35671:return ax;case 35668:case 35672:return sx;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return fx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var hl=class{constructor(n,t,r){this.id=n,this.addr=r,this.cache=[],this.type=t.type,this.setValue=jv(t.type)}},pl=class{constructor(n,t,r){this.id=n,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_x(t.type)}},ml=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,r){let o=this.seq;for(let i=0,a=o.length;i!==a;++i){let s=o[i];s.setValue(n,t[s.id],r)}}},fl=/(\w+)(\])?(\[|\.)?/g;function pd(e,n){e.seq.push(n),e.map[n.id]=n}function vx(e,n,t){let r=e.name,o=r.length;for(fl.lastIndex=0;;){let i=fl.exec(r),a=fl.lastIndex,s=i[1],l=i[2]==="]",c=i[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===o){pd(t,c===void 0?new hl(s,e,n):new pl(s,e,n));break}else{let u=t.map[s];u===void 0&&(u=new ml(s),pd(t,u)),t=u}}}var to=class{constructor(n,t){this.seq=[],this.map={};let r=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){let s=n.getActiveUniform(t,a),l=n.getUniformLocation(t,s.name);vx(s,l,this)}let o=[],i=[];for(let a of this.seq)a.type===n.SAMPLER_2D_SHADOW||a.type===n.SAMPLER_CUBE_SHADOW||a.type===n.SAMPLER_2D_ARRAY_SHADOW?o.push(a):i.push(a);o.length>0&&(this.seq=o.concat(i))}setValue(n,t,r,o){let i=this.map[t];i!==void 0&&i.setValue(n,r,o)}setOptional(n,t,r){let o=t[r];o!==void 0&&this.setValue(n,r,o)}static upload(n,t,r,o){for(let i=0,a=t.length;i!==a;++i){let s=t[i],l=r[s.id];l.needsUpdate!==!1&&s.setValue(n,l.value,o)}}static seqWithValue(n,t){let r=[];for(let o=0,i=n.length;o!==i;++o){let a=n[o];a.id in t&&r.push(a)}return r}};function md(e,n,t){let r=e.createShader(n);return e.shaderSource(r,t),e.compileShader(r),r}var xx=37297,Sx=0;function Ex(e,n){let t=e.split(`
`),r=[],o=Math.max(n-6,0),i=Math.min(n+6,t.length);for(let a=o;a<i;a++){let s=a+1;r.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return r.join(`
`)}var gd=new Xe;function Mx(e){pt._getMatrix(gd,pt.workingColorSpace,e);let n=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(e)){case Gs:return[n,"LinearTransferOETF"];case at:return[n,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function _d(e,n,t){let r=e.getShaderParameter(n,e.COMPILE_STATUS),i=(e.getShaderInfoLog(n)||"").trim();if(r&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+Ex(e.getShaderSource(n),s)}else return i}function wx(e,n){let t=Mx(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var bx={[qa]:"Linear",[Za]:"Reinhard",[ja]:"Cineon",[Qa]:"ACESFilmic",[es]:"AgX",[ts]:"Neutral",[Ja]:"Custom"};function Tx(e,n){let t=bx[n];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hi=new J;function Ax(){pt.getLuminanceCoefficients(Hi);let e=Hi.x.toFixed(4),n=Hi.y.toFixed(4),t=Hi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function yx(e){let n=[];for(let t in e){let r=e[t];r!==!1&&n.push("#define "+t+" "+r)}return n.join(`
`)}function Cx(e,n){let t={},r=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){let i=e.getActiveAttrib(n,o),a=i.name,s=1;i.type===e.FLOAT_MAT2&&(s=2),i.type===e.FLOAT_MAT3&&(s=3),i.type===e.FLOAT_MAT4&&(s=4),t[a]={type:i.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function Ho(e){return e!==""}function vd(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function xd(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(e){return e.replace(Px,Dx)}var Lx=new Map;function Dx(e,n){let t=De[n];if(t===void 0){let r=Lx.get(n);if(r!==void 0)t=De[r],Qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">")}return gl(t)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(e){return e.replace(Ix,Ux)}function Ux(e,n,t,r){let o="";for(let i=parseInt(n);i<parseInt(t);i++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return o}function Ed(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var Nx={[Ro]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function Fx(e){return Nx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[Yr]:"ENVMAP_TYPE_CUBE",[_r]:"ENVMAP_TYPE_CUBE",[Co]:"ENVMAP_TYPE_CUBE_UV"};function Hx(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Ox[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var Bx={[_r]:"ENVMAP_MODE_REFRACTION"};function Gx(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kx={[uu]:"ENVMAP_BLENDING_MULTIPLY",[du]:"ENVMAP_BLENDING_MIX",[hu]:"ENVMAP_BLENDING_ADD"};function zx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":kx[e.combine]||"ENVMAP_BLENDING_NONE"}function Vx(e){let n=e.envMapCubeUVHeight;if(n===null)return null;let t=Math.log2(n)-2,r=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Wx(e,n,t,r){let o=e.getContext(),i=t.defines,a=t.vertexShader,s=t.fragmentShader,l=Fx(t),c=Hx(t),f=Gx(t),u=zx(t),d=Vx(t),h=Rx(t),g=yx(i),x=o.createProgram(),p,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(p=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gn?"#define TONE_MAPPING":"",t.toneMapping!==gn?De.tonemapping_pars_fragment:"",t.toneMapping!==gn?Tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,wx("linearToOutputTexel",t.outputColorSpace),Ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=gl(a),a=vd(a,t),a=xd(a,t),s=gl(s),s=vd(s,t),s=xd(s,t),a=Sd(a),s=Sd(s),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===zs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=S+p+a,v=S+m+s,E=md(o,o.VERTEX_SHADER,M),w=md(o,o.FRAGMENT_SHADER,v);o.attachShader(x,E),o.attachShader(x,w),t.index0AttributeName!==void 0?o.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(x,0,"position"),o.linkProgram(x);function A(C){if(e.debug.checkShaderErrors){let D=o.getProgramInfoLog(x)||"",U=o.getShaderInfoLog(E)||"",L=o.getShaderInfoLog(w)||"",O=D.trim(),G=U.trim(),I=L.trim(),W=!0,k=!0;if(o.getProgramParameter(x,o.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(o,x,E,w);else{let K=_d(o,E,"vertex"),j=_d(o,w,"fragment");ft("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(x,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+K+`
`+j)}else O!==""?Qe("WebGLProgram: Program Info Log:",O):(G===""||I==="")&&(k=!1);k&&(C.diagnostics={runnable:W,programLog:O,vertexShader:{log:G,prefix:p},fragmentShader:{log:I,prefix:m}})}o.deleteShader(E),o.deleteShader(w),_=new to(o,x),T=Cx(o,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=o.getProgramParameter(x,xx)),y},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sx++,this.cacheKey=n,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var Xx=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,r){let o=this._getShaderCacheForMaterial(n);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,r=t.get(n);return r===void 0&&(r=new Set,t.set(n,r)),r}_getShaderStage(n){let t=this.shaderCache,r=t.get(n);return r===void 0&&(r=new vl(n),t.set(n,r)),r}},vl=class{constructor(n){this.id=Xx++,this.code=n,this.usedTimes=0}};function $x(e){return e===Sr||e===Ai||e===Ri}function Kx(e,n,t,r,o,i){let a=new Hu,s=new _l,l=new Set,c=[],f=new Map,u=r.logarithmicDepthBuffer,d=r.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,T,y,C,D,U){let L=C.fog,O=D.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=n.get(_.envMap||G,I),k=W&&W.mapping===Co?W.image.height:null,K=h[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&Qe("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_e=j!==void 0?j.length:0,pe=0;O.morphAttributes.position!==void 0&&(pe=1),O.morphAttributes.normal!==void 0&&(pe=2),O.morphAttributes.color!==void 0&&(pe=3);let Le,Ge,Be,Y;if(K){let lt=ln[K];Le=lt.vertexShader,Ge=lt.fragmentShader}else{Le=_.vertexShader,Ge=_.fragmentShader;let lt=s.getVertexShaderStage(_),Ze=s.getFragmentShaderStage(_);s.update(_,lt,Ze),Be=lt.id,Y=Ze.id}let te=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,ke=!!_.map,At=!!_.matcap,ze=!!W,qe=!!_.aoMap,st=!!_.lightMap,We=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,Lt=!!_.displacementMap,Wt=!!_.emissiveMap,gt=!!_.metalnessMap,xt=!!_.roughnessMap,H=_.anisotropy>0,Ft=_.clearcoat>0,Je=_.dispersion>0,P=_.retroreflectivity>0,b=_.iridescence>0,B=_.sheen>0,X=_.transmission>0,q=H&&!!_.anisotropyMap,re=Ft&&!!_.clearcoatMap,oe=Ft&&!!_.clearcoatNormalMap,Z=Ft&&!!_.clearcoatRoughnessMap,ee=b&&!!_.iridescenceMap,ie=b&&!!_.iridescenceThicknessMap,be=B&&!!_.sheenColorMap,ue=B&&!!_.sheenRoughnessMap,ae=!!_.specularMap,Te=!!_.specularColorMap,Re=!!_.specularIntensityMap,Ne=X&&!!_.transmissionMap,F=X&&!!_.thicknessMap,se=!!_.gradientMap,Q=!!_.alphaMap,le=_.alphaTest>0,me=!!_.alphaHash,ne=!!_.extensions,Ae=gn;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let Me={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:Ge,defines:_.defines,customVertexShaderID:Be,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:At,envMap:ze,envMapMode:ze&&W.mapping,envMapCubeUVHeight:k,aoMap:qe,lightMap:st,bumpMap:We,normalMap:ht,displacementMap:Lt,emissiveMap:Wt,normalMapObjectSpace:ht&&_.normalMapType===Mu,normalMapTangentSpace:ht&&_.normalMapType===Hs,packedNormalMap:ht&&_.normalMapType===Hs&&$x(_.normalMap.format),metalnessMap:gt,roughnessMap:xt,anisotropy:H,anisotropyMap:q,clearcoat:Ft,clearcoatMap:re,clearcoatNormalMap:oe,clearcoatRoughnessMap:Z,dispersion:Je,retroreflection:P,iridescence:b,iridescenceMap:ee,iridescenceThicknessMap:ie,sheen:B,sheenColorMap:be,sheenRoughnessMap:ue,specularMap:ae,specularColorMap:Te,specularIntensityMap:Re,transmission:X,transmissionMap:Ne,thicknessMap:F,gradientMap:se,opaque:_.transparent===!1&&_.blending===yo&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:le,alphaHash:me,combine:_.combine,mapUv:ke&&g(_.map.channel),aoMapUv:qe&&g(_.aoMap.channel),lightMapUv:st&&g(_.lightMap.channel),bumpMapUv:We&&g(_.bumpMap.channel),normalMapUv:ht&&g(_.normalMap.channel),displacementMapUv:Lt&&g(_.displacementMap.channel),emissiveMapUv:Wt&&g(_.emissiveMap.channel),metalnessMapUv:gt&&g(_.metalnessMap.channel),roughnessMapUv:xt&&g(_.roughnessMap.channel),anisotropyMapUv:q&&g(_.anisotropyMap.channel),clearcoatMapUv:re&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(_.sheenRoughnessMap.channel),specularMapUv:ae&&g(_.specularMap.channel),specularColorMapUv:Te&&g(_.specularColorMap.channel),specularIntensityMapUv:Re&&g(_.specularIntensityMap.channel),transmissionMapUv:Ne&&g(_.transmissionMap.channel),thicknessMapUv:F&&g(_.thicknessMap.channel),alphaMapUv:Q&&g(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ht||H),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(ke||Q),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:pe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:Wt&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zt,flipSided:_.side===$t,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let y in _.defines)T.push(y),T.push(_.defines[y]);return _.isRawShaderMaterial===!1&&(m(T,_),S(T,_),T.push(e.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function S(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let T=h[_.type],y;if(T){let C=ln[T];y=Wu.clone(C.uniforms)}else y=_.uniforms;return y}function v(_,T){let y=f.get(T);return y!==void 0?++y.usedTimes:(y=new Wx(e,T,_,o),c.push(y),f.set(T,y)),y}function E(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function w(_){s.remove(_)}function A(){s.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:v,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:A}}function Yx(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function r(a){e.delete(a)}function o(a,s,l){e.get(a)[s]=l}function i(){e=new WeakMap}return{has:n,get:t,remove:r,update:o,dispose:i}}function qx(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Md(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function wd(){let e=[],n=0,t=[],r=[],o=[];function i(){n=0,t.length=0,r.length=0,o.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function s(d,h,g,x,p,m){let S=e[n];return S===void 0?(S={id:d.id,object:d,geometry:h,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},e[n]=S):(S.id=d.id,S.object=d,S.geometry=h,S.material=g,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=p,S.group=m),n++,S}function l(d,h,g,x,p,m,S){S.reversedDepth===!0&&(p=-p);let M=s(d,h,g,x,p,m);g.transmission>0?r.push(M):g.transparent===!0?o.push(M):t.push(M)}function c(d,h,g,x,p,m){let S=s(d,h,g,x,p,m);g.transmission>0?r.unshift(S):g.transparent===!0?o.unshift(S):t.unshift(S)}function f(d,h){t.length>1&&t.sort(d||qx),r.length>1&&r.sort(h||Md),o.length>1&&o.sort(h||Md)}function u(){for(let d=n,h=e.length;d<h;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:r,transparent:o,init:i,push:l,unshift:c,finish:u,sort:f}}function Zx(){let e=new WeakMap;function n(r,o){let i=e.get(r),a;return i===void 0?(a=new wd,e.set(r,[a])):o>=i.length?(a=new wd,i.push(a)):a=i[o],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function jx(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new ye};break;case"SpotLight":t={position:new J,direction:new J,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new J,halfWidth:new J,halfHeight:new J};break}return e[n.id]=t,t}}}function Qx(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var Jx=0;function eS(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function tS(e){let n=new jx,t=Qx(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new J);let o=new J,i=new Jt,a=new Jt;function s(c){let f=0,u=0,d=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let h=0,g=0,x=0,p=0,m=0,S=0,M=0,v=0,E=0,w=0,A=0,_=0,T=0,y=0;c.sort(eS);for(let D=0,U=c.length;D<U;D++){let L=c[D],O=L.color,G=L.intensity,I=L.distance,W=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Sr?W=L.shadow.map.texture:W=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=O.r*G,u+=O.g*G,d+=O.b*G;else if(L.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(L.sh.coefficients[k],G);y++}else if(L.isSunLight){let k=n.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,j=t.get(L);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),r.sunShadow[g]=j,r.sunShadowMap[g]=W;let _e=K.getViewportCount();for(let pe=0;pe<_e;pe++)r.sunShadowMatrix[x+pe]=K.getMatrix(pe),r.sunShadowCascade[x+pe]=K._cascadeData[pe];x+=_e,g++}r.sun[h]=k,h++}else if(L.isDirectionalLight){let k=n.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,j=t.get(L);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,r.directionalShadow[p]=j,r.directionalShadowMap[p]=W,r.directionalShadowMatrix[p]=L.shadow.matrix,E++}r.directional[p]=k,p++}else if(L.isSpotLight){let k=n.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(O).multiplyScalar(G),k.distance=I,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,r.spot[S]=k;let K=L.shadow;if(L.map&&(r.spotLightMap[_]=L.map,_++,K.updateMatrices(L),L.castShadow&&T++),r.spotLightMatrix[S]=K.matrix,L.castShadow){let j=t.get(L);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,r.spotShadow[S]=j,r.spotShadowMap[S]=W,A++}S++}else if(L.isRectAreaLight){let k=n.get(L);k.color.copy(O).multiplyScalar(G),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),r.rectArea[M]=k,M++}else if(L.isPointLight){let k=n.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let K=L.shadow,j=t.get(L);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,r.pointShadow[m]=j,r.pointShadowMap[m]=W,r.pointShadowMatrix[m]=L.shadow.matrix,w++}r.point[m]=k,m++}else if(L.isHemisphereLight){let k=n.get(L);k.skyColor.copy(L.color).multiplyScalar(G),k.groundColor.copy(L.groundColor).multiplyScalar(G),r.hemi[v]=k,v++}}M>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2)),r.ambient[0]=f,r.ambient[1]=u,r.ambient[2]=d;let C=r.hash;(C.sunLength!==h||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==S||C.rectAreaLength!==M||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==A||C.numSpotMaps!==_||C.numLightProbes!==y)&&(r.sun.length=h,r.directional.length=p,r.spot.length=S,r.rectArea.length=M,r.point.length=m,r.hemi.length=v,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=x,r.sunShadowCascade.length=x,r.directionalShadow.length=E,r.directionalShadowMap.length=E,r.directionalShadowMatrix.length=E,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=A,r.spotShadowMap.length=A,r.spotLightMatrix.length=A+_-T,r.spotLightMap.length=_,r.numSpotLightShadowsWithMaps=T,r.numLightProbes=y,C.sunLength=h,C.directionalLength=p,C.pointLength=m,C.spotLength=S,C.rectAreaLength=M,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=A,C.numSpotMaps=_,C.numLightProbes=y,r.version=Jx++)}function l(c,f){let u=0,d=0,h=0,g=0,x=0,p=0,m=f.matrixWorldInverse;for(let S=0,M=c.length;S<M;S++){let v=c[S];if(v.isSunLight){let E=r.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let E=r.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(m),d++}else if(v.isSpotLight){let E=r.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(o),E.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let E=r.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),a.identity(),i.copy(v.matrixWorld),i.premultiply(m),a.extractRotation(i),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let E=r.point[h];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let E=r.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:s,setupView:l,state:r}}function bd(e){let n=new tS(e),t=[],r=[],o=[];function i(d){u.camera=d,t.length=0,r.length=0,o.length=0}function a(d){t.push(d)}function s(d){r.push(d)}function l(d){o.push(d)}function c(){n.setup(t)}function f(d){n.setupView(t,d)}let u={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:u,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:s,pushLightProbeGrid:l}}function nS(e){let n=new WeakMap;function t(o,i=0){let a=n.get(o),s;return a===void 0?(s=new bd(e),n.set(o,[s])):i>=a.length?(s=new bd(e),a.push(s)):s=a[i],s}function r(){n=new WeakMap}return{get:t,dispose:r}}var rS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oS=`uniform sampler2D shadow_pass;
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
}`,iS=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],aS=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Td=new Jt,Oo=new J,ul=new J;function sS(e,n,t){let r=new Ys,o=new et,i=new et,a=new Rt,s=new Ni,l=new $u,c={},f=t.maxTextureSize,u={[$r]:$t,[$t]:$r,[Zt]:Zt},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:rS,fragmentShader:oS}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let m=this.type;this.render=function(w,A,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Of&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let T=e.getRenderTarget(),y=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),D=e.state;D.setBlending(An),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==this.type;U&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=w.length;L<O;L++){let G=w[L],I=G.shadow;if(I===void 0){Qe("WebGLShadowMap:",G,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;o.copy(I.mapSize);let W=I.getFrameExtents();o.multiply(W),i.copy(I.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(i.x=Math.floor(f/W.x),o.x=i.x*W.x,I.mapSize.x=i.x),o.y>f&&(i.y=Math.floor(f/W.y),o.y=i.y*W.y,I.mapSize.y=i.y));let k=e.state.buffers.depth.getReversed();if(I.camera._reversedDepth=k,I.map===null||U===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Xr){if(G.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new an(o.x,o.y,{format:Sr,type:Rn,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),I.map.texture.name=G.name+".shadowMap",I.map.depthTexture=new Io(o.x,o.y,On),I.map.depthTexture.name=G.name+".shadowMapDepth",I.map.depthTexture.format=vr,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=qn,I.map.depthTexture.magFilter=qn}else G.isPointLight?(I.map=new Gi(o.x),I.map.depthTexture=new Vu(o.x,Zn)):(I.map=new an(o.x,o.y),I.map.depthTexture=new Io(o.x,o.y,Zn)),I.map.depthTexture.name=G.name+".shadowMap",I.map.depthTexture.format=vr,this.type===Ro?(I.map.depthTexture.compareFunction=k?Ci:yi,I.map.depthTexture.minFilter=Mt,I.map.depthTexture.magFilter=Mt):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=qn,I.map.depthTexture.magFilter=qn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==o.x||I.map.height!==o.y)&&I.map.setSize(o.x,o.y);let K=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();G.isPointLight!==!0&&I.updateMatrices(G,_);for(let j=0;j<K;j++){let _e=I.getCamera(j);if(G.isPointLight){let pe=I.camera,Le=I.matrix,Ge=G.distance||pe.far;Ge!==pe.far&&(pe.far=Ge,pe.updateProjectionMatrix()),Oo.setFromMatrixPosition(G.matrixWorld),pe.position.copy(Oo),ul.copy(pe.position),ul.add(iS[j]),pe.up.copy(aS[j]),pe.lookAt(ul),pe.updateMatrixWorld(),Le.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Td.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Td,pe.coordinateSystem,pe.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)e.setRenderTarget(I.map,j),e.clear();else{j===0&&(e.setRenderTarget(I.map),e.clear());let pe=I.getViewport(j);a.set(i.x*pe.x,i.y*pe.y,i.x*pe.z,i.y*pe.w),D.viewport(a)}r=I.getFrustum(j),v(A,_,_e,G,this.type)}I.isPointLightShadow!==!0&&this.type===Xr&&S(I,_),I.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(T,y,C)};function S(w,A){let _=n.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new an(o.x,o.y,{format:Sr,type:Rn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(A,null,_,d,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(A,null,_,h,x,null)}function M(w,A,_,T){let y=null,C=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=_.isPointLight===!0?l:s,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=y.uuid,U=A.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let O=L[U];O===void 0&&(O=y.clone(),L[U]=O,A.addEventListener("dispose",E)),y=O}if(y.visible=A.visible,y.wireframe=A.wireframe,T===Xr?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,_.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=e.properties.get(y);D.light=_}return y}function v(w,A,_,T,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Xr)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let U=n.update(w),L=w.material;if(Array.isArray(L)){let O=U.groups;for(let G=0,I=O.length;G<I;G++){let W=O[G],k=L[W.materialIndex];if(k&&k.visible){let K=M(w,k,T,y);w.onBeforeShadow(e,w,A,_,U,K,W),e.renderBufferDirect(_,null,U,K,w,W),w.onAfterShadow(e,w,A,_,U,K,W)}}}else if(L.visible){let O=M(w,L,T,y);w.onBeforeShadow(e,w,A,_,U,O,null),e.renderBufferDirect(_,null,U,O,w,null),w.onAfterShadow(e,w,A,_,U,O,null)}}let D=w.children;for(let U=0,L=D.length;U<L;U++)v(D[U],A,_,T,y)}function E(w){w.target.removeEventListener("dispose",E);for(let _ in c){let T=c[_],y=w.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}function lS(e,n){function t(){let F=!1,se=new Rt,Q=null,le=new Rt(0,0,0,0);return{setMask:function(me){Q!==me&&!F&&(e.colorMask(me,me,me,me),Q=me)},setLocked:function(me){F=me},setClear:function(me,ne,Ae,Me,lt){lt===!0&&(me*=Me,ne*=Me,Ae*=Me),se.set(me,ne,Ae,Me),le.equals(se)===!1&&(e.clearColor(me,ne,Ae,Me),le.copy(se))},reset:function(){F=!1,Q=null,le.set(-1,0,0,0)}}}function r(){let F=!1,se=!1,Q=null,le=null,me=null;return{setReversed:function(ne){if(se!==ne){let Ae=n.get("EXT_clip_control");ne?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=ne;let Me=me;me=null,this.setClear(Me)}},getReversed:function(){return se},setTest:function(ne){ne?te(e.DEPTH_TEST):xe(e.DEPTH_TEST)},setMask:function(ne){Q!==ne&&!F&&(e.depthMask(ne),Q=ne)},setFunc:function(ne){if(se&&(ne=Iu[ne]),le!==ne){switch(ne){case ou:e.depthFunc(e.NEVER);break;case iu:e.depthFunc(e.ALWAYS);break;case au:e.depthFunc(e.LESS);break;case Ya:e.depthFunc(e.LEQUAL);break;case su:e.depthFunc(e.EQUAL);break;case lu:e.depthFunc(e.GEQUAL);break;case cu:e.depthFunc(e.GREATER);break;case fu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=ne}},setLocked:function(ne){F=ne},setClear:function(ne){me!==ne&&(me=ne,se&&(ne=1-ne),e.clearDepth(ne))},reset:function(){F=!1,Q=null,le=null,me=null,se=!1}}}function o(){let F=!1,se=null,Q=null,le=null,me=null,ne=null,Ae=null,Me=null,lt=null;return{setTest:function(Ze){F||(Ze?te(e.STENCIL_TEST):xe(e.STENCIL_TEST))},setMask:function(Ze){se!==Ze&&!F&&(e.stencilMask(Ze),se=Ze)},setFunc:function(Ze,mn,bn){(Q!==Ze||le!==mn||me!==bn)&&(e.stencilFunc(Ze,mn,bn),Q=Ze,le=mn,me=bn)},setOp:function(Ze,mn,bn){(ne!==Ze||Ae!==mn||Me!==bn)&&(e.stencilOp(Ze,mn,bn),ne=Ze,Ae=mn,Me=bn)},setLocked:function(Ze){F=Ze},setClear:function(Ze){lt!==Ze&&(e.clearStencil(Ze),lt=Ze)},reset:function(){F=!1,se=null,Q=null,le=null,me=null,ne=null,Ae=null,Me=null,lt=null}}}let i=new t,a=new r,s=new o,l=new WeakMap,c=new WeakMap,f={},u={},d={},h=new WeakMap,g=[],x=null,p=!1,m=null,S=null,M=null,v=null,E=null,w=null,A=null,_=new ye(0,0,0),T=0,y=!1,C=null,D=null,U=null,L=null,O=null,G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,W=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),I=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),I=W>=2);let K=null,j={},_e=e.getParameter(e.SCISSOR_BOX),pe=e.getParameter(e.VIEWPORT),Le=new Rt().fromArray(_e),Ge=new Rt().fromArray(pe);function Be(F,se,Q,le){let me=new Uint8Array(4),ne=e.createTexture();e.bindTexture(F,ne),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<Q;Ae++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,me):e.texImage2D(se+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,me);return ne}let Y={};Y[e.TEXTURE_2D]=Be(e.TEXTURE_2D,e.TEXTURE_2D,1),Y[e.TEXTURE_CUBE_MAP]=Be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[e.TEXTURE_2D_ARRAY]=Be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Y[e.TEXTURE_3D]=Be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),s.setClear(0),te(e.DEPTH_TEST),a.setFunc(Ya),We(!1),ht(Wa),te(e.CULL_FACE),qe(An);function te(F){f[F]!==!0&&(e.enable(F),f[F]=!0)}function xe(F){f[F]!==!1&&(e.disable(F),f[F]=!1)}function Ue(F,se){return d[F]!==se?(e.bindFramebuffer(F,se),d[F]=se,F===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=se),F===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=se),!0):!1}function fe(F,se){let Q=g,le=!1;if(F){Q=h.get(se),Q===void 0&&(Q=[],h.set(se,Q));let me=F.textures;if(Q.length!==me.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Ae=me.length;ne<Ae;ne++)Q[ne]=e.COLOR_ATTACHMENT0+ne;Q.length=me.length,le=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,le=!0);le&&e.drawBuffers(Q)}function ke(F){return x!==F?(e.useProgram(F),x=F,!0):!1}let At={[Kr]:e.FUNC_ADD,[Bf]:e.FUNC_SUBTRACT,[Gf]:e.FUNC_REVERSE_SUBTRACT};At[kf]=e.MIN,At[zf]=e.MAX;let ze={[Vf]:e.ZERO,[Wf]:e.ONE,[Xf]:e.SRC_COLOR,[Kf]:e.SRC_ALPHA,[Jf]:e.SRC_ALPHA_SATURATE,[jf]:e.DST_COLOR,[qf]:e.DST_ALPHA,[$f]:e.ONE_MINUS_SRC_COLOR,[Yf]:e.ONE_MINUS_SRC_ALPHA,[Qf]:e.ONE_MINUS_DST_COLOR,[Zf]:e.ONE_MINUS_DST_ALPHA,[eu]:e.CONSTANT_COLOR,[tu]:e.ONE_MINUS_CONSTANT_COLOR,[nu]:e.CONSTANT_ALPHA,[ru]:e.ONE_MINUS_CONSTANT_ALPHA};function qe(F,se,Q,le,me,ne,Ae,Me,lt,Ze){if(F===An){p===!0&&(xe(e.BLEND),p=!1);return}if(p===!1&&(te(e.BLEND),p=!0),F!==Hf){if(F!==m||Ze!==y){if((S!==Kr||E!==Kr)&&(e.blendEquation(e.FUNC_ADD),S=Kr,E=Kr),Ze)switch(F){case yo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Xa:e.blendFunc(e.ONE,e.ONE);break;case $a:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ka:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ft("WebGLState: Invalid blending: ",F);break}else switch(F){case yo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Xa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $a:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ka:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",F);break}M=null,v=null,w=null,A=null,_.set(0,0,0),T=0,m=F,y=Ze}return}me=me||se,ne=ne||Q,Ae=Ae||le,(se!==S||me!==E)&&(e.blendEquationSeparate(At[se],At[me]),S=se,E=me),(Q!==M||le!==v||ne!==w||Ae!==A)&&(e.blendFuncSeparate(ze[Q],ze[le],ze[ne],ze[Ae]),M=Q,v=le,w=ne,A=Ae),(Me.equals(_)===!1||lt!==T)&&(e.blendColor(Me.r,Me.g,Me.b,lt),_.copy(Me),T=lt),m=F,y=!1}function st(F,se){F.side===Zt?xe(e.CULL_FACE):te(e.CULL_FACE);let Q=F.side===$t;se&&(Q=!Q),We(Q),F.blending===yo&&F.transparent===!1?qe(An):qe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),i.setMask(F.colorWrite);let le=F.stencilWrite;s.setTest(le),le&&(s.setMask(F.stencilWriteMask),s.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),s.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Wt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function We(F){C!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),C=F)}function ht(F){F!==Nf?(te(e.CULL_FACE),F!==D&&(F===Wa?e.cullFace(e.BACK):F===Ff?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xe(e.CULL_FACE),D=F}function Lt(F){F!==U&&(I&&e.lineWidth(F),U=F)}function Wt(F,se,Q){F?(te(e.POLYGON_OFFSET_FILL),(L!==se||O!==Q)&&(L=se,O=Q,a.getReversed()&&(se=-se),e.polygonOffset(se,Q))):xe(e.POLYGON_OFFSET_FILL)}function gt(F){F?te(e.SCISSOR_TEST):xe(e.SCISSOR_TEST)}function xt(F){F===void 0&&(F=e.TEXTURE0+G-1),K!==F&&(e.activeTexture(F),K=F)}function H(F,se,Q){Q===void 0&&(K===null?Q=e.TEXTURE0+G-1:Q=K);let le=j[Q];le===void 0&&(le={type:void 0,texture:void 0},j[Q]=le),(le.type!==F||le.texture!==se)&&(K!==Q&&(e.activeTexture(Q),K=Q),e.bindTexture(F,se||Y[F]),le.type=F,le.texture=se)}function Ft(){let F=j[K];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Je(){try{e.compressedTexImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function P(){try{e.compressedTexImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function b(){try{e.texSubImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function B(){try{e.texSubImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function q(){try{e.compressedTexSubImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function re(){try{e.texStorage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function oe(){try{e.texStorage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function Z(){try{e.texImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function ee(){try{e.texImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function ie(F){return u[F]!==void 0?u[F]:e.getParameter(F)}function be(F,se){u[F]!==se&&(e.pixelStorei(F,se),u[F]=se)}function ue(F){Le.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),Le.copy(F))}function ae(F){Ge.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),Ge.copy(F))}function Te(F,se){let Q=c.get(se);Q===void 0&&(Q=new WeakMap,c.set(se,Q));let le=Q.get(F);le===void 0&&(le=e.getUniformBlockIndex(se,F.name),Q.set(F,le))}function Re(F,se){let le=c.get(se).get(F);l.get(se)!==le&&(e.uniformBlockBinding(se,le,F.__bindingPointIndex),l.set(se,le))}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},u={},K=null,j={},d={},h=new WeakMap,g=[],x=null,p=!1,m=null,S=null,M=null,v=null,E=null,w=null,A=null,_=new ye(0,0,0),T=0,y=!1,C=null,D=null,U=null,L=null,O=null,Le.set(0,0,e.canvas.width,e.canvas.height),Ge.set(0,0,e.canvas.width,e.canvas.height),i.reset(),a.reset(),s.reset()}return{buffers:{color:i,depth:a,stencil:s},enable:te,disable:xe,bindFramebuffer:Ue,drawBuffers:fe,useProgram:ke,setBlending:qe,setMaterial:st,setFlipSided:We,setCullFace:ht,setLineWidth:Lt,setPolygonOffset:Wt,setScissorTest:gt,activeTexture:xt,bindTexture:H,unbindTexture:Ft,compressedTexImage2D:Je,compressedTexImage3D:P,texImage2D:Z,texImage3D:ee,pixelStorei:be,getParameter:ie,updateUBOMapping:Te,uniformBlockBinding:Re,texStorage2D:re,texStorage3D:oe,texSubImage2D:b,texSubImage3D:B,compressedTexSubImage2D:X,compressedTexSubImage3D:q,scissor:ue,viewport:ae,reset:Ne}}function cS(e,n,t,r,o,i,a){let s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,f=new WeakMap,u=new Set,d,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,b){return g?new OffscreenCanvas(P,b):Cu("canvas")}function p(P,b,B){let X=1,q=Je(P);if((q.width>B||q.height>B)&&(X=B/Math.max(q.width,q.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let re=Math.floor(X*q.width),oe=Math.floor(X*q.height);d===void 0&&(d=x(re,oe));let Z=b?x(re,oe):d;return Z.width=re,Z.height=oe,Z.getContext("2d").drawImage(P,0,0,re,oe),Qe("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+re+"x"+oe+")."),Z}else return"data"in P&&Qe("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),P;return P}function m(P){return P.generateMipmaps}function S(P){e.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(P,b,B,X,q,re=!1){if(P!==null){if(e[P]!==void 0)return e[P];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let oe;X&&(oe=n.get("EXT_texture_norm16"),oe||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===e.RED&&(B===e.FLOAT&&(Z=e.R32F),B===e.HALF_FLOAT&&(Z=e.R16F),B===e.UNSIGNED_BYTE&&(Z=e.R8),B===e.UNSIGNED_SHORT&&oe&&(Z=oe.R16_EXT),B===e.SHORT&&oe&&(Z=oe.R16_SNORM_EXT)),b===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(Z=e.R8UI),B===e.UNSIGNED_SHORT&&(Z=e.R16UI),B===e.UNSIGNED_INT&&(Z=e.R32UI),B===e.BYTE&&(Z=e.R8I),B===e.SHORT&&(Z=e.R16I),B===e.INT&&(Z=e.R32I)),b===e.RG&&(B===e.FLOAT&&(Z=e.RG32F),B===e.HALF_FLOAT&&(Z=e.RG16F),B===e.UNSIGNED_BYTE&&(Z=e.RG8),B===e.UNSIGNED_SHORT&&oe&&(Z=oe.RG16_EXT),B===e.SHORT&&oe&&(Z=oe.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(Z=e.RG8UI),B===e.UNSIGNED_SHORT&&(Z=e.RG16UI),B===e.UNSIGNED_INT&&(Z=e.RG32UI),B===e.BYTE&&(Z=e.RG8I),B===e.SHORT&&(Z=e.RG16I),B===e.INT&&(Z=e.RG32I)),b===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),B===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),B===e.UNSIGNED_INT&&(Z=e.RGB32UI),B===e.BYTE&&(Z=e.RGB8I),B===e.SHORT&&(Z=e.RGB16I),B===e.INT&&(Z=e.RGB32I)),b===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),B===e.UNSIGNED_INT&&(Z=e.RGBA32UI),B===e.BYTE&&(Z=e.RGBA8I),B===e.SHORT&&(Z=e.RGBA16I),B===e.INT&&(Z=e.RGBA32I)),b===e.RGB&&(B===e.UNSIGNED_SHORT&&oe&&(Z=oe.RGB16_EXT),B===e.SHORT&&oe&&(Z=oe.RGB16_SNORM_EXT),B===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),b===e.RGBA){let ee=re?Gs:pt.getTransfer(q);B===e.FLOAT&&(Z=e.RGBA32F),B===e.HALF_FLOAT&&(Z=e.RGBA16F),B===e.UNSIGNED_BYTE&&(Z=ee===at?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT&&oe&&(Z=oe.RGBA16_EXT),B===e.SHORT&&oe&&(Z=oe.RGBA16_SNORM_EXT),B===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Z}function E(P,b){let B;return P?b===null||b===Zn||b===qr?B=e.DEPTH24_STENCIL8:b===On?B=e.DEPTH32F_STENCIL8:b===Lo&&(B=e.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zn||b===qr?B=e.DEPTH_COMPONENT24:b===On?B=e.DEPTH_COMPONENT32F:b===Lo&&(B=e.DEPTH_COMPONENT16),B}function w(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==qn&&P.minFilter!==Mt?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){let b=P.target;b.removeEventListener("dispose",A),T(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&u.delete(b)}function _(P){let b=P.target;b.removeEventListener("dispose",_),C(b)}function T(P){let b=r.get(P);if(b.__webglInit===void 0)return;let B=P.source,X=h.get(B);if(X){let q=X[b.__cacheKey];q.usedTimes--,q.usedTimes===0&&y(P),Object.keys(X).length===0&&h.delete(B)}r.remove(P)}function y(P){let b=r.get(P);e.deleteTexture(b.__webglTexture);let B=P.source,X=h.get(B);delete X[b.__cacheKey],a.memory.textures--}function C(P){let b=r.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),r.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(b.__webglFramebuffer[X]))for(let q=0;q<b.__webglFramebuffer[X].length;q++)e.deleteFramebuffer(b.__webglFramebuffer[X][q]);else e.deleteFramebuffer(b.__webglFramebuffer[X]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[X])}else{if(Array.isArray(b.__webglFramebuffer))for(let X=0;X<b.__webglFramebuffer.length;X++)e.deleteFramebuffer(b.__webglFramebuffer[X]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let X=0;X<b.__webglColorRenderbuffer.length;X++)b.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[X]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=P.textures;for(let X=0,q=B.length;X<q;X++){let re=r.get(B[X]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),a.memory.textures--),r.remove(B[X])}r.remove(P)}let D=0;function U(){D=0}function L(){return D}function O(P){D=P}function G(){let P=D;return P>=o.maxTextures&&Qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+o.maxTextures),D+=1,P}function I(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function W(P,b){let B=r.get(P);if(P.isVideoTexture&&H(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let X=P.image;if(X===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(B,P,b);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+b)}function k(P,b){let B=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){xe(B,P,b);return}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+b)}function K(P,b){let B=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){xe(B,P,b);return}t.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+b)}function j(P,b){let B=r.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&B.__version!==P.version){Ue(B,P,b);return}t.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+b)}let _e={[_n]:e.REPEAT,[xi]:e.CLAMP_TO_EDGE,[pu]:e.MIRRORED_REPEAT},pe={[qn]:e.NEAREST,[mu]:e.NEAREST_MIPMAP_NEAREST,[Po]:e.NEAREST_MIPMAP_LINEAR,[Mt]:e.LINEAR,[Si]:e.LINEAR_MIPMAP_NEAREST,[jt]:e.LINEAR_MIPMAP_LINEAR},Le={[wu]:e.NEVER,[yu]:e.ALWAYS,[bu]:e.LESS,[yi]:e.LEQUAL,[Tu]:e.EQUAL,[Ci]:e.GEQUAL,[Au]:e.GREATER,[Ru]:e.NOTEQUAL};function Ge(P,b){if(b.type===On&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===Mt||b.magFilter===Si||b.magFilter===Po||b.magFilter===jt||b.minFilter===Mt||b.minFilter===Si||b.minFilter===Po||b.minFilter===jt)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,_e[b.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,_e[b.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,_e[b.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,pe[b.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,pe[b.minFilter]),b.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qn||b.minFilter!==Po&&b.minFilter!==jt||b.type===On&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){let B=n.get("EXT_texture_filter_anisotropic");e.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function Be(P,b){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));let X=b.source,q=h.get(X);q===void 0&&(q={},h.set(X,q));let re=I(b);if(re!==P.__cacheKey){q[re]===void 0&&(q[re]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,B=!0),q[re].usedTimes++;let oe=q[P.__cacheKey];oe!==void 0&&(q[P.__cacheKey].usedTimes--,oe.usedTimes===0&&y(b)),P.__cacheKey=re,P.__webglTexture=q[re].texture}return B}function Y(P,b,B){return Math.floor(Math.floor(P/B)/b)}function te(P,b,B,X){let re=P.updateRanges;if(re.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,B,X,b.data);else{re.sort((be,ue)=>be.start-ue.start);let oe=0;for(let be=1;be<re.length;be++){let ue=re[oe],ae=re[be],Te=ue.start+ue.count,Re=Y(ae.start,b.width,4),Ne=Y(ue.start,b.width,4);ae.start<=Te+1&&Re===Ne&&Y(ae.start+ae.count-1,b.width,4)===Re?ue.count=Math.max(ue.count,ae.start+ae.count-ue.start):(++oe,re[oe]=ae)}re.length=oe+1;let Z=t.getParameter(e.UNPACK_ROW_LENGTH),ee=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let be=0,ue=re.length;be<ue;be++){let ae=re[be],Te=Math.floor(ae.start/4),Re=Math.ceil(ae.count/4),Ne=Te%b.width,F=Math.floor(Te/b.width),se=Re,Q=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,Ne),t.pixelStorei(e.UNPACK_SKIP_ROWS,F),t.texSubImage2D(e.TEXTURE_2D,0,Ne,F,se,Q,B,X,b.data)}P.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,Z),t.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function xe(P,b,B){let X=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=e.TEXTURE_3D);let q=Be(P,b),re=b.source;t.bindTexture(X,P.__webglTexture,e.TEXTURE0+B);let oe=r.get(re);if(re.version!==oe.__version||q===!0){if(t.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Q=pt.getPrimaries(pt.workingColorSpace),le=b.colorSpace===vn?null:pt.getPrimaries(b.colorSpace),me=b.colorSpace===vn||Q===le?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=p(b.image,!1,o.maxTextureSize);ee=Ft(b,ee);let ie=i.convert(b.format,b.colorSpace),be=i.convert(b.type),ue=v(b.internalFormat,ie,be,b.normalized,b.colorSpace,b.isVideoTexture);Ge(X,b);let ae,Te=b.mipmaps,Re=b.isVideoTexture!==!0,Ne=oe.__version===void 0||q===!0,F=re.dataReady,se=w(b,ee);if(b.isDepthTexture)ue=E(b.format===xr,b.type),Ne&&(Re?t.texStorage2D(e.TEXTURE_2D,1,ue,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,ue,ee.width,ee.height,0,ie,be,null));else if(b.isDataTexture)if(Te.length>0){Re&&Ne&&t.texStorage2D(e.TEXTURE_2D,se,ue,Te[0].width,Te[0].height);for(let Q=0,le=Te.length;Q<le;Q++)ae=Te[Q],Re?F&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,ie,be,ae.data):t.texImage2D(e.TEXTURE_2D,Q,ue,ae.width,ae.height,0,ie,be,ae.data);b.generateMipmaps=!1}else Re?(Ne&&t.texStorage2D(e.TEXTURE_2D,se,ue,ee.width,ee.height),F&&te(b,ee,ie,be)):t.texImage2D(e.TEXTURE_2D,0,ue,ee.width,ee.height,0,ie,be,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&Ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,ue,Te[0].width,Te[0].height,ee.depth);for(let Q=0,le=Te.length;Q<le;Q++)if(ae=Te[Q],b.format!==on)if(ie!==null)if(Re){if(F)if(b.layerUpdates.size>0){let me=nl(ae.width,ae.height,b.format,b.type);for(let ne of b.layerUpdates){let Ae=ae.data.subarray(ne*me/ae.data.BYTES_PER_ELEMENT,(ne+1)*me/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,ne,ae.width,ae.height,1,ie,Ae)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,ee.depth,ie,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,ue,ae.width,ae.height,ee.depth,0,ae.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?F&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,ee.depth,ie,be,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Q,ue,ae.width,ae.height,ee.depth,0,ie,be,ae.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&Ne&&t.texStorage2D(e.TEXTURE_2D,se,ue,Te[0].width,Te[0].height);for(let Q=0,le=Te.length;Q<le;Q++)ae=Te[Q],b.format!==on?ie!==null?Re?F&&t.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,ie,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,Q,ue,ae.width,ae.height,0,ae.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?F&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ae.width,ae.height,ie,be,ae.data):t.texImage2D(e.TEXTURE_2D,Q,ue,ae.width,ae.height,0,ie,be,ae.data)}else if(b.isDataArrayTexture)if(Re){if(Ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,se,ue,ee.width,ee.height,ee.depth),F)if(b.layerUpdates.size>0){let Q=nl(ee.width,ee.height,b.format,b.type);for(let le of b.layerUpdates){let me=ee.data.subarray(le*Q/ee.data.BYTES_PER_ELEMENT,(le+1)*Q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,le,ee.width,ee.height,1,ie,be,me)}b.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ie,be,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,ue,ee.width,ee.height,ee.depth,0,ie,be,ee.data);else if(b.isData3DTexture)Re?(Ne&&t.texStorage3D(e.TEXTURE_3D,se,ue,ee.width,ee.height,ee.depth),F&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ie,be,ee.data)):t.texImage3D(e.TEXTURE_3D,0,ue,ee.width,ee.height,ee.depth,0,ie,be,ee.data);else if(b.isFramebufferTexture){if(Ne)if(Re)t.texStorage2D(e.TEXTURE_2D,se,ue,ee.width,ee.height);else{let Q=ee.width,le=ee.height;for(let me=0;me<se;me++)t.texImage2D(e.TEXTURE_2D,me,ue,Q,le,0,ie,be,null),Q>>=1,le>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let Q=e.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),ee.parentNode!==Q){Q.appendChild(ee),u.add(b),Q.onpaint=le=>{let me=le.changedElements;for(let ne of u)me.includes(ne.image)&&(ne.needsUpdate=!0)},Q.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,ee);else{let me=e.RGBA,ne=e.RGBA,Ae=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,me,ne,Ae,ee)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Re&&Ne){let Q=Je(Te[0]);t.texStorage2D(e.TEXTURE_2D,se,ue,Q.width,Q.height)}for(let Q=0,le=Te.length;Q<le;Q++)ae=Te[Q],Re?F&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ie,be,ae):t.texImage2D(e.TEXTURE_2D,Q,ue,ie,be,ae);b.generateMipmaps=!1}else if(Re){if(Ne){let Q=Je(ee);t.texStorage2D(e.TEXTURE_2D,se,ue,Q.width,Q.height)}F&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,be,ee)}else t.texImage2D(e.TEXTURE_2D,0,ue,ie,be,ee);m(b)&&S(X),oe.__version=re.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ue(P,b,B){if(b.image.length!==6)return;let X=Be(P,b),q=b.source;t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+B);let re=r.get(q);if(q.version!==re.__version||X===!0){t.activeTexture(e.TEXTURE0+B);let oe=pt.getPrimaries(pt.workingColorSpace),Z=b.colorSpace===vn?null:pt.getPrimaries(b.colorSpace),ee=b.colorSpace===vn||oe===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ie=b.isCompressedTexture||b.image[0].isCompressedTexture,be=b.image[0]&&b.image[0].isDataTexture,ue=[];for(let ne=0;ne<6;ne++)!ie&&!be?ue[ne]=p(b.image[ne],!0,o.maxCubemapSize):ue[ne]=be?b.image[ne].image:b.image[ne],ue[ne]=Ft(b,ue[ne]);let ae=ue[0],Te=i.convert(b.format,b.colorSpace),Re=i.convert(b.type),Ne=v(b.internalFormat,Te,Re,b.normalized,b.colorSpace),F=b.isVideoTexture!==!0,se=re.__version===void 0||X===!0,Q=q.dataReady,le=w(b,ae);Ge(e.TEXTURE_CUBE_MAP,b);let me;if(ie){F&&se&&t.texStorage2D(e.TEXTURE_CUBE_MAP,le,Ne,ae.width,ae.height);for(let ne=0;ne<6;ne++){me=ue[ne].mipmaps;for(let Ae=0;Ae<me.length;Ae++){let Me=me[Ae];b.format!==on?Te!==null?F?Q&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,Te,Me.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,Ne,Me.width,Me.height,0,Me.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,Te,Re,Me.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,Ne,Me.width,Me.height,0,Te,Re,Me.data)}}}else{if(me=b.mipmaps,F&&se){me.length>0&&le++;let ne=Je(ue[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,le,Ne,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(be){F?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ue[ne].width,ue[ne].height,Te,Re,ue[ne].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ne,ue[ne].width,ue[ne].height,0,Te,Re,ue[ne].data);for(let Ae=0;Ae<me.length;Ae++){let lt=me[Ae].image[ne].image;F?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,lt.width,lt.height,Te,Re,lt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,Ne,lt.width,lt.height,0,Te,Re,lt.data)}}else{F?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Te,Re,ue[ne]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ne,Te,Re,ue[ne]);for(let Ae=0;Ae<me.length;Ae++){let Me=me[Ae];F?Q&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,Te,Re,Me.image[ne]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,Ne,Te,Re,Me.image[ne])}}}m(b)&&S(e.TEXTURE_CUBE_MAP),re.__version=q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function fe(P,b,B,X,q,re){let oe=i.convert(B.format,B.colorSpace),Z=i.convert(B.type),ee=v(B.internalFormat,oe,Z,B.normalized,B.colorSpace),ie=r.get(b),be=r.get(B);if(be.__renderTarget=b,!ie.__hasExternalTextures){let ue=Math.max(1,b.width>>re),ae=Math.max(1,b.height>>re);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?t.texImage3D(q,re,ee,ue,ae,b.depth,0,oe,Z,null):t.texImage2D(q,re,ee,ue,ae,0,oe,Z,null)}t.bindFramebuffer(e.FRAMEBUFFER,P),xt(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,X,q,be.__webglTexture,0,gt(b)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,X,q,be.__webglTexture,re),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(P,b,B){if(e.bindRenderbuffer(e.RENDERBUFFER,P),b.depthBuffer){let X=b.depthTexture,q=X&&X.isDepthTexture?X.type:null,re=E(b.stencilBuffer,q),oe=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xt(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt(b),re,b.width,b.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,gt(b),re,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,re,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,P)}else{let X=b.textures;for(let q=0;q<X.length;q++){let re=X[q],oe=i.convert(re.format,re.colorSpace),Z=i.convert(re.type),ee=v(re.internalFormat,oe,Z,re.normalized,re.colorSpace);xt(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt(b),ee,b.width,b.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,gt(b),ee,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ee,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function At(P,b,B){let X=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=r.get(b.depthTexture);if(q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X){if(q.__webglInit===void 0&&(q.__webglInit=!0,b.depthTexture.addEventListener("dispose",A)),q.__webglTexture===void 0){q.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),Ge(e.TEXTURE_CUBE_MAP,b.depthTexture);let ie=i.convert(b.depthTexture.format),be=i.convert(b.depthTexture.type),ue;b.depthTexture.format===vr?ue=e.DEPTH_COMPONENT24:b.depthTexture.format===xr&&(ue=e.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ue,b.width,b.height,0,ie,be,null)}}else W(b.depthTexture,0);let re=q.__webglTexture,oe=gt(b),Z=X?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,ee=b.depthTexture.format===xr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===vr)xt(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Z,re,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,ee,Z,re,0);else if(b.depthTexture.format===xr)xt(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Z,re,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,ee,Z,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(P){let b=r.get(P),B=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let X=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",q)};X.addEventListener("dispose",q),b.__depthDisposeCallback=q}b.__boundDepthTexture=X}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let X=0;X<6;X++)At(b.__webglFramebuffer[X],P,X);else{let X=P.texture.mipmaps;X&&X.length>0?At(b.__webglFramebuffer[0],P,0):At(b.__webglFramebuffer,P,0)}else if(B){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=e.createRenderbuffer(),ke(b.__webglDepthbuffer[X],P,!1);else{let q=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer[X];e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,re)}}else{let X=P.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),ke(b.__webglDepthbuffer,P,!1);else{let q=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,re)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(P,b,B){let X=r.get(P);b!==void 0&&fe(X.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&ze(P)}function st(P){let b=P.texture,B=r.get(P),X=r.get(b);P.addEventListener("dispose",_);let q=P.textures,re=P.isWebGLCubeRenderTarget===!0,oe=q.length>1;if(oe||(X.__webglTexture===void 0&&(X.__webglTexture=e.createTexture()),X.__version=b.version,a.memory.textures++),re){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let ee=0;ee<b.mipmaps.length;ee++)B.__webglFramebuffer[Z][ee]=e.createFramebuffer()}else B.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[Z]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(oe)for(let Z=0,ee=q.length;Z<ee;Z++){let ie=r.get(q[Z]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),a.memory.textures++)}if(P.samples>0&&xt(P)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<q.length;Z++){let ee=q[Z];B.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ie=i.convert(ee.format,ee.colorSpace),be=i.convert(ee.type),ue=v(ee.internalFormat,ie,be,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),ae=gt(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,ae,ue,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),ke(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(re){t.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture),Ge(e.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)fe(B.__webglFramebuffer[Z][ee],P,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else fe(B.__webglFramebuffer[Z],P,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);m(b)&&S(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let Z=0,ee=q.length;Z<ee;Z++){let ie=q[Z],be=r.get(ie),ue=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ue,be.__webglTexture),Ge(ue,ie),fe(B.__webglFramebuffer,P,ie,e.COLOR_ATTACHMENT0+Z,ue,0),m(ie)&&S(ue)}t.unbindTexture()}else{let Z=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Z,X.__webglTexture),Ge(Z,b),b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)fe(B.__webglFramebuffer[ee],P,b,e.COLOR_ATTACHMENT0,Z,ee);else fe(B.__webglFramebuffer,P,b,e.COLOR_ATTACHMENT0,Z,0);m(b)&&S(Z),t.unbindTexture()}P.depthBuffer&&ze(P)}function We(P){let b=P.textures;for(let B=0,X=b.length;B<X;B++){let q=b[B];if(m(q)){let re=M(P),oe=r.get(q).__webglTexture;t.bindTexture(re,oe),S(re),t.unbindTexture()}}}let ht=[],Lt=[];function Wt(P){if(P.samples>0){if(xt(P)===!1){let b=P.textures,B=P.width,X=P.height,q=e.COLOR_BUFFER_BIT,re=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=r.get(P),Z=b.length>1;if(Z)for(let ie=0;ie<b.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let ee=P.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ie=0;ie<b.length;ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,oe.__webglColorRenderbuffer[ie]);let be=r.get(b[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,be,0)}e.blitFramebuffer(0,0,B,X,0,0,B,X,q,e.NEAREST),l===!0&&(ht.length=0,Lt.length=0,ht.push(e.COLOR_ATTACHMENT0+ie),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(ht.push(re),Lt.push(re),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Lt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let ie=0;ie<b.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,oe.__webglColorRenderbuffer[ie]);let be=r.get(b[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,be,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function gt(P){return Math.min(o.maxSamples,P.samples)}function xt(P){let b=r.get(P);return P.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function H(P){let b=a.render.frame;f.get(P)!==b&&(f.set(P,b),P.update())}function Ft(P,b){let B=P.colorSpace,X=P.format,q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Bs&&B!==vn&&(pt.getTransfer(B)===at?(X!==on||q!==Qt)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",B)),b}function Je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=U,this.getTextureUnits=L,this.setTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=qe,this.setupRenderTarget=st,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function fS(e,n){function t(r,o=vn){let i,a=pt.getTransfer(o);if(r===Qt)return e.UNSIGNED_BYTE;if(r===rs)return e.UNSIGNED_SHORT_4_4_4_4;if(r===os)return e.UNSIGNED_SHORT_5_5_5_1;if(r===vu)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===xu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===gu)return e.BYTE;if(r===_u)return e.SHORT;if(r===Lo)return e.UNSIGNED_SHORT;if(r===ns)return e.INT;if(r===Zn)return e.UNSIGNED_INT;if(r===On)return e.FLOAT;if(r===Rn)return e.HALF_FLOAT;if(r===Su)return e.ALPHA;if(r===Eu)return e.RGB;if(r===on)return e.RGBA;if(r===vr)return e.DEPTH_COMPONENT;if(r===xr)return e.DEPTH_STENCIL;if(r===Ei)return e.RED;if(r===is)return e.RED_INTEGER;if(r===Sr)return e.RG;if(r===as)return e.RG_INTEGER;if(r===ss)return e.RGBA_INTEGER;if(r===Mi||r===wi||r===bi||r===Ti)if(a===at)if(i=n.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(r===Mi)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ti)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=n.get("WEBGL_compressed_texture_s3tc"),i!==null){if(r===Mi)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wi)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bi)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ti)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ls||r===cs||r===fs||r===us)if(i=n.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(r===ls)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cs)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===fs)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===us)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ds||r===hs||r===ps||r===ms||r===gs||r===Ai||r===_s)if(i=n.get("WEBGL_compressed_texture_etc"),i!==null){if(r===ds||r===hs)return a===at?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(r===ps)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(r===ms)return i.COMPRESSED_R11_EAC;if(r===gs)return i.COMPRESSED_SIGNED_R11_EAC;if(r===Ai)return i.COMPRESSED_RG11_EAC;if(r===_s)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===vs||r===xs||r===Ss||r===Es||r===Ms||r===ws||r===bs||r===Ts||r===As||r===Rs||r===ys||r===Cs||r===Ps||r===Ls)if(i=n.get("WEBGL_compressed_texture_astc"),i!==null){if(r===vs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ss)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Es)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ms)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ws)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ts)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===As)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Rs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ys)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ps)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ls)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ds||r===Is||r===Us)if(i=n.get("EXT_texture_compression_bptc"),i!==null){if(r===Ds)return a===at?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Is)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Us)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ns||r===Fs||r===Ri||r===Os)if(i=n.get("EXT_texture_compression_rgtc"),i!==null){if(r===Ns)return i.COMPRESSED_RED_RGTC1_EXT;if(r===Fs)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ri)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Os)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:t}}var uS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dS=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let r=new Zs(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,r=new sn({vertexShader:uS,fragmentShader:dS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new It(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends Uu{constructor(n,t){super();let r=this,o=null,i=1,a=null,s="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",p=new xl,m={},S=t.getContextAttributes(),M=null,v=null,E=[],w=[],A=new et,_=null,T=null,y=new Uo;y.viewport=new Rt;let C=new Uo;C.viewport=new Rt;let D=[y,C],U=new Yu,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=E[Y];return te===void 0&&(te=new Pi,E[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=E[Y];return te===void 0&&(te=new Pi,E[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=E[Y];return te===void 0&&(te=new Pi,E[Y]=te),te.getHandSpace()};function G(Y){let te=w.indexOf(Y.inputSource);if(te===-1)return;let xe=E[te];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,c||a),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){o.removeEventListener("select",G),o.removeEventListener("selectstart",G),o.removeEventListener("selectend",G),o.removeEventListener("squeeze",G),o.removeEventListener("squeezestart",G),o.removeEventListener("squeezeend",G),o.removeEventListener("end",I),o.removeEventListener("inputsourceschange",W);for(let Y=0;Y<E.length;Y++){let te=w[Y];te!==null&&(w[Y]=null,E[Y].disconnect(te))}L=null,O=null,p.reset();for(let Y in m)delete m[Y];if(n.setRenderTarget(M),h=null,d=null,u=null,o=null,v=null,Be.stop(),r.isPresenting=!1,n.setPixelRatio(_),n.setSize(A.width,A.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){i=Y,r.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,r.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(o,t)),u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(Y){if(o=Y,o!==null){if(M=n.getRenderTarget(),o.addEventListener("select",G),o.addEventListener("selectstart",G),o.addEventListener("selectend",G),o.addEventListener("squeeze",G),o.addEventListener("squeezestart",G),o.addEventListener("squeezeend",G),o.addEventListener("end",I),o.addEventListener("inputsourceschange",W),S.xrCompatible!==!0&&await t.makeXRCompatible(),_=n.getPixelRatio(),n.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ue=null,fe=null;S.depth&&(fe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?xr:vr,Ue=S.stencil?qr:Zn);let ke={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(ke),o.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),v=new an(d.textureWidth,d.textureHeight,{format:on,type:Qt,depthTexture:new Io(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:n.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:i};h=new XRWebGLLayer(o,t,xe),o.updateRenderState({baseLayer:h}),n.setPixelRatio(1),n.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new an(h.framebufferWidth,h.framebufferHeight,{format:on,type:Qt,colorSpace:n.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await o.requestReferenceSpace(s),Be.setContext(o),Be.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(Y){for(let te=0;te<Y.removed.length;te++){let xe=Y.removed[te],Ue=w.indexOf(xe);Ue>=0&&(w[Ue]=null,E[Ue].disconnect(xe))}for(let te=0;te<Y.added.length;te++){let xe=Y.added[te],Ue=w.indexOf(xe);if(Ue===-1){for(let ke=0;ke<E.length;ke++)if(ke>=w.length){w.push(xe),Ue=ke;break}else if(w[ke]===null){w[ke]=xe,Ue=ke;break}if(Ue===-1)break}let fe=E[Ue];fe&&fe.connect(xe)}}let k=new J,K=new J;function j(Y,te,xe){k.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(xe.matrixWorld);let Ue=k.distanceTo(K),fe=te.projectionMatrix.elements,ke=xe.projectionMatrix.elements,At=fe[14]/(fe[10]-1),ze=fe[14]/(fe[10]+1),qe=(fe[9]+1)/fe[5],st=(fe[9]-1)/fe[5],We=(fe[8]-1)/fe[0],ht=(ke[8]+1)/ke[0],Lt=At*We,Wt=At*ht,gt=Ue/(-We+ht),xt=gt*-We;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xt),Y.translateZ(gt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),fe[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let H=At+gt,Ft=ze+gt,Je=Lt-xt,P=Wt+(Ue-xt),b=qe*ze/Ft*H,B=st*ze/Ft*H;Y.projectionMatrix.makePerspective(Je,P,b,B,H,Ft),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function _e(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(o===null)return;let te=Y.near,xe=Y.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),U.near=C.near=y.near=te,U.far=C.far=y.far=xe,(L!==U.near||O!==U.far)&&(o.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,O=U.far),U.layers.mask=Y.layers.mask|6,y.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;let Ue=Y.parent,fe=U.cameras;_e(U,Ue);for(let ke=0;ke<fe.length;ke++)_e(fe[ke],Ue);fe.length===2?j(U,y,C):U.projectionMatrix.copy(y.projectionMatrix),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),pe(Y,U,Ue)};function pe(Y,te,xe){xe===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Nu*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Y){return m[Y]};let Le=null;function Ge(Y,te){if(f=te.getViewerPose(c||a),g=te,f!==null){let xe=f.views;h!==null&&(n.setRenderTargetFramebuffer(v,h.framebuffer),n.setRenderTarget(v));let Ue=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let ze=0;ze<xe.length;ze++){let qe=xe[ze],st=null;if(h!==null)st=h.getViewport(qe);else{let ht=u.getViewSubImage(d,qe);st=ht.viewport,ze===0&&(n.setRenderTargetTextures(v,ht.colorTexture,ht.depthStencilTexture),n.setRenderTarget(v))}let We=D[ze];We===void 0&&(We=new Uo,We.layers.enable(ze),We.viewport=new Rt,D[ze]=We),We.matrix.fromArray(qe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(qe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(st.x,st.y,st.width,st.height),ze===0&&(U.matrix.copy(We.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(We)}let fe=o.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&x){u=r.getBinding();let ze=u.getDepthInformation(xe[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,o.renderState)}if(fe&&fe.includes("camera-access")&&x){n.state.unbindTexture(),u=r.getBinding();for(let ze=0;ze<xe.length;ze++){let qe=xe[ze].camera;if(qe){let st=m[qe];st||(st=new Zs,m[qe]=st);let We=u.getCameraImage(qe);st.sourceTexture=We}}}}for(let xe=0;xe<E.length;xe++){let Ue=w[xe],fe=E[xe];Ue!==null&&fe!==void 0&&fe.update(Ue,te,c||a)}Le&&Le(Y,te),te.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:te}),g=null}let Be=new Rd;Be.setAnimationLoop(Ge),this.setAnimationLoop=function(Y){Le=Y},this.dispose=function(){}}},hS=new Jt,Id=new Xe;Id.set(-1,0,0,0,1,0,0,0,1);function pS(e,n){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function r(p,m){m.color.getRGB(p.fogColor.value,Qs(e)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function o(p,m,S,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?i(p,m):m.isMeshLambertMaterial?(i(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(i(p,m),u(p,m)):m.isMeshPhongMaterial?(i(p,m),f(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(i(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,v)):m.isMeshMatcapMaterial?(i(p,m),g(p,m)):m.isMeshDepthMaterial?i(p,m):m.isMeshDistanceMaterial?(i(p,m),x(p,m)):m.isMeshNormalMaterial?i(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&s(p,m)):m.isPointsMaterial?l(p,m,S,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$t&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$t&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=n.get(m),M=S.envMap,v=S.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(hS.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Id),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function s(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let S=n.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function mS(e,n,t,r){let o={},i={},a=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,E){let w=E.program;r.uniformBlockBinding(v,w)}function c(v,E){let w=o[v.id];w===void 0&&(p(v),w=f(v),o[v.id]=w,v.addEventListener("dispose",S));let A=E.program;r.updateUBOMapping(v,A);let _=n.render.frame;i[v.id]!==_&&(d(v),i[v.id]=_)}function f(v){let E=u();v.__bindingPointIndex=E;let w=e.createBuffer(),A=v.__size,_=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,A,_),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,E,w),w}function u(){for(let v=0;v<s;v++)if(a.indexOf(v)===-1)return a.push(v),v;return ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let E=o[v.id],w=v.uniforms,A=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let _=0,T=w.length;_<T;_++){let y=w[_];if(Array.isArray(y))for(let C=0,D=y.length;C<D;C++)h(y[C],_,C,A);else h(y,_,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(v,E,w,A){if(x(v,E,w,A)===!0){let _=v.__offset,T=v.value;if(Array.isArray(T)){let y=0;for(let C=0;C<T.length;C++){let D=T[C],U=m(D);g(D,v.__data,y),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(y+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,_,v.__data)}}function g(v,E,w){typeof v=="number"||typeof v=="boolean"?E[0]=v:v.isMatrix3?(E[0]=v.elements[0],E[1]=v.elements[1],E[2]=v.elements[2],E[3]=0,E[4]=v.elements[3],E[5]=v.elements[4],E[6]=v.elements[5],E[7]=0,E[8]=v.elements[6],E[9]=v.elements[7],E[10]=v.elements[8],E[11]=0):ArrayBuffer.isView(v)?E.set(new v.constructor(v.buffer,v.byteOffset,E.length)):v.toArray(E,w)}function x(v,E,w,A){let _=v.value,T=E+"_"+w;if(A[T]===void 0)return typeof _=="number"||typeof _=="boolean"?A[T]=_:ArrayBuffer.isView(_)?A[T]=_.slice():A[T]=_.clone(),!0;{let y=A[T];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return A[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function p(v){let E=v.uniforms,w=0,A=16;for(let T=0,y=E.length;T<y;T++){let C=Array.isArray(E[T])?E[T]:[E[T]];for(let D=0,U=C.length;D<U;D++){let L=C[D],O=Array.isArray(L.value)?L.value:[L.value];for(let G=0,I=O.length;G<I;G++){let W=O[G],k=m(W),K=w%A,j=K%k.boundary,_e=K+j;w+=j,_e!==0&&A-_e<k.storage&&(w+=A-_e),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=k.storage}}}let _=w%A;return _>0&&(w+=A-_),v.__size=w,v.__cache={},this}function m(v){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",v),E}function S(v){let E=v.target;E.removeEventListener("dispose",S);let w=a.indexOf(E.__bindingPointIndex);a.splice(w,1),e.deleteBuffer(o[E.id]),delete o[E.id],delete i[E.id]}function M(){for(let v in o)e.deleteBuffer(o[v]);a=[],o={},i={}}return{bind:l,update:c,dispose:M}}var gS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function _S(){return Cn===null&&(Cn=new jn(gS,16,16,Sr,Rn),Cn.name="DFG_LUT",Cn.minFilter=Mt,Cn.magFilter=Mt,Cn.wrapS=xi,Cn.wrapT=xi,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var Ad=class{constructor(n={}){let{canvas:t=Pu(),context:r=null,depth:o=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Qt}=n;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=a;let x=h,p=new Set([ss,as,is]),m=new Set([Qt,Zn,Lo,qr,rs,os]),S=new Uint32Array(4),M=new Int32Array(4),v=new J,E=null,w=null,A=[],_=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1,D=null,U=null,L=null,O=null;this._outputColorSpace=Zr;let G=0,I=0,W=null,k=-1,K=null,j=new Rt,_e=new Rt,pe=null,Le=new ye(0),Ge=0,Be=t.width,Y=t.height,te=1,xe=null,Ue=null,fe=new Rt(0,0,Be,Y),ke=new Rt(0,0,Be,Y),At=!1,ze=new Ys,qe=!1,st=!1,We=new Jt,ht=new J,Lt=new Rt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function xt(){return W===null?te:1}let H=r;function Ft(R,N){return t.getContext(R,N)}let Je,P,b,B,X,q,re,oe,Z,ee,ie,be,ue,ae,Te,Re,Ne,F,se,Q,le,me,ne;try{let R={alpha:!0,depth:o,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",mn,!1),H===null){let N="webgl2";if(H=Ft(N,R),H===null)throw Ft(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(R){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",mn,!1),ft("WebGLRenderer: "+R.message),R}function Ae(){Je=new bv(H),Je.init(),le=new fS(H,Je),P=new pv(H,Je,n,le),b=new lS(H,Je),P.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),U=H.createFramebuffer(),L=H.createFramebuffer(),O=H.createFramebuffer(),B=new Rv(H),X=new Yx,q=new cS(H,Je,b,X,P,le,B),re=new wv(y),oe=new Cm(H),me=new dv(H,oe),Z=new Tv(H,oe,B,me),ee=new Cv(H,Z,oe,me,B),F=new yv(H,P,q),Te=new mv(X),ie=new Kx(y,re,Je,P,me,Te),be=new pS(y,X),ue=new Zx,ae=new nS(Je),Ne=new uv(y,re,b,ee,g,l),Re=new sS(y,ee,P),ne=new mS(H,B,P,b),se=new hv(H,Je,B),Q=new Av(H,Je,B),B.programs=ie.programs,y.capabilities=P,y.extensions=Je,y.properties=X,y.renderLists=ue,y.shadowMap=Re,y.state=b,y.info=B}x!==Qt&&(T=new Lv(x,t.width,t.height,s,o,i));let Me=new Sl(y,H);this.xr=Me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(R){R!==void 0&&(te=R,this.setSize(Be,Y,!1))},this.getSize=function(R){return R.set(Be,Y)},this.setSize=function(R,N,$=!0){if(Me.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=R,Y=N,t.width=Math.floor(R*te),t.height=Math.floor(N*te),$===!0&&(t.style.width=R+"px",t.style.height=N+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(Be*te,Y*te).floor()},this.setDrawingBufferSize=function(R,N,$){Be=R,Y=N,te=$,t.width=Math.floor(R*$),t.height=Math.floor(N*$),this.setViewport(0,0,R,N)},this.setEffects=function(R){if(x===Qt){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let N=0;N<R.length;N++)if(R[N].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(fe)},this.setViewport=function(R,N,$,z){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,N,$,z),b.viewport(j.copy(fe).multiplyScalar(te).round())},this.getScissor=function(R){return R.copy(ke)},this.setScissor=function(R,N,$,z){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,N,$,z),b.scissor(_e.copy(ke).multiplyScalar(te).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(R){b.setScissorTest(At=R)},this.setOpaqueSort=function(R){xe=R},this.setTransparentSort=function(R){Ue=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,N=!0,$=!0){let z=0;if(R){let V=!1;if(W!==null){let he=W.texture.format;V=p.has(he)}if(V){let he=W.texture.type,ve=m.has(he),de=Ne.getClearColor(),Se=Ne.getClearAlpha(),we=de.r,Oe=de.g,Ve=de.b;ve?(S[0]=we,S[1]=Oe,S[2]=Ve,S[3]=Se,H.clearBufferuiv(H.COLOR,0,S)):(M[0]=we,M[1]=Oe,M[2]=Ve,M[3]=Se,H.clearBufferiv(H.COLOR,0,M))}else z|=H.COLOR_BUFFER_BIT}N&&(z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&H.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",mn,!1),Ne.dispose(),ue.dispose(),ae.dispose(),X.dispose(),re.dispose(),ee.dispose(),me.dispose(),ne.dispose(),ie.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",of),Me.removeEventListener("sessionend",af),pr.stop()};function lt(R){R.preventDefault(),Ws("WebGLRenderer: Context Lost."),C=!0}function Ze(){Ws("WebGLRenderer: Context Restored."),C=!1;let R=B.autoReset,N=Re.enabled,$=Re.autoUpdate,z=Re.needsUpdate,V=Re.type;Ae(),B.autoReset=R,Re.enabled=N,Re.autoUpdate=$,Re.needsUpdate=z,Re.type=V}function mn(R){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function bn(R){let N=R.target;N.removeEventListener("dispose",bn),_m(N)}function _m(R){vm(R),X.remove(R)}function vm(R){let N=X.get(R).programs;N!==void 0&&(N.forEach(function($){ie.releaseProgram($)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,$,z,V,he){N===null&&(N=Wt);let ve=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=Em(R,N,$,z,V);b.setMaterial(z,ve);let Se=$.index,we=1;if(z.wireframe===!0){if(Se=Z.getWireframeAttribute($),Se===void 0)return;we=2}let Oe=$.drawRange,Ve=$.attributes.position,Ee=Oe.start*we,je=(Oe.start+Oe.count)*we;he!==null&&(Ee=Math.max(Ee,he.start*we),je=Math.min(je,(he.start+he.count)*we)),Se!==null?(Ee=Math.max(Ee,0),je=Math.min(je,Se.count)):Ve!=null&&(Ee=Math.max(Ee,0),je=Math.min(je,Ve.count));let St=je-Ee;if(St<0||St===1/0)return;me.setup(V,z,de,$,Se);let dt,rt=se;if(Se!==null&&(dt=oe.get(Se),rt=Q,rt.setIndex(dt)),V.isMesh)z.wireframe===!0?(b.setLineWidth(z.wireframeLinewidth*xt()),rt.setMode(H.LINES)):rt.setMode(H.TRIANGLES);else if(V.isLine){let Ot=z.linewidth;Ot===void 0&&(Ot=1),b.setLineWidth(Ot*xt()),V.isLineSegments?rt.setMode(H.LINES):V.isLineLoop?rt.setMode(H.LINE_LOOP):rt.setMode(H.LINE_STRIP)}else V.isPoints?rt.setMode(H.POINTS):V.isSprite&&rt.setMode(H.TRIANGLES);if(V.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ot=V._multiDrawStarts,ge=V._multiDrawCounts,Gt=V._multiDrawCount,Ye=Se?oe.get(Se).bytesPerElement:1,rn=X.get(z).currentProgram.getUniforms();for(let Tn=0;Tn<Gt;Tn++)rn.setValue(H,"_gl_DrawID",Tn),rt.render(Ot[Tn]/Ye,ge[Tn])}else if(V.isInstancedMesh)rt.renderInstances(Ee,St,V.count);else if($.isInstancedBufferGeometry){let Ot=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ge=Math.min($.instanceCount,Ot);rt.renderInstances(Ee,St,ge)}else rt.render(Ee,St)};function rf(R,N,$,z){D!==null&&R.isNodeMaterial&&D.setObject(z,R),qe===!0&&Te.setState(R,$,!1),R.transparent===!0&&R.side===Zt&&R.forceSinglePass===!1?(R.side=$t,R.needsUpdate=!0,di(R,N,z),R.side=$r,R.needsUpdate=!0,di(R,N,z),R.side=Zt):di(R,N,z)}this.compile=function(R,N,$=null){$===null&&($=R),D!==null&&D.renderStart(R,N,$),w=ae.get($),w.init(N),_.push(w),$.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),R!==$&&R.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),st=this.localClippingEnabled,qe=Te.init(this.clippingPlanes,st),qe===!0&&Te.setGlobalState(this.clippingPlanes,N),D!==null&&Re.render(w.state.shadowsArray,$,N);let z=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let he=V.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let de=he[ve];rf(de,$,N,V),z.add(de)}else rf(he,$,N,V),z.add(he)}),w=_.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(R,N,$=null){let z=this.compile(R,N,$);return new Promise(V=>{function he(){if(z.forEach(function(ve){let Se=X.get(ve).currentProgram;(Se===void 0||Se.isReady())&&z.delete(ve)}),z.size===0){V(R);return}setTimeout(he,10)}Je.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Oa=null;function xm(R){Oa&&Oa(R)}function of(){pr.stop()}function af(){pr.start()}let pr=new Rd;pr.setAnimationLoop(xm),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(R){Oa=R,Me.setAnimationLoop(R),R===null?pr.stop():pr.start()},Me.addEventListener("sessionstart",of),Me.addEventListener("sessionend",af),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,N);let $=Me.enabled===!0&&Me.isPresenting===!0,z=T!==null&&(W===null||$)&&T.begin(y,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(N),N=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,N,W),w=ae.get(R,_.length),w.init(N),w.state.textureUnits=q.getTextureUnits(),_.push(w),We.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ze.setFromProjectionMatrix(We,Vs,N.reversedDepth),st=this.localClippingEnabled,qe=Te.init(this.clippingPlanes,st),E=ue.get(R,A.length),E.init(),A.push(E),Me.enabled===!0&&Me.isPresenting===!0){let ve=y.xr.getDepthSensingMesh();ve!==null&&Ha(ve,N,-1/0,y.sortObjects)}Ha(R,N,0,y.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),y.sortObjects===!0&&E.sort(xe,Ue),gt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,gt&&Ne.addToRenderList(E,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),qe===!0&&Te.beginShadows();let V=w.state.shadowsArray;if(Re.render(V,R,N),qe===!0&&Te.endShadows(),(z&&T.hasRenderPass())===!1){let ve=E.opaque,de=E.transmissive;if(w.setupLights(),N.isArrayCamera){let Se=N.cameras;if(de.length>0)for(let we=0,Oe=Se.length;we<Oe;we++){let Ve=Se[we];lf(ve,de,R,Ve)}gt&&Ne.render(R);for(let we=0,Oe=Se.length;we<Oe;we++){let Ve=Se[we];sf(E,R,Ve,Ve.viewport)}}else de.length>0&&lf(ve,de,R,N),gt&&Ne.render(R),sf(E,R,N)}W!==null&&I===0&&(q.updateMultisampleRenderTarget(W),q.updateRenderTargetMipmap(W)),z&&T.end(y),R.isScene===!0&&R.onAfterRender(y,R,N),me.resetDefaultState(),k=-1,K=null,_.pop(),_.length>0?(w=_[_.length-1],q.setTextureUnits(w.state.textureUnits),qe===!0&&Te.setGlobalState(y.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?E=A[A.length-1]:E=null,D!==null&&D.renderEnd()};function Ha(R,N,$,z){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLightProbeGrid)w.pushLightProbeGrid(R);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(ze)){z&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(We);let ve=ee.update(R),de=R.material;de.visible&&E.push(R,ve,de,$,Lt.z,null,N)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(ze))){let ve=ee.update(R),de=R.material;if(z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Lt.copy(ve.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(We)),Array.isArray(de)){let Se=ve.groups;for(let we=0,Oe=Se.length;we<Oe;we++){let Ve=Se[we],Ee=de[Ve.materialIndex];Ee&&Ee.visible&&E.push(R,ve,Ee,$,Lt.z,Ve,N)}}else de.visible&&E.push(R,ve,de,$,Lt.z,null,N)}}let he=R.children;for(let ve=0,de=he.length;ve<de;ve++)Ha(he[ve],N,$,z)}function sf(R,N,$,z){let{opaque:V,transmissive:he,transparent:ve}=R;w.setupLightsView($),qe===!0&&Te.setGlobalState(y.clippingPlanes,$),z&&b.viewport(j.copy(z)),V.length>0&&ui(V,N,$),he.length>0&&ui(he,N,$),ve.length>0&&ui(ve,N,$),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function lf(R,N,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Ee=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new an(1,1,{generateMipmaps:!0,type:Ee?Rn:Qt,minFilter:jt,samples:Math.max(4,P.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let he=w.state.transmissionRenderTarget[z.id],ve=z.viewport||j;he.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let de=y.getRenderTarget(),Se=y.getActiveCubeFace(),we=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(Le),Ge=y.getClearAlpha(),Ge<1&&y.setClearColor(16777215,.5),y.clear(),gt&&Ne.render($);let Oe=y.toneMapping;y.toneMapping=gn;let Ve=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),qe===!0&&Te.setGlobalState(y.clippingPlanes,z),ui(R,$,z),q.updateMultisampleRenderTarget(he),q.updateRenderTargetMipmap(he),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let je=0,St=N.length;je<St;je++){let dt=N[je],{object:rt,geometry:Ot,material:ge,group:Gt}=dt;if(ge.side===Zt&&rt.layers.test(z.layers)){let Ye=ge.side;ge.side=$t,ge.needsUpdate=!0,cf(rt,$,z,Ot,ge,Gt),ge.side=Ye,ge.needsUpdate=!0,Ee=!0}}Ee===!0&&(q.updateMultisampleRenderTarget(he),q.updateRenderTargetMipmap(he))}y.setRenderTarget(de,Se,we),y.setClearColor(Le,Ge),Ve!==void 0&&(z.viewport=Ve),y.toneMapping=Oe}function ui(R,N,$){let z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,he=R.length;V<he;V++){let ve=R[V],{object:de,geometry:Se,group:we}=ve,Oe=ve.material;Oe.allowOverride===!0&&z!==null&&(Oe=z),de.layers.test($.layers)&&cf(de,N,$,Se,Oe,we)}}function cf(R,N,$,z,V,he){D!==null&&V.isNodeMaterial&&D.setObject(R,V),R.onBeforeRender(y,N,$,z,V,he),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(y,N,$,z,R,he),V.transparent===!0&&V.side===Zt&&V.forceSinglePass===!1?(V.side=$t,V.needsUpdate=!0,y.renderBufferDirect($,N,z,V,R,he),V.side=$r,V.needsUpdate=!0,y.renderBufferDirect($,N,z,V,R,he),V.side=Zt):y.renderBufferDirect($,N,z,V,R,he),R.onAfterRender(y,N,$,z,V,he)}function di(R,N,$){N.isScene!==!0&&(N=Wt);let z=X.get(R),V=w.state.lights,he=w.state.shadowsArray,ve=V.state.version,de=ie.getParameters(R,V.state,he,N,$,w.state.lightProbeGridArray),Se=ie.getProgramCacheKey(de),we=z.programs;z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;z.envMap=re.get(R.envMap||z.environment,Oe),z.envMapRotation=z.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,we===void 0&&(R.addEventListener("dispose",bn),we=new Map,z.programs=we);let Ve=we.get(Se);if(Ve!==void 0){if(z.currentProgram===Ve&&z.lightsStateVersion===ve)return uf(R,de),Ve}else de.uniforms=ie.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,$,de),R.onBeforeCompile(de,y),Ve=ie.acquireProgram(de,Se),we.set(Se,Ve),z.uniforms=de.uniforms;let Ee=z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ee.clippingPlanes=Te.uniform),uf(R,de),z.needsLights=wm(R),z.lightsStateVersion=ve,z.needsLights&&(Ee.ambientLightColor.value=V.state.ambient,Ee.lightProbe.value=V.state.probe,Ee.sunLights.value=V.state.sun,Ee.sunLightShadows.value=V.state.sunShadow,Ee.directionalLights.value=V.state.directional,Ee.directionalLightShadows.value=V.state.directionalShadow,Ee.spotLights.value=V.state.spot,Ee.spotLightShadows.value=V.state.spotShadow,Ee.rectAreaLights.value=V.state.rectArea,Ee.ltc_1.value=V.state.rectAreaLTC1,Ee.ltc_2.value=V.state.rectAreaLTC2,Ee.pointLights.value=V.state.point,Ee.pointLightShadows.value=V.state.pointShadow,Ee.hemisphereLights.value=V.state.hemi,Ee.sunShadowMatrix.value=V.state.sunShadowMatrix,Ee.sunShadowCascade.value=V.state.sunShadowCascade,Ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ee.spotLightMatrix.value=V.state.spotLightMatrix,Ee.spotLightMap.value=V.state.spotLightMap,Ee.pointShadowMatrix.value=V.state.pointShadowMatrix),z.lightProbeGrid=w.state.lightProbeGridArray.length>0,z.currentProgram=Ve,z.uniformsList=null,Ve}function ff(R){if(R.uniformsList===null){let N=R.currentProgram.getUniforms();R.uniformsList=to.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function uf(R,N){let $=X.get(R);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function Sm(R,N){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;v.setFromMatrixPosition(N.matrixWorld);for(let $=0,z=R.length;$<z;$++){let V=R[$];if(V.texture!==null&&V.boundingBox.containsPoint(v))return V}return null}function Em(R,N,$,z,V){N.isScene!==!0&&(N=Wt),q.resetTextureUnits();let he=N.fog,ve=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,de=W===null?y.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:pt.workingColorSpace,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,we=re.get(z.envMap||ve,Se),Oe=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ee=!!$.morphAttributes.position,je=!!$.morphAttributes.normal,St=!!$.morphAttributes.color,dt=gn;z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(dt=y.toneMapping);let rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ot=rt!==void 0?rt.length:0,ge=X.get(z),Gt=w.state.lights;if(qe===!0&&(st===!0||R!==K)){let ct=R===K&&z.id===k;Te.setState(z,R,ct)}let Ye=!1;z.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==Gt.state.version||ge.outputColorSpace!==de||V.isBatchedMesh&&ge.batching===!1||!V.isBatchedMesh&&ge.batching===!0||V.isBatchedMesh&&ge.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&ge.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&ge.instancing===!1||!V.isInstancedMesh&&ge.instancing===!0||V.isSkinnedMesh&&ge.skinning===!1||!V.isSkinnedMesh&&ge.skinning===!0||V.isInstancedMesh&&ge.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ge.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ge.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ge.instancingMorph===!1&&V.morphTexture!==null||ge.envMap!==we||z.fog===!0&&ge.fog!==he||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==Te.numPlanes||ge.numIntersection!==Te.numIntersection)||ge.vertexAlphas!==Oe||ge.vertexTangents!==Ve||ge.morphTargets!==Ee||ge.morphNormals!==je||ge.morphColors!==St||ge.toneMapping!==dt||ge.morphTargetsCount!==Ot||!!ge.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,ge.__version=z.version);let rn=ge.currentProgram;Ye===!0&&(rn=di(z,N,V),D&&z.isNodeMaterial&&D.onUpdateProgram(z,rn,ge));let Tn=!1,$n=!1,Hr=!1,tt=rn.getUniforms(),vt=ge.uniforms;if(b.useProgram(rn.program)&&(Tn=!0,$n=!0,Hr=!0),z.id!==k&&(k=z.id,$n=!0),ge.needsLights){let ct=Sm(w.state.lightProbeGridArray,V);ge.lightProbeGrid!==ct&&(ge.lightProbeGrid=ct,$n=!0)}if(Tn||K!==R){b.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),tt.setValue(H,"projectionMatrix",R.projectionMatrix),tt.setValue(H,"viewMatrix",R.matrixWorldInverse);let Yn=tt.map.cameraPosition;Yn!==void 0&&Yn.setValue(H,ht.setFromMatrixPosition(R.matrixWorld)),P.logarithmicDepthBuffer&&tt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&tt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,$n=!0,Hr=!0)}if(ge.needsLights&&(Gt.state.sunShadowMap.length>0&&tt.setValue(H,"sunShadowMap",Gt.state.sunShadowMap,q),Gt.state.directionalShadowMap.length>0&&tt.setValue(H,"directionalShadowMap",Gt.state.directionalShadowMap,q),Gt.state.spotShadowMap.length>0&&tt.setValue(H,"spotShadowMap",Gt.state.spotShadowMap,q),Gt.state.pointShadowMap.length>0&&tt.setValue(H,"pointShadowMap",Gt.state.pointShadowMap,q)),V.isSkinnedMesh){tt.setOptional(H,V,"bindMatrix"),tt.setOptional(H,V,"bindMatrixInverse");let ct=V.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),tt.setValue(H,"boneTexture",ct.boneTexture,q))}V.isBatchedMesh&&(tt.setOptional(H,V,"batchingTexture"),tt.setValue(H,"batchingTexture",V._matricesTexture,q),tt.setOptional(H,V,"batchingIdTexture"),tt.setValue(H,"batchingIdTexture",V._indirectTexture,q),tt.setOptional(H,V,"batchingColorTexture"),V._colorsTexture!==null&&tt.setValue(H,"batchingColorTexture",V._colorsTexture,q));let Kn=$.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&F.update(V,$,rn),($n||ge.receiveShadow!==V.receiveShadow)&&(ge.receiveShadow=V.receiveShadow,tt.setValue(H,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(vt.envMapIntensity.value=N.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=_S()),$n){if(tt.setValue(H,"toneMappingExposure",y.toneMappingExposure),ge.needsLights&&Mm(vt,Hr),he&&z.fog===!0&&be.refreshFogUniforms(vt,he),be.refreshMaterialUniforms(vt,z,te,Y,w.state.transmissionRenderTarget[R.id]),ge.needsLights&&ge.lightProbeGrid){let ct=ge.lightProbeGrid;vt.probesSH.value=ct.texture,vt.probesMin.value.copy(ct.boundingBox.min),vt.probesMax.value.copy(ct.boundingBox.max),vt.probesResolution.value.copy(ct.resolution)}to.upload(H,ff(ge),vt,q)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(to.upload(H,ff(ge),vt,q),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&tt.setValue(H,"center",V.center),tt.setValue(H,"modelViewMatrix",V.modelViewMatrix),tt.setValue(H,"normalMatrix",V.normalMatrix),tt.setValue(H,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let ct=z.uniformsGroups;for(let Yn=0,Br=ct.length;Yn<Br;Yn++){let hf=ct[Yn];ne.update(hf,rn),ne.bind(hf,rn)}}return rn}function Mm(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.sunLights.needsUpdate=N,R.sunLightShadows.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function wm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,N,$){let z=X.get(R);z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),X.get(R.texture).__webglTexture=N,X.get(R.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,N){let $=X.get(R);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(R,N=0,$=0){W=R,G=N,I=$;let z=null,V=!1,he=!1;if(R){let de=X.get(R);if(de.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(H.FRAMEBUFFER,de.__webglFramebuffer),j.copy(R.viewport),_e.copy(R.scissor),pe=R.scissorTest,b.viewport(j),b.scissor(_e),b.setScissorTest(pe),k=-1;return}else if(de.__webglFramebuffer===void 0)q.setupRenderTarget(R);else if(de.__hasExternalTextures)q.rebindTextures(R,X.get(R.texture).__webglTexture,X.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Oe=R.depthTexture;if(de.__boundDepthTexture!==Oe){if(Oe!==null&&X.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(R)}}let Se=R.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(he=!0);let we=X.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(we[N])?z=we[N][$]:z=we[N],V=!0):R.samples>0&&q.useMultisampledRTT(R)===!1?z=X.get(R).__webglMultisampledFramebuffer:Array.isArray(we)?z=we[$]:z=we,j.copy(R.viewport),_e.copy(R.scissor),pe=R.scissorTest}else j.copy(fe).multiplyScalar(te).floor(),_e.copy(ke).multiplyScalar(te).floor(),pe=At;if($!==0&&(z=U),b.bindFramebuffer(H.FRAMEBUFFER,z)&&b.drawBuffers(R,z),b.viewport(j),b.scissor(_e),b.setScissorTest(pe),V){let de=X.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,$)}else if(he){let de=N;for(let Se=0;Se<R.textures.length;Se++){let we=X.get(R.textures[Se]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Se,we.__webglTexture,$,de)}}else if(R!==null&&$!==0){let de=X.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,de.__webglTexture,$)}k=-1};function df(R){let N=X.get(R);return(N.__readFormat!==R.format||N.__readType!==R.type)&&(N.__readFormat=R.format,N.__readType=R.type,N.__formatReadable=P.textureFormatReadable(R.format),N.__typeReadable=P.textureTypeReadable(R.type)),N}this.readRenderTargetPixels=function(R,N,$,z,V,he,ve,de=0){if(!(R&&R.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){b.bindFramebuffer(H.FRAMEBUFFER,Se);try{let we=R.textures[de],Oe=we.format,Ve=we.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+de);let Ee=df(we);if(Ee.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-z&&$>=0&&$<=R.height-V&&H.readPixels(N,$,z,V,le.convert(Oe),le.convert(Ve),he)}finally{let we=W!==null?X.get(W).__webglFramebuffer:null;b.bindFramebuffer(H.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(R,N,$,z,V,he,ve,de=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=X.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(N>=0&&N<=R.width-z&&$>=0&&$<=R.height-V){b.bindFramebuffer(H.FRAMEBUFFER,Se);let we=R.textures[de],Oe=we.format,Ve=we.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+de);let Ee=df(we);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,je),H.bufferData(H.PIXEL_PACK_BUFFER,he.byteLength,H.STREAM_READ),H.readPixels(N,$,z,V,le.convert(Oe),le.convert(Ve),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let St=W!==null?X.get(W).__webglFramebuffer:null;b.bindFramebuffer(H.FRAMEBUFFER,St);let dt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Du(H,dt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,je),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,he),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(je),H.deleteSync(dt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,N=null,$=0){let z=Math.pow(2,-$),V=Math.floor(R.image.width*z),he=Math.floor(R.image.height*z),ve=N!==null?N.x:0,de=N!==null?N.y:0;q.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,ve,de,V,he),b.unbindTexture()},this.copyTextureToTexture=function(R,N,$=null,z=null,V=0,he=0){let ve,de,Se,we,Oe,Ve,Ee,je,St,dt=R.isCompressedTexture?R.mipmaps[he]:R.image;if($!==null)ve=$.max.x-$.min.x,de=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,we=$.min.x,Oe=$.min.y,Ve=$.isBox3?$.min.z:0;else{let vt=Math.pow(2,-V);ve=Math.floor(dt.width*vt),de=Math.floor(dt.height*vt),R.isDataArrayTexture?Se=dt.depth:R.isData3DTexture?Se=Math.floor(dt.depth*vt):Se=1,we=0,Oe=0,Ve=0}z!==null?(Ee=z.x,je=z.y,St=z.z):(Ee=0,je=0,St=0);let rt=le.convert(N.format),Ot=le.convert(N.type),ge;N.isData3DTexture?(q.setTexture3D(N,0),ge=H.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(q.setTexture2DArray(N,0),ge=H.TEXTURE_2D_ARRAY):(q.setTexture2D(N,0),ge=H.TEXTURE_2D),b.activeTexture(H.TEXTURE0),b.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,N.flipY),b.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),b.pixelStorei(H.UNPACK_ALIGNMENT,N.unpackAlignment);let Gt=b.getParameter(H.UNPACK_ROW_LENGTH),Ye=b.getParameter(H.UNPACK_IMAGE_HEIGHT),rn=b.getParameter(H.UNPACK_SKIP_PIXELS),Tn=b.getParameter(H.UNPACK_SKIP_ROWS),$n=b.getParameter(H.UNPACK_SKIP_IMAGES);b.pixelStorei(H.UNPACK_ROW_LENGTH,dt.width),b.pixelStorei(H.UNPACK_IMAGE_HEIGHT,dt.height),b.pixelStorei(H.UNPACK_SKIP_PIXELS,we),b.pixelStorei(H.UNPACK_SKIP_ROWS,Oe),b.pixelStorei(H.UNPACK_SKIP_IMAGES,Ve);let Hr=R.isDataArrayTexture||R.isData3DTexture,tt=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){let vt=X.get(R),Kn=X.get(N),ct=X.get(vt.__renderTarget),Yn=X.get(Kn.__renderTarget);b.bindFramebuffer(H.READ_FRAMEBUFFER,ct.__webglFramebuffer),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let Br=0;Br<Se;Br++)Hr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,X.get(R).__webglTexture,V,Ve+Br),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,X.get(N).__webglTexture,he,St+Br)),H.blitFramebuffer(we,Oe,ve,de,Ee,je,ve,de,H.DEPTH_BUFFER_BIT,H.NEAREST);b.bindFramebuffer(H.READ_FRAMEBUFFER,null),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||X.has(R)){let vt=X.get(R),Kn=X.get(N);b.bindFramebuffer(H.READ_FRAMEBUFFER,L),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,O);for(let ct=0;ct<Se;ct++)Hr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,V,Ve+ct):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,V),tt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kn.__webglTexture,he,St+ct):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Kn.__webglTexture,he),V!==0?H.blitFramebuffer(we,Oe,ve,de,Ee,je,ve,de,H.COLOR_BUFFER_BIT,H.NEAREST):tt?H.copyTexSubImage3D(ge,he,Ee,je,St+ct,we,Oe,ve,de):H.copyTexSubImage2D(ge,he,Ee,je,we,Oe,ve,de);b.bindFramebuffer(H.READ_FRAMEBUFFER,null),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else tt?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(ge,he,Ee,je,St,ve,de,Se,rt,Ot,dt.data):N.isCompressedArrayTexture?H.compressedTexSubImage3D(ge,he,Ee,je,St,ve,de,Se,rt,dt.data):H.texSubImage3D(ge,he,Ee,je,St,ve,de,Se,rt,Ot,dt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,he,Ee,je,ve,de,rt,Ot,dt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,he,Ee,je,dt.width,dt.height,rt,dt.data):H.texSubImage2D(H.TEXTURE_2D,he,Ee,je,ve,de,rt,Ot,dt);b.pixelStorei(H.UNPACK_ROW_LENGTH,Gt),b.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ye),b.pixelStorei(H.UNPACK_SKIP_PIXELS,rn),b.pixelStorei(H.UNPACK_SKIP_ROWS,Tn),b.pixelStorei(H.UNPACK_SKIP_IMAGES,$n),he===0&&N.generateMipmaps&&H.generateMipmap(ge),b.unbindTexture()},this.initRenderTarget=function(R){X.get(R).__webglFramebuffer===void 0&&q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?q.setTextureCube(R,0):R.isData3DTexture?q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?q.setTexture2DArray(R,0):q.setTexture2D(R,0),b.unbindTexture()},this.resetState=function(){G=0,I=0,W=null,b.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(n),t.unpackColorSpace=pt._getUnpackColorSpace()}};var vS=120,xS=.6,SS=.55,Fd=e=>{let n=Fi(mt.fog);return Fi(e).map((t,r)=>t/n[r])},Ml=e=>`vec3(${e.map(n=>n.toFixed(4)).join(", ")})`,ES=Fd(mt.hazeSun),MS=Fd(mt.hazeShade),Ud=e=>Fi(e).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4),wS=Ud(mt.hazeLand).map((e,n)=>e/Ud(mt.fog)[n]),bS=Ju-1,El=Object.freeze({from:1800,to:3800,by:.65});var Od=`
vec3 hazeTint( vec3 fogCol, vec3 dir ) {
  float toSun = dot( dir, hazeSunDir ) * 0.5 + 0.5;
  return fogCol * mix( ${Ml(MS)}, ${Ml(ES)}, toSun * toSun );
}
`,Hd="uniform vec3 hazeSunDir;",TS=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogRay;
#endif
`,AS=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  // From the camera to here, in world directions (the view's rotation undone).
  vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif
`;function RS(){return`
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
  ${Hd}
  ${Od}
#endif
`}var yS=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float hazeDensity = fogDensity;
  #else
    float hazeDensity = fogNear;
    #ifdef READABLE
      hazeDensity = min( hazeDensity, fogFar );
    #endif
  #endif
  #ifdef HAZE_HILLS
    hazeDensity *= ${SS.toFixed(3)};
  #endif
  float hazeDist = length( vFogRay );
  vec3 hazeDir = vFogRay / max( hazeDist, 1e-3 );
  float hazeY = max( 0.0, cameraPosition.y + 0.5 * vFogRay.y );
  float hazeThin = 1.0 - ${xS.toFixed(3)} * ( 1.0 - exp2( - hazeY / ${vS.toFixed(1)} ) );
  float hazeD = hazeDensity * hazeThin * hazeDist;
  float fogFactor = 1.0 - exp( - hazeD * hazeD );
  // (The land's own haze colour, gone as the day turns misty: hazeLand.)
  #ifdef FOG_EXP2
    float hazeMist = 0.0;
  #else
    float hazeMist = clamp( ( fogNear / max( fogFar, 1e-9 ) - 1.0 ) / ${bS.toFixed(3)}, 0.0, 1.0 );
  #endif
  float hazeBack = max( hazeMist, ${El.by.toFixed(3)} * smoothstep( ${El.from.toFixed(1)}, ${El.to.toFixed(1)}, hazeDist ) );
  // (Water that mirrors the sky - the sea - takes the sky's: HAZE_SKY.)
  #ifdef HAZE_SKY
    hazeBack = 1.0;
  #endif
  vec3 hazeOnLand = hazeTint( fogColor, hazeDir ) * mix( ${Ml(wS)}, vec3( 1.0 ), hazeBack );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeOnLand, fogFactor );
#endif
`,Vi=null;function F2(e){if(!Vi){Vi=e.clone().normalize(),De.fog_pars_vertex=TS,De.fog_vertex=AS,De.fog_pars_fragment=RS(),De.fog_fragment=yS;for(let n of[...Object.values(ln??{}).map(t=>t?.uniforms),ce?.fog])n?.fogColor&&(n.hazeSunDir={value:Vi.clone()})}}var O2=()=>Vi;function H2(){return`${Hd}
${Od}`}var B2=e=>({value:e.clone().normalize()}),G2=.5,Bo=1,wl=new Set;function k2(e){Bo=e;for(let n of wl){let t=n.deref();t?t.setHaze(t.times,t.readable):wl.delete(n)}}var Nd=class e extends $s{constructor(n,t){super(n,t*Bo,t*Bo),this.isHazeFog=!0,this.fair=t,this.times=1,this.readable=1,wl.add(new WeakRef(this))}setHaze(n,t=1){this.times=n,this.readable=t,this.near=this.fair*n*Bo,this.far=this.fair*Math.min(n,t)*Bo}get density(){return this.near}clone(){return new e(this.color,this.fair)}};var cn=["standard","medium","high","ultra"],Bt={standard:"Very low",medium:"Low",high:"Standard",ultra:"Medium"},CS={standard:"Standard",medium:"Medium",high:"High",ultra:"Ultra"};function V2(e,n){let t=e?.setting??e?.level;return n||!cn.includes(t)?"":`The graphics settings have new names - your ${CS[t]} is now called ${Bt[t]}, the same picture. Very low, Low, Standard and Medium today; a new High and Ultra come later.`}var PS="medium",bl=cn.at(-1),br=e=>cn.indexOf(e),oo=(e,n)=>br(e)>br(n),ro=e=>cn.includes(e);function Qn(e={}){let n=e&&typeof e=="object"?e:{},t=n.level==="standard"?"standard":n.level===void 0?null:"medium",r=ro(n.highest)?n.highest:bl,o=ro(n.setting)?n.setting:t??PS;return oo(o,r)&&(o=r),{setting:o,highest:r,fixed:n.fixed===!0||n.valve===!1}}function Go(e,{setting:n,highest:t,fixed:r}){let o={...e&&typeof e=="object"?e:{},setting:n,highest:t===bl?null:t,fixed:!!r};return o.level=n==="standard"?"standard":"high",o}function ko(e,n){let t=Qn(e);return ro(n)?Go(e,{...t,setting:n,highest:oo(n,t.highest)?n:t.highest}):Go(e,t)}function W2(e,n){let t=Qn(e);return ro(n)?Go(e,{...t,highest:n,setting:oo(t.setting,n)?n:t.setting}):Go(e,t)}function X2(e,n){return Go(e,{...Qn(e),fixed:!!n})}function Bd(e,n=bl){let t=br(e);return t<0||t>=br(n)?cn[0]:cn[t+1]}function Gd(e,n){let t=o=>o.first?100:o.of==="effects"?99:o.of==="picture"?-1:br(o.of),r=o=>o.of==="picture"||o.of==="effects"||o.of!=="standard"&&ro(o.of)&&!oo(o.of,e);return n.filter(r).sort((o,i)=>t(i)-t(o)||o.order-i.order)}function $2({built:e,steps:n=[],shed:t=0,scale:r=1}){let o=LS({built:e,steps:n,shed:t}),i=n.slice(0,t).some(s=>s.of===o),a=`${Bt[e]??e}${o!==e?` \u2192 ${Bt[o]}`:""}${i?" (reduced)":""}`;return r<1?`${a}, picture ${Math.round(r*100)}%`:a}function LS({built:e,steps:n=[],shed:t=0}){let r=n.slice(0,t),o=e;for(;oo(o,"medium");){let i=n.filter(a=>a.of===o);if(!i.length||!i.every(a=>r.includes(a)))break;o=cn[br(o)-1]}return o}function K2(e,n){return e.filter(t=>t.of!=="picture"&&oo(t.of,n)).length}function Y2(e,n){if(!Number.isInteger(n)||n<1||n>e.length)return null;let t=e[n-1];if(t.of==="picture"||!ro(t.of)||e.filter(i=>i.of===t.of).at(-1)!==t)return null;let o=cn[br(t.of)-1];return o&&o!=="standard"?{upper:t.of,lower:o}:null}function q2({upper:e,lower:n}){return`The graphics keep switching between ${Bt[e]} and ${Bt[n]} on this PC. Make ${Bt[n]} the highest setting?`}function Z2({built:e,fixed:n=!1,spent:t=!0,next:r="standard"}){return n?"slow picture":e==="standard"||!t?"":r==="standard"?`G for ${Bt.standard}`:`${Bt.standard} in Settings`}function j2({upper:e,lower:n}){return`Kept switching ${Bt[e]} \u2194 ${Bt[n]}: ${Bt[n]} as the highest setting would suit this PC`}var DS=1800*1e3;function kd(e,n=null,t=Date.now(),r=""){let o=e??{},i="",a=new URLSearchParams(r).get("graphics");if(cn.includes(a))o=ko(o,a),i=`Started on ${Bt[a]} graphics - G changes it`;else{let l=Qn(o),c=n&&typeof n=="object"&&n.setting===l.setting&&Number.isFinite(n.at)&&t-n.at>=0&&t-n.at<DS,f=cn[cn.indexOf(l.setting)-1];c&&f&&(o={...ko(o,f),highest:o?.highest??null},i=`${Bt[l.setting]} didn't finish starting last time on this PC - started on ${Bt[f]}. G to try ${Bt[l.setting]} again`)}let s=Qn(o).setting;return{graphics:o,setting:s,changed:o!==e,note:{setting:s,at:t},message:i}}var zo=kd(Xt("graphics",{}),Xt("startGuard",null),Date.now(),typeof location>"u"?"":location.search);zo.changed&&Ao("graphics",zo.graphics);Ao("startGuard",zo.note);if(typeof location<"u"&&/[?&]graphics=/.test(location.search)){let e=new URL(location.href);e.searchParams.delete("graphics"),history.replaceState(history.state,"",e)}var oR=zo.message;function iR(){Ao("startGuard",null)}var ut=zo.setting,Pe=ut!=="standard",Pt=ut==="high"||ut==="ultra",bt=ut==="ultra",Ut=typeof window<"u"&&!!window.pocket;function IS(){return Qn(Xt("graphics",{}))}function aR(){let e=IS();return Bd(e.setting,e.highest)}function sR(e){Ao("graphics",ko(Xt("graphics",{}),e)),location.reload()}var Wi={ultra:300,high:300,medium:220,standard:150,least:100},Vo={camera:{ultra:80,high:70,medium:55,standard:50},close:50,give:8},Vd=20,US=.6;function Wd(e,n=US){return Object.fromEntries(Object.entries(e).map(([t,r])=>[t,typeof r=="number"?Math.round(r*n):r]))}var Tl={ultra:120,high:45},NS=10,Xd={ultra:120,high:140},$d={ultra:40,high:36},Kd={ultra:!0},Yd={ultra:!0,high:!0},zd={bin:25,band:12};function FS(e,n,{bin:t=zd.bin,band:r=zd.band}={}){let o=new Uint8Array(e.length);if(!n?.length||!e.length)return o;let i=e.map(([l,c])=>{let f={d:1/0,s:0,side:1},u=0;for(let d=0;d<Math.max(1,n.length-1);d++){let[h,g]=n[d],[x,p]=n[d+1]??n[d],m=x-h,S=p-g,M=Math.hypot(m,S),v=M>0?Math.max(0,Math.min(1,((l-h)*m+(c-g)*S)/(M*M))):0,E=h+m*v,w=g+S*v,A=Math.hypot(l-E,c-w);A<f.d&&(f={d:A,s:u+M*v,side:m*(c-g)-S*(l-h)>=0?1:-1}),u+=M}return f}),a=new Map,s=(l,c)=>`${l}:${c}`;for(let l of i){let c=s(l.side,Math.floor(l.s/t));a.set(c,Math.min(a.get(c)??1/0,l.d))}return i.forEach((l,c)=>{let f=Math.floor(l.s/t),u=1/0;for(let d of[f-1,f,f+1])u=Math.min(u,a.get(s(l.side,d))??1/0);l.d<=u+r&&(o[c]=1)}),o}var OS=19;function qd(e,[n,t],r,{distance:o=Tl.high,give:i=NS,front:a=null,frontDistance:s=0,max:l=1/0,always:c=null,ahead:f=null,behind:u=OS}={}){let d=f?.dir?Math.hypot(f.dir[0],f.dir[1]):0,[h,g]=d>1e-6?[f.dir[0]/d,f.dir[1]/d]:[0,0],x=[],p=e.length/2,m=new Uint8Array(p),S=[];for(let M=0;M<p;M++){if(c?.[M]){m[M]=1;continue}let v=Math.hypot(e[M*2]-n,e[M*2+1]-t),E=r[M]===1;if(d>1e-6){let _=(e[M*2]-n)*h+(e[M*2+1]-t)*g;if(E?_<-u-i/2:_<-u+i/2)continue}let w=a?.[M]?Math.max(o,s):o;w>0&&(E?v<=w+i/2:v<w-i/2)&&(m[M]=1,w>o&&!(E?v<=o+i/2:v<o-i/2)&&S.push([v,M]))}if(S.length>l){S.sort((M,v)=>M[0]-v[0]);for(let[,M]of S.slice(Math.max(0,l)))m[M]=0}for(let M=0;M<p;M++)r[M]===1!=(m[M]===1)&&(r[M]=m[M],x.push(M));return x}function Al(e,{far:n=!1,close:t=!1,boughs:r=!0}={},{nearOnly:o=!1,plain:i=!1,worn:a=!1}={}){return e==="far"?n:n?!1:e==="limbs"||e==="cardsClose"||e==="core"?t:i?!t&&!r:a?e==="cards"?!t&&r:t||r:e==="cards"||o?!t:!0}var Pn={on:{high:!0},sides:6,toward:1,spread:60,reach:3,least:14,cover:.8,near:40,give:10};function Zd(e,{facing:n=null,sides:t=Pn.sides,toward:r=Pn.toward,spread:o=Pn.spread,reach:i=Pn.reach,least:a=Pn.least,cover:s=Pn.cover}={}){let l=e.length/4,c=new Uint8Array(l),f=a;for(let S=0;S<l;S++)f=Math.max(f,e[S*4+3]*i);let u=f,d=new Map,h=(S,M)=>S*73856093+M*19349663;for(let S=0;S<l;S++){let M=h(Math.floor(e[S*4]/u),Math.floor(e[S*4+1]/u));d.has(M)?d.get(M).push(S):d.set(M,[S])}let g=n?.length?n:null,x=o*Math.PI/180,p=g?r:t,m=g?FS(Array.from({length:l},(S,M)=>[e[M*4],e[M*4+1]]),g):null;for(let S=0;S<l;S++){if(m?.[S])continue;let[M,v,E,w]=[e[S*4],e[S*4+1],e[S*4+2],e[S*4+3]],A=Math.max(a,w*i),_=g?HS(M,v,g):null,T=_?Math.atan2(_[1]-v,_[0]-M):0;if(_&&Math.hypot(_[0]-M,_[1]-v)<1e-6)continue;let y=new Uint8Array(p),C=0,D=Math.floor(M/u),U=Math.floor(v/u);for(let L=D-1;L<=D+1&&C<p;L++)for(let O=U-1;O<=U+1&&C<p;O++)for(let G of d.get(h(L,O))??[]){if(G===S||e[G*4+2]<E*s)continue;let I=e[G*4]-M,W=e[G*4+1]-v,k=Math.hypot(I,W);if(k>A||k===0)continue;let K;if(g){let j=Math.atan2(Math.sin(Math.atan2(W,I)-T),Math.cos(Math.atan2(W,I)-T));if(Math.abs(j)>x)continue;K=Math.min(p-1,Math.floor((j+x)/(2*x)*p))}else K=Math.floor((Math.atan2(W,I)+Math.PI)/(Math.PI*2)*t)%t;y[K]||(y[K]=1,C++)}C===p&&(c[S]=1)}return c}function HS(e,n,t){let r=null,o=1/0;for(let i=0;i<t.length;i++){let[a,s]=t[i],[l,c]=t[i+1]??t[i],f=l-a,u=c-s,d=f*f+u*u,h=d>0?Math.max(0,Math.min(1,((e-a)*f+(n-s)*u)/d)):0,g=a+f*h,x=s+u*h,p=(e-g)**2+(n-x)**2;p<o&&([r,o]=[[g,x],p])}return r}function jd(e,n,t,r,{near:o=Pn.near,give:i=Pn.give}={}){let a=[];n=(n??[]).filter(l=>l?.length);let s=e.length/2;for(let l=0;l<s;l++){if(!t[l])continue;let c=1/0;for(let d of n)c=Math.min(c,Qd(e[l*2],e[l*2+1],d));let f=r[l]===1,u=f?c<=o+i/2:c<o-i/2;u!==f&&(r[l]=u?1:0,a.push(l))}return a}function Qd(e,n,t){let r=1/0;for(let o=0;o<t.length;o++){let[i,a]=t[o],s=t[o+1],l;if(!s)l=(e-i)**2+(n-a)**2;else{let[c,f]=s,u=c-i,d=f-a,h=u*u+d*d,g=h>0?Math.max(0,Math.min(1,((e-i)*u+(n-a)*d)/h)):0;l=(e-i-u*g)**2+(n-a-d*g)**2}l<r&&(r=l)}return Math.sqrt(r)}function Rl(e,n,t,{distance:r=Wi.medium,hysteresis:o=Vd,never:i=null,shrubs:a=null,only:s=null}={}){let l=[];if(n=(n??[]).filter(h=>h?.length),!n.length)return l;let c=r+o/2,f=r-o/2,u=e.length/2,d=n[0][0];for(let h=0;h<u;h++){let g=t[h]===1,x=!1;if(a?.flags[h])x=Jd(e,h,d[0],d[1],g,a,r);else{if(s==="shrubs")continue;if(!i?.[h]){let p=1/0;for(let m of n)p=Math.min(p,Qd(e[h*2],e[h*2+1],m));x=g?p>=f:p>c}}x!==g&&(t[h]=x?1:0,l.push(h))}return l}function Jd(e,n,t,r,o,i,a){return Math.hypot(e[n*2]-t,e[n*2+1]-r)>Math.min(i.front?.[n]?i.camera:i.close,a)+(o?-1:1)*(Vo.give/2)}function eh(e,n,t,r,o,i=1/0){let a=e.length/2;for(let s=0;s<a;s++)if(o.flags[s]&&Jd(e,s,t,r,n[s]===1,o,i)!==(n[s]===1))return!0;return!1}function th(e,n,t,r,{distance:o=Wi.medium,hysteresis:i=Vd,skip:a=null}={}){let s=o-i,l=s*s,c=e.length/2;for(let f=0;f<c;f++){if(n[f]!==1||a?.[f])continue;let u=e[f*2]-t,d=e[f*2+1]-r;if(u*u+d*d<l)return!0}return!1}function nh({cut:e=!1,newPlan:n=!1,tooClose:t=!1}={}){return e||n||t}function yl(e,n){return n?.length?Array.isArray(n[0]?.[0])?[[e],...n]:[[e],n]:[[e]]}var Cl={bark:{full:14,fade:28,depth:.05,cracks:.55,lean:1.3},leaves:{full:45,fade:72,through:.08,behind:.05,glint:.04,shade:.4}};var io=[{id:"grade",label:"Warm colour and vignette",cost:"light",help:"A slightly warmer colour over the whole picture with a little more contrast, and the corners a touch darker, as a camera sees it."},{id:"ao",label:"Ambient occlusion",cost:"heavy",step:"ambient occlusion",heavy:!0,help:"A soft shade where things meet the ground near you - the foot of a trunk, under a bunker's lip, along a wall - so they sit in it rather than float."},{id:"fxaa",label:"Smooth edges (FXAA)",cost:"light",help:"Smooths the jagged edges the picture's own smoothing misses: leaves, grass blades, thin flag poles."},{id:"sharpen",label:"Sharper picture",cost:"light",costWhen:"with any other of the picture's effects on",help:"The picture's fine detail - grass blades, leaves, the far tree line - brought back where smoothing softens it, most on the highest setting, whose picture is built up over time. Edges that are sharp already are left alone, and so is the sky."},{id:"bloom",label:"Bloom",cost:"some",step:"bloom",heavy:!0,help:"A soft glow round only the very brightest things - sun on water, the white of the ball in sunlight. Held back: nothing else glows."},{id:"sky",label:"Detailed sky",cost:"light",help:"High, thin wisps of cloud across the sky above the cumulus, and the full number of clouds. Off: a plain sky with fewer clouds."},{id:"haze",label:"Distance haze",cost:"none",help:"The air's haze, so far hills and woods fade into the sky. Off: a clearer day, the haze only right at the edge of the world."},{id:"textures",label:"Sharp ground textures",cost:"some",costWhen:"and more of the graphics card's memory",reload:!0,notOn:["standard"],help:"Grass blades and sand grains you can see on the ground near the ball, as Standard has, on Low too. A\xB2 Golf reloads to change it."},{id:"dof",label:"Blur the far distance",cost:"some",step:"the far blur",heavy:!0,help:"The far hills and woods, beyond any green, softly out of focus, as a camera focused on the hole sees them."},{id:"shafts",label:"Sun shafts and glow",cost:"heavy",costWhen:"when the sun's in the picture",step:"sun shafts",heavy:!0,notOn:["standard","medium","high"],help:"On Medium (the highest setting): rays of sunlight streaming through the leaves and round the trunks when the sun's in the picture, and a wider, softer glow round the sun's glints on water."},{id:"focus",label:"Flyover depth of field",cost:"heavy",costWhen:"only in a hole's flyover - nothing while you play",step:"flyover depth of field",heavy:!0,notOn:["standard","medium","high"],help:"On Medium (the highest setting): in a hole's flyover the camera focuses on the ball, as a film camera's would: the ball, the trees along the hole and the green ahead stay sharp, and only the grass right by the camera and the far distance go softly out of focus. Never while you're playing a shot."},{id:"taa",label:"Smooth edges over time (TAA)",cost:"some",costWhen:"in place of FXAA's",step:"smoothing over time",notOn:["standard","medium","high"],help:"On Medium (the highest setting): each frame's drawn a fraction of a pixel to one side and blended with the last few, so leaves, flag poles and far mowing stripes are smooth and never crawl. In place of FXAA while it's on."},{id:"upscale",label:"Fewer pixels, built up over time",cost:"saves",costWhen:"with Smooth edges over time on",notOn:["standard","medium","high"],help:"On Medium (the highest setting), with Smooth edges over time: the picture drawn at two-thirds of its size each way and the full-size one built up from the last few frames, each nudged a fraction of a pixel - nearly as sharp, at under half the drawing. Off: every pixel drawn every frame."},{id:"sway",label:"Camera sway",cost:"none",help:"The camera breathes very slightly, as if held, rather than standing dead still. It never moves the aim line enough to see."},{id:"evening",label:"Late-afternoon light",cost:"none",reload:!0,help:"A lower, warmer sun on the practice greens and in the Challenges: golden light, longer shadows, a warmer sky (a round and the range take their own Time of day, picked with the sky). Off: the sun higher, in the middle of the day. A\xB2 Golf reloads to change it."},{id:"hardsun",label:"Harder sunlight",cost:"none",reload:!0,help:"The sun stronger and the sky's light softer, as on a clear day: shade gets about a fifth of the light sunlit ground does rather than over half, so trees, slopes and bunker faces stand out (less so as the sun gets low, so an evening round isn't dark). Off: the softer, flatter light the game had. A\xB2 Golf reloads to change it."},{id:"grassfield",label:"Grass all over the hole",cost:"heavy",costWhen:"and a longer wait while each hole's built",reload:!0,notOn:["standard"],help:"Tufts of longer grass all over every hole's rough and long grass, as thick far out as by the ball, see-through round the ball so you can always find it. Off: tufts only by the tee and round the green. A\xB2 Golf reloads to change it."},{id:"fineleaves",label:"Finer leaves",cost:"some",costWhen:"with trees near you, and a moment longer to start",reload:!0,notOn:["standard","medium"],help:"On Standard and Medium: the trees near you drawn with more, smaller leaves - their crowns, boughs and pine sprays - so a tree close by reads as leaves, not as cards of them. Off: fewer, larger cards, as before. A\xB2 Golf reloads to change it."},{id:"leafshare",label:"Fewer leaves on far trees",cost:"spares",costWhen:"the more trees there are down the hole",notOn:["standard","medium"],help:"On Standard and Medium: a tree well down the hole is drawn with a share of its leaves - all of them within 60 m, a third by 250 m - each a little bigger, so it's as full as ever for far fewer triangles (most on Medium, where every tree of the hole is drawn at its best). Its leaves fill in a few at a time as the camera comes to it, each from nothing: no tree is swapped for another. Off: every leaf of every tree, however far."},{id:"clock",label:"Time of day from the clock",cost:"none",reload:!0,help:"The sun where it would be at this time of day on the practice greens and in the Challenges: low and soft in the morning, high at midday, low and golden in the evening (a round and the range take their own Time of day, picked with the sky). In place of Late-afternoon light while it's on. A\xB2 Golf reloads to change it."},{id:"seasons",label:"Seasons",cost:"none",reload:!0,help:"The course in today's season: fresher, lighter greens in spring, the usual deep green in summer, golds, coppers and reds in the broadleaves in autumn, duller grass and dead brown leaves in winter. A\xB2 Golf reloads to change it."},{id:"rainground",label:"Rain on the ground",cost:"some",costWhen:"only while it rains",notOn:["standard"],help:"While it rains, drops splashing on the grass all round you, and rings spreading on the puddles. (Ponds ring in the rain either way.)"},{id:"wetshine",label:"Reflections on wet ground",cost:"light",costWhen:"only after rain",reload:!0,notOn:["standard"],help:"After rain the grass and paths shine with the sky's light, most where you look along them. A\xB2 Golf reloads to change it."}],Pl=io.map(e=>e.id),fR=Object.fromEntries(io.filter(e=>e.step).map(e=>[e.id,e.step])),BS={saves:"less than nothing: it saves more than half the picture's drawing",spares:"less than nothing: it spares a third or more of the trees' leaves from being drawn",none:"next to nothing (only the colours or the light change)",light:"light, about 1 to 3% of each frame",some:"some, about 4 to 8% of each frame",heavy:"heavy, about 10 to 20% of each frame"};function uR(e,n=[]){let t=io.find(i=>i.id===e);if(!t?.cost)return"";let r=`Typical cost: ${BS[t.cost]}${t.costWhen?`, ${t.costWhen}`:""}.`,o=t.step?GS(n,t.step):null;return o?`${r} Measured here: ${o.ms} ms a frame (${Math.round(o.share*100)}%) at Medium's slowest moment (the highest setting).`:r}function GS(e,n){for(let t of Array.isArray(e)?e:[])for(let r of t?.results??[]){let o=r?.costs?.find(i=>i.name===n);if(o&&Number.isFinite(o.ms))return o}return null}var rh=Object.fromEntries(io.map(e=>[e.id,e])),oh=typeof globalThis<"u"&&!!globalThis.pocket,kS=["textures","grassfield","fineleaves","wetshine"],Ll=["default","performance"],dR={default:"Default",performance:"Performance",custom:"Your own"};function Dl(e,n=oh){return Object.fromEntries(io.map(t=>[t.id,e==="performance"?!t.heavy&&!(n&&kS.includes(t.id)):!0]))}var zS=(e,n=oh)=>n||e==="standard"?"performance":"default";function ih(e,n=null){let t=Pl.filter(r=>!n||ah(r,n));return Ll.find(r=>t.every(o=>!!e[o]===Dl(r)[o]))??"custom"}function Il(e,n="medium"){let t=e&&typeof e=="object"?e:{},r=Dl(Ll.includes(t.preset)?t.preset:zS(n)),o=t.on&&typeof t.on=="object"?t.on:{},i=Object.fromEntries(Pl.map(a=>[a,typeof o[a]=="boolean"?o[a]:r[a]]));return{on:i,preset:ih(i,n)}}var Xi=(e,n=null)=>({on:{...e},preset:ih(e,n)});function hR(e,n,t,r){let{on:o}=Il(e,r);return n in rh?Xi({...o,[n]:!!t},r):Xi(o,r)}function pR(e,n,t){return Ll.includes(n)?Xi(Dl(n),t):Xi(Il(e,t).on,t)}function mR(e,n){return io.some(t=>t.reload&&!!e?.[t.id]!=!!n?.[t.id])}var ah=(e,n)=>!(rh[e]?.notOn??[]).includes(n);function Hn(e,n){let{on:t}=Il(e,n);return Object.fromEntries(Pl.map(r=>[r,t[r]&&ah(r,n)]))}var VS=["grade","ao","fxaa","bloom","dof","shafts","focus","taa"],gR=e=>VS.some(n=>e?.[n]);var ch="cs2",Nl=2600,Fl=64;function WS(e=Fl,n=8,t=11){let r=t,o=()=>(r=r*16807%2147483647)/2147483647,i=Array.from({length:n*n},o),a=(c,f)=>i[(f+n)%n*n+(c+n)%n],s=new Uint8Array(e*e),l=c=>c*c*(3-2*c);for(let c=0;c<e;c++)for(let f=0;f<e;f++){let u=f/e*n,d=c/e*n,h=Math.floor(u),g=Math.floor(d),x=l(u-h),p=l(d-g),m=a(h,g)+(a(h+1,g)-a(h,g))*x,S=a(h,g+1)+(a(h+1,g+1)-a(h,g+1))*x;s[c*e+f]=Math.round((m+(S-m)*p)*255)}return s}function XS(){let e=new jn(WS(),Fl,Fl,Ei,Qt);return e.wrapS=e.wrapT=_n,e.magFilter=Mt,e.minFilter=jt,e.generateMipmaps=!0,e.needsUpdate=!0,e}var Ul=Qu({hard:Hn(Xt("effects",{}),ut).hardsun}),$S=Ul.sun*Math.sin(ol*Math.PI/180)/(Ul.sun*Math.sin(ol*Math.PI/180)+Ul.sky),$i={csMap:{value:XS()},csDrift:{value:new et},csStrength:{value:0},csLo:{value:.5}},sh=`
uniform sampler2D csMap;
uniform vec2 csDrift;
uniform float csStrength;
uniform float csLo;
`,lh=`
if ( csStrength > 0.0 ) {
  float csN = texture2D( csMap, ( csWorld.xz - csDrift ) / ${Nl.toFixed(1)} ).r;
  float csShade = smoothstep( csLo, csLo + 0.2, csN ) * min( 0.95, csStrength / ${$S.toFixed(4)} );
  reflectedLight.directDiffuse *= 1.0 - csShade;
  reflectedLight.directSpecular *= 1.0 - csShade;
}
`,fh=new Set;function MR(e){return fh.add(e),e}function wR(e,[n,t],r){let o=$i.csDrift.value;o.x=(o.x+n*e)%Nl,o.y=(o.y+t*e)%Nl,$i.csStrength.value=r;for(let i of fh)i($i)}function uh(e){return Object.assign(e.uniforms,$i),!lh&&!sh||(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 csWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
csWorld = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz + cameraPosition;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 csWorld;
${sh}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${lh}`)),e}function dh(e,n=!1){return n||!(e>0)?0:Math.min(1,e/28)}var Ki=[],Bn=[],Jn=0;function xn(e,n,t,{of:r="medium",first:o=!1}={}){let i=Ki.findIndex(a=>a.name===n);i>=0&&Ki.splice(i,1),Ki.push({order:e,name:n,apply:t,of:r,first:o}),Bn=Gd(ut,Ki)}function KS(){return Bn.length}function yR(){return Bn.map(({name:e,of:n,order:t,first:r})=>({name:e,of:n,order:t,first:r}))}function CR(){return Jn}function PR(){return Bn.slice(0,Jn).map(e=>e.name)}function LR(e){for(e=Math.max(0,Math.min(KS(),e));Jn<e;)Bn[Jn++].apply(!0);for(;Jn>e;)Bn[--Jn].apply(!1)}function Ol(e){return Bn.slice(0,Jn).some(n=>n.name===e)}function DR(e,n){let t=Bn.findIndex(r=>r.name===e);return t<0||t<Jn?!1:(Bn[t].apply(!!n),!0)}var mh="b1",gh={bendTime:{value:0},bendDir:{value:new et(1,0)},bendStrength:{value:0},bendSpeed:{value:2},bendFlutter:{value:Pe?1:0}},ao=e=>Number.isInteger(e)?`${e}.0`:`${e}`,QS=`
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
  float k = 6.2831853 / ${ao(160)};
  float gust = 0.85 + 0.15 * sin(along * k - bendTime * k * bendSpeed);
  float swing = sin(bendTime * rate - along * 0.09 + bendHash(floor(foot.xz * 2.0)) * 6.2831853);
  return bendStrength * gust * (${ao(.55)} + ${ao(1-.55)} * swing);
}
`,_h=`
  #if defined( USE_BATCHING )
    mat4 bM = modelMatrix * batchingMatrix;
  #elif defined( USE_INSTANCING )
    mat4 bM = modelMatrix * instanceMatrix;
  #else
    mat4 bM = modelMatrix;
  #endif`,Yi=(e="")=>`
{
  ${_h}
  vec3 bFoot = (bM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float bH = length(bM[1].xyz) * ${ao(10)};
  float bY = max(0.0, (bM * vec4(transformed, 1.0)).y - bFoot.y);
  float bT = clamp(bY / bH, 0.0, 1.0);
  vec3 bPush = vec3(bendDir.x, 0.0, bendDir.y) * (bendWave(bFoot, 1.25) * ${ao(.02)} * bH * bT * bT);
  ${e}
  transformed += inverse(mat3(bM)) * bPush;
}
`,JS=`
  float bF = bendHash(transformed.xz * 3.7 + transformed.y);
  bPush += vec3(sin(bendTime * 7.0 + bF * 6.2831853), 0.6 * sin(bendTime * 5.3 + bF * 12.0), cos(bendTime * 6.1 + bF * 9.0)) * (0.05 * bendStrength * bendFlutter);
`,eE=`
  float bHang = clamp(1.0 - bY / (bH * 0.6), 0.0, 1.0);
  bPush += vec3(bendDir.x, 0.0, bendDir.y) * (bendStrength * bHang * 0.35 * (0.6 + 0.4 * sin(bendTime * 1.7 + bendHash(bFoot.xz) * 6.2831853)));
`,ph=`
{
  ${_h}
  vec3 bFoot = (bM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float bY = max(0.0, transformed.y) * length(bM[1].xyz);
  float bRipple = 1.0 + 0.25 * sin(bendTime * 4.3 + bendHash(bFoot.xz) * 6.2831853 + transformed.x * 3.0);
  vec3 bPush = vec3(bendDir.x, 0.0, bendDir.y) * (bendWave(bFoot, 2.1) * bRipple * ${ao(.1)} * bY * bY);
  transformed += inverse(mat3(bM)) * bPush;
}
`,Hl={trunk:Yi(),crown:Yi(),cards:Yi(JS),strands:Yi(eE),tuft:ph,dressing:ph};function vh(e,n){let t=Hl[n]??"";return t&&(Object.assign(e.uniforms,gh),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${QS}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t}`)),e}var xh=!1;xn(4,"leaf flutter",e=>{xh=e});var Sh=new Set;function OR(e){return Sh.add(e),e}function HR(e){let n=gh;n.bendTime.value=e.time,n.bendDir.value.set(e.dir[0],e.dir[1]),n.bendStrength.value=dh(e.gusting,e.still),n.bendSpeed.value=Math.max(2,(e.mph??0)*.447),n.bendFlutter.value=Pe&&!xh?1:0;for(let t of Sh)t(n);return n}var Eh={trunk:{near:2,far:5,least:.25},leaves:{near:.5,far:1.5,least:0}};var tE=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];var so=e=>Number.isInteger(e)?`${e}.0`:`${e}`,Mh={least:.35,ease:1.5,ahead:4,pad:.4,lift:.3,reach:12};function GR(e,n,t,r,o=Mh){if(!e?.length||!n||!t||Math.hypot(t.x-n.x,t.z-n.z)>o.reach)return null;let i=Math.hypot(r?.[0]??0,r?.[1]??0)||1,a=t.x+(r?.[0]??0)/i*o.ahead,s=t.z+(r?.[1]??0)/i*o.ahead,l=a-n.x,c=s-n.z,f=l*l+c*c,u=-1/0,d=-1/0;for(let h of e){let g=f>0?Math.min(1,Math.max(0,((h.x-n.x)*l+(h.z-n.z)*c)/f)):0;Math.hypot(n.x+l*g-h.x,n.z+c*g-h.z)>h.r+o.pad||(u=Math.max(u,Math.hypot(h.x-n.x,h.z-n.z)+h.r),d=Math.max(d,h.top))}return u===-1/0?null:{near:u,far:u+o.ease,top:d+o.lift}}var nE=`
    if (stD < stBush.y) {
      float stY = (-vViewPosition * mat3(viewMatrix)).y + cameraPosition.y;
      if (stY < stBush.z) {
        float stB = clamp((stD - stBush.x) / max(stBush.y - stBush.x, 0.01), 0.0, 1.0);
        stCover = min(stCover, stBush.w + (1.0 - stBush.w) * stB * stB * (3.0 - 2.0 * stB));
      }
    }
`;function wh(e,{bushes:n=!0}={}){return`{
    float stD = length(vViewPosition);
    float stCover = 1.0;
    if (stD < ${so(e.far)}) {
      float stT = clamp((stD - ${so(e.near)}) / ${so(e.far-e.near)}, 0.0, 1.0);
      stCover = ${so(e.least)} + ${so(1-e.least)} * stT * stT * (3.0 - 2.0 * stT);
    }
${n?nE:""}    if (stCover < 1.0) {
      const float stBayer[16] = float[16](${tE.map(so).join(", ")});
      ivec2 stP = ivec2(gl_FragCoord.xy) & 3;
      if (stCover <= (stBayer[stP.y * 4 + stP.x] + 0.5) / 16.0) discard;
    }
  }`}function Bl(e,n=Mh.least){return e?[e.near,e.far,e.top,n]:[0,0,0,1]}var bh="st3",Gl={value:new Rt(...Bl(null))};function VR(e){Gl.value.set(...Bl(e));for(let n of Th)n(Gl.value)}var Th=new Set;function WR(e){return Th.add(e),e}function Ah(e,n){let t=Eh[n];if(!t)return e;let r=n==="leaves";return r&&(e.uniforms.stBush=Gl,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 stBush;`)),e.fragmentShader=e.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
${wh(t,{bushes:r})}`),e}var rE={amount:.1,size:7,warm:[1.1,1,.6],spread:[.45,1.55],sizes:[.7,1.4]},Rh="tp2",oE=new Set(["crown","cards","strands"]),Sn=e=>Number.isInteger(e)?`${e}.0`:`${e}`,iE=`
  #if defined( USE_BATCHING )
    mat4 pM = modelMatrix * getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
  #elif defined( USE_INSTANCING )
    mat4 pM = modelMatrix * instanceMatrix;
  #else
    mat4 pM = modelMatrix;
  #endif`,aE="sin(p.x * k + s * 6.2832) * sin(p.y * k * 0.8 + s * 11.0) * sin(p.z * k + s * 17.0)",qi={amount:[7.13,.37],size:[3.71,.61]};function yh(e,n){if(!oE.has(n)||!Hl[n])return e;let t=rE;return e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
    {
      ${iE}
      vec3 pFoot = (pM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      float s = fract(sin(dot(floor(pFoot.xz * 4.0), vec2(12.9898, 78.233))) * 43758.5453);
      vec3 p = position;
      float pA = fract(s * ${Sn(qi.amount[0])} + ${Sn(qi.amount[1])});
      float pS = fract(s * ${Sn(qi.size[0])} + ${Sn(qi.size[1])});
      float k = ${Sn(2*Math.PI/t.size)} / mix(${Sn(t.sizes[0])}, ${Sn(t.sizes[1])}, pS);
      float pv = ${aE};
      vColor.rgb *= vec3(1.0) + ${Sn(t.amount)} * mix(${Sn(t.spread[0])}, ${Sn(t.spread[1])}, pA) * pv * vec3(${t.warm.map(Sn).join(", ")});
    }
    #endif
    #include <project_vertex>`),e}var Wo={sheen:.45,power:4,tint:[1,.97,.84],body:.12},Ch=["ground","tuft","tuftnear","tuftfar","longgrass","nest"];var Zi={grain:{px:3,long:2.5,k:.9},down:{from:.3,to:.85,gap:[.72,.86,.68],k:.85,grey:.2,lift:1.08,tips:.7},thru:{reach:1.4,toSun:[1.16,1.12,.84],away:[.92,.98,.88]},roll:{wave:.3,crest:.24,trough:.08},glint:{from:.7,to:.9,pace:1.3,k:.3,calm:.45},stand:{scale:1.6,high:.7,steps:4,low:.22,reach:3,wide:.2,jitter:.4,foot:.74,tip:1.24,gone:[.4,1]}};var kl=Zi.thru,Ph=e=>`vec3( ${e.map(n=>Number.isInteger(n)?n.toFixed(1):n).join(", ")} )`,Lh="gl2",sE=new Set(Ch),lE=e=>sE.has(e),cE={glK:{value:new J(Wo.sheen,Wo.power,Wo.body)},glTint:{value:new J(...Wo.tint)}},QR={value:new J(0,1,0)},fE=`
uniform vec3 glK;
uniform vec3 glTint;
float glGrass = 1.0;
float glAir = 0.0;
`,uE=`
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
  if ( glAir > 0.0 ) {
    // From the air over the rough (sim/grassair.mjs; glAir, set by the
    // rough's ground and its far tufts): looked at towards the sun its
    // light comes through the blades, yellow-green; away from it, deeper.
    float glThru = clamp( -glLevel * ${kl.reach}, -1.0, 1.0 );
    reflectedLight.directDiffuse *= mix( vec3( 1.0 ), glThru > 0.0 ? ${Ph(kl.toSun)} : ${Ph(kl.away)}, abs( glThru ) * glAir * glGrass );
  }
}
#endif
`;function Dh(e,n){return lE(n)&&(Object.assign(e.uniforms,cE),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${fE}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${uE}`)),e}var Kt={full:60,least:250,share:.3,fade:.06,step:2,give:1,reach:4},dE=e=>{let n=Math.min(1,Math.max(0,e));return n*n*(3-2*n)};function hE(e,n=Kt){return 1-(1-n.share)*dE((e-n.full)/Math.max(1,n.least-n.full))}function Ih(e,n,t=Kt){let r=hE(Math.max(0,e-t.step-t.give),t);return Math.min(n,Math.floor((r+t.fade)*n)+2)}function Uh(e){let n=e.length;if(n<=2)return Array.from({length:n},(c,f)=>f);let t=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let c of e)for(let f=0;f<3;f++)t[f]=Math.min(t[f],c[f]),r[f]=Math.max(r[f],c[f]);let o=c=>{let f=c&1023;return f=(f|f<<16)&50331903,f=(f|f<<8)&50393103,f=(f|f<<4)&51130563,f=(f|f<<2)&153391689,f},i=e.map(c=>{let f=[0,1,2].map(u=>Math.min(1023,Math.floor((c[u]-t[u])/(r[u]-t[u]||1)*1024)));return o(f[0])+o(f[1])*2+o(f[2])*4}),a=Array.from({length:n},(c,f)=>f).sort((c,f)=>i[c]-i[f]||c-f),s=0;for(;1<<s<n;)s++;let l=[];for(let c=0;c<1<<s;c++){let f=0;for(let u=0;u<s;u++)c&1<<u&&(f|=1<<s-1-u);f<n&&l.push(a[f])}return l}function Nh(e,n){let t=new Int32Array(n);for(let l=0;l<n;l++)t[l]=l;let r=l=>{for(;t[l]!==l;)t[l]=t[t[l]],l=t[l];return l},o=(l,c)=>{let f=r(l),u=r(c);f!==u&&(t[u]=f)};for(let l=0;l+2<e.length;l+=3)o(e[l],e[l+1]),o(e[l],e[l+2]);let i=new Int32Array(n).fill(-1),a=[];for(let l=0;l+2<e.length;l+=3){let c=r(e[l]);i[c]<0&&(i[c]=a.length,a.push([])),a[i[c]].push(l)}let s=new Int32Array(n);for(let l=0;l<n;l++)s[l]=i[r(l)];return{units:a.length,unitOf:s,triangles:a}}var Fh="ls1",zl=e=>Number.isInteger(e)?`${e}.0`:`${e}`,Qi={leafEye:{value:new J},leafShareK:{value:new Rt(Kt.full,Kt.least,Kt.share,1)}},pE=`
attribute vec4 leafPart;
uniform vec3 leafEye;
uniform vec4 leafShareK;
`,mE=`
#if defined( USE_BATCHING )
if ( leafShareK.w > 0.5 ) {
  vec3 lsFoot = ( modelMatrix * batchingMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
  float lsT = clamp( ( distance( lsFoot.xz, leafEye.xz ) - leafShareK.x ) / max( leafShareK.y - leafShareK.x, 1.0 ), 0.0, 1.0 );
  float lsShare = 1.0 - ( 1.0 - leafShareK.z ) * lsT * lsT * ( 3.0 - 2.0 * lsT );
  float lsRank = clamp( ( leafPart.w - lsShare ) / ${zl(Kt.fade)}, 0.0, 1.0 );
  float lsKeep = 1.0 - lsRank * lsRank * ( 3.0 - 2.0 * lsRank );
  float lsGrow = inversesqrt( min( 1.0, lsShare + ${zl(Kt.fade/2)} ) );
  transformed += leafPart.xyz * ( ${zl(Kt.reach)} * ( lsGrow * lsKeep - 1.0 ) );
}
#endif
`;function Oh(e,n){return n!=="cards"||(Object.assign(e.uniforms,Qi),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${pE}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${mE}`)),e}var ji=!0,Vl=1;function n3(e){ji!==!!e&&(ji=!!e,Qi.leafShareK.value.w=ji?1:0,Vl++)}function Hh(e){e?.position&&Qi.leafEye.value.copy(e.position)}function Wl(e){let n=e?.index,t=e?.attributes?.position;if(!n||!t||!n.count||e.userData.leafEnds)return e;let r=t.count,o=n.array,{units:i,unitOf:a,triangles:s}=Nh(o,r),l=new Float64Array(i*3),c=new Uint32Array(i);for(let S=0;S<r;S++){let M=a[S];M<0||(l[M*3]+=t.getX(S),l[M*3+1]+=t.getY(S),l[M*3+2]+=t.getZ(S),c[M]++)}let f=Array.from({length:i},(S,M)=>[l[M*3]/c[M],l[M*3+1]/c[M],l[M*3+2]/c[M]]),u=Uh(f),d=new o.constructor(o.length),h=new Uint32Array(i+1),g=new Float32Array(i),x=0;u.forEach((S,M)=>{g[S]=M/i;for(let v of s[S])d[x++]=o[v],d[x++]=o[v+1],d[x++]=o[v+2];h[M+1]=x}),o.set(d),n.needsUpdate=!0;let p=new Int16Array(r*4),m=S=>Math.round(Math.max(-1,Math.min(1,S))*32767);for(let S=0;S<r;S++){let M=a[S];M<0||(p[S*4]=m((t.getX(S)-f[M][0])/Kt.reach),p[S*4+1]=m((t.getY(S)-f[M][1])/Kt.reach),p[S*4+2]=m((t.getZ(S)-f[M][2])/Kt.reach),p[S*4+3]=m(g[M]))}return e.setAttribute("leafPart",new Fe(p,4,!0)),e.userData.leafEnds=h,e}function Xl(e){let n=e?.attributes?.position?.count??0;return e&&e.attributes.leafPart?.count!==n&&e.setAttribute("leafPart",new Fe(new Int16Array(n*4),4,!0)),e}function Bh(e,n){if(!n.length||e.userData.leaves)return;let t=n.length,r=n.reduce((h,g)=>Math.max(h,g.id),0)+1,o=new Uint32Array(r),i=new Uint32Array(r),a=new Float32Array(t*3),s=new Uint32Array(t),l=n.map(h=>h.ends);n.forEach((h,g)=>{a.set([h.x,h.y,h.z],g*3),s[g]=h.id,o[h.id]=i[h.id]=h.ends[h.ends.length-1]});let c={trees:n,whole:o,sent:i,at:new J(1/0,0,0),stamp:0,shadow:!1,listed:!1,counted:0};e.userData.leaves=c;let f=(h,g)=>{let[x,p,m,S,M,v]=[h[0],h[2],h[4],h[6],h[8],h[10]],E=h[12]-g.x,w=h[14]-g.z;for(let A=0,_=0;A<t;A++,_+=3){let T=a[_],y=a[_+1],C=a[_+2],D=x*T+m*y+M*C+E,U=p*T+S*y+v*C+w,L=l[A];i[s[A]]=L[Ih(Math.sqrt(D*D+U*U),L.length-1)]}c.counted++},u=e.onBeforeRender;e.onBeforeRender=function(h,g,x,p,m,...S){let M=this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects;if(u.call(this,h,g,x,p,m,...S),h?.isWebGPURenderer||m?.wireframe)return;M&&(c.listed=!1);let v=this._multiDrawCounts,E=this._indirectTexture?.image?.data;if(!v||!E)return;let w=ji&&!c.shadow,A=!1;if(w){let T=Qi.leafEye.value;if((c.stamp!==Vl||T.distanceToSquared(c.at)>Kt.step*Kt.step)&&(c.stamp=Vl,c.at.copy(T),f(this.matrixWorld.elements,T),A=!0),c.listed&&!A)return}else if(!c.listed)return;let _=w?i:o;for(let T=0,y=this._multiDrawCount;T<y;T++){let C=E[T];C<r&&o[C]&&(v[T]=_[C])}c.listed=w};let d=e.onBeforeShadow;e.onBeforeShadow=function(...h){c.shadow=!0;try{d.apply(this,h)}finally{c.shadow=!1}}}var Vh="/textures/",$l=["furrowed","plates","birch","plane"],Gn=Object.fromEntries($l.map((e,n)=>[e,n])),Kl=["asphalt","concrete","gravel","wood","brick"],i3=Object.fromEntries(Kl.map((e,n)=>[e,n])),Wh=[191,128,128,255];function Ji(){let e=new jn(new Uint8Array(Wh),1,1);return e.needsUpdate=!0,e}function Gh(e){let n=new Uint8Array(4*e);for(let r=0;r<e;r++)n.set(Wh,r*4);let t=new jr(n,1,1,e);return t.needsUpdate=!0,t}var fn={tGrass:{value:null},tSand:{value:null},tRaked:{value:null},tWalked:{value:null},tBark:{value:null},tBuilt:{value:null}};function Xh(e){return e.wrapS=e.wrapT=_n,e.anisotropy=Pt?16:8,e.colorSpace=vn,e.generateMipmaps=!0,e.minFilter=jt,e.magFilter=Mt,e.needsUpdate=!0,e}var kh=!1,Yl=[];function Xo(){if(kh||(kh=!0,fn.tGrass.value=Ji(),fn.tSand.value=Ji(),fn.tRaked.value=Ji(),fn.tWalked.value=Ji(),fn.tBark.value=Gh($l.length),fn.tBuilt.value=Gh(Kl.length),typeof document>"u"||typeof Image>"u"))return fn;let e=new Js;for(let[n,t]of Ut?[["grass","tGrass"]]:[["grass","tGrass"],["sand","tSand"],["sand-raked","tRaked"],["sand-walked","tWalked"]])Yl.push(new Promise(r=>e.load(`${Vh}${n}.png`,o=>{fn[t].value=Xh(o),r()},void 0,()=>{console.warn(`Couldn't load the ${n} texture: the shader's own detail stays`),r()})));return zh("bark",$l,"tBark","the trunks stay plain"),zh("built",Kl,"tBuilt","paths and walls keep their shader's own detail"),fn}function zh(e,n,t,r){let o=n.map(a=>{let s=new Image;return s.src=`${Vh}${e}-${a}.png`,s.decode().then(()=>s)}),i=Promise.all(o).then(a=>{let s=a[0].naturalWidth,l=document.createElement("canvas");l.width=l.height=s;let c=l.getContext("2d",{willReadFrequently:!0}),f=new Uint8Array(s*s*4*a.length);a.forEach((d,h)=>{c.clearRect(0,0,s,s),c.drawImage(d,0,0,s,s),f.set(c.getImageData(0,0,s,s).data,h*s*s*4)});let u=new jr(f,s,s,a.length);fn[t].value=Xh(u)}).catch(()=>console.warn(`Couldn't load the ${e} textures: ${r}`));Yl.push(i)}function a3(){return Promise.all(Yl).then(()=>Object.values(fn).map(e=>e.value).filter(Boolean))}var s3=`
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
`;var $h=["even","rings","lush"];function c3(e=1){let n=Math.imul((e|0)^24350,2654435761)>>>0;return n=(n^n>>>15)>>>0,$h[n%$h.length]}var Kh={width:.8,phase:.5};var er={metres:3.2,size:1024,phone:512};function ql(e,n){let t=Float32Array.from({length:n*n},()=>e());return(r,o)=>{let i=r*n,a=o*n,s=Math.floor(i),l=Math.floor(a),c=i-s,f=a-l,u=c*c*(3-2*c),d=f*f*(3-2*f),h=(s%n+n)%n,g=(h+1)%n,x=(l%n+n)%n*n,p=(x+n)%(n*n);return(t[x+h]*(1-u)+t[x+g]*u)*(1-d)+(t[p+h]*(1-u)+t[p+g]*u)*d}}function*h3({size:e=er.size,seed:n=11}={}){let t=pf(n),r=e*e,o=new Float32Array(r).fill(.1),i=new Float32Array(r).fill(.16),a=new Float32Array(r),s=(p,m)=>(m%e+e)%e*e+(p%e+e)%e,l=e/er.metres,c=ql(t,9),f=ql(t,40),u=ql(t,190),d=Math.round(er.metres**2*780);for(let p=0;p<d;p++){let m=p/d,S=t()*e,M=t()*e,v=(.024+.028*t()*t()+.006)*l,E=v*(.42+.22*t()),w=t()*Math.PI*2,A=Math.cos(w),_=Math.sin(w),T=t(),y=(T<.5?.3+.18*t():T<.85?.48+.2*t():.72+.28*t())*(.55+.45*m),C=(t()-.5)*.16,D=Math.ceil(v);for(let U=-D;U<=D;U++)for(let L=-D;L<=D;L++){let O=(L*A+U*_)/v;if(O<=-1||O>=1)continue;let G=(-L*_+U*A)/E,I=1-O*O,W=Math.abs(G)/I;if(W>=1)continue;let k=s(Math.round(S+L),Math.round(M+U));o[k]=y*(W>.8?.82:1)*(W<.09?.8:1)+(G>0?C:-C)*y,a[k]=.15+.85*(.35*m+.65*c(k%e/e,Math.floor(k/e)/e))}Et()&&(yield"the leaves on the ground")}let h=Math.round(er.metres**2*5200);for(let p=0;p<h;p++){let m=p/h,S=t()*e,M=t()*e,v=t()*Math.PI*2,E=(.035+.045*t())*l,w=(.28+.55*t()*(.5+.5*t()))*(.5+.5*m),A=(t()-.5)*.5;for(let _=0;_<E;_+=.8){let T=v+A*_/E;i[s(Math.round(S+Math.cos(T)*_),Math.round(M+Math.sin(T)*_))]=w}Et()&&(yield"the needles on the ground")}for(let p=0;p<er.metres**2*9;p++){let m=t()*e,S=t()*e,M=t()*Math.PI*2,v=(.08+.2*t())*l,E=.2+.35*t();for(let w=0;w<v;w+=.7){t()<.03&&(M+=(t()-.5)*.7);let A=Math.round(m+Math.cos(M)*w),_=Math.round(S+Math.sin(M)*w);for(let[T,y,C]of[[0,0,E],[1,0,E*.8],[0,1,.08]])o[s(A+T,_+y)]=C,i[s(A+T,_+y)]=C}}yield"the twigs on the ground";let g=new Uint8Array(r*4),x=Array.from({length:70},()=>[t(),t(),(.006+.016*t()**2)/er.metres,.5+.4*t()]);for(let p=0;p<e;p++){for(let m=0;m<e;m++){let S=p*e+m,M=m/e,v=p/e,E=c(M,v),w=f(M,v),A=u(M,v);g[S*4]=Math.round(255*Math.min(1,Math.max(0,o[S]*(.86+.28*E)))),g[S*4+1]=Math.round(255*Math.min(1,Math.max(0,i[S]*(.8+.4*w)))),g[S*4+2]=Math.round(255*Math.min(1,.12+.34*E+.28*w+.16*A)),g[S*4+3]=Math.round(255*Math.min(1,.45*a[S]+.35*E+.2*w))}Et()&&(yield"the mud on the ground")}for(let[p,m,S,M]of x){let v=Math.ceil(S*e);for(let E=-v;E<=v;E++)for(let w=-v;w<=v;w++){let A=Math.hypot(w,E)/(S*e);A<1&&(g[s(Math.round(p*e)+w,Math.round(m*e)+E)*4+2]=Math.round(255*M*(1-.35*A*A)))}}return g}var Yh="fl2",tr={leaves:[[.036,.027,.018],[.15,.106,.062],[.36,.27,.155]],needles:[[.042,.028,.018],[.29,.185,.11]],mud:[[.036,.027,.019],[.15,.115,.078]]},gE=[30,110],_E=.4,kn=e=>`vec3(${e.map(n=>n.toFixed(4)).join(", ")})`,qh=`
  uniform sampler2D gFloorMap;
  uniform vec4 gFloorBox;
  vec4 gFloorAt(vec3 world) {
    return texture2D(gFloorMap, vec2(world.x - gFloorBox.x, -world.z - gFloorBox.y) * gFloorBox.zw);
  }
  // A tuft's colour where it stands: duller and browner, and darker in the
  // trees' shade.
  vec3 gFloorTuft(vec3 grass, vec3 world) {
    vec4 m = gFloorAt(world);
    float gone = min(1.0, m.r + m.g + m.b);
    return mix(grass, ${kn([.11,.1,.04])}, 0.4 * gone) * (1.0 - 0.22 * m.a * gone);
  }
`,g3=`
  uniform sampler2D gFloorTile;
  uniform vec3 gFloorLeaf;
  // k: how far the floor has taken over from the grass here.
  vec3 gFloor(vec3 grass, vec3 world, inout float k) {
    // (Nothing to read past the trees' box.)
    vec2 at = vec2(world.x - gFloorBox.x, -world.z - gFloorBox.y) * gFloorBox.zw;
    if (at.x < 0.0 || at.y < 0.0 || at.x > 1.0 || at.y > 1.0) return grass;
    vec4 m = texture2D(gFloorMap, at);
    float gone = m.r + m.g + m.b;
    if (gone < 0.004) return grass;
    vec4 t = texture2D(gFloorTile, world.xz * ${(1/er.metres).toFixed(5)});
    // Gone leaf by leaf at its edge close to; evenly far off.
    float near = 1.0 - smoothstep(${gE.map(e=>e.toFixed(1)).join(", ")}, distance(world, cameraPosition));
    float h = (t.a - ${_E.toFixed(3)}) * (0.35 + 0.65 * near);
    k = smoothstep(0.2, 0.62, gone + h * 0.9);
    vec3 w = m.rgb / gone;
    // Where they meet, whichever lies higher: leaves lie on the mud.
    w.b = smoothstep(0.25, 0.75, w.b - h * 0.9);
    float litter = max(w.r + w.g, 1e-4);
    w.rg *= (1.0 - w.b) / litter;
    vec3 leaf = t.r < 0.45 ? mix(${kn(tr.leaves[0])}, ${kn(tr.leaves[1])}, t.r / 0.45) : mix(${kn(tr.leaves[1])}, ${kn(tr.leaves[2])}, (t.r - 0.45) / 0.55);
    vec3 col = leaf * gFloorLeaf * w.r
      + mix(${kn(tr.needles[0])}, ${kn(tr.needles[1])}, t.g) * w.g
      + mix(${kn(tr.mud[0])}, ${kn(tr.mud[1])}, t.b) * w.b;
    return mix(grass, col * (1.0 - 0.2 * m.a), k);
  }
`;var Zh="gr20",He=Zi,tn=rd,vE=Mr.mean,Ce=e=>Number.isInteger(e)?e.toFixed(1):String(e),xE=e=>`vec3(${e.map(Ce).join(", ")})`,SE="vec3(0.8, 0.95, 1.02)",lo={gWindDir:{value:[1,0]},gWindOff:{value:0},gWindK:{value:0},gWet:{value:0},gDry:{value:0},gRain:{value:0},gTime:{value:0},gFarRough:{value:[0,1,2,3]},gFarRoughK:{value:0}},EE={on:!0},ME=`
  uniform vec2 gWindDir;
  uniform float gWindOff;
  uniform float gWindK;
  uniform float gWet;
  uniform float gDry;
  uniform float gRain;
  uniform float gTime;
  uniform vec4 gFarRough;
  uniform float gFarRoughK;
`;function wE(e){let n=jl(e?.wet),t=jl(e?.dry)*(1-n);if(!e||e.still)return{wind:0,speed:0,dir:[1,0],wet:n,dry:t};let r=Math.max(0,e.mph??0),o=Math.min(1,Math.max(0,(r-3)/17)),i=Math.max(.6,Math.min(1.4,1+((e.gust??1)-1)*1.3)),a=Math.min(1,o*i),s=Math.max(0,e.gusting??r)*.447*.65;return{wind:a,speed:s,dir:e.dir??[1,0],wet:n,dry:t}}var jl=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,Zl=null;function T3(e,n){let t=Zl===null?0:Math.min(.25,Math.max(0,e-Zl));Zl=e;let r=wE(n),o=lo;o.gWindDir.value=r.dir,o.gWindOff.value+=r.speed*t,o.gWindK.value+=(r.wind-o.gWindK.value)*Math.min(1,t*1.2),o.gWindK.value<.002&&r.wind===0&&(o.gWindK.value=0),o.gWet.value=r.wet,o.gDry.value=r.dry,o.gRain.value=EE.on?jl(n?.rain):0,o.gTime.value=e%600;for(let i of jh)i(o);return r}var jh=new Set;function A3(e){return jh.add(e),e}var Qh=([e,n])=>[n,-e],Jh=`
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
    grass = mix(grass, grass * ${SE}, min(k, 1.0) * clover);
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
`,bE=`
  ${ME}
  const vec3 G_STRAW = ${No(mt.straw)};
  const float G_WET = ${ed.toFixed(4)};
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
`,ep=`
  ${bE}

  // The far rough (sim/farrough.mjs; fragment shaders only - GROUND, not
  // GROUND_COLOUR, which the long grass's vertices run): past where the 3D long grass thins,
  // the rough read as standing grass - its colours the long grass's own
  // (look/longgrass.js: a clump's foot 0.7 of the ground's colour, its tips
  // 1.15) - darker in the gaps between tufts, the tops paler and showing
  // more when looked across low, and the long grass's own wave
  // (the same sine down the wind) brightening it as it passes. k: how long
  // the grass is (gWindWaves's k: 1 the rough's).
  // (gAir: how much of the from-the-air look this spot has, for the
  // grass's light after it - look/glsl/grasslight.js glAir.)
  float gAir = 0.0;
  vec3 gFarRoughLook(vec3 grass, vec2 w, vec3 world, float k) {
    // (The finer tufts' blur worked out first: derivatives only outside a branch.)
    float fine = 1.0 - smoothstep(0.08, 0.35, fwidth(w.x * 2.6));
    // (And a pixel's size on the ground, for the grain.)
    float gPx = sqrt(max(length(dFdx(w)) * length(dFdy(w)), 1e-8));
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
      if (air > 0.0) {
        // The feeling of millions of blades (sim/grassair.mjs; the owner,
        // 6 December 2026: "all three"). Looked down on, into the sward -
        // its gaps deeper, its colour fuller; looked across, the blades'
        // paler tips.
        float tAir = min(1.0, air);
        gAir = tAir;
        vec3 tE = normalize(cameraPosition - world);
        float tDown = smoothstep(${Ce(He.down.from)}, ${Ce(He.down.to)}, tE.y);
        float tGap = 1.0 - smoothstep(0.34, 0.66, c);
        grass = mix(grass, grass * mix(vec3(1.0), ${xE(He.down.gap)}, tGap), tDown * tAir * ${Ce(He.down.k)});
        // Clumps standing up towards the camera: the finer lumps given a
        // height and looked through along the eye's line, top down - each
        // drawn out away from the camera as a tuft standing there would
        // be, so the ground between the real clumps is more of them.
        vec2 tOff = tE.xz / max(tE.y, ${Ce(He.stand.low)}) * (${Ce(He.stand.high)} * min(k, 1.5));
        float tLen = length(tOff);
        tOff *= min(1.0, ${Ce(He.stand.reach/He.stand.scale)} / max(tLen, 1e-4));
        tLen = max(min(tLen, ${Ce(He.stand.reach/He.stand.scale)}), ${Ce(He.stand.wide)});
        vec2 tDir = length(tE.xz) > 1e-4 ? normalize(tE.xz) : vec2(1.0, 0.0);
        float tEdge = max(gPx, 0.02);
        float tUp = 0.0;
${Array.from({length:He.stand.steps},(e,n)=>`        {
          vec2 sId = floor((w + tOff * ${Ce(n/(He.stand.steps-1))}) * ${Ce(He.stand.scale)});
          float sH = gHash(sId + 13.0);
          vec2 sD = (sId + 0.5 + (vec2(sH, fract(sH * 57.31)) - 0.5) * ${Ce(He.stand.jitter)}) / ${Ce(He.stand.scale)} - w;
          float sS = dot(sD, tDir) / tLen;
          float sR = ${Ce(He.stand.wide)} * (0.45 + 0.55 * sH) * (1.0 - sS);
          tUp = max(tUp, (1.0 - smoothstep(sR - tEdge, sR, abs(sD.x * tDir.y - sD.y * tDir.x))) * smoothstep(-0.08, 0.0, sS) * step(sS, 1.0) * (0.3 + 0.7 * sS));
        }`).join(`
`)}
        float tStand = (1.0 - smoothstep(${Ce(He.stand.gone[0])}, ${Ce(He.stand.gone[1])}, gPx * ${Ce(He.stand.scale)})) * tAir;
        grass *= mix(1.0, mix(${Ce(He.stand.foot)}, ${Ce(He.stand.tip)}, tUp), tStand);
        grass = mix(grass, mix(grass, vec3(gLuma(grass)), ${Ce(He.down.grey)}) * ${Ce(He.down.lift)}, (1.0 - tDown) * tAir * ${Ce(He.down.tips)});
        // A grain: smooth lumps a few pixels across however far off, drawn
        // out one way - their size steps by doubling, each step faded into
        // the next, never so fine that they fizz as the camera moves.
        vec2 tQ = vec2(dot(w, vec2(0.8, 0.6)), dot(w, vec2(-0.6, 0.8)));
        float tLv = log2(gPx * ${Ce(He.grain.px)});
        float tL0 = floor(tLv);
        float tLf = tLv - tL0;
        vec2 tS = exp2(tL0) * vec2(${Ce(He.grain.long)}, 1.0);
        float tN0 = gNoise(tQ / tS + 7.0);
        float tN1 = gNoise(tQ / (tS * 2.0) + 7.0);
        float tG = (mix(tN0, tN1, tLf) - 0.5) / sqrt(tLf * tLf + (1.0 - tLf) * (1.0 - tLf));
        grass *= 1.0 + ${Ce(He.grain.k)} * tG * tAir;
        // The wind's roll across it: a paler crest, a darker trough.
        float tRoll = sin(dot(world.xz, gWindDir) * ${Ce(He.roll.wave)} - gWindOff * ${Ce(He.roll.wave)} + c * 4.0);
        grass = mix(grass, vec3(gLuma(grass)) * 1.1, ${Ce(He.roll.crest)} * max(tRoll, 0.0) * gWindK * tAir);
        grass *= 1.0 - ${Ce(He.roll.trough)} * max(-tRoll, 0.0) * gWindK * tAir;
        // And a slow glint on the brightest lumps.
        float tGl = mix(smoothstep(${Ce(He.glint.from)}, ${Ce(He.glint.to)}, tN0), smoothstep(${Ce(He.glint.from)}, ${Ce(He.glint.to)}, tN1), tLf) * (0.5 + 0.5 * sin(gTime * ${Ce(He.glint.pace)} + tN1 * 40.0));
        grass *= 1.0 + ${Ce(He.glint.k)} * tGl * tAir * (${Ce(He.glint.calm)} + (1.0 - ${Ce(He.glint.calm)}) * gWindK);
      }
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

  // Laid grass (sim/tufts.mjs LAID_GRASS): the rough's ground between the
  // clumps, past where its own blades are too small to draw - the blade
  // picture again, larger (blades the long grass's size, lying flat), and
  // the ground brought to the clumps' shade, so a gap in the clumps is
  // grass and never a plain patch. k: how much rough it is here. Medium
  // and High.
  vec3 gLaidGrass(vec3 grass, vec2 w, vec3 world, sampler2D detail, float scale, float k) {
    #ifdef GROUND_FINE
    float lD = distance(world, cameraPosition);
    float lK = k * smoothstep(${Ce(tn.from)}, ${Ce(tn.full)}, lD) * (1.0 - smoothstep(${Ce(tn.fadeFrom)}, ${Ce(tn.to)}, lD));
    // In patches of their own size and width: where it's read from pushed
    // about by slow waves (so here the blades are drawn larger, there
    // narrower, there turned), and a patch's shade by the same waves - no
    // lookups.
    vec2 lW = vec2(sin(w.y * ${Ce(tn.wave[0])} + 1.7 * sin(w.x * ${Ce(tn.wave[1])})), sin(w.x * ${Ce(tn.wave[2])} + 1.3 * sin(w.y * ${Ce(tn.wave[3])})));
    float lT = texture2D(detail, mat2(0.6, 0.8, -0.8, 0.6) * (w + ${Ce(tn.push)} * lW) / (scale * ${Ce(tn.scale)}) + 0.43).r;
    grass *= mix(1.0, (${Ce(tn.shade)} + ${Ce(tn.boost)} * (lT - ${Ce(vE)})) * (1.0 + ${Ce(tn.vary)} * lW.x * lW.y), lK);
    #endif
    return grass;
  }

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
  // How far the ground under the trees has taken over from the grass here
  // (glsl/floor.js gFloor): no blades, light through them or flowers there.
  float gFloorK = 0.0;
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
    vec3 flower = fract(h * 13.7) < 0.55 ? ${No(mt.daisy)} : ${No(mt.dandelion)};
    // A daisy's yellow heart.
    flower = mix(flower, ${No(mt.dandelion)}, 1.0 - smoothstep(0.003, 0.005, r));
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
`;function tp(e,n=.7){return`
    {
      vec3 lx = (viewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz;
      vec3 lz = (viewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz;
      lx = normalize(lx - normal * dot(normal, lx));
      lz = normalize(lz - normal * dot(normal, lz));
      normal = normalize(normal + (lx * ${e}.x + lz * ${e}.y) * ${n.toFixed(3)});
    }`}var R3=`co4-${Yh}`,y3=`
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
  ${qh}
`;var np=!1;function L3(e){np=!!e}var TE=0;function un(e,n,t={}){if(e.userData.twin={kind:n,options:t},np){let r=++TE,o=Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")?e.customProgramCacheKey:null;e.customProgramCacheKey=()=>`${o?o.call(e):""}#twin${r}`}return e}var AE=`${ch}-${mh}-${bh}-${Rh}-${Lh}-${Fh}`;function nr(e,n){if(e.userData.hooks)return e;e.userData.hooks=n;let t=e.onBeforeCompile,r=Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")?e.customProgramCacheKey:null,o=t===e.constructor.prototype.onBeforeCompile||!Object.prototype.hasOwnProperty.call(e,"onBeforeCompile");return e.onBeforeCompile=(i,a)=>{o||t.call(e,i,a),Oh(i,n),vh(i,n),yh(i,n),Dh(i,n),uh(i),Ah(i,e.userData.seeThrough)},e.customProgramCacheKey=()=>`${r?r.call(e):o?"":t.toString()}|${n}${e.userData.seeThrough?`+${e.userData.seeThrough}`:""}|${AE}`,o&&!e.userData.twin&&un(e,"hooked",{kind:n}),e}var rp=Hn(Xt("effects",{}),ut).seasons?qu(new Date):null,X3=rp,op=e=>e==="summer"?null:{name:e,...Zu[e]},Ln=op(rp??"summer"),ip=0;function $3({season:e="summer",upkeep:n=0}={}){Ln=op(e),ip=Math.min(1,Math.max(-1,Number.isFinite(n)?n:0))}function Ql(e){return Number.isFinite(e)?e>=2?Er.share.green:e>=.75?Er.share.fairway:Er.share.rough:Er.share.rough}var co={h:0,s:0,l:0};function Jl(e,n="grass",t=1){let r=n==="grass"?ip*t:0;if(!Ln&&!r||(e.getHSL(co),co.h<.14||co.h>.5))return e;let o=[co.h,co.s,co.l];return Ln&&(o=rl(o,Ln[n])),r&&(o=rl(o,(r>0?Er.dry:Er.lush).map(i=>i*Math.abs(r)))),e.setHSL(o[0],o[1],o[2])}var ec=(e,n,t)=>Jl(new ye(e),n,t);function RE(e,n,t,r,o,i,a,s,l){if(Math.min(e,t,o)>a+l||Math.max(e,t,o)<a-l||Math.min(n,r,i)>s+l||Math.max(n,r,i)<s-l)return!1;let c=(t-e)*(s-n)-(r-n)*(a-e),f=(o-t)*(s-r)-(i-r)*(a-t),u=(e-o)*(s-i)-(n-i)*(a-o);if(c>=0&&f>=0&&u>=0||c<=0&&f<=0&&u<=0)return!0;let d=l*l;return tc(e,n,t,r,a,s)<=d||tc(t,r,o,i,a,s)<=d||tc(o,i,e,n,a,s)<=d}function tc(e,n,t,r,o,i){let a=t-e,s=r-n,l=a*a+s*s,c=l>0?Math.max(0,Math.min(1,((o-e)*a+(i-n)*s)/l)):0,f=e+a*c-o,u=n+s*c-i;return f*f+u*u}function ap(e,n,t,r=2){let o=Math.floor((n?n.length:e.length/3)/3),i=new Uint8Array(o),a=0;for(let s=0;s<o;s++){let l=(n?n[s*3]:s*3)*3,c=(n?n[s*3+1]:s*3+1)*3,f=(n?n[s*3+2]:s*3+2)*3;RE(e[l],e[l+2],e[c],e[c+2],e[f],e[f+2],t.x,t.z,r)&&(i[s]=1,a++)}return{near:i,count:a}}function sp(e,n){let t=n.length,r=0;for(let a=0;a<t;a++)r+=n[a];let o=new Uint32Array((t-r)*3),i=new Uint32Array(r*3);for(let a=0,s=0,l=0;a<t;a++){let c=n[a]?i:o,f=n[a]?l:s;for(let u=0;u<3;u++)c[f+u]=e?e[a*3+u]:a*3+u;n[a]?l+=3:s+=3}return{far:o,near:i}}function lp(e){let n=new Map,t=new Uint32Array(e.length);for(let r=0;r<e.length;r++){let o=n.get(e[r]);o===void 0&&(o=n.size,n.set(e[r],o)),t[r]=o}return{vertices:Uint32Array.from(n.keys()),index:t}}function nc(e,n,t){let r=new e.constructor(t.length*n);for(let o=0;o<t.length;o++){let i=t[o]*n;for(let a=0;a<n;a++)r[o*n+a]=e[i+a]}return r}var CE="GROUND_UNCUT";function up(e,n){return n&&n.r>0&&(e.userData.cupCut={x:n.x,z:n.z,r:n.r}),e}var cp=new WeakMap;function fp(e){let n=cp.get(e);if(n)return n;n=new e.constructor;let t=e.userData;e.userData={};try{n.copy(e)}finally{e.userData=t}return n.userData={...t},delete n.userData.cupCut,delete n.userData.twin,n.userData.uncut=!0,n.onBeforeCompile=e.onBeforeCompile,Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")&&(n.customProgramCacheKey=e.customProgramCacheKey),n.defines={...e.defines??{},[CE]:""},t.twin&&un(n,t.twin.kind,{...t.twin.options,uncut:!0}),t.shared||n.addEventListener("dispose",()=>e.dispose()),cp.set(e,n),n}function PE(e){let n=e.elements;return n[0]===1&&n[5]===1&&n[10]===1&&n[1]===0&&n[2]===0&&n[4]===0&&n[6]===0&&n[8]===0&&n[9]===0&&n[3]===0&&n[7]===0&&n[11]===0&&n[15]===1}function LE(e,n){let t=new wt;for(let[r,o]of Object.entries(e.attributes))t.setAttribute(r,new Fe(nc(o.array,o.itemSize,n.vertices),o.itemSize,o.normalized));return t.setIndex(new Fe(n.vertices.length>65535?n.index:Uint16Array.from(n.index),1)),t}function DE(e,n){if(e.index){let t=0;for(let r=0;r<n.length;r++)n[r]>t&&(t=n[r]);e.setIndex(new Fe(t>=65535?n:Uint16Array.from(n),1))}else for(let[t,r]of Object.entries(e.attributes))e.setAttribute(t,new Fe(nc(r.array,r.itemSize,n),r.itemSize,r.normalized))}function j3(e,n=2){let t={pieces:0,uncut:0,split:0,patch:0},r=[];e.traverse(i=>{i.isMesh&&!i.isInstancedMesh&&!i.isBatchedMesh&&!Array.isArray(i.material)&&i.material?.userData?.cupCut&&r.push(i)}),e.updateWorldMatrix(!0,!0);for(let i of[...new Set(r.map(a=>a.material))].sort((a,s)=>a.id-s.id))fp(i);let o=new Map;for(let i of r){t.pieces++;let a=i.material,s=i.geometry,l=s.attributes.position;if(!l||l.isInterleavedBufferAttribute||s.groups.length||s.drawRange.start!==0||s.drawRange.count!==1/0||Object.keys(s.morphAttributes).length||!PE(i.matrixWorld))continue;let f=a.userData.cupCut,u={x:f.x-i.matrixWorld.elements[12],z:f.z-i.matrixWorld.elements[14]},d=o.get(s);if(!d){s.boundingBox||s.computeBoundingBox();let h=s.boundingBox,x=u.x<h.min.x-n||u.x>h.max.x+n||u.z<h.min.z-n||u.z>h.max.z+n?{count:0}:ap(l.array,s.index?.array??null,u,n);if(d={found:x,patch:null},x.count&&x.count<x.near.length&&!a.transparent){let p=sp(s.index?.array??null,x.near);d.patch=LE(s,lp(p.near)),DE(s,p.far),t.split++,t.patch+=x.count}o.set(s,d)}if(!(d.found.count&&!d.patch)){if(d.patch){let h=new Dt(d.patch,a);h.name=i.name?`${i.name} (round the cup)`:"round the cup";for(let x of["castShadow","receiveShadow","renderOrder","frustumCulled","visible","matrixAutoUpdate","customDepthMaterial","customDistanceMaterial"])h[x]=i[x];h.layers.mask=i.layers.mask,h.position.copy(i.position),h.quaternion.copy(i.quaternion),h.scale.copy(i.scale),h.userData={...i.userData},delete h.userData.keepGeometry;let g=i.parent;g.add(h),g.children.splice(g.children.indexOf(h),1),g.children.splice(g.children.indexOf(i)+1,0,h),h.updateMatrixWorld(!0)}i.material=fp(a),t.uncut++}}return t}function ea(e){let n=e.length,t=0;for(let r=0;r<n;r++){let[o,i]=e[r],[a,s]=e[(r+1)%n];t+=o*s-a*i}return t>0?-1:1}function dp(e,n=ea(e)){let t=e.length;return e.map((r,o)=>{let[i,a]=e[(o-1+t)%t],[s,l]=e[(o+1)%t],c=Math.hypot(s-i,l-a)||1;return[-(l-a)/c*n,(s-i)/c*n]})}function J3(e,{r:n=.01,every:t=Math.PI/12,sharp:r=Math.PI/6}={}){let o=e.length,i=ea(e),a=(f,u)=>{let d=Math.hypot(u[0]-f[0],u[1]-f[1])||1;return[(u[0]-f[0])/d,(u[1]-f[1])/d]},s=([f,u])=>[-u*i,f*i],l=[],c=[];for(let f=0;f<o;f++){let u=e[f],d=a(e[(f-1+o)%o],u),h=a(u,e[(f+1)%o]),g=s(d),x=s(h),p=Math.acos(Math.max(-1,Math.min(1,g[0]*x[0]+g[1]*x[1])));if(p<r||g[0]*h[0]+g[1]*h[1]>=0){l.push(u),c.push(f);continue}let m=Math.atan2(g[1],g[0]),S=Math.sign(g[0]*x[1]-g[1]*x[0]),M=Math.ceil(p/t);for(let v=0;v<=M;v++){let E=m+S*p*v/M;l.push([u[0]+Math.cos(E)*n,u[1]+Math.sin(E)*n]),c.push(f)}}return[l,c]}var Tr={share:.6,fadeIn:.5,minFade:4,near:il.full,end:150,fadeOut:.3,strength:1};function hp(e,{longGrass:n=!0,shed:t=!1}={}){if(t||e==="standard"||!e)return null;let r=n?il.radius[e]:void 0,o=r?r*Tr.share:Tr.near,i=o+Math.max(Tr.minFade,o*Tr.fadeIn),a=Tr.end;return{start:o,full:i,fadeFrom:a*(1-Tr.fadeOut),end:a,strength:Tr.strength}}var pp="far rough",IE="long grass";function mp(){let e=(ut==="high"||ut==="ultra")&&!Ol(IE),n=hp(ut,{longGrass:e,shed:Ol(pp)});lo.gFarRough.value=n?[n.start,n.full,n.fadeFrom,n.end]:[0,1,2,3],lo.gFarRoughK.value=n?n.strength:0}xn(2.8,pp,mp,{of:"medium"});mp();var rc=Pe&&Hn(Xt("effects",{}),ut).textures,ic=Pe&&Hn(Xt("effects",{}),ut).wetshine,oc=bt||ic,rr=null,Nt={rough:0,apron:.25,deep:.5,semi:.75,fairway:1,fairwayEdge:1.1,wear:1.5,fringe:2,tee:2,divot:2.1,verge:2.2,path:2.5,green:3,lip:4,sand:5,bank:4,water:6};function ac(e,n){let t=Nt.green-n;return t!==0&&Object.assign(e,{polygonOffset:!0,polygonOffsetFactor:t,polygonOffsetUnits:t*2}),e.userData.groundLayer=n,e}function UE(){if(rr)return rr;let e=256,n=document.createElement("canvas");n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="rgb(200,200,200)",t.fillRect(0,0,e,e);for(let r=0;r<9e3;r++){let o=Math.random()*e,i=Math.random()*e,a=Math.random()*Math.PI,s=2+Math.random()*5,l=150+Math.random()*100;t.strokeStyle=`rgba(${l},${l},${l},0.55)`,t.lineWidth=1,t.beginPath(),t.moveTo(o,i),t.lineTo(o+Math.cos(a)*s,i+Math.sin(a)*s),t.stroke()}return rr=new Do(n),rr.wrapS=rr.wrapT=_n,rr.anisotropy=8,rr.colorSpace=vn,rr}function by({light:e="#7e9a52",dark:n="#728c4c",stripeWidth:t=8,stripeAngle:r=Math.PI/2,patch:o=.22,patchScale:i=.03,detailScale:a=1.2,detail:s=.8,tint:l=.5,hole:c=null,edge:f=!1,layer:u=Nt.green,worn:d=0,soil:h="#7d6a4b",clumps:g=0,settle:x=!1,wind:p=0,dune:m=0,mow:S=0,mowDir:M=null,centre:v=null,cleanup:E=!1,rim:w=!1,edgeRings:A=!1,grain:_=null,shine:T=1}={}){let y=ac(new yn({color:16777215}),u);f&&Object.assign(y,{transparent:!0,depthWrite:!1});let C=!!c&&c.r>0;up(y,c);let D={gLight:{value:ec(e,"grass",Ql(u))},gDark:{value:ec(n,"grass",Ql(u))},gStripeWidth:{value:t},gStripeDir:{value:M?new et(...M).normalize():new et(Math.cos(r),Math.sin(r))},gMowKind:{value:S},gMowCentre:{value:new et(...v??[0,0])},gPatch:{value:o},gPatchScale:{value:i},gDetail:Pe?Xo().tGrass:{value:UE()},gDetailScale:{value:a},gDetailStrength:{value:s},gTint:{value:l},gHole:{value:new J(c?.x??0,c?.z??0,c?.r??0)},gWorn:{value:d},gSoil:{value:new ye(h)},gClumps:{value:g},gWindy:{value:p},gDune:{value:m},gGrain:{value:new J(..._?[...new et(..._).normalize().toArray(),od.sheen]:[1,0,0])},gShine:{value:T}};return y.onBeforeCompile=U=>{Object.assign(U.uniforms,D,lo),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gWorld;${f?`
attribute float gEdgeIn;
varying float gEdge;`:""}${w||A?`
attribute float gRimIn;
varying float gRim;`:""}`).replace("#include <project_vertex>",`#include <project_vertex>
gWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;${f?`
gEdge = gEdgeIn;`:""}${w||A?`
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
        ${f?"varying float gEdge;":""}
        ${w||A?"varying float gRim;":""}
        ${Pe?Ut?`#define GROUND_FINE
#define GROUND_PHONE`:`#define GROUND_FINE
#define GROUND_TEX`:""}
        ${rc?"#define GROUND_HERO":""}
        ${oc?"#define GROUND_PUDDLES":""}
        ${ic&&!x?"#define GROUND_SHINE":""}
        ${Jh}
        ${ep}
        float gPuddle = 0.0;
        float gDrops = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec2 w = gWorld.xz;
          float stripe = 0.0;
          // Soft-edged bands, their edges wavering as a mower's do, in the
          // hole's pattern.
          if (gStripeWidth > 0.0) stripe = ${A?`gMow(${Kh.phase.toFixed(3)} - gRim / gStripeWidth + gWaver(w))`:"gMowing(w, gStripeDir, gStripeWidth, gMowKind, gMowCentre)"};
          ${E?"stripe = G_CLEANUP;":""}
          ${w?"stripe = mix(stripe, G_CLEANUP, 1.0 - smoothstep(0.55, 0.8, gRim));":""}
          // Far off - from high in a flyover - the long grass's and deep
          // rough's strongest patches eased (to the rough's), so round a
          // links hole its long grass isn't a dark, blotched band beside
          // the fairways (the owner: "a dark streaky band"). Close to, as
          // ever. (No more lookups: only how strong.)
          float gFarEase = smoothstep(${(x?or.from:or.fromAll).toFixed(1)}, ${(x?or.to:or.toAll).toFixed(1)}, distance(gWorld, cameraPosition));
          float gPatchK = mix(gPatch, min(gPatch, ${or.patch.toFixed(2)}), gFarEase);
          float gClumpK = mix(gClumps, min(gClumps, ${or.clumps.toFixed(2)}), gFarEase);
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
            // Over a dune's crest the grass thins over the sand, paler; down
            // in a swale it's lusher and greener - by its height alone, as
            // its tufts are (look/groundbits.js TUFT_GROUND), so the ground
            // and the tufts on it are one colour. (It was paler up a dune's
            // face too, by the ground's slope: the slope changes triangle
            // by triangle, so the ground showed in pale straight-edged
            // blocks between tufts that had none of it - the owner, 7
            // December 2026: "clear distinct long straight lines".)
            float crest = smoothstep(0.7, 2.6, gWorld.y);
            float hollow = 1.0 - smoothstep(-0.5, 0.25, gWorld.y);
            float thin = crest * 0.6;
            grass = mix(grass, grass * vec3(1.22, 1.12, 0.84), gDune * 0.55 * thin);
            grass = mix(grass, grass * vec3(0.86, 1.05, 0.88), gDune * 0.5 * hollow);
          }`:""}
          if (gWindy > 0.0) grass = gWindWaves(grass, w, gWorld, gWindy);
          // Past the long grass, the rough read as standing grass (look/farrough.js).
          ${Pe?"grass = gFarRoughLook(grass, w, gWorld, gWindy); glAir = gAir;":""}
          float d;
          float fade;
          grass = gBlades(grass, w, gDetail, gDetailScale, gDetailStrength, d, fade);
          // Under the long grass close to, its blades bolder (NEAR_FLOOR).
          if (gClumps > 0.5) grass *= 1.0 + ${Mr.boost.toFixed(2)} * fade * (d - ${Mr.mean.toFixed(3)}) * (1.0 - smoothstep(${Mr.from.toFixed(1)}, ${Mr.to.toFixed(1)}, distance(gWorld, cameraPosition)));
          // Laid grass: the blade picture again, larger, on the rough's
          // ground between the clumps (sim/tufts.mjs LAID_GRASS).
          if (gClumps > 0.5) grass = gLaidGrass(grass, w, gWorld, gDetail, gDetailScale, 1.0);
          #ifdef GROUND_FINE
          // Daisies and dandelions in the rough, close up (not on the
          // phone: a pixel's too big for one).
          #ifndef GROUND_PHONE
          if (gClumps > 0.0) grass = gFlowers(grass, w, min(gClumps, 1.0));
          #endif
          #endif
          ${f?`// Worn: scuffs of bare soil through the grass, most where it's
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
          ${x?`grass = mix(grass, mix(gLight, gDark, 0.5) * ${or.flat.toFixed(2)}, gFarEase * ${or.settle.toFixed(2)});`:""}
          // A shade darker after rain.
          grass = gWetGround(grass);
          ${oc?`// On Ultra (or with wet reflections), after rain: puddles lying in the turf - in patches,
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
          ${C?`// The cup's hole - only in the patch round the cup (look/cupcut.js:
          // anywhere else the twin without it is drawn, GROUND_UNCUT).
          #ifndef GROUND_UNCUT
          if (gHole.z > 0.0 && distance(gWorld.xz, gHole.xy) < gHole.z) discard;
          #endif`:""}
          ${f?`// A ragged, soft line where it gives way to the ground beneath.
          float cut = 0.2 + 0.45 * gNoise(w * 0.35) + 0.2 * gNoise(w * 1.7);
          // Worn grass fades in softly and in clumps - thin here, thick
          // there - rather than to a ragged line.
          diffuseColor.a *= gWorn > 0.0
            ? smoothstep(0.12, 0.55, gEdge * (0.2 + 1.0 * gNoise(w * 1.3 + 7.0) + 0.45 * gNoise(w * 3.4)))
            : smoothstep(cut - 0.14, cut + 0.14, gEdge);`:""}
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Pe?tp("gLean"):""}`).replace("#include <opaque_fragment>",`#if defined(GROUND_PUDDLES) && defined(USE_FOG)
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
        #include <opaque_fragment>`)},y.customProgramCacheKey=()=>`grass-v14${m>0?"d":""}-${Zh}-${bt?"u":Pe?"h":"s"}${rc?"-hero":""}${Ut?"-p":""}${f?"-edge":""}${E?"-clean":""}${w?"-rim":""}${A?"-er2":""}${ic?"-shine":""}${x?"-st":""}${C?"-cup":""}-r1`,un(y,"grass",{light:D.gLight.value,dark:D.gDark.value,stripeWidth:t,stripeAngle:r,mow:S,mowDir:M,centre:v,cleanup:E,rim:w,edgeRings:A,patch:o,patchScale:i,detailScale:a,detail:s,detailMap:D.gDetail,tint:l,hole:c,edge:f,layer:u,worn:d,soil:h,clumps:g,settle:x,wind:p,dune:m,grain:_,fine:Pe,hero:rc,tex:Pe,puddleDark:oc}),nr(y,"ground")}function Ty(e,n,t=()=>0,r=0){return NE(e,[{off:0,edge:1},{off:n,edge:0}],t,r)}function NE(e,n,t=()=>0,r=0){let o=e.length,i=ea(e),a=dp(e,i),s=typeof n=="function"?n:()=>n,l=e.map((g,x)=>s(x)),c=l[0].length,f=[],u=[],d=[];for(let g=0;g<o;g++){let[x,p]=e[g],[m,S]=a[g];for(let M of l[g]){let v=x+m*M.off,E=p+S*M.off;f.push(v,t(v,E)+r,E),u.push(M.edge)}for(let M=0;M+1<c;M++){let v=g*c+M,E=(g+1)%o*c+M,w=l[g][M+1].off>l[g][M].off;i>0===w?d.push(v,v+1,E,E,v+1,E+1):d.push(v,E,v+1,E,E+1,v+1)}}let h=new wt;return h.setAttribute("position",new en(f,3)),h.setAttribute("gEdgeIn",new en(u,1)),h.setIndex(d),h.computeVertexNormals(),h}function Ay(e,n,t,r){let o=e.geometry.attributes.position,i=new Float32Array(o.count);for(let a=0;a<o.count;a++){let s=o.getX(a)-n,l=o.getZ(a)-t;i[a]=r(Math.atan2(l,s))-Math.hypot(s,l)}return e.geometry.setAttribute("gRimIn",new Fe(i,1)),e}function Ry(e){return{mow:e.kind,mowDir:Qh(e.dir)}}function yy(e,n,t,r,o=1){let i=[],a=(s,l,c,f)=>{let u=Math.max(1,Math.ceil(Math.hypot(c-s,f-l)/o));for(let d=0;d<u;d++)i.push([s+(c-s)*d/u,l+(f-l)*d/u])};return a(e,n,t,n),a(t,n,t,r),a(t,r,e,r),a(e,r,e,n),i}var _t=mt,gp=1,ta=1.25,or={fromAll:90,toAll:240,from:25,to:110,patch:.2,clumps:.6,flat:.92,settle:.75},Cy={rough:{light:_t.rough[0],dark:_t.rough[1],stripeWidth:0,patch:.35,patchScale:.02,detailScale:.9,tint:.7,clumps:gp,wind:1,shine:.25,layer:Nt.rough},deep:{light:_t.deep,dark:_t.deep,stripeWidth:0,patch:.45,patchScale:.05,detailScale:.7,detail:1,tint:.8,clumps:ta,wind:1,settle:!0,layer:Nt.deep},duneRough:{light:_t.duneRough,dark:_t.duneRough,stripeWidth:0,patch:.2,patchScale:.03,detailScale:.9,detail:1,tint:.6,clumps:gp*.8,wind:2,dune:1,shine:.25,layer:Nt.rough},fescue:{light:_t.fescue,dark:_t.fescueDry,stripeWidth:0,patch:.22,patchScale:.035,detailScale:.6,detail:1,tint:.6,clumps:ta*.7,wind:2.6,dune:1,settle:!0,layer:Nt.deep},hay:{light:_t.hay,dark:_t.hayDry,stripeWidth:0,patch:.25,patchScale:.03,detailScale:.6,detail:1,tint:.55,clumps:ta*.6,wind:3.2,dune:1,settle:!0,layer:Nt.deep},longGreen:{light:_t.longGreen,dark:_t.longGreen,stripeWidth:0,patch:.65,patchScale:.035,detailScale:.7,detail:1,tint:.9,clumps:ta*1.3,wind:2.3,dune:.7,settle:!0,layer:Nt.deep},fairway:{light:_t.fairway[0],dark:_t.fairway[1],stripeWidth:9,stripeAngle:Math.PI/2,patch:.18,layer:Nt.fairway},semi:{light:_t.firstCut[0],dark:_t.firstCut[1],stripeWidth:0,patch:.26,patchScale:.03,detailScale:.8,tint:.6,clumps:.35,wind:.5,shine:.6,layer:Nt.semi},green:{light:_t.green[0],dark:_t.green[1],stripeWidth:3,stripeAngle:0,patch:.1,patchScale:.08,detailScale:.5,detail:.5,tint:.2,layer:Nt.green},fringe:{light:_t.fringe,dark:_t.fringe,stripeWidth:0,patch:.12,detailScale:.7,layer:Nt.fringe},tee:{light:_t.tee[0],dark:_t.tee[1],stripeWidth:1.5,stripeAngle:0,patch:.1,layer:Nt.tee}};function Py(e,n,t=Nt.fairway){let r=new Dt(e,n);return r.renderOrder=-10+t,r.receiveShadow=!0,r}var FE=Object.freeze({pine:1.23,leaf:.68,plane:.7,birch:.39,willowleaf:.49,poplar:.53,bush:.31,oak:1.07,chestnut:1.53,chestnutwhorl:1.53,spruce:1.06,beech:1.31,hawthorn:.45,scots:.95,cedar:.95,holly:.43}),OE=.6,_p=.25,na=60,ra=e=>(FE[e]??1)*OE;function vp(e,n,t){let r=a=>Math.min(na,Math.max(1,Math.ceil(a/t-_p))),[o,i]=[r(e),r(n)];return o*i===1?[0,0]:[o,i]}function xp(e,n){let t=Math.min(na-1,2*Math.round((2*e/n-1)/2)+1);return t>=3?t:0}function sc(e,n,t){let r=Math.sin(e*12.9898+n*78.233+t*37.719)*43758.5453;return Math.floor((r-Math.floor(r))*256)&255}var Ar=4,lc=(e,n,t,r=!1)=>[e,n,t&255,r?1:0],Sp=.47,Ep=.4;var Mp=`vec4 scaledTiles(vec4 lt, float s) {
  if (abs(s - 1.0) < 1e-4) return lt;
  if (lt.w > 0.5) {
    float across = (lt.x >= 3.0 ? lt.x : 1.5) * s;
    float n = min(${(na-1).toFixed(1)}, 2.0 * floor((across - 1.0) / 2.0 + 0.5) + 1.0);
    n = n >= 3.0 ? n : 0.0;
    return vec4(n, n, lt.zw);
  }
  vec2 k = min(vec2(${na.toFixed(1)}), max(vec2(1.0), ceil(max(lt.xy, vec2(1.0)) * s - ${_p.toFixed(2)})));
  return vec4(k.x * k.y < 1.5 ? vec2(0.0) : k, lt.zw);
}`;var HE={least:.78,turn:.3,drop:.12,shade:[.84,1.16],tint:[1.07,1.03,.88],sharp:.7,far:[12,6]},BE=`attribute vec4 leafTile;
varying vec4 vLeafTile;
${Mp}`,GE=`vLeafTile = floor(leafTile * 255.0 + 0.5);
  #if defined( USE_BATCHING )
    vLeafTile = scaledTiles(vLeafTile, pow(max(1e-6, length(batchingMatrix[0].xyz) * length(batchingMatrix[1].xyz) * length(batchingMatrix[2].xyz)), 1.0 / 3.0));
  #elif defined( USE_INSTANCING )
    vLeafTile = scaledTiles(vLeafTile, pow(max(1e-6, length(instanceMatrix[0].xyz) * length(instanceMatrix[1].xyz) * length(instanceMatrix[2].xyz)), 1.0 / 3.0));
  #endif`,kE="varying vec4 vLeafTile;";function zE(e,n,t=!0){let r=i=>i.toFixed(5),o=HE;return`#ifdef USE_MAP
  vec2 fLeafUv = vMapUv;
  vec4 sampledDiffuseColor;
  {
    // (Its whole numbers made whole again: handed across the card they come
    // out a hair off on some cards, and the chance sums below magnify a hair
    // into speckle that changes frame to frame - a crown close to the camera
    // drawn as a fading, dotted ghost.)
    vec4 tTile = floor(vLeafTile + 0.5);
    vec2 tCs = vec2(${r(1/e)}, ${r(1/n)});
    vec2 tOrg = floor(vMapUv / tCs) * tCs;
    vec2 tC = (vMapUv - tOrg) / tCs;
    vec2 tK = max(tTile.xy, vec2(1.0));
    float tZ = tTile.z;
    vec2 tT = tC * tK;
    vec2 tDx = dFdx(tT);
    vec2 tDy = dFdy(tT);
    // (How much of the card's picture shown once: by a cluster's size on screen.)
    float tFar = smoothstep(${r(1/o.far[0])}, ${r(1/o.far[1])}, max(length(tDx), length(tDy)));
    // (The clusters worked out only on a card that has them, and their
    // picture read only where some of it shows: tFar below 1.)
    bool tOn = tTile.x * tTile.y > 0.5;
    vec4 tLeaf = vec4(0.0);
    if (tOn) {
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
    if (tTile.w > 0.5 && length((tI + 0.5 - vec2(tShift, 0.0)) / tK - 0.5) + ${r(Ep)} / tK.x > ${r(Sp)}) tCut = 1.0;
    vec2 tUv = tOrg + (0.01 + clamp(tF, 0.0, 1.0) * 0.98) * tCs;
    fLeafUv = tUv;
    if (tFar < 1.0) {
    tLeaf = textureGrad(map, tUv, tDx * tCs * ${r(o.sharp)} / tS, tDy * tCs * ${r(o.sharp)} / tS);
    tLeaf.a *= 1.0 - tCut;
    ${t?`tLeaf.rgb *= (${r(o.shade[0])} + ${r(o.shade[1]-o.shade[0])} * fract(tH * 256.0)) * mix(vec3(1.0), vec3(${o.tint.map(r).join(", ")}), fract(tH2 * 29.0));`:""}
    }
    }
    // (A card showing its picture once: exactly as it was. Read only where
    // its weight is above 0 somewhere in this pixel's 2 x 2 block, so the
    // block's own derivatives for its mip still hold.)
    float tNeed = tOn ? tFar : 1.0;
    float tNy = dFdy(tNeed);
    vec4 tOne = vec4(0.0);
    if (tNeed + abs(dFdx(tNeed)) + abs(tNy) + abs(dFdx(tNy)) > 0.0) tOne = texture2D(map, vMapUv);
    sampledDiffuseColor = tOn ? mix(tLeaf, tOne, tFar) : tOne;
  }
  diffuseColor *= sampledDiffuseColor;
#endif`}function cc(e,n,t,r=!0){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${BE}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${GE}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${kE}`).replace("#include <map_fragment>",zE(n,t,r)).replace(/vMapUv \* LEAF_GRID/g,"fLeafUv * LEAF_GRID")}var VE={solid:[420,640],back:.62};function wp(e,n,t,r,o=VE){let i=a=>a.toFixed(5);return`// Its kind's clusters at its cards' size, each turned by chance, and
        // clear between them - no dark balloon under the leaves.
        // (Its cell's corner made exact again, as the leaf cards' tiles are.)
        vec2 tCell = floor(vCell * vec2(${i(e)}, ${i(n)}) + 0.5) / vec2(${i(e)}, ${i(n)});
        float tSpans[${t.length}] = float[${t.length}](${t.map(i).join(", ")});
        tQ *= ${i(r)} / tSpans[int(tCell.x * ${i(e)} + 0.5) + int(tCell.y * ${i(n)} + 0.5) * ${e}];
        vec2 tDqx = dFdx(tQ);
        vec2 tDqy = dFdy(tQ);
        vec2 tQi = floor(tQ);
        vec2 tQf = tQ - tQi;
        float tQh = fract(sin(dot(tQi + tCell * 16.0, vec2(12.9898, 78.233))) * 43758.5453);
        if (tQh < 0.5) tQf.x = 1.0 - tQf.x;
        if (fract(tQh * 4.0) < 0.5) tQf.y = 1.0 - tQf.y;
        if (fract(tQh * 16.0) < 0.5) { tQf = tQf.yx; tDqx = tDqx.yx; tDqy = tDqy.yx; }
        vec2 tUv = tCell + (0.02 + tQf * 0.96) * tCellSize;
        vec4 tLeaf = textureGrad(tLeaves, tUv, tDqx * tCellSize, tDqy * tCellSize);
        diffuseColor.a *= mix(smoothstep(0.2, 0.6, tLeaf.a), 1.0, smoothstep(${i(o.solid[0])}, ${i(o.solid[1])}, length(vViewPosition)));
        if (diffuseColor.a < 0.04) discard;
        // (Its far side, seen between the clusters: in the tree's shade.)
        if (!gl_FrontFacing) diffuseColor.rgb *= ${i(o.back)};`}function $e(e,n=!1){let t=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),o=new Set(Object.keys(e[0].morphAttributes)),i={},a={},s=e[0].morphTargetsRelative,l=new wt,c=0;for(let f=0;f<e.length;++f){let u=e[f],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;i[h]===void 0&&(i[h]=[]),i[h].push(u.attributes[h]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(s!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.morphAttributes[h])}if(n){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(t){let f=0,u=[];for(let d=0;d<e.length;++d){let h=e[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+f);f+=e[d].attributes.position.count}l.setIndex(u)}for(let f in i){let u=bp(i[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let h=[];for(let x=0;x<a[f].length;++x)h.push(a[f][x][d]);let g=bp(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function bp(e){let n,t,r,o=-1,i=0;for(let c=0;c<e.length;++c){let f=e[c];if(n===void 0&&(n=f.array.constructor),n!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=f.normalized),r!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=f.gpuType),o!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=f.count*t}let a=new n(i),s=new Fe(a,t,r),l=0;for(let c=0;c<e.length;++c){let f=e[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let d=0,h=f.count;d<h;d++)for(let g=0;g<t;g++){let x=f.getComponent(d,g);s.setComponent(d+u,g,x)}}else a.set(f.array,l);l+=f.count*t}return o!==void 0&&(s.gpuType=o),s}function fc(e,n=1e-4){n=Math.max(n,Number.EPSILON);let t={},r=e.getIndex(),o=e.getAttribute("position"),i=r?r.count:o.count,a=0,s=Object.keys(e.attributes),l={},c={},f=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let S=0,M=s.length;S<M;S++){let v=s[S],E=e.attributes[v];l[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let w=e.morphAttributes[v];w&&(c[v]||(c[v]=[]),w.forEach((A,_)=>{let T=new A.array.constructor(A.count*A.itemSize);c[v][_]=new A.constructor(T,A.itemSize,A.normalized)}))}let h=n*.5,g=Math.log10(1/n),x=Math.pow(10,g),p=h*x;for(let S=0;S<i;S++){let M=r?r.getX(S):S,v="";for(let E=0,w=s.length;E<w;E++){let A=s[E],_=e.getAttribute(A),T=_.itemSize;for(let y=0;y<T;y++)v+=`${Math.trunc(_[u[y]](M)*x+p)},`}if(v in t)f.push(t[v]);else{for(let E=0,w=s.length;E<w;E++){let A=s[E],_=e.getAttribute(A),T=e.morphAttributes[A],y=_.itemSize,C=l[A],D=c[A];for(let U=0;U<y;U++){let L=u[U],O=d[U];if(C[O](a,_[L](M)),T)for(let G=0,I=T.length;G<I;G++)D[G][O](a,T[G][L](M))}}t[v]=a,f.push(a),a++}}let m=e.clone();for(let S in e.attributes){let M=l[S];if(m.setAttribute(S,new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),S in c)for(let v=0;v<c[S].length;v++){let E=c[S][v];m.morphAttributes[S][v]=new E.constructor(E.array.slice(0,a*E.itemSize),E.itemSize,E.normalized)}}return m.setIndex(f),m}function Fy(e,n=Math.PI/3){let t=e.index?e.toNonIndexed():e,r=t.attributes.position,o=r.count,i;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)i=r.array;else{i=new Float64Array(o*3);for(let v=0;v<o;v++)i[3*v+0]=r.getX(v),i[3*v+1]=r.getY(v),i[3*v+2]=r.getZ(v)}let a=Math.cos(n),s=(1+1e-10)*100,l=o/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){let E=9*v,w=i[E+0],A=i[E+1],_=i[E+2],T=i[E+3],y=i[E+4],C=i[E+5],D=i[E+6],U=i[E+7],L=i[E+8],O=D-T,G=U-y,I=L-C,W=w-T,k=A-y,K=_-C,j=G*K-I*k,_e=I*W-O*K,pe=O*k-G*W,Le=1/(Math.sqrt(j*j+_e*_e+pe*pe)||1);c[3*v+0]=j*Le,c[3*v+1]=_e*Le,c[3*v+2]=pe*Le}let f=new Int32Array(o),u=new Float64Array(o*3),d=1;for(;d<o*2;)d<<=1;let h=d-1,g=new Int32Array(d),x=0;for(let v=0;v<o;v++){let E=3*v,w=Math.trunc(i[E+0]*s),A=Math.trunc(i[E+1]*s),_=Math.trunc(i[E+2]*s),T=(Math.imul(w,73856093)^Math.imul(A,19349663)^Math.imul(_,83492791))&h;for(;;){let y=g[T];if(y===0){let D=3*x;u[D+0]=w,u[D+1]=A,u[D+2]=_,g[T]=x+1,f[v]=x++;break}let C=3*(y-1);if(u[C+0]===w&&u[C+1]===A&&u[C+2]===_){f[v]=y-1;break}T=T+1&h}}let p=new Int32Array(x+1);for(let v=0;v<o;v++)p[f[v]+1]++;for(let v=0;v<x;v++)p[v+1]+=p[v];let m=new Int32Array(o),S=p.slice(0,x);for(let v=0;v<l;v++){let E=3*v;m[S[f[E+0]]++]=v,m[S[f[E+1]]++]=v,m[S[f[E+2]]++]=v}let M=new Float32Array(o*3);for(let v=0;v<l;v++){let E=3*v,w=c[E+0],A=c[E+1],_=c[E+2];for(let T=0;T<3;T++){let y=E+T,C=f[y],D=0,U=0,L=0;for(let G=p[C],I=p[C+1];G<I;G++){let W=3*m[G],k=c[W+0],K=c[W+1],j=c[W+2];w*k+A*K+_*j>a&&(D+=k,U+=K,L+=j)}let O=1/(Math.sqrt(D*D+U*U+L*L)||1);M[3*y+0]=D*O,M[3*y+1]=U*O,M[3*y+2]=L*O}}return t.setAttribute("normal",new Fe(M,3,!1)),t}var WE={size:70,fine:26,hue:.03,sat:.08,light:.055};function Tp(e,n,t=0){let r=WE,o=pi(e,n,r.size,t^334461)*2-1,i=pi(e+113.7,n-41.3,r.fine,t^11239)*2-1,a=.7*o+.3*i,s=pi(e-57.1,n+89.9,r.size*1.3,t^30657)*2-1;return{hue:-r.hue*a,sat:r.sat*s,light:r.light*a}}var $o={radius:9,crowded:6,hue:.012,sat:.04,light:.045};function Ap(e,{radius:n=$o.radius,crowded:t=$o.crowded}={}){let r=n,o=new Map,i=(l,c)=>l*73856093+c*19349663;e.forEach(([l,c],f)=>{let u=i(Math.floor(l/r),Math.floor(c/r)),d=o.get(u);d?d.push(f):o.set(u,[f])});let a=new Float32Array(e.length),s=n*n;return e.forEach(([l,c],f)=>{let u=Math.floor(l/r),d=Math.floor(c/r),h=0;for(let g=u-1;g<=u+1;g++)for(let x=d-1;x<=d+1;x++)for(let p of o.get(i(g,x))??[]){if(p===f)continue;let m=e[p][0]-l,S=e[p][1]-c;m*m+S*S<=s&&h++}a[f]=Math.max(0,1-h/t)}),a}function Rp(e,n){let t=n*2-1;return{hue:e.hue-$o.hue*t,sat:e.sat+$o.sat*t,light:e.light+$o.light*t}}var Dn={r:{oak:2.1,leaf:1.8,willow:1.9,poplar:1.3,birch:1.2,bush:1,pine:1.7,scots:1.7,spruce:1.6,column:1.1,snag:.9,beech:2.2,chestnut:2,cedar:2.3,holly:1.1,hawthorn:1.2},least:.6,most:3,spread:[.6,1.15],needles:new Set(["pine","scots","spruce","column","cedar"]),lift:.02},yp={leaves:[1,1,1],needles:[1.12,.92,.78],soil:[.92,.9,.88]};function Cp(e,n=1,t=0){let r=Dn.r[e]??Dn.r.leaf,o=l=>{let c=Math.sin((t+1)*l)*43758.5453;return c-Math.floor(c)},i=Dn.spread[0]+(Dn.spread[1]-Dn.spread[0])*o(78.233),a=Math.min(Dn.most,Math.max(Dn.least,r*n*i)),s=e==="snag"?"soil":Dn.needles.has(e)?"needles":"leaves";return{r:a,litter:s,turn:o(12.9898)*Math.PI*2}}var uc=1024;function*Pp(e){let n=e.index,t=e.getAttribute("position");if(t===void 0)return;let r=e.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Fe(new Float32Array(t.count*3),3),e.setAttribute("normal",r);else for(let g=0,x=r.count;g<x;g++)r.setXYZ(g,0,0,0);let o=new J,i=new J,a=new J,s=new J,l=new J,c=new J,f=new J,u=new J,d=0;if(n)for(let g=0,x=n.count;g<x;g+=3){let p=n.getX(g+0),m=n.getX(g+1),S=n.getX(g+2);o.fromBufferAttribute(t,p),i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,S),f.subVectors(a,i),u.subVectors(o,i),f.cross(u),s.fromBufferAttribute(r,p),l.fromBufferAttribute(r,m),c.fromBufferAttribute(r,S),s.add(f),l.add(f),c.add(f),r.setXYZ(p,s.x,s.y,s.z),r.setXYZ(m,l.x,l.y,l.z),r.setXYZ(S,c.x,c.y,c.z),++d%uc===0&&Et()&&(yield)}else for(let g=0,x=t.count;g<x;g+=3)o.fromBufferAttribute(t,g+0),i.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),f.subVectors(a,i),u.subVectors(o,i),f.cross(u),r.setXYZ(g+0,f.x,f.y,f.z),r.setXYZ(g+1,f.x,f.y,f.z),r.setXYZ(g+2,f.x,f.y,f.z),++d%uc===0&&Et()&&(yield);let h=new J;for(let g=0,x=r.count;g<x;g++)h.fromBufferAttribute(r,g),h.normalize(),r.setXYZ(g,h.x,h.y,h.z),++d%uc===0&&Et()&&(yield);r.needsUpdate=!0}function XE(e){return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var fo=null;function $E(){if(fo)return fo;let e=512,n=document.createElement("canvas");n.width=n.height=e;let t=n.getContext("2d"),r=XE(61447),o=e/2;for(let i=0;i<160;i++){let a=r()*Math.PI*2,s=Math.pow(r(),.7)*o*.78,l=o*(.08+r()*.16)*(1-s/o*.5),c=t.createRadialGradient(o+Math.cos(a)*s,o+Math.sin(a)*s,0,o+Math.cos(a)*s,o+Math.sin(a)*s,l),f=40+r()*22,u=.34+r()*.2;c&&(c.addColorStop(0,`rgba(${f+22},${f+10},${f-6},${u})`),c.addColorStop(1,`rgba(${f+22},${f+10},${f-6},0)`),t.fillStyle=c,t.fillRect(0,0,e,e))}for(let i=0;i<900;i++){let a=r()*Math.PI*2,s=Math.pow(r(),.85)*o*.86,l=1-Math.pow(s/(o*.86),2);if(r()>l+.15)continue;let c=r(),[f,u,d]=c<.45?[118,82,44]:c<.75?[150,112,60]:c<.9?[92,64,38]:[98,110,52],h=.8+r()*.4;t.save(),t.translate(o+Math.cos(a)*s,o+Math.sin(a)*s),t.rotate(r()*Math.PI),t.fillStyle=`rgba(${f*h},${u*h},${d*h},${.6+r()*.35})`,t.beginPath(),t.ellipse(0,0,3+r()*4,1.6+r()*2,0,0,Math.PI*2),t.fill(),t.restore()}t.lineCap="round";for(let i=0;i<70;i++){let a=r()*Math.PI*2,s=r()*o*.7,l=o+Math.cos(a)*s,c=o+Math.sin(a)*s,f=r()*Math.PI,u=6+r()*16;t.strokeStyle=`rgba(${60+r()*30},${44+r()*20},28,${.55+r()*.3})`,t.lineWidth=1+r()*1.4,t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(f)*u,c+Math.sin(f)*u),t.stroke()}for(let i=0;i<6;i++){let a=i/6*Math.PI*2+r()*.6;t.strokeStyle="rgba(58,40,24,0.55)",t.lineWidth=7-i*.4,t.beginPath(),t.moveTo(o,o);let s=o*(.22+r()*.18),l=(r()-.5)*.5;t.quadraticCurveTo(o+Math.cos(a+l)*s*.6,o+Math.sin(a+l)*s*.6,o+Math.cos(a)*s,o+Math.sin(a)*s),t.stroke()}return fo=new Do(n),fo.colorSpace=Zr,fo.anisotropy=4,fo}var KE={pc:{seg:20,rings:[0,.35,.7,1]},phone:{seg:12,rings:[0,.5,1]}};function*Lp(e,n,{phone:t=Ut}={}){if(!e.length)return null;let{seg:r,rings:o}=KE[t?"phone":"pc"],i=1+r*(o.length-1),a=new Float32Array(e.length*i*3),s=new Float32Array(e.length*i*2),l=new Float32Array(e.length*i*3),c=[];for(let[g,x]of e.entries()){Et()&&(yield"the trees' feet");let p=Cp(x.kind,x.width,x.seed),m=yp[p.litter],S=g*i,M=(v,E,w,A,_)=>{a.set([E,n(E,w)+Dn.lift,w],(S+v)*3),s.set([A,_],(S+v)*2),l.set(m,(S+v)*3)};M(0,x.x,x.z,.5,.5);for(let v=1;v<o.length;v++)for(let E=0;E<r;E++){let w=E/r*Math.PI*2,A=o[v]*p.r;M(1+(v-1)*r+E,x.x+Math.cos(w)*A,x.z+Math.sin(w)*A,.5+Math.cos(w+p.turn)*o[v]*.5,.5+Math.sin(w+p.turn)*o[v]*.5)}for(let v=0;v<r;v++)c.push(S,S+1+(v+1)%r,S+1+v);for(let v=1;v<o.length-1;v++){let E=S+1+(v-1)*r,w=E+r;for(let A=0;A<r;A++){let _=(A+1)%r;c.push(E+A,E+_,w+A,w+A,E+_,w+_)}}}let f=new wt;f.setAttribute("position",new Fe(a,3)),f.setAttribute("uv",new Fe(s,2)),f.setAttribute("color",new Fe(l,3)),f.setIndex(c),yield*Pp(f);let u=f.attributes.normal;for(let g=0;g<u.count;g++)u.getY(g)<0&&u.setXYZ(g,-u.getX(g),-u.getY(g),-u.getZ(g));let d=nr(ac(new yn({map:$E(),vertexColors:!0,transparent:!0,depthWrite:!1}),Nt.wear),"ground"),h=new Dt(f,d);return h.name="tree feet",h.renderOrder=-10+Nt.wear,h.receiveShadow=!0,h}var yr=null,Up=typeof fetch=="function"&&typeof location<"u"&&/^https?:$/.test(location.protocol)?fetch("/api/bakes").then(e=>e.ok?e.json():null).then(e=>{yr=If(e)}).catch(()=>{}):Promise.resolve();function jy(){return!!yr}function ia(e,n=!1){let t=r=>n?r.slice():r;return{attributes:Object.entries(e.attributes).map(([r,o])=>[r,t(o.array),o.itemSize,!!o.normalized]),index:e.index?t(e.index.array):null,groups:e.groups.map(r=>({...r})),drawRange:[e.drawRange.start,e.drawRange.count],sphere:!!e.boundingSphere,box:!!e.boundingBox}}function pc(e){let n=new wt;for(let[t,r,o,i]of e.attributes)n.setAttribute(t,new Fe(r,o,i));e.index&&n.setIndex(new Fe(e.index,1));for(let t of e.groups??[])n.addGroup(t.start,t.count,t.materialIndex);return e.drawRange&&n.setDrawRange(e.drawRange[0],e.drawRange[1]),e.box&&n.computeBoundingBox(),e.sphere&&n.computeBoundingSphere(),n}var Np=e=>e?.isBufferGeometry?ia(e):e,YE=e=>Wr(e??null,{as:Np});function oa(e){if(e===null||typeof e!="object")return e;if(ArrayBuffer.isView(e))return e.slice();if(Array.isArray(e))return e.map(oa);let n={};for(let[t,r]of Object.entries(e))n[t]=oa(r);return n}var qE=8,dc=e=>e.slice(0,e.lastIndexOf(":")),Ko=class{constructor(n,t=new Map){this.key=n,this.kept=t,this.used=new Map,this.made=new Map,this.hits=0,this.misses=0,this.first=!1,this.ms=0}partKey(n,t){return`${n}:${YE(t)}`}*partKeySteps(n,t){let r=performance.now(),o=yield*Pf(t??null,{as:Np});return this.ms+=performance.now()-r,`${n}:${o}`}take(n){let t=this.used.get(n)??this.made.get(n)??this.kept.get(n);if(t!==void 0)return this.made.has(n)||this.used.set(n,t),oa(t)}has(n,t){let r=this.partKey(n,t);return this.made.has(r)||this.used.has(r)||this.kept.has(r)}geometry(n,t,r,{keep:o=null}={}){let i=performance.now(),a=this.partKey(n,t),s=this.take(a);if(this.ms+=performance.now()-i,s)return this.hits++,pc(s);let l=r();if(this.misses++,o&&!o())return l;let c=performance.now();return this.made.set(a,ia(l,!0)),this.ms+=performance.now()-c,l}find(n,t){let r=performance.now(),o=this.partKey(n,t);return this.ms+=performance.now()-r,this.findAt(o)}findAt(n){let t=performance.now(),r=this.take(n);return this.ms+=performance.now()-t,r!==void 0&&this.hits++,r}keep(n,t,r){this.keepAt(this.partKey(n,t),r)}keepAt(n,t){if(t==null)return;let r=performance.now();this.made.set(n,oa(t)),this.ms+=performance.now()-r,this.misses++}get changed(){return this.made.size>0}entries(){let n=new Map([...this.used,...this.made]),t=new Map;for(let r of n.keys())t.set(dc(r),(t.get(dc(r))??0)+1);for(let[r,o]of this.kept){let i=dc(r),a=t.get(i);n.has(r)||a===void 0||a>=qE||(n.set(r,o),t.set(i,a+1))}return n}bytes(){return Lf(this.entries())}summary(){return{hits:this.hits,misses:this.misses,ms:Math.round(this.ms)}}};async function mc(e,n,t="holes"){await Up;let r=yr?.[t]&&n?Va(yr[t],e,n):null;if(!r)return null;try{let o=await fetch(`/api/bakes/${r}`);return o.ok?new Ko(r,Df(await o.arrayBuffer())):new Ko(r)}catch(o){return console.warn("Couldn't read the kept hole; building it afresh:",o?.message??o),new Ko(r)}}function Qy(e,n){return yr&&n?Va(yr.holes,e,n):null}async function Jy(){if(await Up,!yr)return null;try{let e=await fetch("/api/bakes?names=1");if(!e.ok)return null;let n=await e.json();return Array.isArray(n?.names)?new Set(n.names):null}catch{return null}}var Dp=!1,Rr=null,hc=typeof Worker>"u",ZE=1,uo=new Map;function jE(){if(hc)return null;if(Rr)return Rr;try{Rr=new Worker(new URL("../bakeworker.js",import.meta.url),{type:"module"})}catch{return hc=!0,null}return Rr.onmessage=({data:e})=>{let n=uo.get(e.id);uo.delete(e.id),n?.(e)},Rr.onerror=()=>{hc=!0,Rr=null;for(let e of uo.values())e({error:"the worker stopped"});uo.clear()},Rr}function Fp(e,n=new Set){if(!e||typeof e!="object")return n;if(ArrayBuffer.isView(e))return e.buffer instanceof ArrayBuffer&&n.add(e.buffer),n;for(let t of e instanceof Map?e.values():Object.values(e))Fp(t,n);return n}var QE=(e,n=!1)=>`/api/bakes/${e}${n?"?first=1":""}`;async function Op(e){if(!e?.changed)return 0;let n=r=>(Dp||console.warn("Couldn't keep the hole for next time:",r?.message??r),Dp=!0,0),t=jE();if(t){let r=e.entries(),o=ZE++,i=new Promise(s=>uo.set(o,s));try{t.postMessage({id:o,key:e.key,first:e.first,entries:r,back:JE},[...Fp(r)])}catch(s){return uo.delete(o),n(s)}let a=await i;return a.error?n(new Error(a.error)):a.data?Ip(e,a.data,n):a.bytes}return Ip(e,e.bytes(),n)}var JE=typeof window<"u"&&!!window.pocket;async function Ip(e,n,t){try{let r=await fetch(QE(e.key,e.first),{method:"PUT",headers:{"Content-Type":"application/octet-stream"},body:new Blob([n])});if(!r.ok)throw new Error(`the server said ${r.status}`);return n.byteLength}catch(r){return t(r)}}function eC(e,n={}){if(!e)return null;try{return Wr({site:e,...n})}catch{return null}}function Hp(e,n,t,r,o){let i=Math.max(0,Math.floor(o));if(!i||t<=2*i||r<=2*i)return n;let a=e===n?e.slice():e,s=new Int32Array(t*r);for(let l=0;l<r;l++){let c=l*t,f=0;for(let u=0;u<2*i;u++)a[(c+u)*4+3]>=200&&f++;for(let u=i;u<t-i;u++)a[(c+u+i)*4+3]>=200&&f++,s[c+u]=f,a[(c+u-i)*4+3]>=200&&f--}for(let l=i;l<r-i;l++)for(let c=i;c<t-i;c++){let f=(l*t+c)*4;if(a[f+3]>16)continue;let u=0;for(let x=-i;x<=i;x++)u+=s[(l+x)*t+c];if(!u)continue;let d=0,h=0,g=0;for(let x=-i;x<=i;x++)for(let p=-i;p<=i;p++){let m=((l+x)*t+(c+p))*4;a[m+3]<200||(d+=a[m],h+=a[m+1],g+=a[m+2])}n[f]=d/u,n[f+1]=h/u,n[f+2]=g/u,n[f+3]=32}return n}var Yo={near:3.5,close:6,apart:.36,out:1.06,radius:[.42,.58],droop:.3,wave:.3,up:.4,under:-.6,over:1,fresh:.3,freshTint:[1,1,.74]},zn=6;function Bp(e,n,t,r=Yo,o=null){let i;if(o?.spots){i=o.spots;for(let S=0;S<o.taken;S++)n()}else{let S=0;i=eM(e,o?()=>(S++,n()):n,r),o&&Object.assign(o,{spots:i,taken:S,kept:new Map})}let a=o?.kept.get(t);if(a||(a=tM(i,t,r),o?.kept.set(t,a)),!a.length)return null;let s=[],l=[],c=[],f=[],u=[],d=new J,h=new J,g=new J,x=new J,p=new J;for(let{at:S,dir:M,r:v}of a){let E=v*(r.radius[0]+n()*(r.radius[1]-r.radius[0])),w=n()*Math.PI*2,A=.86+n()*.14;d.set(M[0],M[1]+r.up,M[2]).normalize(),h.set(0,1,0),Math.abs(d.y)>.92&&h.set(1,0,0),h.cross(d).normalize(),g.crossVectors(d,h);let _=s.length/3;s.push(S[0],S[1],S[2]),l.push(d.x,d.y,d.z),c.push(.5,.5);let T=((_+1)*2654435761>>>0)/4294967296<(r.fresh??0),[y,C,D]=T?r.freshTint:[A,A,A];f.push(y,C,D);for(let U=0;U<zn;U++){let L=w+U/zn*Math.PI*2,[O,G]=[Math.cos(L),Math.sin(L)],I=r.droop*E*(1+(U%2?r.wave:-r.wave));x.set(S[0],S[1],S[2]).addScaledVector(h,O*E).addScaledVector(g,G*E).addScaledVector(d,-I),p.copy(d).addScaledVector(h,O*.6).addScaledVector(g,G*.6).normalize(),s.push(x.x,x.y,x.z),l.push(p.x,p.y,p.z),c.push(.5+.5*O,.5+.5*G),f.push(y*.9,C*.9,D*.9),u.push(_,_+1+U,_+1+(U+1)%zn)}}let m=new wt;return m.setAttribute("position",new Fe(new Float32Array(s),3)),m.setAttribute("normal",new Fe(new Float32Array(l),3)),m.setAttribute("uv",new Fe(new Float32Array(c),2)),m.setAttribute("color",new Fe(new Float32Array(f),3)),m.setIndex(u),m}function eM(e,n,t){let r=[];for(let[o,i,a,s]of e){let l=Math.max(12,Math.round(s*s*10));for(let c=0;c<l;c++){let f=t.under+((t.over??1)-t.under)*((c+n())/l),u=c*2.39996+n()*.8,d=Math.sqrt(Math.max(0,1-f*f)),h=[d*Math.cos(u),f,d*Math.sin(u)],g=[o+h[0]*s*t.out,i+h[1]*s*t.out,a+h[2]*s*t.out];e.some(([x,p,m,S])=>(x!==o||p!==i||m!==a)&&nM(g[0]-x,g[1]-p,g[2]-m,S*1.02))||r.push({at:g,dir:h,r:s,pick:n()})}}return r.sort((o,i)=>o.pick-i.pick),r}function tM(e,n,t){let r=[];for(let o of e){if(r.length>=n)break;r.every(i=>rM(i.at[0]-o.at[0],i.at[1]-o.at[1],i.at[2]-o.at[2],t.apart*Math.min(i.r,o.r)))&&r.push(o)}return r}var Gp=(e,n,t,r)=>{if(e!==e||n!==n||t!==t||!(r>1e-280))return!1;let o=r*(1+1e-9);return e>o||e<-o||n>o||n<-o||t>o||t<-o},nM=(e,n,t,r)=>!Gp(e,n,t,r)&&Math.hypot(e,n,t)<r,rM=(e,n,t,r)=>Gp(e,n,t,r)||Math.hypot(e,n,t)>=r;var gc=(e,n=1)=>`rgb(${e*.42*n|0},${e*.7*n|0},${e*.3*n|0})`,kp=e=>`rgb(${e*.6|0},${Math.min(255,e*.95)|0},${e*.42|0})`,aa=(e,n=0)=>`rgb(${e*(.38-n*.08)|0},${e*.7|0},${e*(.3+n*.22)|0})`,oM={leaves:26,len:[34,50],wide:.44,spines:4,spine:.3,berries:4,berry:4.4},iM={leaves:46,len:[17,27],lobes:3},aM={sprays:7,leaves:7,len:[24,34],wide:.3},sM={twigs:9,needles:30,len:[7,11]},lM={tufts:11,needles:22,len:[26,40]},cM={sprays:6,rosettes:9,needles:9,len:[7,10],cones:3};function qo(e,n,t,r,o,i){let a=[];for(let s=0;s<e;s++){let l=t()*Math.PI*2,c=n*r*Math.sqrt(t());a.push([n/2+Math.cos(l)*c,n/2+Math.sin(l)*c,t()*Math.PI*2,o+t()*(i-o)])}return a.sort((s,l)=>s[3]-l[3])}function fM(e,n,t,{dilate:r}){let o=oM,i=(s,l,c,f,u)=>{let d=f*o.wide;e.save(),e.translate(s,l),e.rotate(c);let h=x=>{let p=[];for(let m=0;m<=o.spines;m++){let S=(m+.5)/(o.spines+.5),M=Math.sin(Math.min(1,S*.98)*Math.PI)*.9+.1;p.push([f*(S-.5/(o.spines+.5))*.94,x*d*M*(1-o.spine)]),p.push([f*S*.94,x*d*M*(1+o.spine)])}return p},g=()=>{e.beginPath(),e.moveTo(0,0);for(let[x,p]of h(1))e.lineTo(x,p);e.lineTo(f,0);for(let[x,p]of h(-1).reverse())e.lineTo(x,p);e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(f*.05,f*.06),g(),e.fillStyle="rgba(10,22,10,0.3)",e.fill(),e.restore(),g(),e.fillStyle=gc(u,.9),e.fill(),e.save(),e.globalCompositeOperation="source-atop",e.fillStyle=`rgba(${Math.min(255,u*1.25)|0},${Math.min(255,u*1.5)|0},${Math.min(255,u*1.05)|0},0.4)`,e.beginPath(),e.ellipse(f*.5,-d*.3,f*.3,d*.16,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(${u*.9|0},${Math.min(255,u*1.15)|0},${u*.5|0},0.9)`,e.lineWidth=Math.max(.6,f*.028),e.beginPath(),e.moveTo(f*.04,0),e.lineTo(f*.95,0),e.stroke(),e.restore(),e.restore()},a=qo(o.leaves,n,t,.36,92,168);for(let[s,l,c,f]of a)i(s,l,c,o.len[0]+t()*(o.len[1]-o.len[0]),f);for(let s=0;s<o.berries;s++){let l=t()*Math.PI*2,c=n*.3*Math.sqrt(t()),f=n/2+Math.cos(l)*c,u=n/2+Math.sin(l)*c,d=3+Math.floor(t()*3);for(let h=0;h<d;h++){let g=f+(t()-.5)*o.berry*2.4,x=u+(t()-.5)*o.berry*2.4,p=o.berry*(.8+t()*.35);e.fillStyle="rgb(150,14,18)",e.beginPath(),e.arc(g+p*.12,x+p*.14,p,0,Math.PI*2),e.fill(),e.fillStyle="rgb(255,52,40)",e.beginPath(),e.arc(g,x,p*.88,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,225,215,0.85)",e.beginPath(),e.arc(g-p*.3,x-p*.32,p*.26,0,Math.PI*2),e.fill()}}r(e,2)}function uM(e,n,t,{dilate:r}){let o=iM,i=(a,s,l,c,f)=>{e.save(),e.translate(a,s),e.rotate(l);let u=o.lobes+Math.floor(t()*2),d=()=>{e.beginPath(),e.moveTo(0,0);let h=44;for(let g=0;g<=h;g++){let x=-1+2*g/h,p=x*1.95,m=Math.pow(Math.abs(Math.cos(x*u*Math.PI*.5)),.55),S=c*(.34+.66*m)*(.62+.38*Math.cos(p*.5));e.lineTo(c*.18+Math.cos(p)*S*.82,Math.sin(p)*S*.82)}e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(c*.06,c*.07),d(),e.fillStyle="rgba(18,30,12,0.24)",e.fill(),e.restore(),d(),e.fillStyle=gc(f),e.fill(),e.save(),e.translate(c*.3,0),e.scale(.55,.5),e.translate(-c*.18,0),d(),e.fillStyle=kp(f),e.fill(),e.restore(),e.strokeStyle=`rgba(${f*.75|0},${Math.min(255,f)|0},${f*.35|0},0.8)`,e.lineWidth=Math.max(.5,c*.035),e.beginPath(),e.moveTo(-c*.12,0),e.lineTo(c*.78,0),e.stroke(),e.restore()};for(let[a,s,l,c]of qo(o.leaves,n,t,.39,100,178))i(a,s,l,o.len[0]+t()*(o.len[1]-o.len[0]),c);r(e,1)}function dM(e,n,t,{dilate:r}){let o=aM,i=(s,l,c,f,u)=>{let d=f*o.wide;e.save(),e.translate(s,l),e.rotate(c);let h=()=>{e.beginPath(),e.moveTo(0,0);let g=16;for(let x=1;x<=g;x++)e.lineTo(x/g*f,d*Math.pow(Math.sin(x/g*Math.PI),.8)*(1-.25*(x/g)));for(let x=g;x>=0;x--)e.lineTo(x/g*f,-d*Math.pow(Math.sin(x/g*Math.PI),.8)*(1-.25*(x/g)));e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(f*.05,f*.06),h(),e.fillStyle="rgba(18,30,12,0.22)",e.fill(),e.restore(),h(),e.fillStyle=gc(u),e.fill(),e.save(),e.translate(f*.15,0),e.scale(.7,.55),h(),e.fillStyle=kp(u),e.fill(),e.restore(),e.save(),e.globalCompositeOperation="source-atop",e.strokeStyle=`rgba(${u*.34|0},${u*.56|0},${u*.24|0},0.5)`,e.lineWidth=Math.max(.35,f*.014),e.beginPath();for(let g=1;g<=7;g++){let x=g/8.5;for(let p of[-1,1])e.moveTo(f*x,0),e.lineTo(f*(x+.1),p*d*.9*Math.sin((x+.1)*Math.PI))}e.stroke(),e.strokeStyle=`rgba(${u*.78|0},${Math.min(255,u*1.02)|0},${u*.36|0},0.85)`,e.lineWidth=Math.max(.5,f*.024),e.beginPath(),e.moveTo(0,0),e.lineTo(f*.95,0),e.stroke(),e.restore(),e.restore()},a=qo(o.sprays,n,t,.2,100,172);for(let[s,l,c,f]of a){let u=n*(.26+t()*.1);e.strokeStyle="rgb(92,74,52)",e.lineWidth=1.4,e.beginPath(),e.moveTo(s,l),e.lineTo(s+Math.cos(c)*u,l+Math.sin(c)*u),e.stroke();for(let d=o.leaves-1;d>=0;d--){let h=(d+.6)/o.leaves,g=d%2?1:-1,x=(o.len[0]+t()*(o.len[1]-o.len[0]))*(1-.3*h);i(s+Math.cos(c)*u*h,l+Math.sin(c)*u*h,c+g*(.75+t()*.2)*(d===o.leaves-1?.15:1),x,f*(.92+t()*.16))}}r(e,2)}function hM(e,n,t,{dilate:r}){let o=sM,i=[];for(let a=0;a<o.twigs;a++)i.push([n*(.16+.68*((a+t()*.6)/o.twigs)),n*(.14+t()*.2),Math.PI/2+(t()-.5)*.5,n*(.42+t()*.22),78+t()*62]);i.sort((a,s)=>a[4]-s[4]);for(let[a,s,l,c,f]of i){e.strokeStyle="rgb(84,62,40)",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.cos(l)*c,s+Math.sin(l)*c),e.stroke();for(let u=0;u<=o.needles;u++){let d=u/o.needles,h=a+Math.cos(l)*c*d,g=s+Math.sin(l)*c*d,x=(o.len[0]+t()*(o.len[1]-o.len[0]))*(1-.35*d);for(let p of[-1,1]){let m=l+p*(1+t()*.45),S=f+(t()-.5)*34;e.strokeStyle=aa(S,.5),e.lineWidth=2.2,e.beginPath(),e.moveTo(h,g),e.lineTo(h+Math.cos(m)*x,g+Math.sin(m)*x),e.stroke()}}e.strokeStyle=aa(f+70,.2),e.lineWidth=3,e.beginPath(),e.moveTo(a+Math.cos(l)*c*.94,s+Math.sin(l)*c*.94),e.lineTo(a+Math.cos(l)*c*1.04,s+Math.sin(l)*c*1.04),e.stroke()}r(e,1)}function pM(e,n,t,{dilate:r}){let o=lM;for(let[i,a,s,l]of qo(o.tufts,n,t,.33,86,150)){e.strokeStyle="rgb(120,84,52)",e.lineWidth=1.8,e.beginPath(),e.moveTo(i,a),e.lineTo(i-Math.cos(s)*16,a-Math.sin(s)*16),e.stroke();for(let c=0;c<o.needles;c++){let f=s+(t()-.5)*3.6,u=o.len[0]+t()*(o.len[1]-o.len[0]),d=l+(t()-.5)*40;e.strokeStyle=aa(d,1),e.lineWidth=1.9,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+Math.cos(f)*u*.5+(t()-.5)*4,a+Math.sin(f)*u*.5+(t()-.5)*4,i+Math.cos(f)*u,a+Math.sin(f)*u),e.stroke()}}r(e,1)}function mM(e,n,t,{dilate:r}){let o=cM,i=[];for(let[a,s,l,c]of qo(o.sprays,n,t,.12,84,140)){let f=n*(.3+t()*.1);e.strokeStyle="rgb(96,72,50)",e.lineWidth=2,e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.cos(l)*f,s+Math.sin(l)*f),e.stroke();for(let u=0;u<o.rosettes;u++){let d=(u+.7)/o.rosettes,h=u%2?1:-1,g=(6+t()*9)*(1-.4*d),x=a+Math.cos(l)*f*d+Math.cos(l+h*1.25)*g,p=s+Math.sin(l)*f*d+Math.sin(l+h*1.25)*g;e.strokeStyle="rgb(96,72,50)",e.lineWidth=1.1,e.beginPath(),e.moveTo(a+Math.cos(l)*f*d,s+Math.sin(l)*f*d),e.lineTo(x,p),e.stroke();let m=c+(t()-.5)*36;for(let S=0;S<o.needles;S++){let M=S/o.needles*Math.PI*2+t()*.5,v=o.len[0]+t()*(o.len[1]-o.len[0]);e.strokeStyle=aa(m+(t()-.5)*24,.85),e.lineWidth=1.8,e.beginPath(),e.moveTo(x,p),e.lineTo(x+Math.cos(M)*v,p+Math.sin(M)*v),e.stroke()}i.length<o.cones&&t()<.1&&i.push([x,p])}}for(let[a,s]of i){e.fillStyle="rgb(150,160,120)",e.beginPath(),e.ellipse(a,s-9,6.5,10,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(96,104,72,0.9)",e.lineWidth=.9;for(let l=-2;l<=2;l++)e.beginPath(),e.moveTo(a-6,s-9+l*3.4),e.lineTo(a+6,s-9+l*3.4),e.stroke()}r(e,1)}var Cr={holly:{paint:fM,seed:53,needles:!1},hawthorn:{paint:uM,seed:59,needles:!1},beech:{paint:dM,seed:61,needles:!1},spruce:{paint:hM,seed:71,needles:!0},scots:{paint:pM,seed:73,needles:!0},cedar:{paint:mM,seed:79,needles:!0}};var Zo={samples:64,cover:.85,seen:.12,planes:3,size:2.1,tiles:2,tile:3,shade:.55,buried:.8},_c=new Map;function gM(e){if(!_c.has(e)){let n=[];for(let t=0;t<e;t++){let r=1-2*(t+.5)/e,o=Math.sqrt(1-r*r),i=t*2.399963229728653;n.push([Math.cos(i)*o,r,Math.sin(i)*o])}_c.set(e,n)}return _c.get(e)}function _M(e,n,t,r){let o=t[3]*r,i=e[0]-t[0],a=e[1]-t[1],s=e[2]-t[2],l=i*n[0]+a*n[1]+s*n[2],c=i*i+a*a+s*s-o*o;return c<=0?!0:l<0&&l*l-c>0}function vM(e,n=Zo){let t=gM(n.samples);return e.map((r,o)=>{let i=0;for(let a of t){let s=[r[0]+a[0]*r[3],r[1]+a[1]*r[3],r[2]+a[2]*r[3]],l=!1;for(let c=0;c<e.length&&!l;c++)c!==o&&_M(s,a,e[c],n.cover)&&(l=!0);l||i++}return i/t.length})}function zp(e,n=Zo){let t=vM(e,n),r=[],o=[];return t.forEach((i,a)=>(i>=n.seen?r:o).push(a)),{seen:r,heart:o,shares:t}}function Vp(e,n,t,r,o,i=Zo){for(let a=0;a<e.length;a++){if(a===n)continue;let s=e[a],l=s[3]*i.buried,c=t-s[0],f=r-s[1],u=o-s[2];if(c*c+f*f+u*u<l*l)return!0}return!1}var jo=Object.freeze({cut:.45,most:8,fuller:1,from:64,massAt:8});function xM(e,n,t,r,o,i,a=jo.cut){let s=a*255,l=0;for(let c=r;c<r+i;c++){let f=(c*n+t)*4+3;for(let u=0;u<o;u++,f+=4)e[f]>=s&&l++}return l/(o*i)}function SM(e,n,t=jo){if(t.fuller===1||e<=0)return e;let r=Math.min(1,Math.max(0,Math.log2(t.from/n)/Math.log2(t.from/t.massAt)));return Math.pow(e,1+(t.fuller-1)*r)}function EM(e,n,t,r){let o=r.cut*255;if(t<=0)return 1;let i=Math.max(1,Math.round(t*n)),a=0,s=255;for(;s>0&&(a+=e[s],!(a>=i));s--);return s<=0?r.most:Math.min(r.most,Math.max(1,o/s))}function Wp(e,n,t,r=1,o=1,i=jo){let a=[{data:e,width:n,height:t}],s=[],[l,c]=[n/r,t/o];for(let x=0;x<o;x++)for(let p=0;p<r;p++)s.push(xM(e,n,p*l,x*c,l,c,i.cut));let f=e,[u,d]=[n,t],h=1,g=new Uint32Array(256);for(;u>1||d>1;){let[x,p]=[Math.max(1,u>>1),Math.max(1,d>>1)],[m,S]=[u>1?1:0,d>1?1:0],M=new Uint8Array(x*p*4);for(let A=0;A<p;A++){let _=(A<<S)*u*4,T=((A<<S)+S)*u*4;for(let y=0;y<x;y++){let C=(y<<m)*4,D=C+m*4,U=(A*x+y)*4;for(let L=0;L<4;L++)M[U+L]=f[_+C+L]+f[_+D+L]+f[T+C+L]+f[T+D+L]+2>>2}}let v=new Uint8Array(M),[E,w]=[x/r,p/o];if(E>=1&&w>=1){let A=0;for(let _=0;_<o;_++)for(let T=0;T<r;T++){g.fill(0);for(let C=_*w;C<(_+1)*w;C++)for(let D=T*E;D<(T+1)*E;D++)g[M[(C*x+D)*4+3]]++;let y=EM(g,E*w,SM(s[_*r+T],E,i),i);if(A+=y,y>1)for(let C=_*w;C<(_+1)*w;C++)for(let D=T*E;D<(T+1)*E;D++)v[(C*x+D)*4+3]=Math.min(255,Math.round(M[(C*x+D)*4+3]*y))}h=A/(r*o)}else if(h>1)for(let A=3;A<v.length;A+=4)v[A]=Math.min(255,Math.round(M[A]*h));a.push({data:v,width:x,height:p}),f=M,[u,d]=[x,p]}return a}var nt=e=>Number(e).toFixed(3),ei=Cl.bark,En=Cl.leaves;function Ie(e){return()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function f0(e,n,t){let r=e.attributes.position,o=u0(),i=new Map;for(let a=0;a<r.count;a++){let s=o(r.getX(a),r.getY(a),r.getZ(a));i.has(s)||i.set(s,[(t()-.5)*n,(t()-.5)*n,(t()-.5)*n]);let[l,c,f]=i.get(s);r.setXYZ(a,r.getX(a)+l,r.getY(a)+c,r.getZ(a)+f)}return e.computeVertexNormals(),e}function MM(e,n){let t=e.attributes.position,r=u0(),o=new Set;for(let i=0;i<t.count;i++){let a=r(t.getX(i),t.getY(i),t.getZ(i));o.has(a)||(o.add(a),n(),n(),n())}}function u0(){let e=new Map;return(n,t,r)=>{let o=e.get(n);o||e.set(n,o=new Map);let i=o.get(t);i||o.set(t,i=new Map);let a=i.get(r);return a===void 0&&i.set(r,a=`${n.toFixed(3)},${t.toFixed(3)},${r.toFixed(3)}`),a}}function wM(e,n,t,r=12,o=!1){let i=(o?[[.12,-n*.28],[e,-n*.46],[e*.45,n*.06],[.001,n*.5]]:[[.12,-n*.28],[e*.45,-n*.4],[e*.88,-n*.5],[e,-n*.46],[e*.62,-n*.1],[e*.3,n*.22],[.001,n*.5]]).map(([c,f])=>new et(c,f)),a=new js(i,r).toNonIndexed(),s=Array.from({length:r+1},()=>.8+t()*.35);s[r]=s[0];let l=a.attributes.position;for(let c=0;c<l.count;c++){let f=l.getX(c),u=l.getZ(c),h=(Math.atan2(f,u)+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*r,g=Math.floor(h),x=h-g,p=s[g]*(1-x)+s[(g+1)%r]*x,m=Math.min(1,Math.hypot(f,u)/e),S=1+(p-1)*m;l.setXYZ(c,f*S,l.getY(c)-(p-1)*m*n*.25,u*S)}return a.computeVertexNormals(),a}function Mc(e,n,t=12,r=!1){let o=$e(e.map(([l,c,f,u,d])=>{let h=wM(l,c,n,t,r);h.scale(.88+n()*.24,1,.88+n()*.24),h.rotateY(n()*Math.PI),h.translate(u,f,d),f0(h,.25,n),h.deleteAttribute("normal"),h.deleteAttribute("uv");let g=fc(h,.001);return g.computeVertexNormals(),g.toNonIndexed()})),i=pn(o,e.length*3,n,{low:1,high:10}),a=i.attributes.normal,s=i.attributes.color;for(let l=0;l<s.count;l++){let c=1-bM*Math.max(0,-a.getY(l));s.setXYZ(l,s.getX(l)*c,s.getY(l)*c,s.getZ(l)*c)}return i}var bM=.45,d0=.75;function _a(e,n,t=!0,r=2,o=null,i=r){let a=$e(e.map(([s,l,c,f])=>{let u=new Ii(f,r),d=[.85+n()*.3,.8+n()*.3,.85+n()*.3];u.scale(...d);let h=i!==r?(MM(new Ii(f,i),n),Ie(Math.round((s*31+l*17+c*13+f*7)*1e3)>>>0)):n,g=u.attributes.position;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setY(p,g.getY(p)*d0);if(o&&u.scale(o.across,o.up,o.across),u.translate(s,l,c),f0(u,.35,h),!t)return u;u.deleteAttribute("normal"),u.deleteAttribute("uv");let x=fc(u,.001);return x.computeVertexNormals(),x.toNonIndexed()}));return AM(pn(a,e.length,n,{low:3,high:8}),e)}var TM=.8;function AM(e,n,t=TM){let r=e.attributes.normal;if(!r||n.length<2||t<=0)return e;let o=e.attributes.position,[i,a,s,l]=[0,0,0,0];for(let[u,d,h,g]of n){let x=g*g*g;i+=u*x,a+=d*x,s+=h*x,l+=x}let c=new J,f=new J;for(let u=0;u<o.count;u++)c.set(o.getX(u)-i/l,o.getY(u)-a/l,o.getZ(u)-s/l).normalize(),f.set(r.getX(u),r.getY(u),r.getZ(u)).lerp(c,t).normalize(),r.setXYZ(u,f.x,f.y,f.z);return e}function h0(e,n){return p0(Oc(e,n),e.width,e.height)}function Oc(e,n){let{width:t,height:r}=e,o=e.getContext("2d").getImageData(0,0,t,r).data,[i,a,s]=yM(o,n),l=new Uint8Array(t*r*4);for(let c=0;c<r;c++){let f=(r-1-c)*t*4,u=c*t*4;for(let d=0;d<t*4;d+=4){let h=o[f+d+3],g=h>=RM;l[u+d]=g?o[f+d]:i,l[u+d+1]=g?o[f+d+1]:a,l[u+d+2]=g?o[f+d+2]:s,l[u+d+3]=h}}return l}function p0(e,n,t,r=null){let o=new jn(e,n,t,on);return o.colorSpace=Zr,o.magFilter=Mt,o.minFilter=jt,o.generateMipmaps=!r,r&&(o.userData.cells=r,o.mipmaps=m0(e,n,t,r)),o.anisotropy=4,o.needsUpdate=!0,o}var m0=(e,n,t,[r,o])=>Wp(e,n,t,r,o,{...jo,cut:Na}),RM=8;function yM(e,n){let t=0,r=0,o=0,i=0;for(let a=0;a<e.length;a+=4)e[a+3]<200||(t+=e[a],r+=e[a+1],o+=e[a+2],i++);return i?[Math.round(t/i),Math.round(r/i),Math.round(o/i)]:n}function g0(e,n="cards",t=[1,1]){let r=new yn({side:Zt,alphaTest:.45,...e}),o=`#define LEAF_GRID vec2(${(14*t[0]).toFixed(1)}, ${(14*t[1]).toFixed(1)})`;r.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize( vNormal );`),Pe&&(a.fragmentShader=LM(a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${_0}`),PM),Ut||(a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
${DM}`).replace("#include <common>",`#include <common>
${o}`))),t[0]>1&&cc(a,t[0],t[1])};let i=t[0]>1?"-tiles4":"";return r.customProgramCacheKey=()=>(Pe?`foliage-v7-close-${t[0]}x${t[1]}${Ut?"-p":""}`:"foliage-v1")+i,nr(r,n),un(r,"foliage",{kind:n,high:Pe,grid:t})}var CM=.07,_0=Ut?"float fNear = 0.0;":`float fNear = 1.0 - smoothstep(${nt(En.full)}, ${nt(En.fade)}, length(vViewPosition));`,PM=`
		{
			float fBack = max( dot( -geometryViewDir, directLight.direction ), 0.0 );
			float fLobe = fBack * fBack;
			fLobe *= fLobe;
			reflectedLight.directDiffuse += diffuseColor.rgb * vec3( 1.0, 1.0, 0.8 ) * directLight.color * ( ( ${nt(CM)} + ${nt(En.through)} * fNear ) * fLobe );
			if ( fNear > 0.0 ) {
				// The sun on the leaf's back comes through it; and a waxy glint.
				float fThrough = max( -dot( normal, directLight.direction ), 0.0 );
				float fGlint = pow( max( dot( reflect( -directLight.direction, normal ), geometryViewDir ), 0.0 ), 36.0 );
				reflectedLight.directDiffuse += directLight.color * fNear * ( diffuseColor.rgb * vec3( 1.0, 1.0, 0.75 ) * ${nt(En.behind)} * fThrough + mix( diffuseColor.rgb, vec3( 1.0 ), 0.4 ) * ${nt(En.glint)} * fGlint );
			}
		}`,Xp=!1;function LM(e,n){let t=De.lights_fragment_begin,r="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",o=t.indexOf("DirectionalLight directionalLight;"),i=o<0?-1:t.indexOf(r,o);if(i<0)return Xp||console.warn("Light through the leaves: three.js's lighting isn't as expected; none."),Xp=!0,e;let a=i+r.length;return e.replace("#include <lights_fragment_begin>",`${t.slice(0,a)}
${n}${t.slice(a)}`)}var DM=`#ifdef USE_MAP
        {
          ${_0}
          // (Gone where a leaf's patch is smaller than a few pixels, where
          // it was only sparkle that changed every frame.)
          float fSmall = 1.0 - smoothstep(0.25, 0.5, length(fwidth(vMapUv * LEAF_GRID)));
          if (fNear * fSmall > 0.0) {
            vec2 fCell = floor(vMapUv * LEAF_GRID);
            float fH = fract(sin(dot(fCell, vec2(12.9898, 78.233))) * 43758.5453);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0 - ${nt(En.shade/2)} + ${nt(En.shade)} * fH, 1.0 - ${nt(En.shade/2.5)} + ${nt(En.shade*.8)} * fH, 1.0 - ${nt(En.shade/2)} + ${nt(En.shade*.6)} * (1.0 - fH)), fNear * fSmall);
          }
        }
        #endif`,Mn=(bt?4:2)/(Ut?2:1);function Jo(e,n,t,r,o,i,a,s){e.save(),e.translate(n,t),e.rotate(r);let l=22,c=()=>{e.beginPath(),e.moveTo(0,0);for(let f=1;f<=l;f++){let u=f/l,d=Math.sin(u*Math.PI),h=a?.7+.3*Math.max(0,Math.sin(u*a*Math.PI)):1;e.lineTo(u*o,i*d*h)}for(let f=l;f>=0;f--){let u=f/l,d=Math.sin(Math.max(u,.001)*Math.PI),h=a?.7+.3*Math.max(0,Math.sin(u*a*Math.PI)):1;e.lineTo(u*o,-i*d*h)}e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(o*.05,o*.06),c(),e.fillStyle=`rgba(18,30,12,${wc.shade})`,e.fill(),e.restore(),c(),e.fillStyle=`rgb(${s*.42|0},${s*.7|0},${s*.3|0})`,e.fill(),e.fillStyle=`rgb(${s*.6|0},${s*.95|0},${s*.42|0})`,e.save(),e.translate(o*.14,0),e.scale(.66,.5),e.fill(),e.restore(),e.strokeStyle=`rgba(${Math.min(255,s*.75)|0},${Math.min(255,s)|0},${s*.35|0},0.8)`,e.lineWidth=Math.max(.45,o*.02),e.beginPath(),e.moveTo(o*.08,0),e.lineTo(o*.88,0),e.stroke(),e.globalCompositeOperation="source-atop",e.lineWidth=Math.max(.3,o*.011),e.beginPath();for(let f of wc.veins){let u=i*Math.sin(f*Math.PI)*.62;for(let d of[-1,1])e.moveTo(o*f,0),e.lineTo(o*(f+.11),d*u)}e.stroke(),e.restore()}var wc={shade:.22,veins:[.28,.46,.64]};function $p(e,n){let t=v0,r=(i,a,s)=>{let c=u=>a*(u<t.widest?Math.pow(u/t.widest,1.35):Math.pow(Math.max(0,(1-u)/(1-t.widest)),.55)),f=()=>{e.beginPath(),e.moveTo(0,0);for(let u=1;u<=18;u++)e.lineTo(u/18*i,c(u/18));for(let u=18;u>=0;u--)e.lineTo(u/18*i,-c(u/18));e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(i*.04,i*.05),f(),e.fillStyle=`rgba(18,30,12,${wc.shade})`,e.fill(),e.restore(),f(),e.fillStyle=`rgb(${s*.42|0},${s*.7|0},${s*.3|0})`,e.fill(),e.save(),e.translate(i*.16,0),e.scale(.72,.52),f(),e.fillStyle=`rgb(${s*.6|0},${s*.95|0},${s*.42|0})`,e.fill(),e.restore(),e.save(),e.globalCompositeOperation="source-atop",e.strokeStyle=`rgba(${Math.min(255,s*.78)|0},${Math.min(255,s*1.02)|0},${s*.36|0},0.85)`,e.lineWidth=Math.max(.5,i*.022),e.beginPath(),e.moveTo(0,0),e.lineTo(i*.94,0),e.stroke(),e.strokeStyle=`rgba(${s*.3|0},${s*.5|0},${s*.2|0},0.45)`,e.lineWidth=Math.max(.35,i*.011),e.beginPath();for(let u=0;u<t.ribs;u++){let d=.2+u/t.ribs*.68;for(let h of[-1,1])e.moveTo(i*d,0),e.lineTo(i*(d+.09),h*c(d+.09)*.86)}e.stroke(),e.restore()};return(i,a,s,l,c)=>{e.save(),e.translate(i,a),e.rotate(s),e.strokeStyle=`rgb(${c*.5|0},${c*.62|0},${c*.28|0})`,e.lineWidth=1.3,e.beginPath(),e.moveTo(0,0),e.lineTo(-l*.5,0),e.stroke();let f=t.leaflets[0]+Math.floor(n()*(t.leaflets[1]-t.leaflets[0]+1)),u=Array.from({length:f},(d,h)=>h).sort((d,h)=>Math.abs(h-(f-1)/2)-Math.abs(d-(f-1)/2));for(let d of u){let h=f>1?d/(f-1)*2-1:0,g=l*(1-t.shorter*h*h)*(.94+n()*.12);e.save(),e.rotate(h*t.fan+(n()-.5)*.08),r(g,g*t.wide,c*(1-.14*Math.abs(h))*(.95+n()*.1)),e.restore()}e.restore()}}var v0={hands:16,reach:[44,62],leaflets:[5,7],fan:1.75,shorter:.42,wide:.19,widest:.66,ribs:7,spread:.33},IM={rings:[[6,.1,.4,100,.2],[4,.04,.27,138,.9]]};function Qo(e,n,t,{count:r,len:o,wid:i,lobes:a=0,v0:s,v1:l,spread:c=.34}){let f=[];for(let u=0;u<r;u++){let d=t()*Math.PI*2,h=n*c*Math.sqrt(t()),g=o[0]+t()*(o[1]-o[0]);f.push([n/2+Math.cos(d)*h,n/2+Math.sin(d)*h,t()*Math.PI*2,g,g*i,a,s+t()*(l-s)])}f.sort((u,d)=>u[6]-d[6]);for(let u of f)Jo(e,...u)}var x0=new Map;function S0(e,n){return x0.set(e,n),e.onUpdate=()=>{e.image.data=null;for(let t of e.mipmaps)t.data=null},e}function OC(){for(let[e,n]of x0)e.image.data=n(),e.userData.cells&&(e.mipmaps=m0(e.image.data,e.image.width,e.image.height,e.userData.cells)),e.needsUpdate=!0}var sa=null;function E0(e){if(sa??={},sa[e])return sa[e];let n=S0(h0(Tc(e),va(e)),()=>Oc(Tc(e),va(e)));return e==="willow"&&(n.wrapS=_n,n.wrapT=_n),sa[e]=n,n}var va=e=>e==="pine"||Cr[e]?.needles?[60,95,45]:e==="willow"?[110,130,60]:[80,115,50],Ke={cols:4,rows:4,kinds:["pine","leaf","birch","willowleaf","poplar","bush","oak","plane","chestnut","chestnutwhorl",...Object.keys(Cr)]},la=null;function Hc(){if(la)return la;let{data:e,w:n,h:t}=Kp();return la=S0(p0(e,n,t,[Ke.cols,Ke.rows]),()=>Kp().data),la}function Kp(){let e=256*Mn,n=e*Ke.cols,t=e*Ke.rows,r=new Uint8Array(n*t*4),[o,i,a]=va("leaf");for(let s=0;s<n*t*4;s+=4)r[s]=o,r[s+1]=i,r[s+2]=a;return Ke.kinds.forEach((s,l)=>{let c=Oc(Tc(s),va(s)),f=l%Ke.cols*e,u=Math.floor(l/Ke.cols)*e;for(let d=0;d<e;d++)r.set(c.subarray(d*e*4,(d+1)*e*4),((u+d)*n+f)*4);M0[s]=UM(c,e)}),{data:r,w:n,h:t}}var ca=.025,M0={};function UM(e,n){let t=Math.ceil(Na*255),[r,o,i,a]=[n,n,-1,-1];for(let s=0;s<n;s++)for(let l=0;l<n;l++)e[(s*n+l)*4+3]<t||(r=Math.min(r,l),i=Math.max(i,l),o=Math.min(o,s),a=Math.max(a,s));return i<0?null:[Math.max(0,r/n-ca),Math.max(0,o/n-ca),Math.min(1,(i+1)/n+ca),Math.min(1,(a+1)/n+ca)]}var w0=[[0,1],[1,1],[0,0],[1,0]];function NM(e,n,t=null){if(!e||!n)return e;kc(e);let r=e.attributes.uv,o=Object.values(e.attributes),i=Math.min(n[0],n[1],1-n[2],1-n[3]);for(let a=0;a+3<r.count;a+=4){if(!w0.every(([c,f],u)=>r.getX(a+u)===c&&r.getY(a+u)===f))continue;let[s,l]=t?.get(a)??[0,0];FM(o,a,s>0?[i/s,i/l,1-i/s,1-i/l]:n)}for(let a of o)a.needsUpdate=!0;return e.boundingBox=null,e.boundingSphere=null,e}function FM(e,n,t){let[r,o,i,a]=t,s=[[r,a],[i,a],[r,o],[i,o]];for(let l of e)for(let c=0;c<l.itemSize;c++){let[f,u,d,h]=[0,1,2,3].map(g=>l.getComponent(n+g,c));s.forEach(([g,x],p)=>{let m=f+(u-f)*g,S=d+(h-d)*g;l.setComponent(n+p,c,S+(m-S)*x)})}}function OM(e,n){let t=e.attributes.uv,r=e.attributes.position,o=ra(n),i=new Uint8Array(t.count*Ar),a=new Map,s=(l,c)=>Math.hypot(r.getX(l)-r.getX(c),r.getY(l)-r.getY(c),r.getZ(l)-r.getZ(c));for(let l=0;l+3<t.count;l+=4){if(!w0.every(([h,g],x)=>t.getX(l+x)===h&&t.getY(l+x)===g))continue;let c=[0,1,2].map(h=>[0,1,2,3].reduce((g,x)=>g+r.getComponent(l+x,h),0)/4),[f,u]=vp(s(l,l+1),s(l,l+2),o);a.set(l,[f,u]);let d=lc(f,u,sc(c[0],c[1],c[2]));for(let h=0;h<4;h++)i.set(d,(l+h)*Ar)}return e.setAttribute("leafTile",new Fe(i,Ar,!0)),a}function HM(e,n){let t=e.attributes.position,r=e.attributes.leafTile,o=ra(n);for(let i=0;i+zn<t.count;i+=zn+1){let a=0;for(let c=1;c<=zn;c++)a+=Math.hypot(t.getX(i+c)-t.getX(i),t.getY(i+c)-t.getY(i),t.getZ(i+c)-t.getZ(i))/zn;let s=xp(a,o),l=lc(s,s,sc(t.getX(i),t.getY(i),t.getZ(i)),!0);for(let c=0;c<=zn;c++)r.set(l,(i+c)*Ar)}return r.needsUpdate=!0,e}var ho=null;function BM(){return ho||(ho=new Ni,ho.onBeforeCompile=e=>cc(e,Ke.cols,Ke.rows,!1),ho.customProgramCacheKey=()=>"leaf-depth-tiles4",ho)}function xa(e){let n=e?.attributes?.position?.count??0;return e&&e.attributes.leafTile?.count!==n&&e.setAttribute("leafTile",new Fe(new Uint8Array(n*Ar),Ar,!0)),e}var qt=(e,n)=>e==="leaf"&&N0.has(n)?"plane":nn[e].texture,So=e=>Ke.kinds.includes(e)?"leaves":e,bc=e=>Ke.kinds.includes(e)?Hc():E0(e);function Ir(e,n){if(!e)return e;let t=Math.max(0,Ke.kinds.indexOf(n)),r=e.attributes.position.count,o=new Float32Array(r*2);for(let i=0;i<r;i++)o[i*2]=t%Ke.cols/Ke.cols,o[i*2+1]=Math.floor(t/Ke.cols)/Ke.rows;return e.setAttribute("fCell",new Fe(o,2)),e}function ti(e,n,t=256*Mn){let r=Ke.kinds.indexOf(n);if(!e||r<0||e.userData.atlas)return e;Hc(),NM(e,M0[n],OM(e,n));let o=e.attributes.uv,i=.5/t,a=r%Ke.cols,s=Math.floor(r/Ke.cols);for(let l=0;l<o.count;l++)o.setXY(l,(a+i+o.getX(l)*(1-2*i))/Ke.cols,(s+i+o.getY(l)*(1-2*i))/Ke.rows);return o.needsUpdate=!0,e.userData.atlas=n,e}function Tc(e){let t=document.createElement("canvas");t.width=t.height=256*Mn;let r=t.getContext("2d",{willReadFrequently:!0});r.scale(Mn,Mn);let o=Ie(e==="pine"?5:e==="willow"?13:e==="oak"?9:e==="birch"?17:e==="poplar"?23:e==="bush"?29:e==="willowleaf"?31:e==="plane"?41:e==="chestnut"?43:e==="chestnutwhorl"?47:Cr[e]?.seed??37);if(Cr[e])Cr[e].paint(r,256,o,{paintLeaf:Jo,dilate:dn});else if(e==="willow"){for(let a=0;a<3;a++){let s=256*(.2+a*.3);for(let l=0;l<5;l++){let c=l/5*256,f=Math.PI/2+(o()-.5)*.15,u=256/5+20+o()*6,d=6.5,h=138+o()*55,g=s+(o()-.5)*12;Jo(r,g,c,f,u,d,0,h),Jo(r,g+(o()-.5)*16,c+u*.32,f+(o()-.5)*.2,u*.75,d*.8,0,h-15),c+u>254&&Jo(r,g,c-256,f,u,d,0,h)}}dn(r,1)}else if(e==="pine"){for(let i=0;i<8;i++){let a=o()*Math.PI*2,s=256*(.3+o()*.4),l=256*(.3+o()*.4),c=256*(.22+o()*.1),f=s+Math.cos(a)*c,u=l+Math.sin(a)*c;r.strokeStyle="rgb(78,58,34)",r.lineWidth=2,r.beginPath(),r.moveTo(s,l),r.lineTo(f,u),r.stroke();for(let d=1;d<=18;d++){let h=d/18,g=s+(f-s)*h,x=l+(u-l)*h,p=14+o()*18,m=90+o()*60;for(let S of[-1,1]){let M=a+S*(.5+o()*.2);r.strokeStyle=`rgb(${m*.38|0},${m*.7|0},${m*.3|0})`,r.lineWidth=2.6,r.beginPath(),r.moveTo(g,x),r.lineTo(g+Math.cos(M)*p,x+Math.sin(M)*p),r.stroke()}}}dn(r,1)}else if(e==="oak"){let i=(a,s,l,c)=>{r.save(),r.translate(a,s),r.rotate(l);let f=3,u=c*.62;r.beginPath(),r.moveTo(0,0);for(let h=1;h<=28;h++){let g=h/28,x=Math.sin(g*Math.PI),p=.7+.3*Math.max(0,Math.sin(g*f*Math.PI));r.lineTo(g*c,u*x*p)}for(let h=28;h>=0;h--){let g=h/28,x=Math.sin(Math.max(g,.001)*Math.PI),p=.7+.3*Math.max(0,Math.sin(g*f*Math.PI));r.lineTo(g*c,-u*x*p)}r.closePath();let d=100+o()*70;r.fillStyle=`rgb(${d*.4|0},${d*.68|0},${d*.28|0})`,r.fill(),r.fillStyle=`rgb(${d*.58|0},${d*.94|0},${d*.4|0})`,r.save(),r.translate(c*.14,0),r.scale(.68,.52),r.fill(),r.restore(),r.strokeStyle=`rgba(${Math.min(255,d*.8)|0},${Math.min(255,d)|0},${d*.32|0},0.85)`,r.lineWidth=.9,r.beginPath(),r.moveTo(c*.08,0),r.lineTo(c*.88,0),r.stroke(),r.restore()};for(let a=0;a<22;a++){let s=o()*Math.PI*2,l=256*.34*Math.sqrt(o());i(256/2+Math.cos(s)*l,256/2+Math.sin(s)*l,o()*Math.PI*2,34+o()*28)}dn(r,2)}else if(e==="birch")Qo(r,256,o,{count:26,len:[18,32],wid:.52,v0:165,v1:225,spread:.4}),dn(r,1);else if(e==="plane"){let i=(a,s,l,c,f)=>{r.save(),r.translate(a,s),r.rotate(l),r.beginPath();let u=60;for(let d=0;d<=u;d++){let h=-Math.PI*.92+d/u*Math.PI*1.84,g=Math.pow(Math.abs(Math.cos(h*2.5)),.7),x=c*(.38+.62*g)*(.75+.25*Math.cos(h*.5)),p=Math.cos(h)*x,m=Math.sin(h)*x;d?r.lineTo(p,m):r.moveTo(p,m)}r.lineTo(-c*.12,0),r.closePath(),r.fillStyle=`rgb(${f*.42|0},${f*.7|0},${f*.3|0})`,r.fill(),r.save(),r.scale(.66,.66),r.fillStyle=`rgb(${f*.6|0},${f*.95|0},${f*.42|0})`,r.fill(),r.restore(),r.strokeStyle=`rgba(${Math.min(255,f*.75)|0},${Math.min(255,f)|0},${f*.35|0},0.8)`,r.lineWidth=.8;for(let d of[0,.4,-.4,.8,-.8])r.beginPath(),r.moveTo(-c*.1,0),r.lineTo(Math.cos(d*Math.PI)*c*.85,Math.sin(d*Math.PI)*c*.85),r.stroke();r.beginPath(),r.moveTo(-c*.1,0),r.lineTo(-c*.55,0),r.stroke(),r.restore()};for(let a=0;a<18;a++){let s=o()*Math.PI*2,l=256*.34*Math.sqrt(o());i(256/2+Math.cos(s)*l,256/2+Math.sin(s)*l,o()*Math.PI*2,17+o()*11,100+o()*70)}dn(r,2)}else if(e==="chestnut"){let i=v0,a=$p(r,o),s=[];for(let l=0;l<i.hands;l++){let c=o()*Math.PI*2,f=256*i.spread*Math.sqrt(o());s.push([256/2+Math.cos(c)*f,256/2+Math.sin(c)*f,o()*Math.PI*2,i.reach[0]+o()*(i.reach[1]-i.reach[0]),96+o()*78])}s.sort((l,c)=>l[4]-c[4]);for(let l of s)a(...l);dn(r,2)}else if(e==="chestnutwhorl"){let i=IM,a=$p(r,o),s=256/2;for(let[l,c,f,u,d]of i.rings)for(let h=0;h<l;h++){let g=d+h/l*Math.PI*2+(o()-.5)*.25;a(s+Math.cos(g)*256*c,s+Math.sin(g)*256*c,g,256*f*(.94+o()*.1),u+o()*30)}dn(r,2)}else e==="poplar"?(Qo(r,256,o,{count:48,len:[22,40],wid:.42,v0:90,v1:155,spread:.4}),dn(r,1)):e==="bush"?(Qo(r,256,o,{count:84,len:[12,22],wid:.7,v0:110,v1:175,spread:.4}),dn(r,1)):e==="willowleaf"?(Qo(r,256,o,{count:20,len:[36,64],wid:.2,v0:130,v1:190,spread:.32}),dn(r,1)):(Qo(r,256,o,{count:30,len:[28,50],wid:.46,v0:100,v1:170,spread:.38}),dn(r,2));return t}function dn(e,n){let{width:t,height:r}=e.canvas,o=e.getImageData(0,0,t,r);Hp(o.data,o.data,t,r,n),e.save(),e.setTransform(1,0,0,1,0,0),e.putImageData(o,0,0),e.restore()}function GM(e,n,t,r){let o=n+t/2,i=t*.98,a=t*.03;e.strokeStyle="rgb(96,128,62)",e.lineWidth=2.6,e.beginPath(),e.moveTo(o,i),e.lineTo(o,a+10),e.stroke();let s=l=>t*.3*(l<.3?.35+.65*(l/.3):Math.pow((1-l)/.7,.8));for(let l=0;l<150;l++){let c=.08+.92*(l/150),f=s(c),u=o+(r()*2-1)*f,d=i+(a-i)*c+(r()-.5)*4,h=2.6+r()*1.4-c*1,g=Math.max(0,1-c*2.4),x=210+r()*40;e.fillStyle=`rgb(${x-g*70|0},${x-g*25|0},${x-18-g*110|0})`;for(let p=0;p<5;p++){let m=p/5*Math.PI*2+r()*1.2;e.beginPath(),e.arc(u+Math.cos(m)*h*.8,d+Math.sin(m)*h*.8,h*.7,0,Math.PI*2),e.fill()}e.fillStyle=r()<.55?"rgb(222,186,70)":"rgb(205,92,110)",e.beginPath(),e.arc(u,d,h*.38,0,Math.PI*2),e.fill()}}var fa=null,Bc=2;function b0(){if(fa)return fa;let e=128,n=document.createElement("canvas");n.width=e*Mn*Bc,n.height=e*Mn;let t=n.getContext("2d",{willReadFrequently:!0});t.scale(Mn,Mn),GM(t,e,e,Ie(67));let r=Ie(61);for(let o=0;o<110;o++){let i=r()*Math.PI*2,a=e*.4*Math.sqrt(r()),s=e/2+Math.cos(i)*a,l=e/2+Math.sin(i)*a,c=220+r()*35,f=2.4+r()*1.4;t.fillStyle=`rgb(${c},${c},${c})`;for(let u=0;u<5;u++){let d=u/5*Math.PI*2+r();t.beginPath(),t.arc(s+Math.cos(d)*f,l+Math.sin(d)*f,f*.85,0,Math.PI*2),t.fill()}t.fillStyle="rgb(120,110,80)",t.beginPath(),t.arc(s,l,f*.45,0,Math.PI*2),t.fill()}return fa=h0(n,[200,200,200]),fa}var T0=(e,n,t)=>{let r=Math.sin(e*91.7+n*12.9898+t*78.233)*43758.5453;return r-Math.floor(r)};function sr(e,n,t,r,o=0,i=null,a=0){let s=[];for(let[l,[c,f,u,d]]of e.entries())for(let h=0;h<n;h++){let g=(h+.5)/n,x=Math.acos(1-2*g)+(r()-.5)*.3,p=h*2.39996+r()*.5,m=new J(Math.sin(x)*Math.cos(p),Math.cos(x),Math.sin(x)*Math.sin(p)),S=t*d*(.8+r()*.5),M=r()*Math.PI*2,v=.85+r()*.25;o&&(v-=o*r()),m.y<0&&(v/=Math.hypot(m.x,m.z,m.y/d0));let E=m.clone().multiplyScalar(d*v).add(new J(c,f,u));if(i?.(l,E.x,E.y,E.z))continue;let w=new It(S,S),A=new kt().setFromUnitVectors(new J(0,0,1),m);A.multiply(new kt().setFromAxisAngle(new J(0,0,1),M)),a&&A.multiply(new kt().setFromAxisAngle(new J(1,0,0),(T0(l,h,c+u*3.7+f*1.3)*2-1)*a*(1-Math.max(0,m.y)**2))),w.applyQuaternion(A),w.translate(E.x,E.y,E.z);let _=w.attributes.position,T=w.attributes.normal;for(let y=0;y<_.count;y++){let C=new J(_.getX(y)-c,_.getY(y)-f,_.getZ(y)-u).normalize();T.setXYZ(y,C.x,C.y,C.z)}s.push(w)}return pn($e(s),s.length,r,{low:3,high:8.5})}var vc=new WeakMap;function A0(e,n){if(!e.shell)return{leafy:n,drop:null,heart:[]};if(!vc.has(e)){let{seen:t,heart:r}=zp(n);vc.set(e,{leafy:t.map(o=>n[o]),drop:(o,i,a,s)=>Vp(n,t[o],i,a,s),heart:r.map(o=>n[o])})}return vc.get(e)}function R0(e,n,t=Zo){if(!e.length)return null;let r=[];for(let[a,s,l,c]of e){let f=n()*Math.PI;for(let u=0;u<t.planes;u++){let d=t.size*c*(.9+n()*.2),h=n()*Math.PI*2,g=u===0?-Math.PI/2+(n()-.5)*.5:(n()-.5)*.5,x=Math.max(t.tiles,Math.ceil(d/t.tile)),p=d/x;for(let m=0;m<x;m++)for(let S=0;S<x;S++){let M=new It(p,p);M.translate((m+.5)*p-d/2,(S+.5)*p-d/2,0),M.rotateZ(h),M.rotateX(g),M.rotateY(f+u/t.planes*Math.PI),M.translate(a,s,l);let v=M.attributes.position,E=M.attributes.normal;for(let w=0;w<v.count;w++){let A=new J(v.getX(w)-a,v.getY(w)-s,v.getZ(w)-l).normalize();E.setXYZ(w,A.x,A.y,A.z)}r.push(M)}}}let o=$e(r),i=new Float32Array(o.attributes.position.count*3).fill(t.shade);return o.setAttribute("color",new Fe(i,3)),o}var y0=(e,n)=>e&&n?$e([e,n.clone()]):e;function Ac(e,n,t,r){let o=[];for(let[i,a,s,l]of e)for(let c=0;c<n;c++){let f=r()*Math.PI*2,u=l*(.15+.9*Math.pow(r(),.5)),d=(r()-.28)*l,h=t*l*(.7+r()*.5),g=new It(h,h*(.8+r()*.3)),x=new J(Math.cos(f),.25+r()*.55,Math.sin(f)).normalize(),p=new kt().setFromUnitVectors(new J(0,0,1),x);p.multiply(new kt().setFromAxisAngle(new J(0,0,1),r()*Math.PI)),g.applyQuaternion(p),g.translate(i+Math.cos(f)*u,a+d,s+Math.sin(f)*u);let m=g.attributes.position,S=g.attributes.normal;for(let M=0;M<m.count;M++){let v=new J(m.getX(M)-i,(m.getY(M)-a)*.5+.45,m.getZ(M)-s).normalize();S.setXYZ(M,v.x,v.y,v.z)}o.push(g)}return pn($e(o),o.length,r,{low:3,high:8.5})}var kM={out:[.8,.62],size:[.62,.45],drop:[.55,-.35]},zM=[[[.7,.75,.15,1.05,Math.PI*.9],[.5,.7,.3,1.2,Math.PI*1.4]],[[.62,.8,2.3,.75,Math.PI*.25],[.4,.7,2.6,1.15,Math.PI*.45]],[[.66,.9,-1.25,.45,Math.PI*1.1],[.5,.8,-.35,.8,Math.PI*1.25]],[[.52,.8,1.35,.5,Math.PI*1],[.46,.75,2.55,.45,0],[.38,.7,3.6,.4,Math.PI*.95]]];function C0(e,n,t=-1,r=kM){let[o,i,a,s,l]=e[0],c=e.at(-1),f=([u,d,h,g,x])=>[o*u,i*d,(h<0?c[2]:a)-h,s+Math.cos(n+x)*o*g,l+Math.sin(n+x)*o*g];return[[o*r.size[0],i*.8,a-r.drop[0],s+Math.cos(n)*o*r.out[0],l+Math.sin(n)*o*r.out[0]],[o*r.size[1],i*.7,(a+c[2])/2-r.drop[1],s-Math.cos(n+.5)*o*r.out[1],l-Math.sin(n+.5)*o*r.out[1]],...(zM[t]??[]).map(f)]}var P0=(e,n)=>(e*7+n*13)%20*.314;function xc(e,n,t,r,o,i,a){if(e!=="scots"||!r)return r;let s=C0(o,P0(n,t),t),l=s.map(([c,,f,u,d])=>[u,f,d,c]);return $e([r,Vt(go(s,Ie(23559+a*101+t*31),i),l)])}function go(e,n,{every:t=1,grow:r=1,deep:o=null,under:i=0}={}){let a=Ba(e),s=[];for(let[f,u,d,h,g]of a){let x=Math.max(3,Math.round(d/t));for(let p=0;p<x;p++){if(n()<.12)continue;let m=p/x*Math.PI*2+n()*.4,S=(1.5+f*.45)*(.8+n()*.4)*1.28*r,M=new It(S,S*.8);M.rotateX(-Math.PI/2+.55+n()*.2),M.translate(0,0,f*(o?o[0]+n()*(o[1]-o[0]):.55+n()*.15)),M.rotateY(-m),M.translate(h,u-.6+n()*.4,g);let v=M.attributes.position,E=M.attributes.normal;for(let w=0;w<v.count;w++){let A=new J(v.getX(w)-h,.6,v.getZ(w)-g).normalize();E.setXYZ(w,A.x,A.y,A.z)}s.push(M)}}let l=pn($e(s),s.length,n,{low:1,high:10});if(!i)return l;let c=WM(e,{count:i/t,grow:r});return $e([l,XM(e,{count:i/t,grow:r}),...c?[c]:[]])}var Pr={gap:.45,from:.3,to:.65,perMetre:2.5,least:4},VM=e=>(1.5+e*.45)*1.28*.8;function WM(e,{count:n=1,grow:t=1}={}){if(e.some(a=>a[5]!=null))return null;let r=Ie(Math.round(e.reduce((a,[s,l,c])=>a+s*131+l*17+c*7,0)*1e3)^28702),o=Ba(e).sort((a,s)=>a[1]-s[1]),i=[];for(let a=1;a<o.length;a++){let[s,l,,c,f]=o[a-1],[u,d,,h,g]=o[a],x=(s+u)/2;if(d-l<=Pr.gap*VM(x))continue;let[p,m,S]=[(l+d)/2,(c+h)/2,(f+g)/2],M=Math.max(Pr.least,Math.round((Pr.least+x*Pr.perMetre)*n));for(let v=0;v<M;v++){let E=v/M*Math.PI*2+r()*.5,w=(1.5+x*.45)*(.8+r()*.4)*1.28*t,A=new It(w,w*.8);A.rotateX(-Math.PI/2+.55+r()*.2),A.translate(0,0,x*(Pr.from+r()*(Pr.to-Pr.from))),A.rotateY(-E),A.translate(m,p-.6+r()*.4,S);let _=A.attributes.position,T=A.attributes.normal;for(let y=0;y<_.count;y++){let C=new J(_.getX(y)-m,.6,_.getZ(y)-S).normalize();T.setXYZ(y,C.x,C.y,C.z)}i.push(A)}}return i.length?pn($e(i),i.length,r,{low:1,high:10}):null}var ir={perMetre:2.6,from:.3,to:.75,size:.8,shade:.72};function XM(e,{count:n=1,grow:t=1}={}){let r=Ie(Math.round(e.reduce((s,[l,c,f])=>s+l*131+c*17+f*7,0)*1e3)^3342),o=[];for(let[s,l,c,f,u]of e){let d=Math.max(3,Math.round(s*ir.perMetre*n));for(let h=0;h<d;h++){if(r()<.1)continue;let g=h/d*Math.PI*2+r()*.5,x=ir.from+r()*(ir.to-ir.from),p=(1.5+s*.45)*(.8+r()*.4)*1.28*ir.size*t,m=new It(p,p*.8);m.rotateX(-Math.PI/2+.15+r()*.2),m.translate(0,0,s*x),m.rotateY(-g),m.translate(f,c-l*(.3+.22*x)-.1,u);let S=m.attributes.position,M=m.attributes.normal;for(let v=0;v<S.count;v++){let E=new J(S.getX(v)-f,-.5,S.getZ(v)-u).normalize();M.setXYZ(v,E.x,E.y,E.z)}o.push(m)}}let i=pn($e(o),o.length,r,{low:1,high:10}),a=i.attributes.color;for(let s=0;s<a.count;s++)a.setXYZ(s,a.getX(s)*ir.shade,a.getY(s)*ir.shade,a.getZ(s)*ir.shade);return i}var fr={pine:[{name:"dark green",hue:[.292,.347],sat:[.35,.45],light:[.24,.32],weight:4},{name:"blue-grey",hue:[.4,.46],sat:[.18,.3],light:[.3,.38],weight:1.5},{name:"deep",hue:[.31,.36],sat:[.3,.4],light:[.18,.24],weight:1},{name:"yellow-green",hue:[.25,.29],sat:[.3,.4],light:[.27,.33],weight:.9}],leaf:[{name:"mid green",hue:[.236,.292],sat:[.38,.5],light:[.3,.4],weight:4},{name:"fresh",hue:[.2,.25],sat:[.48,.6],light:[.36,.44],weight:2},{name:"deep",hue:[.27,.33],sat:[.35,.45],light:[.22,.29],weight:2},{name:"olive",hue:[.15,.2],sat:[.35,.45],light:[.3,.37],weight:1.2},{name:"silvery",hue:[.24,.3],sat:[.12,.22],light:[.38,.46],weight:.8},{name:"copper beech",hue:[.96,1],sat:[.25,.38],light:[.2,.27],weight:.25},{name:"lime",hue:[.19,.23],sat:[.5,.6],light:[.38,.45],weight:.7},{name:"blue-green",hue:[.3,.36],sat:[.26,.36],light:[.26,.33],weight:.9},{name:"turning",hue:[.09,.13],sat:[.5,.62],light:[.34,.42],weight:.12}],birch:[{name:"fresh",hue:[.19,.24],sat:[.45,.58],light:[.38,.46],weight:3},{name:"mid",hue:[.23,.27],sat:[.38,.5],light:[.33,.4],weight:2},{name:"turning",hue:[.12,.16],sat:[.5,.6],light:[.38,.45],weight:.3},{name:"deep",hue:[.24,.29],sat:[.35,.45],light:[.28,.34],weight:1}],willow:[{name:"yellow-green",hue:[.17,.22],sat:[.4,.55],light:[.38,.46],weight:3},{name:"silvery",hue:[.2,.26],sat:[.18,.3],light:[.4,.47],weight:1.5}],poplar:[{name:"deep",hue:[.26,.31],sat:[.35,.45],light:[.24,.3],weight:2},{name:"fresh",hue:[.22,.26],sat:[.42,.54],light:[.32,.4],weight:1.5},{name:"silvery",hue:[.22,.28],sat:[.14,.24],light:[.36,.43],weight:.6}],bush:[{name:"dark",hue:[.28,.34],sat:[.3,.42],light:[.2,.27],weight:3},{name:"glossy",hue:[.3,.36],sat:[.35,.48],light:[.24,.3],weight:2},{name:"yellow-green",hue:[.2,.24],sat:[.35,.48],light:[.28,.35],weight:1.5},{name:"golden",hue:[.14,.18],sat:[.5,.62],light:[.36,.44],weight:.6},{name:"blue-grey",hue:[.42,.48],sat:[.14,.24],light:[.3,.37],weight:.8},{name:"purple-leaved",hue:[.93,.99],sat:[.25,.38],light:[.2,.27],weight:.4},{name:"silvery",hue:[.24,.3],sat:[.1,.18],light:[.4,.47],weight:.4}],scots:[{name:"yellow-green",hue:[.22,.27],sat:[.28,.38],light:[.27,.34],weight:3},{name:"grey-green",hue:[.27,.32],sat:[.18,.28],light:[.28,.34],weight:1.5}],oak:[{name:"mid green",hue:[.22,.28],sat:[.35,.47],light:[.27,.36],weight:3},{name:"deep",hue:[.26,.31],sat:[.32,.42],light:[.22,.28],weight:2},{name:"olive",hue:[.16,.21],sat:[.32,.42],light:[.28,.34],weight:1},{name:"fresh",hue:[.2,.24],sat:[.42,.52],light:[.32,.4],weight:1}],column:[{name:"yew",hue:[.36,.42],sat:[.25,.36],light:[.15,.19],weight:3},{name:"cypress",hue:[.3,.36],sat:[.28,.38],light:[.16,.2],weight:1.5}],spruce:[{name:"blue-green",hue:[.38,.45],sat:[.2,.32],light:[.23,.3],weight:3},{name:"dark",hue:[.33,.39],sat:[.25,.35],light:[.2,.26],weight:1.5},{name:"silver-blue",hue:[.45,.5],sat:[.15,.25],light:[.32,.38],weight:.6}],snag:[{name:"bare twigs",hue:[.07,.12],sat:[.1,.18],light:[.3,.38],weight:1}],beech:[{name:"bright",hue:[.21,.26],sat:[.45,.56],light:[.3,.38],weight:3},{name:"deep",hue:[.24,.29],sat:[.36,.46],light:[.25,.31],weight:1.5},{name:"copper",hue:[.93,.98],sat:[.24,.34],light:[.16,.21],weight:.65}],chestnut:[{name:"dark",hue:[.27,.32],sat:[.38,.48],light:[.25,.31],weight:3},{name:"mid",hue:[.25,.29],sat:[.42,.52],light:[.3,.36],weight:1.5}],cedar:[{name:"blue-green",hue:[.36,.43],sat:[.18,.28],light:[.21,.27],weight:3},{name:"silvery",hue:[.4,.47],sat:[.12,.2],light:[.3,.36],weight:1}],holly:[{name:"dark glossy",hue:[.29,.35],sat:[.32,.44],light:[.16,.21],weight:3},{name:"variegated",hue:[.17,.22],sat:[.3,.42],light:[.3,.36],weight:.4}],hawthorn:[{name:"fresh",hue:[.21,.26],sat:[.4,.5],light:[.28,.35],weight:3},{name:"grey-green",hue:[.24,.29],sat:[.24,.34],light:[.27,.33],weight:1.2}]},po=Object.freeze({hue:-.045,sat:.9,light:.74,from:.14,to:.5,yellowest:.15});for(let e of Object.values(fr))for(let n of e){let t=(n.hue[0]+n.hue[1])/2;t<po.from||t>po.to||(n.hue=n.hue.map(r=>Math.max(Math.min(r,po.yellowest),r+po.hue)),n.sat=n.sat.map(r=>r*po.sat),n.light=n.light.map(r=>Math.max(.15,r*po.light)))}var $M={share:.0125};fr.accent=[{name:"gold",hue:[.11,.14],sat:[.5,.62],light:[.36,.43],weight:1.2},{name:"copper",hue:[.03,.065],sat:[.42,.55],light:[.27,.33],weight:1}];var KM=new Set([it.leaf,it.birch,it.willow,it.poplar,it.oak,it.beech,it.chestnut,it.hawthorn]);fr.autumn=[...fr.accent,{name:"rust",hue:[.07,.095],sat:[.5,.62],light:[.3,.36],weight:1},{name:"red",hue:[0,.025],sat:[.45,.6],light:[.28,.34],weight:.5},{name:"turning",hue:[.15,.19],sat:[.45,.55],light:[.32,.38],weight:1.1}];fr.scrub=[{name:"thorn",hue:[.27,.32],sat:[.3,.42],light:[.2,.26],weight:3},{name:"bramble",hue:[.3,.35],sat:[.32,.44],light:[.23,.29],weight:2},{name:"sallow",hue:[.22,.26],sat:[.28,.4],light:[.28,.34],weight:1.5},{name:"olive",hue:[.18,.22],sat:[.25,.36],light:[.25,.31],weight:.8}];fr.dead=[{name:"dead leaves",hue:[.05,.1],sat:[.3,.42],light:[.24,.3],weight:1}];var L0=[{name:"pink",hue:[.93,.97],sat:[.55,.75],light:[.72,.8],weight:3},{name:"magenta",hue:[.87,.92],sat:[.55,.7],light:[.55,.65],weight:1.5},{name:"white",hue:[.1,.16],sat:[.1,.3],light:[.9,.95],weight:2},{name:"lilac",hue:[.74,.8],sat:[.35,.55],light:[.7,.78],weight:1.5},{name:"red",hue:[.98,1],sat:[.6,.75],light:[.45,.52],weight:1},{name:"yellow",hue:[.13,.16],sat:[.75,.9],light:[.55,.62],weight:1.2},{name:"orange",hue:[.06,.09],sat:[.7,.85],light:[.55,.62],weight:.4}];fr.gorse=[{name:"gorse",hue:[.3,.37],sat:[.28,.4],light:[.15,.2],weight:3},{name:"young gorse",hue:[.26,.3],sat:[.3,.4],light:[.18,.22],weight:1}];var YM=[{name:"gorse yellow",hue:[.115,.135],sat:[.88,.98],light:[.42,.5],weight:3},{name:"pale gorse",hue:[.13,.15],sat:[.75,.88],light:[.52,.58],weight:1}],qM=[{name:"white",hue:[.1,.16],sat:[.08,.22],light:[.9,.95],weight:4},{name:"cream",hue:[.13,.16],sat:[.3,.45],light:[.84,.9],weight:1}];function Dr(e,n,t=new ye,r=fr[e]){let o=n()*r.reduce((s,l)=>s+l.weight,0),i=r.find(s=>(o-=s.weight)<0)??r[0],a=([s,l])=>s+n()*(l-s);return t.setHSL(a(i.hue)%1,a(i.sat),a(i.light))}function pn(e,n,t,{low:r=0,high:o=10}={}){let i=e.attributes.position,a=new Float32Array(i.count*3),s=i.count/n;for(let l=0;l<n;l++){let c=.84+t()*.28,f=(t()-.5)*.08;for(let u=Math.floor(l*s);u<Math.floor((l+1)*s);u++){let d=Math.min(1,Math.max(0,(i.getY(u)-r)/(o-r))),h=c*(.82+.22*d);a[u*3]=Math.min(1,h*(1+f)),a[u*3+1]=Math.min(1,h),a[u*3+2]=Math.min(1,h*(1-f))}}return e.setAttribute("color",new Fe(a,3)),e}var ZM={foot:.82,crown:.5,from:0,to:.5,cool:[.02,.05]},jM={foot:.98,crown:.8,from:0,to:.5,cool:[.01,.05]},D0=e=>Ca(e,jM);function Ca(e,n=ZM){let t=wo(n.from,n.to,e),r=n.foot+(n.crown-n.foot)*t,o=n.cool[0]+(n.cool[1]-n.cool[0])*t;return[r*(1-o),r,r*(1+o)]}var QM={high:1.5,arc:.42,tint:[.72,1.12,.6]};function JM(e,n,t=QM){let r=1-wo(t.high*.25,t.high,e),o=1-wo(t.arc*.4,t.arc,Math.abs(n-.5)),i=r*o;return i<=0?null:t.tint.map(a=>1+(a-1)*i)}var Lr={rings:4,fine:8,sides:6,fineSides:7,flare:[0,.2,.56,1],branch:[3,4]};function mo(e,n=null,t="furrowed",r=!1,o=!1){let i=n===!0||n==="birch"||n==="smooth"?D0:Ca,a=o?null:i,s=o?null:()=>i(1);n===!0&&(n="birch");let l=Gn[t]??0,c=Ie(Math.round(e.height*1e3+e.a*100)),f=n==="birch"||n==="scots"||n==="plane",u=null,d=null;if(n==="birch"){let A=Array.from({length:84},()=>c()<.2?.28+c()*.2:1);u=(_,T,y)=>_<.12?.45+_*3:A[y%12*7+T%7],d=()=>.85}else if(n==="plane"){let A=Array.from({length:84},()=>{let _=c();return _<.25?[1.45,1.42,1.2]:_<.45?[1.1,1.15,.9]:_<.6?[1.15,1.15,1.15]:[1,1,1]});u=(_,T,y)=>A[y%12*7+T%7]}else if(n==="scots"){let A=[.62,.66,.78],_=Array.from({length:84},()=>.9+c()*.18);u=(T,y,C)=>{let D=Math.min(1,Math.max(0,(T-.3)/.35)),U=_[C%12*7+y%7];return A.map(L=>(L+(1-L)*D)*U)},d=()=>[1,.97,.95]}let h=u,g=(A,_,T,y)=>{let C=h?h(A,_,T):1,D=JM(A*e.height,(_+.5)/y);if(!D)return C;let[U,L,O]=Array.isArray(C)?C:[C,C,C];return[U*D[0],L*D[1],O*D[2]]},x=r?f?Lr.fine:Lr.rings:f?bt?18:12:bt?7:6,p=Math.min(.5,gf(e)/e.height),m=(r?Lr.flare:[0,.08,.2,.36,.56,.78,1]).map(A=>A*p);for(let A=1;A<=x;A++)m.push(p+(1-p)*(A/x));let S=r?f?Lr.fineSides:Lr.sides:bt?12:10,[M,v]=r?Lr.branch:bt?[6,6]:[4,5],E=[Tt(A=>Nn(e,A),A=>Gr(e,A),m.length-1,S,(A,_,T)=>g(A,_,T,S),l,{ts:m,flare:(A,_)=>_f(e,A,_),under:a})],w=0;for(let A of e.branches)if(A.stem){let _=++w*5;E.push(Tt(T=>kr(e,A,T),T=>zr(A,T),x,S,u?(T,y,C)=>u(T,y,C+_):null,l,{under:a}))}else E.push(Tt(_=>kr(e,A,_),_=>zr(A,_),M,v,d,l,{under:s}));return $e(E)}var e1=1.2;function Tt(e,n,t,r,o=null,i=0,{ts:a=null,flare:s=null,under:l=null}={}){let c=E=>a?a[E]:E/t,f=[],u=[],d=[],h=[],g=[],x=E=>{let w=e(E),A=e(Math.min(1,E+.02)),_=e(Math.max(0,E-.02)),T=new J(A[0]-_[0],A[1]-_[1],A[2]-_[2]).normalize(),y=Math.abs(T.y)<.9?new J(0,1,0):new J(1,0,0),C=new J().crossVectors(T,y).normalize(),D=new J().crossVectors(T,C).normalize(),U=n(E),L=Math.hypot(A[0]-_[0],A[1]-_[1],A[2]-_[2])||1;return Array.from({length:r},(O,G)=>{let I=G/r*Math.PI*2,W=C.clone().multiplyScalar(Math.cos(I)).addScaledVector(D,Math.sin(I)),k=s?U*s(E,I):U,K=W;if(s){let j=n(Math.min(1,E+.02))*s(Math.min(1,E+.02),I),_e=n(Math.max(0,E-.02))*s(Math.max(0,E-.02),I);K=W.clone().addScaledVector(T,(_e-j)/L).normalize()}return{p:[w[0]+W.x*k,w[1]+W.y*k,w[2]+W.z*k],n:[K.x,K.y,K.z]}})},p=Array.from({length:t+1},(E,w)=>x(c(w))),m=bt?.68:e1,S=Math.max(1,Math.round(2*Math.PI*n(0)/m)),M=[0];for(let E=1;E<=t;E++){let[w,A,_]=e(c(E-1)),[T,y,C]=e(c(E));M.push(M[E-1]+Math.hypot(T-w,y-A,C-_))}for(let E=0;E<t;E++)for(let w=0;w<r;w++){let A=p[E][w],_=p[E][(w+1)%r],T=p[E+1][w],y=p[E+1][(w+1)%r],C=o?o((c(E)+c(E+1))/2,w,E):1,[D,U,L]=Array.isArray(C)?C:[C,C,C],[O,G]=l?[l(c(E)),l(c(E+1))]:[null,null],I=w/r*S,W=(w+1)/r*S,k=M[E]/m,K=M[E+1]/m;for(let[j,_e,pe,Le]of[[A,I,k,O],[_,W,k,O],[T,I,K,G],[_,W,k,O],[y,W,K,G],[T,I,K,G]])f.push(...j.p),u.push(...j.n),Le?d.push(D*Le[0],U*Le[1],L*Le[2]):d.push(D,U,L),h.push(_e,pe),g.push(i)}let v=new wt;return v.setAttribute("position",new en(f,3)),v.setAttribute("normal",new en(u,3)),v.setAttribute("color",new en(d,3)),v.setAttribute("fBarkUv",new en(h,2)),v.setAttribute("fBarkKind",new en(g,1)),v}var t1=`
          float bNear = 1.0 - smoothstep(${nt(ei.full)}, ${nt(ei.fade)}, length(vViewPosition));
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
              bUv += bView * (h - 0.55) * ${nt(ei.depth)} * bNear * 0.5;
            }
          }`;function n1(e){if(!Pe)return e;let n={tBark:Xo().tBark};return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
          ${t1}
          vec3 t = texture(tBark, vec3(bUv, layer)).rgb;
          vec3 tHi = texture(tBark, vec3(fract(bUv * 2.15), layer)).rgb;
          t = mix(t, min(t, tHi), bNear * 0.65);
          diffuseColor.rgb *= mix(1.0, 0.42 + 0.78 * t.r, k * 0.9);
          // (Close up, darker down in the cracks.)
          diffuseColor.rgb *= 1.0 - ${nt(ei.cracks)} * bNear * (1.0 - smoothstep(0.15, 0.6, t.r));
          bLean = vec2(t.g * 2.0 - 1.0, 1.0 - t.b * 2.0) * k * (1.0 + ${nt(ei.lean)} * bNear);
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
        }`)},e.customProgramCacheKey=()=>"bark-v4-ultra",e}var Yp=.12,ua={top:.2,under:.32},ar={span:2.6,between:.6,bright:1.1,fade:[480,700],average:[.243,.445,.119]},r1=`#if defined( USE_BATCHING )
          tAt *= vec3(length(batchingMatrix[0].xyz), length(batchingMatrix[1].xyz), length(batchingMatrix[2].xyz));
        #elif defined( USE_INSTANCING )
          tAt *= vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        #endif`,qp=()=>Array.from({length:Ke.cols*Ke.rows},(e,n)=>ra(Ke.kinds[n]??"leaf"));function o1(e,n,t=!1){n&&(e.alphaToCoverage=!0);let r=n?Hc():null;return e.onBeforeCompile=o=>{r&&(o.uniforms.tLeaves={value:r}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        ${r?r1:""}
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
        float tCut = ${nt(ua.top)} + ${nt(ua.under-ua.top)} * tUnder;
        float tEdge = fwidth(clumps) + 1e-4;
        float tCover = smoothstep(tCut - tEdge, tCut + tEdge, clumps);
        if (tCover <= 0.0) discard;
        diffuseColor.a *= tCover;`:""}
        // (Toned down beyond about 60 m, where it read as noise.)
        diffuseColor.rgb *= mix(0.78 + 0.4 * clumps, 0.97, smoothstep(45.0, 90.0, length(vViewPosition)));
        ${r?`// Its kind's leaves over it (CROWN_LEAVES), from the side it faces most.
        vec3 tAbs = abs(tFace);
        vec2 tQ = (tAbs.y >= tAbs.x && tAbs.y >= tAbs.z ? tAt.xz : tAbs.x >= tAbs.z ? tAt.zy : tAt.xy) / ${nt(ar.span)};
        vec2 tCellSize = vec2(${nt(1/Ke.cols)}, ${nt(1/Ke.rows)});
        ${wp(Ke.cols,Ke.rows,qp(),ar.span)}
        vec3 tWorn = mix(vec3(${nt(ar.between)}), tLeaf.rgb / vec3(${ar.average.map(nt).join(", ")}) * ${nt(ar.bright)}, smoothstep(0.2, 0.6, tLeaf.a));
        diffuseColor.rgb *= mix(tWorn, vec3(1.0), smoothstep(${nt(ar.fade[0])}, ${nt(ar.fade[1])}, length(vViewPosition)));`:""}`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
        ${t?"diffuseColor.rgb = mix(diffuseColor.rgb, vBark.rgb, vBark.a);":""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * ${nt(Yp)} * tUnder${t?" * (1.0 - vBark.a)":""};`)},e.customProgramCacheKey=()=>`leafy-crown-v6-${n?"g":"s"}${t?"b":""}${n?"-tiles4":""}`,nr(e,"crown"),un(e,"crown",{gaps:n?ua:null,bark:t,glow:Yp,leaves:r?{map:r,cols:Ke.cols,rows:Ke.rows,...ar,spans:qp()}:null})}var I0=e=>Math.min(1,Math.max(0,(e-gi[0])/(gi[1]-gi[0]))),Zp=I0(1),Sa={across:.82,up:.92},i1=.68,Gc=e=>nn[e]?.under??i1;function kc(e,n=1,t=1){if(!e)return{r:0,y:0};if(!e.userData.reach){let i=e.attributes.position,a=0,s=0;for(let l=0;l<i.count;l++)a=Math.max(a,Math.hypot(i.getX(l),i.getZ(l))),s=Math.max(s,Math.abs(i.getY(l)));e.userData.reach={r:a,y:s}}let{r,y:o}=e.userData.reach;return{r:r*n,y:o*t}}function U0(e){if(!e)return null;if(!e.userData.hull){let n=e.attributes.position,t=[];for(let r=0;r<n.count;r++)t.push([n.getX(r),n.getZ(r)]);e.userData.hull=Float32Array.from(Cf(t).flat())}return e.userData.hull}var a1=.14,s1=.035,nn={pine:{bark:"bark",texture:"pine",tex:"plates"},leaf:{bark:"bark",texture:"leaf",cards:24,size:1.22,boughs:!0,ends:{near:5,close:8,droop:.4,under:-.7,radius:[.5,.7]}},birch:{bark:"barkBirch",texture:"birch",cards:56,closeCards:30,size:1.25,drawn:{cards:30,size:1.18},trunk:"birch",tex:"birch"},willow:{bark:"barkWillow",texture:"willowleaf",cards:24,size:1.13,under:.85,ends:{near:3,close:5,droop:.5,up:.1}},poplar:{bark:"barkPoplar",texture:"poplar",cards:30,closeCards:18,size:1.3,drawn:{cards:27,size:1.22},ends:{near:1.4,close:2.3,droop:-.3,up:1.6,radius:[.36,.48]}},bush:{bark:"bark",texture:"bush",cards:21,size:1.32,crownDetail:1,tilt:1},scots:{bark:"barkScots",texture:"scots",trunk:"scots",tex:"plates"},oak:{bark:"barkOak",texture:"oak",cards:21,size:1.35,ends:{near:3.5,close:6,droop:.22,up:.55}},column:{bark:"bark",texture:"pine",tex:"plates"},spruce:{bark:"bark",texture:"spruce",tex:"plates"},snag:{bark:"barkSnag",texture:null},beech:{bark:"barkBeech",texture:"beech",trunk:"smooth",cards:44,closeCards:26,size:1.36,drawn:{cards:26,size:1.2},under:.82,tex:"plane",ends:{near:4.5,close:7,droop:.12,up:1.3,radius:[.46,.62]}},chestnut:{bark:"barkChestnut",texture:"chestnut",cards:22,size:1.42,under:.58,ends:{near:6,close:8,droop:.34,picture:"chestnutwhorl"}},cedar:{bark:"barkCedar",texture:"cedar",tex:"plates"},holly:{bark:"barkHolly",texture:"holly",cards:24,size:1,under:.85,tex:"plane",ends:{near:3.5,close:6,droop:.2,up:.3}},hawthorn:{bark:"barkHawthorn",texture:"hawthorn",cards:34,closeCards:20,size:1.15,drawn:{cards:20,size:1},under:.8,ends:{near:6,close:9,droop:.4,up:.3,under:-.9}}},zc=e=>vf.has(it[e]),Vc=e=>!!(e?.plates||e?.tall),jp=0,Qp=1,N0=new Set([3,5,7]),wn=null,Wn=null,Jp=null,xo=()=>({kinds:ot,shapes:ot.map((e,n)=>Ga(n)),high:Pe,extra:Pt,ultra:bt,phone:Ut,leafScale:Mn,atlas:[Ke.cols,Ke.rows,Ke.kinds.length],blossomCells:Bc,candles:Ia,haws:cr,pictures:Object.keys(Cr),ends:[Yo,ot.map(e=>nn[e].ends??null)],crowns:ot.map(e=>nn[e].crownDetail??null),crownLeaves:1,leafTiles:1,...ai?{fine:La.more}:{}});function HC(){return Jp??=mc(ut,Wr(["tree shapes",xo()]),"shapes").then(e=>Wn=e).catch(()=>null),Jp}var l1=e=>Object.fromEntries(Object.entries(e).map(([n,t])=>[n,t?{geometry:ia(t),atlas:t.userData.atlas??null,...t.userData.blossomCell!=null?{blossomCell:t.userData.blossomCell}:{},...t.userData.cardCorners!=null?{cardCorners:t.userData.cardCorners}:{},...t.userData.leafEnds?{leafEnds:t.userData.leafEnds}:{},...t.userData.reach?{reach:t.userData.reach}:{}}:null]));function Rc(e){return Object.fromEntries(Object.entries(e).map(([n,t])=>{if(!t)return[n,null];let r=pc(t.geometry);return t.atlas&&(r.userData.atlas=t.atlas),t.blossomCell!=null&&(r.userData.blossomCell=t.blossomCell),t.cardCorners!=null&&(r.userData.cardCorners=t.cardCorners),t.leafEnds&&(r.userData.leafEnds=Uint32Array.from(t.leafEnds)),t.reach&&(r.userData.reach={r:t.reach.r,y:t.reach.y}),[n,r]}))}var c1=0;function F0(e,n){return Xc(yc(e,function*(){return n()}))}function*yc(e,n){let t=Wn?.find(e,xo());if(t&&++c1===2&&!Wn.changed&&(Wn=null),t)return t.map(o=>o.map(Rc));let r=yield*n();return Wn?.keep(e,xo(),r.map(o=>o.map(l1))),r}function BC(){let e=xo(),n=wn||Wn?.has("tree shapes",e)?0:ot.reduce((r,o,i)=>r+Ga(i),0)+ot.length,t=!ur||hn||Wn?.has("low tree shapes",e)?0:ot.length;return n+t}function*GC(){if(!wn){let e=yield*yc("tree shapes",H0);wn??=e}if(ur&&!hn){let e=yield*yc("low tree shapes",Z0);hn??=e}f1()}function f1(){let e=Wn;Wn=null,e?.changed&&Op(e)}function Pa(){return wn??=F0("tree shapes",O0),wn}function O0(){return Xc(H0())}function*H0(){let e=yield*d1();if(Pt)for(let n of e)for(let t of n)t?.cardsClose&&Wl(t.cardsClose);return e}var kC=()=>Pa(),u1={size:[.86,.26],nudge:.22,waist:.8,aside:[.18,.22],shoulders:3,shoulder:[.45,.2],out:.8};function B0(e,n,t=u1){let r=e.slice().sort((a,s)=>a[1]-s[1]),o=[],i=r.map(([a,s,l,c])=>{let f=n()*Math.PI*2,u=t.nudge*c*n();return[a+Math.cos(f)*u,s,l+Math.sin(f)*u,c*(t.size[0]+n()*t.size[1])]});i.forEach((a,s)=>{o.push(a);let l=i[s+1];if(!l)return;let c=n()*Math.PI*2,f=(a[3]+l[3])/2*t.waist,u=f*(t.aside[0]+n()*t.aside[1]);o.push([(a[0]+l[0])/2+Math.cos(c)*u,(a[1]+l[1])/2,(a[2]+l[2])/2+Math.sin(c)*u,f])});for(let a=0;a<t.shoulders;a++){let s=i[Math.floor(n()*Math.max(1,Math.round(i.length*.66)))],l=n()*Math.PI*2,c=s[3]*(t.shoulder[0]+n()*t.shoulder[1]);o.push([s[0]+Math.cos(l)*s[3]*t.out,s[1]+(n()-.5)*s[3],s[2]+Math.sin(l)*s[3]*t.out,c])}return o}function Wc(e,n,t,r){let o=xf(e,n);return t[o]??Ie(r+e*997+n*31)}function Xc(e){for(;;){let n=e.next();if(n.done)return n.value}}function*d1(){let e=Ie(334494),n=Ie(334495),t=Ie(334496),r=bo(),o=ot.map(()=>[]),i=(a,s,l,c,f=null)=>{let u=f??Wc(s,c,[e,n,t],334512),d=nn[a],h=Pt?Ie(790622+ot.indexOf(a)*997+c*31):null;if(zc(a)){let I=Gn[d.tex]??0,W=mo(l.trunk,d.trunk,d.tex),k=Pe?R1(l,I):null,K=l.tiers.map(([Y,,te,xe,Ue])=>[xe,te,Ue,Y]),j={trunk:k?$e([W,k]):W,crown:Ir(Mc(l.tiers,u),d.texture),cards:Pe?xc(a,s,c,Vt(go(l.tiers,u,{under:1}),K),l.tiers,{under:1},1):null};if(Pt&&To.has(s)&&!Vc(l)&&(j.cardsHeart=xc(a,s,c,Vt(go(mi(l.tiers,s),Ma(s,c),{under:1,every:1/Ea(s)}),K),l.tiers,{under:1},2)),!h)return j;let _e=mo(l.trunk,d.trunk,d.tex,!0);j.trunkNear=k?$e([_e,k]):_e;let pe=b1(),Le=To.has(s),Ge=Le?mi(l.tiers,s):l.tiers,Be=Le?pe.every/(ni.coreCardsOf[s]??ni.coreCards):pe.every;return{...j,limbs:t0(j.trunk,A1({...l,tiers:a==="scots"?[...Ge,...C0(l.tiers,P0(s,c),c).slice(2)]:Ge},h,I)),cardsClose:xc(a,s,c,Vt(go(Ge,h,{...pe,every:Be,deep:lr.deep,under:1}),K),l.tiers,{...pe,every:Be*1.3,deep:lr.deep,under:1},3)}}if(l.snag)return{trunk:mo(l.trunk,null,"furrowed",!1,!0),crown:null,cards:null,limbs:h?y1(l.trunk,h,Gn.furrowed??0):null};let g=a==="willow"?l.spheres.slice(0,l.spheres.length-l.curtain):l.spheres,x=A0(l,g),p=x.leafy,m=Pe&&x.heart.length?Vt(R0(x.heart,Ie(24081+s*997+c*31)),g):null,S=a==="leaf"&&N0.has(c)?["plane","plane"]:[d.trunk,d.tex],M=a==="birch"?Ac:d.tilt?(I,W,k,K,j=0,_e=null)=>sr(I,W,k,K,j,_e,d.tilt):sr,v=a==="birch",E=h?G0(l.trunk,p,h,Gn[S[1]]??0,v?.85:null,Ie(32284+ot.indexOf(a)*997+c*31),{plain:!v,limbs:!v}):null,w=Pt&&mr.has(s)?Ma(s,c):null,A=Pe&&d.ends?{...Yo,...d.ends}:null,_={},T=I=>A?Vt(Bp(p,Ie(13313+s*997+c*31),Math.round(I*p.length),A,_),g):null,y=(I,W)=>{let k=d.boughs?m1(l.trunk,p,Gn[S[1]]??0,W):null;return k?$e([I,k]):I},C=v?g1(l.trunk,p,S):y(mo(l.trunk,...S),!1),D=E?.geometry&&!v?y(mo(l.trunk,...S,!0),!0):null,U=(I,W)=>D1(y0(I,m),I?T(W):null,qt(a,c),A?.picture??qt(a,c)),L=l.shell&&!l.tall,O=I=>L?I:Lc(s,I);Pe&&d.drawn&&M(p,d.drawn.cards,d.drawn.size,u,d.fill||0);let G=d.drawn?Ie(7855+s*997+c*31):u;return L1({trunk:C,trunkNear:D,crown:Ir(_a(Pe?p:g,u,!0,Pe?d.crownDetail??jp:2,Pe?Sa:null,Pe?Qp:2),qt(a,c)),cards:Pe?Vt(M(p,d.cards,d.size,G,d.fill||0,x.drop),g):null,limbs:D?t0(C,E.geometry):E?.geometry??null,cardsClose:h?Vt(_1(O(p),M,ga(Math.round((d.closeCards??d.cards)*(bt?4.2:2.4)*(mr.has(s)?wa(s).cards:1))),$c(d.size*(bt?.48:.64)*(mr.has(s)?wa(s).size:1)),h,d.fill||0,E.tips,x.drop),g):null,core:(h||w)&&mr.has(s)&&!v&&gr[Fn(s)].core<1?Ir(_a(O(p),h??w,!0,Pe?d.crownDetail??jp:2,Pe?Sa:null,Pe?Qp:2),qt(a,c)):null,cardsHeart:w?Vt(L?M(p,d.cards,d.size,w,d.fill||0,x.drop):M(Lc(s,p),Math.max(3,Math.round(d.cards*Ea(s))),d.size*Cc(s),w,d.fill||0,x.drop),g):null,strands:a==="willow"?U1(l,u):null,blossom:Pe?l.gorse?vo(sr(l.spheres.map(([I,W,k,K])=>[I,W,k,K*1.08]),Dc.cards,Dc.size,u),0):l.flowering?vo(sr(Y0(l.spheres).map(([I,W,k,K])=>[I,W,k,K*1.12]),22,.65,u),0):s===it.chestnut?C1(p,Ie(13258014+c*31)):s===it.hawthorn?vo(sr(p.map(([I,W,k,K])=>[I,W,k,K*1.1]),cr.cards,cr.size,Ie(18997+c*31)),0):null:null},U,A??Yo)};for(let[a,s]of ot.entries())for(let[l,c]of r[s].entries())s==="poplar"?(i(s,a,c,l),o[a].push(i(s,a,{...c,spheres:B0(c.spheres,Ie(39937+l*31))},l,Ie(39938+l*31)))):o[a].push(i(s,a,c,l)),yield;for(let[a,s]of o.entries())s.forEach((l,c)=>[l.cards,l.cardsClose,l.cardsHeart].forEach(f=>ti(f,qt(ot[a],c)))),yield;return o}var h1=1,Ea=e=>(To.has(e)?ni.coreCardsOf[e]??ni.coreCards:wa(e).cards)*h1,Ma=(e,n)=>Ie(322087+e*997+n*31),Cc=e=>gr[Fn(e)].core<1?wa(e).size:1,e0={rings:2,sides:4},Vn={tip:3,fork:2,small:1.4,out:[.72,.9],leaves:.35},p1={most:4,below:[2.4,4.2],thick:.5,tip:.32,into:.85,least:.3};function m1(e,n,t,r=!1,o=p1){if(!n.length)return null;let i=Math.min(...n.map(([,d,,h])=>d-h*.8)),a=n.filter(([d,h,g,x])=>Math.hypot(d,g)>x*.45&&h-x<i+2.5).map(d=>({l:d,a:Math.atan2(d[2],d[0])})).sort((d,h)=>d.a-h.a);if(!a.length)return null;let s=Math.min(o.most,a.length),l=Array.from({length:s},(d,h)=>a[Math.floor(h*a.length/s)].l),[c,f]=r?Lr.branch:[5,5],u=l.map(([d,h,g,x],p)=>{let m=Math.max(i*o.least,i-o.below[0]-(o.below[1]-o.below[0])*(p*.618%1)),S=Math.min(.95,m/e.height),M=Nn(e,S),v=[d,h-x*o.into,g],E=[M[0]+(v[0]-M[0])*.35,M[1]+(v[1]-M[1])*.7,M[2]+(v[2]-M[2])*.35],w=_=>[0,1,2].map(T=>(1-_)*(1-_)*M[T]+2*_*(1-_)*E[T]+_*_*v[T]),A=Gr(e,S)*o.thick;return Tt(w,_=>A*(1-(1-o.tip)*_),c,f,null,t,{under:_=>Ca(.45+.55*_)})});return $e(u)}function t0(e,n){let t=$e([e,n]);return t.userData.trunk=(e.index?e.index.count:e.attributes.position.count)/3,t}function g1(e,n,t){let r=G0(e,n,null,Gn[t[1]]??0,.85,null,{plain:!0}).geometry,o=mo(e,...t);return r?$e([o,r]):o}function G0(e,n,t,r,o,i,{plain:a=!1,limbs:s=!0}={}){let f=[],u=[],d=o==null?null:()=>o,h=(g,x,p,m,S,M,v)=>{let[E,w,A,_]=n[x];for(let T=0;T<S;T++){let y=p+(S>1?(T/(S-1)-.5)*2*m:0)+(i()-.5)*.6,C=M[0]+i()*(M[1]-M[0]),D=_*(Vn.out[0]+i()*(Vn.out[1]-Vn.out[0])),U=Math.sqrt(1-C*C)*D,L=[E+Math.cos(y)*U,w+C*D,A+Math.sin(y)*U];f.push(Tt(_o(g,L),O=>Math.max(.008,v*(1-.7*O)),1,3,d,r)),u.push([...L,x])}};for(let[g,[x,p,m,S]]of n.entries()){let M=wf(e,[x*1,p*1,m*1]);if(!M)continue;let{at:v,end:E,r0:w}=M;if(a){f.push(Tt(v,I=>Math.max(.025,w*(1-.75*I)),e0.rings,e0.sides,d,r));continue}s&&f.push(Tt(v,I=>Math.max(.025,w*(1-.75*I)),3,5,d,r));let A=v(.65),_=t()*Math.PI*2,T=[E[0]+Math.cos(_)*S*1*.6,E[1]+S*1*(.2+t()*.4),E[2]+Math.sin(_)*S*1*.6];f.push(Tt(I=>[0,1,2].map(W=>A[W]+(T[W]-A[W])*I),I=>Math.max(.015,w*.4*(1-.7*I)),2,4,d,r));let y=v(.35),C=_+Math.PI*(.7+t()*.6),D=[E[0]+Math.cos(C)*S*1*.75,E[1]-S*1*(.15+t()*.25),E[2]+Math.sin(C)*S*1*.75],U=I=>[0,1,2].map(W=>y[W]+(D[W]-y[W])*I+(W===1?Math.sin(I*Math.PI)*S*.25:0));f.push(Tt(U,I=>Math.max(.015,w*.5*(1-.7*I)),3,4,d,r));let L=S*1<Vn.small?1:0,O=Math.max(.012,w*.22);h(E,g,i()*Math.PI*2,Math.PI*(1-1/Vn.tip),Vn.tip-L,[.35,.85],O),h((I=>[0,1,2].map(W=>A[W]+(T[W]-A[W])*I))(.55+i()*.3),g,_,.7,Vn.fork-L,[0,.5],O*.8),h(U(.55+i()*.3),g,C,.7,Vn.fork-L,[-.45,.1],O*.8)}return{geometry:f.length?$e(f):null,tips:u}}function _1(e,n,t,r,o,i,a,s=null){let l=[];return e.forEach((c,f)=>{let u=a.filter(g=>g[3]===f),d=Array.isArray(t)?t[f]:t,h=u.length?Math.max(1,Math.round(d*Vn.leaves/u.length)):0;l.push(n([c],d-h*u.length,r,o,i,s?(g,x,p,m)=>s(f,x,p,m):null)),h&&l.push(v1(c,u,h,r,o))}),$e(l)}function v1(e,n,t,r,o){let[i,a,s,l]=e,c=[];for(let[f,u,d]of n)for(let h=0;h<t;h++){let g=r*l*(.7+o()*.45),x=new J(f+(o()-.5)*g*1.4,u+(o()-.5)*g,d+(o()-.5)*g*1.4),m=x.clone().sub(new J(i,a,s)).normalize().clone().add(new J(o()-.5,o()-.5,o()-.5).multiplyScalar(.9)).normalize(),S=new It(g,g),M=new kt().setFromUnitVectors(new J(0,0,1),m);M.multiply(new kt().setFromAxisAngle(new J(0,0,1),o()*Math.PI*2)),S.applyQuaternion(M),S.translate(x.x,x.y,x.z);let v=S.attributes.position,E=S.attributes.normal;for(let w=0;w<v.count;w++){let A=new J(v.getX(w)-i,v.getY(w)-a,v.getZ(w)-s).normalize();E.setXYZ(w,A.x,A.y,A.z)}c.push(S)}return pn($e(c),c.length,o,{low:3,high:8.5})}var La={more:1.6},ai=Pt&&!!Hn(Xt("effects",{}),ut).fineleaves,ga=e=>ai?Math.max(1,Math.round(e*La.more)):e,$c=e=>ai?e/Math.sqrt(La.more):e,In={cards:{ultra:{end:18,side:12,inner:8,size:.8},high:{end:11,side:7,inner:5,size:1}},out:.5,inner:.8,under:.86,coreCards:.6,coreSize:1.15,birch:{cards:{ultra:{end:25,side:17,inner:12,size:.46},high:{end:20,side:14,inner:10,size:.62}},coreCards:.55,coreSize:1.1},poplar:{cards:{ultra:{end:14,side:9,inner:7,size:.62},high:{end:9,side:6,inner:4,size:.78}},coreCards:.6,coreSize:1.15,style:"upright"},bush:{cards:{ultra:{end:7,side:5,inner:4,size:.36},high:{end:5,side:3,inner:3,size:.46}},coreCards:.7,coreSize:1.05,style:"shell"},willow:{cards:{ultra:{end:5,side:4,inner:3,size:.62},high:{end:4,side:3,inner:2,size:.78}},coreCards:.65,coreSize:1.1,style:"curtain"},small:{cards:{ultra:{end:12,side:8,inner:6,size:.5},high:{end:8,side:5,inner:4,size:.62}},coreCards:.62,coreSize:1.12}},ni={cards:{ultra:{end:7,side:4,inner:4,size:1.15},high:{end:4,side:3,inner:3,size:1.4}},coreCards:.7,coreCardsOf:{[it.scots]:.8,[it.column]:.95}},Da=e=>e==="conifer"?ni:In[e]??In,x1=(e="broad")=>{let n=Da(e).cards[bt?"ultra":"high"];return ai?{...n,end:ga(n.end),side:ga(n.side),inner:ga(n.inner),size:$c(n.size)}:n},wa=e=>{let n=Da(Fn(e));return{cards:n.coreCards,size:n.coreSize}},da={};function Pc(e="broad"){if(da[e])return da[e];let n=ka(e),t=x1(e),r=gr[e].radius,o=e==="birch",i=e==="conifer",a=e==="snag",s=Gn[o?"birch":i?"plates":"furrowed"]??0,l=n.map(f=>{let[u,d,h]=f.branch,g=m=>[0,1,2].map(S=>(1-m)*(1-m)*u[S]+2*m*(1-m)*d[S]+m*m*h[S]),x=o?()=>.85:null,p=[Tt(g,m=>r.base+(r.tip-r.base)*m,3,o||a?3:4,x,s)];for(let[m,S]of f.twigs)p.push(Tt(_o(m,S),M=>r.twig+(r.twigTip-r.twig)*M,1,3,x,s));return $e(p)}),c=a?{}:z0(e,t,k0[e]??65372);for(let f of Object.values(c))for(let u of f)Wl(u);return da[e]={bark:l,leaves:c},da[e]}var k0={birch:728924,conifer:790364,poplar:40796,bush:745308,willow:16220,small:5922652};function z0(e,n,t){let r=new Set;for(let a of Vr)if(Fn(a)===e)for(let s=0;s<bo()[ot[a]].length;s++)r.add(qt(ot[a],s));let o=e==="birch"?"cloud":Da(e).style??"shell",i=ka(e).map((a,s)=>e==="conifer"?w1(a,n,Ie(t+s*131)):o==="curtain"?M1(a,n,Ie(t+s*131)):E1(a,nn[e]?.tilt?{...n,tilt:nn[e].tilt}:n,Ie(t+s*131),o));return Object.fromEntries([...r].map(a=>[a,i.map(s=>ti(Object.assign(s.clone(),{userData:{}}),a))]))}var Kc=(e,n,t)=>e.counts?e.counts[n]??0:n===0?e.end:n===t-1?e.inner:e.side,S1={mid:{counts:[3,2,2,1],grow:1.2,spread:[.15,.65],bush:{counts:[2,1,1,1],grow:1},willow:{counts:[2,1,1,0]},conifer:{counts:[2,1,1,1],grow:1}},far:{counts:[1,1,0,0],grow:1.25,spread:[0,.35],willow:{counts:[1,1,0,0],grow:1.2},conifer:{counts:[1,1,0,0],grow:1.1}}},ha={};function ba(e,n="mid"){let t=`${e}:${n}`;if(ha[t])return ha[t];let r=S1[n],o=r[e]??{},i=Da(e).cards.high,a=o.grow??r.grow,s={counts:o.counts??r.counts,spread:o.spread??r.spread,size:i.size*a};return ha[t]={leaves:e==="snag"?{}:z0(e,s,((k0[e]??65372)^(n==="far"?4002:1053))>>>0)},ha[t]}function E1(e,n,t,r="shell"){let o=r==="cloud",i=r==="upright",a=new J(...e.branch[0]),s=[],l=[],c=new J,f=new J,u=new J;e.clumps.forEach(([p,m,S,M],v)=>{let E=Kc(n,v,e.clumps.length);c.set(p,m,S),u.copy(c).sub(a).normalize();for(let w=0;w<E;w++){let A=(w+.5)/E,_=Math.acos(1-2*A)+(t()-.5)*.4,T=w*2.39996+t()*.7,y=new J(Math.sin(_)*Math.cos(T),Math.cos(_),Math.sin(_)*Math.sin(T)),C=n.size*(.8+t()*.5),D=new It(C,o?C*(.8+t()*.3):C),U=new kt().setFromUnitVectors(new J(0,0,1),y);U.multiply(new kt().setFromAxisAngle(new J(0,0,1),t()*Math.PI*2)),n.tilt&&U.multiply(new kt().setFromAxisAngle(new J(1,0,0),(T0(v,w,p+S*3.7+m*1.3)*2-1)*n.tilt*(1-Math.max(0,y.y)**2))),D.applyQuaternion(U);let L=y.clone().multiplyScalar(M*(n.spread?n.spread[0]+(n.spread[1]-n.spread[0])*(o?Math.sqrt(t()):t()):o?.15+.85*Math.sqrt(t()):.3+t()*.7)).add(c);o&&(L.y=m+(L.y-m)*1.8),i&&(L.y=m+(L.y-m)*1.5),D.translate(L.x,L.y,L.z);let O=D.attributes.position,G=D.attributes.normal;for(let I=0;I<O.count;I++)o?f.set(O.getX(I)-p,(O.getY(I)-m)*.5+.45*M,O.getZ(I)-S).normalize().lerp(u,In.out*.6).normalize():f.set(O.getX(I)-p,O.getY(I)-m,O.getZ(I)-S).normalize().lerp(u,In.out).normalize(),G.setXYZ(I,f.x,f.y,f.z);s.push(D),l.push(v)}});let d=pn($e(s),s.length,t,{low:3,high:8.5}),h=d.attributes.position,g=d.attributes.color,x=h.count/s.length;for(let p=0;p<h.count;p++){let[m,S,M]=e.clumps[l[Math.floor(p/x)]];c.set(m,S,M),u.copy(c).sub(a).normalize(),f.set(h.getX(p)-m,h.getY(p)-S,h.getZ(p)-M).normalize();let v=(In.inner+(1-In.inner)*(.5+.5*f.dot(u)))*(In.under+(1-In.under)*(.5+.5*f.y));g.setXYZ(p,g.getX(p)*v,g.getY(p)*v,g.getZ(p)*v)}return d}function M1(e,n,t){let r=new J(...e.branch[0]),o=[];return e.clumps.forEach(([i,a,s,l],c)=>{let f=Kc(n,c,e.clumps.length),u=Math.atan2(s-r.z,i-r.x);for(let d=0;d<f;d++){let h=u+(d-(f-1)/2)*.45+(t()-.5)*.3,g=i+Math.cos(h)*l*(.3+t()*.5),x=s+Math.sin(h)*l*(.3+t()*.5),p=n.size*(.85+t()*.3),m=p*1.15,S=2+Math.floor(t()*2),M=a+l*(.4+t()*.4);for(let v=0;v<S;v++){let E=new It(p*(1-v*.12),m);E.translate(0,M-m/2,0),E.rotateY(-h+Math.PI/2);let w=l*.12*v;E.translate(g+Math.cos(h)*w,0,x+Math.sin(h)*w);let A=E.attributes.normal;for(let _=0;_<A.count;_++){let T=new J(Math.cos(h),.25,Math.sin(h)).normalize();A.setXYZ(_,T.x,T.y,T.z)}o.push(E),M-=m*.82}}}),pn($e(o),o.length,t,{low:.4,high:7})}function w1(e,n,t){let r=new J(...e.branch[0]),o=[],i=new J,a=new J;e.clumps.forEach(([u,d,h,g],x)=>{let p=Kc(n,x,e.clumps.length);i.set(u-r.x,0,h-r.z).normalize();let m=Math.atan2(i.z,i.x);for(let S=0;S<p;S++){let M=n.size*(.8+t()*.4),v=new It(M,M*.8);v.rotateX(-Math.PI/2+.45+t()*.25),v.translate(0,0,M*.2),v.rotateY(-(m+(t()-.5)*1.1)+Math.PI/2);let E=t()*Math.PI*2,w=g*(n.spread?n.spread[0]+(n.spread[1]-n.spread[0])*Math.sqrt(t()):Math.sqrt(t()));v.translate(u+Math.cos(E)*w,d+(t()-.6)*g*.5,h+Math.sin(E)*w);let A=v.attributes.position,_=v.attributes.normal;for(let T=0;T<A.count;T++)a.set(A.getX(T)-r.x,0,A.getZ(T)-r.z).normalize(),a.y=.6,a.normalize(),_.setXYZ(T,a.x,a.y,a.z);o.push(v)}});let s=pn($e(o),o.length,t,{low:1,high:10}),l=s.attributes.position,c=s.attributes.color,f=Math.max(.001,...e.clumps.map(([u,,d])=>Math.hypot(u-r.x,d-r.z)));for(let u=0;u<l.count;u++){let d=Math.min(1,Math.hypot(l.getX(u)-r.x,l.getZ(u)-r.z)/f),h=In.inner+(1-In.inner)*d;c.setXYZ(u,c.getX(u)*h,c.getY(u)*h,c.getZ(u)*h)}return s}function Lc(e,n){return mr.has(e)?n.map(([t,r,o,i])=>[t,r,o,i*gr[Fn(e)].core]):n}var Sc=new Map;function V0(e,n,t,r,o){let i=Fn(e.kind),a=gr[i],s=bo()[n][e.shape],l={close:[],near:[],far:[]};if(i==="snag"){let S=Pc(i).bark;for(let M of Af(s,e.seed))l.near.push({role:"trunk",geometry:S[M.kit],matrix:e.matrix.clone().multiply(new Jt().fromArray(M.matrix)),color:t.color,key:t.key});return l}let c=s.tiers?s.tiers.map(([S,,M,v,E])=>[v,M,E,S]):Mf(s),f=`${e.kind}:${e.shape}`;Sc.has(f)||Sc.set(f,W0(c));let u=Sc.get(f),d=qt(n,e.shape),h=o?Pc(i):null,g=ba(i,"mid").leaves[d],x=ba(i,"far").leaves[d],p=new Jt,m=i==="conifer"?Tf({trunk:s.trunk,tiers:s.tiers,plates:Vc(s)},e.seed,{kind:e.kind,toward:e.open}):bf({trunk:s.trunk,dome:c},e.seed,{kind:e.kind,toward:e.open});for(let S of m){let M=e.matrix.clone().multiply(p.fromArray(S.matrix)),[v,E,w]=S.clumps[0],A=X0(u,v,E,w),[_,T,y]=u.tints?$0(u,v,E,w):[1,1,1],C=1+S.shade*a.shade.light,D=S.shade*a.shade.warm,U=r.color.clone();U.setRGB(U.r*A*_*C*(1+D),U.g*A*T*C,U.b*A*1.03*y*C*(1-D)),h&&(l.close.push({role:"limbs",geometry:h.bark[S.kit],matrix:M,color:t.color,key:t.key}),l.close.push({role:"cardsClose",geometry:h.leaves[d][S.kit],matrix:M,color:U,key:r.key})),l.near.push({role:"cards",geometry:g[S.kit],matrix:M,color:U,key:r.key}),l.far.push({role:"far",geometry:x[S.kit],matrix:M,color:U,key:r.key})}return l}var lr={arms:[5,9],reach:[.72,.88],cards:{ultra:{every:1/3,grow:.6},high:{every:1/2,grow:.72}},deep:[.3,.78]},b1=()=>{let e=lr.cards[bt?"ultra":"high"];return ai?{...e,every:e.every/La.more,grow:$c(e.grow)}:e};function T1(e){let n=[0];for(let r=1;r<e.length;r++)n.push(n[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1],e[r][2]-e[r-1][2]));let t=n.at(-1)||1;return r=>{let o=Math.min(1,Math.max(0,r))*t,i=1;for(;i<e.length-1&&n[i]<o;)i++;let a=(o-n[i-1])/(n[i]-n[i-1]||1);return[0,1,2].map(s=>e[i-1][s]+(e[i][s]-e[i-1][s])*a)}}var _o=(e,n)=>t=>[0,1,2].map(r=>e[r]+(n[r]-e[r])*t);function A1(e,n,t){let{trunk:r,tiers:o}=e,i=[],a=Nn(r,1);for(let[s,l,c,f,u]of o){let d=c-l*.3,h=!e.plates&&d<=a[1]?Nn(r,Math.max(0,d/r.height)):[f,d,u],g=Math.round(Math.min(lr.arms[1],Math.max(lr.arms[0],s*2.4))),x=n()*Math.PI*2,p=Math.min(.09,.03+s*.018);for(let m=0;m<g;m++){let S=x+m/g*Math.PI*2+(n()-.5)*.5,M=s*(lr.reach[0]+n()*(lr.reach[1]-lr.reach[0])),v=[f+Math.cos(S)*M,d-l*(.1+n()*.1),u+Math.sin(S)*M],E=[h[0]+(v[0]-h[0])*.45,Math.max(h[1],v[1])+l*.08,h[2]+(v[2]-h[2])*.45],w=A=>[0,1,2].map(_=>(1-A)*(1-A)*h[_]+2*A*(1-A)*E[_]+A*A*v[_]);if(i.push(Tt(w,A=>Math.max(.012,p*(1-.8*A)),2,3,null,t)),n()<.7){let A=w(.5),_=S+(n()<.5?-1:1)*(.5+n()*.4),T=M*.35;i.push(Tt(_o(A,[A[0]+Math.cos(_)*T,A[1]-l*.06,A[2]+Math.sin(_)*T]),y=>Math.max(.01,p*.45*(1-.7*y)),1,3,null,t))}}}return $e(i)}function R1(e,n){let{trunk:t,tiers:r}=e;if(e.plates)return null;let o=Nn(t,1),i=r.reduce((c,f)=>f[2]+f[1]*.5>c[2]+c[1]*.5?f:c),a=[o,...[...r].sort((c,f)=>c[2]-f[2]).filter(c=>c[2]>o[1]+.3).map(([,,c,f,u])=>[f,c,u])],s=i[2]+i[1]*.2;if(s>a.at(-1)[1]+.3&&a.push([i[3],s,i[4]]),a.length<2)return null;let l=Gr(t,1);return Tt(T1(a),c=>Math.max(.02,l*(1-.85*c)),Math.max(2,(a.length-1)*2),6,null,n)}function y1(e,n,t){let r=[];for(let s of e.branches){let l=n()<.6?2:1;for(let c=0;c<l;c++){let f=.55+n()*.3,u=kr(e,s,f),d=s.b+(n()-.5)*1.6,h=s.len*(.18+n()*.12),g=[u[0]+Math.cos(d)*h*.6,u[1]+h*(.6+n()*.35),u[2]+Math.sin(d)*h*.6],x=zr(s,f)*.55;r.push(Tt(_o(u,g),p=>Math.max(.012,x*(1-.75*p)),2,4,null,t))}}let o=3+Math.floor(n()*3);for(let s=0;s<o;s++){let l=.15+n()*.6,c=Nn(e,l),f=n()*Math.PI*2,u=Gr(e,l),d=u+.15+n()*.3;r.push(Tt(_o(c,[c[0]+Math.cos(f)*d,c[1]+d*(.2+n()*.4),c[2]+Math.sin(f)*d]),h=>u*.35*(1-.5*h),2,5,null,t))}let i=Nn(e,1),a=3+Math.floor(n()*3);for(let s=0;s<a;s++){let l=s/a*Math.PI*2+n()*.6,c=[i[0]+Math.cos(l)*e.r1*.6,i[1]-.15,i[2]+Math.sin(l)*e.r1*.6],f=.2+n()*.3;r.push(Tt(_o(c,[c[0]+Math.cos(l)*.06,c[1]+f,c[2]+Math.sin(l)*.06]),u=>Math.max(.006,e.r1*.35*(1-u)),2,3,null,t))}return $e(r)}var Ur={heart:.62,under:.72,round:.5,patch:.09};function W0(e){let n=0,t=0,r=0;for(let[l,c,f]of e)n+=l/e.length,t+=c/e.length,r+=f/e.length;let o=0,i=1/0,a=-1/0;for(let[l,c,f,u]of e)o=Math.max(o,Math.hypot(l-n,c-t,f-r)+u),i=Math.min(i,c-u),a=Math.max(a,c+u);let s=Ur.patch&&e.length>1?e.map(([l,c,f])=>{let d=(Math.abs(Math.sin(l*12.9898+c*78.233+f*37.719)*43758.5453)%1*2-1)*Ur.patch;return[1+d*1.2,1+d*.5,1-d*1.4]}):null;return{cx:n,cy:t,cz:r,reach:o,lo:i,hi:a,tints:s,dome:e}}function X0(e,n,t,r){let o=Math.min(1,Math.hypot(n-e.cx,t-e.cy,r-e.cz)/(e.reach||1)),i=Math.min(1,Math.max(0,(t-e.lo)/(e.hi-e.lo||1)));return(Ur.heart+(1-Ur.heart)*o**1.5)*(Ur.under+(1.08-Ur.under)*i)}function $0(e,n,t,r){let o=0,i=1/0;for(let a=0;a<e.dome.length;a++){let s=e.dome[a],l=s[3]||1,c=n-s[0],f=t-s[1],u=r-s[2],d=(c*c+f*f+u*u)/(l*l);d<i&&(i=d,o=a)}return e.tints[o]}function Vt(e,n){if(!e||!n.length)return e;let t=W0(n),r=e.attributes.position,o=e.attributes.color;for(let a=0;a<r.count;a++){let s=X0(t,r.getX(a),r.getY(a),r.getZ(a));o.setXYZ(a,Math.min(1,o.getX(a)*s),Math.min(1,o.getY(a)*s),Math.min(1,o.getZ(a)*s*1.03))}if(t.tints)for(let a=0;a<r.count;a++){let[s,l,c]=$0(t,r.getX(a),r.getY(a),r.getZ(a));o.setXYZ(a,Math.min(1,o.getX(a)*s),Math.min(1,o.getY(a)*l),Math.min(1,o.getZ(a)*c))}let i=e.attributes.normal;if(i){let a=new J,s=new J;for(let l=0;l<r.count;l++)s.set(r.getX(l)-t.cx,r.getY(l)-t.cy,r.getZ(l)-t.cz).normalize(),a.set(i.getX(l),i.getY(l),i.getZ(l)).lerp(s,Ur.round).normalize(),i.setXYZ(l,a.x,a.y,a.z)}return e}function vo(e,n,t=128*Mn){if(!e||e.userData.blossomCell!=null)return e;let r=e.attributes.uv,o=.5/t;for(let i=0;i<r.count;i++)r.setX(i,(n+o+r.getX(i)*(1-2*o))/Bc);return r.needsUpdate=!0,e.userData.blossomCell=n,e}var Ia={most:80,apart:.6,from:.05,out:1.04,height:.66,width:.36,sunk:.24,lean:.3,share:.8,pink:.14,depth:.25};function C1(e,n){let t=Ia,r=[];for(let[h,g,x,p]of e){let m=Math.max(10,Math.round(p*p*9));for(let S=0;S<m;S++){let M=t.from+(1-t.from)*((S+n())/m),v=S*2.39996+n()*.8,E=Math.sqrt(Math.max(0,1-M*M)),w=[E*Math.cos(v),M,E*Math.sin(v)],A=[h+w[0]*p*t.out,g+w[1]*p*t.out,x+w[2]*p*t.out];e.some(([_,T,y,C])=>(_!==h||T!==g||y!==x)&&Math.hypot(A[0]-_,A[1]-T,A[2]-y)<C*.98)||r.push({at:A,dir:w,pick:n()})}}r.sort((h,g)=>h.pick-g.pick);let o=[],i=Math.round(t.most*Math.min(4,Math.max(1,e.length/19)));for(let h of r){if(o.length>=i)break;o.every(g=>Math.hypot(g.at[0]-h.at[0],g.at[1]-h.at[1],g.at[2]-h.at[2])>=t.apart)&&o.push(h)}if(!o.length)return null;let a=new J(0,1,0),s=[];for(let{at:h,dir:g}of o){let x=.8+n()*.4,p=new J(g[0],0,g[2]),m=p.lengthSq()>1e-6,S=m?Math.atan2(g[0],g[2])+(n()-.5)*.9:n()*Math.PI*2,M=m?new J().crossVectors(a,p.normalize()):new J(1,0,0),v=new kt().setFromAxisAngle(M.normalize(),t.lean*(1-g[1])+(n()-.5)*.25),E=new It(t.width*x,t.height*x);E.translate(0,t.height*x*.5-t.sunk,0),E.rotateY(S),E.applyQuaternion(v),E.translate(h[0],h[1],h[2]),E.setAttribute("color",new Fe(new Float32Array(E.attributes.position.count*3).fill(1),3)),s.push(E)}let l=$e(s),c=l.attributes.normal,f=l.attributes.position,u=new J;for(let h=0;h<f.count;h++){let[g,x,p]=P1(e,f.getX(h),f.getY(h),f.getZ(h));u.set(f.getX(h)-g,f.getY(h)-x,f.getZ(h)-p).normalize(),c.setXYZ(h,u.x,u.y,u.z)}Vt(l,e);let d=l.attributes.color;for(let h=0;h<d.count;h++)d.setXYZ(h,Math.pow(d.getX(h),t.depth),Math.pow(d.getY(h),t.depth),Math.pow(d.getZ(h),t.depth));return vo(l,1)}var P1=(e,n,t,r)=>e.reduce((o,i)=>Math.hypot(n-i[0],t-i[1],r-i[2])-i[3]<Math.hypot(n-o[0],t-o[1],r-o[2])-o[3]?i:o,e[0]);function L1(e,n,t){return e.cards&&(e.cards=n(e.cards,t.near)),e.cardsHeart&&(e.cardsHeart=n(e.cardsHeart,t.near)),e.cardsClose&&(e.cardsClose=n(e.cardsClose,t.close)),e}function D1(e,n,t,r){if(!e||!n)return e;ti(e,t),ti(n,r),xa(e),HM(xa(n),r);let o=$e([e,n]);return o.userData.atlas=t,o.userData.cardCorners=e.attributes.position.count,o}var cr={cards:5,size:.36,may:.9,pink:.12,haws:.55,autumn:.85,dull:.5};function I1(e,n,t){if(e===it.chestnut){let r=Ie(n^13258014);return{color:K0(r),on:(t==="summer"||t==="spring")&&r()<Ia.share}}if(e===it.hawthorn){let r=Ie(n^18997),o=new ye;return t==="spring"?(r()<cr.pink?o.setHSL(.94+r()*.03,.5,.82):o.setHSL(.14,.2+r()*.15,.93),{color:o,on:r()<cr.may}):(o.setHSL((.985+r()*.03)%1,.62+r()*.12,(.36+r()*.07)*cr.dull),{color:o,on:r()<(t==="autumn"?cr.autumn:cr.haws)})}return null}function K0(e,n=new ye){return e()<Ia.pink?n.setHSL(.96+e()*.02,.45+e()*.1,.84+e()*.04):n.setHSL(.13+e()*.03,.15+e()*.15,.95+e()*.03)}function Y0(e){let n=e.reduce((t,r)=>t+r[1],0)/e.length;return e.filter(t=>t[1]>=n-.05)}function U1(e,n){let t=[],r=e.spheres.slice(0,e.spheres.length-e.curtain);for(let[o,i,a,s]of r){let l=Math.atan2(a,o),c=7;for(let f=0;f<c;f++){let u=l+(f-(c-1)/2)*.24+(n()-.5)*.2,d=o+Math.cos(u)*s*(.5+n()*.28),h=a+Math.sin(u)*s*(.5+n()*.28),g=i+s*(.2+n()*.35),x=g-(.4+n()*.45),p=n()<.4?x*(.28+n()*.3):x,m=g-p;if(p<1.2)continue;let S=.95+n()*.5,M=new It(S,p,1,5),v=M.attributes.position,E=s*(.18+n()*.3);for(let T=0;T<v.count;T++){let y=v.getY(T)/p+.5;v.setX(T,v.getX(T)*(.82+.35*y)),v.setZ(T,Math.sin((1-y)*Math.PI*.55)*E)}M.translate(0,(g+m)/2,0),M.rotateY(-u+Math.PI/2),M.translate(d,0,h);let w=M.attributes.uv,A=Math.max(2,p/.9);for(let T=0;T<w.count;T++)w.setY(T,w.getY(T)*A);let _=M.attributes.normal;for(let T=0;T<v.count;T++){let y=new J(v.getX(T),.25,v.getZ(T)).normalize();_.setXYZ(T,y.x,y.y,y.z)}t.push(M)}}return t.length?pn($e(t),t.length,n,{low:.4,high:7}):null}var Yt={cardShare:.25,cardGrow:1.9,birchGrow:1.8,pineEvery:3,pineGrow:1.5,sides:6,rings:3};function n0(e,n,t,r=it[e],o=0){let i=nn[e],a=Gn[i.tex??"furrowed"]??0,s=e==="birch"||e==="beech"?D0:Ca,l=(O,G,I,W=1.05,k=s)=>Tt(K=>Nn(O,K),K=>Gr(O,K)*W,G,I,null,a,{under:k});if(n.snag){let O=n.trunk.branches.map(G=>Tt(I=>kr(n.trunk,G,I),I=>zr(G,I)*1.2,1,4,null,a));return{trunk:$e([l(n.trunk,Yt.rings,Yt.sides,1.1,null),...O]),crown:null,cards:null}}let c=!!n.big,[f,u]=c?[2,3]:[Yt.rings,Yt.sides],d=n.trunk.branches.filter(O=>O.stem).map(O=>Tt(G=>kr(n.trunk,O,G),G=>zr(O,G)*1.05,f,u,null,a,{under:s})),h=d.length?$e([l(n.trunk,f,u),...d]):l(n.trunk,f,u);if(zc(e)){let O=n.tiers.map(([I,,W,k,K])=>[k,W,K,I]),G={trunk:h,crown:Ir(Mc(n.tiers,t,Yt.sides,!0),i.texture),cards:Pe?Vt(go(n.tiers,t,{every:Yt.pineEvery,grow:Yt.pineGrow}),O):null};if(Pt&&To.has(r)&&!Vc(n)){let I=Ma(r,o),W=mi(n.tiers,r);G.crownHeart=Ir(Mc(W,I,Yt.sides,!0),i.texture),G.cardsHeart=Vt(go(W,I,{every:Yt.pineEvery/Ea(r),grow:Yt.pineGrow}),O)}return G}let g=i.drawn??i,x=c?Math.round((g.cards??12)*r0.cardShare):Math.max(3,Math.round((g.cards??12)*Yt.cardShare*(n.fewer??1))),p=c?r0.cardGrow:Yt.cardGrow,m=e==="willow"?n.curtain??0:0,S=n.spheres.slice(0,n.spheres.length-m),M=n.spheres.slice(n.spheres.length-m),v=A0(n,S),E=v.leafy,w=Pe&&v.heart.length?Vt(R0(v.heart,Ie(24082+r*997+o*31)),S):null,A=(O,G,I=t)=>sr(O,G,g.size*p*(I===t?1:Cc(r)),I,i.fill||0,O===E?v.drop:null,i.tilt??0),_=Pe?y0(Vt(e==="birch"?Ac(n.spheres,x+1,g.size*Yt.birchGrow,t):M.length?$e([A(E,x),A(M,Math.max(2,x>>1))]):A(E,x),S),w):null,T=e==="birch"&&Pe?null:Ir(_a(Pe?[...E,...M]:n.spheres,t,!0,Pe?0:1,Pe?Sa:null),qt(e,o));if(!Pt||!mr.has(r)||c)return{trunk:h,crown:T,cards:_};if(n.shell&&!n.tall)return{trunk:h,crown:T,cards:_,cardsHeart:_,crownHeart:T};let y=Ma(r,o),C=Lc(r,E),D=Math.max(2,Math.round(x*Ea(r))),U=Vt(e==="birch"?Ac(C,D+1,g.size*Yt.birchGrow*Cc(r),y):M.length?$e([A(C,D,y),A(M,Math.max(2,x>>1),y)]):A(C,D,y),E),L=e==="birch"||gr[Fn(r)].core>=1?null:Ir(_a([...C,...M],y,!0,0,Sa),qt(e,o));return{trunk:h,crown:T,cards:_,cardsHeart:U,crownHeart:L}}var r0={cardShare:.45,cardGrow:1.45},hn=null;function Yc(){return hn??=F0("low tree shapes",q0),hn}function q0(){return Xc(Z0())}function*Z0(){let e=Ie(4004),n=Ie(4005),t=Ie(4006),r=bo(),o=[];for(let[i,a]of ot.entries())o.push(r[a].map((s,l)=>{let c=n0(a,s,Wc(i,l,[e,n,t],64176),i,l);if(a!=="poplar")return c;let f=B0(s.spheres,Ie(39937+l*31));return n0(a,{...s,spheres:f,fewer:s.spheres.length/f.length},Ie(39939+l*31),i,l)})),yield;return o.forEach((i,a)=>i.forEach((s,l)=>[s.cards,s.cardsHeart].forEach(c=>ti(c,qt(ot[a],l))))),Pe&&r.bush.forEach((i,a)=>{i.big&&i.gorse?o[it.bush][a].blossom=vo(sr(i.spheres.map(([s,l,c,f])=>[s,l,c,f*1.08]),pa.cards,pa.size*Dc.size/.65,Ie(45327+a*31)),0):i.big&&i.flowering&&(o[it.bush][a].blossom=vo(sr(Y0(i.spheres).map(([s,l,c,f])=>[s,l,c,f*1.12]),pa.cards,pa.size,Ie(45327+a*31)),0))}),o}var pa={cards:8,size:1.1},Dc={cards:34,size:.3};function o0(e,n,t){let r=[["far",n.trunk,e.matrix,new ye(mt[nn[t].bark]),"bark"]];if(n.cards){n.crown&&r.push(["far",n.crown,e.matrix,e.color.clone().multiplyScalar(Gc(t)),"crown"]);let o=qt(t,e.shape);r.push(["far",n.cards,e.matrix,ii(e.color,o),So(o)])}else n.crown&&r.push(["far",n.crown,e.matrix,e.color,"crown"]);return n.blossom&&e.flowers!==!1&&r.push(["far",n.blossom,e.matrix,e.blossom,"blossom"]),r}var ur=!0;function zC(e){ur=!!e}function VC(){return ur}var[dr,Ic,i0,a0]=[Wi,Tl,Xd,$d].map(e=>Ut?Wd(e):e),hr=dr[ut];xn(2,"3D trees to 220 m",e=>hr=e?dr.medium:dr.high,{of:"high"});var Ta=()=>!Ut&&!!Yd[ut]&&hr===dr[ut];function WC(){return Ta()}var qc=new Set;function XC(e){return e&&(qc.add(e),e.visible=!td(),e)}xn(1.5,"no neighbour trees",e=>{nd(e);for(let n of qc)n.visible=!e},{of:"high"});var j0=!1,Ua=!1,Zc=()=>!Pt||j0?0:bt&&!Ua?Ic.ultra:Ic.high,N1=()=>Zc()?bt&&!Ua?i0.ultra:i0.high:0,F1=()=>bt&&!Ua?a0.ultra:a0.high,O1=()=>!Ut&&bt&&!!Kd.ultra&&Zc()===Ic.ultra;xn(2,"close-up trees to 45 m",e=>Ua=e,{of:"ultra"});xn(.75,"no close-up trees",e=>j0=e,{of:"high"});xn(2,"simpler far trees",e=>{hr=e?dr.standard:dr.medium});xn(2.6,"3D trees only near the shot",e=>{hr=e?dr.least:dr.standard});var Na=.2;function s0(e,n="cards"){let t=So(e)==="leaves"?[Ke.cols,Ke.rows]:[1,1];return g0({map:bc(e),vertexColors:!0,alphaToCoverage:!0,alphaTest:Na},n,t)}function $C(e,n={}){return Mo(H1(e,n))}function*H1(e,{groundY:n=()=>0,seed:t=11,shadows:r=!0,forms:o=null,farOnly:i=!1,front:a=null,own:s=null,facing:l=null}={}){let c=new Xs,f=Pe,u=i?null:Pa(),d=i?Yc():null,h=new kt,g=new kt,x=new J(0,1,0),p=new J,m=[],S=Ap(e),M=(w,A)=>{let _=o?.[A]??Rf(w),[T,y]=w,C=Number.isInteger(_.shape)?_.shape%((i?d:u)[_.kind]?.length??mf):0;h.setFromAxisAngle(x,_.yaw??0),g.setFromAxisAngle(p.set(Math.cos(_.leanA??0),0,Math.sin(_.leanA??0)),_.lean??0);let D=new Jt().compose(new J(T,n(T,y)-.2,y),g.clone().multiply(h),new J(_.w*(_.sx??1),_.h,_.w*(_.sz??1))),U=I0(_.thick??1),L=_.seed??za([T,y]),O=hi(_.kind,_.shape),G=O&&Sf(_.kind,_.shape),I=Dr(G?"gorse":O?"scrub":ot[_.kind]??"leaf",Ie(L^29095)),W=Ie(L^2317)();if((_.kind===it.leaf||_.kind===it.oak)&&W<$M.share&&(I=Dr("accent",Ie(L^11325015))),Ln&&KM.has(_.kind)){let fe=Ie(L^24229),ke=fe();ke<Ln.turn?I=Dr("autumn",fe):ke<Ln.turn+Ln.brown?I=Dr("dead",fe):Jl(I,"leaves")}let k=I.clone().offsetHSL(s1*(U-Zp),f?0:.1,a1*(Zp-U)),K=Rp(Tp(T,y),S[A]);k.offsetHSL(K.hue,K.sat,K.light);let j=I1(_.kind,L,Ln?.name??"summer"),_e=j?j.color:Dr("bush",Ie(L^11601232),new ye,G?YM:O?qM:L0),pe=!j||j.on,Le=i?null:u[_.kind]?.[C],Ge=Le?[Le.crown,Le.cards,Le.cardsHeart,Pe?Le.strands:null,_.kind===it.chestnut||_.kind===it.hawthorn?null:Le.blossom,Le.crown?null:Le.trunk]:[],Be=Le?Ge.map(fe=>kc(fe)):[{r:.65,y:.9}],Y=!!Le&&!(Pt&&Vr.has(_.kind)),te={r:Math.max(0,...Be.map(fe=>fe.r)),y:Math.max(0,...Be.map(fe=>fe.y)),...Y?{hull:Ge.flatMap(fe=>fe?[...U0(fe)]:[])}:{}},xe=yf(_,te),Ue=n(T,y)-.2;return m.push({x:T,z:y,kind:ot[_.kind],width:_.w??1,seed:L}),{kind:_.kind,shape:C,matrix:D,color:k,thick:U,blossom:_e,flowers:pe,seed:L,open:_.open??null,crown:{x:T,z:y,r:xe.r,top:Ue+xe.top},height:xe.top}},v=[];for(let[w,A]of e.entries())Et()&&(yield"the trees placed"),v.push(M(A,w));if(!i&&Pt&&Pn.on[ut]&&ur){let w=Zd(Float32Array.from(v.flatMap(A=>[A.crown.x,A.crown.z,A.height,A.crown.r])),{facing:l});v.forEach((A,_)=>A.buried=w[_]===1)}c.userData.crowns=v.map(w=>w.crown),c.userData.bushes=v.filter(w=>w.kind===it.bush).map(w=>w.crown),c.userData.kinds={};for(let w of v)c.userData.kinds[ot[w.kind]]=(c.userData.kinds[ot[w.kind]]??0)+1;let E={leafMat:o1(new yn({color:f?10135696:14476752,vertexColors:!0,...f?{side:Zt}:{}}),f),cardMats:{leaves:s0("leaf"),willow:s0("willow","strands"),blossom:g0({map:b0(),vertexColors:!0,alphaToCoverage:!0,alphaTest:Na})}};for(let w of Object.values(E.cardMats))w.userData.seeThrough="leaves";return f&&(E.leafMat.userData.seeThrough="leaves"),i||ur?yield*B1(c,v,u,E,r&&!i,i,a,s):Z1(c,v,u,E,r),Pe&&!i&&(c.userData.feet=yield*Lp(m,n)),c}function Q0(e,n,t){let r=[["trunk",n.trunk,e.matrix,new ye(mt[nn[t].bark]),"bark"]];if(n.cards){t!=="birch"&&!zc(t)&&r.push(["crown",n.crown,e.matrix,e.color.clone().multiplyScalar(Gc(t)),"crown"]);let o=qt(t,e.shape);r.push(["cards",n.cards,e.matrix,ii(e.color,o),So(o)]),Pe&&n.strands&&r.push(["strands",n.strands,e.matrix,e.color.clone().lerp(new ye(1,1,.9),.4),"willow"]),n.blossom&&e.flowers!==!1&&r.push(["blossom",n.blossom,e.matrix,e.blossom,"blossom"])}else n.crown&&r.push(["crown",n.crown,e.matrix,e.color,"crown"]);return r}function*B1(e,n,t,r,o,i=!1,a=null,s=null){let l=Yc(),c=new Map,f=[];for(let h of n)Et()&&(yield"the trees' parts"),f.push(am(h,t,l,i));let u=[...new Set(n.map(h=>h.kind))],d=h=>h==="bark"?K1():h==="crown"?r.leafMat:r.cardMats[h];for(let h of f)for(let g of i?h.far:Qc(h)){let x=c.get(g.key);x||c.set(g.key,x={key:g.key,material:d(g.key),geometries:new Map,parts:[]}),x.geometries.has(g.geometry)||x.geometries.set(g.geometry,-1),x.parts.push(g)}for(let h of c.values()){let g=z1(u).get(h.key),x=!!g&&[...h.geometries.keys()].every(S=>g.ids.has(S)),p=x?new ya(h.parts.length,g,h.material):J0(h);if(x)for(let S of h.geometries.keys())h.geometries.set(S,g.ids.get(S));p.userData.role=(h.parts.find(S=>S.role!=="far")??h.parts[0]).role;let m=[];for(let S of h.parts){Et()&&(yield"the trees laid in their batches");let M=p.addInstance(h.geometries.get(S.geometry));p.setMatrixAt(M,S.matrix),p.setColorAt(M,S.color),p.setVisibleAt(M,i||Al(S.role,{boughs:!1},S)),S.mesh=p,S.id=M;let v=S.geometry.userData.leafEnds;v&&jc(h.key)&&m.push({id:M,x:S.matrix.elements[12],y:S.matrix.elements[13],z:S.matrix.elements[14],ends:v})}Bh(p,m),p.sortObjects=h.key==="crown"&&!Pe||bt&&["trunk","crown","cards"].includes(p.userData.role),p.castShadow=o&&h.key!=="blossom",h.key==="leaves"&&(p.customDepthMaterial=BM()),h.key==="blossom"&&(p.userData.blossom=!0),h.key==="bark"&&(p.userData.trunk=!0),e.add(p)}i||(e.userData.detail=new Fc(e,n,f,a,s))}var jc=e=>Pt&&e!=null&&e!=="bark"&&e!=="crown"&&e!=="willow"&&e!=="blossom";function J0(e){let n=0,t=0;if(jc(e.key))for(let o of e.geometries.keys())Xl(o);if(e.key==="leaves")for(let o of e.geometries.keys())xa(o);for(let o of e.geometries.keys())n+=o.attributes.position.count,t+=o.index?o.index.count:0;let r=new Li(e.parts.length,n,Math.max(1,t),e.material);for(let o of e.geometries.keys())e.geometries.set(o,r.addGeometry(o));return r}var Un=null,ri=new Set,l0=new Set,em=new Set,tm=!1,Xn=new Set,nm=ot.map((e,n)=>n);function*KC(e){tm=!0;for(let t of e)em.add(t);if(!Un||!ur)return!1;let n=yield*Uc(e);return oi.clear(),Ra(),n}var oi=new Map,rm={stored:0,made:0};async function YC(e){let n=e.filter(o=>Xn.has(o)&&!oi.has(o));if(!n.length)return 0;let t=await mc(ut,Wr(["tree shapes",xo()]),"shapes").catch(()=>null);if(!t)return 0;let r=xo();return G1(t.kept.get(t.partKey("tree shapes",r)),t.kept.get(t.partKey("low tree shapes",r)),n)}function G1(e,n,t){if(!Array.isArray(e))return 0;let r=i=>Array.isArray(i)?i.map(a=>Object.fromEntries(Object.entries(a).map(([s,l])=>[s,l?{...l,geometry:k1(l.geometry)}:null]))):null,o=0;for(let i of t)!Xn.has(i)||!Array.isArray(e[i])||(oi.set(i,{near:r(e[i]),low:r(n?.[i])}),o++);return o}var k1=e=>({...e,attributes:e.attributes.map(([n,t,...r])=>[n,t.slice(),...r]),index:e.index?e.index.slice():null});function qC(){let e=0;for(let{store:n}of Un?.values()??[]){let t=n.geometry;for(let r of Object.values(t.attributes))e+=r.array.byteLength;t.index&&(e+=t.index.array.byteLength)}return e}function z1(e=nm){return Un?e.some(n=>!ri.has(n))&&(Mo(Uc(e)),Ra()):(Un=new Map,Mo(Uc([...em,...e])),Ra()),Un}function*Uc(e){let n=[...new Set(e)].filter(r=>ot[r]!=null&&!ri.has(r));if(!n.length)return!1;om(n);let t=Pt?[...new Set(n.filter(r=>Vr.has(r)).map(Fn))].filter(r=>!l0.has(r)):[];yield"the kinds' shapes";for(let[r,o]of V1(n,t)){Et()&&(yield"a batch of the kinds' shapes");let i=Un.get(r),a=[...o].filter(s=>!i?.ids.has(s));if(a.length)try{if(i)W1(i,a,r);else{let s={key:r,geometries:new Map(a.map(l=>[l,-1])),parts:[null]};Un.set(r,{store:J0(s),ids:s.geometries})}}catch(s){console.warn(`Trees: the ${r} shapes kept in each batch (${s.message})`)}}for(let r of n)ri.add(r);for(let r of t)l0.add(r);return!0}function V1(e,n){let t=Pa(),r=Yc(),o=new Map,i=(a,s)=>{o.has(a)||o.set(a,new Set),o.get(a).add(s)};for(let a of e)t[a].forEach((s,l)=>{for(let c of[!1,!0]){let f={kind:a,shape:l,matrix:new Jt,color:new ye,thick:1,blossom:new ye,seed:1,buried:c};for(let u of Qc(am(f,t,r,!1)))i(u.key,u.geometry)}});for(let a of n)for(let s of[Pc(a),ba(a,"mid"),ba(a,"far")]){if(s.bark)for(let l of s.bark)i("bark",l);for(let[l,c]of Object.entries(s.leaves))for(let f of c)i(So(l),f)}return o}function W1(e,n,t=null){let r=e.store,o=0,i=0;if(jc(t))for(let a of n)Xl(a);if(t==="leaves")for(let a of n)xa(a);for(let a of n)o+=a.attributes.position.count,i+=a.index?a.index.count:0;r.setGeometrySize(r._maxVertexCount+o,r._maxIndexCount+i);for(let a of n)e.ids.set(a,r.addGeometry(a))}var Aa=(e,n)=>e.forEach((t,r)=>{for(let[o,i]of Object.entries(t)){let a=n[r]?.[o];if(!(!i||!a)){for(let[s,l]of Object.entries(a.attributes))i.setAttribute(s,l);a.index&&i.setIndex(a.index),i.userData.gone=!1,i.userData.idle=!1}}});function om(e){let n=e.filter(r=>Xn.has(r));if(!n.length)return;for(let r of n){let o=oi.get(r);oi.delete(r),!(!o?.near||hn&&!o.low)&&(Aa(wn[r],o.near.map(Rc)),hn&&Aa(hn[r],o.low.map(Rc)),Xn.delete(r),rm.stored++)}let t=n.filter(r=>Xn.has(r));t.length&&X1(t)}function X1(e){let n=O0(),t=q0();for(let r of e)Aa(wn[r],n[r]),hn&&Aa(hn[r],t[r]),Xn.delete(r),rm.made++}var im=!1;function ZC(){im=!0,Ra()}function Ra(){if(!im||!Un||!ur||!wn)return;for(let n of wn)for(let t of n)for(let r of[t.crown,t.cards,t.cardsHeart,t.strands,t.blossom,t.trunk])r&&(kc(r),Pt||U0(r));let e=n=>{for(let[t,r]of Object.entries(n.attributes))n.setAttribute(t,new Fe(new r.array.constructor(0),r.itemSize,r.normalized));n.index&&n.setIndex(new Fe(new n.index.array.constructor(0),1))};for(let{ids:n}of Un.values())for(let t of n.keys())t.userData.onShelf||(t.userData.onShelf=!0,e(t));for(let n of ri)for(let t of[...wn[n],...hn?.[n]??[]])for(let r of Object.values(t))!r||r.userData.onShelf||r.userData.idle||(r.userData.idle=!0,e(r));if(tm){for(let n of nm)if(!(ri.has(n)||Xn.has(n))){for(let t of[...wn[n],...hn?.[n]??[]])for(let r of Object.values(t))!r||r.userData.onShelf||r.userData.gone||r.userData.idle||(r.userData.gone=!0,e(r));Xn.add(n)}}}function jC(){om([...Xn]);for(let{store:e,ids:n}of Un?.values()??[]){let t=e.geometry;for(let[r,o]of n){if(!r.userData.onShelf)continue;let i=e.getGeometryRangeAt(o);for(let[a,s]of Object.entries(t.attributes))r.setAttribute(a,new Fe(s.array.slice(i.vertexStart*s.itemSize,(i.vertexStart+i.vertexCount)*s.itemSize),s.itemSize,s.normalized));t.index&&r.setIndex(new Fe(t.index.array.slice(i.indexStart,i.indexStart+i.indexCount).map(a=>a-i.vertexStart),1)),r.userData.onShelf=!1}}}var $1=["geometry","_geometryInfo","_geometryCount","_nextVertexStart","_nextIndexStart"],ya=class extends Li{constructor(n,t,r){let o=t.store;super(n,o._maxVertexCount,o._maxIndexCount,r),this.shelf=t,this._geometryInitialized=!0}dispose(){this.shelf=null,this._own.geometry=new wt,super.dispose()}};for(let e of $1)Object.defineProperty(ya.prototype,e,{get(){return this.shelf?this.shelf.store[e]:this._own?.[e]},set(n){this._own||Object.defineProperty(this,"_own",{value:{},writable:!0}),this.shelf||(this._own[e]=n)}});function am(e,n,t,r){let o=ot[e.kind],i=r?null:n[e.kind][e.shape],a=t[e.kind][e.shape],s=Pt&&e.seed!=null&&Vr.has(e.kind),l=i?Q0(e,i,o).map(([S,M,v,E,w])=>({role:S,geometry:M,matrix:v,color:E,key:w})):[],c=l.find(S=>S.role==="cards"),f=l.find(S=>S.role==="trunk"),u=l.find(S=>S.role==="crown"),d=s&&!!e.buried&&!!i;if(d){u&&Object.assign(u,{worn:!0,geometry:i.core??u.geometry}),c&&i.cardsHeart&&Object.assign(c,{worn:!0,geometry:i.cardsHeart});for(let S of l)S.role==="strands"&&(S.worn=!0);for(let[S,M,v,E,w]of o0(e,a,o).slice(1))l.push({role:S==="far"?w==="crown"?"crown":"cards":S,geometry:M,matrix:v,color:E,key:w,plain:!0})}else s?(u&&i.core&&(u.geometry=i.core),c&&i.cardsHeart&&(c.geometry=i.cardsHeart)):u&&i?.core&&(u.nearOnly=!0);let h=qt(o,e.shape),g=s?V0(e,o,{color:f?.color??new ye(mt[nn[o].bark]),key:"bark"},{color:c?.color??ii(e.color,h),key:So(h)},!r&&!!i.limbs&&(c?!!i.cardsClose:!0)):null;i&&l.push(...(g?.near??[]).map(S=>d?{...S,worn:!0}:S));let x=!r&&i.limbs&&i.trunkNear&&f,p=!r&&i.limbs?[{...f,role:"limbs",geometry:i.limbs},...i.cardsClose&&c?[{...c,role:"cardsClose",geometry:i.cardsClose}]:[],...!s&&u&&i.core?[{...u,role:"core",geometry:i.core,nearOnly:!1}]:[],...g?.close??[]]:null;x&&Object.assign(f,{geometry:i.trunkNear,nearOnly:!0});let m=o0(e,s&&!d?{...a,crown:a.crownHeart??a.crown,cards:a.cardsHeart??a.cards}:a,o).map(([S,M,v,E,w])=>({role:S,geometry:M,matrix:v,color:E,key:w}));return a.cards&&!d&&!hi(e.kind,e.shape)&&m.push(...g?.far??[]),{near:l,close:p,far:m}}function Qc(e){return e.close?[...e.near,...e.close,...e.far]:[...e.near,...e.far]}function K1(){return sm(new yn({color:16777215,vertexColors:!0}))}function sm(e){e.userData.seeThrough="trunk";let n=nr(n1(e),"trunk");return Pe?un(n,"bark",{tBark:Xo().tBark}):n}var c0={leaf:"#87b261",pine:"#7dba6f",oak:"#87b261",birch:"#a4c878",poplar:"#7eaa58",bush:"#8fb868",willowleaf:"#9cb86a",willow:"#9cb86a",plane:"#87b261",chestnut:"#87b261",chestnutwhorl:"#87b261",holly:"#87b261",hawthorn:"#87b261",beech:"#87b261",spruce:"#7dba6f",scots:"#7dba6f",cedar:"#7dba6f"};var Y1=new ye(1,1,.95),ma={h:0,s:0,l:0};function ii(e,n="leaf",t=new ye){let r=new ye(c0[n]??c0.leaf);e.clone().lerp(Y1,.45).multiply(r).getHSL(ma);let{s:i,l:a}=ma;return e.getHSL(ma),t.setHSL(ma.h,i,a),t.setRGB(t.r/r.r,t.g/r.g,t.b/r.b)}var Ec={cut:.3,usual:.5,radial:0},q1={soft:1.8,forward:.5};function QC(){let e=Pa(),n=Ie(684453),t=Ie(684454),r=Ie(684455),o=new ye(Pe?10135696:14476752),i=new Jt;return ot.map((a,s)=>e[s].map((l,c)=>{let f=Wc(s,c,[n,t,r],684464),u=Dr(a,f),d=Pe?u:u.clone().offsetHSL(0,.1,0),h=Dr("bush",f,new ye,L0);s===it.chestnut&&K0(Ie(13258014+c*31+7),h);let g=[{role:"trunk",geometry:l.trunk,matrix:i,color:new ye(mt[nn[a].bark]),map:null}],x=Pt&&Vr.has(s),p=a==="birch",m=p&&x&&!!l.cardsClose&&!!l.limbs,S=p?{cut:m?Ec.cut:Ec.usual,radial:Ec.radial}:null,M=qt(a,c),v=x?V0({kind:s,shape:c,matrix:i,seed:za([s,c,176])},a,{color:g[0].color,key:"bark"},{color:ii(d,M),key:So(M)},m)[m?"close":"near"]:[];return m&&g.push({role:"trunk",geometry:l.limbs,matrix:i,color:g[0].color,map:null}),g.push(...v.filter(E=>E.role==="trunk"||E.role==="limbs").map(E=>({role:"trunk",geometry:E.geometry,matrix:E.matrix,color:E.color,map:null}))),l.cards?(p||g.push({role:"crown",geometry:x&&l.core||l.crown,matrix:i,color:d.clone().multiplyScalar(Gc(a)).multiply(o),map:null}),g.push({role:"cards",geometry:m?l.cardsClose:x&&l.cardsHeart||l.cards,matrix:i,color:ii(d,M),map:bc(M),...S}),g.push(...v.filter(E=>E.role==="cards"||E.role==="cardsClose").map(E=>({role:"cards",geometry:E.geometry,matrix:E.matrix,color:E.color,map:bc(M),...S}))),l.strands&&g.push({role:"strands",geometry:l.strands,matrix:i,color:d.clone().lerp(new ye(1,1,.9),.4),map:E0("willow")}),l.blossom&&s!==it.hawthorn&&g.push({role:"blossom",geometry:l.blossom,matrix:i,color:h,map:b0(),...s===it.chestnut?q1:null})):l.crown&&g.push({role:"crown",geometry:l.crown,matrix:i,color:d.clone().multiply(o),map:null}),g}))}function Z1(e,n,t,r,o){let i=new Map,a=l=>{let c=nn[l].bark;return i.has(c)||i.set(c,sm(new yn({color:mt[c],vertexColors:!0}))),i.get(c)},s={crown:r.leafMat,...r.cardMats};for(let l=0;l<ot.length;l++){let c=ot[l];for(let f=0;f<t[l].length;f++)for(let u of[!0,!1]){let d=n.filter(x=>x.kind===l&&x.shape===f&&x.flowers!==!1===u);if(!d.length)continue;let h=t[l][f],g=d.map(x=>Q0(x,h,c));g[0].forEach(([x,p,,,m],S)=>{let M=new Ks(p,x==="trunk"?a(c):s[m],d.length);M.userData.role=x,M.userData.kind=c,g.forEach((v,E)=>{let[,,w,A]=v[S];M.setMatrixAt(E,w),x!=="trunk"&&M.setColorAt(E,A)}),x==="trunk"&&(M.userData.trunk=!0),x==="blossom"&&(M.userData.blossom=!0),M.castShadow=o&&x!=="blossom",e.add(M)})}}}var Jc=new Set;function JC(e){qc.delete(e);let n=e.userData?.detail;n&&Jc.delete(n)}var Nc=(e,n=null)=>({flags:e,front:n,camera:(Vo.camera[ut]??Vo.camera.standard)*(Ut?.6:1),close:Vo.close}),Fc=class{constructor(n,t,r,o=null,i=null){this.group=n,this.front=o,this.own=i,this.shrubs=Uint8Array.from(t,a=>hi(a.kind,a.shape)?1:0),this.hasShrubs=this.shrubs.some(a=>a),this.placed=t,this.trees=r,this.centres=new Float32Array(t.length*2),t.forEach((a,s)=>{this.centres[s*2]=a.crown.x,this.centres[s*2+1]=a.crown.z}),this.far=new Uint8Array(t.length),this.close=new Uint8Array(t.length),this.hasClose=r.some(a=>a.close),this.buried=Uint8Array.from(t,a=>a.buried?1:0),this.boughs=new Uint8Array(t.length),this.hasBuried=this.buried.some(a=>a),this.plan=null,this.decided=!1,Jc.add(this)}decide(n,t,r=!0,o=n,i=null){let a=this.own&&O1()?this.own:null,s={distance:Ta()?1/0:hr,never:a},l=new Set(Rl(this.centres,yl(n,t),this.far,this.hasShrubs?{...s,shrubs:Nc(this.shrubs,this.front)}:s));if(this.hasClose&&r)for(let c of qd(this.centres,o,this.close,{distance:Zc(),front:this.front,frontDistance:N1(),max:F1(),always:a,ahead:i?{dir:i}:null}))l.add(c);if(this.hasBuried&&r)for(let c of jd(this.centres,yl(n,t),this.buried,this.boughs))l.add(c);return this.show(l)}decideShrubs(n){return this.show(new Set(Rl(this.centres,[[n]],this.far,{distance:Ta()?1/0:hr,shrubs:Nc(this.shrubs,this.front),only:"shrubs"})))}show(n){let t=new Set;for(let r of n){let o=this.trees[r],i={far:this.far[r]===1,close:!!o.close&&this.close[r]===1,boughs:this.boughs[r]===1};for(let a of Qc(o))a.mesh.setVisibleAt(a.id,Al(a.role,i,a)),t.add(a.mesh)}for(let r of t)r.userData.shadowVersion=(r.userData.shadowVersion??0)+1;return this.decided=!0,n.size}};function eP(e,n,{cut:t=!1,plan:r=null,stand:o=null}={}){Hh(n);let i=0,a=[n.position.x,n.position.z],s=n.quaternion,l=s?[-2*(s.x*s.z+s.w*s.y),-(1-2*(s.x*s.x+s.y*s.y))]:null,c=l&&Math.hypot(l[0],l[1])>.5?l:null;for(let f of Jc){let u=f.group;for(;u.parent;)u=u.parent;if(!u.isScene||u!==e)continue;let d=r!==f.plan;f.plan=r;let h=th(f.centres,f.far,a[0],a[1],{distance:hr,skip:f.hasShrubs?f.shrubs:null});nh({cut:t||!f.decided,newPlan:d,tooClose:h})?i+=f.decide(a,r,t||!f.decided||d,o??a,c):f.hasShrubs&&eh(f.centres,f.far,a[0],a[1],Nc(f.shrubs,f.front),Ta()?1/0:hr)&&(i+=f.decideShrubs(a))}return i}var li={factor:1.5,eased:1.25,maxPixels:3840*2160,least:1.1},ef={full:4,light:2,superAt:1.4};function iP({supersample:e=1,taa:n=!1}={}){return n&&e>=ef.superAt?ef.light:ef.full}function j1({width:e,height:n,ratio:t=1,eased:r=!1}={}){let o=Number(e),i=Number(n),a=Number.isFinite(t)&&t>0?t:1;if(!(o>0&&i>0))return 1;let s=o*i*a*a,l=Math.sqrt(li.maxPixels/s),c=Math.min(r?li.eased:li.factor,l);return c>=li.least?Math.floor(c*100)/100:1}function aP({width:e,height:n,ratio:t=1,rec:r=null,eased:o=!1}={}){let i=j1({width:e,height:n,ratio:t,eased:o}),a=Number.isFinite(t)&&t>0?t:1,s=Number(e)*a,l=Number(n)*a;if(!(r?.width>0&&r?.height>0)||!(s>0&&l>0))return 1;let c=Math.min(r.width/s,r.height/l),f=Math.min(i,c);return f>=li.least?Math.floor(f*100)/100:1}var Q1={factor:1,hold:.3};function sP(e,{moving:n=!1,recording:t=!1,dt:r=0}={}){return t?(e.eased=!1,e.left=0):n?(e.eased=!0,e.left=Q1.hold):e.eased&&(e.left-=Number.isFinite(r)?r:0,e.left<=0&&(e.eased=!1)),e.eased}function lP(e,n=1,t=1){let r=Number.isFinite(e)&&e>0?e:1,o=Number.isFinite(n)&&n>0?Math.min(n,1):1,i=Number.isFinite(t)&&t>=1?t:1;return Math.round(r*o*i*1e3)/1e3}var Nr={most:2,join:.3,scale:.5,every:3,room:1.25,keep:{move:3,turn:.06}};function J1(e,n,t=Nr.keep){return e<t.move&&n<t.turn}function cP({kept:e,moved:n,turned:t,bend:r,drawnFor:o},{every:i=Nr.every,keep:a=Nr.keep}={}){return e<i-1&&r<=o&&J1(n,t,a)}var fP=(e,n=Nr.room)=>e*n;function uP(e,n=1,t=Nr.scale){let r=Number.isFinite(n)&&n>=1?n:1;return Math.max(1,Math.round(e*t/r))}function dP(e,{most:n=Nr.most,join:t=Nr.join}={}){let r=[],o=e.map((i,a)=>({...i,i:a})).filter(i=>Number.isFinite(i.level)).sort((i,a)=>(i.near??1/0)-(a.near??1/0));for(let i of o){let a=r.find(s=>Math.abs(s.level-i.level)<=t);a?a.members.push(i.i):r.length<n&&r.push({level:i.level,members:[i.i]})}return r}var si={near:.45,nearSoft:.3,far:6,reach:160,farSoft:2,amount:.55};function hP(e){if(!(e>0))return null;let n=Math.max(e*si.far,si.reach);return{near:[e*si.near,e*si.nearSoft],far:[n,n*si.farSoft]}}var ew={strength:.08,decay:.95,samples:40,reach:.35,fade:.6,floor:1.2,cap:6};function pP({x:e,y:n,ahead:t}){if(!t||!Number.isFinite(e)||!Number.isFinite(n))return 0;let r=Math.max(Math.abs(e),Math.abs(n))-1;if(r<=0)return 1;let o=Math.min(1,r/ew.fade);return 1-o*o*(3-2*o)}var tw={frames:8,blend:.9};function lm(e,n){let t=1,r=0;for(let o=e+1;o>0;o=Math.floor(o/n))t/=n,r+=t*(o%n);return r}function mP(e,{still:n=!1,upscale:t=!1}={}){if(n&&!t)return[0,0];let r=t?cm.frames:tw.frames,o=(e%r+r)%r;return[lm(o,2)-.5,lm(o,3)-.5]}var cm={share:.67,frames:16,sharp:2.2,least:.04,most:.3};function gP(e,n,t=!0){let r=t?cm.share:1;return[Math.max(1,Math.round(e*r)),Math.max(1,Math.round(n*r))]}var Fr={most:4,life:5,speed:.8,rings:3,gap:.55};function _P(e,n){let t=e.filter(o=>n.time-o.time<Fr.life),r=Math.min(1,Math.max(0,Number(n.size)||0));return[...t,{...n,size:r}].slice(-Fr.most)}function vP(e){let n=Number.isFinite(e)?e:0;return Math.min(1,.3+n/40)}var Fa=6200,fi=[0,-300],nw=.25,fm=40,wP={high:{clouds:24,puffs:8},standard:{clouds:12,puffs:5}},ci={billow:.28,soft:.62,shrink:.3,round:.55},tf=new Set;function rw(e,n,t=1){let r=ju(t*104729+3),o=[],i=[];for(let a=0;a<e;a++){let l=r()<.6?-Math.PI/2+(r()-.5)*2.2:a/e*Math.PI*2+r()*.3,c=2400+r()*2900,f=a%3===2,u=f?1150+r()*350:560+r()*320,d=f?260+r()*260:380+r()*420;o.push({x:Math.cos(l)*c+fi[0],y:u,z:Math.sin(l)*c+fi[1],rank:(a+r()*.8)/e,width:d});for(let h=0;h<n;h++){let g=n===1?0:(h/(n-1)-.5)*2*(.75+r()*.2),x=1-g*g,p=h%2===0,m=d*(.17+.13*x+r()*.06)*(p?.95:.8),S=p?m*.35:m*(.55+x*.7)*(f?.6:1);i.push({cloud:a,x:g*d*.5,y:S,z:(r()-.5)*d*.35,r:m,shade:Math.min(1,S/(d*.42))})}}return{clouds:o,puffs:i}}var um=e=>Math.min(1,1.7*Math.max(0,Number.isFinite(e)?e:0)),ow=`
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
`,iw=`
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
    float edge = ${(1-ci.billow).toFixed(2)} + ${ci.billow.toFixed(2)} * (0.65 * cNoise(q * 2.6 + vSeed * 40.0) + 0.35 * cNoise(q * 6.1 + vSeed * 73.0));
    float body = 1.0 - r / edge;
    // Thinning out to its edge over CLOUD_LOOK.soft of the way in; and as
    // it fades (out far off, or in and out with the day's cover) thinner as
    // a whole and shrunk a little from its edge (CLOUD_LOOK.shrink). With
    // hard-rimmed puffs a cloud half faded was a ghost of rings, each puff's
    // outline over the next; shrunk away alone, it broke into separate
    // little balls.
    float gone = (1.0 - vAlpha) * ${ci.shrink.toFixed(2)};
    float a = smoothstep(gone, gone + ${ci.soft.toFixed(2)}, body) * vAlpha * uOpacity;
    if (a <= 0.003) discard;
    // Lit on the side towards the sun and on top, over the cloud's own
    // shading from base to top - each puff's own roundness held back
    // (CLOUD_LOOK.round), so a cloud is lit as one, not as a heap of balls.
    vec3 n = vec3(q, sqrt(max(0.0, 1.0 - r * r)));
    float towards = dot(n, normalize(vec3(vSun * 0.7, 0.6))) * 0.5 + 0.5;
    float lit = clamp(vShade * 0.55 + (n.y * 0.25 + towards * 0.45 - 0.35) * ${ci.round.toFixed(2)} + 0.3, 0.0, 1.0);
    gl_FragColor = vec4(mix(uBase, uTop, lit), a);
    #include <colorspace_fragment>
  }
`;function bP({clouds:e=24,puffs:n=8,sun:t=new J(0,1,0),seed:r=1}={}){let o=new It(1,1),i=new tl;i.index=o.index,i.setAttribute("position",o.getAttribute("position"));let a=e*n,s=new Qr(new Float32Array(a*3),3),l=new Qr(new Float32Array(a*4),4),c=new Qr(new Float32Array(a*2),2);for(let d of[s,l,c])d.setUsage(ks);i.setAttribute("aCloud",s),i.setAttribute("aPuff",l),i.setAttribute("aLook",c),i.instanceCount=a;let f=new sn({name:"Clouds",vertexShader:ow,fragmentShader:iw,uniforms:{uDrift:{value:new et},uMiddle:{value:new et(...fi)},uWrap:{value:Fa},uShowing:{value:um(.35)},uSize:{value:1},uReach:{value:1},uSun:{value:t.clone().normalize()},uTop:{value:new ye(mt.cloud)},uBase:{value:new ye(mt.cloudShade)},uOpacity:{value:.95}},transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});un(f,"clouds",{uniforms:f.uniforms});let u=new Dt(i,f);return u.name="clouds",u.frustumCulled=!1,u.userData.clouds={count:e,perCloud:n,sortedAt:-1/0,at:new J(1/0,0,0),sorts:0},aw(u,r),u.onBeforeRender=(d,h,g)=>sw(u,g),tf.add(u),u}function aw(e,n=1){let t=e.userData.clouds;t.layout=rw(t.count,t.perCloud,n),t.seed=n,t.sortedAt=-1/0}function TP(e,n){let t=e.material.uniforms;t.uShowing.value=um(n.cover),t.uSize.value=1+.55*Math.max(0,n.cover-.35),t.uOpacity.value=.9+.08*n.cover,t.uBase.value.set(mt.cloudShade).lerp(new ye(mt.cloudSlate),n.grey*.8)}function sw(e,n){let t=e.userData.clouds,r=performance.now()/1e3,o=n.getWorldPosition(lw);if(r-t.sortedAt<nw&&o.distanceToSquared(t.at)<fm*fm)return;t.sortedAt=r,t.at.copy(o),t.sorts++;let i=e.material.uniforms,a=i.uSize.value,[s,l]=[i.uDrift.value.x,i.uDrift.value.y],c=Fa,f=(M,v)=>((M-v+c)%(2*c)+2*c)%(2*c)-c+v,{clouds:u,puffs:d}=t.layout,h=u.map(M=>[f(M.x+s,fi[0]),M.y,f(M.z+l,fi[1])]),g=d.map((M,v)=>{let E=h[M.cloud],w=E[0]+M.x*a-o.x,A=E[1]+M.y*a-o.y,_=E[2]+M.z*a-o.z;return[w*w+A*A+_*_,v]});g.sort((M,v)=>v[0]-M[0]);let x=e.geometry,p=x.getAttribute("aCloud").array,m=x.getAttribute("aPuff").array,S=x.getAttribute("aLook").array;g.forEach(([,M],v)=>{let E=d[M],w=u[E.cloud];p.set([w.x,w.y,w.z],v*3),m.set([E.x,E.y,E.z,E.r],v*4),S.set([E.shade,w.rank],v*2)});for(let M of["aCloud","aPuff","aLook"])x.getAttribute(M).needsUpdate=!0}var lw=new J,AP=e=>1/(1+.6*Math.max(0,e-1));function RP(e,[n,t]){for(let r of tf){if(!r.parent){tf.delete(r);continue}let o=r.material.uniforms.uDrift.value;o.x=(o.x+n*e)%(2*Fa),o.y=(o.y+t*e)%(2*Fa)}}var dm={base:700,top:1350,steps:32,light:3,reach:9e3,fade:.45,noise:32,cells:4,big:700,small:190};function CP(e){let n=Math.min(1,Math.max(0,Number.isFinite(e)?e:.35));return n<.35?.97-(.97-.625)*(n/.35):Math.max(.25,.8-.5*n)}function PP(e=dm.noise,n=dm.cells,t=7){let r=t,o=()=>(r=r*16807%2147483647)/2147483647,i=u=>{let d=Float32Array.from({length:u*u*u},o);return(g,x,p)=>d[(p%u+u)%u*u*u+(x%u+u)%u*u+(g%u+u)%u]},a=i(n),s=i(n*2),l=u=>u*u*(3-2*u),c=(u,d,h,g,x)=>{let p=h/e*d,m=g/e*d,S=x/e*d,M=Math.floor(p),v=Math.floor(m),E=Math.floor(S),w=l(p-M),A=l(m-v),_=l(S-E),T=(C,D,U)=>C+(D-C)*U,y=C=>T(T(u(M,v,C),u(M+1,v,C),w),T(u(M,v+1,C),u(M+1,v+1,C),w),A);return T(y(E),y(E+1),_)},f=new Uint8Array(e*e*e);for(let u=0;u<e;u++)for(let d=0;d<e;d++)for(let h=0;h<e;h++){let g=.65*c(a,n,h,d,u)+.35*c(s,n*2,h,d,u);f[u*e*e+d*e+h]=Math.round(g*255)}return f}function hm(e,n,t){let r=!1;for(let o=0,i=e.length-1;o<e.length;i=o++){let[a,s]=e[o],[l,c]=e[i];s>t!=c>t&&n<(l-a)*(t-s)/(c-s)+a&&(r=!r)}return r}var mm=2e3;function*IP(e,{cell:n=.25,pad:t=1.5,maxCells:r=160,heightAt:o=null}={},i=mm){let a=1/0,s=1/0,l=-1/0,c=-1/0;for(let[M,v]of e)a=Math.min(a,M),s=Math.min(s,v),l=Math.max(l,M),c=Math.max(c,v);a-=t,s-=t,l+=t,c+=t,n=Math.max(n,(l-a)/(r-1),(c-s)/(r-1));let f=Math.ceil((l-a)/n)+1,u=Math.ceil((c-s)/n)+1,d=new Float32Array(f*u),h=o?new Float32Array(f*u):null,g=e.length,x=Float64Array.from(e,M=>M[0]),p=Float64Array.from(e,M=>M[1]),m=o?Float64Array.from(e,M=>o(M[0],M[1])):null,S=0;for(let M=0;M<u;M++){M&&((S+=f)>=i||Et())&&(S=0,yield);let v=s+M*n;for(let E=0;E<f;E++){let w=a+E*n,A=1/0,_=!1,T=0,y=0;for(let D=0,U=g-1;D<g;U=D++){let L=x[U],O=p[U],G=x[D]-L,I=p[D]-O,W=G*G+I*I,k=W>0?((w-L)*G+(v-O)*I)/W:0;k=k<0?0:k>1?1:k;let K=L+G*k-w,j=O+I*k-v,_e=K*K+j*j;if(_e<A&&(A=_e),m){let pe=Math.sqrt(W)/((_e+.25)*(_e+.25));T+=pe*(m[U]+(m[D]-m[U])*k),y+=pe}p[D]>v!=O>v&&w<G*(v-p[D])/I+x[D]&&(_=!_)}A=Math.sqrt(A);let C=M*f+E;d[C]=_?A:-A,h&&(h[C]=_&&y>0?Math.max(0,T/y-o(w,v)):0)}}return{x0:a,z0:s,cell:n,nx:f,nz:u,width:(f-1)*n,height:(u-1)*n,dist:d,depth:h}}function cw(e,n,t=4){let{x0:r,z0:o,cell:i,nx:a,nz:s}=e,l=r+(a-1)*i,c=o+(s-1)*i,f=n.filter(d=>{let h=d.map(x=>x[0]),g=d.map(x=>x[1]);return Math.min(...h)<l+t&&Math.max(...h)>r-t&&Math.min(...g)<c+t&&Math.max(...g)>o-t});if(!f.length)return null;let u=new Float32Array(a*s).fill(1/0);for(let d of f){let h=d.length;for(let g=0;g<s;g++){let x=o+g*i;for(let p=0;p<a;p++){let m=r+p*i,S=1/0,M=!1;for(let w=0,A=h-1;w<h;A=w++){let[_,T]=d[A],y=d[w][0]-_,C=d[w][1]-T,D=y*y+C*C,U=D>0?((m-_)*y+(x-T)*C)/D:0;U=U<0?0:U>1?1:U;let L=_+y*U-m,O=T+C*U-x;S=Math.min(S,L*L+O*O),d[w][1]>x!=T>x&&m<y*(x-d[w][1])/C+d[w][0]&&(M=!M)}let v=M?-Math.sqrt(S):Math.sqrt(S),E=g*a+p;v<u[E]&&(u[E]=v)}}}return u}function fw(e,{cell:n=.25,pad:t=1.5,maxCells:r=160}={}){let o=1/0,i=1/0,a=-1/0,s=-1/0;for(let f of e)for(let[u,d]of f)o=Math.min(o,u),i=Math.min(i,d),a=Math.max(a,u),s=Math.max(s,d);o-=t,i-=t,a+=t,s+=t,n=Math.max(n,(a-o)/(r-1),(s-i)/(r-1));let l=Math.ceil((a-o)/n)+1,c=Math.ceil((s-i)/n)+1;return{x0:o,z0:i,cell:n,nx:l,nz:c}}function*UP(e,{cell:n=.25,pad:t=1.5,maxCells:r=160,heightAt:o=null}={},i=mm){let{x0:a,z0:s,cell:l,nx:c,nz:f}=fw(e,{cell:n,pad:t,maxCells:r}),u=[];e.forEach((_,T)=>{for(let y=0,C=_.length-1;y<_.length;C=y++){let D=(_[y][0]+_[C][0])/2,U=(_[y][1]+_[C][1])/2;e.some((L,O)=>O!==T&&hm(L,D,U))||u.push([_[C][0],_[C][1],_[y][0],_[y][1],o?o(_[C][0],_[C][1]):0,o?o(_[y][0],_[y][1]):0])}});let d=new Float32Array(c*f),h=o?new Float32Array(c*f):null,[g,x,p,m,S,M]=[0,1,2,3,4,5].map(_=>Float64Array.from(u,T=>_===2||_===3?T[_]-T[_-2]:_===5?T[5]-T[4]:T[_])),v=p.map((_,T)=>_*_+m[T]*m[T]),E=v.map(Math.sqrt),w=u.length,A=0;for(let _=0;_<f;_++){_&&((A+=c)>=i||Et())&&(A=0,yield);let T=s+_*l;for(let y=0;y<c;y++){let C=a+y*l,D=1/0,U=0,L=0,O=e.some(I=>hm(I,C,T));for(let I=0;I<w;I++){let W=g[I],k=x[I],K=p[I],j=m[I],_e=v[I],pe=_e>0?((C-W)*K+(T-k)*j)/_e:0;pe=pe<0?0:pe>1?1:pe;let Le=W+K*pe-C,Ge=k+j*pe-T,Be=Le*Le+Ge*Ge;if(Be<D&&(D=Be),h&&O){let Y=E[I]/((Be+.25)*(Be+.25));U+=Y*(S[I]+M[I]*pe),L+=Y}}D=Math.sqrt(D);let G=_*c+y;d[G]=O?D:-D,h&&(h[G]=O&&L>0?Math.max(0,U/L-o(C,T)):0)}}return{x0:a,z0:s,cell:l,nx:c,nz:f,width:(c-1)*l,height:(f-1)*l,dist:d,depth:h}}function NP(e,n){let t=n?.length?cw(e,n,0):null;if(!t)return e;let{dist:r}=e;for(let o=0;o<r.length;o++)t[o]<0&&-t[o]>r[o]&&(r[o]=-t[o]);return e}function*FP(e,n){let{x0:t,z0:r,cell:o,nx:i,nz:a}=e,s=new Float32Array(i*a);for(let l=0;l<a;l++){let c=r+l*o;for(let f=0;f<i;f++){let u=t+f*o,d=1/0;for(let h=1;h<n.length;h++){let[g,x]=n[h-1],p=n[h][0]-g,m=n[h][1]-x,S=p*p+m*m,M=S>0?((u-g)*p+(c-x)*m)/S:0;M=M<0?0:M>1?1:M;let v=g+p*M-u,E=x+m*M-c;d=Math.min(d,v*v+E*E)}s[l*i+f]=Math.sqrt(d)}Et()&&(yield)}return s}function*OP(e,n){let{x0:t,z0:r,cell:o,nx:i,nz:a,dist:s}=e,l=new Float32Array(i*a),c=!1;for(let f=0;f<a;f++){for(let u=0;u<i;u++){let d=f*i+u;l[d]=n(t+u*o,r+f*o),l[d]<0&&s[d]>0&&(c=!0)}Et()&&(yield)}if(!c)return null;for(let f=0;f<s.length;f++)s[f]=Math.min(s[f],l[f]);return l}var nf=[-2,4],uw=4,pm=4;function HP(e,n=[-2,6],t=2,r=null,o=null,i=null,{Kind:a=Uint8Array,as:s=l=>Math.round(255*l)}={}){let{dist:l,depth:c}=e,f=new a(l.length*4),u=s(1),d=s(0),h=n[1]-n[0],g=nf[1]-nf[0];for(let x=0;x<l.length;x++)f[x*4]=s(Math.max(0,Math.min(1,(l[x]-n[0])/h))),i?f[x*4+1]=s(Math.max(0,Math.min(1,(i[x]+pm)/(2*pm)))):f[x*4+1]=c?s(Math.max(0,Math.min(1,c[x]/t))):d,f[x*4+2]=r?s(Math.max(0,Math.min(1,(r[x]-nf[0])/g))):u,f[x*4+3]=o?s(Math.max(0,Math.min(1,o[x]/uw))):u;return f}var dw=256;function hw(e=dw){let n=new Uint8ClampedArray(e*e*4),t=Ef(17),r=[];for(;r.length<18;){let i=Math.round((t()-.5)*36),a=Math.round((t()-.5)*36),s=Math.hypot(i,a);s<3||r.push({kx:i,ky:a,phase:t()*6.28,amp:(4+t()*4)/s})}let o=(i,a)=>r.reduce((s,l)=>s+l.amp*Math.sin((l.kx*i+l.ky*a)/e*6.2832+l.phase),0);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let s=o(a+1,i)-o(a-1,i),l=o(a,i+1)-o(a,i-1),c=Math.hypot(s*.4,l*.4,1),f=(i*e+a)*4;n[f]=-s*.4/c*127+128,n[f+1]=-l*.4/c*127+128,n[f+2]=1/c*127+128,n[f+3]=255}return n}var Eo=null;function gm(){if(Eo!=null)return Eo;let e=hw();Eo=0;for(let n=0;n<e.length;n+=4)Eo=Math.max(Eo,Math.hypot(e[n]/255*2-1,e[n+1]/255*2-1));return Eo}function pw(e,n,t){let r=n.y-t;if(!(r>0))return null;let o=1/0,i=1/0,a=-1/0,s=-1/0;for(let l=0;l<8;l++){let c=l&1?e.max.x:e.min.x,f=l&2?e.max.y:e.min.y,u=l&4?e.max.z:e.min.z,d=r/(r+Math.max(0,f-t)),h=n.x+(c-n.x)*d,g=n.z+(u-n.z)*d;h<o&&(o=h),h>a&&(a=h),g<i&&(i=g),g>s&&(s=g)}return{x0:o,z0:i,x1:a,z1:s}}var mw=(e,n)=>e.x0<=n.x1&&n.x0<=e.x1&&e.z0<=n.z1&&n.z0<=e.z1;function WP(e,n,t,r){if(!e||!Number.isFinite(e.min?.x)||!Number.isFinite(e.max?.x))return!0;let o=pw(e,n,t);return!!o&&r.some(i=>mw(o,i))}function XP(e,n,t,r){let o=n.y-t;if(!(o>0))return null;let i=(o+Math.max(0,r-t))/o,a=e.x0,s=e.z0,l=e.x1,c=e.z1;for(let f of[e.x0,e.x1])for(let u of[e.z0,e.z1]){let d=n.x+(f-n.x)*i,h=n.z+(u-n.z)*i;a=Math.min(a,d),l=Math.max(l,d),s=Math.min(s,h),c=Math.max(c,h)}return{x0:a,z0:s,x1:l,z1:c}}var gw=64;function $P(e,n,t=gw){let r=Math.floor((e?e.length:n.length/3)/3),o=e?l=>e[l]:l=>l,i=Math.ceil(r/t),a=new Float32Array(i).fill(-1/0),s=new Float32Array(i).fill(1/0);for(let l=0;l<r;l++){let c=Math.floor(l/t);for(let f=0;f<3;f++){let u=n[o(l*3+f)*3+2];u>a[c]&&(a[c]=u),u<s[c]&&(s[c]=u)}}for(let l=1;l<i;l++)a[l]=Math.max(a[l],a[l-1]);for(let l=i-2;l>=0;l--)s[l]=Math.min(s[l],s[l+1]);return{count:r,block:t,top:a,bottom:s}}function KP(e,n,t){let{count:r,block:o,top:i,bottom:a}=e,s=i.length,l=0,c=s;for(;l<c;){let u=l+c>>1;i[u]<n?l=u+1:c=u}let f=l;for(l=0,c=s;l<c;){let u=l+c>>1;a[u]<=t?l=u+1:c=u}return[f*o,Math.min(r,l*o)]}var Or={coarse:.11,fine:.06,gust:1.3,rain:.5,splash:.55,ringFade:.25,mirror:.06},YP=Object.freeze({near:3,reach:40,calm:.9,wind:6}),qP=Object.freeze({tint:.35,clear:.15,poolFrom:.55,poolTo:.8,scale:2,stretch:.5,speed:.35}),_w=1/Math.sqrt(2*Math.E);function ZP({chop:e=1,gust:n=0,rain:t=0,splashes:r=[],now:o=0}={},i=gm()){let a=(Or.coarse+Or.fine)*i*Math.max(0,e)*(1+Or.gust*Math.max(0,n));t>0&&(a+=Or.rain);for(let s of r){let l=o-s.time;if(!(s.size>0)||l<0||l>=Fr.life)continue;let c=(1-l/Fr.life)**2*s.size,f=0;for(let u=0;u<Fr.rings&&l-u*Fr.gap>=0;u++)f+=1-u*Or.ringFade;a+=Or.splash*_w*c*f}return Or.mirror*2*Math.sin(Math.atan(a)/2)}var QP={warm:[1.03,1,.955],contrast:1.04,vignette:.1},JP={saturation:.97,vibrance:-.45,hue:90,near:40,far:80},eL={grass:{hue:88,near:35,far:75,keep:.8,from:[.2,.7],dim:.95,bright:[.5,.75]},sky:{hue:212,near:30,far:60,keep:.92},lift:.008};export{De as a,Bi as b,Ad as c,$e as d,fc as e,Fy as f,cn as g,Bt as h,V2 as i,oo as j,W2 as k,X2 as l,Bd as m,$2 as n,LS as o,K2 as p,Y2 as q,q2 as r,Z2 as s,j2 as t,oR as u,iR as v,ut as w,Pe as x,Pt as y,bt as z,Ut as A,IS as B,aR as C,sR as D,Tp as E,FS as F,Cl as G,xn as H,KS as I,yR as J,CR as K,PR as L,LR as M,Ol as N,DR as O,io as P,Pl as Q,uR as R,dR as S,Il as T,hR as U,pR as V,mR as W,ah as X,Hn as Y,VS as Z,gR as _,Nl as $,$S as aa,$i as ba,MR as ca,wR as da,gh as ea,QS as fa,Hl as ga,OR as ha,HR as ia,Eh as ja,tE as ka,GR as la,Gl as ma,VR as na,WR as oa,rE as pa,oE as qa,qi as ra,lE as sa,cE as ta,QR as ua,n3 as va,L3 as wa,un as xa,nr as ya,Xo as za,a3 as Aa,s3 as Ba,c3 as Ca,Kh as Da,X3 as Ea,Ln as Fa,$3 as Ga,ec as Ha,er as Ia,h3 as Ja,tr as Ka,gE as La,_E as Ma,g3 as Na,Zh as Oa,lo as Pa,EE as Qa,T3 as Ra,A3 as Sa,Qh as Ta,Jh as Ua,bE as Va,ep as Wa,tp as Xa,R3 as Ya,y3 as Za,up as _a,j3 as $a,ea as ab,dp as bb,J3 as cb,mp as db,Nt as eb,ac as fb,UE as gb,by as hb,Ty as ib,NE as jb,Ay as kb,Ry as lb,yy as mb,gp as nb,ta as ob,Cy as pb,Py as qb,Pp as rb,jy as sb,mc as tb,Qy as ub,Jy as vb,Op as wb,eC as xb,_p as yb,na as zb,Sp as Ab,Ep as Bb,HE as Cb,VE as Db,Ie as Eb,h0 as Fb,g0 as Gb,CM as Hb,OC as Ib,sr as Jb,HC as Kb,BC as Lb,GC as Mb,f1 as Nb,kC as Ob,zC as Pb,VC as Qb,WC as Rb,XC as Sb,Na as Tb,$C as Ub,H1 as Vb,KC as Wb,YC as Xb,qC as Yb,ZC as Zb,jC as _b,QC as $b,JC as ac,eP as bc,iP as cc,j1 as dc,aP as ec,Q1 as fc,sP as gc,lP as hc,cP as ic,fP as jc,uP as kc,dP as lc,si as mc,hP as nc,ew as oc,pP as pc,tw as qc,mP as rc,cm as sc,gP as tc,Fr as uc,_P as vc,vP as wc,wP as xc,ci as yc,bP as zc,aw as Ac,TP as Bc,AP as Cc,RP as Dc,vS as Ec,xS as Fc,ES as Gc,MS as Hc,wS as Ic,bS as Jc,El as Kc,F2 as Lc,O2 as Mc,H2 as Nc,B2 as Oc,G2 as Pc,k2 as Qc,Nd as Rc,dm as Sc,CP as Tc,PP as Uc,hm as Vc,IP as Wc,cw as Xc,fw as Yc,UP as Zc,NP as _c,FP as $c,OP as ad,nf as bd,uw as cd,pm as dd,HP as ed,dw as fd,hw as gd,WP as hd,XP as id,gw as jd,$P as kd,KP as ld,Or as md,YP as nd,qP as od,ZP as pd,QP as qd,JP as rd,eL as sd};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
