import{B as zr,c as Yt,d as Dr,k as gt,l as bd,y as Ki}from"./game.chunk-OMVT7ZAL.js";import{I as Sl,b as Td,c as Ad,y as yo,z as Rd}from"./game.chunk-LOHF67QN.js";import{A as Ro,C as vl,H as Ed,ca as xl,da as Md,ga as wd,va as yd,y as xd,z as Sd}from"./game.chunk-UMSLYUSR.js";import{a as Yo,b as eu,c as tu,d as nu,f as rs,g as ou}from"./game.chunk-TXLGHSRE.js";import{$ as So,Ae as os,Be as yi,Ce as jf,D as Cr,E as Hf,Gc as Ai,He as Qf,Ie as Jf,Y as Bf,Z as es,_ as Rn,aa as Gf,ba as kf,ca as Eo,da as Mo,ea as Pr,fa as it,ga as ot,hd as $f,ia as zf,ja as ts,la as Vf,ma as Ti,na as Wf,oe as Zn,pe as Lr,qe as Ko,re as yn,se as jn,te as Xf,ue as Ri,ve as Kf,we as ns,xe as Yf,ye as qf,ze as Zf}from"./game.chunk-7ZQ6ASAS.js";import{k as wt,m as yr}from"./game.chunk-O3NVPUQX.js";import{$ as fs,$a as Fi,$b as Xu,A as hu,Ab as Ks,Ac as qu,B as pu,Ba as Jt,Bb as Ys,Bc as Gi,Bd as Gt,C as mu,Ca as Gu,Cb as qs,Cc as Zu,Cg as _d,D as gu,Da as ku,Db as Zs,Dc as ju,Dd as ld,De as fl,Df as Ln,Dg as vd,E as _u,Ea as Or,Eb as js,Ec as ki,Ee as Br,Ef as Xi,F as vu,Fa as _s,Fb as Bi,Fc as Qu,Fd as al,Ff as gd,G as xu,Ga as Jn,Gb as Qs,Gd as zi,Ge as Gr,H as Su,Ha as Hn,Hc as nl,Hd as ye,He as hd,I as Eu,Ia as Pn,Ie as ul,J as Mu,Ja as vs,Jd as sl,Je as Vi,K as wu,Ka as xs,L as bu,La as Jo,M as Tu,Ma as zu,N as Au,Na as Vu,O as Ru,Oa as Wu,Od as Oe,P as yu,Pa as $u,Q as Cu,Qa as rn,Qc as ol,R as Pu,Ra as bo,Rc as rl,S as cs,Sa as To,T as Lu,Ta as Ii,Td as cd,U as Du,Ua as Ss,V as Iu,Va as Ao,Vd as fd,W as Uu,Wa as Es,X as Nu,Xd as en,Y as Fu,Ya as Ms,Yd as ll,Z as Ou,Za as Ui,Zc as Ju,Zd as At,_ as _n,_a as Ni,_b as Js,_c as ed,a as ru,aa as us,ab as Oi,ac as xn,ae as ud,ba as ds,bb as ws,bc as er,bd as il,ca as hs,cb as bs,cc as el,cd as Je,d as iu,da as ps,db as Ts,dc as tl,dd as ut,e as is,ea as ms,eb as As,ec as at,ed as td,f as au,fa as gs,fb as Rs,ff as Wi,fg as pl,gb as ys,gd as nd,ge as dd,gf as dl,hb as Cs,hd as od,he as Dt,i as Ir,ib as Ps,id as rd,if as It,j as su,ja as Qo,jb as Ls,jd as id,k as qo,ka as wo,kb as Hi,ke as eo,kg as kr,l as Zo,la as Ci,lb as Ds,ld as tt,m as qt,ma as Pi,mb as Is,md as Bt,me as nr,n as jt,na as Nr,nb as Us,nd as j,ne as cl,ng as ml,nh as _l,o as Cn,oa as vn,ob as Ns,od as $e,oe as Hr,p as Ur,pa as Li,pb as Fs,pd as mt,q as as,qa as Hu,qb as Os,qe as or,r as ss,ra as Qn,rb as Hs,s as ls,sa as Bu,sb as Bs,sf as $i,t as lu,tb as Gs,td as ad,tf as Wt,ua as Fr,ub as ks,ud as Tt,uf as hl,v as jo,vb as zs,vf as pd,vg as gl,w as cu,wa as bt,wb as Vs,wd as an,wf as sn,x as fu,xa as Di,xb as Ws,xd as tr,xf as md,y as uu,yb as $s,yc as Ku,z as du,za as Qt,zb as Xs,zc as Yu,zd as sd}from"./game.chunk-X5TZQDMQ.js";function jd(){let e=null,n=!1,t=null,o=null;function r(i,a){o=e.requestAnimationFrame(r),t(i,a)}return{start:function(){n!==!0&&t!==null&&e!==null&&(o=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(o),n=!1},setAnimationLoop:function(i){t=i},setContext:function(i){e=i}}}function dg(e){let n=new WeakMap;function t(s,l){let c=s.array,f=s.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,f),s.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:u}}function o(s,l,c){let f=l.array,u=l.updateRanges;if(e.bindBuffer(c,s),u.length===0)e.bufferSubData(c,0,f);else{u.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<u.length;h++){let m=u[d],S=u[h];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++d,u[d]=S)}u.length=d+1;for(let h=0,m=u.length;h<m;h++){let S=u[h];e.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function i(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=n.get(s);l&&(e.deleteBuffer(l.buffer),n.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let f=n.get(s);(!f||f.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=n.get(s);if(c===void 0)n.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(c.buffer,s,l),c.version=s.version}}return{get:r,remove:i,update:a}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fg=`#define PI 3.141592653589793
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
} // validated`,Og=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hg=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i_=`#ifdef USE_ENVMAP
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f_=`PhysicalMaterial material;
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
#endif`,u_=`uniform sampler2D dfgLUT;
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
}`,d_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w_=`#if defined( USE_POINTS_UV )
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
#endif`,b_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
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
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q_=`float getShadowMask() {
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
}`,J_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pv=`uniform sampler2D t2D;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,Ev=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`uniform float scale;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define LAMBERT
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define MATCAP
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
}`,Iv=`#define NORMAL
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
}`,Uv=`#define NORMAL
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
}`,Nv=`#define PHONG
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
}`,Fv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,Hv=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Wv=`uniform vec3 color;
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
}`,$v=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:hg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:_g,alphatest_pars_fragment:vg,aomap_fragment:xg,aomap_pars_fragment:Sg,batching_pars_vertex:Eg,batching_vertex:Mg,begin_vertex:wg,beginnormal_vertex:bg,bsdfs:Tg,iridescence_fragment:Ag,bumpmap_pars_fragment:Rg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ig,color_pars_vertex:Ug,color_vertex:Ng,common:Fg,cube_uv_reflection_fragment:Og,defaultnormal_vertex:Hg,displacementmap_pars_vertex:Bg,displacementmap_vertex:Gg,emissivemap_fragment:kg,emissivemap_pars_fragment:zg,colorspace_fragment:Vg,colorspace_pars_fragment:Wg,envmap_fragment:$g,envmap_common_pars_fragment:Xg,envmap_pars_fragment:Kg,envmap_pars_vertex:Yg,envmap_physical_pars_fragment:i_,envmap_vertex:qg,fog_vertex:Zg,fog_pars_vertex:jg,fog_fragment:Qg,fog_pars_fragment:Jg,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:o_,lights_pars_begin:r_,lights_toon_fragment:a_,lights_toon_pars_fragment:s_,lights_phong_fragment:l_,lights_phong_pars_fragment:c_,lights_physical_fragment:f_,lights_physical_pars_fragment:u_,lights_fragment_begin:d_,lights_fragment_maps:h_,lights_fragment_end:p_,lightprobes_pars_fragment:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:__,logdepthbuf_pars_vertex:v_,logdepthbuf_vertex:x_,map_fragment:S_,map_pars_fragment:E_,map_particle_fragment:M_,map_particle_pars_fragment:w_,metalnessmap_fragment:b_,metalnessmap_pars_fragment:T_,morphinstance_vertex:A_,morphcolor_vertex:R_,morphnormal_vertex:y_,morphtarget_pars_vertex:C_,morphtarget_vertex:P_,normal_fragment_begin:L_,normal_fragment_maps:D_,normal_pars_fragment:I_,normal_pars_vertex:U_,normal_vertex:N_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:G_,opaque_fragment:k_,packing:z_,premultiplied_alpha_fragment:V_,project_vertex:W_,dithering_fragment:$_,dithering_pars_fragment:X_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:q_,shadowmap_pars_vertex:Z_,shadowmap_vertex:j_,shadowmask_pars_fragment:Q_,skinbase_vertex:J_,skinning_pars_vertex:ev,skinning_vertex:tv,skinnormal_vertex:nv,specularmap_fragment:ov,specularmap_pars_fragment:rv,tonemapping_fragment:iv,tonemapping_pars_fragment:av,transmission_fragment:sv,transmission_pars_fragment:lv,uv_pars_fragment:cv,uv_pars_vertex:fv,uv_vertex:uv,worldpos_vertex:dv,background_vert:hv,background_frag:pv,backgroundCube_vert:mv,backgroundCube_frag:gv,cube_vert:_v,cube_frag:vv,depth_vert:xv,depth_frag:Sv,distance_vert:Ev,distance_frag:Mv,equirect_vert:wv,equirect_frag:bv,linedashed_vert:Tv,linedashed_frag:Av,meshbasic_vert:Rv,meshbasic_frag:yv,meshlambert_vert:Cv,meshlambert_frag:Pv,meshmatcap_vert:Lv,meshmatcap_frag:Dv,meshnormal_vert:Iv,meshnormal_frag:Uv,meshphong_vert:Nv,meshphong_frag:Fv,meshphysical_vert:Ov,meshphysical_frag:Hv,meshtoon_vert:Bv,meshtoon_frag:Gv,points_vert:kv,points_frag:zv,shadow_vert:Vv,shadow_frag:Wv,sprite_vert:$v,sprite_frag:Xv},de={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new j},probesMax:{value:new j},probesResolution:{value:new j}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ln={basic:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Wt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Wt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Wt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ye(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Wt([de.points,de.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Wt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Wt([de.common,de.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Wt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Wt([de.sprite,de.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:Wt([de.common,de.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:Wt([de.lights,de.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};ln.physical={uniforms:Wt([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Yi={r:0,b:0,g:0},Kv=new Gt,Qd=new $e;Qd.set(-1,0,0,0,1,0,0,0,1);function Yv(e,n,t,o,r,i){let a=new ye(0),s=r===!0?0:1,l,c,f=null,u=0,d=null;function h(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let v=x.backgroundBlurriness>0;E=n.get(E,v)}return E}function m(x){let E=!1,v=h(x);v===null?g(a,s):v&&v.isColor&&(g(v,1),E=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,i):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,i),(e.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(x,E){let v=h(E);v&&(v.isCubeTexture||v.mapping===Nr)?(c===void 0&&(c=new Dt(new Vi(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:$i(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qd),c.material.toneMapped=mt.getTransfer(v.colorSpace)!==at,(f!==v||u!==v.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new It(2,2),new sn({name:"BackgroundMaterial",uniforms:$i(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Zo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=mt.getTransfer(v.colorSpace)!==at,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=e.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,E){x.getRGB(Yi,hl(e)),t.buffers.color.setClear(Yi.r,Yi.g,Yi.b,E,i)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),s=E,g(a,s)},getClearAlpha:function(){return s},setClearAlpha:function(x){s=x,g(a,s)},render:m,addToRenderList:S,dispose:p}}function qv(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),o={},r=d(null),i=r,a=!1;function s(C,D,I,L,N){let B=!1,O=u(C,L,I,D);i!==O&&(i=O,c(i.object)),B=h(C,L,I,N),B&&m(C,L,I,N),N!==null&&n.update(N,e.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(C,D,I,L),N!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(N).buffer))}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function f(C){return e.deleteVertexArray(C)}function u(C,D,I,L){let N=L.wireframe===!0,B=o[D.id];B===void 0&&(B={},o[D.id]=B);let O=C.isInstancedMesh===!0?C.id:0,$=B[O];$===void 0&&($={},B[O]=$);let G=$[I.id];G===void 0&&(G={},$[I.id]=G);let K=G[N];return K===void 0&&(K=d(l()),G[N]=K),K}function d(C){let D=[],I=[],L=[];for(let N=0;N<t;N++)D[N]=0,I[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:L,object:C,attributes:{},index:null}}function h(C,D,I,L){let N=i.attributes,B=D.attributes,O=0,$=I.getAttributes();for(let G in $)if($[G].location>=0){let q=N[G],ae=B[G];if(ae===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),q===void 0||q.attribute!==ae||ae&&q.data!==ae.data)return!0;O++}return i.attributesNum!==O||i.index!==L}function m(C,D,I,L){let N={},B=D.attributes,O=0,$=I.getAttributes();for(let G in $)if($[G].location>=0){let q=B[G];q===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let ae={};ae.attribute=q,q&&q.data&&(ae.data=q.data),N[G]=ae,O++}i.attributes=N,i.attributesNum=O,i.index=L}function S(){let C=i.newAttributes;for(let D=0,I=C.length;D<I;D++)C[D]=0}function g(C){p(C,0)}function p(C,D){let I=i.newAttributes,L=i.enabledAttributes,N=i.attributeDivisors;I[C]=1,L[C]===0&&(e.enableVertexAttribArray(C),L[C]=1),N[C]!==D&&(e.vertexAttribDivisor(C,D),N[C]=D)}function x(){let C=i.newAttributes,D=i.enabledAttributes;for(let I=0,L=D.length;I<L;I++)D[I]!==C[I]&&(e.disableVertexAttribArray(I),D[I]=0)}function E(C,D,I,L,N,B,O){O===!0?e.vertexAttribIPointer(C,D,I,N,B):e.vertexAttribPointer(C,D,I,L,N,B)}function v(C,D,I,L){S();let N=L.attributes,B=I.getAttributes(),O=D.defaultAttributeValues;for(let $ in B){let G=B[$];if(G.location>=0){let K=N[$];if(K===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let q=K.normalized,ae=K.itemSize,re=n.get(K);if(re===void 0)continue;let Le=re.buffer,Ue=re.type,He=re.bytesPerElement,Y=Ue===e.INT||Ue===e.UNSIGNED_INT||K.gpuType===_s;if(K.isInterleavedBufferAttribute){let te=K.data,xe=te.stride,Ne=K.offset;if(te.isInstancedInterleavedBuffer){for(let se=0;se<G.locationSize;se++)p(G.location+se,te.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let se=0;se<G.locationSize;se++)g(G.location+se);e.bindBuffer(e.ARRAY_BUFFER,Le);for(let se=0;se<G.locationSize;se++)E(G.location+se,ae/G.locationSize,Ue,q,xe*He,(Ne+ae/G.locationSize*se)*He,Y)}else{if(K.isInstancedBufferAttribute){for(let te=0;te<G.locationSize;te++)p(G.location+te,K.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<G.locationSize;te++)g(G.location+te);e.bindBuffer(e.ARRAY_BUFFER,Le);for(let te=0;te<G.locationSize;te++)E(G.location+te,ae/G.locationSize,Ue,q,ae*He,ae/G.locationSize*te*He,Y)}}else if(O!==void 0){let q=O[$];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(G.location,q);break;case 3:e.vertexAttrib3fv(G.location,q);break;case 4:e.vertexAttrib4fv(G.location,q);break;default:e.vertexAttrib1fv(G.location,q)}}}}x()}function M(){T();for(let C in o){let D=o[C];for(let I in D){let L=D[I];for(let N in L){let B=L[N];for(let O in B)f(B[O].object),delete B[O];delete L[N]}}delete o[C]}}function w(C){if(o[C.id]===void 0)return;let D=o[C.id];for(let I in D){let L=D[I];for(let N in L){let B=L[N];for(let O in B)f(B[O].object),delete B[O];delete L[N]}}delete o[C.id]}function A(C){for(let D in o){let I=o[D];for(let L in I){let N=I[L];if(N[C.id]===void 0)continue;let B=N[C.id];for(let O in B)f(B[O].object),delete B[O];delete N[C.id]}}}function _(C){for(let D in o){let I=o[D],L=C.isInstancedMesh===!0?C.id:0,N=I[L];if(N!==void 0){for(let B in N){let O=N[B];for(let $ in O)f(O[$].object),delete O[$];delete N[B]}delete I[L],Object.keys(I).length===0&&delete o[D]}}}function T(){y(),a=!0,i!==r&&(i=r,c(i.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:T,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:g,disableUnusedAttributes:x}}function Zv(e,n,t){let o;function r(l){o=l}function i(l,c){e.drawArrays(o,l,c),t.update(c,o,1)}function a(l,c,f){f!==0&&(e.drawArraysInstanced(o,l,c,f),t.update(c,o,f))}function s(l,c,f){if(f===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];t.update(d,o,1)}this.setMode=r,this.render=i,this.renderInstances=a,this.renderMultiDraw=s}function jv(e,n,t,o){let r;function i(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let A=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==rn&&o.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(A){let _=A===Pn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(A!==Jt&&A!==Hn&&!_&&o.convert(A)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Je("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:v,maxSamples:M,samples:w}}function Qv(e){let n=this,t=null,o=0,r=!1,i=!1,a=new ud,s=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||o!==0||r;return r=d,o=u.length,h},this.beginShadows=function(){i=!0,f(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){let m=u.clippingPlanes,S=u.clipIntersection,g=u.clipShadows,p=e.get(u);if(!r||m===null||m.length===0||i&&!g)i?f(null):c();else{let x=i?0:o,E=x*4,v=p.clippingState||null;l.value=v,v=f(m,d,E,h);for(let M=0;M!==E;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=o>0),n.numPlanes=o,n.numIntersection=0}function f(u,d,h,m){let S=u!==null?u.length:0,g=null;if(S!==0){if(g=l.value,m!==!0||g===null){let p=h+S*4,x=d.matrixWorldInverse;s.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,v=h;E!==S;++E,v+=4)a.copy(u[E]).applyMatrix4(x,s),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return n.numPlanes=S,n.numIntersection=0,g}}var ir=4,Jv=6,ex=20,tx=256,Vr=new ml,Cd=new ye,El=null,Ml=0,wl=0,bl=!1,nx=new j,Co=new j,Zi=class{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,o=.1,r=100,i={}){let{size:a=256,position:s=nx}=i;El=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,o,r,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(El,Ml,wl),this._renderer.xr.enabled=bl,n.scissorTest=!1,rr(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Qo||n.mapping===wo?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),El=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let o=t||this._allocateTargets();return this._textureToCubeUV(n,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){let n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,o={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:Pn,format:rn,colorSpace:el,depthBuffer:!1},r=Pd(n,t,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(n,t,o);let{_lodMax:i}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ox(i)),this._blurMaterial=ix(i,n,t),this._ggxMaterial=rx(i,n,t)}return r}_compileMaterial(n){let t=new Dt(new At,n);this._renderer.compile(t,Vr)}_sceneToCubeUV(n,t,o,r,i){let l=new kr(90,1,t,o),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Cd),u.toneMapping=_n,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new Vi,new dd({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,g=S.material,p=!1,x=n.background;x?x.isColor&&(g.color.copy(x),n.background=null,p=!0):(g.color.copy(Cd),p=!0);for(let E=0;E<6;E++){let v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x+f[E],i.y,i.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y+f[E],i.z)):(l.up.set(0,c[E],0),l.position.set(i.x,i.y,i.z),l.lookAt(i.x,i.y,i.z+f[E]));let M=this._cubeSize;rr(r,v*M,E>2?M:0,M,M),u.setRenderTarget(r),p&&u.render(S,l),u.render(n,l)}u.toneMapping=h,u.autoClear=d,n.background=x}_textureToCubeUV(n,t){let o=this._renderer,r=n.mapping===Qo||n.mapping===wo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let s=i.uniforms;s.envMap.value=n;let l=this._cubeSize;rr(t,0,0,3*l,2*l),o.setRenderTarget(t),o.render(a,Vr)}_applyPMREM(n){let t=this._renderer,o=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let i=1;i<r;i++)this._applyGGXFilter(n,i-1,i);t.autoClear=o}_applyGGXFilter(n,t,o){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,s=this._lodMeshes[o];s.material=a;let l=a.uniforms,c=o/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),d=c*1.25,h=u*d,{_lodMax:m}=this,S=this._sizeLods[o],g=3*S*(o>m-ir?o-m+ir:0),p=4*(this._cubeSize-S);l.envMap.value=n.texture,l.roughness.value=h,l.mipInt.value=m-t,rr(i,g,p,3*S,2*S),r.setRenderTarget(i),r.render(s,Vr),l.envMap.value=i.texture,l.roughness.value=0,l.mipInt.value=m-o,rr(n,g,p,3*S,2*S),r.setRenderTarget(n),r.render(s,Vr)}_blur(n,t,o,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(n,i,t,o,a),this._blurPass(i,n,o,o,a)}_blurPass(n,t,o,r,i){let a=this._renderer,s=this._blurMaterial,l=this._lodMeshes[r];l.material=s;let c=s.uniforms;c.envMap.value=n.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-o;let f=this._sizeLods[r],u=3*f*(r>this._lodMax-ir?r-this._lodMax+ir:0),d=4*(this._cubeSize-f);rr(t,u,d,3*f,2*f),a.setRenderTarget(t),a.render(l,Vr)}};function ox(e){let n=[],t=[],o=e,r=e-ir+1+Jv;for(let i=0;i<r;i++){let a=Math.pow(2,o);n.push(a);let s=1/(a-2),l=-s,c=1+s,f=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,h=3,m=new Float32Array(h*d*u),S=new Float32Array(h*d*u);for(let p=0;p<u;p++){let x=p%3*2/3-1,E=p>2?0:-1,v=[x,E,0,x+2/3,E,0,x+2/3,E+1,0,x,E,0,x+2/3,E+1,0,x,E+1,0];m.set(v,h*d*p);for(let M=0;M<d;M++){let w=f[M*2]*2-1,A=f[M*2+1]*2-1;p===0?Co.set(1,A,w):p===1?Co.set(-w,1,-A):p===2?Co.set(-w,A,1):p===3?Co.set(-1,A,-w):p===4?Co.set(-w,-1,A):Co.set(w,A,-1),Co.toArray(S,(p*d+M)*h)}}let g=new At;g.setAttribute("position",new Oe(m,h)),g.setAttribute("outputDirection",new Oe(S,h)),t.push(new Dt(g,null)),o>ir&&o--}return{lodMeshes:t,sizeLods:n}}function Pd(e,n,t){let o=new an(e,n,t);return o.texture.mapping=Nr,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function rr(e,n,t,o,r){e.viewport.set(n,t,o,r),e.scissor.set(n,t,o,r)}function rx(e,n,t){return new sn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:tx,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qi(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function ix(e,n,t){return new sn({name:"SphericalGaussianBlur",defines:{SAMPLES:ex,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Qi(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Ld(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qi(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Dd(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qi(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Qi(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ji=class extends an{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let o={width:n,height:n,depth:1},r=[o,o,o,o,o,o];this.texture=new fl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let o={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vi(5,5,5),i=new sn({name:"CubemapFromEquirect",uniforms:$i(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:qt,blending:Cn});i.uniforms.tEquirect.value=t;let a=new Dt(r,i),s=t.minFilter;return t.minFilter===Qt&&(t.minFilter=bt),new _d(1,10,this).update(n,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(n,t=!0,o=!0,r=!0){let i=n.getRenderTarget();for(let a=0;a<6;a++)n.setRenderTarget(this,a),n.clear(t,o,r);n.setRenderTarget(i)}};function ax(e){let n=new WeakMap,t=new WeakMap,o=null;function r(d,h=!1){return d==null?null:h?a(d):i(d)}function i(d){if(d&&d.isTexture){let h=d.mapping;if(h===Ci||h===Pi)if(n.has(d)){let m=n.get(d).texture;return s(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let S=new ji(m.height);return S.fromEquirectangularTexture(e,d),n.set(d,S),d.addEventListener("dispose",c),s(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let h=d.mapping,m=h===Ci||h===Pi,S=h===Qo||h===wo;if(m||S){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return o===null&&(o=new Zi(e)),g=m?o.fromEquirectangular(d,g):o.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||S&&x&&l(x)?(o===null&&(o=new Zi(e)),g=m?o.fromEquirectangular(d):o.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function s(d,h){return h===Ci?d.mapping=Qo:h===Pi&&(d.mapping=wo),d}function l(d){let h=0,m=6;for(let S=0;S<m;S++)d[S]!==void 0&&h++;return h===m}function c(d){let h=d.target;h.removeEventListener("dispose",c);let m=n.get(h);m!==void 0&&(n.delete(h),m.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function u(){n=new WeakMap,t=new WeakMap,o!==null&&(o.dispose(),o=null)}return{get:r,dispose:u}}function sx(e){let n={};function t(o){if(n[o]!==void 0)return n[o];let r=e.getExtension(o);return n[o]=r,r}return{has:function(o){return t(o)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(o){let r=t(o);return r===null&&td("WebGLRenderer: "+o+" extension not supported."),r}}}function lx(e,n,t,o){let r={},i=new WeakMap;function a(u){let d=u.target;d.index!==null&&n.remove(d.index);for(let m in d.attributes)n.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete r[d.id];let h=i.get(d);h&&(n.remove(h),i.delete(d)),o.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function s(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let h in d)n.update(d[h],e.ARRAY_BUFFER)}function c(u){let d=[],h=u.index,m=u.attributes.position,S=0;if(m===void 0)return;if(h!==null){let x=h.array;S=h.version;for(let E=0,v=x.length;E<v;E+=3){let M=x[E+0],w=x[E+1],A=x[E+2];d.push(M,w,w,A,A,M)}}else{let x=m.array;S=m.version;for(let E=0,v=x.length/3-1;E<v;E+=3){let M=E+0,w=E+1,A=E+2;d.push(M,w,w,A,A,M)}}let g=new(m.count>=65535?fd:cd)(d,1);g.version=S;let p=i.get(u);p&&n.remove(p),i.set(u,g)}function f(u){let d=i.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&c(u)}else c(u);return i.get(u)}return{get:s,update:l,getWireframeAttribute:f}}function cx(e,n,t){let o;function r(u){o=u}let i,a;function s(u){i=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(o,d,i,u*a),t.update(d,o,1)}function c(u,d,h){h!==0&&(e.drawElementsInstanced(o,d,i,u*a,h),t.update(d,o,h))}function f(u,d,h){if(h===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,d,0,i,u,0,h);let S=0;for(let g=0;g<h;g++)S+=d[g];t.update(S,o,1)}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function fx(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function o(i,a,s){switch(t.calls++,a){case e.TRIANGLES:t.triangles+=s*(i/3);break;case e.LINES:t.lines+=s*(i/2);break;case e.LINE_STRIP:t.lines+=s*(i-1);break;case e.LINE_LOOP:t.lines+=s*i;break;case e.POINTS:t.points+=s*i;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:o}}function ux(e,n,t){let o=new WeakMap,r=new Tt;function i(a,s,l){let c=a.morphTargetInfluences,f=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=f!==void 0?f.length:0,d=o.get(s);if(d===void 0||d.count!==u){let T=function(){A.dispose(),o.delete(s),s.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let h=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,S=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],p=s.morphAttributes.normal||[],x=s.morphAttributes.color||[],E=0;h===!0&&(E=1),m===!0&&(E=2),S===!0&&(E=3);let v=s.attributes.position.count*E,M=1;v>n.maxTextureSize&&(M=Math.ceil(v/n.maxTextureSize),v=n.maxTextureSize);let w=new Float32Array(v*M*4*u),A=new tr(w,v,M,u);A.type=Hn,A.needsUpdate=!0;let _=E*4;for(let y=0;y<u;y++){let C=g[y],D=p[y],I=x[y],L=v*M*4*y;for(let N=0;N<C.count;N++){let B=N*_;h===!0&&(r.fromBufferAttribute(C,N),w[L+B+0]=r.x,w[L+B+1]=r.y,w[L+B+2]=r.z,w[L+B+3]=0),m===!0&&(r.fromBufferAttribute(D,N),w[L+B+4]=r.x,w[L+B+5]=r.y,w[L+B+6]=r.z,w[L+B+7]=0),S===!0&&(r.fromBufferAttribute(I,N),w[L+B+8]=r.x,w[L+B+9]=r.y,w[L+B+10]=r.z,w[L+B+11]=I.itemSize===4?r.w:1)}}d={count:u,texture:A,size:new tt(v,M)},o.set(s,d),s.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,t);else{let h=0;for(let S=0;S<c.length;S++)h+=c[S];let m=s.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:i}}function dx(e,n,t,o,r){let i=new WeakMap;function a(c){let f=r.render.frame,u=c.geometry,d=n.get(c,u);if(i.get(d)!==f&&(n.update(d),i.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==f&&(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,e.ARRAY_BUFFER),i.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==f&&(h.update(),i.set(h,f))}return d}function s(){i=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),o.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:s}}var hx={[fs]:"LINEAR_TONE_MAPPING",[us]:"REINHARD_TONE_MAPPING",[ds]:"CINEON_TONE_MAPPING",[hs]:"ACES_FILMIC_TONE_MAPPING",[ms]:"AGX_TONE_MAPPING",[gs]:"NEUTRAL_TONE_MAPPING",[ps]:"CUSTOM_TONE_MAPPING"};function px(e,n,t,o,r,i){let a=new an(n,t,{type:e,depthBuffer:r,stencilBuffer:i,samples:o?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=new At;c.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new en([0,2,0,0,2,0],2));let f=new md({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Dt(c,f),d=new ml(-1,1,1,-1,0,1),h=null,m=null,S=!1,g,p=null,x=[],E=!1;this.setSize=function(v,M){a.setSize(v,M),s!==null&&s.setSize(v,M),l!==null&&l.setSize(v,M);for(let w=0;w<x.length;w++){let A=x[w];A.setSize&&A.setSize(v,M)}},this.setEffects=function(v){x=v,E=x.length>0&&x[0].isRenderPass===!0;let M=a.width,w=a.height;x.length>0&&s===null&&(s=new an(M,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new an(M,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<x.length;A++){let _=x[A];_.setSize&&_.setSize(M,w)}},this.begin=function(v,M){if(S||v.toneMapping===_n&&x.length===0)return!1;if(p=M,M!==null){let w=M.width,A=M.height;(a.width!==w||a.height!==A)&&this.setSize(w,A)}return E===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=_n,!0},this.hasRenderPass=function(){return E},this.end=function(v,M){v.toneMapping=g,S=!0;let w=a,A=s;for(let _=0;_<x.length;_++){let T=x[_];T.enabled!==!1&&(T.render(v,A,w,M),T.needsSwap!==!1&&(w=A,A=A===s?l:s))}if(h!==v.outputColorSpace||m!==v.toneMapping){h=v.outputColorSpace,m=v.toneMapping,f.defines={},mt.getTransfer(h)===at&&(f.defines.SRGB_TRANSFER="");let _=hx[m];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(p),v.render(u,d),p=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){a.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var Jd=new ad,Rl=new Gr(1,1),eh=new tr,th=new sd,nh=new fl,Id=[],Ud=[],Nd=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function sr(e,n,t){let o=e[0];if(o<=0||o>0)return e;let r=n*t,i=Id[r];if(i===void 0&&(i=new Float32Array(r),Id[r]=i),n!==0){o.toArray(i,0);for(let a=1,s=0;a!==n;++a)s+=t,e[a].toArray(i,s)}return i}function yt(e,n){if(e.length!==n.length)return!1;for(let t=0,o=e.length;t<o;t++)if(e[t]!==n[t])return!1;return!0}function Ct(e,n){for(let t=0,o=n.length;t<o;t++)e[t]=n[t]}function Ji(e,n){let t=Ud[n];t===void 0&&(t=new Int32Array(n),Ud[n]=t);for(let o=0;o!==n;++o)t[o]=e.allocateTextureUnit();return t}function mx(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function gx(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(yt(t,n))return;e.uniform2fv(this.addr,n),Ct(t,n)}}function _x(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(yt(t,n))return;e.uniform3fv(this.addr,n),Ct(t,n)}}function vx(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(yt(t,n))return;e.uniform4fv(this.addr,n),Ct(t,n)}}function xx(e,n){let t=this.cache,o=n.elements;if(o===void 0){if(yt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Ct(t,n)}else{if(yt(t,o))return;Od.set(o),e.uniformMatrix2fv(this.addr,!1,Od),Ct(t,o)}}function Sx(e,n){let t=this.cache,o=n.elements;if(o===void 0){if(yt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Ct(t,n)}else{if(yt(t,o))return;Fd.set(o),e.uniformMatrix3fv(this.addr,!1,Fd),Ct(t,o)}}function Ex(e,n){let t=this.cache,o=n.elements;if(o===void 0){if(yt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Ct(t,n)}else{if(yt(t,o))return;Nd.set(o),e.uniformMatrix4fv(this.addr,!1,Nd),Ct(t,o)}}function Mx(e,n){let t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function wx(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(yt(t,n))return;e.uniform2iv(this.addr,n),Ct(t,n)}}function bx(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(yt(t,n))return;e.uniform3iv(this.addr,n),Ct(t,n)}}function Tx(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(yt(t,n))return;e.uniform4iv(this.addr,n),Ct(t,n)}}function Ax(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Rx(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(yt(t,n))return;e.uniform2uiv(this.addr,n),Ct(t,n)}}function yx(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(yt(t,n))return;e.uniform3uiv(this.addr,n),Ct(t,n)}}function Cx(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(yt(t,n))return;e.uniform4uiv(this.addr,n),Ct(t,n)}}function Px(e,n,t){let o=this.cache,r=t.allocateTextureUnit();o[0]!==r&&(e.uniform1i(this.addr,r),o[0]=r);let i;this.type===e.SAMPLER_2D_SHADOW?(Rl.compareFunction=t.isReversedDepthBuffer()?ki:Gi,i=Rl):i=Jd,t.setTexture2D(n||i,r)}function Lx(e,n,t){let o=this.cache,r=t.allocateTextureUnit();o[0]!==r&&(e.uniform1i(this.addr,r),o[0]=r),t.setTexture3D(n||th,r)}function Dx(e,n,t){let o=this.cache,r=t.allocateTextureUnit();o[0]!==r&&(e.uniform1i(this.addr,r),o[0]=r),t.setTextureCube(n||nh,r)}function Ix(e,n,t){let o=this.cache,r=t.allocateTextureUnit();o[0]!==r&&(e.uniform1i(this.addr,r),o[0]=r),t.setTexture2DArray(n||eh,r)}function Ux(e){switch(e){case 5126:return mx;case 35664:return gx;case 35665:return _x;case 35666:return vx;case 35674:return xx;case 35675:return Sx;case 35676:return Ex;case 5124:case 35670:return Mx;case 35667:case 35671:return wx;case 35668:case 35672:return bx;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return yx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ix}}function Nx(e,n){e.uniform1fv(this.addr,n)}function Fx(e,n){let t=sr(n,this.size,2);e.uniform2fv(this.addr,t)}function Ox(e,n){let t=sr(n,this.size,3);e.uniform3fv(this.addr,t)}function Hx(e,n){let t=sr(n,this.size,4);e.uniform4fv(this.addr,t)}function Bx(e,n){let t=sr(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Gx(e,n){let t=sr(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function kx(e,n){let t=sr(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function zx(e,n){e.uniform1iv(this.addr,n)}function Vx(e,n){e.uniform2iv(this.addr,n)}function Wx(e,n){e.uniform3iv(this.addr,n)}function $x(e,n){e.uniform4iv(this.addr,n)}function Xx(e,n){e.uniform1uiv(this.addr,n)}function Kx(e,n){e.uniform2uiv(this.addr,n)}function Yx(e,n){e.uniform3uiv(this.addr,n)}function qx(e,n){e.uniform4uiv(this.addr,n)}function Zx(e,n,t){let o=this.cache,r=n.length,i=Ji(t,r);yt(o,i)||(e.uniform1iv(this.addr,i),Ct(o,i));let a;this.type===e.SAMPLER_2D_SHADOW?a=Rl:a=Jd;for(let s=0;s!==r;++s)t.setTexture2D(n[s]||a,i[s])}function jx(e,n,t){let o=this.cache,r=n.length,i=Ji(t,r);yt(o,i)||(e.uniform1iv(this.addr,i),Ct(o,i));for(let a=0;a!==r;++a)t.setTexture3D(n[a]||th,i[a])}function Qx(e,n,t){let o=this.cache,r=n.length,i=Ji(t,r);yt(o,i)||(e.uniform1iv(this.addr,i),Ct(o,i));for(let a=0;a!==r;++a)t.setTextureCube(n[a]||nh,i[a])}function Jx(e,n,t){let o=this.cache,r=n.length,i=Ji(t,r);yt(o,i)||(e.uniform1iv(this.addr,i),Ct(o,i));for(let a=0;a!==r;++a)t.setTexture2DArray(n[a]||eh,i[a])}function eS(e){switch(e){case 5126:return Nx;case 35664:return Fx;case 35665:return Ox;case 35666:return Hx;case 35674:return Bx;case 35675:return Gx;case 35676:return kx;case 5124:case 35670:return zx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return $x;case 5125:return Xx;case 36294:return Kx;case 36295:return Yx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return Jx}}var yl=class{constructor(n,t,o){this.id=n,this.addr=o,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},Cl=class{constructor(n,t,o){this.id=n,this.addr=o,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eS(t.type)}},Pl=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,o){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let s=r[i];s.setValue(n,t[s.id],o)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function Hd(e,n){e.seq.push(n),e.map[n.id]=n}function tS(e,n,t){let o=e.name,r=o.length;for(Tl.lastIndex=0;;){let i=Tl.exec(o),a=Tl.lastIndex,s=i[1],l=i[2]==="]",c=i[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===r){Hd(t,c===void 0?new yl(s,e,n):new Cl(s,e,n));break}else{let u=t.map[s];u===void 0&&(u=new Pl(s),Hd(t,u)),t=u}}}var ar=class{constructor(n,t){this.seq=[],this.map={};let o=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<o;++a){let s=n.getActiveUniform(t,a),l=n.getUniformLocation(t,s.name);tS(s,l,this)}let r=[],i=[];for(let a of this.seq)a.type===n.SAMPLER_2D_SHADOW||a.type===n.SAMPLER_CUBE_SHADOW||a.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(a):i.push(a);r.length>0&&(this.seq=r.concat(i))}setValue(n,t,o,r){let i=this.map[t];i!==void 0&&i.setValue(n,o,r)}setOptional(n,t,o){let r=t[o];r!==void 0&&this.setValue(n,o,r)}static upload(n,t,o,r){for(let i=0,a=t.length;i!==a;++i){let s=t[i],l=o[s.id];l.needsUpdate!==!1&&s.setValue(n,l.value,r)}}static seqWithValue(n,t){let o=[];for(let r=0,i=n.length;r!==i;++r){let a=n[r];a.id in t&&o.push(a)}return o}};function Bd(e,n,t){let o=e.createShader(n);return e.shaderSource(o,t),e.compileShader(o),o}var nS=37297,oS=0;function rS(e,n){let t=e.split(`
`),o=[],r=Math.max(n-6,0),i=Math.min(n+6,t.length);for(let a=r;a<i;a++){let s=a+1;o.push(`${s===n?">":" "} ${s}: ${t[a]}`)}return o.join(`
`)}var Gd=new $e;function iS(e){mt._getMatrix(Gd,mt.workingColorSpace,e);let n=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(e)){case tl:return[n,"LinearTransferOETF"];case at:return[n,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function kd(e,n,t){let o=e.getShaderParameter(n,e.COMPILE_STATUS),i=(e.getShaderInfoLog(n)||"").trim();if(o&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+i+`

`+rS(e.getShaderSource(n),s)}else return i}function aS(e,n){let t=iS(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var sS={[fs]:"Linear",[us]:"Reinhard",[ds]:"Cineon",[hs]:"ACESFilmic",[ms]:"AgX",[gs]:"Neutral",[ps]:"Custom"};function lS(e,n){let t=sS[n];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qi=new j;function cS(){mt.getLuminanceCoefficients(qi);let e=qi.x.toFixed(4),n=qi.y.toFixed(4),t=qi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fS(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function uS(e){let n=[];for(let t in e){let o=e[t];o!==!1&&n.push("#define "+t+" "+o)}return n.join(`
`)}function dS(e,n){let t={},o=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<o;r++){let i=e.getActiveAttrib(n,r),a=i.name,s=1;i.type===e.FLOAT_MAT2&&(s=2),i.type===e.FLOAT_MAT3&&(s=3),i.type===e.FLOAT_MAT4&&(s=4),t[a]={type:i.type,location:e.getAttribLocation(n,a),locationSize:s}}return t}function $r(e){return e!==""}function zd(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Vd(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var hS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(e){return e.replace(hS,mS)}var pS=new Map;function mS(e,n){let t=De[n];if(t===void 0){let o=pS.get(n);if(o!==void 0)t=De[o],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,o);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">")}return Ll(t)}var gS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(e){return e.replace(gS,_S)}function _S(e,n,t,o){let r="";for(let i=parseInt(n);i<parseInt(t);i++)r+=o.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return r}function $d(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var vS={[Ir]:"SHADOWMAP_TYPE_PCF",[qo]:"SHADOWMAP_TYPE_VSM"};function xS(e){return vS[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SS={[Qo]:"ENVMAP_TYPE_CUBE",[wo]:"ENVMAP_TYPE_CUBE",[Nr]:"ENVMAP_TYPE_CUBE_UV"};function ES(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":SS[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var MS={[wo]:"ENVMAP_MODE_REFRACTION"};function wS(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":MS[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bS={[Nu]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function TS(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":bS[e.combine]||"ENVMAP_BLENDING_NONE"}function AS(e){let n=e.envMapCubeUVHeight;if(n===null)return null;let t=Math.log2(n)-2,o=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:o,maxMip:t}}function RS(e,n,t,o){let r=e.getContext(),i=t.defines,a=t.vertexShader,s=t.fragmentShader,l=xS(t),c=ES(t),f=wS(t),u=TS(t),d=AS(t),h=fS(t),m=uS(i),S=r.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($r).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($r).join(`
`),p.length>0&&(p+=`
`)):(g=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_n?"#define TONE_MAPPING":"",t.toneMapping!==_n?De.tonemapping_pars_fragment:"",t.toneMapping!==_n?lS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,aS("linearToOutputTexel",t.outputColorSpace),cS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),a=Ll(a),a=zd(a,t),a=Vd(a,t),s=Ll(s),s=zd(s,t),s=Vd(s,t),a=Wd(a),s=Wd(s),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=x+g+a,v=x+p+s,M=Bd(r,r.VERTEX_SHADER,E),w=Bd(r,r.FRAGMENT_SHADER,v);r.attachShader(S,M),r.attachShader(S,w),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function A(C){if(e.debug.checkShaderErrors){let D=r.getProgramInfoLog(S)||"",I=r.getShaderInfoLog(M)||"",L=r.getShaderInfoLog(w)||"",N=D.trim(),B=I.trim(),O=L.trim(),$=!0,G=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,S,M,w);else{let K=kd(r,M,"vertex"),q=kd(r,w,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+K+`
`+q)}else N!==""?Je("WebGLProgram: Program Info Log:",N):(B===""||O==="")&&(G=!1);G&&(C.diagnostics={runnable:$,programLog:N,vertexShader:{log:B,prefix:g},fragmentShader:{log:O,prefix:p}})}r.deleteShader(M),r.deleteShader(w),_=new ar(r,S),T=dS(r,S)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(S,nS)),y},this.destroy=function(){o.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oS++,this.cacheKey=n,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=w,this}var yS=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,o){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let o of t)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,o=t.get(n);return o===void 0&&(o=new Set,t.set(n,o)),o}_getShaderStage(n){let t=this.shaderCache,o=t.get(n);return o===void 0&&(o=new Il(n),t.set(n,o)),o}},Il=class{constructor(n){this.id=yS++,this.code=n,this.usedTimes=0}};function CS(e){return e===Ao||e===Hi||e===Bi}function PS(e,n,t,o,r,i){let a=new ld,s=new Dl,l=new Set,c=[],f=new Map,u=o.logarithmicDepthBuffer,d=o.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function S(_,T,y,C,D,I){let L=C.fog,N=D.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=n.get(_.envMap||B,O),G=$&&$.mapping===Nr?$.image.height:null,K=h[_.type];_.precision!==null&&(d=o.getMaxPrecision(_.precision),d!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ae=q!==void 0?q.length:0,re=0;N.morphAttributes.position!==void 0&&(re=1),N.morphAttributes.normal!==void 0&&(re=2),N.morphAttributes.color!==void 0&&(re=3);let Le,Ue,He,Y;if(K){let ct=ln[K];Le=ct.vertexShader,Ue=ct.fragmentShader}else{Le=_.vertexShader,Ue=_.fragmentShader;let ct=s.getVertexShaderStage(_),je=s.getFragmentShaderStage(_);s.update(_,ct,je),He=ct.id,Y=je.id}let te=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,ke=!!_.map,Rt=!!_.matcap,ze=!!$,qe=!!_.aoMap,lt=!!_.lightMap,We=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,Lt=!!_.displacementMap,Kt=!!_.emissiveMap,_t=!!_.metalnessMap,Et=!!_.roughnessMap,H=_.anisotropy>0,Ot=_.clearcoat>0,et=_.dispersion>0,P=_.retroreflectivity>0,b=_.iridescence>0,k=_.sheen>0,W=_.transmission>0,Z=H&&!!_.anisotropyMap,oe=Ot&&!!_.clearcoatMap,ie=Ot&&!!_.clearcoatNormalMap,Q=Ot&&!!_.clearcoatRoughnessMap,ee=b&&!!_.iridescenceMap,le=b&&!!_.iridescenceThicknessMap,be=k&&!!_.sheenColorMap,he=k&&!!_.sheenRoughnessMap,ce=!!_.specularMap,Te=!!_.specularColorMap,Re=!!_.specularIntensityMap,Fe=W&&!!_.transmissionMap,F=W&&!!_.thicknessMap,fe=!!_.gradientMap,J=!!_.alphaMap,ue=_.alphaTest>0,ge=!!_.alphaHash,ne=!!_.extensions,Ae=_n;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let Me={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:Ue,defines:_.defines,customVertexShaderID:He,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:Rt,envMap:ze,envMapMode:ze&&$.mapping,envMapCubeUVHeight:G,aoMap:qe,lightMap:lt,bumpMap:We,normalMap:pt,displacementMap:Lt,emissiveMap:Kt,normalMapObjectSpace:pt&&_.normalMapType===Xu,normalMapTangentSpace:pt&&_.normalMapType===Js,packedNormalMap:pt&&_.normalMapType===Js&&CS(_.normalMap.format),metalnessMap:_t,roughnessMap:Et,anisotropy:H,anisotropyMap:Z,clearcoat:Ot,clearcoatMap:oe,clearcoatNormalMap:ie,clearcoatRoughnessMap:Q,dispersion:et,retroreflection:P,iridescence:b,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:k,sheenColorMap:be,sheenRoughnessMap:he,specularMap:ce,specularColorMap:Te,specularIntensityMap:Re,transmission:W,transmissionMap:Fe,thicknessMap:F,gradientMap:fe,opaque:_.transparent===!1&&_.blending===Ur&&_.alphaToCoverage===!1,alphaMap:J,alphaTest:ue,alphaHash:ge,combine:_.combine,mapUv:ke&&m(_.map.channel),aoMapUv:qe&&m(_.aoMap.channel),lightMapUv:lt&&m(_.lightMap.channel),bumpMapUv:We&&m(_.bumpMap.channel),normalMapUv:pt&&m(_.normalMap.channel),displacementMapUv:Lt&&m(_.displacementMap.channel),emissiveMapUv:Kt&&m(_.emissiveMap.channel),metalnessMapUv:_t&&m(_.metalnessMap.channel),roughnessMapUv:Et&&m(_.roughnessMap.channel),anisotropyMapUv:Z&&m(_.anisotropyMap.channel),clearcoatMapUv:oe&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:he&&m(_.sheenRoughnessMap.channel),specularMapUv:ce&&m(_.specularMap.channel),specularColorMapUv:Te&&m(_.specularColorMap.channel),specularIntensityMapUv:Re&&m(_.specularIntensityMap.channel),transmissionMapUv:Fe&&m(_.transmissionMap.channel),thicknessMapUv:F&&m(_.thicknessMap.channel),alphaMapUv:J&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pt||H),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(ke||J),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:re,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:Kt&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function g(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let y in _.defines)T.push(y),T.push(_.defines[y]);return _.isRawShaderMaterial===!1&&(p(T,_),x(T,_),T.push(e.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function x(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function E(_){let T=h[_.type],y;if(T){let C=ln[T];y=pd.clone(C.uniforms)}else y=_.uniforms;return y}function v(_,T){let y=f.get(T);return y!==void 0?++y.usedTimes:(y=new RS(e,T,_,r),c.push(y),f.set(T,y)),y}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function w(_){s.remove(_)}function A(){s.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:E,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:A}}function LS(){let e=new WeakMap;function n(a){return e.has(a)}function t(a){let s=e.get(a);return s===void 0&&(s={},e.set(a,s)),s}function o(a){e.delete(a)}function r(a,s,l){e.get(a)[s]=l}function i(){e=new WeakMap}return{has:n,get:t,remove:o,update:r,dispose:i}}function DS(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function Xd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Kd(){let e=[],n=0,t=[],o=[],r=[];function i(){n=0,t.length=0,o.length=0,r.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function s(d,h,m,S,g,p){let x=e[n];return x===void 0?(x={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:p},e[n]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=m,x.materialVariant=a(d),x.groupOrder=S,x.renderOrder=d.renderOrder,x.z=g,x.group=p),n++,x}function l(d,h,m,S,g,p,x){x.reversedDepth===!0&&(g=-g);let E=s(d,h,m,S,g,p);m.transmission>0?o.push(E):m.transparent===!0?r.push(E):t.push(E)}function c(d,h,m,S,g,p){let x=s(d,h,m,S,g,p);m.transmission>0?o.unshift(x):m.transparent===!0?r.unshift(x):t.unshift(x)}function f(d,h){t.length>1&&t.sort(d||DS),o.length>1&&o.sort(h||Xd),r.length>1&&r.sort(h||Xd)}function u(){for(let d=n,h=e.length;d<h;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:o,transparent:r,init:i,push:l,unshift:c,finish:u,sort:f}}function IS(){let e=new WeakMap;function n(o,r){let i=e.get(o),a;return i===void 0?(a=new Kd,e.set(o,[a])):r>=i.length?(a=new Kd,i.push(a)):a=i[r],a}function t(){e=new WeakMap}return{get:n,dispose:t}}function US(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new ye};break;case"SpotLight":t={position:new j,direction:new j,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new j,halfWidth:new j,halfHeight:new j};break}return e[n.id]=t,t}}}function NS(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var FS=0;function OS(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function HS(e){let n=new US,t=NS(),o={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)o.probe.push(new j);let r=new j,i=new Gt,a=new Gt;function s(c){let f=0,u=0,d=0;for(let D=0;D<9;D++)o.probe[D].set(0,0,0);let h=0,m=0,S=0,g=0,p=0,x=0,E=0,v=0,M=0,w=0,A=0,_=0,T=0,y=0;c.sort(OS);for(let D=0,I=c.length;D<I;D++){let L=c[D],N=L.color,B=L.intensity,O=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ao?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=N.r*B,u+=N.g*B,d+=N.b*B;else if(L.isLightProbe){for(let G=0;G<9;G++)o.probe[G].addScaledVector(L.sh.coefficients[G],B);y++}else if(L.isSunLight){let G=n.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,q=t.get(L);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),o.sunShadow[m]=q,o.sunShadowMap[m]=$;let ae=K.getViewportCount();for(let re=0;re<ae;re++)o.sunShadowMatrix[S+re]=K.getMatrix(re),o.sunShadowCascade[S+re]=K._cascadeData[re];S+=ae,m++}o.sun[h]=G,h++}else if(L.isDirectionalLight){let G=n.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,q=t.get(L);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,o.directionalShadow[g]=q,o.directionalShadowMap[g]=$,o.directionalShadowMatrix[g]=L.shadow.matrix,M++}o.directional[g]=G,g++}else if(L.isSpotLight){let G=n.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(N).multiplyScalar(B),G.distance=O,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,o.spot[x]=G;let K=L.shadow;if(L.map&&(o.spotLightMap[_]=L.map,_++,K.updateMatrices(L),L.castShadow&&T++),o.spotLightMatrix[x]=K.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,o.spotShadow[x]=q,o.spotShadowMap[x]=$,A++}x++}else if(L.isRectAreaLight){let G=n.get(L);G.color.copy(N).multiplyScalar(B),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),o.rectArea[E]=G,E++}else if(L.isPointLight){let G=n.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let K=L.shadow,q=t.get(L);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,q.shadowCameraNear=K.camera.near,q.shadowCameraFar=K.camera.far,o.pointShadow[p]=q,o.pointShadowMap[p]=$,o.pointShadowMatrix[p]=L.shadow.matrix,w++}o.point[p]=G,p++}else if(L.isHemisphereLight){let G=n.get(L);G.skyColor.copy(L.color).multiplyScalar(B),G.groundColor.copy(L.groundColor).multiplyScalar(B),o.hemi[v]=G,v++}}E>0&&(e.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=de.LTC_FLOAT_1,o.rectAreaLTC2=de.LTC_FLOAT_2):(o.rectAreaLTC1=de.LTC_HALF_1,o.rectAreaLTC2=de.LTC_HALF_2)),o.ambient[0]=f,o.ambient[1]=u,o.ambient[2]=d;let C=o.hash;(C.sunLength!==h||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==E||C.hemiLength!==v||C.numSunShadows!==m||C.numDirectionalShadows!==M||C.numPointShadows!==w||C.numSpotShadows!==A||C.numSpotMaps!==_||C.numLightProbes!==y)&&(o.sun.length=h,o.directional.length=g,o.spot.length=x,o.rectArea.length=E,o.point.length=p,o.hemi.length=v,o.sunShadow.length=m,o.sunShadowMap.length=m,o.sunShadowMatrix.length=S,o.sunShadowCascade.length=S,o.directionalShadow.length=M,o.directionalShadowMap.length=M,o.directionalShadowMatrix.length=M,o.pointShadow.length=w,o.pointShadowMap.length=w,o.pointShadowMatrix.length=w,o.spotShadow.length=A,o.spotShadowMap.length=A,o.spotLightMatrix.length=A+_-T,o.spotLightMap.length=_,o.numSpotLightShadowsWithMaps=T,o.numLightProbes=y,C.sunLength=h,C.directionalLength=g,C.pointLength=p,C.spotLength=x,C.rectAreaLength=E,C.hemiLength=v,C.numSunShadows=m,C.numDirectionalShadows=M,C.numPointShadows=w,C.numSpotShadows=A,C.numSpotMaps=_,C.numLightProbes=y,o.version=FS++)}function l(c,f){let u=0,d=0,h=0,m=0,S=0,g=0,p=f.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let v=c[x];if(v.isSunLight){let M=o.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let M=o.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),d++}else if(v.isSpotLight){let M=o.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let M=o.rectArea[S];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),a.identity(),i.copy(v.matrixWorld),i.premultiply(p),a.extractRotation(i),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),S++}else if(v.isPointLight){let M=o.point[h];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),h++}else if(v.isHemisphereLight){let M=o.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:s,setupView:l,state:o}}function Yd(e){let n=new HS(e),t=[],o=[],r=[];function i(d){u.camera=d,t.length=0,o.length=0,r.length=0}function a(d){t.push(d)}function s(d){o.push(d)}function l(d){r.push(d)}function c(){n.setup(t)}function f(d){n.setupView(t,d)}let u={lightsArray:t,shadowsArray:o,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:u,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:s,pushLightProbeGrid:l}}function BS(e){let n=new WeakMap;function t(r,i=0){let a=n.get(r),s;return a===void 0?(s=new Yd(e),n.set(r,[s])):i>=a.length?(s=new Yd(e),a.push(s)):s=a[i],s}function o(){n=new WeakMap}return{get:t,dispose:o}}var GS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kS=`uniform sampler2D shadow_pass;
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
}`,zS=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],VS=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],qd=new Gt,Wr=new j,Al=new j;function WS(e,n,t){let o=new Hr,r=new tt,i=new tt,a=new Tt,s=new Xi,l=new gd,c={},f=t.maxTextureSize,u={[Zo]:qt,[qt]:Zo,[jt]:jt},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:GS,fragmentShader:kS}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Dt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let p=this.type;this.render=function(w,A,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===su&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let T=e.getRenderTarget(),y=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),D=e.state;D.setBlending(Cn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=p!==this.type;I&&A.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=w.length;L<N;L++){let B=w[L],O=B.shadow;if(O===void 0){Je("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let $=O.getFrameExtents();r.multiply($),i.copy(O.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(i.x=Math.floor(f/$.x),r.x=i.x*$.x,O.mapSize.x=i.x),r.y>f&&(i.y=Math.floor(f/$.y),r.y=i.y*$.y,O.mapSize.y=i.y));let G=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===qo){if(B.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new an(r.x,r.y,{format:Ao,type:Pn,minFilter:bt,magFilter:bt,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Gr(r.x,r.y,Hn),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=bo,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qn,O.map.depthTexture.magFilter=Qn}else B.isPointLight?(O.map=new ji(r.x),O.map.depthTexture=new hd(r.x,Jn)):(O.map=new an(r.x,r.y),O.map.depthTexture=new Gr(r.x,r.y,Jn)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=bo,this.type===Ir?(O.map.depthTexture.compareFunction=G?ki:Gi,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qn,O.map.depthTexture.magFilter=Qn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let K=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,_);for(let q=0;q<K;q++){let ae=O.getCamera(q);if(B.isPointLight){let re=O.camera,Le=O.matrix,Ue=B.distance||re.far;Ue!==re.far&&(re.far=Ue,re.updateProjectionMatrix()),Wr.setFromMatrixPosition(B.matrixWorld),re.position.copy(Wr),Al.copy(re.position),Al.add(zS[q]),re.up.copy(VS[q]),re.lookAt(Al),re.updateMatrixWorld(),Le.makeTranslation(-Wr.x,-Wr.y,-Wr.z),qd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),O._frustum.setFromProjectionMatrix(qd,re.coordinateSystem,re.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,q),e.clear();else{q===0&&(e.setRenderTarget(O.map),e.clear());let re=O.getViewport(q);a.set(i.x*re.x,i.y*re.y,i.x*re.z,i.y*re.w),D.viewport(a)}o=O.getFrustum(q),v(A,_,ae,B,this.type)}O.isPointLightShadow!==!0&&this.type===qo&&x(O,_),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(T,y,C)};function x(w,A){let _=n.update(S);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new an(r.x,r.y,{format:Ao,type:Pn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(A,null,_,d,S,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(A,null,_,h,S,null)}function E(w,A,_,T){let y=null,C=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=_.isPointLight===!0?l:s,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=y.uuid,I=A.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let N=L[I];N===void 0&&(N=y.clone(),L[I]=N,A.addEventListener("dispose",M)),y=N}if(y.visible=A.visible,y.wireframe=A.wireframe,T===qo?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,_.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=e.properties.get(y);D.light=_}return y}function v(w,A,_,T,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===qo)&&(!w.frustumCulled||w.intersectsFrustum(o))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let I=n.update(w),L=w.material;if(Array.isArray(L)){let N=I.groups;for(let B=0,O=N.length;B<O;B++){let $=N[B],G=L[$.materialIndex];if(G&&G.visible){let K=E(w,G,T,y);w.onBeforeShadow(e,w,A,_,I,K,$),e.renderBufferDirect(_,null,I,K,w,$),w.onAfterShadow(e,w,A,_,I,K,$)}}}else if(L.visible){let N=E(w,L,T,y);w.onBeforeShadow(e,w,A,_,I,N,null),e.renderBufferDirect(_,null,I,N,w,null),w.onAfterShadow(e,w,A,_,I,N,null)}}let D=w.children;for(let I=0,L=D.length;I<L;I++)v(D[I],A,_,T,y)}function M(w){w.target.removeEventListener("dispose",M);for(let _ in c){let T=c[_],y=w.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}function $S(e,n){function t(){let F=!1,fe=new Tt,J=null,ue=new Tt(0,0,0,0);return{setMask:function(ge){J!==ge&&!F&&(e.colorMask(ge,ge,ge,ge),J=ge)},setLocked:function(ge){F=ge},setClear:function(ge,ne,Ae,Me,ct){ct===!0&&(ge*=Me,ne*=Me,Ae*=Me),fe.set(ge,ne,Ae,Me),ue.equals(fe)===!1&&(e.clearColor(ge,ne,Ae,Me),ue.copy(fe))},reset:function(){F=!1,J=null,ue.set(-1,0,0,0)}}}function o(){let F=!1,fe=!1,J=null,ue=null,ge=null;return{setReversed:function(ne){if(fe!==ne){let Ae=n.get("EXT_clip_control");ne?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),fe=ne;let Me=ge;ge=null,this.setClear(Me)}},getReversed:function(){return fe},setTest:function(ne){ne?te(e.DEPTH_TEST):xe(e.DEPTH_TEST)},setMask:function(ne){J!==ne&&!F&&(e.depthMask(ne),J=ne)},setFunc:function(ne){if(fe&&(ne=od[ne]),ue!==ne){switch(ne){case yu:e.depthFunc(e.NEVER);break;case Cu:e.depthFunc(e.ALWAYS);break;case Pu:e.depthFunc(e.LESS);break;case cs:e.depthFunc(e.LEQUAL);break;case Lu:e.depthFunc(e.EQUAL);break;case Du:e.depthFunc(e.GEQUAL);break;case Iu:e.depthFunc(e.GREATER);break;case Uu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=ne}},setLocked:function(ne){F=ne},setClear:function(ne){ge!==ne&&(ge=ne,fe&&(ne=1-ne),e.clearDepth(ne))},reset:function(){F=!1,J=null,ue=null,ge=null,fe=!1}}}function r(){let F=!1,fe=null,J=null,ue=null,ge=null,ne=null,Ae=null,Me=null,ct=null;return{setTest:function(je){F||(je?te(e.STENCIL_TEST):xe(e.STENCIL_TEST))},setMask:function(je){fe!==je&&!F&&(e.stencilMask(je),fe=je)},setFunc:function(je,gn,Tn){(J!==je||ue!==gn||ge!==Tn)&&(e.stencilFunc(je,gn,Tn),J=je,ue=gn,ge=Tn)},setOp:function(je,gn,Tn){(ne!==je||Ae!==gn||Me!==Tn)&&(e.stencilOp(je,gn,Tn),ne=je,Ae=gn,Me=Tn)},setLocked:function(je){F=je},setClear:function(je){ct!==je&&(e.clearStencil(je),ct=je)},reset:function(){F=!1,fe=null,J=null,ue=null,ge=null,ne=null,Ae=null,Me=null,ct=null}}}let i=new t,a=new o,s=new r,l=new WeakMap,c=new WeakMap,f={},u={},d={},h=new WeakMap,m=[],S=null,g=!1,p=null,x=null,E=null,v=null,M=null,w=null,A=null,_=new ye(0,0,0),T=0,y=!1,C=null,D=null,I=null,L=null,N=null,B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=$>=2);let K=null,q={},ae=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),Le=new Tt().fromArray(ae),Ue=new Tt().fromArray(re);function He(F,fe,J,ue){let ge=new Uint8Array(4),ne=e.createTexture();e.bindTexture(F,ne),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<J;Ae++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(fe,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,ge):e.texImage2D(fe+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ge);return ne}let Y={};Y[e.TEXTURE_2D]=He(e.TEXTURE_2D,e.TEXTURE_2D,1),Y[e.TEXTURE_CUBE_MAP]=He(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[e.TEXTURE_2D_ARRAY]=He(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Y[e.TEXTURE_3D]=He(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),a.setClear(1),s.setClear(0),te(e.DEPTH_TEST),a.setFunc(cs),We(!1),pt(is),te(e.CULL_FACE),qe(Cn);function te(F){f[F]!==!0&&(e.enable(F),f[F]=!0)}function xe(F){f[F]!==!1&&(e.disable(F),f[F]=!1)}function Ne(F,fe){return d[F]!==fe?(e.bindFramebuffer(F,fe),d[F]=fe,F===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=fe),F===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=fe),!0):!1}function se(F,fe){let J=m,ue=!1;if(F){J=h.get(fe),J===void 0&&(J=[],h.set(fe,J));let ge=F.textures;if(J.length!==ge.length||J[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,Ae=ge.length;ne<Ae;ne++)J[ne]=e.COLOR_ATTACHMENT0+ne;J.length=ge.length,ue=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,ue=!0);ue&&e.drawBuffers(J)}function ke(F){return S!==F?(e.useProgram(F),S=F,!0):!1}let Rt={[jo]:e.FUNC_ADD,[cu]:e.FUNC_SUBTRACT,[fu]:e.FUNC_REVERSE_SUBTRACT};Rt[uu]=e.MIN,Rt[du]=e.MAX;let ze={[hu]:e.ZERO,[pu]:e.ONE,[mu]:e.SRC_COLOR,[_u]:e.SRC_ALPHA,[wu]:e.SRC_ALPHA_SATURATE,[Eu]:e.DST_COLOR,[xu]:e.DST_ALPHA,[gu]:e.ONE_MINUS_SRC_COLOR,[vu]:e.ONE_MINUS_SRC_ALPHA,[Mu]:e.ONE_MINUS_DST_COLOR,[Su]:e.ONE_MINUS_DST_ALPHA,[bu]:e.CONSTANT_COLOR,[Tu]:e.ONE_MINUS_CONSTANT_COLOR,[Au]:e.CONSTANT_ALPHA,[Ru]:e.ONE_MINUS_CONSTANT_ALPHA};function qe(F,fe,J,ue,ge,ne,Ae,Me,ct,je){if(F===Cn){g===!0&&(xe(e.BLEND),g=!1);return}if(g===!1&&(te(e.BLEND),g=!0),F!==lu){if(F!==p||je!==y){if((x!==jo||M!==jo)&&(e.blendEquation(e.FUNC_ADD),x=jo,M=jo),je)switch(F){case Ur:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case as:e.blendFunc(e.ONE,e.ONE);break;case ss:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ls:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ut("WebGLState: Invalid blending: ",F);break}else switch(F){case Ur:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case as:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ss:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ls:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",F);break}E=null,v=null,w=null,A=null,_.set(0,0,0),T=0,p=F,y=je}return}ge=ge||fe,ne=ne||J,Ae=Ae||ue,(fe!==x||ge!==M)&&(e.blendEquationSeparate(Rt[fe],Rt[ge]),x=fe,M=ge),(J!==E||ue!==v||ne!==w||Ae!==A)&&(e.blendFuncSeparate(ze[J],ze[ue],ze[ne],ze[Ae]),E=J,v=ue,w=ne,A=Ae),(Me.equals(_)===!1||ct!==T)&&(e.blendColor(Me.r,Me.g,Me.b,ct),_.copy(Me),T=ct),p=F,y=!1}function lt(F,fe){F.side===jt?xe(e.CULL_FACE):te(e.CULL_FACE);let J=F.side===qt;fe&&(J=!J),We(J),F.blending===Ur&&F.transparent===!1?qe(Cn):qe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),i.setMask(F.colorWrite);let ue=F.stencilWrite;s.setTest(ue),ue&&(s.setMask(F.stencilWriteMask),s.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),s.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):xe(e.SAMPLE_ALPHA_TO_COVERAGE)}function We(F){C!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),C=F)}function pt(F){F!==iu?(te(e.CULL_FACE),F!==D&&(F===is?e.cullFace(e.BACK):F===au?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xe(e.CULL_FACE),D=F}function Lt(F){F!==I&&(O&&e.lineWidth(F),I=F)}function Kt(F,fe,J){F?(te(e.POLYGON_OFFSET_FILL),(L!==fe||N!==J)&&(L=fe,N=J,a.getReversed()&&(fe=-fe),e.polygonOffset(fe,J))):xe(e.POLYGON_OFFSET_FILL)}function _t(F){F?te(e.SCISSOR_TEST):xe(e.SCISSOR_TEST)}function Et(F){F===void 0&&(F=e.TEXTURE0+B-1),K!==F&&(e.activeTexture(F),K=F)}function H(F,fe,J){J===void 0&&(K===null?J=e.TEXTURE0+B-1:J=K);let ue=q[J];ue===void 0&&(ue={type:void 0,texture:void 0},q[J]=ue),(ue.type!==F||ue.texture!==fe)&&(K!==J&&(e.activeTexture(J),K=J),e.bindTexture(F,fe||Y[F]),ue.type=F,ue.texture=fe)}function Ot(){let F=q[K];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function et(){try{e.compressedTexImage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function P(){try{e.compressedTexImage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function b(){try{e.texSubImage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function k(){try{e.texSubImage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function W(){try{e.compressedTexSubImage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function Z(){try{e.compressedTexSubImage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function oe(){try{e.texStorage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function ie(){try{e.texStorage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function Q(){try{e.texImage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function ee(){try{e.texImage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function le(F){return u[F]!==void 0?u[F]:e.getParameter(F)}function be(F,fe){u[F]!==fe&&(e.pixelStorei(F,fe),u[F]=fe)}function he(F){Le.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),Le.copy(F))}function ce(F){Ue.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),Ue.copy(F))}function Te(F,fe){let J=c.get(fe);J===void 0&&(J=new WeakMap,c.set(fe,J));let ue=J.get(F);ue===void 0&&(ue=e.getUniformBlockIndex(fe,F.name),J.set(F,ue))}function Re(F,fe){let ue=c.get(fe).get(F);l.get(fe)!==ue&&(e.uniformBlockBinding(fe,ue,F.__bindingPointIndex),l.set(fe,ue))}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},u={},K=null,q={},d={},h=new WeakMap,m=[],S=null,g=!1,p=null,x=null,E=null,v=null,M=null,w=null,A=null,_=new ye(0,0,0),T=0,y=!1,C=null,D=null,I=null,L=null,N=null,Le.set(0,0,e.canvas.width,e.canvas.height),Ue.set(0,0,e.canvas.width,e.canvas.height),i.reset(),a.reset(),s.reset()}return{buffers:{color:i,depth:a,stencil:s},enable:te,disable:xe,bindFramebuffer:Ne,drawBuffers:se,useProgram:ke,setBlending:qe,setMaterial:lt,setFlipSided:We,setCullFace:pt,setLineWidth:Lt,setPolygonOffset:Kt,setScissorTest:_t,activeTexture:Et,bindTexture:H,unbindTexture:Ot,compressedTexImage2D:et,compressedTexImage3D:P,texImage2D:Q,texImage3D:ee,pixelStorei:be,getParameter:le,updateUBOMapping:Te,uniformBlockBinding:Re,texStorage2D:oe,texStorage3D:ie,texSubImage2D:b,texSubImage3D:k,compressedTexSubImage2D:W,compressedTexSubImage3D:Z,scissor:he,viewport:ce,reset:Fe}}function XS(e,n,t,o,r,i,a){let s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,f=new WeakMap,u=new Set,d,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(P,b){return m?new OffscreenCanvas(P,b):Ju("canvas")}function g(P,b,k){let W=1,Z=et(P);if((Z.width>k||Z.height>k)&&(W=k/Math.max(Z.width,Z.height)),W<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let oe=Math.floor(W*Z.width),ie=Math.floor(W*Z.height);d===void 0&&(d=S(oe,ie));let Q=b?S(oe,ie):d;return Q.width=oe,Q.height=ie,Q.getContext("2d").drawImage(P,0,0,oe,ie),Je("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+oe+"x"+ie+")."),Q}else return"data"in P&&Je("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function p(P){return P.generateMipmaps}function x(P){e.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(P,b,k,W,Z,oe=!1){if(P!==null){if(e[P]!==void 0)return e[P];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie;W&&(ie=n.get("EXT_texture_norm16"),ie||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===e.RED&&(k===e.FLOAT&&(Q=e.R32F),k===e.HALF_FLOAT&&(Q=e.R16F),k===e.UNSIGNED_BYTE&&(Q=e.R8),k===e.UNSIGNED_SHORT&&ie&&(Q=ie.R16_EXT),k===e.SHORT&&ie&&(Q=ie.R16_SNORM_EXT)),b===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.R8UI),k===e.UNSIGNED_SHORT&&(Q=e.R16UI),k===e.UNSIGNED_INT&&(Q=e.R32UI),k===e.BYTE&&(Q=e.R8I),k===e.SHORT&&(Q=e.R16I),k===e.INT&&(Q=e.R32I)),b===e.RG&&(k===e.FLOAT&&(Q=e.RG32F),k===e.HALF_FLOAT&&(Q=e.RG16F),k===e.UNSIGNED_BYTE&&(Q=e.RG8),k===e.UNSIGNED_SHORT&&ie&&(Q=ie.RG16_EXT),k===e.SHORT&&ie&&(Q=ie.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RG8UI),k===e.UNSIGNED_SHORT&&(Q=e.RG16UI),k===e.UNSIGNED_INT&&(Q=e.RG32UI),k===e.BYTE&&(Q=e.RG8I),k===e.SHORT&&(Q=e.RG16I),k===e.INT&&(Q=e.RG32I)),b===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),k===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),k===e.UNSIGNED_INT&&(Q=e.RGB32UI),k===e.BYTE&&(Q=e.RGB8I),k===e.SHORT&&(Q=e.RGB16I),k===e.INT&&(Q=e.RGB32I)),b===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),k===e.UNSIGNED_INT&&(Q=e.RGBA32UI),k===e.BYTE&&(Q=e.RGBA8I),k===e.SHORT&&(Q=e.RGBA16I),k===e.INT&&(Q=e.RGBA32I)),b===e.RGB&&(k===e.UNSIGNED_SHORT&&ie&&(Q=ie.RGB16_EXT),k===e.SHORT&&ie&&(Q=ie.RGB16_SNORM_EXT),k===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&(Q=e.R11F_G11F_B10F)),b===e.RGBA){let ee=oe?tl:mt.getTransfer(Z);k===e.FLOAT&&(Q=e.RGBA32F),k===e.HALF_FLOAT&&(Q=e.RGBA16F),k===e.UNSIGNED_BYTE&&(Q=ee===at?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT&&ie&&(Q=ie.RGBA16_EXT),k===e.SHORT&&ie&&(Q=ie.RGBA16_SNORM_EXT),k===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Q}function M(P,b){let k;return P?b===null||b===Jn||b===Jo?k=e.DEPTH24_STENCIL8:b===Hn?k=e.DEPTH32F_STENCIL8:b===Or&&(k=e.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Jn||b===Jo?k=e.DEPTH_COMPONENT24:b===Hn?k=e.DEPTH_COMPONENT32F:b===Or&&(k=e.DEPTH_COMPONENT16),k}function w(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qn&&P.minFilter!==bt?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){let b=P.target;b.removeEventListener("dispose",A),T(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&u.delete(b)}function _(P){let b=P.target;b.removeEventListener("dispose",_),C(b)}function T(P){let b=o.get(P);if(b.__webglInit===void 0)return;let k=P.source,W=h.get(k);if(W){let Z=W[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&y(P),Object.keys(W).length===0&&h.delete(k)}o.remove(P)}function y(P){let b=o.get(P);e.deleteTexture(b.__webglTexture);let k=P.source,W=h.get(k);delete W[b.__cacheKey],a.memory.textures--}function C(P){let b=o.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),o.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let Z=0;Z<b.__webglFramebuffer[W].length;Z++)e.deleteFramebuffer(b.__webglFramebuffer[W][Z]);else e.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)e.deleteFramebuffer(b.__webglFramebuffer[W]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=P.textures;for(let W=0,Z=k.length;W<Z;W++){let oe=o.get(k[W]);oe.__webglTexture&&(e.deleteTexture(oe.__webglTexture),a.memory.textures--),o.remove(k[W])}o.remove(P)}let D=0;function I(){D=0}function L(){return D}function N(P){D=P}function B(){let P=D;return P>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,P}function O(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function $(P,b){let k=o.get(P);if(P.isVideoTexture&&H(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let W=P.image;if(W===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(k,P,b);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+b)}function G(P,b){let k=o.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){xe(k,P,b);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+b)}function K(P,b){let k=o.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){xe(k,P,b);return}t.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+b)}function q(P,b){let k=o.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&k.__version!==P.version){Ne(k,P,b);return}t.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+b)}let ae={[vn]:e.REPEAT,[Li]:e.CLAMP_TO_EDGE,[Hu]:e.MIRRORED_REPEAT},re={[Qn]:e.NEAREST,[Bu]:e.NEAREST_MIPMAP_NEAREST,[Fr]:e.NEAREST_MIPMAP_LINEAR,[bt]:e.LINEAR,[Di]:e.LINEAR_MIPMAP_NEAREST,[Qt]:e.LINEAR_MIPMAP_LINEAR},Le={[Ku]:e.NEVER,[Qu]:e.ALWAYS,[Yu]:e.LESS,[Gi]:e.LEQUAL,[qu]:e.EQUAL,[ki]:e.GEQUAL,[Zu]:e.GREATER,[ju]:e.NOTEQUAL};function Ue(P,b){if(b.type===Hn&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===bt||b.magFilter===Di||b.magFilter===Fr||b.magFilter===Qt||b.minFilter===bt||b.minFilter===Di||b.minFilter===Fr||b.minFilter===Qt)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,ae[b.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,ae[b.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,ae[b.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,re[b.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qn||b.minFilter!==Fr&&b.minFilter!==Qt||b.type===Hn&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||o.get(b).__currentAnisotropy){let k=n.get("EXT_texture_filter_anisotropic");e.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),o.get(b).__currentAnisotropy=b.anisotropy}}}function He(P,b){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));let W=b.source,Z=h.get(W);Z===void 0&&(Z={},h.set(W,Z));let oe=O(b);if(oe!==P.__cacheKey){Z[oe]===void 0&&(Z[oe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[oe].usedTimes++;let ie=Z[P.__cacheKey];ie!==void 0&&(Z[P.__cacheKey].usedTimes--,ie.usedTimes===0&&y(b)),P.__cacheKey=oe,P.__webglTexture=Z[oe].texture}return k}function Y(P,b,k){return Math.floor(Math.floor(P/k)/b)}function te(P,b,k,W){let oe=P.updateRanges;if(oe.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,k,W,b.data);else{oe.sort((be,he)=>be.start-he.start);let ie=0;for(let be=1;be<oe.length;be++){let he=oe[ie],ce=oe[be],Te=he.start+he.count,Re=Y(ce.start,b.width,4),Fe=Y(he.start,b.width,4);ce.start<=Te+1&&Re===Fe&&Y(ce.start+ce.count-1,b.width,4)===Re?he.count=Math.max(he.count,ce.start+ce.count-he.start):(++ie,oe[ie]=ce)}oe.length=ie+1;let Q=t.getParameter(e.UNPACK_ROW_LENGTH),ee=t.getParameter(e.UNPACK_SKIP_PIXELS),le=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let be=0,he=oe.length;be<he;be++){let ce=oe[be],Te=Math.floor(ce.start/4),Re=Math.ceil(ce.count/4),Fe=Te%b.width,F=Math.floor(Te/b.width),fe=Re,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(e.UNPACK_SKIP_ROWS,F),t.texSubImage2D(e.TEXTURE_2D,0,Fe,F,fe,J,k,W,b.data)}P.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,Q),t.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(e.UNPACK_SKIP_ROWS,le)}}function xe(P,b,k){let W=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=e.TEXTURE_3D);let Z=He(P,b),oe=b.source;t.bindTexture(W,P.__webglTexture,e.TEXTURE0+k);let ie=o.get(oe);if(oe.version!==ie.__version||Z===!0){if(t.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let J=mt.getPrimaries(mt.workingColorSpace),ue=b.colorSpace===xn?null:mt.getPrimaries(b.colorSpace),ge=b.colorSpace===xn||J===ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=g(b.image,!1,r.maxTextureSize);ee=Ot(b,ee);let le=i.convert(b.format,b.colorSpace),be=i.convert(b.type),he=v(b.internalFormat,le,be,b.normalized,b.colorSpace,b.isVideoTexture);Ue(W,b);let ce,Te=b.mipmaps,Re=b.isVideoTexture!==!0,Fe=ie.__version===void 0||Z===!0,F=oe.dataReady,fe=w(b,ee);if(b.isDepthTexture)he=M(b.format===To,b.type),Fe&&(Re?t.texStorage2D(e.TEXTURE_2D,1,he,ee.width,ee.height):t.texImage2D(e.TEXTURE_2D,0,he,ee.width,ee.height,0,le,be,null));else if(b.isDataTexture)if(Te.length>0){Re&&Fe&&t.texStorage2D(e.TEXTURE_2D,fe,he,Te[0].width,Te[0].height);for(let J=0,ue=Te.length;J<ue;J++)ce=Te[J],Re?F&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ce.width,ce.height,le,be,ce.data):t.texImage2D(e.TEXTURE_2D,J,he,ce.width,ce.height,0,le,be,ce.data);b.generateMipmaps=!1}else Re?(Fe&&t.texStorage2D(e.TEXTURE_2D,fe,he,ee.width,ee.height),F&&te(b,ee,le,be)):t.texImage2D(e.TEXTURE_2D,0,he,ee.width,ee.height,0,le,be,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&Fe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,he,Te[0].width,Te[0].height,ee.depth);for(let J=0,ue=Te.length;J<ue;J++)if(ce=Te[J],b.format!==rn)if(le!==null)if(Re){if(F)if(b.layerUpdates.size>0){let ge=_l(ce.width,ce.height,b.format,b.type);for(let ne of b.layerUpdates){let Ae=ce.data.subarray(ne*ge/ce.data.BYTES_PER_ELEMENT,(ne+1)*ge/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,ne,ce.width,ce.height,1,le,Ae)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,ce.width,ce.height,ee.depth,le,ce.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,he,ce.width,ce.height,ee.depth,0,ce.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?F&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,ce.width,ce.height,ee.depth,le,be,ce.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,he,ce.width,ce.height,ee.depth,0,le,be,ce.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&Fe&&t.texStorage2D(e.TEXTURE_2D,fe,he,Te[0].width,Te[0].height);for(let J=0,ue=Te.length;J<ue;J++)ce=Te[J],b.format!==rn?le!==null?Re?F&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,ce.width,ce.height,le,ce.data):t.compressedTexImage2D(e.TEXTURE_2D,J,he,ce.width,ce.height,0,ce.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?F&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ce.width,ce.height,le,be,ce.data):t.texImage2D(e.TEXTURE_2D,J,he,ce.width,ce.height,0,le,be,ce.data)}else if(b.isDataArrayTexture)if(Re){if(Fe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,he,ee.width,ee.height,ee.depth),F)if(b.layerUpdates.size>0){let J=_l(ee.width,ee.height,b.format,b.type);for(let ue of b.layerUpdates){let ge=ee.data.subarray(ue*J/ee.data.BYTES_PER_ELEMENT,(ue+1)*J/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ue,ee.width,ee.height,1,le,be,ge)}b.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,le,be,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,he,ee.width,ee.height,ee.depth,0,le,be,ee.data);else if(b.isData3DTexture)Re?(Fe&&t.texStorage3D(e.TEXTURE_3D,fe,he,ee.width,ee.height,ee.depth),F&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,le,be,ee.data)):t.texImage3D(e.TEXTURE_3D,0,he,ee.width,ee.height,ee.depth,0,le,be,ee.data);else if(b.isFramebufferTexture){if(Fe)if(Re)t.texStorage2D(e.TEXTURE_2D,fe,he,ee.width,ee.height);else{let J=ee.width,ue=ee.height;for(let ge=0;ge<fe;ge++)t.texImage2D(e.TEXTURE_2D,ge,he,J,ue,0,le,be,null),J>>=1,ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),ee.parentNode!==J){J.appendChild(ee),u.add(b),J.onpaint=ue=>{let ge=ue.changedElements;for(let ne of u)ge.includes(ne.image)&&(ne.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,ee);else{let ge=e.RGBA,ne=e.RGBA,Ae=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ge,ne,Ae,ee)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Re&&Fe){let J=et(Te[0]);t.texStorage2D(e.TEXTURE_2D,fe,he,J.width,J.height)}for(let J=0,ue=Te.length;J<ue;J++)ce=Te[J],Re?F&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,le,be,ce):t.texImage2D(e.TEXTURE_2D,J,he,le,be,ce);b.generateMipmaps=!1}else if(Re){if(Fe){let J=et(ee);t.texStorage2D(e.TEXTURE_2D,fe,he,J.width,J.height)}F&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,le,be,ee)}else t.texImage2D(e.TEXTURE_2D,0,he,le,be,ee);p(b)&&x(W),ie.__version=oe.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ne(P,b,k){if(b.image.length!==6)return;let W=He(P,b),Z=b.source;t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+k);let oe=o.get(Z);if(Z.version!==oe.__version||W===!0){t.activeTexture(e.TEXTURE0+k);let ie=mt.getPrimaries(mt.workingColorSpace),Q=b.colorSpace===xn?null:mt.getPrimaries(b.colorSpace),ee=b.colorSpace===xn||ie===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let le=b.isCompressedTexture||b.image[0].isCompressedTexture,be=b.image[0]&&b.image[0].isDataTexture,he=[];for(let ne=0;ne<6;ne++)!le&&!be?he[ne]=g(b.image[ne],!0,r.maxCubemapSize):he[ne]=be?b.image[ne].image:b.image[ne],he[ne]=Ot(b,he[ne]);let ce=he[0],Te=i.convert(b.format,b.colorSpace),Re=i.convert(b.type),Fe=v(b.internalFormat,Te,Re,b.normalized,b.colorSpace),F=b.isVideoTexture!==!0,fe=oe.__version===void 0||W===!0,J=Z.dataReady,ue=w(b,ce);Ue(e.TEXTURE_CUBE_MAP,b);let ge;if(le){F&&fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,ue,Fe,ce.width,ce.height);for(let ne=0;ne<6;ne++){ge=he[ne].mipmaps;for(let Ae=0;Ae<ge.length;Ae++){let Me=ge[Ae];b.format!==rn?Te!==null?F?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,Te,Me.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,Fe,Me.width,Me.height,0,Me.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,Me.width,Me.height,Te,Re,Me.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,Fe,Me.width,Me.height,0,Te,Re,Me.data)}}}else{if(ge=b.mipmaps,F&&fe){ge.length>0&&ue++;let ne=et(he[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,ue,Fe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(be){F?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,he[ne].width,he[ne].height,Te,Re,he[ne].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Fe,he[ne].width,he[ne].height,0,Te,Re,he[ne].data);for(let Ae=0;Ae<ge.length;Ae++){let ct=ge[Ae].image[ne].image;F?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,ct.width,ct.height,Te,Re,ct.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,Fe,ct.width,ct.height,0,Te,Re,ct.data)}}else{F?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Te,Re,he[ne]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Fe,Te,Re,he[ne]);for(let Ae=0;Ae<ge.length;Ae++){let Me=ge[Ae];F?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,Te,Re,Me.image[ne]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,Fe,Te,Re,Me.image[ne])}}}p(b)&&x(e.TEXTURE_CUBE_MAP),oe.__version=Z.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function se(P,b,k,W,Z,oe){let ie=i.convert(k.format,k.colorSpace),Q=i.convert(k.type),ee=v(k.internalFormat,ie,Q,k.normalized,k.colorSpace),le=o.get(b),be=o.get(k);if(be.__renderTarget=b,!le.__hasExternalTextures){let he=Math.max(1,b.width>>oe),ce=Math.max(1,b.height>>oe);Z===e.TEXTURE_3D||Z===e.TEXTURE_2D_ARRAY?t.texImage3D(Z,oe,ee,he,ce,b.depth,0,ie,Q,null):t.texImage2D(Z,oe,ee,he,ce,0,ie,Q,null)}t.bindFramebuffer(e.FRAMEBUFFER,P),Et(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,Z,be.__webglTexture,0,_t(b)):(Z===e.TEXTURE_2D||Z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,Z,be.__webglTexture,oe),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(P,b,k){if(e.bindRenderbuffer(e.RENDERBUFFER,P),b.depthBuffer){let W=b.depthTexture,Z=W&&W.isDepthTexture?W.type:null,oe=M(b.stencilBuffer,Z),ie=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Et(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t(b),oe,b.width,b.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t(b),oe,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,oe,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,P)}else{let W=b.textures;for(let Z=0;Z<W.length;Z++){let oe=W[Z],ie=i.convert(oe.format,oe.colorSpace),Q=i.convert(oe.type),ee=v(oe.internalFormat,ie,Q,oe.normalized,oe.colorSpace);Et(b)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t(b),ee,b.width,b.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t(b),ee,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ee,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Rt(P,b,k){let W=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=o.get(b.depthTexture);if(Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,b.depthTexture.addEventListener("dispose",A)),Z.__webglTexture===void 0){Z.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture),Ue(e.TEXTURE_CUBE_MAP,b.depthTexture);let le=i.convert(b.depthTexture.format),be=i.convert(b.depthTexture.type),he;b.depthTexture.format===bo?he=e.DEPTH_COMPONENT24:b.depthTexture.format===To&&(he=e.DEPTH24_STENCIL8);for(let ce=0;ce<6;ce++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,he,b.width,b.height,0,le,be,null)}}else $(b.depthTexture,0);let oe=Z.__webglTexture,ie=_t(b),Q=W?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,ee=b.depthTexture.format===To?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===bo)Et(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Q,oe,0,ie):e.framebufferTexture2D(e.FRAMEBUFFER,ee,Q,oe,0);else if(b.depthTexture.format===To)Et(b)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,Q,oe,0,ie):e.framebufferTexture2D(e.FRAMEBUFFER,ee,Q,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(P){let b=o.get(P),k=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let W=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",Z)};W.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=W}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let W=0;W<6;W++)Rt(b.__webglFramebuffer[W],P,W);else{let W=P.texture.mipmaps;W&&W.length>0?Rt(b.__webglFramebuffer[0],P,0):Rt(b.__webglFramebuffer,P,0)}else if(k){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=e.createRenderbuffer(),ke(b.__webglDepthbuffer[W],P,!1);else{let Z=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,oe)}}else{let W=P.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),ke(b.__webglDepthbuffer,P,!1);else{let Z=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,oe),e.framebufferRenderbuffer(e.FRAMEBUFFER,Z,e.RENDERBUFFER,oe)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(P,b,k){let W=o.get(P);b!==void 0&&se(W.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&ze(P)}function lt(P){let b=P.texture,k=o.get(P),W=o.get(b);P.addEventListener("dispose",_);let Z=P.textures,oe=P.isWebGLCubeRenderTarget===!0,ie=Z.length>1;if(ie||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=b.version,a.memory.textures++),oe){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let ee=0;ee<b.mipmaps.length;ee++)k.__webglFramebuffer[Q][ee]=e.createFramebuffer()}else k.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)k.__webglFramebuffer[Q]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(ie)for(let Q=0,ee=Z.length;Q<ee;Q++){let le=o.get(Z[Q]);le.__webglTexture===void 0&&(le.__webglTexture=e.createTexture(),a.memory.textures++)}if(P.samples>0&&Et(P)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<Z.length;Q++){let ee=Z[Q];k.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let le=i.convert(ee.format,ee.colorSpace),be=i.convert(ee.type),he=v(ee.internalFormat,le,be,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),ce=_t(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,he,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),ke(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(oe){t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),Ue(e.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)se(k.__webglFramebuffer[Q][ee],P,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else se(k.__webglFramebuffer[Q],P,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(b)&&x(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let Q=0,ee=Z.length;Q<ee;Q++){let le=Z[Q],be=o.get(le),he=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(he,be.__webglTexture),Ue(he,le),se(k.__webglFramebuffer,P,le,e.COLOR_ATTACHMENT0+Q,he,0),p(le)&&x(he)}t.unbindTexture()}else{let Q=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Q,W.__webglTexture),Ue(Q,b),b.mipmaps&&b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)se(k.__webglFramebuffer[ee],P,b,e.COLOR_ATTACHMENT0,Q,ee);else se(k.__webglFramebuffer,P,b,e.COLOR_ATTACHMENT0,Q,0);p(b)&&x(Q),t.unbindTexture()}P.depthBuffer&&ze(P)}function We(P){let b=P.textures;for(let k=0,W=b.length;k<W;k++){let Z=b[k];if(p(Z)){let oe=E(P),ie=o.get(Z).__webglTexture;t.bindTexture(oe,ie),x(oe),t.unbindTexture()}}}let pt=[],Lt=[];function Kt(P){if(P.samples>0){if(Et(P)===!1){let b=P.textures,k=P.width,W=P.height,Z=e.COLOR_BUFFER_BIT,oe=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=o.get(P),Q=b.length>1;if(Q)for(let le=0;le<b.length;le++)t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);let ee=P.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let le=0;le<b.length;le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=e.STENCIL_BUFFER_BIT)),Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ie.__webglColorRenderbuffer[le]);let be=o.get(b[le]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,be,0)}e.blitFramebuffer(0,0,k,W,0,0,k,W,Z,e.NEAREST),l===!0&&(pt.length=0,Lt.length=0,pt.push(e.COLOR_ATTACHMENT0+le),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(pt.push(oe),Lt.push(oe),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Lt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let le=0;le<b.length;le++){t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,ie.__webglColorRenderbuffer[le]);let be=o.get(b[le]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ie.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.TEXTURE_2D,be,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function _t(P){return Math.min(r.maxSamples,P.samples)}function Et(P){let b=o.get(P);return P.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function H(P){let b=a.render.frame;f.get(P)!==b&&(f.set(P,b),P.update())}function Ot(P,b){let k=P.colorSpace,W=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==el&&k!==xn&&(mt.getTransfer(k)===at?(W!==rn||Z!==Jt)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",k)),b}function et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=I,this.getTextureUnits=L,this.setTextureUnits=N,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=qe,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Et,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function KS(e,n){function t(o,r=xn){let i,a=mt.getTransfer(r);if(o===Jt)return e.UNSIGNED_BYTE;if(o===vs)return e.UNSIGNED_SHORT_4_4_4_4;if(o===xs)return e.UNSIGNED_SHORT_5_5_5_1;if(o===zu)return e.UNSIGNED_INT_5_9_9_9_REV;if(o===Vu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(o===Gu)return e.BYTE;if(o===ku)return e.SHORT;if(o===Or)return e.UNSIGNED_SHORT;if(o===_s)return e.INT;if(o===Jn)return e.UNSIGNED_INT;if(o===Hn)return e.FLOAT;if(o===Pn)return e.HALF_FLOAT;if(o===Wu)return e.ALPHA;if(o===$u)return e.RGB;if(o===rn)return e.RGBA;if(o===bo)return e.DEPTH_COMPONENT;if(o===To)return e.DEPTH_STENCIL;if(o===Ii)return e.RED;if(o===Ss)return e.RED_INTEGER;if(o===Ao)return e.RG;if(o===Es)return e.RG_INTEGER;if(o===Ms)return e.RGBA_INTEGER;if(o===Ui||o===Ni||o===Fi||o===Oi)if(a===at)if(i=n.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(o===Ui)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===Ni)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===Fi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===Oi)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=n.get("WEBGL_compressed_texture_s3tc"),i!==null){if(o===Ui)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===Ni)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===Fi)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===Oi)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===ws||o===bs||o===Ts||o===As)if(i=n.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(o===ws)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===bs)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===Ts)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===As)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===Rs||o===ys||o===Cs||o===Ps||o===Ls||o===Hi||o===Ds)if(i=n.get("WEBGL_compressed_texture_etc"),i!==null){if(o===Rs||o===ys)return a===at?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(o===Cs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(o===Ps)return i.COMPRESSED_R11_EAC;if(o===Ls)return i.COMPRESSED_SIGNED_R11_EAC;if(o===Hi)return i.COMPRESSED_RG11_EAC;if(o===Ds)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(o===Is||o===Us||o===Ns||o===Fs||o===Os||o===Hs||o===Bs||o===Gs||o===ks||o===zs||o===Vs||o===Ws||o===$s||o===Xs)if(i=n.get("WEBGL_compressed_texture_astc"),i!==null){if(o===Is)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===Us)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===Ns)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===Fs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===Os)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Hs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Bs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===Gs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===ks)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===zs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===Vs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===Ws)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===$s)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===Xs)return a===at?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===Ks||o===Ys||o===qs)if(i=n.get("EXT_texture_compression_bptc"),i!==null){if(o===Ks)return a===at?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===Ys)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===qs)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===Zs||o===js||o===Bi||o===Qs)if(i=n.get("EXT_texture_compression_rgtc"),i!==null){if(o===Zs)return i.COMPRESSED_RED_RGTC1_EXT;if(o===js)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Bi)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===Qs)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===Jo?e.UNSIGNED_INT_24_8:e[o]!==void 0?e[o]:null}return{convert:t}}var YS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qS=`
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

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let o=new ul(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,o=new sn({vertexShader:YS,fragmentShader:qS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new It(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nl=class extends rd{constructor(n,t){super();let o=this,r=null,i=1,a=null,s="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,m=null,S=typeof XRWebGLBinding<"u",g=new Ul,p={},x=t.getContextAttributes(),E=null,v=null,M=[],w=[],A=new tt,_=null,T=null,y=new kr;y.viewport=new Tt;let C=new kr;C.viewport=new Tt;let D=[y,C],I=new vd,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=M[Y];return te===void 0&&(te=new zi,M[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=M[Y];return te===void 0&&(te=new zi,M[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=M[Y];return te===void 0&&(te=new zi,M[Y]=te),te.getHandSpace()};function B(Y){let te=w.indexOf(Y.inputSource);if(te===-1)return;let xe=M[te];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,c||a),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<M.length;Y++){let te=w[Y];te!==null&&(w[Y]=null,M[Y].disconnect(te))}L=null,N=null,g.reset();for(let Y in p)delete p[Y];if(n.setRenderTarget(E),h=null,d=null,u=null,r=null,v=null,He.stop(),o.isPresenting=!1,n.setPixelRatio(_),n.setSize(A.width,A.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){i=Y,o.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,o.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(E=n.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",O),r.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=n.getPixelRatio(),n.getSize(A),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ne=null,se=null;x.depth&&(se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=x.stencil?To:bo,Ne=x.stencil?Jo:Jn);let ke={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(ke),r.updateRenderState({layers:[d]}),n.setPixelRatio(1),n.setSize(d.textureWidth,d.textureHeight,!1),v=new an(d.textureWidth,d.textureHeight,{format:rn,type:Jt,depthTexture:new Gr(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};h=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:h}),n.setPixelRatio(1),n.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new an(h.framebufferWidth,h.framebufferHeight,{format:rn,type:Jt,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(s),He.setContext(r),He.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Y){for(let te=0;te<Y.removed.length;te++){let xe=Y.removed[te],Ne=w.indexOf(xe);Ne>=0&&(w[Ne]=null,M[Ne].disconnect(xe))}for(let te=0;te<Y.added.length;te++){let xe=Y.added[te],Ne=w.indexOf(xe);if(Ne===-1){for(let ke=0;ke<M.length;ke++)if(ke>=w.length){w.push(xe),Ne=ke;break}else if(w[ke]===null){w[ke]=xe,Ne=ke;break}if(Ne===-1)break}let se=M[Ne];se&&se.connect(xe)}}let G=new j,K=new j;function q(Y,te,xe){G.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(xe.matrixWorld);let Ne=G.distanceTo(K),se=te.projectionMatrix.elements,ke=xe.projectionMatrix.elements,Rt=se[14]/(se[10]-1),ze=se[14]/(se[10]+1),qe=(se[9]+1)/se[5],lt=(se[9]-1)/se[5],We=(se[8]-1)/se[0],pt=(ke[8]+1)/ke[0],Lt=Rt*We,Kt=Rt*pt,_t=Ne/(-We+pt),Et=_t*-We;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Et),Y.translateZ(_t),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),se[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let H=Rt+_t,Ot=ze+_t,et=Lt-Et,P=Kt+(Ne-Et),b=qe*ze/Ot*H,k=lt*ze/Ot*H;Y.projectionMatrix.makePerspective(et,P,b,k,H,Ot),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ae(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let te=Y.near,xe=Y.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),I.near=C.near=y.near=te,I.far=C.far=y.far=xe,(L!==I.near||N!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,N=I.far),I.layers.mask=Y.layers.mask|6,y.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let Ne=Y.parent,se=I.cameras;ae(I,Ne);for(let ke=0;ke<se.length;ke++)ae(se[ke],Ne);se.length===2?q(I,y,C):I.projectionMatrix.copy(y.projectionMatrix),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),re(Y,I,Ne)};function re(Y,te,xe){xe===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=id*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Y){return p[Y]};let Le=null;function Ue(Y,te){if(f=te.getViewerPose(c||a),m=te,f!==null){let xe=f.views;h!==null&&(n.setRenderTargetFramebuffer(v,h.framebuffer),n.setRenderTarget(v));let Ne=!1;xe.length!==I.cameras.length&&(I.cameras.length=0,Ne=!0);for(let ze=0;ze<xe.length;ze++){let qe=xe[ze],lt=null;if(h!==null)lt=h.getViewport(qe);else{let pt=u.getViewSubImage(d,qe);lt=pt.viewport,ze===0&&(n.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),n.setRenderTarget(v))}let We=D[ze];We===void 0&&(We=new kr,We.layers.enable(ze),We.viewport=new Tt,D[ze]=We),We.matrix.fromArray(qe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(qe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(lt.x,lt.y,lt.width,lt.height),ze===0&&(I.matrix.copy(We.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ne===!0&&I.cameras.push(We)}let se=r.enabledFeatures;if(se&&se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){u=o.getBinding();let ze=u.getDepthInformation(xe[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,r.renderState)}if(se&&se.includes("camera-access")&&S){n.state.unbindTexture(),u=o.getBinding();for(let ze=0;ze<xe.length;ze++){let qe=xe[ze].camera;if(qe){let lt=p[qe];lt||(lt=new ul,p[qe]=lt);let We=u.getCameraImage(qe);lt.sourceTexture=We}}}}for(let xe=0;xe<M.length;xe++){let Ne=w[xe],se=M[xe];Ne!==null&&se!==void 0&&se.update(Ne,te,c||a)}Le&&Le(Y,te),te.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:te}),m=null}let He=new jd;He.setAnimationLoop(Ue),this.setAnimationLoop=function(Y){Le=Y},this.dispose=function(){}}},ZS=new Gt,oh=new $e;oh.set(-1,0,0,0,1,0,0,0,1);function jS(e,n){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function o(g,p){p.color.getRGB(g.fogColor.value,hl(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?i(g,p):p.isMeshLambertMaterial?(i(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(i(g,p),u(g,p)):p.isMeshPhongMaterial?(i(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(i(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,v)):p.isMeshMatcapMaterial?(i(g,p),m(g,p)):p.isMeshDepthMaterial?i(g,p):p.isMeshDistanceMaterial?(i(g,p),S(g,p)):p.isMeshNormalMaterial?i(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?l(g,p,x,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function i(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=n.get(p),E=x.envMap,v=x.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(ZS.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(oh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=E*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){let x=n.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:r}}function QS(e,n,t,o){let r={},i={},a=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let w=M.program;o.uniformBlockBinding(v,w)}function c(v,M){let w=r[v.id];w===void 0&&(g(v),w=f(v),r[v.id]=w,v.addEventListener("dispose",x));let A=M.program;o.updateUBOMapping(v,A);let _=n.render.frame;i[v.id]!==_&&(d(v),i[v.id]=_)}function f(v){let M=u();v.__bindingPointIndex=M;let w=e.createBuffer(),A=v.__size,_=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,A,_),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,w),w}function u(){for(let v=0;v<s;v++)if(a.indexOf(v)===-1)return a.push(v),v;return ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let M=r[v.id],w=v.uniforms,A=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let _=0,T=w.length;_<T;_++){let y=w[_];if(Array.isArray(y))for(let C=0,D=y.length;C<D;C++)h(y[C],_,C,A);else h(y,_,0,A)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(v,M,w,A){if(S(v,M,w,A)===!0){let _=v.__offset,T=v.value;if(Array.isArray(T)){let y=0;for(let C=0;C<T.length;C++){let D=T[C],I=p(D);m(D,v.__data,y),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(y+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,_,v.__data)}}function m(v,M,w){typeof v=="number"||typeof v=="boolean"?M[0]=v:v.isMatrix3?(M[0]=v.elements[0],M[1]=v.elements[1],M[2]=v.elements[2],M[3]=0,M[4]=v.elements[3],M[5]=v.elements[4],M[6]=v.elements[5],M[7]=0,M[8]=v.elements[6],M[9]=v.elements[7],M[10]=v.elements[8],M[11]=0):ArrayBuffer.isView(v)?M.set(new v.constructor(v.buffer,v.byteOffset,M.length)):v.toArray(M,w)}function S(v,M,w,A){let _=v.value,T=M+"_"+w;if(A[T]===void 0)return typeof _=="number"||typeof _=="boolean"?A[T]=_:ArrayBuffer.isView(_)?A[T]=_.slice():A[T]=_.clone(),!0;{let y=A[T];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return A[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function g(v){let M=v.uniforms,w=0,A=16;for(let T=0,y=M.length;T<y;T++){let C=Array.isArray(M[T])?M[T]:[M[T]];for(let D=0,I=C.length;D<I;D++){let L=C[D],N=Array.isArray(L.value)?L.value:[L.value];for(let B=0,O=N.length;B<O;B++){let $=N[B],G=p($),K=w%A,q=K%G.boundary,ae=K+q;w+=q,ae!==0&&A-ae<G.storage&&(w+=A-ae),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=G.storage}}}let _=w%A;return _>0&&(w+=A-_),v.__size=w,v.__cache={},this}function p(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),M}function x(v){let M=v.target;M.removeEventListener("dispose",x);let w=a.indexOf(M.__bindingPointIndex);a.splice(w,1),e.deleteBuffer(r[M.id]),delete r[M.id],delete i[M.id]}function E(){for(let v in r)e.deleteBuffer(r[v]);a=[],r={},i={}}return{bind:l,update:c,dispose:E}}var JS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function eE(){return Dn===null&&(Dn=new eo(JS,16,16,Ao,Pn),Dn.name="DFG_LUT",Dn.minFilter=bt,Dn.magFilter=bt,Dn.wrapS=Li,Dn.wrapT=Li,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var Zd=class{constructor(n={}){let{canvas:t=ed(),context:o=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Jt}=n;this.isWebGLRenderer=!0;let m;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=o.getContextAttributes().alpha}else m=a;let S=h,g=new Set([Ms,Es,Ss]),p=new Set([Jt,Jn,Or,Jo,vs,xs]),x=new Uint32Array(4),E=new Int32Array(4),v=new j,M=null,w=null,A=[],_=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1,D=null,I=null,L=null,N=null;this._outputColorSpace=er;let B=0,O=0,$=null,G=-1,K=null,q=new Tt,ae=new Tt,re=null,Le=new ye(0),Ue=0,He=t.width,Y=t.height,te=1,xe=null,Ne=null,se=new Tt(0,0,He,Y),ke=new Tt(0,0,He,Y),Rt=!1,ze=new Hr,qe=!1,lt=!1,We=new Gt,pt=new j,Lt=new Tt,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Et(){return $===null?te:1}let H=o;function Ot(R,U){return t.getContext(R,U)}let et,P,b,k,W,Z,oe,ie,Q,ee,le,be,he,ce,Te,Re,Fe,F,fe,J,ue,ge,ne;try{let R={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",gn,!1),H===null){let U="webgl2";if(H=Ot(U,R),H===null)throw Ot(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(R){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",gn,!1),ut("WebGLRenderer: "+R.message),R}function Ae(){et=new sx(H),et.init(),ue=new KS(H,et),P=new jv(H,et,n,ue),b=new $S(H,et),P.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),I=H.createFramebuffer(),L=H.createFramebuffer(),N=H.createFramebuffer(),k=new fx(H),W=new LS,Z=new XS(H,et,b,W,P,ue,k),oe=new ax(y),ie=new dg(H),ge=new qv(H,ie),Q=new lx(H,ie,k,ge),ee=new dx(H,Q,ie,ge,k),F=new ux(H,P,Z),Te=new Qv(W),le=new PS(y,oe,et,P,ge,Te),be=new jS(y,W),he=new IS,ce=new BS(et),Fe=new Yv(y,oe,b,ee,m,l),Re=new WS(y,ee,P),ne=new QS(H,k,P,b),fe=new Zv(H,et,k),J=new cx(H,et,k),k.programs=le.programs,y.capabilities=P,y.extensions=et,y.properties=W,y.renderLists=he,y.shadowMap=Re,y.state=b,y.info=k}S!==Jt&&(T=new px(S,t.width,t.height,s,r,i));let Me=new Nl(y,H);this.xr=Me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(R){R!==void 0&&(te=R,this.setSize(He,Y,!1))},this.getSize=function(R){return R.set(He,Y)},this.setSize=function(R,U,X=!0){if(Me.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}He=R,Y=U,t.width=Math.floor(R*te),t.height=Math.floor(U*te),X===!0&&(t.style.width=R+"px",t.style.height=U+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(He*te,Y*te).floor()},this.setDrawingBufferSize=function(R,U,X){He=R,Y=U,te=X,t.width=Math.floor(R*X),t.height=Math.floor(U*X),this.setViewport(0,0,R,U)},this.setEffects=function(R){if(S===Jt){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let U=0;U<R.length;U++)if(R[U].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(q)},this.getViewport=function(R){return R.copy(se)},this.setViewport=function(R,U,X,z){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,U,X,z),b.viewport(q.copy(se).multiplyScalar(te).round())},this.getScissor=function(R){return R.copy(ke)},this.setScissor=function(R,U,X,z){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,U,X,z),b.scissor(ae.copy(ke).multiplyScalar(te).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(R){b.setScissorTest(Rt=R)},this.setOpaqueSort=function(R){xe=R},this.setTransparentSort=function(R){Ne=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(R=!0,U=!0,X=!0){let z=0;if(R){let V=!1;if($!==null){let me=$.texture.format;V=g.has(me)}if(V){let me=$.texture.type,ve=p.has(me),pe=Fe.getClearColor(),Se=Fe.getClearAlpha(),we=pe.r,Be=pe.g,Ve=pe.b;ve?(x[0]=we,x[1]=Be,x[2]=Ve,x[3]=Se,H.clearBufferuiv(H.COLOR,0,x)):(E[0]=we,E[1]=Be,E[2]=Ve,E[3]=Se,H.clearBufferiv(H.COLOR,0,E))}else z|=H.COLOR_BUFFER_BIT}U&&(z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&H.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",gn,!1),Fe.dispose(),he.dispose(),ce.dispose(),W.dispose(),oe.dispose(),ee.dispose(),ge.dispose(),ne.dispose(),le.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Cf),Me.removeEventListener("sessionend",Pf),xo.stop()};function ct(R){R.preventDefault(),il("WebGLRenderer: Context Lost."),C=!0}function je(){il("WebGLRenderer: Context Restored."),C=!1;let R=k.autoReset,U=Re.enabled,X=Re.autoUpdate,z=Re.needsUpdate,V=Re.type;Ae(),k.autoReset=R,Re.enabled=U,Re.autoUpdate=X,Re.needsUpdate=z,Re.type=V}function gn(R){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Tn(R){let U=R.target;U.removeEventListener("dispose",Tn),eg(U)}function eg(R){tg(R),W.remove(R)}function tg(R){let U=W.get(R).programs;U!==void 0&&(U.forEach(function(X){le.releaseProgram(X)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,X,z,V,me){U===null&&(U=Kt);let ve=V.isMesh&&V.matrixWorld.determinantAffine()<0,pe=rg(R,U,X,z,V);b.setMaterial(z,ve);let Se=X.index,we=1;if(z.wireframe===!0){if(Se=Q.getWireframeAttribute(X),Se===void 0)return;we=2}let Be=X.drawRange,Ve=X.attributes.position,Ee=Be.start*we,Qe=(Be.start+Be.count)*we;me!==null&&(Ee=Math.max(Ee,me.start*we),Qe=Math.min(Qe,(me.start+me.count)*we)),Se!==null?(Ee=Math.max(Ee,0),Qe=Math.min(Qe,Se.count)):Ve!=null&&(Ee=Math.max(Ee,0),Qe=Math.min(Qe,Ve.count));let Mt=Qe-Ee;if(Mt<0||Mt===1/0)return;ge.setup(V,z,pe,X,Se);let ht,rt=fe;if(Se!==null&&(ht=ie.get(Se),rt=J,rt.setIndex(ht)),V.isMesh)z.wireframe===!0?(b.setLineWidth(z.wireframeLinewidth*Et()),rt.setMode(H.LINES)):rt.setMode(H.TRIANGLES);else if(V.isLine){let Ht=z.linewidth;Ht===void 0&&(Ht=1),b.setLineWidth(Ht*Et()),V.isLineSegments?rt.setMode(H.LINES):V.isLineLoop?rt.setMode(H.LINE_LOOP):rt.setMode(H.LINE_STRIP)}else V.isPoints?rt.setMode(H.POINTS):V.isSprite&&rt.setMode(H.TRIANGLES);if(V.isBatchedMesh)if(et.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ht=V._multiDrawStarts,_e=V._multiDrawCounts,Vt=V._multiDrawCount,Ye=Se?ie.get(Se).bytesPerElement:1,on=W.get(z).currentProgram.getUniforms();for(let An=0;An<Vt;An++)on.setValue(H,"_gl_DrawID",An),rt.render(Ht[An]/Ye,_e[An])}else if(V.isInstancedMesh)rt.renderInstances(Ee,Mt,V.count);else if(X.isInstancedBufferGeometry){let Ht=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,_e=Math.min(X.instanceCount,Ht);rt.renderInstances(Ee,Mt,_e)}else rt.render(Ee,Mt)};function yf(R,U,X,z){D!==null&&R.isNodeMaterial&&D.setObject(z,R),qe===!0&&Te.setState(R,X,!1),R.transparent===!0&&R.side===jt&&R.forceSinglePass===!1?(R.side=qt,R.needsUpdate=!0,bi(R,U,z),R.side=Zo,R.needsUpdate=!0,bi(R,U,z),R.side=jt):bi(R,U,z)}this.compile=function(R,U,X=null){X===null&&(X=R),D!==null&&D.renderStart(R,U,X),w=ce.get(X),w.init(U),_.push(w),X.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),R!==X&&R.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),lt=this.localClippingEnabled,qe=Te.init(this.clippingPlanes,lt),qe===!0&&Te.setGlobalState(this.clippingPlanes,U),D!==null&&Re.render(w.state.shadowsArray,X,U);let z=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let me=V.material;if(me)if(Array.isArray(me))for(let ve=0;ve<me.length;ve++){let pe=me[ve];yf(pe,X,U,V),z.add(pe)}else yf(me,X,U,V),z.add(me)}),w=_.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(R,U,X=null){let z=this.compile(R,U,X);return new Promise(V=>{function me(){if(z.forEach(function(ve){let Se=W.get(ve).currentProgram;(Se===void 0||Se.isReady())&&z.delete(ve)}),z.size===0){V(R);return}setTimeout(me,10)}et.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Qa=null;function ng(R){Qa&&Qa(R)}function Cf(){xo.stop()}function Pf(){xo.start()}let xo=new jd;xo.setAnimationLoop(ng),typeof self<"u"&&xo.setContext(self),this.setAnimationLoop=function(R){Qa=R,Me.setAnimationLoop(R),R===null?xo.stop():xo.start()},Me.addEventListener("sessionstart",Cf),Me.addEventListener("sessionend",Pf),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,U);let X=Me.enabled===!0&&Me.isPresenting===!0,z=T!==null&&($===null||X)&&T.begin(y,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(U),U=Me.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,U,$),w=ce.get(R,_.length),w.init(U),w.state.textureUnits=Z.getTextureUnits(),_.push(w),We.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ze.setFromProjectionMatrix(We,rl,U.reversedDepth),lt=this.localClippingEnabled,qe=Te.init(this.clippingPlanes,lt),M=he.get(R,A.length),M.init(),A.push(M),Me.enabled===!0&&Me.isPresenting===!0){let ve=y.xr.getDepthSensingMesh();ve!==null&&Ja(ve,U,-1/0,y.sortObjects)}Ja(R,U,0,y.sortObjects),M.finish(),D!==null&&D.updateLights(w.state.lightsArray),y.sortObjects===!0&&M.sort(xe,Ne),_t=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,_t&&Fe.addToRenderList(M,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),qe===!0&&Te.beginShadows();let V=w.state.shadowsArray;if(Re.render(V,R,U),qe===!0&&Te.endShadows(),(z&&T.hasRenderPass())===!1){let ve=M.opaque,pe=M.transmissive;if(w.setupLights(),U.isArrayCamera){let Se=U.cameras;if(pe.length>0)for(let we=0,Be=Se.length;we<Be;we++){let Ve=Se[we];Df(ve,pe,R,Ve)}_t&&Fe.render(R);for(let we=0,Be=Se.length;we<Be;we++){let Ve=Se[we];Lf(M,R,Ve,Ve.viewport)}}else pe.length>0&&Df(ve,pe,R,U),_t&&Fe.render(R),Lf(M,R,U)}$!==null&&O===0&&(Z.updateMultisampleRenderTarget($),Z.updateRenderTargetMipmap($)),z&&T.end(y),R.isScene===!0&&R.onAfterRender(y,R,U),ge.resetDefaultState(),G=-1,K=null,_.pop(),_.length>0?(w=_[_.length-1],Z.setTextureUnits(w.state.textureUnits),qe===!0&&Te.setGlobalState(y.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?M=A[A.length-1]:M=null,D!==null&&D.renderEnd()};function Ja(R,U,X,z){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLightProbeGrid)w.pushLightProbeGrid(R);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(ze)){z&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(We);let ve=ee.update(R),pe=R.material;pe.visible&&M.push(R,ve,pe,X,Lt.z,null,U)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(ze))){let ve=ee.update(R),pe=R.material;if(z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Lt.copy(ve.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(We)),Array.isArray(pe)){let Se=ve.groups;for(let we=0,Be=Se.length;we<Be;we++){let Ve=Se[we],Ee=pe[Ve.materialIndex];Ee&&Ee.visible&&M.push(R,ve,Ee,X,Lt.z,Ve,U)}}else pe.visible&&M.push(R,ve,pe,X,Lt.z,null,U)}}let me=R.children;for(let ve=0,pe=me.length;ve<pe;ve++)Ja(me[ve],U,X,z)}function Lf(R,U,X,z){let{opaque:V,transmissive:me,transparent:ve}=R;w.setupLightsView(X),qe===!0&&Te.setGlobalState(y.clippingPlanes,X),z&&b.viewport(q.copy(z)),V.length>0&&wi(V,U,X),me.length>0&&wi(me,U,X),ve.length>0&&wi(ve,U,X),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Df(R,U,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Ee=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new an(1,1,{generateMipmaps:!0,type:Ee?Pn:Jt,minFilter:Qt,samples:Math.max(4,P.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let me=w.state.transmissionRenderTarget[z.id],ve=z.viewport||q;me.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let pe=y.getRenderTarget(),Se=y.getActiveCubeFace(),we=y.getActiveMipmapLevel();y.setRenderTarget(me),y.getClearColor(Le),Ue=y.getClearAlpha(),Ue<1&&y.setClearColor(16777215,.5),y.clear(),_t&&Fe.render(X);let Be=y.toneMapping;y.toneMapping=_n;let Ve=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),qe===!0&&Te.setGlobalState(y.clippingPlanes,z),wi(R,X,z),Z.updateMultisampleRenderTarget(me),Z.updateRenderTargetMipmap(me),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Qe=0,Mt=U.length;Qe<Mt;Qe++){let ht=U[Qe],{object:rt,geometry:Ht,material:_e,group:Vt}=ht;if(_e.side===jt&&rt.layers.test(z.layers)){let Ye=_e.side;_e.side=qt,_e.needsUpdate=!0,If(rt,X,z,Ht,_e,Vt),_e.side=Ye,_e.needsUpdate=!0,Ee=!0}}Ee===!0&&(Z.updateMultisampleRenderTarget(me),Z.updateRenderTargetMipmap(me))}y.setRenderTarget(pe,Se,we),y.setClearColor(Le,Ue),Ve!==void 0&&(z.viewport=Ve),y.toneMapping=Be}function wi(R,U,X){let z=U.isScene===!0?U.overrideMaterial:null;for(let V=0,me=R.length;V<me;V++){let ve=R[V],{object:pe,geometry:Se,group:we}=ve,Be=ve.material;Be.allowOverride===!0&&z!==null&&(Be=z),pe.layers.test(X.layers)&&If(pe,U,X,Se,Be,we)}}function If(R,U,X,z,V,me){D!==null&&V.isNodeMaterial&&D.setObject(R,V),R.onBeforeRender(y,U,X,z,V,me),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(y,U,X,z,R,me),V.transparent===!0&&V.side===jt&&V.forceSinglePass===!1?(V.side=qt,V.needsUpdate=!0,y.renderBufferDirect(X,U,z,V,R,me),V.side=Zo,V.needsUpdate=!0,y.renderBufferDirect(X,U,z,V,R,me),V.side=jt):y.renderBufferDirect(X,U,z,V,R,me),R.onAfterRender(y,U,X,z,V,me)}function bi(R,U,X){U.isScene!==!0&&(U=Kt);let z=W.get(R),V=w.state.lights,me=w.state.shadowsArray,ve=V.state.version,pe=le.getParameters(R,V.state,me,U,X,w.state.lightProbeGridArray),Se=le.getProgramCacheKey(pe),we=z.programs;z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let Be=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;z.envMap=oe.get(R.envMap||z.environment,Be),z.envMapRotation=z.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,we===void 0&&(R.addEventListener("dispose",Tn),we=new Map,z.programs=we);let Ve=we.get(Se);if(Ve!==void 0){if(z.currentProgram===Ve&&z.lightsStateVersion===ve)return Nf(R,pe),Ve}else pe.uniforms=le.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,X,pe),R.onBeforeCompile(pe,y),Ve=le.acquireProgram(pe,Se),we.set(Se,Ve),z.uniforms=pe.uniforms;let Ee=z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ee.clippingPlanes=Te.uniform),Nf(R,pe),z.needsLights=ag(R),z.lightsStateVersion=ve,z.needsLights&&(Ee.ambientLightColor.value=V.state.ambient,Ee.lightProbe.value=V.state.probe,Ee.sunLights.value=V.state.sun,Ee.sunLightShadows.value=V.state.sunShadow,Ee.directionalLights.value=V.state.directional,Ee.directionalLightShadows.value=V.state.directionalShadow,Ee.spotLights.value=V.state.spot,Ee.spotLightShadows.value=V.state.spotShadow,Ee.rectAreaLights.value=V.state.rectArea,Ee.ltc_1.value=V.state.rectAreaLTC1,Ee.ltc_2.value=V.state.rectAreaLTC2,Ee.pointLights.value=V.state.point,Ee.pointLightShadows.value=V.state.pointShadow,Ee.hemisphereLights.value=V.state.hemi,Ee.sunShadowMatrix.value=V.state.sunShadowMatrix,Ee.sunShadowCascade.value=V.state.sunShadowCascade,Ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ee.spotLightMatrix.value=V.state.spotLightMatrix,Ee.spotLightMap.value=V.state.spotLightMap,Ee.pointShadowMatrix.value=V.state.pointShadowMatrix),z.lightProbeGrid=w.state.lightProbeGridArray.length>0,z.currentProgram=Ve,z.uniformsList=null,Ve}function Uf(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=ar.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function Nf(R,U){let X=W.get(R);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function og(R,U){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;v.setFromMatrixPosition(U.matrixWorld);for(let X=0,z=R.length;X<z;X++){let V=R[X];if(V.texture!==null&&V.boundingBox.containsPoint(v))return V}return null}function rg(R,U,X,z,V){U.isScene!==!0&&(U=Kt),Z.resetTextureUnits();let me=U.fog,ve=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,pe=$===null?y.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:mt.workingColorSpace,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,we=oe.get(z.envMap||ve,Se),Be=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ve=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ee=!!X.morphAttributes.position,Qe=!!X.morphAttributes.normal,Mt=!!X.morphAttributes.color,ht=_n;z.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ht=y.toneMapping);let rt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ht=rt!==void 0?rt.length:0,_e=W.get(z),Vt=w.state.lights;if(qe===!0&&(lt===!0||R!==K)){let ft=R===K&&z.id===G;Te.setState(z,R,ft)}let Ye=!1;z.version===_e.__version?(_e.needsLights&&_e.lightsStateVersion!==Vt.state.version||_e.outputColorSpace!==pe||V.isBatchedMesh&&_e.batching===!1||!V.isBatchedMesh&&_e.batching===!0||V.isBatchedMesh&&_e.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&_e.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&_e.instancing===!1||!V.isInstancedMesh&&_e.instancing===!0||V.isSkinnedMesh&&_e.skinning===!1||!V.isSkinnedMesh&&_e.skinning===!0||V.isInstancedMesh&&_e.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&_e.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&_e.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&_e.instancingMorph===!1&&V.morphTexture!==null||_e.envMap!==we||z.fog===!0&&_e.fog!==me||_e.numClippingPlanes!==void 0&&(_e.numClippingPlanes!==Te.numPlanes||_e.numIntersection!==Te.numIntersection)||_e.vertexAlphas!==Be||_e.vertexTangents!==Ve||_e.morphTargets!==Ee||_e.morphNormals!==Qe||_e.morphColors!==Mt||_e.toneMapping!==ht||_e.morphTargetsCount!==Ht||!!_e.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(Ye=!0):(Ye=!0,_e.__version=z.version);let on=_e.currentProgram;Ye===!0&&(on=bi(z,U,V),D&&z.isNodeMaterial&&D.onUpdateProgram(z,on,_e));let An=!1,Kn=!1,$o=!1,nt=on.getUniforms(),xt=_e.uniforms;if(b.useProgram(on.program)&&(An=!0,Kn=!0,$o=!0),z.id!==G&&(G=z.id,Kn=!0),_e.needsLights){let ft=og(w.state.lightProbeGridArray,V);_e.lightProbeGrid!==ft&&(_e.lightProbeGrid=ft,Kn=!0)}if(An||K!==R){b.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),nt.setValue(H,"projectionMatrix",R.projectionMatrix),nt.setValue(H,"viewMatrix",R.matrixWorldInverse);let qn=nt.map.cameraPosition;qn!==void 0&&qn.setValue(H,pt.setFromMatrixPosition(R.matrixWorld)),P.logarithmicDepthBuffer&&nt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&nt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,Kn=!0,$o=!0)}if(_e.needsLights&&(Vt.state.sunShadowMap.length>0&&nt.setValue(H,"sunShadowMap",Vt.state.sunShadowMap,Z),Vt.state.directionalShadowMap.length>0&&nt.setValue(H,"directionalShadowMap",Vt.state.directionalShadowMap,Z),Vt.state.spotShadowMap.length>0&&nt.setValue(H,"spotShadowMap",Vt.state.spotShadowMap,Z),Vt.state.pointShadowMap.length>0&&nt.setValue(H,"pointShadowMap",Vt.state.pointShadowMap,Z)),V.isSkinnedMesh){nt.setOptional(H,V,"bindMatrix"),nt.setOptional(H,V,"bindMatrixInverse");let ft=V.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),nt.setValue(H,"boneTexture",ft.boneTexture,Z))}V.isBatchedMesh&&(nt.setOptional(H,V,"batchingTexture"),nt.setValue(H,"batchingTexture",V._matricesTexture,Z),nt.setOptional(H,V,"batchingIdTexture"),nt.setValue(H,"batchingIdTexture",V._indirectTexture,Z),nt.setOptional(H,V,"batchingColorTexture"),V._colorsTexture!==null&&nt.setValue(H,"batchingColorTexture",V._colorsTexture,Z));let Yn=X.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&F.update(V,X,on),(Kn||_e.receiveShadow!==V.receiveShadow)&&(_e.receiveShadow=V.receiveShadow,nt.setValue(H,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(xt.envMapIntensity.value=U.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=eE()),Kn){if(nt.setValue(H,"toneMappingExposure",y.toneMappingExposure),_e.needsLights&&ig(xt,$o),me&&z.fog===!0&&be.refreshFogUniforms(xt,me),be.refreshMaterialUniforms(xt,z,te,Y,w.state.transmissionRenderTarget[R.id]),_e.needsLights&&_e.lightProbeGrid){let ft=_e.lightProbeGrid;xt.probesSH.value=ft.texture,xt.probesMin.value.copy(ft.boundingBox.min),xt.probesMax.value.copy(ft.boundingBox.max),xt.probesResolution.value.copy(ft.resolution)}ar.upload(H,Uf(_e),xt,Z)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ar.upload(H,Uf(_e),xt,Z),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&nt.setValue(H,"center",V.center),nt.setValue(H,"modelViewMatrix",V.modelViewMatrix),nt.setValue(H,"normalMatrix",V.normalMatrix),nt.setValue(H,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let ft=z.uniformsGroups;for(let qn=0,Xo=ft.length;qn<Xo;qn++){let Of=ft[qn];ne.update(Of,on),ne.bind(Of,on)}}return on}function ig(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.sunLights.needsUpdate=U,R.sunLightShadows.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function ag(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,U,X){let z=W.get(R);z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),W.get(R.texture).__webglTexture=U,W.get(R.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,U){let X=W.get(R);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,X=0){$=R,B=U,O=X;let z=null,V=!1,me=!1;if(R){let pe=W.get(R);if(pe.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(H.FRAMEBUFFER,pe.__webglFramebuffer),q.copy(R.viewport),ae.copy(R.scissor),re=R.scissorTest,b.viewport(q),b.scissor(ae),b.setScissorTest(re),G=-1;return}else if(pe.__webglFramebuffer===void 0)Z.setupRenderTarget(R);else if(pe.__hasExternalTextures)Z.rebindTextures(R,W.get(R.texture).__webglTexture,W.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Be=R.depthTexture;if(pe.__boundDepthTexture!==Be){if(Be!==null&&W.has(Be)&&(R.width!==Be.image.width||R.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(R)}}let Se=R.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let we=W.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(we[U])?z=we[U][X]:z=we[U],V=!0):R.samples>0&&Z.useMultisampledRTT(R)===!1?z=W.get(R).__webglMultisampledFramebuffer:Array.isArray(we)?z=we[X]:z=we,q.copy(R.viewport),ae.copy(R.scissor),re=R.scissorTest}else q.copy(se).multiplyScalar(te).floor(),ae.copy(ke).multiplyScalar(te).floor(),re=Rt;if(X!==0&&(z=I),b.bindFramebuffer(H.FRAMEBUFFER,z)&&b.drawBuffers(R,z),b.viewport(q),b.scissor(ae),b.setScissorTest(re),V){let pe=W.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,X)}else if(me){let pe=U;for(let Se=0;Se<R.textures.length;Se++){let we=W.get(R.textures[Se]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Se,we.__webglTexture,X,pe)}}else if(R!==null&&X!==0){let pe=W.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,X)}G=-1};function Ff(R){let U=W.get(R);return(U.__readFormat!==R.format||U.__readType!==R.type)&&(U.__readFormat=R.format,U.__readType=R.type,U.__formatReadable=P.textureFormatReadable(R.format),U.__typeReadable=P.textureTypeReadable(R.type)),U}this.readRenderTargetPixels=function(R,U,X,z,V,me,ve,pe=0){if(!(R&&R.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=W.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){b.bindFramebuffer(H.FRAMEBUFFER,Se);try{let we=R.textures[pe],Be=we.format,Ve=we.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let Ee=Ff(we);if(Ee.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-z&&X>=0&&X<=R.height-V&&H.readPixels(U,X,z,V,ue.convert(Be),ue.convert(Ve),me)}finally{let we=$!==null?W.get($).__webglFramebuffer:null;b.bindFramebuffer(H.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(R,U,X,z,V,me,ve,pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=W.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(U>=0&&U<=R.width-z&&X>=0&&X<=R.height-V){b.bindFramebuffer(H.FRAMEBUFFER,Se);let we=R.textures[pe],Be=we.format,Ve=we.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let Ee=Ff(we);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Qe),H.bufferData(H.PIXEL_PACK_BUFFER,me.byteLength,H.STREAM_READ),H.readPixels(U,X,z,V,ue.convert(Be),ue.convert(Ve),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Mt=$!==null?W.get($).__webglFramebuffer:null;b.bindFramebuffer(H.FRAMEBUFFER,Mt);let ht=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await nd(H,ht,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Qe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Qe),H.deleteSync(ht),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,U=null,X=0){let z=Math.pow(2,-X),V=Math.floor(R.image.width*z),me=Math.floor(R.image.height*z),ve=U!==null?U.x:0,pe=U!==null?U.y:0;Z.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,X,0,0,ve,pe,V,me),b.unbindTexture()},this.copyTextureToTexture=function(R,U,X=null,z=null,V=0,me=0){let ve,pe,Se,we,Be,Ve,Ee,Qe,Mt,ht=R.isCompressedTexture?R.mipmaps[me]:R.image;if(X!==null)ve=X.max.x-X.min.x,pe=X.max.y-X.min.y,Se=X.isBox3?X.max.z-X.min.z:1,we=X.min.x,Be=X.min.y,Ve=X.isBox3?X.min.z:0;else{let xt=Math.pow(2,-V);ve=Math.floor(ht.width*xt),pe=Math.floor(ht.height*xt),R.isDataArrayTexture?Se=ht.depth:R.isData3DTexture?Se=Math.floor(ht.depth*xt):Se=1,we=0,Be=0,Ve=0}z!==null?(Ee=z.x,Qe=z.y,Mt=z.z):(Ee=0,Qe=0,Mt=0);let rt=ue.convert(U.format),Ht=ue.convert(U.type),_e;U.isData3DTexture?(Z.setTexture3D(U,0),_e=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Z.setTexture2DArray(U,0),_e=H.TEXTURE_2D_ARRAY):(Z.setTexture2D(U,0),_e=H.TEXTURE_2D),b.activeTexture(H.TEXTURE0),b.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),b.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),b.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let Vt=b.getParameter(H.UNPACK_ROW_LENGTH),Ye=b.getParameter(H.UNPACK_IMAGE_HEIGHT),on=b.getParameter(H.UNPACK_SKIP_PIXELS),An=b.getParameter(H.UNPACK_SKIP_ROWS),Kn=b.getParameter(H.UNPACK_SKIP_IMAGES);b.pixelStorei(H.UNPACK_ROW_LENGTH,ht.width),b.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ht.height),b.pixelStorei(H.UNPACK_SKIP_PIXELS,we),b.pixelStorei(H.UNPACK_SKIP_ROWS,Be),b.pixelStorei(H.UNPACK_SKIP_IMAGES,Ve);let $o=R.isDataArrayTexture||R.isData3DTexture,nt=U.isDataArrayTexture||U.isData3DTexture;if(R.isDepthTexture){let xt=W.get(R),Yn=W.get(U),ft=W.get(xt.__renderTarget),qn=W.get(Yn.__renderTarget);b.bindFramebuffer(H.READ_FRAMEBUFFER,ft.__webglFramebuffer),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Xo=0;Xo<Se;Xo++)$o&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(R).__webglTexture,V,Ve+Xo),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(U).__webglTexture,me,Mt+Xo)),H.blitFramebuffer(we,Be,ve,pe,Ee,Qe,ve,pe,H.DEPTH_BUFFER_BIT,H.NEAREST);b.bindFramebuffer(H.READ_FRAMEBUFFER,null),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||W.has(R)){let xt=W.get(R),Yn=W.get(U);b.bindFramebuffer(H.READ_FRAMEBUFFER,L),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let ft=0;ft<Se;ft++)$o?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.__webglTexture,V,Ve+ft):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,V),nt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Yn.__webglTexture,me,Mt+ft):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Yn.__webglTexture,me),V!==0?H.blitFramebuffer(we,Be,ve,pe,Ee,Qe,ve,pe,H.COLOR_BUFFER_BIT,H.NEAREST):nt?H.copyTexSubImage3D(_e,me,Ee,Qe,Mt+ft,we,Be,ve,pe):H.copyTexSubImage2D(_e,me,Ee,Qe,we,Be,ve,pe);b.bindFramebuffer(H.READ_FRAMEBUFFER,null),b.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else nt?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(_e,me,Ee,Qe,Mt,ve,pe,Se,rt,Ht,ht.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(_e,me,Ee,Qe,Mt,ve,pe,Se,rt,ht.data):H.texSubImage3D(_e,me,Ee,Qe,Mt,ve,pe,Se,rt,Ht,ht):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,me,Ee,Qe,ve,pe,rt,Ht,ht.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,me,Ee,Qe,ht.width,ht.height,rt,ht.data):H.texSubImage2D(H.TEXTURE_2D,me,Ee,Qe,ve,pe,rt,Ht,ht);b.pixelStorei(H.UNPACK_ROW_LENGTH,Vt),b.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ye),b.pixelStorei(H.UNPACK_SKIP_PIXELS,on),b.pixelStorei(H.UNPACK_SKIP_ROWS,An),b.pixelStorei(H.UNPACK_SKIP_IMAGES,Kn),me===0&&U.generateMipmaps&&H.generateMipmap(_e),b.unbindTexture()},this.initRenderTarget=function(R){W.get(R).__webglFramebuffer===void 0&&Z.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Z.setTextureCube(R,0):R.isData3DTexture?Z.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Z.setTexture2DArray(R,0):Z.setTexture2D(R,0),b.unbindTexture()},this.resetState=function(){B=0,O=0,$=null,b.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(n),t.unpackColorSpace=mt._getUnpackColorSpace()}};var tE=120,nE=.6,oE=.55,ah=e=>{let n=Ki(gt.fog);return Ki(e).map((t,o)=>t/n[o])},Ol=e=>`vec3(${e.map(n=>n.toFixed(4)).join(", ")})`,rE=ah(gt.hazeSun),iE=ah(gt.hazeShade),rh=e=>Ki(e).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4),aE=rh(gt.hazeLand).map((e,n)=>e/rh(gt.fog)[n]),sE=wd-1,Fl=Object.freeze({from:1800,to:3800,by:.65});var sh=`
vec3 hazeTint( vec3 fogCol, vec3 dir ) {
  float toSun = dot( dir, hazeSunDir ) * 0.5 + 0.5;
  return fogCol * mix( ${Ol(iE)}, ${Ol(rE)}, toSun * toSun );
}
`,lh="uniform vec3 hazeSunDir;",lE=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogRay;
#endif
`,cE=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  // From the camera to here, in world directions (the view's rotation undone).
  vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif
`;function fE(){return`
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
  ${lh}
  ${sh}
#endif
`}var uE=`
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
    hazeDensity *= ${oE.toFixed(3)};
  #endif
  float hazeDist = length( vFogRay );
  vec3 hazeDir = vFogRay / max( hazeDist, 1e-3 );
  float hazeY = max( 0.0, cameraPosition.y + 0.5 * vFogRay.y );
  float hazeThin = 1.0 - ${nE.toFixed(3)} * ( 1.0 - exp2( - hazeY / ${tE.toFixed(1)} ) );
  float hazeD = hazeDensity * hazeThin * hazeDist;
  float fogFactor = 1.0 - exp( - hazeD * hazeD );
  // (The land's own haze colour, gone as the day turns misty: hazeLand.)
  #ifdef FOG_EXP2
    float hazeMist = 0.0;
  #else
    float hazeMist = clamp( ( fogNear / max( fogFar, 1e-9 ) - 1.0 ) / ${sE.toFixed(3)}, 0.0, 1.0 );
  #endif
  float hazeBack = max( hazeMist, ${Fl.by.toFixed(3)} * smoothstep( ${Fl.from.toFixed(1)}, ${Fl.to.toFixed(1)}, hazeDist ) );
  // (Water that mirrors the sky - the sea - takes the sky's: HAZE_SKY.)
  #ifdef HAZE_SKY
    hazeBack = 1.0;
  #endif
  vec3 hazeOnLand = hazeTint( fogColor, hazeDir ) * mix( ${Ol(aE)}, vec3( 1.0 ), hazeBack );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeOnLand, fogFactor );
#endif
`,ea=null;function bR(e){if(!ea){ea=e.clone().normalize(),De.fog_pars_vertex=lE,De.fog_vertex=cE,De.fog_pars_fragment=fE(),De.fog_fragment=uE;for(let n of[...Object.values(ln??{}).map(t=>t?.uniforms),de?.fog])n?.fogColor&&(n.hazeSunDir={value:ea.clone()})}}var TR=()=>ea;function AR(){return`${lh}
${sh}`}var RR=e=>({value:e.clone().normalize()}),yR=.5,Xr=1,Hl=new Set;function CR(e){Xr=e;for(let n of Hl){let t=n.deref();t?t.setHaze(t.times,t.readable):Hl.delete(n)}}var ih=class e extends sl{constructor(n,t){super(n,t*Xr,t*Xr),this.isHazeFog=!0,this.fair=t,this.times=1,this.readable=1,Hl.add(new WeakRef(this))}setHaze(n,t=1){this.times=n,this.readable=t,this.near=this.fair*n*Xr,this.far=this.fair*Math.min(n,t)*Xr}get density(){return this.near}clone(){return new e(this.color,this.fair)}};var cn=["standard","medium","high","ultra"],kt={standard:"Very low",medium:"Low",high:"Standard",ultra:"Medium"},dE={standard:"Standard",medium:"Medium",high:"High",ultra:"Ultra"};function LR(e,n){let t=e?.setting??e?.level;return n||!cn.includes(t)?"":`The graphics settings have new names - your ${dE[t]} is now called ${kt[t]}, the same picture. Very low, Low, Standard and Medium today; a new High and Ultra come later.`}var hE="medium",Bl=cn.at(-1),Po=e=>cn.indexOf(e),cr=(e,n)=>Po(e)>Po(n),lr=e=>cn.includes(e);function to(e={}){let n=e&&typeof e=="object"?e:{},t=n.level==="standard"?"standard":n.level===void 0?null:"medium",o=lr(n.highest)?n.highest:Bl,r=lr(n.setting)?n.setting:t??hE;return cr(r,o)&&(r=o),{setting:r,highest:o,fixed:n.fixed===!0||n.valve===!1}}function Kr(e,{setting:n,highest:t,fixed:o}){let r={...e&&typeof e=="object"?e:{},setting:n,highest:t===Bl?null:t,fixed:!!o};return r.level=n==="standard"?"standard":"high",r}function ta(e,n){let t=to(e);return lr(n)?Kr(e,{...t,setting:n,highest:cr(n,t.highest)?n:t.highest}):Kr(e,t)}function DR(e,n){let t=to(e);return lr(n)?Kr(e,{...t,highest:n,setting:cr(t.setting,n)?n:t.setting}):Kr(e,t)}function IR(e,n){return Kr(e,{...to(e),fixed:!!n})}function ch(e,n=Bl){let t=Po(e);return t<0||t>=Po(n)?cn[0]:cn[t+1]}function fh(e,n){let t=r=>r.first?100:r.of==="effects"?99:r.of==="picture"?-1:Po(r.of),o=r=>r.of==="picture"||r.of==="effects"||r.of!=="standard"&&lr(r.of)&&!cr(r.of,e);return n.filter(o).sort((r,i)=>t(i)-t(r)||r.order-i.order)}function UR({built:e,steps:n=[],shed:t=0,scale:o=1}){let r=pE({built:e,steps:n,shed:t}),i=n.slice(0,t).some(s=>s.of===r),a=`${kt[e]??e}${r!==e?` \u2192 ${kt[r]}`:""}${i?" (reduced)":""}`;return o<1?`${a}, picture ${Math.round(o*100)}%`:a}function pE({built:e,steps:n=[],shed:t=0}){let o=n.slice(0,t),r=e;for(;cr(r,"medium");){let i=n.filter(a=>a.of===r);if(!i.length||!i.every(a=>o.includes(a)))break;r=cn[Po(r)-1]}return r}function NR(e,n){return e.filter(t=>t.of!=="picture"&&cr(t.of,n)).length}function FR(e,n){if(!Number.isInteger(n)||n<1||n>e.length)return null;let t=e[n-1];if(t.of==="picture"||!lr(t.of)||e.filter(i=>i.of===t.of).at(-1)!==t)return null;let r=cn[Po(t.of)-1];return r&&r!=="standard"?{upper:t.of,lower:r}:null}function OR({upper:e,lower:n}){return`The graphics keep switching between ${kt[e]} and ${kt[n]} on this PC. Make ${kt[n]} the highest setting?`}function HR({built:e,fixed:n=!1,spent:t=!0,next:o="standard"}){return n?"slow picture":e==="standard"||!t?"":o==="standard"?`G for ${kt.standard}`:`${kt.standard} in Settings`}function BR({upper:e,lower:n}){return`Kept switching ${kt[e]} \u2194 ${kt[n]}: ${kt[n]} as the highest setting would suit this PC`}var mE=1800*1e3;function uh(e,n=null,t=Date.now(),o=""){let r=e??{},i="",a=null,s=null,l=new URLSearchParams(o).get("graphics");if(cn.includes(l))r=ta(r,l),i=`Started on ${kt[l]} graphics - G changes it`;else{let c=to(r),f=h=>cn.indexOf(h),d=n&&typeof n=="object"&&!n.left&&f(n.setting)>=0&&f(n.setting)<=f(c.setting)&&Number.isFinite(n.at)&&t-n.at>=0&&t-n.at<mE?cn[f(n.setting)-1]:null;d&&(a=d,s=n.setting,i=`${kt[n.setting]} graphics stopped part-way through starting last time on this PC, so this start is on ${kt[d]} to be safe. Your ${kt[c.setting]} is kept: the next start is on it again`)}return a??=to(r).setting,{graphics:r,setting:a,changed:r!==e,lowered:s,note:{setting:a,at:t},message:i}}function zR(e){return e&&typeof e=="object"?{...e,left:!0}:e}var Yr=uh(Yt("graphics",{}),Yt("startGuard",null),Date.now(),typeof location>"u"?"":location.search);Yr.changed&&Dr("graphics",Yr.graphics);Dr("startGuard",Yr.note);if(typeof location<"u"&&/[?&]graphics=/.test(location.search)){let e=new URL(location.href);e.searchParams.delete("graphics"),history.replaceState(history.state,"",e)}var KR=Yr.message;function YR(){Dr("startGuard",null)}var dt=Yr.setting,Pe=dt!=="standard",Pt=dt==="high"||dt==="ultra",st=dt==="ultra",Nt=typeof window<"u"&&!!window.pocket;function gE(){return to(Yt("graphics",{}))}function qR(){let e=gE();return ch(e.setting,e.highest)}function ZR(e){Dr("graphics",ta(Yt("graphics",{}),e)),location.reload()}var na={ultra:300,high:300,medium:220,standard:150,least:100},qr={camera:{ultra:80,high:70,medium:55,standard:50},close:50,give:8},hh=20,_E=.6;function ph(e,n=_E){return Object.fromEntries(Object.entries(e).map(([t,o])=>[t,typeof o=="number"?Math.round(o*n):o]))}var Gl={ultra:120,high:45},vE=10,mh={ultra:120,high:140},gh={ultra:40,high:36},_h={ultra:!0},vh={ultra:!0,high:!0},dh={bin:25,band:12};function xE(e,n,{bin:t=dh.bin,band:o=dh.band}={}){let r=new Uint8Array(e.length);if(!n?.length||!e.length)return r;let i=e.map(([l,c])=>{let f={d:1/0,s:0,side:1},u=0;for(let d=0;d<Math.max(1,n.length-1);d++){let[h,m]=n[d],[S,g]=n[d+1]??n[d],p=S-h,x=g-m,E=Math.hypot(p,x),v=E>0?Math.max(0,Math.min(1,((l-h)*p+(c-m)*x)/(E*E))):0,M=h+p*v,w=m+x*v,A=Math.hypot(l-M,c-w);A<f.d&&(f={d:A,s:u+E*v,side:p*(c-m)-x*(l-h)>=0?1:-1}),u+=E}return f}),a=new Map,s=(l,c)=>`${l}:${c}`;for(let l of i){let c=s(l.side,Math.floor(l.s/t));a.set(c,Math.min(a.get(c)??1/0,l.d))}return i.forEach((l,c)=>{let f=Math.floor(l.s/t),u=1/0;for(let d of[f-1,f,f+1])u=Math.min(u,a.get(s(l.side,d))??1/0);l.d<=u+o&&(r[c]=1)}),r}var SE=19;function xh(e,[n,t],o,{distance:r=Gl.high,give:i=vE,front:a=null,frontDistance:s=0,max:l=1/0,always:c=null,ahead:f=null,behind:u=SE}={}){let d=f?.dir?Math.hypot(f.dir[0],f.dir[1]):0,[h,m]=d>1e-6?[f.dir[0]/d,f.dir[1]/d]:[0,0],S=[],g=e.length/2,p=new Uint8Array(g),x=[];for(let E=0;E<g;E++){if(c?.[E]){p[E]=1;continue}let v=Math.hypot(e[E*2]-n,e[E*2+1]-t),M=o[E]===1;if(d>1e-6){let _=(e[E*2]-n)*h+(e[E*2+1]-t)*m;if(M?_<-u-i/2:_<-u+i/2)continue}let w=a?.[E]?Math.max(r,s):r;w>0&&(M?v<=w+i/2:v<w-i/2)&&(p[E]=1,w>r&&!(M?v<=r+i/2:v<r-i/2)&&x.push([v,E]))}if(x.length>l){x.sort((E,v)=>E[0]-v[0]);for(let[,E]of x.slice(Math.max(0,l)))p[E]=0}for(let E=0;E<g;E++)o[E]===1!=(p[E]===1)&&(o[E]=p[E],S.push(E));return S}function kl(e,{far:n=!1,close:t=!1,boughs:o=!0}={},{nearOnly:r=!1,plain:i=!1,worn:a=!1}={}){return e==="far"?n:n?!1:e==="limbs"||e==="cardsClose"||e==="core"?t:i?!t&&!o:a?e==="cards"?!t&&o:t||o:e==="cards"||r?!t:!0}var In={on:{high:!0},sides:6,toward:1,spread:60,reach:3,least:14,cover:.8,near:40,give:10};function Sh(e,{facing:n=null,sides:t=In.sides,toward:o=In.toward,spread:r=In.spread,reach:i=In.reach,least:a=In.least,cover:s=In.cover}={}){let l=e.length/4,c=new Uint8Array(l),f=a;for(let x=0;x<l;x++)f=Math.max(f,e[x*4+3]*i);let u=f,d=new Map,h=(x,E)=>x*73856093+E*19349663;for(let x=0;x<l;x++){let E=h(Math.floor(e[x*4]/u),Math.floor(e[x*4+1]/u));d.has(E)?d.get(E).push(x):d.set(E,[x])}let m=n?.length?n:null,S=r*Math.PI/180,g=m?o:t,p=m?xE(Array.from({length:l},(x,E)=>[e[E*4],e[E*4+1]]),m):null;for(let x=0;x<l;x++){if(p?.[x])continue;let[E,v,M,w]=[e[x*4],e[x*4+1],e[x*4+2],e[x*4+3]],A=Math.max(a,w*i),_=m?EE(E,v,m):null,T=_?Math.atan2(_[1]-v,_[0]-E):0;if(_&&Math.hypot(_[0]-E,_[1]-v)<1e-6)continue;let y=new Uint8Array(g),C=0,D=Math.floor(E/u),I=Math.floor(v/u);for(let L=D-1;L<=D+1&&C<g;L++)for(let N=I-1;N<=I+1&&C<g;N++)for(let B of d.get(h(L,N))??[]){if(B===x||e[B*4+2]<M*s)continue;let O=e[B*4]-E,$=e[B*4+1]-v,G=Math.hypot(O,$);if(G>A||G===0)continue;let K;if(m){let q=Math.atan2(Math.sin(Math.atan2($,O)-T),Math.cos(Math.atan2($,O)-T));if(Math.abs(q)>S)continue;K=Math.min(g-1,Math.floor((q+S)/(2*S)*g))}else K=Math.floor((Math.atan2($,O)+Math.PI)/(Math.PI*2)*t)%t;y[K]||(y[K]=1,C++)}C===g&&(c[x]=1)}return c}function EE(e,n,t){let o=null,r=1/0;for(let i=0;i<t.length;i++){let[a,s]=t[i],[l,c]=t[i+1]??t[i],f=l-a,u=c-s,d=f*f+u*u,h=d>0?Math.max(0,Math.min(1,((e-a)*f+(n-s)*u)/d)):0,m=a+f*h,S=s+u*h,g=(e-m)**2+(n-S)**2;g<r&&([o,r]=[[m,S],g])}return o}function Eh(e,n,t,o,{near:r=In.near,give:i=In.give}={}){let a=[];n=(n??[]).filter(l=>l?.length);let s=e.length/2;for(let l=0;l<s;l++){if(!t[l])continue;let c=1/0;for(let d of n)c=Math.min(c,Mh(e[l*2],e[l*2+1],d));let f=o[l]===1,u=f?c<=r+i/2:c<r-i/2;u!==f&&(o[l]=u?1:0,a.push(l))}return a}function Mh(e,n,t){let o=1/0;for(let r=0;r<t.length;r++){let[i,a]=t[r],s=t[r+1],l;if(!s)l=(e-i)**2+(n-a)**2;else{let[c,f]=s,u=c-i,d=f-a,h=u*u+d*d,m=h>0?Math.max(0,Math.min(1,((e-i)*u+(n-a)*d)/h)):0;l=(e-i-u*m)**2+(n-a-d*m)**2}l<o&&(o=l)}return Math.sqrt(o)}function zl(e,n,t,{distance:o=na.medium,hysteresis:r=hh,never:i=null,shrubs:a=null,only:s=null}={}){let l=[];if(n=(n??[]).filter(h=>h?.length),!n.length)return l;let c=o+r/2,f=o-r/2,u=e.length/2,d=n[0][0];for(let h=0;h<u;h++){let m=t[h]===1,S=!1;if(a?.flags[h])S=wh(e,h,d[0],d[1],m,a,o);else{if(s==="shrubs")continue;if(!i?.[h]){let g=1/0;for(let p of n)g=Math.min(g,Mh(e[h*2],e[h*2+1],p));S=m?g>=f:g>c}}S!==m&&(t[h]=S?1:0,l.push(h))}return l}function wh(e,n,t,o,r,i,a){return Math.hypot(e[n*2]-t,e[n*2+1]-o)>Math.min(i.front?.[n]?i.camera:i.close,a)+(r?-1:1)*(qr.give/2)}function bh(e,n,t,o,r,i=1/0){let a=e.length/2;for(let s=0;s<a;s++)if(r.flags[s]&&wh(e,s,t,o,n[s]===1,r,i)!==(n[s]===1))return!0;return!1}function Th(e,n,t,o,{distance:r=na.medium,hysteresis:i=hh,skip:a=null}={}){let s=r-i,l=s*s,c=e.length/2;for(let f=0;f<c;f++){if(n[f]!==1||a?.[f])continue;let u=e[f*2]-t,d=e[f*2+1]-o;if(u*u+d*d<l)return!0}return!1}function Ah({cut:e=!1,newPlan:n=!1,tooClose:t=!1}={}){return e||n||t}function Vl(e,n){return n?.length?Array.isArray(n[0]?.[0])?[[e],...n]:[[e],n]:[[e]]}var Wl={bark:{full:14,fade:28,depth:.05,cracks:.55,lean:1.3},leaves:{full:45,fade:72,through:.08,behind:.05,glint:.04,shade:.4}};var fr=[{id:"grade",label:"Warm colour and vignette",cost:"light",help:"A slightly warmer colour over the whole picture with a little more contrast, and the corners a touch darker, as a camera sees it."},{id:"ao",label:"Ambient occlusion",cost:"heavy",step:"ambient occlusion",heavy:!0,help:"A soft shade where things meet the ground near you - the foot of a trunk, under a bunker's lip, along a wall - so they sit in it rather than float."},{id:"fxaa",label:"Smooth edges (FXAA)",cost:"light",help:"Smooths the jagged edges the picture's own smoothing misses: leaves, grass blades, thin flag poles."},{id:"sharpen",label:"Sharper picture",cost:"light",costWhen:"with any other of the picture's effects on",help:"The picture's fine detail - grass blades, leaves, the far tree line - brought back where smoothing softens it, most on the highest setting, whose picture is built up over time. Edges that are sharp already are left alone, and so is the sky."},{id:"bloom",label:"Bloom",cost:"some",step:"bloom",heavy:!0,help:"A soft glow round only the very brightest things - sun on water, the white of the ball in sunlight. Held back: nothing else glows."},{id:"sky",label:"Detailed sky",cost:"light",help:"High, thin wisps of cloud across the sky above the cumulus, and the full number of clouds. Off: a plain sky with fewer clouds."},{id:"haze",label:"Distance haze",cost:"none",help:"The air's haze, so far hills and woods fade into the sky. Off: a clearer day, the haze only right at the edge of the world."},{id:"textures",label:"Sharp ground textures",cost:"some",costWhen:"and more of the graphics card's memory",reload:!0,notOn:["standard"],help:"Grass blades and sand grains you can see on the ground near the ball, as Standard has, on Low too. A\xB2 Golf reloads to change it."},{id:"dof",label:"Blur the far distance",cost:"some",step:"the far blur",heavy:!0,help:"The far hills and woods, beyond any green, softly out of focus, as a camera focused on the hole sees them."},{id:"shafts",label:"Sun shafts and glow",cost:"heavy",costWhen:"when the sun's in the picture",step:"sun shafts",heavy:!0,notOn:["standard","medium","high"],help:"On Medium (the highest setting): rays of sunlight streaming through the leaves and round the trunks when the sun's in the picture, and a wider, softer glow round the sun's glints on water."},{id:"focus",label:"Flyover depth of field",cost:"heavy",costWhen:"only in a hole's flyover - nothing while you play",step:"flyover depth of field",heavy:!0,notOn:["standard","medium","high"],help:"On Medium (the highest setting): in a hole's flyover the camera focuses on the ball, as a film camera's would: the ball, the trees along the hole and the green ahead stay sharp, and only the grass right by the camera and the far distance go softly out of focus. Never while you're playing a shot."},{id:"taa",label:"Smooth edges over time (TAA)",cost:"some",costWhen:"in place of FXAA's",step:"smoothing over time",notOn:["standard","medium","high"],help:"On Medium (the highest setting): each frame's drawn a fraction of a pixel to one side and blended with the last few, so leaves, flag poles and far mowing stripes are smooth and never crawl. In place of FXAA while it's on."},{id:"upscale",label:"Fewer pixels, built up over time",cost:"saves",costWhen:"with Smooth edges over time on",notOn:["standard","medium","high"],help:"On Medium (the highest setting), with Smooth edges over time: the picture drawn at two-thirds of its size each way and the full-size one built up from the last few frames, each nudged a fraction of a pixel - nearly as sharp, at under half the drawing. Off: every pixel drawn every frame."},{id:"sway",label:"Camera sway",cost:"none",help:"The camera breathes very slightly, as if held, rather than standing dead still. It never moves the aim line enough to see."},{id:"evening",label:"Late-afternoon light",cost:"none",reload:!0,help:"A lower, warmer sun on the practice greens and in the Challenges: golden light, longer shadows, a warmer sky (a round and the range take their own Time of day, picked with the sky). Off: the sun higher, in the middle of the day. A\xB2 Golf reloads to change it."},{id:"hardsun",label:"Harder sunlight",cost:"none",reload:!0,help:"The sun stronger and the sky's light softer, as on a clear day: shade gets about a fifth of the light sunlit ground does rather than over half, so trees, slopes and bunker faces stand out (less so as the sun gets low, so an evening round isn't dark). Off: the softer, flatter light the game had. A\xB2 Golf reloads to change it."},{id:"grassfield",label:"Grass all over the hole",cost:"heavy",costWhen:"and a longer wait while each hole's built",reload:!0,notOn:["standard"],help:"Tufts of longer grass all over every hole's rough and long grass, as thick far out as by the ball, see-through round the ball so you can always find it. Off: tufts only by the tee and round the green. A\xB2 Golf reloads to change it."},{id:"fineleaves",label:"Finer leaves",cost:"some",costWhen:"with trees near you, and a moment longer to start",reload:!0,notOn:["standard","medium"],help:"On Standard and Medium: the trees near you drawn with more, smaller leaves - their crowns, boughs and pine sprays - so a tree close by reads as leaves, not as cards of them. Off: fewer, larger cards, as before. A\xB2 Golf reloads to change it."},{id:"leafshare",label:"Fewer leaves on far trees",cost:"spares",costWhen:"the more trees there are down the hole",notOn:["standard","medium"],help:"On Standard and Medium: a tree well down the hole is drawn with a share of its leaves - all of them within 60 m, a third by 250 m - each a little bigger, so it's as full as ever for far fewer triangles (most on Medium, where every tree of the hole is drawn at its best). Its leaves fill in a few at a time as the camera comes to it, each from nothing: no tree is swapped for another. Off: every leaf of every tree, however far."},{id:"clock",label:"Time of day from the clock",cost:"none",reload:!0,help:"The sun where it would be at this time of day on the practice greens and in the Challenges: low and soft in the morning, high at midday, low and golden in the evening (a round and the range take their own Time of day, picked with the sky). In place of Late-afternoon light while it's on. A\xB2 Golf reloads to change it."},{id:"seasons",label:"Seasons",cost:"none",reload:!0,help:"The course in today's season: fresher, lighter greens in spring, the usual deep green in summer, golds, coppers and reds in the broadleaves in autumn, duller grass and dead brown leaves in winter. A\xB2 Golf reloads to change it."},{id:"rainground",label:"Rain on the ground",cost:"some",costWhen:"only while it rains",notOn:["standard"],help:"While it rains, drops splashing on the grass all round you, and rings spreading on the puddles. (Ponds ring in the rain either way.)"},{id:"wetshine",label:"Reflections on wet ground",cost:"light",costWhen:"only after rain",reload:!0,notOn:["standard"],help:"After rain the grass and paths shine with the sky's light, most where you look along them. A\xB2 Golf reloads to change it."}],$l=fr.map(e=>e.id),JR=Object.fromEntries(fr.filter(e=>e.step).map(e=>[e.id,e.step])),ME={saves:"less than nothing: it saves more than half the picture's drawing",spares:"less than nothing: it spares a third or more of the trees' leaves from being drawn",none:"next to nothing (only the colours or the light change)",light:"light, about 1 to 3% of each frame",some:"some, about 4 to 8% of each frame",heavy:"heavy, about 10 to 20% of each frame"};function ey(e,n=[]){let t=fr.find(i=>i.id===e);if(!t?.cost)return"";let o=`Typical cost: ${ME[t.cost]}${t.costWhen?`, ${t.costWhen}`:""}.`,r=t.step?wE(n,t.step):null;return r?`${o} Measured here: ${r.ms} ms a frame (${Math.round(r.share*100)}%) at Medium's slowest moment (the highest setting).`:o}function wE(e,n){for(let t of Array.isArray(e)?e:[])for(let o of t?.results??[]){let r=o?.costs?.find(i=>i.name===n);if(r&&Number.isFinite(r.ms))return r}return null}var Rh=Object.fromEntries(fr.map(e=>[e.id,e])),yh=typeof globalThis<"u"&&!!globalThis.pocket,bE=["textures","grassfield","fineleaves","wetshine"],Xl=["default","performance"],ty={default:"Default",performance:"Performance",custom:"Your own"};function Kl(e,n=yh){return Object.fromEntries(fr.map(t=>[t.id,e==="performance"?!t.heavy&&!(n&&bE.includes(t.id)):!0]))}var TE=(e,n=yh)=>n||e==="standard"?"performance":"default";function Ch(e,n=null){let t=$l.filter(o=>!n||Ph(o,n));return Xl.find(o=>t.every(r=>!!e[r]===Kl(o)[r]))??"custom"}function Yl(e,n="medium"){let t=e&&typeof e=="object"?e:{},o=Kl(Xl.includes(t.preset)?t.preset:TE(n)),r=t.on&&typeof t.on=="object"?t.on:{},i=Object.fromEntries($l.map(a=>[a,typeof r[a]=="boolean"?r[a]:o[a]]));return{on:i,preset:Ch(i,n)}}var oa=(e,n=null)=>({on:{...e},preset:Ch(e,n)});function ny(e,n,t,o){let{on:r}=Yl(e,o);return n in Rh?oa({...r,[n]:!!t},o):oa(r,o)}function oy(e,n,t){return Xl.includes(n)?oa(Kl(n),t):oa(Yl(e,t).on,t)}function ry(e,n){return fr.some(t=>t.reload&&!!e?.[t.id]!=!!n?.[t.id])}var Ph=(e,n)=>!(Rh[e]?.notOn??[]).includes(n);function Bn(e,n){let{on:t}=Yl(e,n);return Object.fromEntries($l.map(o=>[o,t[o]&&Ph(o,n)]))}var AE=["grade","ao","fxaa","bloom","dof","shafts","focus","taa"],iy=e=>AE.some(n=>e?.[n]);var Ih="cs2",Zl=2600,jl=64;function RE(e=jl,n=8,t=11){let o=t,r=()=>(o=o*16807%2147483647)/2147483647,i=Array.from({length:n*n},r),a=(c,f)=>i[(f+n)%n*n+(c+n)%n],s=new Uint8Array(e*e),l=c=>c*c*(3-2*c);for(let c=0;c<e;c++)for(let f=0;f<e;f++){let u=f/e*n,d=c/e*n,h=Math.floor(u),m=Math.floor(d),S=l(u-h),g=l(d-m),p=a(h,m)+(a(h+1,m)-a(h,m))*S,x=a(h,m+1)+(a(h+1,m+1)-a(h,m+1))*S;s[c*e+f]=Math.round((p+(x-p)*g)*255)}return s}function yE(){let e=new eo(RE(),jl,jl,Ii,Jt);return e.wrapS=e.wrapT=vn,e.magFilter=bt,e.minFilter=Qt,e.generateMipmaps=!0,e.needsUpdate=!0,e}var ql=Md({hard:Bn(Yt("effects",{}),dt).hardsun}),CE=ql.sun*Math.sin(xl*Math.PI/180)/(ql.sun*Math.sin(xl*Math.PI/180)+ql.sky),ra={csMap:{value:yE()},csDrift:{value:new tt},csStrength:{value:0},csLo:{value:.5}},Lh=`
uniform sampler2D csMap;
uniform vec2 csDrift;
uniform float csStrength;
uniform float csLo;
`,Dh=`
if ( csStrength > 0.0 ) {
  float csN = texture2D( csMap, ( csWorld.xz - csDrift ) / ${Zl.toFixed(1)} ).r;
  float csShade = smoothstep( csLo, csLo + 0.2, csN ) * min( 0.95, csStrength / ${CE.toFixed(4)} );
  reflectedLight.directDiffuse *= 1.0 - csShade;
  reflectedLight.directSpecular *= 1.0 - csShade;
}
`,Uh=new Set;function uy(e){return Uh.add(e),e}function dy(e,[n,t],o){let r=ra.csDrift.value;r.x=(r.x+n*e)%Zl,r.y=(r.y+t*e)%Zl,ra.csStrength.value=o;for(let i of Uh)i(ra)}function Nh(e){return Object.assign(e.uniforms,ra),!Dh&&!Lh||(e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 csWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
csWorld = (vec4(mvPosition.xyz, 0.0) * viewMatrix).xyz + cameraPosition;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 csWorld;
${Lh}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${Dh}`)),e}function Fh(e,n=!1){return n||!(e>0)?0:Math.min(1,e/28)}var ia=[],Gn=[],no=0;function Sn(e,n,t,{of:o="medium",first:r=!1}={}){let i=ia.findIndex(a=>a.name===n);i>=0&&ia.splice(i,1),ia.push({order:e,name:n,apply:t,of:o,first:r}),Gn=fh(dt,ia)}function PE(){return Gn.length}function _y(){return Gn.map(({name:e,of:n,order:t,first:o})=>({name:e,of:n,order:t,first:o}))}function vy(){return no}function xy(){return Gn.slice(0,no).map(e=>e.name)}function Sy(e){for(e=Math.max(0,Math.min(PE(),e));no<e;)Gn[no++].apply(!0);for(;no>e;)Gn[--no].apply(!1)}function Ql(e){return Gn.slice(0,no).some(n=>n.name===e)}function Ey(e,n){let t=Gn.findIndex(o=>o.name===e);return t<0||t<no?!1:(Gn[t].apply(!!n),!0)}var Bh="b1",Gh={bendTime:{value:0},bendDir:{value:new tt(1,0)},bendStrength:{value:0},bendSpeed:{value:2},bendFlutter:{value:Pe?1:0}},ur=e=>Number.isInteger(e)?`${e}.0`:`${e}`,NE=`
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
  float k = 6.2831853 / ${ur(160)};
  float gust = 0.85 + 0.15 * sin(along * k - bendTime * k * bendSpeed);
  float swing = sin(bendTime * rate - along * 0.09 + bendHash(floor(foot.xz * 2.0)) * 6.2831853);
  return bendStrength * gust * (${ur(.55)} + ${ur(1-.55)} * swing);
}
`,kh=`
  #if defined( USE_BATCHING )
    mat4 bM = modelMatrix * batchingMatrix;
  #elif defined( USE_INSTANCING )
    mat4 bM = modelMatrix * instanceMatrix;
  #else
    mat4 bM = modelMatrix;
  #endif`,aa=(e="")=>`
{
  ${kh}
  vec3 bFoot = (bM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float bH = length(bM[1].xyz) * ${ur(10)};
  float bY = max(0.0, (bM * vec4(transformed, 1.0)).y - bFoot.y);
  float bT = clamp(bY / bH, 0.0, 1.0);
  vec3 bPush = vec3(bendDir.x, 0.0, bendDir.y) * (bendWave(bFoot, 1.25) * ${ur(.02)} * bH * bT * bT);
  ${e}
  transformed += inverse(mat3(bM)) * bPush;
}
`,FE=`
  float bF = bendHash(transformed.xz * 3.7 + transformed.y);
  bPush += vec3(sin(bendTime * 7.0 + bF * 6.2831853), 0.6 * sin(bendTime * 5.3 + bF * 12.0), cos(bendTime * 6.1 + bF * 9.0)) * (0.05 * bendStrength * bendFlutter);
`,OE=`
  float bHang = clamp(1.0 - bY / (bH * 0.6), 0.0, 1.0);
  bPush += vec3(bendDir.x, 0.0, bendDir.y) * (bendStrength * bHang * 0.35 * (0.6 + 0.4 * sin(bendTime * 1.7 + bendHash(bFoot.xz) * 6.2831853)));
`,Hh=`
{
  ${kh}
  vec3 bFoot = (bM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float bY = max(0.0, transformed.y) * length(bM[1].xyz);
  float bRipple = 1.0 + 0.25 * sin(bendTime * 4.3 + bendHash(bFoot.xz) * 6.2831853 + transformed.x * 3.0);
  vec3 bPush = vec3(bendDir.x, 0.0, bendDir.y) * (bendWave(bFoot, 2.1) * bRipple * ${ur(.1)} * bY * bY);
  transformed += inverse(mat3(bM)) * bPush;
}
`,Jl={trunk:aa(),crown:aa(),cards:aa(FE),strands:aa(OE),tuft:Hh,dressing:Hh};function zh(e,n){let t=Jl[n]??"";return t&&(Object.assign(e.uniforms,Gh),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${NE}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t}`)),e}var Vh=!1;Sn(4,"leaf flutter",e=>{Vh=e});var Wh=new Set;function Ay(e){return Wh.add(e),e}function Ry(e){let n=Gh;n.bendTime.value=e.time,n.bendDir.value.set(e.dir[0],e.dir[1]),n.bendStrength.value=Fh(e.gusting,e.still),n.bendSpeed.value=Math.max(2,(e.mph??0)*.447),n.bendFlutter.value=Pe&&!Vh?1:0;for(let t of Wh)t(n);return n}var Xh={trunk:{near:2,far:5,least:.25},leaves:{near:.5,far:1.5,least:0}};var HE=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];var oo=e=>Number.isInteger(e)?`${e}.0`:`${e}`,tc={least:.6,ease:1.5,ahead:4,pad:.4,lift:.3,reach:12};function Cy(e,n,t,o,r=tc){if(!e?.length||!n||!t||Math.hypot(t.x-n.x,t.z-n.z)>r.reach)return null;let i=Math.hypot(o?.[0]??0,o?.[1]??0)||1,a=t.x+(o?.[0]??0)/i*r.ahead,s=t.z+(o?.[1]??0)/i*r.ahead,l=a-n.x,c=s-n.z,f=l*l+c*c,u=-1/0,d=-1/0;for(let h of e){let m=f>0?Math.min(1,Math.max(0,((h.x-n.x)*l+(h.z-n.z)*c)/f)):0;Math.hypot(n.x+l*m-h.x,n.z+c*m-h.z)>h.r+r.pad||(u=Math.max(u,Math.hypot(h.x-n.x,h.z-n.z)+h.r),d=Math.max(d,h.top))}return u===-1/0?null:{near:u,far:u+r.ease,top:d+r.lift}}var $h={across:1,top:1.1};function Py(e,n=()=>0){return(e??[]).map(([t,o,r,i])=>({x:o,z:-t,r:r*$h.across,top:n(o,-t)+i*$h.top}))}function Ly(e,n,t=tc){if(!e?.length||!n)return[];let o=t.reach+t.ahead+t.pad;return e.filter(r=>Math.hypot(r.x-n.x,r.z-n.z)<=o+r.r)}var ec={size:.5,fewest:.06,soft:.8,least:.08};function BE(e,n=ec){return Math.max(n.fewest,Math.atan2(n.size,Math.max(e,.01)))}var GE=`
    if (stD < stBush.y) {
      float stY = (-vViewPosition * mat3(viewMatrix)).y + cameraPosition.y;
      if (stY < stBush.z) {
        float stB = clamp((stD - stBush.x) / max(stBush.y - stBush.x, 0.01), 0.0, 1.0);
        float stK = stBush.w + (1.0 - stBush.w) * stB * stB * (3.0 - 2.0 * stB);
        if (stBall.w > 0.0) {
          vec3 stPd = normalize(-vViewPosition * mat3(viewMatrix));
          vec3 stQ = normalize(stBall.xyz - cameraPosition);
          float stE = clamp((sqrt(max(2.0 - 2.0 * dot(stPd, stQ), 0.0)) / stBall.w - 1.0) / ${oo(ec.soft)}, 0.0, 1.0);
          float stIn = min(stK, ${oo(ec.least)});
          stK = stIn + (stK - stIn) * stE * stE * (3.0 - 2.0 * stE);
        }
        stCover = min(stCover, stK);
      }
    }
`;function Kh(e,{bushes:n=!0}={}){return`{
    float stD = length(vViewPosition);
    float stCover = 1.0;
    if (stD < ${oo(e.far)}) {
      float stT = clamp((stD - ${oo(e.near)}) / ${oo(e.far-e.near)}, 0.0, 1.0);
      stCover = ${oo(e.least)} + ${oo(1-e.least)} * stT * stT * (3.0 - 2.0 * stT);
    }
${n?GE:""}    if (stCover < 1.0) {
      const float stBayer[16] = float[16](${HE.map(oo).join(", ")});
      ivec2 stP = ivec2(gl_FragCoord.xy) & 3;
      if (stCover <= (stBayer[stP.y * 4 + stP.x] + 0.5) / 16.0) discard;
    }
  }`}function nc(e,n=tc.least){return e?[e.near,e.far,e.top,n]:[0,0,0,1]}function oc(e,n,t){return!e||!n||!t?[0,0,0,0]:[n.x,n.y,n.z,BE(Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z))]}var Yh="st4",rc={value:new Tt(...nc(null))},ic={value:new Tt(...oc(null))};function Uy(e,n=null,t=null){rc.value.set(...nc(e)),ic.value.set(...oc(e,n,t));for(let o of qh)o(rc.value,ic.value)}var qh=new Set;function Ny(e){return qh.add(e),e}function Zh(e,n){let t=Xh[n];if(!t)return e;let o=n==="leaves";return o&&(e.uniforms.stBush=rc,e.uniforms.stBall=ic,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 stBush;
uniform vec4 stBall;`)),e.fragmentShader=e.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
${Kh(t,{bushes:o})}`),e}var kE={amount:.1,size:7,warm:[1.1,1,.6],spread:[.45,1.55],sizes:[.7,1.4]},jh="tp2",zE=new Set(["crown","cards","strands"]),En=e=>Number.isInteger(e)?`${e}.0`:`${e}`,VE=`
  #if defined( USE_BATCHING )
    mat4 pM = modelMatrix * getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
  #elif defined( USE_INSTANCING )
    mat4 pM = modelMatrix * instanceMatrix;
  #else
    mat4 pM = modelMatrix;
  #endif`,WE="sin(p.x * k + s * 6.2832) * sin(p.y * k * 0.8 + s * 11.0) * sin(p.z * k + s * 17.0)",sa={amount:[7.13,.37],size:[3.71,.61]};function Qh(e,n){if(!zE.has(n)||!Jl[n])return e;let t=kE;return e.vertexShader=e.vertexShader.replace("#include <project_vertex>",`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
    {
      ${VE}
      vec3 pFoot = (pM * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      float s = fract(sin(dot(floor(pFoot.xz * 4.0), vec2(12.9898, 78.233))) * 43758.5453);
      vec3 p = position;
      float pA = fract(s * ${En(sa.amount[0])} + ${En(sa.amount[1])});
      float pS = fract(s * ${En(sa.size[0])} + ${En(sa.size[1])});
      float k = ${En(2*Math.PI/t.size)} / mix(${En(t.sizes[0])}, ${En(t.sizes[1])}, pS);
      float pv = ${WE};
      vColor.rgb *= vec3(1.0) + ${En(t.amount)} * mix(${En(t.spread[0])}, ${En(t.spread[1])}, pA) * pv * vec3(${t.warm.map(En).join(", ")});
    }
    #endif
    #include <project_vertex>`),e}var Zr={sheen:.45,power:4,tint:[1,.97,.84],body:.12},Jh=["ground","tuft","tuftnear","tuftfar","longgrass","nest"];var la={grain:{px:3,long:2.5,k:.9},down:{from:.3,to:.85,gap:[.72,.86,.68],k:.85,grey:.2,lift:1.08,tips:.7},thru:{reach:1.4,toSun:[1.16,1.12,.84],away:[.92,.98,.88]},roll:{wave:.3,crest:.24,trough:.08},glint:{from:.7,to:.9,pace:1.3,k:.3,calm:.45},stand:{scale:1.6,high:.7,steps:4,low:.22,reach:3,wide:.2,jitter:.4,foot:.74,tip:1.24,gone:[.4,1]}};var ac=la.thru,ep=e=>`vec3( ${e.map(n=>Number.isInteger(n)?n.toFixed(1):n).join(", ")} )`,tp="gl2",$E=new Set(Jh),XE=e=>$E.has(e),KE={glK:{value:new j(Zr.sheen,Zr.power,Zr.body)},glTint:{value:new j(...Zr.tint)}},Vy={value:new j(0,1,0)},YE=`
uniform vec3 glK;
uniform vec3 glTint;
float glGrass = 1.0;
float glAir = 0.0;
`,qE=`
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
    float glThru = clamp( -glLevel * ${ac.reach}, -1.0, 1.0 );
    reflectedLight.directDiffuse *= mix( vec3( 1.0 ), glThru > 0.0 ? ${ep(ac.toSun)} : ${ep(ac.away)}, abs( glThru ) * glAir * glGrass );
  }
}
#endif
`;function np(e,n){return XE(n)&&(Object.assign(e.uniforms,KE),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${YE}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${qE}`)),e}var $t={full:60,least:250,share:.3,fade:.06,step:2,give:1,reach:4},ZE=e=>{let n=Math.min(1,Math.max(0,e));return n*n*(3-2*n)},dr={from:14,full:40,fade:[90,125],grow:1.3};function jE(e,n=$t){return 1-(1-n.share)*ZE((e-n.full)/Math.max(1,n.least-n.full))}function op(e,n,t=$t){let o=jE(Math.max(0,e-t.step-t.give),t);return Math.min(n,Math.floor((o+t.fade)*n)+2)}function rp(e){let n=e.length;if(n<=2)return Array.from({length:n},(c,f)=>f);let t=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let c of e)for(let f=0;f<3;f++)t[f]=Math.min(t[f],c[f]),o[f]=Math.max(o[f],c[f]);let r=c=>{let f=c&1023;return f=(f|f<<16)&50331903,f=(f|f<<8)&50393103,f=(f|f<<4)&51130563,f=(f|f<<2)&153391689,f},i=e.map(c=>{let f=[0,1,2].map(u=>Math.min(1023,Math.floor((c[u]-t[u])/(o[u]-t[u]||1)*1024)));return r(f[0])+r(f[1])*2+r(f[2])*4}),a=Array.from({length:n},(c,f)=>f).sort((c,f)=>i[c]-i[f]||c-f),s=0;for(;1<<s<n;)s++;let l=[];for(let c=0;c<1<<s;c++){let f=0;for(let u=0;u<s;u++)c&1<<u&&(f|=1<<s-1-u);f<n&&l.push(a[f])}return l}function ip(e,n){let t=new Int32Array(n);for(let l=0;l<n;l++)t[l]=l;let o=l=>{for(;t[l]!==l;)t[l]=t[t[l]],l=t[l];return l},r=(l,c)=>{let f=o(l),u=o(c);f!==u&&(t[u]=f)};for(let l=0;l+2<e.length;l+=3)r(e[l],e[l+1]),r(e[l],e[l+2]);let i=new Int32Array(n).fill(-1),a=[];for(let l=0;l+2<e.length;l+=3){let c=o(e[l]);i[c]<0&&(i[c]=a.length,a.push([])),a[i[c]].push(l)}let s=new Int32Array(n);for(let l=0;l<n;l++)s[l]=i[o(l)];return{units:a.length,unitOf:s,triangles:a}}var ap="ls2",kn=e=>Number.isInteger(e)?`${e}.0`:`${e}`,fa={leafEye:{value:new j},leafShareK:{value:new Tt($t.full,$t.least,$t.share,1)}},QE=`
attribute vec4 leafPart;
uniform vec3 leafEye;
uniform vec4 leafShareK;
`,JE=`float lsD = distance( lsFoot.xz, leafEye.xz );
  lsMid = 1.0 + ${kn(dr.grow-1)} * smoothstep( ${kn(dr.from)}, ${kn(dr.full)}, lsD ) * ( 1.0 - smoothstep( ${kn(dr.fade[0])}, ${kn(dr.fade[1])}, lsD ) );`,sp=!1;function lp(e){sp=!!e}var eM=`
#if defined( USE_BATCHING )
vec3 lsFoot = ( modelMatrix * batchingMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
float lsMid = 1.0;
MID_GROW_HERE
if ( leafShareK.w > 0.5 ) {
  float lsT = clamp( ( distance( lsFoot.xz, leafEye.xz ) - leafShareK.x ) / max( leafShareK.y - leafShareK.x, 1.0 ), 0.0, 1.0 );
  float lsShare = 1.0 - ( 1.0 - leafShareK.z ) * lsT * lsT * ( 3.0 - 2.0 * lsT );
  float lsRank = clamp( ( leafPart.w - lsShare ) / ${kn($t.fade)}, 0.0, 1.0 );
  float lsKeep = 1.0 - lsRank * lsRank * ( 3.0 - 2.0 * lsRank );
  float lsGrow = inversesqrt( min( 1.0, lsShare + ${kn($t.fade/2)} ) );
  lsGrow *= lsMid;
  transformed += leafPart.xyz * ( ${kn($t.reach)} * ( lsGrow * lsKeep - 1.0 ) );
} else {
  transformed += leafPart.xyz * ( ${kn($t.reach)} * ( lsMid - 1.0 ) );
}
#endif
`;function cp(e,n){return n!=="cards"||(Object.assign(e.uniforms,fa),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${QE}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${eM.replace("MID_GROW_HERE",sp?JE:"")}`)),e}var ca=!0,sc=1;function Ky(e){ca!==!!e&&(ca=!!e,fa.leafShareK.value.w=ca?1:0,sc++)}function fp(e){e?.position&&fa.leafEye.value.copy(e.position)}function lc(e){let n=e?.index,t=e?.attributes?.position;if(!n||!t||!n.count||e.userData.leafEnds)return e;let o=t.count,r=n.array,{units:i,unitOf:a,triangles:s}=ip(r,o),l=new Float64Array(i*3),c=new Uint32Array(i);for(let x=0;x<o;x++){let E=a[x];E<0||(l[E*3]+=t.getX(x),l[E*3+1]+=t.getY(x),l[E*3+2]+=t.getZ(x),c[E]++)}let f=Array.from({length:i},(x,E)=>[l[E*3]/c[E],l[E*3+1]/c[E],l[E*3+2]/c[E]]),u=rp(f),d=new r.constructor(r.length),h=new Uint32Array(i+1),m=new Float32Array(i),S=0;u.forEach((x,E)=>{m[x]=E/i;for(let v of s[x])d[S++]=r[v],d[S++]=r[v+1],d[S++]=r[v+2];h[E+1]=S}),r.set(d),n.needsUpdate=!0;let g=new Int16Array(o*4),p=x=>Math.round(Math.max(-1,Math.min(1,x))*32767);for(let x=0;x<o;x++){let E=a[x];E<0||(g[x*4]=p((t.getX(x)-f[E][0])/$t.reach),g[x*4+1]=p((t.getY(x)-f[E][1])/$t.reach),g[x*4+2]=p((t.getZ(x)-f[E][2])/$t.reach),g[x*4+3]=p(m[E]))}return e.setAttribute("leafPart",new Oe(g,4,!0)),e.userData.leafEnds=h,e}function cc(e){let n=e?.attributes?.position?.count??0;return e&&e.attributes.leafPart?.count!==n&&e.setAttribute("leafPart",new Oe(new Int16Array(n*4),4,!0)),e}function up(e,n){if(!n.length||e.userData.leaves)return;let t=n.length,o=n.reduce((h,m)=>Math.max(h,m.id),0)+1,r=new Uint32Array(o),i=new Uint32Array(o),a=new Float32Array(t*3),s=new Uint32Array(t),l=n.map(h=>h.ends);n.forEach((h,m)=>{a.set([h.x,h.y,h.z],m*3),s[m]=h.id,r[h.id]=i[h.id]=h.ends[h.ends.length-1]});let c={trees:n,whole:r,sent:i,at:new j(1/0,0,0),stamp:0,shadow:!1,listed:!1,counted:0};e.userData.leaves=c;let f=(h,m)=>{let[S,g,p,x,E,v]=[h[0],h[2],h[4],h[6],h[8],h[10]],M=h[12]-m.x,w=h[14]-m.z;for(let A=0,_=0;A<t;A++,_+=3){let T=a[_],y=a[_+1],C=a[_+2],D=S*T+p*y+E*C+M,I=g*T+x*y+v*C+w,L=l[A];i[s[A]]=L[op(Math.sqrt(D*D+I*I),L.length-1)]}c.counted++},u=e.onBeforeRender;e.onBeforeRender=function(h,m,S,g,p,...x){let E=this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects;if(u.call(this,h,m,S,g,p,...x),h?.isWebGPURenderer||p?.wireframe)return;E&&(c.listed=!1);let v=this._multiDrawCounts,M=this._indirectTexture?.image?.data;if(!v||!M)return;let w=ca&&!c.shadow,A=!1;if(w){let T=fa.leafEye.value;if((c.stamp!==sc||T.distanceToSquared(c.at)>$t.step*$t.step)&&(c.stamp=sc,c.at.copy(T),f(this.matrixWorld.elements,T),A=!0),c.listed&&!A)return}else if(!c.listed)return;let _=w?i:r;for(let T=0,y=this._multiDrawCount;T<y;T++){let C=M[T];C<o&&r[C]&&(v[T]=_[C])}c.listed=w};let d=e.onBeforeShadow;e.onBeforeShadow=function(...h){c.shadow=!0;try{d.apply(this,h)}finally{c.shadow=!1}}}var mp="/textures/",fc=["furrowed","plates","birch","plane"],zn=Object.fromEntries(fc.map((e,n)=>[e,n])),uc=["asphalt","concrete","gravel","wood","brick"],Zy=Object.fromEntries(uc.map((e,n)=>[e,n])),gp=[191,128,128,255];function ua(){let e=new eo(new Uint8Array(gp),1,1);return e.needsUpdate=!0,e}function dp(e){let n=new Uint8Array(4*e);for(let o=0;o<e;o++)n.set(gp,o*4);let t=new tr(n,1,1,e);return t.needsUpdate=!0,t}var fn={tGrass:{value:null},tSand:{value:null},tRaked:{value:null},tWalked:{value:null},tBark:{value:null},tBuilt:{value:null}};function _p(e){return e.wrapS=e.wrapT=vn,e.anisotropy=Pt?16:8,e.colorSpace=xn,e.generateMipmaps=!0,e.minFilter=Qt,e.magFilter=bt,e.needsUpdate=!0,e}var hp=!1,dc=[];function jr(){if(hp||(hp=!0,fn.tGrass.value=ua(),fn.tSand.value=ua(),fn.tRaked.value=ua(),fn.tWalked.value=ua(),fn.tBark.value=dp(fc.length),fn.tBuilt.value=dp(uc.length),typeof document>"u"||typeof Image>"u"))return fn;let e=new pl;for(let[n,t]of Nt?[["grass","tGrass"]]:[["grass","tGrass"],["sand","tSand"],["sand-raked","tRaked"],["sand-walked","tWalked"]])dc.push(new Promise(o=>e.load(`${mp}${n}.png`,r=>{fn[t].value=_p(r),o()},void 0,()=>{console.warn(`Couldn't load the ${n} texture: the shader's own detail stays`),o()})));return pp("bark",fc,"tBark","the trunks stay plain"),pp("built",uc,"tBuilt","paths and walls keep their shader's own detail"),fn}function pp(e,n,t,o){let r=n.map(a=>{let s=new Image;return s.src=`${mp}${e}-${a}.png`,s.decode().then(()=>s)}),i=Promise.all(r).then(a=>{let s=a[0].naturalWidth,l=document.createElement("canvas");l.width=l.height=s;let c=l.getContext("2d",{willReadFrequently:!0}),f=new Uint8Array(s*s*4*a.length);a.forEach((d,h)=>{c.clearRect(0,0,s,s),c.drawImage(d,0,0,s,s),f.set(c.getImageData(0,0,s,s).data,h*s*s*4)});let u=new tr(f,s,s,a.length);fn[t].value=_p(u)}).catch(()=>console.warn(`Couldn't load the ${e} textures: ${o}`));dc.push(i)}function jy(){return Promise.all(dc).then(()=>Object.values(fn).map(e=>e.value).filter(Boolean))}var Qy=`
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
`;var vp=["even","rings","lush"];function e3(e=1){let n=Math.imul((e|0)^24350,2654435761)>>>0;return n=(n^n>>>15)>>>0,vp[n%vp.length]}var xp={width:.8,phase:.5};var ro={metres:3.2,size:1024,phone:512};function hc(e,n){let t=Float32Array.from({length:n*n},()=>e());return(o,r)=>{let i=o*n,a=r*n,s=Math.floor(i),l=Math.floor(a),c=i-s,f=a-l,u=c*c*(3-2*c),d=f*f*(3-2*f),h=(s%n+n)%n,m=(h+1)%n,S=(l%n+n)%n*n,g=(S+n)%(n*n);return(t[S+h]*(1-u)+t[S+m]*u)*(1-d)+(t[g+h]*(1-u)+t[g+m]*u)*d}}function*r3({size:e=ro.size,seed:n=11}={}){let t=Hf(n),o=e*e,r=new Float32Array(o).fill(.1),i=new Float32Array(o).fill(.16),a=new Float32Array(o),s=(g,p)=>(p%e+e)%e*e+(g%e+e)%e,l=e/ro.metres,c=hc(t,9),f=hc(t,40),u=hc(t,190),d=Math.round(ro.metres**2*780);for(let g=0;g<d;g++){let p=g/d,x=t()*e,E=t()*e,v=(.024+.028*t()*t()+.006)*l,M=v*(.42+.22*t()),w=t()*Math.PI*2,A=Math.cos(w),_=Math.sin(w),T=t(),y=(T<.5?.3+.18*t():T<.85?.48+.2*t():.72+.28*t())*(.55+.45*p),C=(t()-.5)*.16,D=Math.ceil(v);for(let I=-D;I<=D;I++)for(let L=-D;L<=D;L++){let N=(L*A+I*_)/v;if(N<=-1||N>=1)continue;let B=(-L*_+I*A)/M,O=1-N*N,$=Math.abs(B)/O;if($>=1)continue;let G=s(Math.round(x+L),Math.round(E+I));r[G]=y*($>.8?.82:1)*($<.09?.8:1)+(B>0?C:-C)*y,a[G]=.15+.85*(.35*p+.65*c(G%e/e,Math.floor(G/e)/e))}wt()&&(yield"the leaves on the ground")}let h=Math.round(ro.metres**2*5200);for(let g=0;g<h;g++){let p=g/h,x=t()*e,E=t()*e,v=t()*Math.PI*2,M=(.035+.045*t())*l,w=(.28+.55*t()*(.5+.5*t()))*(.5+.5*p),A=(t()-.5)*.5;for(let _=0;_<M;_+=.8){let T=v+A*_/M;i[s(Math.round(x+Math.cos(T)*_),Math.round(E+Math.sin(T)*_))]=w}wt()&&(yield"the needles on the ground")}for(let g=0;g<ro.metres**2*9;g++){let p=t()*e,x=t()*e,E=t()*Math.PI*2,v=(.08+.2*t())*l,M=.2+.35*t();for(let w=0;w<v;w+=.7){t()<.03&&(E+=(t()-.5)*.7);let A=Math.round(p+Math.cos(E)*w),_=Math.round(x+Math.sin(E)*w);for(let[T,y,C]of[[0,0,M],[1,0,M*.8],[0,1,.08]])r[s(A+T,_+y)]=C,i[s(A+T,_+y)]=C}}yield"the twigs on the ground";let m=new Uint8Array(o*4),S=Array.from({length:70},()=>[t(),t(),(.006+.016*t()**2)/ro.metres,.5+.4*t()]);for(let g=0;g<e;g++){for(let p=0;p<e;p++){let x=g*e+p,E=p/e,v=g/e,M=c(E,v),w=f(E,v),A=u(E,v);m[x*4]=Math.round(255*Math.min(1,Math.max(0,r[x]*(.86+.28*M)))),m[x*4+1]=Math.round(255*Math.min(1,Math.max(0,i[x]*(.8+.4*w)))),m[x*4+2]=Math.round(255*Math.min(1,.12+.34*M+.28*w+.16*A)),m[x*4+3]=Math.round(255*Math.min(1,.45*a[x]+.35*M+.2*w))}wt()&&(yield"the mud on the ground")}for(let[g,p,x,E]of S){let v=Math.ceil(x*e);for(let M=-v;M<=v;M++)for(let w=-v;w<=v;w++){let A=Math.hypot(w,M)/(x*e);A<1&&(m[s(Math.round(g*e)+w,Math.round(p*e)+M)*4+2]=Math.round(255*E*(1-.35*A*A)))}}return m}var Sp="fl2",io={leaves:[[.036,.027,.018],[.15,.106,.062],[.36,.27,.155]],needles:[[.042,.028,.018],[.29,.185,.11]],mud:[[.036,.027,.019],[.15,.115,.078]]},tM=[30,110],nM=.4,Vn=e=>`vec3(${e.map(n=>n.toFixed(4)).join(", ")})`,Ep=`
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
    return mix(grass, ${Vn([.11,.1,.04])}, 0.4 * gone) * (1.0 - 0.22 * m.a * gone);
  }
`,s3=`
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
    vec4 t = texture2D(gFloorTile, world.xz * ${(1/ro.metres).toFixed(5)});
    // Gone leaf by leaf at its edge close to; evenly far off.
    float near = 1.0 - smoothstep(${tM.map(e=>e.toFixed(1)).join(", ")}, distance(world, cameraPosition));
    float h = (t.a - ${nM.toFixed(3)}) * (0.35 + 0.65 * near);
    k = smoothstep(0.2, 0.62, gone + h * 0.9);
    vec3 w = m.rgb / gone;
    // Where they meet, whichever lies higher: leaves lie on the mud.
    w.b = smoothstep(0.25, 0.75, w.b - h * 0.9);
    float litter = max(w.r + w.g, 1e-4);
    w.rg *= (1.0 - w.b) / litter;
    vec3 leaf = t.r < 0.45 ? mix(${Vn(io.leaves[0])}, ${Vn(io.leaves[1])}, t.r / 0.45) : mix(${Vn(io.leaves[1])}, ${Vn(io.leaves[2])}, (t.r - 0.45) / 0.55);
    vec3 col = leaf * gFloorLeaf * w.r
      + mix(${Vn(io.needles[0])}, ${Vn(io.needles[1])}, t.g) * w.g
      + mix(${Vn(io.mud[0])}, ${Vn(io.mud[1])}, t.b) * w.b;
    return mix(grass, col * (1.0 - 0.2 * m.a), k);
  }
`;var Mp="gr20",Ge=la,tn=Rd,oM=yo.mean,Ce=e=>Number.isInteger(e)?e.toFixed(1):String(e),rM=e=>`vec3(${e.map(Ce).join(", ")})`,iM="vec3(0.8, 0.95, 1.02)",hr={gWindDir:{value:[1,0]},gWindOff:{value:0},gWindK:{value:0},gWet:{value:0},gDry:{value:0},gRain:{value:0},gTime:{value:0},gFarRough:{value:[0,1,2,3]},gFarRoughK:{value:0}},aM={on:!0},sM=`
  uniform vec2 gWindDir;
  uniform float gWindOff;
  uniform float gWindK;
  uniform float gWet;
  uniform float gDry;
  uniform float gRain;
  uniform float gTime;
  uniform vec4 gFarRough;
  uniform float gFarRoughK;
`;function lM(e){let n=mc(e?.wet),t=mc(e?.dry)*(1-n);if(!e||e.still)return{wind:0,speed:0,dir:[1,0],wet:n,dry:t};let o=Math.max(0,e.mph??0),r=Math.min(1,Math.max(0,(o-3)/17)),i=Math.max(.6,Math.min(1.4,1+((e.gust??1)-1)*1.3)),a=Math.min(1,r*i),s=Math.max(0,e.gusting??o)*.447*.65;return{wind:a,speed:s,dir:e.dir??[1,0],wet:n,dry:t}}var mc=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,pc=null;function g3(e,n){let t=pc===null?0:Math.min(.25,Math.max(0,e-pc));pc=e;let o=lM(n),r=hr;r.gWindDir.value=o.dir,r.gWindOff.value+=o.speed*t,r.gWindK.value+=(o.wind-r.gWindK.value)*Math.min(1,t*1.2),r.gWindK.value<.002&&o.wind===0&&(r.gWindK.value=0),r.gWet.value=o.wet,r.gDry.value=o.dry,r.gRain.value=aM.on?mc(n?.rain):0,r.gTime.value=e%600;for(let i of wp)i(r);return o}var wp=new Set;function _3(e){return wp.add(e),e}var bp=([e,n])=>[n,-e],Tp=`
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
    grass = mix(grass, grass * ${iM}, min(k, 1.0) * clover);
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
`,cM=`
  ${sM}
  const vec3 G_STRAW = ${zr(gt.straw)};
  const float G_WET = ${bd.toFixed(4)};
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
`,Ap=`
  ${cM}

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
        float tDown = smoothstep(${Ce(Ge.down.from)}, ${Ce(Ge.down.to)}, tE.y);
        float tGap = 1.0 - smoothstep(0.34, 0.66, c);
        grass = mix(grass, grass * mix(vec3(1.0), ${rM(Ge.down.gap)}, tGap), tDown * tAir * ${Ce(Ge.down.k)});
        // Clumps standing up towards the camera: the finer lumps given a
        // height and looked through along the eye's line, top down - each
        // drawn out away from the camera as a tuft standing there would
        // be, so the ground between the real clumps is more of them.
        vec2 tOff = tE.xz / max(tE.y, ${Ce(Ge.stand.low)}) * (${Ce(Ge.stand.high)} * min(k, 1.5));
        float tLen = length(tOff);
        tOff *= min(1.0, ${Ce(Ge.stand.reach/Ge.stand.scale)} / max(tLen, 1e-4));
        tLen = max(min(tLen, ${Ce(Ge.stand.reach/Ge.stand.scale)}), ${Ce(Ge.stand.wide)});
        vec2 tDir = length(tE.xz) > 1e-4 ? normalize(tE.xz) : vec2(1.0, 0.0);
        float tEdge = max(gPx, 0.02);
        float tUp = 0.0;
${Array.from({length:Ge.stand.steps},(e,n)=>`        {
          vec2 sId = floor((w + tOff * ${Ce(n/(Ge.stand.steps-1))}) * ${Ce(Ge.stand.scale)});
          float sH = gHash(sId + 13.0);
          vec2 sD = (sId + 0.5 + (vec2(sH, fract(sH * 57.31)) - 0.5) * ${Ce(Ge.stand.jitter)}) / ${Ce(Ge.stand.scale)} - w;
          float sS = dot(sD, tDir) / tLen;
          float sR = ${Ce(Ge.stand.wide)} * (0.45 + 0.55 * sH) * (1.0 - sS);
          tUp = max(tUp, (1.0 - smoothstep(sR - tEdge, sR, abs(sD.x * tDir.y - sD.y * tDir.x))) * smoothstep(-0.08, 0.0, sS) * step(sS, 1.0) * (0.3 + 0.7 * sS));
        }`).join(`
`)}
        float tStand = (1.0 - smoothstep(${Ce(Ge.stand.gone[0])}, ${Ce(Ge.stand.gone[1])}, gPx * ${Ce(Ge.stand.scale)})) * tAir;
        grass *= mix(1.0, mix(${Ce(Ge.stand.foot)}, ${Ce(Ge.stand.tip)}, tUp), tStand);
        grass = mix(grass, mix(grass, vec3(gLuma(grass)), ${Ce(Ge.down.grey)}) * ${Ce(Ge.down.lift)}, (1.0 - tDown) * tAir * ${Ce(Ge.down.tips)});
        // A grain: smooth lumps a few pixels across however far off, drawn
        // out one way - their size steps by doubling, each step faded into
        // the next, never so fine that they fizz as the camera moves.
        vec2 tQ = vec2(dot(w, vec2(0.8, 0.6)), dot(w, vec2(-0.6, 0.8)));
        float tLv = log2(gPx * ${Ce(Ge.grain.px)});
        float tL0 = floor(tLv);
        float tLf = tLv - tL0;
        vec2 tS = exp2(tL0) * vec2(${Ce(Ge.grain.long)}, 1.0);
        float tN0 = gNoise(tQ / tS + 7.0);
        float tN1 = gNoise(tQ / (tS * 2.0) + 7.0);
        float tG = (mix(tN0, tN1, tLf) - 0.5) / sqrt(tLf * tLf + (1.0 - tLf) * (1.0 - tLf));
        grass *= 1.0 + ${Ce(Ge.grain.k)} * tG * tAir;
        // The wind's roll across it: a paler crest, a darker trough.
        float tRoll = sin(dot(world.xz, gWindDir) * ${Ce(Ge.roll.wave)} - gWindOff * ${Ce(Ge.roll.wave)} + c * 4.0);
        grass = mix(grass, vec3(gLuma(grass)) * 1.1, ${Ce(Ge.roll.crest)} * max(tRoll, 0.0) * gWindK * tAir);
        grass *= 1.0 - ${Ce(Ge.roll.trough)} * max(-tRoll, 0.0) * gWindK * tAir;
        // And a slow glint on the brightest lumps.
        float tGl = mix(smoothstep(${Ce(Ge.glint.from)}, ${Ce(Ge.glint.to)}, tN0), smoothstep(${Ce(Ge.glint.from)}, ${Ce(Ge.glint.to)}, tN1), tLf) * (0.5 + 0.5 * sin(gTime * ${Ce(Ge.glint.pace)} + tN1 * 40.0));
        grass *= 1.0 + ${Ce(Ge.glint.k)} * tGl * tAir * (${Ce(Ge.glint.calm)} + (1.0 - ${Ce(Ge.glint.calm)}) * gWindK);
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
    grass *= mix(1.0, (${Ce(tn.shade)} + ${Ce(tn.boost)} * (lT - ${Ce(oM)})) * (1.0 + ${Ce(tn.vary)} * lW.x * lW.y), lK);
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
    vec3 flower = fract(h * 13.7) < 0.55 ? ${zr(gt.daisy)} : ${zr(gt.dandelion)};
    // A daisy's yellow heart.
    flower = mix(flower, ${zr(gt.dandelion)}, 1.0 - smoothstep(0.003, 0.005, r));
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
`;function Rp(e,n=.7){return`
    {
      vec3 lx = (viewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz;
      vec3 lz = (viewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz;
      lx = normalize(lx - normal * dot(normal, lx));
      lz = normalize(lz - normal * dot(normal, lz));
      normal = normalize(normal + (lx * ${e}.x + lz * ${e}.y) * ${n.toFixed(3)});
    }`}var v3=`co4-${Sp}`,x3=`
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
  ${Ep}
`;var yp=!1;function M3(e){yp=!!e}var fM=0;function un(e,n,t={}){if(e.userData.twin={kind:n,options:t},yp){let o=++fM,r=Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")?e.customProgramCacheKey:null;e.customProgramCacheKey=()=>`${r?r.call(e):""}#twin${o}`}return e}var uM=`${Ih}-${Bh}-${Yh}-${jh}-${tp}-${ap}`;function ao(e,n){if(e.userData.hooks)return e;e.userData.hooks=n;let t=e.onBeforeCompile,o=Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")?e.customProgramCacheKey:null,r=t===e.constructor.prototype.onBeforeCompile||!Object.prototype.hasOwnProperty.call(e,"onBeforeCompile");return e.onBeforeCompile=(i,a)=>{r||t.call(e,i,a),cp(i,n),zh(i,n),Qh(i,n),np(i,n),Nh(i),Zh(i,e.userData.seeThrough)},e.customProgramCacheKey=()=>`${o?o.call(e):r?"":t.toString()}|${n}${e.userData.seeThrough?`+${e.userData.seeThrough}`:""}|${uM}`,r&&!e.userData.twin&&un(e,"hooked",{kind:n}),e}var Cp=Bn(Yt("effects",{}),dt).seasons?xd(new Date):null,F3=Cp,Pp=e=>e==="summer"?null:{name:e,...Sd[e]},Un=Pp(Cp??"summer"),Lp=0;function O3({season:e="summer",upkeep:n=0}={}){Un=Pp(e),Lp=Math.min(1,Math.max(-1,Number.isFinite(n)?n:0))}function gc(e){return Number.isFinite(e)?e>=2?Ro.share.green:e>=.75?Ro.share.fairway:Ro.share.rough:Ro.share.rough}var pr={h:0,s:0,l:0};function _c(e,n="grass",t=1){let o=n==="grass"?Lp*t:0;if(!Un&&!o||(e.getHSL(pr),pr.h<.14||pr.h>.5))return e;let r=[pr.h,pr.s,pr.l];return Un&&(r=vl(r,Un[n])),o&&(r=vl(r,(o>0?Ro.dry:Ro.lush).map(i=>i*Math.abs(o)))),e.setHSL(r[0],r[1],r[2])}var vc=(e,n,t)=>_c(new ye(e),n,t);function dM(e,n,t,o,r,i,a,s,l){if(Math.min(e,t,r)>a+l||Math.max(e,t,r)<a-l||Math.min(n,o,i)>s+l||Math.max(n,o,i)<s-l)return!1;let c=(t-e)*(s-n)-(o-n)*(a-e),f=(r-t)*(s-o)-(i-o)*(a-t),u=(e-r)*(s-i)-(n-i)*(a-r);if(c>=0&&f>=0&&u>=0||c<=0&&f<=0&&u<=0)return!0;let d=l*l;return xc(e,n,t,o,a,s)<=d||xc(t,o,r,i,a,s)<=d||xc(r,i,e,n,a,s)<=d}function xc(e,n,t,o,r,i){let a=t-e,s=o-n,l=a*a+s*s,c=l>0?Math.max(0,Math.min(1,((r-e)*a+(i-n)*s)/l)):0,f=e+a*c-r,u=n+s*c-i;return f*f+u*u}function Dp(e,n,t,o=2){let r=Math.floor((n?n.length:e.length/3)/3),i=new Uint8Array(r),a=0;for(let s=0;s<r;s++){let l=(n?n[s*3]:s*3)*3,c=(n?n[s*3+1]:s*3+1)*3,f=(n?n[s*3+2]:s*3+2)*3;dM(e[l],e[l+2],e[c],e[c+2],e[f],e[f+2],t.x,t.z,o)&&(i[s]=1,a++)}return{near:i,count:a}}function Ip(e,n){let t=n.length,o=0;for(let a=0;a<t;a++)o+=n[a];let r=new Uint32Array((t-o)*3),i=new Uint32Array(o*3);for(let a=0,s=0,l=0;a<t;a++){let c=n[a]?i:r,f=n[a]?l:s;for(let u=0;u<3;u++)c[f+u]=e?e[a*3+u]:a*3+u;n[a]?l+=3:s+=3}return{far:r,near:i}}function Up(e){let n=new Map,t=new Uint32Array(e.length);for(let o=0;o<e.length;o++){let r=n.get(e[o]);r===void 0&&(r=n.size,n.set(e[o],r)),t[o]=r}return{vertices:Uint32Array.from(n.keys()),index:t}}function Sc(e,n,t){let o=new e.constructor(t.length*n);for(let r=0;r<t.length;r++){let i=t[r]*n;for(let a=0;a<n;a++)o[r*n+a]=e[i+a]}return o}var pM="GROUND_UNCUT";function Op(e,n){return n&&n.r>0&&(e.userData.cupCut={x:n.x,z:n.z,r:n.r}),e}var Np=new WeakMap;function Fp(e){let n=Np.get(e);if(n)return n;n=new e.constructor;let t=e.userData;e.userData={};try{n.copy(e)}finally{e.userData=t}return n.userData={...t},delete n.userData.cupCut,delete n.userData.twin,n.userData.uncut=!0,n.onBeforeCompile=e.onBeforeCompile,Object.prototype.hasOwnProperty.call(e,"customProgramCacheKey")&&(n.customProgramCacheKey=e.customProgramCacheKey),n.defines={...e.defines??{},[pM]:""},t.twin&&un(n,t.twin.kind,{...t.twin.options,uncut:!0}),t.shared||n.addEventListener("dispose",()=>e.dispose()),Np.set(e,n),n}function mM(e){let n=e.elements;return n[0]===1&&n[5]===1&&n[10]===1&&n[1]===0&&n[2]===0&&n[4]===0&&n[6]===0&&n[8]===0&&n[9]===0&&n[3]===0&&n[7]===0&&n[11]===0&&n[15]===1}function gM(e,n){let t=new At;for(let[o,r]of Object.entries(e.attributes))t.setAttribute(o,new Oe(Sc(r.array,r.itemSize,n.vertices),r.itemSize,r.normalized));return t.setIndex(new Oe(n.vertices.length>65535?n.index:Uint16Array.from(n.index),1)),t}function _M(e,n){if(e.index){let t=0;for(let o=0;o<n.length;o++)n[o]>t&&(t=n[o]);e.setIndex(new Oe(t>=65535?n:Uint16Array.from(n),1))}else for(let[t,o]of Object.entries(e.attributes))e.setAttribute(t,new Oe(Sc(o.array,o.itemSize,n),o.itemSize,o.normalized))}function z3(e,n=2){let t={pieces:0,uncut:0,split:0,patch:0},o=[];e.traverse(i=>{i.isMesh&&!i.isInstancedMesh&&!i.isBatchedMesh&&!Array.isArray(i.material)&&i.material?.userData?.cupCut&&o.push(i)}),e.updateWorldMatrix(!0,!0);for(let i of[...new Set(o.map(a=>a.material))].sort((a,s)=>a.id-s.id))Fp(i);let r=new Map;for(let i of o){t.pieces++;let a=i.material,s=i.geometry,l=s.attributes.position;if(!l||l.isInterleavedBufferAttribute||s.groups.length||s.drawRange.start!==0||s.drawRange.count!==1/0||Object.keys(s.morphAttributes).length||!mM(i.matrixWorld))continue;let f=a.userData.cupCut,u={x:f.x-i.matrixWorld.elements[12],z:f.z-i.matrixWorld.elements[14]},d=r.get(s);if(!d){s.boundingBox||s.computeBoundingBox();let h=s.boundingBox,S=u.x<h.min.x-n||u.x>h.max.x+n||u.z<h.min.z-n||u.z>h.max.z+n?{count:0}:Dp(l.array,s.index?.array??null,u,n);if(d={found:S,patch:null},S.count&&S.count<S.near.length&&!a.transparent){let g=Ip(s.index?.array??null,S.near);d.patch=gM(s,Up(g.near)),_M(s,g.far),t.split++,t.patch+=S.count}r.set(s,d)}if(!(d.found.count&&!d.patch)){if(d.patch){let h=new Dt(d.patch,a);h.name=i.name?`${i.name} (round the cup)`:"round the cup";for(let S of["castShadow","receiveShadow","renderOrder","frustumCulled","visible","matrixAutoUpdate","customDepthMaterial","customDistanceMaterial"])h[S]=i[S];h.layers.mask=i.layers.mask,h.position.copy(i.position),h.quaternion.copy(i.quaternion),h.scale.copy(i.scale),h.userData={...i.userData},delete h.userData.keepGeometry;let m=i.parent;m.add(h),m.children.splice(m.children.indexOf(h),1),m.children.splice(m.children.indexOf(i)+1,0,h),h.updateMatrixWorld(!0)}i.material=Fp(a),t.uncut++}}return t}function da(e){let n=e.length,t=0;for(let o=0;o<n;o++){let[r,i]=e[o],[a,s]=e[(o+1)%n];t+=r*s-a*i}return t>0?-1:1}function Hp(e,n=da(e)){let t=e.length;return e.map((o,r)=>{let[i,a]=e[(r-1+t)%t],[s,l]=e[(r+1)%t],c=Math.hypot(s-i,l-a)||1;return[-(l-a)/c*n,(s-i)/c*n]})}function W3(e,{r:n=.01,every:t=Math.PI/12,sharp:o=Math.PI/6}={}){let r=e.length,i=da(e),a=(f,u)=>{let d=Math.hypot(u[0]-f[0],u[1]-f[1])||1;return[(u[0]-f[0])/d,(u[1]-f[1])/d]},s=([f,u])=>[-u*i,f*i],l=[],c=[];for(let f=0;f<r;f++){let u=e[f],d=a(e[(f-1+r)%r],u),h=a(u,e[(f+1)%r]),m=s(d),S=s(h),g=Math.acos(Math.max(-1,Math.min(1,m[0]*S[0]+m[1]*S[1])));if(g<o||m[0]*h[0]+m[1]*h[1]>=0){l.push(u),c.push(f);continue}let p=Math.atan2(m[1],m[0]),x=Math.sign(m[0]*S[1]-m[1]*S[0]),E=Math.ceil(g/t);for(let v=0;v<=E;v++){let M=p+x*g*v/E;l.push([u[0]+Math.cos(M)*n,u[1]+Math.sin(M)*n]),c.push(f)}}return[l,c]}var Lo={share:.6,fadeIn:.5,minFade:4,near:Sl.full,end:150,fadeOut:.3,strength:1};function Bp(e,{longGrass:n=!0,shed:t=!1}={}){if(t||e==="standard"||!e)return null;let o=n?Sl.radius[e]:void 0,r=o?o*Lo.share:Lo.near,i=r+Math.max(Lo.minFade,r*Lo.fadeIn),a=Lo.end;return{start:r,full:i,fadeFrom:a*(1-Lo.fadeOut),end:a,strength:Lo.strength}}var Gp="far rough",vM="long grass";function kp(){let e=(dt==="high"||dt==="ultra")&&!Ql(vM),n=Bp(dt,{longGrass:e,shed:Ql(Gp)});hr.gFarRough.value=n?[n.start,n.full,n.fadeFrom,n.end]:[0,1,2,3],hr.gFarRoughK.value=n?n.strength:0}Sn(2.8,Gp,kp,{of:"medium"});kp();var Ec=Pe&&Bn(Yt("effects",{}),dt).textures,wc=Pe&&Bn(Yt("effects",{}),dt).wetshine,Mc=st||wc,so=null,Ft={rough:0,apron:.25,deep:.5,semi:.75,fairway:1,fairwayEdge:1.1,wear:1.5,fringe:2,tee:2,divot:2.1,verge:2.2,path:2.5,green:3,lip:4,sand:5,bank:4,water:6};function bc(e,n){let t=Ft.green-n;return t!==0&&Object.assign(e,{polygonOffset:!0,polygonOffsetFactor:t,polygonOffsetUnits:t*2}),e.userData.groundLayer=n,e}function xM(){if(so)return so;let e=256,n=document.createElement("canvas");n.width=n.height=e;let t=n.getContext("2d");t.fillStyle="rgb(200,200,200)",t.fillRect(0,0,e,e);for(let o=0;o<9e3;o++){let r=Math.random()*e,i=Math.random()*e,a=Math.random()*Math.PI,s=2+Math.random()*5,l=150+Math.random()*100;t.strokeStyle=`rgba(${l},${l},${l},0.55)`,t.lineWidth=1,t.beginPath(),t.moveTo(r,i),t.lineTo(r+Math.cos(a)*s,i+Math.sin(a)*s),t.stroke()}return so=new Br(n),so.wrapS=so.wrapT=vn,so.anisotropy=8,so.colorSpace=xn,so}function mC({light:e="#7e9a52",dark:n="#728c4c",stripeWidth:t=8,stripeAngle:o=Math.PI/2,patch:r=.22,patchScale:i=.03,detailScale:a=1.2,detail:s=.8,tint:l=.5,hole:c=null,edge:f=!1,layer:u=Ft.green,worn:d=0,soil:h="#7d6a4b",clumps:m=0,settle:S=!1,wind:g=0,dune:p=0,mow:x=0,mowDir:E=null,centre:v=null,cleanup:M=!1,rim:w=!1,edgeRings:A=!1,grain:_=null,shine:T=1}={}){let y=bc(new Ln({color:16777215}),u);f&&Object.assign(y,{transparent:!0,depthWrite:!1});let C=!!c&&c.r>0;Op(y,c);let D={gLight:{value:vc(e,"grass",gc(u))},gDark:{value:vc(n,"grass",gc(u))},gStripeWidth:{value:t},gStripeDir:{value:E?new tt(...E).normalize():new tt(Math.cos(o),Math.sin(o))},gMowKind:{value:x},gMowCentre:{value:new tt(...v??[0,0])},gPatch:{value:r},gPatchScale:{value:i},gDetail:Pe?jr().tGrass:{value:xM()},gDetailScale:{value:a},gDetailStrength:{value:s},gTint:{value:l},gHole:{value:new j(c?.x??0,c?.z??0,c?.r??0)},gWorn:{value:d},gSoil:{value:new ye(h)},gClumps:{value:m},gWindy:{value:g},gDune:{value:p},gGrain:{value:new j(..._?[...new tt(..._).normalize().toArray(),yd.sheen]:[1,0,0])},gShine:{value:T}};return y.onBeforeCompile=I=>{Object.assign(I.uniforms,D,hr),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gWorld;${f?`
attribute float gEdgeIn;
varying float gEdge;`:""}${w||A?`
attribute float gRimIn;
varying float gRim;`:""}`).replace("#include <project_vertex>",`#include <project_vertex>
gWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;${f?`
gEdge = gEdgeIn;`:""}${w||A?`
gRim = gRimIn;`:""}`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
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
        ${Pe?Nt?`#define GROUND_FINE
#define GROUND_PHONE`:`#define GROUND_FINE
#define GROUND_TEX`:""}
        ${Ec?"#define GROUND_HERO":""}
        ${Mc?"#define GROUND_PUDDLES":""}
        ${wc&&!S?"#define GROUND_SHINE":""}
        ${Tp}
        ${Ap}
        float gPuddle = 0.0;
        float gDrops = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
        {
          vec2 w = gWorld.xz;
          float stripe = 0.0;
          // Soft-edged bands, their edges wavering as a mower's do, in the
          // hole's pattern.
          if (gStripeWidth > 0.0) stripe = ${A?`gMow(${xp.phase.toFixed(3)} - gRim / gStripeWidth + gWaver(w))`:"gMowing(w, gStripeDir, gStripeWidth, gMowKind, gMowCentre)"};
          ${M?"stripe = G_CLEANUP;":""}
          ${w?"stripe = mix(stripe, G_CLEANUP, 1.0 - smoothstep(0.55, 0.8, gRim));":""}
          // Far off - from high in a flyover - the long grass's and deep
          // rough's strongest patches eased (to the rough's), so round a
          // links hole its long grass isn't a dark, blotched band beside
          // the fairways (the owner: "a dark streaky band"). Close to, as
          // ever. (No more lookups: only how strong.)
          float gFarEase = smoothstep(${(S?lo.from:lo.fromAll).toFixed(1)}, ${(S?lo.to:lo.toAll).toFixed(1)}, distance(gWorld, cameraPosition));
          float gPatchK = mix(gPatch, min(gPatch, ${lo.patch.toFixed(2)}), gFarEase);
          float gClumpK = mix(gClumps, min(gClumps, ${lo.clumps.toFixed(2)}), gFarEase);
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
          ${p>0?`          if (gDune > 0.0) {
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
          if (gClumps > 0.5) grass *= 1.0 + ${yo.boost.toFixed(2)} * fade * (d - ${yo.mean.toFixed(3)}) * (1.0 - smoothstep(${yo.from.toFixed(1)}, ${yo.to.toFixed(1)}, distance(gWorld, cameraPosition)));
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
          ${S?`grass = mix(grass, mix(gLight, gDark, 0.5) * ${lo.flat.toFixed(2)}, gFarEase * ${lo.settle.toFixed(2)});`:""}
          // A shade darker after rain.
          grass = gWetGround(grass);
          ${Mc?`// On Ultra (or with wet reflections), after rain: puddles lying in the turf - in patches,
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
${Pe?Rp("gLean"):""}`).replace("#include <opaque_fragment>",`#if defined(GROUND_PUDDLES) && defined(USE_FOG)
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
        #include <opaque_fragment>`)},y.customProgramCacheKey=()=>`grass-v14${p>0?"d":""}-${Mp}-${st?"u":Pe?"h":"s"}${Ec?"-hero":""}${Nt?"-p":""}${f?"-edge":""}${M?"-clean":""}${w?"-rim":""}${A?"-er2":""}${wc?"-shine":""}${S?"-st":""}${C?"-cup":""}-r1`,un(y,"grass",{light:D.gLight.value,dark:D.gDark.value,stripeWidth:t,stripeAngle:o,mow:x,mowDir:E,centre:v,cleanup:M,rim:w,edgeRings:A,patch:r,patchScale:i,detailScale:a,detail:s,detailMap:D.gDetail,tint:l,hole:c,edge:f,layer:u,worn:d,soil:h,clumps:m,settle:S,wind:g,dune:p,grain:_,fine:Pe,hero:Ec,tex:Pe,puddleDark:Mc}),ao(y,"ground")}function gC(e,n,t=()=>0,o=0){return SM(e,[{off:0,edge:1},{off:n,edge:0}],t,o)}function SM(e,n,t=()=>0,o=0){let r=e.length,i=da(e),a=Hp(e,i),s=typeof n=="function"?n:()=>n,l=e.map((m,S)=>s(S)),c=l[0].length,f=[],u=[],d=[];for(let m=0;m<r;m++){let[S,g]=e[m],[p,x]=a[m];for(let E of l[m]){let v=S+p*E.off,M=g+x*E.off;f.push(v,t(v,M)+o,M),u.push(E.edge)}for(let E=0;E+1<c;E++){let v=m*c+E,M=(m+1)%r*c+E,w=l[m][E+1].off>l[m][E].off;i>0===w?d.push(v,v+1,M,M,v+1,M+1):d.push(v,M,v+1,M,M+1,v+1)}}let h=new At;return h.setAttribute("position",new en(f,3)),h.setAttribute("gEdgeIn",new en(u,1)),h.setIndex(d),h.computeVertexNormals(),h}function _C(e,n,t,o){let r=e.geometry.attributes.position,i=new Float32Array(r.count);for(let a=0;a<r.count;a++){let s=r.getX(a)-n,l=r.getZ(a)-t;i[a]=o(Math.atan2(l,s))-Math.hypot(s,l)}return e.geometry.setAttribute("gRimIn",new Oe(i,1)),e}function vC(e){return{mow:e.kind,mowDir:bp(e.dir)}}function xC(e,n,t,o,r=1){let i=[],a=(s,l,c,f)=>{let u=Math.max(1,Math.ceil(Math.hypot(c-s,f-l)/r));for(let d=0;d<u;d++)i.push([s+(c-s)*d/u,l+(f-l)*d/u])};return a(e,n,t,n),a(t,n,t,o),a(t,o,e,o),a(e,o,e,n),i}var vt=gt,zp=1,ha=1.25,lo={fromAll:90,toAll:240,from:25,to:110,patch:.2,clumps:.6,flat:.92,settle:.75},SC={rough:{light:vt.rough[0],dark:vt.rough[1],stripeWidth:0,patch:.35,patchScale:.02,detailScale:.9,tint:.7,clumps:zp,wind:1,shine:.25,layer:Ft.rough},deep:{light:vt.deep,dark:vt.deep,stripeWidth:0,patch:.45,patchScale:.05,detailScale:.7,detail:1,tint:.8,clumps:ha,wind:1,settle:!0,layer:Ft.deep},duneRough:{light:vt.duneRough,dark:vt.duneRough,stripeWidth:0,patch:.2,patchScale:.03,detailScale:.9,detail:1,tint:.6,clumps:zp*.8,wind:2,dune:1,shine:.25,layer:Ft.rough},fescue:{light:vt.fescue,dark:vt.fescueDry,stripeWidth:0,patch:.22,patchScale:.035,detailScale:.6,detail:1,tint:.6,clumps:ha*.7,wind:2.6,dune:1,settle:!0,layer:Ft.deep},hay:{light:vt.hay,dark:vt.hayDry,stripeWidth:0,patch:.25,patchScale:.03,detailScale:.6,detail:1,tint:.55,clumps:ha*.6,wind:3.2,dune:1,settle:!0,layer:Ft.deep},longGreen:{light:vt.longGreen,dark:vt.longGreen,stripeWidth:0,patch:.65,patchScale:.035,detailScale:.7,detail:1,tint:.9,clumps:ha*1.3,wind:2.3,dune:.7,settle:!0,layer:Ft.deep},fairway:{light:vt.fairway[0],dark:vt.fairway[1],stripeWidth:9,stripeAngle:Math.PI/2,patch:.18,layer:Ft.fairway},semi:{light:vt.firstCut[0],dark:vt.firstCut[1],stripeWidth:0,patch:.26,patchScale:.03,detailScale:.8,tint:.6,clumps:.35,wind:.5,shine:.6,layer:Ft.semi},green:{light:vt.green[0],dark:vt.green[1],stripeWidth:3,stripeAngle:0,patch:.1,patchScale:.08,detailScale:.5,detail:.5,tint:.2,layer:Ft.green},fringe:{light:vt.fringe,dark:vt.fringe,stripeWidth:0,patch:.12,detailScale:.7,layer:Ft.fringe},tee:{light:vt.tee[0],dark:vt.tee[1],stripeWidth:1.5,stripeAngle:0,patch:.1,layer:Ft.tee}};function EC(e,n,t=Ft.fairway){let o=new Dt(e,n);return o.renderOrder=-10+t,o.receiveShadow=!0,o}var EM=Object.freeze({pine:1.23,leaf:.68,plane:.7,birch:.39,willowleaf:.49,poplar:.53,bush:.31,oak:1.07,chestnut:1.53,chestnutwhorl:1.53,spruce:1.06,beech:1.31,hawthorn:.45,scots:.95,cedar:.95,holly:.43}),MM=.6,Vp=.25,pa=60,ma=e=>(EM[e]??1)*MM;function Wp(e,n,t){let o=a=>Math.min(pa,Math.max(1,Math.ceil(a/t-Vp))),[r,i]=[o(e),o(n)];return r*i===1?[0,0]:[r,i]}function $p(e,n){let t=Math.min(pa-1,2*Math.round((2*e/n-1)/2)+1);return t>=3?t:0}function Tc(e,n,t){let o=Math.sin(e*12.9898+n*78.233+t*37.719)*43758.5453;return Math.floor((o-Math.floor(o))*256)&255}var Do=4,Ac=(e,n,t,o=!1)=>[e,n,t&255,o?1:0],Xp=.47,Kp=.4;var Yp=`vec4 scaledTiles(vec4 lt, float s) {
  if (abs(s - 1.0) < 1e-4) return lt;
  if (lt.w > 0.5) {
    float across = (lt.x >= 3.0 ? lt.x : 1.5) * s;
    float n = min(${(pa-1).toFixed(1)}, 2.0 * floor((across - 1.0) / 2.0 + 0.5) + 1.0);
    n = n >= 3.0 ? n : 0.0;
    return vec4(n, n, lt.zw);
  }
  vec2 k = min(vec2(${pa.toFixed(1)}), max(vec2(1.0), ceil(max(lt.xy, vec2(1.0)) * s - ${Vp.toFixed(2)})));
  return vec4(k.x * k.y < 1.5 ? vec2(0.0) : k, lt.zw);
}`;var wM={least:.78,turn:.3,drop:.12,shade:[.84,1.16],tint:[1.07,1.03,.88],sharp:.7,far:[12,6]},bM=`attribute vec4 leafTile;
varying vec4 vLeafTile;
${Yp}`,TM=`vLeafTile = floor(leafTile * 255.0 + 0.5);
  #if defined( USE_BATCHING )
    vLeafTile = scaledTiles(vLeafTile, pow(max(1e-6, length(batchingMatrix[0].xyz) * length(batchingMatrix[1].xyz) * length(batchingMatrix[2].xyz)), 1.0 / 3.0));
  #elif defined( USE_INSTANCING )
    vLeafTile = scaledTiles(vLeafTile, pow(max(1e-6, length(instanceMatrix[0].xyz) * length(instanceMatrix[1].xyz) * length(instanceMatrix[2].xyz)), 1.0 / 3.0));
  #endif`,AM="varying vec4 vLeafTile;";function RM(e,n,t=!0){let o=i=>i.toFixed(5),r=wM;return`#ifdef USE_MAP
  vec2 fLeafUv = vMapUv;
  vec4 sampledDiffuseColor;
  {
    // (Its whole numbers made whole again: handed across the card they come
    // out a hair off on some cards, and the chance sums below magnify a hair
    // into speckle that changes frame to frame - a crown close to the camera
    // drawn as a fading, dotted ghost.)
    vec4 tTile = floor(vLeafTile + 0.5);
    vec2 tCs = vec2(${o(1/e)}, ${o(1/n)});
    vec2 tOrg = floor(vMapUv / tCs) * tCs;
    vec2 tC = (vMapUv - tOrg) / tCs;
    vec2 tK = max(tTile.xy, vec2(1.0));
    float tZ = tTile.z;
    vec2 tT = tC * tK;
    vec2 tDx = dFdx(tT);
    vec2 tDy = dFdy(tT);
    // (How much of the card's picture shown once: by a cluster's size on screen.)
    float tFar = smoothstep(${o(1/r.far[0])}, ${o(1/r.far[1])}, max(length(tDx), length(tDy)));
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
    float tS = ${o(r.least)} + ${o(1-r.least)} * fract(tH * 64.0);
    float tR = (fract(tH2 * 5.0) - 0.5) * ${o(r.turn*2)};
    vec2 tP = tF - 0.5;
    tP = vec2(tP.x * cos(tR) - tP.y * sin(tR), tP.x * sin(tR) + tP.y * cos(tR)) / tS;
    tP += (vec2(tH3, fract(tH3 * 7.0)) - 0.5) * (1.0 - tS) / tS;
    tF = tP + 0.5;
    if (tF.x < 0.0 || tF.x > 1.0 || tF.y < 0.0 || tF.y > 1.0) tCut = 1.0;
    if (tH2 < ${o(r.drop)} && tK.x * tK.y > 3.5) tCut = 1.0;
    // (A shoot end: only the clusters inside its rim.)
    if (tTile.w > 0.5 && length((tI + 0.5 - vec2(tShift, 0.0)) / tK - 0.5) + ${o(Kp)} / tK.x > ${o(Xp)}) tCut = 1.0;
    vec2 tUv = tOrg + (0.01 + clamp(tF, 0.0, 1.0) * 0.98) * tCs;
    fLeafUv = tUv;
    if (tFar < 1.0) {
    tLeaf = textureGrad(map, tUv, tDx * tCs * ${o(r.sharp)} / tS, tDy * tCs * ${o(r.sharp)} / tS);
    tLeaf.a *= 1.0 - tCut;
    ${t?`tLeaf.rgb *= (${o(r.shade[0])} + ${o(r.shade[1]-r.shade[0])} * fract(tH * 256.0)) * mix(vec3(1.0), vec3(${r.tint.map(o).join(", ")}), fract(tH2 * 29.0));`:""}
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
#endif`}function Rc(e,n,t,o=!0){e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${bM}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${TM}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${AM}`).replace("#include <map_fragment>",RM(n,t,o)).replace(/vMapUv \* LEAF_GRID/g,"fLeafUv * LEAF_GRID")}var yM={solid:[420,640],back:.62},Qr={tilt:.5585,slide:127.1};function qp(e,n,t,o,r=yM){let i=a=>a.toFixed(5);return`// Its kind's clusters at its cards' size, each turned by chance, and
        // clear between them - no dark balloon under the leaves.
        // (Its cell's corner made exact again, as the leaf cards' tiles are.)
        vec2 tCell = floor(vCell * vec2(${i(e)}, ${i(n)}) + 0.5) / vec2(${i(e)}, ${i(n)});
        float tSpans[${t.length}] = float[${t.length}](${t.map(i).join(", ")});
        tQ *= ${i(o)} / tSpans[int(tCell.x * ${i(e)} + 0.5) + int(tCell.y * ${i(n)} + 0.5) * ${e}];
        tQ = mat2(${i(Math.cos(Qr.tilt))}, ${i(Math.sin(Qr.tilt))}, ${i(-Math.sin(Qr.tilt))}, ${i(Math.cos(Qr.tilt))}) * tQ;
        vec2 tDqx = dFdx(tQ);
        vec2 tDqy = dFdy(tQ);
        tQ.y += fract(sin(floor(tQ.x) * ${i(Qr.slide)}) * 43758.5453);
        vec2 tQi = floor(tQ);
        vec2 tQf = tQ - tQi;
        float tQh = fract(sin(dot(tQi + tCell * 16.0, vec2(12.9898, 78.233))) * 43758.5453);
        if (tQh < 0.5) tQf.x = 1.0 - tQf.x;
        if (fract(tQh * 4.0) < 0.5) tQf.y = 1.0 - tQf.y;
        if (fract(tQh * 16.0) < 0.5) { tQf = tQf.yx; tDqx = tDqx.yx; tDqy = tDqy.yx; }
        vec2 tUv = tCell + (0.02 + tQf * 0.96) * tCellSize;
        vec4 tLeaf = textureGrad(tLeaves, tUv, tDqx * tCellSize, tDqy * tCellSize);
        diffuseColor.a *= mix(smoothstep(0.2, 0.6, tLeaf.a), 1.0, smoothstep(${i(r.solid[0])}, ${i(r.solid[1])}, length(vViewPosition)));
        if (diffuseColor.a < 0.04) discard;
        // (Its far side, seen between the clusters: in the tree's shade.)
        if (!gl_FrontFacing) diffuseColor.rgb *= ${i(r.back)};`}function Xe(e,n=!1){let t=e[0].index!==null,o=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),i={},a={},s=e[0].morphTargetsRelative,l=new At,c=0;for(let f=0;f<e.length;++f){let u=e[f],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;i[h]===void 0&&(i[h]=[]),i[h].push(u.attributes[h]),d++}if(d!==o.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(s!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(u.morphAttributes[h])}if(n){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,f),c+=h}}if(t){let f=0,u=[];for(let d=0;d<e.length;++d){let h=e[d].index;for(let m=0;m<h.count;++m)u.push(h.getX(m)+f);f+=e[d].attributes.position.count}l.setIndex(u)}for(let f in i){let u=Zp(i[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let h=[];for(let S=0;S<a[f].length;++S)h.push(a[f][S][d]);let m=Zp(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}}return l}function Zp(e){let n,t,o,r=-1,i=0;for(let c=0;c<e.length;++c){let f=e[c];if(n===void 0&&(n=f.array.constructor),n!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(o===void 0&&(o=f.normalized),o!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=f.count*t}let a=new n(i),s=new Oe(a,t,o),l=0;for(let c=0;c<e.length;++c){let f=e[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let d=0,h=f.count;d<h;d++)for(let m=0;m<t;m++){let S=f.getComponent(d,m);s.setComponent(d+u,m,S)}}else a.set(f.array,l);l+=f.count*t}return r!==void 0&&(s.gpuType=r),s}function yc(e,n=1e-4){n=Math.max(n,Number.EPSILON);let t={},o=e.getIndex(),r=e.getAttribute("position"),i=o?o.count:r.count,a=0,s=Object.keys(e.attributes),l={},c={},f=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let x=0,E=s.length;x<E;x++){let v=s[x],M=e.attributes[v];l[v]=new M.constructor(new M.array.constructor(M.count*M.itemSize),M.itemSize,M.normalized);let w=e.morphAttributes[v];w&&(c[v]||(c[v]=[]),w.forEach((A,_)=>{let T=new A.array.constructor(A.count*A.itemSize);c[v][_]=new A.constructor(T,A.itemSize,A.normalized)}))}let h=n*.5,m=Math.log10(1/n),S=Math.pow(10,m),g=h*S;for(let x=0;x<i;x++){let E=o?o.getX(x):x,v="";for(let M=0,w=s.length;M<w;M++){let A=s[M],_=e.getAttribute(A),T=_.itemSize;for(let y=0;y<T;y++)v+=`${Math.trunc(_[u[y]](E)*S+g)},`}if(v in t)f.push(t[v]);else{for(let M=0,w=s.length;M<w;M++){let A=s[M],_=e.getAttribute(A),T=e.morphAttributes[A],y=_.itemSize,C=l[A],D=c[A];for(let I=0;I<y;I++){let L=u[I],N=d[I];if(C[N](a,_[L](E)),T)for(let B=0,O=T.length;B<O;B++)D[B][N](a,T[B][L](E))}}t[v]=a,f.push(a),a++}}let p=e.clone();for(let x in e.attributes){let E=l[x];if(p.setAttribute(x,new E.constructor(E.array.slice(0,a*E.itemSize),E.itemSize,E.normalized)),x in c)for(let v=0;v<c[x].length;v++){let M=c[x][v];p.morphAttributes[x][v]=new M.constructor(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)}}return p.setIndex(f),p}function RC(e,n=Math.PI/3){let t=e.index?e.toNonIndexed():e,o=t.attributes.position,r=o.count,i;if(o.isBufferAttribute===!0&&o.itemSize===3&&o.normalized===!1)i=o.array;else{i=new Float64Array(r*3);for(let v=0;v<r;v++)i[3*v+0]=o.getX(v),i[3*v+1]=o.getY(v),i[3*v+2]=o.getZ(v)}let a=Math.cos(n),s=(1+1e-10)*100,l=r/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){let M=9*v,w=i[M+0],A=i[M+1],_=i[M+2],T=i[M+3],y=i[M+4],C=i[M+5],D=i[M+6],I=i[M+7],L=i[M+8],N=D-T,B=I-y,O=L-C,$=w-T,G=A-y,K=_-C,q=B*K-O*G,ae=O*$-N*K,re=N*G-B*$,Le=1/(Math.sqrt(q*q+ae*ae+re*re)||1);c[3*v+0]=q*Le,c[3*v+1]=ae*Le,c[3*v+2]=re*Le}let f=new Int32Array(r),u=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let h=d-1,m=new Int32Array(d),S=0;for(let v=0;v<r;v++){let M=3*v,w=Math.trunc(i[M+0]*s),A=Math.trunc(i[M+1]*s),_=Math.trunc(i[M+2]*s),T=(Math.imul(w,73856093)^Math.imul(A,19349663)^Math.imul(_,83492791))&h;for(;;){let y=m[T];if(y===0){let D=3*S;u[D+0]=w,u[D+1]=A,u[D+2]=_,m[T]=S+1,f[v]=S++;break}let C=3*(y-1);if(u[C+0]===w&&u[C+1]===A&&u[C+2]===_){f[v]=y-1;break}T=T+1&h}}let g=new Int32Array(S+1);for(let v=0;v<r;v++)g[f[v]+1]++;for(let v=0;v<S;v++)g[v+1]+=g[v];let p=new Int32Array(r),x=g.slice(0,S);for(let v=0;v<l;v++){let M=3*v;p[x[f[M+0]]++]=v,p[x[f[M+1]]++]=v,p[x[f[M+2]]++]=v}let E=new Float32Array(r*3);for(let v=0;v<l;v++){let M=3*v,w=c[M+0],A=c[M+1],_=c[M+2];for(let T=0;T<3;T++){let y=M+T,C=f[y],D=0,I=0,L=0;for(let B=g[C],O=g[C+1];B<O;B++){let $=3*p[B],G=c[$+0],K=c[$+1],q=c[$+2];w*G+A*K+_*q>a&&(D+=G,I+=K,L+=q)}let N=1/(Math.sqrt(D*D+I*I+L*L)||1);E[3*y+0]=D*N,E[3*y+1]=I*N,E[3*y+2]=L*N}}return t.setAttribute("normal",new Oe(E,3,!1)),t}var Cc={low:.7,high:.78,vary:.14,widen:.4,stretch:.25,tilt:[-.1,.4],lop:.18,kinds:["leaf","oak","beech","chestnut","hawthorn","willow"],own:{chestnut:{low:.94,high:.82,widen:.3,lop:.1},beech:{low:.8,stretch:.12,lop:.1}}};function Jr(e,n,t,o){let r=Math.sin(e*12.9898+n*78.233+t*37.719+o*4.581)*43758.5453;return r-Math.floor(r)}function jp(e,n,t=Cc){if(!t.kinds.includes(e)||!n.length)return null;let o={...t,...t.own?.[e]??{}},r=1/0,i=-1/0,a=0,s=0;for(let[l,c,f]of n)r=Math.min(r,c),i=Math.max(i,c),a+=l/n.length,s+=f/n.length;return n.map(([l,c,f,u])=>{let d=i>r?(c-r)/(i-r):1,h=Math.min(1,Math.max(.45,o.low+(o.high-o.low)*d+(Jr(l,c,f,1)*2-1)*o.vary)),m=h**-o.widen,S=(Jr(l,c,f,2)*2-1)*o.stretch,g=Math.hypot(l-a,f-s),p=Math.min(1,g/Math.max(1e-6,u));return{up:h,across:[m*(1+S),m/(1+S)],yaw:Jr(l,c,f,3)*Math.PI,out:Math.atan2(f-s,l-a),tilt:(o.tilt[0]+(o.tilt[1]-o.tilt[0])*Jr(l,c,f,4))*p,lop:o.lop*(.5+Jr(l,c,f,5))*p}})}function mr(e,n,t,o){if(!e)return[n,t,o];let r=Math.cos(e.out??0),i=Math.sin(e.out??0),a=e.lop??0,s=n*r+o*i,l=(s>0?a:-a*.5)*s,c=n+r*l,f=o+i*l,u=Math.cos(e.yaw),d=Math.sin(e.yaw),h=(c*u+f*d)*e.across[0],m=(-c*d+f*u)*e.across[1];c=h*u-m*d,f=h*d+m*u;let S=t*e.up,g=e.tilt??0;if(g){let p=c*r+f*i,x=Math.cos(g),E=Math.sin(g),v=p*x-S*E;S=p*E+S*x,c+=r*(v-p),f+=i*(v-p)}return[c,S,f]}var CM={size:70,fine:26,hue:.03,sat:.08,light:.055};function Qp(e,n,t=0){let o=CM,r=Ai(e,n,o.size,t^334461)*2-1,i=Ai(e+113.7,n-41.3,o.fine,t^11239)*2-1,a=.7*r+.3*i,s=Ai(e-57.1,n+89.9,o.size*1.3,t^30657)*2-1;return{hue:-o.hue*a,sat:o.sat*s,light:o.light*a}}var ei={radius:9,crowded:6,hue:.012,sat:.04,light:.045};function Jp(e,{radius:n=ei.radius,crowded:t=ei.crowded}={}){let o=n,r=new Map,i=(l,c)=>l*73856093+c*19349663;e.forEach(([l,c],f)=>{let u=i(Math.floor(l/o),Math.floor(c/o)),d=r.get(u);d?d.push(f):r.set(u,[f])});let a=new Float32Array(e.length),s=n*n;return e.forEach(([l,c],f)=>{let u=Math.floor(l/o),d=Math.floor(c/o),h=0;for(let m=u-1;m<=u+1;m++)for(let S=d-1;S<=d+1;S++)for(let g of r.get(i(m,S))??[]){if(g===f)continue;let p=e[g][0]-l,x=e[g][1]-c;p*p+x*x<=s&&h++}a[f]=Math.max(0,1-h/t)}),a}function e0(e,n){let t=n*2-1;return{hue:e.hue-ei.hue*t,sat:e.sat+ei.sat*t,light:e.light+ei.light*t}}var PM=or.prototype.onBeforeRender,t0=new Hr,n0=new Gt,Pc=new Gt,ga=new j,_a=new j,ti=new ll;function LM(e){let n=e._instanceInfo,t=n.length,o=e._matricesTexture,r=e.userData.cullKept;(!r||r.n<t)&&(r={n:t,at:new Float64Array(t*4),shape:new Int32Array(t).fill(-1),from:new Array(t).fill(null),table:null,version:-1},e.userData.cullKept=r);let i=r.table!==o||r.version!==o.version;r.table=o,r.version=o.version;let a=o.image.data,s=e._geometryInfo;for(let l=0;l<t;l++){let c=n[l];if(!c.active||!c.visible)continue;let f=c.geometryIndex,u=s[f].boundingSphere;if(!i&&r.shape[l]===f&&u!==null&&r.from[l]===u)continue;e.getBoundingSphereAt(f,ti);let d=l*16,h=ti.center.x,m=ti.center.y,S=ti.center.z,g=l*4;r.at[g]=a[d]*h+a[d+4]*m+a[d+8]*S+a[d+12],r.at[g+1]=a[d+1]*h+a[d+5]*m+a[d+9]*S+a[d+13],r.at[g+2]=a[d+2]*h+a[d+6]*m+a[d+10]*S+a[d+14];let p=a[d]*a[d]+a[d+1]*a[d+1]+a[d+2]*a[d+2],x=a[d+4]*a[d+4]+a[d+5]*a[d+5]+a[d+6]*a[d+6],E=a[d+8]*a[d+8]+a[d+9]*a[d+9]+a[d+10]*a[d+10];r.at[g+3]=ti.radius*Math.sqrt(Math.max(p,x,E)),r.shape[l]=f,r.from[l]=s[f].boundingSphere}return r.at}var o0=new Float64Array(24),va=[],ni=new Float64Array(0);function r0(e,n,t,o,r,...i){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;if(t.isArrayCamera||r.wireframe||this.customSort!==null||!this.perObjectFrustumCulled)return PM.call(this,e,n,t,o,r,...i);let a=o.getIndex(),s=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._geometryInfo,f=this._multiDrawStarts,u=this._multiDrawCounts,d=this._indirectTexture.image.data,h=LM(this);n0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),t0.setFromProjectionMatrix(n0,t.coordinateSystem,t.reversedDepth),t0.planes.forEach((p,x)=>o0.set([p.normal.x,p.normal.y,p.normal.z,p.constant],x*4));let m=o0,S=this.sortObjects;S&&(Pc.copy(this.matrixWorld).invert(),ga.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Pc),_a.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Pc),ni.length<l.length&&(ni=new Float64Array(l.length))),va.length=0;let g=0;for(let p=0,x=l.length;p<x;p++){let E=l[p];if(!E.active||!E.visible)continue;let v=p*4,M=h[v],w=h[v+1],A=h[v+2],_=-h[v+3];if(!(m[0]*M+m[1]*w+m[2]*A+m[3]<_||m[4]*M+m[5]*w+m[6]*A+m[7]<_||m[8]*M+m[9]*w+m[10]*A+m[11]<_)&&!(m[12]*M+m[13]*w+m[14]*A+m[15]<_||m[16]*M+m[17]*w+m[18]*A+m[19]<_||m[20]*M+m[21]*w+m[22]*A+m[23]<_))if(S){let T=(M-ga.x)*_a.x+(w-ga.y)*_a.y+(A-ga.z)*_a.z;ni[p]=r.transparent?-T:T,va.push(p)}else{let T=c[E.geometryIndex];f[g]=T.start*s,u[g]=T.count,d[g++]=p}}if(S){va.sort((p,x)=>ni[p]-ni[x]);for(let p of va){let x=c[l[p].geometryIndex];f[g]=x.start*s,u[g]=x.count,d[g++]=p}}this._indirectTexture.needsUpdate=!0,this._multiDrawCount=g,this._multiDrawBytesPerElement=s,this._visibilityChanged=!1}var Nn={r:{oak:2.1,leaf:1.8,willow:1.9,poplar:1.3,birch:1.2,bush:1,pine:1.7,scots:1.7,spruce:1.6,column:1.1,snag:.9,beech:2.2,chestnut:2,cedar:2.3,holly:1.1,hawthorn:1.2},least:.6,most:3,spread:[.6,1.15],needles:new Set(["pine","scots","spruce","column","cedar"]),lift:.02},i0={leaves:[1,1,1],needles:[1.12,.92,.78],soil:[.92,.9,.88]};function a0(e,n=1,t=0){let o=Nn.r[e]??Nn.r.leaf,r=l=>{let c=Math.sin((t+1)*l)*43758.5453;return c-Math.floor(c)},i=Nn.spread[0]+(Nn.spread[1]-Nn.spread[0])*r(78.233),a=Math.min(Nn.most,Math.max(Nn.least,o*n*i)),s=e==="snag"?"soil":Nn.needles.has(e)?"needles":"leaves";return{r:a,litter:s,turn:r(12.9898)*Math.PI*2}}var Lc=1024;function*s0(e){let n=e.index,t=e.getAttribute("position");if(t===void 0)return;let o=e.getAttribute("normal");if(o===void 0||o.count!==t.count)o=new Oe(new Float32Array(t.count*3),3),e.setAttribute("normal",o);else for(let m=0,S=o.count;m<S;m++)o.setXYZ(m,0,0,0);let r=new j,i=new j,a=new j,s=new j,l=new j,c=new j,f=new j,u=new j,d=0;if(n)for(let m=0,S=n.count;m<S;m+=3){let g=n.getX(m+0),p=n.getX(m+1),x=n.getX(m+2);r.fromBufferAttribute(t,g),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,x),f.subVectors(a,i),u.subVectors(r,i),f.cross(u),s.fromBufferAttribute(o,g),l.fromBufferAttribute(o,p),c.fromBufferAttribute(o,x),s.add(f),l.add(f),c.add(f),o.setXYZ(g,s.x,s.y,s.z),o.setXYZ(p,l.x,l.y,l.z),o.setXYZ(x,c.x,c.y,c.z),++d%Lc===0&&wt()&&(yield)}else for(let m=0,S=t.count;m<S;m+=3)r.fromBufferAttribute(t,m+0),i.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),f.subVectors(a,i),u.subVectors(r,i),f.cross(u),o.setXYZ(m+0,f.x,f.y,f.z),o.setXYZ(m+1,f.x,f.y,f.z),o.setXYZ(m+2,f.x,f.y,f.z),++d%Lc===0&&wt()&&(yield);let h=new j;for(let m=0,S=o.count;m<S;m++)h.fromBufferAttribute(o,m),h.normalize(),o.setXYZ(m,h.x,h.y,h.z),++d%Lc===0&&wt()&&(yield);o.needsUpdate=!0}function DM(e){return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}var gr=null;function IM(){if(gr)return gr;let e=512,n=document.createElement("canvas");n.width=n.height=e;let t=n.getContext("2d"),o=DM(61447),r=e/2;for(let i=0;i<160;i++){let a=o()*Math.PI*2,s=Math.pow(o(),.7)*r*.78,l=r*(.08+o()*.16)*(1-s/r*.5),c=t.createRadialGradient(r+Math.cos(a)*s,r+Math.sin(a)*s,0,r+Math.cos(a)*s,r+Math.sin(a)*s,l),f=40+o()*22,u=.34+o()*.2;c&&(c.addColorStop(0,`rgba(${f+22},${f+10},${f-6},${u})`),c.addColorStop(1,`rgba(${f+22},${f+10},${f-6},0)`),t.fillStyle=c,t.fillRect(0,0,e,e))}for(let i=0;i<900;i++){let a=o()*Math.PI*2,s=Math.pow(o(),.85)*r*.86,l=1-Math.pow(s/(r*.86),2);if(o()>l+.15)continue;let c=o(),[f,u,d]=c<.45?[118,82,44]:c<.75?[150,112,60]:c<.9?[92,64,38]:[98,110,52],h=.8+o()*.4;t.save(),t.translate(r+Math.cos(a)*s,r+Math.sin(a)*s),t.rotate(o()*Math.PI),t.fillStyle=`rgba(${f*h},${u*h},${d*h},${.6+o()*.35})`,t.beginPath(),t.ellipse(0,0,3+o()*4,1.6+o()*2,0,0,Math.PI*2),t.fill(),t.restore()}t.lineCap="round";for(let i=0;i<70;i++){let a=o()*Math.PI*2,s=o()*r*.7,l=r+Math.cos(a)*s,c=r+Math.sin(a)*s,f=o()*Math.PI,u=6+o()*16;t.strokeStyle=`rgba(${60+o()*30},${44+o()*20},28,${.55+o()*.3})`,t.lineWidth=1+o()*1.4,t.beginPath(),t.moveTo(l,c),t.lineTo(l+Math.cos(f)*u,c+Math.sin(f)*u),t.stroke()}for(let i=0;i<6;i++){let a=i/6*Math.PI*2+o()*.6;t.strokeStyle="rgba(58,40,24,0.55)",t.lineWidth=7-i*.4,t.beginPath(),t.moveTo(r,r);let s=r*(.22+o()*.18),l=(o()-.5)*.5;t.quadraticCurveTo(r+Math.cos(a+l)*s*.6,r+Math.sin(a+l)*s*.6,r+Math.cos(a)*s,r+Math.sin(a)*s),t.stroke()}return gr=new Br(n),gr.colorSpace=er,gr.anisotropy=4,gr}var UM={pc:{seg:20,rings:[0,.35,.7,1]},phone:{seg:12,rings:[0,.5,1]}};function*l0(e,n,{phone:t=Nt}={}){if(!e.length)return null;let{seg:o,rings:r}=UM[t?"phone":"pc"],i=1+o*(r.length-1),a=new Float32Array(e.length*i*3),s=new Float32Array(e.length*i*2),l=new Float32Array(e.length*i*3),c=[];for(let[m,S]of e.entries()){wt()&&(yield"the trees' feet");let g=a0(S.kind,S.width,S.seed),p=i0[g.litter],x=m*i,E=(v,M,w,A,_)=>{a.set([M,n(M,w)+Nn.lift,w],(x+v)*3),s.set([A,_],(x+v)*2),l.set(p,(x+v)*3)};E(0,S.x,S.z,.5,.5);for(let v=1;v<r.length;v++)for(let M=0;M<o;M++){let w=M/o*Math.PI*2,A=r[v]*g.r;E(1+(v-1)*o+M,S.x+Math.cos(w)*A,S.z+Math.sin(w)*A,.5+Math.cos(w+g.turn)*r[v]*.5,.5+Math.sin(w+g.turn)*r[v]*.5)}for(let v=0;v<o;v++)c.push(x,x+1+(v+1)%o,x+1+v);for(let v=1;v<r.length-1;v++){let M=x+1+(v-1)*o,w=M+o;for(let A=0;A<o;A++){let _=(A+1)%o;c.push(M+A,M+_,w+A,w+A,M+_,w+_)}}}let f=new At;f.setAttribute("position",new Oe(a,3)),f.setAttribute("uv",new Oe(s,2)),f.setAttribute("color",new Oe(l,3)),f.setIndex(c),yield*s0(f);let u=f.attributes.normal;for(let m=0;m<u.count;m++)u.getY(m)<0&&u.setXYZ(m,-u.getX(m),-u.getY(m),-u.getZ(m));let d=ao(bc(new Ln({map:IM(),vertexColors:!0,transparent:!0,depthWrite:!1}),Ft.wear),"ground"),h=new Dt(f,d);return h.name="tree feet",h.renderOrder=-10+Ft.wear,h.receiveShadow=!0,h}var Uo=null,u0=typeof fetch=="function"&&typeof location<"u"&&/^https?:$/.test(location.protocol)?fetch("/api/bakes").then(e=>e.ok?e.json():null).then(e=>{Uo=ou(e)}).catch(()=>{}):Promise.resolve();function WC(){return!!Uo}function Sa(e,n=!1){let t=o=>n?o.slice():o;return{attributes:Object.entries(e.attributes).map(([o,r])=>[o,t(r.array),r.itemSize,!!r.normalized]),index:e.index?t(e.index.array):null,groups:e.groups.map(o=>({...o})),drawRange:[e.drawRange.start,e.drawRange.count],sphere:!!e.boundingSphere,box:!!e.boundingBox}}function Uc(e){let n=new At;for(let[t,o,r,i]of e.attributes)n.setAttribute(t,new Oe(o,r,i));e.index&&n.setIndex(new Oe(e.index,1));for(let t of e.groups??[])n.addGroup(t.start,t.count,t.materialIndex);return e.drawRange&&n.setDrawRange(e.drawRange[0],e.drawRange[1]),e.box&&n.computeBoundingBox(),e.sphere&&n.computeBoundingSphere(),n}var d0=e=>e?.isBufferGeometry?Sa(e):e,NM=e=>Yo(e??null,{as:d0});function xa(e){if(e===null||typeof e!="object")return e;if(ArrayBuffer.isView(e))return e.slice();if(Array.isArray(e))return e.map(xa);let n={};for(let[t,o]of Object.entries(e))n[t]=xa(o);return n}var FM=8,Dc=e=>e.slice(0,e.lastIndexOf(":")),oi=class{constructor(n,t=new Map){this.key=n,this.kept=t,this.used=new Map,this.made=new Map,this.hits=0,this.misses=0,this.first=!1,this.ms=0}partKey(n,t){return`${n}:${NM(t)}`}*partKeySteps(n,t){let o=performance.now(),r=yield*eu(t??null,{as:d0});return this.ms+=performance.now()-o,`${n}:${r}`}take(n){let t=this.used.get(n)??this.made.get(n)??this.kept.get(n);if(t!==void 0)return this.made.has(n)||this.used.set(n,t),xa(t)}has(n,t){let o=this.partKey(n,t);return this.made.has(o)||this.used.has(o)||this.kept.has(o)}geometry(n,t,o,{keep:r=null}={}){let i=performance.now(),a=this.partKey(n,t),s=this.take(a);if(this.ms+=performance.now()-i,s)return this.hits++,Uc(s);let l=o();if(this.misses++,r&&!r())return l;let c=performance.now();return this.made.set(a,Sa(l,!0)),this.ms+=performance.now()-c,l}find(n,t){let o=performance.now(),r=this.partKey(n,t);return this.ms+=performance.now()-o,this.findAt(r)}findAt(n){let t=performance.now(),o=this.take(n);return this.ms+=performance.now()-t,o!==void 0&&this.hits++,o}keep(n,t,o){this.keepAt(this.partKey(n,t),o)}keepAt(n,t){if(t==null)return;let o=performance.now();this.made.set(n,xa(t)),this.ms+=performance.now()-o,this.misses++}get changed(){return this.made.size>0}entries(){let n=new Map([...this.used,...this.made]),t=new Map;for(let o of n.keys())t.set(Dc(o),(t.get(Dc(o))??0)+1);for(let[o,r]of this.kept){let i=Dc(o),a=t.get(i);n.has(o)||a===void 0||a>=FM||(n.set(o,r),t.set(i,a+1))}return n}bytes(){return tu(this.entries())}summary(){return{hits:this.hits,misses:this.misses,ms:Math.round(this.ms)}}};async function Nc(e,n,t="holes"){await u0;let o=Uo?.[t]&&n?rs(Uo[t],e,n):null;if(!o)return null;try{let r=await fetch(`/api/bakes/${o}`);return r.ok?new oi(o,nu(await r.arrayBuffer())):new oi(o)}catch(r){return console.warn("Couldn't read the kept hole; building it afresh:",r?.message??r),new oi(o)}}function $C(e,n){return Uo&&n?rs(Uo.holes,e,n):null}async function XC(){if(await u0,!Uo)return null;try{let e=await fetch("/api/bakes?names=1");if(!e.ok)return null;let n=await e.json();return Array.isArray(n?.names)?new Set(n.names):null}catch{return null}}var c0=!1,Io=null,Ic=typeof Worker>"u",OM=1,_r=new Map;function HM(){if(Ic)return null;if(Io)return Io;try{Io=new Worker(new URL("../bakeworker.js",import.meta.url),{type:"module"})}catch{return Ic=!0,null}return Io.onmessage=({data:e})=>{let n=_r.get(e.id);_r.delete(e.id),n?.(e)},Io.onerror=()=>{Ic=!0,Io=null;for(let e of _r.values())e({error:"the worker stopped"});_r.clear()},Io}function h0(e,n=new Set){if(!e||typeof e!="object")return n;if(ArrayBuffer.isView(e))return e.buffer instanceof ArrayBuffer&&n.add(e.buffer),n;for(let t of e instanceof Map?e.values():Object.values(e))h0(t,n);return n}var BM=(e,n=!1)=>`/api/bakes/${e}${n?"?first=1":""}`;async function p0(e){if(!e?.changed)return 0;let n=o=>(c0||console.warn("Couldn't keep the hole for next time:",o?.message??o),c0=!0,0),t=HM();if(t){let o=e.entries(),r=OM++,i=new Promise(s=>_r.set(r,s));try{t.postMessage({id:r,key:e.key,first:e.first,entries:o,back:GM},[...h0(o)])}catch(s){return _r.delete(r),n(s)}let a=await i;return a.error?n(new Error(a.error)):a.data?f0(e,a.data,n):a.bytes}return f0(e,e.bytes(),n)}var GM=typeof window<"u"&&!!window.pocket;async function f0(e,n,t){try{let o=await fetch(BM(e.key,e.first),{method:"PUT",headers:{"Content-Type":"application/octet-stream"},body:new Blob([n])});if(!o.ok)throw new Error(`the server said ${o.status}`);return n.byteLength}catch(o){return t(o)}}function KC(e,n={}){if(!e)return null;try{return Yo({site:e,...n})}catch{return null}}function m0(e,n,t,o,r){let i=Math.max(0,Math.floor(r));if(!i||t<=2*i||o<=2*i)return n;let a=e===n?e.slice():e,s=new Int32Array(t*o);for(let l=0;l<o;l++){let c=l*t,f=0;for(let u=0;u<2*i;u++)a[(c+u)*4+3]>=200&&f++;for(let u=i;u<t-i;u++)a[(c+u+i)*4+3]>=200&&f++,s[c+u]=f,a[(c+u-i)*4+3]>=200&&f--}for(let l=i;l<o-i;l++)for(let c=i;c<t-i;c++){let f=(l*t+c)*4;if(a[f+3]>16)continue;let u=0;for(let S=-i;S<=i;S++)u+=s[(l+S)*t+c];if(!u)continue;let d=0,h=0,m=0;for(let S=-i;S<=i;S++)for(let g=-i;g<=i;g++){let p=((l+S)*t+(c+g))*4;a[p+3]<200||(d+=a[p],h+=a[p+1],m+=a[p+2])}n[f]=d/u,n[f+1]=h/u,n[f+2]=m/u,n[f+3]=32}return n}var ri={near:3.5,close:6,apart:.36,out:1.06,radius:[.42,.58],droop:.3,wave:.3,up:.4,under:-.6,over:1,fresh:.3,freshTint:[1,1,.74]},Wn=6;function g0(e,n,t,o=ri,r=null){let i;if(r?.spots){i=r.spots;for(let x=0;x<r.taken;x++)n()}else{let x=0;i=kM(e,r?()=>(x++,n()):n,o),r&&Object.assign(r,{spots:i,taken:x,kept:new Map})}let a=r?.kept.get(t);if(a||(a=zM(i,t,o),r?.kept.set(t,a)),!a.length)return null;let s=[],l=[],c=[],f=[],u=[],d=new j,h=new j,m=new j,S=new j,g=new j;for(let{at:x,dir:E,r:v}of a){let M=v*(o.radius[0]+n()*(o.radius[1]-o.radius[0])),w=n()*Math.PI*2,A=.86+n()*.14;d.set(E[0],E[1]+o.up,E[2]).normalize(),h.set(0,1,0),Math.abs(d.y)>.92&&h.set(1,0,0),h.cross(d).normalize(),m.crossVectors(d,h);let _=s.length/3;s.push(x[0],x[1],x[2]),l.push(d.x,d.y,d.z),c.push(.5,.5);let T=((_+1)*2654435761>>>0)/4294967296<(o.fresh??0),[y,C,D]=T?o.freshTint:[A,A,A];f.push(y,C,D);for(let I=0;I<Wn;I++){let L=w+I/Wn*Math.PI*2,[N,B]=[Math.cos(L),Math.sin(L)],O=o.droop*M*(1+(I%2?o.wave:-o.wave));S.set(x[0],x[1],x[2]).addScaledVector(h,N*M).addScaledVector(m,B*M).addScaledVector(d,-O),g.copy(d).addScaledVector(h,N*.6).addScaledVector(m,B*.6).normalize(),s.push(S.x,S.y,S.z),l.push(g.x,g.y,g.z),c.push(.5+.5*N,.5+.5*B),f.push(y*.9,C*.9,D*.9),u.push(_,_+1+I,_+1+(I+1)%Wn)}}let p=new At;return p.setAttribute("position",new Oe(new Float32Array(s),3)),p.setAttribute("normal",new Oe(new Float32Array(l),3)),p.setAttribute("uv",new Oe(new Float32Array(c),2)),p.setAttribute("color",new Oe(new Float32Array(f),3)),p.setIndex(u),p}function kM(e,n,t){let o=[];for(let[r,i,a,s,l]of e){let c=Math.max(12,Math.round(s*s*10));for(let f=0;f<c;f++){let u=t.under+((t.over??1)-t.under)*((f+n())/c),d=f*2.39996+n()*.8,h=Math.sqrt(Math.max(0,1-u*u)),m=[h*Math.cos(d),u,h*Math.sin(d)],[S,g,p]=mr(l,m[0]*s*t.out,m[1]*s*t.out,m[2]*s*t.out),x=[r+S,i+g,a+p];e.some(([E,v,M,w])=>(E!==r||v!==i||M!==a)&&VM(x[0]-E,x[1]-v,x[2]-M,w*1.02))||o.push({at:x,dir:m,r:s,pick:n()})}}return o.sort((r,i)=>r.pick-i.pick),o}function zM(e,n,t){let o=[];for(let r of e){if(o.length>=n)break;o.every(i=>WM(i.at[0]-r.at[0],i.at[1]-r.at[1],i.at[2]-r.at[2],t.apart*Math.min(i.r,r.r)))&&o.push(r)}return o}var _0=(e,n,t,o)=>{if(e!==e||n!==n||t!==t||!(o>1e-280))return!1;let r=o*(1+1e-9);return e>r||e<-r||n>r||n<-r||t>r||t<-r},VM=(e,n,t,o)=>!_0(e,n,t,o)&&Math.hypot(e,n,t)<o,WM=(e,n,t,o)=>_0(e,n,t,o)||Math.hypot(e,n,t)>=o;var $M={from:[.5,1.02],width:[10,.62,2.2],bend:.12,reach:2};function XM(e){return()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function v0(e,n,t=1,o=$M){let r=XM(t),i=[o.from[0]*n,o.from[1]*n],a=[[i[0],i[1],o.width[0]]],s=[],l=e.map((c,f)=>f).sort((c,f)=>Math.hypot(e[c][0]-i[0],e[c][1]-i[1])-Math.hypot(e[f][0]-i[0],e[f][1]-i[1]));for(let c of l){let[f,u]=e[c],d=a[0],h=1/0;for(let _ of a){let T=Math.hypot(_[0]-f,_[1]-u);T<h&&([d,h]=[_,T])}if(h<=o.reach)continue;let[m,S,g]=d,p=Math.max(o.width[2],g*o.width[1]),x=(h-o.reach)/h,E=m+(f-m)*x,v=S+(u-S)*x,M=(r()-.5)*2*o.bend*h,w=(m+E)/2+-(v-S)/h*M,A=(S+v)/2+(E-m)/h*M;s.push([m,S,w,A,E,v,g]),a.push([(m+2*w+E)/4,(S+2*A+v)/4,(g+p)/2],[E,v,p])}return s}var Fc=(e,n=1)=>`rgb(${e*.42*n|0},${e*.7*n|0},${e*.3*n|0})`,x0=e=>`rgb(${e*.6|0},${Math.min(255,e*.95)|0},${e*.42|0})`,Ea=(e,n=0)=>`rgb(${e*(.38-n*.08)|0},${e*.7|0},${e*(.3+n*.22)|0})`;function No(e,n,t,o){e.save(),e.globalCompositeOperation="destination-over",e.lineCap="round";for(let[r,i,a,s,l,c,f]of v0(t,n,o)){let u=.9+(l*7+c*13)%10/50;e.strokeStyle=`rgb(${74*u|0},${64*u|0},${50*u|0})`,e.lineWidth=f,e.beginPath(),e.moveTo(r,i),e.quadraticCurveTo(a,s,l,c),e.stroke()}e.restore()}var KM={leaves:26,len:[34,50],wide:.44,spines:4,spine:.3,berries:4,berry:4.4},YM={leaves:46,len:[17,27],lobes:3},qM={sprays:7,leaves:7,len:[24,34],wide:.3},ZM={twigs:9,needles:30,len:[7,11]},jM={tufts:11,needles:22,len:[26,40]},QM={sprays:6,rosettes:9,needles:9,len:[7,10],cones:3};function ii(e,n,t,o,r,i){let a=[];for(let s=0;s<e;s++){let l=t()*Math.PI*2,c=n*o*Math.sqrt(t());a.push([n/2+Math.cos(l)*c,n/2+Math.sin(l)*c,t()*Math.PI*2,r+t()*(i-r)])}return a.sort((s,l)=>s[3]-l[3])}function JM(e,n,t,{dilate:o}){let r=KM,i=(s,l,c,f,u)=>{let d=f*r.wide;e.save(),e.translate(s,l),e.rotate(c);let h=S=>{let g=[];for(let p=0;p<=r.spines;p++){let x=(p+.5)/(r.spines+.5),E=Math.sin(Math.min(1,x*.98)*Math.PI)*.9+.1;g.push([f*(x-.5/(r.spines+.5))*.94,S*d*E*(1-r.spine)]),g.push([f*x*.94,S*d*E*(1+r.spine)])}return g},m=()=>{e.beginPath(),e.moveTo(0,0);for(let[S,g]of h(1))e.lineTo(S,g);e.lineTo(f,0);for(let[S,g]of h(-1).reverse())e.lineTo(S,g);e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(f*.05,f*.06),m(),e.fillStyle="rgba(10,22,10,0.3)",e.fill(),e.restore(),m(),e.fillStyle=Fc(u,.9),e.fill(),e.save(),e.globalCompositeOperation="source-atop",e.fillStyle=`rgba(${Math.min(255,u*1.25)|0},${Math.min(255,u*1.5)|0},${Math.min(255,u*1.05)|0},0.4)`,e.beginPath(),e.ellipse(f*.5,-d*.3,f*.3,d*.16,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(${u*.9|0},${Math.min(255,u*1.15)|0},${u*.5|0},0.9)`,e.lineWidth=Math.max(.6,f*.028),e.beginPath(),e.moveTo(f*.04,0),e.lineTo(f*.95,0),e.stroke(),e.restore(),e.restore()},a=ii(r.leaves,n,t,.36,92,168);for(let[s,l,c,f]of a)i(s,l,c,r.len[0]+t()*(r.len[1]-r.len[0]),f);for(let s=0;s<r.berries;s++){let l=t()*Math.PI*2,c=n*.3*Math.sqrt(t()),f=n/2+Math.cos(l)*c,u=n/2+Math.sin(l)*c,d=3+Math.floor(t()*3);for(let h=0;h<d;h++){let m=f+(t()-.5)*r.berry*2.4,S=u+(t()-.5)*r.berry*2.4,g=r.berry*(.8+t()*.35);e.fillStyle="rgb(150,14,18)",e.beginPath(),e.arc(m+g*.12,S+g*.14,g,0,Math.PI*2),e.fill(),e.fillStyle="rgb(255,52,40)",e.beginPath(),e.arc(m,S,g*.88,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,225,215,0.85)",e.beginPath(),e.arc(m-g*.3,S-g*.32,g*.26,0,Math.PI*2),e.fill()}}No(e,n,a,53),o(e,2)}function e1(e,n,t,{dilate:o}){let r=YM,i=(s,l,c,f,u)=>{e.save(),e.translate(s,l),e.rotate(c);let d=r.lobes+Math.floor(t()*2),h=()=>{e.beginPath(),e.moveTo(0,0);let m=44;for(let S=0;S<=m;S++){let g=-1+2*S/m,p=g*1.95,x=Math.pow(Math.abs(Math.cos(g*d*Math.PI*.5)),.55),E=f*(.34+.66*x)*(.62+.38*Math.cos(p*.5));e.lineTo(f*.18+Math.cos(p)*E*.82,Math.sin(p)*E*.82)}e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(f*.06,f*.07),h(),e.fillStyle="rgba(18,30,12,0.24)",e.fill(),e.restore(),h(),e.fillStyle=Fc(u),e.fill(),e.save(),e.translate(f*.3,0),e.scale(.55,.5),e.translate(-f*.18,0),h(),e.fillStyle=x0(u),e.fill(),e.restore(),e.strokeStyle=`rgba(${u*.75|0},${Math.min(255,u)|0},${u*.35|0},0.8)`,e.lineWidth=Math.max(.5,f*.035),e.beginPath(),e.moveTo(-f*.12,0),e.lineTo(f*.78,0),e.stroke(),e.restore()},a=ii(r.leaves,n,t,.39,100,178);for(let[s,l,c,f]of a)i(s,l,c,r.len[0]+t()*(r.len[1]-r.len[0]),f);No(e,n,a,59),o(e,1)}function t1(e,n,t,{dilate:o}){let r=qM,i=(s,l,c,f,u)=>{let d=f*r.wide;e.save(),e.translate(s,l),e.rotate(c);let h=()=>{e.beginPath(),e.moveTo(0,0);let m=16;for(let S=1;S<=m;S++)e.lineTo(S/m*f,d*Math.pow(Math.sin(S/m*Math.PI),.8)*(1-.25*(S/m)));for(let S=m;S>=0;S--)e.lineTo(S/m*f,-d*Math.pow(Math.sin(S/m*Math.PI),.8)*(1-.25*(S/m)));e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(f*.05,f*.06),h(),e.fillStyle="rgba(18,30,12,0.22)",e.fill(),e.restore(),h(),e.fillStyle=Fc(u),e.fill(),e.save(),e.translate(f*.15,0),e.scale(.7,.55),h(),e.fillStyle=x0(u),e.fill(),e.restore(),e.save(),e.globalCompositeOperation="source-atop",e.strokeStyle=`rgba(${u*.34|0},${u*.56|0},${u*.24|0},0.5)`,e.lineWidth=Math.max(.35,f*.014),e.beginPath();for(let m=1;m<=7;m++){let S=m/8.5;for(let g of[-1,1])e.moveTo(f*S,0),e.lineTo(f*(S+.1),g*d*.9*Math.sin((S+.1)*Math.PI))}e.stroke(),e.strokeStyle=`rgba(${u*.78|0},${Math.min(255,u*1.02)|0},${u*.36|0},0.85)`,e.lineWidth=Math.max(.5,f*.024),e.beginPath(),e.moveTo(0,0),e.lineTo(f*.95,0),e.stroke(),e.restore(),e.restore()},a=ii(r.sprays,n,t,.2,100,172);for(let[s,l,c,f]of a){let u=n*(.26+t()*.1);e.strokeStyle="rgb(92,74,52)",e.lineWidth=1.4,e.beginPath(),e.moveTo(s,l),e.lineTo(s+Math.cos(c)*u,l+Math.sin(c)*u),e.stroke();for(let d=r.leaves-1;d>=0;d--){let h=(d+.6)/r.leaves,m=d%2?1:-1,S=(r.len[0]+t()*(r.len[1]-r.len[0]))*(1-.3*h);i(s+Math.cos(c)*u*h,l+Math.sin(c)*u*h,c+m*(.75+t()*.2)*(d===r.leaves-1?.15:1),S,f*(.92+t()*.16))}}o(e,2)}function n1(e,n,t,{dilate:o}){let r=ZM,i=[];for(let a=0;a<r.twigs;a++)i.push([n*(.16+.68*((a+t()*.6)/r.twigs)),n*(.14+t()*.2),Math.PI/2+(t()-.5)*.5,n*(.42+t()*.22),78+t()*62]);i.sort((a,s)=>a[4]-s[4]);for(let[a,s,l,c,f]of i){e.strokeStyle="rgb(84,62,40)",e.lineWidth=1.6,e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.cos(l)*c,s+Math.sin(l)*c),e.stroke();for(let u=0;u<=r.needles;u++){let d=u/r.needles,h=a+Math.cos(l)*c*d,m=s+Math.sin(l)*c*d,S=(r.len[0]+t()*(r.len[1]-r.len[0]))*(1-.35*d);for(let g of[-1,1]){let p=l+g*(1+t()*.45),x=f+(t()-.5)*34;e.strokeStyle=Ea(x,.5),e.lineWidth=2.2,e.beginPath(),e.moveTo(h,m),e.lineTo(h+Math.cos(p)*S,m+Math.sin(p)*S),e.stroke()}}e.strokeStyle=Ea(f+70,.2),e.lineWidth=3,e.beginPath(),e.moveTo(a+Math.cos(l)*c*.94,s+Math.sin(l)*c*.94),e.lineTo(a+Math.cos(l)*c*1.04,s+Math.sin(l)*c*1.04),e.stroke()}o(e,1)}function o1(e,n,t,{dilate:o}){let r=jM;for(let[i,a,s,l]of ii(r.tufts,n,t,.33,86,150)){e.strokeStyle="rgb(120,84,52)",e.lineWidth=1.8,e.beginPath(),e.moveTo(i,a),e.lineTo(i-Math.cos(s)*16,a-Math.sin(s)*16),e.stroke();for(let c=0;c<r.needles;c++){let f=s+(t()-.5)*3.6,u=r.len[0]+t()*(r.len[1]-r.len[0]),d=l+(t()-.5)*40;e.strokeStyle=Ea(d,1),e.lineWidth=1.9,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+Math.cos(f)*u*.5+(t()-.5)*4,a+Math.sin(f)*u*.5+(t()-.5)*4,i+Math.cos(f)*u,a+Math.sin(f)*u),e.stroke()}}o(e,1)}function r1(e,n,t,{dilate:o}){let r=QM,i=[];for(let[a,s,l,c]of ii(r.sprays,n,t,.12,84,140)){let f=n*(.3+t()*.1);e.strokeStyle="rgb(96,72,50)",e.lineWidth=2,e.beginPath(),e.moveTo(a,s),e.lineTo(a+Math.cos(l)*f,s+Math.sin(l)*f),e.stroke();for(let u=0;u<r.rosettes;u++){let d=(u+.7)/r.rosettes,h=u%2?1:-1,m=(6+t()*9)*(1-.4*d),S=a+Math.cos(l)*f*d+Math.cos(l+h*1.25)*m,g=s+Math.sin(l)*f*d+Math.sin(l+h*1.25)*m;e.strokeStyle="rgb(96,72,50)",e.lineWidth=1.1,e.beginPath(),e.moveTo(a+Math.cos(l)*f*d,s+Math.sin(l)*f*d),e.lineTo(S,g),e.stroke();let p=c+(t()-.5)*36;for(let x=0;x<r.needles;x++){let E=x/r.needles*Math.PI*2+t()*.5,v=r.len[0]+t()*(r.len[1]-r.len[0]);e.strokeStyle=Ea(p+(t()-.5)*24,.85),e.lineWidth=1.8,e.beginPath(),e.moveTo(S,g),e.lineTo(S+Math.cos(E)*v,g+Math.sin(E)*v),e.stroke()}i.length<r.cones&&t()<.1&&i.push([S,g])}}for(let[a,s]of i){e.fillStyle="rgb(150,160,120)",e.beginPath(),e.ellipse(a,s-9,6.5,10,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(96,104,72,0.9)",e.lineWidth=.9;for(let l=-2;l<=2;l++)e.beginPath(),e.moveTo(a-6,s-9+l*3.4),e.lineTo(a+6,s-9+l*3.4),e.stroke()}o(e,1)}var Fo={holly:{paint:JM,seed:53,needles:!1},hawthorn:{paint:e1,seed:59,needles:!1},beech:{paint:t1,seed:61,needles:!1},spruce:{paint:n1,seed:71,needles:!0},scots:{paint:o1,seed:73,needles:!0},cedar:{paint:r1,seed:79,needles:!0}};var ai={samples:64,cover:.85,seen:.12,planes:3,size:2.1,tiles:2,tile:3,shade:.55,buried:.8},Oc=new Map;function i1(e){if(!Oc.has(e)){let n=[];for(let t=0;t<e;t++){let o=1-2*(t+.5)/e,r=Math.sqrt(1-o*o),i=t*2.399963229728653;n.push([Math.cos(i)*r,o,Math.sin(i)*r])}Oc.set(e,n)}return Oc.get(e)}function a1(e,n,t,o){let r=t[3]*o,i=e[0]-t[0],a=e[1]-t[1],s=e[2]-t[2],l=i*n[0]+a*n[1]+s*n[2],c=i*i+a*a+s*s-r*r;return c<=0?!0:l<0&&l*l-c>0}function s1(e,n=ai){let t=i1(n.samples);return e.map((o,r)=>{let i=0;for(let a of t){let s=[o[0]+a[0]*o[3],o[1]+a[1]*o[3],o[2]+a[2]*o[3]],l=!1;for(let c=0;c<e.length&&!l;c++)c!==r&&a1(s,a,e[c],n.cover)&&(l=!0);l||i++}return i/t.length})}function S0(e,n=ai){let t=s1(e,n),o=[],r=[];return t.forEach((i,a)=>(i>=n.seen?o:r).push(a)),{seen:o,heart:r,shares:t}}function E0(e,n,t,o,r,i=ai){for(let a=0;a<e.length;a++){if(a===n)continue;let s=e[a],l=s[3]*i.buried,c=t-s[0],f=o-s[1],u=r-s[2];if(c*c+f*f+u*u<l*l)return!0}return!1}var si=Object.freeze({cut:.45,most:8,fuller:1,from:64,massAt:8});function l1(e,n,t,o,r,i,a=si.cut){let s=a*255,l=0;for(let c=o;c<o+i;c++){let f=(c*n+t)*4+3;for(let u=0;u<r;u++,f+=4)e[f]>=s&&l++}return l/(r*i)}function c1(e,n,t=si){if(t.fuller===1||e<=0)return e;let o=Math.min(1,Math.max(0,Math.log2(t.from/n)/Math.log2(t.from/t.massAt)));return Math.pow(e,1+(t.fuller-1)*o)}function f1(e,n,t,o){let r=o.cut*255;if(t<=0)return 1;let i=Math.max(1,Math.round(t*n)),a=0,s=255;for(;s>0&&(a+=e[s],!(a>=i));s--);return s<=0?o.most:Math.min(o.most,Math.max(1,r/s))}function M0(e,n,t,o=1,r=1,i=si){let a=[{data:e,width:n,height:t}],s=[],[l,c]=[n/o,t/r];for(let S=0;S<r;S++)for(let g=0;g<o;g++)s.push(l1(e,n,g*l,S*c,l,c,i.cut));let f=e,[u,d]=[n,t],h=1,m=new Uint32Array(256);for(;u>1||d>1;){let[S,g]=[Math.max(1,u>>1),Math.max(1,d>>1)],[p,x]=[u>1?1:0,d>1?1:0],E=new Uint8Array(S*g*4);for(let A=0;A<g;A++){let _=(A<<x)*u*4,T=((A<<x)+x)*u*4;for(let y=0;y<S;y++){let C=(y<<p)*4,D=C+p*4,I=(A*S+y)*4;for(let L=0;L<4;L++)E[I+L]=f[_+C+L]+f[_+D+L]+f[T+C+L]+f[T+D+L]+2>>2}}let v=new Uint8Array(E),[M,w]=[S/o,g/r];if(M>=1&&w>=1){let A=0;for(let _=0;_<r;_++)for(let T=0;T<o;T++){m.fill(0);for(let C=_*w;C<(_+1)*w;C++)for(let D=T*M;D<(T+1)*M;D++)m[E[(C*S+D)*4+3]]++;let y=f1(m,M*w,c1(s[_*o+T],M,i),i);if(A+=y,y>1)for(let C=_*w;C<(_+1)*w;C++)for(let D=T*M;D<(T+1)*M;D++)v[(C*S+D)*4+3]=Math.min(255,Math.round(E[(C*S+D)*4+3]*y))}h=A/(o*r)}else if(h>1)for(let A=3;A<v.length;A+=4)v[A]=Math.min(255,Math.round(E[A]*h));a.push({data:v,width:S,height:g}),f=E,[u,d]=[S,g]}return a}var Ze=e=>Number(e).toFixed(3),ui=Wl.bark,Mn=Wl.leaves;function Ie(e){return()=>{e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Y0(e,n,t){let o=e.attributes.position,r=q0(),i=new Map;for(let a=0;a<o.count;a++){let s=r(o.getX(a),o.getY(a),o.getZ(a));i.has(s)||i.set(s,[(t()-.5)*n,(t()-.5)*n,(t()-.5)*n]);let[l,c,f]=i.get(s);o.setXYZ(a,o.getX(a)+l,o.getY(a)+c,o.getZ(a)+f)}return e.computeVertexNormals(),e}function u1(e,n){let t=e.attributes.position,o=q0(),r=new Set;for(let i=0;i<t.count;i++){let a=o(t.getX(i),t.getY(i),t.getZ(i));r.has(a)||(r.add(a),n(),n(),n())}}function q0(){let e=new Map;return(n,t,o)=>{let r=e.get(n);r||e.set(n,r=new Map);let i=r.get(t);i||r.set(t,i=new Map);let a=i.get(o);return a===void 0&&i.set(o,a=`${n.toFixed(3)},${t.toFixed(3)},${o.toFixed(3)}`),a}}function d1(e,n,t,o=12,r=!1){let i=(r?[[.12,-n*.28],[e,-n*.46],[e*.45,n*.06],[.001,n*.5]]:[[.12,-n*.28],[e*.45,-n*.4],[e*.88,-n*.5],[e,-n*.46],[e*.62,-n*.1],[e*.3,n*.22],[.001,n*.5]]).map(([c,f])=>new tt(c,f)),a=new dl(i,o).toNonIndexed(),s=Array.from({length:o+1},()=>.8+t()*.35);s[o]=s[0];let l=a.attributes.position;for(let c=0;c<l.count;c++){let f=l.getX(c),u=l.getZ(c),h=(Math.atan2(f,u)+Math.PI*2)%(Math.PI*2)/(Math.PI*2)*o,m=Math.floor(h),S=h-m,g=s[m]*(1-S)+s[(m+1)%o]*S,p=Math.min(1,Math.hypot(f,u)/e),x=1+(g-1)*p;l.setXYZ(c,f*x,l.getY(c)-(g-1)*p*n*.25,u*x)}return a.computeVertexNormals(),a}function Vc(e,n,t=12,o=!1){let r=Xe(e.map(([l,c,f,u,d])=>{let h=d1(l,c,n,t,o);h.scale(.88+n()*.24,1,.88+n()*.24),h.rotateY(n()*Math.PI),h.translate(u,f,d),Y0(h,.25,n),h.deleteAttribute("normal"),h.deleteAttribute("uv");let m=yc(h,.001);return m.computeVertexNormals(),m.toNonIndexed()})),i=mn(r,e.length*3,n,{low:1,high:10}),a=i.attributes.normal,s=i.attributes.color;for(let l=0;l<s.count;l++){let c=1-h1*Math.max(0,-a.getY(l));s.setXYZ(l,s.getX(l)*c,s.getY(l)*c,s.getZ(l)*c)}return i}var h1=.45,Z0=.75;function Da(e,n,t=!0,o=2,r=null,i=o){let a=Xe(e.map(([s,l,c,f,u])=>{let d=new Wi(f,o),h=[.85+n()*.3,.8+n()*.3,.85+n()*.3];d.scale(...h);let m=i!==o?(u1(new Wi(f,i),n),Ie(Math.round((s*31+l*17+c*13+f*7)*1e3)>>>0)):n,S=d.attributes.position;for(let p=0;p<S.count;p++)S.getY(p)<0&&S.setY(p,S.getY(p)*Z0);if(r&&d.scale(r.across,r.up,r.across),u){let p=d.attributes.position;for(let x=0;x<p.count;x++)p.setXYZ(x,...mr(u,p.getX(x),p.getY(x),p.getZ(x)))}if(d.translate(s,l,c),Y0(d,.35,m),!t)return d;d.deleteAttribute("normal"),d.deleteAttribute("uv");let g=yc(d,.001);return g.computeVertexNormals(),g.toNonIndexed()}));return m1(mn(a,e.length,n,{low:3,high:8}),e)}var p1=.8;function m1(e,n,t=p1){let o=e.attributes.normal;if(!o||n.length<2||t<=0)return e;let r=e.attributes.position,[i,a,s,l]=[0,0,0,0];for(let[u,d,h,m]of n){let S=m*m*m;i+=u*S,a+=d*S,s+=h*S,l+=S}let c=new j,f=new j;for(let u=0;u<r.count;u++)c.set(r.getX(u)-i/l,r.getY(u)-a/l,r.getZ(u)-s/l).normalize(),f.set(o.getX(u),o.getY(u),o.getZ(u)).lerp(c,t).normalize(),o.setXYZ(u,f.x,f.y,f.z);return e}function j0(e,n){return Q0(sf(e,n),e.width,e.height)}function sf(e,n){let{width:t,height:o}=e,r=e.getContext("2d").getImageData(0,0,t,o).data,[i,a,s]=_1(r,n),l=new Uint8Array(t*o*4);for(let c=0;c<o;c++){let f=(o-1-c)*t*4,u=c*t*4;for(let d=0;d<t*4;d+=4){let h=r[f+d+3],m=h>=g1;l[u+d]=m?r[f+d]:i,l[u+d+1]=m?r[f+d+1]:a,l[u+d+2]=m?r[f+d+2]:s,l[u+d+3]=h}}return l}function Q0(e,n,t,o=null){let r=new eo(e,n,t,rn);return r.colorSpace=er,r.magFilter=bt,r.minFilter=Qt,r.generateMipmaps=!o,o&&(r.userData.cells=o,r.mipmaps=J0(e,n,t,o)),r.anisotropy=4,r.needsUpdate=!0,r}var J0=(e,n,t,[o,r])=>M0(e,n,t,o,r,{...si,cut:Za}),g1=8;function _1(e,n){let t=0,o=0,r=0,i=0;for(let a=0;a<e.length;a+=4)e[a+3]<200||(t+=e[a],o+=e[a+1],r+=e[a+2],i++);return i?[Math.round(t/i),Math.round(o/i),Math.round(r/i)]:n}function em(e,n="cards",t=[1,1]){let o=new Ln({side:jt,alphaTest:.45,...e}),r=`#define LEAF_GRID vec2(${(14*t[0]).toFixed(1)}, ${(14*t[1]).toFixed(1)})`;o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize( vNormal );`),Pe&&(a.fragmentShader=S1(a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        ${tm}`),x1),Nt||(a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
${E1}`).replace("#include <common>",`#include <common>
${r}`))),t[0]>1&&Rc(a,t[0],t[1]),Hc&&n==="cards"&&(a.fragmentShader=a.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
${Hc}`))};let i=t[0]>1?"-tiles4":"";return o.customProgramCacheKey=()=>(Pe?`foliage-v7-close-${t[0]}x${t[1]}${Nt?"-p":""}`:"foliage-v1")+i+(Hc&&n==="cards"?"-edge1":""),ao(o,n),un(o,"foliage",{kind:n,high:Pe,grid:t})}lp(st);var w0=[.06,.3],b0=[90,130],Hc=st?`{
          vec3 fFace = cross( dFdx( vViewPosition ), dFdy( vViewPosition ) );
          float fFacing = abs( dot( fFace, normalize( vViewPosition ) ) ) / max( length( fFace ), 1e-12 );
          float fEdge = 1.0 - smoothstep( ${Ze(b0[0])}, ${Ze(b0[1])}, length( vViewPosition ) );
          diffuseColor.a *= mix( 1.0, smoothstep( ${Ze(w0[0])}, ${Ze(w0[1])}, fFacing ), fEdge );
        }`:"",v1=.07,tm=Nt?"float fNear = 0.0;":`float fNear = 1.0 - smoothstep(${Ze(Mn.full)}, ${Ze(Mn.fade)}, length(vViewPosition));`,x1=`
		{
			float fBack = max( dot( -geometryViewDir, directLight.direction ), 0.0 );
			float fLobe = fBack * fBack;
			fLobe *= fLobe;
			reflectedLight.directDiffuse += diffuseColor.rgb * vec3( 1.0, 1.0, 0.8 ) * directLight.color * ( ( ${Ze(v1)} + ${Ze(Mn.through)} * fNear ) * fLobe );
			if ( fNear > 0.0 ) {
				// The sun on the leaf's back comes through it; and a waxy glint.
				float fThrough = max( -dot( normal, directLight.direction ), 0.0 );
				float fGlint = pow( max( dot( reflect( -directLight.direction, normal ), geometryViewDir ), 0.0 ), 36.0 );
				reflectedLight.directDiffuse += directLight.color * fNear * ( diffuseColor.rgb * vec3( 1.0, 1.0, 0.75 ) * ${Ze(Mn.behind)} * fThrough + mix( diffuseColor.rgb, vec3( 1.0 ), 0.4 ) * ${Ze(Mn.glint)} * fGlint );
			}
		}`,T0=!1;function S1(e,n){let t=De.lights_fragment_begin,o="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );",r=t.indexOf("DirectionalLight directionalLight;"),i=r<0?-1:t.indexOf(o,r);if(i<0)return T0||console.warn("Light through the leaves: three.js's lighting isn't as expected; none."),T0=!0,e;let a=i+o.length;return e.replace("#include <lights_fragment_begin>",`${t.slice(0,a)}
${n}${t.slice(a)}`)}var E1=`#ifdef USE_MAP
        {
          ${tm}
          // (Gone where a leaf's patch is smaller than a few pixels, where
          // it was only sparkle that changed every frame.)
          float fSmall = 1.0 - smoothstep(0.25, 0.5, length(fwidth(vMapUv * LEAF_GRID)));
          if (fNear * fSmall > 0.0) {
            vec2 fCell = floor(vMapUv * LEAF_GRID);
            float fH = fract(sin(dot(fCell, vec2(12.9898, 78.233))) * 43758.5453);
            diffuseColor.rgb *= mix(vec3(1.0), vec3(1.0 - ${Ze(Mn.shade/2)} + ${Ze(Mn.shade)} * fH, 1.0 - ${Ze(Mn.shade/2.5)} + ${Ze(Mn.shade*.8)} * fH, 1.0 - ${Ze(Mn.shade/2)} + ${Ze(Mn.shade*.6)} * (1.0 - fH)), fNear * fSmall);
          }
        }
        #endif`,wn=(st?4:2)/(Nt?2:1);function ci(e,n,t,o,r,i,a,s){e.save(),e.translate(n,t),e.rotate(o);let l=22,c=()=>{e.beginPath(),e.moveTo(0,0);for(let f=1;f<=l;f++){let u=f/l,d=Math.sin(u*Math.PI),h=a?.7+.3*Math.max(0,Math.sin(u*a*Math.PI)):1;e.lineTo(u*r,i*d*h)}for(let f=l;f>=0;f--){let u=f/l,d=Math.sin(Math.max(u,.001)*Math.PI),h=a?.7+.3*Math.max(0,Math.sin(u*a*Math.PI)):1;e.lineTo(u*r,-i*d*h)}e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(r*.05,r*.06),c(),e.fillStyle=`rgba(18,30,12,${Wc.shade})`,e.fill(),e.restore(),c(),e.fillStyle=`rgb(${s*.42|0},${s*.7|0},${s*.3|0})`,e.fill(),e.fillStyle=`rgb(${s*.6|0},${s*.95|0},${s*.42|0})`,e.save(),e.translate(r*.14,0),e.scale(.66,.5),e.fill(),e.restore(),e.strokeStyle=`rgba(${Math.min(255,s*.75)|0},${Math.min(255,s)|0},${s*.35|0},0.8)`,e.lineWidth=Math.max(.45,r*.02),e.beginPath(),e.moveTo(r*.08,0),e.lineTo(r*.88,0),e.stroke(),e.globalCompositeOperation="source-atop",e.lineWidth=Math.max(.3,r*.011),e.beginPath();for(let f of Wc.veins){let u=i*Math.sin(f*Math.PI)*.62;for(let d of[-1,1])e.moveTo(r*f,0),e.lineTo(r*(f+.11),d*u)}e.stroke(),e.restore()}var Wc={shade:.22,veins:[.28,.46,.64]};function A0(e,n){let t=nm,o=(i,a,s)=>{let c=u=>a*(u<t.widest?Math.pow(u/t.widest,1.35):Math.pow(Math.max(0,(1-u)/(1-t.widest)),.55)),f=()=>{e.beginPath(),e.moveTo(0,0);for(let u=1;u<=18;u++)e.lineTo(u/18*i,c(u/18));for(let u=18;u>=0;u--)e.lineTo(u/18*i,-c(u/18));e.closePath()};e.save(),e.globalCompositeOperation="source-atop",e.translate(i*.04,i*.05),f(),e.fillStyle=`rgba(18,30,12,${Wc.shade})`,e.fill(),e.restore(),f(),e.fillStyle=`rgb(${s*.42|0},${s*.7|0},${s*.3|0})`,e.fill(),e.save(),e.translate(i*.16,0),e.scale(.72,.52),f(),e.fillStyle=`rgb(${s*.6|0},${s*.95|0},${s*.42|0})`,e.fill(),e.restore(),e.save(),e.globalCompositeOperation="source-atop",e.strokeStyle=`rgba(${Math.min(255,s*.78)|0},${Math.min(255,s*1.02)|0},${s*.36|0},0.85)`,e.lineWidth=Math.max(.5,i*.022),e.beginPath(),e.moveTo(0,0),e.lineTo(i*.94,0),e.stroke(),e.strokeStyle=`rgba(${s*.3|0},${s*.5|0},${s*.2|0},0.45)`,e.lineWidth=Math.max(.35,i*.011),e.beginPath();for(let u=0;u<t.ribs;u++){let d=.2+u/t.ribs*.68;for(let h of[-1,1])e.moveTo(i*d,0),e.lineTo(i*(d+.09),h*c(d+.09)*.86)}e.stroke(),e.restore()};return(i,a,s,l,c)=>{e.save(),e.translate(i,a),e.rotate(s),e.strokeStyle=`rgb(${c*.5|0},${c*.62|0},${c*.28|0})`,e.lineWidth=1.3,e.beginPath(),e.moveTo(0,0),e.lineTo(-l*.5,0),e.stroke();let f=t.leaflets[0]+Math.floor(n()*(t.leaflets[1]-t.leaflets[0]+1)),u=Array.from({length:f},(d,h)=>h).sort((d,h)=>Math.abs(h-(f-1)/2)-Math.abs(d-(f-1)/2));for(let d of u){let h=f>1?d/(f-1)*2-1:0,m=l*(1-t.shorter*h*h)*(.94+n()*.12);e.save(),e.rotate(h*t.fan+(n()-.5)*.08),o(m,m*t.wide,c*(1-.14*Math.abs(h))*(.95+n()*.1)),e.restore()}e.restore()}}var nm={hands:16,reach:[44,62],leaflets:[5,7],fan:1.75,shorter:.42,wide:.19,widest:.66,ribs:7,spread:.33},M1={rings:[[6,.1,.4,100,.2],[4,.04,.27,138,.9]]};function li(e,n,t,{count:o,len:r,wid:i,lobes:a=0,v0:s,v1:l,spread:c=.34,twigs:f=0}){let u=[];for(let d=0;d<o;d++){let h=t()*Math.PI*2,m=n*c*Math.sqrt(t()),S=r[0]+t()*(r[1]-r[0]);u.push([n/2+Math.cos(h)*m,n/2+Math.sin(h)*m,t()*Math.PI*2,S,S*i,a,s+t()*(l-s)])}u.sort((d,h)=>d[6]-h[6]);for(let d of u)ci(e,...d);f&&No(e,n,u,f)}var om=new Map;function rm(e,n){return om.set(e,n),e.onUpdate=()=>{e.image.data=null;for(let t of e.mipmaps)t.data=null},e}function NP(){for(let[e,n]of om)e.image.data=n(),e.userData.cells&&(e.mipmaps=J0(e.image.data,e.image.width,e.image.height,e.userData.cells)),e.needsUpdate=!0}var Ma=null;function im(e){if(Ma??={},Ma[e])return Ma[e];let n=rm(j0(Xc(e),Ia(e)),()=>sf(Xc(e),Ia(e)));return e==="willow"&&(n.wrapS=vn,n.wrapT=vn),Ma[e]=n,n}var Ia=e=>e==="pine"||Fo[e]?.needles?[60,95,45]:e==="willow"?[110,130,60]:[80,115,50],Ke={cols:4,rows:4,kinds:["pine","leaf","birch","willowleaf","poplar","bush","oak","plane","chestnut","chestnutwhorl",...Object.keys(Fo)]},wa=null;function lf(){if(wa)return wa;let{data:e,w:n,h:t}=R0();return wa=rm(Q0(e,n,t,[Ke.cols,Ke.rows]),()=>R0().data),wa}function R0(){let e=256*wn,n=e*Ke.cols,t=e*Ke.rows,o=new Uint8Array(n*t*4),[r,i,a]=Ia("leaf");for(let s=0;s<n*t*4;s+=4)o[s]=r,o[s+1]=i,o[s+2]=a;return Ke.kinds.forEach((s,l)=>{let c=sf(Xc(s),Ia(s)),f=l%Ke.cols*e,u=Math.floor(l/Ke.cols)*e;for(let d=0;d<e;d++)o.set(c.subarray(d*e*4,(d+1)*e*4),((u+d)*n+f)*4);am[s]=w1(c,e)}),{data:o,w:n,h:t}}var ba=.025,am={};function w1(e,n){let t=Math.ceil(Za*255),[o,r,i,a]=[n,n,-1,-1];for(let s=0;s<n;s++)for(let l=0;l<n;l++)e[(s*n+l)*4+3]<t||(o=Math.min(o,l),i=Math.max(i,l),r=Math.min(r,s),a=Math.max(a,s));return i<0?null:[Math.max(0,o/n-ba),Math.max(0,r/n-ba),Math.min(1,(i+1)/n+ba),Math.min(1,(a+1)/n+ba)]}var sm=[[0,1],[1,1],[0,0],[1,0]];function b1(e,n,t=null){if(!e||!n)return e;df(e);let o=e.attributes.uv,r=Object.values(e.attributes),i=Math.min(n[0],n[1],1-n[2],1-n[3]);for(let a=0;a+3<o.count;a+=4){if(!sm.every(([c,f],u)=>o.getX(a+u)===c&&o.getY(a+u)===f))continue;let[s,l]=t?.get(a)??[0,0];T1(r,a,s>0?[i/s,i/l,1-i/s,1-i/l]:n)}for(let a of r)a.needsUpdate=!0;return e.boundingBox=null,e.boundingSphere=null,e}function T1(e,n,t){let[o,r,i,a]=t,s=[[o,a],[i,a],[o,r],[i,r]];for(let l of e)for(let c=0;c<l.itemSize;c++){let[f,u,d,h]=[0,1,2,3].map(m=>l.getComponent(n+m,c));s.forEach(([m,S],g)=>{let p=f+(u-f)*m,x=d+(h-d)*m;l.setComponent(n+g,c,x+(p-x)*S)})}}function A1(e,n){let t=e.attributes.uv,o=e.attributes.position,r=ma(n),i=new Uint8Array(t.count*Do),a=new Map,s=(l,c)=>Math.hypot(o.getX(l)-o.getX(c),o.getY(l)-o.getY(c),o.getZ(l)-o.getZ(c));for(let l=0;l+3<t.count;l+=4){if(!sm.every(([h,m],S)=>t.getX(l+S)===h&&t.getY(l+S)===m))continue;let c=[0,1,2].map(h=>[0,1,2,3].reduce((m,S)=>m+o.getComponent(l+S,h),0)/4),[f,u]=Wp(s(l,l+1),s(l,l+2),r);a.set(l,[f,u]);let d=Ac(f,u,Tc(c[0],c[1],c[2]));for(let h=0;h<4;h++)i.set(d,(l+h)*Do)}return e.setAttribute("leafTile",new Oe(i,Do,!0)),a}function R1(e,n){let t=e.attributes.position,o=e.attributes.leafTile,r=ma(n);for(let i=0;i+Wn<t.count;i+=Wn+1){let a=0;for(let c=1;c<=Wn;c++)a+=Math.hypot(t.getX(i+c)-t.getX(i),t.getY(i+c)-t.getY(i),t.getZ(i+c)-t.getZ(i))/Wn;let s=$p(a,r),l=Ac(s,s,Tc(t.getX(i),t.getY(i),t.getZ(i)),!0);for(let c=0;c<=Wn;c++)o.set(l,(i+c)*Do)}return o.needsUpdate=!0,e}var vr=null;function y1(){return vr||(vr=new Xi,vr.onBeforeCompile=e=>Rc(e,Ke.cols,Ke.rows,!1),vr.customProgramCacheKey=()=>"leaf-depth-tiles4",vr)}function Ua(e){let n=e?.attributes?.position?.count??0;return e&&e.attributes.leafTile?.count!==n&&e.setAttribute("leafTile",new Oe(new Uint8Array(n*Do),Do,!0)),e}var zt=(e,n)=>e==="leaf"&&vm.has(n)?"plane":nn[e].texture,Ar=e=>Ke.kinds.includes(e)?"leaves":e,$c=e=>Ke.kinds.includes(e)?lf():im(e);function Go(e,n){if(!e)return e;let t=Math.max(0,Ke.kinds.indexOf(n)),o=e.attributes.position.count,r=new Float32Array(o*2);for(let i=0;i<o;i++)r[i*2]=t%Ke.cols/Ke.cols,r[i*2+1]=Math.floor(t/Ke.cols)/Ke.rows;return e.setAttribute("fCell",new Oe(r,2)),e}function hi(e,n,t=256*wn){let o=Ke.kinds.indexOf(n);if(!e||o<0||e.userData.atlas)return e;lf(),b1(e,am[n],A1(e,n));let r=e.attributes.uv,i=.5/t,a=o%Ke.cols,s=Math.floor(o/Ke.cols);for(let l=0;l<r.count;l++)r.setXY(l,(a+i+r.getX(l)*(1-2*i))/Ke.cols,(s+i+r.getY(l)*(1-2*i))/Ke.rows);return r.needsUpdate=!0,e.userData.atlas=n,e}function Xc(e){let t=document.createElement("canvas");t.width=t.height=256*wn;let o=t.getContext("2d",{willReadFrequently:!0});o.scale(wn,wn);let r=Ie(e==="pine"?5:e==="willow"?13:e==="oak"?9:e==="birch"?17:e==="poplar"?23:e==="bush"?29:e==="willowleaf"?31:e==="plane"?41:e==="chestnut"?43:e==="chestnutwhorl"?47:Fo[e]?.seed??37);if(Fo[e])Fo[e].paint(o,256,r,{paintLeaf:ci,dilate:dn});else if(e==="willow"){for(let a=0;a<3;a++){let s=256*(.2+a*.3);for(let l=0;l<5;l++){let c=l/5*256,f=Math.PI/2+(r()-.5)*.15,u=256/5+20+r()*6,d=6.5,h=138+r()*55,m=s+(r()-.5)*12;ci(o,m,c,f,u,d,0,h),ci(o,m+(r()-.5)*16,c+u*.32,f+(r()-.5)*.2,u*.75,d*.8,0,h-15),c+u>254&&ci(o,m,c-256,f,u,d,0,h)}}dn(o,1)}else if(e==="pine"){for(let i=0;i<8;i++){let a=r()*Math.PI*2,s=256*(.3+r()*.4),l=256*(.3+r()*.4),c=256*(.22+r()*.1),f=s+Math.cos(a)*c,u=l+Math.sin(a)*c;o.strokeStyle="rgb(78,58,34)",o.lineWidth=2,o.beginPath(),o.moveTo(s,l),o.lineTo(f,u),o.stroke();for(let d=1;d<=18;d++){let h=d/18,m=s+(f-s)*h,S=l+(u-l)*h,g=14+r()*18,p=90+r()*60;for(let x of[-1,1]){let E=a+x*(.5+r()*.2);o.strokeStyle=`rgb(${p*.38|0},${p*.7|0},${p*.3|0})`,o.lineWidth=2.6,o.beginPath(),o.moveTo(m,S),o.lineTo(m+Math.cos(E)*g,S+Math.sin(E)*g),o.stroke()}}}dn(o,1)}else if(e==="oak"){let i=(s,l,c,f)=>{o.save(),o.translate(s,l),o.rotate(c);let u=3,d=f*.62;o.beginPath(),o.moveTo(0,0);for(let m=1;m<=28;m++){let S=m/28,g=Math.sin(S*Math.PI),p=.7+.3*Math.max(0,Math.sin(S*u*Math.PI));o.lineTo(S*f,d*g*p)}for(let m=28;m>=0;m--){let S=m/28,g=Math.sin(Math.max(S,.001)*Math.PI),p=.7+.3*Math.max(0,Math.sin(S*u*Math.PI));o.lineTo(S*f,-d*g*p)}o.closePath();let h=100+r()*70;o.fillStyle=`rgb(${h*.4|0},${h*.68|0},${h*.28|0})`,o.fill(),o.fillStyle=`rgb(${h*.58|0},${h*.94|0},${h*.4|0})`,o.save(),o.translate(f*.14,0),o.scale(.68,.52),o.fill(),o.restore(),o.strokeStyle=`rgba(${Math.min(255,h*.8)|0},${Math.min(255,h)|0},${h*.32|0},0.85)`,o.lineWidth=.9,o.beginPath(),o.moveTo(f*.08,0),o.lineTo(f*.88,0),o.stroke(),o.restore()},a=[];for(let s=0;s<22;s++){let l=r()*Math.PI*2,c=256*.34*Math.sqrt(r());a.push([256/2+Math.cos(l)*c,256/2+Math.sin(l)*c]),i(...a.at(-1),r()*Math.PI*2,34+r()*28)}No(o,256,a,9),dn(o,2)}else if(e==="birch")li(o,256,r,{count:26,len:[18,32],wid:.52,v0:165,v1:225,spread:.4,twigs:17}),dn(o,1);else if(e==="plane"){let i=(s,l,c,f,u)=>{o.save(),o.translate(s,l),o.rotate(c),o.beginPath();let d=60;for(let h=0;h<=d;h++){let m=-Math.PI*.92+h/d*Math.PI*1.84,S=Math.pow(Math.abs(Math.cos(m*2.5)),.7),g=f*(.38+.62*S)*(.75+.25*Math.cos(m*.5)),p=Math.cos(m)*g,x=Math.sin(m)*g;h?o.lineTo(p,x):o.moveTo(p,x)}o.lineTo(-f*.12,0),o.closePath(),o.fillStyle=`rgb(${u*.42|0},${u*.7|0},${u*.3|0})`,o.fill(),o.save(),o.scale(.66,.66),o.fillStyle=`rgb(${u*.6|0},${u*.95|0},${u*.42|0})`,o.fill(),o.restore(),o.strokeStyle=`rgba(${Math.min(255,u*.75)|0},${Math.min(255,u)|0},${u*.35|0},0.8)`,o.lineWidth=.8;for(let h of[0,.4,-.4,.8,-.8])o.beginPath(),o.moveTo(-f*.1,0),o.lineTo(Math.cos(h*Math.PI)*f*.85,Math.sin(h*Math.PI)*f*.85),o.stroke();o.beginPath(),o.moveTo(-f*.1,0),o.lineTo(-f*.55,0),o.stroke(),o.restore()},a=[];for(let s=0;s<18;s++){let l=r()*Math.PI*2,c=256*.34*Math.sqrt(r());a.push([256/2+Math.cos(l)*c,256/2+Math.sin(l)*c]),i(...a.at(-1),r()*Math.PI*2,17+r()*11,100+r()*70)}No(o,256,a,41),dn(o,2)}else if(e==="chestnut"){let i=nm,a=A0(o,r),s=[];for(let l=0;l<i.hands;l++){let c=r()*Math.PI*2,f=256*i.spread*Math.sqrt(r());s.push([256/2+Math.cos(c)*f,256/2+Math.sin(c)*f,r()*Math.PI*2,i.reach[0]+r()*(i.reach[1]-i.reach[0]),96+r()*78])}s.sort((l,c)=>l[4]-c[4]);for(let l of s)a(...l);No(o,256,s.map(([l,c,f,u])=>[l-Math.cos(f)*u*.5,c-Math.sin(f)*u*.5]),43),dn(o,2)}else if(e==="chestnutwhorl"){let i=M1,a=A0(o,r),s=256/2;for(let[l,c,f,u,d]of i.rings)for(let h=0;h<l;h++){let m=d+h/l*Math.PI*2+(r()-.5)*.25;a(s+Math.cos(m)*256*c,s+Math.sin(m)*256*c,m,256*f*(.94+r()*.1),u+r()*30)}dn(o,2)}else e==="poplar"?(li(o,256,r,{count:48,len:[22,40],wid:.42,v0:90,v1:155,spread:.4,twigs:23}),dn(o,1)):e==="bush"?(li(o,256,r,{count:84,len:[12,22],wid:.7,v0:110,v1:175,spread:.4}),dn(o,1)):e==="willowleaf"?(li(o,256,r,{count:20,len:[36,64],wid:.2,v0:130,v1:190,spread:.32,twigs:31}),dn(o,1)):(li(o,256,r,{count:30,len:[28,50],wid:.46,v0:100,v1:170,spread:.38,twigs:37}),dn(o,2));return t}function dn(e,n){let{width:t,height:o}=e.canvas,r=e.getImageData(0,0,t,o);m0(r.data,r.data,t,o,n),e.save(),e.setTransform(1,0,0,1,0,0),e.putImageData(r,0,0),e.restore()}function C1(e,n,t,o){let r=n+t/2,i=t*.98,a=t*.03;e.strokeStyle="rgb(96,128,62)",e.lineWidth=2.6,e.beginPath(),e.moveTo(r,i),e.lineTo(r,a+10),e.stroke();let s=l=>t*.3*(l<.3?.35+.65*(l/.3):Math.pow((1-l)/.7,.8));for(let l=0;l<150;l++){let c=.08+.92*(l/150),f=s(c),u=r+(o()*2-1)*f,d=i+(a-i)*c+(o()-.5)*4,h=2.6+o()*1.4-c*1,m=Math.max(0,1-c*2.4),S=210+o()*40;e.fillStyle=`rgb(${S-m*70|0},${S-m*25|0},${S-18-m*110|0})`;for(let g=0;g<5;g++){let p=g/5*Math.PI*2+o()*1.2;e.beginPath(),e.arc(u+Math.cos(p)*h*.8,d+Math.sin(p)*h*.8,h*.7,0,Math.PI*2),e.fill()}e.fillStyle=o()<.55?"rgb(222,186,70)":"rgb(205,92,110)",e.beginPath(),e.arc(u,d,h*.38,0,Math.PI*2),e.fill()}}var Ta=null,cf=2;function lm(){if(Ta)return Ta;let e=128,n=document.createElement("canvas");n.width=e*wn*cf,n.height=e*wn;let t=n.getContext("2d",{willReadFrequently:!0});t.scale(wn,wn),C1(t,e,e,Ie(67));let o=Ie(61);for(let r=0;r<110;r++){let i=o()*Math.PI*2,a=e*.4*Math.sqrt(o()),s=e/2+Math.cos(i)*a,l=e/2+Math.sin(i)*a,c=220+o()*35,f=2.4+o()*1.4;t.fillStyle=`rgb(${c},${c},${c})`;for(let u=0;u<5;u++){let d=u/5*Math.PI*2+o();t.beginPath(),t.arc(s+Math.cos(d)*f,l+Math.sin(d)*f,f*.85,0,Math.PI*2),t.fill()}t.fillStyle="rgb(120,110,80)",t.beginPath(),t.arc(s,l,f*.45,0,Math.PI*2),t.fill()}return Ta=j0(n,[200,200,200]),Ta}var Kc=(e,n,t)=>{let o=Math.sin(e*91.7+n*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)},xr=new j,P1=new Bt;function ff(e,n,t,o){let r=t[0]-n.x,i=t[1]-n.z;return xr.set(r,-(.6*Math.hypot(r,i)+.4),i),xr.applyQuaternion(P1.copy(e).invert()),(Math.abs(xr.x)+Math.abs(xr.y)>1e-6?Math.atan2(xr.x,-xr.y):0)+(o-.5)*1.1}var L1=.94,di=0;function uo(e,n,t,o,r=0,i=null,a=0){let s=[];for(let[l,[c,f,u,d,h]]of e.entries())for(let m=0;m<n;m++){let S=(m+.5)/n,g=Math.acos(1-2*S)+(o()-.5)*.3,p=m*2.39996+o()*.5,x=new j(Math.sin(g)*Math.cos(p),Math.cos(g),Math.sin(g)*Math.sin(p)),E=t*d*(.8+o()*.5),v=o()*Math.PI*2,M=.85+o()*.25;r&&(M-=r*o()),x.y<0&&(M/=Math.hypot(x.x,x.z,x.y/Z0));let w=x.clone().multiplyScalar(d*M).add(new j(c,f,u));if(i?.(l,w.x,w.y,w.z))continue;h&&w.set(...mr(h,x.x*d*M,x.y*d*M,x.z*d*M)).add(new j(c,f,u)),di&&M>di&&w.sub(new j(c,f,u)).multiplyScalar(di/M).add(new j(c,f,u));let A=new It(E,E),_=new Bt().setFromUnitVectors(new j(0,0,1),x);_.multiply(new Bt().setFromAxisAngle(new j(0,0,1),ff(_,w,[0,0],v/(Math.PI*2)))),a&&_.multiply(new Bt().setFromAxisAngle(new j(1,0,0),(Kc(l,m,c+u*3.7+f*1.3)*2-1)*a*(1-Math.max(0,x.y)**2))),A.applyQuaternion(_),A.translate(w.x,w.y,w.z);let T=A.attributes.position,y=A.attributes.normal;for(let C=0;C<T.count;C++){let D=new j(T.getX(C)-c,T.getY(C)-f,T.getZ(C)-u).normalize();y.setXYZ(C,D.x,D.y,D.z)}s.push(A)}return mn(Xe(s),s.length,o,{low:3,high:8.5})}var Bc=new WeakMap;function cm(e,n){let t=jp(e,n);return t?n.map((o,r)=>[o[0],o[1],o[2],o[3],t[r]]):n}function fm(e,n){if(!e.shell)return{leafy:n,drop:null,heart:[]};if(!Bc.has(e)){let{seen:t,heart:o}=S0(n);Bc.set(e,{leafy:t.map(r=>n[r]),drop:(r,i,a,s)=>E0(n,t[r],i,a,s),heart:o.map(r=>n[r])})}return Bc.get(e)}function um(e,n,t=ai){if(!e.length)return null;let o=[];for(let[a,s,l,c]of e){let f=n()*Math.PI;for(let u=0;u<t.planes;u++){let d=t.size*c*(.9+n()*.2),h=n()*Math.PI*2,m=u===0?-Math.PI/2+(n()-.5)*.5:(n()-.5)*.5,S=Math.max(t.tiles,Math.ceil(d/t.tile)),g=d/S;for(let p=0;p<S;p++)for(let x=0;x<S;x++){let E=new It(g,g);E.translate((p+.5)*g-d/2,(x+.5)*g-d/2,0),E.rotateZ(h),E.rotateX(m),E.rotateY(f+u/t.planes*Math.PI),E.translate(a,s,l);let v=E.attributes.position,M=E.attributes.normal;for(let w=0;w<v.count;w++){let A=new j(v.getX(w)-a,v.getY(w)-s,v.getZ(w)-l).normalize();M.setXYZ(w,A.x,A.y,A.z)}o.push(E)}}}let r=Xe(o),i=new Float32Array(r.attributes.position.count*3).fill(t.shade);return r.setAttribute("color",new Oe(i,3)),r}var Yc=(e,n)=>e&&n?Xe([e,n.clone()]):e;function qc(e,n,t,o){let r=[];for(let[i,a,s,l]of e)for(let c=0;c<n;c++){let f=o()*Math.PI*2,u=l*(.15+.9*Math.pow(o(),.5)),d=(o()-.28)*l,h=t*l*(.7+o()*.5),m=new It(h,h*(.8+o()*.3)),S=new j(Math.cos(f),.25+o()*.55,Math.sin(f)).normalize(),g=new Bt().setFromUnitVectors(new j(0,0,1),S);g.multiply(new Bt().setFromAxisAngle(new j(0,0,1),o()*Math.PI)),m.applyQuaternion(g),m.translate(i+Math.cos(f)*u,a+d,s+Math.sin(f)*u);let p=m.attributes.position,x=m.attributes.normal;for(let E=0;E<p.count;E++){let v=new j(p.getX(E)-i,(p.getY(E)-a)*.5+.45,p.getZ(E)-s).normalize();x.setXYZ(E,v.x,v.y,v.z)}r.push(m)}return mn(Xe(r),r.length,o,{low:3,high:8.5})}var D1={out:[.8,.62],size:[.62,.45],drop:[.55,-.35]},I1=[[[.7,.75,.15,1.05,Math.PI*.9],[.5,.7,.3,1.2,Math.PI*1.4]],[[.62,.8,2.3,.75,Math.PI*.25],[.4,.7,2.6,1.15,Math.PI*.45]],[[.66,.9,-1.25,.45,Math.PI*1.1],[.5,.8,-.35,.8,Math.PI*1.25]],[[.52,.8,1.35,.5,Math.PI*1],[.46,.75,2.55,.45,0],[.38,.7,3.6,.4,Math.PI*.95]]];function dm(e,n,t=-1,o=D1){let[r,i,a,s,l]=e[0],c=e.at(-1),f=([u,d,h,m,S])=>[r*u,i*d,(h<0?c[2]:a)-h,s+Math.cos(n+S)*r*m,l+Math.sin(n+S)*r*m];return[[r*o.size[0],i*.8,a-o.drop[0],s+Math.cos(n)*r*o.out[0],l+Math.sin(n)*r*o.out[0]],[r*o.size[1],i*.7,(a+c[2])/2-o.drop[1],s-Math.cos(n+.5)*r*o.out[1],l-Math.sin(n+.5)*r*o.out[1]],...(I1[t]??[]).map(f)]}var hm=(e,n)=>(e*7+n*13)%20*.314;function Gc(e,n,t,o,r,i,a){if(e!=="scots"||!o)return o;let s=dm(r,hm(n,t),t),l=s.map(([c,,f,u,d])=>[u,f,d,c]);return Xe([o,Xt(Mr(s,Ie(23559+a*101+t*31),i),l)])}function Mr(e,n,{every:t=1,grow:o=1,deep:r=null,under:i=0}={}){let a=es(e),s=[];for(let[f,u,d,h,m]of a){let S=Math.max(3,Math.round(d/t));for(let g=0;g<S;g++){if(n()<.12)continue;let p=g/S*Math.PI*2+n()*.4,x=(1.5+f*.45)*(.8+n()*.4)*1.28*o,E=new It(x,x*.8);E.rotateX(-Math.PI/2+.55+n()*.2),E.translate(0,0,f*(r?r[0]+n()*(r[1]-r[0]):.55+n()*.15)),E.rotateY(-p),E.translate(h,u-.6+n()*.4,m);let v=E.attributes.position,M=E.attributes.normal;for(let w=0;w<v.count;w++){let A=new j(v.getX(w)-h,.6,v.getZ(w)-m).normalize();M.setXYZ(w,A.x,A.y,A.z)}s.push(E)}}let l=mn(Xe(s),s.length,n,{low:1,high:10});if(!i)return l;let c=N1(e,{count:i/t,grow:o});return Xe([l,F1(e,{count:i/t,grow:o}),...c?[c]:[]])}var Oo={gap:.45,from:.3,to:.65,perMetre:2.5,least:4},U1=e=>(1.5+e*.45)*1.28*.8;function N1(e,{count:n=1,grow:t=1}={}){if(e.some(a=>a[5]!=null))return null;let o=Ie(Math.round(e.reduce((a,[s,l,c])=>a+s*131+l*17+c*7,0)*1e3)^28702),r=es(e).sort((a,s)=>a[1]-s[1]),i=[];for(let a=1;a<r.length;a++){let[s,l,,c,f]=r[a-1],[u,d,,h,m]=r[a],S=(s+u)/2;if(d-l<=Oo.gap*U1(S))continue;let[g,p,x]=[(l+d)/2,(c+h)/2,(f+m)/2],E=Math.max(Oo.least,Math.round((Oo.least+S*Oo.perMetre)*n));for(let v=0;v<E;v++){let M=v/E*Math.PI*2+o()*.5,w=(1.5+S*.45)*(.8+o()*.4)*1.28*t,A=new It(w,w*.8);A.rotateX(-Math.PI/2+.55+o()*.2),A.translate(0,0,S*(Oo.from+o()*(Oo.to-Oo.from))),A.rotateY(-M),A.translate(p,g-.6+o()*.4,x);let _=A.attributes.position,T=A.attributes.normal;for(let y=0;y<_.count;y++){let C=new j(_.getX(y)-p,.6,_.getZ(y)-x).normalize();T.setXYZ(y,C.x,C.y,C.z)}i.push(A)}}return i.length?mn(Xe(i),i.length,o,{low:1,high:10}):null}var co={perMetre:2.6,from:.3,to:.75,size:.8,shade:.72};function F1(e,{count:n=1,grow:t=1}={}){let o=Ie(Math.round(e.reduce((s,[l,c,f])=>s+l*131+c*17+f*7,0)*1e3)^3342),r=[];for(let[s,l,c,f,u]of e){let d=Math.max(3,Math.round(s*co.perMetre*n));for(let h=0;h<d;h++){if(o()<.1)continue;let m=h/d*Math.PI*2+o()*.5,S=co.from+o()*(co.to-co.from),g=(1.5+s*.45)*(.8+o()*.4)*1.28*co.size*t,p=new It(g,g*.8);p.rotateX(-Math.PI/2+.15+o()*.2),p.translate(0,0,s*S),p.rotateY(-m),p.translate(f,c-l*(.3+.22*S)-.1,u);let x=p.attributes.position,E=p.attributes.normal;for(let v=0;v<x.count;v++){let M=new j(x.getX(v)-f,-.5,x.getZ(v)-u).normalize();E.setXYZ(v,M.x,M.y,M.z)}r.push(p)}}let i=mn(Xe(r),r.length,o,{low:1,high:10}),a=i.attributes.color;for(let s=0;s<a.count;s++)a.setXYZ(s,a.getX(s)*co.shade,a.getY(s)*co.shade,a.getZ(s)*co.shade);return i}var mo={pine:[{name:"dark green",hue:[.292,.347],sat:[.35,.45],light:[.24,.32],weight:4},{name:"blue-grey",hue:[.4,.46],sat:[.18,.3],light:[.3,.38],weight:1.5},{name:"deep",hue:[.31,.36],sat:[.3,.4],light:[.18,.24],weight:1},{name:"yellow-green",hue:[.25,.29],sat:[.3,.4],light:[.27,.33],weight:.9}],leaf:[{name:"mid green",hue:[.236,.292],sat:[.38,.5],light:[.3,.4],weight:4},{name:"fresh",hue:[.2,.25],sat:[.48,.6],light:[.36,.44],weight:2},{name:"deep",hue:[.27,.33],sat:[.35,.45],light:[.22,.29],weight:2},{name:"olive",hue:[.15,.2],sat:[.35,.45],light:[.3,.37],weight:1.2},{name:"silvery",hue:[.24,.3],sat:[.12,.22],light:[.38,.46],weight:.8},{name:"copper beech",hue:[.96,1],sat:[.25,.38],light:[.2,.27],weight:.25},{name:"lime",hue:[.19,.23],sat:[.5,.6],light:[.38,.45],weight:.7},{name:"blue-green",hue:[.3,.36],sat:[.26,.36],light:[.26,.33],weight:.9},{name:"turning",hue:[.09,.13],sat:[.5,.62],light:[.34,.42],weight:.12}],birch:[{name:"fresh",hue:[.19,.24],sat:[.45,.58],light:[.38,.46],weight:3},{name:"mid",hue:[.23,.27],sat:[.38,.5],light:[.33,.4],weight:2},{name:"turning",hue:[.12,.16],sat:[.5,.6],light:[.38,.45],weight:.3},{name:"deep",hue:[.24,.29],sat:[.35,.45],light:[.28,.34],weight:1}],willow:[{name:"yellow-green",hue:[.17,.22],sat:[.4,.55],light:[.38,.46],weight:3},{name:"silvery",hue:[.2,.26],sat:[.18,.3],light:[.4,.47],weight:1.5}],poplar:[{name:"deep",hue:[.26,.31],sat:[.35,.45],light:[.24,.3],weight:2},{name:"fresh",hue:[.22,.26],sat:[.42,.54],light:[.32,.4],weight:1.5},{name:"silvery",hue:[.22,.28],sat:[.14,.24],light:[.36,.43],weight:.6}],bush:[{name:"dark",hue:[.28,.34],sat:[.3,.42],light:[.2,.27],weight:3},{name:"glossy",hue:[.3,.36],sat:[.35,.48],light:[.24,.3],weight:2},{name:"yellow-green",hue:[.2,.24],sat:[.35,.48],light:[.28,.35],weight:1.5},{name:"golden",hue:[.14,.18],sat:[.5,.62],light:[.36,.44],weight:.6},{name:"blue-grey",hue:[.42,.48],sat:[.14,.24],light:[.3,.37],weight:.8},{name:"purple-leaved",hue:[.93,.99],sat:[.25,.38],light:[.2,.27],weight:.4},{name:"silvery",hue:[.24,.3],sat:[.1,.18],light:[.4,.47],weight:.4}],scots:[{name:"yellow-green",hue:[.22,.27],sat:[.28,.38],light:[.27,.34],weight:3},{name:"grey-green",hue:[.27,.32],sat:[.18,.28],light:[.28,.34],weight:1.5}],oak:[{name:"mid green",hue:[.22,.28],sat:[.35,.47],light:[.27,.36],weight:3},{name:"deep",hue:[.26,.31],sat:[.32,.42],light:[.22,.28],weight:2},{name:"olive",hue:[.16,.21],sat:[.32,.42],light:[.28,.34],weight:1},{name:"fresh",hue:[.2,.24],sat:[.42,.52],light:[.32,.4],weight:1}],column:[{name:"yew",hue:[.36,.42],sat:[.25,.36],light:[.15,.19],weight:3},{name:"cypress",hue:[.3,.36],sat:[.28,.38],light:[.16,.2],weight:1.5}],spruce:[{name:"blue-green",hue:[.38,.45],sat:[.2,.32],light:[.23,.3],weight:3},{name:"dark",hue:[.33,.39],sat:[.25,.35],light:[.2,.26],weight:1.5},{name:"silver-blue",hue:[.45,.5],sat:[.15,.25],light:[.32,.38],weight:.6}],snag:[{name:"bare twigs",hue:[.07,.12],sat:[.1,.18],light:[.3,.38],weight:1}],beech:[{name:"bright",hue:[.21,.26],sat:[.45,.56],light:[.3,.38],weight:3},{name:"deep",hue:[.24,.29],sat:[.36,.46],light:[.25,.31],weight:1.5},{name:"copper",hue:[.93,.98],sat:[.24,.34],light:[.16,.21],weight:.65}],chestnut:[{name:"dark",hue:[.27,.32],sat:[.38,.48],light:[.25,.31],weight:3},{name:"mid",hue:[.25,.29],sat:[.42,.52],light:[.3,.36],weight:1.5}],cedar:[{name:"blue-green",hue:[.36,.43],sat:[.18,.28],light:[.21,.27],weight:3},{name:"silvery",hue:[.4,.47],sat:[.12,.2],light:[.3,.36],weight:1}],holly:[{name:"dark glossy",hue:[.29,.35],sat:[.32,.44],light:[.16,.21],weight:3},{name:"variegated",hue:[.17,.22],sat:[.3,.42],light:[.3,.36],weight:.4}],hawthorn:[{name:"fresh",hue:[.21,.26],sat:[.4,.5],light:[.28,.35],weight:3},{name:"grey-green",hue:[.24,.29],sat:[.24,.34],light:[.27,.33],weight:1.2}]},Sr=Object.freeze({hue:-.045,sat:.9,light:.74,from:.14,to:.5,yellowest:.15});for(let e of Object.values(mo))for(let n of e){let t=(n.hue[0]+n.hue[1])/2;t<Sr.from||t>Sr.to||(n.hue=n.hue.map(o=>Math.max(Math.min(o,Sr.yellowest),o+Sr.hue)),n.sat=n.sat.map(o=>o*Sr.sat),n.light=n.light.map(o=>Math.max(.15,o*Sr.light)))}var O1={share:.0125};mo.accent=[{name:"gold",hue:[.11,.14],sat:[.5,.62],light:[.36,.43],weight:1.2},{name:"copper",hue:[.03,.065],sat:[.42,.55],light:[.27,.33],weight:1}];var H1=new Set([ot.leaf,ot.birch,ot.willow,ot.poplar,ot.oak,ot.beech,ot.chestnut,ot.hawthorn]);mo.autumn=[...mo.accent,{name:"rust",hue:[.07,.095],sat:[.5,.62],light:[.3,.36],weight:1},{name:"red",hue:[0,.025],sat:[.45,.6],light:[.28,.34],weight:.5},{name:"turning",hue:[.15,.19],sat:[.45,.55],light:[.32,.38],weight:1.1}];mo.scrub=[{name:"thorn",hue:[.27,.32],sat:[.3,.42],light:[.2,.26],weight:3},{name:"bramble",hue:[.3,.35],sat:[.32,.44],light:[.23,.29],weight:2},{name:"sallow",hue:[.22,.26],sat:[.28,.4],light:[.28,.34],weight:1.5},{name:"olive",hue:[.18,.22],sat:[.25,.36],light:[.25,.31],weight:.8}];mo.dead=[{name:"dead leaves",hue:[.05,.1],sat:[.3,.42],light:[.24,.3],weight:1}];var pm=[{name:"pink",hue:[.93,.97],sat:[.55,.75],light:[.72,.8],weight:3},{name:"magenta",hue:[.87,.92],sat:[.55,.7],light:[.55,.65],weight:1.5},{name:"white",hue:[.1,.16],sat:[.1,.3],light:[.9,.95],weight:2},{name:"lilac",hue:[.74,.8],sat:[.35,.55],light:[.7,.78],weight:1.5},{name:"red",hue:[.98,1],sat:[.6,.75],light:[.45,.52],weight:1},{name:"yellow",hue:[.13,.16],sat:[.75,.9],light:[.55,.62],weight:1.2},{name:"orange",hue:[.06,.09],sat:[.7,.85],light:[.55,.62],weight:.4}];mo.gorse=[{name:"gorse",hue:[.3,.37],sat:[.28,.4],light:[.15,.2],weight:3},{name:"young gorse",hue:[.26,.3],sat:[.3,.4],light:[.18,.22],weight:1}];var B1=[{name:"gorse yellow",hue:[.115,.135],sat:[.88,.98],light:[.42,.5],weight:3},{name:"pale gorse",hue:[.13,.15],sat:[.75,.88],light:[.52,.58],weight:1}],G1=[{name:"white",hue:[.1,.16],sat:[.08,.22],light:[.9,.95],weight:4},{name:"cream",hue:[.13,.16],sat:[.3,.45],light:[.84,.9],weight:1}];function Bo(e,n,t=new ye,o=mo[e]){let r=n()*o.reduce((s,l)=>s+l.weight,0),i=o.find(s=>(r-=s.weight)<0)??o[0],a=([s,l])=>s+n()*(l-s);return t.setHSL(a(i.hue)%1,a(i.sat),a(i.light))}function mn(e,n,t,{low:o=0,high:r=10}={}){let i=e.attributes.position,a=new Float32Array(i.count*3),s=i.count/n;for(let l=0;l<n;l++){let c=.84+t()*.28,f=(t()-.5)*.08;for(let u=Math.floor(l*s);u<Math.floor((l+1)*s);u++){let d=Math.min(1,Math.max(0,(i.getY(u)-o)/(r-o))),h=c*(.82+.22*d);a[u*3]=Math.min(1,h*(1+f)),a[u*3+1]=Math.min(1,h),a[u*3+2]=Math.min(1,h*(1-f))}}return e.setAttribute("color",new Oe(a,3)),e}var k1={foot:.82,crown:.5,from:0,to:.5,cool:[.02,.05]},z1={foot:.98,crown:.8,from:0,to:.5,cool:[.01,.05]},mm=e=>Wa(e,z1);function Wa(e,n=k1){let t=Cr(n.from,n.to,e),o=n.foot+(n.crown-n.foot)*t,r=n.cool[0]+(n.cool[1]-n.cool[0])*t;return[o*(1-r),o,o*(1+r)]}var V1={high:1.5,arc:.42,tint:[.72,1.12,.6]};function W1(e,n,t=V1){let o=1-Cr(t.high*.25,t.high,e),r=1-Cr(t.arc*.4,t.arc,Math.abs(n-.5)),i=o*r;return i<=0?null:t.tint.map(a=>1+(a-1)*i)}var Ho={rings:4,fine:8,sides:6,fineSides:7,flare:[0,.2,.56,1],branch:[3,4]};function Er(e,n=null,t="furrowed",o=!1,r=!1,i=!r){let a=n===!0||n==="birch"||n==="smooth"?mm:Wa,s=r?null:a,l=r?null:()=>a(1);n===!0&&(n="birch");let c=zn[t]??0,f=Ie(Math.round(e.height*1e3+e.a*100)),u=n==="birch"||n==="scots"||n==="plane",d=null,h=null;if(n==="birch"){let _=Array.from({length:84},()=>f()<.2?.28+f()*.2:1);d=(T,y,C)=>T<.12?.45+T*3:_[C%12*7+y%7],h=()=>.85}else if(n==="plane"){let _=Array.from({length:84},()=>{let T=f();return T<.25?[1.45,1.42,1.2]:T<.45?[1.1,1.15,.9]:T<.6?[1.15,1.15,1.15]:[1,1,1]});d=(T,y,C)=>_[C%12*7+y%7]}else if(n==="scots"){let _=[.62,.66,.78],T=Array.from({length:84},()=>.9+f()*.18);d=(y,C,D)=>{let I=Math.min(1,Math.max(0,(y-.3)/.35)),L=T[D%12*7+C%7];return _.map(N=>(N+(1-N)*I)*L)},h=()=>[1,.97,.95]}let m=d,S=(_,T,y,C)=>{let D=m?m(_,T,y):1,I=W1(_*e.height,(T+.5)/C);if(!I)return D;let[L,N,B]=Array.isArray(D)?D:[D,D,D];return[L*I[0],N*I[1],B*I[2]]},g=o?u?Ho.fine:Ho.rings:u?st?18:12:st?7:6,p=Math.min(.5,Gf(e)/e.height),x=(o?Ho.flare:[0,.08,.2,.36,.56,.78,1]).map(_=>_*p);for(let _=1;_<=g;_++)x.push(p+(1-p)*(_/g));let E=o?u?Ho.fineSides:Ho.sides:st?12:10,[v,M]=o?Ho.branch:st?[6,6]:[4,5],w=[St(_=>Rn(e,_),_=>So(e,_),x.length-1,E,(_,T,y)=>S(_,T,y,E),c,{ts:x,flare:(_,T)=>kf(e,_,T),under:s})];i&&w.push(C0(_=>Rn(e,_),So(e,1),E,c,l));let A=0;for(let _ of e.branches)if(_.stem){let T=++A*5;w.push(St(y=>Eo(e,_,y),y=>Mo(_,y),g,E,d?(y,C,D)=>d(y,C,D+T):null,c,{under:s})),i&&w.push(C0(y=>Eo(e,_,y),Mo(_,1),E,c,l))}else w.push(St(T=>Eo(e,_,T),T=>Mo(_,T),v,M,h,c,{under:l}));return Xe(w)}var $1=1.2,y0={long:2.4,rings:2};function C0(e,n,t,o,r){let i=e(1),a=e(.98),s=[0,1,2].map(u=>i[u]-a[u]),l=Math.hypot(...s)||1,c=n*y0.long;return St(u=>[0,1,2].map(d=>i[d]+s[d]/l*c*(u-.04)),u=>Math.max(.004,n*(1-u)**.8),y0.rings,t,null,o,{under:r?()=>r(1):null})}function St(e,n,t,o,r=null,i=0,{ts:a=null,flare:s=null,under:l=null}={}){let c=_=>a?a[_]:_/t,f=[],u=[],d=[],h=[],m=[],S=null,g=!1,p=null,x=_=>{let T=e(_),y=e(Math.min(1,_+.02)),C=e(Math.max(0,_-.02)),D=new j(y[0]-C[0],y[1]-C[1],y[2]-C[2]).normalize(),I=Math.abs(D.y)>=.9;S??=I,g||=I!==S;let L=g?p.clone().addScaledVector(D,-p.dot(D)).normalize():new j().crossVectors(D,I?new j(1,0,0):new j(0,1,0)).normalize();p=L;let N=new j().crossVectors(D,L).normalize(),B=n(_),O=Math.hypot(y[0]-C[0],y[1]-C[1],y[2]-C[2])||1;return Array.from({length:o},($,G)=>{let K=G/o*Math.PI*2,q=L.clone().multiplyScalar(Math.cos(K)).addScaledVector(N,Math.sin(K)),ae=s?B*s(_,K):B,re=q;if(s){let Le=n(Math.min(1,_+.02))*s(Math.min(1,_+.02),K),Ue=n(Math.max(0,_-.02))*s(Math.max(0,_-.02),K);re=q.clone().addScaledVector(D,(Ue-Le)/O).normalize()}return{p:[T[0]+q.x*ae,T[1]+q.y*ae,T[2]+q.z*ae],n:[re.x,re.y,re.z]}})},E=Array.from({length:t+1},(_,T)=>x(c(T))),v=st?.68:$1,M=Math.max(1,Math.round(2*Math.PI*n(0)/v)),w=[0];for(let _=1;_<=t;_++){let[T,y,C]=e(c(_-1)),[D,I,L]=e(c(_));w.push(w[_-1]+Math.hypot(D-T,I-y,L-C))}for(let _=0;_<t;_++)for(let T=0;T<o;T++){let y=E[_][T],C=E[_][(T+1)%o],D=E[_+1][T],I=E[_+1][(T+1)%o],L=r?r((c(_)+c(_+1))/2,T,_):1,[N,B,O]=Array.isArray(L)?L:[L,L,L],[$,G]=l?[l(c(_)),l(c(_+1))]:[null,null],K=T/o*M,q=(T+1)/o*M,ae=w[_]/v,re=w[_+1]/v;for(let[Le,Ue,He,Y]of[[y,K,ae,$],[C,q,ae,$],[D,K,re,G],[C,q,ae,$],[I,q,re,G],[D,K,re,G]])f.push(...Le.p),u.push(...Le.n),Y?d.push(N*Y[0],B*Y[1],O*Y[2]):d.push(N,B,O),h.push(Ue,He),m.push(i)}let A=new At;return A.setAttribute("position",new en(f,3)),A.setAttribute("normal",new en(u,3)),A.setAttribute("color",new en(d,3)),A.setAttribute("fBarkUv",new en(h,2)),A.setAttribute("fBarkKind",new en(m,1)),A}var X1=`
          float bNear = 1.0 - smoothstep(${Ze(ui.full)}, ${Ze(ui.fade)}, length(vViewPosition));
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
              bUv += bView * (h - 0.55) * ${Ze(ui.depth)} * bNear * 0.5;
            }
          }`;function K1(e){if(!Pe)return e;let n={tBark:jr().tBark};return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
          ${X1}
          vec3 t = texture(tBark, vec3(bUv, layer)).rgb;
          vec3 tHi = texture(tBark, vec3(fract(bUv * 2.15), layer)).rgb;
          t = mix(t, min(t, tHi), bNear * 0.65);
          diffuseColor.rgb *= mix(1.0, 0.42 + 0.78 * t.r, k * 0.9);
          // (Close up, darker down in the cracks.)
          diffuseColor.rgb *= 1.0 - ${Ze(ui.cracks)} * bNear * (1.0 - smoothstep(0.15, 0.6, t.r));
          bLean = vec2(t.g * 2.0 - 1.0, 1.0 - t.b * 2.0) * k * (1.0 + ${Ze(ui.lean)} * bNear);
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
        }`)},e.customProgramCacheKey=()=>"bark-v4-ultra",e}var P0=.12,Aa={top:.2,under:.32},fo={span:2.6,between:.6,bright:1.1,fade:[480,700],average:[.243,.445,.119]},Y1=`#if defined( USE_BATCHING )
          tAt *= vec3(length(batchingMatrix[0].xyz), length(batchingMatrix[1].xyz), length(batchingMatrix[2].xyz));
        #elif defined( USE_INSTANCING )
          tAt *= vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        #endif`,L0=()=>Array.from({length:Ke.cols*Ke.rows},(e,n)=>ma(Ke.kinds[n]??"leaf"));function q1(e,n,t=!1){n&&(e.alphaToCoverage=!0);let o=n?lf():null;return e.onBeforeCompile=r=>{o&&(r.uniforms.tLeaves={value:o}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 tLocal;
varying float tUnder;${o?`
attribute vec2 fCell;
varying vec2 vCell;
varying vec3 tAt;`:""}${t?`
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
        ${o?"vCell = fCell; tAt = position;":""}
        ${o?Y1:""}
        tUnder = clamp(-normal.y, 0.0, 1.0);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 tLocal;
        varying float tUnder;
        ${o?`uniform sampler2D tLeaves;
varying vec2 vCell;
varying vec3 tAt;`:""}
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
        float tCut = ${Ze(Aa.top)} + ${Ze(Aa.under-Aa.top)} * tUnder;
        float tEdge = fwidth(clumps) + 1e-4;
        float tCover = smoothstep(tCut - tEdge, tCut + tEdge, clumps);
        if (tCover <= 0.0) discard;
        diffuseColor.a *= tCover;`:""}
        // (Toned down beyond about 60 m, where it read as noise.)
        diffuseColor.rgb *= mix(0.78 + 0.4 * clumps, 0.97, smoothstep(45.0, 90.0, length(vViewPosition)));
        ${o?`// Its kind's leaves over it (CROWN_LEAVES), from the side it faces most.
        // (By the face as it's drawn, not its smoothed normal: on a flat lump
        // the two part, and the leaves were drawn out into level lines.)
        vec3 tAbs = abs(cross(dFdx(tAt), dFdy(tAt)));
        vec2 tQ = (tAbs.y >= tAbs.x && tAbs.y >= tAbs.z ? tAt.xz : tAbs.x >= tAbs.z ? tAt.zy : tAt.xy) / ${Ze(fo.span)};
        vec2 tCellSize = vec2(${Ze(1/Ke.cols)}, ${Ze(1/Ke.rows)});
        ${qp(Ke.cols,Ke.rows,L0(),fo.span)}
        vec3 tWorn = mix(vec3(${Ze(fo.between)}), tLeaf.rgb / vec3(${fo.average.map(Ze).join(", ")}) * ${Ze(fo.bright)}, smoothstep(0.2, 0.6, tLeaf.a));
        diffuseColor.rgb *= mix(tWorn, vec3(1.0), smoothstep(${Ze(fo.fade[0])}, ${Ze(fo.fade[1])}, length(vViewPosition)));`:""}`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
        ${t?"diffuseColor.rgb = mix(diffuseColor.rgb, vBark.rgb, vBark.a);":""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * ${Ze(P0)} * tUnder${t?" * (1.0 - vBark.a)":""};`)},e.customProgramCacheKey=()=>`leafy-crown-v7-${n?"g":"s"}${t?"b":""}${n?"-tiles4":""}`,ao(e,"crown"),un(e,"crown",{gaps:n?Aa:null,bark:t,glow:P0,leaves:o?{map:o,cols:Ke.cols,rows:Ke.rows,...fo,spans:L0()}:null})}var gm=e=>Math.min(1,Math.max(0,(e-yi[0])/(yi[1]-yi[0]))),D0=gm(1),Na={across:.82,up:.92},Z1=.68,uf=e=>nn[e]?.under??Z1;function df(e,n=1,t=1){if(!e)return{r:0,y:0};if(!e.userData.reach){let i=e.attributes.position,a=0,s=0;for(let l=0;l<i.count;l++)a=Math.max(a,Math.hypot(i.getX(l),i.getZ(l))),s=Math.max(s,Math.abs(i.getY(l)));e.userData.reach={r:a,y:s}}let{r:o,y:r}=e.userData.reach;return{r:o*n,y:r*t}}function _m(e){if(!e)return null;if(!e.userData.hull){let n=e.attributes.position,t=[];for(let o=0;o<n.count;o++)t.push([n.getX(o),n.getZ(o)]);e.userData.hull=Float32Array.from(Jf(t).flat())}return e.userData.hull}var j1=.14,Q1=.035,nn={pine:{bark:"bark",texture:"pine",tex:"plates"},leaf:{bark:"bark",texture:"leaf",cards:24,size:1.22,boughs:!0,ends:{near:5,close:8,droop:.4,under:-.7,radius:[.5,.7]}},birch:{bark:"barkBirch",texture:"birch",cards:56,closeCards:30,size:1.25,drawn:{cards:30,size:1.18},trunk:"birch",tex:"birch"},willow:{bark:"barkWillow",texture:"willowleaf",cards:24,size:1.13,under:.85,ends:{near:3,close:5,droop:.5,up:.1}},poplar:{bark:"barkPoplar",texture:"poplar",cards:30,closeCards:18,size:1.3,drawn:{cards:27,size:1.22},ends:{near:1.4,close:2.3,droop:-.3,up:1.6,radius:[.36,.48]}},bush:{bark:"bark",texture:"bush",cards:21,size:1.32,crownDetail:1,tilt:1},scots:{bark:"barkScots",texture:"scots",trunk:"scots",tex:"plates"},oak:{bark:"barkOak",texture:"oak",cards:21,size:1.35,ends:{near:3.5,close:6,droop:.22,up:.55}},column:{bark:"bark",texture:"pine",tex:"plates"},spruce:{bark:"bark",texture:"spruce",tex:"plates"},snag:{bark:"barkSnag",texture:null},beech:{bark:"barkBeech",texture:"beech",trunk:"smooth",cards:44,closeCards:26,size:1.36,drawn:{cards:26,size:1.2},under:.82,tex:"plane",ends:{near:4.5,close:7,droop:.12,up:1.3,radius:[.46,.62]}},chestnut:{bark:"barkChestnut",texture:"chestnut",cards:22,size:1.42,under:.58,ends:{near:6,close:8,droop:.34,picture:"chestnutwhorl"}},cedar:{bark:"barkCedar",texture:"cedar",tex:"plates"},holly:{bark:"barkHolly",texture:"holly",cards:24,size:1,under:.85,tex:"plane",ends:{near:3.5,close:6,droop:.2,up:.3}},hawthorn:{bark:"barkHawthorn",texture:"hawthorn",cards:34,closeCards:20,size:1.15,drawn:{cards:20,size:1},under:.8,ends:{near:6,close:9,droop:.4,up:.3,under:-.9}}},hf=e=>zf.has(ot[e]),pf=e=>!!(e?.plates||e?.tall),I0=0,U0=1,vm=new Set([3,5,7]),bn=null,$n=null,N0=null,Tr=()=>({kinds:it,shapes:it.map((e,n)=>ts(n)),high:Pe,extra:Pt,ultra:st,phone:Nt,leafScale:wn,atlas:[Ke.cols,Ke.rows,Ke.kinds.length],blossomCells:cf,candles:Ya,haws:po,pictures:Object.keys(Fo),ends:[ri,it.map(e=>nn[e].ends??null)],crowns:it.map(e=>nn[e].crownDetail??null),crownLeaves:1,leafTiles:1,lumps:Cc,...vi?{fine:Xa.more}:{}});function FP(){return N0??=Nc(dt,Yo(["tree shapes",Tr()]),"shapes").then(e=>$n=e).catch(()=>null),N0}var J1=e=>Object.fromEntries(Object.entries(e).map(([n,t])=>[n,t?{geometry:Sa(t),atlas:t.userData.atlas??null,...t.userData.blossomCell!=null?{blossomCell:t.userData.blossomCell}:{},...t.userData.cardCorners!=null?{cardCorners:t.userData.cardCorners}:{},...t.userData.leafEnds?{leafEnds:t.userData.leafEnds}:{},...t.userData.reach?{reach:t.userData.reach}:{}}:null]));function Zc(e){return Object.fromEntries(Object.entries(e).map(([n,t])=>{if(!t)return[n,null];let o=Uc(t.geometry);return t.atlas&&(o.userData.atlas=t.atlas),t.blossomCell!=null&&(o.userData.blossomCell=t.blossomCell),t.cardCorners!=null&&(o.userData.cardCorners=t.cardCorners),t.leafEnds&&(o.userData.leafEnds=Uint32Array.from(t.leafEnds)),t.reach&&(o.userData.reach={r:t.reach.r,y:t.reach.y}),[n,o]}))}var ew=0;function xm(e,n){return gf(jc(e,function*(){return n()}))}function*jc(e,n){let t=$n?.find(e,Tr());if(t&&++ew===2&&!$n.changed&&($n=null),t)return t.map(r=>r.map(Zc));let o=yield*n();return $n?.keep(e,Tr(),o.map(r=>r.map(J1))),o}function OP(){let e=Tr(),n=bn||$n?.has("tree shapes",e)?0:it.reduce((o,r,i)=>o+ts(i),0)+it.length,t=!go||pn||$n?.has("low tree shapes",e)?0:it.length;return n+t}function*HP(){if(!bn){let e=yield*jc("tree shapes",Em);bn??=e}if(go&&!pn){let e=yield*jc("low tree shapes",Im);pn??=e}tw()}function tw(){let e=$n;$n=null,e?.changed&&p0(e)}function $a(){return bn??=xm("tree shapes",Sm),bn}function Sm(){return gf(Em())}function*Em(){let e=yield*ow();if(Pt)for(let n of e)for(let t of n)t?.cardsClose&&lc(t.cardsClose);return e}var BP=()=>$a(),nw={size:[.86,.26],nudge:.22,waist:.8,aside:[.18,.22],shoulders:3,shoulder:[.45,.2],out:.8};function Mm(e,n,t=nw){let o=e.slice().sort((a,s)=>a[1]-s[1]),r=[],i=o.map(([a,s,l,c])=>{let f=n()*Math.PI*2,u=t.nudge*c*n();return[a+Math.cos(f)*u,s,l+Math.sin(f)*u,c*(t.size[0]+n()*t.size[1])]});i.forEach((a,s)=>{r.push(a);let l=i[s+1];if(!l)return;let c=n()*Math.PI*2,f=(a[3]+l[3])/2*t.waist,u=f*(t.aside[0]+n()*t.aside[1]);r.push([(a[0]+l[0])/2+Math.cos(c)*u,(a[1]+l[1])/2,(a[2]+l[2])/2+Math.sin(c)*u,f])});for(let a=0;a<t.shoulders;a++){let s=i[Math.floor(n()*Math.max(1,Math.round(i.length*.66)))],l=n()*Math.PI*2,c=s[3]*(t.shoulder[0]+n()*t.shoulder[1]);r.push([s[0]+Math.cos(l)*s[3]*t.out,s[1]+(n()-.5)*s[3],s[2]+Math.sin(l)*s[3]*t.out,c])}return r}function mf(e,n,t,o){let r=Vf(e,n);return t[r]??Ie(o+e*997+n*31)}function gf(e){for(;;){let n=e.next();if(n.done)return n.value}}function*ow(){let e=Ie(334494),n=Ie(334495),t=Ie(334496),o=Pr(),r=it.map(()=>[]),i=(a,s,l,c,f=null)=>{let u=f??mf(s,c,[e,n,t],334512),d=nn[a],h=Pt?Ie(790622+it.indexOf(a)*997+c*31):null;if(hf(a)){let G=zn[d.tex]??0,K=Er(l.trunk,d.trunk,d.tex,!1,!1,!1),q=Pe?_w(l,G):null,ae=l.tiers.map(([xe,,Ne,se,ke])=>[se,Ne,ke,xe]),re={trunk:q?Xe([K,q]):K,crown:Go(Vc(l.tiers,u),d.texture),cards:Pe?Gc(a,s,c,Xt(Mr(l.tiers,u,{under:1}),ae),l.tiers,{under:1},1):null};if(Pt&&Lr.has(s)&&!pf(l)&&(re.cardsHeart=Gc(a,s,c,Xt(Mr(Ri(l.tiers,s),Oa(s,c),{under:1,every:1/Fa(s)}),ae),l.tiers,{under:1},2)),!h)return re;let Le=Er(l.trunk,d.trunk,d.tex,!0,!1,!1);re.trunkNear=q?Xe([Le,q]):Le;let Ue=pw(),He=Lr.has(s),Y=He?Ri(l.tiers,s):l.tiers,te=He?Ue.every/(pi.coreCardsOf[s]??pi.coreCards):Ue.every;return{...re,limbs:O0(re.trunk,gw({...l,tiers:a==="scots"?[...Y,...dm(l.tiers,hm(s,c),c).slice(2)]:Y},h,G)),cardsClose:Gc(a,s,c,Xt(Mr(Y,h,{...Ue,every:te,deep:ho.deep,under:1}),ae),l.tiers,{...Ue,every:te*1.3,deep:ho.deep,under:1},3)}}if(l.snag)return{trunk:Er(l.trunk,null,"furrowed",!1,!0),crown:null,cards:null,limbs:h?vw(l.trunk,h,zn.furrowed??0):null};let m=cm(a,a==="willow"?l.spheres.slice(0,l.spheres.length-l.curtain):l.spheres),S=fm(l,m),g=S.leafy,p=Pe&&S.heart.length?Xt(um(S.heart,Ie(24081+s*997+c*31)),m):null,x=a==="leaf"&&vm.has(c)?["plane","plane"]:[d.trunk,d.tex],E=a==="birch"?qc:d.tilt?(G,K,q,ae,re=0,Le=null)=>uo(G,K,q,ae,re,Le,d.tilt):uo,v=a==="birch",M=h?wm(l.trunk,g,h,zn[x[1]]??0,v?.85:null,Ie(32284+it.indexOf(a)*997+c*31),{plain:!v,limbs:!v}):null,w=Pt&&Zn.has(s)?Oa(s,c):null,A=Pe&&d.ends?{...ri,...d.ends}:null,_={},T=G=>A?Xt(g0(g,Ie(13313+s*997+c*31),Math.round(G*g.length),A,_),m):null,y=st&&Zn.has(s)?{...fi,into:fi.into*jn[yn(s)].core*.55}:fi,C=(G,K)=>{let q=d.boughs?iw(l.trunk,g,zn[x[1]]??0,K,K?fi:y):null;return q?Xe([G,q]):G},D=v?aw(l.trunk,g,x):C(Er(l.trunk,...x),!1),I=M?.geometry&&!v?C(Er(l.trunk,...x,!0),!0):null,L=(G,K)=>B0(Yc(G,p),G?T(K):null,zt(a,c),A?.picture??zt(a,c)),N=G=>st?B0(Yc(G,p),null,zt(a,c),A?.picture??zt(a,c)):L(G,A?.close??0),B=l.shell&&!l.tall,O=G=>B?G:ef(s,G);Pe&&d.drawn&&E(g,d.drawn.cards,d.drawn.size,u,d.fill||0);let $=d.drawn?Ie(7855+s*997+c*31):u;return Ew({trunk:D,trunkNear:I,crown:Go(Da(Pe?g:m,u,!0,Pe?d.crownDetail??I0:2,Pe?Na:null,Pe?U0:2),zt(a,c)),cards:Pe?Xt(E(g,d.cards,d.size,$,d.fill||0,S.drop),m):null,limbs:I?O0(D,M.geometry):M?.geometry??null,cardsClose:h?Xt(sw(O(g),E,La(Math.round((d.closeCards??d.cards)*(st?4.2:2.4)*(Zn.has(s)?Ha(s).cards:1))),_f(d.size*(st?.48:.64)*(Zn.has(s)?Ha(s).size:1)),h,d.fill||0,M.tips,S.drop,st&&s===ot.leaf?L1:0),m):null,core:(h||w)&&Zn.has(s)&&!v&&jn[yn(s)].core<1?Go(Da(O(g),h??w,!0,Pe?d.crownDetail??I0:2,Pe?Na:null,Pe?U0:2),zt(a,c)):null,cardsHeart:w?Xt(B?E(g,d.cards,d.size,w,d.fill||0,S.drop):E(ef(s,g),Math.max(3,Math.round(d.cards*Fa(s))),d.size*Qc(s),w,d.fill||0,S.drop),m):null,strands:a==="willow"?ww(l,u):null,blossom:Pe?l.gorse?br(uo(l.spheres.map(([G,K,q,ae])=>[G,K,q,ae*1.08]),tf.cards,tf.size,u),0):l.flowering?br(uo(Lm(l.spheres).map(([G,K,q,ae])=>[G,K,q,ae*1.12]),22,.65,u),0):s===ot.chestnut?xw(g,Ie(13258014+c*31)):s===ot.hawthorn?br(uo(g.map(([G,K,q,ae,re])=>[G,K,q,ae*1.1,re]),po.cards,po.size,Ie(18997+c*31)),0):null:null},L,A??ri,N)};for(let[a,s]of it.entries())for(let[l,c]of o[s].entries())s==="poplar"?(i(s,a,c,l),r[a].push(i(s,a,{...c,spheres:Mm(c.spheres,Ie(39937+l*31))},l,Ie(39938+l*31)))):r[a].push(i(s,a,c,l)),yield;for(let[a,s]of r.entries())s.forEach((l,c)=>[l.cards,l.cardsClose,l.cardsHeart].forEach(f=>hi(f,zt(it[a],c)))),yield;return r}var rw=1,Fa=e=>(Lr.has(e)?pi.coreCardsOf[e]??pi.coreCards:Ha(e).cards)*rw,Oa=(e,n)=>Ie(322087+e*997+n*31),Qc=e=>jn[yn(e)].core<1?Ha(e).size:1,F0={rings:2,sides:4},hn=st?{tip:5,fork:3,small:1.4,out:[.8,.98],leaves:.5,back:.4}:{tip:3,fork:2,small:1.4,out:[.72,.9],leaves:.35,back:0},fi={most:4,below:[2.4,4.2],thick:.5,tip:.32,into:.85,least:.3};function iw(e,n,t,o=!1,r=fi){if(!n.length)return null;let i=Math.min(...n.map(([,d,,h])=>d-h*.8)),a=n.filter(([d,h,m,S])=>Math.hypot(d,m)>S*.45&&h-S<i+2.5).map(d=>({l:d,a:Math.atan2(d[2],d[0])})).sort((d,h)=>d.a-h.a);if(!a.length)return null;let s=Math.min(r.most,a.length),l=Array.from({length:s},(d,h)=>a[Math.floor(h*a.length/s)].l),[c,f]=o?Ho.branch:[5,5],u=l.map(([d,h,m,S],g)=>{let p=Math.max(i*r.least,i-r.below[0]-(r.below[1]-r.below[0])*(g*.618%1)),x=Math.min(.95,p/e.height),E=Rn(e,x),v=[d,h-S*r.into,m],M=[E[0]+(v[0]-E[0])*.35,E[1]+(v[1]-E[1])*.7,E[2]+(v[2]-E[2])*.35],w=_=>[0,1,2].map(T=>(1-_)*(1-_)*E[T]+2*_*(1-_)*M[T]+_*_*v[T]),A=So(e,x)*r.thick;return St(w,_=>A*(1-(1-r.tip)*_),c,f,null,t,{under:_=>Wa(.45+.55*_)})});return Xe(u)}function O0(e,n){let t=Xe([e,n]);return t.userData.trunk=(e.index?e.index.count:e.attributes.position.count)/3,t}function aw(e,n,t){let o=wm(e,n,null,zn[t[1]]??0,.85,null,{plain:!0}).geometry,r=Er(e,...t);return o?Xe([r,o]):r}function wm(e,n,t,o,r,i,{plain:a=!1,limbs:s=!0}={}){let f=[],u=[],d=r==null?null:()=>r,h=(m,S,g,p,x,E,v)=>{let[M,w,A,_]=n[S];for(let T=0;T<x;T++){let y=g+(x>1?(T/(x-1)-.5)*2*p:0)+(i()-.5)*.6,C=E[0]+i()*(E[1]-E[0]),D=_*(hn.out[0]+i()*(hn.out[1]-hn.out[0])),I=Math.sqrt(1-C*C)*D,L=[M+Math.cos(y)*I,w+C*D,A+Math.sin(y)*I];f.push(St(wr(m,L),N=>Math.max(.008,v*(1-.7*N)),1,3,d,o)),u.push([...L,S])}};for(let[m,[S,g,p,x]]of n.entries()){let E=Kf(e,[S*1,g*1,p*1]);if(!E)continue;let{at:v,end:M,r0:w}=E;if(a){f.push(St(v,O=>Math.max(.025,w*(1-.75*O)),F0.rings,F0.sides,d,o));continue}s&&f.push(St(v,O=>Math.max(.025,w*(1-.75*O)),3,5,d,o));let A=v(.65),_=t()*Math.PI*2,T=[M[0]+Math.cos(_)*x*1*.6,M[1]+x*1*(.2+t()*.4),M[2]+Math.sin(_)*x*1*.6];f.push(St(O=>[0,1,2].map($=>A[$]+(T[$]-A[$])*O),O=>Math.max(.015,w*.4*(1-.7*O)),2,4,d,o));let y=v(.35),C=_+Math.PI*(.7+t()*.6),D=[M[0]+Math.cos(C)*x*1*.75,M[1]-x*1*(.15+t()*.25),M[2]+Math.sin(C)*x*1*.75],I=O=>[0,1,2].map($=>y[$]+(D[$]-y[$])*O+($===1?Math.sin(O*Math.PI)*x*.25:0));f.push(St(I,O=>Math.max(.015,w*.5*(1-.7*O)),3,4,d,o));let L=x*1<hn.small?1:0,N=Math.max(.012,w*.22);h(M,m,i()*Math.PI*2,Math.PI*(1-1/hn.tip),hn.tip-L,[.35,.85],N),h((O=>[0,1,2].map($=>A[$]+(T[$]-A[$])*O))(.55+i()*.3),m,_,.7,hn.fork-L,[0,.5],N*.8),h(I(.55+i()*.3),m,C,.7,hn.fork-L,[-.45,.1],N*.8)}return{geometry:f.length?Xe(f):null,tips:u}}function sw(e,n,t,o,r,i,a,s=null,l=0){let c=[];di=l;try{e.forEach((f,u)=>{let d=a.filter(S=>S[3]===u),h=Array.isArray(t)?t[u]:t,m=d.length?Math.max(1,Math.round(h*hn.leaves/d.length)):0;c.push(n([f],h-m*d.length,o,r,i,s?(S,g,p,x)=>s(u,g,p,x):null)),m&&c.push(lw(f,d,m,o,r))})}finally{di=0}return Xe(c)}function lw(e,n,t,o,r){let[i,a,s,l]=e,c=[];for(let[f,u,d]of n)for(let h=0;h<t;h++){let m=o*l*(.7+r()*.45),S=hn.back?.6:1.4,g=new j(f+(r()-.5)*m*S,u+(r()-.5)*m*Math.min(1,S),d+(r()-.5)*m*S);hn.back&&g.lerp(new j(i,a,s),hn.back*(h+.3)/t);let x=g.clone().sub(new j(i,a,s)).normalize().clone().add(new j(r()-.5,r()-.5,r()-.5).multiplyScalar(.9)).normalize(),E=new It(m,m),v=new Bt().setFromUnitVectors(new j(0,0,1),x);v.multiply(new Bt().setFromAxisAngle(new j(0,0,1),ff(v,g,[0,0],r()))),E.applyQuaternion(v),E.translate(g.x,g.y,g.z);let M=E.attributes.position,w=E.attributes.normal;for(let A=0;A<M.count;A++){let _=new j(M.getX(A)-i,M.getY(A)-a,M.getZ(A)-s).normalize();w.setXYZ(A,_.x,_.y,_.z)}c.push(E)}return mn(Xe(c),c.length,r,{low:3,high:8.5})}var Xa={more:1.6},vi=Pt&&!!Bn(Yt("effects",{}),dt).fineleaves,La=e=>vi?Math.max(1,Math.round(e*Xa.more)):e,_f=e=>vi?e/Math.sqrt(Xa.more):e,Fn={cards:{ultra:{end:18,side:12,inner:8,size:.8},high:{end:11,side:7,inner:5,size:1}},out:.5,inner:.8,under:.86,coreCards:.6,coreSize:1.15,birch:{cards:{ultra:{end:25,side:17,inner:12,size:.46},high:{end:20,side:14,inner:10,size:.62}},coreCards:.55,coreSize:1.1},poplar:{cards:{ultra:{end:14,side:9,inner:7,size:.62},high:{end:9,side:6,inner:4,size:.78}},coreCards:.6,coreSize:1.15,style:"upright"},bush:{cards:{ultra:{end:7,side:5,inner:4,size:.36},high:{end:5,side:3,inner:3,size:.46}},coreCards:.7,coreSize:1.05,style:"shell"},willow:{cards:{ultra:{end:5,side:4,inner:3,size:.62},high:{end:4,side:3,inner:2,size:.78}},coreCards:.65,coreSize:1.1,style:"curtain"},small:{cards:{ultra:{end:12,side:8,inner:6,size:.5},high:{end:8,side:5,inner:4,size:.62}},coreCards:.62,coreSize:1.12}},pi={cards:{ultra:{end:7,side:4,inner:4,size:1.15},high:{end:4,side:3,inner:3,size:1.4}},coreCards:.7,coreCardsOf:{[ot.scots]:.8,[ot.column]:.95}},Ka=e=>e==="conifer"?pi:Fn[e]??Fn,cw=(e="broad")=>{let n=Ka(e).cards[st?"ultra":"high"];return vi?{...n,end:La(n.end),side:La(n.side),inner:La(n.inner),size:_f(n.size)}:n},Ha=e=>{let n=Ka(yn(e));return{cards:n.coreCards,size:n.coreSize}},Ra={};function Jc(e="broad"){if(Ra[e])return Ra[e];let n=ns(e),t=cw(e),o=jn[e].radius,r=e==="birch",i=e==="conifer",a=e==="snag",s=zn[r?"birch":i?"plates":"furrowed"]??0,l=n.map(f=>{let[u,d,h]=f.branch,m=p=>[0,1,2].map(x=>(1-p)*(1-p)*u[x]+2*p*(1-p)*d[x]+p*p*h[x]),S=r?()=>.85:null,g=[St(m,p=>o.base+(o.tip-o.base)*p,3,r||a?3:4,S,s)];for(let[p,x]of f.twigs)g.push(St(wr(p,x),E=>o.twig+(o.twigTip-o.twig)*E,1,3,S,s));return Xe(g)}),c=a?{}:Tm(e,t,bm[e]??65372);for(let f of Object.values(c))for(let u of f)lc(u);return Ra[e]={bark:l,leaves:c},Ra[e]}var bm={birch:728924,conifer:790364,poplar:40796,bush:745308,willow:16220,small:5922652};function Tm(e,n,t){let o=new Set;for(let s of Ko)if(yn(s)===e)for(let l=0;l<Pr()[it[s]].length;l++)o.add(zt(it[s],l));let r=e==="birch"?"cloud":Ka(e).style??"shell",i=H0.sorts.includes(e)?H0:null,a=ns(e).map((s,l)=>e==="conifer"?hw(s,n,Ie(t+l*131)):r==="curtain"?dw(s,n,Ie(t+l*131)):uw(s,nn[e]?.tilt?{...n,tilt:nn[e].tilt}:n,Ie(t+l*131),r,i));return Object.fromEntries([...o].map(s=>[s,a.map(l=>hi(Object.assign(l.clone(),{userData:{}}),s))]))}var vf=(e,n,t)=>e.counts?e.counts[n]??0:n===0?e.end:n===t-1?e.inner:e.side,fw={mid:{counts:[3,2,2,1],grow:1.2,spread:[.15,.65],bush:{counts:[2,1,1,1],grow:1},willow:{counts:[2,1,1,0]},conifer:{counts:[2,1,1,1],grow:1}},far:{counts:[1,1,0,0],grow:1.25,spread:[0,.35],willow:{counts:[1,1,0,0],grow:1.2},conifer:{counts:[1,1,0,0],grow:1.1}}},ya={};function Ba(e,n="mid"){let t=`${e}:${n}`;if(ya[t])return ya[t];let o=fw[n],r=o[e]??{},i=Ka(e).cards.high,a=r.grow??o.grow,s={counts:r.counts??o.counts,spread:r.spread??o.spread,size:i.size*a};return ya[t]={leaves:e==="snag"?{}:Tm(e,s,((bm[e]??65372)^(n==="far"?4002:1053))>>>0)},ya[t]}var H0={sorts:["broad","small"],share:.4,along:[.3,.92],tight:.5,end:.8};function uw(e,n,t,o="shell",r=null){let i=o==="cloud",a=o==="upright",s=new j(...e.branch[0]),l=[],c=[],f=new j,u=new j,d=new j;e.clumps.forEach(([p,x,E,v],M)=>{let w=vf(n,M,e.clumps.length);f.set(p,x,E),d.copy(f).sub(s).normalize();for(let A=0;A<w;A++){let _=(A+.5)/w,T=Math.acos(1-2*_)+(t()-.5)*.4,y=A*2.39996+t()*.7,C=new j(Math.sin(T)*Math.cos(y),Math.cos(T),Math.sin(T)*Math.sin(y)),D=n.size*(.8+t()*.5),I=new It(D,i?D*(.8+t()*.3):D),L=new Bt().setFromUnitVectors(new j(0,0,1),C);L.multiply(new Bt().setFromAxisAngle(new j(0,0,1),ff(L,f,[s.x,s.z],t()))),n.tilt&&L.multiply(new Bt().setFromAxisAngle(new j(1,0,0),(Kc(M,A,p+E*3.7+x*1.3)*2-1)*n.tilt*(1-Math.max(0,C.y)**2))),I.applyQuaternion(L);let N=C.clone().multiplyScalar(v*(n.spread?n.spread[0]+(n.spread[1]-n.spread[0])*(i?Math.sqrt(t()):t()):i?.15+.85*Math.sqrt(t()):.3+t()*.7)).add(f);if(i&&(N.y=x+(N.y-x)*1.8),a&&(N.y=x+(N.y-x)*1.5),r){let $=Kc(M,A,p*1.7+x*.3+E*2.9);if($<r.share){let G=r.along[0]+(r.along[1]-r.along[0])*($/r.share);N.sub(f).multiplyScalar(r.tight).add(u.copy(s).lerp(f,G))}else M===0&&N.sub(f).multiplyScalar(r.end).add(f)}I.translate(N.x,N.y,N.z);let B=I.attributes.position,O=I.attributes.normal;for(let $=0;$<B.count;$++)i?u.set(B.getX($)-p,(B.getY($)-x)*.5+.45*v,B.getZ($)-E).normalize().lerp(d,Fn.out*.6).normalize():u.set(B.getX($)-p,B.getY($)-x,B.getZ($)-E).normalize().lerp(d,Fn.out).normalize(),O.setXYZ($,u.x,u.y,u.z);l.push(I),c.push(M)}});let h=mn(Xe(l),l.length,t,{low:3,high:8.5}),m=h.attributes.position,S=h.attributes.color,g=m.count/l.length;for(let p=0;p<m.count;p++){let[x,E,v]=e.clumps[c[Math.floor(p/g)]];f.set(x,E,v),d.copy(f).sub(s).normalize(),u.set(m.getX(p)-x,m.getY(p)-E,m.getZ(p)-v).normalize();let M=(Fn.inner+(1-Fn.inner)*(.5+.5*u.dot(d)))*(Fn.under+(1-Fn.under)*(.5+.5*u.y));S.setXYZ(p,S.getX(p)*M,S.getY(p)*M,S.getZ(p)*M)}return h}function dw(e,n,t){let o=new j(...e.branch[0]),r=[];return e.clumps.forEach(([i,a,s,l],c)=>{let f=vf(n,c,e.clumps.length),u=Math.atan2(s-o.z,i-o.x);for(let d=0;d<f;d++){let h=u+(d-(f-1)/2)*.45+(t()-.5)*.3,m=i+Math.cos(h)*l*(.3+t()*.5),S=s+Math.sin(h)*l*(.3+t()*.5),g=n.size*(.85+t()*.3),p=g*1.15,x=2+Math.floor(t()*2),E=a+l*(.4+t()*.4);for(let v=0;v<x;v++){let M=new It(g*(1-v*.12),p);M.translate(0,E-p/2,0),M.rotateY(-h+Math.PI/2);let w=l*.12*v;M.translate(m+Math.cos(h)*w,0,S+Math.sin(h)*w);let A=M.attributes.normal;for(let _=0;_<A.count;_++){let T=new j(Math.cos(h),.25,Math.sin(h)).normalize();A.setXYZ(_,T.x,T.y,T.z)}r.push(M),E-=p*.82}}}),mn(Xe(r),r.length,t,{low:.4,high:7})}function hw(e,n,t){let o=new j(...e.branch[0]),r=[],i=new j,a=new j;e.clumps.forEach(([u,d,h,m],S)=>{let g=vf(n,S,e.clumps.length);i.set(u-o.x,0,h-o.z).normalize();let p=Math.atan2(i.z,i.x);for(let x=0;x<g;x++){let E=n.size*(.8+t()*.4),v=new It(E,E*.8);v.rotateX(-Math.PI/2+.45+t()*.25),v.translate(0,0,E*.2),v.rotateY(-(p+(t()-.5)*1.1)+Math.PI/2);let M=t()*Math.PI*2,w=m*(n.spread?n.spread[0]+(n.spread[1]-n.spread[0])*Math.sqrt(t()):Math.sqrt(t()));v.translate(u+Math.cos(M)*w,d+(t()-.6)*m*.5,h+Math.sin(M)*w);let A=v.attributes.position,_=v.attributes.normal;for(let T=0;T<A.count;T++)a.set(A.getX(T)-o.x,0,A.getZ(T)-o.z).normalize(),a.y=.6,a.normalize(),_.setXYZ(T,a.x,a.y,a.z);r.push(v)}});let s=mn(Xe(r),r.length,t,{low:1,high:10}),l=s.attributes.position,c=s.attributes.color,f=Math.max(.001,...e.clumps.map(([u,,d])=>Math.hypot(u-o.x,d-o.z)));for(let u=0;u<l.count;u++){let d=Math.min(1,Math.hypot(l.getX(u)-o.x,l.getZ(u)-o.z)/f),h=Fn.inner+(1-Fn.inner)*d;c.setXYZ(u,c.getX(u)*h,c.getY(u)*h,c.getZ(u)*h)}return s}function ef(e,n){return Zn.has(e)?n.map(([t,o,r,i,a])=>[t,o,r,i*jn[yn(e)].core,a]):n}var kc=new Map;function Am(e,n,t,o,r){let i=yn(e.kind),a=jn[i],s=Pr()[n][e.shape],l={close:[],near:[],far:[]};if(i==="snag"){let x=Jc(i).bark;for(let E of Zf(s,e.seed))l.near.push({role:"trunk",geometry:x[E.kit],matrix:e.matrix.clone().multiply(new Gt().fromArray(E.matrix)),color:t.color,key:t.key});return l}let c=s.tiers?s.tiers.map(([x,,E,v,M])=>[v,E,M,x]):Xf(s),f=`${e.kind}:${e.shape}`;kc.has(f)||kc.set(f,Rm(c));let u=kc.get(f),d=zt(n,e.shape),h=r?Jc(i):null,m=Ba(i,"mid").leaves[d],S=Ba(i,"far").leaves[d],g=new Gt,p=i==="conifer"?qf({trunk:s.trunk,tiers:s.tiers,plates:pf(s)},e.seed,{kind:e.kind,toward:e.open}):Yf({trunk:s.trunk,dome:c},e.seed,{kind:e.kind,toward:e.open});for(let x of p){let E=e.matrix.clone().multiply(g.fromArray(x.matrix)),[v,M,w]=x.clumps[0],A=ym(u,v,M,w),[_,T,y]=u.tints?Cm(u,v,M,w):[1,1,1],C=1+x.shade*a.shade.light,D=x.shade*a.shade.warm,I=o.color.clone();I.setRGB(I.r*A*_*C*(1+D),I.g*A*T*C,I.b*A*1.03*y*C*(1-D)),h&&(l.close.push({role:"limbs",geometry:h.bark[x.kit],matrix:E,color:t.color,key:t.key}),l.close.push({role:"cardsClose",geometry:h.leaves[d][x.kit],matrix:E,color:I,key:o.key})),l.near.push({role:"cards",geometry:m[x.kit],matrix:E,color:I,key:o.key}),l.far.push({role:"far",geometry:S[x.kit],matrix:E,color:I,key:o.key})}return l}var ho={arms:[5,9],reach:[.72,.88],cards:{ultra:{every:1/3,grow:.6},high:{every:1/2,grow:.72}},deep:[.3,.78]},pw=()=>{let e=ho.cards[st?"ultra":"high"];return vi?{...e,every:e.every/Xa.more,grow:_f(e.grow)}:e};function mw(e){let n=[0];for(let o=1;o<e.length;o++)n.push(n[o-1]+Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1],e[o][2]-e[o-1][2]));let t=n.at(-1)||1;return o=>{let r=Math.min(1,Math.max(0,o))*t,i=1;for(;i<e.length-1&&n[i]<r;)i++;let a=(r-n[i-1])/(n[i]-n[i-1]||1);return[0,1,2].map(s=>e[i-1][s]+(e[i][s]-e[i-1][s])*a)}}var wr=(e,n)=>t=>[0,1,2].map(o=>e[o]+(n[o]-e[o])*t);function gw(e,n,t){let{trunk:o,tiers:r}=e,i=[],a=Rn(o,1);for(let[s,l,c,f,u]of r){let d=c-l*.3,h=!e.plates&&d<=a[1]?Rn(o,Math.max(0,d/o.height)):[f,d,u],m=Math.round(Math.min(ho.arms[1],Math.max(ho.arms[0],s*2.4))),S=n()*Math.PI*2,g=Math.min(.09,.03+s*.018);for(let p=0;p<m;p++){let x=S+p/m*Math.PI*2+(n()-.5)*.5,E=s*(ho.reach[0]+n()*(ho.reach[1]-ho.reach[0])),v=[f+Math.cos(x)*E,d-l*(.1+n()*.1),u+Math.sin(x)*E],M=[h[0]+(v[0]-h[0])*.45,Math.max(h[1],v[1])+l*.08,h[2]+(v[2]-h[2])*.45],w=A=>[0,1,2].map(_=>(1-A)*(1-A)*h[_]+2*A*(1-A)*M[_]+A*A*v[_]);if(i.push(St(w,A=>Math.max(.012,g*(1-.8*A)),2,3,null,t)),n()<.7){let A=w(.5),_=x+(n()<.5?-1:1)*(.5+n()*.4),T=E*.35;i.push(St(wr(A,[A[0]+Math.cos(_)*T,A[1]-l*.06,A[2]+Math.sin(_)*T]),y=>Math.max(.01,g*.45*(1-.7*y)),1,3,null,t))}}}return Xe(i)}function _w(e,n){let{trunk:t,tiers:o}=e;if(e.plates)return null;let r=Rn(t,1),i=o.reduce((c,f)=>f[2]+f[1]*.5>c[2]+c[1]*.5?f:c),a=[r,...[...o].sort((c,f)=>c[2]-f[2]).filter(c=>c[2]>r[1]+.3).map(([,,c,f,u])=>[f,c,u])],s=i[2]+i[1]*.2;if(s>a.at(-1)[1]+.3&&a.push([i[3],s,i[4]]),a.length<2)return null;let l=So(t,1);return St(mw(a),c=>Math.max(.02,l*(1-.85*c)),Math.max(2,(a.length-1)*2),6,null,n)}function vw(e,n,t){let o=[];for(let s of e.branches){let l=n()<.6?2:1;for(let c=0;c<l;c++){let f=.55+n()*.3,u=Eo(e,s,f),d=s.b+(n()-.5)*1.6,h=s.len*(.18+n()*.12),m=[u[0]+Math.cos(d)*h*.6,u[1]+h*(.6+n()*.35),u[2]+Math.sin(d)*h*.6],S=Mo(s,f)*.55;o.push(St(wr(u,m),g=>Math.max(.012,S*(1-.75*g)),2,4,null,t))}}let r=3+Math.floor(n()*3);for(let s=0;s<r;s++){let l=.15+n()*.6,c=Rn(e,l),f=n()*Math.PI*2,u=So(e,l),d=u+.15+n()*.3;o.push(St(wr(c,[c[0]+Math.cos(f)*d,c[1]+d*(.2+n()*.4),c[2]+Math.sin(f)*d]),h=>u*.35*(1-.5*h),2,5,null,t))}let i=Rn(e,1),a=3+Math.floor(n()*3);for(let s=0;s<a;s++){let l=s/a*Math.PI*2+n()*.6,c=[i[0]+Math.cos(l)*e.r1*.6,i[1]-.15,i[2]+Math.sin(l)*e.r1*.6],f=.2+n()*.3;o.push(St(wr(c,[c[0]+Math.cos(l)*.06,c[1]+f,c[2]+Math.sin(l)*.06]),u=>Math.max(.006,e.r1*.35*(1-u)),2,3,null,t))}return Xe(o)}var ko={heart:.62,under:.72,round:.5,patch:.09};function Rm(e){let n=0,t=0,o=0;for(let[l,c,f]of e)n+=l/e.length,t+=c/e.length,o+=f/e.length;let r=0,i=1/0,a=-1/0;for(let[l,c,f,u]of e)r=Math.max(r,Math.hypot(l-n,c-t,f-o)+u),i=Math.min(i,c-u),a=Math.max(a,c+u);let s=ko.patch&&e.length>1?e.map(([l,c,f])=>{let d=(Math.abs(Math.sin(l*12.9898+c*78.233+f*37.719)*43758.5453)%1*2-1)*ko.patch;return[1+d*1.2,1+d*.5,1-d*1.4]}):null;return{cx:n,cy:t,cz:o,reach:r,lo:i,hi:a,tints:s,dome:e}}function ym(e,n,t,o){let r=Math.min(1,Math.hypot(n-e.cx,t-e.cy,o-e.cz)/(e.reach||1)),i=Math.min(1,Math.max(0,(t-e.lo)/(e.hi-e.lo||1)));return(ko.heart+(1-ko.heart)*r**1.5)*(ko.under+(1.08-ko.under)*i)}function Cm(e,n,t,o){let r=0,i=1/0;for(let a=0;a<e.dome.length;a++){let s=e.dome[a],l=s[3]||1,c=n-s[0],f=t-s[1],u=o-s[2],d=(c*c+f*f+u*u)/(l*l);d<i&&(i=d,r=a)}return e.tints[r]}function Xt(e,n){if(!e||!n.length)return e;let t=Rm(n),o=e.attributes.position,r=e.attributes.color;for(let a=0;a<o.count;a++){let s=ym(t,o.getX(a),o.getY(a),o.getZ(a));r.setXYZ(a,Math.min(1,r.getX(a)*s),Math.min(1,r.getY(a)*s),Math.min(1,r.getZ(a)*s*1.03))}if(t.tints)for(let a=0;a<o.count;a++){let[s,l,c]=Cm(t,o.getX(a),o.getY(a),o.getZ(a));r.setXYZ(a,Math.min(1,r.getX(a)*s),Math.min(1,r.getY(a)*l),Math.min(1,r.getZ(a)*c))}let i=e.attributes.normal;if(i){let a=new j,s=new j;for(let l=0;l<o.count;l++)s.set(o.getX(l)-t.cx,o.getY(l)-t.cy,o.getZ(l)-t.cz).normalize(),a.set(i.getX(l),i.getY(l),i.getZ(l)).lerp(s,ko.round).normalize(),i.setXYZ(l,a.x,a.y,a.z)}return e}function br(e,n,t=128*wn){if(!e||e.userData.blossomCell!=null)return e;let o=e.attributes.uv,r=.5/t;for(let i=0;i<o.count;i++)o.setX(i,(n+r+o.getX(i)*(1-2*r))/cf);return o.needsUpdate=!0,e.userData.blossomCell=n,e}var Ya={most:80,apart:.6,from:.05,out:st?.88:1.04,height:.66,width:.36,sunk:.24,lean:.3,share:.8,pink:.14,depth:.25};function xw(e,n){let t=Ya,o=[];for(let[h,m,S,g,p]of e){let x=Math.max(10,Math.round(g*g*9));for(let E=0;E<x;E++){let v=t.from+(1-t.from)*((E+n())/x),M=E*2.39996+n()*.8,w=Math.sqrt(Math.max(0,1-v*v)),A=[w*Math.cos(M),v,w*Math.sin(M)],[_,T,y]=mr(p,A[0]*g*t.out,A[1]*g*t.out,A[2]*g*t.out),C=[h+_,m+T,S+y];e.some(([D,I,L,N])=>(D!==h||I!==m||L!==S)&&Math.hypot(C[0]-D,C[1]-I,C[2]-L)<N*.98)||o.push({at:C,dir:A,pick:n()})}}o.sort((h,m)=>h.pick-m.pick);let r=[],i=Math.round(t.most*Math.min(4,Math.max(1,e.length/19)));for(let h of o){if(r.length>=i)break;r.every(m=>Math.hypot(m.at[0]-h.at[0],m.at[1]-h.at[1],m.at[2]-h.at[2])>=t.apart)&&r.push(h)}if(!r.length)return null;let a=new j(0,1,0),s=[];for(let{at:h,dir:m}of r){let S=.8+n()*.4,g=new j(m[0],0,m[2]),p=g.lengthSq()>1e-6,x=p?Math.atan2(m[0],m[2])+(n()-.5)*.9:n()*Math.PI*2,E=p?new j().crossVectors(a,g.normalize()):new j(1,0,0),v=new Bt().setFromAxisAngle(E.normalize(),t.lean*(1-m[1])+(n()-.5)*.25),M=new It(t.width*S,t.height*S);M.translate(0,t.height*S*.5-t.sunk,0),M.rotateY(x),M.applyQuaternion(v),M.translate(h[0],h[1],h[2]),M.setAttribute("color",new Oe(new Float32Array(M.attributes.position.count*3).fill(1),3)),s.push(M)}let l=Xe(s),c=l.attributes.normal,f=l.attributes.position,u=new j;for(let h=0;h<f.count;h++){let[m,S,g]=Sw(e,f.getX(h),f.getY(h),f.getZ(h));u.set(f.getX(h)-m,f.getY(h)-S,f.getZ(h)-g).normalize(),c.setXYZ(h,u.x,u.y,u.z)}Xt(l,e);let d=l.attributes.color;for(let h=0;h<d.count;h++)d.setXYZ(h,Math.pow(d.getX(h),t.depth),Math.pow(d.getY(h),t.depth),Math.pow(d.getZ(h),t.depth));return br(l,1)}var Sw=(e,n,t,o)=>e.reduce((r,i)=>Math.hypot(n-i[0],t-i[1],o-i[2])-i[3]<Math.hypot(n-r[0],t-r[1],o-r[2])-r[3]?i:r,e[0]);function Ew(e,n,t,o=null){return e.cards&&(e.cards=n(e.cards,t.near)),e.cardsHeart&&(e.cardsHeart=n(e.cardsHeart,t.near)),e.cardsClose&&(e.cardsClose=o?o(e.cardsClose):n(e.cardsClose,t.close)),e}function B0(e,n,t,o){if(!e||!n)return e;hi(e,t),hi(n,o),Ua(e),R1(Ua(n),o);let r=Xe([e,n]);return r.userData.atlas=t,r.userData.cardCorners=e.attributes.position.count,r}var po={cards:5,size:.36,may:.9,pink:.12,haws:.55,autumn:.85,dull:.5};function Mw(e,n,t){if(e===ot.chestnut){let o=Ie(n^13258014);return{color:Pm(o),on:(t==="summer"||t==="spring")&&o()<Ya.share}}if(e===ot.hawthorn){let o=Ie(n^18997),r=new ye;return t==="spring"?(o()<po.pink?r.setHSL(.94+o()*.03,.5,.82):r.setHSL(.14,.2+o()*.15,.93),{color:r,on:o()<po.may}):(r.setHSL((.985+o()*.03)%1,.62+o()*.12,(.36+o()*.07)*po.dull),{color:r,on:o()<(t==="autumn"?po.autumn:po.haws)})}return null}function Pm(e,n=new ye){return e()<Ya.pink?n.setHSL(.96+e()*.02,.45+e()*.1,.84+e()*.04):n.setHSL(.13+e()*.03,.15+e()*.15,.95+e()*.03)}function Lm(e){let n=e.reduce((t,o)=>t+o[1],0)/e.length;return e.filter(t=>t[1]>=n-.05)}function ww(e,n){let t=[],o=e.spheres.slice(0,e.spheres.length-e.curtain);for(let[r,i,a,s]of o){let l=Math.atan2(a,r),c=7;for(let f=0;f<c;f++){let u=l+(f-(c-1)/2)*.24+(n()-.5)*.2,d=r+Math.cos(u)*s*(.5+n()*.28),h=a+Math.sin(u)*s*(.5+n()*.28),m=i+s*(.2+n()*.35),S=m-(.4+n()*.45),g=n()<.4?S*(.28+n()*.3):S,p=m-g;if(g<1.2)continue;let x=.95+n()*.5,E=new It(x,g,1,5),v=E.attributes.position,M=s*(.18+n()*.3);for(let T=0;T<v.count;T++){let y=v.getY(T)/g+.5;v.setX(T,v.getX(T)*(.82+.35*y)),v.setZ(T,Math.sin((1-y)*Math.PI*.55)*M)}E.translate(0,(m+p)/2,0),E.rotateY(-u+Math.PI/2),E.translate(d,0,h);let w=E.attributes.uv,A=Math.max(2,g/.9);for(let T=0;T<w.count;T++)w.setY(T,w.getY(T)*A);let _=E.attributes.normal;for(let T=0;T<v.count;T++){let y=new j(v.getX(T),.25,v.getZ(T)).normalize();_.setXYZ(T,y.x,y.y,y.z)}t.push(E)}}return t.length?mn(Xe(t),t.length,n,{low:.4,high:7}):null}var Zt={cardShare:.25,cardGrow:1.9,birchGrow:1.8,pineEvery:3,pineGrow:1.5,sides:6,rings:3};function G0(e,n,t,o=ot[e],r=0){let i=nn[e],a=zn[i.tex??"furrowed"]??0,s=e==="birch"||e==="beech"?mm:Wa,l=(N,B,O,$=1.05,G=s)=>St(K=>Rn(N,K),K=>So(N,K)*$,B,O,null,a,{under:G});if(n.snag){let N=n.trunk.branches.map(B=>St(O=>Eo(n.trunk,B,O),O=>Mo(B,O)*1.2,1,4,null,a));return{trunk:Xe([l(n.trunk,Zt.rings,Zt.sides,1.1,null),...N]),crown:null,cards:null}}let c=!!n.big,[f,u]=c?[2,3]:[Zt.rings,Zt.sides],d=n.trunk.branches.filter(N=>N.stem).map(N=>St(B=>Eo(n.trunk,N,B),B=>Mo(N,B)*1.05,f,u,null,a,{under:s})),h=d.length?Xe([l(n.trunk,f,u),...d]):l(n.trunk,f,u);if(hf(e)){let N=n.tiers.map(([O,,$,G,K])=>[G,$,K,O]),B={trunk:h,crown:Go(Vc(n.tiers,t,Zt.sides,!0),i.texture),cards:Pe?Xt(Mr(n.tiers,t,{every:Zt.pineEvery,grow:Zt.pineGrow}),N):null};if(Pt&&Lr.has(o)&&!pf(n)){let O=Oa(o,r),$=Ri(n.tiers,o);B.crownHeart=Go(Vc($,O,Zt.sides,!0),i.texture),B.cardsHeart=Xt(Mr($,O,{every:Zt.pineEvery/Fa(o),grow:Zt.pineGrow}),N)}return B}let m=i.drawn??i,S=c?Math.round((m.cards??12)*k0.cardShare):Math.max(3,Math.round((m.cards??12)*Zt.cardShare*(n.fewer??1))),g=c?k0.cardGrow:Zt.cardGrow,p=e==="willow"?n.curtain??0:0,x=cm(e,n.spheres.slice(0,n.spheres.length-p)),E=n.spheres.slice(n.spheres.length-p),v=fm(n,x),M=v.leafy,w=Pe&&v.heart.length?Xt(um(v.heart,Ie(24082+o*997+r*31)),x):null,A=(N,B,O=t)=>uo(N,B,m.size*g*(O===t?1:Qc(o)),O,i.fill||0,N===M?v.drop:null,i.tilt??0),_=Pe?Yc(Xt(e==="birch"?qc(n.spheres,S+1,m.size*Zt.birchGrow,t):E.length?Xe([A(M,S),A(E,Math.max(2,S>>1))]):A(M,S),x),w):null,T=e==="birch"&&Pe?null:Go(Da(Pe?[...M,...E]:n.spheres,t,!0,Pe?0:1,Pe?Na:null),zt(e,r));if(!Pt||!Zn.has(o)||c)return{trunk:h,crown:T,cards:_};if(n.shell&&!n.tall)return{trunk:h,crown:T,cards:_,cardsHeart:_,crownHeart:T};let y=Oa(o,r),C=ef(o,M),D=Math.max(2,Math.round(S*Fa(o))),I=Xt(e==="birch"?qc(C,D+1,m.size*Zt.birchGrow*Qc(o),y):E.length?Xe([A(C,D,y),A(E,Math.max(2,S>>1),y)]):A(C,D,y),M),L=e==="birch"||jn[yn(o)].core>=1?null:Go(Da([...C,...E],y,!0,0,Na),zt(e,r));return{trunk:h,crown:T,cards:_,cardsHeart:I,crownHeart:L}}var k0={cardShare:.45,cardGrow:1.45},pn=null;function xf(){return pn??=xm("low tree shapes",Dm),pn}function Dm(){return gf(Im())}function*Im(){let e=Ie(4004),n=Ie(4005),t=Ie(4006),o=Pr(),r=[];for(let[i,a]of it.entries())r.push(o[a].map((s,l)=>{let c=G0(a,s,mf(i,l,[e,n,t],64176),i,l);if(a!=="poplar")return c;let f=Mm(s.spheres,Ie(39937+l*31));return G0(a,{...s,spheres:f,fewer:s.spheres.length/f.length},Ie(39939+l*31),i,l)})),yield;return r.forEach((i,a)=>i.forEach((s,l)=>[s.cards,s.cardsHeart].forEach(c=>hi(c,zt(it[a],l))))),Pe&&o.bush.forEach((i,a)=>{i.big&&i.gorse?r[ot.bush][a].blossom=br(uo(i.spheres.map(([s,l,c,f])=>[s,l,c,f*1.08]),Ca.cards,Ca.size*tf.size/.65,Ie(45327+a*31)),0):i.big&&i.flowering&&(r[ot.bush][a].blossom=br(uo(Lm(i.spheres).map(([s,l,c,f])=>[s,l,c,f*1.12]),Ca.cards,Ca.size,Ie(45327+a*31)),0))}),r}var Ca={cards:8,size:1.1},tf={cards:34,size:.3};function z0(e,n,t){let o=[["far",n.trunk,e.matrix,new ye(gt[nn[t].bark]),"bark"]];if(n.cards){n.crown&&o.push(["far",n.crown,e.matrix,e.color.clone().multiplyScalar(uf(t)),"crown"]);let r=zt(t,e.shape);o.push(["far",n.cards,e.matrix,_i(e.color,r),Ar(r)])}else n.crown&&o.push(["far",n.crown,e.matrix,e.color,"crown"]);return n.blossom&&e.flowers!==!1&&o.push(["far",n.blossom,e.matrix,e.blossom,"blossom"]),o}var go=!0;function GP(e){go=!!e}function kP(){return go}var[_o,nf,V0,W0]=[na,Gl,mh,gh].map(e=>Nt?ph(e):e),vo=_o[dt];Sn(2,"3D trees to 220 m",e=>vo=e?_o.medium:_o.high,{of:"high"});var Ga=()=>!Nt&&!!vh[dt]&&vo===_o[dt];function zP(){return Ga()}var Sf=new Set;function VP(e){return e&&(Sf.add(e),e.visible=!Td(),e)}Sn(1.5,"no neighbour trees",e=>{Ad(e);for(let n of Sf)n.visible=!e},{of:"high"});var Um=!1,qa=!1,Ef=()=>!Pt||Um?0:st&&!qa?nf.ultra:nf.high,bw=()=>Ef()?st&&!qa?V0.ultra:V0.high:0,Tw=()=>st&&!qa?W0.ultra:W0.high,Aw=()=>!Nt&&st&&!!_h.ultra&&Ef()===nf.ultra;Sn(2,"close-up trees to 45 m",e=>qa=e,{of:"ultra"});Sn(.75,"no close-up trees",e=>Um=e,{of:"high"});Sn(2,"simpler far trees",e=>{vo=e?_o.standard:_o.medium});Sn(2.6,"3D trees only near the shot",e=>{vo=e?_o.least:_o.standard});var Za=.2;function $0(e,n="cards"){let t=Ar(e)==="leaves"?[Ke.cols,Ke.rows]:[1,1];return em({map:$c(e),vertexColors:!0,alphaToCoverage:!0,alphaTest:Za},n,t)}function WP(e,n={}){return yr(Rw(e,n))}function*Rw(e,{groundY:n=()=>0,seed:t=11,shadows:o=!0,forms:r=null,farOnly:i=!1,front:a=null,own:s=null,facing:l=null}={}){let c=new al,f=Pe,u=i?null:$a(),d=i?xf():null,h=new Bt,m=new Bt,S=new j(0,1,0),g=new j,p=[],x=Jp(e),E=(w,A)=>{let _=r?.[A]??jf(w),[T,y]=w,C=Number.isInteger(_.shape)?_.shape%((i?d:u)[_.kind]?.length??Bf):0;h.setFromAxisAngle(S,_.yaw??0),m.setFromAxisAngle(g.set(Math.cos(_.leanA??0),0,Math.sin(_.leanA??0)),_.lean??0);let D=new Gt().compose(new j(T,n(T,y)-.2,y),m.clone().multiply(h),new j(_.w*(_.sx??1),_.h,_.w*(_.sz??1))),I=gm(_.thick??1),L=_.seed??os([T,y]),N=Ti(_.kind,_.shape),B=N&&Wf(_.kind,_.shape),O=Bo(B?"gorse":N?"scrub":it[_.kind]??"leaf",Ie(L^29095)),$=Ie(L^2317)();if((_.kind===ot.leaf||_.kind===ot.oak)&&$<O1.share&&(O=Bo("accent",Ie(L^11325015))),Un&&H1.has(_.kind)){let se=Ie(L^24229),ke=se();ke<Un.turn?O=Bo("autumn",se):ke<Un.turn+Un.brown?O=Bo("dead",se):_c(O,"leaves")}let G=O.clone().offsetHSL(Q1*(I-D0),f?0:.1,j1*(D0-I)),K=e0(Qp(T,y),x[A]);G.offsetHSL(K.hue,K.sat,K.light);let q=Mw(_.kind,L,Un?.name??"summer"),ae=q?q.color:Bo("bush",Ie(L^11601232),new ye,B?B1:N?G1:pm),re=!q||q.on,Le=i?null:u[_.kind]?.[C],Ue=Le?[Le.crown,Le.cards,Le.cardsHeart,Pe?Le.strands:null,_.kind===ot.chestnut||_.kind===ot.hawthorn?null:Le.blossom,Le.crown?null:Le.trunk]:[],He=Le?Ue.map(se=>df(se)):[{r:.65,y:.9}],Y=!!Le&&!(Pt&&Ko.has(_.kind)),te={r:Math.max(0,...He.map(se=>se.r)),y:Math.max(0,...He.map(se=>se.y)),...Y?{hull:Ue.flatMap(se=>se?[..._m(se)]:[])}:{}},xe=Qf(_,te),Ne=n(T,y)-.2;return p.push({x:T,z:y,kind:it[_.kind],width:_.w??1,seed:L}),{kind:_.kind,shape:C,matrix:D,color:G,thick:I,blossom:ae,flowers:re,seed:L,open:_.open??null,crown:{x:T,z:y,r:xe.r,top:Ne+xe.top},height:xe.top}},v=[];for(let[w,A]of e.entries())wt()&&(yield"the trees placed"),v.push(E(A,w));if(!i&&Pt&&In.on[dt]&&go){let w=Sh(Float32Array.from(v.flatMap(A=>[A.crown.x,A.crown.z,A.height,A.crown.r])),{facing:l});v.forEach((A,_)=>A.buried=w[_]===1)}c.userData.crowns=v.map(w=>w.crown),c.userData.bushes=v.filter(w=>w.kind===ot.bush).map(w=>w.crown),c.userData.kinds={};for(let w of v)c.userData.kinds[it[w.kind]]=(c.userData.kinds[it[w.kind]]??0)+1;let M={leafMat:q1(new Ln({color:f?10135696:14476752,vertexColors:!0,...f?{side:jt}:{}}),f),cardMats:{leaves:$0("leaf"),willow:$0("willow","strands"),blossom:em({map:lm(),vertexColors:!0,alphaToCoverage:!0,alphaTest:Za})}};for(let w of Object.values(M.cardMats))w.userData.seeThrough="leaves";return f&&(M.leafMat.userData.seeThrough="leaves"),i||go?yield*yw(c,v,u,M,o&&!i,i,a,s):Bw(c,v,u,M,o),Pe&&!i&&(c.userData.feet=yield*l0(p,n)),c}function Nm(e,n,t){let o=[["trunk",n.trunk,e.matrix,new ye(gt[nn[t].bark]),"bark"]];if(n.cards){t!=="birch"&&!hf(t)&&o.push(["crown",n.crown,e.matrix,e.color.clone().multiplyScalar(uf(t)),"crown"]);let r=zt(t,e.shape);o.push(["cards",n.cards,e.matrix,_i(e.color,r),Ar(r)]),Pe&&n.strands&&o.push(["strands",n.strands,e.matrix,e.color.clone().lerp(new ye(1,1,.9),.4),"willow"]),n.blossom&&e.flowers!==!1&&o.push(["blossom",n.blossom,e.matrix,e.blossom,"blossom"])}else n.crown&&o.push(["crown",n.crown,e.matrix,e.color,"crown"]);return o}function*yw(e,n,t,o,r,i=!1,a=null,s=null){let l=xf(),c=new Map,f=[];for(let h of n)wt()&&(yield"the trees' parts"),f.push(Vm(h,t,l,i));let u=[...new Set(n.map(h=>h.kind))],d=h=>h==="bark"?Fw():h==="crown"?o.leafMat:o.cardMats[h];for(let h of f)for(let m of i?h.far:wf(h)){let S=c.get(m.key);S||c.set(m.key,S={key:m.key,material:d(m.key),geometries:new Map,parts:[]}),S.geometries.has(m.geometry)||S.geometries.set(m.geometry,-1),S.parts.push(m)}for(let h of c.values()){let m=Lw(u).get(h.key),S=!!m&&[...h.geometries.keys()].every(x=>m.ids.has(x)),g=S?new Va(h.parts.length,m,h.material):Fm(h);if(S)for(let x of h.geometries.keys())h.geometries.set(x,m.ids.get(x));g.userData.role=(h.parts.find(x=>x.role!=="far")??h.parts[0]).role;let p=[];for(let x of h.parts){wt()&&(yield"the trees laid in their batches");let E=g.addInstance(h.geometries.get(x.geometry));g.setMatrixAt(E,x.matrix),g.setColorAt(E,x.color),g.setVisibleAt(E,i||kl(x.role,{boughs:!1},x)),x.mesh=g,x.id=E;let v=x.geometry.userData.leafEnds;v&&Mf(h.key)&&p.push({id:E,x:x.matrix.elements[12],y:x.matrix.elements[13],z:x.matrix.elements[14],ends:v})}g.onBeforeRender=r0,up(g,p),g.sortObjects=h.key==="crown"&&!Pe||st&&["trunk","crown","cards"].includes(g.userData.role),g.castShadow=r&&h.key!=="blossom",h.key==="leaves"&&(g.customDepthMaterial=y1()),h.key==="blossom"&&(g.userData.blossom=!0),h.key==="bark"&&(g.userData.trunk=!0),e.add(g)}i||(e.userData.detail=new af(e,n,f,a,s))}var Mf=e=>Pt&&e!=null&&e!=="bark"&&e!=="crown"&&e!=="willow"&&e!=="blossom";function Fm(e){let n=0,t=0;if(Mf(e.key))for(let r of e.geometries.keys())cc(r);if(e.key==="leaves")for(let r of e.geometries.keys())Ua(r);for(let r of e.geometries.keys())n+=r.attributes.position.count,t+=r.index?r.index.count:0;let o=new or(e.parts.length,n,Math.max(1,t),e.material);for(let r of e.geometries.keys())e.geometries.set(r,o.addGeometry(r));return o}var On=null,mi=new Set,X0=new Set,Om=new Set,Hm=!1,Xn=new Set,Bm=it.map((e,n)=>n);function*$P(e){Hm=!0;for(let t of e)Om.add(t);if(!On||!go)return!1;let n=yield*of(e);return gi.clear(),za(),n}var gi=new Map,Gm={stored:0,made:0};async function XP(e){let n=e.filter(r=>Xn.has(r)&&!gi.has(r));if(!n.length)return 0;let t=await Nc(dt,Yo(["tree shapes",Tr()]),"shapes").catch(()=>null);if(!t)return 0;let o=Tr();return Cw(t.kept.get(t.partKey("tree shapes",o)),t.kept.get(t.partKey("low tree shapes",o)),n)}function Cw(e,n,t){if(!Array.isArray(e))return 0;let o=i=>Array.isArray(i)?i.map(a=>Object.fromEntries(Object.entries(a).map(([s,l])=>[s,l?{...l,geometry:Pw(l.geometry)}:null]))):null,r=0;for(let i of t)!Xn.has(i)||!Array.isArray(e[i])||(gi.set(i,{near:o(e[i]),low:o(n?.[i])}),r++);return r}var Pw=e=>({...e,attributes:e.attributes.map(([n,t,...o])=>[n,t.slice(),...o]),index:e.index?e.index.slice():null});function KP(){let e=0;for(let{store:n}of On?.values()??[]){let t=n.geometry;for(let o of Object.values(t.attributes))e+=o.array.byteLength;t.index&&(e+=t.index.array.byteLength)}return e}function Lw(e=Bm){return On?e.some(n=>!mi.has(n))&&(yr(of(e)),za()):(On=new Map,yr(of([...Om,...e])),za()),On}function*of(e){let n=[...new Set(e)].filter(o=>it[o]!=null&&!mi.has(o));if(!n.length)return!1;km(n);let t=Pt?[...new Set(n.filter(o=>Ko.has(o)).map(yn))].filter(o=>!X0.has(o)):[];yield"the kinds' shapes";for(let[o,r]of Dw(n,t)){wt()&&(yield"a batch of the kinds' shapes");let i=On.get(o),a=[...r].filter(s=>!i?.ids.has(s));if(a.length)try{if(i)Iw(i,a,o);else{let s={key:o,geometries:new Map(a.map(l=>[l,-1])),parts:[null]};On.set(o,{store:Fm(s),ids:s.geometries})}}catch(s){console.warn(`Trees: the ${o} shapes kept in each batch (${s.message})`)}}for(let o of n)mi.add(o);for(let o of t)X0.add(o);return!0}function Dw(e,n){let t=$a(),o=xf(),r=new Map,i=(a,s)=>{r.has(a)||r.set(a,new Set),r.get(a).add(s)};for(let a of e)t[a].forEach((s,l)=>{for(let c of[!1,!0]){let f={kind:a,shape:l,matrix:new Gt,color:new ye,thick:1,blossom:new ye,seed:1,buried:c};for(let u of wf(Vm(f,t,o,!1)))i(u.key,u.geometry)}});for(let a of n)for(let s of[Jc(a),Ba(a,"mid"),Ba(a,"far")]){if(s.bark)for(let l of s.bark)i("bark",l);for(let[l,c]of Object.entries(s.leaves))for(let f of c)i(Ar(l),f)}return r}function Iw(e,n,t=null){let o=e.store,r=0,i=0;if(Mf(t))for(let a of n)cc(a);if(t==="leaves")for(let a of n)Ua(a);for(let a of n)r+=a.attributes.position.count,i+=a.index?a.index.count:0;o.setGeometrySize(o._maxVertexCount+r,o._maxIndexCount+i);for(let a of n)e.ids.set(a,o.addGeometry(a))}var ka=(e,n)=>e.forEach((t,o)=>{for(let[r,i]of Object.entries(t)){let a=n[o]?.[r];if(!(!i||!a)){for(let[s,l]of Object.entries(a.attributes))i.setAttribute(s,l);a.index&&i.setIndex(a.index),i.userData.gone=!1,i.userData.idle=!1}}});function km(e){let n=e.filter(o=>Xn.has(o));if(!n.length)return;for(let o of n){let r=gi.get(o);gi.delete(o),!(!r?.near||pn&&!r.low)&&(ka(bn[o],r.near.map(Zc)),pn&&ka(pn[o],r.low.map(Zc)),Xn.delete(o),Gm.stored++)}let t=n.filter(o=>Xn.has(o));t.length&&Uw(t)}function Uw(e){let n=Sm(),t=Dm();for(let o of e)ka(bn[o],n[o]),pn&&ka(pn[o],t[o]),Xn.delete(o),Gm.made++}var zm=!1;function YP(){zm=!0,za()}function za(){if(!zm||!On||!go||!bn)return;for(let n of bn)for(let t of n)for(let o of[t.crown,t.cards,t.cardsHeart,t.strands,t.blossom,t.trunk])o&&(df(o),Pt||_m(o));let e=n=>{for(let[t,o]of Object.entries(n.attributes))n.setAttribute(t,new Oe(new o.array.constructor(0),o.itemSize,o.normalized));n.index&&n.setIndex(new Oe(new n.index.array.constructor(0),1))};for(let{ids:n}of On.values())for(let t of n.keys())t.userData.onShelf||(t.userData.onShelf=!0,e(t));for(let n of mi)for(let t of[...bn[n],...pn?.[n]??[]])for(let o of Object.values(t))!o||o.userData.onShelf||o.userData.idle||(o.userData.idle=!0,e(o));if(Hm){for(let n of Bm)if(!(mi.has(n)||Xn.has(n))){for(let t of[...bn[n],...pn?.[n]??[]])for(let o of Object.values(t))!o||o.userData.onShelf||o.userData.gone||o.userData.idle||(o.userData.gone=!0,e(o));Xn.add(n)}}}function qP(){km([...Xn]);for(let{store:e,ids:n}of On?.values()??[]){let t=e.geometry;for(let[o,r]of n){if(!o.userData.onShelf)continue;let i=e.getGeometryRangeAt(r);for(let[a,s]of Object.entries(t.attributes))o.setAttribute(a,new Oe(s.array.slice(i.vertexStart*s.itemSize,(i.vertexStart+i.vertexCount)*s.itemSize),s.itemSize,s.normalized));t.index&&o.setIndex(new Oe(t.index.array.slice(i.indexStart,i.indexStart+i.indexCount).map(a=>a-i.vertexStart),1)),o.userData.onShelf=!1}}}var Nw=["geometry","_geometryInfo","_geometryCount","_nextVertexStart","_nextIndexStart"],Va=class extends or{constructor(n,t,o){let r=t.store;super(n,r._maxVertexCount,r._maxIndexCount,o),this.shelf=t,this._geometryInitialized=!0}dispose(){this.shelf=null,this._own.geometry=new At,super.dispose()}};for(let e of Nw)Object.defineProperty(Va.prototype,e,{get(){return this.shelf?this.shelf.store[e]:this._own?.[e]},set(n){this._own||Object.defineProperty(this,"_own",{value:{},writable:!0}),this.shelf||(this._own[e]=n)}});function Vm(e,n,t,o){let r=it[e.kind],i=o?null:n[e.kind][e.shape],a=t[e.kind][e.shape],s=Pt&&e.seed!=null&&Ko.has(e.kind),l=i?Nm(e,i,r).map(([x,E,v,M,w])=>({role:x,geometry:E,matrix:v,color:M,key:w})):[],c=l.find(x=>x.role==="cards"),f=l.find(x=>x.role==="trunk"),u=l.find(x=>x.role==="crown"),d=s&&!!e.buried&&!!i;if(d){u&&Object.assign(u,{worn:!0,geometry:i.core??u.geometry}),c&&i.cardsHeart&&Object.assign(c,{worn:!0,geometry:i.cardsHeart});for(let x of l)x.role==="strands"&&(x.worn=!0);for(let[x,E,v,M,w]of z0(e,a,r).slice(1))l.push({role:x==="far"?w==="crown"?"crown":"cards":x,geometry:E,matrix:v,color:M,key:w,plain:!0})}else s?(u&&i.core&&(u.geometry=i.core),c&&i.cardsHeart&&(c.geometry=i.cardsHeart)):u&&i?.core&&(u.nearOnly=!0);let h=zt(r,e.shape),m=s?Am(e,r,{color:f?.color??new ye(gt[nn[r].bark]),key:"bark"},{color:c?.color??_i(e.color,h),key:Ar(h)},!o&&!!i.limbs&&(c?!!i.cardsClose:!0)):null;i&&l.push(...(m?.near??[]).map(x=>d?{...x,worn:!0}:x));let S=!o&&i.limbs&&i.trunkNear&&f,g=!o&&i.limbs?[{...f,role:"limbs",geometry:i.limbs},...i.cardsClose&&c?[{...c,role:"cardsClose",geometry:i.cardsClose}]:[],...!s&&u&&i.core?[{...u,role:"core",geometry:i.core,nearOnly:!1}]:[],...m?.close??[]]:null;S&&Object.assign(f,{geometry:i.trunkNear,nearOnly:!0});let p=z0(e,s&&!d?{...a,crown:a.crownHeart??a.crown,cards:a.cardsHeart??a.cards}:a,r).map(([x,E,v,M,w])=>({role:x,geometry:E,matrix:v,color:M,key:w}));return a.cards&&!d&&!Ti(e.kind,e.shape)&&p.push(...m?.far??[]),{near:l,close:g,far:p}}function wf(e){return e.close?[...e.near,...e.close,...e.far]:[...e.near,...e.far]}function Fw(){return Wm(new Ln({color:16777215,vertexColors:!0}))}function Wm(e){e.userData.seeThrough="trunk";let n=ao(K1(e),"trunk");return Pe?un(n,"bark",{tBark:jr().tBark}):n}var K0={leaf:"#87b261",pine:"#7dba6f",oak:"#87b261",birch:"#a4c878",poplar:"#7eaa58",bush:"#8fb868",willowleaf:"#9cb86a",willow:"#9cb86a",plane:"#87b261",chestnut:"#87b261",chestnutwhorl:"#87b261",holly:"#87b261",hawthorn:"#87b261",beech:"#87b261",spruce:"#7dba6f",scots:"#7dba6f",cedar:"#7dba6f"};var Ow=new ye(1,1,.95),Pa={h:0,s:0,l:0};function _i(e,n="leaf",t=new ye){let o=new ye(K0[n]??K0.leaf);e.clone().lerp(Ow,.45).multiply(o).getHSL(Pa);let{s:i,l:a}=Pa;return e.getHSL(Pa),t.setHSL(Pa.h,i,a),t.setRGB(t.r/o.r,t.g/o.g,t.b/o.b)}var zc={cut:.3,usual:.5,radial:0},Hw={soft:1.8,forward:.5};function ZP(){let e=$a(),n=Ie(684453),t=Ie(684454),o=Ie(684455),r=new ye(Pe?10135696:14476752),i=new Gt;return it.map((a,s)=>e[s].map((l,c)=>{let f=mf(s,c,[n,t,o],684464),u=Bo(a,f),d=Pe?u:u.clone().offsetHSL(0,.1,0),h=Bo("bush",f,new ye,pm);s===ot.chestnut&&Pm(Ie(13258014+c*31+7),h);let m=[{role:"trunk",geometry:l.trunk,matrix:i,color:new ye(gt[nn[a].bark]),map:null}],S=Pt&&Ko.has(s),g=a==="birch",p=g&&S&&!!l.cardsClose&&!!l.limbs,x=g?{cut:p?zc.cut:zc.usual,radial:zc.radial}:null,E=zt(a,c),v=S?Am({kind:s,shape:c,matrix:i,seed:os([s,c,176])},a,{color:m[0].color,key:"bark"},{color:_i(d,E),key:Ar(E)},p)[p?"close":"near"]:[];return p&&m.push({role:"trunk",geometry:l.limbs,matrix:i,color:m[0].color,map:null}),m.push(...v.filter(M=>M.role==="trunk"||M.role==="limbs").map(M=>({role:"trunk",geometry:M.geometry,matrix:M.matrix,color:M.color,map:null}))),l.cards?(g||m.push({role:"crown",geometry:S&&l.core||l.crown,matrix:i,color:d.clone().multiplyScalar(uf(a)).multiply(r),map:null}),m.push({role:"cards",geometry:p?l.cardsClose:S&&l.cardsHeart||l.cards,matrix:i,color:_i(d,E),map:$c(E),...x}),m.push(...v.filter(M=>M.role==="cards"||M.role==="cardsClose").map(M=>({role:"cards",geometry:M.geometry,matrix:M.matrix,color:M.color,map:$c(E),...x}))),l.strands&&m.push({role:"strands",geometry:l.strands,matrix:i,color:d.clone().lerp(new ye(1,1,.9),.4),map:im("willow")}),l.blossom&&s!==ot.hawthorn&&m.push({role:"blossom",geometry:l.blossom,matrix:i,color:h,map:lm(),...s===ot.chestnut?Hw:null})):l.crown&&m.push({role:"crown",geometry:l.crown,matrix:i,color:d.clone().multiply(r),map:null}),m}))}function Bw(e,n,t,o,r){let i=new Map,a=l=>{let c=nn[l].bark;return i.has(c)||i.set(c,Wm(new Ln({color:gt[c],vertexColors:!0}))),i.get(c)},s={crown:o.leafMat,...o.cardMats};for(let l=0;l<it.length;l++){let c=it[l];for(let f=0;f<t[l].length;f++)for(let u of[!0,!1]){let d=n.filter(S=>S.kind===l&&S.shape===f&&S.flowers!==!1===u);if(!d.length)continue;let h=t[l][f],m=d.map(S=>Nm(S,h,c));m[0].forEach(([S,g,,,p],x)=>{let E=new cl(g,S==="trunk"?a(c):s[p],d.length);E.userData.role=S,E.userData.kind=c,m.forEach((v,M)=>{let[,,w,A]=v[x];E.setMatrixAt(M,w),S!=="trunk"&&E.setColorAt(M,A)}),S==="trunk"&&(E.userData.trunk=!0),S==="blossom"&&(E.userData.blossom=!0),E.castShadow=r&&S!=="blossom",e.add(E)})}}}var bf=new Set;function jP(e){Sf.delete(e);let n=e.userData?.detail;n&&bf.delete(n)}var rf=(e,n=null)=>({flags:e,front:n,camera:(qr.camera[dt]??qr.camera.standard)*(Nt?.6:1),close:qr.close}),af=class{constructor(n,t,o,r=null,i=null){this.group=n,this.front=r,this.own=i,this.shrubs=Uint8Array.from(t,a=>Ti(a.kind,a.shape)?1:0),this.hasShrubs=this.shrubs.some(a=>a),this.placed=t,this.trees=o,this.centres=new Float32Array(t.length*2),t.forEach((a,s)=>{this.centres[s*2]=a.crown.x,this.centres[s*2+1]=a.crown.z}),this.far=new Uint8Array(t.length),this.close=new Uint8Array(t.length),this.hasClose=o.some(a=>a.close),this.buried=Uint8Array.from(t,a=>a.buried?1:0),this.boughs=new Uint8Array(t.length),this.hasBuried=this.buried.some(a=>a),this.plan=null,this.decided=!1,bf.add(this)}decide(n,t,o=!0,r=n,i=null){let a=this.own&&Aw()?this.own:null,s={distance:Ga()?1/0:vo,never:a},l=new Set(zl(this.centres,Vl(n,t),this.far,this.hasShrubs?{...s,shrubs:rf(this.shrubs,this.front)}:s));if(this.hasClose&&o)for(let c of xh(this.centres,r,this.close,{distance:Ef(),front:this.front,frontDistance:bw(),max:Tw(),always:a,ahead:i?{dir:i}:null}))l.add(c);if(this.hasBuried&&o)for(let c of Eh(this.centres,Vl(n,t),this.buried,this.boughs))l.add(c);return this.show(l)}decideShrubs(n){return this.show(new Set(zl(this.centres,[[n]],this.far,{distance:Ga()?1/0:vo,shrubs:rf(this.shrubs,this.front),only:"shrubs"})))}show(n){let t=new Set;for(let o of n){let r=this.trees[o],i={far:this.far[o]===1,close:!!r.close&&this.close[o]===1,boughs:this.boughs[o]===1};for(let a of wf(r))a.mesh.setVisibleAt(a.id,kl(a.role,i,a)),t.add(a.mesh)}for(let o of t)o.userData.shadowVersion=(o.userData.shadowVersion??0)+1;return this.decided=!0,n.size}};function QP(e,n,{cut:t=!1,plan:o=null,stand:r=null}={}){fp(n);let i=0,a=[n.position.x,n.position.z],s=n.quaternion,l=s?[-2*(s.x*s.z+s.w*s.y),-(1-2*(s.x*s.x+s.y*s.y))]:null,c=l&&Math.hypot(l[0],l[1])>.5?l:null;for(let f of bf){let u=f.group;for(;u.parent;)u=u.parent;if(!u.isScene||u!==e)continue;let d=o!==f.plan;f.plan=o;let h=Th(f.centres,f.far,a[0],a[1],{distance:vo,skip:f.hasShrubs?f.shrubs:null});Ah({cut:t||!f.decided,newPlan:d,tooClose:h})?i+=f.decide(a,o,t||!f.decided||d,r??a,c):f.hasShrubs&&bh(f.centres,f.far,a[0],a[1],rf(f.shrubs,f.front),Ga()?1/0:vo)&&(i+=f.decideShrubs(a))}return i}var Si={factor:1.5,eased:1.25,maxPixels:3840*2160,least:1.1},Tf={full:4,light:2,superAt:1.4};function oL({supersample:e=1,taa:n=!1}={}){return n&&e>=Tf.superAt?Tf.light:Tf.full}function Gw({width:e,height:n,ratio:t=1,eased:o=!1}={}){let r=Number(e),i=Number(n),a=Number.isFinite(t)&&t>0?t:1;if(!(r>0&&i>0))return 1;let s=r*i*a*a,l=Math.sqrt(Si.maxPixels/s),c=Math.min(o?Si.eased:Si.factor,l);return c>=Si.least?Math.floor(c*100)/100:1}function rL({width:e,height:n,ratio:t=1,rec:o=null,eased:r=!1}={}){let i=Gw({width:e,height:n,ratio:t,eased:r}),a=Number.isFinite(t)&&t>0?t:1,s=Number(e)*a,l=Number(n)*a;if(!(o?.width>0&&o?.height>0)||!(s>0&&l>0))return 1;let c=Math.min(o.width/s,o.height/l),f=Math.min(i,c);return f>=Si.least?Math.floor(f*100)/100:1}var kw={factor:1,hold:.3};function iL(e,{moving:n=!1,recording:t=!1,dt:o=0}={}){return t?(e.eased=!1,e.left=0):n?(e.eased=!0,e.left=kw.hold):e.eased&&(e.left-=Number.isFinite(o)?o:0,e.left<=0&&(e.eased=!1)),e.eased}function aL(e,n=1,t=1){let o=Number.isFinite(e)&&e>0?e:1,r=Number.isFinite(n)&&n>0?Math.min(n,1):1,i=Number.isFinite(t)&&t>=1?t:1;return Math.round(o*r*i*1e3)/1e3}var zo={most:2,join:.3,scale:.5,every:4,room:1.25,keep:{move:3,turn:.06}};function zw(e,n,t=zo.keep){return e<t.move&&n<t.turn}function sL({kept:e,moved:n,turned:t,bend:o,drawnFor:r},{every:i=zo.every,keep:a=zo.keep}={}){return e<i-1&&o<=r&&zw(n,t,a)}var lL=(e,n=zo.room)=>e*n;function cL(e,n=1,t=zo.scale){let o=Number.isFinite(n)&&n>=1?n:1;return Math.max(1,Math.round(e*t/o))}function fL(e,{most:n=zo.most,join:t=zo.join}={}){let o=[],r=e.map((i,a)=>({...i,i:a})).filter(i=>Number.isFinite(i.level)).sort((i,a)=>(i.near??1/0)-(a.near??1/0));for(let i of r){let a=o.find(s=>Math.abs(s.level-i.level)<=t);a?a.members.push(i.i):o.length<n&&o.push({level:i.level,members:[i.i]})}return o}var xi={near:.45,nearSoft:.3,far:6,reach:160,farSoft:2,amount:.55};function uL(e){if(!(e>0))return null;let n=Math.max(e*xi.far,xi.reach);return{near:[e*xi.near,e*xi.nearSoft],far:[n,n*xi.farSoft]}}var Vw={strength:.08,decay:.95,samples:40,reach:.35,fade:.6,floor:1.2,cap:6};function dL({x:e,y:n,ahead:t}){if(!t||!Number.isFinite(e)||!Number.isFinite(n))return 0;let o=Math.max(Math.abs(e),Math.abs(n))-1;if(o<=0)return 1;let r=Math.min(1,o/Vw.fade);return 1-r*r*(3-2*r)}var Ww={frames:8,blend:.9};function $m(e,n){let t=1,o=0;for(let r=e+1;r>0;r=Math.floor(r/n))t/=n,o+=t*(r%n);return o}function hL(e,{still:n=!1,upscale:t=!1}={}){if(n&&!t)return[0,0];let o=t?Xm.frames:Ww.frames,r=(e%o+o)%o;return[$m(r,2)-.5,$m(r,3)-.5]}var Xm={share:.67,frames:16,sharp:2.2,least:.04,most:.3};function pL(e,n,t=!0,o=1){let r=t?Xm.share*(Number.isFinite(o)&&o>=1?o:1):1;return[Math.max(1,Math.round(e*r)),Math.max(1,Math.round(n*r))]}var Vo={most:4,life:5,speed:.8,rings:3,gap:.55};function mL(e,n){let t=e.filter(r=>n.time-r.time<Vo.life),o=Math.min(1,Math.max(0,Number(n.size)||0));return[...t,{...n,size:o}].slice(-Vo.most)}function gL(e){let n=Number.isFinite(e)?e:0;return Math.min(1,.3+n/40)}var ja=6200,Mi=[0,-300],$w=.25,Km=40,EL={high:{clouds:24,puffs:8},standard:{clouds:12,puffs:5}},Ei={billow:.28,soft:.62,shrink:.3,round:.55},Af=new Set;function Xw(e,n,t=1){let o=Ed(t*104729+3),r=[],i=[];for(let a=0;a<e;a++){let l=o()<.6?-Math.PI/2+(o()-.5)*2.2:a/e*Math.PI*2+o()*.3,c=2400+o()*2900,f=a%3===2,u=f?1150+o()*350:560+o()*320,d=f?260+o()*260:380+o()*420;r.push({x:Math.cos(l)*c+Mi[0],y:u,z:Math.sin(l)*c+Mi[1],rank:(a+o()*.8)/e,width:d});for(let h=0;h<n;h++){let m=n===1?0:(h/(n-1)-.5)*2*(.75+o()*.2),S=1-m*m,g=h%2===0,p=d*(.17+.13*S+o()*.06)*(g?.95:.8),x=g?p*.35:p*(.55+S*.7)*(f?.6:1);i.push({cloud:a,x:m*d*.5,y:x,z:(o()-.5)*d*.35,r:p,shade:Math.min(1,x/(d*.42))})}}return{clouds:r,puffs:i}}var Ym=e=>Math.min(1,1.7*Math.max(0,Number.isFinite(e)?e:0)),Kw=`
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
`,Yw=`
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
    float edge = ${(1-Ei.billow).toFixed(2)} + ${Ei.billow.toFixed(2)} * (0.65 * cNoise(q * 2.6 + vSeed * 40.0) + 0.35 * cNoise(q * 6.1 + vSeed * 73.0));
    float body = 1.0 - r / edge;
    // Thinning out to its edge over CLOUD_LOOK.soft of the way in; and as
    // it fades (out far off, or in and out with the day's cover) thinner as
    // a whole and shrunk a little from its edge (CLOUD_LOOK.shrink). With
    // hard-rimmed puffs a cloud half faded was a ghost of rings, each puff's
    // outline over the next; shrunk away alone, it broke into separate
    // little balls.
    float gone = (1.0 - vAlpha) * ${Ei.shrink.toFixed(2)};
    float a = smoothstep(gone, gone + ${Ei.soft.toFixed(2)}, body) * vAlpha * uOpacity;
    if (a <= 0.003) discard;
    // Lit on the side towards the sun and on top, over the cloud's own
    // shading from base to top - each puff's own roundness held back
    // (CLOUD_LOOK.round), so a cloud is lit as one, not as a heap of balls.
    vec3 n = vec3(q, sqrt(max(0.0, 1.0 - r * r)));
    float towards = dot(n, normalize(vec3(vSun * 0.7, 0.6))) * 0.5 + 0.5;
    float lit = clamp(vShade * 0.55 + (n.y * 0.25 + towards * 0.45 - 0.35) * ${Ei.round.toFixed(2)} + 0.3, 0.0, 1.0);
    gl_FragColor = vec4(mix(uBase, uTop, lit), a);
    #include <colorspace_fragment>
  }
`;function ML({clouds:e=24,puffs:n=8,sun:t=new j(0,1,0),seed:o=1}={}){let r=new It(1,1),i=new gl;i.index=r.index,i.setAttribute("position",r.getAttribute("position"));let a=e*n,s=new nr(new Float32Array(a*3),3),l=new nr(new Float32Array(a*4),4),c=new nr(new Float32Array(a*2),2);for(let d of[s,l,c])d.setUsage(nl);i.setAttribute("aCloud",s),i.setAttribute("aPuff",l),i.setAttribute("aLook",c),i.instanceCount=a;let f=new sn({name:"Clouds",vertexShader:Kw,fragmentShader:Yw,uniforms:{uDrift:{value:new tt},uMiddle:{value:new tt(...Mi)},uWrap:{value:ja},uShowing:{value:Ym(.35)},uSize:{value:1},uReach:{value:1},uSun:{value:t.clone().normalize()},uTop:{value:new ye(gt.cloud)},uBase:{value:new ye(gt.cloudShade)},uOpacity:{value:.95}},transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1});un(f,"clouds",{uniforms:f.uniforms});let u=new Dt(i,f);return u.name="clouds",u.frustumCulled=!1,u.userData.clouds={count:e,perCloud:n,sortedAt:-1/0,at:new j(1/0,0,0),sorts:0},qw(u,o),u.onBeforeRender=(d,h,m)=>Zw(u,m),Af.add(u),u}function qw(e,n=1){let t=e.userData.clouds;t.layout=Xw(t.count,t.perCloud,n),t.seed=n,t.sortedAt=-1/0}function wL(e,n){let t=e.material.uniforms;t.uShowing.value=Ym(n.cover),t.uSize.value=1+.55*Math.max(0,n.cover-.35),t.uOpacity.value=.9+.08*n.cover,t.uBase.value.set(gt.cloudShade).lerp(new ye(gt.cloudSlate),n.grey*.8)}function Zw(e,n){let t=e.userData.clouds,o=performance.now()/1e3,r=n.getWorldPosition(jw);if(o-t.sortedAt<$w&&r.distanceToSquared(t.at)<Km*Km)return;t.sortedAt=o,t.at.copy(r),t.sorts++;let i=e.material.uniforms,a=i.uSize.value,[s,l]=[i.uDrift.value.x,i.uDrift.value.y],c=ja,f=(E,v)=>((E-v+c)%(2*c)+2*c)%(2*c)-c+v,{clouds:u,puffs:d}=t.layout,h=u.map(E=>[f(E.x+s,Mi[0]),E.y,f(E.z+l,Mi[1])]),m=d.map((E,v)=>{let M=h[E.cloud],w=M[0]+E.x*a-r.x,A=M[1]+E.y*a-r.y,_=M[2]+E.z*a-r.z;return[w*w+A*A+_*_,v]});m.sort((E,v)=>v[0]-E[0]);let S=e.geometry,g=S.getAttribute("aCloud").array,p=S.getAttribute("aPuff").array,x=S.getAttribute("aLook").array;m.forEach(([,E],v)=>{let M=d[E],w=u[M.cloud];g.set([w.x,w.y,w.z],v*3),p.set([M.x,M.y,M.z,M.r],v*4),x.set([M.shade,w.rank],v*2)});for(let E of["aCloud","aPuff","aLook"])S.getAttribute(E).needsUpdate=!0}var jw=new j,bL=e=>1/(1+.6*Math.max(0,e-1));function TL(e,[n,t]){for(let o of Af){if(!o.parent){Af.delete(o);continue}let r=o.material.uniforms.uDrift.value;r.x=(r.x+n*e)%(2*ja),r.y=(r.y+t*e)%(2*ja)}}var qm={base:700,top:1350,steps:32,light:3,reach:9e3,fade:.45,noise:32,cells:4,big:700,small:190};function RL(e){let n=Math.min(1,Math.max(0,Number.isFinite(e)?e:.35));return n<.35?.97-(.97-.625)*(n/.35):Math.max(.25,.8-.5*n)}function yL(e=qm.noise,n=qm.cells,t=7){let o=t,r=()=>(o=o*16807%2147483647)/2147483647,i=u=>{let d=Float32Array.from({length:u*u*u},r);return(m,S,g)=>d[(g%u+u)%u*u*u+(S%u+u)%u*u+(m%u+u)%u]},a=i(n),s=i(n*2),l=u=>u*u*(3-2*u),c=(u,d,h,m,S)=>{let g=h/e*d,p=m/e*d,x=S/e*d,E=Math.floor(g),v=Math.floor(p),M=Math.floor(x),w=l(g-E),A=l(p-v),_=l(x-M),T=(C,D,I)=>C+(D-C)*I,y=C=>T(T(u(E,v,C),u(E+1,v,C),w),T(u(E,v+1,C),u(E+1,v+1,C),w),A);return T(y(M),y(M+1),_)},f=new Uint8Array(e*e*e);for(let u=0;u<e;u++)for(let d=0;d<e;d++)for(let h=0;h<e;h++){let m=.65*c(a,n,h,d,u)+.35*c(s,n*2,h,d,u);f[u*e*e+d*e+h]=Math.round(m*255)}return f}function Zm(e,n,t){let o=!1;for(let r=0,i=e.length-1;r<e.length;i=r++){let[a,s]=e[r],[l,c]=e[i];s>t!=c>t&&n<(l-a)*(t-s)/(c-s)+a&&(o=!o)}return o}var Qm=2e3;function*LL(e,{cell:n=.25,pad:t=1.5,maxCells:o=160,heightAt:r=null}={},i=Qm){let a=1/0,s=1/0,l=-1/0,c=-1/0;for(let[E,v]of e)a=Math.min(a,E),s=Math.min(s,v),l=Math.max(l,E),c=Math.max(c,v);a-=t,s-=t,l+=t,c+=t,n=Math.max(n,(l-a)/(o-1),(c-s)/(o-1));let f=Math.ceil((l-a)/n)+1,u=Math.ceil((c-s)/n)+1,d=new Float32Array(f*u),h=r?new Float32Array(f*u):null,m=e.length,S=Float64Array.from(e,E=>E[0]),g=Float64Array.from(e,E=>E[1]),p=r?Float64Array.from(e,E=>r(E[0],E[1])):null,x=0;for(let E=0;E<u;E++){E&&((x+=f)>=i||wt())&&(x=0,yield);let v=s+E*n;for(let M=0;M<f;M++){let w=a+M*n,A=1/0,_=!1,T=0,y=0;for(let D=0,I=m-1;D<m;I=D++){let L=S[I],N=g[I],B=S[D]-L,O=g[D]-N,$=B*B+O*O,G=$>0?((w-L)*B+(v-N)*O)/$:0;G=G<0?0:G>1?1:G;let K=L+B*G-w,q=N+O*G-v,ae=K*K+q*q;if(ae<A&&(A=ae),p){let re=Math.sqrt($)/((ae+.25)*(ae+.25));T+=re*(p[I]+(p[D]-p[I])*G),y+=re}g[D]>v!=N>v&&w<B*(v-g[D])/O+S[D]&&(_=!_)}A=Math.sqrt(A);let C=E*f+M;d[C]=_?A:-A,h&&(h[C]=_&&y>0?Math.max(0,T/y-r(w,v)):0)}}return{x0:a,z0:s,cell:n,nx:f,nz:u,width:(f-1)*n,height:(u-1)*n,dist:d,depth:h}}function Qw(e,n,t=4){let{x0:o,z0:r,cell:i,nx:a,nz:s}=e,l=o+(a-1)*i,c=r+(s-1)*i,f=n.filter(d=>{let h=d.map(S=>S[0]),m=d.map(S=>S[1]);return Math.min(...h)<l+t&&Math.max(...h)>o-t&&Math.min(...m)<c+t&&Math.max(...m)>r-t});if(!f.length)return null;let u=new Float32Array(a*s).fill(1/0);for(let d of f){let h=d.length;for(let m=0;m<s;m++){let S=r+m*i;for(let g=0;g<a;g++){let p=o+g*i,x=1/0,E=!1;for(let w=0,A=h-1;w<h;A=w++){let[_,T]=d[A],y=d[w][0]-_,C=d[w][1]-T,D=y*y+C*C,I=D>0?((p-_)*y+(S-T)*C)/D:0;I=I<0?0:I>1?1:I;let L=_+y*I-p,N=T+C*I-S;x=Math.min(x,L*L+N*N),d[w][1]>S!=T>S&&p<y*(S-d[w][1])/C+d[w][0]&&(E=!E)}let v=E?-Math.sqrt(x):Math.sqrt(x),M=m*a+g;v<u[M]&&(u[M]=v)}}}return u}function Jw(e,{cell:n=.25,pad:t=1.5,maxCells:o=160}={}){let r=1/0,i=1/0,a=-1/0,s=-1/0;for(let f of e)for(let[u,d]of f)r=Math.min(r,u),i=Math.min(i,d),a=Math.max(a,u),s=Math.max(s,d);r-=t,i-=t,a+=t,s+=t,n=Math.max(n,(a-r)/(o-1),(s-i)/(o-1));let l=Math.ceil((a-r)/n)+1,c=Math.ceil((s-i)/n)+1;return{x0:r,z0:i,cell:n,nx:l,nz:c}}function*DL(e,{cell:n=.25,pad:t=1.5,maxCells:o=160,heightAt:r=null}={},i=Qm){let{x0:a,z0:s,cell:l,nx:c,nz:f}=Jw(e,{cell:n,pad:t,maxCells:o}),u=[];e.forEach((_,T)=>{for(let y=0,C=_.length-1;y<_.length;C=y++){let D=(_[y][0]+_[C][0])/2,I=(_[y][1]+_[C][1])/2;e.some((L,N)=>N!==T&&Zm(L,D,I))||u.push([_[C][0],_[C][1],_[y][0],_[y][1],r?r(_[C][0],_[C][1]):0,r?r(_[y][0],_[y][1]):0])}});let d=new Float32Array(c*f),h=r?new Float32Array(c*f):null,[m,S,g,p,x,E]=[0,1,2,3,4,5].map(_=>Float64Array.from(u,T=>_===2||_===3?T[_]-T[_-2]:_===5?T[5]-T[4]:T[_])),v=g.map((_,T)=>_*_+p[T]*p[T]),M=v.map(Math.sqrt),w=u.length,A=0;for(let _=0;_<f;_++){_&&((A+=c)>=i||wt())&&(A=0,yield);let T=s+_*l;for(let y=0;y<c;y++){let C=a+y*l,D=1/0,I=0,L=0,N=e.some(O=>Zm(O,C,T));for(let O=0;O<w;O++){let $=m[O],G=S[O],K=g[O],q=p[O],ae=v[O],re=ae>0?((C-$)*K+(T-G)*q)/ae:0;re=re<0?0:re>1?1:re;let Le=$+K*re-C,Ue=G+q*re-T,He=Le*Le+Ue*Ue;if(He<D&&(D=He),h&&N){let Y=M[O]/((He+.25)*(He+.25));I+=Y*(x[O]+E[O]*re),L+=Y}}D=Math.sqrt(D);let B=_*c+y;d[B]=N?D:-D,h&&(h[B]=N&&L>0?Math.max(0,I/L-r(C,T)):0)}}return{x0:a,z0:s,cell:l,nx:c,nz:f,width:(c-1)*l,height:(f-1)*l,dist:d,depth:h}}function IL(e,n){let t=n?.length?Qw(e,n,0):null;if(!t)return e;let{dist:o}=e;for(let r=0;r<o.length;r++)t[r]<0&&-t[r]>o[r]&&(o[r]=-t[r]);return e}function*UL(e,n){let{x0:t,z0:o,cell:r,nx:i,nz:a}=e,s=new Float32Array(i*a);for(let l=0;l<a;l++){let c=o+l*r;for(let f=0;f<i;f++){let u=t+f*r,d=1/0;for(let h=1;h<n.length;h++){let[m,S]=n[h-1],g=n[h][0]-m,p=n[h][1]-S,x=g*g+p*p,E=x>0?((u-m)*g+(c-S)*p)/x:0;E=E<0?0:E>1?1:E;let v=m+g*E-u,M=S+p*E-c;d=Math.min(d,v*v+M*M)}s[l*i+f]=Math.sqrt(d)}wt()&&(yield)}return s}function*NL(e,n){let{x0:t,z0:o,cell:r,nx:i,nz:a,dist:s}=e,l=new Float32Array(i*a),c=!1;for(let f=0;f<a;f++){for(let u=0;u<i;u++){let d=f*i+u;l[d]=n(t+u*r,o+f*r),l[d]<0&&s[d]>0&&(c=!0)}wt()&&(yield)}if(!c)return null;for(let f=0;f<s.length;f++)s[f]=Math.min(s[f],l[f]);return l}var Rf=[-2,4],eb=4,jm=4;function FL(e,n=[-2,6],t=2,o=null,r=null,i=null,{Kind:a=Uint8Array,as:s=l=>Math.round(255*l)}={}){let{dist:l,depth:c}=e,f=new a(l.length*4),u=s(1),d=s(0),h=n[1]-n[0],m=Rf[1]-Rf[0];for(let S=0;S<l.length;S++)f[S*4]=s(Math.max(0,Math.min(1,(l[S]-n[0])/h))),i?f[S*4+1]=s(Math.max(0,Math.min(1,(i[S]+jm)/(2*jm)))):f[S*4+1]=c?s(Math.max(0,Math.min(1,c[S]/t))):d,f[S*4+2]=o?s(Math.max(0,Math.min(1,(o[S]-Rf[0])/m))):u,f[S*4+3]=r?s(Math.max(0,Math.min(1,r[S]/eb))):u;return f}var tb=256;function nb(e=tb){let n=new Uint8ClampedArray(e*e*4),t=$f(17),o=[];for(;o.length<18;){let i=Math.round((t()-.5)*36),a=Math.round((t()-.5)*36),s=Math.hypot(i,a);s<3||o.push({kx:i,ky:a,phase:t()*6.28,amp:(4+t()*4)/s})}let r=(i,a)=>o.reduce((s,l)=>s+l.amp*Math.sin((l.kx*i+l.ky*a)/e*6.2832+l.phase),0);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let s=r(a+1,i)-r(a-1,i),l=r(a,i+1)-r(a,i-1),c=Math.hypot(s*.4,l*.4,1),f=(i*e+a)*4;n[f]=-s*.4/c*127+128,n[f+1]=-l*.4/c*127+128,n[f+2]=1/c*127+128,n[f+3]=255}return n}var Rr=null;function Jm(){if(Rr!=null)return Rr;let e=nb();Rr=0;for(let n=0;n<e.length;n+=4)Rr=Math.max(Rr,Math.hypot(e[n]/255*2-1,e[n+1]/255*2-1));return Rr}function ob(e,n,t){let o=n.y-t;if(!(o>0))return null;let r=1/0,i=1/0,a=-1/0,s=-1/0;for(let l=0;l<8;l++){let c=l&1?e.max.x:e.min.x,f=l&2?e.max.y:e.min.y,u=l&4?e.max.z:e.min.z,d=o/(o+Math.max(0,f-t)),h=n.x+(c-n.x)*d,m=n.z+(u-n.z)*d;h<r&&(r=h),h>a&&(a=h),m<i&&(i=m),m>s&&(s=m)}return{x0:r,z0:i,x1:a,z1:s}}var rb=(e,n)=>e.x0<=n.x1&&n.x0<=e.x1&&e.z0<=n.z1&&n.z0<=e.z1;function zL(e,n,t,o){if(!e||!Number.isFinite(e.min?.x)||!Number.isFinite(e.max?.x))return!0;let r=ob(e,n,t);return!!r&&o.some(i=>rb(r,i))}function VL(e,n,t,o){let r=n.y-t;if(!(r>0))return null;let i=(r+Math.max(0,o-t))/r,a=e.x0,s=e.z0,l=e.x1,c=e.z1;for(let f of[e.x0,e.x1])for(let u of[e.z0,e.z1]){let d=n.x+(f-n.x)*i,h=n.z+(u-n.z)*i;a=Math.min(a,d),l=Math.max(l,d),s=Math.min(s,h),c=Math.max(c,h)}return{x0:a,z0:s,x1:l,z1:c}}var ib=64;function WL(e,n,t=ib){let o=Math.floor((e?e.length:n.length/3)/3),r=e?l=>e[l]:l=>l,i=Math.ceil(o/t),a=new Float32Array(i).fill(-1/0),s=new Float32Array(i).fill(1/0);for(let l=0;l<o;l++){let c=Math.floor(l/t);for(let f=0;f<3;f++){let u=n[r(l*3+f)*3+2];u>a[c]&&(a[c]=u),u<s[c]&&(s[c]=u)}}for(let l=1;l<i;l++)a[l]=Math.max(a[l],a[l-1]);for(let l=i-2;l>=0;l--)s[l]=Math.min(s[l],s[l+1]);return{count:o,block:t,top:a,bottom:s}}function $L(e,n,t){let{count:o,block:r,top:i,bottom:a}=e,s=i.length,l=0,c=s;for(;l<c;){let u=l+c>>1;i[u]<n?l=u+1:c=u}let f=l;for(l=0,c=s;l<c;){let u=l+c>>1;a[u]<=t?l=u+1:c=u}return[f*r,Math.min(o,l*r)]}var Wo={coarse:.11,fine:.06,gust:1.3,rain:.5,splash:.55,ringFade:.25,mirror:.06},XL=Object.freeze({near:3,reach:40,calm:.9,wind:6}),KL=Object.freeze({tint:.35,clear:.15,poolFrom:.55,poolTo:.8,scale:2,stretch:.5,speed:.35}),ab=1/Math.sqrt(2*Math.E);function YL({chop:e=1,gust:n=0,rain:t=0,splashes:o=[],now:r=0}={},i=Jm()){let a=(Wo.coarse+Wo.fine)*i*Math.max(0,e)*(1+Wo.gust*Math.max(0,n));t>0&&(a+=Wo.rain);for(let s of o){let l=r-s.time;if(!(s.size>0)||l<0||l>=Vo.life)continue;let c=(1-l/Vo.life)**2*s.size,f=0;for(let u=0;u<Vo.rings&&l-u*Vo.gap>=0;u++)f+=1-u*Wo.ringFade;a+=Wo.splash*ab*c*f}return Wo.mirror*2*Math.sin(Math.atan(a)/2)}var ZL={warm:[1.03,1,.955],contrast:1.04,vignette:.1},jL={saturation:.97,vibrance:-.45,hue:90,near:40,far:80},QL={grass:{hue:88,near:35,far:75,keep:.8,from:[.2,.7],dim:.95,bright:[.5,.75]},sky:{hue:212,near:30,far:60,keep:.92},lift:.008};export{De as a,Zi as b,Zd as c,Xe as d,yc as e,RC as f,cn as g,kt as h,LR as i,cr as j,to as k,DR as l,IR as m,ch as n,UR as o,pE as p,NR as q,FR as r,OR as s,HR as t,BR as u,zR as v,KR as w,YR as x,dt as y,Pe as z,Pt as A,st as B,Nt as C,gE as D,qR as E,ZR as F,Qp as G,xE as H,Wl as I,Sn as J,PE as K,_y as L,vy as M,xy as N,Sy as O,Ql as P,Ey as Q,fr as R,$l as S,ey as T,ty as U,Yl as V,ny as W,oy as X,ry as Y,Ph as Z,Bn as _,AE as $,iy as aa,Zl as ba,CE as ca,ra as da,uy as ea,dy as fa,Gh as ga,NE as ha,Jl as ia,Ay as ja,Ry as ka,Xh as la,HE as ma,Cy as na,Py as oa,Ly as pa,ec as qa,BE as ra,rc as sa,ic as ta,Uy as ua,Ny as va,kE as wa,zE as xa,sa as ya,XE as za,KE as Aa,Vy as Ba,Ky as Ca,M3 as Da,un as Ea,ao as Fa,jr as Ga,jy as Ha,Qy as Ia,e3 as Ja,xp as Ka,F3 as La,Un as Ma,O3 as Na,vc as Oa,ro as Pa,r3 as Qa,io as Ra,tM as Sa,nM as Ta,s3 as Ua,Mp as Va,hr as Wa,aM as Xa,g3 as Ya,_3 as Za,bp as _a,Tp as $a,cM as ab,Ap as bb,Rp as cb,v3 as db,x3 as eb,Op as fb,z3 as gb,da as hb,Hp as ib,W3 as jb,kp as kb,Ft as lb,bc as mb,xM as nb,mC as ob,gC as pb,SM as qb,_C as rb,vC as sb,xC as tb,zp as ub,ha as vb,SC as wb,EC as xb,s0 as yb,WC as zb,Nc as Ab,$C as Bb,XC as Cb,p0 as Db,KC as Eb,Vp as Fb,pa as Gb,Xp as Hb,Kp as Ib,wM as Jb,yM as Kb,Qr as Lb,Ie as Mb,j0 as Nb,em as Ob,v1 as Pb,NP as Qb,uo as Rb,FP as Sb,OP as Tb,HP as Ub,tw as Vb,BP as Wb,GP as Xb,kP as Yb,zP as Zb,VP as _b,Za as $b,WP as ac,Rw as bc,$P as cc,XP as dc,KP as ec,YP as fc,qP as gc,ZP as hc,jP as ic,QP as jc,oL as kc,Gw as lc,rL as mc,kw as nc,iL as oc,aL as pc,sL as qc,lL as rc,cL as sc,fL as tc,xi as uc,uL as vc,Vw as wc,dL as xc,Ww as yc,hL as zc,Xm as Ac,pL as Bc,Vo as Cc,mL as Dc,gL as Ec,EL as Fc,Ei as Gc,ML as Hc,qw as Ic,wL as Jc,bL as Kc,TL as Lc,tE as Mc,nE as Nc,rE as Oc,iE as Pc,aE as Qc,sE as Rc,Fl as Sc,bR as Tc,TR as Uc,AR as Vc,RR as Wc,yR as Xc,CR as Yc,ih as Zc,qm as _c,RL as $c,yL as ad,Zm as bd,LL as cd,Qw as dd,Jw as ed,DL as fd,IL as gd,UL as hd,NL as id,Rf as jd,eb as kd,jm as ld,FL as md,tb as nd,nb as od,zL as pd,VL as qd,ib as rd,WL as sd,$L as td,Wo as ud,XL as vd,KL as wd,YL as xd,ZL as yd,jL as zd,QL as Ad};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
